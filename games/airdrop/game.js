/* 《斷橋之後》由 製作來源/遊戲原始碼/airdrop 打包。內含 three.js r180（MIT，見 THREE-LICENSE.txt）。文字請改 data.js，不要改這個檔。 */
(()=>{var B0=Object.defineProperty;var ed=(n,t)=>{for(var e in t)B0(n,e,{get:t[e],enumerable:!0})};var Fd=0,Tu=1,kd=2;var Au=1,Xl=2,Vi=3,ns=0,bn=1,Ye=2,os=0,Ls=1,ql=2,Eu=3,Cu=4,Od=5,Ds=100,Bd=101,zd=102,Vd=103,Hd=104,Gd=200,Wd=201,Xd=202,qd=203,bl=204,Ml=205,Yd=206,Zd=207,$d=208,Jd=209,Kd=210,jd=211,Qd=212,tp=213,ep=214,Yl=0,Zl=1,$l=2,nr=3,Jl=4,Kl=5,jl=6,Ql=7,tc=0,np=1,ip=2,Di=0,sp=1,rp=2,op=3,ap=4,lp=5,cp=6,hp=7,fu="attached",up="detached",Ru=300,cr=301,hr=302,ec=303,nc=304,la=306,Hr=1e3,Is=1001,Sl=1002,Pn=1003,fp=1004;var ca=1005;var rn=1006,ic=1007;var pi=1008;var Hn=1009,Pu=1010,Iu=1011,eo=1012,sc=1013,Hi=1014,mi=1015,as=1016,rc=1017,oc=1018,no=1020,Lu=35902,Du=35899,Uu=1021,Nu=1022,ii=1023,Gr=1026,io=1027,ac=1028,lc=1029,Fu=1030,cc=1031;var hc=1033,ha=33776,ua=33777,fa=33778,da=33779,uc=35840,fc=35841,dc=35842,pc=35843,mc=36196,gc=37492,xc=37496,vc=37808,_c=37809,yc=37810,bc=37811,Mc=37812,Sc=37813,wc=37814,Tc=37815,Ac=37816,Ec=37817,Cc=37818,Rc=37819,Pc=37820,Ic=37821,Lc=36492,Dc=36494,Uc=36495,Nc=36283,Fc=36284,kc=36285,Oc=36286;var ko=2300,wl=2301,yl=2302,du=2400,pu=2401,mu=2402;var dp=3200,so=3201;var Bc=0,pp=1,ls="",_n="srgb",is="srgb-linear",Oo="linear",Se="srgb";var er=7680;var gu=519,mp=512,gp=513,xp=514,ku=515,vp=516,_p=517,yp=518,bp=519,xu=35044;var pa="300 es",Pi=2e3,Bo=2001;var ss=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bh=Math.PI/180,Tl=180/Math.PI;function ro(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function le(n,t,e){return Math.max(t,Math.min(e,n))}function z0(n,t){return(n%t+t)%t}function zh(n,t,e){return(1-e)*n+e*t}function Co(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Vn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Kt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],h=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==h||c!==p||u!==g){let d=1-a,m=l*h+c*p+u*g+f*x,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let b=Math.sqrt(y),S=Math.atan2(b,m*_);d=Math.sin(d*S)/b,a=Math.sin(a*S)/b}let v=a*_;if(l=l*d+h*v,c=c*d+p*v,u=u*d+g*v,f=f*d+x*v,d===1-a){let b=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=b,c*=b,u*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[o],h=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+u*f+l*p-c*h,t[e+1]=l*g+u*h+c*f-a*p,t[e+2]=c*g+u*p+a*h-l*f,t[e+3]=u*g-a*f-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),f=a(r/2),h=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f-h*p*g;break;case"YXZ":this._x=h*u*f+c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f+h*p*g;break;case"ZXY":this._x=h*u*f-c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f-h*p*g;break;case"ZYX":this._x=h*u*f-c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f+h*p*g;break;case"YZX":this._x=h*u*f+c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f-h*p*g;break;case"XZY":this._x=h*u*f-c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=i+a+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=o*f+this._w*h,this._x=i*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*u,this.y=i+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Vh.copy(this).projectOnVector(t),this.sub(Vh)}reflect(t){return this.sub(Vh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vh=new U,nd=new Un,te=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],p=i[5],g=i[8],x=s[0],d=s[3],m=s[6],_=s[1],y=s[4],v=s[7],b=s[2],S=s[5],E=s[8];return r[0]=o*x+a*_+l*b,r[3]=o*d+a*y+l*S,r[6]=o*m+a*v+l*E,r[1]=c*x+u*_+f*b,r[4]=c*d+u*y+f*S,r[7]=c*m+u*v+f*E,r[2]=h*x+p*_+g*b,r[5]=h*d+p*y+g*S,r[8]=h*m+p*v+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,h=a*l-u*r,p=c*r-o*l,g=e*f+i*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-u*i)*x,t[2]=(a*i-s*o)*x,t[3]=h*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Hh.makeScale(t,e)),this}rotate(t){return this.premultiply(Hh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Hh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Hh=new te;function Ou(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function zo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mp(){let n=zo("canvas");return n.style.display="block",n}var id={};function Wr(n){n in id||(id[n]=!0,console.warn(n))}function Sp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var sd=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rd=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function V0(){let n={enabled:!0,workingColorSpace:is,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=Vr(s.r),s.g=Vr(s.g),s.b=Vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ls?Oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Wr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Wr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[is]:{primaries:t,whitePoint:i,transfer:Oo,toXYZ:sd,fromXYZ:rd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:t,whitePoint:i,transfer:Se,toXYZ:sd,fromXYZ:rd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),n}var ue=V0();function es(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Cr,Al=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Cr===void 0&&(Cr=zo("canvas")),Cr.width=t.width,Cr.height=t.height;let s=Cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Cr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(es(e[i]/255)*255):e[i]=es(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},H0=0,Xr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=ro(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gh(s[o].image)):r.push(Gh(s[o]))}else r=Gh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Gh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Al.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var G0=0,Wh=new U,Nn=class n extends ss{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Is,s=Is,r=rn,o=pi,a=ii,l=Hn,c=n.DEFAULT_ANISOTROPY,u=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=ro(),this.name="",this.source=new Xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wh).x}get height(){return this.source.getSize(Wh).y}get depth(){return this.source.getSize(Wh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ru)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hr:t.x=t.x-Math.floor(t.x);break;case Is:t.x=t.x<0?0:1;break;case Sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hr:t.y=t.y-Math.floor(t.y);break;case Is:t.y=t.y<0?0:1;break;case Sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Ru;Nn.DEFAULT_ANISOTROPY=1;var xe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],g=l[9],x=l[2],d=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(g+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(p+1)/2,b=(m+1)/2,S=(u+h)/4,E=(f+x)/4,C=(g+d)/4;return y>v&&y>b?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=E/i):v>b?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=C/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=E/r,s=C/r),this.set(i,s,r,e),this}let _=Math.sqrt((d-g)*(d-g)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(d-g)/_,this.y=(f-x)/_,this.z=(h-u)/_,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},El=class extends ss{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Nn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends El{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Vo=class extends Nn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cl=class extends Nn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ei):Ei.fromBufferAttribute(r,o),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ja.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ja.copy(i.boundingBox)),Ja.applyMatrix4(t.matrixWorld),this.union(Ja)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ro),Ka.subVectors(this.max,Ro),Rr.subVectors(t.a,Ro),Pr.subVectors(t.b,Ro),Ir.subVectors(t.c,Ro),ws.subVectors(Pr,Rr),Ts.subVectors(Ir,Pr),Ks.subVectors(Rr,Ir);let e=[0,-ws.z,ws.y,0,-Ts.z,Ts.y,0,-Ks.z,Ks.y,ws.z,0,-ws.x,Ts.z,0,-Ts.x,Ks.z,0,-Ks.x,-ws.y,ws.x,0,-Ts.y,Ts.x,0,-Ks.y,Ks.x,0];return!Xh(e,Rr,Pr,Ir,Ka)||(e=[1,0,0,0,1,0,0,0,1],!Xh(e,Rr,Pr,Ir,Ka))?!1:(ja.crossVectors(ws,Ts),e=[ja.x,ja.y,ja.z],Xh(e,Rr,Pr,Ir,Ka))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ji=[new U,new U,new U,new U,new U,new U,new U,new U],Ei=new U,Ja=new ti,Rr=new U,Pr=new U,Ir=new U,ws=new U,Ts=new U,Ks=new U,Ro=new U,Ka=new U,ja=new U,js=new U;function Xh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){js.fromArray(n,r);let a=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),l=t.dot(js),c=e.dot(js),u=i.dot(js);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var W0=new ti,Po=new U,qh=new U,ei=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):W0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Po.subVectors(t,this.center);let e=Po.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Po,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Po.copy(t.center).add(qh)),this.expandByPoint(Po.copy(t.center).sub(qh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ki=new U,Yh=new U,Qa=new U,As=new U,Zh=new U,tl=new U,$h=new U,ir=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,e),Ki.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Yh.copy(t).add(e).multiplyScalar(.5),Qa.copy(e).sub(t).normalize(),As.copy(this.origin).sub(Yh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Qa),a=As.dot(this.direction),l=-As.dot(Qa),c=As.lengthSq(),u=Math.abs(1-o*o),f,h,p,g;if(u>0)if(f=o*l-a,h=o*a-l,g=r*u,f>=0)if(h>=-g)if(h<=g){let x=1/u;f*=x,h*=x,p=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Yh).addScaledVector(Qa,h),p}intersectSphere(t,e){Ki.subVectors(t.center,this.origin);let i=Ki.dot(this.direction),s=Ki.dot(Ki)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,e,i,s,r){Zh.subVectors(e,t),tl.subVectors(i,t),$h.crossVectors(Zh,tl);let o=this.direction.dot($h),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;As.subVectors(this.origin,t);let l=a*this.direction.dot(tl.crossVectors(As,tl));if(l<0)return null;let c=a*this.direction.dot(Zh.cross(As));if(c<0||l+c>o)return null;let u=-a*As.dot($h);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zt=class n{constructor(t,e,i,s,r,o,a,l,c,u,f,h,p,g,x,d){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,f,h,p,g,x,d)}set(t,e,i,s,r,o,a,l,c,u,f,h,p,g,x,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=p,m[7]=g,m[11]=x,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Lr.setFromMatrixColumn(t,0).length(),r=1/Lr.setFromMatrixColumn(t,1).length(),o=1/Lr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=o*u,p=o*f,g=a*u,x=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=h-x*c,e[9]=-a*l,e[2]=x-h*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,p=l*f,g=c*u,x=c*f;e[0]=h+x*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=p*a-g,e[6]=x+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,p=l*f,g=c*u,x=c*f;e[0]=h-x*a,e[4]=-o*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*u,e[9]=x-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,p=o*f,g=a*u,x=a*f;e[0]=l*u,e[4]=g*c-p,e[8]=h*c+x,e[1]=l*f,e[5]=x*c+h,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=x-h*f,e[8]=g*f+p,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*f+g,e[10]=h-x*f}else if(t.order==="XZY"){let h=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+x,e[5]=o*u,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*u,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(X0,t,q0)}lookAt(t,e,i){let s=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Es.crossVectors(i,jn),Es.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Es.crossVectors(i,jn)),Es.normalize(),el.crossVectors(jn,Es),s[0]=Es.x,s[4]=el.x,s[8]=jn.x,s[1]=Es.y,s[5]=el.y,s[9]=jn.y,s[2]=Es.z,s[6]=el.z,s[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],p=i[13],g=i[2],x=i[6],d=i[10],m=i[14],_=i[3],y=i[7],v=i[11],b=i[15],S=s[0],E=s[4],C=s[8],M=s[12],w=s[1],L=s[5],k=s[9],H=s[13],Y=s[2],$=s[6],W=s[10],rt=s[14],G=s[3],ut=s[7],_t=s[11],Dt=s[15];return r[0]=o*S+a*w+l*Y+c*G,r[4]=o*E+a*L+l*$+c*ut,r[8]=o*C+a*k+l*W+c*_t,r[12]=o*M+a*H+l*rt+c*Dt,r[1]=u*S+f*w+h*Y+p*G,r[5]=u*E+f*L+h*$+p*ut,r[9]=u*C+f*k+h*W+p*_t,r[13]=u*M+f*H+h*rt+p*Dt,r[2]=g*S+x*w+d*Y+m*G,r[6]=g*E+x*L+d*$+m*ut,r[10]=g*C+x*k+d*W+m*_t,r[14]=g*M+x*H+d*rt+m*Dt,r[3]=_*S+y*w+v*Y+b*G,r[7]=_*E+y*L+v*$+b*ut,r[11]=_*C+y*k+v*W+b*_t,r[15]=_*M+y*H+v*rt+b*Dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],p=t[14],g=t[3],x=t[7],d=t[11],m=t[15];return g*(+r*l*f-s*c*f-r*a*h+i*c*h+s*a*p-i*l*p)+x*(+e*l*p-e*c*h+r*o*h-s*o*p+s*c*u-r*l*u)+d*(+e*c*f-e*a*p-r*o*f+i*o*p+r*a*u-i*c*u)+m*(-s*a*u-e*l*f+e*a*h+s*o*f-i*o*h+i*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],p=t[11],g=t[12],x=t[13],d=t[14],m=t[15],_=f*d*c-x*h*c+x*l*p-a*d*p-f*l*m+a*h*m,y=g*h*c-u*d*c-g*l*p+o*d*p+u*l*m-o*h*m,v=u*x*c-g*f*c+g*a*p-o*x*p-u*a*m+o*f*m,b=g*f*l-u*x*l-g*a*h+o*x*h+u*a*d-o*f*d,S=e*_+i*y+s*v+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return t[0]=_*E,t[1]=(x*h*r-f*d*r-x*s*p+i*d*p+f*s*m-i*h*m)*E,t[2]=(a*d*r-x*l*r+x*s*c-i*d*c-a*s*m+i*l*m)*E,t[3]=(f*l*r-a*h*r-f*s*c+i*h*c+a*s*p-i*l*p)*E,t[4]=y*E,t[5]=(u*d*r-g*h*r+g*s*p-e*d*p-u*s*m+e*h*m)*E,t[6]=(g*l*r-o*d*r-g*s*c+e*d*c+o*s*m-e*l*m)*E,t[7]=(o*h*r-u*l*r+u*s*c-e*h*c-o*s*p+e*l*p)*E,t[8]=v*E,t[9]=(g*f*r-u*x*r-g*i*p+e*x*p+u*i*m-e*f*m)*E,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*m+e*a*m)*E,t[11]=(u*a*r-o*f*r-u*i*c+e*f*c+o*i*p-e*a*p)*E,t[12]=b*E,t[13]=(u*x*s-g*f*s+g*i*h-e*x*h-u*i*d+e*f*d)*E,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*d-e*a*d)*E,t[15]=(o*f*s-u*a*s+u*i*l-e*f*l-o*i*h+e*a*h)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,h=r*c,p=r*u,g=r*f,x=o*u,d=o*f,m=a*f,_=l*c,y=l*u,v=l*f,b=i.x,S=i.y,E=i.z;return s[0]=(1-(x+m))*b,s[1]=(p+v)*b,s[2]=(g-y)*b,s[3]=0,s[4]=(p-v)*S,s[5]=(1-(h+m))*S,s[6]=(d+_)*S,s[7]=0,s[8]=(g+y)*E,s[9]=(d-_)*E,s[10]=(1-(h+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Lr.set(s[0],s[1],s[2]).length(),o=Lr.set(s[4],s[5],s[6]).length(),a=Lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ci.copy(this);let c=1/r,u=1/o,f=1/a;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=u,Ci.elements[5]*=u,Ci.elements[6]*=u,Ci.elements[8]*=f,Ci.elements[9]*=f,Ci.elements[10]*=f,e.setFromRotationMatrix(Ci),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Pi,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(i-s),h=(e+t)/(e-t),p=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Pi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Bo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Pi,l=!1){let c=this.elements,u=2/(e-t),f=2/(i-s),h=-(e+t)/(e-t),p=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Pi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Bo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Lr=new U,Ci=new Zt,X0=new U(0,0,0),q0=new U(1,1,1),Es=new U,el=new U,jn=new U,od=new Zt,ad=new Un,dn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return od.makeRotationFromQuaternion(t),this.setFromRotationMatrix(od,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ad.setFromEuler(this),this.setFromQuaternion(ad,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var Us=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Y0=0,ld=new U,Dr=new Un,ji=new Zt,nl=new U,Io=new U,Z0=new U,$0=new Un,cd=new U(1,0,0),hd=new U(0,1,0),ud=new U(0,0,1),fd={type:"added"},J0={type:"removed"},Ur={type:"childadded",child:null},Jh={type:"childremoved",child:null},pn=class n extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=ro(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new dn,i=new Un,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new te}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.premultiply(Dr),this}rotateX(t){return this.rotateOnAxis(cd,t)}rotateY(t){return this.rotateOnAxis(hd,t)}rotateZ(t){return this.rotateOnAxis(ud,t)}translateOnAxis(t,e){return ld.copy(t).applyQuaternion(this.quaternion),this.position.add(ld.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cd,t)}translateY(t){return this.translateOnAxis(hd,t)}translateZ(t){return this.translateOnAxis(ud,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?nl.copy(t):nl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Io,nl,this.up):ji.lookAt(nl,Io,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),Dr.setFromRotationMatrix(ji),this.quaternion.premultiply(Dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fd),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(J0),Jh.child=t,this.dispatchEvent(Jh),Jh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fd),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,t,Z0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,$0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};pn.DEFAULT_UP=new U(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ri=new U,Qi=new U,Kh=new U,ts=new U,Nr=new U,Fr=new U,dd=new U,jh=new U,Qh=new U,tu=new U,eu=new xe,nu=new xe,iu=new xe,Ps=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ri.subVectors(t,e),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ri.subVectors(s,e),Qi.subVectors(i,e),Kh.subVectors(t,e);let o=Ri.dot(Ri),a=Ri.dot(Qi),l=Ri.dot(Kh),c=Qi.dot(Qi),u=Qi.dot(Kh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,p=(c*l-a*u)*h,g=(o*u-a*l)*h;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(o,ts.y),l.addScaledVector(a,ts.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return eu.setScalar(0),nu.setScalar(0),iu.setScalar(0),eu.fromBufferAttribute(t,e),nu.fromBufferAttribute(t,i),iu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(eu,r.x),o.addScaledVector(nu,r.y),o.addScaledVector(iu,r.z),o}static isFrontFacing(t,e,i,s){return Ri.subVectors(i,e),Qi.subVectors(t,e),Ri.cross(Qi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ri.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),Ri.cross(Qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Nr.subVectors(s,i),Fr.subVectors(r,i),jh.subVectors(t,i);let l=Nr.dot(jh),c=Fr.dot(jh);if(l<=0&&c<=0)return e.copy(i);Qh.subVectors(t,s);let u=Nr.dot(Qh),f=Fr.dot(Qh);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(Nr,o);tu.subVectors(t,r);let p=Nr.dot(tu),g=Fr.dot(tu);if(g>=0&&p<=g)return e.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Fr,a);let d=u*g-p*f;if(d<=0&&f-u>=0&&p-g>=0)return dd.subVectors(r,s),a=(f-u)/(f-u+(p-g)),e.copy(s).addScaledVector(dd,a);let m=1/(d+x+h);return o=x*m,a=h*m,e.copy(i).addScaledVector(Nr,o).addScaledVector(Fr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},il={h:0,s:0,l:0};function su(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ue.workingColorSpace){if(t=z0(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=su(o,r,t+1/3),this.g=su(o,r,t),this.b=su(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=_n){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){let i=wp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=Vr(t.r),this.g=Vr(t.g),this.b=Vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return ue.workingToColorSpace(Cn.copy(this),t),Math.round(le(Cn.r*255,0,255))*65536+Math.round(le(Cn.g*255,0,255))*256+Math.round(le(Cn.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Cn.copy(this),e);let i=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=_n){ue.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,i=Cn.g,s=Cn.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Cs),this.setHSL(Cs.h+t,Cs.s+e,Cs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Cs),t.getHSL(il);let i=zh(Cs.h,il.h,e),s=zh(Cs.s,il.s,e),r=zh(Cs.l,il.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new bt;bt.NAMES=wp;var K0=0,Bi=class extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=ro(),this.name="",this.type="Material",this.blending=Ls,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bl,this.blendDst=Ml,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(i.blending=this.blending),this.side!==ns&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==bl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ml&&(i.blendDst=this.blendDst),this.blendEquation!==Ds&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==nr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==er&&(i.stencilFail=this.stencilFail),this.stencilZFail!==er&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==er&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ii=class extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var sn=new U,sl=new Kt,j0=0,De=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xu,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)sl.fromBufferAttribute(this,e),sl.applyMatrix3(t),this.setXY(e,sl.x,sl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Co(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Vn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Co(e,this.array)),e}setX(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Co(e,this.array)),e}setY(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Co(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Co(e,this.array)),e}setW(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Vn(e,this.array),i=Vn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Vn(e,this.array),i=Vn(i,this.array),s=Vn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Vn(e,this.array),i=Vn(i,this.array),s=Vn(s,this.array),r=Vn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xu&&(t.usage=this.usage),t}};var sr=class extends De{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ho=class extends De{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var we=class extends De{constructor(t,e,i){super(new Float32Array(t),e,i)}},Q0=0,ui=new Zt,ru=new pn,kr=new U,Qn=new ti,Lo=new ti,fn=new U,Fe=class n extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=ro(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ou(t)?Ho:sr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,i){return ui.makeTranslation(t,e,i),this.applyMatrix4(ui),this}scale(t,e,i){return ui.makeScale(t,e,i),this.applyMatrix4(ui),this}lookAt(t){return ru.lookAt(t),ru.updateMatrix(),this.applyMatrix4(ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new we(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Lo.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(Qn.min,Lo.min),Qn.expandByPoint(fn),fn.addVectors(Qn.max,Lo.max),Qn.expandByPoint(fn)):(Qn.expandByPoint(Lo.min),Qn.expandByPoint(Lo.max))}Qn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)fn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(fn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)fn.fromBufferAttribute(a,c),l&&(kr.fromBufferAttribute(t,c),fn.add(kr)),s=Math.max(s,i.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new U,l[C]=new U;let c=new U,u=new U,f=new U,h=new Kt,p=new Kt,g=new Kt,x=new U,d=new U;function m(C,M,w){c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,M),f.fromBufferAttribute(i,w),h.fromBufferAttribute(r,C),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,w),u.sub(c),f.sub(c),p.sub(h),g.sub(h);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(L),d.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(L),a[C].add(x),a[M].add(x),a[w].add(x),l[C].add(d),l[M].add(d),l[w].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,M=_.length;C<M;++C){let w=_[C],L=w.start,k=w.count;for(let H=L,Y=L+k;H<Y;H+=3)m(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let y=new U,v=new U,b=new U,S=new U;function E(C){b.fromBufferAttribute(s,C),S.copy(b);let M=a[C];y.copy(M),y.sub(b.multiplyScalar(b.dot(M))).normalize(),v.crossVectors(S,M);let L=v.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,L)}for(let C=0,M=_.length;C<M;++C){let w=_[C],L=w.start,k=w.count;for(let H=L,Y=L+k;H<Y;H+=3)E(t.getX(H+0)),E(t.getX(H+1)),E(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,u=new U,f=new U;if(t)for(let h=0,p=t.count;h<p;h+=3){let g=t.getX(h+0),x=t.getX(h+1),d=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,d),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,d),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)fn.fromBufferAttribute(t,e),fn.normalize(),t.setXYZ(e,fn.x,fn.y,fn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),p=0,g=0;for(let x=0,d=l.length;x<d;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*u;for(let m=0;m<u;m++)h[g++]=c[p++]}return new De(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=t(h,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pd=new Zt,Qs=new ir,rl=new ei,md=new U,ol=new U,al=new U,ll=new U,ou=new U,cl=new U,gd=new U,hl=new U,ye=class extends pn{constructor(t=new Fe,e=new Ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){cl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(ou.fromBufferAttribute(f,t),o?cl.addScaledVector(ou,u):cl.addScaledVector(ou.sub(e),u))}e.add(cl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rl.copy(i.boundingSphere),rl.applyMatrix4(r),Qs.copy(t.ray).recast(t.near),!(rl.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(rl,md)===null||Qs.origin.distanceToSquared(md)>(t.far-t.near)**2))&&(pd.copy(r).invert(),Qs.copy(t.ray).applyMatrix4(pd),!(i.boundingBox!==null&&Qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Qs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let d=h[g],m=o[d.materialIndex],_=Math.max(d.start,p.start),y=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let v=_,b=y;v<b;v+=3){let S=a.getX(v),E=a.getX(v+1),C=a.getX(v+2);s=ul(this,m,t,i,c,u,f,S,E,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){let _=a.getX(d),y=a.getX(d+1),v=a.getX(d+2);s=ul(this,o,t,i,c,u,f,_,y,v),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let d=h[g],m=o[d.materialIndex],_=Math.max(d.start,p.start),y=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let v=_,b=y;v<b;v+=3){let S=v,E=v+1,C=v+2;s=ul(this,m,t,i,c,u,f,S,E,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){let _=d,y=d+1,v=d+2;s=ul(this,o,t,i,c,u,f,_,y,v),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function tg(n,t,e,i,s,r,o,a){let l;if(t.side===bn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ns,a),l===null)return null;hl.copy(a),hl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(hl);return c<e.near||c>e.far?null:{distance:c,point:hl.clone(),object:n}}function ul(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,ol),n.getVertexPosition(l,al),n.getVertexPosition(c,ll);let u=tg(n,t,e,i,ol,al,ll,gd);if(u){let f=new U;Ps.getBarycoord(gd,ol,al,ll,f),s&&(u.uv=Ps.getInterpolatedAttribute(s,a,l,c,f,new Kt)),r&&(u.uv1=Ps.getInterpolatedAttribute(r,a,l,c,f,new Kt)),o&&(u.normal=Ps.getInterpolatedAttribute(o,a,l,c,f,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new U,materialIndex:0};Ps.getNormal(ol,al,ll,h.normal),u.face=h,u.barycoord=f}return u}var qr=class n extends Fe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,p=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(f,2));function g(x,d,m,_,y,v,b,S,E,C,M){let w=v/E,L=b/C,k=v/2,H=b/2,Y=S/2,$=E+1,W=C+1,rt=0,G=0,ut=new U;for(let _t=0;_t<W;_t++){let Dt=_t*L-H;for(let se=0;se<$;se++){let Ie=se*w-k;ut[x]=Ie*_,ut[d]=Dt*y,ut[m]=Y,c.push(ut.x,ut.y,ut.z),ut[x]=0,ut[d]=0,ut[m]=S>0?1:-1,u.push(ut.x,ut.y,ut.z),f.push(se/E),f.push(1-_t/C),rt+=1}}for(let _t=0;_t<C;_t++)for(let Dt=0;Dt<E;Dt++){let se=h+Dt+$*_t,Ie=h+Dt+$*(_t+1),Oe=h+(Dt+1)+$*(_t+1),ve=h+(Dt+1)+$*_t;l.push(se,Ie,ve),l.push(Ie,Oe,ve),G+=6}a.addGroup(p,G,M),p+=G,h+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ur(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function In(n){let t={};for(let e=0;e<n.length;e++){let i=ur(n[e]);for(let s in i)t[s]=i[s]}return t}function eg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Bu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var ma={clone:ur,merge:In},ng=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ig=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ng,this.fragmentShader=ig,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ur(t.uniforms),this.uniformsGroups=eg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Go=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rs=new U,xd=new Kt,vd=new Kt,Rn=class extends Go{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Bh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tl*2*Math.atan(Math.tan(Bh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z)}getViewSize(t,e){return this.getViewBounds(t,xd,vd),e.subVectors(vd,xd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Bh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Or=-90,Br=1,Rl=class extends pn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Or,Br,t,e);s.layers=this.layers,this.add(s);let r=new Rn(Or,Br,t,e);r.layers=this.layers,this.add(r);let o=new Rn(Or,Br,t,e);o.layers=this.layers,this.add(o);let a=new Rn(Or,Br,t,e);a.layers=this.layers,this.add(a);let l=new Rn(Or,Br,t,e);l.layers=this.layers,this.add(l);let c=new Rn(Or,Br,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,h,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Wo=class extends Nn{constructor(t=[],e=cr,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pl=class extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Wo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qr(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:os});r.uniforms.tEquirect.value=e;let o=new ye(s,r),a=e.minFilter;return e.minFilter===pi&&(e.minFilter=rn),new Rl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},he=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},sg={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let d=e.getJointPose(x,i),m=this._getHandJoint(c,x);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new he;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Xo=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new bt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Zr=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var _d=new U,yd=new xe,bd=new xe,rg=new U,Md=new Zt,fl=new U,au=new ei,Sd=new Zt,lu=new ir,qo=class extends ye{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fu,this.bindMatrix=new Zt,this.bindMatrixInverse=new Zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ti),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,fl),this.boundingBox.expandByPoint(fl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ei),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,fl),this.boundingSphere.expandByPoint(fl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),au.copy(this.boundingSphere),au.applyMatrix4(s),t.ray.intersectsSphere(au)!==!1&&(Sd.copy(s).invert(),lu.copy(t.ray).applyMatrix4(Sd),!(this.boundingBox!==null&&lu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,lu)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new xe,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===fu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===up?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;yd.fromBufferAttribute(s.attributes.skinIndex,t),bd.fromBufferAttribute(s.attributes.skinWeight,t),_d.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=bd.getComponent(r);if(o!==0){let a=yd.getComponent(r);Md.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(rg.copy(_d).applyMatrix4(Md),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Il=class extends pn{constructor(){super(),this.isBone=!0,this.type="Bone"}},di=class extends Nn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Pn,u=Pn,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wd=new Zt,og=new Zt,Yo=class n{constructor(t=[],e=[]){this.uuid=ro(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Zt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:og;wd.multiplyMatrices(a,e[r]),wd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new di(e,t,t,ii,mi);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Il),this.bones.push(o),this.boneInverses.push(new Zt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},$r=class extends De{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zr=new Zt,Td=new Zt,dl=[],Ad=new ti,ag=new Zt,Do=new ye,Uo=new ei,Li=class extends ye{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $r(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ag)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zr),Ad.copy(t.boundingBox).applyMatrix4(zr),this.boundingBox.union(Ad)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zr),Uo.copy(t.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(Uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Do.geometry=this.geometry,Do.material=this.material,Do.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(i),t.ray.intersectsSphere(Uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),Td.multiplyMatrices(i,zr),Do.matrixWorld=Td,Do.raycast(t,dl);for(let o=0,a=dl.length;o<a;o++){let l=dl[o];l.instanceId=r,l.object=this,e.push(l)}dl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new di(new Float32Array(s*this.count),s,this.count,ac,mi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cu=new U,lg=new U,cg=new te,fi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=cu.subVectors(i,e).cross(lg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(cu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||cg.getNormalMatrix(t),s=this.coplanarPoint(cu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},tr=new ei,hg=new Kt(.5,.5),pl=new U,Jr=class{constructor(t=new fi,e=new fi,i=new fi,s=new fi,r=new fi,o=new fi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Pi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],p=r[7],g=r[8],x=r[9],d=r[10],m=r[11],_=r[12],y=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-o,p-u,m-g,b-_).normalize(),s[1].setComponents(c+o,p+u,m+g,b+_).normalize(),s[2].setComponents(c+a,p+f,m+x,b+y).normalize(),s[3].setComponents(c-a,p-f,m-x,b-y).normalize(),i)s[4].setComponents(l,h,d,v).normalize(),s[5].setComponents(c-l,p-h,m-d,b-v).normalize();else if(s[4].setComponents(c-l,p-h,m-d,b-v).normalize(),e===Pi)s[5].setComponents(c+l,p+h,m+d,b+v).normalize();else if(e===Bo)s[5].setComponents(l,h,d,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(t){tr.center.set(0,0,0);let e=hg.distanceTo(t.center);return tr.radius=.7071067811865476+e,tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(pl.x=s.normal.x>0?t.max.x:t.min.x,pl.y=s.normal.y>0?t.max.y:t.min.y,pl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Kr=class extends Bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ll=new U,Dl=new U,Ed=new Zt,No=new ir,ml=new ei,hu=new U,Cd=new U,Zo=class extends pn{constructor(t=new Fe,e=new Kr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Ll.fromBufferAttribute(e,s-1),Dl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Ll.distanceTo(Dl);t.setAttribute("lineDistance",new we(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ml.copy(i.boundingSphere),ml.applyMatrix4(s),ml.radius+=r,t.ray.intersectsSphere(ml)===!1)return;Ed.copy(s).invert(),No.copy(t.ray).applyMatrix4(Ed);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=p,d=g-1;x<d;x+=c){let m=u.getX(x),_=u.getX(x+1),y=gl(this,t,No,l,m,_,x);y&&e.push(y)}if(this.isLineLoop){let x=u.getX(g-1),d=u.getX(p),m=gl(this,t,No,l,x,d,g-1);m&&e.push(m)}}else{let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,d=g-1;x<d;x+=c){let m=gl(this,t,No,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=gl(this,t,No,l,g-1,p,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gl(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Ll.fromBufferAttribute(a,s),Dl.fromBufferAttribute(a,r),e.distanceSqToSegment(Ll,Dl,hu,Cd)>i)return;hu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(hu);if(!(c<t.near||c>t.far))return{distance:c,point:Cd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var $o=class extends Nn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},rr=class extends Nn{constructor(t,e,i=Hi,s,r,o,a=Pn,l=Pn,c,u=Gr,f=1){if(u!==Gr&&u!==io)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Jo=class extends Nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};function ug(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Tp(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=gg(n,t,r,e)),n.length>80*e){a=1/0,l=1/0;let u=-1/0,f=-1/0;for(let h=e;h<s;h+=e){let p=n[h],g=n[h+1];p<a&&(a=p),g<l&&(l=g),p>u&&(u=p),g>f&&(f=g)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Ko(r,o,e,a,l,c,0),o}function Tp(n,t,e,i,s){let r;if(s===Eg(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Rd(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Rd(o/i|0,n[o],n[o+1],r);return r&&jr(r,r.next)&&(Qo(r),r=r.next),r}function or(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(jr(e,e.next)||qe(e.prev,e,e.next)===0)){if(Qo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ko(n,t,e,i,s,r,o){if(!n)return;!o&&r&&bg(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?dg(n,i,s,r):fg(n)){t.push(l.i,n.i,c.i),Qo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=pg(or(n),t),Ko(n,t,e,i,s,r,2)):o===2&&mg(n,t,e,i,s,r):Ko(or(n),t,e,i,s,r,1);break}}}function fg(n){let t=n.prev,e=n,i=n.next;if(qe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=Math.min(s,r,o),f=Math.min(a,l,c),h=Math.max(s,r,o),p=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=p&&Fo(s,a,r,l,o,c,g.x,g.y)&&qe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function dg(n,t,e,i){let s=n.prev,r=n,o=n.next;if(qe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,h=o.y,p=Math.min(a,l,c),g=Math.min(u,f,h),x=Math.max(a,l,c),d=Math.max(u,f,h),m=vu(p,g,t,e,i),_=vu(x,d,t,e,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=m&&v&&v.z<=_;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=d&&y!==s&&y!==o&&Fo(a,u,l,f,c,h,y.x,y.y)&&qe(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=p&&v.x<=x&&v.y>=g&&v.y<=d&&v!==s&&v!==o&&Fo(a,u,l,f,c,h,v.x,v.y)&&qe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=d&&y!==s&&y!==o&&Fo(a,u,l,f,c,h,y.x,y.y)&&qe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=d&&v!==s&&v!==o&&Fo(a,u,l,f,c,h,v.x,v.y)&&qe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function pg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!jr(i,s)&&Ep(i,e,e.next,s)&&jo(i,s)&&jo(s,i)&&(t.push(i.i,e.i,s.i),Qo(e),Qo(e.next),e=n=s),e=e.next}while(e!==n);return or(e)}function mg(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&wg(o,a)){let l=Cp(o,a);o=or(o,o.next),l=or(l,l.next),Ko(o,t,e,i,s,r,0),Ko(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function gg(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Tp(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Sg(c))}s.sort(xg);for(let r=0;r<s.length;r++)e=vg(s[r],e);return e}function xg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function vg(n,t){let e=_g(n,t);if(!e)return t;let i=Cp(e,n);return or(i,i.next),or(e,e.next)}function _g(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(jr(n,e))return e;do{if(jr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Ap(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);jo(e,n)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&yg(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function yg(n,t){return qe(n.prev,n,t.prev)<0&&qe(t.next,n,n.next)<0}function bg(n,t,e,i){let s=n;do s.z===0&&(s.z=vu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Mg(s)}function Mg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function vu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Sg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ap(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Fo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Ap(n,t,e,i,s,r,o,a)}function wg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Tg(n,t)&&(jo(n,t)&&jo(t,n)&&Ag(n,t)&&(qe(n.prev,n,t.prev)||qe(n,t.prev,t))||jr(n,t)&&qe(n.prev,n,n.next)>0&&qe(t.prev,t,t.next)>0)}function qe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function jr(n,t){return n.x===t.x&&n.y===t.y}function Ep(n,t,e,i){let s=vl(qe(n,t,e)),r=vl(qe(n,t,i)),o=vl(qe(e,i,n)),a=vl(qe(e,i,t));return!!(s!==r&&o!==a||s===0&&xl(n,e,t)||r===0&&xl(n,i,t)||o===0&&xl(e,n,i)||a===0&&xl(e,t,i))}function xl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function vl(n){return n>0?1:n<0?-1:0}function Tg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Ep(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function jo(n,t){return qe(n.prev,n,n.next)<0?qe(n,t,n.next)>=0&&qe(n,n.prev,t)>=0:qe(n,t,n.prev)<0||qe(n,n.next,t)<0}function Ag(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Cp(n,t){let e=_u(n.i,n.x,n.y),i=_u(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Rd(n,t,e,i){let s=_u(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Qo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function _u(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Eg(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var yu=class{static triangulate(t,e,i=2){return ug(t,e,i)}},ta=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Pd(t),Id(i,t);let o=t.length;e.forEach(Pd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Id(i,e[l]);let a=yu.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Pd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Id(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var zi=class n extends Fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,f=t/a,h=e/l,p=[],g=[],x=[],d=[];for(let m=0;m<u;m++){let _=m*h-o;for(let y=0;y<c;y++){let v=y*f-r;g.push(v,-_,0),x.push(0,0,1),d.push(y/a),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let y=_+c*m,v=_+c*(m+1),b=_+1+c*(m+1),S=_+1+c*m;p.push(y,v,S),p.push(v,b,S)}this.setIndex(p),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(x,3)),this.setAttribute("uv",new we(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ea=class n extends Fe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new U,h=new U,p=[],g=[],x=[],d=[];for(let m=0;m<=i;m++){let _=[],y=m/i,v=0;m===0&&o===0?v=.5/e:m===i&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let S=b/e;f.x=-t*Math.cos(s+S*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(s+S*r)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),d.push(S+v,1-y),_.push(c++)}u.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let y=u[m][_+1],v=u[m][_],b=u[m+1][_],S=u[m+1][_+1];(m!==0||o>0)&&p.push(y,v,S),(m!==i-1||l<Math.PI)&&p.push(v,b,S)}this.setIndex(p),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(x,3)),this.setAttribute("uv",new we(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var na=class extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qr=class extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var rs=class extends Bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ns=class extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ul=class extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _l(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Cg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ar=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nl=class extends ar{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:du,endingEnd:du}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case pu:r=t,a=2*e-i;break;case mu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case pu:o=t,l=2*i-e;break;case mu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),x=g*g,d=x*g,m=-h*d+2*h*x-h*g,_=(1+h)*d+(-1.5-2*h)*x+(-.5+h)*g+1,y=(-1-p)*d+(1.5+p)*x+.5*g,v=p*d-p*x;for(let b=0;b!==a;++b)r[b]=m*o[u+b]+_*o[c+b]+y*o[l+b]+v*o[f+b];return r}},Fl=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},kl=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ni=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_l(e,this.TimeBufferType),this.values=_l(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:_l(t.times,Array),values:_l(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ko:e=this.InterpolantFactoryMethodDiscrete;break;case wl:e=this.InterpolantFactoryMethodLinear;break;case yl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ko;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return yl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Cg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===yl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,h=f-i,p=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[h+g]||x!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,h=o*i;for(let p=0;p!==i;++p)e[h+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=wl;var Fs=class extends ni{constructor(t,e,i){super(t,e,i)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=ko;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends ni{constructor(t,e,i,s){super(t,e,i,s)}};Ol.prototype.ValueTypeName="color";var Bl=class extends ni{constructor(t,e,i,s){super(t,e,i,s)}};Bl.prototype.ValueTypeName="number";var zl=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Un.slerpFlat(r,0,o,c-a,o,c,l);return r}},ia=class extends ni{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new zl(this.times,this.values,this.getValueSize(),t)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends ni{constructor(t,e,i){super(t,e,i)}};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=ko;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends ni{constructor(t,e,i,s){super(t,e,i,s)}};Vl.prototype.ValueTypeName="vector";var Hl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Rp=new Hl,Gl=class{constructor(t){this.manager=t!==void 0?t:Rp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var to=class extends pn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},sa=class extends to{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},uu=new Zt,Ld=new U,Dd=new U,bu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jr,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Ld.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ld),Dd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dd),e.updateMatrixWorld(),uu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(uu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var lr=class extends Go{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mu=class extends bu{constructor(){super(new lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ra=class extends to{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Mu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},oa=class extends to{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Wl=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var zu="\\[\\]\\.:\\/",Rg=new RegExp("["+zu+"]","g"),Vu="[^"+zu+"]",Pg="[^"+zu.replace("\\.","")+"]",Ig=/((?:WC+[\/:])*)/.source.replace("WC",Vu),Lg=/(WCOD+)?/.source.replace("WCOD",Pg),Dg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vu),Ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vu),Ng=new RegExp("^"+Ig+Lg+Dg+Ug+"$"),Fg=["material","materials","bones","map"],Su=class{constructor(t,e,i){let s=i||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ne=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rg,"")}static parseTrackName(t){let e=Ng.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Fg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Su;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xb=new Float32Array(1);var Ud=new Zt,aa=class{constructor(t,e,i=0,s=1/0){this.ray=new ir(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Us,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ud.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ud),this}intersectObject(t,e=!0,i=[]){return wu(t,this,i,e),i.sort(Nd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)wu(t[s],this,i,e);return i.sort(Nd),i}};function Nd(n,t){return n.distance-t.distance}function wu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)wu(r[o],t,e,!0)}}function Hu(n,t,e,i){let s=kg(i);switch(e){case Uu:return n*t;case ac:return n*t/s.components*s.byteLength;case lc:return n*t/s.components*s.byteLength;case Fu:return n*t*2/s.components*s.byteLength;case cc:return n*t*2/s.components*s.byteLength;case Nu:return n*t*3/s.components*s.byteLength;case ii:return n*t*4/s.components*s.byteLength;case hc:return n*t*4/s.components*s.byteLength;case ha:case ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case fa:case da:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fc:case pc:return Math.max(n,16)*Math.max(t,8)/4;case uc:case dc:return Math.max(n,8)*Math.max(t,8)/2;case mc:case gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case yc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case bc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case wc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Lc:case Dc:case Uc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Nc:case Fc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case kc:case Oc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kg(n){switch(n){case Hn:case Pu:return{byteLength:1,components:1};case eo:case Iu:case as:return{byteLength:2,components:1};case rc:case oc:return{byteLength:2,components:4};case Hi:case sc:case mi:return{byteLength:4,components:1};case Lu:case Du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Qp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Wg(n){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<f.length;p++){let g=f[h],x=f[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,f[h]=x)}f.length=h+1;for(let p=0,g=f.length;p<g;p++){let x=f[p];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qg=`#ifdef USE_ALPHAHASH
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
#endif`,Yg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$g=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kg=`#ifdef USE_AOMAP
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
#endif`,jg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qg=`#ifdef USE_BATCHING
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
#endif`,tx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ex=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ix=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sx=`#ifdef USE_IRIDESCENCE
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
#endif`,rx=`#ifdef USE_BUMPMAP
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
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ux=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,px=`#define PI 3.141592653589793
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
} // validated`,mx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gx=`vec3 transformedNormal = objectNormal;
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
#endif`,xx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sx=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ex=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Px=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lx=`#ifdef USE_GRADIENTMAP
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
}`,Dx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fx=`uniform bool receiveShadow;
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
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hx=`PhysicalMaterial material;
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
#endif`,Gx=`struct PhysicalMaterial {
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
}`,Wx=`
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
#endif`,Xx=`#if defined( RE_IndirectDiffuse )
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
#endif`,qx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$x=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t1=`#if defined( USE_POINTS_UV )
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
#endif`,e1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o1=`#ifdef USE_MORPHTARGETS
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
#endif`,a1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,d1=`#ifdef USE_NORMALMAP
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
#endif`,p1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R1=`float getShadowMask() {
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
}`,P1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I1=`#ifdef USE_SKINNING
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
#endif`,L1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D1=`#ifdef USE_SKINNING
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
#endif`,U1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O1=`#ifdef USE_TRANSMISSION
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
#endif`,B1=`#ifdef USE_TRANSMISSION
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X1=`uniform sampler2D t2D;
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
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`#include <common>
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
}`,K1=`#if DEPTH_PACKING == 3200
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
}`,j1=`#define DISTANCE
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
}`,Q1=`#define DISTANCE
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ev=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`uniform float scale;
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,rv=`uniform vec3 diffuse;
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
}`,ov=`#define LAMBERT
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
}`,av=`#define LAMBERT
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
}`,lv=`#define MATCAP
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
}`,cv=`#define MATCAP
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
}`,hv=`#define NORMAL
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
}`,uv=`#define NORMAL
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
}`,fv=`#define PHONG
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
}`,dv=`#define PHONG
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
}`,pv=`#define STANDARD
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
}`,mv=`#define STANDARD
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
}`,gv=`#define TOON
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
}`,xv=`#define TOON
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
}`,vv=`uniform float size;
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
}`,_v=`uniform vec3 diffuse;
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
}`,yv=`#include <common>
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
}`,bv=`uniform vec3 color;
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
}`,Mv=`uniform float rotation;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Xg,alphahash_pars_fragment:qg,alphamap_fragment:Yg,alphamap_pars_fragment:Zg,alphatest_fragment:$g,alphatest_pars_fragment:Jg,aomap_fragment:Kg,aomap_pars_fragment:jg,batching_pars_vertex:Qg,batching_vertex:tx,begin_vertex:ex,beginnormal_vertex:nx,bsdfs:ix,iridescence_fragment:sx,bumpmap_pars_fragment:rx,clipping_planes_fragment:ox,clipping_planes_pars_fragment:ax,clipping_planes_pars_vertex:lx,clipping_planes_vertex:cx,color_fragment:hx,color_pars_fragment:ux,color_pars_vertex:fx,color_vertex:dx,common:px,cube_uv_reflection_fragment:mx,defaultnormal_vertex:gx,displacementmap_pars_vertex:xx,displacementmap_vertex:vx,emissivemap_fragment:_x,emissivemap_pars_fragment:yx,colorspace_fragment:bx,colorspace_pars_fragment:Mx,envmap_fragment:Sx,envmap_common_pars_fragment:wx,envmap_pars_fragment:Tx,envmap_pars_vertex:Ax,envmap_physical_pars_fragment:kx,envmap_vertex:Ex,fog_vertex:Cx,fog_pars_vertex:Rx,fog_fragment:Px,fog_pars_fragment:Ix,gradientmap_pars_fragment:Lx,lightmap_pars_fragment:Dx,lights_lambert_fragment:Ux,lights_lambert_pars_fragment:Nx,lights_pars_begin:Fx,lights_toon_fragment:Ox,lights_toon_pars_fragment:Bx,lights_phong_fragment:zx,lights_phong_pars_fragment:Vx,lights_physical_fragment:Hx,lights_physical_pars_fragment:Gx,lights_fragment_begin:Wx,lights_fragment_maps:Xx,lights_fragment_end:qx,logdepthbuf_fragment:Yx,logdepthbuf_pars_fragment:Zx,logdepthbuf_pars_vertex:$x,logdepthbuf_vertex:Jx,map_fragment:Kx,map_pars_fragment:jx,map_particle_fragment:Qx,map_particle_pars_fragment:t1,metalnessmap_fragment:e1,metalnessmap_pars_fragment:n1,morphinstance_vertex:i1,morphcolor_vertex:s1,morphnormal_vertex:r1,morphtarget_pars_vertex:o1,morphtarget_vertex:a1,normal_fragment_begin:l1,normal_fragment_maps:c1,normal_pars_fragment:h1,normal_pars_vertex:u1,normal_vertex:f1,normalmap_pars_fragment:d1,clearcoat_normal_fragment_begin:p1,clearcoat_normal_fragment_maps:m1,clearcoat_pars_fragment:g1,iridescence_pars_fragment:x1,opaque_fragment:v1,packing:_1,premultiplied_alpha_fragment:y1,project_vertex:b1,dithering_fragment:M1,dithering_pars_fragment:S1,roughnessmap_fragment:w1,roughnessmap_pars_fragment:T1,shadowmap_pars_fragment:A1,shadowmap_pars_vertex:E1,shadowmap_vertex:C1,shadowmask_pars_fragment:R1,skinbase_vertex:P1,skinning_pars_vertex:I1,skinning_vertex:L1,skinnormal_vertex:D1,specularmap_fragment:U1,specularmap_pars_fragment:N1,tonemapping_fragment:F1,tonemapping_pars_fragment:k1,transmission_fragment:O1,transmission_pars_fragment:B1,uv_pars_fragment:z1,uv_pars_vertex:V1,uv_vertex:H1,worldpos_vertex:G1,background_vert:W1,background_frag:X1,backgroundCube_vert:q1,backgroundCube_frag:Y1,cube_vert:Z1,cube_frag:$1,depth_vert:J1,depth_frag:K1,distanceRGBA_vert:j1,distanceRGBA_frag:Q1,equirect_vert:tv,equirect_frag:ev,linedashed_vert:nv,linedashed_frag:iv,meshbasic_vert:sv,meshbasic_frag:rv,meshlambert_vert:ov,meshlambert_frag:av,meshmatcap_vert:lv,meshmatcap_frag:cv,meshnormal_vert:hv,meshnormal_frag:uv,meshphong_vert:fv,meshphong_frag:dv,meshphysical_vert:pv,meshphysical_frag:mv,meshtoon_vert:gv,meshtoon_frag:xv,points_vert:vv,points_frag:_v,shadow_vert:yv,shadow_frag:bv,sprite_vert:Mv,sprite_frag:Sv},dt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Gi={basic:{uniforms:In([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:In([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new bt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:In([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:In([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:In([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new bt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:In([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:In([dt.points,dt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:In([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:In([dt.common,dt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:In([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:In([dt.sprite,dt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:In([dt.common,dt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:In([dt.lights,dt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Gi.physical={uniforms:In([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var zc={r:0,b:0,g:0},fr=new dn,wv=new Zt;function Tv(n,t,e,i,s,r,o){let a=new bt(0),l=r===!0?0:1,c,u,f=null,h=0,p=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,b=g(y);b===null?m(a,l):b&&b.isColor&&(m(b,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(y,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===la)?(u===void 0&&(u=new ye(new qr(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:ur(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),fr.copy(v.backgroundRotation),fr.x*=-1,fr.y*=-1,fr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wv.makeRotationFromEuler(fr)),u.material.toneMapped=ue.getTransfer(b.colorSpace)!==Se,(f!==b||h!==b.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=b,h=b.version,p=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new ye(new zi(2,2),new Ke({name:"BackgroundMaterial",uniforms:ur(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ue.getTransfer(b.colorSpace)!==Se,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||h!==b.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=b,h=b.version,p=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,v){y.getRGB(zc,Bu(n)),i.buffers.color.setClear(zc.r,zc.g,zc.b,v,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:x,addToRenderList:d,dispose:_}}function Av(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(w,L,k,H,Y){let $=!1,W=f(H,k,L);r!==W&&(r=W,c(r.object)),$=p(w,H,k,Y),$&&g(w,H,k,Y),Y!==null&&t.update(Y,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,v(w,L,k,H),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function u(w){return n.deleteVertexArray(w)}function f(w,L,k){let H=k.wireframe===!0,Y=i[w.id];Y===void 0&&(Y={},i[w.id]=Y);let $=Y[L.id];$===void 0&&($={},Y[L.id]=$);let W=$[H];return W===void 0&&(W=h(l()),$[H]=W),W}function h(w){let L=[],k=[],H=[];for(let Y=0;Y<e;Y++)L[Y]=0,k[Y]=0,H[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:H,object:w,attributes:{},index:null}}function p(w,L,k,H){let Y=r.attributes,$=L.attributes,W=0,rt=k.getAttributes();for(let G in rt)if(rt[G].location>=0){let _t=Y[G],Dt=$[G];if(Dt===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(Dt=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(Dt=w.instanceColor)),_t===void 0||_t.attribute!==Dt||Dt&&_t.data!==Dt.data)return!0;W++}return r.attributesNum!==W||r.index!==H}function g(w,L,k,H){let Y={},$=L.attributes,W=0,rt=k.getAttributes();for(let G in rt)if(rt[G].location>=0){let _t=$[G];_t===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(_t=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(_t=w.instanceColor));let Dt={};Dt.attribute=_t,_t&&_t.data&&(Dt.data=_t.data),Y[G]=Dt,W++}r.attributes=Y,r.attributesNum=W,r.index=H}function x(){let w=r.newAttributes;for(let L=0,k=w.length;L<k;L++)w[L]=0}function d(w){m(w,0)}function m(w,L){let k=r.newAttributes,H=r.enabledAttributes,Y=r.attributeDivisors;k[w]=1,H[w]===0&&(n.enableVertexAttribArray(w),H[w]=1),Y[w]!==L&&(n.vertexAttribDivisor(w,L),Y[w]=L)}function _(){let w=r.newAttributes,L=r.enabledAttributes;for(let k=0,H=L.length;k<H;k++)L[k]!==w[k]&&(n.disableVertexAttribArray(k),L[k]=0)}function y(w,L,k,H,Y,$,W){W===!0?n.vertexAttribIPointer(w,L,k,Y,$):n.vertexAttribPointer(w,L,k,H,Y,$)}function v(w,L,k,H){x();let Y=H.attributes,$=k.getAttributes(),W=L.defaultAttributeValues;for(let rt in $){let G=$[rt];if(G.location>=0){let ut=Y[rt];if(ut===void 0&&(rt==="instanceMatrix"&&w.instanceMatrix&&(ut=w.instanceMatrix),rt==="instanceColor"&&w.instanceColor&&(ut=w.instanceColor)),ut!==void 0){let _t=ut.normalized,Dt=ut.itemSize,se=t.get(ut);if(se===void 0)continue;let Ie=se.buffer,Oe=se.type,ve=se.bytesPerElement,J=Oe===n.INT||Oe===n.UNSIGNED_INT||ut.gpuType===sc;if(ut.isInterleavedBufferAttribute){let tt=ut.data,At=tt.stride,Yt=ut.offset;if(tt.isInstancedInterleavedBuffer){for(let kt=0;kt<G.locationSize;kt++)m(G.location+kt,tt.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let kt=0;kt<G.locationSize;kt++)d(G.location+kt);n.bindBuffer(n.ARRAY_BUFFER,Ie);for(let kt=0;kt<G.locationSize;kt++)y(G.location+kt,Dt/G.locationSize,Oe,_t,At*ve,(Yt+Dt/G.locationSize*kt)*ve,J)}else{if(ut.isInstancedBufferAttribute){for(let tt=0;tt<G.locationSize;tt++)m(G.location+tt,ut.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let tt=0;tt<G.locationSize;tt++)d(G.location+tt);n.bindBuffer(n.ARRAY_BUFFER,Ie);for(let tt=0;tt<G.locationSize;tt++)y(G.location+tt,Dt/G.locationSize,Oe,_t,Dt*ve,Dt/G.locationSize*tt*ve,J)}}else if(W!==void 0){let _t=W[rt];if(_t!==void 0)switch(_t.length){case 2:n.vertexAttrib2fv(G.location,_t);break;case 3:n.vertexAttrib3fv(G.location,_t);break;case 4:n.vertexAttrib4fv(G.location,_t);break;default:n.vertexAttrib1fv(G.location,_t)}}}}_()}function b(){C();for(let w in i){let L=i[w];for(let k in L){let H=L[k];for(let Y in H)u(H[Y].object),delete H[Y];delete L[k]}delete i[w]}}function S(w){if(i[w.id]===void 0)return;let L=i[w.id];for(let k in L){let H=L[k];for(let Y in H)u(H[Y].object),delete H[Y];delete L[k]}delete i[w.id]}function E(w){for(let L in i){let k=i[L];if(k[w.id]===void 0)continue;let H=k[w.id];for(let Y in H)u(H[Y].object),delete H[Y];delete k[w.id]}}function C(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:d,disableUnusedAttributes:_}}function Ev(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),e.update(u,i,f))}function a(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];e.update(p,i,1)}function l(c,u,f,h){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*h[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Cv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==ii&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===as&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Hn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==mi&&!C)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:b,maxSamples:S}}function Rv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new fi,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||i!==0||s;return s=h,i=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,p){let g=f.clippingPlanes,x=f.clipIntersection,d=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||r&&!d)r?u(null):c();else{let _=r?0:i,y=_*4,v=m.clippingState||null;l.value=v,v=u(g,h,y,p);for(let b=0;b!==y;++b)v[b]=e[b];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,p,g){let x=f!==null?f.length:0,d=null;if(x!==0){if(d=l.value,g!==!0||d===null){let m=p+x*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(d===null||d.length<m)&&(d=new Float32Array(m));for(let y=0,v=p;y!==x;++y,v+=4)o.copy(f[y]).applyMatrix4(_,a),o.normal.toArray(d,v),d[v+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}function Pv(n){let t=new WeakMap;function e(o,a){return a===ec?o.mapping=cr:a===nc&&(o.mapping=hr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ec||a===nc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Pl(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ao=4,Pp=[.125,.215,.35,.446,.526,.582],mr=20,Gu=new lr,Ip=new bt,Wu=null,Xu=0,qu=0,Yu=!1,pr=(1+Math.sqrt(5))/2,oo=1/pr,Lp=[new U(-pr,oo,0),new U(pr,oo,0),new U(-oo,0,pr),new U(oo,0,pr),new U(0,pr,-oo),new U(0,pr,oo),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Iv=new U,Gc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Iv}=r;Wu=this._renderer.getRenderTarget(),Xu=this._renderer.getActiveCubeFace(),qu=this._renderer.getActiveMipmapLevel(),Yu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Up(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wu,Xu,qu),this._renderer.xr.enabled=Yu,t.scissorTest=!1,Vc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===cr||t.mapping===hr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wu=this._renderer.getRenderTarget(),Xu=this._renderer.getActiveCubeFace(),qu=this._renderer.getActiveMipmapLevel(),Yu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:as,format:ii,colorSpace:is,depthBuffer:!1},s=Dp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dp(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lv(r)),this._blurMaterial=Dv(r,t,e)}return s}_compileMaterial(t){let e=new ye(this._lodPlanes[0],t);this._renderer.compile(e,Gu)}_sceneToCubeUV(t,e,i,s,r){let l=new Rn(90,1,e,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(Ip),f.toneMapping=Di,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new Ii({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),d=new ye(new qr,x),m=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,m=!0):(x.color.copy(Ip),m=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));let b=this._cubeSize;Vc(s,v*b,y>2?b:0,b,b),f.setRenderTarget(s),m&&f.render(d,l),f.render(t,l)}d.geometry.dispose(),d.material.dispose(),f.toneMapping=p,f.autoClear=h,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===cr||t.mapping===hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Np()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Up());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Vc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Gu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Lp[(s-r-1)%Lp.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new ye(this._lodPlanes[s],c),h=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*mr-1),x=r/g,d=isFinite(r)?1+Math.floor(u*x):mr;d>mr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${mr}`);let m=[],_=0;for(let E=0;E<mr;++E){let C=E/x,M=Math.exp(-C*C/2);m.push(M),E===0?_+=M:E<d&&(_+=2*M)}for(let E=0;E<m.length;E++)m[E]=m[E]/_;h.envMap.value=t.texture,h.samples.value=d,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:y}=this;h.dTheta.value=g,h.mipInt.value=y-i;let v=this._sizeLods[s],b=3*v*(s>y-ao?s-y+ao:0),S=4*(this._cubeSize-v);Vc(e,b,S,3*v,2*v),l.setRenderTarget(e),l.render(f,Gu)}};function Lv(n){let t=[],e=[],i=[],s=n,r=n-ao+1+Pp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-ao?l=Pp[o-n+ao-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,g=6,x=3,d=2,m=1,_=new Float32Array(x*g*p),y=new Float32Array(d*g*p),v=new Float32Array(m*g*p);for(let S=0;S<p;S++){let E=S%3*2/3-1,C=S>2?0:-1,M=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];_.set(M,x*g*S),y.set(h,d*g*S);let w=[S,S,S,S,S,S];v.set(w,m*g*S)}let b=new Fe;b.setAttribute("position",new De(_,x)),b.setAttribute("uv",new De(y,d)),b.setAttribute("faceIndex",new De(v,m)),t.push(b),s>ao&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Dp(n,t,e){let i=new yn(n,t,e);return i.texture.mapping=la,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Dv(n,t,e){let i=new Float32Array(mr),s=new U(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sf(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function Up(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sf(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function Np(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function sf(){return`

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
	`}function Uv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===ec||l===nc,u=l===cr||l===hr;if(c||u){let f=t.get(a),h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Gc(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new Gc(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Nv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Wr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Fv(n,t,e,i){let s={},r=new WeakMap;function o(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete s[h.id];let p=r.get(h);p&&(t.remove(p),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function l(f){let h=f.attributes;for(let p in h)t.update(h[p],n.ARRAY_BUFFER)}function c(f){let h=[],p=f.index,g=f.attributes.position,x=0;if(p!==null){let _=p.array;x=p.version;for(let y=0,v=_.length;y<v;y+=3){let b=_[y+0],S=_[y+1],E=_[y+2];h.push(b,S,S,E,E,b)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let b=y+0,S=y+1,E=y+2;h.push(b,S,S,E,E,b)}}else return;let d=new(Ou(h)?Ho:sr)(h,1);d.version=x;let m=r.get(f);m&&t.remove(m),r.set(f,d)}function u(f){let h=r.get(f);if(h){let p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function kv(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,p){n.drawElements(i,p,r,h*o),e.update(p,i,1)}function c(h,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,h*o,g),e.update(p,i,g))}function u(h,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,h,0,g);let d=0;for(let m=0;m<g;m++)d+=p[m];e.update(d,i,1)}function f(h,p,g,x){if(g===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<h.length;m++)c(h[m]/o,p[m],x[m]);else{d.multiDrawElementsInstancedWEBGL(i,p,0,r,h,0,x,0,g);let m=0;for(let _=0;_<g;_++)m+=p[_]*x[_];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Ov(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Bv(n,t,e){let i=new WeakMap,s=new xe;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==f){let M=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*b*4*f),E=new Vo(S,v,b,f);E.type=mi,E.needsUpdate=!0;let C=y*4;for(let w=0;w<f;w++){let L=d[w],k=m[w],H=_[w],Y=v*b*4*w;for(let $=0;$<L.count;$++){let W=$*C;p===!0&&(s.fromBufferAttribute(L,$),S[Y+W+0]=s.x,S[Y+W+1]=s.y,S[Y+W+2]=s.z,S[Y+W+3]=0),g===!0&&(s.fromBufferAttribute(k,$),S[Y+W+4]=s.x,S[Y+W+5]=s.y,S[Y+W+6]=s.z,S[Y+W+7]=0),x===!0&&(s.fromBufferAttribute(H,$),S[Y+W+8]=s.x,S[Y+W+9]=s.y,S[Y+W+10]=s.z,S[Y+W+11]=H.itemSize===4?s.w:1)}}h={count:f,texture:E,size:new Kt(v,b)},i.set(a,h),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function zv(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var tm=new Nn,Fp=new rr(1,1),em=new Vo,nm=new Cl,im=new Wo,kp=[],Op=[],Bp=new Float32Array(16),zp=new Float32Array(9),Vp=new Float32Array(4);function co(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=kp[s];if(r===void 0&&(r=new Float32Array(s),kp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function ln(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function cn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Xc(n,t){let e=Op[t];e===void 0&&(e=new Int32Array(t),Op[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Vv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2fv(this.addr,t),cn(e,t)}}function Gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;n.uniform3fv(this.addr,t),cn(e,t)}}function Wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4fv(this.addr,t),cn(e,t)}}function Xv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;Vp.set(i),n.uniformMatrix2fv(this.addr,!1,Vp),cn(e,i)}}function qv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;zp.set(i),n.uniformMatrix3fv(this.addr,!1,zp),cn(e,i)}}function Yv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;Bp.set(i),n.uniformMatrix4fv(this.addr,!1,Bp),cn(e,i)}}function Zv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function $v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2iv(this.addr,t),cn(e,t)}}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3iv(this.addr,t),cn(e,t)}}function Kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4iv(this.addr,t),cn(e,t)}}function jv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2uiv(this.addr,t),cn(e,t)}}function t_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3uiv(this.addr,t),cn(e,t)}}function e_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4uiv(this.addr,t),cn(e,t)}}function n_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Fp.compareFunction=ku,r=Fp):r=tm,e.setTexture2D(t||r,s)}function i_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||nm,s)}function s_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||im,s)}function r_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||em,s)}function o_(n){switch(n){case 5126:return Vv;case 35664:return Hv;case 35665:return Gv;case 35666:return Wv;case 35674:return Xv;case 35675:return qv;case 35676:return Yv;case 5124:case 35670:return Zv;case 35667:case 35671:return $v;case 35668:case 35672:return Jv;case 35669:case 35673:return Kv;case 5125:return jv;case 36294:return Qv;case 36295:return t_;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}function a_(n,t){n.uniform1fv(this.addr,t)}function l_(n,t){let e=co(t,this.size,2);n.uniform2fv(this.addr,e)}function c_(n,t){let e=co(t,this.size,3);n.uniform3fv(this.addr,e)}function h_(n,t){let e=co(t,this.size,4);n.uniform4fv(this.addr,e)}function u_(n,t){let e=co(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function f_(n,t){let e=co(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function d_(n,t){let e=co(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function p_(n,t){n.uniform1iv(this.addr,t)}function m_(n,t){n.uniform2iv(this.addr,t)}function g_(n,t){n.uniform3iv(this.addr,t)}function x_(n,t){n.uniform4iv(this.addr,t)}function v_(n,t){n.uniform1uiv(this.addr,t)}function __(n,t){n.uniform2uiv(this.addr,t)}function y_(n,t){n.uniform3uiv(this.addr,t)}function b_(n,t){n.uniform4uiv(this.addr,t)}function M_(n,t,e){let i=this.cache,s=t.length,r=Xc(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||tm,r[o])}function S_(n,t,e){let i=this.cache,s=t.length,r=Xc(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||nm,r[o])}function w_(n,t,e){let i=this.cache,s=t.length,r=Xc(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||im,r[o])}function T_(n,t,e){let i=this.cache,s=t.length,r=Xc(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||em,r[o])}function A_(n){switch(n){case 5126:return a_;case 35664:return l_;case 35665:return c_;case 35666:return h_;case 35674:return u_;case 35675:return f_;case 35676:return d_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return x_;case 5125:return v_;case 36294:return __;case 36295:return y_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return M_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return T_}}var $u=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=o_(e.type)}},Ju=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A_(e.type)}},Ku=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Zu=/(\w+)(\])?(\[|\.)?/g;function Hp(n,t){n.seq.push(t),n.map[t.id]=t}function E_(n,t,e){let i=n.name,s=i.length;for(Zu.lastIndex=0;;){let r=Zu.exec(i),o=Zu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Hp(e,c===void 0?new $u(a,n,t):new Ju(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Ku(a),Hp(e,f)),e=f}}}var lo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);E_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Gp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var C_=37297,R_=0;function P_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Wp=new te;function I_(n){ue._getMatrix(Wp,ue.workingColorSpace,n);let t=`mat3( ${Wp.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(n)){case Oo:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Xp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+P_(n.getShaderSource(t),a)}else return r}function L_(n,t){let e=I_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function D_(n,t){let e;switch(t){case sp:e="Linear";break;case rp:e="Reinhard";break;case op:e="Cineon";break;case ap:e="ACESFilmic";break;case cp:e="AgX";break;case hp:e="Neutral";break;case lp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Hc=new U;function U_(){ue.getLuminanceCoefficients(Hc);let n=Hc.x.toFixed(4),t=Hc.y.toFixed(4),e=Hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function F_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function k_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ga(n){return n!==""}function qp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var O_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(n){return n.replace(O_,z_)}var B_=new Map;function z_(n,t){let e=$t[t];if(e===void 0){let i=B_.get(t);if(i!==void 0)e=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ju(e)}var V_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zp(n){return n.replace(V_,H_)}function H_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $p(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function G_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Au?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Vi&&(t="SHADOWMAP_TYPE_VSM"),t}function W_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case cr:case hr:t="ENVMAP_TYPE_CUBE";break;case la:t="ENVMAP_TYPE_CUBE_UV";break}return t}function X_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===hr&&(t="ENVMAP_MODE_REFRACTION"),t}function q_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case tc:t="ENVMAP_BLENDING_MULTIPLY";break;case np:t="ENVMAP_BLENDING_MIX";break;case ip:t="ENVMAP_BLENDING_ADD";break}return t}function Y_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Z_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=G_(e),c=W_(e),u=X_(e),f=q_(e),h=Y_(e),p=N_(e),g=F_(r),x=s.createProgram(),d,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ga).join(`
`),d.length>0&&(d+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ga).join(`
`),m.length>0&&(m+=`
`)):(d=[$p(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),m=[$p(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?$t.tonemapping_pars_fragment:"",e.toneMapping!==Di?D_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,L_("linearToOutputTexel",e.outputColorSpace),U_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ga).join(`
`)),o=ju(o),o=qp(o,e),o=Yp(o,e),a=ju(a),a=qp(a,e),a=Yp(a,e),o=Zp(o),a=Zp(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,d=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,m=["#define varying in",e.glslVersion===pa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+d+o,v=_+m+a,b=Gp(s,s.VERTEX_SHADER,y),S=Gp(s,s.FRAGMENT_SHADER,v);s.attachShader(x,b),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(L){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(x)||"",H=s.getShaderInfoLog(b)||"",Y=s.getShaderInfoLog(S)||"",$=k.trim(),W=H.trim(),rt=Y.trim(),G=!0,ut=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,b,S);else{let _t=Xp(s,b,"vertex"),Dt=Xp(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+$+`
`+_t+`
`+Dt)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(W===""||rt==="")&&(ut=!1);ut&&(L.diagnostics={runnable:G,programLog:$,vertexShader:{log:W,prefix:d},fragmentShader:{log:rt,prefix:m}})}s.deleteShader(b),s.deleteShader(S),C=new lo(s,x),M=k_(s,x)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,C_)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=R_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=S,this}var $_=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new tf(t),e.set(t,i)),i}},tf=class{constructor(t){this.id=$_++,this.code=t,this.usedTimes=0}};function J_(n,t,e,i,s,r,o){let a=new Us,l=new Qu,c=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function d(M,w,L,k,H){let Y=k.fog,$=H.geometry,W=M.isMeshStandardMaterial?k.environment:null,rt=(M.isMeshStandardMaterial?e:t).get(M.envMap||W),G=rt&&rt.mapping===la?rt.image.height:null,ut=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let _t=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Dt=_t!==void 0?_t.length:0,se=0;$.morphAttributes.position!==void 0&&(se=1),$.morphAttributes.normal!==void 0&&(se=2),$.morphAttributes.color!==void 0&&(se=3);let Ie,Oe,ve,J;if(ut){let _e=Gi[ut];Ie=_e.vertexShader,Oe=_e.fragmentShader}else Ie=M.vertexShader,Oe=M.fragmentShader,l.update(M),ve=l.getVertexShaderID(M),J=l.getFragmentShaderID(M);let tt=n.getRenderTarget(),At=n.state.buffers.depth.getReversed(),Yt=H.isInstancedMesh===!0,kt=H.isBatchedMesh===!0,ce=!!M.map,An=!!M.matcap,I=!!rt,Be=!!M.aoMap,Qt=!!M.lightMap,Gt=!!M.bumpMap,Rt=!!M.normalMap,ze=!!M.displacementMap,Pt=!!M.emissiveMap,ie=!!M.metalnessMap,un=!!M.roughnessMap,Qe=M.anisotropy>0,R=M.clearcoat>0,T=M.dispersion>0,O=M.iridescence>0,Z=M.sheen>0,Q=M.transmission>0,q=Qe&&!!M.anisotropyMap,Ft=R&&!!M.clearcoatMap,ht=R&&!!M.clearcoatNormalMap,It=R&&!!M.clearcoatRoughnessMap,Ut=O&&!!M.iridescenceMap,ot=O&&!!M.iridescenceThicknessMap,vt=Z&&!!M.sheenColorMap,Ht=Z&&!!M.sheenRoughnessMap,Nt=!!M.specularMap,gt=!!M.specularColorMap,ee=!!M.specularIntensityMap,D=Q&&!!M.transmissionMap,at=Q&&!!M.thicknessMap,ft=!!M.gradientMap,wt=!!M.alphaMap,nt=M.alphaTest>0,K=!!M.alphaHash,Ct=!!M.extensions,Jt=Di;M.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Jt=n.toneMapping);let Le={shaderID:ut,shaderType:M.type,shaderName:M.name,vertexShader:Ie,fragmentShader:Oe,defines:M.defines,customVertexShaderID:ve,customFragmentShaderID:J,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:kt,batchingColor:kt&&H._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&H.instanceColor!==null,instancingMorph:Yt&&H.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:is,alphaToCoverage:!!M.alphaToCoverage,map:ce,matcap:An,envMap:I,envMapMode:I&&rt.mapping,envMapCubeUVHeight:G,aoMap:Be,lightMap:Qt,bumpMap:Gt,normalMap:Rt,displacementMap:h&&ze,emissiveMap:Pt,normalMapObjectSpace:Rt&&M.normalMapType===pp,normalMapTangentSpace:Rt&&M.normalMapType===Bc,metalnessMap:ie,roughnessMap:un,anisotropy:Qe,anisotropyMap:q,clearcoat:R,clearcoatMap:Ft,clearcoatNormalMap:ht,clearcoatRoughnessMap:It,dispersion:T,iridescence:O,iridescenceMap:Ut,iridescenceThicknessMap:ot,sheen:Z,sheenColorMap:vt,sheenRoughnessMap:Ht,specularMap:Nt,specularColorMap:gt,specularIntensityMap:ee,transmission:Q,transmissionMap:D,thicknessMap:at,gradientMap:ft,opaque:M.transparent===!1&&M.blending===Ls&&M.alphaToCoverage===!1,alphaMap:wt,alphaTest:nt,alphaHash:K,combine:M.combine,mapUv:ce&&x(M.map.channel),aoMapUv:Be&&x(M.aoMap.channel),lightMapUv:Qt&&x(M.lightMap.channel),bumpMapUv:Gt&&x(M.bumpMap.channel),normalMapUv:Rt&&x(M.normalMap.channel),displacementMapUv:ze&&x(M.displacementMap.channel),emissiveMapUv:Pt&&x(M.emissiveMap.channel),metalnessMapUv:ie&&x(M.metalnessMap.channel),roughnessMapUv:un&&x(M.roughnessMap.channel),anisotropyMapUv:q&&x(M.anisotropyMap.channel),clearcoatMapUv:Ft&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ht&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&x(M.sheenRoughnessMap.channel),specularMapUv:Nt&&x(M.specularMap.channel),specularColorMapUv:gt&&x(M.specularColorMap.channel),specularIntensityMapUv:ee&&x(M.specularIntensityMap.channel),transmissionMapUv:D&&x(M.transmissionMap.channel),thicknessMapUv:at&&x(M.thicknessMap.channel),alphaMapUv:wt&&x(M.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Rt||Qe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!$.attributes.uv&&(ce||wt),fog:!!Y,useFog:M.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:At,skinning:H.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Dt,morphTextureStride:se,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Jt,decodeVideoTexture:ce&&M.map.isVideoTexture===!0&&ue.getTransfer(M.map.colorSpace)===Se,decodeVideoTextureEmissive:Pt&&M.emissiveMap.isVideoTexture===!0&&ue.getTransfer(M.emissiveMap.colorSpace)===Se,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ye,flipSided:M.side===bn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ct&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&M.extensions.multiDraw===!0||kt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function m(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)w.push(L),w.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(_(w,M),y(w,M),w.push(n.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function _(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function y(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let w=g[M.type],L;if(w){let k=Gi[w];L=ma.clone(k.uniforms)}else L=M.uniforms;return L}function b(M,w){let L;for(let k=0,H=u.length;k<H;k++){let Y=u[k];if(Y.cacheKey===w){L=Y,++L.usedTimes;break}}return L===void 0&&(L=new Z_(n,w,M,r),u.push(L)),L}function S(M){if(--M.usedTimes===0){let w=u.indexOf(M);u[w]=u[u.length-1],u.pop(),M.destroy()}}function E(M){l.remove(M)}function C(){l.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:u,dispose:C}}function K_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function j_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Jp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Kp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,h,p,g,x,d){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:h,material:p,groupOrder:g,renderOrder:f.renderOrder,z:x,group:d},n[t]=m):(m.id=f.id,m.object=f,m.geometry=h,m.material=p,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=x,m.group=d),t++,m}function a(f,h,p,g,x,d){let m=o(f,h,p,g,x,d);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):e.push(m)}function l(f,h,p,g,x,d){let m=o(f,h,p,g,x,d);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function c(f,h){e.length>1&&e.sort(f||j_),i.length>1&&i.sort(h||Jp),s.length>1&&s.sort(h||Jp)}function u(){for(let f=t,h=n.length;f<h;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Q_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Kp,n.set(i,[o])):s>=r.length?(o=new Kp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ty(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new bt};break;case"SpotLight":e={position:new U,direction:new U,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function ey(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ny=0;function iy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function sy(n){let t=new ty,e=ey(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new Zt,o=new Zt;function a(c){let u=0,f=0,h=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,g=0,x=0,d=0,m=0,_=0,y=0,v=0,b=0,S=0,E=0;c.sort(iy);for(let M=0,w=c.length;M<w;M++){let L=c[M],k=L.color,H=L.intensity,Y=L.distance,$=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=k.r*H,f+=k.g*H,h+=k.b*H;else if(L.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],H);E++}else if(L.isDirectionalLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let rt=L.shadow,G=e.get(L);G.shadowIntensity=rt.intensity,G.shadowBias=rt.bias,G.shadowNormalBias=rt.normalBias,G.shadowRadius=rt.radius,G.shadowMapSize=rt.mapSize,i.directionalShadow[p]=G,i.directionalShadowMap[p]=$,i.directionalShadowMatrix[p]=L.shadow.matrix,_++}i.directional[p]=W,p++}else if(L.isSpotLight){let W=t.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(k).multiplyScalar(H),W.distance=Y,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[x]=W;let rt=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,rt.updateMatrices(L),L.castShadow&&S++),i.spotLightMatrix[x]=rt.matrix,L.castShadow){let G=e.get(L);G.shadowIntensity=rt.intensity,G.shadowBias=rt.bias,G.shadowNormalBias=rt.normalBias,G.shadowRadius=rt.radius,G.shadowMapSize=rt.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=$,v++}x++}else if(L.isRectAreaLight){let W=t.get(L);W.color.copy(k).multiplyScalar(H),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[d]=W,d++}else if(L.isPointLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){let rt=L.shadow,G=e.get(L);G.shadowIntensity=rt.intensity,G.shadowBias=rt.bias,G.shadowNormalBias=rt.normalBias,G.shadowRadius=rt.radius,G.shadowMapSize=rt.mapSize,G.shadowCameraNear=rt.camera.near,G.shadowCameraFar=rt.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=$,i.pointShadowMatrix[g]=L.shadow.matrix,y++}i.point[g]=W,g++}else if(L.isHemisphereLight){let W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(H),W.groundColor.copy(L.groundColor).multiplyScalar(H),i.hemi[m]=W,m++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=dt.LTC_FLOAT_1,i.rectAreaLTC2=dt.LTC_FLOAT_2):(i.rectAreaLTC1=dt.LTC_HALF_1,i.rectAreaLTC2=dt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let C=i.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==d||C.hemiLength!==m||C.numDirectionalShadows!==_||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==b||C.numLightProbes!==E)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=d,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+b-S,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,C.directionalLength=p,C.pointLength=g,C.spotLength=x,C.rectAreaLength=d,C.hemiLength=m,C.numDirectionalShadows=_,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=b,C.numLightProbes=E,i.version=ny++)}function l(c,u){let f=0,h=0,p=0,g=0,x=0,d=u.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let y=c[m];if(y.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(d),f++}else if(y.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(d),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(d),p++}else if(y.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(d),o.identity(),r.copy(y.matrixWorld),r.premultiply(d),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=i.point[h];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(d),h++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(d),x++}}}return{setup:a,setupView:l,state:i}}function jp(n){let t=new sy(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ry(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new jp(n),t.set(s,[a])):r>=o.length?(a=new jp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var oy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ay=`uniform sampler2D shadow_pass;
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
}`;function ly(n,t,e){let i=new Jr,s=new Kt,r=new Kt,o=new xe,a=new Ns({depthPacking:so}),l=new Ul,c={},u=e.maxTextureSize,f={[ns]:bn,[bn]:ns,[Ye]:Ye},h=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:oy,fragmentShader:ay}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new Fe;g.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ye(g,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Au;let m=this.type;this.render=function(S,E,C){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;let M=n.getRenderTarget(),w=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),k=n.state;k.setBlending(os),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let H=m!==Vi&&this.type===Vi,Y=m===Vi&&this.type!==Vi;for(let $=0,W=S.length;$<W;$++){let rt=S[$],G=rt.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ut=G.getFrameExtents();if(s.multiply(ut),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ut.x),s.x=r.x*ut.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ut.y),s.y=r.y*ut.y,G.mapSize.y=r.y)),G.map===null||H===!0||Y===!0){let Dt=this.type!==Vi?{minFilter:Pn,magFilter:Pn}:{};G.map!==null&&G.map.dispose(),G.map=new yn(s.x,s.y,Dt),G.map.texture.name=rt.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let _t=G.getViewportCount();for(let Dt=0;Dt<_t;Dt++){let se=G.getViewport(Dt);o.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),k.viewport(o),G.updateMatrices(rt,Dt),i=G.getFrustum(),v(E,C,G.camera,rt,this.type)}G.isPointLightShadow!==!0&&this.type===Vi&&_(G,C),G.needsUpdate=!1}m=this.type,d.needsUpdate=!1,n.setRenderTarget(M,w,L)};function _(S,E){let C=t.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new yn(s.x,s.y)),h.uniforms.shadow_pass.value=S.map.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,C,h,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,C,p,x,null)}function y(S,E,C,M){let w=null,L=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)w=L;else if(w=C.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let k=w.uuid,H=E.uuid,Y=c[k];Y===void 0&&(Y={},c[k]=Y);let $=Y[H];$===void 0&&($=w.clone(),Y[H]=$,E.addEventListener("dispose",b)),w=$}if(w.visible=E.visible,w.wireframe=E.wireframe,M===Vi?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:f[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let k=n.properties.get(w);k.light=C}return w}function v(S,E,C,M,w){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===Vi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let H=t.update(S),Y=S.material;if(Array.isArray(Y)){let $=H.groups;for(let W=0,rt=$.length;W<rt;W++){let G=$[W],ut=Y[G.materialIndex];if(ut&&ut.visible){let _t=y(S,ut,M,w);S.onBeforeShadow(n,S,E,C,H,_t,G),n.renderBufferDirect(C,null,H,_t,S,G),S.onAfterShadow(n,S,E,C,H,_t,G)}}}else if(Y.visible){let $=y(S,Y,M,w);S.onBeforeShadow(n,S,E,C,H,$,null),n.renderBufferDirect(C,null,H,$,S,null),S.onAfterShadow(n,S,E,C,H,$,null)}}let k=S.children;for(let H=0,Y=k.length;H<Y;H++)v(k[H],E,C,M,w)}function b(S){S.target.removeEventListener("dispose",b);for(let C in c){let M=c[C],w=S.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}var cy={[Yl]:Zl,[$l]:jl,[Jl]:Ql,[nr]:Kl,[Zl]:Yl,[jl]:$l,[Ql]:Jl,[Kl]:nr};function hy(n,t){function e(){let D=!1,at=new xe,ft=null,wt=new xe(0,0,0,0);return{setMask:function(nt){ft!==nt&&!D&&(n.colorMask(nt,nt,nt,nt),ft=nt)},setLocked:function(nt){D=nt},setClear:function(nt,K,Ct,Jt,Le){Le===!0&&(nt*=Jt,K*=Jt,Ct*=Jt),at.set(nt,K,Ct,Jt),wt.equals(at)===!1&&(n.clearColor(nt,K,Ct,Jt),wt.copy(at))},reset:function(){D=!1,ft=null,wt.set(-1,0,0,0)}}}function i(){let D=!1,at=!1,ft=null,wt=null,nt=null;return{setReversed:function(K){if(at!==K){let Ct=t.get("EXT_clip_control");K?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),at=K;let Jt=nt;nt=null,this.setClear(Jt)}},getReversed:function(){return at},setTest:function(K){K?tt(n.DEPTH_TEST):At(n.DEPTH_TEST)},setMask:function(K){ft!==K&&!D&&(n.depthMask(K),ft=K)},setFunc:function(K){if(at&&(K=cy[K]),wt!==K){switch(K){case Yl:n.depthFunc(n.NEVER);break;case Zl:n.depthFunc(n.ALWAYS);break;case $l:n.depthFunc(n.LESS);break;case nr:n.depthFunc(n.LEQUAL);break;case Jl:n.depthFunc(n.EQUAL);break;case Kl:n.depthFunc(n.GEQUAL);break;case jl:n.depthFunc(n.GREATER);break;case Ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}wt=K}},setLocked:function(K){D=K},setClear:function(K){nt!==K&&(at&&(K=1-K),n.clearDepth(K),nt=K)},reset:function(){D=!1,ft=null,wt=null,nt=null,at=!1}}}function s(){let D=!1,at=null,ft=null,wt=null,nt=null,K=null,Ct=null,Jt=null,Le=null;return{setTest:function(_e){D||(_e?tt(n.STENCIL_TEST):At(n.STENCIL_TEST))},setMask:function(_e){at!==_e&&!D&&(n.stencilMask(_e),at=_e)},setFunc:function(_e,$i,Oi){(ft!==_e||wt!==$i||nt!==Oi)&&(n.stencilFunc(_e,$i,Oi),ft=_e,wt=$i,nt=Oi)},setOp:function(_e,$i,Oi){(K!==_e||Ct!==$i||Jt!==Oi)&&(n.stencilOp(_e,$i,Oi),K=_e,Ct=$i,Jt=Oi)},setLocked:function(_e){D=_e},setClear:function(_e){Le!==_e&&(n.clearStencil(_e),Le=_e)},reset:function(){D=!1,at=null,ft=null,wt=null,nt=null,K=null,Ct=null,Jt=null,Le=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},f={},h=new WeakMap,p=[],g=null,x=!1,d=null,m=null,_=null,y=null,v=null,b=null,S=null,E=new bt(0,0,0),C=0,M=!1,w=null,L=null,k=null,H=null,Y=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,rt=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=rt>=1):G.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=rt>=2);let ut=null,_t={},Dt=n.getParameter(n.SCISSOR_BOX),se=n.getParameter(n.VIEWPORT),Ie=new xe().fromArray(Dt),Oe=new xe().fromArray(se);function ve(D,at,ft,wt){let nt=new Uint8Array(4),K=n.createTexture();n.bindTexture(D,K),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ct=0;Ct<ft;Ct++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(at,0,n.RGBA,1,1,wt,0,n.RGBA,n.UNSIGNED_BYTE,nt):n.texImage2D(at+Ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,nt);return K}let J={};J[n.TEXTURE_2D]=ve(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),o.setFunc(nr),Gt(!1),Rt(Tu),tt(n.CULL_FACE),Be(os);function tt(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function At(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Yt(D,at){return f[D]!==at?(n.bindFramebuffer(D,at),f[D]=at,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=at),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=at),!0):!1}function kt(D,at){let ft=p,wt=!1;if(D){ft=h.get(at),ft===void 0&&(ft=[],h.set(at,ft));let nt=D.textures;if(ft.length!==nt.length||ft[0]!==n.COLOR_ATTACHMENT0){for(let K=0,Ct=nt.length;K<Ct;K++)ft[K]=n.COLOR_ATTACHMENT0+K;ft.length=nt.length,wt=!0}}else ft[0]!==n.BACK&&(ft[0]=n.BACK,wt=!0);wt&&n.drawBuffers(ft)}function ce(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let An={[Ds]:n.FUNC_ADD,[Bd]:n.FUNC_SUBTRACT,[zd]:n.FUNC_REVERSE_SUBTRACT};An[Vd]=n.MIN,An[Hd]=n.MAX;let I={[Gd]:n.ZERO,[Wd]:n.ONE,[Xd]:n.SRC_COLOR,[bl]:n.SRC_ALPHA,[Kd]:n.SRC_ALPHA_SATURATE,[$d]:n.DST_COLOR,[Yd]:n.DST_ALPHA,[qd]:n.ONE_MINUS_SRC_COLOR,[Ml]:n.ONE_MINUS_SRC_ALPHA,[Jd]:n.ONE_MINUS_DST_COLOR,[Zd]:n.ONE_MINUS_DST_ALPHA,[jd]:n.CONSTANT_COLOR,[Qd]:n.ONE_MINUS_CONSTANT_COLOR,[tp]:n.CONSTANT_ALPHA,[ep]:n.ONE_MINUS_CONSTANT_ALPHA};function Be(D,at,ft,wt,nt,K,Ct,Jt,Le,_e){if(D===os){x===!0&&(At(n.BLEND),x=!1);return}if(x===!1&&(tt(n.BLEND),x=!0),D!==Od){if(D!==d||_e!==M){if((m!==Ds||v!==Ds)&&(n.blendEquation(n.FUNC_ADD),m=Ds,v=Ds),_e)switch(D){case Ls:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ql:n.blendFunc(n.ONE,n.ONE);break;case Eu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ql:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Eu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}_=null,y=null,b=null,S=null,E.set(0,0,0),C=0,d=D,M=_e}return}nt=nt||at,K=K||ft,Ct=Ct||wt,(at!==m||nt!==v)&&(n.blendEquationSeparate(An[at],An[nt]),m=at,v=nt),(ft!==_||wt!==y||K!==b||Ct!==S)&&(n.blendFuncSeparate(I[ft],I[wt],I[K],I[Ct]),_=ft,y=wt,b=K,S=Ct),(Jt.equals(E)===!1||Le!==C)&&(n.blendColor(Jt.r,Jt.g,Jt.b,Le),E.copy(Jt),C=Le),d=D,M=!1}function Qt(D,at){D.side===Ye?At(n.CULL_FACE):tt(n.CULL_FACE);let ft=D.side===bn;at&&(ft=!ft),Gt(ft),D.blending===Ls&&D.transparent===!1?Be(os):Be(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let wt=D.stencilWrite;a.setTest(wt),wt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Pt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):At(n.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(D){w!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),w=D)}function Rt(D){D!==Fd?(tt(n.CULL_FACE),D!==L&&(D===Tu?n.cullFace(n.BACK):D===kd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):At(n.CULL_FACE),L=D}function ze(D){D!==k&&(W&&n.lineWidth(D),k=D)}function Pt(D,at,ft){D?(tt(n.POLYGON_OFFSET_FILL),(H!==at||Y!==ft)&&(n.polygonOffset(at,ft),H=at,Y=ft)):At(n.POLYGON_OFFSET_FILL)}function ie(D){D?tt(n.SCISSOR_TEST):At(n.SCISSOR_TEST)}function un(D){D===void 0&&(D=n.TEXTURE0+$-1),ut!==D&&(n.activeTexture(D),ut=D)}function Qe(D,at,ft){ft===void 0&&(ut===null?ft=n.TEXTURE0+$-1:ft=ut);let wt=_t[ft];wt===void 0&&(wt={type:void 0,texture:void 0},_t[ft]=wt),(wt.type!==D||wt.texture!==at)&&(ut!==ft&&(n.activeTexture(ft),ut=ft),n.bindTexture(D,at||J[D]),wt.type=D,wt.texture=at)}function R(){let D=_t[ut];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function O(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ft(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function It(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ut(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ot(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function vt(D){Ie.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Ie.copy(D))}function Ht(D){Oe.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Oe.copy(D))}function Nt(D,at){let ft=c.get(at);ft===void 0&&(ft=new WeakMap,c.set(at,ft));let wt=ft.get(D);wt===void 0&&(wt=n.getUniformBlockIndex(at,D.name),ft.set(D,wt))}function gt(D,at){let wt=c.get(at).get(D);l.get(at)!==wt&&(n.uniformBlockBinding(at,wt,D.__bindingPointIndex),l.set(at,wt))}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ut=null,_t={},f={},h=new WeakMap,p=[],g=null,x=!1,d=null,m=null,_=null,y=null,v=null,b=null,S=null,E=new bt(0,0,0),C=0,M=!1,w=null,L=null,k=null,H=null,Y=null,Ie.set(0,0,n.canvas.width,n.canvas.height),Oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:At,bindFramebuffer:Yt,drawBuffers:kt,useProgram:ce,setBlending:Be,setMaterial:Qt,setFlipSided:Gt,setCullFace:Rt,setLineWidth:ze,setPolygonOffset:Pt,setScissorTest:ie,activeTexture:un,bindTexture:Qe,unbindTexture:R,compressedTexImage2D:T,compressedTexImage3D:O,texImage2D:Ut,texImage3D:ot,updateUBOMapping:Nt,uniformBlockBinding:gt,texStorage2D:ht,texStorage3D:It,texSubImage2D:Z,texSubImage3D:Q,compressedTexSubImage2D:q,compressedTexSubImage3D:Ft,scissor:vt,viewport:Ht,reset:ee}}function uy(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,u=new WeakMap,f,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return p?new OffscreenCanvas(R,T):zo("canvas")}function x(R,T,O){let Z=1,Q=Qe(R);if((Q.width>O||Q.height>O)&&(Z=O/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let q=Math.floor(Z*Q.width),Ft=Math.floor(Z*Q.height);f===void 0&&(f=g(q,Ft));let ht=T?g(q,Ft):f;return ht.width=q,ht.height=Ft,ht.getContext("2d").drawImage(R,0,0,q,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+Ft+")."),ht}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function d(R){return R.generateMipmaps}function m(R){n.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,T,O,Z,Q=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let q=T;if(T===n.RED&&(O===n.FLOAT&&(q=n.R32F),O===n.HALF_FLOAT&&(q=n.R16F),O===n.UNSIGNED_BYTE&&(q=n.R8)),T===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.R8UI),O===n.UNSIGNED_SHORT&&(q=n.R16UI),O===n.UNSIGNED_INT&&(q=n.R32UI),O===n.BYTE&&(q=n.R8I),O===n.SHORT&&(q=n.R16I),O===n.INT&&(q=n.R32I)),T===n.RG&&(O===n.FLOAT&&(q=n.RG32F),O===n.HALF_FLOAT&&(q=n.RG16F),O===n.UNSIGNED_BYTE&&(q=n.RG8)),T===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RG8UI),O===n.UNSIGNED_SHORT&&(q=n.RG16UI),O===n.UNSIGNED_INT&&(q=n.RG32UI),O===n.BYTE&&(q=n.RG8I),O===n.SHORT&&(q=n.RG16I),O===n.INT&&(q=n.RG32I)),T===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGB8UI),O===n.UNSIGNED_SHORT&&(q=n.RGB16UI),O===n.UNSIGNED_INT&&(q=n.RGB32UI),O===n.BYTE&&(q=n.RGB8I),O===n.SHORT&&(q=n.RGB16I),O===n.INT&&(q=n.RGB32I)),T===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),O===n.UNSIGNED_INT&&(q=n.RGBA32UI),O===n.BYTE&&(q=n.RGBA8I),O===n.SHORT&&(q=n.RGBA16I),O===n.INT&&(q=n.RGBA32I)),T===n.RGB&&(O===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),T===n.RGBA){let Ft=Q?Oo:ue.getTransfer(Z);O===n.FLOAT&&(q=n.RGBA32F),O===n.HALF_FLOAT&&(q=n.RGBA16F),O===n.UNSIGNED_BYTE&&(q=Ft===Se?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(R,T){let O;return R?T===null||T===Hi||T===no?O=n.DEPTH24_STENCIL8:T===mi?O=n.DEPTH32F_STENCIL8:T===eo&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Hi||T===no?O=n.DEPTH_COMPONENT24:T===mi?O=n.DEPTH_COMPONENT32F:T===eo&&(O=n.DEPTH_COMPONENT16),O}function b(R,T){return d(R)===!0||R.isFramebufferTexture&&R.minFilter!==Pn&&R.minFilter!==rn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function S(R){let T=R.target;T.removeEventListener("dispose",S),C(T),T.isVideoTexture&&u.delete(T)}function E(R){let T=R.target;T.removeEventListener("dispose",E),w(T)}function C(R){let T=i.get(R);if(T.__webglInit===void 0)return;let O=R.source,Z=h.get(O);if(Z){let Q=Z[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(R),Object.keys(Z).length===0&&h.delete(O)}i.remove(R)}function M(R){let T=i.get(R);n.deleteTexture(T.__webglTexture);let O=R.source,Z=h.get(O);delete Z[T.__cacheKey],o.memory.textures--}function w(R){let T=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(T.__webglFramebuffer[Z]))for(let Q=0;Q<T.__webglFramebuffer[Z].length;Q++)n.deleteFramebuffer(T.__webglFramebuffer[Z][Q]);else n.deleteFramebuffer(T.__webglFramebuffer[Z]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[Z])}else{if(Array.isArray(T.__webglFramebuffer))for(let Z=0;Z<T.__webglFramebuffer.length;Z++)n.deleteFramebuffer(T.__webglFramebuffer[Z]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Z=0;Z<T.__webglColorRenderbuffer.length;Z++)T.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[Z]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let O=R.textures;for(let Z=0,Q=O.length;Z<Q;Z++){let q=i.get(O[Z]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(O[Z])}i.remove(R)}let L=0;function k(){L=0}function H(){let R=L;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function Y(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function $(R,T){let O=i.get(R);if(R.isVideoTexture&&ie(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&O.__version!==R.version){let Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(O,R,T);return}}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+T)}function W(R,T){let O=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){J(O,R,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+T)}function rt(R,T){let O=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){J(O,R,T);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+T)}function G(R,T){let O=i.get(R);if(R.version>0&&O.__version!==R.version){tt(O,R,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+T)}let ut={[Hr]:n.REPEAT,[Is]:n.CLAMP_TO_EDGE,[Sl]:n.MIRRORED_REPEAT},_t={[Pn]:n.NEAREST,[fp]:n.NEAREST_MIPMAP_NEAREST,[ca]:n.NEAREST_MIPMAP_LINEAR,[rn]:n.LINEAR,[ic]:n.LINEAR_MIPMAP_NEAREST,[pi]:n.LINEAR_MIPMAP_LINEAR},Dt={[mp]:n.NEVER,[bp]:n.ALWAYS,[gp]:n.LESS,[ku]:n.LEQUAL,[xp]:n.EQUAL,[yp]:n.GEQUAL,[vp]:n.GREATER,[_p]:n.NOTEQUAL};function se(R,T){if(T.type===mi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===rn||T.magFilter===ic||T.magFilter===ca||T.magFilter===pi||T.minFilter===rn||T.minFilter===ic||T.minFilter===ca||T.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ut[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ut[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ut[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,_t[T.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,_t[T.minFilter]),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Dt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Pn||T.minFilter!==ca&&T.minFilter!==pi||T.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ie(R,T){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",S));let Z=T.source,Q=h.get(Z);Q===void 0&&(Q={},h.set(Z,Q));let q=Y(T);if(q!==R.__cacheKey){Q[q]===void 0&&(Q[q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Q[q].usedTimes++;let Ft=Q[R.__cacheKey];Ft!==void 0&&(Q[R.__cacheKey].usedTimes--,Ft.usedTimes===0&&M(T)),R.__cacheKey=q,R.__webglTexture=Q[q].texture}return O}function Oe(R,T,O){return Math.floor(Math.floor(R/O)/T)}function ve(R,T,O,Z){let q=R.updateRanges;if(q.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,O,Z,T.data);else{q.sort((ot,vt)=>ot.start-vt.start);let Ft=0;for(let ot=1;ot<q.length;ot++){let vt=q[Ft],Ht=q[ot],Nt=vt.start+vt.count,gt=Oe(Ht.start,T.width,4),ee=Oe(vt.start,T.width,4);Ht.start<=Nt+1&&gt===ee&&Oe(Ht.start+Ht.count-1,T.width,4)===gt?vt.count=Math.max(vt.count,Ht.start+Ht.count-vt.start):(++Ft,q[Ft]=Ht)}q.length=Ft+1;let ht=n.getParameter(n.UNPACK_ROW_LENGTH),It=n.getParameter(n.UNPACK_SKIP_PIXELS),Ut=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let ot=0,vt=q.length;ot<vt;ot++){let Ht=q[ot],Nt=Math.floor(Ht.start/4),gt=Math.ceil(Ht.count/4),ee=Nt%T.width,D=Math.floor(Nt/T.width),at=gt,ft=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),e.texSubImage2D(n.TEXTURE_2D,0,ee,D,at,ft,O,Z,T.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ht),n.pixelStorei(n.UNPACK_SKIP_PIXELS,It),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ut)}}function J(R,T,O){let Z=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Z=n.TEXTURE_3D);let Q=Ie(R,T),q=T.source;e.bindTexture(Z,R.__webglTexture,n.TEXTURE0+O);let Ft=i.get(q);if(q.version!==Ft.__version||Q===!0){e.activeTexture(n.TEXTURE0+O);let ht=ue.getPrimaries(ue.workingColorSpace),It=T.colorSpace===ls?null:ue.getPrimaries(T.colorSpace),Ut=T.colorSpace===ls||ht===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let ot=x(T.image,!1,s.maxTextureSize);ot=un(T,ot);let vt=r.convert(T.format,T.colorSpace),Ht=r.convert(T.type),Nt=y(T.internalFormat,vt,Ht,T.colorSpace,T.isVideoTexture);se(Z,T);let gt,ee=T.mipmaps,D=T.isVideoTexture!==!0,at=Ft.__version===void 0||Q===!0,ft=q.dataReady,wt=b(T,ot);if(T.isDepthTexture)Nt=v(T.format===io,T.type),at&&(D?e.texStorage2D(n.TEXTURE_2D,1,Nt,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,Nt,ot.width,ot.height,0,vt,Ht,null));else if(T.isDataTexture)if(ee.length>0){D&&at&&e.texStorage2D(n.TEXTURE_2D,wt,Nt,ee[0].width,ee[0].height);for(let nt=0,K=ee.length;nt<K;nt++)gt=ee[nt],D?ft&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,gt.width,gt.height,vt,Ht,gt.data):e.texImage2D(n.TEXTURE_2D,nt,Nt,gt.width,gt.height,0,vt,Ht,gt.data);T.generateMipmaps=!1}else D?(at&&e.texStorage2D(n.TEXTURE_2D,wt,Nt,ot.width,ot.height),ft&&ve(T,ot,vt,Ht)):e.texImage2D(n.TEXTURE_2D,0,Nt,ot.width,ot.height,0,vt,Ht,ot.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){D&&at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,Nt,ee[0].width,ee[0].height,ot.depth);for(let nt=0,K=ee.length;nt<K;nt++)if(gt=ee[nt],T.format!==ii)if(vt!==null)if(D){if(ft)if(T.layerUpdates.size>0){let Ct=Hu(gt.width,gt.height,T.format,T.type);for(let Jt of T.layerUpdates){let Le=gt.data.subarray(Jt*Ct/gt.data.BYTES_PER_ELEMENT,(Jt+1)*Ct/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,Jt,gt.width,gt.height,1,vt,Le)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,gt.width,gt.height,ot.depth,vt,gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,Nt,gt.width,gt.height,ot.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ft&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,gt.width,gt.height,ot.depth,vt,Ht,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,Nt,gt.width,gt.height,ot.depth,0,vt,Ht,gt.data)}else{D&&at&&e.texStorage2D(n.TEXTURE_2D,wt,Nt,ee[0].width,ee[0].height);for(let nt=0,K=ee.length;nt<K;nt++)gt=ee[nt],T.format!==ii?vt!==null?D?ft&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,gt.width,gt.height,vt,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,Nt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ft&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,gt.width,gt.height,vt,Ht,gt.data):e.texImage2D(n.TEXTURE_2D,nt,Nt,gt.width,gt.height,0,vt,Ht,gt.data)}else if(T.isDataArrayTexture)if(D){if(at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,Nt,ot.width,ot.height,ot.depth),ft)if(T.layerUpdates.size>0){let nt=Hu(ot.width,ot.height,T.format,T.type);for(let K of T.layerUpdates){let Ct=ot.data.subarray(K*nt/ot.data.BYTES_PER_ELEMENT,(K+1)*nt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,ot.width,ot.height,1,vt,Ht,Ct)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,vt,Ht,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Nt,ot.width,ot.height,ot.depth,0,vt,Ht,ot.data);else if(T.isData3DTexture)D?(at&&e.texStorage3D(n.TEXTURE_3D,wt,Nt,ot.width,ot.height,ot.depth),ft&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,vt,Ht,ot.data)):e.texImage3D(n.TEXTURE_3D,0,Nt,ot.width,ot.height,ot.depth,0,vt,Ht,ot.data);else if(T.isFramebufferTexture){if(at)if(D)e.texStorage2D(n.TEXTURE_2D,wt,Nt,ot.width,ot.height);else{let nt=ot.width,K=ot.height;for(let Ct=0;Ct<wt;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,Nt,nt,K,0,vt,Ht,null),nt>>=1,K>>=1}}else if(ee.length>0){if(D&&at){let nt=Qe(ee[0]);e.texStorage2D(n.TEXTURE_2D,wt,Nt,nt.width,nt.height)}for(let nt=0,K=ee.length;nt<K;nt++)gt=ee[nt],D?ft&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,vt,Ht,gt):e.texImage2D(n.TEXTURE_2D,nt,Nt,vt,Ht,gt);T.generateMipmaps=!1}else if(D){if(at){let nt=Qe(ot);e.texStorage2D(n.TEXTURE_2D,wt,Nt,nt.width,nt.height)}ft&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,Ht,ot)}else e.texImage2D(n.TEXTURE_2D,0,Nt,vt,Ht,ot);d(T)&&m(Z),Ft.__version=q.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function tt(R,T,O){if(T.image.length!==6)return;let Z=Ie(R,T),Q=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+O);let q=i.get(Q);if(Q.version!==q.__version||Z===!0){e.activeTexture(n.TEXTURE0+O);let Ft=ue.getPrimaries(ue.workingColorSpace),ht=T.colorSpace===ls?null:ue.getPrimaries(T.colorSpace),It=T.colorSpace===ls||Ft===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Ut=T.isCompressedTexture||T.image[0].isCompressedTexture,ot=T.image[0]&&T.image[0].isDataTexture,vt=[];for(let K=0;K<6;K++)!Ut&&!ot?vt[K]=x(T.image[K],!0,s.maxCubemapSize):vt[K]=ot?T.image[K].image:T.image[K],vt[K]=un(T,vt[K]);let Ht=vt[0],Nt=r.convert(T.format,T.colorSpace),gt=r.convert(T.type),ee=y(T.internalFormat,Nt,gt,T.colorSpace),D=T.isVideoTexture!==!0,at=q.__version===void 0||Z===!0,ft=Q.dataReady,wt=b(T,Ht);se(n.TEXTURE_CUBE_MAP,T);let nt;if(Ut){D&&at&&e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,ee,Ht.width,Ht.height);for(let K=0;K<6;K++){nt=vt[K].mipmaps;for(let Ct=0;Ct<nt.length;Ct++){let Jt=nt[Ct];T.format!==ii?Nt!==null?D?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct,0,0,Jt.width,Jt.height,Nt,Jt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct,ee,Jt.width,Jt.height,0,Jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct,0,0,Jt.width,Jt.height,Nt,gt,Jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct,ee,Jt.width,Jt.height,0,Nt,gt,Jt.data)}}}else{if(nt=T.mipmaps,D&&at){nt.length>0&&wt++;let K=Qe(vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,ee,K.width,K.height)}for(let K=0;K<6;K++)if(ot){D?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,vt[K].width,vt[K].height,Nt,gt,vt[K].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ee,vt[K].width,vt[K].height,0,Nt,gt,vt[K].data);for(let Ct=0;Ct<nt.length;Ct++){let Le=nt[Ct].image[K].image;D?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct+1,0,0,Le.width,Le.height,Nt,gt,Le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct+1,ee,Le.width,Le.height,0,Nt,gt,Le.data)}}else{D?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Nt,gt,vt[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ee,Nt,gt,vt[K]);for(let Ct=0;Ct<nt.length;Ct++){let Jt=nt[Ct];D?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct+1,0,0,Nt,gt,Jt.image[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct+1,ee,Nt,gt,Jt.image[K])}}}d(T)&&m(n.TEXTURE_CUBE_MAP),q.__version=Q.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function At(R,T,O,Z,Q,q){let Ft=r.convert(O.format,O.colorSpace),ht=r.convert(O.type),It=y(O.internalFormat,Ft,ht,O.colorSpace),Ut=i.get(T),ot=i.get(O);if(ot.__renderTarget=T,!Ut.__hasExternalTextures){let vt=Math.max(1,T.width>>q),Ht=Math.max(1,T.height>>q);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,q,It,vt,Ht,T.depth,0,Ft,ht,null):e.texImage2D(Q,q,It,vt,Ht,0,Ft,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),Pt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,Q,ot.__webglTexture,0,ze(T)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,Q,ot.__webglTexture,q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(R,T,O){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer){let Z=T.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,q=v(T.stencilBuffer,Q),Ft=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=ze(T);Pt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,q,T.width,T.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,q,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,q,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ft,n.RENDERBUFFER,R)}else{let Z=T.textures;for(let Q=0;Q<Z.length;Q++){let q=Z[Q],Ft=r.convert(q.format,q.colorSpace),ht=r.convert(q.type),It=y(q.internalFormat,Ft,ht,q.colorSpace),Ut=ze(T);O&&Pt(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,It,T.width,T.height):Pt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut,It,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,It,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function kt(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(T.depthTexture);Z.__renderTarget=T,(!Z.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),$(T.depthTexture,0);let Q=Z.__webglTexture,q=ze(T);if(T.depthTexture.format===Gr)Pt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(T.depthTexture.format===io)Pt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function ce(R){let T=i.get(R),O=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let Z=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Z){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=Z}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let Z=R.texture.mipmaps;Z&&Z.length>0?kt(T.__webglFramebuffer[0],R):kt(T.__webglFramebuffer,R)}else if(O){T.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Z]),T.__webglDepthbuffer[Z]===void 0)T.__webglDepthbuffer[Z]=n.createRenderbuffer(),Yt(T.__webglDepthbuffer[Z],R,!1);else{let Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=T.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,q)}}else{let Z=R.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Yt(T.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,q)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function An(R,T,O){let Z=i.get(R);T!==void 0&&At(Z.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&ce(R)}function I(R){let T=R.texture,O=i.get(R),Z=i.get(T);R.addEventListener("dispose",E);let Q=R.textures,q=R.isWebGLCubeRenderTarget===!0,Ft=Q.length>1;if(Ft||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=T.version,o.memory.textures++),q){O.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer[ht]=[];for(let It=0;It<T.mipmaps.length;It++)O.__webglFramebuffer[ht][It]=n.createFramebuffer()}else O.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer=[];for(let ht=0;ht<T.mipmaps.length;ht++)O.__webglFramebuffer[ht]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Ft)for(let ht=0,It=Q.length;ht<It;ht++){let Ut=i.get(Q[ht]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Pt(R)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ht=0;ht<Q.length;ht++){let It=Q[ht];O.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[ht]);let Ut=r.convert(It.format,It.colorSpace),ot=r.convert(It.type),vt=y(It.internalFormat,Ut,ot,It.colorSpace,R.isXRRenderTarget===!0),Ht=ze(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,vt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,O.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Yt(O.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),se(n.TEXTURE_CUBE_MAP,T);for(let ht=0;ht<6;ht++)if(T.mipmaps&&T.mipmaps.length>0)for(let It=0;It<T.mipmaps.length;It++)At(O.__webglFramebuffer[ht][It],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,It);else At(O.__webglFramebuffer[ht],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);d(T)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let ht=0,It=Q.length;ht<It;ht++){let Ut=Q[ht],ot=i.get(Ut),vt=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(vt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,ot.__webglTexture),se(vt,Ut),At(O.__webglFramebuffer,R,Ut,n.COLOR_ATTACHMENT0+ht,vt,0),d(Ut)&&m(vt)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ht=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,Z.__webglTexture),se(ht,T),T.mipmaps&&T.mipmaps.length>0)for(let It=0;It<T.mipmaps.length;It++)At(O.__webglFramebuffer[It],R,T,n.COLOR_ATTACHMENT0,ht,It);else At(O.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,ht,0);d(T)&&m(ht),e.unbindTexture()}R.depthBuffer&&ce(R)}function Be(R){let T=R.textures;for(let O=0,Z=T.length;O<Z;O++){let Q=T[O];if(d(Q)){let q=_(R),Ft=i.get(Q).__webglTexture;e.bindTexture(q,Ft),m(q),e.unbindTexture()}}}let Qt=[],Gt=[];function Rt(R){if(R.samples>0){if(Pt(R)===!1){let T=R.textures,O=R.width,Z=R.height,Q=n.COLOR_BUFFER_BIT,q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ft=i.get(R),ht=T.length>1;if(ht)for(let Ut=0;Ut<T.length;Ut++)e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer);let It=R.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Ut=0;Ut<T.length;Ut++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[Ut]);let ot=i.get(T[Ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,O,Z,0,0,O,Z,Q,n.NEAREST),l===!0&&(Qt.length=0,Gt.length=0,Qt.push(n.COLOR_ATTACHMENT0+Ut),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Qt.push(q),Gt.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Gt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Qt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let Ut=0;Ut<T.length;Ut++){e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[Ut]);let ot=i.get(T[Ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let T=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ze(R){return Math.min(s.maxSamples,R.samples)}function Pt(R){let T=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ie(R){let T=o.render.frame;u.get(R)!==T&&(u.set(R,T),R.update())}function un(R,T){let O=R.colorSpace,Z=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==is&&O!==ls&&(ue.getTransfer(O)===Se?(Z!==ii||Q!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),T}function Qe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=k,this.setTexture2D=$,this.setTexture2DArray=W,this.setTexture3D=rt,this.setTextureCube=G,this.rebindTextures=An,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Pt}function fy(n,t){function e(i,s=ls){let r,o=ue.getTransfer(s);if(i===Hn)return n.UNSIGNED_BYTE;if(i===rc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===oc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Lu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Du)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Pu)return n.BYTE;if(i===Iu)return n.SHORT;if(i===eo)return n.UNSIGNED_SHORT;if(i===sc)return n.INT;if(i===Hi)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===as)return n.HALF_FLOAT;if(i===Uu)return n.ALPHA;if(i===Nu)return n.RGB;if(i===ii)return n.RGBA;if(i===Gr)return n.DEPTH_COMPONENT;if(i===io)return n.DEPTH_STENCIL;if(i===ac)return n.RED;if(i===lc)return n.RED_INTEGER;if(i===Fu)return n.RG;if(i===cc)return n.RG_INTEGER;if(i===hc)return n.RGBA_INTEGER;if(i===ha||i===ua||i===fa||i===da)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uc||i===fc||i===dc||i===pc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mc||i===gc||i===xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===mc||i===gc)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===vc||i===_c||i===yc||i===bc||i===Mc||i===Sc||i===wc||i===Tc||i===Ac||i===Ec||i===Cc||i===Rc||i===Pc||i===Ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===vc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_c)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Mc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ac)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ec)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ic)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Lc||i===Dc||i===Uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Lc)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nc||i===Fc||i===kc||i===Oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Nc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===no?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,py=`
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

}`,ef=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Jo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ke({vertexShader:dy,fragmentShader:py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nf=class extends ss{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,g=null,x=typeof XRWebGLBinding<"u",d=new ef,m={},_=e.getContextAttributes(),y=null,v=null,b=[],S=[],E=new Kt,C=null,M=new Rn;M.viewport=new xe;let w=new Rn;w.viewport=new xe;let L=[M,w],k=new Wl,H=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let tt=b[J];return tt===void 0&&(tt=new Yr,b[J]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(J){let tt=b[J];return tt===void 0&&(tt=new Yr,b[J]=tt),tt.getGripSpace()},this.getHand=function(J){let tt=b[J];return tt===void 0&&(tt=new Yr,b[J]=tt),tt.getHandSpace()};function $(J){let tt=S.indexOf(J.inputSource);if(tt===-1)return;let At=b[tt];At!==void 0&&(At.update(J.inputSource,J.frame,c||o),At.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",rt);for(let J=0;J<b.length;J++){let tt=S[J];tt!==null&&(S[J]=null,b[J].disconnect(tt))}H=null,Y=null,d.reset();for(let J in m)delete m[J];t.setRenderTarget(y),p=null,h=null,f=null,s=null,v=null,ve.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",W),s.addEventListener("inputsourceschange",rt),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Yt=null,kt=null;_.depth&&(kt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=_.stencil?io:Gr,Yt=_.stencil?no:Hi);let ce={colorFormat:e.RGBA8,depthFormat:kt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(ce),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new yn(h.textureWidth,h.textureHeight,{format:ii,type:Hn,depthTexture:new rr(h.textureWidth,h.textureHeight,Yt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let At={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new yn(p.framebufferWidth,p.framebufferHeight,{format:ii,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ve.setContext(s),ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function rt(J){for(let tt=0;tt<J.removed.length;tt++){let At=J.removed[tt],Yt=S.indexOf(At);Yt>=0&&(S[Yt]=null,b[Yt].disconnect(At))}for(let tt=0;tt<J.added.length;tt++){let At=J.added[tt],Yt=S.indexOf(At);if(Yt===-1){for(let ce=0;ce<b.length;ce++)if(ce>=S.length){S.push(At),Yt=ce;break}else if(S[ce]===null){S[ce]=At,Yt=ce;break}if(Yt===-1)break}let kt=b[Yt];kt&&kt.connect(At)}}let G=new U,ut=new U;function _t(J,tt,At){G.setFromMatrixPosition(tt.matrixWorld),ut.setFromMatrixPosition(At.matrixWorld);let Yt=G.distanceTo(ut),kt=tt.projectionMatrix.elements,ce=At.projectionMatrix.elements,An=kt[14]/(kt[10]-1),I=kt[14]/(kt[10]+1),Be=(kt[9]+1)/kt[5],Qt=(kt[9]-1)/kt[5],Gt=(kt[8]-1)/kt[0],Rt=(ce[8]+1)/ce[0],ze=An*Gt,Pt=An*Rt,ie=Yt/(-Gt+Rt),un=ie*-Gt;if(tt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(un),J.translateZ(ie),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),kt[10]===-1)J.projectionMatrix.copy(tt.projectionMatrix),J.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Qe=An+ie,R=I+ie,T=ze-un,O=Pt+(Yt-un),Z=Be*I/R*Qe,Q=Qt*I/R*Qe;J.projectionMatrix.makePerspective(T,O,Z,Q,Qe,R),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Dt(J,tt){tt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(tt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let tt=J.near,At=J.far;d.texture!==null&&(d.depthNear>0&&(tt=d.depthNear),d.depthFar>0&&(At=d.depthFar)),k.near=w.near=M.near=tt,k.far=w.far=M.far=At,(H!==k.near||Y!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),H=k.near,Y=k.far),k.layers.mask=J.layers.mask|6,M.layers.mask=k.layers.mask&3,w.layers.mask=k.layers.mask&5;let Yt=J.parent,kt=k.cameras;Dt(k,Yt);for(let ce=0;ce<kt.length;ce++)Dt(kt[ce],Yt);kt.length===2?_t(k,M,w):k.projectionMatrix.copy(M.projectionMatrix),se(J,k,Yt)};function se(J,tt,At){At===null?J.matrix.copy(tt.matrixWorld):(J.matrix.copy(At.matrixWorld),J.matrix.invert(),J.matrix.multiply(tt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(tt.projectionMatrix),J.projectionMatrixInverse.copy(tt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Tl*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(k)},this.getCameraTexture=function(J){return m[J]};let Ie=null;function Oe(J,tt){if(u=tt.getViewerPose(c||o),g=tt,u!==null){let At=u.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let Yt=!1;At.length!==k.cameras.length&&(k.cameras.length=0,Yt=!0);for(let I=0;I<At.length;I++){let Be=At[I],Qt=null;if(p!==null)Qt=p.getViewport(Be);else{let Rt=f.getViewSubImage(h,Be);Qt=Rt.viewport,I===0&&(t.setRenderTargetTextures(v,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(v))}let Gt=L[I];Gt===void 0&&(Gt=new Rn,Gt.layers.enable(I),Gt.viewport=new xe,L[I]=Gt),Gt.matrix.fromArray(Be.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Be.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),I===0&&(k.matrix.copy(Gt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Yt===!0&&k.cameras.push(Gt)}let kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let I=f.getDepthInformation(At[0]);I&&I.isValid&&I.texture&&d.init(I,s.renderState)}if(kt&&kt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let I=0;I<At.length;I++){let Be=At[I].camera;if(Be){let Qt=m[Be];Qt||(Qt=new Jo,m[Be]=Qt);let Gt=f.getCameraImage(Be);Qt.sourceTexture=Gt}}}}for(let At=0;At<b.length;At++){let Yt=S[At],kt=b[At];Yt!==null&&kt!==void 0&&kt.update(Yt,tt,c||o)}Ie&&Ie(J,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),g=null}let ve=new Qp;ve.setAnimationLoop(Oe),this.setAnimationLoop=function(J){Ie=J},this.dispose=function(){}}},dr=new dn,my=new Zt;function gy(n,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function i(d,m){m.color.getRGB(d.fogColor.value,Bu(n)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,_,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(d,m):m.isMeshToonMaterial?(r(d,m),f(d,m)):m.isMeshPhongMaterial?(r(d,m),u(d,m)):m.isMeshStandardMaterial?(r(d,m),h(d,m),m.isMeshPhysicalMaterial&&p(d,m,v)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),x(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?l(d,m,_,y):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===bn&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===bn&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let _=t.get(m),y=_.envMap,v=_.envMapRotation;y&&(d.envMap.value=y,dr.copy(v),dr.x*=-1,dr.y*=-1,dr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),d.envMapRotation.value.setFromMatrix4(my.makeRotationFromEuler(dr)),d.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,_,y){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*_,d.scale.value=y*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function u(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function f(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function h(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,_){d.ior.value=m.ior,m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function x(d,m){let _=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function xy(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function c(_,y){let v=s[_.id];v===void 0&&(g(_),v=u(_),s[_.id]=v,_.addEventListener("dispose",d));let b=y.program;i.updateUBOMapping(_,b);let S=t.render.frame;r[_.id]!==S&&(h(_),r[_.id]=S)}function u(_){let y=f();_.__bindingPointIndex=y;let v=n.createBuffer(),b=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,b,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let y=s[_.id],v=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,E=v.length;S<E;S++){let C=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,w=C.length;M<w;M++){let L=C[M];if(p(L,S,M,b)===!0){let k=L.__offset,H=Array.isArray(L.value)?L.value:[L.value],Y=0;for(let $=0;$<H.length;$++){let W=H[$],rt=x(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,k+Y,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,Y),Y+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,y,v,b){let S=_.value,E=y+"_"+v;if(b[E]===void 0)return typeof S=="number"||typeof S=="boolean"?b[E]=S:b[E]=S.clone(),!0;{let C=b[E];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return b[E]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(_){let y=_.uniforms,v=0,b=16;for(let E=0,C=y.length;E<C;E++){let M=Array.isArray(y[E])?y[E]:[y[E]];for(let w=0,L=M.length;w<L;w++){let k=M[w],H=Array.isArray(k.value)?k.value:[k.value];for(let Y=0,$=H.length;Y<$;Y++){let W=H[Y],rt=x(W),G=v%b,ut=G%rt.boundary,_t=G+ut;v+=ut,_t!==0&&b-_t<rt.storage&&(v+=b-_t),k.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=rt.storage}}}let S=v%b;return S>0&&(v+=b-S),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function d(_){let y=_.target;y.removeEventListener("dispose",d);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Wc=class{constructor(t={}){let{canvas:e=Mp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),d=null,m=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,b=!1;this._outputColorSpace=_n;let S=0,E=0,C=null,M=-1,w=null,L=new xe,k=new xe,H=null,Y=new bt(0),$=0,W=e.width,rt=e.height,G=1,ut=null,_t=null,Dt=new xe(0,0,W,rt),se=new xe(0,0,W,rt),Ie=!1,Oe=new Jr,ve=!1,J=!1,tt=new Zt,At=new U,Yt=new xe,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function An(){return C===null?G:1}let I=i;function Be(A,N){return e.getContext(A,N)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",nt,!1),I===null){let N="webgl2";if(I=Be(N,A),I===null)throw Be(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Qt,Gt,Rt,ze,Pt,ie,un,Qe,R,T,O,Z,Q,q,Ft,ht,It,Ut,ot,vt,Ht,Nt,gt,ee;function D(){Qt=new Nv(I),Qt.init(),Nt=new fy(I,Qt),Gt=new Cv(I,Qt,t,Nt),Rt=new hy(I,Qt),Gt.reversedDepthBuffer&&h&&Rt.buffers.depth.setReversed(!0),ze=new Ov(I),Pt=new K_,ie=new uy(I,Qt,Rt,Pt,Gt,Nt,ze),un=new Pv(v),Qe=new Uv(v),R=new Wg(I),gt=new Av(I,R),T=new Fv(I,R,ze,gt),O=new zv(I,T,R,ze),ot=new Bv(I,Gt,ie),ht=new Rv(Pt),Z=new J_(v,un,Qe,Qt,Gt,gt,ht),Q=new gy(v,Pt),q=new Q_,Ft=new ry(Qt),Ut=new Tv(v,un,Qe,Rt,O,p,l),It=new ly(v,O,Gt),ee=new xy(I,ze,Gt,Rt),vt=new Ev(I,Qt,ze),Ht=new kv(I,Qt,ze),ze.programs=Z.programs,v.capabilities=Gt,v.extensions=Qt,v.properties=Pt,v.renderLists=q,v.shadowMap=It,v.state=Rt,v.info=ze}D();let at=new nf(v,I);this.xr=at,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let A=Qt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Qt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(A){A!==void 0&&(G=A,this.setSize(W,rt,!1))},this.getSize=function(A){return A.set(W,rt)},this.setSize=function(A,N,z=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=A,rt=N,e.width=Math.floor(A*G),e.height=Math.floor(N*G),z===!0&&(e.style.width=A+"px",e.style.height=N+"px"),this.setViewport(0,0,A,N)},this.getDrawingBufferSize=function(A){return A.set(W*G,rt*G).floor()},this.setDrawingBufferSize=function(A,N,z){W=A,rt=N,G=z,e.width=Math.floor(A*z),e.height=Math.floor(N*z),this.setViewport(0,0,A,N)},this.getCurrentViewport=function(A){return A.copy(L)},this.getViewport=function(A){return A.copy(Dt)},this.setViewport=function(A,N,z,V){A.isVector4?Dt.set(A.x,A.y,A.z,A.w):Dt.set(A,N,z,V),Rt.viewport(L.copy(Dt).multiplyScalar(G).round())},this.getScissor=function(A){return A.copy(se)},this.setScissor=function(A,N,z,V){A.isVector4?se.set(A.x,A.y,A.z,A.w):se.set(A,N,z,V),Rt.scissor(k.copy(se).multiplyScalar(G).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(A){Rt.setScissorTest(Ie=A)},this.setOpaqueSort=function(A){ut=A},this.setTransparentSort=function(A){_t=A},this.getClearColor=function(A){return A.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(A=!0,N=!0,z=!0){let V=0;if(A){let F=!1;if(C!==null){let st=C.texture.format;F=st===hc||st===cc||st===lc}if(F){let st=C.texture.type,xt=st===Hn||st===Hi||st===eo||st===no||st===rc||st===oc,Et=Ut.getClearColor(),St=Ut.getClearAlpha(),Vt=Et.r,Wt=Et.g,Ot=Et.b;xt?(g[0]=Vt,g[1]=Wt,g[2]=Ot,g[3]=St,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=Vt,x[1]=Wt,x[2]=Ot,x[3]=St,I.clearBufferiv(I.COLOR,0,x))}else V|=I.COLOR_BUFFER_BIT}N&&(V|=I.DEPTH_BUFFER_BIT),z&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),Ut.dispose(),q.dispose(),Ft.dispose(),Pt.dispose(),un.dispose(),Qe.dispose(),O.dispose(),gt.dispose(),ee.dispose(),Z.dispose(),at.dispose(),at.removeEventListener("sessionstart",Oi),at.removeEventListener("sessionend",$f),$s.stop()};function ft(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let A=ze.autoReset,N=It.enabled,z=It.autoUpdate,V=It.needsUpdate,F=It.type;D(),ze.autoReset=A,It.enabled=N,It.autoUpdate=z,It.needsUpdate=V,It.type=F}function nt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function K(A){let N=A.target;N.removeEventListener("dispose",K),Ct(N)}function Ct(A){Jt(A),Pt.remove(A)}function Jt(A){let N=Pt.get(A).programs;N!==void 0&&(N.forEach(function(z){Z.releaseProgram(z)}),A.isShaderMaterial&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,N,z,V,F,st){N===null&&(N=kt);let xt=F.isMesh&&F.matrixWorld.determinant()<0,Et=D0(A,N,z,V,F);Rt.setMaterial(V,xt);let St=z.index,Vt=1;if(V.wireframe===!0){if(St=T.getWireframeAttribute(z),St===void 0)return;Vt=2}let Wt=z.drawRange,Ot=z.attributes.position,ae=Wt.start*Vt,Ee=(Wt.start+Wt.count)*Vt;st!==null&&(ae=Math.max(ae,st.start*Vt),Ee=Math.min(Ee,(st.start+st.count)*Vt)),St!==null?(ae=Math.max(ae,0),Ee=Math.min(Ee,St.count)):Ot!=null&&(ae=Math.max(ae,0),Ee=Math.min(Ee,Ot.count));let Je=Ee-ae;if(Je<0||Je===1/0)return;gt.setup(F,V,Et,z,St);let Ue,Re=vt;if(St!==null&&(Ue=R.get(St),Re=Ht,Re.setIndex(Ue)),F.isMesh)V.wireframe===!0?(Rt.setLineWidth(V.wireframeLinewidth*An()),Re.setMode(I.LINES)):Re.setMode(I.TRIANGLES);else if(F.isLine){let zt=V.linewidth;zt===void 0&&(zt=1),Rt.setLineWidth(zt*An()),F.isLineSegments?Re.setMode(I.LINES):F.isLineLoop?Re.setMode(I.LINE_LOOP):Re.setMode(I.LINE_STRIP)}else F.isPoints?Re.setMode(I.POINTS):F.isSprite&&Re.setMode(I.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Re.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))Re.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let zt=F._multiDrawStarts,We=F._multiDrawCounts,me=F._multiDrawCount,Jn=St?R.get(St).bytesPerElement:1,Er=Pt.get(V).currentProgram.getUniforms();for(let Kn=0;Kn<me;Kn++)Er.setValue(I,"_gl_DrawID",Kn),Re.render(zt[Kn]/Jn,We[Kn])}else if(F.isInstancedMesh)Re.renderInstances(ae,Je,F.count);else if(z.isInstancedBufferGeometry){let zt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,We=Math.min(z.instanceCount,zt);Re.renderInstances(ae,Je,We)}else Re.render(ae,Je)};function Le(A,N,z){A.transparent===!0&&A.side===Ye&&A.forceSinglePass===!1?(A.side=bn,A.needsUpdate=!0,$a(A,N,z),A.side=ns,A.needsUpdate=!0,$a(A,N,z),A.side=Ye):$a(A,N,z)}this.compile=function(A,N,z=null){z===null&&(z=A),m=Ft.get(z),m.init(N),y.push(m),z.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),A!==z&&A.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();let V=new Set;return A.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let st=F.material;if(st)if(Array.isArray(st))for(let xt=0;xt<st.length;xt++){let Et=st[xt];Le(Et,z,F),V.add(Et)}else Le(st,z,F),V.add(st)}),m=y.pop(),V},this.compileAsync=function(A,N,z=null){let V=this.compile(A,N,z);return new Promise(F=>{function st(){if(V.forEach(function(xt){Pt.get(xt).currentProgram.isReady()&&V.delete(xt)}),V.size===0){F(A);return}setTimeout(st,10)}Qt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let _e=null;function $i(A){_e&&_e(A)}function Oi(){$s.stop()}function $f(){$s.start()}let $s=new Qp;$s.setAnimationLoop($i),typeof self<"u"&&$s.setContext(self),this.setAnimationLoop=function(A){_e=A,at.setAnimationLoop(A),A===null?$s.stop():$s.start()},at.addEventListener("sessionstart",Oi),at.addEventListener("sessionend",$f),this.render=function(A,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(N),N=at.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,N,C),m=Ft.get(A,y.length),m.init(N),y.push(m),tt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Oe.setFromProjectionMatrix(tt,Pi,N.reversedDepth),J=this.localClippingEnabled,ve=ht.init(this.clippingPlanes,J),d=q.get(A,_.length),d.init(),_.push(d),at.enabled===!0&&at.isPresenting===!0){let st=v.xr.getDepthSensingMesh();st!==null&&kh(st,N,-1/0,v.sortObjects)}kh(A,N,0,v.sortObjects),d.finish(),v.sortObjects===!0&&d.sort(ut,_t),ce=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ce&&Ut.addToRenderList(d,A),this.info.render.frame++,ve===!0&&ht.beginShadows();let z=m.state.shadowsArray;It.render(z,A,N),ve===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=d.opaque,F=d.transmissive;if(m.setupLights(),N.isArrayCamera){let st=N.cameras;if(F.length>0)for(let xt=0,Et=st.length;xt<Et;xt++){let St=st[xt];Kf(V,F,A,St)}ce&&Ut.render(A);for(let xt=0,Et=st.length;xt<Et;xt++){let St=st[xt];Jf(d,A,St,St.viewport)}}else F.length>0&&Kf(V,F,A,N),ce&&Ut.render(A),Jf(d,A,N);C!==null&&E===0&&(ie.updateMultisampleRenderTarget(C),ie.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(v,A,N),gt.resetDefaultState(),M=-1,w=null,y.pop(),y.length>0?(m=y[y.length-1],ve===!0&&ht.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?d=_[_.length-1]:d=null};function kh(A,N,z,V){if(A.visible===!1)return;if(A.layers.test(N.layers)){if(A.isGroup)z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(N);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Oe.intersectsSprite(A)){V&&Yt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(tt);let xt=O.update(A),Et=A.material;Et.visible&&d.push(A,xt,Et,z,Yt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Oe.intersectsObject(A))){let xt=O.update(A),Et=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Yt.copy(A.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Yt.copy(xt.boundingSphere.center)),Yt.applyMatrix4(A.matrixWorld).applyMatrix4(tt)),Array.isArray(Et)){let St=xt.groups;for(let Vt=0,Wt=St.length;Vt<Wt;Vt++){let Ot=St[Vt],ae=Et[Ot.materialIndex];ae&&ae.visible&&d.push(A,xt,ae,z,Yt.z,Ot)}}else Et.visible&&d.push(A,xt,Et,z,Yt.z,null)}}let st=A.children;for(let xt=0,Et=st.length;xt<Et;xt++)kh(st[xt],N,z,V)}function Jf(A,N,z,V){let F=A.opaque,st=A.transmissive,xt=A.transparent;m.setupLightsView(z),ve===!0&&ht.setGlobalState(v.clippingPlanes,z),V&&Rt.viewport(L.copy(V)),F.length>0&&Za(F,N,z),st.length>0&&Za(st,N,z),xt.length>0&&Za(xt,N,z),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Kf(A,N,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[V.id]===void 0&&(m.state.transmissionRenderTarget[V.id]=new yn(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?as:Hn,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let st=m.state.transmissionRenderTarget[V.id],xt=V.viewport||L;st.setSize(xt.z*v.transmissionResolutionScale,xt.w*v.transmissionResolutionScale);let Et=v.getRenderTarget(),St=v.getActiveCubeFace(),Vt=v.getActiveMipmapLevel();v.setRenderTarget(st),v.getClearColor(Y),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),ce&&Ut.render(z);let Wt=v.toneMapping;v.toneMapping=Di;let Ot=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),m.setupLightsView(V),ve===!0&&ht.setGlobalState(v.clippingPlanes,V),Za(A,z,V),ie.updateMultisampleRenderTarget(st),ie.updateRenderTargetMipmap(st),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Ee=0,Je=N.length;Ee<Je;Ee++){let Ue=N[Ee],Re=Ue.object,zt=Ue.geometry,We=Ue.material,me=Ue.group;if(We.side===Ye&&Re.layers.test(V.layers)){let Jn=We.side;We.side=bn,We.needsUpdate=!0,jf(Re,z,V,zt,We,me),We.side=Jn,We.needsUpdate=!0,ae=!0}}ae===!0&&(ie.updateMultisampleRenderTarget(st),ie.updateRenderTargetMipmap(st))}v.setRenderTarget(Et,St,Vt),v.setClearColor(Y,$),Ot!==void 0&&(V.viewport=Ot),v.toneMapping=Wt}function Za(A,N,z){let V=N.isScene===!0?N.overrideMaterial:null;for(let F=0,st=A.length;F<st;F++){let xt=A[F],Et=xt.object,St=xt.geometry,Vt=xt.group,Wt=xt.material;Wt.allowOverride===!0&&V!==null&&(Wt=V),Et.layers.test(z.layers)&&jf(Et,N,z,St,Wt,Vt)}}function jf(A,N,z,V,F,st){A.onBeforeRender(v,N,z,V,F,st),A.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),F.onBeforeRender(v,N,z,V,A,st),F.transparent===!0&&F.side===Ye&&F.forceSinglePass===!1?(F.side=bn,F.needsUpdate=!0,v.renderBufferDirect(z,N,V,F,A,st),F.side=ns,F.needsUpdate=!0,v.renderBufferDirect(z,N,V,F,A,st),F.side=Ye):v.renderBufferDirect(z,N,V,F,A,st),A.onAfterRender(v,N,z,V,F,st)}function $a(A,N,z){N.isScene!==!0&&(N=kt);let V=Pt.get(A),F=m.state.lights,st=m.state.shadowsArray,xt=F.state.version,Et=Z.getParameters(A,F.state,st,N,z),St=Z.getProgramCacheKey(Et),Vt=V.programs;V.environment=A.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(A.isMeshStandardMaterial?Qe:un).get(A.envMap||V.environment),V.envMapRotation=V.environment!==null&&A.envMap===null?N.environmentRotation:A.envMapRotation,Vt===void 0&&(A.addEventListener("dispose",K),Vt=new Map,V.programs=Vt);let Wt=Vt.get(St);if(Wt!==void 0){if(V.currentProgram===Wt&&V.lightsStateVersion===xt)return td(A,Et),Wt}else Et.uniforms=Z.getUniforms(A),A.onBeforeCompile(Et,v),Wt=Z.acquireProgram(Et,St),Vt.set(St,Wt),V.uniforms=Et.uniforms;let Ot=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ot.clippingPlanes=ht.uniform),td(A,Et),V.needsLights=N0(A),V.lightsStateVersion=xt,V.needsLights&&(Ot.ambientLightColor.value=F.state.ambient,Ot.lightProbe.value=F.state.probe,Ot.directionalLights.value=F.state.directional,Ot.directionalLightShadows.value=F.state.directionalShadow,Ot.spotLights.value=F.state.spot,Ot.spotLightShadows.value=F.state.spotShadow,Ot.rectAreaLights.value=F.state.rectArea,Ot.ltc_1.value=F.state.rectAreaLTC1,Ot.ltc_2.value=F.state.rectAreaLTC2,Ot.pointLights.value=F.state.point,Ot.pointLightShadows.value=F.state.pointShadow,Ot.hemisphereLights.value=F.state.hemi,Ot.directionalShadowMap.value=F.state.directionalShadowMap,Ot.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ot.spotShadowMap.value=F.state.spotShadowMap,Ot.spotLightMatrix.value=F.state.spotLightMatrix,Ot.spotLightMap.value=F.state.spotLightMap,Ot.pointShadowMap.value=F.state.pointShadowMap,Ot.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=Wt,V.uniformsList=null,Wt}function Qf(A){if(A.uniformsList===null){let N=A.currentProgram.getUniforms();A.uniformsList=lo.seqWithValue(N.seq,A.uniforms)}return A.uniformsList}function td(A,N){let z=Pt.get(A);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function D0(A,N,z,V,F){N.isScene!==!0&&(N=kt),ie.resetTextureUnits();let st=N.fog,xt=V.isMeshStandardMaterial?N.environment:null,Et=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:is,St=(V.isMeshStandardMaterial?Qe:un).get(V.envMap||xt),Vt=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Wt=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ot=!!z.morphAttributes.position,ae=!!z.morphAttributes.normal,Ee=!!z.morphAttributes.color,Je=Di;V.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Je=v.toneMapping);let Ue=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Re=Ue!==void 0?Ue.length:0,zt=Pt.get(V),We=m.state.lights;if(ve===!0&&(J===!0||A!==w)){let Dn=A===w&&V.id===M;ht.setState(V,A,Dn)}let me=!1;V.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==We.state.version||zt.outputColorSpace!==Et||F.isBatchedMesh&&zt.batching===!1||!F.isBatchedMesh&&zt.batching===!0||F.isBatchedMesh&&zt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&zt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&zt.instancing===!1||!F.isInstancedMesh&&zt.instancing===!0||F.isSkinnedMesh&&zt.skinning===!1||!F.isSkinnedMesh&&zt.skinning===!0||F.isInstancedMesh&&zt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&zt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&zt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&zt.instancingMorph===!1&&F.morphTexture!==null||zt.envMap!==St||V.fog===!0&&zt.fog!==st||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ht.numPlanes||zt.numIntersection!==ht.numIntersection)||zt.vertexAlphas!==Vt||zt.vertexTangents!==Wt||zt.morphTargets!==Ot||zt.morphNormals!==ae||zt.morphColors!==Ee||zt.toneMapping!==Je||zt.morphTargetsCount!==Re)&&(me=!0):(me=!0,zt.__version=V.version);let Jn=zt.currentProgram;me===!0&&(Jn=$a(V,N,F));let Er=!1,Kn=!1,Eo=!1,Xe=Jn.getUniforms(),ci=zt.uniforms;if(Rt.useProgram(Jn.program)&&(Er=!0,Kn=!0,Eo=!0),V.id!==M&&(M=V.id,Kn=!0),Er||w!==A){Rt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Xe.setValue(I,"projectionMatrix",A.projectionMatrix),Xe.setValue(I,"viewMatrix",A.matrixWorldInverse);let zn=Xe.map.cameraPosition;zn!==void 0&&zn.setValue(I,At.setFromMatrixPosition(A.matrixWorld)),Gt.logarithmicDepthBuffer&&Xe.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Xe.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),w!==A&&(w=A,Kn=!0,Eo=!0)}if(F.isSkinnedMesh){Xe.setOptional(I,F,"bindMatrix"),Xe.setOptional(I,F,"bindMatrixInverse");let Dn=F.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Xe.setValue(I,"boneTexture",Dn.boneTexture,ie))}F.isBatchedMesh&&(Xe.setOptional(I,F,"batchingTexture"),Xe.setValue(I,"batchingTexture",F._matricesTexture,ie),Xe.setOptional(I,F,"batchingIdTexture"),Xe.setValue(I,"batchingIdTexture",F._indirectTexture,ie),Xe.setOptional(I,F,"batchingColorTexture"),F._colorsTexture!==null&&Xe.setValue(I,"batchingColorTexture",F._colorsTexture,ie));let hi=z.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&ot.update(F,z,Jn),(Kn||zt.receiveShadow!==F.receiveShadow)&&(zt.receiveShadow=F.receiveShadow,Xe.setValue(I,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(ci.envMap.value=St,ci.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(ci.envMapIntensity.value=N.environmentIntensity),Kn&&(Xe.setValue(I,"toneMappingExposure",v.toneMappingExposure),zt.needsLights&&U0(ci,Eo),st&&V.fog===!0&&Q.refreshFogUniforms(ci,st),Q.refreshMaterialUniforms(ci,V,G,rt,m.state.transmissionRenderTarget[A.id]),lo.upload(I,Qf(zt),ci,ie)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(lo.upload(I,Qf(zt),ci,ie),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Xe.setValue(I,"center",F.center),Xe.setValue(I,"modelViewMatrix",F.modelViewMatrix),Xe.setValue(I,"normalMatrix",F.normalMatrix),Xe.setValue(I,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Dn=V.uniformsGroups;for(let zn=0,Oh=Dn.length;zn<Oh;zn++){let Js=Dn[zn];ee.update(Js,Jn),ee.bind(Js,Jn)}}return Jn}function U0(A,N){A.ambientLightColor.needsUpdate=N,A.lightProbe.needsUpdate=N,A.directionalLights.needsUpdate=N,A.directionalLightShadows.needsUpdate=N,A.pointLights.needsUpdate=N,A.pointLightShadows.needsUpdate=N,A.spotLights.needsUpdate=N,A.spotLightShadows.needsUpdate=N,A.rectAreaLights.needsUpdate=N,A.hemisphereLights.needsUpdate=N}function N0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,N,z){let V=Pt.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Pt.get(A.texture).__webglTexture=N,Pt.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,N){let z=Pt.get(A);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0};let F0=I.createFramebuffer();this.setRenderTarget=function(A,N=0,z=0){C=A,S=N,E=z;let V=!0,F=null,st=!1,xt=!1;if(A){let St=Pt.get(A);if(St.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(I.FRAMEBUFFER,null),V=!1;else if(St.__webglFramebuffer===void 0)ie.setupRenderTarget(A);else if(St.__hasExternalTextures)ie.rebindTextures(A,Pt.get(A.texture).__webglTexture,Pt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ot=A.depthTexture;if(St.__boundDepthTexture!==Ot){if(Ot!==null&&Pt.has(Ot)&&(A.width!==Ot.image.width||A.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(A)}}let Vt=A.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(xt=!0);let Wt=Pt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Wt[N])?F=Wt[N][z]:F=Wt[N],st=!0):A.samples>0&&ie.useMultisampledRTT(A)===!1?F=Pt.get(A).__webglMultisampledFramebuffer:Array.isArray(Wt)?F=Wt[z]:F=Wt,L.copy(A.viewport),k.copy(A.scissor),H=A.scissorTest}else L.copy(Dt).multiplyScalar(G).floor(),k.copy(se).multiplyScalar(G).floor(),H=Ie;if(z!==0&&(F=F0),Rt.bindFramebuffer(I.FRAMEBUFFER,F)&&V&&Rt.drawBuffers(A,F),Rt.viewport(L),Rt.scissor(k),Rt.setScissorTest(H),st){let St=Pt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,St.__webglTexture,z)}else if(xt){let St=N;for(let Vt=0;Vt<A.textures.length;Vt++){let Wt=Pt.get(A.textures[Vt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Vt,Wt.__webglTexture,z,St)}}else if(A!==null&&z!==0){let St=Pt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,St.__webglTexture,z)}M=-1},this.readRenderTargetPixels=function(A,N,z,V,F,st,xt,Et=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xt!==void 0&&(St=St[xt]),St){Rt.bindFramebuffer(I.FRAMEBUFFER,St);try{let Vt=A.textures[Et],Wt=Vt.format,Ot=Vt.type;if(!Gt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=A.width-V&&z>=0&&z<=A.height-F&&(A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Et),I.readPixels(N,z,V,F,Nt.convert(Wt),Nt.convert(Ot),st))}finally{let Vt=C!==null?Pt.get(C).__webglFramebuffer:null;Rt.bindFramebuffer(I.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(A,N,z,V,F,st,xt,Et=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xt!==void 0&&(St=St[xt]),St)if(N>=0&&N<=A.width-V&&z>=0&&z<=A.height-F){Rt.bindFramebuffer(I.FRAMEBUFFER,St);let Vt=A.textures[Et],Wt=Vt.format,Ot=Vt.type;if(!Gt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ae),I.bufferData(I.PIXEL_PACK_BUFFER,st.byteLength,I.STREAM_READ),A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Et),I.readPixels(N,z,V,F,Nt.convert(Wt),Nt.convert(Ot),0);let Ee=C!==null?Pt.get(C).__webglFramebuffer:null;Rt.bindFramebuffer(I.FRAMEBUFFER,Ee);let Je=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Sp(I,Je,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ae),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,st),I.deleteBuffer(ae),I.deleteSync(Je),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,N=null,z=0){let V=Math.pow(2,-z),F=Math.floor(A.image.width*V),st=Math.floor(A.image.height*V),xt=N!==null?N.x:0,Et=N!==null?N.y:0;ie.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,z,0,0,xt,Et,F,st),Rt.unbindTexture()};let k0=I.createFramebuffer(),O0=I.createFramebuffer();this.copyTextureToTexture=function(A,N,z=null,V=null,F=0,st=null){st===null&&(F!==0?(Wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=F,F=0):st=0);let xt,Et,St,Vt,Wt,Ot,ae,Ee,Je,Ue=A.isCompressedTexture?A.mipmaps[st]:A.image;if(z!==null)xt=z.max.x-z.min.x,Et=z.max.y-z.min.y,St=z.isBox3?z.max.z-z.min.z:1,Vt=z.min.x,Wt=z.min.y,Ot=z.isBox3?z.min.z:0;else{let hi=Math.pow(2,-F);xt=Math.floor(Ue.width*hi),Et=Math.floor(Ue.height*hi),A.isDataArrayTexture?St=Ue.depth:A.isData3DTexture?St=Math.floor(Ue.depth*hi):St=1,Vt=0,Wt=0,Ot=0}V!==null?(ae=V.x,Ee=V.y,Je=V.z):(ae=0,Ee=0,Je=0);let Re=Nt.convert(N.format),zt=Nt.convert(N.type),We;N.isData3DTexture?(ie.setTexture3D(N,0),We=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(ie.setTexture2DArray(N,0),We=I.TEXTURE_2D_ARRAY):(ie.setTexture2D(N,0),We=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);let me=I.getParameter(I.UNPACK_ROW_LENGTH),Jn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Er=I.getParameter(I.UNPACK_SKIP_PIXELS),Kn=I.getParameter(I.UNPACK_SKIP_ROWS),Eo=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ue.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ue.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Vt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Wt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ot);let Xe=A.isDataArrayTexture||A.isData3DTexture,ci=N.isDataArrayTexture||N.isData3DTexture;if(A.isDepthTexture){let hi=Pt.get(A),Dn=Pt.get(N),zn=Pt.get(hi.__renderTarget),Oh=Pt.get(Dn.__renderTarget);Rt.bindFramebuffer(I.READ_FRAMEBUFFER,zn.__webglFramebuffer),Rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Oh.__webglFramebuffer);for(let Js=0;Js<St;Js++)Xe&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pt.get(A).__webglTexture,F,Ot+Js),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pt.get(N).__webglTexture,st,Je+Js)),I.blitFramebuffer(Vt,Wt,xt,Et,ae,Ee,xt,Et,I.DEPTH_BUFFER_BIT,I.NEAREST);Rt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(F!==0||A.isRenderTargetTexture||Pt.has(A)){let hi=Pt.get(A),Dn=Pt.get(N);Rt.bindFramebuffer(I.READ_FRAMEBUFFER,k0),Rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,O0);for(let zn=0;zn<St;zn++)Xe?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,hi.__webglTexture,F,Ot+zn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,hi.__webglTexture,F),ci?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Dn.__webglTexture,st,Je+zn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Dn.__webglTexture,st),F!==0?I.blitFramebuffer(Vt,Wt,xt,Et,ae,Ee,xt,Et,I.COLOR_BUFFER_BIT,I.NEAREST):ci?I.copyTexSubImage3D(We,st,ae,Ee,Je+zn,Vt,Wt,xt,Et):I.copyTexSubImage2D(We,st,ae,Ee,Vt,Wt,xt,Et);Rt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ci?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(We,st,ae,Ee,Je,xt,Et,St,Re,zt,Ue.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(We,st,ae,Ee,Je,xt,Et,St,Re,Ue.data):I.texSubImage3D(We,st,ae,Ee,Je,xt,Et,St,Re,zt,Ue):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,st,ae,Ee,xt,Et,Re,zt,Ue.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,st,ae,Ee,Ue.width,Ue.height,Re,Ue.data):I.texSubImage2D(I.TEXTURE_2D,st,ae,Ee,xt,Et,Re,zt,Ue);I.pixelStorei(I.UNPACK_ROW_LENGTH,me),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Jn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Er),I.pixelStorei(I.UNPACK_SKIP_ROWS,Kn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Eo),st===0&&N.generateMipmaps&&I.generateMipmap(We),Rt.unbindTexture()},this.initRenderTarget=function(A){Pt.get(A).__webglFramebuffer===void 0&&ie.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ie.setTextureCube(A,0):A.isData3DTexture?ie.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ie.setTexture2DArray(A,0):ie.setTexture2D(A,0),Rt.unbindTexture()},this.resetState=function(){S=0,E=0,C=null,Rt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var rf=`uniform vec3 headP,headD,headX,headCol; uniform vec2 headK; uniform vec4 lampP[2]; uniform vec3 lampC[2]; uniform float idm,ir;
 vec3 beam(vec3 w,vec3 n){ vec3 o=vec3(0.); if(headK.x>.5){ vec3 L=w-headP; float d=length(L); vec3 l=L/d; float nd=max(dot(n,-l),0.),s=1.; if(headK.x<1.5){ float f=dot(L,headD); vec3 up=cross(headX,headD); float a=dot(L,headX)/max(f,.1),e=dot(L,up)/max(f,.1); s=step(.3,f)*(exp(-a*a*2.6)*.55+exp(-a*a*26.)*1.1)*mix(.10,1.,smoothstep(.045,-.012,e))*smoothstep(-.75,-.16,e); nd=nd*.75+.25*step(.001,nd); } if(headK.x<1.5) s*=smoothstep(1.5,11.,d); o+=headCol*s*nd/(1.+d*d*headK.y); }
  for(int i=0;i<2;i++){ vec3 L=lampP[i].xyz-w; float d2=dot(L,L); if(d2<lampP[i].w*lampP[i].w){ float k=1.-d2/(lampP[i].w*lampP[i].w); o+=lampC[i]*max(dot(n,L/sqrt(d2)),0.)*k*k/(1.+d2*.16); } } return o; }`,of=n=>{for(let t of["headP","headD","headX","headCol","headK","lampP","lampC","idm","ir"])n.uniforms[t]=lt[t]},lt={time:{value:0},wind:{value:1},sunDir:{value:new U(0,1,0)},sunCol:{value:new bt(1,.95,.84)},sky0:{value:new bt("#cfe0ea")},sky1:{value:new bt("#2f6db3")},glowK:{value:1},bounce:{value:new bt("#e2b987")},dust:{value:.5},night:{value:0},moonDir:{value:new U(.5,.5,.6).normalize()},wet:{value:0},ir:{value:0},idm:{value:0},headP:{value:new U},headD:{value:new U(0,0,.01)},headX:{value:new U(1,0,0)},headCol:{value:new bt(0,0,0)},headK:{value:new Kt(0,.01)},lampP:{value:[new xe(0,-99,0,1),new xe(0,-99,0,1)]},lampC:{value:[new bt(0,0,0),new bt(0,0,0)]}},vy=(()=>{let t=new Uint8Array(65536),e=(r,o)=>{let a=new Float32Array(r*r).map(()=>(o=o*16807%2147483647,o/2147483647));return(l,c)=>{let u=l*r,f=c*r,h=Math.floor(u),p=Math.floor(f),g=u-h,x=f-p,d=g*g*(3-2*g),m=x*x*(3-2*x),_=(y,v)=>a[(v%r+r)%r*r+(y%r+r)%r];return(_(h,p)*(1-d)+_(h+1,p)*d)*(1-m)+(_(h,p+1)*(1-d)+_(h+1,p+1)*d)*m}},i=[e(4,11),e(8,23),e(16,37),e(32,41),e(64,53),e(128,61),e(6,71),e(12,83),e(24,97)];for(let r=0;r<128;r++)for(let o=0;o<128;o++){let a=o/128,l=r/128,c=(r*128+o)*4;t[c]=255*(i[0](a,l)*.45+i[1](a,l)*.28+i[2](a,l)*.17+i[3](a,l)*.1),t[c+1]=255*(i[3](a,l)*.35+i[4](a,l)*.4+i[5](a,l)*.25),t[c+2]=255*(i[6](a,l)*.5+i[7](a,l)*.3+i[8](a,l)*.2),t[c+3]=255*i[5](a,l)}let s=new di(t,128,128);return s.wrapS=s.wrapT=Hr,s.magFilter=rn,s.minFilter=pi,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s})();lt.noise={value:vy};var sm=`
 attribute vec4 aux; uniform float time; uniform float wind;
 vec3 windy(vec3 p, vec3 w){ float a = aux.y; if(a<=0.) return p; float t=time; vec3 o=vec3(sin(t*1.3+w.x*.35+w.z*.21)*.6+sin(t*2.9+w.x*1.1+w.y*.8)*.25, sin(t*1.9+w.x*.7-w.z*.6)*.35, cos(t*1.1+w.z*.4+w.x*.15)*.5+sin(t*3.3+w.z*1.3)*.2); return p+o*a*wind; }`,_y=sm+" varying vec3 vW; varying vec3 vWN; varying vec4 vAux; varying vec3 vP; varying vec3 vPN;",yy=`
 varying vec3 vW; varying vec3 vWN; varying vec4 vAux; varying vec3 vP; varying vec3 vPN; uniform sampler2D noise; uniform float time; uniform float glowK; uniform vec3 sunDir,sunCol,sky0,sky1; uniform float dust,night;
 float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
 ${rf}
 // 接縫：回傳 (縫的暗度, 每塊的隨機值)
 // 條件式裡直接 texture2D，顯示卡會把每一種紋路都算一遍。先在外面量好變化率（gX gY fW），裡面用 nz 取，才會真的只算用到的那一種
 vec2 gX,gY,fW; vec4 nz(vec2 p,vec2 k){ return textureGrad(noise,p,gX*k,gY*k); }
 vec3 blocks(vec2 uv, vec2 sz, float gap, float shift){ float row=floor(uv.y/sz.y); float o=fract(row*shift+h1(vec2(row,3.))*.35)*sz.x; vec2 q=vec2(uv.x+o,uv.y)/sz; vec2 id=vec2(floor(q.x),row); vec2 f=fract(q); vec2 d=min(f,1.-f)*sz; float aa=max(fW.x,fW.y)+1e-4; float e=min(d.x,d.y); gap*=.45+h1(id+7.)*1.1; float line=1.-smoothstep(gap*.5,gap*.5+aa*1.4+.008,e); float fade=1.-smoothstep(.04,.30,aa/min(sz.x,sz.y)*2.2); float lip=smoothstep(gap+.08,gap,e)*(1.-line); return vec3(line*fade, h1(id), lip*fade*sign(f.y-.5)); }`,by=`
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
  diffuseColor.rgb=max(c,0.); }`,xa=(n,t)=>(n.onBeforeCompile=e=>{Object.assign(e.uniforms,{time:lt.time,wind:lt.wind,noise:lt.noise,glowK:lt.glowK,sunDir:lt.sunDir,sunCol:lt.sunCol,sky0:lt.sky0,sky1:lt.sky1,dust:lt.dust,night:lt.night}),of(e),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+_y).replace("#include <begin_vertex>",`#include <begin_vertex>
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
`+yy).replace("#include <color_fragment>",`#include <color_fragment>
`+by).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=diffuseColor.rgb*vAux.w*glowK; { vec3 bn=normalize(vWN); if(!gl_FrontFacing) bn=-bn; totalEmissiveRadiance+=diffuseColor.rgb*beam(vW,bn); } if(abs(vAux.x-10.)<.4){ vec3 vv=normalize(cameraPosition-vW),nn=normalize(vWN); if(dot(nn,vv)<0.) nn=-nn; vec3 rr=reflect(-vv,nn); float up=rr.y*.5+.5; vec3 env=mix(vec3(.30,.22,.15)*(1.-night*.8),mix(sky0,sky1,smoothstep(.5,1.,up)),smoothstep(.42,.60,up)); totalEmissiveRadiance+=diffuseColor.rgb*env*.62*(1.-night*.45)+sunCol*diffuseColor.rgb*(pow(max(dot(rr,sunDir),0.),26.)*2.4+pow(max(dot(rr,sunDir),0.),160.)*6.)*(1.-night*.7); }`),e.fragmentShader=e.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 if(idm>.5){ float k=floor(vAux.x+.5); float q=k==21.||k==23.?8.:k==20.?10.:k==22.?(diffuseColor.r>diffuseColor.g+.01?5.:6.):k==7.?7.:k==24.||k==4.||k==17.?11.:11.; gl_FragColor=vec4(q/16.,0.,0.,1.); }`),n.userData.leaf&&(e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   { float tr=max(0.,dot(normalize(vWN)*-1.,sunDir)); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.15,1.2,.45)*tr*.42; }`)),t?.(e)},n),xi=xa(new rs({vertexColors:!0})),mn=xa(new rs({vertexColors:!0,side:Ye})),My=(()=>{let n=new rs({vertexColors:!0,side:Ye});return n.userData.leaf=1,xa(n)})();My.customProgramCacheKey=()=>"leaf";var AS=xa(new Qr({vertexColors:!0,roughness:.34,metalness:.75,envMapIntensity:1})),ES=xa(new Qr({vertexColors:!0,roughness:.42,metalness:0})),qc=new Ns({depthPacking:so,side:Ye});qc.onBeforeCompile=n=>{n.uniforms.time=lt.time,n.uniforms.wind=lt.wind,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+sm).replace("#include <begin_vertex>",`#include <begin_vertex>
   vec4 w0=vec4(transformed,1.);
   #ifdef USE_INSTANCING
   w0=instanceMatrix*w0;
   #endif
   transformed=windy(transformed,(modelMatrix*w0).xyz);`)};var ne=(n,t=xi,{cast:e=!0,receive:i=!0,wind:s=!1}={})=>{let r=new ye(n.build?n.build():n,t);return r.castShadow=e,r.receiveShadow=i,s&&(r.customDepthMaterial=qc),r},Yc=(n,t,e)=>{let i=new he;for(let s of n.tiles())i.add(ne(s,t,e));return i};var ho=(n,t,e,i=0,s=1,r=0,o=0)=>new Zt().compose(new U(n,t,e),new Un().setFromEuler(new dn(r,i,o,"YXZ")),typeof s=="number"?new U(s,s,s):new U(...s));$t.shadowmap_pars_fragment=$t.shadowmap_pars_fragment.replace("texture2D( depths, uv )","textureLod( depths, uv, 0. )");$t.lights_fragment_begin=$t.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? (getShadow\( directionalShadowMap[^;]*\)) : 1\.0;/,"if ( receiveShadow && dot( geometryNormal, directLight.direction ) > 0. ) directLight.color *= $1;");var yt=(n,t,e)=>n+(t-n)*e,Xt=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Ce=(n,t,e)=>(e=Xt((e-n)/(t-n)),e*e*(3-2*e)),fe=(n=0,t=0,e=0)=>new U(n,t,e),Qc=[{dpr:.7,msaa:0,sh:1024,ao:0,bloom:1,rays:0},{dpr:.85,msaa:2,sh:2048,ao:0,bloom:1,rays:0},{dpr:1,msaa:2,sh:2048,ao:1,bloom:1,rays:1},{dpr:1.5,msaa:4,sh:4096,ao:1,bloom:1,rays:1},{dpr:.86,msaa:2,sh:2048,ao:1,bloom:1,rays:1}],et={q:2,auto:!0,exposure:1,look:{bloom:.55,ao:1,aoR:1.1,rays:.5,haze:0,sat:1.08,vig:.28,fade:0,fadeCol:new bt("#f7ecd2"),warm:0},w:1,h:1,fps:60};et.Q=Qc;var Ve,Bs,us,Jc,Gn=[],Kc,Mn,lm=new Fe;lm.setAttribute("position",new we([-1,-1,0,3,-1,0,-1,3,0],3));var th=new ye(lm),uf=new Zr,cm=new lr(-1,1,1,-1,0,1);th.frustumCulled=!1;uf.add(th);var xr=(n,t)=>new na({glslVersion:pa,uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"in vec3 position; out vec2 uv; void main(){ uv=position.xy*.5+.5; gl_Position=vec4(position,1.); }",fragmentShader:`precision highp float; in vec2 uv; out vec4 o; ${n}`}),si=()=>({value:null}),zs=()=>({value:new Kt}),Os=(n,t)=>{th.material=n,Ve.setRenderTarget(t),Ve.render(uf,cm)},Sy="uniform sampler2D tD; uniform vec4 P; /* near far tanX tanY */ float lin(float d){ return P.x*P.y/(P.y-d*(P.y-P.x)); } vec3 vp(vec2 u){ float z=lin(textureLod(tD,u,0.).r); return vec3((u*2.-1.)*P.zw*z,-z); }",af=xr(`${Sy} uniform vec2 px; uniform float rad; uniform float t;
 void main(){ float d0=textureLod(tD,uv,0.).r; if(d0>.99999){ o=vec4(1.); return; } vec3 p=vp(uv); vec3 l=p-vp(uv-vec2(px.x,0.)),r=vp(uv+vec2(px.x,0.))-p,d=p-vp(uv-vec2(0.,px.y)),u=vp(uv+vec2(0.,px.y))-p;
  vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(d.z)<abs(u.z)?d:u)); float R=rad*(1.+-p.z*.012); float rs=min(R/(-p.z*P.w*2.),.22); float phi=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831; float s=0.; const int N=11;
  for(int i=0;i<N;i++){ float a=(float(i)+.5)/float(N); float th=a*7.*6.2831+phi; vec2 q=uv+vec2(cos(th)*P.w/P.z,sin(th))*rs*a; vec3 v=vp(q)-p; float vv=dot(v,v),vn=dot(v,n)-.004*-p.z-.012; float f=max(R*R-vv,0.); s+=f*f*f*max(vn/(.02+vv),0.); }
  float R6=R*R*R; R6*=R6; float ao=max(0.,1.-s/R6*R*3.4/float(N)); o=vec4(ao,clamp(-p.z/400.,0.,1.),0.,1.); }`,{tD:si(),P:{value:new xe},px:zs(),rad:{value:1},t:{value:0}}),gr=xr("uniform sampler2D tA; uniform vec2 dir; void main(){ vec4 c=texture(tA,uv); float s=c.r,w=1.; for(int i=-3;i<=3;i++){ if(i==0) continue; vec4 q=texture(tA,uv+dir*float(i)); float k=exp(-float(i*i)*.16)*max(0.,1.-abs(q.g-c.g)*400./(1.+c.g*40.)); s+=q.r*k; w+=k; } o=vec4(s/w,c.g,0.,1.); }",{tA:si(),dir:zs()}),va=xr("uniform sampler2D tA; uniform vec2 px; uniform float ex; void main(){ vec3 c=vec3(0.); float w=0.; for(int i=0;i<4;i++){ vec2 q=vec2(i&1,i>>1)*2.-1.; vec3 s=min(texture(tA,uv+q*px).rgb*ex,vec3(40.)); float k=1./(1.+max(s.r,max(s.g,s.b))); c+=s*k; w+=k; } c/=w; float l=max(c.r,max(c.g,c.b)); c*=smoothstep(.95,2.2,l); o=vec4(c,1.); }",{tA:si(),px:zs(),ex:{value:1}}),$c=xr("uniform sampler2D tA; uniform vec2 px; void main(){ vec3 c=texture(tA,uv).rgb*4.; c+=texture(tA,uv+px*vec2(-1.,-1.)).rgb+texture(tA,uv+px*vec2(1.,-1.)).rgb+texture(tA,uv+px*vec2(-1.,1.)).rgb+texture(tA,uv+px).rgb; o=vec4(c/8.,1.); }",{tA:si(),px:zs()}),_a=xr("uniform sampler2D tA; uniform sampler2D tB; uniform vec2 px; uniform float k; void main(){ vec3 c=vec3(0.); c+=texture(tA,uv+px*vec2(-1.,0.)).rgb*2.+texture(tA,uv+px*vec2(1.,0.)).rgb*2.+texture(tA,uv+px*vec2(0.,1.)).rgb*2.+texture(tA,uv+px*vec2(0.,-1.)).rgb*2.; c+=texture(tA,uv+px*vec2(-1.,-1.)).rgb+texture(tA,uv+px*vec2(1.,-1.)).rgb+texture(tA,uv+px*vec2(-1.,1.)).rgb+texture(tA,uv+px).rgb; o=vec4(c/12.*k+texture(tB,uv).rgb,1.); }",{tA:si(),tB:si(),px:zs(),k:{value:.85}}),ya=xr("uniform sampler2D tD; uniform sampler2D tA; uniform vec2 sun; uniform float asp; uniform float ex; void main(){ vec2 d=(sun-uv)/22.; vec2 u=uv+d*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583)))); float s=0.,w=1.; for(int i=0;i<22;i++){ vec2 q=(u-sun)*vec2(asp,1.); float m=step(.99999,textureLod(tD,u,0.).r)*exp(-dot(q,q)*9.); s+=m*w; w*=.955; u+=d; } o=vec4(vec3(s/16.),1.); }",{tD:si(),tA:si(),sun:zs(),asp:{value:1},ex:{value:1}}),hs=xr(`uniform sampler2D tC,tAO,tB,tR,tD,noise; uniform float ex,kB,kA,kR,sat,vig,fade,time,haze,asp,warm; uniform vec3 fadeCol,rayCol; uniform vec2 near_; uniform vec2 res;
 vec3 tone(vec3 c){ float x=min(c.r,min(c.g,c.b)); float o_=x<.08?x-6.25*x*x:.04; c-=o_; float p=max(c.r,max(c.g,c.b)); const float s=.70; if(p>=s){ float d=1.-s; float np=1.-d*d/(p+d-s); c*=np/p; float g=1.-1./(.12*(p-np)+1.); c=mix(c,vec3(np),g); } c=clamp(c,0.,1.); return mix(c,c*c*(3.-2.*c),.16); }
 void main(){ vec2 u=uv; float d=textureLod(tD,uv,0.).r; float z=near_.x*near_.y/(near_.y-d*(near_.y-near_.x)); if(haze>0.){ float k=haze*smoothstep(18.,110.,z)*(1.-smoothstep(.62,.8,uv.y))*step(d,.99999); u+=(texture(noise,uv*vec2(2.2*asp,3.4)+vec2(time*.02,-time*.16)).rg-.5)*.0075*k; }
  vec3 c=texture(tC,u).rgb; float ao=texture(tAO,u).r; ao=mix(1.,ao,kA*(1.-smoothstep(60.,220.,z))); c*=mix(vec3(.42,.36,.42),vec3(1.),ao); c*=ex; c+=texture(tB,u).rgb*kB; c+=texture(tR,u).r*kR*rayCol;
  float L=dot(c,vec3(.2126,.7152,.0722)); c=max(vec3(0.),mix(vec3(L),c,sat)); c=mix(c,c*vec3(1.08,1.,.86),warm); c=tone(c); vec2 q=(uv-.5)*vec2(min(asp,1.4),1.); c*=1.-vig*smoothstep(.12,.95,dot(q,q)*1.9); c=mix(c,fadeCol,fade); c=pow(c,vec3(1./2.2)); c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.014; o=vec4(c,1.); }`,{tC:si(),tAO:si(),tB:si(),tR:si(),tD:si(),noise:lt.noise,ex:{value:1},kB:{value:0},kA:{value:0},kR:{value:0},sat:{value:1},vig:{value:0},fade:{value:0},time:lt.time,haze:{value:0},asp:{value:1},warm:{value:0},fadeCol:{value:new bt},rayCol:{value:new bt(1,.86,.6)},near_:zs(),res:zs()}),hm=new di(new Uint8Array([255,255,255,255]),1,1),lf=new di(new Uint8Array([0,0,0,255]),1,1);hm.needsUpdate=lf.needsUpdate=!0;function um(n){Ve=new Wc({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),Ve.shadowMap.enabled=!0,Ve.shadowMap.type=Xl,Ve.toneMapping=Di,Ve.outputColorSpace=is,Ve.info.autoReset=!1,et.R=Ve,Mn=et.cam=new Rn(50,1,.15,5e3);let t=+localStorage.getItem("airdrop.q");if(localStorage.getItem("airdrop.q")!==null&&t>=0&&t<4)et.q=t,et.auto=!1;else{let e=localStorage.getItem("airdrop.lv");e!==null&&cf.includes(+e)&&(et.q=Math.min(+e,4))}return hf(),addEventListener("resize",hf),Ve}function wy(n,t=!1){et.q=Xt(n,0,4),et.auto=t;try{t?localStorage.removeItem("airdrop.q"):localStorage.setItem("airdrop.q",et.q)}catch{}hf(),et.stage?.fitShadow()}var cf=[0,1,4,2,3],be={n:0,t:0,bad:0,good:0,from:-1,f0:0,up:!1,lock:!1,hold:2};function ba(n=1.2){be.hold=Math.max(be.hold,n),be.n=be.t=0}function fm(n){if(n>200)return ba();if(be.hold>0){be.hold-=n/1e3;return}if(be.n++,be.t+=n,be.t<800)return;let t=et.fps=1e3*be.n/be.t;if(be.n=be.t=0,!et.auto||be.lock)return;let e=cf.indexOf(et.q),i=s=>{wy(cf[s],!0);try{localStorage.setItem("airdrop.lv",et.q)}catch{}ba(.8)};if(t>52){be.bad=0,t>57&&!be.up&&++be.good>14&&(e<3||e<4&&devicePixelRatio>1)&&(be.good=0,be.up=!0,be.from=-1,i(e+1));return}if(be.good=0,!(++be.bad<2)){if(be.bad=0,be.from<0)be.from=e,be.f0=t;else if(be.from-e>=2&&t<be.f0*1.08)return be.lock=!0,i(be.from);e>0&&i(Math.max(0,e-(t<34?2:1)))}}function hf(){let n=innerWidth,t=innerHeight,e=Qc[et.q],i=n*t,s=Math.min(devicePixelRatio||1,e.dpr);e.dpr<1&&(s=e.dpr*Math.min(1.5,devicePixelRatio||1));let r=[1e6,13e5,142e4,37e5,12e5][et.q];s=Math.min(s,Math.sqrt(r/i)),et.w=n,et.h=t,Ve.setPixelRatio(s),Ve.setSize(n,t,!1);let o=Math.max(2,Math.round(n*s)),a=Math.max(2,Math.round(t*s));et.W=o,et.H=a;for(let f of[Bs,us,Jc,Kc,...Gn])f?.dispose();let l={type:as,depthBuffer:!1,minFilter:rn,magFilter:rn};Bs=new yn(o,a,{...l,depthBuffer:!0,samples:e.msaa,depthTexture:new rr(o,a,Hi)}),Bs.depthTexture.minFilter=Bs.depthTexture.magFilter=Pn,us=new yn(o>>1,a>>1,{...l,type:Hn}),Jc=us.clone(),Kc=new yn(o>>2,a>>2,{...l,type:Hn}),Gn=[];let c=o>>1,u=a>>1;for(let f=0;f<6&&u>6;f++)Gn.push(new yn(c,u,l),f?new yn(c,u,l):null),c>>=1,u>>=1;Mn.aspect=n/t,et.portrait=n/t<.8,et.onResize?.()}var cs=fe(),rm=-1e9,om=null;function Ma(n,t=null){if(et.mute)return;let e=Qc[et.q],i=et.look;Mn.updateMatrixWorld(),Ve.info.reset(),n.pre?.();{let c=performance.now(),u=c-rm>30||n!==om||!n.sun.shadow.map;u&&(rm=c),Ve.shadowMap.autoUpdate=u,om=n}Ve.setRenderTarget(Bs),Ve.clear(),Ve.render(n.scene,Mn);let s=Math.tan(Mn.fov*Math.PI/360)/Mn.zoom,r=s*Mn.aspect,o=Bs.depthTexture;if(hs.uniforms.tAO.value=hm,hs.uniforms.tB.value=lf,hs.uniforms.tR.value=lf,e.ao&&i.ao>.01&&lt.night.value<.5){let c=af.uniforms;c.tD.value=o,c.P.value.set(Mn.near,Mn.far,r,s),c.px.value.set(1/et.W,1/et.H),c.rad.value=i.aoR,Os(af,us),gr.uniforms.tA.value=us.texture,gr.uniforms.dir.value.set(1.2/us.width,0),Os(gr,Jc),gr.uniforms.tA.value=Jc.texture,gr.uniforms.dir.value.set(0,1.2/us.height),Os(gr,us),hs.uniforms.tAO.value=us.texture}if(e.bloom){va.uniforms.tA.value=Bs.texture,va.uniforms.px.value.set(.5/et.W,.5/et.H),va.uniforms.ex.value=et.exposure*(et.lift||1),Os(va,Gn[0]);let c=Gn.length/2;for(let f=1;f<c;f++){let h=Gn[(f-1)*2];$c.uniforms.tA.value=h.texture,$c.uniforms.px.value.set(1/h.width,1/h.height),Os($c,Gn[f*2])}let u=Gn[(c-1)*2];for(let f=c-2;f>=0;f--){let h=f?Gn[f*2+1]:et._b0&&et._b0.width===Gn[0].width&&et._b0.height===Gn[0].height?et._b0:(et._b0?.dispose(),et._b0=new yn(Gn[0].width,Gn[0].height,{type:as,depthBuffer:!1,minFilter:rn,magFilter:rn}));_a.uniforms.tA.value=u.texture,_a.uniforms.tB.value=Gn[f*2].texture,_a.uniforms.px.value.set(1/u.width,1/u.height),Os(_a,h),u=h}hs.uniforms.tB.value=u.texture}let a=0;if(e.rays&&i.rays>.01&&n.sunVisible!==!1){cs.copy(lt.sunDir.value).multiplyScalar(1e3).add(Mn.position);let c=cs.clone().applyMatrix4(Mn.matrixWorldInverse).z;if(cs.project(Mn),c<0&&Math.abs(cs.x)<1.6&&Math.abs(cs.y)<1.6){let u=Math.max(Math.abs(cs.x),Math.abs(cs.y));a=i.rays*Ce(1.6,.95,u),ya.uniforms.tD.value=o,ya.uniforms.sun.value.set(cs.x*.5+.5,cs.y*.5+.5),ya.uniforms.asp.value=Mn.aspect,Os(ya,Kc),hs.uniforms.tR.value=Kc.texture}}let l=hs.uniforms;l.tC.value=Bs.texture,l.tD.value=o,l.ex.value=et.exposure*(et.lift||1),l.kB.value=i.bloom*.32,l.kA.value=i.ao,l.kR.value=a,l.sat.value=i.sat,l.vig.value=i.vig,l.fade.value=i.fade,l.fadeCol.value.copy(i.fadeCol),l.haze.value=i.haze,l.asp.value=Mn.aspect,l.warm.value=i.warm,l.near_.value.set(Mn.near,Mn.far),l.rayCol.value.copy(lt.sunCol.value).multiplyScalar(1.1),Os(hs,t),Ve.setRenderTarget(null)}var am=!1,Ty=n=>new Promise(t=>setTimeout(t,n));et.prep=async n=>{if(!am){am=!0;for(let t of[af,gr,va,$c,_a,ya,hs])th.material=t,Ve.compile(uf,cm)}for(let t of n.tries||[()=>{}]){let e=t(),i=[...Ve.compile(n.scene,Mn)];e?.();for(let s=0;s<400&&i.some(r=>Ve.properties.get(r).currentProgram?.isReady()===!1);s++)await Ty(15)}};var Ay=()=>new Ke({side:bn,depthWrite:!1,fog:!1,uniforms:{sky0:lt.sky0,sky1:lt.sky1,sunDir:lt.sunDir,sunCol:lt.sunCol,noise:lt.noise,time:lt.time,night:lt.night,moonDir:lt.moonDir,cloud:{value:.5},disc:{value:1},size:{value:1}},vertexShader:"varying vec3 vD; void main(){ vD=normalize(position); vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 vD; uniform vec3 sky0,sky1,sunDir,sunCol; uniform sampler2D noise; uniform float time,cloud,disc,night,size; uniform vec3 moonDir; float hs(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } void main(){ vec3 d=normalize(vD); float y=max(d.y,0.); vec3 mid=mix(sky1,mix(vec3(.62,.83,.98),sky0,.35),.52*(1.-night)); vec3 c=mix(sky0,mid,smoothstep(0.,.26,y)); c=mix(c,sky1,smoothstep(.12,.62,y)); c=mix(c,sky1*.62,smoothstep(.5,1.,y)*.7); float s=max(dot(d,sunDir),0.);
   vec2 q=d.xz/(d.y+.16); float n=texture2D(noise,q*vec2(.055,.16)+vec2(time*.0006,0.)).r*.6+texture2D(noise,q*vec2(.15,.5)+.3).b*.4; float cl=smoothstep(.50,.80,n)*smoothstep(.015,.22,d.y)*cloud; c=mix(c,mix(sky0*1.05,sunCol,.35)*1.08,cl*.62);
   c+=sunCol*(pow(s,6.)*.10+pow(s,48.)*.26+pow(s,420.)*1.1)*(.6+.4*disc); float w0=.00045*size; c+=sunCol*smoothstep(1.-w0,1.-w0*.45,s)*46.*disc;
   if(night>.01){ vec2 g=vec2(atan(d.z,d.x)*46.,asin(clamp(d.y,-1.,1.))*52.); vec2 id=floor(g),f=fract(g)-.5; float r=hs(id); vec2 o=(vec2(hs(id+3.),hs(id+7.))-.5)*.7; float st=smoothstep(.055,.0,length(f-o))*step(.62,r)*(.35+.65*hs(id+11.))*(.7+.3*sin(time*(1.+r*3.)+r*40.)); c+=vec3(.9,.95,1.)*st*night*smoothstep(.02,.25,d.y)*(1.-cl)*1.3; float m=dot(d,moonDir); c+=vec3(.86,.92,1.)*(smoothstep(.99955,.99968,m)*3.2+pow(max(m,0.),900.)*.35+pow(max(m,0.),40.)*.10)*night; }
   gl_FragColor=vec4(c,1.); }`}),Zc=[[0,"#ffa95c","#3a7ec4","#ffa851",3.1,.9,.1,1.28],[14,"#ffd08f","#2a80d0","#ffc079",4.2,1.05,.14,1.16],[32,"#fff0c9","#1c78d2","#ffdfae",4.4,1.3,.18,1.02],[60,"#f7f6ea","#1468c6","#fff0d4",4.4,1.6,.24,.92],[90,"#f8f5e6","#0c57b4","#fff6e2",4.4,2,.34,.86]].map(n=>[n[0],new bt(n[1]),new bt(n[2]),new bt(n[3]),...n.slice(4)]),jc=class{constructor({fog:t=.0026,shadow:e=46,focus:i=[0,0,0],hemi:s=["#a9c6ff","#e9b982"],hemiK:r=1,cloud:o=.55,tint:a=null}={}){let l=this.scene=new Zr;l.fog=new Xo("#fff",t),this.fogBase=t,this.sun=new ra("#fff",3),this.sun.castShadow=!0,l.add(this.sun,this.sun.target),this.hemi=new sa(s[0],s[1],1),this.fill=new oa("#b9cdf5",0),l.add(this.hemi,this.fill),this.hemiK=r,this.sR=e,this.focus=fe(...i),this.tint=a,this.sky=new ye(new ea(1,48,24),Ay()),this.sky.frustumCulled=!1,this.sky.renderOrder=50,this.sky.material.uniforms.cloud.value=o,l.add(this.sky),this.dir=fe(0,1,0),this.fitShadow(),this.ups=[]}fitShadow(){let t=this.sun.shadow,e=this.sR,i=t.camera,s=Qc[et.q].sh;t.mapSize.x!==s&&(t.mapSize.set(s,s),t.map?.dispose(),t.map=null),i.left=i.bottom=-e,i.right=i.top=e,i.near=1,i.far=420,i.updateProjectionMatrix(),t.bias=-25e-5,t.normalBias=e/s*2.2,t.radius=1.6}setSun(t){this.dir.copy(t).normalize()}light(){if(this.lightFn)return this.lightFn();let t=this.dir;lt.sunDir.value.copy(t);let e=Math.asin(Xt(t.y,-1,1))*57.2958,i=0;for(;i<Zc.length-2&&e>Zc[i+1][0];)i++;let s=Zc[i],r=Zc[i+1],o=Xt((e-s[0])/(r[0]-s[0]));lt.sky0.value.lerpColors(s[1],r[1],o),lt.sky1.value.lerpColors(s[2],r[2],o),this.tint&&(lt.sky0.value.lerp(this.tint[0],this.tint[2]),lt.sky1.value.lerp(this.tint[1],this.tint[2])),lt.sunCol.value.lerpColors(s[3],r[3],o),this.sun.color.copy(lt.sunCol.value),this.sun.intensity=yt(s[4],r[4],o)*(this.sunK??1),this.hemi.intensity=yt(s[5],r[5],o)*this.hemiK,this.fill.intensity=yt(s[6],r[6],o)*(this.fillK??1),et.exposure=yt(s[7],r[7],o)*(this.exK??1),this.scene.fog.color.copy(lt.sky0.value),this.sun.target.position.copy(this.focus),this.sun.position.copy(this.focus).addScaledVector(t,200)}on(t){return this.ups.push(t),t}update(t,e){for(let i of this.ups)i(t,e)}};et.stats=()=>({calls:Ve.info.render.calls,tris:Ve.info.render.triangles,geos:Ve.info.memory.geometries});var dm=Math.PI/180;var pm=matchMedia("(prefers-reduced-motion: reduce)").matches;var Fn=(n,t,e,i)=>yt(n,t,1-Math.exp(-e*i)),mm=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;var uo=fe(),fo=fe(),eh=fe(),Ey=fe(0,1,0),nh=class{constructor(t){this.cam=t,this.pos=fe(0,3,10),this.look=fe(),this.fov=50,this.yaw=0,this.pitch=.3,this.dist=6.2,this.mode="free",this.boxes=[],this.t=1,this.dur=1,this.shake=0,this.dyaw=0,this.dpitch=0,this.roll=0}shot(t,e=1.6,i=mm){return this.f=t,this.mode="shot",this._go(e,i),new Promise(s=>{this.done?.(),this.done=s})}follow(t,e=1.2,i=mm){this.get=t,this.mode="follow",this._go(e,i)}_go(t,e){this.p0=this.pos.clone(),this.l0=this.look.clone(),this.f0=this.fov,this.t=0,this.dur=Math.max(.001,pm?Math.min(t,.8):t),this.e=e}cut(){this.t=1,this.tick(0)}want(){if(this.mode==="follow"){let t=this.get(),e=et.portrait;fo.copy(t),fo.y+=e?1.7:1.55;let i=Math.cos(this.pitch),s=this.dist*(e?1.25:1);eh.set(Math.sin(this.yaw)*i,Math.sin(this.pitch),Math.cos(this.yaw)*i);let r=this.clip(fo,eh,s);uo.copy(fo).addScaledVector(eh,r);let o=(this.floor?.(uo.x,uo.z)??0)+.5;return uo.y<o&&(uo.y=o),fo.addScaledVector(eh,-1.5),{p:uo,l:fo,f:50}}return this.f()}clip(t,e,i){let s=i;for(let r of this.boxes){let o=0,a=s;for(let l of["x","y","z"]){let c=1/(e[l]||1e-9),u=(r.min[l]-.25-t[l])*c,f=(r.max[l]+.25-t[l])*c;if(u>f&&([u,f]=[f,u]),o=Math.max(o,u),a=Math.min(a,f),o>a)break}o<=a&&o>.01&&(s=Math.min(s,o))}return this.kd=this.kd===void 0||s<this.kd?s:yt(this.kd,s,.06),Math.max(1.2,this.kd)}tick(t){let e=this.f||this.get?this.want():{p:this.pos,l:this.look,f:this.fov};if(this.t<1){this.t=Math.min(1,this.t+t/this.dur);let l=this.e(this.t);if(this.pos.lerpVectors(this.p0,e.p,l),this.look.lerpVectors(this.l0,e.l,l),this.fov=yt(this.f0,e.f||50,l),this.t>=1){let c=this.done;this.done=null,c?.()}}else{let l=this.mode==="follow"?9:e.k||14;if(this.pos.lerp(e.p,t?1-Math.exp(-l*t):1),this.look.lerp(e.l,t?1-Math.exp(-l*t):1),this.fov=t?Fn(this.fov,e.f||50,6,t):e.f||50,this.done){let c=this.done;this.done=null,c()}}let i=this.cam;if(i.position.copy(this.pos),this.shake>.001&&!pm){let l=this.shake;i.position.x+=(Math.random()-.5)*l,i.position.y+=(Math.random()-.5)*l,this.shake*=Math.exp(-7*t)}i.up.copy(e.up||Ey),i.lookAt(this.look);let s=i.aspect,r=Math.tan(this.fov*dm/2),o=1.55,a=r;s<o&&(a=yt(r,r*o/s,e.keep??.62)),i.fov=Math.min(e.maxf||86,Math.atan(a)*2/dm),i.updateProjectionMatrix()}};var tn={keys:new Set,stack:[],ray:new aa,v:new Kt,axis:{x:0,y:0}};function xm(n){let t=null,e=0,i=0,s=0,r=0,o=0,a=0,l=null,c=()=>tn.stack.at(-1)||{},u=h=>(tn.v.set(h.clientX/innerWidth*2-1,1-h.clientY/innerHeight*2),{x:h.clientX,y:h.clientY,dx:h.clientX-s,dy:h.clientY-r,touch:h.pointerType==="touch"});n.addEventListener("pointerdown",h=>{if(t!==null){if(h.pointerId!==t)return;f(h)}t=h.pointerId;try{n.setPointerCapture(t)}catch{}s=e=h.clientX,r=i=h.clientY,o=0,a=performance.now();let p=c();l=p.down?.(u(h))?p:null,tn.any?.()}),n.addEventListener("pointermove",h=>{let p=u(h);if(t===null){c().hover?.(p);return}h.pointerId===t&&(o=Math.max(o,Math.hypot(h.clientX-e,h.clientY-i)),l?l.drag?.(p):o>(p.touch?9:4)&&c().orbit?.(p),s=h.clientX,r=h.clientY)});let f=h=>{if(h.pointerId!==t)return;let p=u(h);t=null;let g=c();l?(l.up?.(p,o),l=null):o<9&&performance.now()-a<600&&h.type==="pointerup"&&g.tap?.(p)};n.addEventListener("pointerup",f),n.addEventListener("pointercancel",f),addEventListener("blur",()=>{if(t!==null){t=null;let h=l;l=null,h?.up?.({x:s,y:r,dx:0,dy:0},o)}}),n.addEventListener("contextmenu",h=>h.preventDefault()),n.addEventListener("wheel",h=>{h.preventDefault(),c().wheel?.(h.deltaY)},{passive:!1}),addEventListener("keydown",h=>{if(h.ctrlKey||h.metaKey||h.altKey||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||""))return;let p=h.key.length===1?h.key.toLowerCase():h.key;if(tn.any?.(),!h.repeat&&(tn.keys.add(p),tn.onKey?.(p,h)===!0))return h.preventDefault();["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(h.key)&&document.activeElement?.tagName!=="BUTTON"&&h.preventDefault()}),addEventListener("keyup",h=>tn.keys.delete(h.key.length===1?h.key.toLowerCase():h.key)),addEventListener("blur",()=>tn.keys.clear())}var Sa=n=>(tn.stack.push(n),n),wa=n=>{let t=tn.stack.indexOf(n);t>=0&&tn.stack.splice(t,1)},fs=(...n)=>n.some(t=>tn.keys.has(t)),gm=new fi;function Ta(n,t,e=fe()){return tn.ray.setFromCamera(tn.v,et.cam),gm.setFromNormalAndCoplanarPoint(n,t),tn.ray.ray.intersectPlane(gm,e)}var US=fe(0,1,0);var X={plain:0,ashlar:1,brick:2,pave:3,wood:4,sand:5,drum:6,leaf:7,tile:8,cloth:9,metal:10,marble:11,mosaic:12,scroll:13,granite:14,plankZ:15,plankX:16,rock:17,scale:18,thatch:19,sheet:20,road:21,soil:22,conc:23,bark:24},rh=7,B=(n=1,t)=>{rh=rh*16807%2147483647;let e=(rh-1)/2147483646;return t===void 0?e*n:n+e*(t-n)},_m=n=>{rh=n},vi=n=>n[Math.floor(B()*n.length)],Wn=(n,t,e)=>new U(n,t,e),Aa=Math.PI*2,Ea=Wn(),ih=Wn(),sh=Wn(),po=Wn(),Cy=Wn(),vm=new Zt,re=class{constructor(){this.p=[],this.n=[],this.c=[],this.a=[],this.m=new Zt,this.st=[],this.col=new bt(1,1,1),this.pat=0,this.wind=0,this.glow=0,this.vary=.035,this.flip=!1}at(t=0,e=0,i=0,s=0,r=0,o=0,a=1){return this.st.push(this.m.clone()),vm.compose(Wn(t,e,i),new Un().setFromEuler(new dn(r,s,o,"YXZ")),typeof a=="number"?Wn(a,a,a):Wn(...a)),this.m.multiply(vm),this}end(){return this.m=this.st.pop(),this}in(t,e){return this.at(...t),e(this),this.end()}ink(t,e=0,{wind:i=0,glow:s=0,vary:r=.035}={}){return this.col=new bt(t),this.pat=e,this.wind=i,this.glow=s,this.vary=r,this}_v(t,e,i,s,r){let o=this.vcf?this.vcf(t):this.col;this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.c.push(o.r*i,o.g*i,o.b*i),this.a.push(this.pat,r??this.wind,s,this.glow)}tri(t,e,i,s,r,o){Ea.set(...t).applyMatrix4(this.m),ih.set(...e).applyMatrix4(this.m),sh.set(...i).applyMatrix4(this.m),po.copy(ih).sub(Ea).cross(Cy.copy(sh).sub(Ea));let a=po.length();if(a<1e-9)return this;po.divideScalar(a);let l=o??1+(B()-.5)*2*this.vary,c=B();if(s){let u=s.map(f=>Wn(...f).transformDirection(this.m));this._v(Ea,u[0],l,c,r?.[0]),this._v(ih,u[1],l,c,r?.[1]),this._v(sh,u[2],l,c,r?.[2])}else this._v(Ea,po,l,c,r?.[0]),this._v(ih,po,l,c,r?.[1]),this._v(sh,po,l,c,r?.[2]);return this}quad(t,e,i,s,r,o){let a=1+(B()-.5)*2*this.vary;return this.tri(t,e,i,r&&[r[0],r[1],r[2]],o&&[o[0],o[1],o[2]],a),this.tri(t,i,s,r&&[r[0],r[2],r[3]],o&&[o[0],o[2],o[3]],a)}box(t,e,i,{x:s=0,y:r=0,z:o=0,tx:a=0,tz:l=0,b:c=0,top:u=!0,bottom:f=!1}={}){let h=t/2,p=i/2,g=h-a,x=p-l;if(c)return this._bev(h,p,g,x,e,s,r,o,Math.min(c,e/3,h/2,p/2),f);let d=[[-h,0,p],[h,0,p],[h,0,-p],[-h,0,-p],[-g,e,x],[g,e,x],[g,e,-x],[-g,e,-x]].map(m=>[m[0]+s,m[1]+r,m[2]+o]);return this.quad(d[0],d[1],d[5],d[4]).quad(d[1],d[2],d[6],d[5]).quad(d[2],d[3],d[7],d[6]).quad(d[3],d[0],d[4],d[7]),u&&this.quad(d[4],d[5],d[6],d[7]),f&&this.quad(d[3],d[2],d[1],d[0]),this}_bev(t,e,i,s,r,o,a,l,c,u){let f=(x,d,m,_)=>[[-x+_,m,d],[x-_,m,d],[x,m,d-_],[x,m,-d+_],[x-_,m,-d],[-x+_,m,-d],[-x,m,-d+_],[-x,m,d-_]].map(y=>[y[0]+o,y[1]+0,y[2]+l]),h=f(t,e,a,c),p=f(i,s,a+r-c,c),g=f(i-c,s-c,a+r,c*.6);for(let x=0;x<8;x++){let d=(x+1)%8;this.quad(h[x],h[d],p[d],p[x]).quad(p[x],p[d],g[d],g[x])}return this.poly(g),u&&this.poly([...h].reverse()),this}poly(t){for(let e=1;e<t.length-1;e++)this.tri(t[0],t[e],t[e+1],null,null,1);return this}cyl(t,e,i,s=12,{x:r=0,y:o=0,z:a=0,cap:l=!0,bottom:c=!1,smooth:u=!1,flute:f=0,a0:h=0}={}){return this.lathe([[t,o],[e,o+i]],s,{x:r,z:a,cap:l,bottom:c,smooth:u,flute:f,a0:h})}lathe(t,e=12,{x:i=0,z:s=0,cap:r=!1,bottom:o=!1,smooth:a=!1,flute:l=0,a0:c=0,inside:u=!1}={}){let f=(p,g,x)=>{let d=c+x/e*Aa,m=l&&x%2?1-l:1;return[i+Math.cos(d)*p*m,g,s-Math.sin(d)*p*m]},h=p=>{let g=c+p/e*Aa;return[Math.cos(g),0,-Math.sin(g)]};for(let p=0;p<t.length-1;p++){let[g,x,d]=t[p],[m,_]=t[p+1];d&&(this.col=new bt(d));let y=(g-m)/Math.max(1e-6,Math.hypot(_-x,g-m)),v=b=>{let S=h(b),E=Math.sqrt(Math.max(0,1-y*y));return[S[0]*E,y,S[2]*E]};for(let b=0;b<e;b++){let S=f(g,x,b),E=f(g,x,b+1),C=f(m,_,b+1),M=f(m,_,b);u?this.quad(E,S,M,C):this.quad(S,E,C,M,a?[v(b),v(b+1),v(b+1),v(b)]:null)}}if(r){let[p,g]=t.at(-1);if(p>.001)for(let x=0;x<e;x++)this.tri([i,g,s],f(p,g,x),f(p,g,x+1),null,null,1)}if(o){let[p,g]=t[0];for(let x=0;x<e;x++)this.tri([i,g,s],f(p,g,x+1),f(p,g,x),null,null,1)}return this}ball(t,e=10,i=7,{x:s=0,y:r=0,z:o=0,sx:a=1,sy:l=1,sz:c=1,smooth:u=!1,from:f=0,to:h=1}={}){let p=(x,d)=>{let m=x/e*Aa,_=(f+(h-f)*d/i)*Math.PI;return[s+Math.sin(_)*Math.cos(m)*t*a,r-Math.cos(_)*t*l,o-Math.sin(_)*Math.sin(m)*t*c]},g=(x,d)=>{let m=x/e*Aa,_=(f+(h-f)*d/i)*Math.PI;return[Math.sin(_)*Math.cos(m)/a,-Math.cos(_)/l,-Math.sin(_)*Math.sin(m)/c]};for(let x=0;x<i;x++)for(let d=0;d<e;d++)this.quad(p(d,x),p(d+1,x),p(d+1,x+1),p(d,x+1),u?[g(d,x),g(d+1,x),g(d+1,x+1),g(d,x+1)]:null);return this}tube(t,e,i=6,{cap:s=!0,wind:r}={}){let o=t.map(h=>Wn(...h)),a=o.length,l=[],c=Wn(0,1,0);for(let h=0;h<a;h++){let p=o[Math.min(a-1,h+1)].clone().sub(o[Math.max(0,h-1)]).normalize();Math.abs(p.dot(c))>.95&&(c=Math.abs(p.x)<.9?Wn(1,0,0):Wn(0,0,1));let g=p.clone().cross(c).normalize(),x=g.clone().cross(p).normalize();c=x,l.push([g,x])}let u=h=>Array.isArray(e)?e[h]:e,f=(h,p)=>{let g=p/i*Aa,[x,d]=l[h],m=u(h);return o[h].clone().addScaledVector(x,Math.cos(g)*m).addScaledVector(d,Math.sin(g)*m).toArray()};for(let h=0;h<a-1;h++)for(let p=0;p<i;p++)this.quad(f(h,p+1),f(h,p),f(h+1,p),f(h+1,p+1),null,r&&[r[h],r[h],r[h+1],r[h+1]]);if(s)for(let[h,p]of[[0,1],[a-1,-1]])for(let g=0;g<i;g++)p>0?this.tri(o[h].toArray(),f(h,g),f(h,g+1)):this.tri(o[h].toArray(),f(h,g+1),f(h,g));return this}prism(t,e,{z:i=0,caps:s=!0}={}){let r=t.length,o=t.map(l=>[l[0],l[1],i+e/2]),a=t.map(l=>[l[0],l[1],i-e/2]);for(let l=0;l<r;l++){let c=(l+1)%r;this.quad(a[l],a[c],o[c],o[l])}if(s)for(let l of ta.triangulateShape(t.map(c=>new Kt(c[0],c[1])),[]))this.tri(o[l[0]],o[l[1]],o[l[2]],null,null,1),this.tri(a[l[2]],a[l[1]],a[l[0]],null,null,1);return this}grid(t,e,i,s,r,{x:o=0,z:a=0,smooth:l=!1,colf:c,vcf:u}={}){this.vcf=u;let f=(g,x)=>{let d=o-t/2+t*g/i,m=a-e/2+e*x/s;return[d,r(d,m),m]},h=.5,p=(g,x)=>{let d=f(g,x),m=r(d[0]+h,d[2])-r(d[0]-h,d[2]),_=r(d[0],d[2]+h)-r(d[0],d[2]-h),y=Wn(-m,2*h,-_).normalize();return[y.x,y.y,y.z]};for(let g=0;g<s;g++)for(let x=0;x<i;x++){let d=f(x,g+1),m=f(x+1,g+1),_=f(x+1,g),y=f(x,g);if(c){let v=c((d[0]+_[0])/2,(d[2]+_[2])/2,(d[1]+_[1])/2);if(!v)continue;this.col=new bt(v)}this.quad(d,m,_,y,l?[p(x,g+1),p(x+1,g+1),p(x+1,g),p(x,g)]:null)}return this.vcf=null,this}build(){let t=new Fe;return t.setAttribute("position",new we(this.p,3)),t.setAttribute("normal",new we(this.n,3)),t.setAttribute("color",new we(this.c,3)),t.setAttribute("aux",new we(this.a,4)),t.computeBoundingSphere(),this.p=this.n=this.c=this.a=null,t}tiles(){let t=new Map,{p:e,n:i,c:s,a:r}=this,o=e.length/9;for(let a=0;a<o;a++){let l=a*9,c=(e[l]+e[l+3]+e[l+6])/3,u=(e[l+2]+e[l+5]+e[l+8])/3,f=Math.max(Math.abs(c),Math.abs(u)),h=f<72?24:f<288?96:384,p=h+","+Math.floor(c/h)+","+Math.floor(u/h);t.get(p)?.push(a)??t.set(p,[a])}return this.p=this.n=this.c=this.a=null,[...t.values()].map(a=>{let l=new Fe,c=(u,f,h)=>{let p=h*3,g=new Float32Array(a.length*p);for(let x=0;x<a.length;x++)for(let d=0,m=a[x]*p;d<p;d++)g[x*p+d]=f[m+d];l.setAttribute(u,new De(g,h))};return c("position",e,3),c("normal",i,3),c("color",s,3),c("aux",r,4),l.computeBoundingSphere(),l.boundingSphere.radius+=.6,l})}get tris(){return this.p.length/9}};var ym=Math.PI*2,_i=Math.sin,ds=Math.cos,Vs=256,Ui=4,ff=2;function Ry(){let n=document.createElement("canvas");n.width=Vs*Ui,n.height=Vs*ff;let t=n.getContext("2d",{willReadFrequently:!0}),e=99,i=(h=1,p)=>{e=e*16807%2147483647;let g=e/2147483647;return p===void 0?g*h:h+g*(p-h)},s=(h,p)=>{t.save(),t.beginPath(),t.rect(h%Ui*Vs,(h/Ui|0)*Vs,Vs,Vs),t.clip(),t.translate(h%Ui*Vs,(h/Ui|0)*Vs),p(),t.restore()},r=(h,p,g)=>`hsl(${h},${p}%,${g}%)`,o=(h,p,g,x,d,m,_,y=0)=>{t.save(),t.translate(h,p),t.rotate(g),t.fillStyle=m,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(x*.5,-d+y,x,y*1.6),t.quadraticCurveTo(x*.5,d+y,0,0),t.fill(),_&&(t.strokeStyle=_,t.lineWidth=1,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(x*.5,y,x*.95,y*1.5),t.stroke()),t.restore()};s(0,()=>{for(let h=0;h<9;h++){let p=-Math.PI/2+i(-1.25,1.25),g=i(70,118),x=128+i(-20,20),d=150+i(-10,60);t.strokeStyle="#4b3b24",t.lineWidth=2;for(let m=0;m<11;m++){let _=p+_i(m*.5+h)*.22;x+=ds(_)*g/11,d+=_i(_)*g/11;for(let y of[-1,1])o(x,d,_+y*i(.5,1.1),i(26,44),i(3.4,5.4),r(i(74,100),i(24,38),i(20,38)),m%3?null:"rgba(210,220,150,.35)",y*i(2,7))}}}),s(1,()=>{for(let h=0;h<8;h++){let p=i(60,196),g=i(30,150),x=i(.4,2.7);for(let d=0;d<6;d++){let m=x+i(-.8,.8);o(p,g,m,i(58,96),i(5,8),r(i(74,100),i(34,52),i(28,48)),"rgba(230,235,170,.4)",i(-5,5)),p+=i(-12,12),g+=i(4,14)}}}),s(2,()=>{for(let[h,p]of[[-1.57,205],[-1.05,165],[-2.1,165],[-.62,120],[-2.52,120]]){let g=128,x=250,d=26;for(let m=0;m<d;m++){let _=h+(h+1.57)*m/d*.8;g+=ds(_)*p/d,x+=_i(_)*p/d;let y=Math.pow(_i(Math.PI*(m+2)/(d+3)),.7)*34;for(let v of[-1,1])o(g,x,_+v*1.25,y,4.4,r(i(80,102),i(26,40),i(20,34)))}}}),s(3,()=>{for(let h=0;h<74;h++){let p=128+i(-66,66),g=i(110,238),x=(p-128)*i(.4,1.3)+i(-26,26),d=i(1.8,3.8);t.fillStyle=r(i(60,92),i(20,36),i(22,46)),t.beginPath(),t.moveTo(p-d,256),t.quadraticCurveTo(p-d*.6+x*.25,256-g*.6,p+x,256-g),t.quadraticCurveTo(p+d+x*.25,256-g*.55,p+d,256),t.fill()}}),s(4,()=>{for(let h=0;h<34;h++){let p=i(ym),g=Math.sqrt(i())*86,x=128+ds(p)*g,d=132+_i(p)*g;o(x,d,p+i(-.7,.7),i(34,56),i(11,17),r(i(82,106),i(24,38),i(18,36)),"rgba(215,225,170,.35)")}}),s(5,()=>{for(let h=0;h<40;h++)o(i(30,226),i(30,226),i(ym),i(26,50),i(5,9),r(i(22,44),i(30,55),i(22,46)),"rgba(60,34,16,.5)",i(-6,6))}),s(6,()=>{for(let h=0;h<40;h++){let p=h/40,g=250-p*240,x=Math.pow(_i(Math.PI*Math.min(1,p*.92+.08)),.55)*122;for(let d of[-1,1])o(128,g,d>0?-.55+i(-.05,.05):Math.PI+.55+i(-.05,.05),x,3.6,r(i(82,100),i(34,48),i(26,42)),null,d*5)}t.strokeStyle="#8f9a4e",t.lineWidth=5,t.beginPath(),t.moveTo(128,256),t.lineTo(128,12),t.stroke()}),s(7,()=>{for(let h=0;h<24;h++){let p=-1.57+i(-1,1),g=i(100,220),x=128+i(-18,18),d=254;t.strokeStyle=r(i(40,60),24,i(34,56)),t.lineWidth=i(1.4,2.6),t.beginPath(),t.moveTo(x,d),t.quadraticCurveTo(x+ds(p)*g*.4,d+_i(p)*g*.7,x+ds(p)*g,d+_i(p)*g*.86),t.stroke(),o(x+ds(p)*g*.93,d+_i(p)*g*.82,p+.5,44,5,r(i(42,58),30,i(54,70)))}});let a=n.width,l=n.height,c=t.getImageData(0,0,a,l),u=c.data;for(let h=0;h<24;h++){let p=new Uint8ClampedArray(u),g=0;for(let x=0;x<l;x++)for(let d=0;d<a;d++){let m=(x*a+d)*4;if(p[m+3]||p[m]|p[m+1]|p[m+2])continue;let _=0,y=0,v=0,b=0;for(let[S,E]of[[-1,0],[1,0],[0,-1],[0,1]]){let C=d+S,M=x+E;if(C<0||M<0||C>=a||M>=l)continue;let w=(M*a+C)*4;p[w]|p[w+1]|p[w+2]&&(_+=p[w],y+=p[w+1],v+=p[w+2],b++)}b?(u[m]=_/b,u[m+1]=y/b,u[m+2]=v/b):g++}if(!g)break}let f=new di(new Uint8Array(u.buffer),a,l);return f.colorSpace=_n,f.flipY=!1,f.minFilter=pi,f.magFilter=rn,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0,f}var bm,Mm=()=>bm||(bm=Ry()),Sm="attribute vec4 aux; uniform float time,wind; varying vec4 vAux; varying vec3 vW,vWN; vec3 windy(vec3 p,vec3 w){ float t=time; return p+vec3(sin(t*1.3+w.x*.35+w.z*.21)*.6+sin(t*2.9+w.x*1.1+w.y*.8)*.25,sin(t*1.9+w.x*.7-w.z*.6)*.3,cos(t*1.1+w.z*.4)*.5+sin(t*3.3+w.z*1.3)*.2)*aux.y*wind; }",wm=`#include <begin_vertex>
 vec4 w0=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 w0=instanceMatrix*w0;
 #endif
 transformed=windy(transformed,(modelMatrix*w0).xyz);`,Py=rf.replace("max(dot(n,-l),0.)","abs(dot(n,l))").replace("max(dot(n,L/sqrt(d2)),0.)","abs(dot(n,L))/sqrt(d2)"),Ca,Ra;function oh(){return Ca||(Ca=new rs({map:Mm(),vertexColors:!0,side:Ye,alphaToCoverage:!0}),Ca.onBeforeCompile=n=>{of(n),Object.assign(n.uniforms,{time:lt.time,wind:lt.wind,sunDir:lt.sunDir,sunCol:lt.sunCol,night:lt.night}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+Sm).replace("#include <begin_vertex>",wm).replace("#include <fog_vertex>",`#include <fog_vertex>
   { vec4 ww=vec4(transformed,1.); vec3 nn=objectNormal;
   #ifdef USE_INSTANCING
   ww=instanceMatrix*ww; nn=mat3(instanceMatrix)*nn;
   #endif
   vW=(modelMatrix*ww).xyz; vWN=normalize(nn); vAux=aux; }`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vAux; varying vec3 vW,vWN; uniform vec3 sunDir,sunCol; uniform float night;
${Py}`).replace("#include <map_fragment>","vec4 tx=texture2D(map,vMapUv); float al=tx.a; al=(al-.42)/max(fwidth(al),.0001)+.5; if(al<.25) discard; diffuseColor*=vec4(tx.rgb,clamp(al,0.,1.));").replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   { vec3 V=normalize(cameraPosition-vW); float tr=pow(max(dot(-V,sunDir),0.),3.)*.8+.22; reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.1,1.15,.4)*sunCol*tr*vAux.w*(1.-night); }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 { vec3 bn=normalize(vWN); vec3 q=beam(vW,bn); totalEmissiveRadiance+=diffuseColor.rgb*q*.8; }`).replace("#include <opaque_fragment>","gl_FragColor=vec4(outgoingLight,diffuseColor.a);").replace("#include <dithering_fragment>",`#include <dithering_fragment>
 if(idm>.5) gl_FragColor=vec4((vAux.x<5.5&&vAux.x>4.5?5.:vAux.x>6.5||vAux.x>2.5&&vAux.x<3.5?6.:7.)/16.,0.,0.,1.);`)},Ca)}function Pa(){return Ra||(Ra=new Ns({depthPacking:so,side:Ye,map:Mm(),alphaTest:.4}),Ra.onBeforeCompile=n=>{n.uniforms.time=lt.time,n.uniforms.wind=lt.wind,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+Sm.replace(" varying vec4 vAux; varying vec3 vW,vWN;","")).replace("#include <begin_vertex>",wm)},Ra)}var ps=class n{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.a=[],this.i=[]}card(t,[e,i,s],r,o,a,l,c,u=1,f=.03,h=0,p=.5,g=0){let x=ds(a),d=_i(a),m=ds(l),_=_i(l),y=ds(g),v=_i(g),b=(W,rt)=>{let G=W*r,ut=rt*o;[G,ut]=[G*y-ut*v,G*v+ut*y];let _t=ut*m,Dt=ut*_;return[e+G*x+Dt*d,i+_t,s-G*d+Dt*x]},S=[[-.5,-h],[.5,-h],[.5,1-h],[-.5,1-h]].map(([W,rt])=>b(W,rt)),E=(t%Ui+.008)/Ui,C=(t%Ui+.992)/Ui,M=((t/Ui|0)+.992)/ff,w=((t/Ui|0)+.008)/ff,L=[[E,M],[C,M],[C,w],[E,w]],k=Math.hypot(...c)||1,H=Array.isArray(u)?u:[u,u,u],Y=B(),$=this.p.length/3;for(let W of[0,1,2,0,2,3])this.i.push($+W);for(let W=0;W<4;W++)this.p.push(...S[W]),this.n.push(c[0]/k,c[1]/k,c[2]/k),this.u.push(...L[W]),this.c.push(...H),this.a.push(t,h>.01||W>1?f:0,Y,p);return this}lite(t=3,e=1.62){let i=new n,s=this.p.length/12;for(let r=0,o=0;r<s;r+=t,o++){let a=[0,1,2].map(l=>(this.p[r*12+l]+this.p[r*12+3+l]+this.p[r*12+6+l]+this.p[r*12+9+l])/4);for(let l=0;l<4;l++){let c=r*4+l;for(let u=0;u<3;u++)i.p.push(a[u]+(this.p[c*3+u]-a[u])*e),i.n.push(this.n[c*3+u]),i.c.push(this.c[c*3+u]);i.u.push(this.u[c*2],this.u[c*2+1]),i.a.push(...this.a.slice(c*4,c*4+4))}for(let l of[0,1,2,0,2,3])i.i.push(o*4+l)}return i}build(){let t=new Fe;for(let[e,i,s]of[["position",this.p,3],["normal",this.n,3],["uv",this.u,2],["color",this.c,3],["aux",this.a,4]])t.setAttribute(e,new we(i,s));return t.setIndex(this.i),t.computeBoundingSphere(),t.boundingSphere.radius+=.4,t}},Tm=(n,t={})=>{let e=new ye(n.build(),oh());return e.castShadow=t.cast??!0,e.receiveShadow=!0,e.castShadow&&(e.customDepthMaterial=Pa()),e},Am=[];var Em=(n,t,e,i=1e9)=>{for(let s of Am){let r=s.boundingSphere.center,o=s.boundingSphere.radius,a=Math.hypot(r.x-n,r.z-t)-o,l=s.userData,c=a<Math.min(e,l.far??1e9)&&t-r.z-o<i;s.visible=c&&(!l.lite||a<l.near),l.lite&&(l.lite.visible=c&&a>=l.near)}};function df(n,t){let e=n.children[0]?.geometry;if(!e)return;let i=e.index?e.index.count:e.attributes.position.count,s=Math.round(i*t/3)*3;for(let r of n.children)r.onBeforeShadow=()=>{e.drawRange.count=s},r.onAfterShadow=()=>{e.drawRange.count=1/0}}var Cm=n=>{let t=[];for(let e=0;e<n.i.length;e+=6)t.push(n.i.slice(e,e+6));n.i=[];for(let e=0;e<2;e++)for(let i=e;i<t.length;i+=2)n.i.push(...t[i]);return n};function pf(n,t,e){for(let i of[...n.children]){let s=new Li(t,i.material,i.count);s.instanceMatrix=i.instanceMatrix,s.castShadow=i.castShadow,s.receiveShadow=!0,s.customDepthMaterial=i.customDepthMaterial,s.boundingSphere=i.boundingSphere,s.visible=!1,i.userData.lite=s,i.userData.near=e,n.add(s)}}function mo(n,t,e,{cast:i=!1,cell:s=26,depth:r,far:o}={}){let a=new he,l=new Map;for(let c of e){let u=Math.floor(c.elements[12]/s)+","+Math.floor(c.elements[14]/s);l.get(u)?.push(c)??l.set(u,[c])}for(let c of l.values()){let u=new Li(n,t,c.length);c.forEach((f,h)=>u.setMatrixAt(h,f)),u.castShadow=i,u.receiveShadow=!0,r&&(u.customDepthMaterial=r),u.computeBoundingSphere(),u.userData.far=o,Am.push(u),a.add(u)}return a}var{sin:Wi,cos:ms,PI:Iy}=Math,Hs=Iy*2;function Rm(n){let t=[],e=new re,i=new ps,s=(r,[o,a,l],c,u,f,h,p)=>{for(let g=0;g<u;g++){let x=B(Hs),d=Math.acos(B(-1,1)),m=c*(.55+.45*Math.cbrt(B())),_=[o+Wi(d)*ms(x)*m,a+ms(d)*m*.72,l+Wi(d)*Wi(x)*m],y=[_[0]*.9+(_[0]-o),_[1]-h+1.2,_[2]*.9+(_[2]-l)],v=Xt(.5+(_[1]-h)*.16+m/c*.22,.42,1.06),b=p*v;i.card(r,_,f*B(.8,1.2),f*B(.8,1.2),B(Hs),B(-.5,.5),y,[b,b*B(.94,1.04),b*.92],.05,.5,.5,B(Hs))}};if(n<3){let r=[6.4,7.6,5.6][n],o=[],a=B(-.5,.5);e.ink("#6f6353",X.bark).tube([[0,-.5,0],[.05,0,0],[a*.3,r*.3,.08],[a,r*.55,-.1]],[.24,.19,.15,.11],8);for(let l=0;l<6;l++){let c=l/6*Hs+B(.7),u=r*B(.3,.55),f=r*B(.24,.36),h=[a*u/(r*.55)+ms(c)*f,u+f*B(.5,1),Wi(c)*f];e.tube([[a*u/(r*.55),u,0],[a*.6+ms(c)*f*.5,u+f*.32,Wi(c)*f*.5],h],[.085,.06,.03],5),o.push(h)}o.push([a,r*.86,0]),t.push(["#6f6353",[[0,-.5,0],[a*.3,r*.3,.08],[a,r*.8,-.1]],[.24,.15,.07]]);for(let l of o)s(0,l,r*.23,15,1.75,r*.7,1.12)}else if(n===3)for(let r=0;r<15;r++){let o=B(Hs),a=B(.1,.8),l=B(6.5,9.5),c=ms(o)*a,u=Wi(o)*a,f=ms(o)*B(.8,2.6),h=Wi(o)*B(.8,2.6),p=x=>[c+f*x*x,l*x-(f*f+h*h)*.05*x*x,u+h*x*x],g=[];for(let x=0;x<=7;x++)g.push(p(x/7));r%3===0&&t.push(["#8f9a48",[g[0],g[3],g[5],g[7]],[.06,.045,.035,.02]]),e.ink(vi(["#8f9a48","#a3a552","#77853c"]),X.drum).tube(g,g.map((x,d)=>.052*(1-d*.11)),6,{cap:!1});for(let x=0;x<9;x++){let d=B(.38,1),m=p(d);i.card(1,m,B(1,1.5),B(1,1.5),B(Hs),B(-.4,.4),[m[0],2,m[2]],.9+d*.35,.1,.45,.6,B(-.6,.6))}}else if(n===4){t.push(["#a7a292",[[0,-.3,0],[.05,8.5*.5,0],[0,8.5+.9,0]],[.11,.085,.06]]),e.ink("#a7a292",X.drum).tube([[0,-.3,0],[.05,8.5*.5,0],[0,8.5,0]],[.11,.085,.07],8).ink("#6f8f45").tube([[0,8.5,0],[0,8.5+.9,0]],[.09,.05],8);for(let o=0;o<9;o++){let a=o/9*Hs+B(.3);i.card(6,[0,8.5+.8,0],1.5,2.5,a,.85+B(-.25,.45),[ms(a),1.5,Wi(a)],B(.9,1.15),.05,0,.6)}}else{e.ink("#6b5a48",X.bark).tube([[0,-.2,0],[0,.55,0],[.1,1.35,0]],[.1,.085,.06],7);let o=[];for(let a=0;a<6;a++){let l=a/6*Hs+B(.4),c=B(1.1,1.5),u=[ms(l)*c,1.35+B(.45,.8),Wi(l)*c];e.tube([[0,.7+a*.06,0],[ms(l)*c*.5,1.35+.1,Wi(l)*c*.5],u],[.05,.038,.02],5),o.push(u)}o.push([0,1.35+.9,0]);for(let a of o)s(4,a,.62,12,.78,1.35+.4,1.05);for(let a=0;a<11;a++){let l=vi(o),c=l[0]+B(-.45,.45),u=l[1]-B(.1,.5),f=l[2]+B(-.45,.45);e.ink("#efe9da",X.cloth,{vary:.03}).at(c,u,f).lathe([[.01,.12],[.045,.08],[.075,-.02],[.055,-.1],[.01,-.11]],7).end()}}return{g:e.build(),c:Cm(i).build(),F:t,C:i}}var Pm=n=>{let t=new re;for(let[e,i,s]of n)t.ink(e,X.bark).tube(i,s,4,{cap:!1});return t.build()};var{sin:Ly,abs:vr,exp:gf,hypot:Dy,max:mf,min:Uy}=Math,Ni=25.9,xf=.7,He=[25.9,-6],qn=34.6,ri=1.5,on=1.5,Sn=-3.2;var go=-15,ah=(n,t)=>{let e=Ly(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Xn=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r);return yt(yt(ah(e,i),ah(e+1,i),o),yt(ah(e,i+1),ah(e+1,i+1),o),a)},kn=n=>13.7+34*Ce(-40,-150,n)-22*Ce(48,140,n),Yn=n=>11.5+(Xn(n*.09+4,2)-.45)*5*Ce(16,34,vr(n)),Ia=[[-19,-7,5.2,4.6,1.9],[-21,7.5,5.4,4.6,2.2],[-33,-1,5.6,4.8,6],[-31,15,5,4.6,5.4],[-34,-17,5,4.6,6.4],[-46,8,5.4,4.8,10.6],[-47,-9,5,4.6,11]],Ny=(n,t)=>(Xn(n*.11,t*.11)-.5)*2.4+(Xn(n*.42+9,t*.42)-.5)*.5;function jt(n,t){let e=n-kn(t),i=Yn(t),s=vr(e)-i,r=e>0,o=1-Ce(5,14,vr(t)),a=(Xn(n*.5+2,t*.55)-.5)*1.9*(1-o*.8)+(Xn(3,t*.16)-.5)*1.6*(1-o),l=r?on:0,c=s+a*.5,u=Ce(-3.4+1.6*o,.45,c),f=Xt(u+(Xn(n*.9,t*.9+4)-.5)*.3*Ce(.02,.3,u)*(1-Ce(.75,1,u))),h=yt(-4.6+(Xn(n*.6,t*.6)-.5)*.8,l,f);if(s<0)return h;let p=r?yt(31,8,Ce(46,90,vr(t))):yt(10.5,3,Ce(40,84,vr(t))),g=mf(0,s-p);if(h+=Ce(.6,5,s)*(Xn(n*.35,t*.35)-.5)*.22*(1-o*.7),g>0){let x=r?g*.62:Uy(g*.3,26+g*.1);h+=(x+Ny(n,t)*Ce(0,9,g))*(r?1-.35*gf(-((t+26)**2)/200)*gf(-((g-14)**2)/160):1)}if(!r)for(let[x,d,m,_,y]of Ia){let v=mf((vr(n-x)-m)/3.4,(vr(t-d)-_)/3.4);v<1&&(h=yt(y,h,Ce(0,1,mf(0,v))))}return Dy(n-.3,t)<5&&!r&&(h+=0),h}var La=(n,t)=>{let e=n-kn(t)-Yn(t)-32;return e<0?0:gf(-((t+24+e*.25)**2)/(30+e*5))*Ce(0,4,e)*(1-Ce(58,76,e))},gn=[-3.3,4.3,0],yi=[37.6,4.3,0],vf=yi[0]-gn[0],Im=(n,t)=>n/2/Math.sin(Math.atan(t/(vf/2)));var{sin:lh,cos:Fy,PI:QS}=Math,Lm=[[7.5,-7,1.5],[19.5,-13,1.9],[11,9.5,1.25],[21.5,14,1.4],[5.6,24,1.6],[16,-26,1.8]],ky=(n,t,e)=>lh(t*.55+n*.32-e*2.3)*.1+lh(t*.23-n*.5-e*1.4)*.1+lh(t*1.25+n*.9-e*3.4)*.06;function Dm(){let n=[],t=[],e=[],s=[];for(let l=-160;l<-46;l+=3)s.push(l);for(let l=-46;l<52;l+=.9)s.push(l);for(let l=52;l<=150;l+=3)s.push(l);s.forEach((l,c)=>{for(let u=0;u<=30;u++){let f=u/30*2-1,h=Yn(l)+1.6;if(n.push(kn(l)+f*h,Sn,l),t.push(f,1-Math.abs(f)),c&&u){let p=c*31+u;e.push(p-1,p,p-30-2,p,p-30-1,p-30-2)}}});let r=new Fe;r.setAttribute("position",new we(n,3)),r.setAttribute("uw",new we(t,2)),r.setIndex(e);let o=new Ke({fog:!0,uniforms:ma.merge([dt.fog,{rk:{value:Lm.map(l=>new U(...l))}}]),vertexShader:`attribute vec2 uw; varying vec3 vW; varying vec2 vU; varying float vH; uniform float time;
     #include <fog_pars_vertex>
     void main(){ vec3 q=position; float t=time; float h=sin(q.z*.55+q.x*.32-t*2.3)*.10+sin(q.z*.23-q.x*.5-t*1.4)*.10+sin(q.z*1.25+q.x*.9-t*3.4)*.06; h*=smoothstep(0.,.22,uw.y); q.y+=h; vH=h; vW=q; vU=uw; vec4 mvPosition=viewMatrix*vec4(q,1.); gl_Position=projectionMatrix*mvPosition;
     #include <fog_vertex>
     }`,fragmentShader:`varying vec3 vW; varying vec2 vU; varying float vH; uniform sampler2D noise; uniform float time,night; uniform vec3 sunDir,sunCol,sky0,sky1,rk[6]; uniform vec4 lampP[2]; uniform vec3 lampC[2];
     #include <common>
     #include <fog_pars_fragment>
     void main(){ vec3 V=cameraPosition-vW; float dist=length(V); V/=dist; vec2 p=vW.xz; float t=time;
      // 水往下游（+z）沖，中間快、兩邊慢。兩層雜訊輪流往前推，接縫才看不出來
      float sp=mix(2.2,5.2,smoothstep(0.,.5,vU.y)); float c1=fract(t*.22),c2=fract(t*.22+.5),w=abs(c1*2.-1.); vec2 f=vec2(0.,-sp/.22);
      vec2 q=p*vec2(.055,.022); vec4 a=mix(texture2D(noise,q+f*c1*vec2(1.,.022)),texture2D(noise,q+.37+f*c2*vec2(1.,.022)),w); vec2 r=p*vec2(.19,.075); vec4 b=mix(texture2D(noise,r+f*c1*vec2(1.,.075)),texture2D(noise,r+.61+f*c2*vec2(1.,.075)),w); vec2 s=p*vec2(.52,.30); vec4 c=mix(texture2D(noise,s+f*c1*vec2(1.,.30)),texture2D(noise,s+.13+f*c2*vec2(1.,.30)),w);
      float ld=1./(1.+dist*.02); vec2 g=(a.rg-.5)*.5+(b.gr-.5)*.62+(c.gb-.5)*.7*ld; vec3 N=normalize(vec3(-g.x,1.25,-g.y*.8)); float nv=max(dot(N,V),0.); float F=.03+.6*pow(1.-nv,4.);
      float day=mix(.30+.70*clamp(sunDir.y*1.7,0.,1.),.07,sqrt(night)); float lum=a.r*.6+b.b*.4; vec3 body=mix(vec3(.10,.064,.031),vec3(.31,.205,.105),smoothstep(.34,.66,lum+vH*.55)); body*=.55+.8*clamp(dot(N,normalize(sunDir+vec3(0.,.5,0.))),0.,1.); body*=.82+.5*(c.g-.5)+.36*(b.r-.5)*2.;
      // 白沫：浪尖、岸邊、石頭後面拖出來的一條
      float strk=mix(texture2D(noise,vec2(p.x*.9,p.y*.10)+f*c1*vec2(1.,.10)).g,texture2D(noise,vec2(p.x*.9+.5,p.y*.10+.2)+f*c2*vec2(1.,.10)).g,w); float fm=smoothstep(.10,.30,vH*.8+(b.g-.5)*.62+(strk-.5)*.55)*.62; fm+=smoothstep(.15,.0,vU.y+(b.r-.5)*.16)*.75; for(int i=0;i<6;i++){ vec2 d=p-rk[i].xy; float R=rk[i].z; if(d.y<-R*2.4||d.y>32.||abs(d.x)>R*4.5+1.5) continue; float l=length(d*vec2(1.,.9)); fm+=smoothstep(R*1.75,R*1.05,l+(c.b-.5)*1.1)*1.1; float dz=d.y; fm+=step(0.,dz)*exp(-dz*.13)*smoothstep(R*(1.15+dz*.10),R*.25,abs(d.x+(a.g-.5)*2.4))*.8; }
      float br=smoothstep(.38,.62,strk*.5+c.g*.5); fm=clamp(fm*mix(.12,1.3,br),0.,1.); vec3 fc=vec3(.70,.60,.45)*(.55+.55*c.g);
      vec3 col=mix(body,fc,fm)*day; vec3 R0=reflect(-V,N); vec3 sk=mix(sky0,sky1,clamp(R0.y,0.,1.)); col=mix(col,sk*.85,F*(1.-fm*.8)); float rs=max(dot(R0,sunDir),0.); col+=sunCol*(pow(rs,60.)*.5+pow(rs,420.)*3.)*(1.-night*.8)*(1.-fm);
      for(int i=0;i<2;i++){ vec3 L=lampP[i].xyz-vW; float d2=dot(L,L),rr=lampP[i].w*1.5; if(d2<rr*rr){ vec3 l=L/sqrt(d2); float k=1.-d2/(rr*rr); vec3 hv=normalize(l+V); col+=lampC[i]*k*k*(mix(body,fc,fm)*max(dot(N,l),0.)*.9+pow(max(dot(N,hv),0.),160.)*.4)/(1.+d2*.03); } }
      gl_FragColor=vec4(col,1.);
      #include <fog_fragment>
     }`});Object.assign(o.uniforms,{time:lt.time,night:lt.night,noise:lt.noise,sunDir:lt.sunDir,sunCol:lt.sunCol,sky0:lt.sky0,sky1:lt.sky1,lampP:lt.lampP,lampC:lt.lampC});let a=new ye(r,o);return a.frustumCulled=!1,a.renderOrder=4,a}function Um(){let n=new re;for(let[t,e,i]of Lm)for(let[s,r,o,a]of[[0,0,1,"#8a8171"],[.8,-.5,.62,"#7a7163"],[-.75,.35,.5,"#958b7a"],[.2,.9,.42,"#6f675a"]])n.ink(a,X.rock,{vary:.1}).in([t+s*i,Sn-i*o*.15,e+r*i,B(6),B(-.25,.25),B(-.25,.25)],l=>l.ball(i*o,7,5,{sy:B(.75,.95),sx:B(1,1.25)}));return ne(n)}function Nm(n=5){let t=new he,e=[];for(let i=0;i<n;i++){let s=new re,r=2.6+i*.5;s.ink(i%2?"#7a6549":"#5f4b34",X.bark).tube([[-r/2,0,0],[0,.08,.12],[r/2,0,-.05]],[.26,.23,.15],8).tube([[r*.1,0,0],[r*.24,.5,.3]],[.1,.04],5).tube([[-r*.2,0,0],[-r*.28,.35,-.5]],[.09,.03],5);let o=ne(s);o.visible=!1,t.add(o),e.push({m:o,on:!1,x:0,z:0,v:5,r:0,s:0})}return{g:t,L:e,send(i,s,r=5.4){let o=e.find(a=>!a.on);return o?(Object.assign(o,{on:!0,x:i,z:s,v:r,r:B(-.5,.5),s:B(-.25,.25)}),o.m.visible=!0,o):null},clear(){for(let i of e)i.on=!1,i.m.visible=!1},tick(i){let s=lt.time.value;for(let r of e)if(r.on){r.z+=r.v*i,r.r+=r.s*i;let o=r.x+kn(r.z)-13.7;r.m.position.set(o,Sn+ky(o,r.z,s)+.02,r.z),r.m.rotation.set(lh(s*1.7+r.x)*.1,r.r,Fy(s*1.3+r.x)*.08),r.z>60&&(r.on=!1,r.m.visible=!1)}}}}var km=[],{sin:Gs,cos:Ws,abs:en,PI:_r,hypot:yr,max:_f}=Math,Zn=_r*2,Xi=n=>new bt(n),ch=48;function Om(){_m(91);let n=new jc({shadow:40,fog:.003,cloud:.9}),t=n.scene,e={S:n};n.lightFn=()=>{},Oy(t);let i=Dm();t.add(i,Um()),e.drift=Nm(),t.add(e.drift.g),By(t),zy(t),e.win=Hy(t),Gy(t),Wy(t),Xy(t),e.mist=qy(),t.add(e.mist.g),e.cloud=Yy(t);for(let[s,r,o,a]of km)pf(o,Pm(s.F),30),pf(a,(r===4?s.C.lite(2,1.35):s.C.lite()).build(),36);return e}function Oy(n){let t=new re,e=(v,b)=>jt(v,b),i=Xi("#4f5e30"),s=Xi("#74733f"),r=Xi("#6e573c"),o=Xi("#776a58"),a=Xi("#51483d"),l=Xi("#8d8270"),c=Xi("#a68c69"),u=Xi("#86694c"),f=Xi("#4a3d29"),h=Xi("#fff"),p=v=>{let b=v.x,S=v.z,E=b-kn(S),C=en(E)-Yn(S),M=Xn(b*.19,S*.19),w=Xn(b*.75+5,S*.75),L=E>0?La(b,S):0;if(h.copy(i).lerp(s,M*.9),E<0){h.lerp(r,(1-Ce(1,7,C+w*3))*.75);let k=9;for(let[H,Y,$,W]of Ia)k=Math.min(k,_f(en(b-H)-$,en(S-Y)-W));h.lerp(l,(1-Ce(-.6,1.6,k+(w-.5)*1.6))*.85),h.lerp(l,(1-Ce(1.6,3.2,yr(b+2.4,S*.8)+(w-.5)*2))*.7),h.lerp(f,Ce(12,18,C)*.7)}else h.lerp(r,.45*(1-Ce(20,30,C))),h.lerp(l,(1-Ce(5,17,C+(w-.5)*8))*.72),h.lerp(f,Ce(33,38,C)*.75);if(L>.02&&h.lerp(M>.5?c:u,Xt(L*1.5+(w-.5)*.5)),C<.5){let k=1-Ce(-.6,.5,C);h.lerp(v.y<Sn+.9+w*.6?a:o,k)}return h.multiplyScalar(.82+.34*w)},g=[],x=[],d=(v,b,S,E)=>{for(let C=b;C<S-1e-6;C+=E)v.push(C)};d(g,-110,-60,4),d(g,-60,-14,1.6),d(g,-14,0,1),d(g,0,5.5,.42),d(g,5.5,22,2.2),d(g,22,28,.42),d(g,28,62,1.4),d(g,62,150,4),g.push(150),d(x,-170,-60,5),d(x,-60,60,1),d(x,60,152,5),x.push(152);let m=(v,b)=>{let S=e(v+.4,b)-e(v-.4,b),E=e(v,b+.4)-e(v,b-.4),C=yr(S,.8,E);return[-S/C,.8/C,-E/C]},_=[],y=[];for(let v=0;v<x.length;v++)_.push(g.map(b=>e(b,x[v]))),y.push(g.map(b=>m(b,x[v])));t.vcf=p,t.ink("#fff",X.soil,{vary:0});for(let v=0;v<x.length-1;v++)for(let b=0;b<g.length-1;b++){let S=(g[b]+g[b+1])/2,E=(x[v]+x[v+1])/2,C=S-kn(E),M=en(C)-Yn(E);if(M<-4)continue;let w=C>0?La(S,E):0,L=y[v][b][1];t.pat=M<.6||w>.3||L<.62?X.rock:M<4&&C>0?X.sand:X.soil;let k=(H,Y)=>[g[H],_[Y][H],x[Y]];t.quad(k(b,v+1),k(b+1,v+1),k(b+1,v),k(b,v),[y[v+1][b],y[v+1][b+1],y[v][b+1],y[v][b]])}t.vcf=null,n.add(Yc(t,xi,{cast:!0}))}function By(n){let t=new re,e=on,i=r=>ch+5*Ce(30,90,en(r));t.ink("#5b5a58",X.road,{vary:.02});let s=(r,o,a,l,c,u=3)=>{for(let f=l;f<c;f+=u){let h=[0,1,0],p=Math.min(c,f+u);t.quad([i(p)+r,e+a,p],[i(p)+o,e+a,p],[i(f)+o,e+a,f],[i(f)+r,e+a,f],[h,h,h,h])}};s(-3.4,3.4,.06,-90,90),t.ink("#d3a53a",X.road,{vary:.05}),s(-.18,-.06,.075,-90,90),s(.06,.18,.075,-90,90),t.ink("#d6d3c8",X.road,{vary:.05}),s(-3.1,-2.96,.075,-90,90),s(2.96,3.1,.075,-90,90);for(let r=-86;r<86;r+=2)r>go-5&&r<9||t.in([i(r)-3.9,e,r,0],o=>{o.ink("#a9adab").box(.1,.72,.1).ink("#9da3a2",0,{vary:.02}).at(-.07,.5,1).box(.05,.085,2,{y:.125}).box(.05,.085,2,{y:-.04}).ink("#7f8584").box(.02,.09,2,{y:.04,x:.02}).end()});for(let r=0;r<190;r++){let o=-26+(B()-.5)*46,a=B(40,66),l=B()<.08?B(.8,1.7):B(.12,.55);en(a-ch)<3&&o>-12||o>-9&&o<20&&a<46||t.ink(vi(["#8a7a64","#75695a","#9a8262"]),X.rock,{vary:.07}).in([a,jt(a,o)+l*.25,o,B(Zn)],c=>c.ball(l,7,5,{sy:B(.6,.9),sx:B(.9,1.3)}))}for(let r=0;r<560;r++){let o=B()<.45?-1:1,a=B(-50,50),l=B()<.62,c=kn(a)+o*(Yn(a)+(l?B(-2.6,-.2):B(-.6,o>0?9:1))),u=l?B()<.3?B(.6,1.3):B(.2,.6):B()<.1?B(.4,.9):B(.08,.34);o<0&&c>-1&&en(a)<3||a>-2&&a<30&&o<0&&u>.3||t.ink(vi(["#7f7768","#6b6457","#948a78"]),X.rock,{vary:.06}).in([c,jt(c,a)+u*.15,a,B(Zn)],f=>f.ball(u,8,6,{sy:B(.5,.8),sx:B(.9,1.4)}))}for(let r=0;r<26;r++){let o=B(-34,34),a=kn(o)+Yn(o)+B(-.8,5);if(o>-4&&o<9)continue;let l=B(1.6,4.6),c=B(.06,.2);t.ink(vi(["#8a7356","#6f5a41","#a08a6b"]),X.bark).in([a,jt(a,o)+c*.7,o,B(Zn),B(-.12,.12)],u=>u.tube([[-l/2,0,0],[0,B(.1),B(-.2,.2)],[l/2,B(.25),0]],[c,c*.85,c*.5],6))}n.add(Yc(t,xi))}function zy(n){let t=new re,e=go,i=6.2,s=(o,a,l,c)=>{let u=a-o;t.at((o+a)/2,(l+c)/2,e,0,0,Math.atan2(c-l,u)).ink("#8d8a80",X.conc).box(u,.55,i,{y:-.6}).ink("#5d5c59",X.road).box(u,.06,i-.8,{y:-.05}).ink("#d6d3c8",X.road).box(u,.012,.12,{y:.011});for(let f of[-1,1]){t.ink("#9a978c",X.conc).box(u,.28,.34,{y:-.05,z:f*(i/2-.17)}),t.ink("#c9c4b2",X.conc);for(let h=-u/2+.3;h<u/2;h+=1.6)t.box(.16,.62,.16,{x:h,y:.23,z:f*(i/2-.17)});t.ink("#4f7f6b",X.metal).box(u,.07,.07,{y:.82,z:f*(i/2-.17)}).box(u,.07,.07,{y:.5,z:f*(i/2-.17)})}t.end()};s(-7,6.6,.32,.32),s(20.4,45,1.72,1.72);let r=(o,a,l)=>{t.ink("#6b3f28",X.metal);for(let c=0;c<17;c++){let u=e-i/2+.3+c*.35,f=B(.4,1.5),h=B(-.5,.3);t.tube([[o,a-B(.1,.5),u],[o+l*f*.6,a-.2+h*.3,u+B(-.1,.1)],[o+l*f,a-.3+h,u+B(-.2,.2)]],.022,4)}t.ink("#8d8a80",X.conc);for(let c=0;c<9;c++)t.box(B(.4,1.1),B(.2,.5),B(.5,.9),{x:o+l*B(0,.4),y:a-.62+B(-.1,.15),z:e-i/2+.5+c*.66})};r(6.5,.3,1),r(20.5,1.7,-1),t.in([12.6,Sn-2.4,e,0,.05,.17],o=>{o.ink("#8b867a",X.conc).box(1.5,5.4,4.6,{tx:.15,b:.12}).box(2,.8,6.4,{y:5.2,b:.08}).ink("#5b4a35",X.conc).box(1.56,2.6,4.7,{tx:.1})}),t.in([16.4,Sn-.55,e+1.4,.35,.12,-.42],o=>{o.ink("#8d8a80",X.conc).box(7.4,.5,5.6).ink("#5d5c59",X.road).box(7.4,.05,4.8,{y:.5}).ink("#c9c4b2",X.conc).box(7.4,.3,.3,{y:.5,z:2.6})}),t.in([22.4,on-4.8,e],o=>o.ink("#8b867a",X.conc).box(2.6,5.2,i+.6,{b:.1})),t.in([4.2,-4.6,e],o=>o.ink("#8b867a",X.conc).box(2.6,4.4,i+.6,{b:.1}));for(let[o,a]of[[-1.5,.32],[30,1.72]])for(let l of[-1,1])t.in([o,a,e+l*1.35,_r/2],c=>c.ink(l>0?"#d9622a":"#e8e4d8").box(2.3,.32,.55,{tz:.12}).box(2.3,.5,.3,{y:.32,tz:.06}).ink("#e8b53a",0,{glow:.15}).box(2,.07,.32,{y:.56}));n.add(ne(t))}var Fm=(n,t,e,i)=>n.in([t,e,i],s=>s.ink("#d9562a").box(.36,.03,.36).lathe([[.14,.03],[.1,.24],[.03,.62]],10,{cap:!0}).ink("#eeeae0",0,{glow:.1}).lathe([[.115,.26],[.082,.4]],10)),Vy=[["#c9cdbf","#3f6f8c",0],["#b9c4bb","#8c4436",1],["#d2c9b2","#4a6f58",0],["#a9b8b5","#45688a",1],["#c7bfae","#8a4a3a",0],["#bcc6c0","#3f6f8c",1],["#cfc7b4","#5b6f5a",0]];function Hy(n){let t=new re,e=new re,i=new re;Ia.forEach(([a,l,c,u,f],h)=>{let[p,g,x]=Vy[h],d=c*1.45,m=u*1.25,_=2.7;t.at(a-.4,f,l,.06*(h%3-1)),t.ink("#97928a",X.conc).box(d+1.6,.22,m+1.6,{y:-.06}),t.ink(p,x?X.sheet:X.conc,{vary:.015}).box(d,_,m,{y:.14,top:!1}),t.ink("#8f8a7c",X.conc).box(d+.04,.55,m+.04,{y:.14}),t.ink(p,X.sheet).prism([[-m/2,_+.14],[m/2,_+.14],[0,_+1.35]].map(([v,b])=>[v,b]),.05,{z:0});for(let v of[-1,1])t.at(v*d/2,0,0,_r/2).ink(p,X.sheet).prism([[-m/2,_+.1],[m/2,_+.1],[0,_+1.3]],.06).end();for(let v of[-1,1])t.ink(g,X.sheet,{vary:.02}).at(0,_+.74,v*m*.275,0,v*.43).box(d+1.1,.06,m*.63).end();t.ink("#6f7a7a",X.metal).box(d+1.1,.08,.3,{y:_+1.33});let y=(v,b,S,E,C,M)=>{t.at(v,M,b,S).ink("#7b8a8c",X.metal).box(E+.16,C+.16,.06,{y:-.08}).ink("#1b2326").box(E,C,.08).ink("#8f9a9a",X.metal).box(.05,C,.1).end(),e.at(a-.4,f,l,.06*(h%3-1)).at(v,M,b,S).ink("#ffcf86",0,{vary:.08}).poly([[-E/2,0,.055],[E/2,0,.055],[E/2,C,.055],[-E/2,C,.055]]).end().end()};y(d/2+.01,-m*.22,_r/2,1.25,1,1.15),y(d/2+.01,m*.28,_r/2,.9,1,1.15),y(-d*.28,m/2+.01,0,1.3,1,1.15),y(d*.32,m/2+.01,0,.8,1,1.15),t.at(d*.02,.16,m/2+.02).ink("#5b4632",X.wood).box(.95,2.05,.07).ink("#cdbb8a",X.metal).ball(.04,6,4,{x:.34,y:1,z:.06}).end(),t.ink(g,X.sheet).at(d*.05,_-.16,m/2+.7,0,.16).box(d*.8,.05,1.5).end();for(let v of[-1,1])t.ink("#7d8482",X.metal).cyl(.035,.035,_-.3,6,{x:d*.05+v*d*.37,y:.14,z:m/2+1.35});if(h%2===0){t.at(-d*.2,_+1,-m*.12).ink("#7d8482",X.metal);for(let v of[-1,1])for(let b of[-1,1])t.cyl(.03,.03,.9,5,{x:v*.4,z:b*.4});t.ink("#b9bfc0",X.metal).lathe([[.52,.9],[.55,.95],[.55,2],[.4,2.18],[.12,2.24]],14,{cap:!0}).end()}h%3!==2&&(t.ink("#7d8482",X.metal).cyl(.03,.03,1.9,5,{x:-d*.45,z:m/2+2}).cyl(.03,.03,1.9,5,{x:d*.12,z:m/2+2}).tube([[-d*.45,1.85,m/2+2],[d*.12,1.85,m/2+2]],.012,4),["#d8d2c0","#5b7f96","#b0523e","#d9b25a"].forEach((v,b)=>i.at(a-.4,f,l,.06*(h%3-1)).ink(v,X.cloth,{wind:.05}).box(.5,.66,.02,{x:-d*.38+b*.72,y:1.17,z:m/2+2}).end()));for(let v=0;v<3;v++)t.ink(vi(["#a24a34","#6f7f86","#8a6a44"])).cyl(.17,.14,.3,9,{x:d/2+.5,y:.16,z:-m*.3+v*.5});t.end()});let s=[[-1,0],[-8,0],[-13,.6],[-15.5,2],[-20,1.2],[-26,3],[-31,6.5],[-38,5],[-42,0],[-46,-2]];t.ink("#8f8a7f",X.conc,{vary:.02});for(let a=0;a<s.length-1;a++){let[l,c]=s[a],[u,f]=s[a+1],h=Math.ceil(yr(u-l,f-c)/.8),p=u-l,g=f-c,x=yr(p,g),d=-g/x*.95,m=p/x*.95;for(let _=0;_<h;_++){let y=_/h,v=(_+1)/h,b=[l+p*y,c+g*y],S=[l+p*v,c+g*v],E=([C,M],w)=>[C+d*w,_f(jt(C,M),jt(C+d*w,M+m*w))+.07,M+m*w];t.quad(E(b,1),E(S,1),E(S,-1),E(b,-1)).quad(E(b,-1),E(S,-1),E(S,1),E(b,1))}}t.ink("#c9b98c",X.cloth);for(let a=0;a<11;a++)t.in([-1.9+a%6*.52+(a>5?.25:0),(a>5?.19:0)+jt(-1,-3.4),-3.4,B(-.1,.1)],l=>l.box(.5,.2,.34,{b:.07}));Fm(t,1.3,jt(1.3,3),3),Fm(t,1.4,jt(1.4,-5),-5),t.ink("#3f6fa0").in([-3.4,jt(-3.4,-2.4),-2.4],a=>a.cyl(.2,.16,.34,12).ink("#8fa3b5").lathe([[.19,.33],[.17,.3],[.001,.29]],12)),t.ink("#8a6b46",X.wood).in([-3.9,jt(-3.9,1.8),2,.2],a=>{a.box(1.5,.05,.7,{y:.7});for(let l of[-1,1])for(let c of[-1,1])a.box(.05,.7,.05,{x:l*.68,z:c*.28})}),n.add(Yc(t,mn),ne(i,mn,{wind:!0}));let r=new Ii({vertexColors:!0,side:Ye,fog:!0}),o=new ye(e.build(),r);return o.visible=!1,n.add(o),{m:o,set(a){o.visible=a>.01,r.color.setScalar(a*2.2)}}}function Gy(n){let t=new re,e=[[-3,-23,0],[-12,-27,0],[-25,-26,0],[31,-23,0],[42,17,0],[42,44,0],[42,-44,0]];for(let[r,o]of e)t.in([r,jt(r,o),o],a=>{a.ink("#a19b8f",X.conc).cyl(.15,.1,8.2,9).ink("#6e6a62").box(.09,.1,1.7,{y:7.6});for(let l of[-.75,0,.75])a.ink("#7b3f2a").cyl(.05,.03,.16,6,{y:7.7,z:l})});let i=(r,o,a)=>{for(let l of[-.75,0,.75]){let c=[];for(let u=0;u<=10;u++){let f=u/10;c.push([yt(r[0],o[0],f),yt(r[1],o[1],f)-a*4*f*(1-f),yt(r[2],o[2],f)+l])}t.ink("#23211f").tube(c,.014,3,{cap:!1})}},s=r=>[e[r][0],jt(e[r][0],e[r][1])+7.85,e[r][1]];i(s(0),s(1),.5),i(s(1),s(2),.6),i(s(4),s(5),1),i(s(3),s(6),.9),i(s(3),s(4),1.4),t.ink("#23211f");for(let[r,o]of[[0,1],[3,-1]])for(let a of[-.75,0,.75]){let[l,c,u]=s(r),f=B(.6,1.6);t.tube([[l,c,u+a],[l+o*f*.8,c-3,u+a],[l+o*f,c-6,u+a+.2],[l+o*(f+.5),c-8.6,u+a*1.4],[l+o*(f+2.2),Sn+.2,u+a*1.6+2]],.014,3,{cap:!1})}n.add(ne(t))}function Wy(n){let t=[0,1,2,3,4].map(Rm),e=t.map(()=>[]),i=[],s=(x,d,m)=>Ia.some(([_,y,v,b])=>en(x-_)<v+m&&en(d-y)<b+m),r=(x,d)=>{let m=x-kn(d);return en(m)-Yn(d)<2.2?!1:m<0?!(s(x,d,2.6)||x>-17&&d>-13&&d<15||x>-42&&x<-20&&d>-7&&d<12||x>-6&&d>-6&&d<40||en(d-go)<5&&x>-9):!(x<57&&d>-20&&d<40||x<46&&en(d-go)<6||en(x-ch)<6||La(x,d)>.25)},o=(x,d,m,_,y)=>{for(let v=i.length-1;v>=_f(0,i.length-420);v--)if(yr(i[v][0]-d,i[v][1]-m)<y)return;i.push([d,m]),e[x].push(ho(d,jt(d,m)-.1,m,B(Zn),_))};for(let x=0;x<3400;x++){let d=B(),m=B(-150,125),_=kn(m)+(d<.55?-1:1)*(Yn(m)+B(2,d<.55?78:84));if(!r(_,m))continue;let y=Xn(_*.05+3,m*.05),v=en(_-kn(m))-Yn(m);o(y>.66?3:d<.3&&y<.3&&v<34?4:B()*3|0,_,m,B(.85,1.45)*(1+Ce(60,120,en(m))*.3),y>.66?2.6:3.1+Ce(40,100,en(m))*1.6)}t.forEach((x,d)=>{if(!e[d].length)return;let m=mo(x.g,xi,e[d],{cast:!0,cell:34}),_=mo(x.c,oh(),e[d],{cast:!0,cell:34,depth:Pa()});df(m,d<3?.3:1),df(_,.5),n.add(m,_),km.push([x,d,m,_])});let a=(x,d,m,_,y,v=.2,b=.5)=>{let S=new ps;for(let E=0;E<d;E++){let C=E/d*_r+B(.3);S.card(x,[Ws(C)*B(v),0,Gs(C)*B(v)],m,_,C,B(-.2,.2),[Ws(C)*.3,1,Gs(C)*.3],B(.86,1.08),y,.02,b)}return S.build()},l=a(3,3,.62,.42,.05,.12),c=a(7,4,1.5,2.1,.16,.3),u=(()=>{let x=new ps;for(let d=0;d<16;d++){let m=B(Zn),_=B(.1,.42),y=B(.15,.8);x.card(4,[Ws(m)*_,y,Gs(m)*_],.62,.62,B(Zn),B(-.5,.5),[Ws(m)*_,y+.2,Gs(m)*_],.55+y*.55,.03,.5,.5,B(Zn))}return x.build()})(),f=[],h=[],p=[];for(let x=0;x<15e3;x++){let d=B(-46,46),m=B()<.5?-1:1,_=kn(d)+m*(Yn(d)+B(.5,42)),y=en(_-kn(d))-Yn(d),v=B();if(m<0&&(s(_,d,.2)||yr(_+2.4,d*.8)<2.6||_>-15&&en(d)<1.3||en(_)<.8&&d>-2&&d<28&&v<.7)||m>0&&(en(_-ch)<4||La(_,d)>.2||yr(_-34.6,d)<2.6||v<.35)||en(d-go)<3.6&&_>-8&&_<46)continue;let b=jt(_,d);if(v<.9)f.push(ho(_,b-.02,d,B(Zn),B(.45,1.15)));else if(v<.955){if(m<0&&_>-11&&d>-9&&d<34||m>0&&d>-12&&d<34&&_<44)continue;p.push(ho(_,b-.05,d,B(Zn),B(.7,1.6)))}else y>.8&&y<14&&!(m<0&&d>-8&&d<30&&_>-10)&&!(m>0&&d>-8&&d<34)&&h.push(ho(_,b-.05,d,B(Zn),B(.7,1.2)))}let g=oh();n.add(mo(l,g,f,{cell:20,far:62}),mo(c,g,h,{cell:40,cast:!0,depth:Pa()}),mo(u,g,p,{cell:20,cast:!0,depth:Pa(),far:80}))}function Xy(n){let t=(e,i,s,r,o,a)=>{let l=new re;l.ink(s,0,{vary:.05});let c=u=>{let f=u/r*Zn;return a+i*(.45+.75*Xn(Ws(f)*3.2+o,Gs(f)*3.2+o)+.22*Xn(Ws(f)*13+o,Gs(f)*13))};for(let u=0;u<r;u++){let f=u/r*Zn,h=(u+1)/r*Zn,p=(d,m,_)=>[Ws(d)*m,_,Gs(d)*m],g=c(u),x=c(u+1);l.quad(p(f,e,-30),p(f,e*1.12,g*.62),p(h,e*1.12,x*.62),p(h,e,-30)).quad(p(f,e*1.12,g*.62),p(f,e*1.35,g),p(h,e*1.35,x),p(h,e*1.12,x*.62))}return ne(l,mn,{cast:!1,receive:!1})};n.add(t(175,40,"#3c5230",150,3,0),t(270,80,"#3f5e49",130,11,0),t(430,132,"#49697a",110,23,0))}function qy(){let n=new he,t={k:{value:0},x0:{value:17.5},noise:lt.noise,time:lt.time,sky0:lt.sky0,sunCol:lt.sunCol,night:lt.night},e=[],i=new Ke({transparent:!0,depthWrite:!1,side:Ye,uniforms:t,vertexShader:"varying vec3 w; varying vec2 v; void main(){ v=uv; vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:"varying vec3 w; varying vec2 v; uniform sampler2D noise; uniform float k,x0,time,night; uniform vec3 sky0,sunCol; void main(){ if(k<.01) discard; vec2 p=vec2(w.x*.013+w.z*.031-time*.006,w.y*.022+w.z*.017); float n=texture2D(noise,p).r*.62+texture2D(noise,p*2.7+vec2(-time*.011,.3)).b*.38; float a=smoothstep(x0-3.,x0+8.,w.x+(n-.5)*16.)*smoothstep(0.,.10,v.y)*(1.-smoothstep(.42,.98,v.y+(n-.5)*.55))*(1.-smoothstep(.80,1.,v.x)); float gy=mix(-3.4,1.3,smoothstep(23.,26.,w.x)); a*=smoothstep(gy,gy+3.2,w.y)*smoothstep(.10,.62,n+.10*k)*k*mix(.66,.30,smoothstep(8.,24.,w.z)); vec3 c=mix(sky0,vec3(dot(sky0,vec3(.33))),.45)*(.86+.3*n)*(1.-night*.86); gl_FragColor=vec4(c,clamp(a,0.,.9)); }"});for(let s of[27,20,14,9,5,2,-1,-5,-10,-18]){let r=new ye(new zi(62,34),i);r.position.set(44,12.5,s),r.renderOrder=20,n.add(r),e.push(r)}return n.visible=!1,{g:n,u:t,set(s){t.k.value=s,n.visible=s>.01}}}function Yy(n){let t=new Ke({transparent:!0,depthWrite:!1,side:Ye,uniforms:{noise:lt.noise,time:lt.time,sky0:lt.sky0,night:lt.night},vertexShader:"varying vec2 v; varying float r; void main(){ v=uv; vec4 p=modelMatrix*instanceMatrix*vec4(position,1.); r=p.x*.013+p.z*.007; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:"varying vec2 v; varying float r; uniform sampler2D noise; uniform float time,night; uniform vec3 sky0; void main(){ vec2 q=v-.5; float n=texture2D(noise,vec2(v.x*.55+r+time*.0022,v.y*.30+r)).r*.6+texture2D(noise,vec2(v.x*1.7-time*.003+r,v.y*.9)).b*.4; float d=1.-smoothstep(.12,.5,length(q*vec2(1.,1.15))+(.5-n)*.42); float a=d*smoothstep(.30,.62,n)*.78; vec3 c=mix(sky0,vec3(dot(sky0,vec3(.33))),.4)*(.92+.35*(v.y))*(1.-night*.55); gl_FragColor=vec4(c,a); }"}),e=[];for(let s=0;s<26;s++){let r=s/26*Zn+B(.2),o=B(125,165),a=B(70,130);e.push(ho(Ws(r)*o+14,B(20,44),Gs(r)*o,-r-_r/2,[a,a*B(.2,.34),1]))}let i=new Li(new zi(1,1),t,e.length);return e.forEach((s,r)=>i.setMatrixAt(r,s)),i.renderOrder=19,i.frustumCulled=!1,n.add(i),i}var fh=n=>new bt(n),hh=Math.PI/180,uh=[[0,"#101a2c","#04070f","#9fb8ea",.5,.34,.05,1.75,1,.006,0],[4.6,"#1a2740","#070c18","#9fb8ea",.46,.36,.05,1.65,1,.006,0],[5.6,"#8f97a8","#33507c","#d6c3cc",.7,.85,.09,1.32,.3,.007,0],[6.5,"#ecc9a4","#5c8db4","#ffbe84",2.4,1.05,.12,1.14,0,.0052,.8],[8.2,"#dfe3dc","#4a86b6","#ffe3b8",3.6,1.3,.14,1.05,0,.0026,.5],[12,"#d6e2e4","#3a7cb4","#fff3da",3.9,1.4,.16,.98,0,.0018,.2],[15.2,"#dde0d6","#4c86b0","#ffe4b8",3.6,1.3,.14,1.02,0,.0022,.5],[16.8,"#e3cdb0","#5b8aae","#ffc68c",3,1.1,.12,1.1,0,.0028,.8],[17.6,"#e8a67c","#4c6f98","#ff9f62",1.9,.95,.1,1.2,0,.0032,.8],[18.3,"#8d8487","#2a466e","#9db0cf",.62,.78,.09,1.42,.45,.004,0],[19.2,"#1a2740","#070c18","#9fb8ea",.5,.38,.05,1.7,1,.005,0],[24,"#101a2c","#04070f","#9fb8ea",.5,.34,.05,1.75,1,.006,0]].map(n=>[n[0],fh(n[1]),fh(n[2]),fh(n[3]),...n.slice(4)]),bi={h:12};function Bm(n,t){bi.h=t=(t%24+24)%24;let e=0;for(;e<uh.length-2&&t>uh[e+1][0];)e++;let i=uh[e],s=uh[e+1],r=Xt((t-i[0])/(s[0]-i[0])),o=f=>yt(i[f],s[f],r);lt.sky0.value.lerpColors(i[1],s[1],r),lt.sky1.value.lerpColors(i[2],s[2],r);let a=t>5.7&&t<18.2,l=(t-6)/12,c=a?Math.max(4,Math.sin(Xt(l)*Math.PI)*58)*hh:47*hh,u=a?yt(-82,82,Xt(l))*hh:-28*hh;n.dir.set(-Math.sin(u)*Math.cos(c),Math.sin(c),Math.cos(u)*Math.cos(c)*(a?1:.8)).normalize(),lt.sunDir.value.copy(n.dir),lt.moonDir.value.copy(n.dir),lt.sunCol.value.lerpColors(i[3],s[3],r),n.sun.color.copy(lt.sunCol.value),n.sun.intensity=o(4),n.hemi.intensity=o(5)*1.15,n.hemi.color.copy(lt.sky1.value).lerp(fh("#ffffff"),.55*(1-o(8))),n.hemi.groundColor.set("#8a8468").multiplyScalar(yt(1,.16,o(8))),o(8)>.5&&n.hemi.color.set("#5f7db8"),n.fill.intensity=o(6),et.exposure=o(7),lt.night.value=o(8),n.scene.fog.color.copy(lt.sky0.value),n.scene.fog.density=o(9),et.look.rays=o(10)*.55,n.sky.material.uniforms.disc.value=a?1:0,n.sun.target.position.copy(n.focus),n.sun.position.copy(n.focus).addScaledVector(n.dir,200)}function zm(n,t=Math.PI/3){let e=Math.cos(t),i=(1+1e-10)*100,s=[new U,new U,new U],r=new U,o=new U,a=new U,l=new U;function c(x){let d=~~(x.x*i),m=~~(x.y*i),_=~~(x.z*i);return`${d},${m},${_}`}let u=n.index?n.toNonIndexed():n,f=u.attributes.position,h={};for(let x=0,d=f.count/3;x<d;x++){let m=3*x,_=s[0].fromBufferAttribute(f,m+0),y=s[1].fromBufferAttribute(f,m+1),v=s[2].fromBufferAttribute(f,m+2);r.subVectors(v,y),o.subVectors(_,y);let b=new U().crossVectors(r,o).normalize();for(let S=0;S<3;S++){let E=s[S],C=c(E);C in h||(h[C]=[]),h[C].push(b)}}let p=new Float32Array(f.count*3),g=new De(p,3,!1);for(let x=0,d=f.count/3;x<d;x++){let m=3*x,_=s[0].fromBufferAttribute(f,m+0),y=s[1].fromBufferAttribute(f,m+1),v=s[2].fromBufferAttribute(f,m+2);r.subVectors(v,y),o.subVectors(_,y),a.crossVectors(r,o).normalize();for(let b=0;b<3;b++){let S=s[b],E=c(S),C=h[E];l.set(0,0,0);for(let M=0,w=C.length;M<w;M++){let L=C[M];a.dot(L)>e&&l.add(L)}l.normalize(),g.setXYZ(m+b,l.x,l.y,l.z)}}return u.setAttribute("normal",g),u}var Mi=n=>{let t=new re;return n(t),t},qt=Math.sin,wn=Math.cos,Si=Math.PI,xo=Si*2,yf="#c98d3a",bf="#e0ab43",Zy=["#b9805a","#a56c48","#c89268","#976040","#b27650"];function Xs(n={}){let t={skin:vi(Zy),hair:"#2a1c15",robe:"#e9dcc0",pants:"#4a5568",trim:"#a23a28",sash:null,cape:null,long:!1,bald:!1,bare:!1,beard:null,helmet:null,armor:null,belt:"#7a4a28",s:1,lite:!1,hood:null,hat:null,crown:!1,wreath:!1,hairLong:!1,slim:1,child:!1,old:0,shieldBack:!1,greaves:!1,female:!1,...n},e={o:t},i=new he,s=new he;i.add(s),i.scale.setScalar(t.s);let r=.88,o=t.female?.9:1,a=[-1,1].map(_=>{let y=new he;y.position.set(.088*_,r,0);let v=new he;return v.position.set(0,-.41,.006),y.add(ne(Mi(b=>b.ink(t.pants,X.cloth).tube([[0,.06,0],[0,-.2,.012],[0,-.43,.006]],[.1,.088,.074],9)))),v.add(ne(Mi(b=>{b.ink(t.pants,X.cloth).tube([[0,.02,0],[0,-.13,-.008],[0,t.boots?-.26:-.42,-.002]],[.072,.07,.062],9),t.boots?b.ink(t.boots).tube([[0,-.17,-.004],[0,-.3,-.004],[0,-.43,0]],[.082,.076,.064],9).box(.105,.075,.27,{y:-.468,z:.045,b:.02}):b.ink("#e8e4da").box(.1,.03,.27,{y:-.468,z:.045,b:.008}).ink(t.shoes||"#3b4a5a").box(.095,.06,.25,{y:-.44,z:.042,tx:.012,tz:.04,b:.012}),t.greaves&&b.ink(yf,X.metal).tube([[0,.04,.014],[0,-.13,.01],[0,-.36,.008]],[.06,.064,.044],8)}))),y.add(v),s.add(y),y.shin=v,y}),l=.8,c=ne(Mi(_=>{let y=[[.206*o,l],[.202*o,.86],[.186*o,.93],[.166*o,.99]];if(_.at(0,0,0,0,0,0,[1.05,1,.8]),t.armor){_.ink(t.robe,X.cloth).lathe(y.map(([v,b])=>[v*.94,b]),16,{flute:.06});for(let v=0;v<12;v++){let b=v/12*xo;_.ink(v%2?"#6b3a22":"#7f4728").at(qt(b)*.185,.6,wn(b)*.185,b,.1).box(.082,.32,.022).end(),_.ink(yf,X.metal).at(qt(b)*.2,.61,wn(b)*.2,b).box(.05,.03,.02).end()}}else _.ink(t.robe,X.cloth,{vary:.03}).lathe(y,18,{flute:.075});_.end()}),mn);s.add(c);let u=new he;u.position.y=.94,s.add(u);let f=ne(Mi(_=>{let y=t.bare?t.skin:t.robe,v=[[.15*o,-.02],[.158*o,.07],[.186*o,.22],[.2*o,.34],[.172*o,.44],[.075,.5]];if(_.at(0,0,0,0,0,0,[1.04,1,.7]).ink(y,t.bare?0:X.cloth).lathe(v,14,{smooth:!0}),t.armor&&_.ink(t.armor,X.metal).lathe([[.17,-.02],[.176,.07],[.2,.22],[.212,.33],[.186,.43],[.09,.47]],16,{smooth:!0}),_.end(),t.vest){let b=[[.222*o,-.13],[.192*o,.02],[.198*o,.22],[.211*o,.34],[.182*o,.435],[.1,.475]];_.at(0,0,0,0,0,0,[1.05,1,.8]).ink(t.vest,X.cloth);let S=18,E=.34;for(let C=0;C<b.length-1;C++)for(let M=0;M<S;M++){let w=(k,[H,Y])=>{let $=Si/2+E+k/S*(xo-E*2);return[wn($)*H,Y,qt($)*H]},L=t.tape&&(C===1||C===0);if(_.ink(L&&C===1?"#e9efe6":t.vest,X.cloth,{glow:L&&C===1?.12:0}),C===1){let k=[b[1][0]*.55+b[2][0]*.45,.14];_.ink(t.vest,X.cloth).quad(w(M+1,b[1]),w(M,b[1]),w(M,k),w(M+1,k)),_.ink(t.tape?"#eef2e6":t.vest,X.cloth,{glow:t.tape?.12:0}).quad(w(M+1,k),w(M,k),w(M,b[2]),w(M+1,b[2]))}else _.quad(w(M+1,b[C]),w(M,b[C]),w(M,b[C+1]),w(M+1,b[C+1]))}_.end()}if(t.towel&&_.ink(t.towel,X.cloth).tube([[-.1,.2,.135],[-.115,.4,.085],[-.09,.5,-.02],[0,.515,-.07],[.09,.5,-.02],[.115,.4,.085],[.1,.24,.135]],[.026,.032,.036,.038,.036,.032,.026],6),t.armor){_.ink(t.armor,X.metal);for(let b of[-1,1])_.ball(.085,9,5,{x:b*.205,y:.415,sy:.7,from:.4});_.ink("#a23a28").box(.24,.03,.02,{y:.3,z:.146})}t.sash&&(_.ink(t.sash,X.cloth,{vary:.04}).tube([[-.17,.47,.02],[-.06,.39,.145],[.1,.18,.155],[.2,0,.06],[.19,.02,-.09],[.02,.26,-.16],[-.14,.45,-.09],[-.17,.47,.02]],[.05,.062,.07,.066,.062,.068,.058,.05],7),_.quad([.21,.04,.11],[.25,-.46,.15],[.28,-.46,-.05],[.22,.04,-.05]).quad([.13,.02,.15],[.15,-.5,.18],[.25,-.46,.15],[.21,.04,.11])),_.ink(t.skin).cyl(.056,.052,.12,9,{y:.455}),t.female&&_.ink(t.skin).ball(.1,9,5,{y:.43,z:.03,sx:1.5,sy:.35,sz:.9})}),mn);if(u.add(f),t.cape){let _=ne(Mi(y=>{let S=t.capeLen||1.02,E=(C,M)=>{let w=C/7*2-1,L=M/6;return[w*(.19+L*.13),.46-L*S,-.1-L*.16-(1-w*w)*(.05+L*.05)+qt(C*2.1)*.018*L]};for(let C=0;C<7;C++)for(let M=0;M<6;M++){y.ink(M===5?t.trim:t.cape,X.cloth,{vary:.03});let w=(L,k)=>(k/6)**2*.06;y.quad(E(C,M+1),E(C+1,M+1),E(C+1,M),E(C,M),null,[w(C,M+1),w(C+1,M+1),w(C+1,M),w(C,M)])}y.ink(t.cape,X.cloth).tube([[-.19,.455,-.09],[-.17,.47,.07],[0,.435,.125],[.17,.47,.07],[.19,.455,-.09]],[.03,.035,.03,.035,.03],6),y.ink(bf,X.metal).ball(.028,7,5,{x:-.13,y:.465,z:.115})}),mn,{wind:!0});u.add(_),e.capeM=_}let h=new he;h.position.set(0,.575,0);let p=t.child?1.22:1.06;if(h.scale.setScalar(p),h.rotation.order="YXZ",u.add(h),h.add(ne(Mi(_=>{_.ink(t.skin,0,{vary:.012}).ball(.112,14,10,{y:.1,z:-.006,sx:.92,sy:1.06,sz:1.05}),_.ball(.082,12,7,{y:.022,z:.026,sx:.92,sy:.82,sz:.92}),_.box(.03,.058,.036,{y:.045,z:.104,tx:.008,tz:.013,b:.005}),_.box(.018,.05,.036,{x:-.105,y:.05,z:-.005}).box(.018,.05,.036,{x:.105,y:.05,z:-.005}),_.ink(new bt(t.skin).multiplyScalar(.93)).box(.14,.014,.02,{y:.122,z:.094,tz:.004});let y=t.hair,v=(b=15,S=.15)=>{if(t.cap||t.hat||t.hard)return _.ink(y,X.wood,{vary:.1}).ball(.119,14,8,{y:.092,z:-.04,sx:.97,sy:.86,sz:.96});_.ink(y,X.wood,{vary:.12}).ball(.122,12,7,{y:.112,z:-.016,sx:.97,sy:1.08,sz:1.04,from:.5}).ball(.11,10,6,{y:.07,z:-.036,sx:.98,sy:1});for(let E=0;E<b;E++){let C=E/b*xo;wn(C)>.55&&t.hairLong||_.ball(.032,5,4,{x:qt(C)*.103,y:S+(wn(C)>.3?.035:-.01)+B(-.012,.02),z:wn(C)*.104-.014})}};if(!t.bald)v();else{_.ink(y,X.wood);for(let b=0;b<9;b++){let S=Si*.5+b/8*Si;_.ball(.032,5,4,{x:wn(S-Si/2)*0+qt(S)*.104,y:.075,z:wn(S)*.1-.012})}}if(t.hairLong){_.ink(y,X.wood,{vary:.1});for(let b=0;b<11;b++){let S=Si*.42+b/10*Si*1.16,E=qt(S)*.108,C=wn(S)*.104-.02;_.tube([[E,.13,C],[E*1.16,0,C*1.1],[E*1.18,-.16,C*1.25-.02],[E*.95,-.32-b%3*.04,C*1.3-.03]],[.04,.042,.036,.012],6)}}if(t.beard){_.ink(t.beard,X.wood,{vary:.1});let b=t.beardLen||1;_.ball(.075,10,6,{y:-.02*b,z:.04,sx:1.05,sy:1.05*b,sz:.95,to:.78});for(let S of[-1,1])_.tube([[S*.092,.085,.02],[S*.088,.03,.045],[S*.05,-.03*b,.085]],[.022,.032,.028],5);_.tube([[-.045,.026,.104],[0,.036,.118],[.045,.026,.104]],[.008,.015,.008],5)}if(t.crown){_.ink(bf,X.metal).lathe([[.128,.15],[.134,.165],[.13,.21]],18);for(let b=0;b<9;b++){let S=b/9*xo;_.at(qt(S)*.13,.2,wn(S)*.13-.008,S).box(.05,.075,.014,{tx:.018}).end()}}if(t.wreath){for(let b=0;b<16;b++){let S=b/16*xo;_.ink(b%2?"#6f8f45":"#86a653",X.leaf).at(qt(S)*.126,.158,wn(S)*.126-.008,S+.5,-.4).box(.03,.065,.012,{tx:.008}).end()}_.ink("#efe6d2",X.cloth).tube([[-.11,.14,-.06],[-.135,0,-.05],[-.13,-.14,-.02]],[.012,.014,.012],4).tube([[.11,.14,-.06],[.135,0,-.05],[.13,-.14,-.02]],[.012,.014,.012],4)}if(t.hood&&_.ink(t.hood,X.cloth).ball(.142,13,7,{y:.105,z:-.024,sy:1.08,from:.42}).tube([[-.125,.12,.03],[-.14,0,0],[-.11,-.12,-.02]],[.03,.045,.05],6).tube([[.125,.12,.03],[.14,0,0],[.11,-.12,-.02]],[.03,.045,.05],6).ball(.13,10,6,{y:-.02,z:-.05,sy:1.2}),t.hat&&_.ink(t.hat,X.thatch).lathe([[.285,.125],[.275,.135],[.14,.215],[.03,.3],[.001,.305]],22).ink("#6b4a2a").lathe([[.283,.118],[.12,.2],[.001,.22]],22,{inside:!0}).ink("#c9554a",X.cloth).tube([[-.115,.13,.02],[-.1,0,.03],[0,-.055,.055],[.1,0,.03],[.115,.13,.02]],.009,5),t.cap){_.ink(t.cap,X.cloth).ball(.128,14,7,{y:.115,z:-.012,sx:.98,sy:1.02,sz:1.06,from:.5}).lathe([[.13,.112],[.131,.128]],16);let b=[];for(let S=0;S<=10;S++){let E=-Si/2+(S/10-.5)*2;b.push([qt(E+Si/2)*.122,-.1-wn(E+Si/2)*.115])}_.at(0,.118,0,0,-Si/2-.12).prism([...b.map(([S,E])=>[S,E]),[.112,-.045],[0,-.105],[-.112,-.045]].map(([S,E])=>[S,E]),.012).end()}if(t.hard&&(_.ink(t.hard,0,{vary:.01}).ball(.142,16,8,{y:.118,z:-.012,sx:.98,sy:.98,sz:1.08,from:.5}).lathe([[.15,.108],[.152,.122],[.14,.128]],18,{z:-.004}).box(.05,.02,.27,{y:.245,z:-.014,b:.008}),_.at(0,.112,.118,0,.1).box(.19,.012,.075,{b:.004}).end(),_.ink("#23272a").box(.085,.05,.035,{y:.158,z:.128,b:.008}).ink("#fff3cf",0,{glow:.9,vary:0}).ball(.018,8,5,{y:.182,z:.164,sz:.5}).ink("#23272a").tube([[-.118,.1,.02],[-.1,0,.04],[0,-.056,.058],[.1,0,.04],[.118,.1,.02]],.007,5)),t.bun&&_.ink(y,X.wood,{vary:.1}).ball(.052,8,6,{y:.19,z:-.105}).ball(.118,12,7,{y:.1,z:-.03,sy:1.02,from:.3}),t.glass){_.ink("#26282c");for(let b of[-1,1]){let S=[];for(let E=0;E<=14;E++){let C=E/14*xo;S.push([b*.041+wn(C)*.031,.092+qt(C)*.025,.122])}_.tube(S,.0036,4,{cap:!1}),_.tube([[b*.071,.096,.12],[b*.108,.1,.02]],.0034,4)}_.tube([[-.011,.096,.123],[.011,.096,.123]],.0036,4)}}),mn)),t.lite)h.add(ne(Mi(_=>{_.ink("#2b1a12");for(let y of[-1,1])_.ball(.0145,6,4,{x:y*.04,y:.092,z:.1,sy:.8,sz:.4});_.ink(t.hair).box(.04,.01,.012,{x:-.04,y:.114,z:.1}).box(.04,.01,.012,{x:.04,y:.114,z:.1}),_.ink("#7c2f26").ball(.017,6,4,{y:.012,z:.102,sy:.4,sz:.35})}),xi,{cast:!1}));else{let _=new he;_.position.set(0,.092,.098),_.add(ne(Mi(v=>{for(let b of[-1,1])v.ink("#fbf5e6").ball(.021,9,6,{x:b*.04,sx:1.05,sy:.74,sz:.42}),v.ink("#2b1a12").ball(.0112,8,5,{x:b*.039,y:-.001,z:.0075,sz:.35})}),xi,{cast:!1})),h.add(_),e.eyes=_;let y=t.bald&&t.beard?t.beard:t.hair;e.brows=[-1,1].map(v=>{let b=ne(Mi(S=>S.ink(y,X.wood).box(.046,.012,.014,{x:0,y:-.006,tx:.004})),xi,{cast:!1});return b.position.set(v*.041,.121,.108),h.add(b),b}),e.mouth=ne(Mi(v=>{v.ink("#7c2f26").ball(.021,8,5,{sy:.55,sz:.35})}),xi,{cast:!1}),e.mouth.position.set(0,.012,.1035),h.add(e.mouth)}let g=[-1,1].map(_=>{let y=new he;y.position.set(.205*_*o,.4,0),y.add(ne(Mi(S=>{S.ink(t.skin).tube([[0,0,0],[.012*_,-.27,0]],[.052,.042],7),S.ink(t.robe,X.cloth).tube([[-.01*_,.035,0],[.004*_,-.05,0],[.013*_,t.sleeve?-.29:-.175,0]],t.sleeve?[.06,.068,.055]:[.062,.072,.07],9),t.armor&&S.ink(t.robe,X.cloth).tube([[0,0,0],[.012*_,-.12,0]],[.066,.07],8)})));let v=new he;v.position.set(.012*_,-.27,0),v.add(ne(Mi(S=>{t.sleeve&&S.ink(t.robe,X.cloth).tube([[0,.02,0],[0,-.205,0]],[.054,.042],8),S.ink(t.skin).tube([[0,0,0],[0,-.23,0]],[.042,.03],7).ball(.034,8,6,{y:-.262,sy:1.15,sz:.8,sx:.75}),S.tube([[-0*_,-.245,.018],[-.004*_,-.285,.038]],[.014,.01],5),(t.greaves||t.crown)&&S.ink(t.crown?bf:yf,X.metal).cyl(.036,.038,.05,8,{y:-.205})})));let b=new he;return b.position.set(0,-.262,.005),v.add(b),y.add(v),u.add(y),y.fore=v,y.hand=b,y});Object.assign(e,{g:i,root:s,spine:u,head:h,arms:g,legs:a,skirt:c,x:0,y:0,z:0,yaw:0,v:0,ph:B(6),t:B(20),act:"idle",mood:"calm",talking:!1,look:null,blink:B(4),faceTo:null,path:null,sp:0});let x=e.J={y:0,bx:0,bz:0,tx:t.old*.22,ty:0,tz:0,hx:0,hy:0,hz:0,R:[0,-.07,-.18],L:[0,.07,-.18],tR:[0,0],tL:[0,0],lsR:0,lsL:0},d={},m=()=>({y:0,bx:0,bz:0,tx:t.old*.22,ty:0,tz:0,hx:-t.old*.12,hy:0,hz:0,R:[.02,-.09,-.2],L:[.02,.09,-.2],tR:[0,0],tL:[0,0],lsR:0,lsL:0});return e.kick=0,e.tick=_=>{e.t+=_;let y=e.t,v=e.v>.08,b=Math.min(1,e.v/5);e.v=Fn(e.v,e.sp,12,_),e.ph+=_*(1.4+e.v*2.05);let S=Object.assign(d,m()),E=Hm[e.act];if(E?.(S,y,e,t),e.talking&&!e.noTalkArms&&(e.act==="idle"||e.act==="talk")&&Hm.talk(S,y,e,t),v){let M=qt(e.ph),w=.3+b*.55;S.tR=[M*w,Math.max(0,wn(e.ph))*(.5+b*.9)+.08],S.tL=[-M*w,Math.max(0,-wn(e.ph))*(.5+b*.9)+.08],S.bx+=b*.13,S.y+=Math.abs(wn(e.ph))*.045*b-.015,S.ty+=M*.1*b,!e.armsBusy&&!Ky.has(e.act)&&(S.R=[-M*w*.9,-.1,-.35-b*.8],S.L=[M*w*.9,.1,-.35-b*.8])}else{let M=qt(y*1.6)*.012;S.tx+=M,S.R[0]+=M,S.L[0]+=M,S.bz+=qt(y*.55+e.ph*0)*.008}if(e.look!=null){let M=e.look-e.yaw;M=Math.atan2(qt(M),wn(M)),S.hy+=Xt(M,-1,1)*.8,S.ty+=Xt(M,-1,1)*.16}e.lookY!=null&&(S.hx+=e.lookY),e.nod&&(S.hx+=qt(y*7)*.12*e.nod);let C=1-Math.exp(-(e.snap||9)*_);for(let M of["y","bx","bz","tx","ty","tz","hx","hy","hz"])x[M]+=(S[M]-x[M])*C;for(let M of["R","L","tR","tL"])for(let w=0;w<x[M].length;w++)x[M][w]+=(S[M][w]-x[M][w])*(v&&M[0]==="t"?1:C);s.position.y=x.y,s.rotation.set(x.bx,0,x.bz),u.rotation.set(x.tx,x.ty,x.tz),h.rotation.set(x.hx,x.hy,x.hz);for(let[M,w]of[[0,"R"],[1,"L"]]){g[M].rotation.set(x[w][0],0,x[w][1]),g[M].fore.rotation.x=x[w][2];let L=x["t"+w],k=t.long&&!Jy.has(e.act)?.55:1;a[M].rotation.x=-L[0]*k,a[M].shin.rotation.x=L[1]*k}if(c.scale.z=1+Math.abs(x.tR[0]-x.tL[0])*.42+Math.max(0,x.tR[0],x.tL[0])*(t.long?.3:.55),c.position.z=Math.max(0,x.tR[0],x.tL[0])*.07,e.capeM&&(e.capeM.rotation.x=b*.55+qt(y*1.7)*.03,e.capeM.scale.x=1+b*.1),e.eyes){e.blink-=_,e.blink<0&&(e.blink=1.6+Math.random()*3.4);let M=Vm[e.mood]||Vm.calm;e.eyes.scale.y=e.blink<.11?.12:Fn(e.eyes.scale.y,M.eye,10,_),e.brows.forEach((L,k)=>{L.rotation.z=Fn(L.rotation.z,(k?1:-1)*M.brow,8,_),L.position.y=Fn(L.position.y,.121+M.up,8,_)});let w=e.talking?.5+Math.abs(qt(y*11))*Math.abs(qt(y*4.3+1))*2:M.open;e.mouth.scale.y=Fn(e.mouth.scale.y,w,18,_),e.mouth.scale.x=Fn(e.mouth.scale.x,M.wide,10,_)}},e.g.updateMatrixWorld(!0),$y(e),e.hold=(_,y=0,v=xi)=>{let b=_.isObject3D?_:ne(_,v);return g[y].hand.add(b),b},e.place=(_,y,v=0,b)=>(e.x=_,e.z=y,e.yaw=v,b!=null&&(e.y=b),e.path=null,e.sp=0,i.position.set(_,e.y,y),i.rotation.y=v,e),e}var Gm=new Us;Gm.mask=0;function $y(n){let t=[],e={position:[],normal:[],color:[],aux:[]},i=[],s=!1;n.g.traverse(c=>{if(!c.isMesh)return;let u=zm(c.geometry,1),f=t.length;t.push(c);for(let h in e){let p=u.attributes[h].array,g=e[h];for(let x=0;x<p.length;x++)g.push(p[x])}for(let h=u.attributes.position.count;h--;)i.push(f,0,0,0);c.customDepthMaterial&&(s=!0),u.dispose(),c.layers=Gm,c.castShadow=!1});let r=new Fe,o=i.length/4;for(let c in e)r.setAttribute(c,new we(e[c],c==="aux"?4:3));r.setAttribute("skinIndex",new sr(i,4));let a=new Float32Array(o*4);for(let c=0;c<o;c++)a[c*4]=1;r.setAttribute("skinWeight",new De(a,4));let l=new qo(r,mn);l.castShadow=l.receiveShadow=!0,l.bind(new Yo(t,t.map(()=>new Zt)),new Zt),l.boundingSphere=new ei(new U(0,1,0),1.7),l.boundingBox=new ti(new U(-1,0,-1),new U(1,2.2,1)),s&&(l.customDepthMaterial=qc),n.g.add(l),n.skin=l}var Vm={calm:{brow:0,up:0,eye:1,open:.45,wide:1},worry:{brow:.38,up:.006,eye:1.1,open:.5,wide:.85},angry:{brow:-.45,up:-.007,eye:.82,open:.5,wide:1.1},scared:{brow:.42,up:.014,eye:1.35,open:1.3,wide:.8},sad:{brow:.5,up:0,eye:.75,open:.35,wide:.8},happy:{brow:.08,up:.01,eye:.85,open:.9,wide:1.45},sly:{brow:-.18,up:.004,eye:.62,open:.35,wide:1.25}},Jy=new Set(["sit","kneel","dig","burn","lie"]),Ky=new Set(["bound","carry","cheerwalk","torch","spear","pull","cross","radio","box"]),jy=(n,t,e)=>n.map((i,s)=>i+(t[s]-i)*e),Hm={archer(n,t,e){let i=e.el||0,s=e.dr||0;n.tz=i*.32,n.L=[0,1.5708+i*.68,-.03],n.R=jy([-1.1,.72,-.75],[0,-1.62,-2.62],s),n.hy=1.28,n.hx=-i*.55,n.tx=0,n.tR=[-.04,.04],n.tL=[.04,.04]},bowdown(n){n.L=[-.25,.32,-.35],n.R=[-.1,-.1,-.3]},radio(n,t){n.R=[-1.25,-.3,-2.15],n.L=[-.1,.12,-.35],n.hz=-.08,n.hx=.04},haul(n,t,e){let i=e.hp||0,s=qt(i),r=qt(i+Si);n.bx=-.12-(e.hard||0)*.16,n.R=[-1.18-s*.3,.12,-.55+s*.45],n.L=[-1.18-r*.3,-.12,-.55+r*.45],n.tx=.04,n.tR=[.28,.3],n.tL=[-.34,.22],n.ty=s*.12},box(n){n.R=[-.62,.12,-1],n.L=[-.62,-.12,-1]},phone(n){n.R=[-1.05,.28,-1.55],n.L=[-1.05,-.28,-1.55],n.hx=.12},idle(){},talk(n,t){n.R=[-.62+.28*qt(t*2.9),-.18-.1*qt(t*1.7),-1.15+.35*qt(t*2.3)],n.L=[-.32+.16*qt(t*2.4+1),.14,-.95+.2*qt(t*1.9)],n.hx+=.05*qt(t*2.6),n.hz+=.05*qt(t*1.3)},point(n,t){n.R=[-1.52,-.1,-.06],n.L=[-.1,.1,-.3],n.hx=-.03},pointUp(n){n.R=[-2,-.12,-.1]},cheer(n,t,e){let i=t*6.5;n.R=[-2.75+.22*qt(i),-.22,-.35],n.L=[-2.75+.22*qt(i+.6),.22,-.35],n.y=Math.max(0,qt(i))*.07,n.hx=-.16},wave(n,t){n.R=[-2.6,-.35+.25*qt(t*8),-.3]},bound(n,t){n.R=[-.42,.3,-.8],n.L=[-.42,-.3,-.8],n.tx=.16,n.hx=.12,n.ty=.03*qt(t*13)},tremble(n,t){let e=.035*qt(t*31);n.R=[-.85+e,.34,-1.75],n.L=[-.85-e,-.34,-1.75],n.tx=.13,n.hz=.06+e,n.ty=e},reach(n,t){let e=.03*qt(t*29);n.R=[-1.2+e,.05,-.35],n.L=[-1.12-e,-.05,-.45],n.tx=.14,n.hx=-.05},kneel(n){n.y=-.42,n.tR=[-.1,1.62],n.tL=[1.45,1.42],n.tx=.18,n.L=[-.75,.02,-.5],n.R=[-.15,-.1,-.4],n.hx=.28},dig(n,t){n.y=-.42,n.tR=[-.1,1.62],n.tL=[1.45,1.42],n.tx=.52,n.R=[-1+.22*qt(t*6),.12*qt(t*3),-.35],n.L=[-.9,.02,-.3],n.hx=.12},burn(n,t){n.y=-.36,n.tR=[-.1,1.62],n.tL=[1.45,1.42],n.tx=-.05,n.R=[-1,.3,-2+.1*qt(t*24)],n.L=[-1,-.35,-1.8]},shade(n){n.R=[-1.55,-.62,-2.15],n.L=[-.1,.16,-.5],n.tx=.05,n.hx=-.02},listen(n){n.tx=.22,n.hz=-.28,n.R=[-1.5,-.15,-.9],n.L=[-1.35,.15,-.6],n.bx=.06,n.tL=[.35,.3],n.tR=[-.12,.1]},up(n,t){n.R=[-2.75,-.1,-.2+.05*qt(t*5)],n.L=[-.3,.1,-.6],n.hx=-.55,n.tx=-.06},aim(n){n.R=[.55,-.35,-1.75],n.L=[-1.45,.1,-.05],n.ty=-.55,n.hy=.5,n.tL=[.35,.1],n.tR=[-.3,.15],n.tx=-.1},throwR(n){n.R=[-1.9,-.1,-.1],n.L=[.3,.15,-.4],n.ty=.4,n.tx=.28,n.tL=[.5,.35],n.tR=[-.45,.1]},pull(n,t,e){n.bx=-.16,n.R=[-1.15,.1,-.3],n.L=[-1,-.1,-.45],n.tx=-.12},drag(n,t){n.bx=.42,n.R=[.5,-.05,-.4],n.L=[.35,.05,-.5],n.hx=-.2},cross(n){n.R=[-.78,.5,-1.55],n.L=[-.82,-.46,-1.5],n.hx=.02},shrug(n,t){n.R=[-.35,-.3,-1.55],n.L=[-.35,.3,-1.55],n.hz=.12,n.y=0},down(n){n.hx=.48,n.tx=.14,n.R=[-.1,.02,-.2],n.L=[-.1,-.02,-.2]},away(n){n.hx=.3,n.tx=.1},fear(n,t){n.R=[-1.5,.2,-1.7+.06*qt(t*20)],n.L=[-1.6,-.2,-1.6],n.tx=-.22,n.bx=-.06,n.tR=[-.3,.25],n.hx=-.05},carry(n){n.R=[-2.85,-.32,-.55],n.L=[-2.85,.32,-.55]},torch(n,t){n.R=[-1.05,-.12,-1.05+.03*qt(t*3)]},torchUp(n,t){n.R=[-2.3,-.14,-.35+.04*qt(t*4)],n.hx=-.1},spear(n){n.R=[-.55,-.16,-1.35]},guard(n){n.R=[-1.2,-.05,-.75],n.L=[-.6,.1,-1.1],n.tL=[.28,.28],n.tR=[-.28,.2],n.tx=.12},sit(n){n.y=-.4,n.tR=[1.5,1.45],n.tL=[1.42,1.5],n.R=[-.55,0,-.55],n.L=[-.55,0,-.6]},scepter(n){n.R=[-.75,-.28,-1.2]},axe(n,t){let e=t*1.25%1,i=e<.55?e/.55:1-(e-.55)/.45*1,s=e<.55?-2.9*i:-2.9+2.2*((e-.55)/.45);n.R=[s,.12,-.4],n.L=[s,-.12,-.5],n.tx=e<.55?-.15:.3},climb(n,t){let e=qt(t*5);n.R=[-2.6+e*.35,.08,-.5],n.L=[-2.6-e*.35,-.08,-.5],n.tR=[.5+e*.3,.9],n.tL=[.5-e*.3,.9]},lie(n){n.bx=-1.45,n.y=-.72,n.R=[-.4,-.5,-.3],n.L=[-.2,.6,-.3]},writhe(n,t){n.R=[-2.3+.4*qt(t*4),-.55,-.7],n.L=[-2.2+.4*qt(t*4.7),.55,-.8],n.tx=-.22+.1*qt(t*3),n.tz=.15*qt(t*3.4),n.hx=-.35},ear(n){n.R=[-1.9,-.35,-2.2],n.tx=.2,n.hz=-.2}};var{sin:Tw,cos:Aw,PI:Wm}=Math,Ew=Wm*2,Mf="#2a5a9c",Qy=n=>{n.ink("#1b1b1c",X.plain).at(0,0,0,0,Wm/2).cyl(.31,.31,.2,18,{y:-.1,bottom:!0}).ink("#a7acae",X.metal).cyl(.18,.16,.02,14,{y:.1}).cyl(.16,.18,.02,14,{y:-.12,bottom:!0}).end()};function Xm(){let n=new re;for(let e of[1.35,-1.15])for(let i of[-.66,.66])n.in([e,.31,i],Qy);n.ink("#2a2b2d").box(3.6,.16,.9,{y:.42,x:-.1}),n.ink(Mf,0,{vary:.01}).box(1.42,.72,1.52,{x:1.18,y:.46,b:.05}).prism([[.52,1.16],[1.88,1.16],[1.6,1.86],[.56,1.9]],1.46,{z:0}).box(1.12,.05,1.42,{x:1.07,y:1.87}),n.ink("#1a242c",X.metal).prism([[1.875,1.2],[1.915,1.2],[1.64,1.8],[1.6,1.8]],1.28).prism([[.74,1.22],[1.66,1.22],[1.46,1.78],[.76,1.78]],1.475),n.ink("#e9e6d8",0,{glow:.25}).box(.05,.16,.26,{x:1.885,y:.74,z:.52}).box(.05,.16,.26,{x:1.885,y:.74,z:-.52}).ink("#e8852e",0,{glow:.15}).box(.05,.08,.16,{x:1.88,y:.62,z:.6}).box(.05,.08,.16,{x:1.88,y:.62,z:-.6}).ink("#25282b").box(.1,.16,1.5,{x:1.9,y:.4}).ink("#e9e7de").box(.02,.13,.34,{x:1.96,y:.43}),n.ink("#23262a").box(.05,.2,.12,{x:1.62,y:1.25,z:.92}).box(.05,.2,.12,{x:1.62,y:1.25,z:-.92}),n.ink("#3b66a0",X.plankX).box(2.5,.06,1.62,{x:-.8,y:.74});for(let e of[-.8,.8])n.ink(Mf).box(2.5,.34,.04,{x:-.8,y:.8,z:e}).ink("#214a82").box(2.5,.04,.055,{x:-.8,y:.96,z:e});n.ink(Mf).box(.04,.34,1.62,{x:-2.05,y:.8}).box(.05,1.12,1.5,{x:.44,y:.78}),n.ink("#b02a20",0,{glow:.3}).box(.03,.1,.16,{x:-2.08,y:.6,z:.62}).box(.03,.1,.16,{x:-2.08,y:.6,z:-.62});for(let[e,i,s,r]of[[-.3,-.35,.8,"#c0483a"],[-.3,.35,.8,"#c0483a"],[-1,-.35,.8,"#2f63a8"],[-1,.35,.8,"#c0483a"],[-.3,-.35,1.16,"#2f63a8"],[-1.6,.2,.8,"#c0483a"]])n.ink(r).box(.62,.32,.52,{x:e,y:s,z:i}),n.ink("#d8c27a").box(.54,.05,.44,{x:e,y:s+.3,z:i});return ne(n,mn)}var j=window.AIRDROP,oi=j.ui,Tt=window.SND,Mt=n=>document.querySelector(n),Ln=(n,t=!0)=>{Mt(n).hidden=!t},oe=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),ge=(n,t)=>String(n??"").replace(/\{(\w+)\}/g,(e,i)=>t&&i in t?t[i]:e),hn=(n,t,e,i)=>{let s=document.createElement(n);return t&&(s.className=t),e!=null&&(s.innerHTML=e),i&&(s.onclick=i),s},Iw=matchMedia("(prefers-reduced-motion: reduce)").matches,ke=()=>innerWidth<760,vo=[],xn=n=>{let t={f:n};return vo.push(t),()=>{vo=vo.filter(e=>e!==t)}},qm=n=>{for(let t of[...vo])vo.includes(t)&&t.f(n)},Ym=()=>{vo=[]},Te=n=>new Promise(t=>{let e=0,i=xn(s=>{e+=s,e>=n&&(i(),t())})}),tb=n=>n*n*(3-2*n),vn=(n,t,e=tb)=>new Promise(i=>{let s=0,r=xn(o=>{s=Math.min(1,s+o/n),t(e(s)),s>=1&&(r(),i())})});function de(n,t){let e=n&&j.guide[n],i=Mt("#guide");i.hidden=!e,e&&(Mt("#g-do").textContent=ge(e.do,t),Mt("#g-why").textContent=ge(e.why,t),i.classList.remove("new"),i.offsetWidth,i.classList.add("new"))}var wf={},Da=null,Na=null;function Tf(){if(Na)return Na(),!0;if(Da){let n=Da;return Da=null,Tt.tick(),n(),!0}return!Mt("#act").hidden&&!Mt("#act").disabled?(Mt("#act").click(),!0):!1}async function Tn(n){let t=Mt("#say");t.hidden=!1,document.body.classList.add("talking");for(let[e,i]of n){t.dataset.who=e,Mt("#who").textContent=j.cast[e];let s=Mt("#face"),r=wf[e];s.hidden=!r,r&&s.getContext("2d").drawImage(r,0,0,s.width,s.height),t.classList.remove("ready"),et.speak?.(e);let o=Mt("#text"),a=[...i];o.innerHTML=`<span></span><i>${oe(i)}</i>`;let l=o.firstChild,c=o.lastChild;await new Promise(u=>{let f=0,h=()=>{p(),Na=null,l.textContent=i,c.textContent="",u()},p=xn(g=>{f+=g*34;let x=Math.min(a.length,Math.floor(f));l.textContent=a.slice(0,x).join(""),c.textContent=a.slice(x).join(""),x>=a.length&&h()});Na=h}),et.speak?.(null),t.classList.add("ready"),await new Promise(u=>{Da=u})}t.hidden=!0,document.body.classList.remove("talking")}var Zm=()=>{Na=Da=null,Ln("#say",!1),document.body.classList.remove("talking")},$n=(n,t)=>new Promise(e=>{let i=Mt("#act");i.hidden=!1,i.disabled=!!t,i.textContent=n,i.onclick=()=>{i.hidden=!0,i.onclick=null,Tt.wood(),e()}});function $m(n){let t=Mt("#skip");t.hidden=!n,t.textContent=oi.skip,t.onclick=n?()=>{t.hidden=!0,n()}:null}var Sf;function On(n,t=1.7){let e=Mt("#big");e.textContent=n,e.style.setProperty("--n",n.length),e.hidden=!1,e.style.animation="none",e.offsetWidth,e.style.animation="",Sf?.();let i=0;return Sf=xn(s=>{(i+=s)>t&&(e.hidden=!0,Sf())}),Te(t)}var Ua=!1;{let n=Mt("#act"),t=()=>{Ua=!1};n.addEventListener("pointerdown",e=>{Ua=!0;try{n.setPointerCapture(e.pointerId)}catch{}});for(let e of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(e,t);n.addEventListener("contextmenu",e=>e.preventDefault())}function Fa(n){let t=Mt("#act");return t.hidden=!1,t.disabled=!1,t.textContent=n,t.onclick=null,Ua=!1,{on:()=>Ua||tn.keys.has(" ")||tn.keys.has("Enter"),text:e=>{t.textContent!==e&&(t.textContent=e)},off(){t.hidden=!0,Ua=!1}}}function Af(...n){let t=Mt("#tray");return t.replaceChildren(...n),t.hidden=!n.length,t}var Jm=(n,t,e="btn")=>hn("button",e,oe(n),i=>{Tt.wood(),t(i)});var{sin:qs,cos:br,PI:Fi,hypot:Km}=Math,ka=Fi*2,_o=class{constructor(t=40,{rad:e=.008,col:i="#fff",px:s=1.5,glow:r=0}={}){this.n=t;let o=t*2,a=new Fe,l=[],c=new Float32Array(o),u=new Float32Array(o);for(let p=0;p<t;p++)if(c[p*2]=-1,c[p*2+1]=1,u[p*2]=u[p*2+1]=p/(t-1),p){let g=p*2;l.push(g-2,g-1,g,g,g-1,g+1)}this.P=new Float32Array(o*3),this.D=new Float32Array(o*3),a.setAttribute("position",new De(this.P,3)),a.setAttribute("dir",new De(this.D,3)),a.setAttribute("sd",new De(c,1)),a.setAttribute("s",new De(u,1)),a.setIndex(l);let f=new bt(i);this.u={r:{value:new Kt(e,e)},c0:{value:f.clone()},c1:{value:f.clone()},cut:{value:2},px:{value:s},asp:{value:1},H:{value:900},glow:{value:r},sunCol:lt.sunCol,night:lt.night,sky0:lt.sky0,fogD:{value:0}};let h=new Ke({side:Ye,uniforms:this.u,vertexShader:"attribute vec3 dir; attribute float sd,s; uniform vec2 r; uniform float px,asp,H,cut; varying float vS,vD,vE; void main(){ vec4 p=projectionMatrix*viewMatrix*vec4(position,1.),q=projectionMatrix*viewMatrix*vec4(position+dir*.02,1.); vec2 d=(q.xy/max(q.w,.01)-p.xy/max(p.w,.01))*vec2(asp,1.); d=length(d)<1e-7?vec2(1.,0.):normalize(d); float rr=s<cut?r.x:r.y; float w=max(rr*projectionMatrix[1][1]/max(p.w,.1),px/H); p.xy+=vec2(-d.y,d.x)/vec2(asp,1.)*sd*w*p.w; vS=s; vD=p.w; vE=sd; gl_Position=p; }",fragmentShader:"uniform vec3 c0,c1,sunCol,sky0; uniform float cut,glow,night,fogD; varying float vS,vD,vE; void main(){ vec3 c=vS<cut?c0:c1; c*=(.62+.5*(1.-vE*vE))*mix(1.,.16+glow,night); float f=1.-exp(-fogD*fogD*vD*vD); gl_FragColor=vec4(mix(c,sky0,f),1.); }"});this.m=new ye(a,h),this.m.frustumCulled=!1,this.m.visible=!1,this.m.renderOrder=6}set(t){let{n:e,P:i,D:s}=this,r=this._a||(this._a=fe()),o=this._b||(this._b=fe()),a=0,l=0,c=0;for(let u=0;u<e;u++){let f=t(u/(e-1),u),h=u*6;i[h]=i[h+3]=f[0],i[h+1]=i[h+4]=f[1],i[h+2]=i[h+5]=f[2]}for(let u=0;u<e;u++){let f=Math.max(0,u-1)*6,h=Math.min(e-1,u+1)*6,p=u*6,g=i[h]-i[f],x=i[h+1]-i[f+1],d=i[h+2]-i[f+2],m=Km(g,x,d)||1;for(let _ of[0,3])s[p+_]=g/m,s[p+_+1]=x/m,s[p+_+2]=d/m}return this.m.geometry.attributes.position.needsUpdate=this.m.geometry.attributes.dir.needsUpdate=!0,this.u.asp.value=et.w/et.h,this.u.H.value=et.h,this.u.fogD.value=et.S?.scene.fog.density||0,this}two(t,e,i,s,r){return this.u.c0.value.set(t),this.u.c1.value.set(i),this.u.r.value.set(e,s),this.u.cut.value=r,this}show(t=!0){return this.m.visible=t,this}},Ef=(n,t,e)=>i=>[yt(n[0],t[0],i),yt(n[1],t[1],i)-e*4*i*(1-i),yt(n[2],t[2],i)];function jm(){let n=new he,t=new he;n.add(t);let e=[[0,0],[.18,.012],[.38,.055],[.56,.13],[.68,.235]],i=u=>ne(new re().ink("#7a4a26",X.wood).tube(e.map(([f,h])=>[f*u,h,0]),[.021,.019,.016,.012,.008],7).ink("#d9b25a",X.cloth).tube([[.2*u,.014,0],[.27*u,.028,0]],.021,7).ink("#2a211a").ball(.013,6,5,{x:.685*u,y:.24})),s=i(1),r=i(-1);t.add(s,r,ne(new re().ink("#3a2a20",X.cloth).tube([[-.075,0,0],[.075,0,0]],.026,8).ink("#c9462e",X.cloth).tube([[-.09,.001,0],[-.075,.001,0]],.028,8).tube([[.075,.001,0],[.09,.001,0]],.028,8)));let o=new Fe;o.setAttribute("position",new De(new Float32Array(9),3));let a=new Zo(o,new Kr({color:"#f2ead8"}));a.frustumCulled=!1,n.add(a);let l=dh(1);l.rotation.z=-Fi/2,n.add(l);let c=fe();return n.set=(u,f=!0)=>{let h=u*.22;s.rotation.z=h,r.rotation.z=-h;let p=o.attributes.position,g=Math.cos(h),x=Math.sin(h),d=.685*g-.24*x,m=.685*x+.24*g,_=Math.max(m,.24+u*.56);p.setXYZ(0,d,m,0),p.setXYZ(1,0,u>.02||f?_:m,0),p.setXYZ(2,-d,m,0),p.needsUpdate=!0,l.visible=f,l.position.set(0,_-.42,.02),c.set(0,_,0)},n.set(0),n.nock=c,n}function dh(n=1,t){let e=new re;if(t)return e.ink("#fff",0,{vary:0}).box(.8,.026,.026,{y:-.013}).at(.36,0,0,0,0,-Fi/2).cyl(.055,.004,.17,8,{bottom:!0}).end().prism([[-.46,.07],[-.3,.07],[-.22,.006],[-.38,.006]],.012).prism([[-.38,-.006],[-.22,-.006],[-.3,-.07],[-.46,-.07]],.012),e;e.ink("#caa36a",X.wood).tube([[-.42,0,0],[.42,0,0]],.009,6).ink("#e8562c",X.cloth).ball(.055,9,7,{x:.45,sx:1.2}).ink("#d8d2c0").tube([[.36,0,0],[.39,0,0]],.022,7);for(let s=0;s<3;s++)e.at(-.33,0,0,0,s/3*ka).ink(s?"#f0ead8":"#e0a030",X.cloth).poly([[-.09,.008,0],[.07,.008,0],[-.02,.058,0],[-.1,.058,0]]).poly([[-.1,.058,0],[-.02,.058,0],[.07,.008,0],[-.09,.008,0]]).end();e.ink("#a9ff6a",0,{glow:2.2,vary:0}).tube([[-.22,.02,0],[-.06,.02,0]],.012,6);let i=ne(e);return i.scale.setScalar(n),i}function Qm(n=40,t="#fff1c0"){let e=new Ii({color:t,transparent:!0,opacity:.92,depthWrite:!1,fog:!1}),i=new Li(dh(1,!0).build(),e,n),s=new Zt,r=new Un,o=new dn,a=fe();return i.frustumCulled=!1,i.renderOrder=22,i.count=0,i.visible=!1,{m:i,mat:e,list:[],clear(){this.list=[],i.count=0,i.visible=!1},add(l,c,u,f,h=2.3){i.count>=n||(this.list.push([l,c,u,f]),i.visible=!0,i.setMatrixAt(i.count++,s.compose(fe(l,c,u),r.setFromEuler(o.set(0,0,f)),a.set(h,h,h))),i.instanceMatrix.needsUpdate=!0)},tint(l){e.color.set(l)}}}function t0(){let n=new re,t=10,e=3,i=(r,o)=>.05+.03*qs(r*5+o*3)*br(o*4);n.grid(e,e,t,t,i,{colf:(r,o)=>{let a=Km(r,o);return a<.42?"#f0632c":a<.85?"#f4efe0":a<1.2?"#f0632c":"#2f6fa8"},smooth:!0}),n.ink("#c9b98c",X.cloth);for(let r of[-1,1])for(let o of[-1,1])n.box(.42,.16,.26,{x:r*1.45,z:o*1.45,y:.03,b:.05});let s=ne(n,mn);return s.position.y=on,s}function e0(){let n=document.createElement("canvas");n.width=n.height=512;let t=n.getContext("2d"),e=486;t.translate(12,500);let i=o=>[br(o*Fi/180),-qs(o*Fi/180)];t.fillStyle="rgba(243,239,223,.88)",t.beginPath(),t.arc(0,0,e,0,-Fi/2,!0),t.lineTo(0,-e*.7),t.arc(0,0,e*.7,-Fi/2,0),t.closePath(),t.fill(),t.strokeStyle="#1c2321";for(let o=0;o<=90;o++){let[a,l]=i(o),c=o%10?o%5?.955:.935:.9;t.lineWidth=o%10?2:4,t.beginPath(),t.moveTo(a*e,l*e),t.lineTo(a*e*c,l*e*c),t.stroke()}t.fillStyle="#1c2321",t.font="34px Label,sans-serif",t.textAlign="center",t.textBaseline="middle";for(let o=0;o<=90;o+=15){let[a,l]=i(Xt(o,3,87));t.fillText(o,a*e*.81,l*e*.81)}let s=new $o(n);s.colorSpace=_n,s.anisotropy=4;let r=new ye(new zi(1,1),new Ii({map:s,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,opacity:.92}));return r.geometry.translate(.5-12/512,.5-12/512,0),r.renderOrder=23,r.visible=!1,r}function n0(){let n=new re,t=new ps,e=[22.6,-3.4,1.1],i=[27.2,8.8,-.3],s=l=>{let c=Xt((l+3.4)/12.2);return[yt(e[0],i[0],c)+.5*qs(c*Fi),l,yt(e[2],i[2],c)]};n.ink("#5d4a37",X.bark).tube([s(-3.4),s(-.4),s(2.6),s(5.4),s(7.4),s(8.8)],[.86,.7,.56,.42,.27,.1],12);let r=([l,c,u],f,h)=>{for(let p=0;p<f;p++){let g=B(ka),x=B(-1,1),d=h*Math.cbrt(B()),m=[l+br(g)*d,c+x*h*.6-.15,u+qs(g)*d],_=B(.52,.92);t.card(vi([0,0,4]),m,B(.9,1.5),B(.9,1.4),B(ka),B(-.7,.7),[m[0]-l,m[1]-c+1,m[2]-u],[_*1.02,_*.92,_*.7],.1,.5,.5,B(ka))}},o=(l,c,u,f,h,p=9)=>{let g=s(l),x=[g[0]+br(c)*u,l+f,g[2]+qs(c)*u],d=[yt(g[0],x[0],.5),l+f*.3,yt(g[2],x[2],.5)];n.tube([g,d,x],[h,h*.7,h*.3],7);for(let m=0;m<3;m++){let _=c+B(-.9,.9),y=u*B(.35,.6),v=[x[0]+br(_)*y,x[1]+B(-.1,.8),x[2]+qs(_)*y];n.tube([[yt(d[0],x[0],.5),yt(d[1],x[1],.5),yt(d[2],x[2],.5)],[yt(x[0],v[0],.6),yt(x[1],v[1],.4),yt(x[2],v[2],.6)],v],[h*.42,h*.24,.015],5),p&&r(v,p,.9)}};o(3,.5,2.2,1.3,.22,0),o(4.2,2.8,2.5,1.5,.22,7),o(4.9,1.3,2,1.2,.18,8),o(5.5,-1.1,2.3,1.3,.18,9),o(6.2,3.7,1.9,1.2,.16,9),o(6.8,.5,1.9,1,.14,9),o(7.4,2.2,1.6,.9,.12,8),o(7.8,-.6,1.4,.8,.1,8),o(1.6,-1.6,1.8,.8,.24,0),r(s(8.7),12,.9),n.ink("#4a3a2b",X.bark);for(let l=0;l<13;l++){let c=l/13*ka,u=B(1.1,2.4);n.tube([[22.6,-3.3,1.1],[22.6+br(c)*u*.5-.4,-3.2+B(-.1,.7),1.1+qs(c)*u*.6],[22.6+br(c)*u-.7,-3+B(-.6,1.4),1.1+qs(c)*u]],[.3,.17,.035],6)}n.ink("#6e5136",X.soil??22).ball(.95,10,7,{x:22.4,y:-3.1,z:1.1,sy:.8});let a=new he;return a.add(ne(n),Tm(t)),a.visible=!1,a}var ph={label:"tree",x0:25.7,x1:27.5,top:7.1,bottom:-8};function i0(){let n=new he,t=new he,e=ne(new re().ink("#c8462e",X.metal).at(0,0,0,0,Fi/2).cyl(.11,.11,.05,16,{y:-.025,bottom:!0}).end().ink("#8f9698",X.metal).box(.05,.3,.03,{y:-.26,z:.045}).box(.05,.3,.03,{y:-.26,z:-.045}).box(.06,.05,.12,{y:-.29}));n.add(e,t),t.position.y=-.27;let i=(r,o=0)=>{let a=new re;a.ink("#e8a03a",X.cloth);for(let c of[-1,1])for(let u of[-1,1])a.tube([[0,0,0],[c*.34,-1+o,u*.26]],.012,4);a.at(0,o,0),r(a),a.end();let l=ne(a);return l.visible=!1,t.add(l),l},s={med:i(r=>{r.ink("#e9e6da").box(.72,.46,.54,{y:-1.48,b:.04}).ink("#d7352a").box(.08,.24,.01,{y:-1.37,z:.272}).box(.24,.08,.01,{y:-1.29,z:.272}).ink("#9aa3a6").box(.74,.03,.56,{y:-1.12})},.45),sand:i(r=>{r.ink("#c9b98c",X.cloth);for(let o=0;o<4;o++)r.box(.66,.17,.44,{y:-1.72+o*.165,b:.06,x:o%2*.04-.02})}),rice:i(r=>{r.ink("#efe9d6",X.cloth).box(.78,.3,.5,{y:-1.62,b:.1}).box(.74,.28,.48,{y:-1.34,b:.1}).ink("#c23a2c").box(.3,.16,.01,{y:-1.55,z:.252}).ink("#2f6fa3").box(.4,.32,.3,{y:-1.06,b:.02}).ink("#e8b53a").box(.32,.06,.31,{y:-.9})},.45)};return{g:n,sw:t,kit:s,load(r){for(let o in s)s[o].visible=o===r},at(r,o,a=0){n.position.set(r,o,0),t.rotation.z=a,e.rotation.z=0}}}function s0(){let n=new re,t=.01,e=.3;return n.ink("#c9a877",X.cloth,{vary:.02}).at(0,0,0,0,-Fi/2).prism([[0,0],[e,e],[0,e]],t).end().ink("#8f744c").at(0,.004,0,0,-Fi/2).prism([[.03,.075],[.225,.27],[.03,.27]],.003).end(),ne(n,mn,{cast:!1})}var Cf=()=>ne(new re().ink("#22282a").box(.06,.15,.035,{y:-.09,b:.01}).cyl(.006,.004,.15,5,{y:.06,x:.018}).ink("#f0b13a",0,{glow:.6}).box(.03,.02,.004,{y:0,z:.019})),r0=()=>ne(new re().ink("#d9562a").cyl(.15,.15,.03,16,{bottom:!0}).cyl(.15,.15,.03,16,{y:.16,bottom:!0}).ink("#e9f0d0",X.scroll).cyl(.11,.11,.13,16,{y:.03}));var gs=document.querySelector("#ink"),Bt=gs?.getContext("2d"),mh=new U,Oa=1,ct={ink:"#1c2321",pap:"#f3efdf",org:"#f0632c",yel:"#f2c230",grn:"#3d8f6a",blu:"#2f7fb8",red:"#d5362a"},it={draw:null,k:1},Lt=(n,t,e=0)=>(mh.set(n,t,e).project(et.cam),[(mh.x*.5+.5)*innerWidth,(.5-mh.y*.5)*innerHeight,mh.z]);function o0(){if(!Bt)return;if(!it.draw){it.on&&(Bt.setTransform(1,0,0,1,0,0),Bt.clearRect(0,0,gs.width,gs.height),it.on=!1,gs.hidden=!0);return}Oa=Math.min(2,devicePixelRatio||1);let n=Math.round(innerWidth*Oa),t=Math.round(innerHeight*Oa);(gs.width!==n||gs.height!==t)&&(gs.width=n,gs.height=t),gs.hidden=!1,it.on=!0,Bt.setTransform(Oa,0,0,Oa,0,0),Bt.clearRect(0,0,innerWidth,innerHeight),Bt.lineCap="round",Bt.lineJoin="round",it.k=Xt(innerHeight/900,1,1.5)*(innerWidth<760?.84:1),it.draw()}var yo=()=>Bt;function Me(n,t,e=ct.pap,i=3,{dash:s,halo:r="rgba(16,20,18,.55)"}={}){for(let[o,a]of r?[[r,i+3],[e,i]]:[[e,i]])Bt.strokeStyle=o,Bt.lineWidth=a*it.k,Bt.setLineDash(s?s.map(l=>l*it.k):[]),Bt.beginPath(),Bt.moveTo(n[0],n[1]),Bt.lineTo(t[0],t[1]),Bt.stroke();Bt.setLineDash([])}function gh(n,t=ct.pap,e=3,{dash:i,halo:s="rgba(16,20,18,.5)"}={}){if(!(n.length<2)){for(let[r,o]of s?[[s,e+3],[t,e]]:[[t,e]])Bt.strokeStyle=r,Bt.lineWidth=o*it.k,Bt.setLineDash(i?i.map(a=>a*it.k):[]),Bt.beginPath(),n.forEach((a,l)=>l?Bt.lineTo(a[0],a[1]):Bt.moveTo(a[0],a[1])),Bt.stroke();Bt.setLineDash([])}}function Ze(n,t=7,e=ct.org,i=ct.pap){Bt.beginPath(),Bt.arc(n[0],n[1],t*it.k,0,7),Bt.fillStyle=e,Bt.fill(),i&&(Bt.lineWidth=2.5*it.k,Bt.strokeStyle=i,Bt.stroke())}function xh(n,t,e=ct.org,i=6,s=17){let r=Math.hypot(t[0]-n[0],t[1]-n[1]);if(r<3)return;let o=it.k,a=Math.min(s*o,r*.6),l=[(t[0]-n[0])/r,(t[1]-n[1])/r],c=[t[0]-l[0]*a*.8,t[1]-l[1]*a*.8];Me(n,c,e,i),Bt.beginPath(),Bt.moveTo(t[0],t[1]),Bt.lineTo(t[0]-l[0]*a-l[1]*a*.62,t[1]-l[1]*a+l[0]*a*.62),Bt.lineTo(t[0]-l[0]*a+l[1]*a*.62,t[1]-l[1]*a-l[0]*a*.62),Bt.closePath(),Bt.lineWidth=3,Bt.strokeStyle="rgba(16,20,18,.55)",Bt.stroke(),Bt.fillStyle=e,Bt.fill()}function Ae(n,t,{size:e=21,col:i=ct.ink,bg:s=ct.pap,ax:r=.5,ay:o=.5,pad:a=9,font:l="Label",bar:c}={}){let u=e*it.k;Bt.font=`${u}px ${l},"Microsoft JhengHei",sans-serif`;let f=Bt.measureText(n).width+a*2*it.k,h=u*1.5,p=t[0]-f*r,g=t[1]-h*o;return p=Xt(p,4,Math.max(4,innerWidth-f-4)),s&&(Bt.fillStyle=s,Bt.beginPath(),Bt.roundRect(p,g,f,h,3*it.k),Bt.fill(),c&&(Bt.fillStyle=c,Bt.fillRect(p,g,5*it.k,h))),Bt.fillStyle=i,Bt.textBaseline="middle",Bt.textAlign="left",Bt.fillText(n,p+a*it.k,g+h*.53),{x:p,y:g,w:f,h}}var{sin:Pf,cos:If,PI:Lf,hypot:cT,min:_h,max:bo}=Math,P={t:0,deg:45,draw:0};function u0(){um(document.querySelector("#cv"));let n=P.W=Om(),t=P.S=et.S=n.S,e=t.scene;et.look.bloom=.42,et.look.fadeCol.set("#10150f"),P.rig=new nh(et.cam),P.live=new he,e.add(P.live),P.p={s:Xs({skin:"#b3754c",hair:"#17130f",robe:"#3f5a4a",pants:"#3a3f46",boots:"#4a3a2a",vest:null,s:1,towel:"#d8d2c0"}),x:Xs({skin:"#c08a60",hair:"#8f8a82",robe:"#a2496a",pants:"#4a4453",sleeve:!0,bun:!0,female:!0,old:.55,s:.93,boots:"#5f7f96"}),z:Xs({skin:"#cf9a70",hair:"#17130f",robe:"#d9622a",pants:"#2f3a4a",sleeve:!0,vest:"#e8a02c",tape:!0,hard:"#f0ede2",boots:"#22262a"}),k1:Xs({skin:"#b9805a",hair:"#1a1512",robe:"#d9622a",pants:"#2f3a4a",sleeve:!0,hard:"#d5362a",boots:"#22262a",lite:!0}),k2:Xs({skin:"#d9a883",hair:"#1a1512",robe:"#d9622a",pants:"#2f3a4a",sleeve:!0,vest:"#e8a02c",tape:!0,hard:"#f0ede2",boots:"#22262a",lite:!0,s:.96}),v1:Xs({skin:"#b27650",hair:"#17130f",robe:"#d8b04a",pants:"#51603f",child:!0,s:.68,lite:!0}),v2:Xs({skin:"#a56c48",hair:"#3a322a",robe:"#5b7487",pants:"#3f3a34",sleeve:!0,cap:"#7a3a2a",lite:!0})};for(let o of Object.values(P.p))P.live.add(o.g);P.bow=jm(),P.p.s.arms[1].hand.add(P.bow),P.radio=Cf(),P.p.z.arms[0].hand.add(P.radio),P.radio2=Cf(),P.p.x.arms[0].hand.add(P.radio2),P.radio2.visible=!1,P.radio.position.set(0,-.03,.03),P.radio2.position.set(0,-.03,.03);let i=o=>{let a=dh(1.35),l=Qm(44,o),c=new _o(44,{rad:.006,col:"#e9ffd0",px:1.7,glow:.7});return a.visible=!1,P.live.add(a,l.m,c.m),{a,h:l,th:c}};P.slot=[i("#ffe9b0"),i("#9fdcff")],P.tarp=t0(),P.tarp.position.x=qn,P.prot=e0(),P.snag=n0(),P.post=eb(),P.spool=r0(),P.spool.position.set(.75,jt(.75,.55),.55),P.live.add(P.tarp,P.prot,P.snag,P.post,P.spool),P.rope=new _o(60,{rad:.03,col:"#e8e0c8",px:2.2}),P.back=new _o(60,{rad:.012,col:"#e8a03a",px:1.4}),P.car=i0(),P.car.g.visible=!1,P.tri=ib(),P.card=s0(),P.card.visible=!1,P.live.add(P.rope.m,P.back.m,P.car.g,P.tri,P.card);let s=Xm();s.position.set(44.6,on+.02,9.5),s.rotation.y=1.15,P.live.add(s);let r=sb();return r.position.set(43.6,on+.02,-6.5),r.rotation.y=-2.5,P.live.add(r),P.stake=nb(),P.live.add(P.stake),et.speak=o=>{for(let[a,l]of Object.entries(P.p))l.talking=a===o},t.pre=()=>{if(P.card.visible){let o=et.cam,a=.7071;P.card.position.set(o.position.x+a*.4,o.position.y-.155,o.position.z-a*.4)}},t.tries=[()=>(P.car.g.visible=P.snag.visible=P.prot.visible=!0,()=>{P.car.g.visible=P.snag.visible=P.prot.visible=!1})],yh(),qi(16.2),P}var eb=()=>ne(new re().at(He[0],jt(...He)-.3,He[1],0,.02,-.05).ink("#a19b8f",X.conc).cyl(.16,.11,8,10).ink("#e4c02d").cyl(.166,.16,1.2,10,{y:1}).ink("#24211d").cyl(.168,.166,.2,10,{y:1.2}).cyl(.166,.164,.2,10,{y:1.6}).cyl(.165,.162,.2,10,{y:2}).ink("#6e6a62").box(1.5,.1,.1,{y:7.3}).ink("#d5362a",X.cloth).box(.42,.16,.36,{y:2.6}).box(.05,.7,.3,{y:1.95,x:.2})),nb=()=>{let n=ne(new re().ink("#d9562a").cyl(.03,.02,.9,7).ink("#f4efe0",X.cloth).poly([[.02,.88,0],[.42,.74,0],[.02,.6,0]]).poly([[.02,.6,0],[.42,.74,0],[.02,.88,0]]),mn);return n.visible=!1,n.position.set(0,jt(0,He[1]),He[1]),n};function ib(){let n=new re;for(let[e,i,s]of[[gn,jt(gn[0],0),-1],[yi,on,1]])for(let[r,o]of[[-.9,.95],[-.9,-.95],[1.25,0]])n.ink("#8d6b42",X.bark).tube([[e[0]-s*r*.9,i-.15,o*1.1],[e[0],e[1]+.12,0],[e[0]+s*r*.1,e[1]+.42,-o*.12]],[.085,.075,.065],7);for(let e of[gn,yi])n.ink("#e8a03a",X.cloth).tube(Array.from({length:22},(i,s)=>[e[0]+If(s*.9)*.13,e[1]+.02+s*.01,Pf(s*.9)*.13]),.016,5);let t=ne(n);return t.visible=!1,t}function sb(){let n=new re,t=e=>e.ink("#1b1b1c").at(0,0,0,0,Lf/2).cyl(.36,.36,.24,18,{y:-.12,bottom:!0}).ink("#b9bec0",X.metal).cyl(.2,.18,.02,14,{y:.12}).cyl(.18,.2,.02,14,{y:-.14,bottom:!0}).end();for(let e of[1.5,-1.4])for(let i of[-.78,.78])n.in([e,.36,i],t);return n.ink("#c8301f",0,{vary:.01}).box(4.6,.62,1.76,{y:.48,b:.06}).prism([[-.15,1.08],[1.15,1.08],[.8,1.78],[-.1,1.8]],1.66).box(1.5,.34,1.72,{x:-1.5,y:1.08}),n.ink("#f0ede2").box(4.62,.12,1.78,{y:.78}).ink("#1a242c",X.metal).prism([[0,1.16],[1,1.16],[.74,1.7],[.02,1.7]],1.68).prism([[1.12,1.12],[1.17,1.12],[.84,1.75],[.79,1.75]],1.5),n.ink("#2a6fd0",0,{glow:1.1}).box(.3,.12,.5,{x:.3,y:1.82,z:.35}).ink("#e02a1c",0,{glow:1.1}).box(.3,.12,.5,{x:.3,y:1.82,z:-.35}).ink("#22262a").box(.14,.2,1.7,{x:2.32,y:.42}).ink("#fff6d8",0,{glow:.4}).box(.05,.16,.3,{x:2.31,y:.74,z:.6}).box(.05,.16,.3,{x:2.31,y:.74,z:-.6}).ink("#d9b25a",X.cloth).tube(Array.from({length:40},(e,i)=>[-1.6+If(i*.6)*.32,1.5+(i/10|0)*.06,Pf(i*.6)*.32]),.035,5),ne(n,mn)}function yh(){let n=P.p;for(let e of Object.values(n))e.act="idle",e.mood="calm",e.look=e.lookY=null,e.sp=0,e.armsBusy=e.noTalkArms=!1,e.g.visible=!0,e.el=e.dr=0,e.hard=0;let t=(e,i,s,r)=>e.place(i,s,r,jt(i,s)+.02);t(n.s,0,0,.15),t(n.x,-2.5,1.7,1.2),t(n.z,38.6,2.4,-1.35),t(n.k1,37.2,-2.3,-1.2),t(n.k2,40.6,-1.2,-1.7),t(n.v2,-5.6,-1.6,1.3),t(n.v1,-4.7,2.5,1.35),n.s.act="bowdown",n.z.act="radio",P.bow.set(0,!1),P.radio2.visible=!1}var nn=(n,t,e=0)=>[n,t+ri,e];function Mr(n){let t=P.slot[n.slot||0],e=n.z||0,i=n.ox||0,s=(u,f)=>nn(u+i,f,e),r=!!n.thread,o={s:t,z:e,t:0,broke:0,rate:n.rate||1,hide:0};t.h.clear(),t.a.visible=!0,t.th.show(r);let a=n.on||{},l=o.S=Phys.shot({v:n.v||20,deg:n.deg,g:n.g||9.8,air:n.air||0,y0:n.y0||0,world:{solids:P.snag.visible?[ph]:[],land:0,bank:25.2-i,waterY:Sn-ri+.1},on:(u,f)=>{u==="flash"&&(o.hide||(t.h.add(...s(f.x,f.y),n.level?0:f.a),n.mute||Tt.flash?.())),a[u]?.(f)}});n.bare||t.h.add(...s(0,n.y0||0),n.deg*Lf/180),n.pauseAt&&(l.pauseAt=n.pauseAt),o.draw=()=>{let u=s(l.x,bo(l.y,l.end?.kind==="land"?.05:-99)),f=n.bare||n.free?1:Xt(l.t/.12);t.a.position.set(yt(.55,u[0],f),yt(1.45,u[1],f),e),t.a.rotation.z=l.end?.kind==="land"||n.level?0:l.a,r&&c()};let c=()=>{let u=l.path,f=u.length-1,h=l.t+o.t,p=t.a.position;t.th.set(g=>{let x=_h(f,Math.floor(g*f)),d=u[x],m=bo(0,h-d.t),_=m<.5?4*m*m:1+(m-.5)*(o.broke?5:2.6),y=yt(1.2,p.y,g)-(o.broke?9:2.1)*4*g*(1-g);return[yt(.5,d.x,Xt(d.x/.8)),bo(d.y+ri-_,y,o.broke?Sn-.5:-99)*(g>.985&&!o.broke?0:1)+(g>.985&&!o.broke?p.y:0),e+(o.broke?_h(3,o.broke*1.4)*4*g*(1-g):0)]})};return o.tick=u=>{o.stop?o.t+=0:(l.step(u*o.rate),l.done&&(o.t+=u)),o.broke&&(o.broke+=u),o.hide&&l.x>o.hide&&(t.a.visible=!1),o.draw()},o.done=new Promise(u=>{let f=xn(h=>{o.tick(h),l.done&&!o._r&&(o._r=1,u(l.end)),o._r&&(o.t>3.5||!r)&&f()})}),o.draw(),o}var Yi=()=>{for(let n of P.slot)n.a.visible=!1,n.h.clear(),n.th.show(!1)},wi=n=>{P.deg=n,P.p.s.el=n*Lf/180},a0=n=>fe(...n),an=(n,t,e=45,i=0,s={})=>{P.lift=s.lift||1,i||(et.lift=P.lift);let r={p:a0(n),l:a0(t),f:e,k:6,...s},o=P.rig.shot(()=>r,i||.001);return i||P.rig.cut(),o},pe=()=>innerWidth/innerHeight<.8,f0={side:()=>pe()?[[17.4,15,66],[17.4,1.5,0],62,{keep:1,maxf:84,lift:bi.h>17.5?1.9:1.1}]:[[17.6,8.4,40],[17.6,6.7,0],46,{lift:bi.h>17.5?1.85:1.1}],high:()=>pe()?[[18.5,17,60],[18.5,5,0],64,{keep:1,maxf:86}]:[[11.8,9.5,43],[11.8,7.4,0],46],aim:()=>pe()?[[1.7,2.3,9.2],[1.35,1.9,0],42,{lift:bi.h>17.5?1.5:bi.h<8?1.6:1.1}]:[[1.9,2.3,7.4],[.9,2.2,0],42,{lift:bi.h>17.5?1.5:bi.h<8?1.6:1.1}],aim2:()=>pe()?f0.aim():[[1.5,2.3,7.8],[-.9,2,0],42,{lift:1.1}],far:()=>[[33.2,2.7,6.4],[38.9,2.55,.2],40],near:()=>[[3.4,2.1,4.6],[-1.6,1.35,.5],42,{lift:bi.h<8?2:bi.h>17.5?2.5:1.12}],tarp:()=>[[30.5,4.4,9],[35,1.9,0],40]},Bn=(n,t=0)=>{let[e,i,s,r]=f0[n]();return an(e,i,s,t,r)},Pe=(n,t=0)=>P.S.focus.set(n,0,t),qi=n=>{Bm(P.S,n)},d0=(n,t)=>{if(!t)return qi(n),Promise.resolve();let e=bi.h,i=((n-e)%24+24)%24;return vn(t,s=>qi(e+i*s),s=>s)},Df=0,vh=1,Rf=1.6,Ge=(n,t=.5)=>(Df=n,Rf=1/bo(.01,t),new Promise(e=>{let i=0,s=xn(r=>{i+=r,i>=t&&(s(),e())})})),bh=n=>{Df=vh=n},Ys=(n,t)=>{let e=(t-gn[0])/(yi[0]-gn[0]);return gn[1]-n*4*e*(1-e)},Mh=(n,t)=>{let e=Ys(n,t),i=(t-gn[0])/(yi[0]-gn[0]),s=.1*n;return P.rope.set(r=>{let o=yt(gn[0],yi[0],r),a=r<i?r/bo(.001,i):(1-r)/bo(.001,1-i);return[o,yt(gn[1],e,a)-s*4*a*(1-a)*(r<i?i:1-i),0]}),e},l0=0,c0=0,h0=0;function Sh(n){let t=P.t+=n;et.lift=Fn(et.lift||1,P.lift||1,3,n),lt.time.value=t,qm(n),P.W.drift.tick(n);for(let e of Object.values(P.p))e.g.visible&&e.tick(n);P.p.s.act==="archer"&&P.bow.set(P.p.s.dr,P.nocked),P.hook?.(n);{let e=et.cam.position;((l0=(l0+1)%12)===0||Math.abs(e.x-c0)+Math.abs(e.z-h0)>5)&&Em(c0=e.x,h0=e.z,190)}P.S.update(n,t),vh+=Xt(Df-vh,-n*Rf,n*Rf),et.look.fade=vh,P.rig.tick(n),Ma(P.S),et.mute||o0()}function p0(){let n=bi.h,t=et.R.domElement;qi(9.6);let e=et.mute,i=et.look.fade;et.mute=!1,et.look.fade=0;for(let s of["s","x","z"]){let r=P.p[s],o=r.act;r.act="idle",et.lift=1.15;for(let p=0;p<30;p++)r.tick(.05);P.S.focus.set(r.x,0,r.z),qi(9.6),P.live.updateMatrixWorld(!0);let a=r.yaw+.3,l=Pf(a),c=If(a),u=r.g.position.y+1.6*r.o.s;et.cam.position.set(r.x+l*1.35,u+.02,r.z+c*1.35),et.cam.up.set(0,1,0),et.cam.lookAt(r.x,u-.03,r.z);{let p=_h(t.width,t.height);et.cam.fov=Math.atan(Math.tan(.2094)*t.height/p)*114.592}et.cam.updateProjectionMatrix(),Ma(P.S);let f=_h(t.width,t.height),h=document.createElement("canvas");h.width=h.height=200,h.getContext("2d").drawImage(t,(t.width-f)/2,(t.height-f)/2,f,f,0,0,200,200),wf[s]=h,r.act=o}et.mute=e,et.look.fade=i,et.lift=1,qi(n)}var{PI:So,abs:Ai,sin:Ba,cos:m0,round:Uf,min:wh,max:rb}=Math,Ti=n=>n.toFixed(1),pt={},Nf=()=>{for(let n in pt)n!=="faces"&&delete pt[n];Object.assign(pt,{log:[],first:null,shots:0,swing:0})},$e=j.say;function Th(n,t,e,{keys:i=[["ArrowLeft","a"],["ArrowRight","d"]]}={}){let s=Mt("#pad"),r=Mt("#p-l"),o=Mt("#p-r");r.textContent=n,o.textContent=t,s.hidden=!1;let a=0,l=(f,h)=>{f.onpointerdown=p=>{a=h,f.classList.add("dn");try{f.setPointerCapture(p.pointerId)}catch{}},f.onpointerup=f.onpointercancel=f.onlostpointercapture=()=>{a===h&&(a=0),f.classList.remove("dn")},f.oncontextmenu=p=>p.preventDefault()};l(r,-1),l(o,1);let c=0,u=xn(f=>{let h=a||(fs(...i[1])?1:0)-(fs(...i[0])?1:0);c=h?c+f:0,e(h,f,c)});return()=>{u(),s.hidden=!0,r.onpointerdown=o.onpointerdown=null}}var ai=n=>{yh(),Yi();for(let t of P.slot)t.h.tint(t===P.slot[1]?"#a9dcff":"#fff1c0");Ln("#big",!1),it.draw=null,P.hook=null,P.snag.visible=!!n.snag,P.tri.visible=!!n.tri,P.car.g.visible=!1,P.rope.show(!1),P.back.show(!1),P.card.visible=!1,P.stake.visible=!1,P.prot.visible=!1,P.spool.visible=n.spool!==!1,P.tarp.visible=n.tarp!==!1,P.tarp.position.x=n.tarpX||qn,P.W.mist.set(n.mist||0),P.W.win.set(n.win||0),P.W.drift.clear(),qi(n.h),Tt.amb(n.sea??.5,n.wind??.2)},g0=(n,t,e,i)=>new Promise(s=>{let r=hn("p","hint",`<span>${oe(n)}</span>`),o=t.map((a,l)=>Jm(a,()=>{l===e?(Tt.good(),Af(),s()):(Tt.bad(),o[l].disabled=!0,o[l].classList.add("no"),r.firstChild.textContent=i[l]||i)}));Af(r,...o)});async function x0(){ai({h:12.9,tarp:!1,spool:!1}),Pe(-1,1),Bn("near"),await Ge(0,.8),await Tn([$e.a1]),an([31,3.2,8.5],[40,2.5,-1],46,1.8),Pe(39,0),P.p.z.act="radio",await Te(1.5),await Tn([$e.a2]),Bn("near",1.6),Pe(-1,1),P.p.s.act="point",P.p.s.look=So/2,await Te(1.2),await Tn([$e.a3,$e.a4]),await Ge(1,.35),P.p.s.g.visible=!1,P.stake.visible=!0,P.card.visible=!0;let n=He[1],t=0,e=0,i=!1,s=1.62,r=()=>{let g=jt(0,n)+s+Ba(e)*.022;return{p:fe(0,g,n),l:fe(.7071,g-(pe()?.02:.05),n-.7071),f:47,k:30,keep:.62}};P.rig.shot(r,.001),P.rig.cut(),Pe(8,-2),de("walk"),await Ge(0,.5);let o=()=>n-He[1]-Ni,a=()=>Uf((n-He[1])/xf);it.draw=()=>{let p=n-Ni,g=jt(Ni,Xt(p,-40,20))+.05,x=Lt(et.cam.position.x+.2828+.3,et.cam.position.y-.14,et.cam.position.z-.2828-.3),d=Lt(Ni-.4,g,p+.4),m=Ai(o())<.36;if(Me(x,d,m?"#8df07a":ct.yel,5),d[2]<1){let y=Lt(Ni,g+3.4,p);Me(d,y,m?"#8df07a":ct.yel,4,{dash:[9,9]}),Ze(d,7,m?"#8df07a":ct.yel)}let _=Lt(He[0],jt(...He)+2.6,He[1]);_[2]<1&&_[0]>-50&&_[0]<innerWidth+50&&Ae(j.tag.pole,[_[0],_[1]-46],{bar:ct.red,ax:ke()?0:.5}),ob(n)};let l=Th(j.btn.back,j.btn.down,(p,g)=>{if(i)return;let x=window.__auto?Xt(-o()*2,-1,1):p;t=Fn(t,x*4.4,8,g);let d=a();n=Xt(n+t*g,He[1],He[1]+38),e+=Ai(t)*g*3.2,a()!==d&&Tt.step(),Mt("#p-v").textContent=ge(j.tag.steps,{n:a()})});for(Mt("#p-v").textContent=ge(j.tag.steps,{n:0});await $n(j.btn.mark),!(Ai(o())<.8);)On(o()<0?j.big.short:j.big.over,1.6),Tt.bad();i=!0,l(),n=He[1]+Ni,Tt.good(),await Te(.5),de("triangle"),P.card.visible=!1,it.draw=null,await an(pe()?[13,84,3.4]:[5.4,54,9.4],pe()?[13,0,3.5]:[5.4,0,9.3],pe()?50:44,1.8,{up:fe(0,0,-1),keep:1});let c=0,u=[0,jt(0,He[1])+.3,He[1]],f=[0,jt(0,n)+.3,n],h=[He[0],on+.3,He[1]];it.draw=()=>{let p=Lt(...u),g=Lt(...f),x=Lt(...h),d=37;Me(g,x,ct.yel,3,{dash:[10,9]}),Me(p,[yt(p[0],g[0],wh(1,c*2)),yt(p[1],g[1],wh(1,c*2))],ct.org,8),c>.5&&Me(p,[yt(p[0],x[0],c*2-1),yt(p[1],x[1],c*2-1)],"#8df07a",8),Ze(p,8),Ze(g,8),Ze(x,8,ct.red),Ae(ge(j.tag.walked,{n:Uf(Ni/xf)}),[(p[0]+g[0])/2,(p[1]+g[1])/2],{ax:ke()?-.05:1.06,bar:ct.org}),Ae("45°",[g[0]+40*it.k,g[1]-46*it.k],{size:24}),c>.75&&Ae(pt.wide?j.big.wide:j.tag.wide,[(p[0]+x[0])/2,p[1]],{ay:pt.wide?1.35:1.5,bar:"#8df07a",size:pt.wide?34:22,font:pt.wide?"Title":"Label"})},await vn(1.6,p=>{c=p}),await g0(j.ask.wide.q,j.ask.wide.pick,1,j.ask.wide.no),pt.wide=Ni,await $n(j.btn.next),it.draw=null,de(null),await Ge(1,.4),P.stake.visible=!1,yh(),an([32,3.1,7.5],[38.4,2.3,.4],42),Pe(37,0),P.tarp.visible=!0,await Ge(0,.4),P.p.k1.act="talk",await Tn([$e.a5]),await Ge(1,.4)}function ob(n){let t=yo(),e=it.k,i=(ke()?196:256)*e,s=i,r=ke()?10:innerWidth-i-18,o=ke()?innerHeight*.31:innerHeight-s-22,a=s/34;t.fillStyle=ct.pap,t.beginPath(),t.roundRect(r,o,i,s,4),t.fill(),t.save(),t.beginPath(),t.rect(r+5,o+5,i-10,s-10),t.clip();let l=g=>r+34*e+g*a,c=g=>o+22*e+(g-He[1])*a;t.fillStyle="#b99a6b",t.fillRect(l(2.2),o,23*a,s);let u=[l(0),c(He[1])],f=[l(0),c(n)],h=[l(He[0]),c(He[1])],p=[l(Ni),c(n-Ni)];Me(f,p,ct.yel,3,{halo:"rgba(28,35,33,.75)"}),Me(u,f,ct.org,5,{halo:null}),Ze(u,5,ct.org,ct.ink),Ze(h,6,ct.red,ct.ink),Ze(f,6,ct.ink,ct.pap),t.restore(),Ae(j.tag.plan,[r+i/2,o+s],{size:16,ay:1.15,bg:null})}var Mo=-4.2,vs=-1.7;function xs(n,{k:t=1,num:e=!0,hx:i,hy:s}={}){let r=[ct.org,"#58b8ee"],o=(l,c)=>Lt(...nn(l,c));Me(Lt(0,vs),Lt(43,vs),ct.pap,2),Me(Lt(Mo,ri),Lt(Mo,13.4),ct.pap,2);let a=new Set;n.forEach((l,c)=>{let[u,f]=[l.x,l.y],h=o(u,f),p=Lt(u,vs),g=Lt(Mo,f+ri);if(t>0&&(Me(h,[yt(h[0],p[0],t),yt(h[1],p[1],t)],"rgba(255,190,140,.75)",1.6,{dash:[5,7],halo:null}),Me(h,[yt(h[0],g[0],t),yt(h[1],g[1],t)],"rgba(150,215,255,.75)",1.6,{dash:[5,7],halo:null})),t>=1&&(Ze(p,5,r[0]),Ze(g,5,r[1]),c&&e)){let x=n[c-1],d=Lt(x.x,vs),m=(p[0]+d[0])/2;(Ai(p[0]-d[0])>(ke()?26:38)*it.k||c%2)&&Ae(Ti(u-x.x),[m,p[1]+21*it.k],{size:ke()?14:17,bg:ct.org,col:"#fff",pad:ke()?3:5});let _=Lt(Mo,x.y+ri),y=f-x.y,v=(g[1]+_[1])/2,b=y>=0?-1:1;Ai(g[1]-_[1])>17*it.k&&Ae((y>0?"+":"−")+Ti(Ai(y)),[g[0]+b*(ke()?25:32)*it.k,v],{size:ke()?14:16,bg:"#2374a6",col:"#fff",pad:ke()?3:5})}})}var v0=async()=>{P.p.s.act="archer",P.nocked=!0,P.p.s.dr=0,P.prot.visible=!0,P.prot.position.set(.55,1.42,-.25),P.prot.scale.setScalar(pe()?1.5:1.75)};async function Ah(n=j.btn.draw){let t=Fa(n),e=0;await new Promise(i=>{let s=!1,r=xn(o=>{let a=t.on()||window.__auto;if(a)e=wh(1,e+o/.75),s||Tt.creak();else if(s&&e>=.97){r(),i();return}else e=rb(0,e-o*3);if(window.__auto&&e>=.97){r(),i();return}s=a,P.p.s.dr=e,t.text(e>=.97?j.btn.loose:a?j.btn.pulling:n)})}),t.off(),Tt.loose(),P.nocked=!1,P.p.s.dr=0}function ab(n,t){let e={...n},i=()=>{let o=Ta(fe(0,0,1),fe());return o&&(e.x=Xt(o.x,...t.x),e.y=Xt(o.y-ri,...t.y),e.moved=!0),!0},s=Sa({down:i,drag:i}),r=xn(o=>{let a=(fs("ArrowRight","d")?1:0)-(fs("ArrowLeft","a")?1:0),l=(fs("ArrowUp","w")?1:0)-(fs("ArrowDown","s")?1:0);(a||l)&&(e.x=Xt(e.x+a*o*2.6,...t.x),e.y=Xt(e.y+l*o*2.6,...t.y),e.moved=!0)});return{p:e,end(){r(),wa(s)}}}async function _0(){ai({h:18.15,sea:.45,wind:.15}),Pe(2,0),Bn("near"),P.p.z.act="phone",await Ge(0,.8),await Tn([$e.b1,$e.b2]),await v0(),wi(45),Bn("aim",1.4),de("draw"),await Te(1),it.draw=()=>Eh(45),await Ah(),P.prot.visible=!1,it.draw=null,Bn("side",.9);let n=20,t=So/4,e=a=>({x:n*m0(t)*a,y:n*Ba(t)*a-4.9*a*a}),i=Mr({deg:45,pauseAt:.75});await new Promise(a=>{let l=xn(()=>{i.S.t>=.749&&(l(),a())})}),i.stop=!0,Tt.shutter(),await Te(.35);let s=0,r=()=>i.S.strobes;it.draw=()=>xs(r(),{k:s}),await vn(.9,a=>{s=a}),pt.place=[];for(let[a,l]of[[0,1],[1,2.25]]){a&&(i.stop=!1,it.draw=()=>xs(r()),i.S.pauseAt=2,await new Promise(_=>{let y=xn(()=>{i.S.t>=1.999&&(y(),_())})}),i.stop=!0,Tt.shutter()),de(a?"next2":"next");let c=r().at(-1),u=e(l),f=ab({x:c.x+1.6,y:c.y+(a?.2:.4)},{x:[c.x+.2,c.x+7],y:[c.y-5,c.y+5]}),h=pt.pt=f.p;window.__auto&&Object.assign(h,{x:u.x+.1,y:u.y-.1}),it.draw=()=>{xs(r());let _=Lt(...nn(h.x,h.y)),y=Lt(h.x,vs),v=Lt(Mo,h.y+ri),b=Lt(c.x,vs),S=Lt(Mo,c.y+ri),E=1+.12*Ba(P.t*5);Me(_,y,ct.org,2,{dash:[6,6]}),Me(_,v,"#58b8ee",2,{dash:[6,6]});let C=yo();C.lineWidth=4*it.k,C.strokeStyle="#fff",C.beginPath(),C.arc(_[0],_[1],19*it.k*E,0,7),C.stroke(),Ze(_,7,"#fff",ct.ink),Ae(ge(j.tag.fwd,{d:Ti(h.x-c.x)}),[(b[0]+y[0])/2,y[1]+24*it.k],{size:20,bg:ct.org,col:"#fff"});let M=h.y-c.y;Ae(ge(M>=0?j.tag.up:j.tag.dn,{d:Ti(Ai(M))}),[v[0]+12,(S[1]+v[1])/2-(M>=0?0:-6)],{size:20,bg:"#2374a6",col:"#fff",ax:0})},await $n(j.btn.here),f.end();let p=h.x-u.x,g=h.y-u.y;pt.place.push([p,g]);let x=Ai(p)<.7,d=Ai(g)<.65;x&&d?Tt.good():Tt.bad();let m={x:h.x,y:h.y};it.draw=()=>{xs([...r(),u]);let _=Lt(...nn(m.x,m.y)),y=Lt(...nn(u.x,u.y));Me(_,y,"#fff",2,{dash:[4,5]}),Ze(_,8,x&&d?ct.grn:ct.red,"#fff"),Ze(y,11,ct.yel,ct.ink)},On(x&&d?j.big.near:x?j.big.offY:d?j.big.offX:j.big.offXY,2.2),await Te(2.2)}de("pattern"),i.stop=!1,it.draw=()=>xs(r()),await i.done,Tt.thud(),await Te(1),pt.log.push({a:45,x:i.S.end.x,ok:1});let o=0;it.draw=()=>{xs(r());let a=Lt(...nn(i.S.end.x,0));Ze(a,8,ct.red),Ae(ge(j.tag.at,{x:Ti(i.S.end.x)}),[a[0],a[1]-34*it.k],{bar:ct.red})},await $n(j.btn.seen),await g0(j.ask.why2.q,j.ask.why2.pick,0,j.ask.why2.no),await Tn([$e.b3]),await Ge(1,.5)}var Eh=n=>{let t=n*So/180,e=[.6,1.45],i=s=>Lt(e[0]+m0(t)*s,e[1]+Ba(t)*s,0);Me(i(.7),i(pe()?2.1:2.6),ct.org,4,{dash:[12,9]}),Ae(Uf(n)+"°",i(pe()?2.25:2.95),{size:34,font:"Title",bar:ct.org})};async function y0(){ai({h:6.55,mist:1,sea:.5,wind:.1,tarpX:41}),P.slot[0].h.tint("#e0601f"),Pe(2,0),Bn("near"),await Ge(0,.9),await Tn([$e.c1,$e.c2]);let n=[29,34,25];pt.miss=0;for(let t=0;;t++){let e=n[wh(t,2)],i=40*Ba(e*So/180)/9.8,s=Phys.range(20,e,9.8);await v0(),wi(e),Bn("aim",t?1:1.3),Pe(2,0),de(t?"fog2":"fog",{a:e}),await Te(.9),it.draw=()=>Eh(e),await Ah(),P.prot.visible=!1,it.draw=null,Bn("side",.9),Pe(14,0);let r=Mr({deg:e,pauseAt:i/2,hide:0});await new Promise(y=>{let v=xn(()=>{r.S.t>=i/2-.001&&(v(),y())})}),r.stop=!0,Tt.shutter();let o=[...r.S.strobes],a={x:r.S.x,y:r.S.y,t:r.S.t};await Te(.3),de("call");let l=0;vn(.8,y=>{l=y});let c=pt.flag={x:30,moved:0},u=()=>{let y=Ta(fe(0,1,0),fe(0,on,0));return y&&(c.x=Xt(y.x,25.5,46),c.moved=1),!0},f=Sa({down:u,drag:u}),h=xn(y=>{let v=(fs("ArrowRight","d")?1:0)-(fs("ArrowLeft","a")?1:0);v&&(c.x=Xt(c.x+v*y*4,25.5,46))});window.__auto&&(c.x=s+.2);let p=()=>{if(xs(o,{k:l}),l>=1){let y=Lt(...nn(a.x,a.y)),v=Lt(a.x,vs);Me(y,v,"#fff",2.5,{dash:[8,7]}),Ae(ge(j.tag.top,{x:Ti(a.x),t:a.t.toFixed(2)}),[y[0],y[1]-38*it.k],{bar:ct.yel})}for(let y=0;y<=45;y+=5){let v=Lt(y,vs);Me(v,[v[0],v[1]-9*it.k],ct.pap,2,{halo:null})}};it.draw=()=>{p();let y=Lt(c.x,on,0),v=[y[0],y[1]-74*it.k];Me(y,v,ct.pap,4);let b=yo();b.fillStyle=ct.red,b.beginPath(),b.moveTo(v[0],v[1]),b.lineTo(v[0]+40*it.k,v[1]+13*it.k),b.lineTo(v[0],v[1]+27*it.k),b.fill(),Ze(y,6,ct.red),Ae(ge(j.tag.m,{x:Ti(c.x)}),[y[0],y[1]+26*it.k],{size:24});let S=Lt(c.x,vs);Me(y,S,"rgba(255,255,255,.5)",1.5,{dash:[4,6],halo:null})},await $n(j.btn.call),h(),wa(f),Tt.radio();let g=c.x-s;pt.first==null&&(pt.first=Ai(g)),de(null);let x=P.tarp.position.x,d=[P.p.k1,P.p.k2],m=d.map(y=>y.x);for(let y of d)y.sp=3,y.yaw=c.x>x?So/2:-So/2;await vn(1.1,y=>{P.tarp.position.x=yt(x,c.x,y),d.forEach((v,b)=>{v.x=yt(m[b],c.x+(b?2.9:2.6),y),v.g.position.x=v.x,v.g.rotation.y=v.yaw})});for(let y of d)y.sp=0,y.yaw=-1.4,y.g.rotation.y=-1.4;r.stop=!1,vn(.5,y=>{P.W.mist.set(1-y*.55)}),it.draw=()=>xs(r.S.strobes),await r.done,Tt.thud(),pt.log.push({a:e,x:s,ok:1}),await Te(.4);let _=Ai(g)<=1.5;if(it.draw=()=>{xs(r.S.strobes);let y=Lt(...nn(s,0)),v=Lt(c.x,on);Me([y[0],y[1]-30*it.k],[v[0],y[1]-30*it.k],_?"#8df07a":ct.red,5),Ze(y,8,ct.yel,ct.ink),Ae(ge(j.tag.off,{d:Ti(Ai(g))}),[(y[0]+v[0])/2,y[1]-56*it.k],{size:24,bar:_?ct.grn:ct.red})},_){Tt.good(),On(j.big.hit,1.8);for(let y of d)y.act="cheer";de("half",{a:Ti(a.x),b:Ti(s)}),await $n(j.btn.next);for(let y of d)y.act="idle";break}if(Tt.bad(),pt.miss++,de("half",{a:Ti(a.x),b:Ti(s)}),await $n(t>=2?j.btn.next:j.btn.retry),t>=2)break;await vn(.4,y=>{P.W.mist.set(.45+y*.55)}),it.draw=null,Yi()}it.draw=null,de(null),await Ge(1,.4)}var Ih={};ed(Ih,{add:()=>Vf,close:()=>Ga,draw:()=>wr,fold:()=>Hf,hint:()=>zf,now:()=>Ph,open:()=>Bf});var za=[],Sr=null,ys=0,kf=!1,Va=null;var Ha=Mt("#chart"),Of=Mt("#chart canvas"),mt=Of.getContext("2d"),Ch=Of.width,Ff=Of.height,ki=62,Zi=Ff-54,Rh=(Ch-ki-26)/90,lb=(Zi-44)/46,li=n=>{let t=ki+n*Rh,e=ki+45*Rh;return ys&&n>45?e+(t-e)*Math.cos(ys*Math.PI):t},_s=n=>Zi-n*lb;function Bf(n){za=n.map(t=>({...t})),Sr=null,ys=0,kf=!1,Va=null,Ha.classList.remove("big"),Ha.hidden=!1,wr()}var Ga=()=>{Ha.hidden=!0},Ph=n=>{Sr!==n&&(Sr=n,wr())},zf=n=>{kf=n,wr()},Vf=n=>{za.push({...n,new:1}),za.forEach((t,e)=>{e<za.length-1&&(t.new=0)}),Sr=null,wr()};async function Hf(n){Va=n,Ha.classList.add("big"),await vn(.4,()=>{}),await vn(1.8,t=>{ys=t,wr()}),wr()}function wr(){let n=ke()&&!Ha.classList.contains("big"),t=(e,i)=>{mt.font=(n?e*1.65:e)+"px "+i};mt.clearRect(0,0,Ch,Ff),mt.fillStyle=ct.pap,mt.fillRect(0,0,Ch,Ff),mt.strokeStyle="#b9cdd0",mt.lineWidth=1;for(let e=0;e<=90;e+=15)mt.beginPath(),mt.moveTo(li(e),Zi),mt.lineTo(li(e),40),mt.stroke();for(let e=0;e<=40;e+=10)mt.beginPath(),mt.moveTo(ki,_s(e)),mt.lineTo(li(90),_s(e)),mt.stroke();mt.fillStyle="rgba(240,99,44,.22)",mt.fillRect(ki,_s(qn+1.5),(ys>.5?45:90)*Rh,_s(qn-1.5)-_s(qn+1.5)),mt.fillStyle="#a33a12",t(21,"Label"),mt.textAlign="left",mt.textBaseline="middle",mt.fillText(j.tag.goal,ki+6,_s(qn)-(qn?26:0)),mt.strokeStyle=ct.ink,mt.lineWidth=3,mt.beginPath(),mt.moveTo(ki,36),mt.lineTo(ki,Zi),mt.lineTo(ki+90*Rh,Zi),mt.stroke(),mt.fillStyle=ct.ink,t(21,"Label"),mt.textAlign="center";for(let e=0;e<=90;e+=n?45:15)(!ys||e<=45)&&mt.fillText(e+"°",Math.min(li(e),Ch-30),Zi+(n?28:20));mt.textAlign="right";for(let e=0;e<=40;e+=n?20:10)mt.fillText(e,ki-9,_s(e));if(mt.textAlign="left",t(n?21:25,"Title"),mt.fillText(j.tag.chart,ki+4,20),kf){mt.setLineDash([7,7]),mt.strokeStyle="#2f7fb8",mt.lineWidth=3;let e=[[29,34.6],[45,40.8]];for(let[i,s]of e)mt.beginPath(),mt.moveTo(li(i),Zi),mt.lineTo(li(i),_s(s)),mt.stroke();mt.beginPath(),mt.moveTo(li(45),40),mt.lineTo(li(45),Zi),mt.stroke(),mt.setLineDash([])}ys&&(mt.strokeStyle=ct.org,mt.lineWidth=3,mt.setLineDash([9,7]),mt.beginPath(),mt.moveTo(li(45),34),mt.lineTo(li(45),Zi),mt.stroke(),mt.setLineDash([])),Sr!=null&&(mt.strokeStyle="rgba(28,35,33,.6)",mt.lineWidth=2,mt.setLineDash([4,5]),mt.beginPath(),mt.moveTo(li(Sr),40),mt.lineTo(li(Sr),Zi),mt.stroke(),mt.setLineDash([]));for(let e of za){let i=li(e.a),s=_s(e.x);if(e.ok)mt.beginPath(),mt.arc(i,s,e.new?11:9,0,7),mt.fillStyle=Math.abs(e.x-qn)<1.6?"#3d8f6a":ct.ink,mt.fill(),e.new&&(mt.lineWidth=3,mt.strokeStyle=ct.org,mt.stroke());else{mt.strokeStyle=ct.red,mt.lineWidth=4;for(let o of[-1,1])mt.beginPath(),mt.moveTo(i-7,s-7*o),mt.lineTo(i+7,s+7*o),mt.stroke()}(Va&&(e.a===29||e.a===Va)&&e.ok||e.new&&!Va)&&(mt.fillStyle=ct.ink,t(22,"Label"),mt.textAlign=ys>.5&&e.a>45?"right":"left",mt.fillText(e.a+"°",i+(ys>.5&&e.a>45?-14:14),s+(e.a>45,14)))}}var{PI:Ss,abs:wo,sin:Ms,cos:Xa,round:Tr,min:Ao,max:bs}=Math,To=n=>n.toFixed(1),b0=20;async function S0(){ai({h:8.7,sea:.6,wind:.2}),pt.log.some(s=>s.a===29)||pt.log.push({a:45,x:40.82,ok:1},{a:29,x:34.61,ok:1}),Pe(24,0),an([15.5,6.2,21],[25.5,3.4,0],46),await Ge(0,.7),await Tn([$e.d1]),P.snag.visible=!0,Tt.rumble(),P.rig.shake=.5,await vn(1.5,s=>{P.snag.position.set(yt(-5,0,s),yt(-7.5,0,s*s),yt(-15,0,s)),P.snag.rotation.z=yt(.5,0,s)},s=>1-(1-s)**2),P.rig.shake=.35,Tt.thud(),await Te(.6),await Tn([$e.d2,$e.d3]),await Bn("aim2",1.2),Pe(4,0);let n=29,t=0;for(pt.shots=0,Bf(pt.log),de("tie");;){P.p.s.act="archer",P.nocked=!0,wi(n),P.prot.visible=!0,P.prot.position.set(.55,1.42,-.25),P.prot.scale.setScalar(pe()?1.5:1.75),Bn("aim2",t?.9:1.2),Pe(3,0),Ph(n),it.draw=()=>Eh(n);let s=()=>{},r;if(t){let u=()=>{let f=Ta(fe(0,0,1),fe());return f&&f.x>.2&&(n=Xt(Math.atan2(f.y-1.45,f.x-.55)*180/Ss,10,80)),!0};r=Sa({down:u,drag:u}),s=Th(j.btn.low,j.btn.high,(f,h,p)=>{window.__auto&&(n=window.__auto===2&&t<3?[0,50,70][t]:61),n=Xt(n+f*h*(p<.3?5:20),10,80),wi(n),Ph(n),Mt("#p-v").textContent=Tr(n)+"°"})}await Ah(j.btn.draw),s(),r&&wa(r),n=Tr(n),wi(n),P.prot.visible=!1,it.draw=null,t++,pt.shots++,Bn("high",.8),Pe(18,0);let o=Mr({deg:n,thread:!0,on:{crash:()=>{Tt.crash(),P.rig.shake=.25},splash:()=>Tt.splash()}}),a=await o.done,l=o.S.end.x;a.kind==="land"?Tt.thud():(o.broke=.01,Tt.snap()),pt.log.push({a:n,x:l,ok:a.kind==="land",bad:a.kind}),Vf(pt.log.at(-1));let c=a.kind==="land"&&wo(l-qn)<=1.55;if(it.draw=()=>{let u=Lt(...nn(o.S.end.x,o.S.end.y||0));a.kind==="land"?(Ze(u,8,c?"#8df07a":ct.red),Ae(ge(j.tag.at,{x:To(l)}),[u[0],u[1]-36*it.k],{bar:c?ct.grn:ct.red})):Ze([...Lt(...nn(a.x,bs(a.y??0,Sn-ri)))],10,ct.red)},await Te(.8),c){pt.angle=n,pt.f61=o;break}de(a.kind==="tree"?t===1?"low":"tree":a.kind==="water"?n<45?"river2":"river":l>qn?"far":"near",{a:n,x:To(l)}),t===1?await Tn([$e.d4]):await $n(j.btn.retry),t>=3&&zf(!0),Yi(),it.draw=null,de("angle")}Tt.good(),On(j.big.over2,1.8),P.p.k1.act=P.p.k2.act="cheer",await Te(1.6),await Hf(pt.angle),de("pair",{a:pt.angle,s:pt.angle+29}),await Te(.4),await $n(j.btn.seen),Ga();let e=[29,pt.angle].map(s=>({a:s,u:b0*Xa(s*Ss/180),t:2*b0*Ms(s*Ss/180)/9.8}));de("boxes",{a:pt.angle});let i=0;it.draw=()=>cb(e,i),await vn(1.4,s=>{i=s}),await $n(j.btn.next),de(null),it.draw=null,P.p.k1.act=P.p.k2.act="idle",await Tn([$e.d5]),await Ge(1,.5)}function cb(n,t){let e=ke()?innerWidth/14.6:Ao(innerWidth/30,innerHeight/17),i=innerHeight*(ke()?.78:.8),s=[ct.org,"#2f7fb8"],r=innerWidth*(ke()?.05:.18),o=ke()?16:innerWidth*.06;n.forEach((a,l)=>{let c=a.t*e*2.3,u=a.u*e*.4,f=yo();f.fillStyle="rgba(28,35,33,.55)",f.fillRect(r-4,i-u*t-4,c*t+8,u*t+8),f.fillStyle=s[l],f.globalAlpha=.9,f.fillRect(r,i-u*t,c*t,u*t),f.globalAlpha=1,t>.95&&(Ae(a.a+"°",[r+c/2,i-u/2-(u>60?16*it.k:0)],{size:30,bg:null,col:"#fff",font:"Title"}),u>60&&Ae(To(a.u*a.t)+" m",[r+c/2,i-u/2+18*it.k],{size:20,bg:null,col:"#fff"}),Ae(ge(j.tag.sec,{t:To(a.t)}),[r+c/2,i+20*it.k],{size:18}),Ae(ge(j.tag.vel,{v:To(a.u)}),[r,i-u-20*it.k],{size:18,ax:0})),r+=c+o})}var M0=[{k:1.55,lo:.3,hi:.84,c0:"#e8a03a",r0:.011,c1:"#e9ffd0",r1:.005},{k:2.35,lo:.47,hi:.9,c0:"#efe6cc",r0:.028,c1:"#e8a03a",r1:.011}];async function w0(){ai({h:9.3,sea:.65,wind:.25,tri:!0});let n=P.p;n.s.place(-.6,0,Ss/2,jt(-.6,0)+.02),n.s.act="haul",n.v2.place(-2.1,.25,Ss/2,jt(-2.1,.2)+.02),n.v2.act="haul",n.z.place(37.4,1.8,-Ss/2,on+.02),Pe(6,0),P.rope.show();let t=[.05,jt(0,0)+1.12,0],e=[36.8,on+1.15,0],i=2.4,s=0,r=a=>{P.rope.two(a.c1,a.r1,a.c0,a.r0,1-pt._pr);let l=Ef(t,e,i);P.rope.set(c=>{let u=l(c);return u[2]=s*4*c*(1-c),(u[0]>24.6||u[0]<3)&&(u[1]=bs(u[1],jt(u[0],u[2])+.05)),u})};pt._pr=0,r(M0[0]),an([5.6,3.2,10.8],[-.2,1.4,0],44),await Ge(0,.7),await Tn([$e.e1,$e.e2]),await an(pe()?[-4.6,4.8,13.5]:[-4.4,3.5,9.4],pe()?[3.4,-1,-1.5]:[11.5,.1,-1.8],pe()?58:50,1.4),Pe(8,0);let o=hb();pt.snap=0;for(let[a,l]of M0.entries()){let c=l.lo+.12,u=0,f=0,h=null,p=0,g=0;de(a?"rope2":"rope1");let x=Fa(j.btn.haul),d=!1;pt._pr=0,await new Promise(m=>{let _=xn(y=>{if(d)return;let v=window.__auto?c<(l.lo+l.hi)/2:x.on();c+=(v?.52:-.6)*y+Ms(P.t*1.7)*.05*y*6,c=bs(.08,c),pt.rope=[c,l.lo,l.hi],i=l.k/(c+.12)*1;let b=Ef(t,e,i)(.5)[1],S=Sn+.35;f=b<S?Ao(1,f+y*3):bs(0,f-y*2.5),f>.2?(c+=y*1.15*f,pt._w||(pt._w=1,Tt.splash(),On(j.big.wet,1.4))):pt._w=0,s=Fn(s,f*3.4,4,y);let E=c>l.lo&&c<l.hi;u+=y*(E?.098:v?.035:0),n.s.hp=n.v2.hp=(n.s.hp||0)+y*(v?5.5:.4),n.s.hard=n.v2.hard=Xt(c),!p&&u>.32&&(p=1,h=P.W.drift.send(14,-32,7.2),On(j.big.log,1.6),Tt.warn()),h&&h.on&&wo(h.z)<1&&b<Sn+1.55&&!h.hit&&(h.hit=1,c+=.34,s=3,Tt.crash(),P.rig.shake=.2),g=c>1?g+y:0,pt._pr=Ao(1,u),r(l),o.set(c,l.lo,l.hi,u,v),v&&(P.t*4|0)!==((P.t-y)*4|0)&&Tt.rope(c>l.hi?1:0),g>.22&&(d=!0,pt.snap++,Tt.snap(),P.rope.show(!1),On(j.big.snap,1.8),Te(1.7).then(()=>{u*=.45,c=l.lo+.1,g=0,f=0,s=0,P.rope.show(),d=!1})),u>=1&&(_(),m())})}),x.off(),Tt.good(),pt._pr=1,On(a?j.big.main:j.big.cord,1.6),i=l.k/.9,await vn(.5,()=>{r(l)}),await Te(1),P.W.drift.clear()}o.end(),de(null),await Ge(1,.4),await ub(),await Ge(1,.4)}function hb(){let n=Mt("#gauge"),t=n.firstElementChild,e=t.getContext("2d");n.hidden=!1;let i=t.width,s=t.height,r=o=>s-66-Xt(o,0,1.12)/1.12*(s-150);return{set(o,a,l,c,u){e.clearRect(0,0,i,s),e.fillStyle=ct.pap,e.beginPath(),e.roundRect(0,0,i,s,8),e.fill(),e.fillStyle=ct.ink,e.font="30px Title",e.textAlign="center",e.fillText(j.tag.force,i/2,40);let f=34,h=58,p=(x,d,m)=>{e.fillStyle=m,e.fillRect(f,r(d),h,r(x)-r(d))};p(0,a,"#6b8fae"),p(a,l,"#4fa877"),p(l,1.12,"#d5362a"),e.font="25px Label",e.textAlign="left",e.fillStyle=ct.ink,e.fillText(j.tag.gHi,f+h+14,r((l+1.12)/2)+8),e.fillText(j.tag.gOk,f+h+14,r((a+l)/2)+8),e.fillText(j.tag.gLo,f+h+14,r(a/2)+8);let g=r(o);e.fillStyle=ct.ink,e.beginPath(),e.moveTo(f-24,g-14),e.lineTo(f+4,g),e.lineTo(f-24,g+14),e.fill(),e.fillRect(f,g-3,h,6),e.fillStyle="#d8d2bd",e.fillRect(20,s-44,i-40,20),e.fillStyle=ct.org,e.fillRect(20,s-44,(i-40)*Xt(c),20)},end(){n.hidden=!0}}}var Wa=250,Lh=60;async function ub(){ai({h:9.7,tri:!0,spool:!1}),P.p.s.place(-5,1.6,1.4,jt(-5,1.6)+.02),P.p.s.act="idle",P.p.z.place(39.8,2.2,-1.4,on+.02),P.rope.two("#efe6cc",.028,"#efe6cc",.028,2).show(),P.car.g.visible=!0,P.car.load("sand");let n=.9,t=.9,e=0,i=(gn[0]+yi[0])/2,s=()=>{let c=Mh(n,i);P.car.at(i,c,Ms(P.t*1.3)*.025)};P.hook=s,s(),Pe(16,0),an(pe()?[i,5,46]:[i,4.6,26],[i,pe()?0:.4,0],pe()?58:46,0,pe()?{keep:1,maxf:78}:{}),await Ge(0,.6),await Tn([$e.e3]),de("sag",{l:Wa});let r=()=>Im(Lh,n),o=Sn+.55,a=()=>Ys(n,i)-2;it.draw=()=>{let c=Ys(n,i)-.02,u=Lt(i,c),f=Math.atan(n/(vf/2)),h=r(),p=ke()?.042:.03,g=Ao(h*p,17),x=Lt(i-Xa(f)*g,c+Ms(f)*g),d=Lt(i+Xa(f)*g,c+Ms(f)*g),m=Lt(i,c-2.35),_=h>Wa,y=_?ct.red:ct.yel,v=Lt(i,c+2*Ms(f)*g);Me(x,v,"rgba(243,239,223,.55)",1.6,{dash:[5,6],halo:null}),Me(d,v,"rgba(243,239,223,.55)",1.6,{dash:[5,6],halo:null}),xh(u,x,y,7),xh(u,d,y,7),xh(Lt(i,c-2.05),Lt(i,c-2.05-Lh*p),"#58b8ee",7);let b=12*it.k;Ae(ge(j.tag.ten,{t:Tr(h/5)*5}),[x[0],x[1]-30*it.k],{size:ke()?19:24,bar:_?ct.red:ct.grn,ax:ke()?.75:.3}),Ae(ge(j.tag.ten,{t:Tr(h/5)*5}),[d[0],d[1]-30*it.k],{size:ke()?19:24,bar:_?ct.red:ct.grn,ax:ke()?.25:.7});let S=Lt(i,c-2.05-Lh*p);Ae(ge(j.tag.kg,{w:Lh}),[S[0]+14,S[1]-8],{size:21,ax:0,bar:"#58b8ee"});let E=Lt(gn[0],gn[1]),C=Lt(yi[0],yi[1]),M=Lt(i,gn[1]);Me(E,C,"rgba(243,239,223,.6)",1.6,{dash:[7,8],halo:null}),wo(u[1]-M[1])>20&&(Me(M,u,"#fff",2.5),Ae(ge(j.tag.sag,{d:To(n)}),[M[0],M[1]-(ke()?40:22)*it.k],{size:20}))};let l=0;for(;;){let c=Th(j.btn.slack,j.btn.tight,(h,p)=>{window.__auto&&(t=3.1),t=Xt(t-h*p*1.35,.6,6.2),n=Fn(n,t,7,p),Mt("#p-v").textContent=ge(j.tag.lim,{t:Wa})});await $n(j.btn.set),c(),l++;let u=r(),f=a()<o;if(u<=Wa&&!f){pt.sag=n,pt.ten=u;break}f?(Tt.splash(),On(j.big.soak,1.7),de("sagwet")):(Tt.creak(),P.rig.shake=.22,On(j.big.over3,1.7),de("sagtight",{t:Tr(u/5)*5,l:Wa})),await Te(.4)}Tt.good(),de("sagok",{t:Tr(pt.ten/5)*5}),await $n(j.btn.next),it.draw=null,de(null)}async function T0(){var y;ai({h:10.2,tri:!0,spool:!1,wind:.35}),(y=pt).sag||(y.sag=3.1);let n=pt.sag,t=P.p;t.s.place(-3.9,.75,Ss/2,jt(-3.9,.8)+.02),t.s.act="haul",t.x.place(-1.6,1.9,1.5,jt(-1.6,1.9)+.02),t.v2.place(-5.2,.5,Ss/2,jt(-5.2,.5)+.02),t.v2.act="haul",t.z.place(37,2.2,-1.5,on+.02),P.rope.two("#efe6cc",.028,"#efe6cc",.028,2).show(),P.back.show(),P.car.g.visible=!0,P.car.load("med");let e=yi[0]-2.6,i=gn[0]+4.2,s=e,r=0,o=0,a=0,l=0,c=0,u=0,f=Phys.hang({len:1.15,x:s,y:Ys(n,s)}),h=v=>{let b=Mh(n,s);v&&(o=f.step(v,s,b)),P.car.at(s,b,o),P.back.set(S=>[yt(-3.4,s,S),yt(1.35,b-.3,S)-.5*4*S*(1-S),.1])};P.hook=v=>h(v),h(0);let p=()=>{let v=Xt(s-(pe()?1:3),2,32);return{p:fe(v-1.5,3.4,pe()?15:11.5),l:fe(v,1.3,0),f:46,k:3}};an([33,3.2,8.4],[36,2,0],44),Pe(33,0),await Ge(0,.7),await Tn([$e.f1,$e.f2]),P.rig.shot(p,1.4),await Te(1.2),de("ride");let g=20;it.draw=()=>{let v=Ys(n,s)-.27,b=Lt(s,v),S=34,E=[];for(let w=-S;w<=S;w+=2){let L=w*Ss/180;E.push(Lt(s+Ms(L)*1.75,v-Xa(L)*1.75))}let C=w=>E.filter((L,k)=>{let H=-S+k*2;return w(H)});gh(C(w=>wo(w)<=g),"#8df07a",6),gh(C(w=>w<=-g),ct.red,6),gh(C(w=>w>=g),ct.red,6);let M=Lt(s+Ms(o)*1.62,v-Xa(o)*1.62);Me(b,M,"#fff",2.5,{dash:[6,6]}),Ze(M,9,wo(o)*57.3>g?ct.red:ct.yel,ct.ink),Ae(ge(j.tag.home,{m:bs(0,Tr(s-i))}),[b[0],b[1]-46*it.k],{size:22})};let x=Fa(j.btn.reel),d=0;await new Promise(v=>{let b=xn(S=>{Pe(Xt(s,4,32),0);let E=pt.now=wo(o)*57.3;u=bs(u,E);let C=(window.__auto?E<13:x.on())&&l<=0;l-=S;let M=Ao(4.4,.35+Math.sqrt(bs(0,s-i)*1.5));r=C?r>M?bs(M,r-S*1.4):Ao(M,r+S*1.5):bs(0,r-S*2),s-=r*S,t.s.hp=t.v2.hp=(t.s.hp||0)+r*S*1.6,C&&(P.t*3|0)!==((P.t-S)*3|0)&&Tt.rope(0),!d&&s<19&&(d=1,On(j.big.gust,1.5),Tt.gust()),d&&d<2.2&&(d+=S,f.push(d<1.9?3.4:0)),E>g+5&&l<-1&&(a++,l=.9,Tt.clink(),On(j.big.clink,1.3)),s<=i+.05&&(b(),v())})}),x.off(),pt.swing=u,pt.jolt=a,Tt.good(),de(null),it.draw=null,t.s.act="idle",t.x.act="box";let m=P.car.kit.med;an([4.6,2.5,5.6],[-.6,1.5,.8],42,1.2),Pe(0,0);let _=n;await vn(1.6,v=>{s=yt(i,i-.7,v),n=_+2.7*v}),await Tn([a?$e.f3b:$e.f3]),P.car.load(null),t.x.act="idle",P.hook=null,f.free(),await Ge(1,.35),n=_;for(let v of[t.s,t.v2])v.act="haul";P.car.load("rice"),an(pe()?[15,6,44]:[15,5.2,27],[15,1,0],pe()?60:46,0,pe()?{keep:1,maxf:80}:{}),Pe(12,0),await Ge(0,.35),On(j.big.rest,2.2),d0(18.5,6.4),await vn(6.4,v=>{let b=v*2.999%1;s=yt(e,i,b),Mh(n,s),P.car.at(s,Ys(n,s),Ms(v*40)*.05),P.back.set(S=>[yt(-3.4,s,S),yt(1.35,Ys(n,s)-.3,S)-.5*4*S*(1-S),.1]),t.s.hp=t.v2.hp=v*70},v=>v),await Ge(1,.5)}var Gf={};ed(Gf,{open:()=>Ya});var je=j.compare,qa=n=>n.toFixed(1),Dh=[ct.org,"#3f9fe0"];function Ya(n,t){de(null),Ln("#end",!1),ai({h:9.4,wind:.15}),Pe(18,0);let e=(v=0,b=.8)=>pe()?an([22,7,68+v],[22,-9-v*.15,0],62,b,{keep:1,maxf:88}):an([14.5-v*.1,11+v*.2,50+v],[14.5-v*.1,6.6+v*.1,0],46,b);e(0,0),Mt("#cmp")?.remove();let i=[],s=0,r=null,o=null,a={deg:45,v:20},l=hn("section");l.id="cmp",l.innerHTML=`<h2>${oe(je.title)}</h2><p class="lead">${oe(je.lead)}</p><div class="r m"></div><p class="say"></p><div class="r p"></div>`,document.body.append(l);let c=v=>l.querySelector(v),u=()=>{s++,f(),l.remove(),it.draw=null,Yi(),n()},f=()=>{i.forEach(v=>{v.S.done=!0}),i=[],Yi()},h=()=>{if(!i.length)return;let v=i.map(S=>S.S),b=v.map(S=>S.strobes);if(b.length===2)for(let S=1;S<Math.min(b[0].length,b[1].length);S++){let E=b[0][S],C=b[1][S],M=[i[0].z,i[1].z];Me(Lt(...nn(E.x+i[0].ox,E.y,M[0])),Lt(...nn(C.x+i[1].ox,C.y,M[1])),"rgba(255,255,255,.7)",1.6,{dash:[4,6],halo:null})}v.forEach((S,E)=>{b[E].forEach(M=>Ze(Lt(...nn(M.x+i[E].ox,M.y,i[E].z)),5,Dh[i[E].c],"#fff"));let C=S.end;if(C?.kind==="land"){let M=Lt(...nn(C.x+i[E].ox,0,i[E].z));Ze(M,8,Dh[i[E].c]),Ae(`${i[E].n}　${ge(i[E].ox?je.tagT:je.tag,{x:qa(C.x),t:qa(C.t)})}`,[M[0],M[1]+(34+E*38)*it.k],{size:19,bar:Dh[i[E].c]})}else if(!S.done){let M=Lt(...nn(S.x+i[E].ox,S.y,i[E].z));Ae(i[E].n,[M[0],M[1]-(E?60:32)*it.k],{size:19,bar:Dh[i[E].c]})}})},p=v=>{let b=Mr({free:1,mute:v.slot,...v,level:v.ox?1:0,on:{splash:()=>Tt.splash(),land:()=>Tt.thud()}});return b.ox=v.ox||0,b.n=v.n,b.c=v.slot||0,b.s.h.tint(b.c?"#a9dcff":"#ffd9a8"),i.push(b),b},g=()=>c(".m").replaceChildren(...je.items.map(v=>hn("button",v===r?"on":"",oe(v.name),()=>{Tt.wood(),m(v)})),hn("button",r==="free"?"on":"",oe(je.free),()=>{Tt.wood(),y()})),x=()=>hn("button","btn",oe(t?je.home:je.back),()=>{Tt.wood(),u()}),d=v=>{let b=v?.a.deg??a.deg;P.p.s.act=v?.a.y0?"bowdown":"archer",v?.a.y0||wi(b),P.p.s.dr=0,P.nocked=!1},m=v=>{s++,f(),r=v,g(),d(v),e(v.b.v>22?9:0),it.draw=null,c(".say").textContent=v.q,c(".p").replaceChildren(...v.pick.map((b,S)=>hn("button","",oe(b),()=>{Tt.wood(),_(v,S)})))},_=async(v,b)=>{let S=++s;if(f(),c(".p").replaceChildren(),c(".say").textContent="…",!v.a.y0){for(let E=0;E<12;E++)if(P.p.s.dr=E/11,await Te(.03),S!==s)return;P.p.s.dr=0}Tt.loose(),p({v:20,...v.a,slot:0,n:v.la}),p({v:20,...v.b,slot:1,n:v.lb}),it.draw=h,await Promise.all(i.map(E=>E.done)),S===s&&(await Te(.4),S===s&&(Tt[b===v.ans?"good":"bell"](),c(".say").textContent=(b===v.ans?je.right:je.wrong)+v.say,c(".p").replaceChildren(hn("button","btn",oe(je.again),()=>{Tt.wood(),_(v,b)}),x())))},y=()=>{s++,f(),r="free",o=null,g(),d(),e(8),it.draw=h,c(".say").textContent=je.freeLead;let v=(b,S,E,C,M)=>{let w=hn("label","sl",`<span>${oe(M)}</span><input type="range" min="${S}" max="${E}" value="${a[b]}"><b></b>`),L=w.querySelector("b"),k=w.querySelector("input"),H=()=>{a[b]=+k.value,L.textContent=ge(C,{v:a[b]}),b==="deg"&&wi(a.deg)};return k.oninput=H,H(),w};c(".p").replaceChildren(v("deg",10,80,je.deg,je.ang),v("v",10,24,je.ms,je.spd),hn("button","go",oe(je.fire),async()=>{let b=++s;if(f(),o){let M=p({...o,slot:1,n:ge(je.deg,{v:o.deg})});M.S.step(20),M.S.strobes.length=Math.min(M.S.strobes.length,40)}let S={deg:a.deg,v:a.v};Tt.loose();let E=p({...S,slot:0,n:ge(je.deg,{v:S.deg})});o=S;let C=await E.done;b===s&&(c(".say").textContent=ge(C.kind==="land"?je.out:je.wet,{x:qa(C.x),t:qa(C.t),h:qa(E.S.apex.y+1.5)}))}),x())};m(je.items[0]),Ya.S={pick:m,run:_,free:y,close:u,get fl(){return i},V:a}}var Zs=j.title;document.title=Zs.name+"｜AI 教學遊樂場";var Uh=!1,Ar=0;for(let[n,t]of[["#b-sound",oi.sound],["#b-again",oi.again],["#b-teacher",oi.teacher],["#b-home",oi.home]])Mt(n).querySelector("span").textContent=t,Mt(n).title=t;Mt("#g-now").textContent=oi.now;Mt("#g-ask").textContent=oi.why;Mt("#title h1").textContent=Zs.name;Mt("#t-intro").innerHTML=Zs.intro.map(n=>`<p>${oe(n)}</p>`).join("")+`<p><b>${oe(Zs.question)}</b></p>`;Mt("#start").textContent=Zs.start;Mt("#t-why").textContent=Zs.why;Mt("#t-from").textContent=Zs.from;Mt("#t-part").textContent=Zs.part;j.parts.forEach((n,t)=>Mt("#parts").append(hn("button","",`<b>${oe(n.name)}</b><small>${oe(n.sub)}</small>`,()=>Nh(t))));function Xf(){Uh||(Uh=!0,u0(),xm(Mt("#cv")),tn.onKey=mb,Mt("#cv").addEventListener("webglcontextlost",n=>{n.preventDefault(),location.reload()}),E0(),et.prep(P.S).catch(()=>{}))}function E0(){ai({h:16.9,win:.5});let n=P.p;n.s.act="archer",n.s.dr=0,P.nocked=!1,wi(45),P.prot.visible=!1;let t=P.slot[0].h;for(let i=1;i<11;i++){let s=Phys.at(20,45,9.8,i*.25);t.add(...nn(s.x,s.y),Math.atan2(20*Math.sin(Math.PI/4)-9.8*i*.25,20*Math.cos(Math.PI/4)),1.8)}Pe(6,0),n.x.place(.5,2.3,1.35,jt(.5,2.3)+.02),n.v1.g.visible=n.v2.g.visible=!1;let e=pe();an(e?[-5.2,3,5.2]:[-5,1.9,3.5],e?[3.4,5.6,-1.5]:[2.7,3.05,-3.8],e?62:50),bh(0)}function qf(){Ar++,Ym(),Zm(),de(null),$m(null),window.__skip=0,Ga(),it.draw=null,tn.stack.length=0,document.querySelector("#cmp")?.remove();for(let n of["#gauge","#tray","#act","#end","#big","#sheet","#step","#pad"])Ln(n,!1);Mt("#tray").replaceChildren(),Mt("#act").disabled=!1,Uh&&(Wf(0),P.hook=null,P.rig.shake=0,Yi())}var fb=[x0,_0,y0,S0,w0,T0];async function Nh(n=0){Xf(),qf();let t=Ar;if(Nf(),Tt.start(),Ln("#title",!1),document.body.classList.add("play"),bh(1),pt.from=n,await Te(.05),t===Ar){pt.faces||(p0(),pt.faces=1),ba(3);try{for(let e=n;e<6;e++)if(db(e),await fb[e](),t!==Ar)return;await Yf()}catch(e){console.error(e)}}}var db=n=>{Mt("#step").innerHTML=j.parts.map((t,e)=>`<i class="${e<n?"done":e===n?"on":""}"></i>`).join("")+`<b>${oe(j.parts[n].name)}</b>`,Ln("#step")},C0=()=>pt.from||pt.first==null?"part":pt.first<=1.5&&pt.shots<=3&&!pt.jolt?"best":"good";async function Yf(){Ln("#step",!1);let n=pt.end=C0(),t=j.endings[n],e=j.sum,i=c=>c.toFixed(1);window.PG?.stamp("airdrop",{ending:n}),ai({h:18.6,win:0,sea:.35,wind:.1,tri:!0});let s=P.p;s.x.place(-12.6,-1,2,jt(-12.6,-1)+.02),s.s.place(-11.2,.2,-2,jt(-11.2,.2)+.02),s.s.act="idle",P.bow.visible=!1,s.v2.place(-11,-2.2,-1.2,jt(-11,-2.2)+.02),s.v1.place(-12.2,1.4,2.6,jt(-12.2,1.4)+.02),P.rope.two("#efe6cc",.028,"#efe6cc",.028,2),an(pe()?[-1,4.6,9.5]:[3.4,5,13],pe()?[-20,3.6,-5]:[-30,3.6,.5],pe()?58:46,0,{lift:1.9}),Pe(-14,0);let r=Mt("#end .in"),o=[["wide",pt.wide&&Math.round(pt.wide)],["first",pt.first!=null&&i(pt.first)],["shots",pt.shots],["angle",pt.angle],["sag",pt.sag&&i(pt.sag)],["swing",pt.swing&&Math.round(pt.swing)]].filter(c=>c[1]||c[1]===0&&c[0]==="first");r.innerHTML=`<h2>${oe(t.name)}</h2><p>${oe(ge(t.text,{e:pt.first==null?"":i(pt.first),n:pt.shots}))}</p><div class="sum"></div><div class="acts"></div>`;for(let[c,u]of o)r.querySelector(".sum").append(hn("p","",`<small>${oe(e[c])}</small><b>${oe(ge(e.u[c],{v:u}))}</b>`));r.querySelector(".acts").append(hn("button","go",oe(oi.compare),()=>Ya(()=>{P.bow.visible=!0,a()})),hn("button","btn",oe(oi.make),()=>P0()),hn("button","btn",oe(oi.story),()=>pb()),hn("button","lnk",oe(oi.replay),Fh));let a=()=>{Yf()},l=Ar;if(await Ge(0,.9),pt.lit){P.W.win.set(1.5),Wf(1),Ln("#end");return}pt.lit=1,await Te(.8);for(let c=0;c<=12;c++){if(l!==Ar)return;P.W.win.set(c/12*1.5),Wf(c/12),await Te(.16)}Tt.gong(),await Te(.5),Mt("#end").scrollTop=0,Ln("#end")}var Wf=n=>{lt.lampP.value[0].set(-13.4,3,-2.6,11),lt.lampC.value[0].set(1,.62,.28).multiplyScalar(n*2.4)};function Fh(){qf(),Nf(),P.bow.visible=!0,document.body.classList.remove("play"),Ln("#title"),E0()}function R0(n){let t=Mt("#sheet"),e=t.querySelector(".in");return e.innerHTML=`<button class="x">${oe(oi.close)}</button>`+n,t.hidden=!1,t.scrollTop=0,e.querySelector(".x").onclick=()=>{t.hidden=!0},e}Mt("#sheet").onclick=n=>{n.target.id==="sheet"&&Ln("#sheet",!1)};var pb=()=>R0(`<h2>${oe(j.real.title)}</h2>`+j.real.rows.map(([n,t])=>`<h3>${oe(n)}</h3><p>${oe(t)}</p>`).join(""));function P0(n=0){let t=j.make,e=t.swaps[n],i=R0(`<h2>${oe(t.title)}</h2><p>${oe(t.lead)}</p><div class="tabs">${t.swaps.map((s,r)=>`<button class="${r===n?"on":""}" data-i="${r}">${oe(s.subject)}</button>`).join("")}</div><ol>${t.steps.map(s=>`<li>${oe(ge(s,e))}</li>`).join("")}</ol>`);for(let s of i.querySelectorAll(".tabs button"))s.onclick=()=>P0(+s.dataset.i)}function mb(n){if(!Mt("#sheet").hidden)return n==="Escape"?(Ln("#sheet",!1),!0):void 0;let t=document.activeElement?.closest?.("button,a,summary,input"),e=t&&t.offsetParent&&t.id!=="start"&&t.id!=="act";if((n===" "||n==="Enter")&&!e)return Mt("#title").hidden?Tf():(Nh(0),!0)}Mt("#start").onclick=()=>Nh(0);Mt("#t-why").onclick=Zf;Mt("#b-again").onclick=Fh;Mt("#b-teacher").onclick=()=>PG.openTeacher("airdrop");var I0=()=>Mt("#b-sound").setAttribute("aria-pressed",Tt.on);I0();Mt("#b-sound").onclick=()=>{Tt.toggle(),I0()};Mt("#say").onclick=()=>Tf();addEventListener("pg:teacher",n=>{et.reading=n.detail});function Zf(){Xf(),qf(),Ln("#title",!1),document.body.classList.add("play"),Tt.start(),bh(0),Ya(Fh,!0)}var A0=performance.now(),L0=()=>{requestAnimationFrame(L0);let n=performance.now(),t=n-A0;if(A0=n,document.hidden||et.reading||!Uh||window.__pause)return;let e=Math.min(.05,t/1e3),i=window.__fast||window.__skip||1;if(i>1){et.mute=!0;for(let s=1;s<i;s++)Sh(.05);et.mute=!1,Sh(.05),ba()}else Sh(e),fm(t);Tt.music?.(n/1e3)};{let n=!1;try{n=!!document.createElement("canvas").getContext("webgl2")}catch{}n?(requestAnimationFrame(L0),setTimeout(()=>{Xf(),location.hash==="#why"&&(history.replaceState(null,"",location.pathname+location.search),Zf()),window.__ready=!0},60)):(Mt("#t-intro").innerHTML=`<p>${oe(j.noGL)}</p>`,Mt("#start").hidden=Mt("#parts").hidden=Mt("#t-why").hidden=!0)}window.__test={SNAG:ph,px:Lt,toW:nn,shot:an,view:Bn,render:Ma,G:P,E:et,P:pt,D:j,CH:Ih,CMP:Gf,Ink:it,hourSet:qi,begin:Nh,home:Fh,why:Zf,result:C0,finish:Yf,get run(){return Ar}};})();
