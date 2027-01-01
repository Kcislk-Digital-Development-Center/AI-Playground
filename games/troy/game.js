/* 《木馬進城之前》由 製作來源/遊戲原始碼/troy 打包。內含 three.js r180（MIT，見 THREE-LICENSE.txt）。故事和對話請改 data.js，不要改這個檔。 */
(()=>{var cp=0,Zu=1,hp=2;var Ju=1,Ql=2,Di=3,Qi=0,vn=1,en=2,ss=0,vi=1,_i=2,Ku=3,ju=4,up=5,Ss=100,fp=101,dp=102,pp=103,mp=104,gp=200,xp=201,yp=202,vp=203,Rl=204,Pl=205,_p=206,Mp=207,bp=208,wp=209,Sp=210,Tp=211,Ep=212,Ap=213,Cp=214,tc=0,ec=1,nc=2,er=3,ic=4,sc=5,rc=6,oc=7,ac=0,Rp=1,Pp=2,Mi=0,Ip=1,Lp=2,Dp=3,kp=4,Up=5,Np=6,Fp=7,Uu="attached",zp="detached",Qu=300,hr=301,ur=302,lc=303,cc=304,_a=306,Zr=1e3,ws=1001,Il=1002,En=1003,Op=1004;var Ma=1005;var pn=1006,hc=1007;var ki=1008;var Xn=1009,tf=1010,ef=1011,oo=1012,uc=1013,Ui=1014,hi=1015,rs=1016,fc=1017,dc=1018,ao=1020,nf=35902,sf=35899,rf=1021,of=1022,ei=1023,Jr=1026,lo=1027,pc=1028,mc=1029,af=1030,gc=1031;var xc=1033,ba=33776,wa=33777,Sa=33778,Ta=33779,yc=35840,vc=35841,_c=35842,Mc=35843,bc=36196,wc=37492,Sc=37496,Tc=37808,Ec=37809,Ac=37810,Cc=37811,Rc=37812,Pc=37813,Ic=37814,Lc=37815,Dc=37816,kc=37817,Uc=37818,Nc=37819,Fc=37820,zc=37821,Oc=36492,Bc=36494,Vc=36495,Hc=36283,Gc=36284,Wc=36285,Xc=36286;var $o=2300,Ll=2301,Cl=2302,Nu=2400,Fu=2401,zu=2402;var Bp=3200,qc=3201;var Yc=0,Vp=1,os="",jn="srgb",ts="srgb-linear",Zo="linear",Pe="srgb";var tr=7680;var Ou=519,Hp=512,Gp=513,Wp=514,lf=515,Xp=516,qp=517,Yp=518,$p=519,Bu=35044;var Ea="300 es",yi=2e3,Jo=2001;var es=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lu=Math.PI/180,Dl=180/Math.PI;function co(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function xe(n,t,e){return Math.max(t,Math.min(e,n))}function Lg(n,t){return(n%t+t)%t}function cu(n,t,e){return(1-e)*n+e*t}function Oo(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Gn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Zt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],m=r[o+1],x=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=m,t[e+2]=x,t[e+3]=g;return}if(f!==g||l!==u||c!==m||h!==x){let d=1-a,p=l*u+c*m+h*x+f*g,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let M=Math.sqrt(_),S=Math.atan2(M,p*y);d=Math.sin(d*S)/M,a=Math.sin(a*S)/M}let v=a*y;if(l=l*d+u*v,c=c*d+m*v,h=h*d+x*v,f=f*d+g*v,d===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],m=r[o+2],x=r[o+3];return t[e]=a*x+h*f+l*m-c*u,t[e+1]=l*x+h*u+c*f-a*m,t[e+2]=c*x+h*m+a*u-l*f,t[e+3]=h*x-a*f-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),m=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*m*x,this._y=c*m*f-u*h*x,this._z=c*h*x+u*m*f,this._w=c*h*f-u*m*x;break;case"YXZ":this._x=u*h*f+c*m*x,this._y=c*m*f-u*h*x,this._z=c*h*x-u*m*f,this._w=c*h*f+u*m*x;break;case"ZXY":this._x=u*h*f-c*m*x,this._y=c*m*f+u*h*x,this._z=c*h*x+u*m*f,this._w=c*h*f-u*m*x;break;case"ZYX":this._x=u*h*f-c*m*x,this._y=c*m*f+u*h*x,this._z=c*h*x-u*m*f,this._w=c*h*f+u*m*x;break;case"YZX":this._x=u*h*f+c*m*x,this._y=c*m*f+u*h*x,this._z=c*h*x-u*m*f,this._w=c*h*f-u*m*x;break;case"XZY":this._x=u*h*f-c*m*x,this._y=c*m*f-u*h*x,this._z=c*h*x+u*m*f,this._w=c*h*f+u*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>f){let m=2*Math.sqrt(1+i-a-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>f){let m=2*Math.sqrt(1+a-i-f);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return hu.copy(this).projectOnVector(t),this.sub(hu)}reflect(t){return this.sub(hu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hu=new U,Cd=new xn,re=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],m=i[5],x=i[8],g=s[0],d=s[3],p=s[6],y=s[1],_=s[4],v=s[7],M=s[2],S=s[5],R=s[8];return r[0]=o*g+a*y+l*M,r[3]=o*d+a*_+l*S,r[6]=o*p+a*v+l*R,r[1]=c*g+h*y+f*M,r[4]=c*d+h*_+f*S,r[7]=c*p+h*v+f*R,r[2]=u*g+m*y+x*M,r[5]=u*d+m*_+x*S,r[8]=u*p+m*v+x*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,m=c*r-o*l,x=e*f+i*u+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=f*g,t[1]=(s*c-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=u*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=m*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(uu.makeScale(t,e)),this}rotate(t){return this.premultiply(uu.makeRotation(-t)),this}translate(t,e){return this.premultiply(uu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uu=new re;function cf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ko(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zp(){let n=Ko("canvas");return n.style.display="block",n}var Rd={};function Kr(n){n in Rd||(Rd[n]=!0,console.warn(n))}function Jp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Pd=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Id=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dg(){let n={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pe&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(s.r=$r(s.r),s.g=$r(s.g),s.b=$r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===os?Zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Kr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Kr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ts]:{primaries:t,whitePoint:i,transfer:Zo,toXYZ:Pd,fromXYZ:Id,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:jn},outputColorSpaceConfig:{drawingBufferColorSpace:jn}},[jn]:{primaries:t,whitePoint:i,transfer:Pe,toXYZ:Pd,fromXYZ:Id,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:jn}}}),n}var ve=Dg();function ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $r(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ur,kl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ur===void 0&&(Ur=Ko("canvas")),Ur.width=t.width,Ur.height=t.height;let s=Ur.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ur}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ko("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ji(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ji(e[i]/255)*255):e[i]=ji(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kg=0,jr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=co(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fu(s[o].image)):r.push(fu(s[o]))}else r=fu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function fu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?kl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ug=0,du=new U,Wn=class n extends es{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ws,s=ws,r=pn,o=ki,a=ei,l=Xn,c=n.DEFAULT_ANISOTROPY,h=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=co(),this.name="",this.source=new jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(du).x}get height(){return this.source.getSize(du).y}get depth(){return this.source.getSize(du).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zr:t.x=t.x-Math.floor(t.x);break;case ws:t.x=t.x<0?0:1;break;case Il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zr:t.y=t.y-Math.floor(t.y);break;case ws:t.y=t.y<0?0:1;break;case Il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Qu;Wn.DEFAULT_ANISOTROPY=1;var ye=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],x=l[9],g=l[2],d=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(x-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(x+d)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(m+1)/2,M=(p+1)/2,S=(h+u)/4,R=(f+g)/4,C=(x+d)/4;return _>v&&_>M?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=S/i,r=R/i):v>M?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=C/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=R/r,s=C/r),this.set(i,s,r,e),this}let y=Math.sqrt((d-x)*(d-x)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(d-x)/y,this.y=(f-g)/y,this.z=(u-h)/y,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ul=class extends es{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Wn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new jr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends Ul{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},jo=class extends Wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nl=class extends Wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qe=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sl.copy(i.boundingBox)),sl.applyMatrix4(t.matrixWorld),this.union(sl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bo),rl.subVectors(this.max,Bo),Nr.subVectors(t.a,Bo),Fr.subVectors(t.b,Bo),zr.subVectors(t.c,Bo),gs.subVectors(Fr,Nr),xs.subVectors(zr,Fr),Js.subVectors(Nr,zr);let e=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-Js.z,Js.y,gs.z,0,-gs.x,xs.z,0,-xs.x,Js.z,0,-Js.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-Js.y,Js.x,0];return!pu(e,Nr,Fr,zr,rl)||(e=[1,0,0,0,1,0,0,0,1],!pu(e,Nr,Fr,zr,rl))?!1:(ol.crossVectors(gs,xs),e=[ol.x,ol.y,ol.z],pu(e,Nr,Fr,zr,rl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yi=[new U,new U,new U,new U,new U,new U,new U,new U],mi=new U,sl=new Qe,Nr=new U,Fr=new U,zr=new U,gs=new U,xs=new U,Js=new U,Bo=new U,rl=new U,ol=new U,Ks=new U;function pu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ks.fromArray(n,r);let a=s.x*Math.abs(Ks.x)+s.y*Math.abs(Ks.y)+s.z*Math.abs(Ks.z),l=t.dot(Ks),c=e.dot(Ks),h=i.dot(Ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ng=new Qe,Vo=new U,mu=new U,Qn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ng.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vo.subVectors(t,this.center);let e=Vo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Vo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vo.copy(t.center).add(mu)),this.expandByPoint(Vo.copy(t.center).sub(mu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$i=new U,gu=new U,al=new U,ys=new U,xu=new U,ll=new U,yu=new U,nr=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){gu.copy(t).add(e).multiplyScalar(.5),al.copy(e).sub(t).normalize(),ys.copy(this.origin).sub(gu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(al),a=ys.dot(this.direction),l=-ys.dot(al),c=ys.lengthSq(),h=Math.abs(1-o*o),f,u,m,x;if(h>0)if(f=o*l-a,u=o*a-l,x=r*h,f>=0)if(u>=-x)if(u<=x){let g=1/h;f*=g,u*=g,m=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(gu).addScaledVector(al,u),m}intersectSphere(t,e){$i.subVectors(t.center,this.origin);let i=$i.dot(this.direction),s=$i.dot($i)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,i,s,r){xu.subVectors(e,t),ll.subVectors(i,t),yu.crossVectors(xu,ll);let o=this.direction.dot(yu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ys.subVectors(this.origin,t);let l=a*this.direction.dot(ll.crossVectors(ys,ll));if(l<0)return null;let c=a*this.direction.dot(xu.cross(ys));if(c<0||l+c>o)return null;let h=-a*ys.dot(yu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},te=class n{constructor(t,e,i,s,r,o,a,l,c,h,f,u,m,x,g,d){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,m,x,g,d)}set(t,e,i,s,r,o,a,l,c,h,f,u,m,x,g,d){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=m,p[7]=x,p[11]=g,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Or.setFromMatrixColumn(t,0).length(),r=1/Or.setFromMatrixColumn(t,1).length(),o=1/Or.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,m=o*f,x=a*h,g=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+x*c,e[5]=u-g*c,e[9]=-a*l,e[2]=g-u*c,e[6]=x+m*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,m=l*f,x=c*h,g=c*f;e[0]=u+g*a,e[4]=x*a-m,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-x,e[6]=g+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,m=l*f,x=c*h,g=c*f;e[0]=u-g*a,e[4]=-o*f,e[8]=x+m*a,e[1]=m+x*a,e[5]=o*h,e[9]=g-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,m=o*f,x=a*h,g=a*f;e[0]=l*h,e[4]=x*c-m,e[8]=u*c+g,e[1]=l*f,e[5]=g*c+u,e[9]=m*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,m=o*c,x=a*l,g=a*c;e[0]=l*h,e[4]=g-u*f,e[8]=x*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*f+x,e[10]=u-g*f}else if(t.order==="XZY"){let u=o*l,m=o*c,x=a*l,g=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+g,e[5]=o*h,e[9]=m*f-x,e[2]=x*f-m,e[6]=a*h,e[10]=g*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fg,t,zg)}lookAt(t,e,i){let s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),vs.crossVectors(i,Jn),vs.lengthSq()===0&&(Math.abs(i.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),vs.crossVectors(i,Jn)),vs.normalize(),cl.crossVectors(Jn,vs),s[0]=vs.x,s[4]=cl.x,s[8]=Jn.x,s[1]=vs.y,s[5]=cl.y,s[9]=Jn.y,s[2]=vs.z,s[6]=cl.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],m=i[13],x=i[2],g=i[6],d=i[10],p=i[14],y=i[3],_=i[7],v=i[11],M=i[15],S=s[0],R=s[4],C=s[8],b=s[12],T=s[1],I=s[5],N=s[9],O=s[13],H=s[2],J=s[6],$=s[10],st=s[14],q=s[3],lt=s[7],_t=s[11],gt=s[15];return r[0]=o*S+a*T+l*H+c*q,r[4]=o*R+a*I+l*J+c*lt,r[8]=o*C+a*N+l*$+c*_t,r[12]=o*b+a*O+l*st+c*gt,r[1]=h*S+f*T+u*H+m*q,r[5]=h*R+f*I+u*J+m*lt,r[9]=h*C+f*N+u*$+m*_t,r[13]=h*b+f*O+u*st+m*gt,r[2]=x*S+g*T+d*H+p*q,r[6]=x*R+g*I+d*J+p*lt,r[10]=x*C+g*N+d*$+p*_t,r[14]=x*b+g*O+d*st+p*gt,r[3]=y*S+_*T+v*H+M*q,r[7]=y*R+_*I+v*J+M*lt,r[11]=y*C+_*N+v*$+M*_t,r[15]=y*b+_*O+v*st+M*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],m=t[14],x=t[3],g=t[7],d=t[11],p=t[15];return x*(+r*l*f-s*c*f-r*a*u+i*c*u+s*a*m-i*l*m)+g*(+e*l*m-e*c*u+r*o*u-s*o*m+s*c*h-r*l*h)+d*(+e*c*f-e*a*m-r*o*f+i*o*m+r*a*h-i*c*h)+p*(-s*a*h-e*l*f+e*a*u+s*o*f-i*o*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],m=t[11],x=t[12],g=t[13],d=t[14],p=t[15],y=f*d*c-g*u*c+g*l*m-a*d*m-f*l*p+a*u*p,_=x*u*c-h*d*c-x*l*m+o*d*m+h*l*p-o*u*p,v=h*g*c-x*f*c+x*a*m-o*g*m-h*a*p+o*f*p,M=x*f*l-h*g*l-x*a*u+o*g*u+h*a*d-o*f*d,S=e*y+i*_+s*v+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return t[0]=y*R,t[1]=(g*u*r-f*d*r-g*s*m+i*d*m+f*s*p-i*u*p)*R,t[2]=(a*d*r-g*l*r+g*s*c-i*d*c-a*s*p+i*l*p)*R,t[3]=(f*l*r-a*u*r-f*s*c+i*u*c+a*s*m-i*l*m)*R,t[4]=_*R,t[5]=(h*d*r-x*u*r+x*s*m-e*d*m-h*s*p+e*u*p)*R,t[6]=(x*l*r-o*d*r-x*s*c+e*d*c+o*s*p-e*l*p)*R,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*m+e*l*m)*R,t[8]=v*R,t[9]=(x*f*r-h*g*r-x*i*m+e*g*m+h*i*p-e*f*p)*R,t[10]=(o*g*r-x*a*r+x*i*c-e*g*c-o*i*p+e*a*p)*R,t[11]=(h*a*r-o*f*r-h*i*c+e*f*c+o*i*m-e*a*m)*R,t[12]=M*R,t[13]=(h*g*s-x*f*s+x*i*u-e*g*u-h*i*d+e*f*d)*R,t[14]=(x*a*s-o*g*s-x*i*l+e*g*l+o*i*d-e*a*d)*R,t[15]=(o*f*s-h*a*s+h*i*l-e*f*l-o*i*u+e*a*u)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,m=r*h,x=r*f,g=o*h,d=o*f,p=a*f,y=l*c,_=l*h,v=l*f,M=i.x,S=i.y,R=i.z;return s[0]=(1-(g+p))*M,s[1]=(m+v)*M,s[2]=(x-_)*M,s[3]=0,s[4]=(m-v)*S,s[5]=(1-(u+p))*S,s[6]=(d+y)*S,s[7]=0,s[8]=(x+_)*R,s[9]=(d-y)*R,s[10]=(1-(u+g))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Or.set(s[0],s[1],s[2]).length(),o=Or.set(s[4],s[5],s[6]).length(),a=Or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],gi.copy(this);let c=1/r,h=1/o,f=1/a;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=f,gi.elements[9]*=f,gi.elements[10]*=f,e.setFromRotationMatrix(gi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=yi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),m=(i+s)/(i-s),x,g;if(l)x=r/(o-r),g=o*r/(o-r);else if(a===yi)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Jo)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=yi,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),m=-(i+s)/(i-s),x,g;if(l)x=1/(o-r),g=o/(o-r);else if(a===yi)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===Jo)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Or=new U,gi=new te,Fg=new U(0,0,0),zg=new U(1,1,1),vs=new U,cl=new U,Jn=new U,Ld=new te,Dd=new xn,An=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ld.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ld,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dd.setFromEuler(this),this.setFromQuaternion(Dd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Og=0,kd=new U,Br=new xn,Zi=new te,hl=new U,Ho=new U,Bg=new U,Vg=new xn,Ud=new U(1,0,0),Nd=new U(0,1,0),Fd=new U(0,0,1),zd={type:"added"},Hg={type:"removed"},Vr={type:"childadded",child:null},vu={type:"childremoved",child:null},De=class n extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new An,i=new xn,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new re}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.multiply(Br),this}rotateOnWorldAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.premultiply(Br),this}rotateX(t){return this.rotateOnAxis(Ud,t)}rotateY(t){return this.rotateOnAxis(Nd,t)}rotateZ(t){return this.rotateOnAxis(Fd,t)}translateOnAxis(t,e){return kd.copy(t).applyQuaternion(this.quaternion),this.position.add(kd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ud,t)}translateY(t){return this.translateOnAxis(Nd,t)}translateZ(t){return this.translateOnAxis(Fd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?hl.copy(t):hl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(Ho,hl,this.up):Zi.lookAt(hl,Ho,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(Zi),this.quaternion.premultiply(Br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zd),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hg),vu.child=t,this.dispatchEvent(vu),vu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zd),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,t,Bg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,Vg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),m=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};De.DEFAULT_UP=new U(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xi=new U,Ji=new U,_u=new U,Ki=new U,Hr=new U,Gr=new U,Od=new U,Mu=new U,bu=new U,wu=new U,Su=new ye,Tu=new ye,Eu=new ye,bs=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),xi.subVectors(t,e),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){xi.subVectors(s,e),Ji.subVectors(i,e),_u.subVectors(t,e);let o=xi.dot(xi),a=xi.dot(Ji),l=xi.dot(_u),c=Ji.dot(Ji),h=Ji.dot(_u),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(c*l-a*h)*u,x=(o*h-a*l)*u;return r.set(1-m-x,x,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(o,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Su.setScalar(0),Tu.setScalar(0),Eu.setScalar(0),Su.fromBufferAttribute(t,e),Tu.fromBufferAttribute(t,i),Eu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Su,r.x),o.addScaledVector(Tu,r.y),o.addScaledVector(Eu,r.z),o}static isFrontFacing(t,e,i,s){return xi.subVectors(i,e),Ji.subVectors(t,e),xi.cross(Ji).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),xi.cross(Ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Hr.subVectors(s,i),Gr.subVectors(r,i),Mu.subVectors(t,i);let l=Hr.dot(Mu),c=Gr.dot(Mu);if(l<=0&&c<=0)return e.copy(i);bu.subVectors(t,s);let h=Hr.dot(bu),f=Gr.dot(bu);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Hr,o);wu.subVectors(t,r);let m=Hr.dot(wu),x=Gr.dot(wu);if(x>=0&&m<=x)return e.copy(r);let g=m*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(i).addScaledVector(Gr,a);let d=h*x-m*f;if(d<=0&&f-h>=0&&m-x>=0)return Od.subVectors(r,s),a=(f-h)/(f-h+(m-x)),e.copy(s).addScaledVector(Od,a);let p=1/(d+g+u);return o=g*p,a=u*p,e.copy(i).addScaledVector(Hr,o).addScaledVector(Gr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_s={h:0,s:0,l:0},ul={h:0,s:0,l:0};function Au(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=jn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ve.workingColorSpace){if(t=Lg(t,1),e=xe(e,0,1),i=xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Au(o,r,t+1/3),this.g=Au(o,r,t),this.b=Au(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=jn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=jn){let i=Kp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}copyLinearToSRGB(t){return this.r=$r(t.r),this.g=$r(t.g),this.b=$r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=jn){return ve.workingToColorSpace(Tn.copy(this),t),Math.round(xe(Tn.r*255,0,255))*65536+Math.round(xe(Tn.g*255,0,255))*256+Math.round(xe(Tn.b*255,0,255))}getHexString(t=jn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(Tn.copy(this),e);let i=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=jn){ve.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,i=Tn.g,s=Tn.b;return t!==jn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(_s),this.setHSL(_s.h+t,_s.s+e,_s.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(_s),t.getHSL(ul);let i=cu(_s.h,ul.h,e),s=cu(_s.s,ul.s,e),r=cu(_s.l,ul.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new yt;yt.NAMES=Kp;var Gg=0,Pi=class extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=co(),this.name="",this.type="Material",this.blending=vi,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rl,this.blendDst=Pl,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==vi&&(i.blending=this.blending),this.side!==Qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Rl&&(i.blendSrc=this.blendSrc),this.blendDst!==Pl&&(i.blendDst=this.blendDst),this.blendEquation!==Ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==er&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ou&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ns=class extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var on=new U,fl=new Zt,Wg=0,Ie=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Bu,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fl.fromBufferAttribute(this,e),fl.applyMatrix3(t),this.setXY(e,fl.x,fl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Oo(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Gn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Oo(e,this.array)),e}setX(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Oo(e,this.array)),e}setY(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Oo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Oo(e,this.array)),e}setW(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Gn(e,this.array),i=Gn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Gn(e,this.array),i=Gn(i,this.array),s=Gn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Gn(e,this.array),i=Gn(i,this.array),s=Gn(s,this.array),r=Gn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bu&&(t.usage=this.usage),t}};var ir=class extends Ie{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Qo=class extends Ie{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ue=class extends Ie{constructor(t,e,i){super(new Float32Array(t),e,i)}},Xg=0,li=new te,Cu=new De,Wr=new U,Kn=new Qe,Go=new Qe,dn=new U,Ce=class n extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=co(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cf(t)?Qo:ir)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new re().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,i){return li.makeTranslation(t,e,i),this.applyMatrix4(li),this}scale(t,e,i){return li.makeScale(t,e,i),this.applyMatrix4(li),this}lookAt(t){return Cu.lookAt(t),Cu.updateMatrix(),this.applyMatrix4(Cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Go.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(Kn.min,Go.min),Kn.expandByPoint(dn),dn.addVectors(Kn.max,Go.max),Kn.expandByPoint(dn)):(Kn.expandByPoint(Go.min),Kn.expandByPoint(Go.max))}Kn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(dn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)dn.fromBufferAttribute(a,c),l&&(Wr.fromBufferAttribute(t,c),dn.add(Wr)),s=Math.max(s,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new U,l[C]=new U;let c=new U,h=new U,f=new U,u=new Zt,m=new Zt,x=new Zt,g=new U,d=new U;function p(C,b,T){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,T),u.fromBufferAttribute(r,C),m.fromBufferAttribute(r,b),x.fromBufferAttribute(r,T),h.sub(c),f.sub(c),m.sub(u),x.sub(u);let I=1/(m.x*x.y-x.x*m.y);isFinite(I)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(I),d.copy(f).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(I),a[C].add(g),a[b].add(g),a[T].add(g),l[C].add(d),l[b].add(d),l[T].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,b=y.length;C<b;++C){let T=y[C],I=T.start,N=T.count;for(let O=I,H=I+N;O<H;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let _=new U,v=new U,M=new U,S=new U;function R(C){M.fromBufferAttribute(s,C),S.copy(M);let b=a[C];_.copy(b),_.sub(M.multiplyScalar(M.dot(b))).normalize(),v.crossVectors(S,b);let I=v.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,I)}for(let C=0,b=y.length;C<b;++C){let T=y[C],I=T.start,N=T.count;for(let O=I,H=I+N;O<H;O+=3)R(t.getX(O+0)),R(t.getX(O+1)),R(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,f=new U;if(t)for(let u=0,m=t.count;u<m;u+=3){let x=t.getX(u+0),g=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,d),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,d),a.add(h),l.add(h),c.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),m=0,x=0;for(let g=0,d=l.length;g<d;g++){a.isInterleavedBufferAttribute?m=l[g]*a.data.stride+a.offset:m=l[g]*h;for(let p=0;p<h;p++)u[x++]=c[m++]}return new Ie(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=t(u,i);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bd=new te,js=new nr,dl=new Qn,Vd=new U,pl=new U,ml=new U,gl=new U,Ru=new U,xl=new U,Hd=new U,yl=new U,me=class extends De{constructor(t=new Ce,e=new ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){xl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Ru.fromBufferAttribute(f,t),o?xl.addScaledVector(Ru,h):xl.addScaledVector(Ru.sub(e),h))}e.add(xl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),dl.copy(i.boundingSphere),dl.applyMatrix4(r),js.copy(t.ray).recast(t.near),!(dl.containsPoint(js.origin)===!1&&(js.intersectSphere(dl,Vd)===null||js.origin.distanceToSquared(Vd)>(t.far-t.near)**2))&&(Bd.copy(r).invert(),js.copy(t.ray).applyMatrix4(Bd),!(i.boundingBox!==null&&js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,js)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=u.length;x<g;x++){let d=u[x],p=o[d.materialIndex],y=Math.max(d.start,m.start),_=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let v=y,M=_;v<M;v+=3){let S=a.getX(v),R=a.getX(v+1),C=a.getX(v+2);s=vl(this,p,t,i,c,h,f,S,R,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),g=Math.min(a.count,m.start+m.count);for(let d=x,p=g;d<p;d+=3){let y=a.getX(d),_=a.getX(d+1),v=a.getX(d+2);s=vl(this,o,t,i,c,h,f,y,_,v),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=u.length;x<g;x++){let d=u[x],p=o[d.materialIndex],y=Math.max(d.start,m.start),_=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let v=y,M=_;v<M;v+=3){let S=v,R=v+1,C=v+2;s=vl(this,p,t,i,c,h,f,S,R,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let d=x,p=g;d<p;d+=3){let y=d,_=d+1,v=d+2;s=vl(this,o,t,i,c,h,f,y,_,v),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function qg(n,t,e,i,s,r,o,a){let l;if(t.side===vn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Qi,a),l===null)return null;yl.copy(a),yl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(yl);return c<e.near||c>e.far?null:{distance:c,point:yl.clone(),object:n}}function vl(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,pl),n.getVertexPosition(l,ml),n.getVertexPosition(c,gl);let h=qg(n,t,e,i,pl,ml,gl,Hd);if(h){let f=new U;bs.getBarycoord(Hd,pl,ml,gl,f),s&&(h.uv=bs.getInterpolatedAttribute(s,a,l,c,f,new Zt)),r&&(h.uv1=bs.getInterpolatedAttribute(r,a,l,c,f,new Zt)),o&&(h.normal=bs.getInterpolatedAttribute(o,a,l,c,f,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new U,materialIndex:0};bs.getNormal(pl,ml,gl,u.normal),h.face=u,h.barycoord=f}return h}var Qr=class n extends Ce{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,m=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(f,2));function x(g,d,p,y,_,v,M,S,R,C,b){let T=v/R,I=M/C,N=v/2,O=M/2,H=S/2,J=R+1,$=C+1,st=0,q=0,lt=new U;for(let _t=0;_t<$;_t++){let gt=_t*I-O;for(let Kt=0;Kt<J;Kt++){let we=Kt*T-N;lt[g]=we*y,lt[d]=gt*_,lt[p]=H,c.push(lt.x,lt.y,lt.z),lt[g]=0,lt[d]=0,lt[p]=S>0?1:-1,h.push(lt.x,lt.y,lt.z),f.push(Kt/R),f.push(1-_t/C),st+=1}}for(let _t=0;_t<C;_t++)for(let gt=0;gt<R;gt++){let Kt=u+gt+J*_t,we=u+gt+J*(_t+1),ke=u+(gt+1)+J*(_t+1),ge=u+(gt+1)+J*_t;l.push(Kt,we,ge),l.push(we,ke,ge),q+=6}a.addGroup(m,q,b),m+=q,u+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function fr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Cn(n){let t={};for(let e=0;e<n.length;e++){let i=fr(n[e]);for(let s in i)t[s]=i[s]}return t}function Yg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function hf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var $c={clone:fr,merge:Cn},$g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$g,this.fragmentShader=Zg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fr(t.uniforms),this.uniformsGroups=Yg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ta=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ms=new U,Gd=new Zt,Wd=new Zt,gn=class extends ta{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Dl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dl*2*Math.atan(Math.tan(lu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z)}getViewSize(t,e){return this.getViewBounds(t,Gd,Wd),e.subVectors(Wd,Gd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lu*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Xr=-90,qr=1,Fl=class extends De{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Xr,qr,t,e);s.layers=this.layers,this.add(s);let r=new gn(Xr,qr,t,e);r.layers=this.layers,this.add(r);let o=new gn(Xr,qr,t,e);o.layers=this.layers,this.add(o);let a=new gn(Xr,qr,t,e);a.layers=this.layers,this.add(a);let l=new gn(Xr,qr,t,e);l.layers=this.layers,this.add(l);let c=new gn(Xr,qr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===yi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},ea=class extends Wn{constructor(t=[],e=hr,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zl=class extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ea(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qr(5,5,5),r=new Ve({name:"CubemapFromEquirect",uniforms:fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:ss});r.uniforms.tEquirect.value=e;let o=new me(s,r),a=e.minFilter;return e.minFilter===ki&&(e.minFilter=pn),new Fl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ee=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jg={type:"move"},to=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let d=e.getJointPose(g,i),p=this._getHandJoint(c,g);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,x=.005;c.inputState.pinching&&u>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ee;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},na=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new yt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var eo=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Xd=new U,qd=new ye,Yd=new ye,Kg=new U,$d=new te,_l=new U,Pu=new Qn,Zd=new te,Iu=new nr,ia=class extends me{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Uu,this.bindMatrix=new te,this.bindMatrixInverse=new te,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qe),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,_l),this.boundingBox.expandByPoint(_l)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,_l),this.boundingSphere.expandByPoint(_l)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pu.copy(this.boundingSphere),Pu.applyMatrix4(s),t.ray.intersectsSphere(Pu)!==!1&&(Zd.copy(s).invert(),Iu.copy(t.ray).applyMatrix4(Zd),!(this.boundingBox!==null&&Iu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Iu)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ye,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Uu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;qd.fromBufferAttribute(s.attributes.skinIndex,t),Yd.fromBufferAttribute(s.attributes.skinWeight,t),Xd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Yd.getComponent(r);if(o!==0){let a=qd.getComponent(r);$d.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(Kg.copy(Xd).applyMatrix4($d),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Ol=class extends De{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ii=class extends Wn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=En,h=En,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jd=new te,jg=new te,sa=class n{constructor(t=[],e=[]){this.uuid=co(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new te)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new te;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:jg;Jd.multiplyMatrices(a,e[r]),Jd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Ii(e,t,t,ei,hi);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ol),this.bones.push(o),this.boneInverses.push(new te().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},ra=class extends Ie{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Yr=new te,Kd=new te,Ml=[],jd=new Qe,Qg=new te,Wo=new me,Xo=new Qn,On=class extends me{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ra(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Qg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qe),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Yr),jd.copy(t.boundingBox).applyMatrix4(Yr),this.boundingBox.union(jd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Yr),Xo.copy(t.boundingSphere).applyMatrix4(Yr),this.boundingSphere.union(Xo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Wo.geometry=this.geometry,Wo.material=this.material,Wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(i),t.ray.intersectsSphere(Xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yr),Kd.multiplyMatrices(i,Yr),Wo.matrixWorld=Kd,Wo.raycast(t,Ml);for(let o=0,a=Ml.length;o<a;o++){let l=Ml[o];l.instanceId=r,l.object=this,e.push(l)}Ml.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ra(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ii(new Float32Array(s*this.count),s,this.count,pc,hi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Lu=new U,t1=new U,e1=new re,ci=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Lu.subVectors(i,e).cross(t1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Lu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||e1.getNormalMatrix(t),s=this.coplanarPoint(Lu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qs=new Qn,n1=new Zt(.5,.5),bl=new U,no=class{constructor(t=new ci,e=new ci,i=new ci,s=new ci,r=new ci,o=new ci){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=yi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],m=r[7],x=r[8],g=r[9],d=r[10],p=r[11],y=r[12],_=r[13],v=r[14],M=r[15];if(s[0].setComponents(c-o,m-h,p-x,M-y).normalize(),s[1].setComponents(c+o,m+h,p+x,M+y).normalize(),s[2].setComponents(c+a,m+f,p+g,M+_).normalize(),s[3].setComponents(c-a,m-f,p-g,M-_).normalize(),i)s[4].setComponents(l,u,d,v).normalize(),s[5].setComponents(c-l,m-u,p-d,M-v).normalize();else if(s[4].setComponents(c-l,m-u,p-d,M-v).normalize(),e===yi)s[5].setComponents(c+l,m+u,p+d,M+v).normalize();else if(e===Jo)s[5].setComponents(l,u,d,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(t){Qs.center.set(0,0,0);let e=n1.distanceTo(t.center);return Qs.radius=.7071067811865476+e,Qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(bl.x=s.normal.x>0?t.max.x:t.min.x,bl.y=s.normal.y>0?t.max.y:t.min.y,bl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Bl=class extends Pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qd=new te,Vu=new nr,wl=new Qn,Sl=new U,is=class extends De{constructor(t=new Ce,e=new Bl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wl.copy(i.boundingSphere),wl.applyMatrix4(s),wl.radius+=r,t.ray.intersectsSphere(wl)===!1)return;Qd.copy(s).invert(),Vu.copy(t.ray).applyMatrix4(Qd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let x=u,g=m;x<g;x++){let d=c.getX(x);Sl.fromBufferAttribute(f,d),tp(Sl,d,l,s,t,e,this)}}else{let u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=u,g=m;x<g;x++)Sl.fromBufferAttribute(f,x),tp(Sl,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function tp(n,t,e,i,s,r,o){let a=Vu.distanceSqToPoint(n);if(a<e){let l=new U;Vu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var sr=class extends Wn{constructor(t,e,i=Ui,s,r,o,a=En,l=En,c,h=Jr,f=1){if(h!==Jr&&h!==lo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},oa=class extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var aa=class n extends Ce{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,h=new Zt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let m=i+f/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(a,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},io=class n extends Ce{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],x=0,g=[],d=i/2,p=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ue(f,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(m,2));function y(){let v=new U,M=new U,S=0,R=(e-t)/i;for(let C=0;C<=r;C++){let b=[],T=C/r,I=T*(e-t)+t;for(let N=0;N<=s;N++){let O=N/s,H=O*l+a,J=Math.sin(H),$=Math.cos(H);M.x=I*J,M.y=-T*i+d,M.z=I*$,f.push(M.x,M.y,M.z),v.set(J,R,$).normalize(),u.push(v.x,v.y,v.z),m.push(O,1-T),b.push(x++)}g.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){let T=g[b][C],I=g[b+1][C],N=g[b+1][C+1],O=g[b][C+1];(t>0||b!==0)&&(h.push(T,I,O),S+=3),(e>0||b!==r-1)&&(h.push(I,N,O),S+=3)}c.addGroup(p,S,0),p+=S}function _(v){let M=x,S=new Zt,R=new U,C=0,b=v===!0?t:e,T=v===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,d*T,0),u.push(0,T,0),m.push(.5,.5),x++;let I=x;for(let N=0;N<=s;N++){let H=N/s*l+a,J=Math.cos(H),$=Math.sin(H);R.x=b*$,R.y=d*T,R.z=b*J,f.push(R.x,R.y,R.z),u.push(0,T,0),S.x=J*.5+.5,S.y=$*.5*T+.5,m.push(S.x,S.y),x++}for(let N=0;N<s;N++){let O=M+N,H=I+N;v===!0?h.push(H,H+1,O):h.push(H+1,H,O),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function i1(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=jp(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=l1(n,t,r,e)),n.length>80*e){a=1/0,l=1/0;let h=-1/0,f=-1/0;for(let u=e;u<s;u+=e){let m=n[u],x=n[u+1];m<a&&(a=m),x<l&&(l=x),m>h&&(h=m),x>f&&(f=x)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return la(r,o,e,a,l,c,0),o}function jp(n,t,e,i,s){let r;if(s===v1(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=ep(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=ep(o/i|0,n[o],n[o+1],r);return r&&so(r,r.next)&&(ha(r),r=r.next),r}function rr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(so(e,e.next)||Ze(e.prev,e,e.next)===0)){if(ha(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function la(n,t,e,i,s,r,o){if(!n)return;!o&&r&&d1(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?r1(n,i,s,r):s1(n)){t.push(l.i,n.i,c.i),ha(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=o1(rr(n),t),la(n,t,e,i,s,r,2)):o===2&&a1(n,t,e,i,s,r):la(rr(n),t,e,i,s,r,1);break}}}function s1(n){let t=n.prev,e=n,i=n.next;if(Ze(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),m=Math.max(a,l,c),x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=u&&x.y>=f&&x.y<=m&&Yo(s,a,r,l,o,c,x.x,x.y)&&Ze(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function r1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ze(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,m=Math.min(a,l,c),x=Math.min(h,f,u),g=Math.max(a,l,c),d=Math.max(h,f,u),p=Hu(m,x,t,e,i),y=Hu(g,d,t,e,i),_=n.prevZ,v=n.nextZ;for(;_&&_.z>=p&&v&&v.z<=y;){if(_.x>=m&&_.x<=g&&_.y>=x&&_.y<=d&&_!==s&&_!==o&&Yo(a,h,l,f,c,u,_.x,_.y)&&Ze(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=m&&v.x<=g&&v.y>=x&&v.y<=d&&v!==s&&v!==o&&Yo(a,h,l,f,c,u,v.x,v.y)&&Ze(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=m&&_.x<=g&&_.y>=x&&_.y<=d&&_!==s&&_!==o&&Yo(a,h,l,f,c,u,_.x,_.y)&&Ze(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=m&&v.x<=g&&v.y>=x&&v.y<=d&&v!==s&&v!==o&&Yo(a,h,l,f,c,u,v.x,v.y)&&Ze(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function o1(n,t){let e=n;do{let i=e.prev,s=e.next.next;!so(i,s)&&tm(i,e,e.next,s)&&ca(i,s)&&ca(s,i)&&(t.push(i.i,e.i,s.i),ha(e),ha(e.next),e=n=s),e=e.next}while(e!==n);return rr(e)}function a1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&g1(o,a)){let l=em(o,a);o=rr(o,o.next),l=rr(l,l.next),la(o,t,e,i,s,r,0),la(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function l1(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=jp(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(m1(c))}s.sort(c1);for(let r=0;r<s.length;r++)e=h1(s[r],e);return e}function c1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function h1(n,t){let e=u1(n,t);if(!e)return t;let i=em(e,n);return rr(i,i.next),rr(e,e.next)}function u1(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(so(n,e))return e;do{if(so(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Qp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);ca(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&f1(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function f1(n,t){return Ze(n.prev,n,t.prev)<0&&Ze(t.next,n,n.next)<0}function d1(n,t,e,i){let s=n;do s.z===0&&(s.z=Hu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,p1(s)}function p1(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Hu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function m1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Qp(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Yo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Qp(n,t,e,i,s,r,o,a)}function g1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!x1(n,t)&&(ca(n,t)&&ca(t,n)&&y1(n,t)&&(Ze(n.prev,n,t.prev)||Ze(n,t.prev,t))||so(n,t)&&Ze(n.prev,n,n.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function so(n,t){return n.x===t.x&&n.y===t.y}function tm(n,t,e,i){let s=El(Ze(n,t,e)),r=El(Ze(n,t,i)),o=El(Ze(e,i,n)),a=El(Ze(e,i,t));return!!(s!==r&&o!==a||s===0&&Tl(n,e,t)||r===0&&Tl(n,i,t)||o===0&&Tl(e,n,i)||a===0&&Tl(e,t,i))}function Tl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function El(n){return n>0?1:n<0?-1:0}function x1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&tm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ca(n,t){return Ze(n.prev,n,n.next)<0?Ze(n,t,n.next)>=0&&Ze(n,n.prev,t)>=0:Ze(n,t,n.prev)<0||Ze(n,n.next,t)<0}function y1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function em(n,t){let e=Gu(n.i,n.x,n.y),i=Gu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ep(n,t,e,i){let s=Gu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ha(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Gu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function v1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Wu=class{static triangulate(t,e,i=2){return i1(t,e,i)}},ua=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];np(t),ip(i,t);let o=t.length;e.forEach(np);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ip(i,e[l]);let a=Wu.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function np(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ip(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Es=class n extends Ce{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,m=[],x=[],g=[],d=[];for(let p=0;p<h;p++){let y=p*u-o;for(let _=0;_<c;_++){let v=_*f-r;x.push(v,-y,0),g.push(0,0,1),d.push(_/a),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let _=y+c*p,v=y+c*(p+1),M=y+1+c*(p+1),S=y+1+c*p;m.push(_,v,S),m.push(v,M,S)}this.setIndex(m),this.setAttribute("position",new ue(x,3)),this.setAttribute("normal",new ue(g,3)),this.setAttribute("uv",new ue(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},As=class n extends Ce{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,m=new U,x=new Zt;for(let g=0;g<=s;g++){for(let d=0;d<=i;d++){let p=r+d/i*o;m.x=f*Math.cos(p),m.y=f*Math.sin(p),l.push(m.x,m.y,m.z),c.push(0,0,1),x.x=(m.x/e+1)/2,x.y=(m.y/e+1)/2,h.push(x.x,x.y)}f+=u}for(let g=0;g<s;g++){let d=g*(i+1);for(let p=0;p<i;p++){let y=p+d,_=y,v=y+i+1,M=y+i+2,S=y+1;a.push(_,v,S),a.push(v,M,S)}}this.setIndex(a),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var fa=class n extends Ce{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new U,u=new U,m=[],x=[],g=[],d=[];for(let p=0;p<=i;p++){let y=[],_=p/i,v=0;p===0&&o===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){let S=M/e;f.x=-t*Math.cos(s+S*r)*Math.sin(o+_*a),f.y=t*Math.cos(o+_*a),f.z=t*Math.sin(s+S*r)*Math.sin(o+_*a),x.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),d.push(S+v,1-_),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let _=h[p][y+1],v=h[p][y],M=h[p+1][y],S=h[p+1][y+1];(p!==0||o>0)&&m.push(_,v,S),(p!==i-1||l<Math.PI)&&m.push(v,M,S)}this.setIndex(m),this.setAttribute("position",new ue(x,3)),this.setAttribute("normal",new ue(g,3)),this.setAttribute("uv",new ue(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var da=class extends Ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Li=class extends Pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var or=class extends Pi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ro=class extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vl=class extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Al(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function _1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ar=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hl=class extends ar{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nu,endingEnd:Nu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fu:r=t,a=2*e-i;break;case zu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Fu:o=t,l=2*i-e;break;case zu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,x=(i-e)/(s-e),g=x*x,d=g*x,p=-u*d+2*u*g-u*x,y=(1+u)*d+(-1.5-2*u)*g+(-.5+u)*x+1,_=(-1-m)*d+(1.5+m)*g+.5*x,v=m*d-m*g;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+y*o[c+M]+_*o[l+M]+v*o[f+M];return r}},Gl=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Wl=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ti=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Al(e,this.TimeBufferType),this.values=Al(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Al(t.times,Array),values:Al(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case $o:e=this.InterpolantFactoryMethodDiscrete;break;case Ll:e=this.InterpolantFactoryMethodLinear;break;case Cl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $o;case this.InterpolantFactoryMethodLinear:return Ll;case this.InterpolantFactoryMethodSmooth:return Cl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&_1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Cl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,m=f+i;for(let x=0;x!==i;++x){let g=e[f+x];if(g!==e[u+x]||g!==e[m+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let m=0;m!==i;++m)e[u+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Ll;var Cs=class extends ti{constructor(t,e,i){super(t,e,i)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=$o;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}};Xl.prototype.ValueTypeName="color";var ql=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}};ql.prototype.ValueTypeName="number";var Yl=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)xn.slerpFlat(r,0,o,c-a,o,c,l);return r}},pa=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}};pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends ti{constructor(t,e,i){super(t,e,i)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=$o;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}};$l.prototype.ValueTypeName="vector";var Zl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],x=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},nm=new Zl,Jl=class{constructor(t){this.manager=t!==void 0?t:nm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=class extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ma=class extends lr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Du=new te,sp=new U,rp=new U,Kl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new no,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;sp.setFromMatrixPosition(t.matrixWorld),e.position.copy(sp),rp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rp),e.updateMatrixWorld(),Du.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Du,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Du)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var op=new te,qo=new U,ku=new U,Xu=class extends Kl{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Zt(4,2),this._viewportCount=6,this._viewports=[new ye(2,1,1,1),new ye(0,1,1,1),new ye(3,1,1,1),new ye(1,1,1,1),new ye(3,0,1,1),new ye(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),qo.setFromMatrixPosition(t.matrixWorld),i.position.copy(qo),ku.copy(i.position),ku.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ku),i.updateMatrixWorld(),s.makeTranslation(-qo.x,-qo.y,-qo.z),op.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(op,i.coordinateSystem,i.reversedDepth)}},ga=class extends lr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Xu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},cr=class extends ta{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qu=class extends Kl{constructor(){super(new cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xa=class extends lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new qu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},ya=class extends lr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var jl=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var uf="\\[\\]\\.:\\/",M1=new RegExp("["+uf+"]","g"),ff="[^"+uf+"]",b1="[^"+uf.replace("\\.","")+"]",w1=/((?:WC+[\/:])*)/.source.replace("WC",ff),S1=/(WCOD+)?/.source.replace("WCOD",b1),T1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ff),E1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ff),A1=new RegExp("^"+w1+S1+T1+E1+"$"),C1=["material","materials","bones","map"],Yu=class{constructor(t,e,i){let s=i||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(M1,"")}static parseTrackName(t){let e=A1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);C1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Yu;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sb=new Float32Array(1);var ap=new te,va=class{constructor(t,e,i=0,s=1/0){this.ray=new nr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ap.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ap),this}intersectObject(t,e=!0,i=[]){return $u(t,this,i,e),i.sort(lp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)$u(t[s],this,i,e);return i.sort(lp),i}};function lp(n,t){return n.distance-t.distance}function $u(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)$u(r[o],t,e,!0)}}function df(n,t,e,i){let s=R1(i);switch(e){case rf:return n*t;case pc:return n*t/s.components*s.byteLength;case mc:return n*t/s.components*s.byteLength;case af:return n*t*2/s.components*s.byteLength;case gc:return n*t*2/s.components*s.byteLength;case of:return n*t*3/s.components*s.byteLength;case ei:return n*t*4/s.components*s.byteLength;case xc:return n*t*4/s.components*s.byteLength;case ba:case wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sa:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vc:case Mc:return Math.max(n,16)*Math.max(t,8)/4;case yc:case _c:return Math.max(n,8)*Math.max(t,8)/2;case bc:case wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case kc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Oc:case Bc:case Vc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Hc:case Gc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Wc:case Xc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function R1(n){switch(n){case Xn:case tf:return{byteLength:1,components:1};case oo:case ef:case rs:return{byteLength:2,components:1};case fc:case dc:return{byteLength:2,components:4};case Ui:case uc:case hi:return{byteLength:4,components:1};case nf:case sf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Em(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function I1(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((m,x)=>m.start-x.start);let u=0;for(let m=1;m<f.length;m++){let x=f[u],g=f[m];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++u,f[u]=g)}f.length=u+1;for(let m=0,x=f.length;m<x;m++){let g=f[m];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var L1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D1=`#ifdef USE_ALPHAHASH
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
#endif`,k1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z1=`#ifdef USE_AOMAP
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
#endif`,O1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B1=`#ifdef USE_BATCHING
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
#endif`,V1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,H1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,X1=`#ifdef USE_IRIDESCENCE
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
#endif`,q1=`#ifdef USE_BUMPMAP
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
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,j1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Q1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ex=`#define PI 3.141592653589793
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
} // validated`,nx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ix=`vec3 transformedNormal = objectNormal;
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
#endif`,sx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ox=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ax=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lx="gl_FragColor = linearToOutputTexel( gl_FragColor );",cx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fx=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vx=`#ifdef USE_GRADIENTMAP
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
}`,_x=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wx=`uniform bool receiveShadow;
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
#endif`,Sx=`#ifdef USE_ENVMAP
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
#endif`,Tx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ax=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rx=`PhysicalMaterial material;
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
#endif`,Px=`struct PhysicalMaterial {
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
}`,Ix=`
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
#endif`,Lx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ux=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vx=`#if defined( USE_POINTS_UV )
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
#endif`,Hx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yx=`#ifdef USE_MORPHTARGETS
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
#endif`,$x=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ty=`#ifdef USE_NORMALMAP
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
#endif`,ey=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ny=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ry=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ay=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ly=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,my=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gy=`float getShadowMask() {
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
}`,xy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yy=`#ifdef USE_SKINNING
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
#endif`,vy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_y=`#ifdef USE_SKINNING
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
#endif`,My=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,by=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ty=`#ifdef USE_TRANSMISSION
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
#endif`,Ey=`#ifdef USE_TRANSMISSION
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
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Py=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Iy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ly=`uniform sampler2D t2D;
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
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ky=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fy=`#include <common>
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
}`,Oy=`#define DISTANCE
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
}`,By=`#define DISTANCE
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
}`,Vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`uniform float scale;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,Xy=`#include <common>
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
}`,qy=`uniform vec3 diffuse;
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
}`,Yy=`#define LAMBERT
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
}`,$y=`#define LAMBERT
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
}`,Zy=`#define MATCAP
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
}`,Jy=`#define MATCAP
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
}`,Ky=`#define NORMAL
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
}`,jy=`#define NORMAL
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
}`,Qy=`#define PHONG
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
}`,tv=`#define PHONG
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
}`,ev=`#define STANDARD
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
}`,nv=`#define STANDARD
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
}`,iv=`#define TOON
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
}`,sv=`#define TOON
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
}`,rv=`uniform float size;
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
}`,ov=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,lv=`uniform vec3 color;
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
}`,cv=`uniform float rotation;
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
}`,hv=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:L1,alphahash_pars_fragment:D1,alphamap_fragment:k1,alphamap_pars_fragment:U1,alphatest_fragment:N1,alphatest_pars_fragment:F1,aomap_fragment:z1,aomap_pars_fragment:O1,batching_pars_vertex:B1,batching_vertex:V1,begin_vertex:H1,beginnormal_vertex:G1,bsdfs:W1,iridescence_fragment:X1,bumpmap_pars_fragment:q1,clipping_planes_fragment:Y1,clipping_planes_pars_fragment:$1,clipping_planes_pars_vertex:Z1,clipping_planes_vertex:J1,color_fragment:K1,color_pars_fragment:j1,color_pars_vertex:Q1,color_vertex:tx,common:ex,cube_uv_reflection_fragment:nx,defaultnormal_vertex:ix,displacementmap_pars_vertex:sx,displacementmap_vertex:rx,emissivemap_fragment:ox,emissivemap_pars_fragment:ax,colorspace_fragment:lx,colorspace_pars_fragment:cx,envmap_fragment:hx,envmap_common_pars_fragment:ux,envmap_pars_fragment:fx,envmap_pars_vertex:dx,envmap_physical_pars_fragment:Sx,envmap_vertex:px,fog_vertex:mx,fog_pars_vertex:gx,fog_fragment:xx,fog_pars_fragment:yx,gradientmap_pars_fragment:vx,lightmap_pars_fragment:_x,lights_lambert_fragment:Mx,lights_lambert_pars_fragment:bx,lights_pars_begin:wx,lights_toon_fragment:Tx,lights_toon_pars_fragment:Ex,lights_phong_fragment:Ax,lights_phong_pars_fragment:Cx,lights_physical_fragment:Rx,lights_physical_pars_fragment:Px,lights_fragment_begin:Ix,lights_fragment_maps:Lx,lights_fragment_end:Dx,logdepthbuf_fragment:kx,logdepthbuf_pars_fragment:Ux,logdepthbuf_pars_vertex:Nx,logdepthbuf_vertex:Fx,map_fragment:zx,map_pars_fragment:Ox,map_particle_fragment:Bx,map_particle_pars_fragment:Vx,metalnessmap_fragment:Hx,metalnessmap_pars_fragment:Gx,morphinstance_vertex:Wx,morphcolor_vertex:Xx,morphnormal_vertex:qx,morphtarget_pars_vertex:Yx,morphtarget_vertex:$x,normal_fragment_begin:Zx,normal_fragment_maps:Jx,normal_pars_fragment:Kx,normal_pars_vertex:jx,normal_vertex:Qx,normalmap_pars_fragment:ty,clearcoat_normal_fragment_begin:ey,clearcoat_normal_fragment_maps:ny,clearcoat_pars_fragment:iy,iridescence_pars_fragment:sy,opaque_fragment:ry,packing:oy,premultiplied_alpha_fragment:ay,project_vertex:ly,dithering_fragment:cy,dithering_pars_fragment:hy,roughnessmap_fragment:uy,roughnessmap_pars_fragment:fy,shadowmap_pars_fragment:dy,shadowmap_pars_vertex:py,shadowmap_vertex:my,shadowmask_pars_fragment:gy,skinbase_vertex:xy,skinning_pars_vertex:yy,skinning_vertex:vy,skinnormal_vertex:_y,specularmap_fragment:My,specularmap_pars_fragment:by,tonemapping_fragment:wy,tonemapping_pars_fragment:Sy,transmission_fragment:Ty,transmission_pars_fragment:Ey,uv_pars_fragment:Ay,uv_pars_vertex:Cy,uv_vertex:Ry,worldpos_vertex:Py,background_vert:Iy,background_frag:Ly,backgroundCube_vert:Dy,backgroundCube_frag:ky,cube_vert:Uy,cube_frag:Ny,depth_vert:Fy,depth_frag:zy,distanceRGBA_vert:Oy,distanceRGBA_frag:By,equirect_vert:Vy,equirect_frag:Hy,linedashed_vert:Gy,linedashed_frag:Wy,meshbasic_vert:Xy,meshbasic_frag:qy,meshlambert_vert:Yy,meshlambert_frag:$y,meshmatcap_vert:Zy,meshmatcap_frag:Jy,meshnormal_vert:Ky,meshnormal_frag:jy,meshphong_vert:Qy,meshphong_frag:tv,meshphysical_vert:ev,meshphysical_frag:nv,meshtoon_vert:iv,meshtoon_frag:sv,points_vert:rv,points_frag:ov,shadow_vert:av,shadow_frag:lv,sprite_vert:cv,sprite_frag:hv},xt={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Ni={basic:{uniforms:Cn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Cn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new yt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Cn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Cn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Cn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new yt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Cn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Cn([xt.points,xt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Cn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Cn([xt.common,xt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Cn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Cn([xt.sprite,xt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Cn([xt.common,xt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Cn([xt.lights,xt.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Ni.physical={uniforms:Cn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Zc={r:0,b:0,g:0},dr=new An,uv=new te;function fv(n,t,e,i,s,r,o){let a=new yt(0),l=r===!0?0:1,c,h,f=null,u=0,m=null;function x(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function g(_){let v=!1,M=x(_);M===null?p(a,l):M&&M.isColor&&(p(M,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(_,v){let M=x(v);M&&(M.isCubeTexture||M.mapping===_a)?(h===void 0&&(h=new me(new Qr(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:fr(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),dr.copy(v.backgroundRotation),dr.x*=-1,dr.y*=-1,dr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(uv.makeRotationFromEuler(dr)),h.material.toneMapped=ve.getTransfer(M.colorSpace)!==Pe,(f!==M||u!==M.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,f=M,u=M.version,m=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new me(new Es(2,2),new Ve({name:"BackgroundMaterial",uniforms:fr(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ve.getTransfer(M.colorSpace)!==Pe,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||u!==M.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,f=M,u=M.version,m=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(Zc,hf(n)),i.buffers.color.setClear(Zc.r,Zc.g,Zc.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:g,addToRenderList:d,dispose:y}}function dv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(T,I,N,O,H){let J=!1,$=f(O,N,I);r!==$&&(r=$,c(r.object)),J=m(T,O,N,H),J&&x(T,O,N,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,v(T,I,N,O),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function h(T){return n.deleteVertexArray(T)}function f(T,I,N){let O=N.wireframe===!0,H=i[T.id];H===void 0&&(H={},i[T.id]=H);let J=H[I.id];J===void 0&&(J={},H[I.id]=J);let $=J[O];return $===void 0&&($=u(l()),J[O]=$),$}function u(T){let I=[],N=[],O=[];for(let H=0;H<e;H++)I[H]=0,N[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:O,object:T,attributes:{},index:null}}function m(T,I,N,O){let H=r.attributes,J=I.attributes,$=0,st=N.getAttributes();for(let q in st)if(st[q].location>=0){let _t=H[q],gt=J[q];if(gt===void 0&&(q==="instanceMatrix"&&T.instanceMatrix&&(gt=T.instanceMatrix),q==="instanceColor"&&T.instanceColor&&(gt=T.instanceColor)),_t===void 0||_t.attribute!==gt||gt&&_t.data!==gt.data)return!0;$++}return r.attributesNum!==$||r.index!==O}function x(T,I,N,O){let H={},J=I.attributes,$=0,st=N.getAttributes();for(let q in st)if(st[q].location>=0){let _t=J[q];_t===void 0&&(q==="instanceMatrix"&&T.instanceMatrix&&(_t=T.instanceMatrix),q==="instanceColor"&&T.instanceColor&&(_t=T.instanceColor));let gt={};gt.attribute=_t,_t&&_t.data&&(gt.data=_t.data),H[q]=gt,$++}r.attributes=H,r.attributesNum=$,r.index=O}function g(){let T=r.newAttributes;for(let I=0,N=T.length;I<N;I++)T[I]=0}function d(T){p(T,0)}function p(T,I){let N=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;N[T]=1,O[T]===0&&(n.enableVertexAttribArray(T),O[T]=1),H[T]!==I&&(n.vertexAttribDivisor(T,I),H[T]=I)}function y(){let T=r.newAttributes,I=r.enabledAttributes;for(let N=0,O=I.length;N<O;N++)I[N]!==T[N]&&(n.disableVertexAttribArray(N),I[N]=0)}function _(T,I,N,O,H,J,$){$===!0?n.vertexAttribIPointer(T,I,N,H,J):n.vertexAttribPointer(T,I,N,O,H,J)}function v(T,I,N,O){g();let H=O.attributes,J=N.getAttributes(),$=I.defaultAttributeValues;for(let st in J){let q=J[st];if(q.location>=0){let lt=H[st];if(lt===void 0&&(st==="instanceMatrix"&&T.instanceMatrix&&(lt=T.instanceMatrix),st==="instanceColor"&&T.instanceColor&&(lt=T.instanceColor)),lt!==void 0){let _t=lt.normalized,gt=lt.itemSize,Kt=t.get(lt);if(Kt===void 0)continue;let we=Kt.buffer,ke=Kt.type,ge=Kt.bytesPerElement,Q=ke===n.INT||ke===n.UNSIGNED_INT||lt.gpuType===uc;if(lt.isInterleavedBufferAttribute){let nt=lt.data,Et=nt.stride,qt=lt.offset;if(nt.isInstancedInterleavedBuffer){for(let Dt=0;Dt<q.locationSize;Dt++)p(q.location+Dt,nt.meshPerAttribute);T.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Dt=0;Dt<q.locationSize;Dt++)d(q.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,we);for(let Dt=0;Dt<q.locationSize;Dt++)_(q.location+Dt,gt/q.locationSize,ke,_t,Et*ge,(qt+gt/q.locationSize*Dt)*ge,Q)}else{if(lt.isInstancedBufferAttribute){for(let nt=0;nt<q.locationSize;nt++)p(q.location+nt,lt.meshPerAttribute);T.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let nt=0;nt<q.locationSize;nt++)d(q.location+nt);n.bindBuffer(n.ARRAY_BUFFER,we);for(let nt=0;nt<q.locationSize;nt++)_(q.location+nt,gt/q.locationSize,ke,_t,gt*ge,gt/q.locationSize*nt*ge,Q)}}else if($!==void 0){let _t=$[st];if(_t!==void 0)switch(_t.length){case 2:n.vertexAttrib2fv(q.location,_t);break;case 3:n.vertexAttrib3fv(q.location,_t);break;case 4:n.vertexAttrib4fv(q.location,_t);break;default:n.vertexAttrib1fv(q.location,_t)}}}}y()}function M(){C();for(let T in i){let I=i[T];for(let N in I){let O=I[N];for(let H in O)h(O[H].object),delete O[H];delete I[N]}delete i[T]}}function S(T){if(i[T.id]===void 0)return;let I=i[T.id];for(let N in I){let O=I[N];for(let H in O)h(O[H].object),delete O[H];delete I[N]}delete i[T.id]}function R(T){for(let I in i){let N=i[I];if(N[T.id]===void 0)continue;let O=N[T.id];for(let H in O)h(O[H].object),delete O[H];delete N[T.id]}}function C(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:d,disableUnusedAttributes:y}}function pv(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x];e.update(m,i,1)}function l(c,h,f,u){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<c.length;x++)o(c[x],h[x],u[x]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let x=0;for(let g=0;g<f;g++)x+=h[g]*u[g];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function mv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==ei&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let C=R===rs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Xn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==hi&&!C)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=x>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:M,maxSamples:S}}function gv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ci,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||i!==0||s;return s=u,i=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let x=f.clippingPlanes,g=f.clipIntersection,d=f.clipShadows,p=n.get(f);if(!s||x===null||x.length===0||r&&!d)r?h(null):c();else{let y=r?0:i,_=y*4,v=p.clippingState||null;l.value=v,v=h(x,u,_,m);for(let M=0;M!==_;++M)v[M]=e[M];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,m,x){let g=f!==null?f.length:0,d=null;if(g!==0){if(d=l.value,x!==!0||d===null){let p=m+g*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(d===null||d.length<p)&&(d=new Float32Array(p));for(let _=0,v=m;_!==g;++_,v+=4)o.copy(f[_]).applyMatrix4(y,a),o.normal.toArray(d,v),d[v+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,d}}function xv(n){let t=new WeakMap;function e(o,a){return a===lc?o.mapping=hr:a===cc&&(o.mapping=ur),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===lc||a===cc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new zl(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var uo=4,im=[.125,.215,.35,.446,.526,.582],gr=20,pf=new cr,sm=new yt,mf=null,gf=0,xf=0,yf=!1,mr=(1+Math.sqrt(5))/2,ho=1/mr,rm=[new U(-mr,ho,0),new U(mr,ho,0),new U(-ho,0,mr),new U(ho,0,mr),new U(0,mr,-ho),new U(0,mr,ho),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],yv=new U,jc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=yv}=r;mf=this._renderer.getRenderTarget(),gf=this._renderer.getActiveCubeFace(),xf=this._renderer.getActiveMipmapLevel(),yf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=am(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(mf,gf,xf),this._renderer.xr.enabled=yf,t.scissorTest=!1,Jc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===hr||t.mapping===ur?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),mf=this._renderer.getRenderTarget(),gf=this._renderer.getActiveCubeFace(),xf=this._renderer.getActiveMipmapLevel(),yf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:rs,format:ei,colorSpace:ts,depthBuffer:!1},s=om(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=om(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vv(r)),this._blurMaterial=_v(r,t,e)}return s}_compileMaterial(t){let e=new me(this._lodPlanes[0],t);this._renderer.compile(e,pf)}_sceneToCubeUV(t,e,i,s,r){let l=new gn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,m=f.toneMapping;f.getClearColor(sm),f.toneMapping=Mi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let g=new ns({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),d=new me(new Qr,g),p=!1,y=t.background;y?y.isColor&&(g.color.copy(y),t.background=null,p=!0):(g.color.copy(sm),p=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let M=this._cubeSize;Jc(s,v*M,_>2?M:0,M,M),f.setRenderTarget(s),p&&f.render(d,l),f.render(t,l)}d.geometry.dispose(),d.material.dispose(),f.toneMapping=m,f.autoClear=u,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===hr||t.mapping===ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=am());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Jc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,pf)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=rm[(s-r-1)%rm.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new me(this._lodPlanes[s],c),u=c.uniforms,m=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*gr-1),g=r/x,d=isFinite(r)?1+Math.floor(h*g):gr;d>gr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${gr}`);let p=[],y=0;for(let R=0;R<gr;++R){let C=R/g,b=Math.exp(-C*C/2);p.push(b),R===0?y+=b:R<d&&(y+=2*b)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;u.envMap.value=t.texture,u.samples.value=d,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=x,u.mipInt.value=_-i;let v=this._sizeLods[s],M=3*v*(s>_-uo?s-_+uo:0),S=4*(this._cubeSize-v);Jc(e,M,S,3*v,2*v),l.setRenderTarget(e),l.render(f,pf)}};function vv(n){let t=[],e=[],i=[],s=n,r=n-uo+1+im.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-uo?l=im[o-n+uo-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,x=6,g=3,d=2,p=1,y=new Float32Array(g*x*m),_=new Float32Array(d*x*m),v=new Float32Array(p*x*m);for(let S=0;S<m;S++){let R=S%3*2/3-1,C=S>2?0:-1,b=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];y.set(b,g*x*S),_.set(u,d*x*S);let T=[S,S,S,S,S,S];v.set(T,p*x*S)}let M=new Ce;M.setAttribute("position",new Ie(y,g)),M.setAttribute("uv",new Ie(_,d)),M.setAttribute("faceIndex",new Ie(v,p)),t.push(M),s>uo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function om(n,t,e){let i=new yn(n,t,e);return i.texture.mapping=_a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Jc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function _v(n,t,e){let i=new Float32Array(gr),s=new U(0,1,0);return new Ve({name:"SphericalGaussianBlur",defines:{n:gr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cf(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function am(){return new Ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cf(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function lm(){return new Ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Cf(){return`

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
	`}function Mv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===lc||l===cc,h=l===hr||l===ur;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new jc(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new jc(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function bv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Kr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function wv(n,t,e,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);u.removeEventListener("dispose",o),delete s[u.id];let m=r.get(u);m&&(t.remove(m),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let m in u)t.update(u[m],n.ARRAY_BUFFER)}function c(f){let u=[],m=f.index,x=f.attributes.position,g=0;if(m!==null){let y=m.array;g=m.version;for(let _=0,v=y.length;_<v;_+=3){let M=y[_+0],S=y[_+1],R=y[_+2];u.push(M,S,S,R,R,M)}}else if(x!==void 0){let y=x.array;g=x.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let M=_+0,S=_+1,R=_+2;u.push(M,S,S,R,R,M)}}else return;let d=new(cf(u)?Qo:ir)(u,1);d.version=g;let p=r.get(f);p&&t.remove(p),r.set(f,d)}function h(f){let u=r.get(f);if(u){let m=f.index;m!==null&&u.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Sv(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,m){n.drawElements(i,m,r,u*o),e.update(m,i,1)}function c(u,m,x){x!==0&&(n.drawElementsInstanced(i,m,r,u*o,x),e.update(m,i,x))}function h(u,m,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,u,0,x);let d=0;for(let p=0;p<x;p++)d+=m[p];e.update(d,i,1)}function f(u,m,x,g){if(x===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<u.length;p++)c(u[p]/o,m[p],g[p]);else{d.multiDrawElementsInstancedWEBGL(i,m,0,r,u,0,g,0,x);let p=0;for(let y=0;y<x;y++)p+=m[y]*g[y];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Tv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ev(n,t,e){let i=new WeakMap,s=new ye;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let b=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;m===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let v=a.attributes.position.count*_,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*M*4*f),R=new jo(S,v,M,f);R.type=hi,R.needsUpdate=!0;let C=_*4;for(let T=0;T<f;T++){let I=d[T],N=p[T],O=y[T],H=v*M*4*T;for(let J=0;J<I.count;J++){let $=J*C;m===!0&&(s.fromBufferAttribute(I,J),S[H+$+0]=s.x,S[H+$+1]=s.y,S[H+$+2]=s.z,S[H+$+3]=0),x===!0&&(s.fromBufferAttribute(N,J),S[H+$+4]=s.x,S[H+$+5]=s.y,S[H+$+6]=s.z,S[H+$+7]=0),g===!0&&(s.fromBufferAttribute(O,J),S[H+$+8]=s.x,S[H+$+9]=s.y,S[H+$+10]=s.z,S[H+$+11]=O.itemSize===4?s.w:1)}}u={count:f,texture:R,size:new Zt(v,M)},i.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];let x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Av(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Am=new Wn,cm=new sr(1,1),Cm=new jo,Rm=new Nl,Pm=new ea,hm=[],um=[],fm=new Float32Array(16),dm=new Float32Array(9),pm=new Float32Array(4);function po(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=hm[s];if(r===void 0&&(r=new Float32Array(s),hm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function ln(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function cn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function th(n,t){let e=um[t];e===void 0&&(e=new Int32Array(t),um[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Cv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2fv(this.addr,t),cn(e,t)}}function Pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;n.uniform3fv(this.addr,t),cn(e,t)}}function Iv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4fv(this.addr,t),cn(e,t)}}function Lv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;pm.set(i),n.uniformMatrix2fv(this.addr,!1,pm),cn(e,i)}}function Dv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;dm.set(i),n.uniformMatrix3fv(this.addr,!1,dm),cn(e,i)}}function kv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;fm.set(i),n.uniformMatrix4fv(this.addr,!1,fm),cn(e,i)}}function Uv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2iv(this.addr,t),cn(e,t)}}function Fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3iv(this.addr,t),cn(e,t)}}function zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4iv(this.addr,t),cn(e,t)}}function Ov(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2uiv(this.addr,t),cn(e,t)}}function Vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3uiv(this.addr,t),cn(e,t)}}function Hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4uiv(this.addr,t),cn(e,t)}}function Gv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(cm.compareFunction=lf,r=cm):r=Am,e.setTexture2D(t||r,s)}function Wv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Rm,s)}function Xv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Pm,s)}function qv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Cm,s)}function Yv(n){switch(n){case 5126:return Cv;case 35664:return Rv;case 35665:return Pv;case 35666:return Iv;case 35674:return Lv;case 35675:return Dv;case 35676:return kv;case 5124:case 35670:return Uv;case 35667:case 35671:return Nv;case 35668:case 35672:return Fv;case 35669:case 35673:return zv;case 5125:return Ov;case 36294:return Bv;case 36295:return Vv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}function $v(n,t){n.uniform1fv(this.addr,t)}function Zv(n,t){let e=po(t,this.size,2);n.uniform2fv(this.addr,e)}function Jv(n,t){let e=po(t,this.size,3);n.uniform3fv(this.addr,e)}function Kv(n,t){let e=po(t,this.size,4);n.uniform4fv(this.addr,e)}function jv(n,t){let e=po(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Qv(n,t){let e=po(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function t_(n,t){let e=po(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function e_(n,t){n.uniform1iv(this.addr,t)}function n_(n,t){n.uniform2iv(this.addr,t)}function i_(n,t){n.uniform3iv(this.addr,t)}function s_(n,t){n.uniform4iv(this.addr,t)}function r_(n,t){n.uniform1uiv(this.addr,t)}function o_(n,t){n.uniform2uiv(this.addr,t)}function a_(n,t){n.uniform3uiv(this.addr,t)}function l_(n,t){n.uniform4uiv(this.addr,t)}function c_(n,t,e){let i=this.cache,s=t.length,r=th(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Am,r[o])}function h_(n,t,e){let i=this.cache,s=t.length,r=th(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Rm,r[o])}function u_(n,t,e){let i=this.cache,s=t.length,r=th(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Pm,r[o])}function f_(n,t,e){let i=this.cache,s=t.length,r=th(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Cm,r[o])}function d_(n){switch(n){case 5126:return $v;case 35664:return Zv;case 35665:return Jv;case 35666:return Kv;case 35674:return jv;case 35675:return Qv;case 35676:return t_;case 5124:case 35670:return e_;case 35667:case 35671:return n_;case 35668:case 35672:return i_;case 35669:case 35673:return s_;case 5125:return r_;case 36294:return o_;case 36295:return a_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return f_}}var _f=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Yv(e.type)}},Mf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=d_(e.type)}},bf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},vf=/(\w+)(\])?(\[|\.)?/g;function mm(n,t){n.seq.push(t),n.map[t.id]=t}function p_(n,t,e){let i=n.name,s=i.length;for(vf.lastIndex=0;;){let r=vf.exec(i),o=vf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){mm(e,c===void 0?new _f(a,n,t):new Mf(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new bf(a),mm(e,f)),e=f}}}var fo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);p_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function gm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var m_=37297,g_=0;function x_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var xm=new re;function y_(n){ve._getMatrix(xm,ve.workingColorSpace,n);let t=`mat3( ${xm.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(n)){case Zo:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ym(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+x_(n.getShaderSource(t),a)}else return r}function v_(n,t){let e=y_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function __(n,t){let e;switch(t){case Ip:e="Linear";break;case Lp:e="Reinhard";break;case Dp:e="Cineon";break;case kp:e="ACESFilmic";break;case Np:e="AgX";break;case Fp:e="Neutral";break;case Up:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kc=new U;function M_(){ve.getLuminanceCoefficients(Kc);let n=Kc.x.toFixed(4),t=Kc.y.toFixed(4),e=Kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function w_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function S_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Aa(n){return n!==""}function vm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _m(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T_=/^[ \t]*#include +<([\w\d./]+)>/gm;function wf(n){return n.replace(T_,A_)}var E_=new Map;function A_(n,t){let e=jt[t];if(e===void 0){let i=E_.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return wf(e)}var C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mm(n){return n.replace(C_,R_)}function R_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function P_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ju?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ql?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Di&&(t="SHADOWMAP_TYPE_VSM"),t}function I_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case hr:case ur:t="ENVMAP_TYPE_CUBE";break;case _a:t="ENVMAP_TYPE_CUBE_UV";break}return t}function L_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ur&&(t="ENVMAP_MODE_REFRACTION"),t}function D_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ac:t="ENVMAP_BLENDING_MULTIPLY";break;case Rp:t="ENVMAP_BLENDING_MIX";break;case Pp:t="ENVMAP_BLENDING_ADD";break}return t}function k_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function U_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=P_(e),c=I_(e),h=L_(e),f=D_(e),u=k_(e),m=b_(e),x=w_(r),g=s.createProgram(),d,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Aa).join(`
`),d.length>0&&(d+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Aa).join(`
`),p.length>0&&(p+=`
`)):(d=[bm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),p=[bm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?jt.tonemapping_pars_fragment:"",e.toneMapping!==Mi?__("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,v_("linearToOutputTexel",e.outputColorSpace),M_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Aa).join(`
`)),o=wf(o),o=vm(o,e),o=_m(o,e),a=wf(a),a=vm(a,e),a=_m(a,e),o=Mm(o),a=Mm(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,p=["#define varying in",e.glslVersion===Ea?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ea?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+d+o,v=y+p+a,M=gm(s,s.VERTEX_SHADER,_),S=gm(s,s.FRAGMENT_SHADER,v);s.attachShader(g,M),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(I){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(M)||"",H=s.getShaderInfoLog(S)||"",J=N.trim(),$=O.trim(),st=H.trim(),q=!0,lt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,S);else{let _t=ym(s,M,"vertex"),gt=ym(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+J+`
`+_t+`
`+gt)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):($===""||st==="")&&(lt=!1);lt&&(I.diagnostics={runnable:q,programLog:J,vertexShader:{log:$,prefix:d},fragmentShader:{log:st,prefix:p}})}s.deleteShader(M),s.deleteShader(S),C=new fo(s,g),b=S_(s,g)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(g,m_)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=g_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=S,this}var N_=0,Sf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Tf(t),e.set(t,i)),i}},Tf=class{constructor(t){this.id=N_++,this.code=t,this.usedTimes=0}};function F_(n,t,e,i,s,r,o){let a=new Ts,l=new Sf,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function d(b,T,I,N,O){let H=N.fog,J=O.geometry,$=b.isMeshStandardMaterial?N.environment:null,st=(b.isMeshStandardMaterial?e:t).get(b.envMap||$),q=st&&st.mapping===_a?st.image.height:null,lt=x[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let _t=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,gt=_t!==void 0?_t.length:0,Kt=0;J.morphAttributes.position!==void 0&&(Kt=1),J.morphAttributes.normal!==void 0&&(Kt=2),J.morphAttributes.color!==void 0&&(Kt=3);let we,ke,ge,Q;if(lt){let Ae=Ni[lt];we=Ae.vertexShader,ke=Ae.fragmentShader}else we=b.vertexShader,ke=b.fragmentShader,l.update(b),ge=l.getVertexShaderID(b),Q=l.getFragmentShaderID(b);let nt=n.getRenderTarget(),Et=n.state.buffers.depth.getReversed(),qt=O.isInstancedMesh===!0,Dt=O.isBatchedMesh===!0,de=!!b.map,un=!!b.matcap,L=!!st,Ge=!!b.aoMap,se=!!b.lightMap,Yt=!!b.bumpMap,Pt=!!b.normalMap,We=!!b.displacementMap,It=!!b.emissiveMap,le=!!b.metalnessMap,fn=!!b.roughnessMap,tn=b.anisotropy>0,P=b.clearcoat>0,E=b.dispersion>0,V=b.iridescence>0,j=b.sheen>0,it=b.transmission>0,Z=tn&&!!b.anisotropyMap,zt=P&&!!b.clearcoatMap,dt=P&&!!b.clearcoatNormalMap,Lt=P&&!!b.clearcoatRoughnessMap,kt=V&&!!b.iridescenceMap,ut=V&&!!b.iridescenceThicknessMap,wt=j&&!!b.sheenColorMap,Gt=j&&!!b.sheenRoughnessMap,Ut=!!b.specularMap,vt=!!b.specularColorMap,ae=!!b.specularIntensityMap,D=it&&!!b.transmissionMap,ft=it&&!!b.thicknessMap,mt=!!b.gradientMap,At=!!b.alphaMap,at=b.alphaTest>0,et=!!b.alphaHash,Rt=!!b.extensions,ee=Mi;b.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ee=n.toneMapping);let Fe={shaderID:lt,shaderType:b.type,shaderName:b.name,vertexShader:we,fragmentShader:ke,defines:b.defines,customVertexShaderID:ge,customFragmentShaderID:Q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Dt,batchingColor:Dt&&O._colorsTexture!==null,instancing:qt,instancingColor:qt&&O.instanceColor!==null,instancingMorph:qt&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:nt===null?n.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ts,alphaToCoverage:!!b.alphaToCoverage,map:de,matcap:un,envMap:L,envMapMode:L&&st.mapping,envMapCubeUVHeight:q,aoMap:Ge,lightMap:se,bumpMap:Yt,normalMap:Pt,displacementMap:u&&We,emissiveMap:It,normalMapObjectSpace:Pt&&b.normalMapType===Vp,normalMapTangentSpace:Pt&&b.normalMapType===Yc,metalnessMap:le,roughnessMap:fn,anisotropy:tn,anisotropyMap:Z,clearcoat:P,clearcoatMap:zt,clearcoatNormalMap:dt,clearcoatRoughnessMap:Lt,dispersion:E,iridescence:V,iridescenceMap:kt,iridescenceThicknessMap:ut,sheen:j,sheenColorMap:wt,sheenRoughnessMap:Gt,specularMap:Ut,specularColorMap:vt,specularIntensityMap:ae,transmission:it,transmissionMap:D,thicknessMap:ft,gradientMap:mt,opaque:b.transparent===!1&&b.blending===vi&&b.alphaToCoverage===!1,alphaMap:At,alphaTest:at,alphaHash:et,combine:b.combine,mapUv:de&&g(b.map.channel),aoMapUv:Ge&&g(b.aoMap.channel),lightMapUv:se&&g(b.lightMap.channel),bumpMapUv:Yt&&g(b.bumpMap.channel),normalMapUv:Pt&&g(b.normalMap.channel),displacementMapUv:We&&g(b.displacementMap.channel),emissiveMapUv:It&&g(b.emissiveMap.channel),metalnessMapUv:le&&g(b.metalnessMap.channel),roughnessMapUv:fn&&g(b.roughnessMap.channel),anisotropyMapUv:Z&&g(b.anisotropyMap.channel),clearcoatMapUv:zt&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:dt&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&g(b.sheenRoughnessMap.channel),specularMapUv:Ut&&g(b.specularMap.channel),specularColorMapUv:vt&&g(b.specularColorMap.channel),specularIntensityMapUv:ae&&g(b.specularIntensityMap.channel),transmissionMapUv:D&&g(b.transmissionMap.channel),thicknessMapUv:ft&&g(b.thicknessMap.channel),alphaMapUv:At&&g(b.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Pt||tn),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!J.attributes.uv&&(de||At),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Et,skinning:O.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Kt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ee,decodeVideoTexture:de&&b.map.isVideoTexture===!0&&ve.getTransfer(b.map.colorSpace)===Pe,decodeVideoTextureEmissive:It&&b.emissiveMap.isVideoTexture===!0&&ve.getTransfer(b.emissiveMap.colorSpace)===Pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===en,flipSided:b.side===vn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Rt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&b.extensions.multiDraw===!0||Dt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function p(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)T.push(I),T.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(y(T,b),_(T,b),T.push(n.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function y(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function _(b,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let T=x[b.type],I;if(T){let N=Ni[T];I=$c.clone(N.uniforms)}else I=b.uniforms;return I}function M(b,T){let I;for(let N=0,O=h.length;N<O;N++){let H=h[N];if(H.cacheKey===T){I=H,++I.usedTimes;break}}return I===void 0&&(I=new U_(n,T,b,r),h.push(I)),I}function S(b){if(--b.usedTimes===0){let T=h.indexOf(b);h[T]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function C(){l.dispose()}return{getParameters:d,getProgramCacheKey:p,getUniforms:v,acquireProgram:M,releaseProgram:S,releaseShaderCache:R,programs:h,dispose:C}}function z_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function O_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function wm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Sm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,u,m,x,g,d){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:m,groupOrder:x,renderOrder:f.renderOrder,z:g,group:d},n[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=m,p.groupOrder=x,p.renderOrder=f.renderOrder,p.z=g,p.group=d),t++,p}function a(f,u,m,x,g,d){let p=o(f,u,m,x,g,d);m.transmission>0?i.push(p):m.transparent===!0?s.push(p):e.push(p)}function l(f,u,m,x,g,d){let p=o(f,u,m,x,g,d);m.transmission>0?i.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||O_),i.length>1&&i.sort(u||wm),s.length>1&&s.sort(u||wm)}function h(){for(let f=t,u=n.length;f<u;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function B_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Sm,n.set(i,[o])):s>=r.length?(o=new Sm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function V_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new yt};break;case"SpotLight":e={position:new U,direction:new U,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function H_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var G_=0;function W_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function X_(n){let t=new V_,e=H_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new te,o=new te;function a(c){let h=0,f=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,x=0,g=0,d=0,p=0,y=0,_=0,v=0,M=0,S=0,R=0;c.sort(W_);for(let b=0,T=c.length;b<T;b++){let I=c[b],N=I.color,O=I.intensity,H=I.distance,J=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=N.r*O,f+=N.g*O,u+=N.b*O;else if(I.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(I.sh.coefficients[$],O);R++}else if(I.isDirectionalLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let st=I.shadow,q=e.get(I);q.shadowIntensity=st.intensity,q.shadowBias=st.bias,q.shadowNormalBias=st.normalBias,q.shadowRadius=st.radius,q.shadowMapSize=st.mapSize,i.directionalShadow[m]=q,i.directionalShadowMap[m]=J,i.directionalShadowMatrix[m]=I.shadow.matrix,y++}i.directional[m]=$,m++}else if(I.isSpotLight){let $=t.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(N).multiplyScalar(O),$.distance=H,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,i.spot[g]=$;let st=I.shadow;if(I.map&&(i.spotLightMap[M]=I.map,M++,st.updateMatrices(I),I.castShadow&&S++),i.spotLightMatrix[g]=st.matrix,I.castShadow){let q=e.get(I);q.shadowIntensity=st.intensity,q.shadowBias=st.bias,q.shadowNormalBias=st.normalBias,q.shadowRadius=st.radius,q.shadowMapSize=st.mapSize,i.spotShadow[g]=q,i.spotShadowMap[g]=J,v++}g++}else if(I.isRectAreaLight){let $=t.get(I);$.color.copy(N).multiplyScalar(O),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),i.rectArea[d]=$,d++}else if(I.isPointLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){let st=I.shadow,q=e.get(I);q.shadowIntensity=st.intensity,q.shadowBias=st.bias,q.shadowNormalBias=st.normalBias,q.shadowRadius=st.radius,q.shadowMapSize=st.mapSize,q.shadowCameraNear=st.camera.near,q.shadowCameraFar=st.camera.far,i.pointShadow[x]=q,i.pointShadowMap[x]=J,i.pointShadowMatrix[x]=I.shadow.matrix,_++}i.point[x]=$,x++}else if(I.isHemisphereLight){let $=t.get(I);$.skyColor.copy(I.color).multiplyScalar(O),$.groundColor.copy(I.groundColor).multiplyScalar(O),i.hemi[p]=$,p++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let C=i.hash;(C.directionalLength!==m||C.pointLength!==x||C.spotLength!==g||C.rectAreaLength!==d||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==_||C.numSpotShadows!==v||C.numSpotMaps!==M||C.numLightProbes!==R)&&(i.directional.length=m,i.spot.length=g,i.rectArea.length=d,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+M-S,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=R,C.directionalLength=m,C.pointLength=x,C.spotLength=g,C.rectAreaLength=d,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=_,C.numSpotShadows=v,C.numSpotMaps=M,C.numLightProbes=R,i.version=G_++)}function l(c,h){let f=0,u=0,m=0,x=0,g=0,d=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let _=c[p];if(_.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(d),f++}else if(_.isSpotLight){let v=i.spot[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(d),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(d),m++}else if(_.isRectAreaLight){let v=i.rectArea[x];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(d),o.identity(),r.copy(_.matrixWorld),r.premultiply(d),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let v=i.point[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(d),u++}else if(_.isHemisphereLight){let v=i.hemi[g];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(d),g++}}}return{setup:a,setupView:l,state:i}}function Tm(n){let t=new X_(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function q_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Tm(n),t.set(s,[a])):r>=o.length?(a=new Tm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$_=`uniform sampler2D shadow_pass;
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
}`;function Z_(n,t,e){let i=new no,s=new Zt,r=new Zt,o=new ye,a=new ro({depthPacking:qc}),l=new Vl,c={},h=e.maxTextureSize,f={[Qi]:vn,[vn]:Qi,[en]:en},u=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:Y_,fragmentShader:$_}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let x=new Ce;x.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new me(x,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ju;let p=this.type;this.render=function(S,R,C){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;let b=n.getRenderTarget(),T=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),N=n.state;N.setBlending(ss),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=p!==Di&&this.type===Di,H=p===Di&&this.type!==Di;for(let J=0,$=S.length;J<$;J++){let st=S[J],q=st.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let lt=q.getFrameExtents();if(s.multiply(lt),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,q.mapSize.y=r.y)),q.map===null||O===!0||H===!0){let gt=this.type!==Di?{minFilter:En,magFilter:En}:{};q.map!==null&&q.map.dispose(),q.map=new yn(s.x,s.y,gt),q.map.texture.name=st.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let _t=q.getViewportCount();for(let gt=0;gt<_t;gt++){let Kt=q.getViewport(gt);o.set(r.x*Kt.x,r.y*Kt.y,r.x*Kt.z,r.y*Kt.w),N.viewport(o),q.updateMatrices(st,gt),i=q.getFrustum(),v(R,C,q.camera,st,this.type)}q.isPointLightShadow!==!0&&this.type===Di&&y(q,C),q.needsUpdate=!1}p=this.type,d.needsUpdate=!1,n.setRenderTarget(b,T,I)};function y(S,R){let C=t.update(g);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new yn(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(R,null,C,u,g,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(R,null,C,m,g,null)}function _(S,R,C,b){let T=null,I=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)T=I;else if(T=C.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let N=T.uuid,O=R.uuid,H=c[N];H===void 0&&(H={},c[N]=H);let J=H[O];J===void 0&&(J=T.clone(),H[O]=J,R.addEventListener("dispose",M)),T=J}if(T.visible=R.visible,T.wireframe=R.wireframe,b===Di?T.side=R.shadowSide!==null?R.shadowSide:R.side:T.side=R.shadowSide!==null?R.shadowSide:f[R.side],T.alphaMap=R.alphaMap,T.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,T.map=R.map,T.clipShadows=R.clipShadows,T.clippingPlanes=R.clippingPlanes,T.clipIntersection=R.clipIntersection,T.displacementMap=R.displacementMap,T.displacementScale=R.displacementScale,T.displacementBias=R.displacementBias,T.wireframeLinewidth=R.wireframeLinewidth,T.linewidth=R.linewidth,C.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let N=n.properties.get(T);N.light=C}return T}function v(S,R,C,b,T){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&T===Di)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let O=t.update(S),H=S.material;if(Array.isArray(H)){let J=O.groups;for(let $=0,st=J.length;$<st;$++){let q=J[$],lt=H[q.materialIndex];if(lt&&lt.visible){let _t=_(S,lt,b,T);S.onBeforeShadow(n,S,R,C,O,_t,q),n.renderBufferDirect(C,null,O,_t,S,q),S.onAfterShadow(n,S,R,C,O,_t,q)}}}else if(H.visible){let J=_(S,H,b,T);S.onBeforeShadow(n,S,R,C,O,J,null),n.renderBufferDirect(C,null,O,J,S,null),S.onAfterShadow(n,S,R,C,O,J,null)}}let N=S.children;for(let O=0,H=N.length;O<H;O++)v(N[O],R,C,b,T)}function M(S){S.target.removeEventListener("dispose",M);for(let C in c){let b=c[C],T=S.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}var J_={[tc]:ec,[nc]:rc,[ic]:oc,[er]:sc,[ec]:tc,[rc]:nc,[oc]:ic,[sc]:er};function K_(n,t){function e(){let D=!1,ft=new ye,mt=null,At=new ye(0,0,0,0);return{setMask:function(at){mt!==at&&!D&&(n.colorMask(at,at,at,at),mt=at)},setLocked:function(at){D=at},setClear:function(at,et,Rt,ee,Fe){Fe===!0&&(at*=ee,et*=ee,Rt*=ee),ft.set(at,et,Rt,ee),At.equals(ft)===!1&&(n.clearColor(at,et,Rt,ee),At.copy(ft))},reset:function(){D=!1,mt=null,At.set(-1,0,0,0)}}}function i(){let D=!1,ft=!1,mt=null,At=null,at=null;return{setReversed:function(et){if(ft!==et){let Rt=t.get("EXT_clip_control");et?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),ft=et;let ee=at;at=null,this.setClear(ee)}},getReversed:function(){return ft},setTest:function(et){et?nt(n.DEPTH_TEST):Et(n.DEPTH_TEST)},setMask:function(et){mt!==et&&!D&&(n.depthMask(et),mt=et)},setFunc:function(et){if(ft&&(et=J_[et]),At!==et){switch(et){case tc:n.depthFunc(n.NEVER);break;case ec:n.depthFunc(n.ALWAYS);break;case nc:n.depthFunc(n.LESS);break;case er:n.depthFunc(n.LEQUAL);break;case ic:n.depthFunc(n.EQUAL);break;case sc:n.depthFunc(n.GEQUAL);break;case rc:n.depthFunc(n.GREATER);break;case oc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}At=et}},setLocked:function(et){D=et},setClear:function(et){at!==et&&(ft&&(et=1-et),n.clearDepth(et),at=et)},reset:function(){D=!1,mt=null,At=null,at=null,ft=!1}}}function s(){let D=!1,ft=null,mt=null,At=null,at=null,et=null,Rt=null,ee=null,Fe=null;return{setTest:function(Ae){D||(Ae?nt(n.STENCIL_TEST):Et(n.STENCIL_TEST))},setMask:function(Ae){ft!==Ae&&!D&&(n.stencilMask(Ae),ft=Ae)},setFunc:function(Ae,qi,Ri){(mt!==Ae||At!==qi||at!==Ri)&&(n.stencilFunc(Ae,qi,Ri),mt=Ae,At=qi,at=Ri)},setOp:function(Ae,qi,Ri){(et!==Ae||Rt!==qi||ee!==Ri)&&(n.stencilOp(Ae,qi,Ri),et=Ae,Rt=qi,ee=Ri)},setLocked:function(Ae){D=Ae},setClear:function(Ae){Fe!==Ae&&(n.clearStencil(Ae),Fe=Ae)},reset:function(){D=!1,ft=null,mt=null,At=null,at=null,et=null,Rt=null,ee=null,Fe=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,m=[],x=null,g=!1,d=null,p=null,y=null,_=null,v=null,M=null,S=null,R=new yt(0,0,0),C=0,b=!1,T=null,I=null,N=null,O=null,H=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,st=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(q)[1]),$=st>=1):q.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),$=st>=2);let lt=null,_t={},gt=n.getParameter(n.SCISSOR_BOX),Kt=n.getParameter(n.VIEWPORT),we=new ye().fromArray(gt),ke=new ye().fromArray(Kt);function ge(D,ft,mt,At){let at=new Uint8Array(4),et=n.createTexture();n.bindTexture(D,et),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Rt=0;Rt<mt;Rt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,At,0,n.RGBA,n.UNSIGNED_BYTE,at):n.texImage2D(ft+Rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,at);return et}let Q={};Q[n.TEXTURE_2D]=ge(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(n.DEPTH_TEST),o.setFunc(er),Yt(!1),Pt(Zu),nt(n.CULL_FACE),Ge(ss);function nt(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Et(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function qt(D,ft){return f[D]!==ft?(n.bindFramebuffer(D,ft),f[D]=ft,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ft),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function Dt(D,ft){let mt=m,At=!1;if(D){mt=u.get(ft),mt===void 0&&(mt=[],u.set(ft,mt));let at=D.textures;if(mt.length!==at.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let et=0,Rt=at.length;et<Rt;et++)mt[et]=n.COLOR_ATTACHMENT0+et;mt.length=at.length,At=!0}}else mt[0]!==n.BACK&&(mt[0]=n.BACK,At=!0);At&&n.drawBuffers(mt)}function de(D){return x!==D?(n.useProgram(D),x=D,!0):!1}let un={[Ss]:n.FUNC_ADD,[fp]:n.FUNC_SUBTRACT,[dp]:n.FUNC_REVERSE_SUBTRACT};un[pp]=n.MIN,un[mp]=n.MAX;let L={[gp]:n.ZERO,[xp]:n.ONE,[yp]:n.SRC_COLOR,[Rl]:n.SRC_ALPHA,[Sp]:n.SRC_ALPHA_SATURATE,[bp]:n.DST_COLOR,[_p]:n.DST_ALPHA,[vp]:n.ONE_MINUS_SRC_COLOR,[Pl]:n.ONE_MINUS_SRC_ALPHA,[wp]:n.ONE_MINUS_DST_COLOR,[Mp]:n.ONE_MINUS_DST_ALPHA,[Tp]:n.CONSTANT_COLOR,[Ep]:n.ONE_MINUS_CONSTANT_COLOR,[Ap]:n.CONSTANT_ALPHA,[Cp]:n.ONE_MINUS_CONSTANT_ALPHA};function Ge(D,ft,mt,At,at,et,Rt,ee,Fe,Ae){if(D===ss){g===!0&&(Et(n.BLEND),g=!1);return}if(g===!1&&(nt(n.BLEND),g=!0),D!==up){if(D!==d||Ae!==b){if((p!==Ss||v!==Ss)&&(n.blendEquation(n.FUNC_ADD),p=Ss,v=Ss),Ae)switch(D){case vi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _i:n.blendFunc(n.ONE,n.ONE);break;case Ku:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ju:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case vi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _i:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ku:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ju:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,_=null,M=null,S=null,R.set(0,0,0),C=0,d=D,b=Ae}return}at=at||ft,et=et||mt,Rt=Rt||At,(ft!==p||at!==v)&&(n.blendEquationSeparate(un[ft],un[at]),p=ft,v=at),(mt!==y||At!==_||et!==M||Rt!==S)&&(n.blendFuncSeparate(L[mt],L[At],L[et],L[Rt]),y=mt,_=At,M=et,S=Rt),(ee.equals(R)===!1||Fe!==C)&&(n.blendColor(ee.r,ee.g,ee.b,Fe),R.copy(ee),C=Fe),d=D,b=!1}function se(D,ft){D.side===en?Et(n.CULL_FACE):nt(n.CULL_FACE);let mt=D.side===vn;ft&&(mt=!mt),Yt(mt),D.blending===vi&&D.transparent===!1?Ge(ss):Ge(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let At=D.stencilWrite;a.setTest(At),At&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),It(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):Et(n.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(D){T!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),T=D)}function Pt(D){D!==cp?(nt(n.CULL_FACE),D!==I&&(D===Zu?n.cullFace(n.BACK):D===hp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Et(n.CULL_FACE),I=D}function We(D){D!==N&&($&&n.lineWidth(D),N=D)}function It(D,ft,mt){D?(nt(n.POLYGON_OFFSET_FILL),(O!==ft||H!==mt)&&(n.polygonOffset(ft,mt),O=ft,H=mt)):Et(n.POLYGON_OFFSET_FILL)}function le(D){D?nt(n.SCISSOR_TEST):Et(n.SCISSOR_TEST)}function fn(D){D===void 0&&(D=n.TEXTURE0+J-1),lt!==D&&(n.activeTexture(D),lt=D)}function tn(D,ft,mt){mt===void 0&&(lt===null?mt=n.TEXTURE0+J-1:mt=lt);let At=_t[mt];At===void 0&&(At={type:void 0,texture:void 0},_t[mt]=At),(At.type!==D||At.texture!==ft)&&(lt!==mt&&(n.activeTexture(mt),lt=mt),n.bindTexture(D,ft||Q[D]),At.type=D,At.texture=ft)}function P(){let D=_t[lt];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function zt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Lt(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function kt(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function wt(D){we.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),we.copy(D))}function Gt(D){ke.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ke.copy(D))}function Ut(D,ft){let mt=c.get(ft);mt===void 0&&(mt=new WeakMap,c.set(ft,mt));let At=mt.get(D);At===void 0&&(At=n.getUniformBlockIndex(ft,D.name),mt.set(D,At))}function vt(D,ft){let At=c.get(ft).get(D);l.get(ft)!==At&&(n.uniformBlockBinding(ft,At,D.__bindingPointIndex),l.set(ft,At))}function ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},lt=null,_t={},f={},u=new WeakMap,m=[],x=null,g=!1,d=null,p=null,y=null,_=null,v=null,M=null,S=null,R=new yt(0,0,0),C=0,b=!1,T=null,I=null,N=null,O=null,H=null,we.set(0,0,n.canvas.width,n.canvas.height),ke.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:Et,bindFramebuffer:qt,drawBuffers:Dt,useProgram:de,setBlending:Ge,setMaterial:se,setFlipSided:Yt,setCullFace:Pt,setLineWidth:We,setPolygonOffset:It,setScissorTest:le,activeTexture:fn,bindTexture:tn,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:V,texImage2D:kt,texImage3D:ut,updateUBOMapping:Ut,uniformBlockBinding:vt,texStorage2D:dt,texStorage3D:Lt,texSubImage2D:j,texSubImage3D:it,compressedTexSubImage2D:Z,compressedTexSubImage3D:zt,scissor:wt,viewport:Gt,reset:ae}}function j_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Zt,h=new WeakMap,f,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,E){return m?new OffscreenCanvas(P,E):Ko("canvas")}function g(P,E,V){let j=1,it=tn(P);if((it.width>V||it.height>V)&&(j=V/Math.max(it.width,it.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Z=Math.floor(j*it.width),zt=Math.floor(j*it.height);f===void 0&&(f=x(Z,zt));let dt=E?x(Z,zt):f;return dt.width=Z,dt.height=zt,dt.getContext("2d").drawImage(P,0,0,Z,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Z+"x"+zt+")."),dt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function d(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(P,E,V,j,it=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=E;if(E===n.RED&&(V===n.FLOAT&&(Z=n.R32F),V===n.HALF_FLOAT&&(Z=n.R16F),V===n.UNSIGNED_BYTE&&(Z=n.R8)),E===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.R8UI),V===n.UNSIGNED_SHORT&&(Z=n.R16UI),V===n.UNSIGNED_INT&&(Z=n.R32UI),V===n.BYTE&&(Z=n.R8I),V===n.SHORT&&(Z=n.R16I),V===n.INT&&(Z=n.R32I)),E===n.RG&&(V===n.FLOAT&&(Z=n.RG32F),V===n.HALF_FLOAT&&(Z=n.RG16F),V===n.UNSIGNED_BYTE&&(Z=n.RG8)),E===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RG8UI),V===n.UNSIGNED_SHORT&&(Z=n.RG16UI),V===n.UNSIGNED_INT&&(Z=n.RG32UI),V===n.BYTE&&(Z=n.RG8I),V===n.SHORT&&(Z=n.RG16I),V===n.INT&&(Z=n.RG32I)),E===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),V===n.UNSIGNED_INT&&(Z=n.RGB32UI),V===n.BYTE&&(Z=n.RGB8I),V===n.SHORT&&(Z=n.RGB16I),V===n.INT&&(Z=n.RGB32I)),E===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),V===n.UNSIGNED_INT&&(Z=n.RGBA32UI),V===n.BYTE&&(Z=n.RGBA8I),V===n.SHORT&&(Z=n.RGBA16I),V===n.INT&&(Z=n.RGBA32I)),E===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),E===n.RGBA){let zt=it?Zo:ve.getTransfer(j);V===n.FLOAT&&(Z=n.RGBA32F),V===n.HALF_FLOAT&&(Z=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Z=zt===Pe?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(P,E){let V;return P?E===null||E===Ui||E===ao?V=n.DEPTH24_STENCIL8:E===hi?V=n.DEPTH32F_STENCIL8:E===oo&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ui||E===ao?V=n.DEPTH_COMPONENT24:E===hi?V=n.DEPTH_COMPONENT32F:E===oo&&(V=n.DEPTH_COMPONENT16),V}function M(P,E){return d(P)===!0||P.isFramebufferTexture&&P.minFilter!==En&&P.minFilter!==pn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function S(P){let E=P.target;E.removeEventListener("dispose",S),C(E),E.isVideoTexture&&h.delete(E)}function R(P){let E=P.target;E.removeEventListener("dispose",R),T(E)}function C(P){let E=i.get(P);if(E.__webglInit===void 0)return;let V=P.source,j=u.get(V);if(j){let it=j[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(P),Object.keys(j).length===0&&u.delete(V)}i.remove(P)}function b(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let V=P.source,j=u.get(V);delete j[E.__cacheKey],o.memory.textures--}function T(P){let E=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(E.__webglFramebuffer[j]))for(let it=0;it<E.__webglFramebuffer[j].length;it++)n.deleteFramebuffer(E.__webglFramebuffer[j][it]);else n.deleteFramebuffer(E.__webglFramebuffer[j]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[j])}else{if(Array.isArray(E.__webglFramebuffer))for(let j=0;j<E.__webglFramebuffer.length;j++)n.deleteFramebuffer(E.__webglFramebuffer[j]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let j=0;j<E.__webglColorRenderbuffer.length;j++)E.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[j]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let V=P.textures;for(let j=0,it=V.length;j<it;j++){let Z=i.get(V[j]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(V[j])}i.remove(P)}let I=0;function N(){I=0}function O(){let P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function H(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function J(P,E){let V=i.get(P);if(P.isVideoTexture&&le(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let j=P.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(V,P,E);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+E)}function $(P,E){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){Q(V,P,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+E)}function st(P,E){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){Q(V,P,E);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+E)}function q(P,E){let V=i.get(P);if(P.version>0&&V.__version!==P.version){nt(V,P,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+E)}let lt={[Zr]:n.REPEAT,[ws]:n.CLAMP_TO_EDGE,[Il]:n.MIRRORED_REPEAT},_t={[En]:n.NEAREST,[Op]:n.NEAREST_MIPMAP_NEAREST,[Ma]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[hc]:n.LINEAR_MIPMAP_NEAREST,[ki]:n.LINEAR_MIPMAP_LINEAR},gt={[Hp]:n.NEVER,[$p]:n.ALWAYS,[Gp]:n.LESS,[lf]:n.LEQUAL,[Wp]:n.EQUAL,[Yp]:n.GEQUAL,[Xp]:n.GREATER,[qp]:n.NOTEQUAL};function Kt(P,E){if(E.type===hi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===pn||E.magFilter===hc||E.magFilter===Ma||E.magFilter===ki||E.minFilter===pn||E.minFilter===hc||E.minFilter===Ma||E.minFilter===ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,lt[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,lt[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,lt[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,_t[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,_t[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,gt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===En||E.minFilter!==Ma&&E.minFilter!==ki||E.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function we(P,E){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",S));let j=E.source,it=u.get(j);it===void 0&&(it={},u.set(j,it));let Z=H(E);if(Z!==P.__cacheKey){it[Z]===void 0&&(it[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),it[Z].usedTimes++;let zt=it[P.__cacheKey];zt!==void 0&&(it[P.__cacheKey].usedTimes--,zt.usedTimes===0&&b(E)),P.__cacheKey=Z,P.__webglTexture=it[Z].texture}return V}function ke(P,E,V){return Math.floor(Math.floor(P/V)/E)}function ge(P,E,V,j){let Z=P.updateRanges;if(Z.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,V,j,E.data);else{Z.sort((ut,wt)=>ut.start-wt.start);let zt=0;for(let ut=1;ut<Z.length;ut++){let wt=Z[zt],Gt=Z[ut],Ut=wt.start+wt.count,vt=ke(Gt.start,E.width,4),ae=ke(wt.start,E.width,4);Gt.start<=Ut+1&&vt===ae&&ke(Gt.start+Gt.count-1,E.width,4)===vt?wt.count=Math.max(wt.count,Gt.start+Gt.count-wt.start):(++zt,Z[zt]=Gt)}Z.length=zt+1;let dt=n.getParameter(n.UNPACK_ROW_LENGTH),Lt=n.getParameter(n.UNPACK_SKIP_PIXELS),kt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let ut=0,wt=Z.length;ut<wt;ut++){let Gt=Z[ut],Ut=Math.floor(Gt.start/4),vt=Math.ceil(Gt.count/4),ae=Ut%E.width,D=Math.floor(Ut/E.width),ft=vt,mt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),e.texSubImage2D(n.TEXTURE_2D,0,ae,D,ft,mt,V,j,E.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,dt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Lt),n.pixelStorei(n.UNPACK_SKIP_ROWS,kt)}}function Q(P,E,V){let j=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(j=n.TEXTURE_3D);let it=we(P,E),Z=E.source;e.bindTexture(j,P.__webglTexture,n.TEXTURE0+V);let zt=i.get(Z);if(Z.version!==zt.__version||it===!0){e.activeTexture(n.TEXTURE0+V);let dt=ve.getPrimaries(ve.workingColorSpace),Lt=E.colorSpace===os?null:ve.getPrimaries(E.colorSpace),kt=E.colorSpace===os||dt===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let ut=g(E.image,!1,s.maxTextureSize);ut=fn(E,ut);let wt=r.convert(E.format,E.colorSpace),Gt=r.convert(E.type),Ut=_(E.internalFormat,wt,Gt,E.colorSpace,E.isVideoTexture);Kt(j,E);let vt,ae=E.mipmaps,D=E.isVideoTexture!==!0,ft=zt.__version===void 0||it===!0,mt=Z.dataReady,At=M(E,ut);if(E.isDepthTexture)Ut=v(E.format===lo,E.type),ft&&(D?e.texStorage2D(n.TEXTURE_2D,1,Ut,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,Ut,ut.width,ut.height,0,wt,Gt,null));else if(E.isDataTexture)if(ae.length>0){D&&ft&&e.texStorage2D(n.TEXTURE_2D,At,Ut,ae[0].width,ae[0].height);for(let at=0,et=ae.length;at<et;at++)vt=ae[at],D?mt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,vt.width,vt.height,wt,Gt,vt.data):e.texImage2D(n.TEXTURE_2D,at,Ut,vt.width,vt.height,0,wt,Gt,vt.data);E.generateMipmaps=!1}else D?(ft&&e.texStorage2D(n.TEXTURE_2D,At,Ut,ut.width,ut.height),mt&&ge(E,ut,wt,Gt)):e.texImage2D(n.TEXTURE_2D,0,Ut,ut.width,ut.height,0,wt,Gt,ut.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){D&&ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Ut,ae[0].width,ae[0].height,ut.depth);for(let at=0,et=ae.length;at<et;at++)if(vt=ae[at],E.format!==ei)if(wt!==null)if(D){if(mt)if(E.layerUpdates.size>0){let Rt=df(vt.width,vt.height,E.format,E.type);for(let ee of E.layerUpdates){let Fe=vt.data.subarray(ee*Rt/vt.data.BYTES_PER_ELEMENT,(ee+1)*Rt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,ee,vt.width,vt.height,1,wt,Fe)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,vt.width,vt.height,ut.depth,wt,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,Ut,vt.width,vt.height,ut.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,vt.width,vt.height,ut.depth,wt,Gt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,Ut,vt.width,vt.height,ut.depth,0,wt,Gt,vt.data)}else{D&&ft&&e.texStorage2D(n.TEXTURE_2D,At,Ut,ae[0].width,ae[0].height);for(let at=0,et=ae.length;at<et;at++)vt=ae[at],E.format!==ei?wt!==null?D?mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,vt.width,vt.height,wt,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,at,Ut,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?mt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,vt.width,vt.height,wt,Gt,vt.data):e.texImage2D(n.TEXTURE_2D,at,Ut,vt.width,vt.height,0,wt,Gt,vt.data)}else if(E.isDataArrayTexture)if(D){if(ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Ut,ut.width,ut.height,ut.depth),mt)if(E.layerUpdates.size>0){let at=df(ut.width,ut.height,E.format,E.type);for(let et of E.layerUpdates){let Rt=ut.data.subarray(et*at/ut.data.BYTES_PER_ELEMENT,(et+1)*at/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,ut.width,ut.height,1,wt,Gt,Rt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,wt,Gt,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,ut.width,ut.height,ut.depth,0,wt,Gt,ut.data);else if(E.isData3DTexture)D?(ft&&e.texStorage3D(n.TEXTURE_3D,At,Ut,ut.width,ut.height,ut.depth),mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,wt,Gt,ut.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,ut.width,ut.height,ut.depth,0,wt,Gt,ut.data);else if(E.isFramebufferTexture){if(ft)if(D)e.texStorage2D(n.TEXTURE_2D,At,Ut,ut.width,ut.height);else{let at=ut.width,et=ut.height;for(let Rt=0;Rt<At;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,Ut,at,et,0,wt,Gt,null),at>>=1,et>>=1}}else if(ae.length>0){if(D&&ft){let at=tn(ae[0]);e.texStorage2D(n.TEXTURE_2D,At,Ut,at.width,at.height)}for(let at=0,et=ae.length;at<et;at++)vt=ae[at],D?mt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,wt,Gt,vt):e.texImage2D(n.TEXTURE_2D,at,Ut,wt,Gt,vt);E.generateMipmaps=!1}else if(D){if(ft){let at=tn(ut);e.texStorage2D(n.TEXTURE_2D,At,Ut,at.width,at.height)}mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,Gt,ut)}else e.texImage2D(n.TEXTURE_2D,0,Ut,wt,Gt,ut);d(E)&&p(j),zt.__version=Z.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function nt(P,E,V){if(E.image.length!==6)return;let j=we(P,E),it=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+V);let Z=i.get(it);if(it.version!==Z.__version||j===!0){e.activeTexture(n.TEXTURE0+V);let zt=ve.getPrimaries(ve.workingColorSpace),dt=E.colorSpace===os?null:ve.getPrimaries(E.colorSpace),Lt=E.colorSpace===os||zt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let kt=E.isCompressedTexture||E.image[0].isCompressedTexture,ut=E.image[0]&&E.image[0].isDataTexture,wt=[];for(let et=0;et<6;et++)!kt&&!ut?wt[et]=g(E.image[et],!0,s.maxCubemapSize):wt[et]=ut?E.image[et].image:E.image[et],wt[et]=fn(E,wt[et]);let Gt=wt[0],Ut=r.convert(E.format,E.colorSpace),vt=r.convert(E.type),ae=_(E.internalFormat,Ut,vt,E.colorSpace),D=E.isVideoTexture!==!0,ft=Z.__version===void 0||j===!0,mt=it.dataReady,At=M(E,Gt);Kt(n.TEXTURE_CUBE_MAP,E);let at;if(kt){D&&ft&&e.texStorage2D(n.TEXTURE_CUBE_MAP,At,ae,Gt.width,Gt.height);for(let et=0;et<6;et++){at=wt[et].mipmaps;for(let Rt=0;Rt<at.length;Rt++){let ee=at[Rt];E.format!==ei?Ut!==null?D?mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt,0,0,ee.width,ee.height,Ut,ee.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt,ae,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt,0,0,ee.width,ee.height,Ut,vt,ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt,ae,ee.width,ee.height,0,Ut,vt,ee.data)}}}else{if(at=E.mipmaps,D&&ft){at.length>0&&At++;let et=tn(wt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,At,ae,et.width,et.height)}for(let et=0;et<6;et++)if(ut){D?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,wt[et].width,wt[et].height,Ut,vt,wt[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ae,wt[et].width,wt[et].height,0,Ut,vt,wt[et].data);for(let Rt=0;Rt<at.length;Rt++){let Fe=at[Rt].image[et].image;D?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt+1,0,0,Fe.width,Fe.height,Ut,vt,Fe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt+1,ae,Fe.width,Fe.height,0,Ut,vt,Fe.data)}}else{D?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ut,vt,wt[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ae,Ut,vt,wt[et]);for(let Rt=0;Rt<at.length;Rt++){let ee=at[Rt];D?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt+1,0,0,Ut,vt,ee.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt+1,ae,Ut,vt,ee.image[et])}}}d(E)&&p(n.TEXTURE_CUBE_MAP),Z.__version=it.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Et(P,E,V,j,it,Z){let zt=r.convert(V.format,V.colorSpace),dt=r.convert(V.type),Lt=_(V.internalFormat,zt,dt,V.colorSpace),kt=i.get(E),ut=i.get(V);if(ut.__renderTarget=E,!kt.__hasExternalTextures){let wt=Math.max(1,E.width>>Z),Gt=Math.max(1,E.height>>Z);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,Z,Lt,wt,Gt,E.depth,0,zt,dt,null):e.texImage2D(it,Z,Lt,wt,Gt,0,zt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),It(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,it,ut.__webglTexture,0,We(E)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,it,ut.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(P,E,V){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let j=E.depthTexture,it=j&&j.isDepthTexture?j.type:null,Z=v(E.stencilBuffer,it),zt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=We(E);It(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,Z,E.width,E.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,Z,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Z,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,zt,n.RENDERBUFFER,P)}else{let j=E.textures;for(let it=0;it<j.length;it++){let Z=j[it],zt=r.convert(Z.format,Z.colorSpace),dt=r.convert(Z.type),Lt=_(Z.internalFormat,zt,dt,Z.colorSpace),kt=We(E);V&&It(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt,Lt,E.width,E.height):It(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt,Lt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Lt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(E.depthTexture);j.__renderTarget=E,(!j.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),J(E.depthTexture,0);let it=j.__webglTexture,Z=We(E);if(E.depthTexture.format===Jr)It(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(E.depthTexture.format===lo)It(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function de(P){let E=i.get(P),V=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let j=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),j){let it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,j.removeEventListener("dispose",it)};j.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=j}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let j=P.texture.mipmaps;j&&j.length>0?Dt(E.__webglFramebuffer[0],P):Dt(E.__webglFramebuffer,P)}else if(V){E.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[j]),E.__webglDepthbuffer[j]===void 0)E.__webglDepthbuffer[j]=n.createRenderbuffer(),qt(E.__webglDepthbuffer[j],P,!1);else{let it=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,Z)}}else{let j=P.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),qt(E.__webglDepthbuffer,P,!1);else{let it=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,Z)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function un(P,E,V){let j=i.get(P);E!==void 0&&Et(j.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&de(P)}function L(P){let E=P.texture,V=i.get(P),j=i.get(E);P.addEventListener("dispose",R);let it=P.textures,Z=P.isWebGLCubeRenderTarget===!0,zt=it.length>1;if(zt||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=E.version,o.memory.textures++),Z){V.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[dt]=[];for(let Lt=0;Lt<E.mipmaps.length;Lt++)V.__webglFramebuffer[dt][Lt]=n.createFramebuffer()}else V.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let dt=0;dt<E.mipmaps.length;dt++)V.__webglFramebuffer[dt]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(zt)for(let dt=0,Lt=it.length;dt<Lt;dt++){let kt=i.get(it[dt]);kt.__webglTexture===void 0&&(kt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&It(P)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let dt=0;dt<it.length;dt++){let Lt=it[dt];V.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[dt]);let kt=r.convert(Lt.format,Lt.colorSpace),ut=r.convert(Lt.type),wt=_(Lt.internalFormat,kt,ut,Lt.colorSpace,P.isXRRenderTarget===!0),Gt=We(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt,wt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,V.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),qt(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Kt(n.TEXTURE_CUBE_MAP,E);for(let dt=0;dt<6;dt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Lt=0;Lt<E.mipmaps.length;Lt++)Et(V.__webglFramebuffer[dt][Lt],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Lt);else Et(V.__webglFramebuffer[dt],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);d(E)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let dt=0,Lt=it.length;dt<Lt;dt++){let kt=it[dt],ut=i.get(kt),wt=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(wt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(wt,ut.__webglTexture),Kt(wt,kt),Et(V.__webglFramebuffer,P,kt,n.COLOR_ATTACHMENT0+dt,wt,0),d(kt)&&p(wt)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,j.__webglTexture),Kt(dt,E),E.mipmaps&&E.mipmaps.length>0)for(let Lt=0;Lt<E.mipmaps.length;Lt++)Et(V.__webglFramebuffer[Lt],P,E,n.COLOR_ATTACHMENT0,dt,Lt);else Et(V.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,dt,0);d(E)&&p(dt),e.unbindTexture()}P.depthBuffer&&de(P)}function Ge(P){let E=P.textures;for(let V=0,j=E.length;V<j;V++){let it=E[V];if(d(it)){let Z=y(P),zt=i.get(it).__webglTexture;e.bindTexture(Z,zt),p(Z),e.unbindTexture()}}}let se=[],Yt=[];function Pt(P){if(P.samples>0){if(It(P)===!1){let E=P.textures,V=P.width,j=P.height,it=n.COLOR_BUFFER_BIT,Z=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,zt=i.get(P),dt=E.length>1;if(dt)for(let kt=0;kt<E.length;kt++)e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);let Lt=P.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let kt=0;kt<E.length;kt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,zt.__webglColorRenderbuffer[kt]);let ut=i.get(E[kt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ut,0)}n.blitFramebuffer(0,0,V,j,0,0,V,j,it,n.NEAREST),l===!0&&(se.length=0,Yt.length=0,se.push(n.COLOR_ATTACHMENT0+kt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(se.push(Z),Yt.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Yt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let kt=0;kt<E.length;kt++){e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.RENDERBUFFER,zt.__webglColorRenderbuffer[kt]);let ut=i.get(E[kt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.TEXTURE_2D,ut,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function We(P){return Math.min(s.maxSamples,P.samples)}function It(P){let E=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function le(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function fn(P,E){let V=P.colorSpace,j=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==ts&&V!==os&&(ve.getTransfer(V)===Pe?(j!==ei||it!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function tn(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=J,this.setTexture2DArray=$,this.setTexture3D=st,this.setTextureCube=q,this.rebindTextures=un,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=It}function Q_(n,t){function e(i,s=os){let r,o=ve.getTransfer(s);if(i===Xn)return n.UNSIGNED_BYTE;if(i===fc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===dc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===tf)return n.BYTE;if(i===ef)return n.SHORT;if(i===oo)return n.UNSIGNED_SHORT;if(i===uc)return n.INT;if(i===Ui)return n.UNSIGNED_INT;if(i===hi)return n.FLOAT;if(i===rs)return n.HALF_FLOAT;if(i===rf)return n.ALPHA;if(i===of)return n.RGB;if(i===ei)return n.RGBA;if(i===Jr)return n.DEPTH_COMPONENT;if(i===lo)return n.DEPTH_STENCIL;if(i===pc)return n.RED;if(i===mc)return n.RED_INTEGER;if(i===af)return n.RG;if(i===gc)return n.RG_INTEGER;if(i===xc)return n.RGBA_INTEGER;if(i===ba||i===wa||i===Sa||i===Ta)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yc||i===vc||i===_c||i===Mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bc||i===wc||i===Sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bc||i===wc)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Tc||i===Ec||i===Ac||i===Cc||i===Rc||i===Pc||i===Ic||i===Lc||i===Dc||i===kc||i===Uc||i===Nc||i===Fc||i===zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ec)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ac)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ic)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oc||i===Bc||i===Vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Oc)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hc||i===Gc||i===Wc||i===Xc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Hc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ao?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var tM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eM=`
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

}`,Ef=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ve({vertexShader:tM,fragmentShader:eM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new Es(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Af=class extends es{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,x=null,g=typeof XRWebGLBinding<"u",d=new Ef,p={},y=e.getContextAttributes(),_=null,v=null,M=[],S=[],R=new Zt,C=null,b=new gn;b.viewport=new ye;let T=new gn;T.viewport=new ye;let I=[b,T],N=new jl,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let nt=M[Q];return nt===void 0&&(nt=new to,M[Q]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Q){let nt=M[Q];return nt===void 0&&(nt=new to,M[Q]=nt),nt.getGripSpace()},this.getHand=function(Q){let nt=M[Q];return nt===void 0&&(nt=new to,M[Q]=nt),nt.getHandSpace()};function J(Q){let nt=S.indexOf(Q.inputSource);if(nt===-1)return;let Et=M[nt];Et!==void 0&&(Et.update(Q.inputSource,Q.frame,c||o),Et.dispatchEvent({type:Q.type,data:Q.inputSource}))}function $(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",st);for(let Q=0;Q<M.length;Q++){let nt=S[Q];nt!==null&&(S[Q]=null,M[Q].disconnect(nt))}O=null,H=null,d.reset();for(let Q in p)delete p[Q];t.setRenderTarget(_),m=null,u=null,f=null,s=null,v=null,ge.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",$),s.addEventListener("inputsourceschange",st),y.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(R),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,qt=null,Dt=null;y.depth&&(Dt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=y.stencil?lo:Jr,qt=y.stencil?ao:Ui);let de={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(de),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new yn(u.textureWidth,u.textureHeight,{format:ei,type:Xn,depthTexture:new sr(u.textureWidth,u.textureHeight,qt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let Et={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new yn(m.framebufferWidth,m.framebufferHeight,{format:ei,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ge.setContext(s),ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function st(Q){for(let nt=0;nt<Q.removed.length;nt++){let Et=Q.removed[nt],qt=S.indexOf(Et);qt>=0&&(S[qt]=null,M[qt].disconnect(Et))}for(let nt=0;nt<Q.added.length;nt++){let Et=Q.added[nt],qt=S.indexOf(Et);if(qt===-1){for(let de=0;de<M.length;de++)if(de>=S.length){S.push(Et),qt=de;break}else if(S[de]===null){S[de]=Et,qt=de;break}if(qt===-1)break}let Dt=M[qt];Dt&&Dt.connect(Et)}}let q=new U,lt=new U;function _t(Q,nt,Et){q.setFromMatrixPosition(nt.matrixWorld),lt.setFromMatrixPosition(Et.matrixWorld);let qt=q.distanceTo(lt),Dt=nt.projectionMatrix.elements,de=Et.projectionMatrix.elements,un=Dt[14]/(Dt[10]-1),L=Dt[14]/(Dt[10]+1),Ge=(Dt[9]+1)/Dt[5],se=(Dt[9]-1)/Dt[5],Yt=(Dt[8]-1)/Dt[0],Pt=(de[8]+1)/de[0],We=un*Yt,It=un*Pt,le=qt/(-Yt+Pt),fn=le*-Yt;if(nt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(fn),Q.translateZ(le),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Dt[10]===-1)Q.projectionMatrix.copy(nt.projectionMatrix),Q.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let tn=un+le,P=L+le,E=We-fn,V=It+(qt-fn),j=Ge*L/P*tn,it=se*L/P*tn;Q.projectionMatrix.makePerspective(E,V,j,it,tn,P),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function gt(Q,nt){nt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(nt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let nt=Q.near,Et=Q.far;d.texture!==null&&(d.depthNear>0&&(nt=d.depthNear),d.depthFar>0&&(Et=d.depthFar)),N.near=T.near=b.near=nt,N.far=T.far=b.far=Et,(O!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,H=N.far),N.layers.mask=Q.layers.mask|6,b.layers.mask=N.layers.mask&3,T.layers.mask=N.layers.mask&5;let qt=Q.parent,Dt=N.cameras;gt(N,qt);for(let de=0;de<Dt.length;de++)gt(Dt[de],qt);Dt.length===2?_t(N,b,T):N.projectionMatrix.copy(b.projectionMatrix),Kt(Q,N,qt)};function Kt(Q,nt,Et){Et===null?Q.matrix.copy(nt.matrixWorld):(Q.matrix.copy(Et.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(nt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(nt.projectionMatrix),Q.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Dl*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(N)},this.getCameraTexture=function(Q){return p[Q]};let we=null;function ke(Q,nt){if(h=nt.getViewerPose(c||o),x=nt,h!==null){let Et=h.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let qt=!1;Et.length!==N.cameras.length&&(N.cameras.length=0,qt=!0);for(let L=0;L<Et.length;L++){let Ge=Et[L],se=null;if(m!==null)se=m.getViewport(Ge);else{let Pt=f.getViewSubImage(u,Ge);se=Pt.viewport,L===0&&(t.setRenderTargetTextures(v,Pt.colorTexture,Pt.depthStencilTexture),t.setRenderTarget(v))}let Yt=I[L];Yt===void 0&&(Yt=new gn,Yt.layers.enable(L),Yt.viewport=new ye,I[L]=Yt),Yt.matrix.fromArray(Ge.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Ge.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(se.x,se.y,se.width,se.height),L===0&&(N.matrix.copy(Yt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),qt===!0&&N.cameras.push(Yt)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=i.getBinding();let L=f.getDepthInformation(Et[0]);L&&L.isValid&&L.texture&&d.init(L,s.renderState)}if(Dt&&Dt.includes("camera-access")&&g){t.state.unbindTexture(),f=i.getBinding();for(let L=0;L<Et.length;L++){let Ge=Et[L].camera;if(Ge){let se=p[Ge];se||(se=new oa,p[Ge]=se);let Yt=f.getCameraImage(Ge);se.sourceTexture=Yt}}}}for(let Et=0;Et<M.length;Et++){let qt=S[Et],Dt=M[Et];qt!==null&&Dt!==void 0&&Dt.update(qt,nt,c||o)}we&&we(Q,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),x=null}let ge=new Em;ge.setAnimationLoop(ke),this.setAnimationLoop=function(Q){we=Q},this.dispose=function(){}}},pr=new An,nM=new te;function iM(n,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function i(d,p){p.color.getRGB(d.fogColor.value,hf(n)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(d,p):p.isMeshToonMaterial?(r(d,p),f(d,p)):p.isMeshPhongMaterial?(r(d,p),h(d,p)):p.isMeshStandardMaterial?(r(d,p),u(d,p),p.isMeshPhysicalMaterial&&m(d,p,v)):p.isMeshMatcapMaterial?(r(d,p),x(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),g(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(o(d,p),p.isLineDashedMaterial&&a(d,p)):p.isPointsMaterial?l(d,p,y,_):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===vn&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===vn&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let y=t.get(p),_=y.envMap,v=y.envMapRotation;_&&(d.envMap.value=_,pr.copy(v),pr.x*=-1,pr.y*=-1,pr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),d.envMapRotation.value.setFromMatrix4(nM.makeRotationFromEuler(pr)),d.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function o(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function a(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,y,_){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*y,d.scale.value=_*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function f(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function u(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,y){d.ior.value=p.ior,p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function x(d,p){p.matcap&&(d.matcap.value=p.matcap)}function g(d,p){let y=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sM(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;i.uniformBlockBinding(y,v)}function c(y,_){let v=s[y.id];v===void 0&&(x(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",d));let M=_.program;i.updateUBOMapping(y,M);let S=t.render.frame;r[y.id]!==S&&(u(y),r[y.id]=S)}function h(y){let _=f();y.__bindingPointIndex=_;let v=n.createBuffer(),M=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,M,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let _=s[y.id],v=y.uniforms,M=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,R=v.length;S<R;S++){let C=Array.isArray(v[S])?v[S]:[v[S]];for(let b=0,T=C.length;b<T;b++){let I=C[b];if(m(I,S,b,M)===!0){let N=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],H=0;for(let J=0;J<O.length;J++){let $=O[J],st=g($);typeof $=="number"||typeof $=="boolean"?(I.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,N+H,I.__data)):$.isMatrix3?(I.__data[0]=$.elements[0],I.__data[1]=$.elements[1],I.__data[2]=$.elements[2],I.__data[3]=0,I.__data[4]=$.elements[3],I.__data[5]=$.elements[4],I.__data[6]=$.elements[5],I.__data[7]=0,I.__data[8]=$.elements[6],I.__data[9]=$.elements[7],I.__data[10]=$.elements[8],I.__data[11]=0):($.toArray(I.__data,H),H+=st.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(y,_,v,M){let S=y.value,R=_+"_"+v;if(M[R]===void 0)return typeof S=="number"||typeof S=="boolean"?M[R]=S:M[R]=S.clone(),!0;{let C=M[R];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return M[R]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function x(y){let _=y.uniforms,v=0,M=16;for(let R=0,C=_.length;R<C;R++){let b=Array.isArray(_[R])?_[R]:[_[R]];for(let T=0,I=b.length;T<I;T++){let N=b[T],O=Array.isArray(N.value)?N.value:[N.value];for(let H=0,J=O.length;H<J;H++){let $=O[H],st=g($),q=v%M,lt=q%st.boundary,_t=q+lt;v+=lt,_t!==0&&M-_t<st.storage&&(v+=M-_t),N.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=st.storage}}}let S=v%M;return S>0&&(v+=M-S),y.__size=v,y.__cache={},this}function g(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function d(y){let _=y.target;_.removeEventListener("dispose",d);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Qc=class{constructor(t={}){let{canvas:e=Zp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let x=new Uint32Array(4),g=new Int32Array(4),d=null,p=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,M=!1;this._outputColorSpace=jn;let S=0,R=0,C=null,b=-1,T=null,I=new ye,N=new ye,O=null,H=new yt(0),J=0,$=e.width,st=e.height,q=1,lt=null,_t=null,gt=new ye(0,0,$,st),Kt=new ye(0,0,$,st),we=!1,ke=new no,ge=!1,Q=!1,nt=new te,Et=new U,qt=new ye,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function un(){return C===null?q:1}let L=i;function Ge(A,F){return e.getContext(A,F)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",at,!1),L===null){let F="webgl2";if(L=Ge(F,A),L===null)throw Ge(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let se,Yt,Pt,We,It,le,fn,tn,P,E,V,j,it,Z,zt,dt,Lt,kt,ut,wt,Gt,Ut,vt,ae;function D(){se=new bv(L),se.init(),Ut=new Q_(L,se),Yt=new mv(L,se,t,Ut),Pt=new K_(L,se),Yt.reversedDepthBuffer&&u&&Pt.buffers.depth.setReversed(!0),We=new Tv(L),It=new z_,le=new j_(L,se,Pt,It,Yt,Ut,We),fn=new xv(v),tn=new Mv(v),P=new I1(L),vt=new dv(L,P),E=new wv(L,P,We,vt),V=new Av(L,E,P,We),ut=new Ev(L,Yt,le),dt=new gv(It),j=new F_(v,fn,tn,se,Yt,vt,dt),it=new iM(v,It),Z=new B_,zt=new q_(se),kt=new fv(v,fn,tn,Pt,V,m,l),Lt=new Z_(v,V,Yt),ae=new sM(L,We,Yt,Pt),wt=new pv(L,se,We),Gt=new Sv(L,se,We),We.programs=j.programs,v.capabilities=Yt,v.extensions=se,v.properties=It,v.renderLists=Z,v.shadowMap=Lt,v.state=Pt,v.info=We}D();let ft=new Af(v,L);this.xr=ft,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=se.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=se.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(A){A!==void 0&&(q=A,this.setSize($,st,!1))},this.getSize=function(A){return A.set($,st)},this.setSize=function(A,F,X=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=A,st=F,e.width=Math.floor(A*q),e.height=Math.floor(F*q),X===!0&&(e.style.width=A+"px",e.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set($*q,st*q).floor()},this.setDrawingBufferSize=function(A,F,X){$=A,st=F,q=X,e.width=Math.floor(A*X),e.height=Math.floor(F*X),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(I)},this.getViewport=function(A){return A.copy(gt)},this.setViewport=function(A,F,X,Y){A.isVector4?gt.set(A.x,A.y,A.z,A.w):gt.set(A,F,X,Y),Pt.viewport(I.copy(gt).multiplyScalar(q).round())},this.getScissor=function(A){return A.copy(Kt)},this.setScissor=function(A,F,X,Y){A.isVector4?Kt.set(A.x,A.y,A.z,A.w):Kt.set(A,F,X,Y),Pt.scissor(N.copy(Kt).multiplyScalar(q).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(A){Pt.setScissorTest(we=A)},this.setOpaqueSort=function(A){lt=A},this.setTransparentSort=function(A){_t=A},this.getClearColor=function(A){return A.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,X=!0){let Y=0;if(A){let z=!1;if(C!==null){let ct=C.texture.format;z=ct===xc||ct===gc||ct===mc}if(z){let ct=C.texture.type,Mt=ct===Xn||ct===Ui||ct===oo||ct===ao||ct===fc||ct===dc,Ct=kt.getClearColor(),Tt=kt.getClearAlpha(),Ht=Ct.r,$t=Ct.g,Ot=Ct.b;Mt?(x[0]=Ht,x[1]=$t,x[2]=Ot,x[3]=Tt,L.clearBufferuiv(L.COLOR,0,x)):(g[0]=Ht,g[1]=$t,g[2]=Ot,g[3]=Tt,L.clearBufferiv(L.COLOR,0,g))}else Y|=L.COLOR_BUFFER_BIT}F&&(Y|=L.DEPTH_BUFFER_BIT),X&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",at,!1),kt.dispose(),Z.dispose(),zt.dispose(),It.dispose(),fn.dispose(),tn.dispose(),V.dispose(),vt.dispose(),ae.dispose(),j.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Ri),ft.removeEventListener("sessionend",bd),$s.stop()};function mt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let A=We.autoReset,F=Lt.enabled,X=Lt.autoUpdate,Y=Lt.needsUpdate,z=Lt.type;D(),We.autoReset=A,Lt.enabled=F,Lt.autoUpdate=X,Lt.needsUpdate=Y,Lt.type=z}function at(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function et(A){let F=A.target;F.removeEventListener("dispose",et),Rt(F)}function Rt(A){ee(A),It.remove(A)}function ee(A){let F=It.get(A).programs;F!==void 0&&(F.forEach(function(X){j.releaseProgram(X)}),A.isShaderMaterial&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,X,Y,z,ct){F===null&&(F=Dt);let Mt=z.isMesh&&z.matrixWorld.determinant()<0,Ct=Eg(A,F,X,Y,z);Pt.setMaterial(Y,Mt);let Tt=X.index,Ht=1;if(Y.wireframe===!0){if(Tt=E.getWireframeAttribute(X),Tt===void 0)return;Ht=2}let $t=X.drawRange,Ot=X.attributes.position,pe=$t.start*Ht,Le=($t.start+$t.count)*Ht;ct!==null&&(pe=Math.max(pe,ct.start*Ht),Le=Math.min(Le,(ct.start+ct.count)*Ht)),Tt!==null?(pe=Math.max(pe,0),Le=Math.min(Le,Tt.count)):Ot!=null&&(pe=Math.max(pe,0),Le=Math.min(Le,Ot.count));let je=Le-pe;if(je<0||je===1/0)return;vt.setup(z,Y,Ct,X,Tt);let Oe,Ue=wt;if(Tt!==null&&(Oe=P.get(Tt),Ue=Gt,Ue.setIndex(Oe)),z.isMesh)Y.wireframe===!0?(Pt.setLineWidth(Y.wireframeLinewidth*un()),Ue.setMode(L.LINES)):Ue.setMode(L.TRIANGLES);else if(z.isLine){let Bt=Y.linewidth;Bt===void 0&&(Bt=1),Pt.setLineWidth(Bt*un()),z.isLineSegments?Ue.setMode(L.LINES):z.isLineLoop?Ue.setMode(L.LINE_LOOP):Ue.setMode(L.LINE_STRIP)}else z.isPoints?Ue.setMode(L.POINTS):z.isSprite&&Ue.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Kr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ue.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))Ue.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Bt=z._multiDrawStarts,Ye=z._multiDrawCounts,Se=z._multiDrawCount,$n=Tt?P.get(Tt).bytesPerElement:1,kr=It.get(Y).currentProgram.getUniforms();for(let Zn=0;Zn<Se;Zn++)kr.setValue(L,"_gl_DrawID",Zn),Ue.render(Bt[Zn]/$n,Ye[Zn])}else if(z.isInstancedMesh)Ue.renderInstances(pe,je,z.count);else if(X.isInstancedBufferGeometry){let Bt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ye=Math.min(X.instanceCount,Bt);Ue.renderInstances(pe,je,Ye)}else Ue.render(pe,je)};function Fe(A,F,X){A.transparent===!0&&A.side===en&&A.forceSinglePass===!1?(A.side=vn,A.needsUpdate=!0,il(A,F,X),A.side=Qi,A.needsUpdate=!0,il(A,F,X),A.side=en):il(A,F,X)}this.compile=function(A,F,X=null){X===null&&(X=A),p=zt.get(X),p.init(F),_.push(p),X.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),A!==X&&A.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let Y=new Set;return A.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ct=z.material;if(ct)if(Array.isArray(ct))for(let Mt=0;Mt<ct.length;Mt++){let Ct=ct[Mt];Fe(Ct,X,z),Y.add(Ct)}else Fe(ct,X,z),Y.add(ct)}),p=_.pop(),Y},this.compileAsync=function(A,F,X=null){let Y=this.compile(A,F,X);return new Promise(z=>{function ct(){if(Y.forEach(function(Mt){It.get(Mt).currentProgram.isReady()&&Y.delete(Mt)}),Y.size===0){z(A);return}setTimeout(ct,10)}se.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Ae=null;function qi(A){Ae&&Ae(A)}function Ri(){$s.stop()}function bd(){$s.start()}let $s=new Em;$s.setAnimationLoop(qi),typeof self<"u"&&$s.setContext(self),this.setAnimationLoop=function(A){Ae=A,ft.setAnimationLoop(A),A===null?$s.stop():$s.start()},ft.addEventListener("sessionstart",Ri),ft.addEventListener("sessionend",bd),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(F),F=ft.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,F,C),p=zt.get(A,_.length),p.init(F),_.push(p),nt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ke.setFromProjectionMatrix(nt,yi,F.reversedDepth),Q=this.localClippingEnabled,ge=dt.init(this.clippingPlanes,Q),d=Z.get(A,y.length),d.init(),y.push(d),ft.enabled===!0&&ft.isPresenting===!0){let ct=v.xr.getDepthSensingMesh();ct!==null&&ou(ct,F,-1/0,v.sortObjects)}ou(A,F,0,v.sortObjects),d.finish(),v.sortObjects===!0&&d.sort(lt,_t),de=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,de&&kt.addToRenderList(d,A),this.info.render.frame++,ge===!0&&dt.beginShadows();let X=p.state.shadowsArray;Lt.render(X,A,F),ge===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=d.opaque,z=d.transmissive;if(p.setupLights(),F.isArrayCamera){let ct=F.cameras;if(z.length>0)for(let Mt=0,Ct=ct.length;Mt<Ct;Mt++){let Tt=ct[Mt];Sd(Y,z,A,Tt)}de&&kt.render(A);for(let Mt=0,Ct=ct.length;Mt<Ct;Mt++){let Tt=ct[Mt];wd(d,A,Tt,Tt.viewport)}}else z.length>0&&Sd(Y,z,A,F),de&&kt.render(A),wd(d,A,F);C!==null&&R===0&&(le.updateMultisampleRenderTarget(C),le.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(v,A,F),vt.resetDefaultState(),b=-1,T=null,_.pop(),_.length>0?(p=_[_.length-1],ge===!0&&dt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?d=y[y.length-1]:d=null};function ou(A,F,X,Y){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ke.intersectsSprite(A)){Y&&qt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(nt);let Mt=V.update(A),Ct=A.material;Ct.visible&&d.push(A,Mt,Ct,X,qt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ke.intersectsObject(A))){let Mt=V.update(A),Ct=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),qt.copy(A.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),qt.copy(Mt.boundingSphere.center)),qt.applyMatrix4(A.matrixWorld).applyMatrix4(nt)),Array.isArray(Ct)){let Tt=Mt.groups;for(let Ht=0,$t=Tt.length;Ht<$t;Ht++){let Ot=Tt[Ht],pe=Ct[Ot.materialIndex];pe&&pe.visible&&d.push(A,Mt,pe,X,qt.z,Ot)}}else Ct.visible&&d.push(A,Mt,Ct,X,qt.z,null)}}let ct=A.children;for(let Mt=0,Ct=ct.length;Mt<Ct;Mt++)ou(ct[Mt],F,X,Y)}function wd(A,F,X,Y){let z=A.opaque,ct=A.transmissive,Mt=A.transparent;p.setupLightsView(X),ge===!0&&dt.setGlobalState(v.clippingPlanes,X),Y&&Pt.viewport(I.copy(Y)),z.length>0&&nl(z,F,X),ct.length>0&&nl(ct,F,X),Mt.length>0&&nl(Mt,F,X),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Sd(A,F,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new yn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?rs:Xn,minFilter:ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));let ct=p.state.transmissionRenderTarget[Y.id],Mt=Y.viewport||I;ct.setSize(Mt.z*v.transmissionResolutionScale,Mt.w*v.transmissionResolutionScale);let Ct=v.getRenderTarget(),Tt=v.getActiveCubeFace(),Ht=v.getActiveMipmapLevel();v.setRenderTarget(ct),v.getClearColor(H),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),de&&kt.render(X);let $t=v.toneMapping;v.toneMapping=Mi;let Ot=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),ge===!0&&dt.setGlobalState(v.clippingPlanes,Y),nl(A,X,Y),le.updateMultisampleRenderTarget(ct),le.updateRenderTargetMipmap(ct),se.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let Le=0,je=F.length;Le<je;Le++){let Oe=F[Le],Ue=Oe.object,Bt=Oe.geometry,Ye=Oe.material,Se=Oe.group;if(Ye.side===en&&Ue.layers.test(Y.layers)){let $n=Ye.side;Ye.side=vn,Ye.needsUpdate=!0,Td(Ue,X,Y,Bt,Ye,Se),Ye.side=$n,Ye.needsUpdate=!0,pe=!0}}pe===!0&&(le.updateMultisampleRenderTarget(ct),le.updateRenderTargetMipmap(ct))}v.setRenderTarget(Ct,Tt,Ht),v.setClearColor(H,J),Ot!==void 0&&(Y.viewport=Ot),v.toneMapping=$t}function nl(A,F,X){let Y=F.isScene===!0?F.overrideMaterial:null;for(let z=0,ct=A.length;z<ct;z++){let Mt=A[z],Ct=Mt.object,Tt=Mt.geometry,Ht=Mt.group,$t=Mt.material;$t.allowOverride===!0&&Y!==null&&($t=Y),Ct.layers.test(X.layers)&&Td(Ct,F,X,Tt,$t,Ht)}}function Td(A,F,X,Y,z,ct){A.onBeforeRender(v,F,X,Y,z,ct),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),z.onBeforeRender(v,F,X,Y,A,ct),z.transparent===!0&&z.side===en&&z.forceSinglePass===!1?(z.side=vn,z.needsUpdate=!0,v.renderBufferDirect(X,F,Y,z,A,ct),z.side=Qi,z.needsUpdate=!0,v.renderBufferDirect(X,F,Y,z,A,ct),z.side=en):v.renderBufferDirect(X,F,Y,z,A,ct),A.onAfterRender(v,F,X,Y,z,ct)}function il(A,F,X){F.isScene!==!0&&(F=Dt);let Y=It.get(A),z=p.state.lights,ct=p.state.shadowsArray,Mt=z.state.version,Ct=j.getParameters(A,z.state,ct,F,X),Tt=j.getProgramCacheKey(Ct),Ht=Y.programs;Y.environment=A.isMeshStandardMaterial?F.environment:null,Y.fog=F.fog,Y.envMap=(A.isMeshStandardMaterial?tn:fn).get(A.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Ht===void 0&&(A.addEventListener("dispose",et),Ht=new Map,Y.programs=Ht);let $t=Ht.get(Tt);if($t!==void 0){if(Y.currentProgram===$t&&Y.lightsStateVersion===Mt)return Ad(A,Ct),$t}else Ct.uniforms=j.getUniforms(A),A.onBeforeCompile(Ct,v),$t=j.acquireProgram(Ct,Tt),Ht.set(Tt,$t),Y.uniforms=Ct.uniforms;let Ot=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ot.clippingPlanes=dt.uniform),Ad(A,Ct),Y.needsLights=Cg(A),Y.lightsStateVersion=Mt,Y.needsLights&&(Ot.ambientLightColor.value=z.state.ambient,Ot.lightProbe.value=z.state.probe,Ot.directionalLights.value=z.state.directional,Ot.directionalLightShadows.value=z.state.directionalShadow,Ot.spotLights.value=z.state.spot,Ot.spotLightShadows.value=z.state.spotShadow,Ot.rectAreaLights.value=z.state.rectArea,Ot.ltc_1.value=z.state.rectAreaLTC1,Ot.ltc_2.value=z.state.rectAreaLTC2,Ot.pointLights.value=z.state.point,Ot.pointLightShadows.value=z.state.pointShadow,Ot.hemisphereLights.value=z.state.hemi,Ot.directionalShadowMap.value=z.state.directionalShadowMap,Ot.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ot.spotShadowMap.value=z.state.spotShadowMap,Ot.spotLightMatrix.value=z.state.spotLightMatrix,Ot.spotLightMap.value=z.state.spotLightMap,Ot.pointShadowMap.value=z.state.pointShadowMap,Ot.pointShadowMatrix.value=z.state.pointShadowMatrix),Y.currentProgram=$t,Y.uniformsList=null,$t}function Ed(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=fo.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Ad(A,F){let X=It.get(A);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Eg(A,F,X,Y,z){F.isScene!==!0&&(F=Dt),le.resetTextureUnits();let ct=F.fog,Mt=Y.isMeshStandardMaterial?F.environment:null,Ct=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ts,Tt=(Y.isMeshStandardMaterial?tn:fn).get(Y.envMap||Mt),Ht=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,$t=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ot=!!X.morphAttributes.position,pe=!!X.morphAttributes.normal,Le=!!X.morphAttributes.color,je=Mi;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(je=v.toneMapping);let Oe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ue=Oe!==void 0?Oe.length:0,Bt=It.get(Y),Ye=p.state.lights;if(ge===!0&&(Q===!0||A!==T)){let zn=A===T&&Y.id===b;dt.setState(Y,A,zn)}let Se=!1;Y.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Ye.state.version||Bt.outputColorSpace!==Ct||z.isBatchedMesh&&Bt.batching===!1||!z.isBatchedMesh&&Bt.batching===!0||z.isBatchedMesh&&Bt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Bt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Bt.instancing===!1||!z.isInstancedMesh&&Bt.instancing===!0||z.isSkinnedMesh&&Bt.skinning===!1||!z.isSkinnedMesh&&Bt.skinning===!0||z.isInstancedMesh&&Bt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Bt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Bt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Bt.instancingMorph===!1&&z.morphTexture!==null||Bt.envMap!==Tt||Y.fog===!0&&Bt.fog!==ct||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==dt.numPlanes||Bt.numIntersection!==dt.numIntersection)||Bt.vertexAlphas!==Ht||Bt.vertexTangents!==$t||Bt.morphTargets!==Ot||Bt.morphNormals!==pe||Bt.morphColors!==Le||Bt.toneMapping!==je||Bt.morphTargetsCount!==Ue)&&(Se=!0):(Se=!0,Bt.__version=Y.version);let $n=Bt.currentProgram;Se===!0&&($n=il(Y,F,z));let kr=!1,Zn=!1,zo=!1,$e=$n.getUniforms(),oi=Bt.uniforms;if(Pt.useProgram($n.program)&&(kr=!0,Zn=!0,zo=!0),Y.id!==b&&(b=Y.id,Zn=!0),kr||T!==A){Pt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),$e.setValue(L,"projectionMatrix",A.projectionMatrix),$e.setValue(L,"viewMatrix",A.matrixWorldInverse);let Hn=$e.map.cameraPosition;Hn!==void 0&&Hn.setValue(L,Et.setFromMatrixPosition(A.matrixWorld)),Yt.logarithmicDepthBuffer&&$e.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&$e.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),T!==A&&(T=A,Zn=!0,zo=!0)}if(z.isSkinnedMesh){$e.setOptional(L,z,"bindMatrix"),$e.setOptional(L,z,"bindMatrixInverse");let zn=z.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),$e.setValue(L,"boneTexture",zn.boneTexture,le))}z.isBatchedMesh&&($e.setOptional(L,z,"batchingTexture"),$e.setValue(L,"batchingTexture",z._matricesTexture,le),$e.setOptional(L,z,"batchingIdTexture"),$e.setValue(L,"batchingIdTexture",z._indirectTexture,le),$e.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&$e.setValue(L,"batchingColorTexture",z._colorsTexture,le));let ai=X.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&ut.update(z,X,$n),(Zn||Bt.receiveShadow!==z.receiveShadow)&&(Bt.receiveShadow=z.receiveShadow,$e.setValue(L,"receiveShadow",z.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(oi.envMap.value=Tt,oi.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&F.environment!==null&&(oi.envMapIntensity.value=F.environmentIntensity),Zn&&($e.setValue(L,"toneMappingExposure",v.toneMappingExposure),Bt.needsLights&&Ag(oi,zo),ct&&Y.fog===!0&&it.refreshFogUniforms(oi,ct),it.refreshMaterialUniforms(oi,Y,q,st,p.state.transmissionRenderTarget[A.id]),fo.upload(L,Ed(Bt),oi,le)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(fo.upload(L,Ed(Bt),oi,le),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&$e.setValue(L,"center",z.center),$e.setValue(L,"modelViewMatrix",z.modelViewMatrix),$e.setValue(L,"normalMatrix",z.normalMatrix),$e.setValue(L,"modelMatrix",z.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let zn=Y.uniformsGroups;for(let Hn=0,au=zn.length;Hn<au;Hn++){let Zs=zn[Hn];ae.update(Zs,$n),ae.bind(Zs,$n)}}return $n}function Ag(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Cg(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,F,X){let Y=It.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),It.get(A.texture).__webglTexture=F,It.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:X,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let X=It.get(A);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0};let Rg=L.createFramebuffer();this.setRenderTarget=function(A,F=0,X=0){C=A,S=F,R=X;let Y=!0,z=null,ct=!1,Mt=!1;if(A){let Tt=It.get(A);if(Tt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(Tt.__webglFramebuffer===void 0)le.setupRenderTarget(A);else if(Tt.__hasExternalTextures)le.rebindTextures(A,It.get(A.texture).__webglTexture,It.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ot=A.depthTexture;if(Tt.__boundDepthTexture!==Ot){if(Ot!==null&&It.has(Ot)&&(A.width!==Ot.image.width||A.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(A)}}let Ht=A.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Mt=!0);let $t=It.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($t[F])?z=$t[F][X]:z=$t[F],ct=!0):A.samples>0&&le.useMultisampledRTT(A)===!1?z=It.get(A).__webglMultisampledFramebuffer:Array.isArray($t)?z=$t[X]:z=$t,I.copy(A.viewport),N.copy(A.scissor),O=A.scissorTest}else I.copy(gt).multiplyScalar(q).floor(),N.copy(Kt).multiplyScalar(q).floor(),O=we;if(X!==0&&(z=Rg),Pt.bindFramebuffer(L.FRAMEBUFFER,z)&&Y&&Pt.drawBuffers(A,z),Pt.viewport(I),Pt.scissor(N),Pt.setScissorTest(O),ct){let Tt=It.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,Tt.__webglTexture,X)}else if(Mt){let Tt=F;for(let Ht=0;Ht<A.textures.length;Ht++){let $t=It.get(A.textures[Ht]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ht,$t.__webglTexture,X,Tt)}}else if(A!==null&&X!==0){let Tt=It.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Tt.__webglTexture,X)}b=-1},this.readRenderTargetPixels=function(A,F,X,Y,z,ct,Mt,Ct=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=It.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Mt!==void 0&&(Tt=Tt[Mt]),Tt){Pt.bindFramebuffer(L.FRAMEBUFFER,Tt);try{let Ht=A.textures[Ct],$t=Ht.format,Ot=Ht.type;if(!Yt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-Y&&X>=0&&X<=A.height-z&&(A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ct),L.readPixels(F,X,Y,z,Ut.convert($t),Ut.convert(Ot),ct))}finally{let Ht=C!==null?It.get(C).__webglFramebuffer:null;Pt.bindFramebuffer(L.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(A,F,X,Y,z,ct,Mt,Ct=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=It.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Mt!==void 0&&(Tt=Tt[Mt]),Tt)if(F>=0&&F<=A.width-Y&&X>=0&&X<=A.height-z){Pt.bindFramebuffer(L.FRAMEBUFFER,Tt);let Ht=A.textures[Ct],$t=Ht.format,Ot=Ht.type;if(!Yt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,pe),L.bufferData(L.PIXEL_PACK_BUFFER,ct.byteLength,L.STREAM_READ),A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ct),L.readPixels(F,X,Y,z,Ut.convert($t),Ut.convert(Ot),0);let Le=C!==null?It.get(C).__webglFramebuffer:null;Pt.bindFramebuffer(L.FRAMEBUFFER,Le);let je=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Jp(L,je,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,pe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ct),L.deleteBuffer(pe),L.deleteSync(je),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,X=0){let Y=Math.pow(2,-X),z=Math.floor(A.image.width*Y),ct=Math.floor(A.image.height*Y),Mt=F!==null?F.x:0,Ct=F!==null?F.y:0;le.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Mt,Ct,z,ct),Pt.unbindTexture()};let Pg=L.createFramebuffer(),Ig=L.createFramebuffer();this.copyTextureToTexture=function(A,F,X=null,Y=null,z=0,ct=null){ct===null&&(z!==0?(Kr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=z,z=0):ct=0);let Mt,Ct,Tt,Ht,$t,Ot,pe,Le,je,Oe=A.isCompressedTexture?A.mipmaps[ct]:A.image;if(X!==null)Mt=X.max.x-X.min.x,Ct=X.max.y-X.min.y,Tt=X.isBox3?X.max.z-X.min.z:1,Ht=X.min.x,$t=X.min.y,Ot=X.isBox3?X.min.z:0;else{let ai=Math.pow(2,-z);Mt=Math.floor(Oe.width*ai),Ct=Math.floor(Oe.height*ai),A.isDataArrayTexture?Tt=Oe.depth:A.isData3DTexture?Tt=Math.floor(Oe.depth*ai):Tt=1,Ht=0,$t=0,Ot=0}Y!==null?(pe=Y.x,Le=Y.y,je=Y.z):(pe=0,Le=0,je=0);let Ue=Ut.convert(F.format),Bt=Ut.convert(F.type),Ye;F.isData3DTexture?(le.setTexture3D(F,0),Ye=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(le.setTexture2DArray(F,0),Ye=L.TEXTURE_2D_ARRAY):(le.setTexture2D(F,0),Ye=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let Se=L.getParameter(L.UNPACK_ROW_LENGTH),$n=L.getParameter(L.UNPACK_IMAGE_HEIGHT),kr=L.getParameter(L.UNPACK_SKIP_PIXELS),Zn=L.getParameter(L.UNPACK_SKIP_ROWS),zo=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Oe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Oe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ht),L.pixelStorei(L.UNPACK_SKIP_ROWS,$t),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ot);let $e=A.isDataArrayTexture||A.isData3DTexture,oi=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let ai=It.get(A),zn=It.get(F),Hn=It.get(ai.__renderTarget),au=It.get(zn.__renderTarget);Pt.bindFramebuffer(L.READ_FRAMEBUFFER,Hn.__webglFramebuffer),Pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,au.__webglFramebuffer);for(let Zs=0;Zs<Tt;Zs++)$e&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,It.get(A).__webglTexture,z,Ot+Zs),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,It.get(F).__webglTexture,ct,je+Zs)),L.blitFramebuffer(Ht,$t,Mt,Ct,pe,Le,Mt,Ct,L.DEPTH_BUFFER_BIT,L.NEAREST);Pt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||A.isRenderTargetTexture||It.has(A)){let ai=It.get(A),zn=It.get(F);Pt.bindFramebuffer(L.READ_FRAMEBUFFER,Pg),Pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ig);for(let Hn=0;Hn<Tt;Hn++)$e?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ai.__webglTexture,z,Ot+Hn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ai.__webglTexture,z),oi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,zn.__webglTexture,ct,je+Hn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,zn.__webglTexture,ct),z!==0?L.blitFramebuffer(Ht,$t,Mt,Ct,pe,Le,Mt,Ct,L.COLOR_BUFFER_BIT,L.NEAREST):oi?L.copyTexSubImage3D(Ye,ct,pe,Le,je+Hn,Ht,$t,Mt,Ct):L.copyTexSubImage2D(Ye,ct,pe,Le,Ht,$t,Mt,Ct);Pt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else oi?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Ye,ct,pe,Le,je,Mt,Ct,Tt,Ue,Bt,Oe.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Ye,ct,pe,Le,je,Mt,Ct,Tt,Ue,Oe.data):L.texSubImage3D(Ye,ct,pe,Le,je,Mt,Ct,Tt,Ue,Bt,Oe):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ct,pe,Le,Mt,Ct,Ue,Bt,Oe.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ct,pe,Le,Oe.width,Oe.height,Ue,Oe.data):L.texSubImage2D(L.TEXTURE_2D,ct,pe,Le,Mt,Ct,Ue,Bt,Oe);L.pixelStorei(L.UNPACK_ROW_LENGTH,Se),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,$n),L.pixelStorei(L.UNPACK_SKIP_PIXELS,kr),L.pixelStorei(L.UNPACK_SKIP_ROWS,Zn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,zo),ct===0&&F.generateMipmaps&&L.generateMipmap(Ye),Pt.unbindTexture()},this.initRenderTarget=function(A){It.get(A).__webglFramebuffer===void 0&&le.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?le.setTextureCube(A,0):A.isData3DTexture?le.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?le.setTexture2DArray(A,0):le.setTexture2D(A,0),Pt.unbindTexture()},this.resetState=function(){S=0,R=0,C=null,Pt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var bt={time:{value:0},wind:{value:1},sunDir:{value:new U(0,1,0)},sunCol:{value:new yt(1,.95,.84)},sky0:{value:new yt("#cfe0ea")},sky1:{value:new yt("#2f6db3")},glowK:{value:1},bounce:{value:new yt("#e2b987")},dust:{value:.5},night:{value:0},moonDir:{value:new U(.5,.5,.6).normalize()},wet:{value:0}},rM=(()=>{let t=new Uint8Array(65536),e=(r,o)=>{let a=new Float32Array(r*r).map(()=>(o=o*16807%2147483647,o/2147483647));return(l,c)=>{let h=l*r,f=c*r,u=Math.floor(h),m=Math.floor(f),x=h-u,g=f-m,d=x*x*(3-2*x),p=g*g*(3-2*g),y=(_,v)=>a[(v%r+r)%r*r+(_%r+r)%r];return(y(u,m)*(1-d)+y(u+1,m)*d)*(1-p)+(y(u,m+1)*(1-d)+y(u+1,m+1)*d)*p}},i=[e(4,11),e(8,23),e(16,37),e(32,41),e(64,53),e(128,61),e(6,71),e(12,83),e(24,97)];for(let r=0;r<128;r++)for(let o=0;o<128;o++){let a=o/128,l=r/128,c=(r*128+o)*4;t[c]=255*(i[0](a,l)*.45+i[1](a,l)*.28+i[2](a,l)*.17+i[3](a,l)*.1),t[c+1]=255*(i[3](a,l)*.35+i[4](a,l)*.4+i[5](a,l)*.25),t[c+2]=255*(i[6](a,l)*.5+i[7](a,l)*.3+i[8](a,l)*.2),t[c+3]=255*i[5](a,l)}let s=new Ii(t,128,128);return s.wrapS=s.wrapT=Zr,s.magFilter=pn,s.minFilter=ki,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s})();bt.noise={value:rM};var Im=`
 attribute vec4 aux; uniform float time; uniform float wind;
 vec3 windy(vec3 p, vec3 w){ float a = aux.y; if(a<=0.) return p; float t=time; vec3 o=vec3(sin(t*1.3+w.x*.35+w.z*.21)*.6+sin(t*2.9+w.x*1.1+w.y*.8)*.25, sin(t*1.9+w.x*.7-w.z*.6)*.35, cos(t*1.1+w.z*.4+w.x*.15)*.5+sin(t*3.3+w.z*1.3)*.2); return p+o*a*wind; }`,oM=Im+" varying vec3 vW; varying vec3 vWN; varying vec4 vAux; varying vec3 vP; varying vec3 vPN;",aM=`
 varying vec3 vW; varying vec3 vWN; varying vec4 vAux; varying vec3 vP; varying vec3 vPN; uniform sampler2D noise; uniform float time; uniform float glowK; uniform vec3 sunDir,sunCol,sky0,sky1; uniform float dust,night;
 float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
 // 接縫：回傳 (縫的暗度, 每塊的隨機值)
 // 條件式裡直接 texture2D，顯示卡會把每一種紋路都算一遍。先在外面量好變化率（gX gY fW），裡面用 nz 取，才會真的只算用到的那一種
 vec2 gX,gY,fW; vec4 nz(vec2 p,vec2 k){ return textureGrad(noise,p,gX*k,gY*k); }
 vec3 blocks(vec2 uv, vec2 sz, float gap, float shift){ float row=floor(uv.y/sz.y); float o=fract(row*shift+h1(vec2(row,3.))*.35)*sz.x; vec2 q=vec2(uv.x+o,uv.y)/sz; vec2 id=vec2(floor(q.x),row); vec2 f=fract(q); vec2 d=min(f,1.-f)*sz; float aa=max(fW.x,fW.y)+1e-4; float e=min(d.x,d.y); gap*=.45+h1(id+7.)*1.1; float line=1.-smoothstep(gap*.5,gap*.5+aa*1.4+.008,e); float fade=1.-smoothstep(.04,.30,aa/min(sz.x,sz.y)*2.2); float lip=smoothstep(gap+.08,gap,e)*(1.-line); return vec3(line*fade, h1(id), lip*fade*sign(f.y-.5)); }`,lM=`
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
   else { float g=nz(uv*vec2(3.2,.35),vec2(3.2,.35)).g-.5; float r=fract(uv.y/.42); c*=(1.+g*.7)*(.72+.36*r); } }
  else { vec4 g=nz(uv*1.9+.3,vec2(1.9)),g2=nz(uv*4.1,vec2(4.1)); c*=1.+big*.22; c=mix(c,c*vec3(1.5,1.35,1.3),smoothstep(.62,.72,g.a)*.45); c=mix(c,c*.35,smoothstep(.70,.80,g2.a)*.6); c*=1.+(g.g-.5)*.22; }
  diffuseColor.rgb=max(c,0.); }`,Ca=(n,t)=>(n.onBeforeCompile=e=>{Object.assign(e.uniforms,{time:bt.time,wind:bt.wind,noise:bt.noise,glowK:bt.glowK,sunDir:bt.sunDir,sunCol:bt.sunCol,sky0:bt.sky0,sky1:bt.sky1,dust:bt.dust,night:bt.night}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+oM).replace("#include <begin_vertex>",`#include <begin_vertex>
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
`+aM).replace("#include <color_fragment>",`#include <color_fragment>
`+lM).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=diffuseColor.rgb*vAux.w*glowK; if(abs(vAux.x-10.)<.4){ vec3 vv=normalize(cameraPosition-vW),nn=normalize(vWN); if(dot(nn,vv)<0.) nn=-nn; vec3 rr=reflect(-vv,nn); float up=rr.y*.5+.5; vec3 env=mix(vec3(.30,.22,.15)*(1.-night*.8),mix(sky0,sky1,smoothstep(.5,1.,up)),smoothstep(.42,.60,up)); totalEmissiveRadiance+=diffuseColor.rgb*env*.62*(1.-night*.45)+sunCol*diffuseColor.rgb*(pow(max(dot(rr,sunDir),0.),26.)*2.4+pow(max(dot(rr,sunDir),0.),160.)*6.)*(1.-night*.7); }`),n.userData.leaf&&(e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   { float tr=max(0.,dot(normalize(vWN)*-1.,sunDir)); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.15,1.2,.45)*tr*.42; }`)),t?.(e)},n),Rn=Ca(new or({vertexColors:!0})),Pn=Ca(new or({vertexColors:!0,side:en})),Ra=(()=>{let n=new or({vertexColors:!0,side:en});return n.userData.leaf=1,Ca(n)})();Ra.customProgramCacheKey=()=>"leaf";var US=Ca(new Li({vertexColors:!0,roughness:.34,metalness:.75,envMapIntensity:1})),NS=Ca(new Li({vertexColors:!0,roughness:.42,metalness:0})),Pa=new ro({depthPacking:qc,side:en});Pa.onBeforeCompile=n=>{n.uniforms.time=bt.time,n.uniforms.wind=bt.wind,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+Im).replace("#include <begin_vertex>",`#include <begin_vertex>
   vec4 w0=vec4(transformed,1.);
   #ifdef USE_INSTANCING
   w0=instanceMatrix*w0;
   #endif
   transformed=windy(transformed,(modelMatrix*w0).xyz);`)};var oe=(n,t=Rn,{cast:e=!0,receive:i=!0,wind:s=!1}={})=>{let r=new me(n.build?n.build():n,t);return r.castShadow=e,r.receiveShadow=i,s&&(r.customDepthMaterial=Pa),r},eh=(n,t,e)=>{let i=new Ee;for(let s of n.tiles())i.add(oe(s,t,e));return i},Rf=(n,t,e,i={})=>{let s=new On(n.build?n.build():n,t,e.length);return e.forEach((r,o)=>s.setMatrixAt(o,r)),s.castShadow=i.cast??!0,s.receiveShadow=i.receive??!0,i.wind&&(s.customDepthMaterial=Pa),s.computeBoundingSphere(),s},Pf=(n,t,e,i=0,s=1,r=0,o=0)=>new te().compose(new U(n,t,e),new xn().setFromEuler(new An(r,i,o,"YXZ")),typeof s=="number"?new U(s,s,s):new U(...s)),nh=(n,t=1,e=!0)=>new ns({color:n,transparent:!0,opacity:t,blending:e?_i:vi,depthWrite:!1,side:en,fog:!1});function Lm({deep:n="#0f4f63",shallow:t="#3f9c95",rough:e=1,scale:i=1,curve:s=0,flow:r=[0,0]}={}){let o=new Ve({transparent:!0,fog:!0,uniforms:$c.merge([xt.fog,{deep:{value:new yt(n)},shal:{value:new yt(t)},rough:{value:e},sc:{value:i},curve:{value:s},center:{value:new Zt},flow:{value:new Zt(...r)},alpha:{value:1}}]),vertexShader:`attribute vec4 aux; varying vec3 vW; varying float vS; uniform float curve; uniform vec2 center; uniform float time;
      #include <fog_pars_vertex>
      void main(){ vec4 w=modelMatrix*vec4(position,1.); vS=aux.z; if(curve>0.){ vec2 d=w.xz-center; w.y-=dot(d,d)*curve; } w.y+=(sin(w.x*.35+time*1.1)+sin(w.z*.41-time*.9))*.035; vW=w.xyz; vec4 mvPosition=viewMatrix*w; gl_Position=projectionMatrix*mvPosition; 
      #include <fog_vertex>
      }`,fragmentShader:`varying vec3 vW; varying float vS; uniform sampler2D noise; uniform float time; uniform vec3 deep,shal,sunDir,sunCol,sky0,sky1; uniform float rough,sc,alpha,night; uniform vec2 flow;
      #include <common>
      #include <fog_pars_fragment>
      void main(){ vec3 V=normalize(cameraPosition-vW); float dist=length(cameraPosition-vW); vec2 p=vW.xz*sc+flow*time; float lod=1./(1.+dist*.012);
       mat2 r1=mat2(.80,.60,-.60,.80),r2=mat2(.28,.96,-.96,.28); vec4 a=texture2D(noise,r1*p*.0113+vec2(time*.004,time*.003)),b=texture2D(noise,r2*p*.047-vec2(time*.010,-time*.006)),c=texture2D(noise,r1*p.yx*.163+vec2(-time*.03,time*.021));
       float lo2=1./(1.+dist*.004); vec2 g=((a.rg-.5)*.16+(b.gr-.5)*.40*lo2+(c.gb-.5)*.62*lod)*rough; vec3 N=normalize(vec3(g.x*.55,1.,g.y*.55)); float nv=max(dot(N,V),.0); float F=.03+.97*pow(1.-nv,5.); F=min(F,.62);
       vec3 R=reflect(-V,N); float up=clamp(R.y,0.,1.); vec3 mid=mix(sky1,vec3(.62,.83,.98),.45); vec3 sky=mix(mix(sky0,mid,.55),sky1,pow(up,.5)); vec3 body=mix(deep,shal,clamp(vS,0.,1.)); body*=mix(.55+.85*clamp(sunDir.y,0.,1.),.16,night); body*=1.+(a.r-.5)*.30;
       float sp=pow(max(dot(R,sunDir),0.),220.)*9.+pow(max(dot(R,sunDir),0.),1400.)*60.; float tw=step(.62,c.a)*.7+.5; vec3 col=mix(body,sky,F)+sunCol*sp*tw;
       float fn=(b.r-.5)*.30+(c.r-.5)*.26; float wv=sin(vS*19.-time*.95+(a.b-.5)*5.); float foam=smoothstep(.66,.98,wv*.5+.5+fn)*smoothstep(.60,.90,vS)*.75+smoothstep(.90,.985,vS+fn*.35+sin(time*.95)*.02); vec3 fc=mix(sky0,vec3(1.),.55)*(.30+.85*clamp(sunDir.y+.25,0.,1.)); fc=mix(fc,vec3(.20,.26,.40),night); col=mix(col,fc,clamp(foam,0.,1.)*.85);
       gl_FragColor=vec4(col,alpha*mix(.97,.72,smoothstep(.55,1.,vS)));
       #include <fog_fragment>
      }`});return Object.assign(o.uniforms,{time:bt.time,night:bt.night,noise:bt.noise,sunDir:bt.sunDir,sunCol:bt.sunCol,sky0:bt.sky0,sky1:bt.sky1}),o}jt.shadowmap_pars_fragment=jt.shadowmap_pars_fragment.replace("texture2D( depths, uv )","textureLod( depths, uv, 0. )");jt.lights_fragment_begin=jt.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? (getShadow\( directionalShadowMap[^;]*\)) : 1\.0;/,"if ( receiveShadow && dot( geometryNormal, directLight.direction ) > 0. ) directLight.color *= $1;");var Nt=(n,t,e)=>n+(t-n)*e,Jt=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Te=(n,t,e)=>(e=Jt((e-n)/(t-n)),e*e*(3-2*e)),k=(n=0,t=0,e=0)=>new U(n,t,e),ka=[{dpr:.7,msaa:0,sh:1024,ao:0,bloom:1,rays:0},{dpr:.85,msaa:2,sh:2048,ao:0,bloom:1,rays:0},{dpr:1,msaa:4,sh:2048,ao:1,bloom:1,rays:1},{dpr:1.5,msaa:4,sh:4096,ao:1,bloom:1,rays:1},{dpr:.86,msaa:2,sh:2048,ao:1,bloom:1,rays:1}],rt={q:2,auto:!0,exposure:1,look:{bloom:.55,ao:1,aoR:1.1,rays:.5,haze:0,sat:1.08,vig:.28,fade:0,fadeCol:new yt("#f7ecd2"),warm:0},w:1,h:1,fps:60},Xe,Is,cs,rh,qn=[],oh,_n,Nm=new Ce;Nm.setAttribute("position",new ue([-1,-1,0,3,-1,0,-1,3,0],3));var ch=new me(Nm),Uf=new eo,Fm=new cr(-1,1,1,-1,0,1);ch.frustumCulled=!1;Uf.add(ch);var yr=(n,t)=>new da({glslVersion:Ea,uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"in vec3 position; out vec2 uv; void main(){ uv=position.xy*.5+.5; gl_Position=vec4(position,1.); }",fragmentShader:`precision highp float; in vec2 uv; out vec4 o; ${n}`}),ii=()=>({value:null}),Ls=()=>({value:new Zt}),Ps=(n,t)=>{ch.material=n,Xe.setRenderTarget(t),Xe.render(Uf,Fm)},cM="uniform sampler2D tD; uniform vec4 P; /* near far tanX tanY */ float lin(float d){ return P.x*P.y/(P.y-d*(P.y-P.x)); } vec3 vp(vec2 u){ float z=lin(textureLod(tD,u,0.).r); return vec3((u*2.-1.)*P.zw*z,-z); }",If=yr(`${cM} uniform vec2 px; uniform float rad; uniform float t;
 void main(){ float d0=textureLod(tD,uv,0.).r; if(d0>.99999){ o=vec4(1.); return; } vec3 p=vp(uv); vec3 l=p-vp(uv-vec2(px.x,0.)),r=vp(uv+vec2(px.x,0.))-p,d=p-vp(uv-vec2(0.,px.y)),u=vp(uv+vec2(0.,px.y))-p;
  vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(d.z)<abs(u.z)?d:u)); float R=rad*(1.+-p.z*.012); float rs=min(R/(-p.z*P.w*2.),.22); float phi=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831; float s=0.; const int N=11;
  for(int i=0;i<N;i++){ float a=(float(i)+.5)/float(N); float th=a*7.*6.2831+phi; vec2 q=uv+vec2(cos(th)*P.w/P.z,sin(th))*rs*a; vec3 v=vp(q)-p; float vv=dot(v,v),vn=dot(v,n)-.004*-p.z-.012; float f=max(R*R-vv,0.); s+=f*f*f*max(vn/(.02+vv),0.); }
  float R6=R*R*R; R6*=R6; float ao=max(0.,1.-s/R6*R*3.4/float(N)); o=vec4(ao,clamp(-p.z/400.,0.,1.),0.,1.); }`,{tD:ii(),P:{value:new ye},px:Ls(),rad:{value:1},t:{value:0}}),xr=yr("uniform sampler2D tA; uniform vec2 dir; void main(){ vec4 c=texture(tA,uv); float s=c.r,w=1.; for(int i=-3;i<=3;i++){ if(i==0) continue; vec4 q=texture(tA,uv+dir*float(i)); float k=exp(-float(i*i)*.16)*max(0.,1.-abs(q.g-c.g)*400./(1.+c.g*40.)); s+=q.r*k; w+=k; } o=vec4(s/w,c.g,0.,1.); }",{tA:ii(),dir:Ls()}),Ia=yr("uniform sampler2D tA; uniform vec2 px; uniform float ex; void main(){ vec3 c=vec3(0.); float w=0.; for(int i=0;i<4;i++){ vec2 q=vec2(i&1,i>>1)*2.-1.; vec3 s=min(texture(tA,uv+q*px).rgb*ex,vec3(40.)); float k=1./(1.+max(s.r,max(s.g,s.b))); c+=s*k; w+=k; } c/=w; float l=max(c.r,max(c.g,c.b)); c*=smoothstep(.95,2.2,l); o=vec4(c,1.); }",{tA:ii(),px:Ls(),ex:{value:1}}),sh=yr("uniform sampler2D tA; uniform vec2 px; void main(){ vec3 c=texture(tA,uv).rgb*4.; c+=texture(tA,uv+px*vec2(-1.,-1.)).rgb+texture(tA,uv+px*vec2(1.,-1.)).rgb+texture(tA,uv+px*vec2(-1.,1.)).rgb+texture(tA,uv+px).rgb; o=vec4(c/8.,1.); }",{tA:ii(),px:Ls()}),La=yr("uniform sampler2D tA; uniform sampler2D tB; uniform vec2 px; uniform float k; void main(){ vec3 c=vec3(0.); c+=texture(tA,uv+px*vec2(-1.,0.)).rgb*2.+texture(tA,uv+px*vec2(1.,0.)).rgb*2.+texture(tA,uv+px*vec2(0.,1.)).rgb*2.+texture(tA,uv+px*vec2(0.,-1.)).rgb*2.; c+=texture(tA,uv+px*vec2(-1.,-1.)).rgb+texture(tA,uv+px*vec2(1.,-1.)).rgb+texture(tA,uv+px*vec2(-1.,1.)).rgb+texture(tA,uv+px).rgb; o=vec4(c/12.*k+texture(tB,uv).rgb,1.); }",{tA:ii(),tB:ii(),px:Ls(),k:{value:.85}}),Da=yr("uniform sampler2D tD; uniform sampler2D tA; uniform vec2 sun; uniform float asp; uniform float ex; void main(){ vec2 d=(sun-uv)/22.; vec2 u=uv+d*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583)))); float s=0.,w=1.; for(int i=0;i<22;i++){ vec2 q=(u-sun)*vec2(asp,1.); float m=step(.99999,textureLod(tD,u,0.).r)*exp(-dot(q,q)*9.); s+=m*w; w*=.955; u+=d; } o=vec4(vec3(s/16.),1.); }",{tD:ii(),tA:ii(),sun:Ls(),asp:{value:1},ex:{value:1}}),ls=yr(`uniform sampler2D tC,tAO,tB,tR,tD,noise; uniform float ex,kB,kA,kR,sat,vig,fade,time,haze,asp,warm; uniform vec3 fadeCol,rayCol; uniform vec2 near_; uniform vec2 res;
 vec3 tone(vec3 c){ float x=min(c.r,min(c.g,c.b)); float o_=x<.08?x-6.25*x*x:.04; c-=o_; float p=max(c.r,max(c.g,c.b)); const float s=.70; if(p>=s){ float d=1.-s; float np=1.-d*d/(p+d-s); c*=np/p; float g=1.-1./(.12*(p-np)+1.); c=mix(c,vec3(np),g); } c=clamp(c,0.,1.); return mix(c,c*c*(3.-2.*c),.16); }
 void main(){ vec2 u=uv; float d=textureLod(tD,uv,0.).r; float z=near_.x*near_.y/(near_.y-d*(near_.y-near_.x)); if(haze>0.){ float k=haze*smoothstep(18.,110.,z)*(1.-smoothstep(.62,.8,uv.y))*step(d,.99999); u+=(texture(noise,uv*vec2(2.2*asp,3.4)+vec2(time*.02,-time*.16)).rg-.5)*.0075*k; }
  vec3 c=texture(tC,u).rgb; float ao=texture(tAO,u).r; ao=mix(1.,ao,kA*(1.-smoothstep(60.,220.,z))); c*=mix(vec3(.42,.36,.42),vec3(1.),ao); c*=ex; c+=texture(tB,u).rgb*kB; c+=texture(tR,u).r*kR*rayCol;
  float L=dot(c,vec3(.2126,.7152,.0722)); c=max(vec3(0.),mix(vec3(L),c,sat)); c=mix(c,c*vec3(1.08,1.,.86),warm); c=tone(c); vec2 q=(uv-.5)*vec2(min(asp,1.4),1.); c*=1.-vig*smoothstep(.12,.95,dot(q,q)*1.9); c=mix(c,fadeCol,fade); c=pow(c,vec3(1./2.2)); c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.014; o=vec4(c,1.); }`,{tC:ii(),tAO:ii(),tB:ii(),tR:ii(),tD:ii(),noise:bt.noise,ex:{value:1},kB:{value:0},kA:{value:0},kR:{value:0},sat:{value:1},vig:{value:0},fade:{value:0},time:bt.time,haze:{value:0},asp:{value:1},warm:{value:0},fadeCol:{value:new yt},rayCol:{value:new yt(1,.86,.6)},near_:Ls(),res:Ls()}),zm=new Ii(new Uint8Array([255,255,255,255]),1,1),Lf=new Ii(new Uint8Array([0,0,0,255]),1,1);zm.needsUpdate=Lf.needsUpdate=!0;function Om(n){Xe=new Qc({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),Xe.shadowMap.enabled=!0,Xe.shadowMap.type=Ql,Xe.toneMapping=Mi,Xe.outputColorSpace=ts,Xe.info.autoReset=!1,rt.R=Xe,_n=rt.cam=new gn(50,1,.15,5e3);let t=+localStorage.getItem("troy.q");if(localStorage.getItem("troy.q")!==null&&t>=0&&t<4)rt.q=t,rt.auto=!1;else{let e=localStorage.getItem("troy.lv");e!==null&&Df.includes(+e)&&(rt.q=Math.min(+e,4))}return kf(),addEventListener("resize",kf),Xe}function Bm(n,t=!1){rt.q=Jt(n,0,4),rt.auto=t;try{t?localStorage.removeItem("troy.q"):localStorage.setItem("troy.q",rt.q)}catch{}kf(),rt.stage?.fitShadow()}var Df=[0,1,4,2,3],Re={n:0,t:0,bad:0,good:0,from:-1,f0:0,up:!1,lock:!1,hold:2};function ah(n=1.2){Re.hold=Math.max(Re.hold,n),Re.n=Re.t=0}function Vm(n){if(n>200)return ah();if(Re.hold>0){Re.hold-=n/1e3;return}if(Re.n++,Re.t+=n,Re.t<800)return;let t=rt.fps=1e3*Re.n/Re.t;if(Re.n=Re.t=0,!rt.auto||Re.lock)return;let e=Df.indexOf(rt.q),i=s=>{Bm(Df[s],!0);try{localStorage.setItem("troy.lv",rt.q)}catch{}ah(.8)};if(t>52){Re.bad=0,t>57&&!Re.up&&++Re.good>14&&(e<3||e<4&&devicePixelRatio>1)&&(Re.good=0,Re.up=!0,Re.from=-1,i(e+1));return}if(Re.good=0,!(++Re.bad<2)){if(Re.bad=0,Re.from<0)Re.from=e,Re.f0=t;else if(Re.from-e>=2&&t<Re.f0*1.08)return Re.lock=!0,i(Re.from);e>0&&i(Math.max(0,e-(t<34?2:1)))}}function kf(){let n=innerWidth,t=innerHeight,e=ka[rt.q],i=n*t,s=Math.min(devicePixelRatio||1,e.dpr);e.dpr<1&&(s=e.dpr*Math.min(1.5,devicePixelRatio||1));let r=[1e6,14e5,23e5,37e5,18e5][rt.q];s=Math.min(s,Math.sqrt(r/i)),rt.w=n,rt.h=t,Xe.setPixelRatio(s),Xe.setSize(n,t,!1);let o=Math.max(2,Math.round(n*s)),a=Math.max(2,Math.round(t*s));rt.W=o,rt.H=a;for(let f of[Is,cs,rh,oh,...qn])f?.dispose();let l={type:rs,depthBuffer:!1,minFilter:pn,magFilter:pn};Is=new yn(o,a,{...l,depthBuffer:!0,samples:e.msaa,depthTexture:new sr(o,a,Ui)}),Is.depthTexture.minFilter=Is.depthTexture.magFilter=En,cs=new yn(o>>1,a>>1,{...l,type:Xn}),rh=cs.clone(),oh=new yn(o>>2,a>>2,{...l,type:Xn}),qn=[];let c=o>>1,h=a>>1;for(let f=0;f<6&&h>6;f++)qn.push(new yn(c,h,l),f?new yn(c,h,l):null),c>>=1,h>>=1;_n.aspect=n/t,rt.portrait=n/t<.8,rt.onResize?.()}var as=k(),Dm=!1,km=null;function Hm(n,t=null){if(rt.mute)return;let e=ka[rt.q],i=rt.look;_n.updateMatrixWorld(),Xe.info.reset(),n.pre?.(),Xe.shadowMap.autoUpdate=rt.q>1||(Dm=!Dm)||n!==km||!n.sun.shadow.map,km=n,Xe.setRenderTarget(Is),Xe.clear(),Xe.render(n.scene,_n);let s=Math.tan(_n.fov*Math.PI/360)/_n.zoom,r=s*_n.aspect,o=Is.depthTexture;if(ls.uniforms.tAO.value=zm,ls.uniforms.tB.value=Lf,ls.uniforms.tR.value=Lf,e.ao&&i.ao>.01){let c=If.uniforms;c.tD.value=o,c.P.value.set(_n.near,_n.far,r,s),c.px.value.set(1/rt.W,1/rt.H),c.rad.value=i.aoR,Ps(If,cs),xr.uniforms.tA.value=cs.texture,xr.uniforms.dir.value.set(1.2/cs.width,0),Ps(xr,rh),xr.uniforms.tA.value=rh.texture,xr.uniforms.dir.value.set(0,1.2/cs.height),Ps(xr,cs),ls.uniforms.tAO.value=cs.texture}if(e.bloom){Ia.uniforms.tA.value=Is.texture,Ia.uniforms.px.value.set(.5/rt.W,.5/rt.H),Ia.uniforms.ex.value=rt.exposure,Ps(Ia,qn[0]);let c=qn.length/2;for(let f=1;f<c;f++){let u=qn[(f-1)*2];sh.uniforms.tA.value=u.texture,sh.uniforms.px.value.set(1/u.width,1/u.height),Ps(sh,qn[f*2])}let h=qn[(c-1)*2];for(let f=c-2;f>=0;f--){let u=f?qn[f*2+1]:rt._b0&&rt._b0.width===qn[0].width&&rt._b0.height===qn[0].height?rt._b0:(rt._b0?.dispose(),rt._b0=new yn(qn[0].width,qn[0].height,{type:rs,depthBuffer:!1,minFilter:pn,magFilter:pn}));La.uniforms.tA.value=h.texture,La.uniforms.tB.value=qn[f*2].texture,La.uniforms.px.value.set(1/h.width,1/h.height),Ps(La,u),h=u}ls.uniforms.tB.value=h.texture}let a=0;if(e.rays&&i.rays>.01&&n.sunVisible!==!1){as.copy(bt.sunDir.value).multiplyScalar(1e3).add(_n.position);let c=as.clone().applyMatrix4(_n.matrixWorldInverse).z;if(as.project(_n),c<0&&Math.abs(as.x)<1.6&&Math.abs(as.y)<1.6){let h=Math.max(Math.abs(as.x),Math.abs(as.y));a=i.rays*Te(1.6,.95,h),Da.uniforms.tD.value=o,Da.uniforms.sun.value.set(as.x*.5+.5,as.y*.5+.5),Da.uniforms.asp.value=_n.aspect,Ps(Da,oh),ls.uniforms.tR.value=oh.texture}}let l=ls.uniforms;l.tC.value=Is.texture,l.tD.value=o,l.ex.value=rt.exposure,l.kB.value=i.bloom*.32,l.kA.value=i.ao,l.kR.value=a,l.sat.value=i.sat,l.vig.value=i.vig,l.fade.value=i.fade,l.fadeCol.value.copy(i.fadeCol),l.haze.value=i.haze,l.asp.value=_n.aspect,l.warm.value=i.warm,l.near_.value.set(_n.near,_n.far),l.rayCol.value.copy(bt.sunCol.value).multiplyScalar(1.1),Ps(ls,t),Xe.setRenderTarget(null)}var Um=!1,hM=n=>new Promise(t=>setTimeout(t,n));rt.prep=async n=>{if(!Um){Um=!0;for(let t of[If,xr,Ia,sh,La,Da,ls])ch.material=t,Xe.compile(Uf,Fm)}for(let t of n.tries||[()=>{}]){let e=t(),i=[...Xe.compile(n.scene,_n)];e?.();for(let s=0;s<400&&i.some(r=>Xe.properties.get(r).currentProgram?.isReady()===!1);s++)await hM(15)}};var uM=()=>new Ve({side:vn,depthWrite:!1,fog:!1,uniforms:{sky0:bt.sky0,sky1:bt.sky1,sunDir:bt.sunDir,sunCol:bt.sunCol,noise:bt.noise,time:bt.time,night:bt.night,moonDir:bt.moonDir,cloud:{value:.5},disc:{value:1},size:{value:1}},vertexShader:"varying vec3 vD; void main(){ vD=normalize(position); vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 vD; uniform vec3 sky0,sky1,sunDir,sunCol; uniform sampler2D noise; uniform float time,cloud,disc,night,size; uniform vec3 moonDir; float hs(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } void main(){ vec3 d=normalize(vD); float y=max(d.y,0.); vec3 mid=mix(sky1,mix(vec3(.62,.83,.98),sky0,.35),.52*(1.-night)); vec3 c=mix(sky0,mid,smoothstep(0.,.26,y)); c=mix(c,sky1,smoothstep(.12,.62,y)); c=mix(c,sky1*.62,smoothstep(.5,1.,y)*.7); float s=max(dot(d,sunDir),0.);
   vec2 q=d.xz/(d.y+.16); float n=texture2D(noise,q*vec2(.055,.16)+vec2(time*.0006,0.)).r*.6+texture2D(noise,q*vec2(.15,.5)+.3).b*.4; float cl=smoothstep(.50,.80,n)*smoothstep(.015,.22,d.y)*cloud; c=mix(c,mix(sky0*1.05,sunCol,.35)*1.08,cl*.62);
   c+=sunCol*(pow(s,6.)*.10+pow(s,48.)*.26+pow(s,420.)*1.1)*(.6+.4*disc); float w0=.00045*size; c+=sunCol*smoothstep(1.-w0,1.-w0*.45,s)*46.*disc;
   if(night>.01){ vec2 g=vec2(atan(d.z,d.x)*46.,asin(clamp(d.y,-1.,1.))*52.); vec2 id=floor(g),f=fract(g)-.5; float r=hs(id); vec2 o=(vec2(hs(id+3.),hs(id+7.))-.5)*.7; float st=smoothstep(.10,.0,length(f-o))*step(.80,r)*(.35+.65*hs(id+11.))*(.7+.3*sin(time*(1.+r*3.)+r*40.)); c+=vec3(.9,.95,1.)*st*night*smoothstep(.02,.25,d.y)*(1.-cl)*1.3; float m=dot(d,moonDir); c+=vec3(.86,.92,1.)*(smoothstep(.99955,.99968,m)*3.2+pow(max(m,0.),900.)*.35+pow(max(m,0.),40.)*.10)*night; }
   gl_FragColor=vec4(c,1.); }`}),ih=[[0,"#ffa95c","#3a7ec4","#ffa851",3.1,.9,.1,1.28],[14,"#ffd08f","#2a80d0","#ffc079",4.2,1.05,.14,1.16],[32,"#fff0c9","#1c78d2","#ffdfae",4.4,1.3,.18,1.02],[60,"#f7f6ea","#1468c6","#fff0d4",4.4,1.6,.24,.92],[90,"#f8f5e6","#0c57b4","#fff6e2",4.4,2,.34,.86]].map(n=>[n[0],new yt(n[1]),new yt(n[2]),new yt(n[3]),...n.slice(4)]),lh=class{constructor({fog:t=.0026,shadow:e=46,focus:i=[0,0,0],hemi:s=["#a9c6ff","#e9b982"],hemiK:r=1,cloud:o=.55,tint:a=null}={}){let l=this.scene=new eo;l.fog=new na("#fff",t),this.fogBase=t,this.sun=new xa("#fff",3),this.sun.castShadow=!0,l.add(this.sun,this.sun.target),this.hemi=new ma(s[0],s[1],1),this.fill=new ya("#b9cdf5",0),l.add(this.hemi,this.fill),this.hemiK=r,this.sR=e,this.focus=k(...i),this.tint=a,this.sky=new me(new fa(1,48,24),uM()),this.sky.frustumCulled=!1,this.sky.renderOrder=50,this.sky.material.uniforms.cloud.value=o,l.add(this.sky),this.dir=k(0,1,0),this.fitShadow(),this.ups=[]}fitShadow(){let t=this.sun.shadow,e=this.sR,i=t.camera,s=ka[rt.q].sh;t.mapSize.x!==s&&(t.mapSize.set(s,s),t.map?.dispose(),t.map=null),i.left=i.bottom=-e,i.right=i.top=e,i.near=1,i.far=420,i.updateProjectionMatrix(),t.bias=-25e-5,t.normalBias=e/s*2.2,t.radius=1.6}setSun(t){this.dir.copy(t).normalize()}light(){if(this.lightFn)return this.lightFn();let t=this.dir;bt.sunDir.value.copy(t);let e=Math.asin(Jt(t.y,-1,1))*57.2958,i=0;for(;i<ih.length-2&&e>ih[i+1][0];)i++;let s=ih[i],r=ih[i+1],o=Jt((e-s[0])/(r[0]-s[0]));bt.sky0.value.lerpColors(s[1],r[1],o),bt.sky1.value.lerpColors(s[2],r[2],o),this.tint&&(bt.sky0.value.lerp(this.tint[0],this.tint[2]),bt.sky1.value.lerp(this.tint[1],this.tint[2])),bt.sunCol.value.lerpColors(s[3],r[3],o),this.sun.color.copy(bt.sunCol.value),this.sun.intensity=Nt(s[4],r[4],o)*(this.sunK??1),this.hemi.intensity=Nt(s[5],r[5],o)*this.hemiK,this.fill.intensity=Nt(s[6],r[6],o)*(this.fillK??1),rt.exposure=Nt(s[7],r[7],o)*(this.exK??1),this.scene.fog.color.copy(bt.sky0.value),this.sun.target.position.copy(this.focus),this.sun.position.copy(this.focus).addScaledVector(t,200)}on(t){return this.ups.push(t),t}update(t,e){for(let i of this.ups)i(t,e)}};rt.stats=()=>({calls:Xe.info.render.calls,tris:Xe.info.render.triangles,geos:Xe.info.memory.geometries});var Ua=Math.PI/180,fM=23.7,uh=matchMedia("(prefers-reduced-motion: reduce)").matches;function Wm(n,t,e=fM){let i=n*Ua,s=t*Ua,r=e*Ua;return k(-Math.cos(r)*Math.sin(i),Math.sin(r)*Math.sin(s)+Math.cos(r)*Math.cos(i)*Math.cos(s),-(Math.sin(r)*Math.cos(s)-Math.cos(r)*Math.cos(i)*Math.sin(s)))}var bi=(n,t,e,i)=>Nt(n,t,1-Math.exp(-e*i)),xo=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,ph=n=>1-Math.pow(1-n,3),mo=k(),go=k(),hh=k(),dM=k(0,1,0),fh=class{constructor(t){this.cam=t,this.pos=k(0,3,10),this.look=k(),this.fov=50,this.yaw=0,this.pitch=.3,this.dist=6.2,this.mode="free",this.boxes=[],this.t=1,this.dur=1,this.shake=0,this.dyaw=0,this.dpitch=0,this.roll=0}shot(t,e=1.6,i=xo){return this.f=t,this.mode="shot",this._go(e,i),new Promise(s=>{this.done?.(),this.done=s})}follow(t,e=1.2,i=xo){this.get=t,this.mode="follow",this._go(e,i)}_go(t,e){this.p0=this.pos.clone(),this.l0=this.look.clone(),this.f0=this.fov,this.t=0,this.dur=Math.max(.001,uh?Math.min(t,.8):t),this.e=e}cut(){this.t=1,this.tick(0)}want(){if(this.mode==="follow"){let t=this.get(),e=rt.portrait;go.copy(t),go.y+=e?1.7:1.55;let i=Math.cos(this.pitch),s=this.dist*(e?1.25:1);hh.set(Math.sin(this.yaw)*i,Math.sin(this.pitch),Math.cos(this.yaw)*i);let r=this.clip(go,hh,s);mo.copy(go).addScaledVector(hh,r);let o=(this.floor?.(mo.x,mo.z)??0)+.5;return mo.y<o&&(mo.y=o),go.addScaledVector(hh,-1.5),{p:mo,l:go,f:50}}return this.f()}clip(t,e,i){let s=i;for(let r of this.boxes){let o=0,a=s;for(let l of["x","y","z"]){let c=1/(e[l]||1e-9),h=(r.min[l]-.25-t[l])*c,f=(r.max[l]+.25-t[l])*c;if(h>f&&([h,f]=[f,h]),o=Math.max(o,h),a=Math.min(a,f),o>a)break}o<=a&&o>.01&&(s=Math.min(s,o))}return this.kd=this.kd===void 0||s<this.kd?s:Nt(this.kd,s,.06),Math.max(1.2,this.kd)}tick(t){let e=this.f||this.get?this.want():{p:this.pos,l:this.look,f:this.fov};if(this.t<1){this.t=Math.min(1,this.t+t/this.dur);let l=this.e(this.t);if(this.pos.lerpVectors(this.p0,e.p,l),this.look.lerpVectors(this.l0,e.l,l),this.fov=Nt(this.f0,e.f||50,l),this.t>=1){let c=this.done;this.done=null,c?.()}}else{let l=this.mode==="follow"?9:e.k||14;if(this.pos.lerp(e.p,t?1-Math.exp(-l*t):1),this.look.lerp(e.l,t?1-Math.exp(-l*t):1),this.fov=t?bi(this.fov,e.f||50,6,t):e.f||50,this.done){let c=this.done;this.done=null,c()}}let i=this.cam;if(i.position.copy(this.pos),this.shake>.001&&!uh){let l=this.shake;i.position.x+=(Math.random()-.5)*l,i.position.y+=(Math.random()-.5)*l,this.shake*=Math.exp(-7*t)}i.up.copy(e.up||dM),i.lookAt(this.look);let s=i.aspect,r=Math.tan(this.fov*Ua/2),o=1.55,a=r;s<o&&(a=Nt(r,r*o/s,e.keep??.62)),i.fov=Math.min(e.maxf||86,Math.atan(a)*2/Ua),i.updateProjectionMatrix()}},dh=class{constructor({x0:t,z0:e,x1:i,z1:s,cell:r=.5,r:o=.38}){Object.assign(this,{x0:t,z0:e,x1:i,z1:s,cell:r,r:o}),this.w=Math.ceil((i-t)/r),this.h=Math.ceil((s-e)/r),this.g=new Uint8Array(this.w*this.h),this.solids=[]}box(t,e,i,s,r=0){return this.solids.push({x:t,z:e,hw:i/2,hd:s/2,c:Math.cos(r),s:Math.sin(r)}),this}circle(t,e,i){return this.solids.push({x:t,z:e,r:i}),this}dist(t,e,i){let s=e-t.x,r=i-t.z;if(t.r)return Math.hypot(s,r)-t.r;let o=Math.abs(s*t.c-r*t.s)-t.hw,a=Math.abs(s*t.s+r*t.c)-t.hd;return o>0&&a>0?Math.hypot(o,a):Math.max(o,a)}bake(t){for(let e=0;e<this.h;e++)for(let i=0;i<this.w;i++){let s=this.x0+(i+.5)*this.cell,r=this.z0+(e+.5)*this.cell,o=t&&!t(s,r)?1:0;if(!o){for(let a of this.solids)if(this.dist(a,s,r)<this.r){o=1;break}}this.g[e*this.w+i]=o}return this}idx(t,e){let i=Math.floor((t-this.x0)/this.cell),s=Math.floor((e-this.z0)/this.cell);return i<0||s<0||i>=this.w||s>=this.h?-1:s*this.w+i}free(t,e){let i=this.idx(t,e);return i>=0&&!this.g[i]}near(t,e){if(this.free(t,e))return[t,e];for(let i=this.cell;i<14;i+=this.cell){let s,r=1e9;for(let o=0;o<24;o++){let a=t+Math.cos(o/24*6.283)*i,l=e+Math.sin(o/24*6.283)*i;if(this.free(a,l)){let c=Math.hypot(a-t,l-e);c<r&&(r=c,s=[a,l])}}if(s)return s}return null}clear(t,e,i,s){let r=Math.ceil(Math.hypot(i-t,s-e)/(this.cell*.5));for(let o=0;o<=r;o++)if(!this.free(Nt(t,i,o/r),Nt(e,s,o/r)))return!1;return!0}path(t,e,i,s){let r=this.near(t,e),o=this.near(i,s);if(!r||!o)return null;if(this.clear(t,e,...o))return[o];let a=this.w,l=this.h,c=this.idx(...r),h=this.idx(...o),f=a*l,u=this._G||(this._G=new Float32Array(f)),m=this._F||(this._F=new Int32Array(f)),x=h%a,g=h/a|0;u.fill(1e9),m.fill(-1),u[c]=0;let d=[0],p=[c],y=()=>{let T=d.length-1;for(;T;){let I=T-1>>1;if(d[I]<=d[T])break;[d[I],d[T]]=[d[T],d[I]],[p[I],p[T]]=[p[T],p[I]],T=I}},_=()=>{let T=p[0],I=d.pop(),N=p.pop();if(d.length){d[0]=I,p[0]=N;let O=0;for(;;){let H=O*2+1;if(H>=d.length||(H+1<d.length&&d[H+1]<d[H]&&H++,d[O]<=d[H]))break;[d[H],d[O]]=[d[O],d[H]],[p[H],p[O]]=[p[O],p[H]],O=H}}return T};for(;d.length;){let T=_();if(T===h)break;let I=T%a,N=T/a|0;for(let[O,H,J]of[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]]){let $=I+O,st=N+H;if($<0||st<0||$>=a||st>=l)continue;let q=st*a+$;if(this.g[q]||O&&H&&(this.g[N*a+$]||this.g[st*a+I]))continue;let lt=u[T]+J*(this.cost?this.cost[q]:1);lt<u[q]-1e-4&&(u[q]=lt,m[q]=T,d.push(lt+Math.hypot($-x,st-g)*.8),p.push(q),y())}}if(m[h]<0)return null;let v=[],M=h;for(;M!==c&&M>=0;)v.push([this.x0+(M%a+.5)*this.cell,this.z0+((M/a|0)+.5)*this.cell]),M=m[M];v.reverse(),v[v.length-1]=o;let S=[],R=r[0],C=r[1],b=0;for(;b<v.length;){let T=Math.min(v.length-1,b+24);for(;T>b&&!this.clear(R,C,...v[T]);)T--;S.push(v[T]),[R,C]=v[T],b=T+1}return S}slide(t,e,i,s){return this.free(i,s)?[i,s]:this.free(i,e)?[i,e]:this.free(t,s)?[t,s]:[t,e]}},ne={keys:new Set,stack:[],ray:new va,v:new Zt,axis:{x:0,y:0}};function Xm(n){let t=null,e=0,i=0,s=0,r=0,o=0,a=0,l=null,c=()=>ne.stack.at(-1)||{},h=u=>(ne.v.set(u.clientX/innerWidth*2-1,1-u.clientY/innerHeight*2),{x:u.clientX,y:u.clientY,dx:u.clientX-s,dy:u.clientY-r,touch:u.pointerType==="touch"});n.addEventListener("pointerdown",u=>{if(t!==null){if(u.pointerId!==t)return;f(u)}t=u.pointerId;try{n.setPointerCapture(t)}catch{}s=e=u.clientX,r=i=u.clientY,o=0,a=performance.now();let m=c();l=m.down?.(h(u))?m:null,ne.any?.()}),n.addEventListener("pointermove",u=>{let m=h(u);if(t===null){c().hover?.(m);return}u.pointerId===t&&(o=Math.max(o,Math.hypot(u.clientX-e,u.clientY-i)),l?l.drag?.(m):o>(m.touch?9:4)&&c().orbit?.(m),s=u.clientX,r=u.clientY)});let f=u=>{if(u.pointerId!==t)return;let m=h(u);t=null;let x=c();l?(l.up?.(m,o),l=null):o<9&&performance.now()-a<600&&u.type==="pointerup"&&x.tap?.(m)};n.addEventListener("pointerup",f),n.addEventListener("pointercancel",f),addEventListener("blur",()=>{if(t!==null){t=null;let u=l;l=null,u?.up?.({x:s,y:r,dx:0,dy:0},o)}}),n.addEventListener("contextmenu",u=>u.preventDefault()),n.addEventListener("wheel",u=>{u.preventDefault(),c().wheel?.(u.deltaY)},{passive:!1}),addEventListener("keydown",u=>{if(u.ctrlKey||u.metaKey||u.altKey||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||""))return;let m=u.key.length===1?u.key.toLowerCase():u.key;if(ne.any?.(),!u.repeat&&(ne.keys.add(m),ne.onKey?.(m,u)===!0))return u.preventDefault();["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(u.key)&&document.activeElement?.tagName!=="BUTTON"&&u.preventDefault()}),addEventListener("keyup",u=>ne.keys.delete(u.key.length===1?u.key.toLowerCase():u.key)),addEventListener("blur",()=>ne.keys.clear())}var mh=n=>(ne.stack.push(n),n),gh=n=>{let t=ne.stack.indexOf(n);t>=0&&ne.stack.splice(t,1)},Ds=(...n)=>n.some(t=>ne.keys.has(t)),Gm=new ci;function Nf(n,t,e=k()){return ne.ray.setFromCamera(ne.v,rt.cam),Gm.setFromNormalAndCoplanarPoint(n,t),ne.ray.ray.intersectPlane(Gm,e)}var GS=k(0,1,0);function qm(n,t=170,e=k()){ne.ray.setFromCamera(ne.v,rt.cam);let{origin:i,direction:s}=ne.ray.ray,r=0,o=.5;for(;r<t;){if(e.copy(i).addScaledVector(s,r),e.y<n(e.x,e.z)){let a=r-o,l=r;for(let c=0;c<8;c++){let h=(a+l)/2;e.copy(i).addScaledVector(s,h),e.y<n(e.x,e.z)?l=h:a=h}return e}o=.35+r*.012,r+=o}return null}var xh=(n,t=k())=>(t.copy(n).project(rt.cam),{x:(t.x*.5+.5)*innerWidth,y:(.5-t.y*.5)*innerHeight,z:t.z});var W={plain:0,ashlar:1,brick:2,pave:3,wood:4,sand:5,drum:6,leaf:7,tile:8,cloth:9,metal:10,marble:11,mosaic:12,scroll:13,granite:14,plankZ:15,plankX:16,rock:17,scale:18,thatch:19},_h=7,B=(n=1,t)=>{_h=_h*16807%2147483647;let e=(_h-1)/2147483646;return t===void 0?e*n:n+e*(t-n)},In=n=>{_h=n},Je=n=>n[Math.floor(B()*n.length)],Yn=(n,t,e)=>new U(n,t,e),Na=Math.PI*2,Fa=Yn(),yh=Yn(),vh=Yn(),yo=Yn(),pM=Yn(),Ym=new te,Vt=class{constructor(){this.p=[],this.n=[],this.c=[],this.a=[],this.m=new te,this.st=[],this.col=new yt(1,1,1),this.pat=0,this.wind=0,this.glow=0,this.vary=.035,this.flip=!1}at(t=0,e=0,i=0,s=0,r=0,o=0,a=1){return this.st.push(this.m.clone()),Ym.compose(Yn(t,e,i),new xn().setFromEuler(new An(r,s,o,"YXZ")),typeof a=="number"?Yn(a,a,a):Yn(...a)),this.m.multiply(Ym),this}end(){return this.m=this.st.pop(),this}in(t,e){return this.at(...t),e(this),this.end()}ink(t,e=0,{wind:i=0,glow:s=0,vary:r=.035}={}){return this.col=new yt(t),this.pat=e,this.wind=i,this.glow=s,this.vary=r,this}_v(t,e,i,s,r){let o=this.vcf?this.vcf(t):this.col;this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.c.push(o.r*i,o.g*i,o.b*i),this.a.push(this.pat,r??this.wind,s,this.glow)}tri(t,e,i,s,r,o){Fa.set(...t).applyMatrix4(this.m),yh.set(...e).applyMatrix4(this.m),vh.set(...i).applyMatrix4(this.m),yo.copy(yh).sub(Fa).cross(pM.copy(vh).sub(Fa));let a=yo.length();if(a<1e-9)return this;yo.divideScalar(a);let l=o??1+(B()-.5)*2*this.vary,c=B();if(s){let h=s.map(f=>Yn(...f).transformDirection(this.m));this._v(Fa,h[0],l,c,r?.[0]),this._v(yh,h[1],l,c,r?.[1]),this._v(vh,h[2],l,c,r?.[2])}else this._v(Fa,yo,l,c,r?.[0]),this._v(yh,yo,l,c,r?.[1]),this._v(vh,yo,l,c,r?.[2]);return this}quad(t,e,i,s,r,o){let a=1+(B()-.5)*2*this.vary;return this.tri(t,e,i,r&&[r[0],r[1],r[2]],o&&[o[0],o[1],o[2]],a),this.tri(t,i,s,r&&[r[0],r[2],r[3]],o&&[o[0],o[2],o[3]],a)}box(t,e,i,{x:s=0,y:r=0,z:o=0,tx:a=0,tz:l=0,b:c=0,top:h=!0,bottom:f=!1}={}){let u=t/2,m=i/2,x=u-a,g=m-l;if(c)return this._bev(u,m,x,g,e,s,r,o,Math.min(c,e/3,u/2,m/2),f);let d=[[-u,0,m],[u,0,m],[u,0,-m],[-u,0,-m],[-x,e,g],[x,e,g],[x,e,-g],[-x,e,-g]].map(p=>[p[0]+s,p[1]+r,p[2]+o]);return this.quad(d[0],d[1],d[5],d[4]).quad(d[1],d[2],d[6],d[5]).quad(d[2],d[3],d[7],d[6]).quad(d[3],d[0],d[4],d[7]),h&&this.quad(d[4],d[5],d[6],d[7]),f&&this.quad(d[3],d[2],d[1],d[0]),this}_bev(t,e,i,s,r,o,a,l,c,h){let f=(g,d,p,y)=>[[-g+y,p,d],[g-y,p,d],[g,p,d-y],[g,p,-d+y],[g-y,p,-d],[-g+y,p,-d],[-g,p,-d+y],[-g,p,d-y]].map(_=>[_[0]+o,_[1]+0,_[2]+l]),u=f(t,e,a,c),m=f(i,s,a+r-c,c),x=f(i-c,s-c,a+r,c*.6);for(let g=0;g<8;g++){let d=(g+1)%8;this.quad(u[g],u[d],m[d],m[g]).quad(m[g],m[d],x[d],x[g])}return this.poly(x),h&&this.poly([...u].reverse()),this}poly(t){for(let e=1;e<t.length-1;e++)this.tri(t[0],t[e],t[e+1],null,null,1);return this}cyl(t,e,i,s=12,{x:r=0,y:o=0,z:a=0,cap:l=!0,bottom:c=!1,smooth:h=!1,flute:f=0,a0:u=0}={}){return this.lathe([[t,o],[e,o+i]],s,{x:r,z:a,cap:l,bottom:c,smooth:h,flute:f,a0:u})}lathe(t,e=12,{x:i=0,z:s=0,cap:r=!1,bottom:o=!1,smooth:a=!1,flute:l=0,a0:c=0,inside:h=!1}={}){let f=(m,x,g)=>{let d=c+g/e*Na,p=l&&g%2?1-l:1;return[i+Math.cos(d)*m*p,x,s-Math.sin(d)*m*p]},u=m=>{let x=c+m/e*Na;return[Math.cos(x),0,-Math.sin(x)]};for(let m=0;m<t.length-1;m++){let[x,g,d]=t[m],[p,y]=t[m+1];d&&(this.col=new yt(d));let _=(x-p)/Math.max(1e-6,Math.hypot(y-g,x-p)),v=M=>{let S=u(M),R=Math.sqrt(Math.max(0,1-_*_));return[S[0]*R,_,S[2]*R]};for(let M=0;M<e;M++){let S=f(x,g,M),R=f(x,g,M+1),C=f(p,y,M+1),b=f(p,y,M);h?this.quad(R,S,b,C):this.quad(S,R,C,b,a?[v(M),v(M+1),v(M+1),v(M)]:null)}}if(r){let[m,x]=t.at(-1);if(m>.001)for(let g=0;g<e;g++)this.tri([i,x,s],f(m,x,g),f(m,x,g+1),null,null,1)}if(o){let[m,x]=t[0];for(let g=0;g<e;g++)this.tri([i,x,s],f(m,x,g+1),f(m,x,g),null,null,1)}return this}ball(t,e=10,i=7,{x:s=0,y:r=0,z:o=0,sx:a=1,sy:l=1,sz:c=1,smooth:h=!1,from:f=0,to:u=1}={}){let m=(g,d)=>{let p=g/e*Na,y=(f+(u-f)*d/i)*Math.PI;return[s+Math.sin(y)*Math.cos(p)*t*a,r-Math.cos(y)*t*l,o-Math.sin(y)*Math.sin(p)*t*c]},x=(g,d)=>{let p=g/e*Na,y=(f+(u-f)*d/i)*Math.PI;return[Math.sin(y)*Math.cos(p)/a,-Math.cos(y)/l,-Math.sin(y)*Math.sin(p)/c]};for(let g=0;g<i;g++)for(let d=0;d<e;d++)this.quad(m(d,g),m(d+1,g),m(d+1,g+1),m(d,g+1),h?[x(d,g),x(d+1,g),x(d+1,g+1),x(d,g+1)]:null);return this}tube(t,e,i=6,{cap:s=!0,wind:r}={}){let o=t.map(u=>Yn(...u)),a=o.length,l=[],c=Yn(0,1,0);for(let u=0;u<a;u++){let m=o[Math.min(a-1,u+1)].clone().sub(o[Math.max(0,u-1)]).normalize();Math.abs(m.dot(c))>.95&&(c=Math.abs(m.x)<.9?Yn(1,0,0):Yn(0,0,1));let x=m.clone().cross(c).normalize(),g=x.clone().cross(m).normalize();c=g,l.push([x,g])}let h=u=>Array.isArray(e)?e[u]:e,f=(u,m)=>{let x=m/i*Na,[g,d]=l[u],p=h(u);return o[u].clone().addScaledVector(g,Math.cos(x)*p).addScaledVector(d,Math.sin(x)*p).toArray()};for(let u=0;u<a-1;u++)for(let m=0;m<i;m++)this.quad(f(u,m+1),f(u,m),f(u+1,m),f(u+1,m+1),null,r&&[r[u],r[u],r[u+1],r[u+1]]);if(s)for(let[u,m]of[[0,1],[a-1,-1]])for(let x=0;x<i;x++)m>0?this.tri(o[u].toArray(),f(u,x),f(u,x+1)):this.tri(o[u].toArray(),f(u,x+1),f(u,x));return this}prism(t,e,{z:i=0,caps:s=!0}={}){let r=t.length,o=t.map(l=>[l[0],l[1],i+e/2]),a=t.map(l=>[l[0],l[1],i-e/2]);for(let l=0;l<r;l++){let c=(l+1)%r;this.quad(a[l],a[c],o[c],o[l])}if(s)for(let l of ua.triangulateShape(t.map(c=>new Zt(c[0],c[1])),[]))this.tri(o[l[0]],o[l[1]],o[l[2]],null,null,1),this.tri(a[l[2]],a[l[1]],a[l[0]],null,null,1);return this}grid(t,e,i,s,r,{x:o=0,z:a=0,smooth:l=!1,colf:c,vcf:h}={}){this.vcf=h;let f=(x,g)=>{let d=o-t/2+t*x/i,p=a-e/2+e*g/s;return[d,r(d,p),p]},u=.5,m=(x,g)=>{let d=f(x,g),p=r(d[0]+u,d[2])-r(d[0]-u,d[2]),y=r(d[0],d[2]+u)-r(d[0],d[2]-u),_=Yn(-p,2*u,-y).normalize();return[_.x,_.y,_.z]};for(let x=0;x<s;x++)for(let g=0;g<i;g++){let d=f(g,x+1),p=f(g+1,x+1),y=f(g+1,x),_=f(g,x);if(c){let v=c((d[0]+y[0])/2,(d[2]+y[2])/2,(d[1]+y[1])/2);if(!v)continue;this.col=new yt(v)}this.quad(d,p,y,_,l?[m(g,x+1),m(g+1,x+1),m(g+1,x),m(g,x)]:null)}return this.vcf=null,this}build(){let t=new Ce;return t.setAttribute("position",new ue(this.p,3)),t.setAttribute("normal",new ue(this.n,3)),t.setAttribute("color",new ue(this.c,3)),t.setAttribute("aux",new ue(this.a,4)),t.computeBoundingSphere(),this.p=this.n=this.c=this.a=null,t}tiles(){let t=new Map,{p:e,n:i,c:s,a:r}=this,o=e.length/9;for(let a=0;a<o;a++){let l=a*9,c=(e[l]+e[l+3]+e[l+6])/3,h=(e[l+2]+e[l+5]+e[l+8])/3,f=Math.max(Math.abs(c),Math.abs(h)),u=f<72?24:f<288?96:384,m=u+","+Math.floor(c/u)+","+Math.floor(h/u);t.get(m)?.push(a)??t.set(m,[a])}return this.p=this.n=this.c=this.a=null,[...t.values()].map(a=>{let l=new Ce,c=(h,f,u)=>{let m=u*3,x=new Float32Array(a.length*m);for(let g=0;g<a.length;g++)for(let d=0,p=a[g]*m;d<m;d++)x[g*m+d]=f[p+d];l.setAttribute(h,new Ie(x,u))};return c("position",e,3),c("normal",i,3),c("color",s,3),c("aux",r,4),l.computeBoundingSphere(),l.boundingSphere.radius+=.6,l})}get tris(){return this.p.length/9}};var qe=Math.PI*2,{hypot:ui,sin:Me,cos:Ke,abs:si,max:ks,min:Mh,PI:_e,sqrt:t0}=Math,e0=(n,t)=>{let e=Me(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},$m=new Float64Array(8192).fill(NaN),Zm=new Float64Array(8192),Jm=new Float64Array(8192),bh=(n,t)=>{let e=(Math.imul(n,374761)^Math.imul(t,668265))&8191;return $m[e]===n&&Zm[e]===t?Jm[e]:($m[e]=n,Zm[e]=t,Jm[e]=e0(n,t))},Oa=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r);return Nt(Nt(bh(e,i),bh(e+1,i),o),Nt(bh(e,i+1),bh(e+1,i+1),o),a)},vo=(n,t,e=4)=>{let i=.5,s=0,r=0;for(let o=0;o<e;o++)s+=Oa(n,t)*i,r+=i,i*=.5,n=n*2.03+7.1,t=t*2.03+3.7;return s/r},Wt={gate:[27.5,1.5],horse:[-8,-2],sinon:[13.5,12.5],camp:[-13,44],cape:[-45,-61],altar:[-19,21.5],shrine:[23.5,-20],wall:36},Ba=1.18,_r=[-45,-62],wi=2.1,Mr=n=>-33+Me(n*.045+.6)*3.2+Me(n*.13)*1.1-Te(-34,-58,n)*17+Te(48,80,n)*8,wh=(n,t)=>{let e=Me((n+8)*.07)*2.2*Te(34,10,n);return si(t-e)};function ht(n,t){let e=n-Mr(t),i=e<0?ks(-6,e*.115-.02):.02+1.05*(1-Math.exp(-e*.1))+Te(6,40,e)*.95;if(e>2){let f=Te(2,12,e)*Te(35,24,n);i+=(vo(n*.055+3,t*.055)-.5)*1.9*f*Te(1.5,9,wh(n,t))}for(let[f,u,m,x]of mM){let g=Te(m*1.7,m*.8,ui(n-f,t-u));g&&(i=Nt(i,x,g))}let s=n-_r[0],r=t-_r[1],o=ui(s,r)||1,a=ui(s/1.18,r),l=Te(-.12,.8,(s*.8+r*.6)/o),c=Nt(3.4,29,l),h=(a-10.5)/c;if(h<1){let f=9.6*(1-Te(0,1,h))+(vo(n*.11,t*.11)-.5)*.9;i=ks(i,Nt(i,f,Te(1,.82,h)))}return n>31&&(i=Nt(i,wi,Te(31,35,n))),n>78&&(i+=Te(78,128,n)*15*Te(95,40,si(t+12))),i}var mM=[[-8,-2,13,1.22],[13.5,12.5,6,1.62],[-13,44,12,1.18],[-19,21.5,6,1.12],[23.5,-20,7,2.02],[27,0,11,2.1]],za=(n,t)=>ui(ht(n+.6,t)-ht(n-.6,t),ht(n,t+.6)-ht(n,t-.6))/(2*.6);function vr(n,t,e,i,s=1,r){let o=B(qe),a=B(1e3),l=7,c=5,h=(f,u)=>{let m=f%l/l*qe,x=u/c*_e,g=s*(.72+Oa(a+f%l*1.7,u*1.9+a)*.62);return[Me(x)*Ke(m)*g*1.15,Ke(x)*g*.82,-Me(x)*Me(m)*g]};n.at(t,e,i,o,B(-.2,.2),B(-.2,.2)).ink(r||Je(["#b39473","#a48461","#bfa07c","#957857"]),W.rock,{vary:.1});for(let f=0;f<c;f++)for(let u=0;u<l;u++)n.quad(h(u,f+1),h(u+1,f+1),h(u+1,f),h(u,f));n.end()}function Km(n,t,e,i,s=1,r,o=0){n.at(t,e,i,B(qe),0,o,s).ink(r||Je(["#b9683f","#c47b4b","#a85c37"])).lathe([[.07,0],[.21,.13],[.28,.4],[.23,.64],[.1,.8],[.095,.9],[.15,.95]],14),n.ink("#241611").cyl(.11,.11,.01,12,{y:.92}).lathe([[.285,.36],[.285,.44]],14).lathe([[.262,.52],[.252,.55]],14),n.ink(r||"#b9683f");for(let a of[-1,1])n.tube([[a*.1,.86,0],[a*.24,.84,0],[a*.255,.66,0]],[.024,.024,.02],5);n.end()}function gM(n,t,e,i,s,r=1,o="olive"){let a=B(qe);n.at(e,i,s,a,0,0,r).ink(o==="olive"?"#7a6650":"#6b5038",W.wood,{vary:.1});let l=[],c=o==="olive"?4:6,h=o==="olive"?1.5:3;n.tube([[0,-.2,0],[.1,h*.5,.05],[0,h,0]],[.34,.24,.22],8);for(let u=0;u<c;u++){let m=u/c*qe+B(.5),x=B(.9,1.5)*(o==="olive"?1:1.6),g=[Ke(m)*x,h+B(.7,1.5)*(o==="olive"?1:1.5),Me(m)*x];n.tube([[0,h-.1,0],[g[0]*.5,h+(g[1]-h)*.45,g[2]*.5],g],[.16,.11,.05],6),l.push(g)}l.push([0,h+(o==="olive"?1.6:3),0]),n.end(),t.at(e,i,s,a,0,0,r);let f=o==="olive"?["#8c9a6c","#7d8d60","#9aa77c","#6f8055"]:["#5f7a3a","#6d8a42","#54702f","#7c954c"];for(let u of l)for(let m=0;m<3;m++){let x=(o==="olive"?.82:1.4)*B(.75,1.1),g=u[0]+B(-.5,.5),d=u[1]+B(-.2,.5),p=u[2]+B(-.5,.5);t.ink(new yt(f[0]).multiplyScalar(.8),W.leaf,{vary:.1}).ball(x*.68,7,5,{x:g,y:d,z:p,sy:.74});for(let y=0;y<104;y++){let _=B(qe),v=Math.acos(B(-1,1)),M=[Me(v)*Ke(_),Ke(v),Me(v)*Me(_)],S=x*B(.72,1.05),R=[g+M[0]*S,d+M[1]*S*.72,p+M[2]*S],C=B(.13,.25)*(o==="olive"?1:1.55),b=B(qe);t.ink(Je(f),W.leaf,{vary:.12}),t.tri(R,[R[0]+Ke(b)*C,R[1]+B(-.1,.16),R[2]+Me(b)*C],[R[0]+Ke(b+1.3)*C,R[1]+B(-.16,.1),R[2]+Me(b+1.3)*C],[M,M,M],[.05,.07,.07])}}t.end()}function jm(n,t,e,i,s=8){n.at(t,e,i,B(qe)),n.ink("#5d4630").cyl(.14,.1,.9,6);let r=10,o=a=>.82*Math.pow(Me(Mh(1,a*1.02+.06)*_e),.55)*(1-a*.35);for(let a=0;a<r;a++){let l=.5+(s-.7)*a/r,c=.5+(s-.7)*(a+1.75)/r,h=o((a+.3)/r),f=o(Mh(1,(a+1.6)/r))*.55,u=11,m=B(qe);for(let x=0;x<u;x++){n.ink(Je(["#475f3c","#4f6b40","#3e5636","#587146"]),W.leaf,{vary:.1});let g=m+x/u*qe,d=m+(x+1)/u*qe,p=(g+d)/2,y=B(.86,1.16),_=(v,M,S)=>[Ke(M)*v,S,-Me(M)*v];n.quad(_(h*.92,g,l+.16),_(h*.92,d,l+.16),_(f,d,Mh(s,c)),_(f,g,Mh(s,c))).tri(_(h*.92,g,l+.17),_(h*1.1*y,p,l-B(.05,.25)),_(h*.92,d,l+.17))}}n.ink("#4f6b40",W.leaf).cyl(.2,.01,.8,7,{y:s-.55}).end()}function xM(n,t,e,i,s=1,r=0){let o=ht(t,e);n.at(t,o,e,i,0,0,s);let a=2.3,l=2.9,c=r?1.7:2.5,h=6,f=(u,m)=>{let x=u*2-1,g=Me(m*_e)*.16+(r?Me(u*5+m*4)*.18:0);return[x*a*1,ks(.03,c*(1-si(x)**1.12)-g*(1-si(x))*1.2-(r&&x>0?c*.5*(1-si(x))*m:0)),(m-.5)*2*l]};for(let u=0;u<h*2;u++)for(let m=0;m<5;m++){let x=m===0||m===4?"#a5402c":"#efe3c6";n.ink(x,W.cloth,{vary:.012});let g=(p,y)=>f(p/(h*2),y/5),d=(p,y)=>.02*Me(p/h/2*_e);n.quad(g(u,m+1),g(u+1,m+1),g(u+1,m),g(u,m),null,[d(u),d(u+1),d(u+1),d(u)])}n.ink("#7a5230",W.wood);for(let u of[-1,1])(!r||u<0)&&n.cyl(.07,.06,c+.35,7,{z:u*(l-.05)});n.ink("#c9b487");for(let u of[-1,1])for(let m of[-1,1])n.tube([[u*a*.98,.1,m*l*.9],[u*(a+.9),.02,m*(l+.5)]],.022,4);r||n.ink("#3a261a").tri([-1.3,.02,l-.06],[1.3,.02,l-.06],[0,c*.82,l-.06]),n.end()}function Of(n,{sail:t=!0,wreck:e=!1}={}){let o=(a,l)=>{let c=a*2-1,h=1.5*t0(ks(.02,1-si(c)**2.6)),f=1+.95*c*c*c*c+(c>.8?(c-.8)*4:0),u=l*_e;return[Ke(u)*h*(l===0||l===1?1.05:1),Nt(-.45,f,si(Ke(u))**1.6),c*7.5]};for(let a=0;a<14;a++)for(let l=0;l<8;l++){if(e&&e0(a,l+3)<.42)continue;n.ink(l===0||l===7?"#8f3a28":Je(["#33241c","#3b2a20","#2c1f18"]),W.plankZ,{vary:.1});let c=o(a/14,l/8),h=o((a+1)/14,l/8),f=o((a+1)/14,(l+1)/8),u=o(a/14,(l+1)/8);n.quad(c,h,f,u)}if(n.ink("#6b4022",W.wood),e)for(let a=1;a<14;a+=1){let l=[];for(let c=0;c<=8;c++){let h=o(a/14,c/8);l.push([h[0]*.96,h[1]+.03,h[2]])}n.tube(l,.06,5)}else for(let a=2;a<13;a+=2)n.box(1.5*1.9,.07,.3,{y:.62,z:(a/14*2-1)*7.5});if(!e){for(let a of[-1,1]){let l=o(.93,a>0?.06:.94);n.at(l[0]*1.05,l[1]+.1,l[2],0,0,-_e/2*a).ink("#f0dfb8").cyl(.26,.25,.05,14).ink("#1d1613").cyl(.12,.11,.08,12).end()}if(n.ink("#5a3a24",W.wood).tube([[0,2.2,7.5-.1],[0,3.1,7.5+.1],[0,3.5,7.5-.5]],[.12,.1,.05],6).tube([[0,1.9,-7.5+.1],[0,3,-7.5-.2],[0,3.6,-7.5+.6],[0,3.3,-7.5+1.1]],[.14,.12,.09,.04],6).cyl(.11,.08,8.2,8,{y:.4}),n.at(0,7.6,.1,0,0,_e/2).cyl(.06,.06,6.4,6,{y:-3.2}).end(),t)for(let a=0;a<8;a++)for(let l=0;l<5;l++){let c=(h,f)=>[(h/8-.5)*6,7.5-f,.15+Me(h/8*_e)*Me(f/5*2.2)*1.1];n.ink(a===3||a===4?"#8f3a28":"#2b211d",W.cloth).quad(c(a,l+1),c(a+1,l+1),c(a+1,l),c(a,l))}}}var Sh=(n,t,e,i,s)=>{n.ink("#efe0bd").box(.1,.55,t,{x:s,y:e}),n.ink("#a23a28").box(.14,.09,t,{x:s,y:e+.55}).box(.14,.09,t,{x:s,y:e-.09});let r=Math.floor(t/.62);n.ink("#2a1d18");for(let o=0;o<r;o++){let a=-t/2+(o+.5)*t/r;n.box(.16,.07,t/r*.84,{x:s,y:e+.4,z:a}).box(.16,.28,.07,{x:s,y:e+.14,z:a-t/r*.38}).box(.16,.07,t/r*.5,{x:s,y:e+.14,z:a-t/r*.16}).box(.16,.16,.07,{x:s,y:e+.14,z:a+t/r*.08})}};function Ff(n,t,e){let i=e-t,s=(t+e)/2;n.at(Wt.wall+2,wi-.7,s),n.ink("#d9c4a0",W.ashlar).box(5.4,6,i,{tx:.75,tz:0}),n.ink("#cfa27a",W.brick).box(3.5,2.7,i,{y:5.95}),n.end(),n.at(Wt.wall,wi-.7,s),Sh(n,i,6.25,0,.22),n.ink("#e2cda6",W.plain).box(.62,.22,i,{x:.45,y:8.6}).box(.62,.22,i,{x:3.55,y:8.6}),n.ink("#cfa27a",W.brick);let r=Math.round(i/1.7);for(let o=0;o<r;o++)n.box(.5,.95,i/r*.56,{x:.45,y:8.8,z:-i/2+(o+.5)*i/r,b:.05});n.end()}function Qm(n,t,e=7,i=12.5,s=1){n.at(Wt.wall+1.3,wi-.7,t),n.ink("#e0ccaa",W.ashlar).box(e,i*.64,e,{tx:.55,tz:.55,b:.1});let r=e-1.1;n.ink("#cfa27a",W.brick).box(r,i*.36,r,{y:i*.64});for(let o of[-1])n.at(0,0,0),Sh(n,r,i*.68,0,o*r/2-.02),n.end();for(let o of[_e/2,-_e/2])n.at(0,0,0,o),Sh(n,r,i*.68,0,-r/2-.02),n.end();n.ink("#2a1d17");for(let o of[-1.3,1.3])n.box(.12,1.5,.7,{x:-r/2-.02,y:i*.8,z:o});n.ink("#e2cda6").box(r+.5,.28,r+.5,{y:i}),n.ink("#cfa27a",W.brick);for(let o=0;o<4;o++)for(let a of[-1,1]){let l=-r/2+(o+.5)*r/4;n.box(.45,.95,r/4*.56,{x:a*r/2,y:i+.28,z:l,b:.05}).box(r/4*.56,.95,.45,{x:l,y:i+.28,z:a*r/2,b:.05})}if(s){n.ink("#6b4022",W.wood);for(let o of[-1,1])for(let a of[-1,1])n.cyl(.14,.12,2.4,7,{x:o*r*.36,z:a*r*.36,y:i+.28});n.ink("#b0543a",W.tile).at(0,i+2.65,0,_e/4).cyl(r*.68,.15,1.7,4,{bottom:!0}).end()}n.end()}function yM(n,t,e,i,s,r,o=0,a){let l=ht(t,e)-.4;a||(a=Je(["#d7b088","#e0c39a","#caa07a","#e8d6b2","#d2a57e","#c98f6a"])),n.at(t,l,e,o).ink(a,W.brick,{vary:.05}).box(i,s+.4,r,{tx:.12,tz:.12}),B()<.5?n.ink("#b0543a",W.tile).prismRoof(i+.6,r+.6,B(.9,1.5),s+.38):(n.ink("#e2cda6").box(i+.16,.2,r+.16,{y:s+.36}),n.ink(a,W.brick).box(i-.1,.4,.22,{y:s+.5,z:r/2-.2}).box(i-.1,.4,.22,{y:s+.5,z:-r/2+.2})),n.ink("#2a1a13");let c=ks(1,Math.floor(i/2.2));for(let h=0;h<c;h++)for(let f of[-1,1])n.box(.55,.7,.1,{x:-i/2+(h+.5)*i/c,y:s*.66,z:f*(r/2-.06)});for(let h of[-1,1])n.box(.1,.7,.55,{x:h*(i/2-.06),y:s*.66});n.ink(Je(["#8a3f2b","#3f6a7a","#7a5230"])).box(1.05,2.1,.12,{x:B(-.2,.2)*i,y:.4,z:r/2-.02}),n.end()}Vt.prototype.prismRoof=function(n,t,e,i){let s=n/2,r=t/2;return this.quad([-s,i,r],[s,i,r],[s,i+e,0],[-s,i+e,0]).quad([s,i,-r],[-s,i,-r],[-s,i+e,0],[s,i+e,0]),this.tri([s,i,r],[s,i,-r],[s,i+e,0]).tri([-s,i,-r],[-s,i,r],[-s,i+e,0]),this.quad([-s,i,-r],[s,i,-r],[s,i,r],[-s,i,r])};var zf=(n,t,e,i,s,r=.32,o="#a23a28")=>{n.ink("#e6d7b8").cyl(r*1.5,r*1.5,.18,14,{x:t,y:e,z:i}).ink(o,W.plain).cyl(r*.86,r,s-.6,14,{x:t,y:e+.18,z:i}).ink("#2a1d18").lathe([[r*1.05,e+s-.42],[r*1.5,e+s-.3],[r*1.5,e+s-.18]],14,{x:t,z:i,cap:!0}).ink("#e6d7b8").box(r*3.2,.18,r*3.2,{x:t,y:e+s-.18,z:i})};function vM(n,t,e,i,s,r,o,a){n.at(t,e,i,s),n.ink("#dfcba6",W.ashlar);for(let h=0;h<3;h++)n.box(r+1.6-h*.5,.3,o+1.6-h*.5,{y:h*.3});n.ink("#e8d8b6",W.brick).box(r-2,a,o-3,{y:.9});let l=Math.round(r/2.1),c=Math.round(o/2.3);for(let h=0;h<=l;h++)for(let f of[-1,1])zf(n,-r/2+.3+(r-.6)*h/l,.9,f*(o/2-.3),a,.3);for(let h=1;h<c;h++)for(let f of[-1,1])zf(n,f*(r/2-.3),.9,-o/2+.3+(o-.6)*h/c,a,.3);n.ink("#e2cda6").box(r+.4,.7,o+.4,{y:a+.9}),n.ink("#2f5f8a").box(r+.5,.22,o+.5,{y:a+1.2}),n.at(0,0,0,_e/2).ink("#b0543a",W.tile).prismRoof(o+1.2,r+1.4,r*.22,a+1.6).end(),n.ink("#d9a23e",W.metal).cyl(.9,.8,.12,18,{}).end()}function n0(n){In(20);let t={boxes:[]},e=n.scene,i=t.nav=new dh({x0:-64,z0:-84,x1:36,z1:66,cell:.6,r:.42}),s=new Vt,r=new Vt,o=new Vt;{let l=[],c=[];for(let C=-74;C<38;C+=1.3)l.push(C);for(let C of[38,42,50,60,70,78,86,94,102,112,125,150,200,300,500])l.push(C);for(let C of[-480,-300,-200,-150,-124,-110])c.push(C);for(let C=-100;C<80;C+=1.3)c.push(C);for(let C of[84,92,104,124,160,220,320,480])c.push(C);let h=new Vt,f=C=>new yt(C),u=f("#ecc996"),m=f("#a98359"),x=f("#d2b475"),g=f("#a5a564"),d=f("#e2b683"),p=f("#b8946c"),y=f("#8d6c4d"),_=new yt,v=C=>{let b=C.x-Mr(C.z),T=za(C.x,C.z);_.copy(m).lerp(u,Te(.2,4.2,b));let I=vo(C.x*.07+9,C.z*.07+2);_.lerp(x,Te(9,22,b+I*14-6)*.85),_.lerp(g,Te(.42,.66,I)*Te(14,30,b)*.75);let N=wh(C.x,C.z);C.x>-4&&_.lerp(d,Te(3.6,1.7,N+(I-.5)*2)*.9),C.y>3&&_.lerp(g,Te(3,7,C.y)*.45),_.lerp(T>1.2?y:p,Te(.62,1.05,T));let O=1+(Oa(C.x*.9,C.z*.9)-.5)*.1;return _.r*=O,_.g*=O,_.b*=O,_},M=l.map(C=>c.map(b=>{let I=k(-(ht(C+.5,b)-ht(C-.5,b)),1,-(ht(C,b+.5)-ht(C,b-.5))).normalize();return[I.x,I.y,I.z]})),S=l.map(C=>c.map(b=>ht(C,b)));h.vcf=v,h.vary=0;for(let C=0;C<c.length-1;C++)for(let b=0;b<l.length-1;b++){let T=l[b],I=l[b+1],N=c[C],O=c[C+1];if(ks(S[b][C],S[b+1][C],S[b][C+1],S[b+1][C+1])<-3.2)continue;let H=si(S[b][C]-S[b+1][C+1])/1.8+si(S[b+1][C]-S[b][C+1])/1.8;h.pat=H>1.5?W.rock:W.sand,h.quad([T,S[b][C+1],O],[I,S[b+1][C+1],O],[I,S[b+1][C],N],[T,S[b][C],N],[M[b][C+1],M[b+1][C+1],M[b+1][C],M[b][C]])}h.vcf=null;let R=oe(h,Rn,{cast:!0});e.add(R),t.ground=R}{let l=[-3200,-1900,-1200,-800,-520,-340,-230,-160,-120,-96],c=[-2600,-1500,-900,-560,-360,-240,-170,-130];for(let d=-82;d<-18;d+=1.3)l.push(d);for(let d=-108;d<96;d+=1.5)c.push(d);c.push(110,140,190,270,380,560,900,1500,2600);let h=[],f=[],u=[],m=l.length;for(let d of c)for(let p of l){h.push(p,0,d);let y=si(d)>130||p<-120?-6:ht(p,d);f.push(0,0,Te(-3.4,.06,y),0)}for(let d=0;d<c.length-1;d++)for(let p=0;p<m-1;p++){let y=d*m+p;f[y*4+2]>=1&&f[(y+1)*4+2]>=1&&f[(y+m)*4+2]>=1&&f[(y+m+1)*4+2]>=1&&l[p]>-60&&ht(l[p],c[d])>.5||u.push(y,y+m,y+1,y+1,y+m,y+m+1)}let x=new Ce;x.setAttribute("position",new ue(h,3)),x.setAttribute("aux",new ue(f,4)),x.setIndex(u),x.computeBoundingSphere();let g=t.sea=new me(x,Lm({deep:"#0d4a63",shallow:"#4aa99c",scale:.8}));g.renderOrder=1,e.add(g)}{let l=[-92,-70,-48,-27,27,49,71],c=-120;for(let h of l)h!==27&&Ff(s,c,h-3),c=h+3,Qm(s,h,7,si(h)<30?13.6:12.4,si(h)>30);Ff(s,c,120),a(s),i.box(Wt.wall+2,0,7.6,260)}function a(l){for(let c of[-1,1])Qm(l,c*7.6,8.4,14.6,0),i.box(Wt.wall+1,c*7.6,9.4,8.6),Ff(l,c>0?11:-25,c>0?25:-11);l.ink("#d2bd98",W.pave).at(Wt.wall+2,wi+.02,0).box(13,.06,7).end();for(let c of[-1,1]){l.ink("#f0dfb8").at(Wt.wall-3.15,wi+7.8,c*7.6,0,0,_e/2);let h=(f,u,m,x)=>{let g=[];for(let d=0;d<=14;d++){let p=d/14*2-1;g.push([p*f,-u*(1-p*p)*.8])}for(let d=13;d>0;d--){let p=d/14*2-1;g.push([p*f,u*(1-p*p)])}l.ink(m).at(0,x,0,_e/2,-_e/2,0).prism(g,.1).end()};l.end()}}{let l=new Vt;l.at(Wt.wall+2,wi,0),l.ink("#e0ccaa",W.ashlar).box(5,1.5,8.6,{y:7.3}),l.ink("#cfa27a",W.brick).box(3.6,3.2,8.6,{y:8.8}),l.end(),l.at(Wt.wall,wi,0),Sh(l,7.4,9.6,0,.18),l.ink("#cfa27a",W.brick);for(let c=0;c<4;c++)l.box(.5,.95,1.1,{x:.45,y:12,z:-3.1+c*2.05,b:.05});l.at(-.55,8.55,0,0,0,_e/2).ink("#2a1d18").cyl(1.02,1,.1,30).ink("#d9a23e",W.metal);for(let c=0;c<16;c++)l.at(0,.1,0,c/16*qe).tri([-.12,.02,.42],[.12,.02,.42],[0,.02,.96]).end();l.lathe([[.44,.1],[.4,.18],[.2,.24],[.001,.26]],22).end(),l.end(),t.lintel=oe(l),e.add(t.lintel)}{let l=new Vt;for(let c=0;c<26;c++){let h=c%2?1:-1;l.ink(Je(["#e0ccaa","#cfa27a","#d9c4a0"]),W.plain,{vary:.1}).at(Wt.wall+B(-4,5),wi+B(0,.3),h*B(3.4,5.6),B(qe),B(-.5,.5),B(-.5,.5)).box(B(.5,1.2),B(.4,.8),B(.5,1),{b:.06}).end()}t.rubble=oe(l),t.rubble.visible=!1,e.add(t.rubble)}t.doors=[-1,1].map(l=>{let c=new Vt;c.ink("#7a4b29",W.wood);for(let f=0;f<5;f++)c.box(.22,7.1,.72,{z:-l*(.38+f*.74),y:0,b:.03});c.ink("#c98d3a",W.metal);for(let f of[.8,3.4,6.1])c.box(.3,.26,3.7,{y:f,z:-l*1.88});for(let f of[.93,3.53,6.23])for(let u=0;u<6;u++)c.ball(.09,7,5,{x:-.17,y:f,z:-l*(.3+u*.62)});let h=oe(c);return h.position.set(Wt.wall+.4,wi+.06,l*3.75),e.add(h),h}),t.door=l=>{t.doors[0].rotation.y=-(1-l)*1.45,t.doors[1].rotation.y=(1-l)*1.45},t.door(0);{In(41);let l=new Vt;l.ink("#d2bd98",W.pave).at(58,wi+.02,0).box(36,.04,34).end();let c=(f,u,m,x,g,d)=>yM(l,f,u,m,x,g,d);for(let f of[-1,1])for(let u=0;u<4;u++)c(48+u*8.4,f*(20+B(1.5)),B(6,7.6),B(4.2,6.6),B(6,8),f>0?_e:0);for(let f=0;f<4;f++)c(80+B(2),-14+f*9.4,B(6,8),B(4.5,7),B(6,8),-_e/2);for(let f=0;f<4;f++)for(let u=0;u<16;u++){let m=46+f*13+B(-2.5,2.5)+(f>1?14:0),x=-108+u*14+B(-3,3);m<86&&si(x)<27||c(m,x,B(6,10),B(4,7.5),B(6,9),Je([0,_e/2,_e,-_e/2])+B(-.1,.1))}vM(l,128,17,-14,_e/2,13,22,7.5),l.ink("#d9c4a0",W.ashlar).box(38,6,60,{x:130,y:11.2,z:-14,tx:.8,tz:.8});for(let[f,u,m]of[[112,-46,19],[116,22,17],[140,-44,22]])l.ink("#e0ccaa",W.ashlar).box(8,m,8,{x:f,y:8,z:u,tx:.5,tz:.5}),l.ink("#b0543a",W.tile).at(f,8+m,u,_e/4).cyl(6.4,.1,2.6,4,{bottom:!0}).end();for(let f=0;f<7;f++)jm(l,B(96,122),ht(110,0)-.5,B(-60,40),B(7,11));let h=oe(l,Rn);e.add(h),t.city=h}{let[l,c]=Wt.shrine,h=ht(l,c);s.at(l+2.6,h-.1,c-2.2,-_e/2-.35),s.ink("#dfcba6",W.ashlar);for(let f=0;f<3;f++)s.box(6.4-f*.7,.24,5.6-f*.7,{y:f*.24,z:f*0});s.ink("#e8d8b6",W.brick).box(4.2,3.2,.3,{y:.72,z:-1.8}).box(.3,3.2,3,{y:.72,x:-2,z:-.4}).box(.3,3.2,3,{y:.72,x:2,z:-.4});for(let f of[-1,1])zf(s,f*1.7,.72,1.7,3.3,.24);s.ink("#e2cda6").box(5,.5,4.8,{y:4}),s.ink("#2f5f8a").box(5.1,.16,4.9,{y:4.2}),s.at(0,0,0,_e/2).ink("#b0543a",W.tile).prismRoof(5.6,5.8,1.25,4.5).end(),s.ink("#d9a23e",W.metal).ball(.2,10,7,{y:2.55,z:-1.1}).cyl(.22,.3,1.3,10,{y:1.1,z:-1.1}).cyl(.36,.36,.4,12,{y:.72,z:-1.1});for(let f=0;f<12;f++){let u=f/12*qe;s.at(0,2.55,-1.12,0,0,u).box(.05,.22,.03,{y:.22}).end()}s.ink("#2a1d17").box(3.6,3.1,.06,{y:.74,z:-1.6}),s.end(),i.box(l+2.6,c-2.2,6.2,5.4,-_e/2-.35),t.boxes.push(new Qe(k(l,1,c-5),k(l+5.2,7,c+.6)))}{let[l,c]=Wt.altar,h=ht(l,c);t.altarAt=k(l-2.4,h,c),s.at(l-2.4,h-.1,c,.3),s.ink("#dfcba6",W.ashlar).box(3.4,.26,2.8).box(2.6,.26,2.1,{y:.26}).ink("#e8d8b6",W.plain).box(1.9,.95,1.4,{y:.52,tx:.05,tz:.05}).box(2.2,.18,1.7,{y:1.45,b:.04}),s.ink("#a23a28").box(2,.1,1.5,{y:1.28}),s.ink("#3a2a22").lathe([[.5,1.62],[.62,1.8]],14,{cap:!0}),s.end(),i.box(l-2.4,c,3.6,3,.3),t.altarFire=k(l-2.4,h+1.75,c);for(let f=0;f<9;f++){let u=f/9*qe+.3;vr(s,l-2.4+Ke(u)*5,h-.05,c+Me(u)*4.6,B(.22,.34),"#ede2ca")}}{let[l,c]=Wt.camp;In(9);for(let[h,f,u,m,x]of[[-9,8,.7,1.05,0],[1,11.5,.1,1.15,1],[10.5,7.5,-.7,1.1,0],[-11.5,-5,1.6,1,1],[12.5,-4.5,-1.45,1,0]])xM(r,l+h,c+f,u+_e,m,x),i.box(l+h,c+f,4.6*m,5.8*m,u+_e);t.pit=k(l,ht(l,c),c);for(let h=0;h<13;h++){let f=h/13*qe;vr(s,l+Ke(f)*1.35,ht(l,c)+.05,c+Me(f)*1.35,B(.18,.26),"#8a7a68")}i.circle(l,c,1.4);for(let[h,f,u]of[[-2.9,.6,1.5],[2,2.7,1.9]])s.ink("#7a5230",W.wood).at(l+h,ht(l,c)+.22,c+f,h,0,_e/2).cyl(.22,.2,u,9,{y:-u/2,bottom:!0}).end(),i.circle(l+h,c+f,.8);t.jarAt=k(l+5.2,ht(l+5.2,c-.5),c-.5),t.jars=[[6.2,.3,1.15],[6,-1.5,1.05],[7.1,-.6,1.25],[6.9,.9,1]].map(([h,f,u])=>{let m=new Vt;Km(m,0,0,0,u);let x=oe(m);return x.position.set(l+h,ht(l+h,c+f),c+f),x.h=u,e.add(x),x}),i.circle(l+6.4,c-.3,1.3),s.ink("#6b4a2e",W.wood);for(let h=0;h<30;h++){let f=_e*.16+h/29*_e*.72,u=19.5+B(-.4,.4),m=l+Ke(f)*u,x=c+Me(f)*u;h%7!==5&&s.at(m,ht(m,x)-.2,x,B(qe),B(-.1,.1)+(h%9===3?.5:0),B(-.1,.1)).cyl(.11,.09,B(1.5,2.1),6).cyl(.09,.005,.3,6,{y:1.8}).end()}for(let[h,f]of[[-5.5,-3.2],[4.2,5.2],[-4.5,4.4]])s.ink(Je(["#c98d3a","#8f2f22"]),W.metal).at(l+h,ht(l+h,c+f)+.05,c+f,B(qe),B(.1,.3)).lathe([[.48,0],[.44,.05],[.2,.12],[.001,.14]],20).end();r.at(l-15.5,ht(l-15.5,c-5)+.55,c-5,.35,0,.3),Of(r,{wreck:!0}),r.end(),i.box(l-15.5,c-5,3.2,15,.35),t.boxes.push(new Qe(k(l-17.4,0,c-12),k(l-13.6,2.4,c+2)))}{let[l,c]=Wt.sinon,h=ht(l,c);t.post=k(l,h,c),s.ink("#6b4022",W.wood).cyl(.17,.15,2.5,9,{x:l,y:h-.2,z:c+.42}).ink("#a23a28").cyl(.18,.18,.12,9,{x:l,y:h+2.05,z:c+.42}),i.circle(l,c+.3,.5);for(let[f,u,m]of[[2.6,1.3,.55],[3.3,.2,.4],[-2.8,1.7,.5]])vr(s,l+f,h+.1,c+u,m),i.circle(l+f,c+u,m)}{let[l,c]=_r,h=ht(l-1,c-4);t.beacon=k(l-2,ht(l-2,c-5)+2.35,c-5),s.ink("#c9ae85",W.ashlar).cyl(1.25,1,1.9,12,{x:l-2,y:t.beacon.y-2.45,z:c-5}).ink("#3a2a22",W.metal).lathe([[.35,t.beacon.y-.6],[.8,t.beacon.y-.1],[.82,t.beacon.y]],14,{x:l-2,z:c-5}),i.circle(l-2,c-5,1.35),s.ink("#6b4a2e",W.wood);let f=l+5,u=c-5,m=ht(f,u);for(let[x,g,d]of[[-1.5,1.2,2.3],[1.5,1.2,2.3],[-1.5,-1.2,2.8],[1.5,-1.2,2.8]])s.cyl(.08,.07,d,7,{x:f+x,y:m-.1,z:u+g});r.ink("#c8a86a",W.thatch).at(f,m+2.5,u,0,.21).box(3.9,.16,3.2).end(),s.box(2.2,.1,.5,{x:f,y:m+.5,z:u-.6}).box(.1,.5,.4,{x:f-.9,y:m,z:u-.6}).box(.1,.5,.4,{x:f+.9,y:m,z:u-.6}),Km(s,f+1.2,m,u+.5,.7),i.box(f,u,3.4,2.8);for(let x=0;x<9;x++){let g=_e*.55+x/8*_e*.95,d=l+Ke(g)*12,p=c+Me(g)*10;ht(d,p)<5||(vr(s,d,ht(d,p)+.1,p,B(.35,.7)),i.circle(d,p,.6))}}In(88);for(let l=0;l<74;l++){let c=l/74*qe,h=Ke(c),f=Me(c);if(!(Te(-.12,.8,h*.8+f*.6)>.3))for(let m=0;m<3;m++){let x=12.2+m*1.7+B(-.8,.8),g=_r[0]+h*x*1.18,d=_r[1]+f*x,p=ht(g,d);vr(s,g,p-.2,d,B(.8,1.9)*(1-m*.1))}}for(let l=0;l<70;l++){let c=B(-84,70),h=Mr(c)+B(-7,3);ui(h+8,c+2)<14||c>14&&c<60||vr(s,h,ht(h,c),c,B(.2,l%9?.6:1.4))}for(let l=0;l<46;l++){let c=B(-22,32),h=Je([B(-82,-30),B(56,74)]);if(ht(c,h)<.4||za(c,h)>.7)continue;let f=B(.3,1.3);vr(s,c,ht(c,h),h,f),f>.5&&i.circle(c,h,f*.9)}for(let[l,c,h,f]of[[17,-9,1.5,"oak"],[29,17.5,1.1,"olive"],[20,27,1.2,"olive"],[26,38,1.3,"olive"],[10,33,1,"olive"],[18,-36,1.25,"olive"],[6,-44,1.3,"olive"],[27,-46,1.2,"oak"],[-6,-52,1.1,"olive"],[12,58,1.4,"oak"],[-22,-44,.9,"olive"],[28,58,1.3,"olive"],[2,-70,1.4,"oak"],[22,-72,1.3,"olive"]])gM(s,o,l,ht(l,c),c,h,f),i.circle(l,c,.5*h);for(let[l,c,h]of[[31,-13.5,9],[31.5,13,8.4],[29.5,-27.5,7.5],[30.5,30,8.8],[31,-52,9.5],[31,47,9]])jm(s,l,ht(l,c)-.1,c,h),i.circle(l,c,.6);e.add(eh(s,Rn),eh(r,Pn,{wind:!0}),eh(o,Ra,{wind:!0}));{In(5);let l=[new Vt,new Vt,new Vt];l.forEach((h,f)=>{for(let u=0;u<17;u++){let m=B(qe),x=B(.28,.72)*(f===1?1.25:1),g=B(.02,.3),d=Ke(m)*g,p=Me(m)*g,y=.024;if(h.ink(Je(f===1?["#c9b56a","#b7a255","#d8c67c"]:["#98a052","#a9ab5c","#86914a"]),W.leaf,{vary:.12}).tri([d-y,0,p],[d+y,0,p],[d+Ke(m)*x*.45,x,p+Me(m)*x*.45],[[0,1,0],[0,1,0],[0,1,0]],[0,0,.09]),f===2&&u<5){let _=d+Ke(m)*x*.45,v=p+Me(m)*x*.45;h.ink(Je(["#d8432c","#e2553a","#c83a28"]));for(let M=0;M<5;M++){let S=M/5*qe;h.tri([_,x,v],[_+Ke(S)*.07,x+.04,v+Me(S)*.07],[_+Ke(S+1.25)*.07,x+.04,v+Me(S+1.25)*.07],[[0,1,0],[0,1,0],[0,1,0]],[.09,.09,.09])}}}});let c=[[],[],[]];for(let h=0;h<5200&&c[0].length+c[1].length+c[2].length<1500;h++){let f=B(-46,33),u=B(-84,70),m=f-Mr(u),x=vo(f*.09+5,u*.09);m<7||x<.47||wh(f,u)<2.8&&f>-10||ui(f+8,u+2)<11||ui(f+13,u-44)<9||ui(f-13.5,u-12.5)<3.4||ui(f+19,u-21.5)<5||ui(f-23,u+20)<5||za(f,u)>.8||c[m<15?1:B()<.1?2:B()<.5?0:1].push(Pf(f,ht(f,u)-.03,u,B(qe),B(.7,1.35)))}{let h=new Vt;for(let u=0;u<9;u++){let m=B(qe),x=B(.08,.22),g=B(0,.34),d=Ke(m)*g,p=Me(m)*g;h.ink(Je(["#b9ab62","#a3a35a","#c9b873"]),W.leaf,{vary:.1}).tri([d-.02,0,p],[d+.02,0,p],[d+Ke(m)*x*.6,x,p+Me(m)*x*.6],[[0,1,0],[0,1,0],[0,1,0]],[0,0,.03])}let f=[];for(let u=0;u<9e3&&f.length<3600;u++){let m=B(-46,33),x=B(-80,66);m-Mr(x)<6||vo(m*.09+5,x*.09)<.4||wh(m,x)<2.4&&m>-8||ui(m+8,x+2)<5||ui(m+13,x-44)<3||za(m,x)>.8||f.push(Pf(m,ht(m,x)-.01,x,B(qe),B(.7,1.6)))}t.turf=Rf(h,Ra,f,{cast:!1}),e.add(t.turf)}t.grass=l.map((h,f)=>{let u=Rf(h,Ra,c[f],{wind:!0,cast:!1});return e.add(u),u})}{let l=new Vt,c=k(-.904,0,-.427).normalize(),h=k(-c.z,0,c.x),f=k(_r[0],0,_r[1]).addScaledVector(c,640);t.isle=f,t.isleSide=h;let u=60,m=10,x=p=>7+58*Math.exp(-((p+150)**2)/5200)+44*Math.exp(-((p-135)**2)/3800)+30*Math.exp(-((p-230)**2)/4e3),g=(p,y)=>{let _=-310+p/u*620,v=t0(ks(0,1-(_/312)**2)),M=y/m*2-1,S=ks(-1,x(_)*v*(1-M*M)*(.82+Oa(p*.5,y*.8)*.36)+(Oa(p*.9,y*1.4)-.5)*4*v-.5),R=M*60*v;return[f.x+h.x*_+c.x*R,S,f.z+h.z*_+c.z*R]};l.ink("#8f8a62",W.plain,{vary:.05});for(let p=0;p<u;p++)for(let y=0;y<m;y++)l.quad(g(p,y),g(p+1,y),g(p+1,y+1),g(p,y+1));e.add(oe(l,Pn,{cast:!1,receive:!1})),t.masts=[];let d=new Vt;d.ink("#5d5238",0,{vary:0});for(let p=0;p<9;p++){let y=-44+p*11.6+p%3*1.6,_=19+p*7%5*1.5,v=f.clone().addScaledVector(c,78+p%3*12).addScaledVector(h,y),M=Math.atan2(-h.z,h.x);d.at(v.x,0,v.z,M).cyl(.52,.3,_,6).end();let S=_*.74,R=(p%2?1:-1)*(.16+p%3*.05);d.at(v.x,S,v.z,M,0,R).box(8.4,.34,.4);for(let C=0;C<5;C++)d.ball(.62-Math.abs(C-2)*.1,6,4,{x:(C-2)*1.62,y:-.42,sx:1.75});d.end();for(let C of[-1,1]){let T=Math.hypot(4.9,_*.96),I=Math.atan2(4.9,_*.96)*C;d.at(v.x+h.x*4.9*C/2,_*.48,v.z+h.z*4.9*C/2,M,0,I).box(.16,T,.16,{y:-T/2}).end()}d.at(v.x,_-.9,v.z,M).poly([[0,0,0],[2.3,.35,0],[0,.95,0]]).poly([[0,.95,0],[2.3,.35,0],[0,0,0]]).end(),t.masts.push(k(v.x,S,v.z))}t.fleet0=oe(d,Rn,{cast:!1,receive:!1}),e.add(t.fleet0)}{let l=new Vt;for(let[c,h,f,u,m]of[[900,90,"#8d97a8",-1.25,1.25],[1500,190,"#9aa6b8",-1.45,1.45]]){let g=d=>{let p=Nt(u,m,d/70);return[60+Ke(p)*c,Me(p)*c,h*(.35+vo(d*.13+c,3.1)*1.1)*Te(0,.12,d/70)*Te(1,.88,d/70)]};l.ink(f,0,{vary:.02});for(let d=0;d<70;d++){let p=g(d),y=g(d+1);l.quad([p[0],-5,p[1]],[y[0],-5,y[1]],[y[0],y[2],y[1]],[p[0],p[2],p[1]])}}e.add(oe(l,Pn,{cast:!1,receive:!1}))}return t.boxes.push(new Qe(k(Wt.wall-.6,0,3.6),k(Wt.wall+5,13,130)),new Qe(k(Wt.wall-.6,0,-130),k(Wt.wall+5,13,-3.6)),new Qe(k(Wt.wall-3.2,0,3.5),k(Wt.wall+5,16,11.8)),new Qe(k(Wt.wall-3.2,0,-11.8),k(Wt.wall+5,16,-3.5))),t}var i0=n=>n.nav.bake((t,e)=>{let i=ht(t,e);return t<32.6&&i>.16&&e>-80&&e<62&&t>-60&&za(t,e)<.82});var an=Math.PI*2,Fs=(n,t,e)=>n+(t-n)*e,Us=(n,t,e)=>new U(n,t,e),wr=["#a8713f","#9a6436","#b57e49","#8f5b31","#a26b3a","#bb8650"],l0="#3a2214",Si="#b03a26",br="#f0dfb8",Fi="#221814",zi="#d9a23e",zs=.98;var Th=[[-4.25,5.35,.45,.55],[-4,5.3,1.05,1.15],[-3.4,5.18,1.56,1.62],[-2.4,5.05,1.86,1.84],[-1.2,4.98,1.86,1.78],[0,4.96,1.8,1.74],[1.2,4.98,1.8,1.76],[2.3,5.1,1.78,1.82],[3.2,5.28,1.58,1.72],[3.8,5.4,1.16,1.34],[4.12,5.48,.6,.72],[4.25,5.5,.2,.25]],_M=n=>{let t=0;for(;t<Th.length-2&&n>Th[t+1][0];)t++;let e=Th[t],i=Th[t+1],s=Math.min(1,Math.max(0,(n-e[0])/(i[0]-e[0]))),r=s;return[n,Fs(e[1],i[1],r),Fs(e[2],i[2],r),Fs(e[3],i[3],r)]},ce=(n,t,e=0)=>{let[,i,s,r]=_M(n),o=2.35,a=Math.cos(t),l=Math.sin(t),c=Math.pow(Math.pow(Math.abs(l),o)+Math.pow(Math.abs(a),o),-1/o);return[l*c*(s+e),i-a*c*(r+e),n]},Ns=26,Oi=[-4.25,-3.75,-3,-2.1,-1.25,-.35,.35,1.05,1.75,2.5,3.2,3.62,3.96,4.25],s0=(n,t)=>{let e=Math.atan2(Math.sin(n),Math.cos(n));return Math.abs(e)<an/Ns*1.55&&t>-.36&&t<1.06},r0=(n,t)=>n>an*.66&&n<an*.86&&t>-1.26&&t<1.76;function Bf(n,t,e=1,i){for(let s=0;s<Ns;s++){let r=(s-.5)/Ns*an,o=(s+.5)/Ns*an,a=s/Ns*an,l=.012,c=Je(wr),h=0;for(let f=0;f<Oi.length-1;f++){let u=Oi[f],m=Oi[f+1],x=(u+m)/2;if(++h>2+(s*7+f)%3&&(c=Je(wr),h=0),!t(a,x))continue;let g=((s*37+f*11)%7/7-.5)*.035*e;n.ink(i||c,W.plankZ,{vary:.07});let d=[ce(u+.008,r+l,g),ce(u+.008,o-l,g),ce(m-.008,o-l,g),ce(m-.008,r+l,g)];n.quad(d[0],d[1],d[2],d[3]);let p=[ce(u+.008,r+l,g-.07),ce(u+.008,o-l,g-.07),ce(m-.008,o-l,g-.07),ce(m-.008,r+l,g-.07)];if(n.ink(l0,0),n.quad(p[0],d[0],d[3],p[3]).quad(d[1],p[1],p[2],d[2]).quad(p[1],d[1],d[0],p[0]).quad(d[2],p[2],p[3],d[3]),(s+f)%3===0){let y=ce(x>0?m-.09:u+.09,a,g+.012);n.ink(zi,W.metal).ball(.028,5,3,{x:y[0],y:y[1],z:y[2]})}}}}function o0(n,t,e,i){let s=t.map((o,a)=>{let l=t[Math.max(0,a-1)][0],c=t[Math.min(t.length-1,a+1)][0],h=Us(0,c[1]-l[1],c[2]-l[2]).normalize();return Us(0,h.z,-h.y)}),r=(o,a,l=0)=>{let[c,h,f]=t[o],u=a/e*an,m=s[o],x=2.6,g=Math.cos(u),d=Math.sin(u),p=Math.pow(Math.pow(Math.abs(g),x)+Math.pow(Math.abs(d),x),-1/x);return[c[0]+g*p*(h+l),c[1]+m.y*d*p*(f+l),c[2]+m.z*d*p*(f+l)]};for(let o=0;o<t.length-1;o++)for(let a=0;a<e;a++)i(o,a),n.quad(r(o,a),r(o+1,a),r(o+1,a+1),r(o,a+1));return n._P=r,r}function a0(n,t,e,i,s,r){n.at(t,e,i,0,0,-Math.PI/2*r),n.ink(Fi).cyl(s,s*.97,.07,28).ink(Si).cyl(s*.86,s*.84,.1,28).ink(br).cyl(s*.64,s*.62,.13,26).ink(Fi).cyl(s*.46,s*.44,.16,22).ink(zi,W.metal).cyl(s*.24,s*.12,.24,16),n.end()}function c0(){In(77);let n={g:new Ee},t=n.g,e=n.parts=[],i=(d,p={})=>{let y=oe(d,p.ds?Pn:Rn);return y.name=p.name||"",(p.to||t).add(y),e.push(y),y},s=new Vt;Bf(s,(d,p)=>!s0(d,p)&&!r0(d,p));for(let d of[-4.25,4.25]){s.ink("#8f5b31",W.plankX);let p=[];for(let y=0;y<Ns;y++)p.push(ce(d,y/Ns*an));s.poly(d<0?p.reverse():p)}for(let[d,p,y]of[[2.35,.3,Si],[-2.75,.24,Si]])for(let _=0;_<40;_++){let v=_/40*an,M=(_+1)/40*an,S=.045;Math.abs(Math.atan2(Math.sin(v),Math.cos(v)))<.12||(s.ink(y,0,{vary:.03}).quad(ce(d-p/2,v,S),ce(d-p/2,M,S),ce(d+p/2,M,S),ce(d+p/2,v,S)),s.ink(br).quad(ce(d+p/2,v,S),ce(d+p/2,M,S),ce(d+p/2+.05,M,S),ce(d+p/2+.05,v,S)).quad(ce(d-p/2-.05,v,S),ce(d-p/2-.05,M,S),ce(d-p/2,M,S),ce(d-p/2,v,S)),_%2&&s.ink(br).quad(ce(d-.06,v+.03,S+.012),ce(d-.06,M-.03,S+.012),ce(d+.06,M-.03,S+.012),ce(d+.06,v+.03,S+.012)))}for(let d of[-1,1]){let p=ce(2.55,Math.PI/2*d),y=ce(-3,Math.PI/2*d);a0(s,p[0]+.05*d,p[1]+.1,p[2]+.25,.92,d),a0(s,y[0]+.05*d,y[1]+.1,y[2]-.05,.92,d)}s.at(0,5.42,4.06,0,Math.PI/2-.1),s.ink(Fi).cyl(.98,.95,.14,30).ink(zi,W.metal).cyl(.88,.84,.2,30).ink(Si).cyl(.7,.68,.24,28).ink(br);for(let d=0;d<14;d++)s.at(0,.24,0,d/14*an).tri([-.1,.012,.3],[.1,.012,.3],[0,.012,.66]).end();s.ink(zi,W.metal).lathe([[.28,.24],[.24,.32],[.12,.4],[.001,.42]],18),s.end(),i(s,{name:"body",ds:1});let r=new Vt;r.ink("#24150d",W.plankZ);for(let d=0;d<20;d++)for(let p=0;p<Oi.length-1;p++){let y=d/20*an,_=(d+1)/20*an,v=-.14,M=(Oi[p]+Oi[p+1])/2,S=(y+_)/2,R=Math.abs(Math.atan2(Math.sin(S),Math.cos(S)))<.42&&M>-.36&&M<1.06,C=S>an*.65&&S<an*.87&&M>-1.3&&M<1.8;R||C||r.quad(ce(Oi[p],_,v),ce(Oi[p],y,v),ce(Oi[p+1],y,v),ce(Oi[p+1],_,v))}i(r,{name:"inner",ds:1});let o=-.35,a=ce(o,0),l=new Vt;l.at(0,-a[1],-o),Bf(l,s0,1),l.ink("#8a5a33",W.plankX);for(let d of[-.05,.75])l.box(1.15,.09,.16,{y:a[1]+.07,z:d});l.end(),n.hatch=new Ee,n.hatch.position.set(0,a[1],o),t.add(n.hatch),i(l,{to:n.hatch,name:"hatch",ds:1});let c=new Vt;Bf(c,r0),n.side=new Ee,t.add(n.side),i(c,{to:n.side,name:"side",ds:1}),n.legs=[];for(let[d,p,y]of[[-1.02,2.55,0],[1.02,2.55,0],[-1.08,-2.85,1],[1.08,-2.85,1]]){let _=new Vt,v=y?-1:1,M=[[4.95,0,.78,1.1],[3.4,.06*v,.54,.68],[2.45,y?-.16:.08,.4,.46],[1.75,y?-.05:.03,.34,.38],[1.34,0,.37,.42],[zs,.06,.46,.56]];for(let R=0;R<M.length-1;R++){let[C,b,T,I]=M[R],[N,O,H,J]=M[R+1],$=(lt,_t,gt,Kt)=>[[-gt,Kt],[gt,Kt],[gt,-Kt],[-gt,-Kt]].map(we=>[we[0],lt,_t+we[1]]),st=$(C,b,T,I),q=$(N,O,H,J);for(let lt=0;lt<4;lt++){let gt=st[lt],Kt=st[(lt+1)%4],we=q[lt],ke=q[(lt+1)%4];for(let ge=0;ge<3;ge++){let Q=(qt,Dt,de)=>qt.map((un,L)=>Fs(un,Dt[L],de)),nt=ge/3+.012,Et=(ge+1)/3-.012;_.ink(R===4?"#6f4526":Je(wr),W.wood,{vary:.06}).quad(Q(we,ke,nt),Q(we,ke,Et),Q(gt,Kt,Et),Q(gt,Kt,nt))}}_.ink(l0);{let lt=gt=>[gt[0]*.95,gt[1],b+(gt[2]-b)*.95],_t=gt=>[gt[0]*.95,gt[1],O+(gt[2]-O)*.95];for(let gt=0;gt<4;gt++)_.quad(_t(q[gt]),_t(q[(gt+1)%4]),lt(st[(gt+1)%4]),lt(st[gt]))}}_.ink(zi,W.metal);for(let R of[3.15,1.42])_.box(R>2?1.06:.8,.15,R>2?1.24:.9,{y:R,z:R>2?.03*v:.02,b:.02});_.ink("#7d3524").box(1.1,.05,1.28,{y:3.32,z:.03*v}),_.ink(zi,W.metal).box(1.02,.26,1.24,{y:zs-.01,z:.1,tx:.06,tz:.08,b:.03});let S=i(_,{name:"leg"});S.position.set(d,0,p),n.legs.push(S)}let h=new Vt;o0(h,[[[0,5.55,2.25],1.2,1.78],[[0,6.35,3.05],1.06,1.56],[[0,7.05,3.68],.93,1.34],[[0,7.7,4.15],.83,1.16],[[0,8.3,4.46],.76,1.02],[[0,8.95,4.75],.66,.86]],18,(d,p)=>h.ink(wr[(p*5+(d>>1))%6],W.wood,{vary:.06}));{let d=h._P;for(let p of[1,2,3])for(let y=0;y<18;y++){let _=d(p,y,.035),v=d(p,y+1,.035);h.ink(p===2?Si:zi,p===2?0:W.metal).quad([_[0],_[1]-.07,_[2]-.03],[_[0],_[1]+.07,_[2]+.03],[v[0],v[1]+.07,v[2]+.03],[v[0],v[1]-.07,v[2]-.03])}}h.at(0,-4.42,-1.32,0,0,0,1.37),o0(h,[[[0,9.45,4.05],.46,.6],[[0,9.72,4.55],.58,.8],[[0,9.48,5.2],.55,.76],[[0,9.02,5.9],.44,.56],[[0,8.58,6.5],.37,.43],[[0,8.3,6.9],.35,.37],[[0,8.14,7.1],.22,.22]],16,(d,p)=>h.ink(d>4?"#7a4b29":wr[(p*5+d)%6],W.plankZ,{vary:.05})),h.ink("#7a4b29").ball(.24,8,5,{y:8.14,z:7.08,sx:.9});for(let d of[-1,1]){h.at(d*.545,9.62,5.02,Math.PI/2*d,0,-.3*d);let p=(y,_,v,M)=>{let S=[];for(let R=0;R<=10;R++){let C=R/10*2-1;S.push([C*y,-_*(1-C*C)*.8])}for(let R=9;R>0;R--){let C=R/10*2-1;S.push([C*y,_*(1-C*C)])}h.prism(S,v,{z:M})};h.ink(Fi),p(.46,.27,.08,.02),h.ink(br,0,{glow:.1}),p(.38,.205,.08,.05),h.end(),h.at(d*.595,9.63,5.02,0,0,-Math.PI/2*d).ink(Fi).cyl(.155,.15,.05,18).ink("#c8842e",0,{glow:.15}).cyl(.07,.06,.075,12).end(),h.ink(wr[2],W.wood).at(d*.33,10.22,4.42,-.35*d,-.25,-.2*d).lathe([[.17,0],[.2,.22],[.12,.55],[.01,.82]],7).end(),h.ink(Fi).at(d*.35,10.3,4.53,-.35*d,-.25,-.2*d).lathe([[.1,0],[.12,.16],[.01,.5]],6).end(),h.ink(Fi).ball(.075,7,5,{x:d*.25,y:8.36,z:7}),h.ink(Fi).tube([[d*.36,8.22,6.85],[d*.4,8.42,6.45],[d*.43,8.6,6.12]],[.025,.03,.02],4),h.ink(Si),h.tube([[d*.36,8.55,6.62],[d*.47,9,5.9],[d*.57,9.35,5.3],[d*.6,9.9,4.55],[d*.3,10.35,4.3]],.055,5).tube([[d*.6,9.5,4.9],[d*.55,8.95,4.75],[d*.3,8.62,4.85]],.05,5),h.ink(zi,W.metal).ball(.12,8,5,{x:d*.6,y:9.36,z:5.28})}h.ink(Si);{let d=[];for(let y=0;y<=14;y++){let _=y/14*an;d.push([Math.cos(_)*.44,8.72+Math.sin(_)*.52,6.28+Math.sin(_)*.32])}h.tube(d,.055,5,{cap:!1})}h.end();let m=[[0,6.75,1.05],[0,7.4,1.95],[0,7.92,2.68],[0,8.42,3.25],[0,8.88,3.66],[0,9.42,4.05],[0,9.72,4.72]];for(let d=0;d<21;d++){let p=d/20*(m.length-1),y=Math.min(m.length-2,Math.floor(p)),_=p-y,v=m[y].map((R,C)=>Fs(R,m[y+1][C],_)),M=Fs(-1.15,.05,Math.pow(d/20,1.3)),S=.92+Math.sin(d/20*3.1)*.42;h.ink([Si,Fi,Si,br][d%4],W.wood,{vary:.05}).at(v[0],v[1],v[2]+.1,0,M).box(.22,S,.4,{y:-.18,tz:.1,tx:.03,b:.03}).end()}n.neck=i(h,{name:"neck"});let x=new Vt;for(let d=0;d<9;d++){let p=d/9*an,y=d?.13:0,_=Math.cos(p)*y,v=Math.sin(p)*y;x.ink(Je(["#7a5a36","#5c3f26","#8d6b42"]),W.scroll,{vary:.1}).tube([[_*.5,6.3,-4],[_,6.25,-4.55+v*.5],[_*1.5,5.4,-5+v],[_*1.9,4.2,-5.06+v*1.4],[_*1.8,3.1,-4.95+v*1.5],[_*.7,2.35,-4.92+v]],[.1,.11,.12,.12,.1,.04],5)}x.ink(Si).at(0,5.55,-4.98,0,.3).cyl(.3,.3,.2,10).end().at(0,3.35,-5).cyl(.31,.3,.18,10).end(),n.tail=i(x,{name:"tail"});let g=new Vt;for(let d=0;d<15;d++)g.ink(Je(wr),W.plankX,{vary:.08}).box(4.7,.14,.68,{z:-4.95+d*.71,y:zs-.14+d*7%3*.006,b:.02});g.ink("#7c4d2a",W.plankZ);for(let d of[-1.75,1.75])g.box(.34,.36,10.9,{x:d,y:.5,b:.04});g.ink("#7c4d2a",W.plankX);for(let d of[-3.6,0,3.6])g.box(5.2,.22,.3,{z:d,y:.56});g.ink(zi,W.metal);for(let d of[-1.5,1.5])for(let p of[0,1]){let y=[];for(let _=0;_<=12;_++){let v=_/12*an;y.push([d+Math.cos(v)*.2,.66+Math.sin(v)*.2,5.62+p*.05])}g.tube(y,.035,5,{cap:!1})}n.deck=i(g,{name:"deck"}),n.wheels=[];for(let d of[-2.72,2.72])for(let p of[-3.6,0,3.6]){let y=new Vt;y.at(0,0,0,0,0,Math.PI/2),y.ink("#6b4022",W.plain,{vary:.08}).cyl(.74,.74,.26,24,{y:-.13,bottom:!0}),y.ink(zi,W.metal).cyl(.78,.78,.12,24,{y:-.06,cap:!1});for(let v of[-1,1]){y.ink(Si).cyl(.6,.6,.02,20,{y:v>0?.13:-.15,bottom:!0}),y.ink(br);for(let M=0;M<6;M++)y.at(0,v*.15,0,M/6*an).box(.09,.02,.5,{z:.3,y:-.01}).end();y.ink(Fi).cyl(.17,.15,.07,12,{y:v>0?.14:-.21,bottom:!0})}y.end();let _=i(y,{name:"wheel"});_.position.set(d,.76,p),n.wheels.push(_)}n.inside=new Ee,t.add(n.inside),n.inside.visible=!1;{let d=new Vt;for(let p=0;p<7;p++){let y=-1+p*.42+B(.05),_=-.62+p%2*.5,v=4.62+p%2*.3;Vf(d,_,v,y,-Math.PI/2+B(-.3,.3))}i(d,{to:n.inside,name:"helmets"})}return n.seam=MM(),t.add(n.seam.m),n.open=d=>{n.hatch.rotation.x=-d*1.75,n.inside.visible=d>.01||!n.side.visible},n.roll=d=>{for(let p of n.wheels)p.rotation.x+=d/.76},n.belly=(d,p)=>{let y=ce(p,d,.05);return Us(...y)},n.at=(d,p,y=.1)=>Us(...ce(d,p,y)),n}function Vf(n,t,e,i,s,r=1){n.at(t,e,i,s,0,0,r),n.ink("#8d5a3c").ball(.105,9,7,{y:.02,sy:1.15}),n.ink("#c98d3a",W.metal).ball(.15,12,7,{y:.06,sy:1.12,sz:1.12,from:.42}).box(.045,.17,.05,{x:-.1,y:-.09,z:.09}).box(.045,.17,.05,{x:.1,y:-.09,z:.09}).box(.03,.11,.04,{y:0,z:.145}),n.ink("#fff3d0",0,{glow:.5}).box(.032,.016,.01,{x:-.042,y:.045,z:.112}).box(.032,.016,.01,{x:.042,y:.045,z:.112}),n.ink("#2a1c18",W.wood);for(let o=0;o<9;o++){let a=-.55+o*.3;n.at(0,.07+Math.cos(a)*.17,-Math.sin(a)*.17,0,-a).box(.045,.12,.07).end()}n.end()}function MM(){let t=an/Ns*1.5,e=-.35,i=1.05,s=[],r=[[-t,e],[t,e],[t,i],[-t,i]],o=[2*t*1.75,i-e,2*t*1.75,i-e],a=o.reduce((g,d)=>g+d);for(let g=0;g<96;g++){let d=g/96*a,p=0;for(;d>o[p];)d-=o[p++];let y=r[p],_=r[(p+1)%4],v=d/o[p];s.push([Fs(y[0],_[0],v),Fs(y[1],_[1],v)])}let l=[],c=[];s.forEach(([g,d],p)=>{let y=Us(...ce(d,g,.028)),_=s[(p+1)%96],v=Us(...ce(_[1],_[0],.028)).sub(y).normalize(),M=v.clone().cross(Us(0,-1,0)).normalize().multiplyScalar(.026);l.push(...y.clone().add(M).toArray(),...y.clone().sub(M).toArray());let S=(p+1)%96;c.push(p*2,S*2,p*2+1,p*2+1,S*2,S*2+1)});let h=new Ce;h.setAttribute("position",new ue(l,3)),h.setAttribute("k",new ue(new Float32Array(192),1)),h.setIndex(c);let f=new Ve({transparent:!0,depthWrite:!1,side:en,uniforms:{time:{value:0},c:{value:new yt("#ffce6a")},b:{value:1},hint:{value:.2}},vertexShader:"attribute float k; varying float v; varying vec3 p; void main(){ v=k; p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float v; varying vec3 p; uniform float time,b,hint; uniform vec3 c; void main(){ float s=.75+.25*sin(p.x*18.+p.z*15.+time*3.); float q=max(v,hint*(.55+.45*sin(time*2.6))); gl_FragColor=vec4(c*(1.+s*b*v),q*(.55+.45*s)); }"}),u=new me(h,f);u.frustumCulled=!1,u.renderOrder=4;let m=new Float32Array(96),x={m:u,N:96,hint:f.uniforms.hint,pts:s.map(([g,d])=>Us(...ce(d,g,.03))),k:m,reset(){m.fill(0),x.sync()},sync(){for(let g=0;g<96;g++)h.attributes.k.array[g*2]=h.attributes.k.array[g*2+1]=m[g];h.attributes.k.needsUpdate=!0},touch(g,d=.3){let p=0;for(let y=0;y<96;y++)x.pts[y].distanceTo(g)<d&&m[y]<1&&(m[y]=1,p++);return p&&x.sync(),p},get done(){let g=0;for(let d of m)d&&g++;return g/96}};return x}var h0=new io(1,1,1,8,1,!0).translate(0,.5,0),u0=k(0,1,0),_o=k();function f0(n="#ffd36a",t=.03,e=1,i=!0){let s=new me(h0,nh(n,e,i));return s.frustumCulled=!1,s.set=(r,o,a=t)=>{_o.copy(o).sub(r);let l=_o.length();return s.visible=l>1e-4&&!s.off,s.position.copy(r),s.scale.set(a,Math.max(l,1e-4),a),s.quaternion.setFromUnitVectors(u0,_o.divideScalar(l||1)),s},s.renderOrder=5,s}function d0(n,t){let e=new me(h0,n);return e.castShadow=!1,e.set=(i,s)=>{_o.copy(s).sub(i);let r=_o.length()||1e-4;return e.position.copy(i),e.scale.set(t,r,t),e.quaternion.setFromUnitVectors(u0,_o.divideScalar(r)),e},e}function p0(){let n=new Ee,t=new me(new As(.62,.74,48).rotateX(-Math.PI/2),nh("#ffcf5e",.9,!1)),e=new me(new As(.96,1,48).rotateX(-Math.PI/2),nh("#ffcf5e",.6,!1)),i=new me(new io(.62,.62,4.2,32,1,!0).translate(0,2.1,0),new Ve({transparent:!0,depthWrite:!1,side:en,blending:_i,uniforms:{time:bt.time,k:{value:1}},vertexShader:"varying float h; varying vec2 u; void main(){ h=position.y/4.2; u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float h; varying vec2 u; uniform float time,k; void main(){ float q=clamp(1.-h,0.,1.); float a=pow(q,2.2)*(.5+.5*sin(u.x*40.+time*1.4))*.55+pow(q,5.)*.5; gl_FragColor=vec4(vec3(1.,.78,.32)*a*k*.8,1.); }"}));return n.add(t,e,i),t.position.y=e.position.y=.05,n.visible=!1,n.tick=s=>{let r=s*.55%1;e.scale.setScalar(1+r*.8),e.material.opacity=(1-r)*.7,t.scale.setScalar(1+Math.sin(s*2.4)*.03)},n}function m0(n=46){let t=new Ce,e=new Float32Array(n*3),i=new Float32Array(n),s=Array.from({length:n},(a,l)=>({t:l/n,o:Math.random()*6.28,r:Math.random()}));t.setAttribute("position",new Ie(e,3)),t.setAttribute("sz",new Ie(i,1));let r=new is(t,Eh("#ffd676"));r.frustumCulled=!1;let o=null;return r.to=a=>{o=a},r.tick=(a,l)=>{if(r.visible=!!o,!o)return;let c=0,h=o.slice(1).map((u,m)=>{let x=Math.hypot(u[0]-o[m][0],u[1]-o[m][1]);return c+=x,x}),f=Math.min(c,9);s.forEach((u,m)=>{u.t+=a*(2.6/Math.max(3,f)),u.t>1&&(u.t-=1,u.r=Math.random());let x=u.t*f+.5,g=0;for(;g<h.length-1&&x>h[g];)x-=h[g++];let d=o[g],p=o[g+1]||d,y=Jt(x/(h[g]||1)),_=Math.sin(l*1.7+u.o)*.16+(u.r-.5)*.35,v=p[0]-d[0],M=p[1]-d[1],S=Math.hypot(v,M)||1;e[m*3]=Nt(d[0],p[0],y)-M/S*_,e[m*3+2]=Nt(d[1],p[1],y)+v/S*_,e[m*3+1]=ht(e[m*3],e[m*3+2])+.18+Math.sin(u.t*3.14)*.28+u.r*.22,i[m]=Math.sin(u.t*3.14)*(.05+u.r*.05)}),t.attributes.position.needsUpdate=t.attributes.sz.needsUpdate=!0},r}var Eh=(n,t=1,e=!0)=>new Ve({transparent:!0,depthWrite:!1,blending:e?_i:vi,uniforms:{c:{value:new yt(n)},h:{value:768},k:{value:t}},vertexShader:"attribute float sz; uniform float h; varying float vA; void main(){ vec4 v=modelViewMatrix*vec4(position,1.); vA=step(.0001,sz); gl_Position=projectionMatrix*v; gl_PointSize=clamp(sz*h*projectionMatrix[1][1]*.5/-v.z,0.,90.); }",fragmentShader:"uniform vec3 c; uniform float k; varying float vA; void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,.05,d)*vA; gl_FragColor=vec4(c*1.3,a*k); }"});function g0(n=260,t=26,e=.035,i="#ffe2a8",s=.5){let r=new Ce,o=new Float32Array(n*3),a=new Float32Array(n);for(let c=0;c<n;c++)o[c*3]=Math.random()*t,o[c*3+1]=Math.random()*t*.5,o[c*3+2]=Math.random()*t,a[c]=e*(.4+Math.random());r.setAttribute("position",new Ie(o,3)),r.setAttribute("sz",new Ie(a,1));let l=new is(r,new Ve({transparent:!0,depthWrite:!1,blending:_i,uniforms:{time:bt.time,c:{value:new yt(i)},k:{value:s},B:{value:t},h:{value:768}},vertexShader:"attribute float sz; uniform float time,B,h; varying float a; void main(){ vec3 b=vec3(B,B*.5,B); vec3 p=position+vec3(time*.5+sin(time*.4+position.z)*.5,sin(time*.3+position.x*2.)*.4,cos(time*.25+position.x)*.5); p=mod(p-cameraPosition,b)-b*.5+cameraPosition; vec4 v=viewMatrix*vec4(p,1.); a=smoothstep(B*.5,B*.2,-v.z)*smoothstep(.4,1.6,-v.z)*step(.03,p.y); gl_Position=projectionMatrix*v; gl_PointSize=clamp(sz*h*projectionMatrix[1][1]*.5/-v.z,0.,14.); }",fragmentShader:"uniform vec3 c; uniform float k; varying float a; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(c,smoothstep(.5,.1,d)*a*k); }"}));return l.frustumCulled=!1,l}function x0(n=90){let t=new Ce,e=new Float32Array(n*3),i=new Float32Array(n),s=Array.from({length:n},()=>({l:0}));t.setAttribute("position",new Ie(e,3)),t.setAttribute("sz",new Ie(i,1));let r=new is(t,Eh("#e8c994",.32,!1));r.frustumCulled=!1;let o=0;return r.at=(a,l=8,c=1,h=.3)=>{for(let f=0;f<l;f++){let u=Math.random()*6.28,m=s[o=(o+1)%n];m.x=a.x,m.y=a.y+.05,m.z=a.z,m.vx=Math.cos(u)*c*(.4+Math.random()),m.vz=Math.sin(u)*c*(.4+Math.random()),m.vy=c*Math.random()*.7,m.l=m.L=.5+Math.random()*.6,m.s=h*(.6+Math.random())}},r.tick=a=>{s.forEach((l,c)=>{if(l.l>0){l.l-=a;let h=Math.exp(-3*a);l.vx*=h,l.vz*=h,l.vy*=h,l.x+=l.vx*a,l.y+=l.vy*a,l.z+=l.vz*a,e[c*3]=l.x,e[c*3+1]=l.y,e[c*3+2]=l.z;let f=l.l/l.L;i[c]=l.s*(1.5-f)*Math.min(1,f*2.2)}else i[c]=0}),t.attributes.position.needsUpdate=t.attributes.sz.needsUpdate=!0},r}var Wf=n=>new yt(n),{sin:Ln,cos:Mo,PI:wM,max:MT,min:M0,abs:y0,hypot:v0}=Math,_0=[[-84,"#ffcfb4","#7ba6d2","#ffc896",3.4,1.5,.3,1.12,.0036,.6,.55,1.3,0],[-54,"#e9efe6","#4c93d2","#ffedcb",4.2,1.25,.16,.98,.0011,.55,1,1,0],[38,"#fdeecd","#4785c2","#ffe6b6",4.7,1.45,.18,.93,.0021,.3,1,1,0],[105.6,"#ff9450","#4c4a86","#ff8242",3.3,1.25,.26,1.18,9e-4,.85,.2,1.7,0],[120,"#2c3a60","#0b1431","#8fa9e8",.95,.55,.16,1.42,.0016,.35,0,1,1]].map(n=>n.map(t=>typeof t=="string"?Wf(t):t)),Hf=k(-.52,.6,.42).normalize();function b0(){let n=new lh({fog:.001,shadow:40,hemi:["#b9cdf2","#dcae7c"]}),t={S:n,t:0,focus:k(),dir:k()},e=t.land=n0(n);t.nav=e.nav,t.boxes=e.boxes;let i=t.horse=c0();i.g.position.set(Wt.horse[0],ht(...Wt.horse),Wt.horse[1]),i.g.rotation.y=Ba,n.scene.add(i.g),i.g.updateMatrixWorld(!0),t.hp=(s,r,o)=>i.g.localToWorld(k(s,r,o));{let s=t.nav;for(let r of i.legs){let o=t.hp(r.position.x,0,r.position.z);s.circle(o.x,o.z,.55)}for(let r of i.wheels){let o=t.hp(r.position.x,0,r.position.z);s.box(o.x,o.z,.4,1.5,Ba)}t.boxes.push(...[-3,0,3].map(r=>{let o=t.hp(0,5,r);return new Qe(k(o.x-1.7,o.y-1.5,o.z-1.7),k(o.x+1.7,o.y+1.6,o.z+1.7))}))}i0(e),t.lamps=[0,1,2,3].map(()=>{let s=new ga("#ffc48e",0,28,.95);return s.position.set(0,-50,0),n.scene.add(s),s}),t.fires=[],t.fire=(s,r=1,o={})=>{let a=RM(r);a.g.position.copy(s),n.scene.add(a.g);let l={p:a.g.position,f:a,s:r,k:o.on===!1?0:1,want:o.on===!1?0:1,light:o.light??1,r:B(9),pri:o.pri||0,boost:o.boost||1,bare:!!o.bare,kill(){n.scene.remove(a.g),t.fires.splice(t.fires.indexOf(l),1)}};return t.fires.push(l),l},t.altar=t.fire(e.altarFire,.9,{light:.7}),t.beaconF=t.fire(e.beacon,1.5,{on:!1,light:.9});{let s=new Vt;s.ink("#f6f1e4").ball(.16,7,5,{sz:2.2,sy:.8}).ink("#f6f1e4").tri([-.1,0,.2],[-.1,0,-.18],[-1,.06,-.12]).tri([.1,0,-.18],[.1,0,.2],[1,.06,-.12]).ink("#4a4a50").tri([-.8,.05,0],[-.8,.05,-.16],[-1.25,.08,-.24]).tri([.8,.05,-.16],[.8,.05,0],[1.25,.08,-.24]).ink("#e2a33a").box(.05,.05,.14,{z:.4});let r=s.build(),o=9,a=new On(r,Pn,o);a.frustumCulled=!1,a.castShadow=!1,n.scene.add(a);let l=new De;n.on((c,h)=>{a.visible=t.t<3.6;for(let f=0;f<o;f++){let u=h*(.1+f*.008)+f*2.4,m=16+f*5;l.position.set(-46+Mo(u)*m+f%3*8,12+f*1.5+Ln(h*.4+f)*2,-10+Ln(u)*m*1.4+(f%4-1.5)*24),l.rotation.set(0,-u-wM+0,.35+Ln(h*.7+f)*.1);let x=Ln(h*6+f*2)*(Ln(h*.5+f)>.1?.55:.1);l.scale.set(1,1+x,1),l.updateMatrix(),a.setMatrixAt(f,l.matrix)}a.instanceMatrix.needsUpdate=!0})}return t.prints=PM(t,n),t.fleet=IM(t,n),t.mist=LM(n),n.lightFn=()=>SM(t,n),t.fx={goal:p0(),trail:m0(),puff:x0(140),motes:g0(200,26,.03)},n.scene.add(t.fx.goal,t.fx.trail,t.fx.puff,t.fx.motes),t.fx.trail.visible=!1,t.tick=(s,r)=>{for(let o of t.fires)o.k+=(o.want-o.k)*M0(1,s*2.4),o.f.tick(s,o.bare?0:o.k);AM(t,r)},t}var bT=k(),Ah=k(),Gf=k(),Ch=k();function SM(n,t){let e=Jt(n.t,0,4),i=M0(3,Math.floor(e)),s=e-i,r=_0[i],o=_0[i+1],a=i===3?Te(0,1,s):s,l=_=>Nt(r[_],o[_],a),c=(_,v)=>v.lerpColors(r[_],o[_],a),h=Wm(l(0),40,20),f=i===3?Te(.35,.8,s):0;n.night=l(12),bt.night.value=i===3?Te(.2,.95,s):0,bt.moonDir.value.copy(Hf),n.sun=h.clone(),f>.5?n.dir.copy(Hf):n.dir.copy(h),n.dir.y<.035&&(n.dir.y=.035,n.dir.normalize());let u=i===3?y0(f-.5)*2:1;bt.sunDir.value.copy(f>.5?Hf:h),t.dir.copy(n.dir),c(1,bt.sky0.value),c(2,bt.sky1.value),c(3,bt.sunCol.value),t.sun.color.copy(bt.sunCol.value),t.sun.intensity=l(4)*u*(n.sunK??1),t.hemi.intensity=l(5),t.fill.intensity=l(6),t.hemi.groundColor.copy(TM).lerp(EM,bt.night.value),rt.exposure=l(7)*(n.exK??1),t.scene.fog.density=l(8)*(n.fogK??1),t.scene.fog.color.copy(bt.sky0.value).lerp(bt.sky1.value,.12);let m=t.sky.material.uniforms;m.cloud.value=l(9),m.disc.value=i===3?l(10)*(1-Te(0,.3,s)):l(10),m.size.value=l(11),t.sunVisible=bt.night.value<.3,n.land.fleet0.visible=e>2.55&&e<3.6,rt.look.haze=e>1.2&&e<2.8?.7*(1-y0(e-2)/.8):0;let x=t.sun.target.position,g=t.sR*2/ka[rt.q].sh;Ch.copy(n.focus),Ah.set(0,1,0).cross(n.dir).normalize(),Gf.copy(n.dir).cross(Ah).normalize();let d=Math.round(Ch.dot(Ah)/g)*g,p=Math.round(Ch.dot(Gf)/g)*g,y=Ch.dot(n.dir);x.set(0,0,0).addScaledVector(Ah,d).addScaledVector(Gf,p).addScaledVector(n.dir,y),t.sun.position.copy(x).addScaledVector(n.dir,200)}var TM=Wf("#dcae7c"),EM=Wf("#3a4468");function AM(n,t){let e=n.lamps,i=n.fires.filter(s=>s.k>.02&&s.light).sort((s,r)=>s.p.distanceToSquared(t)-s.pri*900-(r.p.distanceToSquared(t)-r.pri*900));for(let s=0;s<e.length;s++){let r=i[s],o=e[s];if(!r){o.intensity=0;continue}let a=1+Ln(bt.time.value*11+r.r)*.06+Ln(bt.time.value*17.3+r.r*2)*.05;o.position.copy(r.p),o.position.y+=.5*r.s+.55,o.intensity=r.light*r.k*a*r.boost*Nt(4,9.5,bt.night.value)}}var CM=new Ve({transparent:!0,depthWrite:!1,side:en,blending:_i,uniforms:{time:bt.time,noise:bt.noise,night:bt.night},vertexShader:"attribute vec4 fd; varying vec2 u; varying float s,k; void main(){ u=uv; s=fd.x; k=fd.y; vec4 c=modelViewMatrix*vec4(0.,position.y,0.,1.); float w=length((modelMatrix*vec4(1.,0.,0.,0.)).xyz); c.x+=position.x*w; gl_Position=projectionMatrix*c; }",fragmentShader:"varying vec2 u; varying float s,k; uniform sampler2D noise; uniform float time,night; void main(){ vec2 p=u; float n=texture2D(noise,vec2(p.x*.55+s,p.y*.42-time*.85+s)).r*.6+texture2D(noise,vec2(p.x*1.4+s*2.,p.y*.9-time*1.5)).g*.4; float x=(p.x-.5)*2.+(n-.5)*1.15*p.y; float w=mix(.62,.05,pow(p.y,.8)); float a=smoothstep(w,w*.15,abs(x))*smoothstep(1.,.55,p.y+(n-.5)*.7)*smoothstep(.0,.10,p.y); vec3 c=mix(vec3(1.,.22,.03),vec3(1.,.72,.25),smoothstep(.2,.75,a)); c=mix(c,vec3(1.,.95,.75),smoothstep(.75,1.,a)*(1.-p.y)); gl_FragColor=vec4(c*a*k*mix(1.5,2.6,night),1.); }"});function RM(n){let t=new Ee,e=CM.clone();Object.assign(e.uniforms,{time:bt.time,noise:bt.noise,night:bt.night});let i=new Es(1.1,1.7,1,6).translate(0,.75,0),s=new Float32Array(i.attributes.position.count*4),r=B(7);for(let m=0;m<s.length;m+=4)s[m]=r,s[m+1]=1;i.setAttribute("fd",new Ie(s,4));let o=new me(i,e);o.renderOrder=6,t.add(o),t.scale.setScalar(n);let a=14,l=new Ce,c=new Float32Array(a*3),h=new Float32Array(a),f=Array.from({length:a},()=>({t:B(1),a:B(6),r:B(1)}));l.setAttribute("position",new Ie(c,3)),l.setAttribute("sz",new Ie(h,1));let u=new is(l,Eh("#ff9a3c"));return u.frustumCulled=!1,u.material.uniforms.h.value=700,t.add(u),{g:t,tick(m,x){if(t.visible=x>.01,!!t.visible){o.scale.setScalar(.35+.65*x);for(let g=1;g<s.length;g+=4)s[g]=x;i.attributes.fd.needsUpdate=!0,f.forEach((g,d)=>{g.t+=m*(.45+g.r*.4),g.t>1&&(g.t=0,g.a=Math.random()*6),c[d*3]=Ln(g.a+g.t*3)*(.12+g.t*.4),c[d*3+1]=.3+g.t*2.6,c[d*3+2]=Mo(g.a+g.t*2)*(.12+g.t*.4),h[d]=(1-g.t)*.045*x*(rt.H/700)*n}),l.attributes.position.needsUpdate=l.attributes.sz.needsUpdate=!0}}}}function PM(n,t){In(31);let e=new Vt;e.ink("#7d5a38",0,{vary:.05});for(let[p,y,_]of[[.05,.055,1],[-.03,.048,.9],[-.1,.045,1]]){let M=S=>[Mo(S/9*6.283)*y*_,.004,p-Ln(S/9*6.283)*y*1.25];for(let S=0;S<9;S++)e.tri([0,.004,p],M(S),M(S+1),[[0,1,0],[0,1,0],[0,1,0]])}let i=e.build(),s=Rn,r=new De,o=k(),a=k(0,1,0),l=new xn,c=p=>{let y=new On(i,s,p.length);return y.castShadow=!1,y.receiveShadow=!0,p.forEach(([_,v,M,S=1],R)=>{o.set(ht(_-.3,v)-ht(_+.3,v),2*.3,ht(_,v-.3)-ht(_,v+.3)).normalize(),r.position.set(_,ht(_,v)+.022,v),r.quaternion.setFromUnitVectors(a,o).multiply(l.setFromAxisAngle(a,M)),r.scale.setScalar(1.7*S),r.updateMatrix(),y.setMatrixAt(R,r.matrix)}),y.computeBoundingSphere(),y.renderOrder=1,t.scene.add(y),y},h=n.hp(1,0,.35),f=n.track=[[-27,33],[-20.5,25.5-9],[-15.5,9.6],[h.x-1.2,h.z+1.2]].map(p=>[...p]),u=[];for(let p=0;p<5;p++){let y=(p-2)*.62,_=f.map(([M,S],R)=>[M+y*(R===3?.35:1)+B(-.3,.3),S+y*.5*(R===3?.35:1)+B(-.3,.3)]),v=0;for(let M=0;M<3;M++){let[S,R]=_[M],[C,b]=_[M+1],T=v0(C-S,b-R),I=Math.round(T/.72),N=Math.atan2(C-S,b-R);for(let O=0;O<I;O++){let H=O/I,J=++v%2?1:-1;u.push([S+(C-S)*H+Mo(N)*.13*J+B(-.04,.04),R+(b-R)*H-Ln(N)*.13*J+B(-.04,.04),N+B(-.12,.12),B(.9,1.1)])}}}let m=[];for(let p=0;p<900;p++){let y=B(6.283),_=1.5+Math.sqrt(B())*14,v=Wt.horse[0]+Mo(y)*_*1.2,M=Wt.horse[1]+Ln(y)*_;ht(v,M)<.3||m.push([v,M,B(6.283),B(.7,1.1)])}let x=c(u),g=c(m);g.visible=!1;let d=null;return{set(p){g.visible=p,x.visible=!p,d&&(d.visible=!1)},A:x,B:g,away(p,y,_=4){if(x.visible=g.visible=!1,d){d.visible=!0;return}In(77);let v=[];for(let M=0;M<_;M++){let S=(M-(_-1)/2)*.8,R=v0(y[0]-p[0],y[1]-p[1]),C=Math.round(R/.85),b=Math.atan2(y[0]-p[0],y[1]-p[1]);for(let T=0;T<C;T++){let I=T/C,N=T%2?1:-1,O=Ln(I*5+M)*.5+S;v.push([p[0]+(y[0]-p[0])*I+Mo(b)*(O+.13*N),p[1]+(y[1]-p[1])*I-Ln(b)*(O+.13*N),b+B(-.14,.14),B(.9,1.1)])}}d=c(v)}}}function IM(n,t){let e=new Vt;Of(e);let i=e.build(),s=9,r=new On(i,Pn,s);r.castShadow=!0,r.frustumCulled=!1,r.visible=!1,t.scene.add(r);let o=new De;return{m:r,set(a,l=bt.time.value){r.visible=a>0;let c=n.land.isle;for(let h=0;h<s;h++){let f=-28+h*8.6+h%2*2,u=Mr(f)-5-h%3*7,m=Jt(a*1.25-h%3*.1),x=Nt(u-190-h*9,u,m),g=Nt(f-95,f,m),d=Ln(l*1.1+h)*.12-.1;o.position.set(x,d,g),o.rotation.set(Ln(l*.9+h)*.02,Math.atan2(190,95)+(m>.95,0),Ln(l*.8+h*2)*.04),o.scale.setScalar(1.25),o.updateMatrix(),r.setMatrixAt(h,o.matrix)}r.instanceMatrix.needsUpdate=!0}}}function LM(n){let e=new Es(1,1),i=new Ve({transparent:!0,depthWrite:!1,uniforms:{noise:bt.noise,time:bt.time,c:bt.sky0,k:{value:1}},vertexShader:"varying vec2 u; varying float id; void main(){ u=uv; vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.); vec2 s=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz)); id=instanceMatrix[3].z; c.xy+=position.xy*s; gl_Position=projectionMatrix*c; }",fragmentShader:"varying vec2 u; varying float id; uniform sampler2D noise; uniform float time,k; uniform vec3 c; void main(){ vec2 p=u-.5; float n=texture2D(noise,u*vec2(.55,.22)+vec2(time*.006+id,id*.37)).r; float a=smoothstep(.5,.08,length(p*vec2(1.,1.)))*smoothstep(.35,.75,n); gl_FragColor=vec4(c*1.12,a*k*.62); }"}),s=new On(e,i,26);s.frustumCulled=!1,s.renderOrder=7;let r=new De;for(let o=0;o<26;o++)r.position.set(-70-B(260),B(1,5),-220+B(380)),r.scale.set(B(70,150),B(9,20),1),r.updateMatrix(),s.setMatrixAt(o,r.matrix);return n.scene.add(s),{set(o){s.visible=o>.01,i.uniforms.k.value=o}}}var hs=window.TROY,Dn=hs.ui,Sr=RPG.Sound,tt=n=>document.querySelector(n);var St=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Mn=(n,t)=>String(n??"").replace(/\{(\w+)\}/g,(e,i)=>t&&i in t?t[i]:e),Xt=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!=null&&(i.innerHTML=e),i},kn=(n,t=!0)=>{tt(n).hidden=!t},Xf=()=>matchMedia("(pointer: coarse)").matches||innerWidth<760,Lh={see:'<svg viewBox="0 0 24 24"><path d="M2 12c4-7 16-7 20 0-4 7-16 7-20 0z"/><circle cx="12" cy="12" r="3.4"/><circle cx="12" cy="12" r=".8"/></svg>',hear:'<svg viewBox="0 0 24 24"><path d="M7 10c0-8 11-8 11-.5 0 5-5 4.5-5 8.5 0 3.5-4.5 4-5.5 1M10 10.500c0-4 5-4 5-.5 0 2.500-2.500 2-3 4.500"/></svg>',guess:'<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 1 9 9M20 16a9 9 0 0 1-5 4.500M11 21a9 9 0 0 1-6-3.500M3 13a9 9 0 0 1 3-7.500"/><path d="M9.500 9.500c0-3.500 5.500-3.500 5.500 0 0 2.200-2.700 2.200-2.700 4.500M12.300 17v.2"/></svg>'},DM=()=>[Art.PAL.dawn,Art.PAL.morning,Art.PAL.noon,Art.PAL.dusk],kM={patrol:[0,-25,250],clank:[10,-45,230],feel:[-8,-24,262],prints:[0,0,240],printsHear:[0,-5,240],sinonword:[10,-25,230],liar:[10,-20,230],tremble:[10,-50,220],oracle:[0,-15,250],waterHear:[0,-10,240],lookout:[5,-5,230],echo:[0,-30,230],hot:[0,-10,230],cold:[0,0,220],water:[0,8,230],ladder:[0,30,220],masts:[0,-4,230],ankles:[0,4,220]};function So(n,t=300,e=200,i=1){let s=Xt("canvas");s.width=t,s.height=e;let r=s.getContext("2d"),o=DM()[Jt(i,0,3)];Art.use(r,o),r.fillStyle=o.bg,r.fillRect(0,0,t,e),r.translate(t/2,e/2);let a=kM[n],l=a?Math.max(t/a[2],e/220):n.startsWith("m_")?t/200:Math.max(t,e)/200;return r.scale(l,l),a&&r.translate(-a[0],-a[1]),Scenes.art[n]?.(1.3),s.setAttribute("aria-hidden","true"),s}var Wa=n=>{let t=hs.seals[n].name,e=[...t].reduce((i,s)=>i+(s>"~"?1:.66),0);return`<i style="font-size:${Math.min(1,2.1/e).toFixed(2)}em">${St(t)}</i>`};function Ga(n,t="div"){let e=hs.cards[n.id],i=Xt(t,"sherd");return i.dataset.id=n.id,i.append(So(n.id,300,170,n.slot)),i.append(Xt("b","",St(e.fact))),n.stamp&&i.append(Xt("span","mark",Wa(n.stamp))),i}var Tr=null,Va=null,Ha=null,fi=[],bo=[],wo=[],Rh=[],Ph=k(),G={lift:0,init(n){G.api=n,tt("#say").onclick=t=>{t.target.closest("button")||G.press()},tt("#act").onclick=()=>Ha?.(),tt("#b-clue").onclick=()=>G.book(),tt("#book").onclick=t=>{(t.target.id==="book"||t.target.closest(".x"))&&G.book(!1)},tt("#b-clue span").textContent=Dn.clues,tt("#sun svg").innerHTML=UM(),NM(),addEventListener("resize",()=>G.measure())},clear(){for(let n of["#say","#act","#tip","#stamp","#meter","#end","#cmp","#sheet","#book","#sun","#b-clue","#skip","#big","#stick","#hold"])kn(n,!1);Tr=null,Ha=null,fi=[],Va?.skip?.(),Va=null,G.tags(null),G.pins(null),G.barks(null),tt("#toasts").innerHTML="",document.body.classList.remove("cine"),G.lift=0},busy:()=>!tt("#say").hidden||!tt("#stamp").hidden||!tt("#book").hidden,press(){if(Va?.busy)return Va.skip(),!0;if(Tr){let n=Tr;return Tr=null,tt("#say").classList.remove("ready"),n(),!0}return Ha&&!tt("#act").hidden?(Ha(),!0):!1},async line(n,t,e=26){let i=tt("#say");i.hidden=!1,i.classList.remove("ready","pick"),i.dataset.who=n||"",tt("#who").textContent=n?hs.cast[n]||n:"",tt("#who").hidden=!n,tt("#opts").innerHTML="",tt("#text").dataset.full=t,G.measure(t),await new Promise(s=>{Va=RPG.type(tt("#text"),t,s,G.fast?0:e)})},more(){return new Promise(n=>{tt("#say").classList.add("ready"),Tr=()=>{Sr.play("page"),n()}})},quiet(){kn("#say",!1),G.measure()},measure(n){let t=tt("#say");if(t.hidden){G.lift=0;return}if(n!=null){let i=tt("#text"),s=i.textContent;i.style.minHeight="",i.textContent=n,i.style.minHeight=i.offsetHeight+"px",i.textContent=s}let e=innerHeight-t.getBoundingClientRect().top;G.lift=Jt(e*.42,0,innerHeight*.26)},choose(n){return new Promise(t=>{let e=tt("#say"),i=tt("#opts");e.hidden=!1,e.classList.remove("ready"),e.classList.add("pick"),Tr=null,i.className="",i.innerHTML="";let s=o=>{fi=[],G.pins(null),i.innerHTML="",e.classList.remove("pick"),Sr.play("pick"),t(o)},r=n.map((o,a)=>{let l=Xt("button","ch"+(o.free?" free":""),`<i>${[...Dn.numbers][a]}</i><span>${St(o.text)}${o.note?`<small>${St(o.note)}</small>`:""}</span>`);return l.disabled=!!o.off,l.onclick=()=>s(a),l});n.length>(innerHeight<520?2:3)&&innerWidth>(innerHeight<520?600:900)&&(i.className="two"),i.append(...r),fi=r,G.pins(n.map((o,a)=>o.pos&&{pos:o.pos,text:[...Dn.numbers][a],cls:"num",f:()=>s(a)}).filter(Boolean)),G.measure()})},key(n){let t="123456789".indexOf(n);return t>=0&&fi[t]&&!fi[t].disabled?(fi[t].click(),!0):!1},setKeys(n){fi=n},tip(n){kn("#tip",!!n),n&&(tt("#tip").textContent=n)},act(n,t){if(Ha=t||null,kn("#act",!!n),n){let e=`${St(n)}<kbd>${St(Dn.key)}</kbd>`;tt("#act")._h!==e&&(tt("#act").innerHTML=tt("#act")._h=e)}},skip(n,t){let e=tt("#skip");clearTimeout(e._t),kn("#skip",!1),n&&(e.textContent=n,e.onclick=()=>{kn("#skip",!1),t()},e._t=setTimeout(()=>kn("#skip",!0),5e3))},big(n){let t=tt("#big");t.hidden=!n,n&&(t.textContent=n,t.style.animation="none",t.offsetWidth,t.style.animation="")},ring(n){let t=tt("#hold");t.hidden=n==null,n!=null&&t.style.setProperty("--k",n)},toast(n,t,e=""){let i=Xt("div","toast "+e,St(n));tt("#toasts").append(i);let s={e:i,pos:t,t:0};return Ih.push(s),s},sun(n,t=!0){if(kn("#sun",t),!t)return;let e=Jt(n,0,3);tt("#s-t").textContent=hs.slots[Math.min(3,Math.round(e))],tt("#s-l").textContent=Dn.left[Math.min(3,Math.round(e))];let i=Math.PI*(1-(.06+e/3*.88));tt("#sun .disc").setAttribute("transform",`translate(${60+Math.cos(i)*46},${56-Math.sin(i)*40})`),[...document.querySelectorAll("#sun .tk")].forEach((s,r)=>s.classList.toggle("on",r<e+.5))},clues(n,t=!0){kn("#b-clue",t&&n.cards.length>0),tt("#b-clue b").textContent=n.cards.length,G.S=n},pop(){let n=tt("#b-clue");n.classList.remove("pop"),n.offsetWidth,n.classList.add("pop")},tags(n){if(bo.forEach(t=>t.e.remove()),bo=[],!!n)for(let t of n){let e=Xt("button","tag"+(t.done?" done":""));e.append(So(t.art,120,120,G.S?.slot??1)),e.append(Xt("span","",`<b>${St(t.name)}</b><small></small>`)),e.dataset.p=t.id,e.setAttribute("aria-label",Mn(Dn.goto,{name:t.name})),e.onclick=()=>t.f(t.id),tt("#tags").append(e),bo.push({...t,e,sm:e.querySelector("small")})}},pins(n){if(wo.forEach(t=>t.e.remove()),wo=[],!!n){for(let t of n){let e=Xt("button","pin "+(t.cls||""),`<b>${St(t.text)}</b>`);t.id&&(e.dataset.id=t.id),e.onclick=i=>{i.stopPropagation(),t.f(t,e)},tt("#tags").append(e),wo.push({...t,e})}return wo}},barks(n){if(Rh.forEach(t=>t.e.remove()),Rh=[],n)for(let t of n){let e=Xt("div","bark",`<b>${St(t.name)}</b>${St(t.text)}`);tt("#tags").append(e),Rh.push({...t,e,k:0})}},tick(n){let t=innerWidth,e=innerHeight,i=rt.cam,s=G.api.me(),r=t<760,o=tt("#say").hidden&&tt("#book").hidden&&tt("#stamp").hidden;if(tt("#tags").classList.toggle("off",!o&&!wo.length),bo.length){let c=tt("#stick"),h=c.hidden?1e9:c.getBoundingClientRect().top-8,f=c.hidden?0:c.getBoundingClientRect().right+8,u=[],m=tt("#tip").hidden?0:tt("#tip").getBoundingClientRect().bottom+6;for(let x of[...bo].sort((g,d)=>g.pos.distanceToSquared(s)-d.pos.distanceToSquared(s))){Ph.copy(x.pos);let g=Math.hypot(x.pos.x-s.x,x.pos.z-s.z),d=w0.copy(x.pos).applyMatrix4(i.matrixWorldInverse),p=xh(Ph),y=p.x,_=p.y,v=x.e.offsetWidth/2+8,M=x.e.offsetHeight/2;d.z>-1&&(y=d.x>0?t*2:-t,_=e*.42);let S=y<v?-1:y>t-v?1:0;y=Jt(y,v,t-v),_=Jt(_,Math.max(r?150:130,y+v>t*.25&&y-v<t*.75?m+M:0),Math.min(e*(r?.58:.66),y-v<f?Math.max(h-M,150):1e9));{let R=_,C=Math.max(r?140:96,y+v>t*.25&&y-v<t*.75?m+M:0),b=T=>u.some(I=>Math.abs(I.x-y)<I.hw+v&&Math.abs(I.y-T)<I.hh+M+5);for(let T=1;T<60&&b(_);T++){let I=R+(T%2?-1:1)*Math.ceil(T/2)*7;I>=C&&I<=(y-v<f?h-M:e*.8)&&(_=I)}}u.push(x.box={x:y,y:_,hw:v,hh:M}),x.e.dataset.side=S||"",x.sm.textContent=Mn(Dn.meter,{n:Math.max(1,Math.round(g))}),x.e.classList.toggle("near",g<14),x.e.style.transform=`translate(-50%,-50%) translate(${y.toFixed(1)}px,${_.toFixed(1)}px)`}}let a=(c,h=0,f)=>{let u=xh(Ph.copy(typeof c.pos=="function"?c.pos():c.pos)),m=w0.copy(Ph).applyMatrix4(i.matrixWorldInverse),x=m.z<-.2&&u.x>-40&&u.x<t+40;if(c.e.style.visibility=x?"visible":"hidden",x){let g=c.e.offsetWidth/2+6,d=c.e.offsetHeight/2,p=Jt(u.x,g,t-g),y=Jt(u.y+h,70,e-40);if(f){y-=d;for(let _ of f)Math.abs(_.x-p)<_.hw+g&&Math.abs(_.y-y)<_.hh+d+4&&(y=_.y+_.hh+d+8)}c.e.style.transform=`translate(-50%,-50%) translate(${p.toFixed(1)}px,${y.toFixed(1)}px)`}};for(let c of wo)a(c);let l=bo.map(c=>c.box).filter(Boolean);for(let c of Rh){let h=typeof c.pos=="function"?c.pos():c.pos,f=Math.hypot(h.x-s.x,h.z-s.z),u=o&&c.on()&&f<7.5;c.e.classList.toggle("on",u),u&&a(c,0,l)}for(let c of[...Ih])c.t+=n,c.t>1.7?(c.e.remove(),Ih.splice(Ih.indexOf(c),1)):a(c,-c.t*26)},seals(n,t,e){return new Promise(i=>{n.innerHTML="";let s=["see","hear","guess"].map((r,o)=>{let a=Xt("button","seal",`<i>${Lh[r]}</i><span><b>${St(hs.seals[r].name)}</b>${St(t?t[r]:hs.seals[r].full)}</span>`);return a.dataset.k=r,a.onclick=()=>{s.forEach(l=>l.disabled=!0),fi=[],i(r)},a});if(n.append(...s),e){let r=Xt("button","skip",St(e));r.onclick=()=>{fi=[],i(null)},n.append(r)}fi=s})},async stamp(n,t){G.quiet(),kn("#stamp");let e=Ga(n);e.classList.add("big"),tt("#ssherd").replaceChildren(e),tt("#sctx").textContent=t,tt("#sask").textContent=hs.lines.askStamp,Sr.play("stone");let i=await G.seals(tt("#seals"));return n.stamp=i,e.append(Xt("span","mark in",Wa(i))),Sr.play("stamp"),await G.api.wait(.95),kn("#stamp",!1),i},book(n=tt("#book").hidden){let t=tt("#book");if(!n){kn("#book",!1);return}let e=G.S;if(!e?.cards.length)return;let i=tt("#book .in");i.innerHTML=`<button class="x" aria-label="${St(Dn.close)}">×</button><h2>${St(Dn.book)}</h2><p>${St(Dn.bookNote)}</p>`;let s=Xt("div","grid");e.cards.forEach(r=>{let o=Xt("div","it");o.append(Ga({...r,stamp:null}));let a=Xt("div","mini");for(let l of["see","hear","guess"]){let c=Xt("button",r.stamp===l?"on":"",`${Lh[l]}<span>${St(hs.seals[l].name)}</span>`);c.disabled=!!e.locked,c.onclick=()=>{r.stamp=l,Sr.play("stamp"),[...a.children].forEach(h=>h.classList.toggle("on",h===c))},a.append(c)}o.append(a),s.append(o)}),i.append(s),kn("#book"),Sr.play("page"),i.querySelector(".x").focus()},meter(n,t,e){kn("#meter");let i=tt("#meter");i.children.length||(i.innerHTML=`<div class="l"><span>${St(Dn.sideOpen)}</span><b></b></div><div class="bar"></div><div class="r"><b></b><span>${St(Dn.sideWait)}</span></div><div class="tr" title="${St(Dn.trust)}"><small>${St(Dn.trust)}</small><i></i><i></i><i></i><i></i></div>`);let s=i.querySelector(".bar");s.children.length!==t&&(s.innerHTML="<i></i>".repeat(t)),[...s.children].forEach((r,o)=>r.classList.toggle("r",o>=t-n)),i.querySelector(".l b").textContent=Mn(Dn.people,{n:t-n}),i.querySelector(".r b").textContent=Mn(Dn.people,{n}),i.querySelectorAll(".tr i").forEach((r,o)=>r.classList.toggle("on",o<e))},ask(n){let t=tt("#say"),e=tt("#opts");return t.hidden=!1,t.classList.remove("ready"),t.classList.add("pick"),Tr=null,e.className="ask",e.innerHTML=`<p class="q">${St(n)}</p><div class="row"></div>`,e.lastElementChild},askSeal(n,t,e){let i=G.ask(n);i.classList.add("sl");let s=G.seals(i,t,e);return G.measure(),s.then(r=>(tt("#opts").innerHTML="",tt("#say").classList.remove("pick"),r))},askCard(n,t,e){let i=G.ask(n);return i.classList.add("cd"),new Promise(s=>{let r=l=>{fi=[],tt("#opts").innerHTML="",tt("#say").classList.remove("pick"),s(l)},o=t.map(l=>{let c=Ga(l,"button");return c.onclick=()=>{Sr.play("whoosh"),r(l)},c});i.append(...o);let a=Xt("button","skip",St(e));a.onclick=()=>r(null),i.append(a),fi=o,G.measure()})},show:kn,stick(n){kn("#stick",n&&Xf()),n||(ne.axis.x=ne.axis.y=0)}},Ih=[],w0=k(),UM=()=>{let n='<path d="M14 56 A46 40 0 0 1 106 56" class="arc"/>';for(let e=0;e<4;e++){let i=Math.PI*(1-(.06+e/3*.88));n+=`<circle class="tk" cx="${(60+Math.cos(i)*46).toFixed(1)}" cy="${(56-Math.sin(i)*40).toFixed(1)}" r="4.500"/>`}let t="";for(let e=0;e<12;e++)t+=`<path d="M-2.200 -10.500h4.400l-2.200 -6z" transform="rotate(${e*30})"/>`;return n+`<path d="M4 57h112" class="gnd"/><g class="disc">${t}<circle r="9"/></g>`};function NM(){let n=tt("#stick"),t=n.firstElementChild,e=null,i=r=>{let o=n.getBoundingClientRect(),a=o.width/2,l=(r.clientX-o.left-a)/a,c=(r.clientY-o.top-a)/a,h=Math.hypot(l,c);h>1&&(l/=h,c/=h),ne.axis.x=l,ne.axis.y=-c,t.style.transform=`translate(${l*a*.55}px,${c*a*.55}px)`};n.addEventListener("pointerdown",r=>{e=r.pointerId,n.setPointerCapture(e),i(r),r.preventDefault()}),n.addEventListener("pointermove",r=>{r.pointerId===e&&i(r)});let s=r=>{r.pointerId===e&&(e=null,ne.axis.x=ne.axis.y=0,t.style.transform="")};n.addEventListener("pointerup",s),n.addEventListener("pointercancel",s)}var Qt=window.TROY,ot=RPG.Sound,w={t:0,waits:[],W:null,rig:null,me:null,walkOn:!1,path:null,arrive:null,tgt:null,people:new Set,foc:null,S:null,fast:0,hud:0,dyn:null,torches:new Set},nn=n=>new Promise(t=>w.waits.push({f:n,r:t})),be=n=>{let t=0;return nn(e=>(t+=e)>=n)},Ti=(n,t,e=xo)=>{let i=0;return t(e(0)),nn(s=>(i=Math.min(1,i+s/Math.max(.001,n)),t(e(i)),i>=1))},qf=0,Dh=0,Yf=2,he=(n,t=.5)=>(qf=n,Yf=1/t,nn(()=>Math.abs(Dh-qf)<.01));var kh=(n,t,e,i)=>{let s=t-n.yaw;s=Math.atan2(Math.sin(s),Math.cos(s)),n.yaw+=s*Math.min(1,i*e)},FM=(n,t)=>t+Math.round((n-t)/6.28319)*6.28319,Xa=(n,t)=>{w.rig.yaw=FM(w.rig.yaw,Math.atan2(w.me.x-n,w.me.z-t))};function Zf(n,t,e){let i=w.me,s=w.W.nav.path(i.x,i.z,n,t);if(s){w.path=s,w.arrive=e||null;let r=0,o=[i.x,i.z];for(let a of s)r+=Math.hypot(a[0]-o[0],a[1]-o[1]),o=a;w.pathL=r}return!!s}var us=new me(new As(.22,.3,32).rotateX(-Math.PI/2),new ns({color:"#fff0c0",transparent:!0,depthWrite:!1,depthTest:!1}));us.visible=!1;var $f=0,S0={orbit(n){w.rig.yaw-=n.dx*.0052,w.rig.pitch=Jt(w.rig.pitch+n.dy*.0042,-.1,1.2),w.lastOrbit=w.t},wheel(n){w.rig.dist=Jt(w.rig.dist*(n>0?1.1:.9),3.6,11)},tap(){if(G.busy())return;let n=qm(ht,150,k());if(n&&Zf(n.x,n.z)){let t=w.path.at(-1);us.position.set(t[0],ht(t[0],t[1])+.08,t[1]),us.visible=!0,$f=0,ot.play("step")}}};function Os(n=!0,t=1.1){n&&!w.walkOn&&(w.me.shield.scale.setScalar(1),mh(S0),w.rig.follow(()=>T0.set(w.me.x,w.me.y,w.me.z),t),w.me.act="idle",w.me.g.visible=!0,w.foc=null),!n&&w.walkOn&&(gh(S0),w.path=null,w.me.sp=0,us.visible=!1),w.walkOn=n,G.stick(n),n||Er()}var T0=k();function Er(n,t,e=1){let i=w.W.fx;if(n==null){i.goal.visible=!1,w.tgt=null,i.trail.to(null);return}i.goal.position.set(n,ht(n,t)+.06,t),i.goal.scale.set(e,1,e),i.goal.visible=!0,w.tgt={x:n,z:t,t:0}}function Ar(n,t,e=0){let i=w.me;i.place(n,t,e,ht(n,t)),i.to=null,i.face=null,w.path=null,i.g.visible=!0}function zM(n){let t=w.me;if(t.to)return;let e=0,i=0,s=0,r=w.W.nav;if(w.walkOn){let o=(Ds("d","ArrowRight")?1:0)-(Ds("a","ArrowLeft")?1:0)+ne.axis.x,a=(Ds("w","ArrowUp")?1:0)-(Ds("s","ArrowDown")?1:0)+ne.axis.y,l=w.rig.yaw,c=Math.hypot(o,a);if(c>.12){w.path=null;let h=Math.max(1,c);e=(o*Math.cos(l)-a*Math.sin(l))/h,i=(-o*Math.sin(l)-a*Math.cos(l))/h,s=6.4,Math.abs(o)>.3&&w.t-(w.lastOrbit||-9)>1&&(w.rig.yaw-=o*n*.55)}else if(w.path?.length){let[h,f]=w.path[0],u=h-t.x,m=f-t.z,x=Math.hypot(u,m),g=w.path.length===1;if(x<(g?.16:.5)){if(w.path.shift(),!w.path.length){let d=w.arrive;w.arrive=null,d?.()}}else if(e=u/x,i=m/x,s=g?Math.min(7,x*7+.8):7,w.pathL>26&&(s*=1.3),w.t-(w.lastOrbit||-9)>1.2&&x>.8){let d=Math.atan2(-e,-i)-w.rig.yaw;d=Math.atan2(Math.sin(d),Math.cos(d)),Math.abs(d)<2.6&&(w.rig.yaw+=Jt(d,-1,1)*n*1.15)}}}if(s){let o=Math.hypot(e,i)*s,a=t.x+e*s*n,l=t.z+i*s*n,c=t.x,h=t.z;w.path?.length?(t.x=a,t.z=l):[t.x,t.z]=r.slide(t.x,t.z,a,l),kh(t,Math.atan2(e,i),11,n),s=o,w.moved=(w.moved||0)+Math.hypot(t.x-c,t.z-h)}else t.face!=null&&kh(t,t.face,8,n);if(t.sp=s,us.visible){$f+=n;let o=$f/.55;us.scale.setScalar(1+o),us.material.opacity=1-o,o>1&&(us.visible=!1)}}var Bi=(n,t,e,i={})=>new Promise(s=>{n.to={x:t,z:e,sp:i.sp||2.4,face:i.face,act:i.act,r:s}});function OM(n,t){if(n.to){let i=n.to,s=i.x-n.x,r=i.z-n.z,o=Math.hypot(s,r);o<.1?(n.to=null,n.sp=0,i.face!=null&&(n.face=i.face),i.act&&(n.act=i.act),i.r?.()):(n.sp=Math.min(i.sp,o*6+.5),n.x+=s/o*n.sp*t,n.z+=r/o*n.sp*t,kh(n,Math.atan2(s,r),9,t))}else n!==w.me&&n.face!=null&&kh(n,n.face,6,t);let e=Math.sin(n.ph);n.tick(t),n===w.me&&n.sp>.5&&e*Math.sin(n.ph)<0&&(ot.play("step"),w.W.fx.puff.at(k(n.x,n.y,n.z),2,.35,.15)),n.fixY||(n.y=bi(n.y,ht(n.x,n.z),16,t)),n.g.position.set(n.x,n.y,n.z),n.g.rotation.y=n.yaw}function qa(n){w.t+=n,bt.time.value+=n;let t=w.W;for(let o of[...w.waits])if(w.waits.includes(o)&&o.f(n)){let a=w.waits.indexOf(o);a>=0&&w.waits.splice(a,1),o.r()}zM(n);for(let o of w.people)o.g.visible&&OM(o,n);w.loop?.(n);for(let o of w.torches)o();t.focus.copy(w.foc||T0.set(w.me.x,w.me.y,w.me.z)),t.S.light(),t.S.update(n,bt.time.value);let e=t.fx;if(e.goal.tick(w.t),e.puff.tick(n),w.tgt&&w.walkOn&&(w.tgt.t-=n,w.tgt.t<0)){w.tgt.t=.7;let o=w.me,a=Math.hypot(o.x-w.tgt.x,o.z-w.tgt.z),l=a>2.4&&t.nav.path(o.x,o.z,w.tgt.x,w.tgt.z);e.trail.to(l?[[o.x,o.z],...l]:null)}e.trail.tick(n,w.t);let i=rt.cam,s=innerWidth,r=innerHeight;w.lift=bi(w.lift||0,G.lift||0,5,n),i.view={enabled:!0,fullWidth:s,fullHeight:r,offsetX:0,offsetY:w.lift,width:s,height:r},w.rig.tick(n),t.tick(n,i.position),Dh+=Jt(qf-Dh,-n*Yf,n*Yf),rt.look.fade=Dh;for(let o of[e.trail,e.puff,e.motes])o.material.uniforms.h.value=rt.H;w.hide||Hm(t.S),rt.mute||G.tick(n)}function E0(n,t,e){w.W=n,w.rig=t,w.me=e,n.S.scene.add(us),t.floor=ht,t.boxes=n.boxes}function To(){w.waits.length=0,ne.stack.length=0,ne.axis.x=ne.axis.y=0,w.walkOn=!1,w.path=w.arrive=null,w.loop=null,w.rig.done=null,w.foc=null,w.moved=0,Er(),w.dyn&&(w.W.S.scene.remove(w.dyn),w.dyn.traverse(n=>{n.geometry?.dispose()})),w.dyn=new Ee,w.W.S.scene.add(w.dyn),rt.look.vig=.24,rt.look.warm=0,ot.duck(1)}var hn=n=>(w.dyn.add(n),n);var Un=n=>{let t=new Vt;return n(t),t},ie=Math.sin,Bn=Math.cos,Bs=Math.PI,Ya=Bs*2,Vs="#c98d3a",Jf="#e0ab43",BM=["#b9805a","#a56c48","#c89268","#976040","#b27650"];function VM(n,t=.43,e="eye"){if(n.ink(Vs,W.metal).lathe([[t,0],[t*.97,.035],[t*.86,.05]],28).ink(e==="eye"?"#1d1613":"#8f2f22").lathe([[t*.87,.048],[t*.5,.1],[.001,.12]],28),e==="eye"){let i=(s,r,o,a,l)=>{let c=[];for(let h=0;h<=12;h++){let f=h/12*2-1;c.push([f*s,-r*(1-f*f)*.8])}for(let h=11;h>0;h--){let f=h/12*2-1;c.push([f*s,r*(1-f*f)])}n.ink(a,0,{glow:l||0}).at(0,o,0,0,-Bs/2).prism(c,.02).end()};i(t*.8,t*.42,.105,"#e9a55c",.05),i(t*.64,t*.3,.117,"#fbeecb",.12),n.ink("#1d1613").cyl(t*.235,t*.23,.02,20,{y:.122}).ink("#b23a26").cyl(t*.12,t*.11,.02,14,{y:.136})}else{n.ink("#f0dfb8");for(let i=0;i<8;i++)n.at(0,.075,0,i/8*Ya).tri([-.03,.03,0],[.03,.03,0],[0,0,t*.7]).end();n.ink(Vs,W.metal).cyl(.09,.05,.05,12,{y:.1})}return n}function Cr(n=2.2){return Un(t=>{t.ink("#8a5a30",W.wood).cyl(.017,.015,n,6,{y:-n*.42}).ink(Vs,W.metal).lathe([[.018,n*.58],[.045,n*.58+.07],[.028,n*.58+.2],[.001,n*.58+.32]],6).cyl(.004,.02,.12,6,{y:-n*.42-.1})})}function Uh(){return Un(n=>{n.ink("#6b4022",W.wood).cyl(.022,.034,.62,7,{y:-.22}).ink("#2a1a10").cyl(.05,.065,.16,8,{y:.36,bottom:!0}).ink(Vs,W.metal).cyl(.056,.056,.03,8,{y:.36})})}function HM(n,t,e=!0){if(n.ink(Vs,W.metal).ball(.142,14,8,{y:.115,z:-.008,sy:1.12,sz:1.12,from:.47}),n.lathe([[.15,.105],[.156,.125],[.15,.145]],16).box(.24,.13,.03,{y:-.03,z:-.125,tz:0}),e&&n.box(.022,.15,.08,{x:-.118,y:-.045,z:.035}).box(.022,.15,.08,{x:.118,y:-.045,z:.035}),t){n.ink("#e8d9b0").tube([[0,.27,.1],[0,.3,0],[0,.27,-.12],[0,.16,-.19]],.016,4);for(let i=0;i<13;i++){let s=-.75+i*.245;n.ink(i%2?t:new yt(t).multiplyScalar(.82),W.wood).at(0,.115+Bn(s)*.165,-ie(s)*.165-.008,0,-s).box(.045,.135,.062,{tz:-.008}).end()}}}function Kf(n={}){let t={skin:Je(BM),hair:"#2a1c15",robe:"#e9dcc0",trim:"#a23a28",sash:null,cape:null,long:!1,bald:!1,bare:!1,beard:null,helmet:null,armor:null,belt:"#7a4a28",s:1,lite:!1,hood:null,hat:null,crown:!1,wreath:!1,hairLong:!1,slim:1,child:!1,old:0,shieldBack:!1,greaves:!1,female:!1,...n},e={o:t},i=new Ee,s=new Ee;i.add(s),i.scale.setScalar(t.s);let r=.88,o=t.female?.9:1,a=[-1,1].map(y=>{let _=new Ee;_.position.set(.088*y,r,0);let v=new Ee;return v.position.set(0,-.41,.006),_.add(oe(Un(M=>M.ink(t.skin).tube([[0,.02,0],[0,-.2,.012],[0,-.41,.006]],t.long?[.055,.058,.052]:[.086,.075,.055],7)))),v.add(oe(Un(M=>{M.ink(t.skin).tube([[0,0,0],[0,-.13,-.008],[0,-.4,-.002]],[.056,.056,.036],7),t.greaves&&M.ink(Vs,W.metal).tube([[0,.04,.014],[0,-.13,.01],[0,-.36,.008]],[.06,.064,.044],8),M.ink("#6b4527").box(.092,.026,.25,{y:-.455,z:.045,b:.01}),M.ink(t.skin).box(.08,.05,.2,{y:-.43,z:.04,tx:.014,tz:.03}),M.ink("#6b4527").box(.09,.02,.03,{y:-.395,z:.06})}))),_.add(v),s.add(_),_.shin=v,_}),l=t.long?.1:.47,c=oe(Un(y=>{let _=t.long?[[.225*o,l],[.212*o,l+.16],[.2*o,.6],[.168*o,.9],[.15*o,.99]]:[[.232*o,l],[.212*o,l+.12],[.18*o,.78],[.156*o,.92],[.15*o,.99]];if(y.at(0,0,0,0,0,0,[1,1,.76]),t.armor){y.ink(t.robe,W.cloth).lathe(_.map(([v,M])=>[v*.94,M]),16,{flute:.06});for(let v=0;v<12;v++){let M=v/12*Ya;y.ink(v%2?"#6b3a22":"#7f4728").at(ie(M)*.185,.6,Bn(M)*.185,M,.1).box(.082,.32,.022).end(),y.ink(Vs,W.metal).at(ie(M)*.2,.61,Bn(M)*.2,M).box(.05,.03,.02).end()}}else y.ink(t.robe,W.cloth,{vary:.03}).lathe(_,18,{flute:.075}),y.ink(t.trim,W.cloth).lathe([[_[0][0]+.005,l-.004],[_[0][0]-.001,l+.045]],18,{flute:.075}).lathe([[_[0][0]-.002,l+.065],[_[0][0]-.004,l+.08]],18,{flute:.075});y.end()}),Pn);s.add(c);let h=new Ee;h.position.y=.94,s.add(h);let f=oe(Un(y=>{let _=t.bare?t.skin:t.robe,v=[[.15*o,-.02],[.158*o,.07],[.186*o,.22],[.2*o,.34],[.172*o,.44],[.075,.5]];if(y.at(0,0,0,0,0,0,[1.04,1,.7]).ink(_,t.bare?0:W.cloth).lathe(v,14,{smooth:!0}),t.armor&&y.ink(t.armor,W.metal).lathe([[.17,-.02],[.176,.07],[.2,.22],[.212,.33],[.186,.43],[.09,.47]],16,{smooth:!0}),y.end(),y.ink(t.belt,W.cloth).at(0,0,0,0,0,0,[1.04,1,.74]).lathe([[.163*o,-.03],[.166*o,0],[.163*o,.03]],14).end(),t.armor){y.ink(t.armor,W.metal);for(let M of[-1,1])y.ball(.085,9,5,{x:M*.205,y:.415,sy:.7,from:.4});y.ink("#a23a28").box(.24,.03,.02,{y:.3,z:.146})}t.sash&&(y.ink(t.sash,W.cloth,{vary:.04}).tube([[-.17,.47,.02],[-.06,.39,.145],[.1,.18,.155],[.2,0,.06],[.19,.02,-.09],[.02,.26,-.16],[-.14,.45,-.09],[-.17,.47,.02]],[.05,.062,.07,.066,.062,.068,.058,.05],7),y.quad([.21,.04,.11],[.25,-.46,.15],[.28,-.46,-.05],[.22,.04,-.05]).quad([.13,.02,.15],[.15,-.5,.18],[.25,-.46,.15],[.21,.04,.11])),y.ink(t.skin).cyl(.056,.052,.12,9,{y:.455}),t.female&&y.ink(t.skin).ball(.1,9,5,{y:.43,z:.03,sx:1.5,sy:.35,sz:.9})}),Pn);if(h.add(f),t.cape){let y=oe(Un(_=>{let S=t.capeLen||1.02,R=(C,b)=>{let T=C/7*2-1,I=b/6;return[T*(.19+I*.13),.46-I*S,-.1-I*.16-(1-T*T)*(.05+I*.05)+ie(C*2.1)*.018*I]};for(let C=0;C<7;C++)for(let b=0;b<6;b++){_.ink(b===5?t.trim:t.cape,W.cloth,{vary:.03});let T=(I,N)=>(N/6)**2*.06;_.quad(R(C,b+1),R(C+1,b+1),R(C+1,b),R(C,b),null,[T(C,b+1),T(C+1,b+1),T(C+1,b),T(C,b)])}_.ink(t.cape,W.cloth).tube([[-.19,.455,-.09],[-.17,.47,.07],[0,.435,.125],[.17,.47,.07],[.19,.455,-.09]],[.03,.035,.03,.035,.03],6),_.ink(Jf,W.metal).ball(.028,7,5,{x:-.13,y:.465,z:.115})}),Pn,{wind:!0});h.add(y),e.capeM=y}if(t.shieldBack){let y=oe(Un(_=>VM(_,.44,"eye")),Pn);y.rotation.x=-Bs/2+.06,y.position.set(0,.17,t.cape?-.225:-.17),h.add(y),e.shield=y}let u=new Ee;u.position.set(0,.575,0);let m=t.child?1.22:1.06;if(u.scale.setScalar(m),h.add(u),u.add(oe(Un(y=>{y.ink(t.skin,0,{vary:.012}).ball(.112,14,10,{y:.1,z:-.006,sx:.92,sy:1.06,sz:1.05}),y.ball(.082,12,7,{y:.022,z:.026,sx:.92,sy:.82,sz:.92}),y.box(.03,.058,.036,{y:.045,z:.104,tx:.008,tz:.013,b:.005}),y.box(.018,.05,.036,{x:-.105,y:.05,z:-.005}).box(.018,.05,.036,{x:.105,y:.05,z:-.005}),y.ink(new yt(t.skin).multiplyScalar(.93)).box(.14,.014,.02,{y:.122,z:.094,tz:.004});let _=t.hair,v=(M=15,S=.15)=>{y.ink(_,W.wood,{vary:.12}).ball(.122,12,7,{y:.112,z:-.016,sx:.97,sy:1.08,sz:1.04,from:.5}).ball(.11,10,6,{y:.07,z:-.036,sx:.98,sy:1});for(let R=0;R<M;R++){let C=R/M*Ya;Bn(C)>.55&&t.hairLong||y.ball(.032,5,4,{x:ie(C)*.103,y:S+(Bn(C)>.3?.035:-.01)+B(-.012,.02),z:Bn(C)*.104-.014})}};if(t.helmet)HM(y,t.helmet===!0?null:t.helmet);else if(!t.bald)v();else{y.ink(_,W.wood);for(let M=0;M<9;M++){let S=Bs*.5+M/8*Bs;y.ball(.032,5,4,{x:Bn(S-Bs/2)*0+ie(S)*.104,y:.075,z:Bn(S)*.1-.012})}}if(t.hairLong){y.ink(_,W.wood,{vary:.1});for(let M=0;M<11;M++){let S=Bs*.42+M/10*Bs*1.16,R=ie(S)*.108,C=Bn(S)*.104-.02;y.tube([[R,.13,C],[R*1.16,0,C*1.1],[R*1.18,-.16,C*1.25-.02],[R*.95,-.32-M%3*.04,C*1.3-.03]],[.04,.042,.036,.012],6)}}if(t.beard){y.ink(t.beard,W.wood,{vary:.1});let M=t.beardLen||1;y.ball(.075,10,6,{y:-.02*M,z:.04,sx:1.05,sy:1.05*M,sz:.95,to:.78});for(let S of[-1,1])y.tube([[S*.092,.085,.02],[S*.088,.03,.045],[S*.05,-.03*M,.085]],[.022,.032,.028],5);y.tube([[-.045,.026,.104],[0,.036,.118],[.045,.026,.104]],[.008,.015,.008],5)}if(t.crown){y.ink(Jf,W.metal).lathe([[.128,.15],[.134,.165],[.13,.21]],18);for(let M=0;M<9;M++){let S=M/9*Ya;y.at(ie(S)*.13,.2,Bn(S)*.13-.008,S).box(.05,.075,.014,{tx:.018}).end()}}if(t.wreath){for(let M=0;M<16;M++){let S=M/16*Ya;y.ink(M%2?"#6f8f45":"#86a653",W.leaf).at(ie(S)*.126,.158,Bn(S)*.126-.008,S+.5,-.4).box(.03,.065,.012,{tx:.008}).end()}y.ink("#efe6d2",W.cloth).tube([[-.11,.14,-.06],[-.135,0,-.05],[-.13,-.14,-.02]],[.012,.014,.012],4).tube([[.11,.14,-.06],[.135,0,-.05],[.13,-.14,-.02]],[.012,.014,.012],4)}t.hood&&y.ink(t.hood,W.cloth).ball(.142,13,7,{y:.105,z:-.024,sy:1.08,from:.42}).tube([[-.125,.12,.03],[-.14,0,0],[-.11,-.12,-.02]],[.03,.045,.05],6).tube([[.125,.12,.03],[.14,0,0],[.11,-.12,-.02]],[.03,.045,.05],6).ball(.13,10,6,{y:-.02,z:-.05,sy:1.2}),t.hat&&y.ink(t.hat,W.scroll).lathe([[.27,.165],[.255,.178],[.12,.21],[.105,.27],[.05,.295],[.001,.3]],18)}),Pn)),t.lite)u.add(oe(Un(y=>{y.ink("#2b1a12");for(let _ of[-1,1])y.ball(.0145,6,4,{x:_*.04,y:.092,z:.1,sy:.8,sz:.4});y.ink(t.hair).box(.04,.01,.012,{x:-.04,y:.114,z:.1}).box(.04,.01,.012,{x:.04,y:.114,z:.1}),y.ink("#7c2f26").ball(.017,6,4,{y:.012,z:.102,sy:.4,sz:.35})}),Rn,{cast:!1}));else{let y=new Ee;y.position.set(0,.092,.098),y.add(oe(Un(v=>{for(let M of[-1,1])v.ink("#fbf5e6").ball(.021,9,6,{x:M*.04,sx:1.05,sy:.74,sz:.42}),v.ink("#2b1a12").ball(.0112,8,5,{x:M*.039,y:-.001,z:.0075,sz:.35})}),Rn,{cast:!1})),u.add(y),e.eyes=y;let _=t.bald&&t.beard?t.beard:t.hair;e.brows=[-1,1].map(v=>{let M=oe(Un(S=>S.ink(_,W.wood).box(.046,.012,.014,{x:0,y:-.006,tx:.004})),Rn,{cast:!1});return M.position.set(v*.041,.121,.108),u.add(M),M}),e.mouth=oe(Un(v=>{v.ink("#7c2f26").ball(.021,8,5,{sy:.55,sz:.35})}),Rn,{cast:!1}),e.mouth.position.set(0,.012,.1035),u.add(e.mouth)}let x=[-1,1].map(y=>{let _=new Ee;_.position.set(.205*y*o,.4,0),_.add(oe(Un(S=>{S.ink(t.skin).tube([[0,0,0],[.012*y,-.27,0]],[.052,.042],7),!t.bare&&!t.armor&&S.ink(t.robe,W.cloth).tube([[-.01*y,.035,0],[.004*y,-.05,0],[.014*y,-.155,0]],[.062,.078,.08],8),t.armor&&S.ink(t.robe,W.cloth).tube([[0,0,0],[.012*y,-.12,0]],[.066,.07],8)})));let v=new Ee;v.position.set(.012*y,-.27,0),v.add(oe(Un(S=>{S.ink(t.skin).tube([[0,0,0],[0,-.23,0]],[.042,.03],7).ball(.034,8,6,{y:-.262,sy:1.15,sz:.8,sx:.75}),S.tube([[-0*y,-.245,.018],[-.004*y,-.285,.038]],[.014,.01],5),(t.greaves||t.crown)&&S.ink(t.crown?Jf:Vs,W.metal).cyl(.036,.038,.05,8,{y:-.205})})));let M=new Ee;return M.position.set(0,-.262,.005),v.add(M),_.add(v),h.add(_),_.fore=v,_.hand=M,_});if(t.jar){let y=oe(Un(_=>_.ink("#b9683f").lathe([[.05,0],[.12,.06],[.155,.2],[.115,.34],[.05,.4],[.07,.45]],12,{cap:!0}).ink("#2b1a12").lathe([[.157,.19],[.157,.215]],12)));u.add(y),y.position.y=.235,e.jarM=y}Object.assign(e,{g:i,root:s,spine:h,head:u,arms:x,legs:a,skirt:c,x:0,y:0,z:0,yaw:0,v:0,ph:B(6),t:B(20),act:"idle",mood:"calm",talking:!1,look:null,blink:B(4),faceTo:null,path:null,sp:0});let g=e.J={y:0,bx:0,bz:0,tx:t.old*.22,ty:0,tz:0,hx:0,hy:0,hz:0,R:[0,-.07,-.18],L:[0,.07,-.18],tR:[0,0],tL:[0,0],lsR:0,lsL:0},d={},p=()=>({y:0,bx:0,bz:0,tx:t.old*.22,ty:0,tz:0,hx:-t.old*.12,hy:0,hz:0,R:[.02,-.09,-.2],L:[.02,.09,-.2],tR:[0,0],tL:[0,0],lsR:0,lsL:0});return e.kick=0,e.tick=y=>{e.t+=y;let _=e.t,v=e.v>.08,M=Math.min(1,e.v/5);e.v=bi(e.v,e.sp,12,y),e.ph+=y*(1.4+e.v*2.05);let S=Object.assign(d,p()),R=C0[e.act];if(R?.(S,_,e,t),e.talking&&!e.noTalkArms&&(e.act==="idle"||e.act==="talk")&&C0.talk(S,_,e,t),v){let b=ie(e.ph),T=.3+M*.55;S.tR=[b*T,Math.max(0,Bn(e.ph))*(.5+M*.9)+.08],S.tL=[-b*T,Math.max(0,-Bn(e.ph))*(.5+M*.9)+.08],S.bx+=M*.13,S.y+=Math.abs(Bn(e.ph))*.045*M-.015,S.ty+=b*.1*M,!e.armsBusy&&!XM.has(e.act)&&(S.R=[-b*T*.9,-.1,-.35-M*.8],S.L=[b*T*.9,.1,-.35-M*.8])}else{let b=ie(_*1.6)*.012;S.tx+=b,S.R[0]+=b,S.L[0]+=b,S.bz+=ie(_*.55+e.ph*0)*.008}if(e.look!=null){let b=e.look-e.yaw;b=Math.atan2(ie(b),Bn(b)),S.hy+=Jt(b,-1,1)*.8,S.ty+=Jt(b,-1,1)*.16}e.lookY!=null&&(S.hx+=e.lookY),e.nod&&(S.hx+=ie(_*7)*.12*e.nod);let C=1-Math.exp(-(e.snap||9)*y);for(let b of["y","bx","bz","tx","ty","tz","hx","hy","hz"])g[b]+=(S[b]-g[b])*C;for(let b of["R","L","tR","tL"])for(let T=0;T<g[b].length;T++)g[b][T]+=(S[b][T]-g[b][T])*(v&&b[0]==="t"?1:C);s.position.y=g.y,s.rotation.set(g.bx,0,g.bz),h.rotation.set(g.tx,g.ty,g.tz),u.rotation.set(g.hx,g.hy,g.hz);for(let[b,T]of[[0,"R"],[1,"L"]]){x[b].rotation.set(g[T][0],0,g[T][1]),x[b].fore.rotation.x=g[T][2];let I=g["t"+T],N=t.long&&!WM.has(e.act)?.55:1;a[b].rotation.x=-I[0]*N,a[b].shin.rotation.x=I[1]*N}if(c.scale.z=1+Math.abs(g.tR[0]-g.tL[0])*.42+Math.max(0,g.tR[0],g.tL[0])*(t.long?.3:.55),c.position.z=Math.max(0,g.tR[0],g.tL[0])*.07,e.capeM&&(e.capeM.rotation.x=M*.55+ie(_*1.7)*.03,e.capeM.scale.x=1+M*.1),e.eyes){e.blink-=y,e.blink<0&&(e.blink=1.6+Math.random()*3.4);let b=A0[e.mood]||A0.calm;e.eyes.scale.y=e.blink<.11?.12:bi(e.eyes.scale.y,b.eye,10,y),e.brows.forEach((I,N)=>{I.rotation.z=bi(I.rotation.z,(N?1:-1)*b.brow,8,y),I.position.y=bi(I.position.y,.121+b.up,8,y)});let T=e.talking?.5+Math.abs(ie(_*11))*Math.abs(ie(_*4.3+1))*2:b.open;e.mouth.scale.y=bi(e.mouth.scale.y,T,18,y),e.mouth.scale.x=bi(e.mouth.scale.x,b.wide,10,y)}},e.g.updateMatrixWorld(!0),GM(e),e.hold=(y,_=0,v=Rn)=>{let M=y.isObject3D?y:oe(y,v);return x[_].hand.add(M),M},e.place=(y,_,v=0,M)=>(e.x=y,e.z=_,e.yaw=v,M!=null&&(e.y=M),e.path=null,e.sp=0,i.position.set(y,e.y,_),i.rotation.y=v,e),e}var R0=new Ts;R0.mask=0;function GM(n){let t=[],e={position:[],normal:[],color:[],aux:[]},i=[],s=!1;n.g.traverse(c=>{if(!c.isMesh)return;let h=c.geometry,f=t.length;t.push(c);for(let u in e){let m=h.attributes[u].array,x=e[u];for(let g=0;g<m.length;g++)x.push(m[g])}for(let u=h.attributes.position.count;u--;)i.push(f,0,0,0);c.customDepthMaterial&&(s=!0),h.dispose(),c.layers=R0,c.castShadow=!1});let r=new Ce,o=i.length/4;for(let c in e)r.setAttribute(c,new ue(e[c],c==="aux"?4:3));r.setAttribute("skinIndex",new ir(i,4));let a=new Float32Array(o*4);for(let c=0;c<o;c++)a[c*4]=1;r.setAttribute("skinWeight",new Ie(a,4));let l=new ia(r,Pn);l.castShadow=l.receiveShadow=!0,l.bind(new sa(t,t.map(()=>new te)),new te),l.boundingSphere=new Qn(new U(0,1,0),1.7),l.boundingBox=new Qe(new U(-1,0,-1),new U(1,2.2,1)),s&&(l.customDepthMaterial=Pa),n.g.add(l),n.skin=l}var A0={calm:{brow:0,up:0,eye:1,open:.45,wide:1},worry:{brow:.38,up:.006,eye:1.1,open:.5,wide:.85},angry:{brow:-.45,up:-.007,eye:.82,open:.5,wide:1.1},scared:{brow:.42,up:.014,eye:1.35,open:1.3,wide:.8},sad:{brow:.5,up:0,eye:.75,open:.35,wide:.8},happy:{brow:.08,up:.01,eye:.85,open:.9,wide:1.45},sly:{brow:-.18,up:.004,eye:.62,open:.35,wide:1.25}},WM=new Set(["sit","kneel","dig","burn","lie"]),XM=new Set(["bound","carry","cheerwalk","torch","spear","pull","cross"]),C0={idle(){},talk(n,t){n.R=[-.62+.28*ie(t*2.9),-.18-.1*ie(t*1.7),-1.15+.35*ie(t*2.3)],n.L=[-.32+.16*ie(t*2.4+1),.14,-.95+.2*ie(t*1.9)],n.hx+=.05*ie(t*2.6),n.hz+=.05*ie(t*1.3)},point(n,t){n.R=[-1.52,-.1,-.06],n.L=[-.1,.1,-.3],n.hx=-.03},pointUp(n){n.R=[-2,-.12,-.1]},cheer(n,t,e){let i=t*6.5;n.R=[-2.75+.22*ie(i),-.22,-.35],n.L=[-2.75+.22*ie(i+.6),.22,-.35],n.y=Math.max(0,ie(i))*.07,n.hx=-.16},wave(n,t){n.R=[-2.6,-.35+.25*ie(t*8),-.3]},bound(n,t){n.R=[-.42,.3,-.8],n.L=[-.42,-.3,-.8],n.tx=.16,n.hx=.12,n.ty=.03*ie(t*13)},tremble(n,t){let e=.035*ie(t*31);n.R=[-.85+e,.34,-1.75],n.L=[-.85-e,-.34,-1.75],n.tx=.13,n.hz=.06+e,n.ty=e},reach(n,t){let e=.03*ie(t*29);n.R=[-1.2+e,.05,-.35],n.L=[-1.12-e,-.05,-.45],n.tx=.14,n.hx=-.05},kneel(n){n.y=-.42,n.tR=[-.1,1.62],n.tL=[1.45,1.42],n.tx=.18,n.L=[-.75,.02,-.5],n.R=[-.15,-.1,-.4],n.hx=.28},dig(n,t){n.y=-.42,n.tR=[-.1,1.62],n.tL=[1.45,1.42],n.tx=.52,n.R=[-1+.22*ie(t*6),.12*ie(t*3),-.35],n.L=[-.9,.02,-.3],n.hx=.12},burn(n,t){n.y=-.36,n.tR=[-.1,1.62],n.tL=[1.45,1.42],n.tx=-.05,n.R=[-1,.3,-2+.1*ie(t*24)],n.L=[-1,-.35,-1.8]},shade(n){n.R=[-1.55,-.62,-2.15],n.L=[-.1,.16,-.5],n.tx=.05,n.hx=-.02},listen(n){n.tx=.22,n.hz=-.28,n.R=[-1.5,-.15,-.9],n.L=[-1.35,.15,-.6],n.bx=.06,n.tL=[.35,.3],n.tR=[-.12,.1]},up(n,t){n.R=[-2.75,-.1,-.2+.05*ie(t*5)],n.L=[-.3,.1,-.6],n.hx=-.55,n.tx=-.06},aim(n){n.R=[.55,-.35,-1.75],n.L=[-1.45,.1,-.05],n.ty=-.55,n.hy=.5,n.tL=[.35,.1],n.tR=[-.3,.15],n.tx=-.1},throwR(n){n.R=[-1.9,-.1,-.1],n.L=[.3,.15,-.4],n.ty=.4,n.tx=.28,n.tL=[.5,.35],n.tR=[-.45,.1]},pull(n,t,e){n.bx=-.16,n.R=[-1.15,.1,-.3],n.L=[-1,-.1,-.45],n.tx=-.12},drag(n,t){n.bx=.42,n.R=[.5,-.05,-.4],n.L=[.35,.05,-.5],n.hx=-.2},cross(n){n.R=[-.78,.5,-1.55],n.L=[-.82,-.46,-1.5],n.hx=.02},shrug(n,t){n.R=[-.35,-.3,-1.55],n.L=[-.35,.3,-1.55],n.hz=.12,n.y=0},down(n){n.hx=.48,n.tx=.14,n.R=[-.1,.02,-.2],n.L=[-.1,-.02,-.2]},away(n){n.hx=.3,n.tx=.1},fear(n,t){n.R=[-1.5,.2,-1.7+.06*ie(t*20)],n.L=[-1.6,-.2,-1.6],n.tx=-.22,n.bx=-.06,n.tR=[-.3,.25],n.hx=-.05},carry(n){n.R=[-2.85,-.32,-.55],n.L=[-2.85,.32,-.55]},torch(n,t){n.R=[-1.05,-.12,-1.05+.03*ie(t*3)]},torchUp(n,t){n.R=[-2.3,-.14,-.35+.04*ie(t*4)],n.hx=-.1},spear(n){n.R=[-.55,-.16,-1.35]},guard(n){n.R=[-1.2,-.05,-.75],n.L=[-.6,.1,-1.1],n.tL=[.28,.28],n.tR=[-.28,.2],n.tx=.12},sit(n){n.y=-.4,n.tR=[1.5,1.45],n.tL=[1.42,1.5],n.R=[-.55,0,-.55],n.L=[-.55,0,-.6]},scepter(n){n.R=[-.75,-.28,-1.2]},axe(n,t){let e=t*1.25%1,i=e<.55?e/.55:1-(e-.55)/.45*1,s=e<.55?-2.9*i:-2.9+2.2*((e-.55)/.45);n.R=[s,.12,-.4],n.L=[s,-.12,-.5],n.tx=e<.55?-.15:.3},climb(n,t){let e=ie(t*5);n.R=[-2.6+e*.35,.08,-.5],n.L=[-2.6-e*.35,-.08,-.5],n.tR=[.5+e*.3,.9],n.tL=[.5-e*.3,.9]},lie(n){n.bx=-1.45,n.y=-.72,n.R=[-.4,-.5,-.3],n.L=[-.2,.6,-.3]},writhe(n,t){n.R=[-2.3+.4*ie(t*4),-.55,-.7],n.L=[-2.2+.4*ie(t*4.7),.55,-.8],n.tx=-.22+.1*ie(t*3),n.tz=.15*ie(t*3.4),n.hx=-.35},ear(n){n.R=[-1.9,-.35,-2.2],n.tx=.2,n.hz=-.2}};var K={},Ei=Math.PI,qM="#f2e6cc",P0={me:{skin:"#a86f4a",robe:"#f0e2c4",trim:"#a23a28",armor:"#c98d3a",helmet:"#c0392b",cape:"#a5321f",shieldBack:!0,greaves:!0},king:{skin:"#b27650",long:!0,robe:"#5b2a45",trim:"#d9a23e",cape:"#7c2f4a",beard:"#eee8dc",hair:"#eee8dc",crown:!0,old:.5},patrol:{skin:"#b9805a",robe:"#c9a25a",trim:"#5a2a20",armor:"#b98038",helmet:!0,greaves:!0},sinon:{skin:"#b9805a",bare:!0,robe:"#8d7a5c",trim:"#6b5a40",hair:"#3a261a",beard:"#3a261a"},sinon2:{skin:"#b9805a",robe:"#b9a27a",trim:"#6b5a40",hair:"#3a261a",beard:"#3a261a",cape:"#6f8f86"},lao:{skin:"#b27650",long:!0,robe:qM,trim:"#b8862e",beard:"#d8d2c4",hair:"#d8d2c4",wreath:!0,old:.3,sash:"#a5321f"},son:{child:!0,s:.76,skin:"#c08a62",robe:"#efe0bd",trim:"#b8862e",hair:"#4a2f1c"},son2:{child:!0,s:.9,skin:"#b27650",robe:"#e6d3a8",trim:"#a5321f",hair:"#2a1c15"},cas:{skin:"#c89268",female:!0,long:!0,robe:"#f4ecd8",trim:"#7b3fa0",sash:"#8a4fb0",hairLong:!0,hair:"#3b2418",wreath:!0},look:{skin:"#976040",robe:"#a8926a",trim:"#4a3a2a",armor:"#a87a3a",beard:"#b8b0a0",hair:"#b8b0a0",old:.35,cape:"#5d6b58",greaves:!0},old:{skin:"#a56c48",female:!0,long:!0,robe:"#8c7a94",trim:"#4a3040",hood:"#cbb9a0",old:.75,hair:"#d8d0c4"},fisher:{skin:"#976040",robe:"#7a9a94",trim:"#3f5a58",hat:"#c8a86a",beard:"#5a4030"},woman:{skin:"#b9805a",female:!0,long:!0,robe:"#c98f6a",trim:"#5a2a20",hood:"#e0c9a0"},man:{skin:"#a56c48",robe:"#d9b36a",trim:"#7c3324",hair:"#1f1410",sash:"#a5402c"},boy:{child:!0,s:.72,skin:"#b9805a",robe:"#e3b04a",hair:"#2a1c15"},elder:{skin:"#a86f4a",robe:"#b8a888",beard:"#cfc8ba",bald:!0,hair:"#cfc8ba",old:.7,cape:"#6d7f5a"},r1:{lite:!0,robe:"#a9684a",trim:"#3a2a22"},r2:{lite:!0,female:!0,long:!0,robe:"#d8b48a",trim:"#8a3a28",hood:"#a96a4a"},r3:{lite:!0,robe:"#7f8f6a",beard:"#3a261a"},r4:{lite:!0,female:!0,long:!0,robe:"#b8808a",trim:"#5a2a40",hairLong:!0,hair:"#2a1a12"},r5:{lite:!0,robe:"#c7b28a",trim:"#4a5a6a",beard:"#6a5442"},r6:{lite:!0,robe:"#94705a",trim:"#d9b36a",hat:"#b8985e"},g1:{lite:!0,robe:"#c9a25a",armor:"#b98038",helmet:!0,greaves:!0},g2:{lite:!0,robe:"#c9a25a",armor:"#b98038",helmet:!0,greaves:!0},g3:{lite:!0,robe:"#c9a25a",armor:"#b98038",helmet:"#8f3a28",greaves:!0},g4:{lite:!0,robe:"#c9a25a",armor:"#b98038",helmet:"#8f3a28",greaves:!0}},Vi=["fisher","woman","man","boy","elder","old","r1","r2","r3","r4","r5","r6"],I0=n=>{let t=Kf(n);return t.g.visible=!1,w.W.S.scene.add(t.g),w.people.add(t),t};function L0(n){for(let t in P0){let e=K[t]=Kf(P0[t]);e.id=t,e.g.visible=!1,n.S.scene.add(e.g),w.people.add(e)}for(let t of["patrol","g1","g2","g3","g4"]){let e=K[t].hold(Cr(2.2));K[t].spear=e}{let t=K.look.hold(Cr(2));K.look.spear=t}for(let t of["g1","g2","g3","g4","me","man"]){let e=K[t].hold(Uh());e.visible=!1,K[t].torch=e}K.me.talker=!0}function $a(){if(!K.t0){for(let n=0;n<6;n++)(K["t"+n]=I0({lite:!0,robe:"#c9a25a",armor:"#b98038",helmet:n%2?!0:"#8f3a28",greaves:!0,skin:["#b9805a","#a56c48","#c89268"][n%3]})).hold(Cr(2.4));for(let n=0;n<4;n++)K["k"+n]=I0({lite:!0,robe:"#2f3a52",trim:"#d8c69a",armor:"#8d6a3a",helmet:"#26334f",greaves:!0,skin:["#c89268","#a56c48"][n%2]})}}var D0=["t0","t1","t2","t3","t4","t5"],Nh=["k0","k1","k2","k3"],YM={spear:1,torch:1};function He(n,t){let e=K[n];for(let i in YM)e[i]&&(e[i].visible=i===t)}function pt(n,t,e,i=0,s="idle",r="calm"){let o=K[n];return o.to?.r?.(),o.to=null,o.place(t,e,i,ht(t,e)),o.act=s,o.mood=r,o.face=i,o.look=null,o.lookY=null,o.talking=!1,o.fixY=!1,o.armsBusy=!1,o.sp=o.v=0,o.g.visible=!0,o.g.scale.setScalar(o.o.s||1),o}var Za=(...n)=>n.forEach(t=>{let e=K[t];e&&(e.to?.r?.(),e.to=null,e.g.visible=!1,e.talking=!1)}),Eo=()=>Za(...Object.keys(K).filter(n=>n!=="me")),jf=(n,t)=>Math.atan2(t[0]-n[0],t[1]-n[1]),Rr={lao:[-17.3,20.2],cas:[23.1,-21.6],look:[-43.2,-59.4],sinon:[13.5,12.25],old:[-8.4,41.8]};function Pr(n,t){Eo(),w.W.horse.open(0),w.W.horse.inside.visible=!1;let e=Wt.horse,i=(s,r,o,a,l,c=e)=>pt(s,r,o,jf([r,o],c),a,l);if(He("g1","spear"),He("g2","spear"),He("g3","spear"),He("g4","spear"),He("me"),He("man"),pt("lao",...Rr.lao,jf(Rr.lao,e),"idle","worry"),pt("son",-19.4,24.6,2.2,"idle","worry"),pt("son2",-23.4,24.4,2.6,"reach","calm"),pt("cas",...Rr.cas,-2.2,"sit","sad"),pt("look",...Rr.look,-1.9,"spear","calm"),pt("g3",32.2,-4.2,-Ei/2,"spear"),pt("g4",32.2,4.2,-Ei/2,"spear"),n<2)pt("sinon",...Rr.sinon,Ei,"bound","scared"),pt("g1",11.3,12.6,Ei+.3,"spear","angry"),pt("g2",15.8,13,Ei-.3,"spear","angry");else{pt("sinon2",13.5,11.9,Ei,"talk","sly"),K.sinon2.talkIdle=1;let s=[13.5,11.9];for(let[r,o,a]of[["r3",-1.5,2.6],["r4",-.75,2.5],["r5",1.6,2.8]]){let l=s[0]+Math.sin(Ei+o)*a,c=s[1]+Math.cos(Ei+o)*a;i(r,l,c,"idle","calm",s)}}if(t){i("elder",29.6,4.6,"idle","sad");return}if(n===0){i("elder",24.2,6.2,"idle","sad",[-60,10]);return}i("fisher",-.6,-7.8,n===1?"point":"cross","happy"),i("woman",1.2,3.8,"idle","happy"),i("man",3.6,2.6,n===2?"cross":"wave","happy"),i("boy",-3.8,-6.4,n===2?"reach":"cheer","happy"),i("elder",5.8,-4,"idle","sad"),i("r1",-4.8,5.6,"reach","happy"),i("r2",-2.9,5.2,"idle","happy"),i("r6",-8.8,-9.6,"up","happy"),n>=2&&pt("old",...Rr.old,.6,"idle","calm")}var k0=n=>Object.entries(Qt.chat).filter(([t,e])=>e[n]&&K[t].g.visible).map(([t,e])=>({name:Qt.cast[t]||"",text:e[n],on:()=>K[t].g.visible,pos:()=>k(K[t].x,K[t].y+2.15*(K[t].o.s||1),K[t].z)}));function U0(){for(let n in K){let t=K[n];if(n==="me"||!t.g.visible||t.talking||t.noLook)continue;let e=Math.hypot(t.x-w.me.x,t.z-w.me.z);t.look=e<6&&!t.to?Math.atan2(w.me.x-t.x,w.me.z-t.z):null}}var Qf={me:[26.6,1.7],king:[33.2,0],speak:[29.2,-1],guard:[[31.6,-6.4],[32.4,-2.4],[32.4,2.4],[31.6,6.4]]},$M=(n,t)=>[30.6-(t/4|0)*1.7+t%2*.4,n*(3.4+t%4*1.45+(t/4|0)*.35)];function N0(n){Eo();let t=Qf;pt("king",...t.king,-Ei/2,"scepter","worry"),["g1","g2","g3","g4"].forEach((i,s)=>{pt(i,...t.guard[s],-Ei/2,"torch"),He(i,"torch")});let e=pt("me",...t.me,Ei/2,"idle");He("me"),e.g.visible=!0,pt("sinon2",31.4,-1.8,-1.9,"idle","sly"),pt("lao",28.4,4.2,2.4,"idle","worry"),pt("look",25.6,5.6,1.9,"spear","calm"),Vi.forEach((i,s)=>{let r=K[i],o=s<Vi.length-n?-1:1;r.side=o}),Fh(!0)}function Fh(n,t=0){let e={"-1":0,1:0},i=[];for(let s of Vi){let r=K[s];if(r.out)continue;let[o,a]=$M(r.side,e[r.side]++),l=jf([o,a],[27.6,0]);if(n){pt(s,o,a,l,"idle",r.side<0?"happy":"worry");continue}Math.hypot(r.x-o,r.z-a)>.3&&(r.act="idle",i.push(Bi(r,o,a,{sp:2.6+Math.random(),face:l}).then(()=>{r.mood=r.side<0?"happy":"worry"})))}return Promise.all(i)}function F0(n){let t=Vi.filter(r=>K[r].side>0),e=Vi.filter(r=>K[r].side<0),i=n-t.length,s=r=>r.sort((o,a)=>Math.abs(K[o].z)-Math.abs(K[a].z));return i>0&&s(e).slice(0,i).forEach(r=>K[r].side=1),i<0&&s(t).slice(0,-i).forEach(r=>K[r].side=-1),i?Fh(!1):Promise.resolve()}function Ai(n,t={}){let e=n.map(r=>{He(r,"torch");let o=w.W.fire(k(),.42,{light:t.light??.8,pri:t.pri||1});return o.id=r,o}),i=k(),s=()=>{for(let r of e){let o=K[r.id];r.f.g.visible=o.g.visible&&r.k>.01,o.torch.localToWorld(i.set(0,.42,0)),r.p.copy(i)}};return w.torches.add(s),{F:e,set(r){e.forEach((o,a)=>{o.want=a<r?1:0,K[o.id].act=a<r?"torch":"down"})},kill(){e.slice().forEach(r=>r.kill()),n.forEach(r=>He(r,"spear")),w.torches.delete(s)}}}var zh=Math.sin,Oh=Math.cos,Ir=(n,t,e)=>k(n,t,e),ri=(n,t,e=50,i)=>{let s=w.t;return()=>{let r=Math.min(1,(w.t-s)/14),o=Ir(...n);return i&&o.add(Ir(...i).multiplyScalar(r)),{p:o,l:Ir(...t),f:e}}},Hi=(n,t=2.5,e=.42,i=40,s=.1)=>()=>{let r=K[n],o=r.o.s||1,a=r.y+(r.act==="sit"?1.05:r.act==="kneel"?1.08:1.5)*o,l=t*(rt.portrait?1.16:1);return{p:Ir(r.x+zh(r.yaw+e)*l,a+s,r.z+Oh(r.yaw+e)*l),l:Ir(r.x,a-.06,r.z),f:i,k:7}},td=(n,t,e=1,i=1.9,s=44)=>()=>{let r=K[n],o=K[t],a=Math.atan2(r.x-o.x,r.z-o.z),l=e*.95;return{p:Ir(o.x-zh(a)*i+Oh(a)*l,o.y+1.95,o.z-Oh(a)*i-zh(a)*l),l:Ir(r.x-Oh(a)*l*.25,r.y+1.38*(r.o.s||1)+.05,r.z+zh(a)*l*.25),f:s,k:7}},ZM=(n,t,e)=>{let i=w.W.hp(n,t,e);return[i.x,i.y,i.z]},Hs={sea:()=>ri([-13,6.5,26],[-60,1,-18],56,[3,.4,-3]),empty:()=>ri([-.5,2.5,17.5],[-7.6,5.4,-2],54,[1.2,.1,-2.6]),king:()=>td("king","me",-1,1.7,42),shut:()=>ri([16,3.2,4.4],[36,5,0],52,[2,0,-.6]),patrol:()=>td("patrol","me",1,1.8,42),horse:()=>ri([7.4,2.7,-11.2],[-6.6,4.7,-2],58,[-.7,0,.5]),boy:()=>Hi("boy",2.3,.5,42),sinon:()=>ri([8.6,2.5,8],[13.5,2,11.9],52,[.3,0,.2]),sinonface:()=>Hi(K.sinon2.g.visible?"sinon2":"sinon",2.3,.34,40),camp:()=>ri([-14.5,3.6,34.6],[-11.6,1.6,45],56,[.8,-.2,1.2]),old:()=>Hi("old",2.5,-.45,42),cape:()=>ri([-35.2,13,-56.6],[-70,8.4,-74],54,[-.8,0,-.4]),look:()=>Hi("look",2.5,.6,42),altar:()=>ri([-10.6,2.9,18.4],[-18.6,2,21.7],50,[-.5,0,.2]),son:()=>Hi("son",2.1,-.35,42),shrine:()=>{let[n,t]=Wt.shrine;return ri([n-5.4,2.7,t+2.3],[n-.6,2.3,t-1.7],48,[.4,0,-.2])},cas:()=>Hi("cas",2.3,-.34,40),council:()=>ri([13.5,5.6,.6],[33,3.2,0],50,[1.2,-.3,0]),wide:()=>ri([19.2,4.7,.9],[32,2.3,0],56),crowd:()=>ri([24.6,3.2,-.2],[30.6,2.7,-5.4],50),wait:()=>ri([27.2,3.1,-1.6],[30.4,2.5,6.2],52),me:()=>Hi("me",2.5,-.24,42),speaker:n=>td(n,"me",-1,1.7,42),hp:ZM},mn=n=>Hs[n]?Hs[n]():null;var B0=Qt.ui,fs=n=>G.tip(Qt.tips[n]),z0=()=>{let n=w.W.land.isle,t=-45.4,e=-59.2,i=ht(t,e),s=Math.atan2(n.x-t,n.z-e),r=0;for(;r<30&&ht(t+Math.sin(s)*r,e+Math.cos(s)*r)>i-3;)r+=.5;return k(t+Math.sin(s)*r,i+1.9,e+Math.cos(s)*r)},Lr=(n,t,e)=>new Promise(i=>{let s=!1,r=()=>{s||(s=!0,gh(n),G.skip(null),G.tip(""),i())};mh(n),G.skip(B0.next,()=>{e?.(),r()}),nn(()=>s||t()&&(r(),!0))}),JM=(n,t,e,i=1.2)=>w.rig.shot(()=>({p:k(...n),l:k(...t),f:e,keep:.8,maxf:80}),i),Ja=(n,t,e)=>w.W.hp(n,t,e).toArray();async function O0(n){let t=w.W,e=t.horse;await he(1,.35),e.seam.reset(),e.seam.m.visible=!0,e.seam.hint.value=n?.07:.3,w.me.g.visible=!1;let i=Ja(.35,1.28,-1.25),s=Ja(0,3.5,.42),r=k(...Ja(0,3.2,.35));w.rig.shot(()=>({p:k(...i),l:k(...s),f:64,keep:.9,maxf:84}),.001),w.foc=r.clone();let o=hn(oe(Uh()));o.visible=!n,o.rotation.set(.5,0,.25);let a=t.fire(k(...Ja(0,2.6,-.4)),n?.01:.3,{light:n?0:1,boost:1.5,bare:n,pri:99});t.exK=n?.42:.8,rt.look.vig=n?.62:.42;let l=k(),c=r.clone().add(k(0,-.55,0)),h=k(0,-1,0),f=k(0,-.42,0).applyQuaternion(o.quaternion),u=()=>{let g=Nf(h,k(r.x,r.y+.02,r.z),l);if(!g)return;let d=e.g.worldToLocal(g.clone());e.seam.touch(d,n?.24:.28)&&(ot.play("rub"),Math.random()<.3&&t.fx.puff.at(k(g.x,g.y-.2,g.z),1,.1,.05)),c.set(g.x,g.y-.42,g.z)},m={down(){return u(),!0},drag:u,hover:u},x=nn(()=>(a.p.lerp(c,.25),o.position.copy(a.p).add(f),a.dead));return he(0,.4),fs(n?"feel":"seam"),await Lr(m,()=>e.seam.done>.86,()=>{e.seam.k.fill(1),e.seam.sync()}),e.seam.k.fill(1),e.seam.sync(),ot.play("good"),await be(.7),()=>{a.dead=!0,a.kill(),w.dyn.remove(o),e.seam.m.visible=!1,e.seam.reset(),t.exK=1,rt.look.vig=.24,w.me.g.visible=!0,w.foc=null}}var Vh={async seam(){return O0(!1)},async feel(){return O0(!0)},async track(){let n=w.W,t=n.track;await he(1,.35);let e=t[1],i=t[2],s=[Nt(e[0],i[0],.15)+1.2,Nt(e[1],i[1],.15)+1];Ar(...s,Math.atan2(i[0]-s[0],i[1]-s[1])),w.rig.dist=5.6,w.rig.pitch=.5,Xa(i[0],i[1]),Os(!0,.001),he(0,.4),fs("track");let r=async(l,c,h)=>{Er(l,c,.8),await nn(()=>Math.hypot(w.me.x-l,w.me.z-c)<h)},o=!1;G.skip(B0.next,()=>o=!0),await Promise.race([nn(()=>o),(async()=>{await r(i[0],i[1],1.7),ot.play("pick"),await r(t[3][0],t[3][1],1.8)})()]),G.skip(null),G.tip(""),Os(!1);let a=t[3];w.me.face=Math.atan2(Wt.horse[0]-w.me.x,Wt.horse[1]-w.me.z),w.me.act="kneel",ot.play("good"),await JM([a[0]-2.4,ht(...a)+3.6,a[1]+4.6],[a[0]+.7,ht(...a)+.1,a[1]-1.4],50,1.1)},async listen(){let n=w.W.horse.legs[1],t=w.W.hp(n.position.x+.98,0,n.position.z+.1),e=w.W.hp(n.position.x,0,n.position.z);await he(1,.35),pt("me",t.x,t.z,Math.atan2(e.x-t.x,e.z-t.z),"idle","worry"),w.me.shield.scale.setScalar(.001),w.me.fixY=!0,w.me.y=w.W.hp(0,zs,0).y;let i=w.W.hp(n.position.x+3,0,n.position.z+2.3);w.rig.shot(()=>({p:k(i.x,w.me.y+1.8,i.z),l:k((t.x+e.x)/2,w.me.y+1.42,(t.z+e.z)/2),f:46}),.001),he(0,.4),await be(.3),w.me.act="listen",fs("listen");let s=!1,r=0,o=0,a=!1,l={down(){return s=!0,ot.duck(.12,.5),!0},up(){s=!1,ot.duck(1,.3)}},c=nn(h=>{let f=s||Ds(" ","e");return r=Jt(r+(f?h/3.2:-h/1.6)),G.ring(r),rt.look.vig=.24+r*.5,o-=h,f&&o<0&&(o=.85,ot.play("beat")),f&&r>.55&&!a&&(a=!0,ot.play("creak")),r>=1});return await Lr(l,()=>r>=1,()=>{r=1}),r=1,await c,G.ring(null),ot.duck(.6,.05),ot.play("clank"),w.rig.shake=.25,w.me.mood="scared",await be(.9),ot.duck(1),()=>{w.me.fixY=!1,w.me.shield.scale.setScalar(1),w.me.act="idle",w.me.mood="calm",rt.look.vig=.24}},async dig(){let n=w.W,t=n.land.pit,e=Ao.get("slot")<2;await he(1,.35),pt("me",t.x-.1,t.z-2,0,"dig"),w.rig.shot(()=>({p:k(t.x+.9,t.y+2.1,t.z+1.75),l:k(t.x,t.y+.18,t.z-.25),f:46,keep:.9}),.001),w.foc=t.clone(),In(5);let i=new Vt;for(let M=0;M<26;M++){let S=B(6.28),R=Math.sqrt(B())*.62;i.ink(e?["#ff6a24","#ff8a30","#d93d18","#5a2418"][M%4]:["#3b3330","#4a403a","#2c2624"][M%3],W.rock,{glow:e&&M%4<3?1.2:0}).at(Math.cos(S)*R,.05+B(.05),Math.sin(S)*R,B(6),B(1),B(1)).box(.16,.1,.13,{b:.02}).end()}let s=hn(oe(i));s.position.copy(t);let r=n.fire(k(t.x,t.y+.35,t.z),.3,{bare:!0,on:!1,light:e?.8:0,boost:1.4,pri:50}),o=170,a=new Vt;a.ink("#b8ada0",W.rock).ball(.13,6,4,{sy:.42});let l=hn(new On(a.build(),s.material,o));l.receiveShadow=!0;let c=new De,h=Array.from({length:o},()=>{let M=B(6.28),S=Math.sqrt(B())*.82;return{x:Math.cos(M)*S,z:Math.sin(M)*S,y:.17+(1-S)*.1,vx:0,vz:0,s:B(.8,1.5),r:B(6)}}),f=new yt;h.forEach((M,S)=>l.setColorAt(S,f.setScalar(B(.72,1.05))));let u=M=>{h.forEach((S,R)=>{S.x+=S.vx*M,S.z+=S.vz*M;let C=Math.exp(-6*M);S.vx*=C,S.vz*=C;let b=Math.hypot(S.x,S.z);c.position.set(t.x+S.x,t.y+(b>.85?Math.max(.05,S.y-(b-.85)*.5):S.y),t.z+S.z),c.rotation.set(0,S.r,0),c.scale.setScalar(S.s),c.updateMatrix(),l.setMatrixAt(R,c.matrix)}),l.instanceMatrix.needsUpdate=!0},m=()=>1-h.filter(M=>Math.hypot(M.x,M.z)<.55).length/x,x=h.filter(M=>Math.hypot(M.x,M.z)<.55).length,g=!1,d=0,p=nn(M=>(u(M),d=Jt(m()),r.want=e?d:0,g)),y=null,_=k(),v=M=>{let S=Nf(k(0,1,0),k(t.x,t.y+.2,t.z),_);if(!S)return;let R=S.x-t.x,C=S.z-t.z;if(y){let b=R-y[0],T=C-y[1],I=Math.hypot(b,T);if(I>.01){let N=0;for(let O of h){let H=O.x-R,J=O.z-C,$=Math.hypot(H,J);$<.3&&(O.vx+=b/I*2.6+H/($+.1)*1.4,O.vz+=T/I*2.6+J/($+.1)*1.4,N++)}N>4&&Math.random()<.4&&(ot.play("rub"),n.fx.puff.at(k(S.x,t.y+.2,S.z),2,.3,.16))}}y=[R,C]};return he(0,.4),fs("dig"),await Lr({down(M){return y=null,v(M),!0},drag:v},()=>d>.72,()=>h.forEach(M=>{let S=Math.hypot(M.x,M.z)+.01;M.vx+=M.x/S*5,M.vz+=M.z/S*5})),ot.play(e?"sizzle":"good"),w.me.mood=e?"scared":"worry",e&&(w.me.act="kneel"),await be(.8),()=>{g=!0,r.kill(),w.me.act="idle",w.me.mood="calm",w.foc=null}},async jars(){Bh=0;let n=w.W,t=n.land.jars,e=n.land.jarAt;await he(1,.35),pt("me",e.x-.9,e.z+.9,1.75,"idle","worry"),w.rig.shot(()=>({p:k(e.x-1.6,e.y+2.5,e.z+4.2),l:k(e.x+1,e.y+.5,e.z+.2),f:50,keep:.8}),.001),w.foc=e.clone(),he(0,.4),fs("jars");let i=0,s=new Li({color:"#6f5236",roughness:.08,metalness:.1,transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),r=async(l,c)=>{if(l.done)return;l.done=1,c.remove(),i++;let h=l.j,f=[k(-1,0,.5),k(-.8,0,-.6),k(1,0,-.3),k(.6,0,1)][t.indexOf(h)].normalize(),u=k(0,1,0).cross(f),m=h.quaternion.clone();ot.play("stone"),w.me.act="reach";let x=hn(new me(KM(),s));x.position.set(h.position.x+f.x*1.3,ht(h.position.x+f.x*1.3,h.position.z+f.z*1.3)+.05,h.position.z+f.z*1.3),x.scale.setScalar(.01),await Ti(.45,g=>h.quaternion.setFromAxisAngle(u,g*1.45).multiply(m),g=>g*g),ot.play("splash"),w.rig.shake=.08;for(let g=0;g<3;g++)jM(k(h.position.x+f.x*.9,h.position.y+.25,h.position.z+f.z*.9),f);await Ti(1.1,g=>x.scale.setScalar(.2+g*1.15)),w.me.act="idle",l.ok=1},o=t.map(l=>({j:l,cls:"dot",text:"",id:"jar",pos:k(l.position.x,l.position.y+.75*l.h,l.position.z),f:r}));G.pins(o);let a=o;return await Lr({},()=>i>=2&&a.length&&Bh>=2,()=>{i=2,Bh=2}),G.pins(null),()=>{t.forEach(l=>{l.quaternion.identity()}),w.foc=null}},async look(){let n=Ao.get("slot"),t=w.W.land.isle;w.me.act="shade",w.me.face=Math.atan2(t.x-w.me.x,t.z-w.me.z),fs("look");let e=!1,i=0,s=z0(),r={down(){return e=!0,!0},up(){e=!1}};await w.rig.shot(()=>({p:s,l:k(t.x,Nt(9,7,i),t.z),f:Nt(48,11,xo(i)),keep:Nt(.62,.9,i),maxf:80,k:20}),.9),w.me.g.visible=!1;let o=nn(a=>(i=Jt(i+(e||Ds(" ","e")?a/2:-a/2.4)),G.ring(i),rt.look.vig=.24+i*.35,i>=1));return await Lr(r,()=>i>=1,()=>{i=1}),i=1,await o,G.ring(null),await be(.5),()=>{w.me.g.visible=!0,w.me.act="idle",rt.look.vig=.24}},async sunset(){let n=w.W;await he(1,.35),pt("me",-46.4,-57.6,-1.95,"sit"),w.rig.shot(()=>({p:k(-42.6,w.me.y+1.9,-54.4),l:k(-70,w.me.y+.6,-69),f:50}),.001),he(0,.4),await be(.3);let t=n.t;return await Ti(4.2,e=>{n.t=Nt(t,2.98,e),n.mist.set(0)},e=>e),await be(.4),()=>{w.me.act="idle"}},async count(){let n=w.W;n.fogK=.16,n.exK=.7;let t=n.land.masts,e=n.land.isle;n.t=2.98,w.me.g.visible=!1;let i=z0(),s=t.reduce((h,f)=>h.add(f),k()).multiplyScalar(1/t.length),r=Math.atan2(t[0].x-i.x,t[0].z-i.z),o=Math.atan2(t.at(-1).x-i.x,t.at(-1).z-i.z),a=Math.abs(Math.atan2(Math.sin(r-o),Math.cos(r-o)))*1.34;await w.rig.shot(()=>{let h=2*Math.atan(Math.tan(a/2)/rt.cam.aspect)*180/Math.PI;return{p:i,l:k(s.x,s.y*.72,s.z),f:Math.min(h,24),keep:0,k:20}},1.6),fs("count"),rt.look.vig=.4;let l=0,c=(h,f)=>{h.done||(h.done=1,l++,f.classList.add("ok"),f.firstElementChild.textContent=l,ot.play("tap"),l===t.length&&G.big(Qt.parts.mast.replace("{n}",l)))};return G.pins(t.map(h=>({pos:h,cls:"mast",text:"",id:"mast",f:c}))),await Lr({},()=>l>=t.length,()=>{l=t.length}),ot.play("good"),await be(1.2),G.pins(null),G.big(""),()=>{n.fogK=1,n.exK=1,rt.look.vig=.24,w.me.g.visible=!0}},async spear(){let n=w.W;await he(1,.35);let t=n.hp(7.4,0,1.5),e=n.hp(6.4,0,4.4),i=n.hp(0,0,.2);if(pt("lao",t.x,t.z,Math.atan2(i.x-t.x,i.z-t.z),"aim","angry"),pt("me",e.x,e.z,Math.atan2(i.x-e.x,i.z-e.z),"idle","worry"),Za("son","son2"),Ao.get("slot")>0&&!Ao.get("kept"))for(let[m,x,g]of[["r1",6.2,-3.2],["r2",7.6,-4.4],["man",5.6,6.6],["fisher",7.2,7.4]]){let d=n.hp(x,0,g);pt(m,d.x,d.z,Math.atan2(i.x-d.x,i.z-d.z),"idle","scared")}let s=n.hp(11.6,0,5.4);w.rig.shot(()=>({p:k(s.x,ht(s.x,s.z)+2.4,s.z),l:k(...Ja(1.2,3.5,.2)),f:52}),.001),w.foc=i.clone(),he(0,.4);let r=K.lao.hold(Cr(2.1)),o=!1,a={},l=[];fs("spear");let c=n.horse.legs[1],h={leg:n.hp(c.position.x+.42,2.3,c.position.z),belly:n.horse.g.localToWorld(n.horse.at(.2,Math.PI*.5,.02))},f=async m=>{if(o||a[m])return;o=!0,G.pins(null),await be(.25),K.lao.act="throwR",ot.play("whoosh"),r.visible=!1;let x=hn(oe(Cr(2.1)));l.push(x);let g=k(K.lao.x,K.lao.y+1.9,K.lao.z),d=h[m],p=k(),y=k(0,1,0),_=C=>{let b=g.clone().lerp(d,C);return b.y+=Math.sin(C*Math.PI)*.9,b};await Ti(.55,C=>{let b=_(C),T=_(Math.min(1,C+.03));p.copy(C<.97?T.sub(b):d.clone().sub(_(.95))).normalize(),x.quaternion.setFromUnitVectors(y,p),x.position.copy(b).addScaledVector(p,-1.45)},C=>C);let v=x.quaternion.clone(),M=k(1,0,0);ot.play(m==="leg"?"thud":"hollow"),w.rig.shake=m==="leg"?.12:.3,G.toast(Qt.parts[m==="leg"?"solid":"hollow"],d.clone().add(k(0,.5,0)),m==="leg"?"":"hot"),n.fx.puff.at(d,8,.6,.12);let S=0,R=m==="leg"?.5:2.2;await nn(C=>(S+=C,x.quaternion.copy(v).multiply(new xn().setFromAxisAngle(M,Math.sin(S*42)*.06*Math.exp(-S*(m==="leg"?7:1.7)))),S>R)),a[m]=1,K.lao.act="aim",r.visible=!0,o=!1,u()},u=()=>{let m=["leg","belly"].filter(x=>!a[x]).map(x=>({pos:h[x],id:x,cls:"part",text:Qt.parts[x],f:()=>f(x)}));m.length&&G.pins(m)};return u(),await Lr({},()=>a.leg&&a.belly,()=>{a.leg=a.belly=1,G.pins(null)}),K.lao.act="pointUp",()=>{K.lao.arms[0].hand.remove(r),w.foc=null}},async inspect(){let n=K.sinon2.g.visible?"sinon2":"sinon",t=K[n];w.me.g.visible=!1,await w.rig.shot(()=>({p:k(t.x+Math.sin(t.yaw+.25)*3.3,t.y+1.15,t.z+Math.cos(t.yaw+.25)*3.3),l:k(t.x,t.y+.86,t.z),f:40,keep:.3}),.9);let e=null,i=k(),s={eyes:()=>t.head.localToWorld(i.set(0,.09,.12)).clone(),hands:()=>t.arms[0].hand.getWorldPosition(i).clone(),feet:()=>k(t.x,t.y+.1,t.z)};for(G.quiet();!e||e==="hands";)if(fs("inspect"),e=null,G.pins(["eyes","hands","feet"].map(o=>({pos:s[o],id:o,cls:"part",text:Qt.parts[o],f:()=>{e=o}}))),await nn(()=>e||ne.keys.has("1")&&(e="eyes")||ne.keys.has("2")&&(e="hands")||ne.keys.has("3")&&(e="feet")),ne.keys.clear(),G.pins(null),G.tip(""),ot.play("pick"),e==="hands"){let o=s.hands().clone();w.rig.shot(()=>({p:k(t.x+Math.sin(t.yaw+.3)*1.5,o.y+.25,t.z+Math.cos(t.yaw+.3)*1.5),l:o,f:40,keep:.3}),.7),await G.line("",Qt.parts.handsText),await G.more(),G.quiet(),w.rig.shot(()=>({p:k(t.x+Math.sin(t.yaw+.25)*3.3,t.y+1.15,t.z+Math.cos(t.yaw+.25)*3.3),l:k(t.x,t.y+.86,t.z),f:40,keep:.3}),.7)}Ao.set("saw",e);let r=e==="eyes"?s.eyes():s.feet();return e==="eyes"&&(t.look=Math.atan2(Wt.horse[0]-t.x,Wt.horse[1]-t.z)),await w.rig.shot(()=>({p:k(r.x+Math.sin(t.yaw+.35)*(e==="eyes"?1.05:1.5),r.y+(e==="eyes"?.05:.42),r.z+Math.cos(t.yaw+.35)*(e==="eyes"?1.05:1.5)),l:r.clone().add(k(0,.05,0)),f:38,keep:.3}),.8),()=>{w.me.g.visible=!0}}},Ao=null,Hh=n=>{Ao=n},Bh=0,KM=()=>{let n=new aa(1,40).rotateX(-Math.PI/2),t=n.attributes.position;for(let e=1;e<t.count;e++){let i=e/40*6.283,s=.82+.14*Math.sin(i*3+1)+.09*Math.sin(i*5)+.05*Math.sin(i*9+2);t.setXYZ(e,t.getX(e)*s,0,t.getZ(e)*s)}return t.setXYZ(t.count-1,t.getX(1),0,t.getZ(1)),n};function jM(n,t){let i=new Vt;i.ink("#cfe6ee",0,{glow:.1}).ball(.045,5,4);let s=hn(new On(i.build(),w.W.horse.neck.material,26)),r=new De,o=Array.from({length:26},()=>({p:n.clone().add(k((Math.random()-.5)*.3,Math.random()*.3,(Math.random()-.5)*.3)),v:k(t.x*(1+Math.random()*2)+Math.random()-.5,1+Math.random()*2,t.z*(1+Math.random()*2)+Math.random()-.5),s:.4+Math.random()})),a=0;nn(l=>(a+=l,o.forEach((c,h)=>{c.v.y-=9*l,c.p.addScaledVector(c.v,l),r.position.copy(c.p),r.scale.setScalar(c.s*Math.max(0,1-a)),r.updateMatrix(),s.setMatrixAt(h,r.matrix)}),s.instanceMatrix.needsUpdate=!0,a>1?(s.removeFromParent(),Bh+=.34,!0):!1))}var di={see:3,hear:2,guess:1},Gh=12,Co=n=>Math.max(0,Math.min(Gh,n)),V0=n=>({R:4,trust:n,lao:0,laoOK:!1}),QM=n=>n.id==="omen"?0:n.side<0?n.id==="sinon"?-2:-1:1;function H0(n,t){let e=QM(t);return t.side>0&&(n.lao=e),n.R=Co(n.R+e),e}function G0(n){let t=-1-(n.laoOK?0:n.lao);return n.R=Co(n.R+t),t}function W0(n,t,e,i){if(i===e.src){let s=t.side>0?1:{see:0,hear:1,guess:2}[e.src];return t.side>0&&e.src==="see"&&(n.laoOK=!0),n.R=Co(n.R+s),n.trust=Math.min(4,n.trust+1),{ok:!0,d:s}}return n.trust--,n.R=Co(n.R-1),{ok:!1,d:-1}}function X0(n,t,e,i,s){if(di[i.stamp]>di[s.src])return n.trust--,n.R=Co(n.R-2),{k:"bust",d:-2};let r=i.stamp==="see"&&e.crit.includes(i.id),o=t.topic==="any"||s.topic===t.topic||e.crit.includes(i.id),a=s.lean!==t.side,l=di[i.stamp],c="ok";di[i.stamp]<di[s.src]?c=i.stamp==="hear"?"confused":"under":i.stamp==="guess"&&(c="honest"),s.weak?(l=1,c="cassandra"):o?a&&e.src==="see"&&i.stamp!=="see"&&(l=1,c="weaker"):(l=1,c="offTopic"),r&&(l+=a?1:0,c=a?"crit":"back",a||(n.laoOK=!0));let h=l*s.lean;return n.R=Co(n.R+h),{k:c,d:h,won:c!=="bust"}}var q0=n=>n.R>Gh/2&&n.trust>=2,Y0=(n,t,e)=>{let i=s=>t.some(r=>r.won&&r.stamp==="see"&&s(r));return i(s=>e[s.id].topic==="belly"&&e[s.id].src==="see")&&i(s=>s.id==="masts")&&q0(n)},$0=(n,t)=>t==="open"?"legend":t==="trap"?"trap":q0(n)?{shut:"year11",chop:"opened",cliff:"cliff"}[t]:"unbelieved";var Vn=Qt.lines,Ro=Qt.ui,Io=null,Po=[];function eb(n){N0(4),w.me.shield.scale.setScalar(.001),Po.forEach(t=>t.kill()),Po=[],Po.push(w.W.fire(k(27.2,ht(27.2,-.7)+1.25,-.7),.01,{bare:!0,light:.34,pri:80}));for(let[t,e]of[[24.6,-7.6],[24.8,8]]){let i=k(t,ht(t,e)+.1,e),s=new Vt;s.ink("#5c4030",W.wood);for(let o=0;o<5;o++)s.at(Math.cos(o*1.26)*.22,.18,Math.sin(o*1.26)*.22,-o*1.26,0,.9).cyl(.07,.06,.8,6,{y:-.3}).end();hn(oe(s)).position.copy(i),Po.push(w.W.fire(i.clone().add(k(0,.3,0)),1.1,{light:1.1}))}Io=Ai(["g1","g2","g3","g4"]),Io.set(n.trust),w.foc=k(30,0,0)}var Z0=()=>{Po.forEach(n=>n.kill()),Po=[],Io?.kill(),Io=null},Wh=null,Xh=()=>{Wh&&(Wh.talking=!1),Wh=null},ed=()=>Vi.some(n=>K[n].side<0)?"crowd":"wait",nb={crowd:"r1"},Ka=n=>n==="sinon"?"sinon2":nb[n]||n;async function Gi(n,t,e={}){Xh(),e.wide?w.rig.shot(mn("wide"),.9):n==="me"?w.rig.shot(mn("me"),.8):n==="crowd"?(w.rig.shot(mn(e.right?"wait":ed()),.8),Vi.filter(s=>K[s].side<0).slice(0,4).forEach((s,r)=>K[s].act=r%2?"cheer":"talk")):n&&w.rig.shot(Hs.speaker(Ka(n)),.8);let i=n?K[Ka(n)]:null;i?.g.visible&&(i.talking=!0,Wh=i),await G.line(n,t),Xh(),await G.more(),n==="crowd"&&Vi.forEach(s=>K[s].act="idle")}async function Lo(n,t){let e=V0(n.trust),i=[...n.cards],s=()=>{G.meter(e.R,Gh,e.trust),n.trust=e.trust},r=n.plays+Math.floor(Math.random()*3);s(),await be(.4);let o=async u=>{s(),u&&(w.rig.shot(mn("wide"),.8),G.quiet(),ot.play(u>0?"good":"crowd"),await Promise.race([F0(e.R),be(2.4)]))},a=()=>{Io.set(e.trust),ot.play("snuff")};for(let u of Qt.council){let m=u.variants.filter(v=>v.if&&(v.if==="threw"?t.get("threw"):n.cards.some(M=>M.id===v.if))),x=u.variants.filter(v=>!v.if),g=m[0]||x[r%x.length],d=Ka(g.who),p=K[d];if(u.id==="omen"){u.snakes!==!1&&(G.quiet(),await ja(),await G.line("",Vn.snakes),await G.more(),G.quiet(),await he(1,.5),ja.end(),Za("lao","son","son2"),w.foc=k(30,0,0),w.rig.shot(mn("wide"),.001),he(0,.5));let v=e.lao&&!e.laoOK,M=G0(e);v&&(await G.line("",Vn.laoFall),await G.more()),await o(M)}let y=p&&[p.x,p.z,p.yaw];if(g.who!=="crowd"){p.out=!0;let v=u.side>0?[29,1.1]:Qf.speak;w.rig.shot(mn("wide"),.9),await Promise.race([Bi(p,...v,{sp:3,face:Math.atan2(w.me.x-v[0],w.me.z-v[1])}),be(2)])}p&&(p.mood=u.side>0?"angry":g.who==="sinon"?"sly":"happy"),await Gi(g.who,g.say),await o(H0(e,u)),w.rig.shot(g.who==="crowd"?mn(ed()):Hs.speaker(d),.8),await G.line(g.who,g.say,0);let _=await G.askSeal(Vn.askSeal,Ro.sealsAsk,Ro.skipAsk);if(_){ot.play("stamp");let v=W0(e,u,g,_);if(s(),Io.set(e.trust),v.ok?(ot.play("crack"),p&&(p.mood="worry"),await Gi(g.who,g.yes)):(a(),w.rig.shake=.2,await Gi(g.who,g.no2&&_==="hear"?g.no2:g.no)),await o(v.d),e.trust<=0)return Xh(),f("prisoner")}if(i.length){w.rig.shot(g.who==="crowd"?mn(ed()):Hs.speaker(d),.8),await G.line(g.who,g.say,0);let v=await G.askCard(Vn.askCard,i,Ro.keepCard);if(v&&(i.splice(i.indexOf(v),1),await l(v,u,g),e.trust<=0))return Xh(),f("prisoner")}g.who!=="crowd"&&(p.out=!1,Vi.includes(d)?(G.quiet(),Fh(!1)):y&&Bi(p,y[0],y[1],{face:y[2],sp:2.6}))}async function l(u,m,x){let g=Qt.cards[u.id];w.me.act="point",await Gi("me",Mn(Ro.claim,{say:Qt.seals[u.stamp].say,fact:g.fact})),w.me.act="idle";let d=X0(e,m,x,u,g);u.won=d.won,u.result=d.k;let p=Ro.notes,y=g.lean>0;if(d.k==="bust")u.note=p.bust,ot.play("crack"),w.rig.shake=.35,a(),s(),await Gi(g.lean<0||m.id==="lao"?"crowd":x.who,g.bust||Vn.confused);else if(d.k==="crit")u.note=Mn(p.crit,{who:Qt.cast[x.who]}),ot.play("good"),x.who!=="crowd"&&(K[Ka(x.who)].act="shrug"),await Gi(x.who,x.reply),x.who!=="crowd"&&(K[Ka(x.who)].act="idle");else if(d.k==="back")u.note=p.back,ot.play("good"),await Gi(x.who,x.reply);else if(d.k==="ok")u.note=y?p.careful:p.open,await Gi(y?"":"crowd",y?Vn.agree[e.R%3]:Vn.toOpen,{wide:y});else{u.note={weaker:p.weaker,offTopic:p.offTopic,cassandra:p.cassandra,honest:p.honest,confused:p.under,under:p.under}[d.k];let _={weaker:Vn.weaker,offTopic:Vn.offTopic,cassandra:Vn.cassandra,honest:Vn.guessOnly,under:Vn.guessOnly,confused:Vn.confused}[d.k];await Gi(d.k==="weaker"?x.who:"crowd",_)}await o(d.d)}ot.play("gong"),await Gi("king",Vn.final);let c=Y0(e,n.cards,Qt.cards);G.line("king",Vn.final,0),await be(.05);let h=await G.choose(Qt.choices.map(u=>({text:u.text,off:u.id==="trap"&&!c,note:u.id==="trap"&&!c?Ro.trapNote:""})));return n.decision=Qt.choices[h].id,n.score=e.R,f($0(e,n.decision));function f(u){return G.show("#meter",!1),G.quiet(),u}}Lo.stage=eb;async function ja(){await he(1,.5);let n=[-29.5,15.5];pt("lao",...n,-1.2,"idle","scared"),pt("son",n[0]+1,n[1]-1.3,-1.4,"fear","scared"),pt("son2",n[0]+.9,n[1]+1.4,-1.2,"fear","scared"),w.foc=k(n[0],0,n[1]),w.rig.shot(()=>({p:k(-22.4,2.6,8.2),l:k(-30.4,1.9,15.4),f:46}),.001),ot.play("snake");let t=new Vt;t.ink("#1f3a38",W.leaf).ball(.3,9,6,{sy:.9,sz:1.25}).ink("#c9a24a",W.metal).ball(.22,8,4,{y:.11,sy:.7,sz:1.2});let e=64,i=[0,1].map(()=>{let h=hn(new On(t.build(),w.W.horse.neck.material,e));return h.castShadow=!0,h.frustumCulled=!1,h}),s=[0,1].map(()=>{let h=new Vt;h.ink("#2a4c46",W.leaf).ball(.4,11,8,{sz:1.65,sy:.72}).ink("#ffcf4a",0,{glow:1}).ball(.07,6,5,{x:-.24,y:.14,z:.34}).ball(.07,6,5,{x:.24,y:.14,z:.34}),h.ink("#8f2f22");for(let f=0;f<6;f++)h.at(0,.24,.1-f*.16,0,-.5).box(.05,.38-f*.04,.14,{tx:.01,tz:.02}).end();return hn(oe(h))}),r=(h,f,u,m)=>{let x=h?1:-1,g=Jt((f-.45)/.55),d=g*11*x+m*.5,p=Nt(1.7,1.05,g),y=.3+g*2.6+Math.sin(m*2+f*9)*.06,_=n[0]-15+f/.45*13.3,v=n[1]+x*(4.6-Math.min(1,f/.45)*2.9)+Math.sin(f*16-m*3)*.7;return f<.45?k(_,Math.max(ht(_,v)+.15,-.25)+Math.abs(Math.sin(f*13-m*2))*.5,v):k(n[0]+Math.cos(d+3.1)*(p+h*.25),ht(...n)+y-h*.35,n[1]+Math.sin(d+3.1)*(p+h*.25))},o=new De,a=0,l=0,c=!1;ja.end=()=>{c=!0,[...i,...s].forEach(h=>h.removeFromParent())},nn(h=>{a+=h,l=Math.min(1,a/3.2);for(let f=0;f<2;f++){let u=Math.min(1,l*1.05);for(let g=0;g<e;g++){let d=u-(1-g/e)*.92,p=d<0?k(0,-20,0):r(f,Math.min(1,d),l,a),y=r(f,Math.min(1,Math.max(0,d+.02)),l,a);o.position.copy(p),o.lookAt(y),o.scale.setScalar(.35+.75*Math.sin(Math.min(1,g/e*1.15+.08)*Math.PI*.62)),o.updateMatrix(),i[f].setMatrixAt(g,o.matrix)}i[f].instanceMatrix.needsUpdate=!0;let m=r(f,u,l,a),x=r(f,Math.max(0,u-.03),l,a);m.y+=.25+(l>.95?.4+Math.sin(a*1.7+f)*.15:0),s[f].position.copy(m),s[f].lookAt(m.clone().multiplyScalar(2).sub(x))}return l>.5&&(K.lao.act=K.son.act=K.son2.act="writhe"),c}),he(0,.5),await be(2.4),ot.play("bad"),w.rig.shake=.3,await be(1)}var Ne=Math.PI,sn=2.1,rd=0,od=[],Wi=null,Do=n=>od.push(n),tg=()=>{if(rd++,od.forEach(t=>t()),od=[],Wi?.kill(),Wi=null,Z0(),Eo(),K.me.g.visible=!1,K.me.shield.scale.setScalar(1),K.me.fixY=!1,w.dyn)for(let t of[...w.dyn.children])t.removeFromParent();let n=w.W.horse;n.open(0),n.inside.visible=!1,n.side.visible=!0,n.g.visible=!0,n.g.rotation.set(0,Ba,0),n.g.position.set(Wt.horse[0],ht(...Wt.horse),Wt.horse[1]),w.W.land.lintel.visible=!0,w.W.land.rubble.visible=!1,w.W.beaconF.want=0,w.W.fleet.set(0),rt.look.warm=0,rt.look.vig=.24,w.W.exK=1,w.W.fogK=1,w.W.land.door(0)},Qa=()=>{tg(),w.W.t=0,w.W.mist.set(1),w.W.altar.want=1,w.W.prints.set(!1)},Ci=n=>{let t=rd,e=0;nn(i=>t!==rd?!0:(e+=i,n(e,i),!1))},bn=(n,t,e=50,i=9,s)=>{let r=w.t;w.rig.shot(()=>{let o=ph(Jt((w.t-r)/i));return{p:s?k(...n).lerp(k(...s),o):k(...n),l:k(...t),f:e}},.001)},Ws=(n,t=0,e=Ne/2)=>{let i=w.W.horse.g;i.position.set(n,n>34?sn:ht(n,t),t),i.rotation.set(0,e,0),i.updateMatrixWorld(!0)},Nn=(n,t,e,i=1,s={})=>{let r=w.W.fire(k(n,t,e),i,s);return Do(()=>r.kill()),r},Gs=()=>{w.W.land.lintel.visible=!1,w.W.land.rubble.visible=!0},ib=new Li({color:"#b99a62",roughness:1}),qh=(n=.045)=>{let t=d0(ib,n);return hn(t),t};function nd(n,t,e,i){let s=["man","r1","r3","r5","r6","fisher","r2","r4"],r=[qh(),qh()];for(let[l,c]of s.entries())pt(c,0,0,Ne/2,"pull",l%3?"happy":"calm").yaw=Ne/2;for(let l of["woman","elder","boy","old"])pt(l,0,0,Ne/2,l==="boy"?"cheer":"idle","happy");let o=n,a=w.W;Ci((l,c)=>{let h=i?i(l):Nt(n,t,Jt(l/e));Ws(h),a.horse.roll(h-o);let f=c?(h-o)/c:0;o=h,s.forEach((m,x)=>{let g=K[m];g.x=h+8.2+(x>>1)*1.35,g.z=(x%2?1:-1)*1.05,g.y=g.x>34?sn:ht(g.x,g.z),g.yaw=Ne/2,g.fixY=!0,g.sp=Math.min(1.6,f),g.act=f>.05?"drag":"pull"}),[["woman",-2.2,3.7],["elder",-4.5,-3.9],["boy",3.5,3.9],["old",1,-4.1]].forEach(([m,x,g])=>{let d=K[m],p=h+x>32&&h+x<43;d.x=p?h+x-12:h+x,d.z=g,d.yaw=Ne/2,d.sp=Math.min(1.5,f)});let u=a.horse.g.position.y;r.forEach((m,x)=>{let g=x?1:-1;m.set(k(h+5.3,u+.85,g*.9),k(h+13.2,u+1.15,g*1.05))})})}var J0=(n,t,e,i,s="idle",r="happy",o=0,a=2*Ne)=>e.forEach((l,c)=>{let h=o+c/e.length*a,f=n+Math.sin(h)*i*(1+c%2*.14),u=t+Math.cos(h)*i;pt(l,f,u,Math.atan2(n-f,t-u),Array.isArray(s)?s[c%s.length]:s,r)});function sb(n,t=.6){let e=w.W,i=e.horse;Ws(n);let s=i.g.localToWorld(k(0,3.25,.5)),r=sn+zs,o=qh(.03);o.set(k(s.x,s.y+.6,s.z),k(s.x,r,s.z)),o.visible=!1,Nh.forEach((a,l)=>{let c=pt(a,s.x,s.z,-Ne/2,"climb");c.g.visible=!1,c.fixY=!0,c.y=s.y-.4}),Ci(a=>{let l=Jt((a-t)/.9);i.open(ph(l)),o.visible=l>.7,Nh.forEach((c,h)=>{let f=K[c],u=a-t-1-h*1.25;if(!(u<0))if(f.g.visible=!0,u<1)f.y=Nt(s.y-.9,r,u),f.x=s.x,f.z=s.z,f.act="climb";else if(u<1.5){let m=(u-1)/.5;f.act="idle",f.x=s.x-.2,f.z=Nt(s.z,3.4+h*.2,m),f.y=Nt(r,sn,m*m)+Math.sin(m*Ne)*.35,f.yaw=-.3}else{f.y=sn,f.sp=u>2?2:0;let m=Math.max(0,u-2)*2;f.x=Math.max(44+h*1.1,s.x-.2-m),f.yaw=u>2?-Ne/2:0,f.x<=44+h*1.1+.01&&(f.sp=0),f.act="idle"}})})}var rb=n=>{for(let[t,e,i,s]of[[46,9,-13,7],[54,11,14,9],[63,11,-16,8],[70,14,8,10],[39,11.2,11,5],[80,15,-8,11],[48,10,30,7],[50,10,-32,7]])Nn(t,e,i,s,{light:2.4})},eg=(n,t,e,i,s=2,r=.32)=>n.ink(["#b9814b","#a26d3d","#8f5d33","#a5321f"][Math.floor(B(4))],W.plankZ).at(t,e,i,B(6.28),B(-.5,.5),B(-.4,.4)).box(r,.1,s,{b:.02}).end();function K0(n,t,e,i){In(12);let s=new Vt,r=0;for(let o=0;o<64;o++){let a=B(6.28),l=Math.sqrt(B())*6.5,c=n+Math.cos(a)*l,h=t+Math.sin(a)*l*1.3;eg(s,c,Math.max(.25,ht(c,h)+.5)+B(.5),h,B(.9,2.8),B(.2,.5))}for(let o=0;o<9;o++){let a=B(6.28),l=B(1,5),c=n+Math.cos(a)*l,h=t+Math.sin(a)*l;Vf(s,c,Math.max(.4,ht(c,h)+.65)+.2,h,B(6.28),1.5)}for(let o=0;o<6;o++){let a=B(6.28),l=B(1.5,5),c=n+Math.cos(a)*l,h=t+Math.sin(a)*l;s.ink(o%2?"#c98d3a":"#26334f",W.metal).at(c,Math.max(.4,ht(c,h)+.7),h,B(6.28),B(.2,.9)).lathe([[.52,0],[.48,.05],[.2,.13],[.001,.16]],22).end()}hn(oe(s))}var ze=(()=>{let n=k(-.92,0,-.39).normalize();return{d:n,yaw:Math.atan2(n.x,n.z),at:t=>[Wt.cape[0]+n.x*t*1.12,-62+n.z*t]}})(),j0=()=>{let n=new Vt;return n.ink("#6b4022",W.wood).cyl(.022,.028,.95,7,{y:-.25}).ink("#c98d3a",W.metal).prism([[-.02,-.09],[.26,-.17],[.3,0],[.26,.17],[-.02,.09]],.04,{y:.62,z:-.02}),n},ng={e_pull(){let n=w.W;n.t=4,Gs(),nd(11,21,9),Wi=Ai(["g1","g2","g3","g4"]),[[25.5,-5.6],[31,5.4],[17,5.8],[30.6,-5.2]].forEach(([t,e],i)=>{pt("g"+(i+1),t,e,i%2?Ne:0,"torch"),He("g"+(i+1),"torch")}),Wi.set(4),bn([16.5,2.9,13.2],[25.5,5,-1],54,12,[19.5,3.1,11.8]),ot.play("rope")},e_stuck(){let n=w.W;n.t=4,Gs();let t=[0,1.1,2.2,3.3];nd(0,0,1,i=>{let s=32.4;for(let r of t)s+=.55*ph(Jt((i-r)/.35))-.18*Jt((i-r-.35)/.5);return s});let e=0;Ci(i=>{e<4&&i>t[e]+.3&&(e++,ot.play("thud"),ot.play("clank"),w.rig.shake=.3,n.fx.puff.at(k(37,4,3),10,1.2,.4),n.fx.puff.at(k(37,4,-3),10,1.2,.4));let s=Math.max(0,i-(t[e-1]??-9)-.3);n.horse.g.rotation.x=Math.sin(s*22)*.02*Math.exp(-s*5)}),Nn(44,sn+.1,-6,.8),Nn(44.5,sn+.1,6.5,.8),bn([50,3.1,4.4],[37,6.6,-.4],58,8,[48.6,3.1,4])},e_night(){let n=w.W;n.t=4,Gs(),$a(),sb(58),["r2","r5","elder","woman"].forEach((t,e)=>{let i=pt(t,52.2+e*1.9,7.8+e%2*1.1,1+e,"lie");i.fixY=!0,i.y=sn}),Nn(50.5,sn+.05,6.2,.6,{light:.9}),Nn(66,sn+.05,-6,.7),n.exK=1.15,bn([48.4,4.2,9.6],[57.4,3.7,2.2],52,10,[49.6,3.9,8.4]),ot.play("creak")},e_fleet(){let n=w.W;n.t=4,Gs(),Ws(58),rb(),rt.look.warm=.5,Ci(e=>n.fleet.set(Jt(.45+e*.075))),n.fogK=.6,bn([-62,6.5,17],[20,9.5,-1],40,12,[-57,5.8,15])},e_cas(){let n=w.W;n.t=4,Gs(),Ws(58,1),pt("cas",47.6,-5.4,-2.1,"idle","sad"),K.cas.fixY=!0,K.cas.y=sn,Nn(52,sn+.05,5,.8),Nn(50.4,sn+.05,-8.6,.6),J0(58,1,["r1","r3","r4","r6","boy"],7,"cheer","happy",.3,3),w.rig.shot(Hi("cas",2.6,.22,42),.001)},e_dawn(){let n=w.W;n.t=.12,n.mist.set(.7),n.horse.open(1),n.horse.inside.visible=!1;let t=n.hp(0,3.6,.5),e=n.hp(0,zs,.5);qh(.03).set(t,e);let s=n.hp(5.2,0,3.4);pt("me",s.x,s.z,Math.atan2(t.x-s.x,t.z-s.z),"idle","worry").lookY=-.2;for(let[a,l,c]of[["patrol",6.4,5],["elder",7.4,1.4],["r1",8,4]]){let h=n.hp(l,0,c);pt(a,h.x,h.z,Math.atan2(t.x-h.x,t.z-h.z),"idle","scared")}let r=n.hp(7,0,-4.6),o=n.hp(.6,2.9,1.2);bn([r.x,ht(r.x,r.z)+1.5,r.z],o.toArray(),54,10)},e_steps(){let n=w.W;n.t=.2,n.mist.set(.6),n.horse.open(1),n.prints.away([-11.5,3],[-31.5,16],5),pt("me",-14.2,2.2,-1,"kneel","worry"),bn([-8.2,4.4,-.6],[-24,.4,11],52,9,[-10.5,4,1.4])},e_wall(){let n=w.W;n.t=1.1,n.mist.set(0),n.fleet.set(1),n.land.door(1),pt("me",22,4.4,-Ne/2-.1,"shade","worry"),pt("patrol",23.4,2.4,-Ne/2,"spear","worry"),pt("look",24,6.6,-Ne/2,"spear","sad"),Ci(()=>n.fleet.set(1)),bn([28.8,5.3,8],[-30,1.6,-3],46,12,[27.4,4.9,7.4])},e_axe(){let n=w.W;n.t=4;let t=id(),e=j0();for(let[r,o]of[["man",-.9],["r1",1]]){let a=t.p(3.2,o);pt(r,a.x,a.z,t.yaw+Ne,"axe","angry");let l=oe(j0());K[r].hold(l),Do(()=>l.removeFromParent())}sd(t),ob(t);let i=0;Ci(r=>{if(r>i*.8+.44){i++,ot.play("chop"),w.rig.shake=.14;let o=n.horse.g.localToWorld(n.horse.at(.25,2*Ne*.74,.2));n.fx.puff.at(o,8,1,.14)}});let s=t.p(9.4,5.6);bn([s.x,s.y+3,s.z],t.c.clone().add(k(0,-1.5,0)).toArray(),50,8)},e_open(){let n=w.W;n.t=4;let t=id();n.horse.side.visible=!1,n.horse.inside.visible=!0,sd(t);let e=t.p(3.1,1.7);pt("me",e.x,e.z,t.yaw+Ne,"torchUp","scared"),He("me","torch");let i=Ai(["me"],{light:.7,pri:60});Do(()=>{i.kill(),He("me")}),i.F[0].want=1,i.F[0].k=1;let s=Nn(...t.c.clone().addScaledVector(t.n,.9).toArray(),.3,{bare:!0,light:.5,pri:90});In(4);let r=new Vt;for(let l=0;l<7;l++){let c=t.p(2.4+B(1.2),B(-2,2));eg(r,c.x,c.y+.12,c.z,B(1,1.8))}hn(oe(r));let o=t.p(5.2,-1.6),a=t.c.clone();bn([o.x,t.c.y+.2,o.z],[a.x,a.y+.1,a.z],42,7)},e_quiet(){let n=w.W;n.t=4;let t=id();n.horse.side.visible=!1,n.horse.inside.visible=!0,sd(t);let e=new Vt;for(let o=0;o<16;o++){let a=o/16*2*Ne;e.ink(o%5?["#7f9a4a","#66823a"][o%2]:"#e8b0a0",W.leaf).at(Math.cos(a)*.2,.02*Math.sin(o*3),Math.sin(a)*.2,-a,.4,o).box(.06,.03,.13,{tx:.02}).end()}let i=oe(e),s=t.p(5.2,.2);pt("fisher",s.x,s.z,t.yaw+Ne+.2,"down","sad"),K.fisher.hold(i),i.position.y=-.1,Do(()=>i.removeFromParent()),[["woman",6.2,-1.5],["r1",6.6,1.5],["r2",7.6,.4],["man",6,2.7],["r5",7.6,-2.6],["elder",5.6,-2.7]].forEach(([o,a,l],c)=>{let h=t.p(a,l);pt(o,h.x,h.z,t.yaw+Ne,c%2?"down":"idle","sad")}),Ci(o=>{if(o>1.8&&K.fisher.act!=="kneel"&&(K.fisher.act="kneel"),o>2.6&&i.parent!==w.dyn){hn(i);let a=t.p(4.75,.2);i.position.set(a.x,a.y+.06,a.z),i.quaternion.identity()}});let r=t.p(2.5,-1.3);bn([r.x,r.y+2.5,r.z],[s.x,s.y+.85,s.z],50,9)},e_push(){let n=w.W;n.t=4;let t=["man","r1","r3","r5","r6","fisher","r2","patrol","r4","woman"];t.forEach(i=>{pt(i,0,0,0,"reach","worry"),K[i].fixY=!1}),K.patrol.spear.visible=!1,Wi=Ai(["g1","g2","g3","g4"]),[[-41,-52.5],[-49.5,-54],[-38,-66],[-47,-71]].forEach(([i,s],r)=>pt("g"+(r+1),i,s,Math.atan2(-46-i,-61-s),"torch")),["g1","g2","g3","g4"].forEach(i=>He(i,"torch")),Wi.set(4);let e=-4.5;Ci(i=>{let s=Nt(-4.5,1.8,Jt(i/9)),[r,o]=ze.at(s);Ws(r,o,ze.yaw),n.horse.g.position.y=ht(r,o),n.horse.roll(s-e),e=s,t.forEach((a,l)=>{let c=K[a],h=6.4+(l/4|0)*.8,f=(l%4-1.5)*1.05;c.x=r-ze.d.x*h+ze.d.z*f,c.z=o-ze.d.z*h-ze.d.x*f,c.yaw=ze.yaw,c.sp=i<9?.75:0,c.act="reach"})}),bn([-33.5,14.6,-46],[-46,13.2,-62],54,12,[-35,14.2,-48]),ot.play("rope")},e_fall(){let n=w.W;n.t=4;let t=n.horse.g,e=k(1,0,0),i=!1;["man","r1","r3","fisher","r5"].forEach((a,l)=>{let[c,h]=ze.at(3.5+l%2),f=(l-2)*1.5;pt(a,c+ze.d.z*f,h-ze.d.x*f,ze.yaw,"reach","scared")}),Nn(...(()=>{let[a,l]=ze.at(5);return[a+3,ht(a+3,l+4)+.1,l+4]})(),.9,{pri:9}),Ci(a=>{let l=Jt((a-.7)/1.75),c=l*l,h=10.4+l*9.5,[f,u]=ze.at(h);if(t.position.set(f,Nt(9.4,.4,c)+Math.sin(Math.min(1,l*3)*Ne)*.3,u),t.rotation.set(0,ze.yaw,0),t.rotateX(l*1.9+Jt(a/.7)*.16),l>=1&&!i){i=!0,t.visible=!1,ot.play("crash"),w.rig.shake=.9;let[m,x]=ze.at(19.5);K0(m,x);for(let g=0;g<9;g++)n.fx.puff.at(k(m+B(-3,3),.8,x+B(-3,3)),12,4.5,1.1)}});let[s,r]=ze.at(31),o=k(ze.d.z,0,-ze.d.x);bn([s+o.x*17,5.4,r+o.z*17],[ze.at(15)[0],6,ze.at(15)[1]],52,9),n.fogK=.5},e_rocks(){let n=w.W;n.t=4,n.horse.g.visible=!1;let[t,e]=ze.at(19.5);K0(t,e);let[i,s]=ze.at(27),r=k(ze.d.z,0,-ze.d.x);Nn(t-ze.d.x*2,2.4,e-ze.d.z*2,.2,{bare:!0,light:1.3,boost:1.4,pri:90}),n.exK=1.2,bn([i+r.x*4,2.3,s+r.z*4],[t,.5,e],46,12,[i+r.x*1,2,s+r.z*1])},e_court(){let n=w.W;n.t=4,Gs(),Ws(58),J0(58,0,["man","woman","boy","r1","r2","r3","r4","r5"],6.4,["cheer","talk","cheer","wave"],"happy",-2.3,4.6),pt("me",50.6,4.6,-2.2,"idle","calm"),Nn(52.5,sn+.05,-6,1),Nn(61,sn+.05,7,1),Nn(66,sn+.05,-7,.9);for(let t in K)K[t].g.visible&&(K[t].fixY=!0,K[t].y=sn);w.rig.shot(()=>({p:k(47.6,4.1,9.2),l:k(56.8,4.7,.4),f:54}),.001)},e_ring(){let n=w.W;n.t=4,Gs(),$a(),Ws(58),n.horse.open(1);let t=57.6,e=4.6;Nh.forEach((s,r)=>{let o=r/4*2*Ne+.6;pt(s,t+Math.sin(o)*1,e+Math.cos(o)*.8,o,r%2?"fear":"up","scared")});let i=[...D0,"patrol","me"];i.forEach((s,r)=>{let o=-Ne/2+(r+.5)/i.length*Ne,a=t+Math.sin(o)*4.6,l=e+Math.cos(o)*3.7;pt(s,a,l,Math.atan2(t-a,e-l),"guard","angry")}),K.patrol.spear.visible=!0,Wi=Ai(["g1","g2","g3","g4"]),[[51.8,4],[63.6,4.4],[54.2,9.6],[61.4,9.6]].forEach(([s,r],o)=>{pt("g"+(o+1),s,r,Math.atan2(t-s,e-r),"torch"),He("g"+(o+1),"torch")}),Wi.set(4);for(let s in K)K[s].g.visible&&(K[s].fixY=!0,K[s].y=sn);ot.play("metal"),bn([50.6,7.9,13.2],[57.8,2.9,3.2],50,10,[51.6,6.9,12.2])},e_beacon(){let n=w.W,t=n.land.beacon;n.t=4,pt("me",t.x+1.9,t.z+1.4,Math.atan2(-1.9,-1.4),"torchUp","calm"),He("me","torch");let e=Ai(["me"],{pri:9});Do(()=>{e.kill(),He("me")}),e.F[0].want=1,Ci(i=>{n.beaconF.want=i>1?1:0,n.fleet.set(Jt(.6+i*.05))}),Do(()=>{n.beaconF.want=0}),n.fogK=.5,bn([t.x-1.6,t.y+1.6,t.z-9.5],[t.x+1.4,t.y-1.2,t.z+12],54,12,[t.x-.8,t.y+1.2,t.z-8.2])},e_cell(){Q0();let n=pt("me",45.9,-11.4,.9,"sit","sad");He("me"),n.fixY=!0,n.y=sn,n.lookY=.25,Ws(20),bn([49.6,3.5,-9.4],[46.2,2.9,-11.4],52,9)},e_window(){Q0();let n=pt("me",47,-9.7,.25,"reach","scared");He("me"),n.fixY=!0,n.y=sn,nd(36,53,9);let t=0;Ci(e=>{!t&&e>3.4&&(t=1,ot.play("clank"))}),bn([47.9,3.75,-12.7],[49.2,4.9,-2],56,9)}};function id(){let n=w.W,t=n.horse,e=t.g.localToWorld(t.at(.25,2*Ne*.75,0)),i=t.g.localToWorld(k(0,e.y-t.g.position.y,.25)),s=e.clone().sub(i).setY(0).normalize(),r=k(s.z,0,-s.x);return{c:e,n:s,yaw:Math.atan2(s.x,s.z),p:(o,a)=>{let l=e.clone().setY(0).addScaledVector(s,o-1.4).addScaledVector(r,a);return l.y=ht(l.x,l.z),l}}}var sd=n=>{Wi=Ai(["g1","g2","g3","g4"]),[[4.6,-4.4],[4.8,4.6],[7.6,-4.4],[7.8,5]].forEach(([t,e],i)=>{let s=n.p(t,e),r="g"+(i+1);pt(r,s.x,s.z,n.yaw+Ne+(e>0?.4:-.4),"torch"),He(r,"torch")}),Wi.set(4)},ob=n=>[["me",5.4,-2.6],["woman",6.4,2.6],["fisher",6,-1],["r2",7.4,1],["r5",7.2,-3.6],["elder",8,3.2],["r3",8.2,-1.4]].forEach(([t,e,i])=>{let s=n.p(e,i);pt(t,s.x,s.z,n.yaw+Ne,"idle","worry")});function Q0(){let n=w.W;n.t=4,Gs();let t=new Vt,e=44.6,i=51.4,s=-13.6,r=-8.6,o=sn,a=(u,m,x,g,d,p,y)=>t.box(g,d,p,{x:u,y:m,z:x,...y});t.ink("#8d745c",W.ashlar,{vary:.08});let l=46.9,c=50.1,h=o+1.15,f=o+3.05;a((e+l)/2,o,r,l-e,4.2,.5),a((i+c)/2,o,r,i-c,4.2,.5),a((l+c)/2,o,r,c-l,h-o,.5),a((l+c)/2,f,r,c-l,o+4.2-f,.5),a((e+i)/2,o,s,i-e,4.2,.4),a(e,o,(s+r)/2,.4,4.2,r-s),a(i,o,(s+r)/2,.4,4.2,r-s),a((e+i)/2,o+4.2,(s+r)/2,i-e,.3,r-s),t.ink("#6d5844",W.ashlar),a((e+i)/2,o-.08,(s+r)/2,i-e,.1,r-s),t.ink("#7a5230",W.wood).box(1.7,.42,.8,{x:45.6,y:o,z:-11.4}),t.ink("#3a2c24",W.metal);for(let u=1;u<6;u++)t.cyl(.045,.045,f-h,7,{x:Nt(l,c,u/6),y:h,z:r});hn(oe(t)),Nn(50.4,o+2.5,-12.9,.34,{light:.7,pri:30}),n.exK=1.25,rt.look.vig=.42,Nn(54,o+.05,-4.4,.9),Nn(44,o+.05,5.6,.9)}async function Yh(n,t){await he(1,.4),tg(),w.foc=null,w.lift=0,ng[n]?.(),w.foc=w.rig.f?w.rig.f().l.clone():k(),w.foc.y=0,he(0,.7),await be(.5)}var ig=Object.keys(ng);var ag=Qt.ui,No=RPG.compile(Qt.story);No.ok||console.error(No.errors.join(`
`));var ab=No.ok&&No.story.ToJson(),ld=No.ok?"":No.errors.join(`
`),Ft=null,ds=null,Zh=n=>{Ft=n},Jh=n=>{let t={};try{t=JSON.parse(localStorage.getItem("troy.v1")||"{}")}catch{}if(n){n(t);try{localStorage.setItem("troy.v1",JSON.stringify(t))}catch{}}return t};var cd=()=>({slot:0,kept:!1,cards:[],trust:4,path:[],ending:null,locked:!1,plays:Jh().plays||0}),ko={horse:{at:[.8,-3.4],look:[-8,-2],h:11.6,r:7,pos:()=>[Wt.horse[0],Wt.horse[1]]},sinon:{at:[13.2,9.5],look:[13.5,12.4],h:3.2,r:4.2},camp:{at:[-11.6,41.2],look:[-13,44],h:4.2,r:6},cape:{at:[-45.4,-59.2],look:[-70,-72],h:4,r:6},temple:{at:[-15.6,22.6],look:[-17.3,20.2],h:4.4,r:5.5,pos:()=>Wt.altar},palace:{at:[21,-22.4],look:[23.1,-21.6],h:6,r:5.5,pos:()=>Wt.shrine}},lb={belly:()=>w.W.hp(0,3.4,.35),sand:()=>{let n=w.W.track[3];return k(n[0],ht(...n)+.3,n[1])},leg:()=>{let n=w.W.horse.legs[1];return w.W.hp(n.position.x+.4,2.4,n.position.z)},sinon:null,pit:()=>w.W.land.pit.clone().add(k(0,.5,0)),jars:()=>w.W.land.jarAt.clone().add(k(1.2,1,0)),old:()=>$h("old"),isle:()=>{let n=w.W.land.isle,t=rt.cam.position;return k(Nt(t.x,n.x,.3),Nt(t.y,12,.3),Nt(t.z,n.z,.3))},look:()=>$h("look"),sit:()=>k(-49.5,ht(-49.5,-56.5)+.7,-56.5),lao:()=>$h("lao"),son:()=>$h("son"),cas:null},$h=n=>k(K[n].x,K[n].y+2.05*(K[n].o.s||1),K[n].z),Uo=null;function ad(n){Uo&&(Uo.talking=!1,Uo=null);let t=K[n==="sinon"&&K.sinon2.g.visible?"sinon2":n];t?.g.visible&&(t.talking=!0,Uo=t)}var sg={king:"worry",patrol:"scared",sinon:"scared",lao:"angry",son:"scared",cas:"sad",look:"calm",old:"happy",boy:"happy"};async function cb(n,t){ad(n),await G.line(n,t),Uo&&(Uo.talking=!1),await G.more()}async function hb(n,t){G.quiet(),G.tags(null),G.barks(null);let e=w.W;ot.play("spin");let i=w.me.x,s=w.me.z,r=w.me.y;w.rig.shot(()=>({p:k(i+13,r+15,s+10),l:k(Nt(i,-30,.55),2,Nt(s,-8,.55)),f:56}),1.1),await be(.7);let o=!1;await Ti(uh?.4:2.4,a=>{e.t=Nt(n,t,a),e.mist.set(Math.max(0,1-e.t*1.5)),G.sun(e.t),a>.5&&!o&&(o=!0,Pr(t,Ft.kept),e.prints.set(t>0&&!Ft.kept))},a=>a<.5?2*a*a:1-2*(1-a)*(1-a)),ot.play("bell")}async function ub(n){Ft.path.length&&!Ft.path.at(-1).got&&Ft.path.pop(),G.quiet(),G.lift=0;let t=ds.get("slot");Ft.slot=t,w.W.t!==t&&await hb(w.W.t,t);let e=t===3?"wind":"sea";ot.ambient(e),ot.music(["calm","bright","mystery","lyre"][t]),G.sun(t),G.clues(Ft),G.barks(k0(t)),w.loop=U0;let i=null,s=null,r=n.map(u=>u.text),o=u=>{i==null&&(i=u)},a=u=>()=>o(u),l=u=>{let m=ko[u];if(s=u,Er(...m.at,1),ot.play("tap"),Math.hypot(w.me.x-m.at[0],w.me.z-m.at[1])<2.2)return o(u);Zf(...m.at,a(u))};G.tags(r.map(u=>{let m=ko[u],x=m.pos?m.pos():m.look,g=ht(m.at[0],m.at[1]);return{id:u,name:Qt.places[u].name,art:"m_"+u,pos:k(x[0],g+m.h,x[1]),done:Ft.path.some(d=>d.id===u),f:l}})),Ft.back?Ft.back=!1:Ft.walked||(Xa(2,2),w.rig.pitch=.16),Os(!0,1),Ft.walked||(Ft.walked=!0,w.moved=0,G.tip(Qt.tips.walk[Xf()?1:0]),(async()=>{let u=w.run;await nn(()=>w.moved>16||i!=null||G.busy()),u===w.run&&G.tip("")})());let c=null;await nn(()=>{let u=null,m=9;for(let x of r){let g=ko[x],d=Math.hypot(w.me.x-g.at[0],w.me.z-g.at[1]);d<g.r*.75&&d<m&&(m=d,u=x)}return u!==c&&(c=u,G.act(u&&Mn(ag.look,{name:Qt.places[u].name}),()=>o(u))),s&&!w.path&&fb()&&(s=null,Er()),i!=null}),G.tip(""),G.act(null),G.tags(null),G.barks(null),Os(!1),w.loop=null;for(let u in K)K[u].look=null;let h=ko[i];Math.hypot(w.me.x-h.at[0],w.me.z-h.at[1])>.4&&await Promise.race([Bi(w.me,...h.at,{sp:5}),be(2.2)]),w.me.to=null,w.me.sp=0,w.me.face=Math.atan2(h.look[0]-w.me.x,h.look[1]-w.me.z);let f=i;return Ft.here=f,r.indexOf(f)}var fb=()=>ne.axis.x||ne.axis.y||ne.keys.size,Dr=n=>{let t=K[n];t?.g.visible&&(t.face=Math.atan2(w.me.x-t.x,w.me.z-t.z))},rg={horse:"horse",sinon:"sinon",camp:"camp",cape:"cape",temple:"altar",palace:"shrine"};async function og(n,t=1.3){if(w.shotName=n,n==="sea"&&(Eo(),w.me.g.visible=!1,w.W.prints.A.visible=!1,w.W.horse.g.visible=!1,w.W.fleet.set(1),w.W.t=2.75,w.W.mist.set(0),rt.look.warm=.3),n==="empty"){await he(1,.7),Pr(0,!1),w.me.g.visible=!0,w.W.prints.set(!1),w.W.horse.g.visible=!0,w.W.fleet.set(0),w.W.t=0,w.W.mist.set(1),rt.look.warm=0,w.rig.shot(mn(n),.001),w.foc=k(-6,0,0),he(0,.9);return}if(w.foc=null,n==="king"){w.me.shield.scale.setScalar(.001),pt("king",30.2,.4,-Math.PI/2,"scepter","worry"),pt("me",27.4,1.3,Math.PI/2+.3,"idle"),w.rig.shot(mn(n),.001);return}if(n==="shut"){w.rig.shot(mn(n),.001),K.king.g.visible=!1,await Ti(1.5,i=>w.W.land.door(i));return}if(n==="patrol"){K.king.g.visible=!Ft.kept&&K.king.g.visible;let i=pt("patrol",14,5.6,1.4,"idle","scared");K.patrol.spear.visible=!0,w.me.face=-Math.PI/2-.3,G.quiet(),w.rig.shot(()=>({p:k(30.4,w.me.y+2.2,3.4),l:k(w.me.x-6,w.me.y+1.1,2.6),f:48}),1),await Bi(i,25,1.9,{sp:6.4,face:Math.PI/2-.1}),w.rig.shot(mn(n),.9);return}n==="sinon"&&Dr("sinon2"),n==="altar"&&Dr("lao"),n==="son"&&Dr("son"),(n==="shrine"||n==="cas")&&Dr("cas"),n==="look"&&Dr("look"),n==="old"&&Dr("old"),n==="boy"&&(K.boy.g.visible||pt("boy",w.me.x-1.4,w.me.z+.4,0,"idle","happy"),Dr("boy"),K.boy.act="point");let e=mn(n);e&&w.rig.shot(e,t)}async function lg(){ds=new RPG.Play(ab),Hh(ds);let n=null,t=()=>{n?.(),n=null};for(Pr(0,!1),w.me.act="idle";;){let e=ds.next();if(e.type==="error"){G.line("",e.text);return}if(e.type==="end")return;if(e.type==="choices"){if(ad(null),e.choices.some(u=>ko[u.text])){t();let u=await ub(e.choices);ds.choose(u);let m=Ft.here;Ft.path.push({id:m,slot:Ft.slot});continue}let h=e.choices.map(u=>{let m=Object.fromEntries(u.tags.map(g=>[g.k,g.v])),x=lb[m.at];return(m.at==="sinon"||m.at==="cas")&&(x=null),{text:u.text,free:"free"in m,pos:x||null}});Ft.here&&e.choices.some(u=>u.tags.some(m=>m.k==="at"))&&w.shotName!==rg[Ft.here]&&(t(),await og(rg[Ft.here],.9));let f=await G.choose(h);ds.choose(f);continue}let i="",s=null,r=null,o=!1,a=!1,l=e.tags;for(let{k:h,v:f}of l)h==="who"?i=f:h==="card"?s=f:h==="do"?r=f:h==="council"?o=!0:h==="map"?a=!0:h==="sound"?ot.ambient(f):h==="music"?ot.music(f):h==="sfx"?ot.play(f):h==="trust"?(Ft.trust+=+f,Ft.kept=!!ds.get("kept")):h==="night"?(await he(1,.7),t(),G.sun(4,!1),G.clues(Ft,!1),Ft.locked=!0,w.W.t=4,w.W.mist.set(0),w.W.prints.set(!Ft.kept),w.W.land.door(0),w.W.altar.want=.7,Lo.stage(Ft)):h==="day"&&(w.W.t=0);let c=l.find(h=>h.k==="shot")?.v;if(c&&(t(),c.startsWith("e_")?(t(),G.quiet(),await Yh(c,Ft)):c==="council"?(w.rig.shot(mn(c),.001),he(0,1)):await og(c),i&&!c.startsWith("e_")&&await be(.55)),r&&(G.quiet(),ad(null),t(),n=await Vh[r](),w.shotName="do"),o){G.quiet(),Ft.ending=await Lo(Ft,ds),ds.set("ending",Ft.ending);continue}if(!(a||!e.text.trim()||e.text==="……")&&(i&&sg[i]&&K[i]&&(K[i].mood=sg[i]),await cb(i,e.text.trim()),s&&(await db(s),w.rig.mode==="shot"))){await he(1,.3),t(),Pr(Ft.slot,Ft.kept);let h=ko[Ft.here];h?Ar(...h.at,Math.atan2(h.look[0]-h.at[0],h.look[1]-h.at[1])):Ar(27,2.2,-Math.PI/2),w.me.act="idle",K.patrol.g.visible=!h,h||pt("patrol",25,1.9,Math.PI/2,"idle","worry"),K.king.g.visible=!1,Ft.kept&&w.W.land.door(1),Ft.back=!1,h&&Xa(...h.look),he(0,.5)}}}async function db(n){Ft.path.length&&(Ft.path.at(-1).got=!0);let t=Ft.cards.find(s=>s.id===n),e=t||{id:n,slot:Ft.slot},i=Ft.here?Qt.places[Ft.here].name:Qt.cast.patrol;await G.stamp(e,`${Qt.slots[Ft.slot]}${ag.comma}${i}`),t||Ft.cards.push(e),G.clues(Ft),G.pop()}var Xi=Qt,rn=Qt.ui,pb=()=>innerWidth/innerHeight<.8||innerWidth<760,Kh=document.createElement("canvas"),cg=2048,hg=1024;Kh.width=cg;Kh.height=hg;var Fn=Kh.getContext("2d"),hd=document.createElement("canvas");hd.width=hd.height=2;var fe={gl:null,on:!0,t:0,offx:0,end:null,last:-9,q:1};function ug(){let n=tt("#vase");fe.gl=Vase.make(n,hd,Kh),fe.gl||n.classList.add("no"),ud(),addEventListener("resize",ud)}function ud(){let n=tt("#vase"),t=Math.min(devicePixelRatio||1,1.5)*fe.q,e=Math.min(1,Math.sqrt(22e5/(innerWidth*innerHeight*t*t)));n.width=Math.round(innerWidth*t*e),n.height=Math.round(innerHeight*t*e),fe.dirty=!0}var fg=ud;function mb(n){if(Scenes.wrap(Fn,cg,hg,n),!fe.end||!Scenes.S["e_"+fe.end])return;let t=fe.end!=="year11",e=t?Art.PAL.night:Art.PAL.dawn,i=318,s=690,r=(s-i)/800;Art.use(Fn,Art.PAL.morning);for(let o of[512,1536]){Fn.save(),Fn.beginPath(),Fn.rect(o-470,i,940,s-i),Fn.clip(),Art.use(Fn,e);let a=Fn.createLinearGradient(0,i,0,s);a.addColorStop(0,e.bg2),a.addColorStop(1,e.bg),Fn.fillStyle=a,Fn.fillRect(o-470,i,940,s-i),Fn.translate(o,s-14),Fn.scale(r,r);try{Scenes.S["e_"+fe.end]({t:n,px:r,age:30,W:470/r,H:800,slot:t?3:0,night:t,kept:!1,cam:0,st:fe.st||(fe.st={})})}catch(l){console.warn(l.message)}Fn.restore(),Fn.fillStyle="#1a100d";for(let l of[-470,458])Fn.fillRect(o+l,i,12,s-i)}Art.use(Fn,Art.PAL.morning)}function dg(n){if(!fe.on||!fe.gl||fe.gl.lost)return;fe.t+=n;let t=!1,e=RPG.calm();(fe.t-fe.last>(fe.q<.8?.14:.06)||fe.dirty)&&(fe.last=fe.t,mb(e?1:fe.t),t=!0,fe.dirty=!1);let i=pb();fe.gl.draw({t:fe.t,z:0,rot:fe.end?(i?.25:.222)-(fe.end==="cliff"?.032:0)+(e?0:Math.sin(fe.t*.3)*.03):e?.16:fe.t*.014+.12,torch:0,dark:0,flash:0,offx:i?0:.27*innerWidth/innerHeight*.78,offy:i?.16:-.01,wrapDirty:t})}function ps(n,t=null){fe.on=n,t!==fe.end&&(fe.end=t,fe.st={},fe.last=-9),tt("#vase").classList.toggle("out",!n)}var gb=n=>{let t=r=>n.cards.filter(o=>o.result===r).length,e=t("bust"),i=t("crit")+t("back"),s=n.cards.filter(r=>r.stamp===Xi.cards[r.id].src).length;return Mn(rn.sum,{n:n.cards.length,ok:s,crit:i?Mn(rn.sumCrit,{n:i}):"",bust:e?Mn(rn.sumBust,{n:e}):""})};function pg(n,t,e){let i=Xi.endings[n.ending],s=tt("#end .in");s.innerHTML="",s.append(Xt("h2","",St(i.name)),Xt("p","you",St(i.you)),Xt("p","why",St(i.why))),s.append(Xt("div","vs",`<div><b>${St(rn.legend)}</b>${St(Xi.legend)}</div><div><b>${St(rn.now)}</b>${St(i.now)}<br>${St(gb(n))}</div>`));let r=Xt("div","reweigh",`<p>${St(Xi.compare.lead)}</p>`),o=Xt("button","go",St(Xi.compare.open));o.onclick=e.compare,r.append(o),s.append(Xt("h3","",St(rn.record)));let a=Xt("ul","rec");for(let m of n.cards){let x=Xi.cards[m.id],g=m.stamp===x.src,d=Xt("li");d.append(So(m.id,176,140,m.slot)),d.append(Xt("p","",`<b>${St(x.fact)}</b>${St(x.from)} <em>${St(m.note||rn.notes.unused)}</em>`)),d.append(Xt("div","two",`<span><span class="mark">${Wa(m.stamp)}</span>${St(rn.yours)}</span><span><span class="mark ${g?"ok":""}">${Wa(x.src)}</span>${St(rn.truth)}</span>`)),a.append(d)}s.append(a,r);let l=Object.keys(Xi.places).filter(m=>!n.path.some(x=>x.id===m));l.length&&s.append(Xt("p","miss",St(Mn(rn.missed,{places:l.map(m=>Xi.places[m].name).join(rn.comma)})))),s.append(Xt("h3","",St(rn.endings)));let c=Xt("ul","alls");for(let[m,x]of Object.entries(Xi.endings))c.append(Xt("li",m===n.ending?"on":t.includes(m)?"got":"",St(t.includes(m)?x.name:rn.unseen)));s.append(c);let h=Xt("div","nav"),f=Xt("button","go",St(rn.again)),u=Xt("button","lnk",St(rn.sheet));f.onclick=e.again,u.onclick=fd,h.append(f,u),s.append(h),G.show("#end"),tt("#end").scrollTop=0,G.setKeys([])}function fd(){let n=tt("#sheet .in"),t=Xi.sheet,e=(r,o)=>`<tr class="sec"><th colspan="3">${St(r)}</th></tr>`+o.map(a=>`<tr><th>${St(a[0])}</th><td>${St(a[1])}</td><td>${St(a[2])}</td></tr>`).join("");n.innerHTML=`<button class="x" aria-label="${St(rn.close)}">×</button><h2>${St(rn.sheetTitle)}</h2><p class="lead">${St(rn.sheetLead)}</p><table><thead><tr>${rn.sheetHead.map(r=>`<th>${St(r)}</th>`).join("")}</tr></thead><tbody>${e(rn.sheetMine,t.mine)}${e(rn.sheetRest,t.rest)}</tbody></table>`,G.show("#sheet"),tt("#sheet").scrollTop=0;let i=document.activeElement,s=n.querySelector(".x");s.onclick=()=>{G.show("#sheet",!1),i?.focus?.({preventScroll:!0})},s.focus()}var pi=Qt.compare,xb=Qt.ui,wn=null,Fo=0,el=null,Xs=null,mg=null,tu=class extends Error{},ms=n=>{if(n!==Fo)throw new tu},eu=n=>n.catch(t=>{if(!(t instanceof tu))throw t});function md(n,t){wn={direct:n,back:t,res:{},first:{},told:{}},G.clear(),G.show("#cmp"),document.body.classList.add("cmp"),ot.init(),ot.music(""),eu(yg(pi.sets[0]))}function gd(){Fo++,el?.skip?.(),Xs?.kill(),Xs=null,G.show("#cmp",!1),G.pins(null),G.lift=0,document.body.classList.remove("cmp");let n=wn;wn=null,mg=null,To(),Qa(),n?.back(n.direct)}var gg=()=>!!wn,tl=async(n,t)=>{let e=Fo;tt("#c-who").textContent=n,el?.skip?.(),await new Promise(i=>{el=RPG.type(tt("#c-text"),t,i,G.fast?0:18)}),ms(e)},nu=()=>{let n=tt("#cmp").getBoundingClientRect();G.lift=Jt((innerHeight-n.top)*.5,0,innerHeight*.34)},dd=[[31.4,-5.6],[31.9,-4],[32,-2.4],[31.9,2.4],[32,4],[31.4,5.6]],xg=["fisher","r2","r3","r4","r5","r6"];async function yb(n){G.pins(null),await he(1,.3),To(),Qa(),Xs?.kill(),Xs=null,w.walkOn=!1;let t=w.W;if(n.id==="time"){t.t=1.5,t.mist.set(0),pt("me",-45.2,-60.2,-1.95,"shade"),pt("look",-42.6,-59,-1.9,"spear"),pt("fisher",-43.8,-62.6,-1.7,"cross","happy");let e=t.land.isle;w.rig.shot(()=>({p:k(-37.4,13.2,-56.4),l:k(Nt(-46,e.x,.18),8.6,Nt(-60,e.z,.18)),f:40,keep:.5}),.001),w.foc=k(-45,0,-60),ot.ambient("sea")}else t.t=4,t.mist.set(0),pt("me",27.4,1.5,Math.PI/2,"idle"),n.id==="say"&&(pt("man",28.9,-2,.9,"cross","happy"),pt("look",28.8,4.1,2.2,"spear")),xg.forEach((e,i)=>{n.id==="many"&&e==="fisher"||pt(e,...dd[i],-Math.PI/2,"idle")}),Xs=Ai(["g1","g2","g3","g4"]),[[31,-7.2],[33.2,-1],[33.2,1],[31,7.2]].forEach(([e,i],s)=>{pt("g"+(s+1),e,i,-Math.PI/2,"torch"),He("g"+(s+1),"torch")}),Xs.set(4),w.rig.shot(()=>({p:k(20.4,4.7,1),l:k(30.6,2.2,rt.portrait&&n.id==="many"?-1.6:.2),f:50,keep:.8}),.001),w.foc=k(29,0,0),ot.ambient("fire");he(0,.5)}var vb=(n,t)=>`<svg viewBox="0 0 44 26" aria-hidden="true"><path d="M22 4v20M14 24h16"/><g transform="rotate(${Jt((t-n)*5,-16,16)} 22 6)"><path d="M5 6h34M5 6l-4 9h8zM39 6l-4 9h8z"/></g></svg>`;async function yg(n){var i,s;let t=++Fo;el?.skip?.(),mg=n,(i=wn.res)[s=n.id]||(i[s]=[]);let e=n.rows.map((r,o)=>{let a=Xt("button","cnd");return a.append(r.seal?Xt("i","",Lh[r.seal]):r.folk?Xt("i","n",r.folk.length):So("m_cape",132,88,r.slot)),a.append(Xt("span","",`<b>${St(r.name)}</b><small></small>`)),a.dataset.i=o,a.onclick=()=>eu(_b(n,o,e)),a});tt("#c-rows").replaceChildren(...e),G.setKeys(e),pd(n,e),xd(n),tt("#c-text").textContent="",tt("#c-who").textContent="",await yb(n),ms(t),nu(),await tl(pi.guess,n.ask),nu()}function pd(n,t){n.rows.forEach((e,i)=>{let s=wn.res[n.id][i],r=t[i];r.querySelector("small").innerHTML=s?vb(s[0],s[1])+St(s[0]||e.card||n.card?Mn(pi.score,{me:s[0],you:n.you,other:s[1]}):pi.none):"",wn.first[n.id]===i&&!r.querySelector("em")&&r.append(Xt("em","",St(pi.guessed)))})}function xd(n){let t=tt("#c-nav"),e=n.rows.every((r,o)=>wn.res[n.id]?.[o]);if(t.replaceChildren(),e&&!wn.told[n.id]){let r=Xt("button","go",St(pi.whyAsk));r.onclick=()=>{Fo++,wn.told[n.id]=1,ot.play("good"),eu(tl(pi.whyAsk,n.why).then(nu)),xd(n)},t.append(r)}let i=Xt("div","sets");for(let r of pi.sets){let o=Xt("button",r===n?"on":wn.told[n.id]&&!wn.told[r.id]?"next":"",St(r.name));o.onclick=()=>{ot.play("page"),eu(yg(r))},i.append(o)}let s=Xt("button","lnk",St(wn.direct?pi.home:pi.back));s.onclick=gd,t.append(i,s)}var jh=null,Qh=(n,t=!0)=>{jh&&(K[jh].talking=!1),jh=null,t&&K[n]?.g.visible&&(K[n].talking=!0,jh=n)};async function _b(n,t,e){let i=++Fo,s=n.rows[t],r=Qt.cards[s.card||n.card],o=s.seal||r?.src,a=r&&di[o]>di[r.src];el?.skip?.(),wn.first[n.id]==null&&(wn.first[n.id]=t),ot.play("pick"),e.forEach((f,u)=>f.classList.toggle("on",u===t)),pd(n,e),tt("#c-text").textContent="",tt("#c-who").textContent=s.name;let l=r?a?0:di[o]:0,c=n.id==="time"?di.see:di[n.other]||0;if(n.id==="time"){let f=w.W.t;ot.play("spin"),await Ti(1.5,x=>{w.W.t=Nt(f,s.slot===3?2.98:s.slot,x),w.W.mist.set(Jt(1-w.W.t*1.5))},x=>x),ms(i),w.rig.shake=0;let u=w.W.land.isle,m=s.slot===3?15:24;w.rig.shot(()=>({p:k(-46.6,11.6,-61),l:k(u.x,14,u.z),f:m,keep:.6}),1.3),await be(1.5),ms(i),s.win&&(c=0,ot.play("good"))}if(G.pins(null),s.folk){[...w.dyn.children].forEach(g=>g.removeFromParent());let f=s.folk.length;s.folk.forEach((g,d)=>pt(g,29.4,-1.2-(f-1)*.9+d*1.8-1.4,-1.2,"talk","happy")),["woman","man","elder"].forEach(g=>{s.folk.includes(g)||(K[g].g.visible=!1)}),Qh(s.folk[0]),ot.play("crowd"),await tl(n.you,n.say),await be(.4),ms(i);let u=new Map,m=[[30.2,-5.4],[30.6,-3],[30.2,-.5]];s.from.forEach((g,d)=>{u.has(g)||u.set(g,m[u.size+(new Set(s.from).size===1?1:0)])});let x=[];s.folk.forEach((g,d)=>{let[p,y]=u.get(s.from[d]),_=K[g],v=hn(f0("#ffd98a",.035,.9)),M=k(_.x,_.y+1.7,_.z),S=k(p,ht(p,y)+2.8,y);x.push([v,M,S]),v.set(M,M)}),await Ti(.9,g=>x.forEach(([d,p,y])=>d.set(p,p.clone().lerp(y,g)))),ms(i),G.pins([...u].map(([g,[d,p]])=>({pos:k(d,ht(d,p)+2.8,p),cls:"src",text:g,f(){}}))),ot.play("bell"),c=u.size*di.hear,Qh(null,!1),await be(.7),ms(i)}r&&(w.me.act="talk",Qh("me"),await tl(Qt.cast.me,Mn(xb.claim,{say:Qt.seals[o].say,fact:r.fact})),Qh(null,!1),w.me.act="idle",await be(.35),ms(i),a?(ot.play("crack"),ot.play("snuff"),w.rig.shake=.25,Xs?.set(3)):(Xs?.set(4),ot.play("good")),n.id==="say"&&xg.slice(0,6).forEach((f,u)=>{let m=u<l;Bi(K[f],m?29.6+u%2*.9:dd[u][0],m?2+u*.9:dd[u][1],{sp:3,face:-Math.PI/2})})),n.id==="say"&&s.seal==="hear"?K.look.nod=1:K.look.nod=0,await be(.4),ms(i),wn.res[n.id][t]=[l,c],pd(n,e),await tl(s.name,s.text);let h=n.rows.filter((f,u)=>!wn.res[n.id][u]).length;h&&tt("#c-text").append(Xt("small","",St(h>1?pi.more:pi.last))),xd(n),nu()}var vd=Qt.ui,qs=Qt.title;document.title=qs.name+"｜AI 教學遊樂場";ot.add("step",({hiss:n})=>n({d:.07,v:.055,f:520+Math.random()*260,q:.8}));ot.add("rub",({hiss:n})=>n({d:.09,v:.05,f:1500+Math.random()*900,q:2}));ot.add("beat",({tone:n})=>{n(62,{d:.16,v:.7,to:40}),n(56,{t:.2,d:.18,v:.5,to:38})});ot.add("creak",({tone:n})=>{for(let t=0;t<9;t++)n(150+Math.random()*60,{t:t*.055,d:.05,v:.1,type:"sawtooth",to:120})});ot.add("clank",({tone:n,hiss:t})=>{for(let[e,i]of[[1240,.12],[1873,.09],[2911,.06],[4120,.03]])n(e,{d:1.2,v:i});t({d:.05,v:.2,f:4200,q:4}),n(980,{t:.13,d:.6,v:.06})});ot.add("sizzle",({hiss:n})=>{n({d:.9,v:.14,f:5200,to:2600,a:.02,q:1.5})});ot.add("splash",({hiss:n})=>{n({d:.9,v:.3,f:1700,to:500,a:.02,q:.6});for(let t=0;t<5;t++)n({t:.2+t*.12,d:.08,v:.08,f:900+Math.random()*900,q:6})});ot.add("thud",({tone:n,hiss:t})=>{n(130,{d:.16,v:.6,to:60}),t({d:.06,v:.25,f:900})});ot.add("hollow",({tone:n})=>{for(let[t,e,i]of[[88,.5,2.4],[132,.28,2],[176.5,.16,1.6],[264,.08,1.2]])n(t,{d:i,v:e,type:"triangle"});n(150,{d:.1,v:.4,to:70});for(let t=0;t<7;t++)n(92,{t:.12+t*.17,d:.16,v:.12*(1-t/8)})});ot.add("chop",({tone:n,hiss:t})=>{n(170,{d:.12,v:.5,to:60});for(let e=0;e<3;e++)t({t:e*.02,d:.05,v:.28,f:1600+e*700,q:3})});ot.add("rope",({tone:n})=>{for(let t=0;t<14;t++)n(90+Math.random()*40,{t:t*.09,d:.07,v:.07,type:"sawtooth"})});ot.add("crash",({tone:n,hiss:t})=>{n(70,{d:1.2,v:.8,to:28}),t({d:1.6,v:.5,f:900,to:180,q:.5});for(let e=0;e<12;e++)t({t:e*.06+Math.random()*.05,d:.07,v:.25,f:1200+Math.random()*2600,q:3});for(let e=0;e<4;e++)n(1200+Math.random()*1800,{t:.1+e*.13,d:.7,v:.06})});{let n=tt("#title");n.querySelector("h1").innerHTML=qs.big.map(t=>`<span>${St(t)}</span>`).join(""),n.querySelector("p").innerHTML=qs.intro.map(St).join("<br>")+`<br><b>${St(qs.question)}</b>`,tt("#start").textContent=qs.start,tt("#t-sheet").textContent=vd.sheet,tt("#from").textContent=qs.from}{let n=getComputedStyle(document.documentElement).getPropertyValue("--title-chars"),t=[...qs.big,qs.start,vd.again,Qt.compare.open,Qt.compare.whyAsk,vd.sheetTitle,...Object.values(Qt.endings).map(e=>e.name)].join("");document.documentElement.classList.toggle("sys",[...t].some(e=>e>"~"&&!n.includes(e)))}var _g=n=>{tt("#title p").innerHTML=n||"這台電腦的瀏覽器沒有開啟 3D 繪圖（WebGL）。<br>請換用新版 Chrome 或 Edge，或到瀏覽器設定開啟「硬體加速」，再重新整理。",tt("#start").hidden=!0},_d=!1,Ys=!1;function su(){if(_d)return;_d=!0,Om(tt("#cv"));let n=b0(),t=new fh(rt.cam);L0(n),E0(n,t,K.me),Xm(tt("#cv")),ne.onKey=wb,To(),tt("#cv").addEventListener("webglcontextlost",e=>{e.preventDefault(),location.reload()}),w.rig.shot(Hs.empty(),.001),n.mist.set(1),rt.look.fade=0,rt.mute=1,qa(.016),rt.mute=0,rt.prep(n.S).catch(()=>{})}function Mg(){w.run=(w.run||0)+1,gg()&&gd(),G.clear(),To(),Qa(),K.patrol.g.visible=!1,G.clear()}async function Md(){if(tt("#title").classList.contains("out"))return;su(),Mg();let n=w.run;Zh(cd()),tt("#title").classList.add("out"),setTimeout(()=>{n===w.run&&(tt("#title").hidden=!0)},500),ot.init(),ot.play("whoosh"),he(1,.01),Ys=!0,ps(!1),document.body.classList.add("play"),await be(.45),he(0,1.2);try{await lg()}catch(t){console.error(t);return}n!==w.run||!Ft.ending||await bg(n)}async function bg(n){Jh(t=>{t.plays=(t.plays||0)+1,t.seen=[...new Set([...t.seen||[],Ft.ending])]}),window.PG?.stamp("troy",{ending:Ft.ending}),await he(1,.8),n===w.run&&(G.quiet(),Ys=!1,ps(!0,Ft.ending),rt.look.fade=0,bb(),ot.ambient(""),ot.music(["opened","cliff","trap","year11"].includes(Ft.ending)?"calm":"sad"))}var bb=()=>pg(Ft,Jh().seen||[],{again:()=>ru(),compare:()=>{G.show("#end",!1),Ys=!0,ps(!1),he(1,.01),md(!1,wg)}}),wg=n=>{if(Ys=!1,n)return ru();ps(!0,Ft.ending),G.show("#end"),requestAnimationFrame(()=>tt("#end .reweigh .go")?.scrollIntoView({block:"center"}))};function ru(){_d&&Mg(),Ys=!1,ps(!0),ot.music(""),ot.ambient(""),document.body.classList.remove("play"),tt("#title").hidden=!1,requestAnimationFrame(()=>tt("#title").classList.remove("out"))}function wb(n,t){if(!tt("#sheet").hidden)return n==="Escape"?(tt("#sheet .x").click(),!0):void 0;if(!tt("#book").hidden)return n==="Escape"||n==="c"?(G.book(!1),!0):void 0;if(G.key(n))return!0;let e=document.activeElement?.closest?.("button,a,summary"),i=e&&!e.disabled&&e.offsetParent&&e.id!=="start";if(n==="c"&&!tt("#b-clue").hidden)return G.book(!0),!0;if((n===" "||n==="Enter"||n==="e")&&!i)return tt("#title").hidden?G.press():(Md(),!0)}tt("#start").onclick=Md;tt("#t-sheet").onclick=fd;tt("#b-again").onclick=ru;tt("#b-teacher").onclick=()=>PG.openTeacher("troy");var Sg=()=>tt("#b-sound").setAttribute("aria-pressed",ot.on);Sg();tt("#b-sound").onclick=()=>{ot.set(!ot.on),Sg()};addEventListener("pointerdown",()=>ot.init(),{once:!0});G.init({me:()=>w.me,wait:be});G.clear();addEventListener("pg:teacher",n=>{rt.reading=n.detail,ot.duck(n.detail?0:1)});ug();var vg=performance.now(),yd=0,iu=0,Tg=()=>{requestAnimationFrame(Tg);let n=performance.now(),t=n-vg;if(vg=n,document.hidden||rt.reading||window.__pause)return;let e=Math.min(.05,t/1e3);if(!Ys){dg(e),t<200&&(yd+=t,iu++),iu>70&&(yd/iu>26&&fe.q>.55&&(fe.q*=.8,fg()),yd=iu=0);return}if(window.__fast){rt.mute=1;let i=w.hide;w.hide=!0;for(let s=1;s<window.__fast;s++)qa(.05);w.hide=i,rt.mute=0,qa(.05)}else qa(e);window.__fast?ah():Vm(t)};requestAnimationFrame(Tg);ld&&_g("data.js 的 story 有地方寫錯了：<br>"+St(ld).replace(/\n/g,"<br>"));{let n=!1;try{n=!!document.createElement("canvas").getContext("webgl2")}catch{}n?setTimeout(()=>{su(),location.hash==="#why"&&(history.replaceState(null,"",location.pathname+location.search),w.run=(w.run||0)+1,tt("#title").hidden=!0,Ys=!0,ps(!1),document.body.classList.add("play"),md(!0,wg)),window.__ready=!0},120):_g()}window.__test={G:w,E:rt,UI:G,C:K,In:ne,CUTS:ig,V3:k,dev:{sherd:Ga,showVase:ps,put:pt,day:Pr,equip:He,shotOf:mn,ACT:Vh,stageNight:n=>Lo.stage(n),snakes:ja,H:ht,place:Ar,walk:Os,wait:be,bindFake:n=>Hh({get:t=>n[t],set:(t,e)=>{n[t]=e}})},get S(){return Ft},set S(n){Zh(n)},begin:Md,home:ru,build:su,finish:()=>bg(w.run),cut:async n=>{su(),$a(),Ft||Zh(cd()),tt("#title").hidden=!0,Ys=!0,ps(!1),document.body.classList.add("play"),await Yh(n,Ft)}};})();
