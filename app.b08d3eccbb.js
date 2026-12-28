(()=>{var vu=0,Gl=1,_u=2;var Ln=1,yu=2,br=3,Sr=0,We=1,qe=2,Ji=0,Ts=1,Dn=2,Hl=3,Vl=4,Mu=5,Tr=100,bu=101,Su=102,Tu=103,wu=104,Eu=200,Au=201,Ru=202,Cu=203,Iu=204,Pu=205,Lu=206,Du=207,Nu=208,Uu=209,Fu=210,Ou=211,Bu=212,zu=213,ku=214,no=0,ro=1,so=2,ws=3,ao=4,oo=5,lo=6,ho=7,Gu=0,Hu=1,Vu=2,vi=0,Wl=1,Xl=2,jl=3,Es=4,ql=5,Yl=6,Zl=7;var Jl=300,wr=301,Nn=302,co=303,uo=304,As=306,ln=1e3,hn=1001,ya=1002,si=1003,Wu=1004;var Rs=1005;var Fe=1006,po=1007;var Un=1008;var ei=1009,Kl=1010,$l=1011,Er=1012,fo=1013,Ki=1014,hi=1015,Ci=1016,mo=1017,go=1018,Ar=1020,Ql=35902,th=35899,Xu=1021,ju=1022,_i=1023,mn=1026,Fn=1027,xo=1028,vo=1029,Rr=1030,eh=1031;var ih=1033,_o=33776,yo=33777,Mo=33778,bo=33779,nh=35840,rh=35841,sh=35842,ah=35843,oh=36196,lh=37492,hh=37496,ch=37488,uh=37489,dh=37490,ph=37491,fh=37808,mh=37809,gh=37810,xh=37811,vh=37812,_h=37813,yh=37814,Mh=37815,bh=37816,Sh=37817,Th=37818,wh=37819,Eh=37820,Ah=37821,Rh=36492,Ch=36494,Ih=36495,Ph=36283,Lh=36284,Dh=36285,Nh=36286;var Kr=2300,Ma=2301,va=2302,Pl=2400,Ll=2401,Dl=2402;var qu=0,Yu=1,On="",Ce="srgb",An="srgb-linear",$r="linear",Jt="srgb";var En=7680;var Zu=512,Ju=513,Ku=514,So=515,$u=516,Qu=517,To=518,td=519,Nl=35044;var Uh="300 es",Wi=2e3,Qr=2001;function Fh(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Pp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function ts(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ed(){let r=ts("canvas");return r.style.display="block",r}var Xc={},or=null;function Oh(...r){let t="THREE."+r.shift();or?or("log",t,...r):console.log(t,...r)}function Et(...r){let t="THREE."+r.shift();or?or("warn",t,...r):console.warn(t,...r)}function wt(...r){let t="THREE."+r.shift();or?or("error",t,...r):console.error(t,...r)}function lr(...r){let t=r.join(" ");t in Xc||(Xc[t]=!0,Et(...r))}function id(r,t,e){return new Promise(function(i,n){setTimeout(function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}},e)})}var Xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i!==void 0&&i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}},De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _a=Math.PI/180,es=180/Math.PI;function Cr(){let r=4294967295*Math.random()|0,t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(De[255&r]+De[r>>8&255]+De[r>>16&255]+De[r>>24&255]+"-"+De[255&t]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[63&e|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[255&i]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]).toLowerCase()}function Ht(r,t,e){return Math.max(t,Math.min(e,r))}function Lp(r,t){return(r%t+t)%t}function nl(r,t,e){return(1-e)*r+e*t}function Gr(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function je(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var rt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ht(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let l=i[n+0],h=i[n+1],c=i[n+2],u=i[n+3],d=s[a+0],p=s[a+1],m=s[a+2],x=s[a+3];if(o<=0)return t[e+0]=l,t[e+1]=h,t[e+2]=c,void(t[e+3]=u);if(o>=1)return t[e+0]=d,t[e+1]=p,t[e+2]=m,void(t[e+3]=x);if(u!==x||l!==d||h!==p||c!==m){let f=l*d+h*p+c*m+u*x;f<0&&(d=-d,p=-p,m=-m,x=-x,f=-f);let g=1-o;if(f<.9995){let v=Math.acos(f),_=Math.sin(v);g=Math.sin(g*v)/_,l=l*g+d*(o=Math.sin(o*v)/_),h=h*g+p*o,c=c*g+m*o,u=u*g+x*o}else{l=l*g+d*o,h=h*g+p*o,c=c*g+m*o,u=u*g+x*o;let v=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=v,h*=v,c*=v,u*=v}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,a){let o=i[n],l=i[n+1],h=i[n+2],c=i[n+3],u=s[a],d=s[a+1],p=s[a+2],m=s[a+3];return t[e]=o*m+c*u+l*p-h*d,t[e+1]=l*m+c*d+h*u-o*p,t[e+2]=h*m+c*p+o*d-l*u,t[e+3]=c*m-o*u-l*d-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(n/2),u=o(s/2),d=l(i/2),p=l(n/2),m=l(s/2);switch(a){case"XYZ":this._x=d*c*u+h*p*m,this._y=h*p*u-d*c*m,this._z=h*c*m+d*p*u,this._w=h*c*u-d*p*m;break;case"YXZ":this._x=d*c*u+h*p*m,this._y=h*p*u-d*c*m,this._z=h*c*m-d*p*u,this._w=h*c*u+d*p*m;break;case"ZXY":this._x=d*c*u-h*p*m,this._y=h*p*u+d*c*m,this._z=h*c*m+d*p*u,this._w=h*c*u-d*p*m;break;case"ZYX":this._x=d*c*u-h*p*m,this._y=h*p*u+d*c*m,this._z=h*c*m-d*p*u,this._w=h*c*u+d*p*m;break;case"YZX":this._x=d*c*u+h*p*m,this._y=h*p*u+d*c*m,this._z=h*c*m-d*p*u,this._w=h*c*u-d*p*m;break;case"XZY":this._x=d*c*u-h*p*m,this._y=h*p*u-d*c*m,this._z=h*c*m+d*p*u,this._w=h*c*u+d*p*m;break;default:Et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-h)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(c-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+h)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(s-h)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+c)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(s+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ht(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+a*o+n*h-s*l,this._y=n*c+a*l+s*o-i*h,this._z=s*c+a*h+i*l-n*o,this._w=a*c-i*o-n*l-s*h,this._onChangeCallback(),this}slerp(t,e){if(e<=0)return this;if(e>=1)return this.copy(t);let i=t._x,n=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class r{constructor(t=0,e=0,i=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*n-o*i),c=2*(o*e-s*n),u=2*(s*i-a*e);return this.x=e+l*h+a*u-o*c,this.y=i+l*c+o*h-s*u,this.z=n+l*u+s*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return rl.copy(this).projectOnVector(t),this.sub(rl)}reflect(t){return this.sub(rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ht(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=2*Math.random()-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rl=new A,jc=new $e,Pt=class r{constructor(t,e,i,n,s,a,o,l,h){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,h)}set(t,e,i,n,s,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=e,c[4]=s,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],p=i[5],m=i[8],x=n[0],f=n[3],g=n[6],v=n[1],_=n[4],M=n[7],b=n[2],T=n[5],I=n[8];return s[0]=a*x+o*v+l*b,s[3]=a*f+o*_+l*T,s[6]=a*g+o*M+l*I,s[1]=h*x+c*v+u*b,s[4]=h*f+c*_+u*T,s[7]=h*g+c*M+u*I,s[2]=d*x+p*v+m*b,s[5]=d*f+p*_+m*T,s[8]=d*g+p*M+m*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-i*s*c+i*o*l+n*s*h-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*a-o*h,d=o*l-c*s,p=h*s-a*l,m=e*u+i*d+n*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(n*h-c*i)*x,t[2]=(o*i-n*a)*x,t[3]=d*x,t[4]=(c*e-n*l)*x,t[5]=(n*s-o*e)*x,t[6]=p*x,t[7]=(i*l-h*e)*x,t[8]=(a*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){let l=Math.cos(s),h=Math.sin(s);return this.set(i*l,i*h,-i*(l*a+h*o)+a+t,-n*h,n*l,-n*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(sl.makeScale(t,e)),this}rotate(t){return this.premultiply(sl.makeRotation(-t)),this}translate(t,e){return this.premultiply(sl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sl=new Pt,qc=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yc=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dp(){let r={enabled:!0,workingColorSpace:An,spaces:{},convert:function(n,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===Jt&&(n.r=Vi(n.r),n.g=Vi(n.g),n.b=Vi(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Jt&&(n.r=ar(n.r),n.g=ar(n.g),n.b=ar(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===""?$r:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return lr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return lr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[An]:{primaries:t,whitePoint:i,transfer:$r,toXYZ:qc,fromXYZ:Yc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:i,transfer:Jt,toXYZ:qc,fromXYZ:Yc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),r}var qt=Dp();function Vi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function ar(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Yn,ba=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Yn===void 0&&(Yn=ts("canvas")),Yn.width=t.width,Yn.height=t.height;let n=Yn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Yn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ts("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=255*Vi(s[a]/255);return i.putImageData(n,0,0),e}if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(255*Vi(e[i]/255)):e[i]=Vi(e[i]);return{data:e,width:t.width,height:t.height}}return Et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Np=0,hr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Cr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(al(n[a].image)):s.push(al(n[a]))}else s=al(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function al(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ba.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Et("Texture: Unable to serialize Texture."),{})}var Up=0,ol=new A,Ge=class r extends Xi{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=1001,n=1001,s=1006,a=1008,o=1023,l=1009,h=r.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Cr(),this.name="",this.source=new hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ol).x}get height(){return this.source.getSize(ol).y}get depth(){return this.source.getSize(ol).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Et(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];n!==void 0?n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i:Et(`Texture.setValues(): property '${e}' does not exist.`)}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ln:t.x=t.x-Math.floor(t.x);break;case hn:t.x=t.x<0?0:1;break;case ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case ln:t.y=t.y-Math.floor(t.y);break;case hn:t.y=t.y<0?0:1;break;case ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ge.DEFAULT_IMAGE=null,Ge.DEFAULT_MAPPING=Jl,Ge.DEFAULT_ANISOTROPY=1;var se=class r{constructor(t=0,e=0,i=0,n=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],p=l[5],m=l[9],x=l[2],f=l[6],g=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-f)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+f)<.1&&Math.abs(h+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,M=(p+1)/2,b=(g+1)/2,T=(c+d)/4,I=(u+x)/4,F=(m+f)/4;return _>M&&_>b?_<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(_),n=T/i,s=I/i):M>b?M<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(M),i=T/n,s=F/n):b<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(b),i=I/s,n=F/s),this.set(i,n,s,e),this}let v=Math.sqrt((f-m)*(f-m)+(u-x)*(u-x)+(d-c)*(d-c));return Math.abs(v)<.001&&(v=1),this.x=(f-m)/v,this.y=(u-x)/v,this.z=(d-c)/v,this.w=Math.acos((h+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this.w=Ht(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this.w=Ht(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sa=class extends Xi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);let n={width:t,height:e,depth:i.depth},s=new Ge(n);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new hr(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qe=class extends Sa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},is=class extends Ge{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=si,this.minFilter=si,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ta=class extends Ge{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=si,this.minFilter=si,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ai=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fi):fi.fromBufferAttribute(s,a),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qs.copy(i.boundingBox)),qs.applyMatrix4(t.matrixWorld),this.union(qs)}let n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hr),Ys.subVectors(this.max,Hr),Zn.subVectors(t.a,Hr),Jn.subVectors(t.b,Hr),Kn.subVectors(t.c,Hr),Qi.subVectors(Jn,Zn),tn.subVectors(Kn,Jn),bn.subVectors(Zn,Kn);let e=[0,-Qi.z,Qi.y,0,-tn.z,tn.y,0,-bn.z,bn.y,Qi.z,0,-Qi.x,tn.z,0,-tn.x,bn.z,0,-bn.x,-Qi.y,Qi.x,0,-tn.y,tn.x,0,-bn.y,bn.x,0];return!!ll(e,Zn,Jn,Kn,Ys)&&(e=[1,0,0,0,1,0,0,0,1],!!ll(e,Zn,Jn,Kn,Ys)&&(Zs.crossVectors(Qi,tn),e=[Zs.x,Zs.y,Zs.z],ll(e,Zn,Jn,Kn,Ys)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(fi).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new A,new A,new A,new A,new A,new A,new A,new A],fi=new A,qs=new ai,Zn=new A,Jn=new A,Kn=new A,Qi=new A,tn=new A,bn=new A,Hr=new A,Ys=new A,Zs=new A,Sn=new A;function ll(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Sn.fromArray(r,s);let o=n.x*Math.abs(Sn.x)+n.y*Math.abs(Sn.y)+n.z*Math.abs(Sn.z),l=t.dot(Sn),h=e.dot(Sn),c=i.dot(Sn);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Fp=new ai,Vr=new A,hl=new A,oi=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Fp.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vr.subVectors(t,this.center);let e=Vr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=.5*(i-this.radius);this.center.addScaledVector(Vr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vr.copy(t.center).add(hl)),this.expandByPoint(Vr.copy(t.center).sub(hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bi=new A,cl=new A,Js=new A,en=new A,ul=new A,Ks=new A,dl=new A,Rn=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){cl.copy(t).add(e).multiplyScalar(.5),Js.copy(e).sub(t).normalize(),en.copy(this.origin).sub(cl);let s=.5*t.distanceTo(e),a=-this.direction.dot(Js),o=en.dot(this.direction),l=-en.dot(Js),h=en.lengthSq(),c=Math.abs(1-a*a),u,d,p,m;if(c>0)if(u=a*l-o,d=a*o-l,m=s*c,u>=0)if(d>=-m)if(d<=m){let x=1/c;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+h}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+h):d<=m?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+h):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+h);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(cl).addScaledVector(Js,d),p}intersectSphere(t,e){Bi.subVectors(t.center,this.origin);let i=Bi.dot(this.direction),n=Bi.dot(Bi)-i*i,s=t.radius*t.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return!(t.radius<0)&&this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0?!0:t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,n=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,n=(t.min.x-d.x)*h),c>=0?(s=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c):(s=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c),i>a||s>n?null:((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n?null:((o>i||i!=i)&&(i=o),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,e)))}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,i,n,s){ul.subVectors(e,t),Ks.subVectors(i,t),dl.crossVectors(ul,Ks);let a,o=this.direction.dot(dl);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}en.subVectors(this.origin,t);let l=a*this.direction.dot(Ks.crossVectors(en,Ks));if(l<0)return null;let h=a*this.direction.dot(ul.cross(en));if(h<0||l+h>o)return null;let c=-a*en.dot(dl);return c<0?null:this.at(c/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class r{constructor(t,e,i,n,s,a,o,l,h,c,u,d,p,m,x,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,h,c,u,d,p,m,x,f)}set(t,e,i,n,s,a,o,l,h,c,u,d,p,m,x,f){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=h,g[6]=c,g[10]=u,g[14]=d,g[3]=p,g[7]=m,g[11]=x,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,i=t.elements,n=1/$n.setFromMatrixColumn(t,0).length(),s=1/$n.setFromMatrixColumn(t,1).length(),a=1/$n.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),c=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=a*c,p=a*u,m=o*c,x=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=p+m*h,e[5]=d-x*h,e[9]=-o*l,e[2]=x-d*h,e[6]=m+p*h,e[10]=a*l}else if(t.order==="YXZ"){let d=l*c,p=l*u,m=h*c,x=h*u;e[0]=d+x*o,e[4]=m*o-p,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=p*o-m,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*c,p=l*u,m=h*c,x=h*u;e[0]=d-x*o,e[4]=-a*u,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*c,e[9]=x-d*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*c,p=a*u,m=o*c,x=o*u;e[0]=l*c,e[4]=m*h-p,e[8]=d*h+x,e[1]=l*u,e[5]=x*h+d,e[9]=p*h-m,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*h,m=o*l,x=o*h;e[0]=l*c,e[4]=x-d*u,e[8]=m*u+p,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=p*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,p=a*h,m=o*l,x=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+x,e[5]=a*c,e[9]=p*u-m,e[2]=m*u-p,e[6]=o*c,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Op,t,Bp)}lookAt(t,e,i){let n=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),nn.crossVectors(i,Ze),nn.lengthSq()===0&&(Math.abs(i.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),nn.crossVectors(i,Ze)),nn.normalize(),$s.crossVectors(Ze,nn),n[0]=nn.x,n[4]=$s.x,n[8]=Ze.x,n[1]=nn.y,n[5]=$s.y,n[9]=Ze.y,n[2]=nn.z,n[6]=$s.z,n[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],p=i[13],m=i[2],x=i[6],f=i[10],g=i[14],v=i[3],_=i[7],M=i[11],b=i[15],T=n[0],I=n[4],F=n[8],C=n[12],z=n[1],G=n[5],B=n[9],V=n[13],O=n[2],j=n[6],X=n[10],W=n[14],at=n[3],ft=n[7],dt=n[11],lt=n[15];return s[0]=a*T+o*z+l*O+h*at,s[4]=a*I+o*G+l*j+h*ft,s[8]=a*F+o*B+l*X+h*dt,s[12]=a*C+o*V+l*W+h*lt,s[1]=c*T+u*z+d*O+p*at,s[5]=c*I+u*G+d*j+p*ft,s[9]=c*F+u*B+d*X+p*dt,s[13]=c*C+u*V+d*W+p*lt,s[2]=m*T+x*z+f*O+g*at,s[6]=m*I+x*G+f*j+g*ft,s[10]=m*F+x*B+f*X+g*dt,s[14]=m*C+x*V+f*W+g*lt,s[3]=v*T+_*z+M*O+b*at,s[7]=v*I+_*G+M*j+b*ft,s[11]=v*F+_*B+M*X+b*dt,s[15]=v*C+_*V+M*W+b*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],p=t[14],m=t[3],x=t[7],f=t[11],g=t[15],v=l*p-h*d,_=o*p-h*u,M=o*d-l*u,b=a*p-h*c,T=a*d-l*c,I=a*u-o*c;return e*(x*v-f*_+g*M)-i*(m*v-f*b+g*T)+n*(m*_-x*b+g*I)-s*(m*M-x*T+f*I)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],p=t[11],m=t[12],x=t[13],f=t[14],g=t[15],v=u*f*h-x*d*h+x*l*p-o*f*p-u*l*g+o*d*g,_=m*d*h-c*f*h-m*l*p+a*f*p+c*l*g-a*d*g,M=c*x*h-m*u*h+m*o*p-a*x*p-c*o*g+a*u*g,b=m*u*l-c*x*l-m*o*d+a*x*d+c*o*f-a*u*f,T=e*v+i*_+n*M+s*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/T;return t[0]=v*I,t[1]=(x*d*s-u*f*s-x*n*p+i*f*p+u*n*g-i*d*g)*I,t[2]=(o*f*s-x*l*s+x*n*h-i*f*h-o*n*g+i*l*g)*I,t[3]=(u*l*s-o*d*s-u*n*h+i*d*h+o*n*p-i*l*p)*I,t[4]=_*I,t[5]=(c*f*s-m*d*s+m*n*p-e*f*p-c*n*g+e*d*g)*I,t[6]=(m*l*s-a*f*s-m*n*h+e*f*h+a*n*g-e*l*g)*I,t[7]=(a*d*s-c*l*s+c*n*h-e*d*h-a*n*p+e*l*p)*I,t[8]=M*I,t[9]=(m*u*s-c*x*s-m*i*p+e*x*p+c*i*g-e*u*g)*I,t[10]=(a*x*s-m*o*s+m*i*h-e*x*h-a*i*g+e*o*g)*I,t[11]=(c*o*s-a*u*s-c*i*h+e*u*h+a*i*p-e*o*p)*I,t[12]=b*I,t[13]=(c*x*n-m*u*n+m*i*d-e*x*d-c*i*f+e*u*f)*I,t[14]=(m*o*n-a*x*n-m*i*l+e*x*l+a*i*f-e*o*f)*I,t[15]=(a*u*n-c*o*n+c*i*l-e*u*l-a*i*d+e*o*d)*I,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,h=s*a,c=s*o;return this.set(h*a+i,h*o-n*l,h*l+n*o,0,h*o+n*l,c*o+i,c*l-n*a,0,h*l-n*o,c*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,h=s+s,c=a+a,u=o+o,d=s*h,p=s*c,m=s*u,x=a*c,f=a*u,g=o*u,v=l*h,_=l*c,M=l*u,b=i.x,T=i.y,I=i.z;return n[0]=(1-(x+g))*b,n[1]=(p+M)*b,n[2]=(m-_)*b,n[3]=0,n[4]=(p-M)*T,n[5]=(1-(d+g))*T,n[6]=(f+v)*T,n[7]=0,n[8]=(m+_)*I,n[9]=(f-v)*I,n[10]=(1-(d+x))*I,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;if(t.x=n[12],t.y=n[13],t.z=n[14],this.determinant()===0)return i.set(1,1,1),e.identity(),this;let s=$n.set(n[0],n[1],n[2]).length(),a=$n.set(n[4],n[5],n[6]).length(),o=$n.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),mi.copy(this);let l=1/s,h=1/a,c=1/o;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=c,mi.elements[9]*=c,mi.elements[10]*=c,e.setFromRotationMatrix(mi),i.x=s,i.y=a,i.z=o,this}makePerspective(t,e,i,n,s,a,o=2e3,l=!1){let h=this.elements,c=2*s/(e-t),u=2*s/(i-n),d=(e+t)/(e-t),p=(i+n)/(i-n),m,x;if(l)m=s/(a-s),x=a*s/(a-s);else if(o===Wi)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else{if(o!==Qr)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);m=-a/(a-s),x=-a*s/(a-s)}return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=2e3,l=!1){let h=this.elements,c=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),p=-(i+n)/(i-n),m,x;if(l)m=1/(a-s),x=a/(a-s);else if(o===Wi)m=-2/(a-s),x=-(a+s)/(a-s);else{if(o!==Qr)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=-1/(a-s),x=-s/(a-s)}return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=m,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},$n=new A,mi=new St,Op=new A(0,0,0),Bp=new A(1,1,1),nn=new A,$s=new A,Ze=new A,Zc=new St,Jc=new $e,He=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],a=n[4],o=n[8],l=n[1],h=n[5],c=n[9],u=n[2],d=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:Et("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Zc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jc.setFromEuler(this),this.setFromQuaternion(Jc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};He.DEFAULT_ORDER="XYZ";var ns=class{constructor(){this.mask=1}set(t){this.mask=1<<t>>>0}enable(t){this.mask|=1<<t}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t}disable(t){this.mask&=~(1<<t)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return!!(this.mask&1<<t)}},zp=0,Kc=new A,Qn=new $e,zi=new St,Qs=new A,Wr=new A,kp=new A,Gp=new $e,$c=new A(1,0,0),Qc=new A(0,1,0),tu=new A(0,0,1),eu={type:"added"},Hp={type:"removed"},tr={type:"childadded",child:null},pl={type:"childremoved",child:null},Ee=class r extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new A,e=new He,i=new $e,n=new A(1,1,1);e._onChange(function(){i.setFromEuler(e,!1)}),i._onChange(function(){e.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new St},normalMatrix:{value:new Pt}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qn.setFromAxisAngle(t,e),this.quaternion.multiply(Qn),this}rotateOnWorldAxis(t,e){return Qn.setFromAxisAngle(t,e),this.quaternion.premultiply(Qn),this}rotateX(t){return this.rotateOnAxis($c,t)}rotateY(t){return this.rotateOnAxis(Qc,t)}rotateZ(t){return this.rotateOnAxis(tu,t)}translateOnAxis(t,e){return Kc.copy(t).applyQuaternion(this.quaternion),this.position.add(Kc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($c,t)}translateY(t){return this.translateOnAxis(Qc,t)}translateZ(t){return this.translateOnAxis(tu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Qs.copy(t):Qs.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Wr,Qs,this.up):zi.lookAt(Qs,Wr,this.up),this.quaternion.setFromRotationMatrix(zi),n&&(zi.extractRotation(n.matrixWorld),Qn.setFromRotationMatrix(zi),this.quaternion.premultiply(Qn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(eu),tr.child=t,this.dispatchEvent(tr),tr.child=null):wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hp),pl.child=t,this.dispatchEvent(pl),pl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(eu),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,t,kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,Gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Ee.DEFAULT_UP=new A(0,1,0),Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=new A,ki=new A,fl=new A,Gi=new A,er=new A,ir=new A,iu=new A,ml=new A,gl=new A,xl=new A,vl=new se,_l=new se,yl=new se,Hi=class r{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),gi.subVectors(t,e),n.cross(gi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){gi.subVectors(n,e),ki.subVectors(i,e),fl.subVectors(t,e);let a=gi.dot(gi),o=gi.dot(ki),l=gi.dot(fl),h=ki.dot(ki),c=ki.dot(fl),u=a*h-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(h*l-o*c)*d,m=(a*c-o*l)*d;return s.set(1-p-m,m,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Gi)!==null&&Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,i,n,s,a,o,l){return this.getBarycoord(t,e,i,n,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Gi.x),l.addScaledVector(a,Gi.y),l.addScaledVector(o,Gi.z),l)}static getInterpolatedAttribute(t,e,i,n,s,a){return vl.setScalar(0),_l.setScalar(0),yl.setScalar(0),vl.fromBufferAttribute(t,e),_l.fromBufferAttribute(t,i),yl.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(vl,s.x),a.addScaledVector(_l,s.y),a.addScaledVector(yl,s.z),a}static isFrontFacing(t,e,i,n){return gi.subVectors(i,e),ki.subVectors(t,e),gi.cross(ki).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),.5*gi.cross(ki).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,a,o;er.subVectors(n,i),ir.subVectors(s,i),ml.subVectors(t,i);let l=er.dot(ml),h=ir.dot(ml);if(l<=0&&h<=0)return e.copy(i);gl.subVectors(t,n);let c=er.dot(gl),u=ir.dot(gl);if(c>=0&&u<=c)return e.copy(n);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(i).addScaledVector(er,a);xl.subVectors(t,s);let p=er.dot(xl),m=ir.dot(xl);if(m>=0&&p<=m)return e.copy(s);let x=p*h-l*m;if(x<=0&&h>=0&&m<=0)return o=h/(h-m),e.copy(i).addScaledVector(ir,o);let f=c*m-p*u;if(f<=0&&u-c>=0&&p-m>=0)return iu.subVectors(s,n),o=(u-c)/(u-c+(p-m)),e.copy(n).addScaledVector(iu,o);let g=1/(f+x+d);return a=x*g,o=d*g,e.copy(i).addScaledVector(er,a).addScaledVector(ir,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rn={h:0,s:0,l:0},ta={h:0,s:0,l:0};function Ml(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+6*(t-r)*e:e<.5?t:e<2/3?r+6*(t-r)*(2/3-e):r}var mt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,qt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,qt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=qt.workingColorSpace){if(t=Lp(t,1),e=Ht(e,0,1),i=Ht(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Ml(a,s,t+1/3),this.g=Ml(a,s,t),this.b=Ml(a,s,t-1/3)}return qt.colorSpaceToWorking(this,n),this}setStyle(t,e=Ce){function i(s){s!==void 0&&parseFloat(s)<1&&Et("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Et("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Et("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let i=nd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Et("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return qt.workingToColorSpace(Ne.copy(this),t),65536*Math.round(Ht(255*Ne.r,0,255))+256*Math.round(Ht(255*Ne.g,0,255))+Math.round(Ht(255*Ne.b,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.workingToColorSpace(Ne.copy(this),e);let i=Ne.r,n=Ne.g,s=Ne.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=qt.workingColorSpace){return qt.workingToColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=Ce){qt.workingToColorSpace(Ne.copy(this),t);let e=Ne.r,i=Ne.g,n=Ne.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(t,e,i){return this.getHSL(rn),this.setHSL(rn.h+t,rn.s+e,rn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(rn),t.getHSL(ta);let i=nl(rn.h,ta.h,e),n=nl(rn.s,ta.s,e),s=nl(rn.l,ta.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ne=new mt;mt.NAMES=nd;var Vp=0,Ri=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Cr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=En,this.stencilZFail=En,this.stencilZPass=En,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Et(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i:Et(`Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==En&&(i.stencilFail=this.stencilFail),this.stencilZFail!==En&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==En&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),e){let s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ee=class extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Fg=Wp();function Wp(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):h<-14?(i[l]=1024>>-h-14,i[256|l]=1024>>-h-14|32768,n[l]=-h-1,n[256|l]=-h-1):h<=15?(i[l]=h+15<<10,i[256|l]=h+15<<10|32768,n[l]=13,n[256|l]=13):h<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;!(8388608&h);)h<<=1,c-=8388608;h&=-8388609,c+=947912704,s[l]=h|c}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}var ve=new A,ea=new rt,Xp=0,Ue=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Nl,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ea.fromBufferAttribute(this,e),ea.applyMatrix3(t),this.setXY(e,ea.x,ea.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Gr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=je(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gr(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gr(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gr(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array),n=je(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array),n=je(n,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nl&&(t.usage=this.usage),t}};var rs=class extends Ue{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ss=class extends Ue{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var gt=class extends Ue{constructor(t,e,i){super(new Float32Array(t),e,i)}},jp=0,ri=new St,bl=new Ee,nr=new A,Je=new ai,Xr=new ai,we=new A,Xt=class r extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fh(t)?ss:rs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Pt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,i){return ri.makeTranslation(t,e,i),this.applyMatrix4(ri),this}scale(t,e,i){return ri.makeScale(t,e,i),this.applyMatrix4(ri),this}lookAt(t){return bl.lookAt(t),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Je.setFromBufferAttribute(s),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new A,1/0);if(t){let i=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Xr.setFromBufferAttribute(o),this.morphTargetsRelative?(we.addVectors(Je.min,Xr.min),Je.expandByPoint(we),we.addVectors(Je.max,Xr.max),Je.expandByPoint(we)):(Je.expandByPoint(Xr.min),Je.expandByPoint(Xr.max))}Je.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)we.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(we));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)we.fromBufferAttribute(o,h),l&&(nr.fromBufferAttribute(t,h),we.add(nr)),n=Math.max(n,i.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0)return void wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let F=0;F<i.count;F++)o[F]=new A,l[F]=new A;let h=new A,c=new A,u=new A,d=new rt,p=new rt,m=new rt,x=new A,f=new A;function g(F,C,z){h.fromBufferAttribute(i,F),c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,z),d.fromBufferAttribute(s,F),p.fromBufferAttribute(s,C),m.fromBufferAttribute(s,z),c.sub(h),u.sub(h),p.sub(d),m.sub(d);let G=1/(p.x*m.y-m.x*p.y);isFinite(G)&&(x.copy(c).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(G),f.copy(u).multiplyScalar(p.x).addScaledVector(c,-m.x).multiplyScalar(G),o[F].add(x),o[C].add(x),o[z].add(x),l[F].add(f),l[C].add(f),l[z].add(f))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let F=0,C=v.length;F<C;++F){let z=v[F],G=z.start;for(let B=G,V=G+z.count;B<V;B+=3)g(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let _=new A,M=new A,b=new A,T=new A;function I(F){b.fromBufferAttribute(n,F),T.copy(b);let C=o[F];_.copy(C),_.sub(b.multiplyScalar(b.dot(C))).normalize(),M.crossVectors(T,C);let z=M.dot(l[F])<0?-1:1;a.setXYZW(F,_.x,_.y,_.z,z)}for(let F=0,C=v.length;F<C;++F){let z=v[F],G=z.start;for(let B=G,V=G+z.count;B<V;B+=3)I(t.getX(B+0)),I(t.getX(B+1)),I(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ue(new Float32Array(3*e.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new A,s=new A,a=new A,o=new A,l=new A,h=new A,c=new A,u=new A;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),x=t.getX(d+1),f=t.getX(d+2);n.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,f),c.subVectors(a,s),u.subVectors(n,s),c.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,f),o.add(c),l.add(c),h.add(c),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(f,h.x,h.y,h.z)}else for(let d=0,p=e.count;d<p;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,s),u.subVectors(n,s),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)we.fromBufferAttribute(t,e),we.normalize(),t.setXYZ(e,we.x,we.y,we.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),p=0,m=0;for(let x=0,f=l.length;x<f;x++){p=o.isInterleavedBufferAttribute?l[x]*o.data.stride+o.offset:l[x]*c;for(let g=0;g<c;g++)d[m++]=h[p++]}return new Ue(d,c,u)}if(this.index===null)return Et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=t(n[o],i);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],h=s[o];for(let c=0,u=h.length;c<u;c++){let d=t(h[c],i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];c.push(p.toJSON(t.data))}c.length>0&&(n[l]=c,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let h in n){let c=n[h];this.setAttribute(h,c.clone(e))}let s=t.morphAttributes;for(let h in s){let c=[],u=s[h];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nu=new St,Tn=new Rn,ia=new oi,ru=new A,na=new A,ra=new A,sa=new A,Sl=new A,aa=new A,su=new A,oa=new A,Tt=class extends Ee{constructor(t=new Xt,e=new ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(s&&o){aa.set(0,0,0);for(let l=0,h=s.length;l<h;l++){let c=o[l],u=s[l];c!==0&&(Sl.fromBufferAttribute(u,t),a?aa.addScaledVector(Sl,c):aa.addScaledVector(Sl.sub(e),c))}e.add(aa)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(s),Tn.copy(t.ray).recast(t.near),ia.containsPoint(Tn.origin)===!1&&(Tn.intersectSphere(ia,ru)===null||Tn.origin.distanceToSquared(ru)>(t.far-t.near)**2))return;nu.copy(s).invert(),Tn.copy(t.ray).applyMatrix4(nu),i.boundingBox!==null&&Tn.intersectsBox(i.boundingBox)===!1||this._computeIntersections(t,e,Tn)}}_computeIntersections(t,e,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let f=d[m],g=a[f.materialIndex];for(let v=Math.max(f.start,p.start),_=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));v<_;v+=3)n=la(this,g,t,i,h,c,u,o.getX(v),o.getX(v+1),o.getX(v+2)),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=f.materialIndex,e.push(n))}else for(let m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);m<x;m+=3)n=la(this,a,t,i,h,c,u,o.getX(m),o.getX(m+1),o.getX(m+2)),n&&(n.faceIndex=Math.floor(m/3),e.push(n));else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let f=d[m],g=a[f.materialIndex];for(let v=Math.max(f.start,p.start),_=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));v<_;v+=3)n=la(this,g,t,i,h,c,u,v,v+1,v+2),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=f.materialIndex,e.push(n))}else for(let m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);m<x;m+=3)n=la(this,a,t,i,h,c,u,m,m+1,m+2),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}};function la(r,t,e,i,n,s,a,o,l,h){r.getVertexPosition(o,na),r.getVertexPosition(l,ra),r.getVertexPosition(h,sa);let c=(function(u,d,p,m,x,f,g,v){let _;if(_=d.side===1?m.intersectTriangle(g,f,x,!0,v):m.intersectTriangle(x,f,g,d.side===0,v),_===null)return null;oa.copy(v),oa.applyMatrix4(u.matrixWorld);let M=p.ray.origin.distanceTo(oa);return M<p.near||M>p.far?null:{distance:M,point:oa.clone(),object:u}})(r,t,e,i,na,ra,sa,su);if(c){let u=new A;Hi.getBarycoord(su,na,ra,sa,u),n&&(c.uv=Hi.getInterpolatedAttribute(n,o,l,h,u,new rt)),s&&(c.uv1=Hi.getInterpolatedAttribute(s,o,l,h,u,new rt)),a&&(c.normal=Hi.getInterpolatedAttribute(a,o,l,h,u,new A),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new A,materialIndex:0};Hi.getNormal(na,ra,sa,d.normal),c.face=d,c.barycoord=u}return c}var xi=class r extends Xt{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],h=[],c=[],u=[],d=0,p=0;function m(x,f,g,v,_,M,b,T,I,F,C){let z=M/I,G=b/F,B=M/2,V=b/2,O=T/2,j=I+1,X=F+1,W=0,at=0,ft=new A;for(let dt=0;dt<X;dt++){let lt=dt*G-V;for(let Mt=0;Mt<j;Mt++){let Q=Mt*z-B;ft[x]=Q*v,ft[f]=lt*_,ft[g]=O,h.push(ft.x,ft.y,ft.z),ft[x]=0,ft[f]=0,ft[g]=T>0?1:-1,c.push(ft.x,ft.y,ft.z),u.push(Mt/I),u.push(1-dt/F),W+=1}}for(let dt=0;dt<F;dt++)for(let lt=0;lt<I;lt++){let Mt=d+lt+j*dt,Q=d+lt+j*(dt+1),st=d+(lt+1)+j*(dt+1),ct=d+(lt+1)+j*dt;l.push(Mt,Q,ct),l.push(Q,st,ct),at+=6}o.addGroup(p,at,C),p+=at,d+=W}m("z","y","x",-1,-1,i,e,t,a,s,0),m("z","y","x",1,-1,i,e,-t,a,s,1),m("x","z","y",1,1,t,i,e,n,a,2),m("x","z","y",1,-1,t,i,-e,n,a,3),m("x","y","z",1,-1,t,e,i,n,s,4),m("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Bn(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(Et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Be(r){let t={};for(let e=0;e<r.length;e++){let i=Bn(r[e]);for(let n in i)t[n]=i[n]}return t}function Bh(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var rd={clone:Bn,merge:Be},Ve=class extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bn(t.uniforms),this.uniformsGroups=(function(e){let i=[];for(let n=0;n<e.length;n++)i.push(e[n].clone());return i})(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?e.uniforms[n]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[n]={type:"m4",value:s.toArray()}:e.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},cr=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},sn=new A,au=new rt,ou=new rt,Ie=class extends cr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=2*es*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(.5*_a*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*es*Math.atan(Math.tan(.5*_a*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){sn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(sn.x,sn.y).multiplyScalar(-t/sn.z),sn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sn.x,sn.y).multiplyScalar(-t/sn.z)}getViewSize(t,e){return this.getViewBounds(t,au,ou),e.subVectors(ou,au)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(.5*_a*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*n/l,e-=a.offsetY*i/h,n*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},rr=-90,wa=class extends Ee{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ie(rr,1,t,e);n.layers=this.layers,this.add(n);let s=new Ie(rr,1,t,e);s.layers=this.layers,this.add(s);let a=new Ie(rr,1,t,e);a.layers=this.layers,this.add(a);let o=new Ie(rr,1,t,e);o.layers=this.layers,this.add(o);let l=new Ie(rr,1,t,e);l.layers=this.layers,this.add(l);let h=new Ie(rr,1,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,l]=e;for(let h of e)this.remove(h);if(t===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(t!==Qr)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,h),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,c),t.setRenderTarget(u,d,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},as=class extends Ge{constructor(t=[],e=301,i,n,s,a,o,l,h,c){super(t,e,i,n,s,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},os=class extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new as(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new xi(5,5,5),s=new Ve({name:"CubemapFromEquirect",uniforms:Bn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=e;let a=new Tt(n,s),o=e.minFilter;return e.minFilter===Un&&(e.minFilter=Fe),new wa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}},te=class extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},qp={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,i),g=this._getHandJoint(h,x);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),p=.02,m=.005;h.inputState.pinching&&d>p+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=p-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qp)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new te;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var ls=class r{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new mt(t),this.near=e,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},dr=class extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new He,this.environmentIntensity=1,this.environmentRotation=new He,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Og=new A;var Bg=new A,zg=new A,kg=new A,Gg=new rt,Hg=new rt,Vg=new St,Wg=new A,Xg=new A,jg=new A,qg=new rt,Yg=new rt,Zg=new rt;var Jg=new A,Kg=new A;var $g=new A,Qg=new se,t0=new se,e0=new A,i0=new St,n0=new A,r0=new oi,s0=new St,a0=new Rn;var hs=class extends Ge{constructor(t=null,e=1,i=1,n,s,a,o,l,h=1003,c=1003,u,d){super(null,a,o,l,h,c,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},o0=new St,l0=new St;var cs=class extends Ue{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sr=new St,lu=new St,ha=[],hu=new ai,Yp=new St,jr=new Tt,qr=new oi,Oe=class extends Tt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cs(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Yp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,sr),hu.copy(t.boundingBox).applyMatrix4(sr),this.boundingBox.union(hu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,sr),qr.copy(t.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,16*t)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=t*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=n[s+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(i),t.ray.intersectsSphere(qr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,sr),lu.multiplyMatrices(i,sr),jr.matrixWorld=lu,jr.raycast(t,ha);for(let a=0,o=ha.length;a<o;a++){let l=ha[a];l.instanceId=s,l.object=this,e.push(l)}ha.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new cs(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),e.toArray(this.instanceColor.array,3*t)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,16*t)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new hs(new Float32Array(n*this.count),n,this.count,xo,hi));let s=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Tl=new A,Zp=new A,Jp=new Pt,Ei=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Tl.subVectors(i,e).cross(Zp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Tl),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Jp.getNormalMatrix(t),n=this.coplanarPoint(Tl).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},wn=new oi,Kp=new rt(.5,.5),ca=new A,cn=class{constructor(t=new Ei,e=new Ei,i=new Ei,n=new Ei,s=new Ei,a=new Ei){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=2e3,i=!1){let n=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],h=s[3],c=s[4],u=s[5],d=s[6],p=s[7],m=s[8],x=s[9],f=s[10],g=s[11],v=s[12],_=s[13],M=s[14],b=s[15];if(n[0].setComponents(h-a,p-c,g-m,b-v).normalize(),n[1].setComponents(h+a,p+c,g+m,b+v).normalize(),n[2].setComponents(h+o,p+u,g+x,b+_).normalize(),n[3].setComponents(h-o,p-u,g-x,b-_).normalize(),i)n[4].setComponents(l,d,f,M).normalize(),n[5].setComponents(h-l,p-d,g-f,b-M).normalize();else if(n[4].setComponents(h-l,p-d,g-f,b-M).normalize(),e===Wi)n[5].setComponents(h+l,p+d,g+f,b+M).normalize();else{if(e!==Qr)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);n[5].setComponents(l,d,f,M).normalize()}return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wn)}intersectsSprite(t){wn.center.set(0,0,0);let e=Kp.distanceTo(t.center);return wn.radius=.7071067811865476+e,wn.applyMatrix4(t.matrixWorld),this.intersectsSphere(wn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ca.x=n.normal.x>0?t.max.x:t.min.x,ca.y=n.normal.y>0?t.max.y:t.min.y,ca.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ti=new St,wi=new cn,Ea=class r{constructor(){this.coordinateSystem=Wi}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Ti.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),wi.setFromProjectionMatrix(Ti,n.coordinateSystem,n.reversedDepth),wi.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Ti.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),wi.setFromProjectionMatrix(Ti,n.coordinateSystem,n.reversedDepth),wi.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Ti.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),wi.setFromProjectionMatrix(Ti,n.coordinateSystem,n.reversedDepth),wi.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Ti.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),wi.setFromProjectionMatrix(Ti,n.coordinateSystem,n.reversedDepth),wi.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Ti.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),wi.setFromProjectionMatrix(Ti,n.coordinateSystem,n.reversedDepth),wi.containsPoint(t))return!0}return!1}clone(){return new r}};var Ul=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,i,n){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},h0=new St,c0=new mt(1,1,1),u0=new cn,d0=new Ea,p0=new ai,f0=new oi,m0=new A,g0=new A,x0=new A,v0=new Ul,_0=new Tt;var y0=new A,M0=new A,b0=new St,S0=new Rn,T0=new oi,w0=new A,E0=new A;var A0=new A,R0=new A;var C0=new St,I0=new Rn,P0=new oi,L0=new A;var ji=class extends Ge{constructor(t,e,i,n,s,a,o,l,h){super(t,e,i,n,s,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},un=class extends Ge{constructor(t,e,i=1014,n,s,a,o=1003,l=1003,h,c=1026,u=1){if(c!==mn&&c!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:t,height:e,depth:u},n,s,a,o,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Aa=class extends un{constructor(t,e=1014,i=301,n,s,a=1003,o=1003,l,h=1026){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,i,n,s,a,o,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},us=class extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ra=class r extends Xt{constructor(t=1,e=1,i=4,n=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:s},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],h=[],c=e/2,u=Math.PI/2*t,d=e,p=2*u+d,m=2*i+s,x=n+1,f=new A,g=new A;for(let v=0;v<=m;v++){let _=0,M=0,b=0,T=0;if(v<=i){let C=v/i,z=C*Math.PI/2;M=-c-t*Math.cos(z),b=t*Math.sin(z),T=-t*Math.cos(z),_=C*u}else if(v<=i+s){let C=(v-i)/s;M=C*e-c,b=t,T=0,_=u+C*d}else{let C=(v-i-s)/i,z=C*Math.PI/2;M=c+t*Math.sin(z),b=t*Math.cos(z),T=t*Math.sin(z),_=u+d+C*u}let I=Math.max(0,Math.min(1,_/p)),F=0;v===0?F=.5/n:v===m&&(F=-.5/n);for(let C=0;C<=n;C++){let z=C/n,G=z*Math.PI*2,B=Math.sin(G),V=Math.cos(G);g.x=-b*V,g.y=M,g.z=b*B,o.push(g.x,g.y,g.z),f.set(-b*V,T,b*B),f.normalize(),l.push(f.x,f.y,f.z),h.push(z+F,I)}if(v>0){let C=(v-1)*x;for(let z=0;z<n;z++){let G=C+z,B=C+z+1,V=v*x+z,O=v*x+z+1;a.push(G,B,V),a.push(B,O,V)}}}this.setIndex(a),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},dn=class r extends Xt{constructor(t=1,e=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],a=[],o=[],l=[],h=new A,c=new rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=i+u/e*n;h.x=t*Math.cos(p),h.y=t*Math.sin(p),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[d]/t+1)/2,c.y=(a[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(o,3)),this.setAttribute("uv",new gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qi=class r extends Xt{constructor(t=1,e=1,i=1,n=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let h=this;n=Math.floor(n),s=Math.floor(s);let c=[],u=[],d=[],p=[],m=0,x=[],f=i/2,g=0;function v(_){let M=m,b=new rt,T=new A,I=0,F=_===!0?t:e,C=_===!0?1:-1;for(let G=1;G<=n;G++)u.push(0,f*C,0),d.push(0,C,0),p.push(.5,.5),m++;let z=m;for(let G=0;G<=n;G++){let B=G/n*l+o,V=Math.cos(B),O=Math.sin(B);T.x=F*O,T.y=f*C,T.z=F*V,u.push(T.x,T.y,T.z),d.push(0,C,0),b.x=.5*V+.5,b.y=.5*O*C+.5,p.push(b.x,b.y),m++}for(let G=0;G<n;G++){let B=M+G,V=z+G;_===!0?c.push(V,V+1,B):c.push(V+1,V,B),I+=3}h.addGroup(g,I,_===!0?1:2),g+=I}(function(){let _=new A,M=new A,b=0,T=(e-t)/i;for(let I=0;I<=s;I++){let F=[],C=I/s,z=C*(e-t)+t;for(let G=0;G<=n;G++){let B=G/n,V=B*l+o,O=Math.sin(V),j=Math.cos(V);M.x=z*O,M.y=-C*i+f,M.z=z*j,u.push(M.x,M.y,M.z),_.set(O,T,j).normalize(),d.push(_.x,_.y,_.z),p.push(B,1-C),F.push(m++)}x.push(F)}for(let I=0;I<n;I++)for(let F=0;F<s;F++){let C=x[F][I],z=x[F+1][I],G=x[F+1][I+1],B=x[F][I+1];(t>0||F!==0)&&(c.push(C,z,B),b+=3),(e>0||F!==s-1)&&(c.push(z,G,B),b+=3)}h.addGroup(g,b,0),g+=b})(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pr=class r extends qi{constructor(t=1,e=1,i=32,n=1,s=!1,a=0,o=2*Math.PI){super(0,t,e,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pn=class r extends Xt{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],a=[];function o(p,m,x,f){let g=f+1,v=[];for(let _=0;_<=g;_++){v[_]=[];let M=p.clone().lerp(x,_/g),b=m.clone().lerp(x,_/g),T=g-_;for(let I=0;I<=T;I++)v[_][I]=I===0&&_===g?M:M.clone().lerp(b,I/T)}for(let _=0;_<g;_++)for(let M=0;M<2*(g-_)-1;M++){let b=Math.floor(M/2);M%2==0?(l(v[_][b+1]),l(v[_+1][b]),l(v[_][b])):(l(v[_][b+1]),l(v[_+1][b+1]),l(v[_+1][b]))}}function l(p){s.push(p.x,p.y,p.z)}function h(p,m){let x=3*p;m.x=t[x+0],m.y=t[x+1],m.z=t[x+2]}function c(p,m,x,f){f<0&&p.x===1&&(a[m]=p.x-1),x.x===0&&x.z===0&&(a[m]=f/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let m=new A,x=new A,f=new A;for(let g=0;g<e.length;g+=3)h(e[g+0],m),h(e[g+1],x),h(e[g+2],f),o(m,x,f,p)})(n),(function(p){let m=new A;for(let x=0;x<s.length;x+=3)m.x=s[x+0],m.y=s[x+1],m.z=s[x+2],m.normalize().multiplyScalar(p),s[x+0]=m.x,s[x+1]=m.y,s[x+2]=m.z})(i),(function(){let p=new A;for(let m=0;m<s.length;m+=3){p.x=s[m+0],p.y=s[m+1],p.z=s[m+2];let x=u(p)/2/Math.PI+.5,f=d(p)/Math.PI+.5;a.push(x,1-f)}(function(){let m=new A,x=new A,f=new A,g=new A,v=new rt,_=new rt,M=new rt;for(let b=0,T=0;b<s.length;b+=9,T+=6){m.set(s[b+0],s[b+1],s[b+2]),x.set(s[b+3],s[b+4],s[b+5]),f.set(s[b+6],s[b+7],s[b+8]),v.set(a[T+0],a[T+1]),_.set(a[T+2],a[T+3]),M.set(a[T+4],a[T+5]),g.copy(m).add(x).add(f).divideScalar(3);let I=u(g);c(v,T+0,m,I),c(_,T+2,x,I),c(M,T+4,f,I)}})(),(function(){for(let m=0;m<a.length;m+=6){let x=a[m+0],f=a[m+2],g=a[m+4],v=Math.max(x,f,g),_=Math.min(x,f,g);v>.9&&_<.1&&(x<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),g<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new gt(s,3)),this.setAttribute("normal",new gt(s.slice(),3)),this.setAttribute("uv",new gt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}},Ca=class r extends pn{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},ua=new A,da=new A,wl=new A,pa=new Hi,Ia=class extends Xt{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let n=Math.pow(10,4),s=Math.cos(_a*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,h=[0,0,0],c=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<l;m+=3){a?(h[0]=a.getX(m),h[1]=a.getX(m+1),h[2]=a.getX(m+2)):(h[0]=m,h[1]=m+1,h[2]=m+2);let{a:x,b:f,c:g}=pa;if(x.fromBufferAttribute(o,h[0]),f.fromBufferAttribute(o,h[1]),g.fromBufferAttribute(o,h[2]),pa.getNormal(wl),u[0]=`${Math.round(x.x*n)},${Math.round(x.y*n)},${Math.round(x.z*n)}`,u[1]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,u[2]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let v=0;v<3;v++){let _=(v+1)%3,M=u[v],b=u[_],T=pa[c[v]],I=pa[c[_]],F=`${M}_${b}`,C=`${b}_${M}`;C in d&&d[C]?(wl.dot(d[C].normal)<=s&&(p.push(T.x,T.y,T.z),p.push(I.x,I.y,I.z)),d[C]=null):F in d||(d[F]={index0:h[v],index1:h[_],normal:wl.clone()})}}for(let m in d)if(d[m]){let{index0:x,index1:f}=d[m];ua.fromBufferAttribute(o,x),da.fromBufferAttribute(o,f),p.push(ua.x,ua.y,ua.z),p.push(da.x,da.y,da.z)}this.setAttribute("position",new gt(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Et("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,s=i.length,a;a=e||t*i[s-1];let o,l=0,h=s-1;for(;l<=h;)if(n=Math.floor(l+(h-l)/2),o=i[n]-a,o<0)l=n+1;else{if(!(o>0)){h=n;break}h=n-1}if(n=h,i[n]===a)return n/(s-1);let c=i[n];return(n+(a-c)/(i[n+1]-c))/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),l=e||(a.isVector2?new rt:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new A,n=[],s=[],a=[],o=new A,l=new St;for(let p=0;p<=t;p++){let m=p/t;n[p]=this.getTangentAt(m,new A)}s[0]=new A,a[0]=new A;let h=Number.MAX_VALUE,c=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ht(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(n[p],s[p])}if(e===!0){let p=Math.acos(Ht(s[0].dot(s[t]),-1,1));p/=t,n[0].dot(o.crossVectors(s[0],s[t]))>0&&(p=-p);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(n[m],p*m)),a[m].crossVectors(n[m],s[m])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},fr=class extends ti{constructor(t=0,e=0,i=1,n=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let i=e,n=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(s=a?0:n),this.aClockwise!==!0||a||(s===n?s=-n:s-=n);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=h-this.aY;l=d*c-p*u+this.aX,h=d*u+p*c+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pa=class extends fr{constructor(t,e,i,n,s,a){super(t,e,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zh(){let r=0,t=0,e=0,i=0;function n(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,h){n(a,o,h*(o-s),h*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,h,c,u){let d=(a-s)/h-(o-s)/(h+c)+(o-a)/c,p=(o-a)/c-(l-a)/(c+u)+(l-o)/u;d*=c,p*=c,n(a,o,d,p)},calc:function(s){let a=s*s;return r+t*s+e*a+i*(a*s)}}}var fa=new A,El=new zh,Al=new zh,Rl=new zh,La=class extends ti{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new A){let i=e,n=this.points,s=n.length,a=(s-(this.closed?0:1))*t,o,l,h=Math.floor(a),c=a-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/s)+1)*s:c===0&&h===s-1&&(h=s-2,c=1),this.closed||h>0?o=n[(h-1)%s]:(fa.subVectors(n[0],n[1]).add(n[0]),o=fa);let u=n[h%s],d=n[(h+1)%s];if(this.closed||h+2<s?l=n[(h+2)%s]:(fa.subVectors(n[s-1],n[s-2]).add(n[s-1]),l=fa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(l),p);x<1e-4&&(x=1),m<1e-4&&(m=x),f<1e-4&&(f=x),El.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,m,x,f),Al.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,m,x,f),Rl.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,m,x,f)}else this.curveType==="catmullrom"&&(El.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Al.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Rl.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(El.calc(c),Al.calc(c),Rl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new A().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cu(r,t,e,i,n){let s=.5*(i-t),a=.5*(n-e),o=r*r;return(2*e-2*i+s+a)*(r*o)+(-3*e+3*i-2*s-a)*o+s*r+e}function Zr(r,t,e,i){return(function(n,s){let a=1-n;return a*a*s})(r,t)+(function(n,s){return 2*(1-n)*n*s})(r,e)+(function(n,s){return n*n*s})(r,i)}function Jr(r,t,e,i,n){return(function(s,a){let o=1-s;return o*o*o*a})(r,t)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,e)+(function(s,a){return 3*(1-s)*s*s*a})(r,i)+(function(s,a){return s*s*s*a})(r,n)}var ds=class extends ti{constructor(t=new rt,e=new rt,i=new rt,n=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new rt){let i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Jr(t,n.x,s.x,a.x,o.x),Jr(t,n.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Da=class extends ti{constructor(t=new A,e=new A,i=new A,n=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new A){let i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Jr(t,n.x,s.x,a.x,o.x),Jr(t,n.y,s.y,a.y,o.y),Jr(t,n.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ps=class extends ti{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends ti{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fs=class extends ti{constructor(t=new rt,e=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new rt){let i=e,n=this.v0,s=this.v1,a=this.v2;return i.set(Zr(t,n.x,s.x,a.x),Zr(t,n.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ms=class extends ti{constructor(t=new A,e=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new A){let i=e,n=this.v0,s=this.v1,a=this.v2;return i.set(Zr(t,n.x,s.x,a.x),Zr(t,n.y,s.y,a.y),Zr(t,n.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gs=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let i=e,n=this.points,s=(n.length-1)*t,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],h=n[a],c=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(cu(o,l.x,h.x,c.x,u.x),cu(o,l.y,h.y,c.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new rt().fromArray(n))}return this}},Ua=Object.freeze({__proto__:null,ArcCurve:Pa,CatmullRomCurve3:La,CubicBezierCurve:ds,CubicBezierCurve3:Da,EllipseCurve:fr,LineCurve:ps,LineCurve3:Na,QuadraticBezierCurve:fs,QuadraticBezierCurve3:ms,SplineCurve:gs}),Fa=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ua[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?2*t:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Ua[n.type]().fromJSON(n))}return this}},Cn=class extends Fa{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ps(this.currentPoint.clone(),new rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let s=new fs(this.currentPoint.clone(),new rt(t,e),new rt(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,a){let o=new ds(this.currentPoint.clone(),new rt(t,e),new rt(i,n),new rt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new gs(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,s,a),this}absarc(t,e,i,n,s,a){return this.absellipse(t,e,i,i,n,s,a),this}ellipse(t,e,i,n,s,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,i,n,s,a,o,l),this}absellipse(t,e,i,n,s,a,o,l){let h=new fr(t,e,i,n,s,a,o,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},fn=class extends Cn{constructor(t){super(t),this.uuid=Cr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Cn().fromJSON(n))}return this}};function $p(r,t,e=2){let i=t&&t.length,n=i?t[0]*e:r.length,s=uu(r,0,n,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,h;if(i&&(s=(function(c,u,d,p){let m=[];for(let x=0,f=u.length;x<f;x++){let g=uu(c,u[x]*p,x<f-1?u[x+1]*p:c.length,p,!1);g===g.next&&(g.steiner=!0),m.push(of(g))}m.sort(rf);for(let x=0;x<m.length;x++)d=sf(m[x],d);return d})(r,t,s,e)),r.length>80*e){o=r[0],l=r[1];let c=o,u=l;for(let d=e;d<n;d+=e){let p=r[d],m=r[d+1];p<o&&(o=p),m<l&&(l=m),p>c&&(c=p),m>u&&(u=m)}h=Math.max(c-o,u-l),h=h!==0?32767/h:0}return xs(s,a,e,o,l,h,0),a}function uu(r,t,e,i,n){let s;if(n===(function(a,o,l,h){let c=0;for(let u=o,d=l-h;u<l;u+=h)c+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return c})(r,t,e,i)>0)for(let a=t;a<e;a+=i)s=du(a/i|0,r[a],r[a+1],s);else for(let a=e-i;a>=t;a-=i)s=du(a/i|0,r[a],r[a+1],s);return s&&mr(s,s.next)&&(_s(s),s=s.next),s}function In(r,t){if(!r)return r;t||(t=r);let e,i=r;do if(e=!1,i.steiner||!mr(i,i.next)&&de(i.prev,i,i.next)!==0)i=i.next;else{if(_s(i),i=t=i.prev,i===i.next)break;e=!0}while(e||i!==t);return t}function xs(r,t,e,i,n,s,a){if(!r)return;!a&&s&&(function(l,h,c,u){let d=l;do d.z===0&&(d.z=Fl(d.x,d.y,h,c,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==l);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let m,x=1;do{let f,g=p;p=null;let v=null;for(m=0;g;){m++;let _=g,M=0;for(let T=0;T<x&&(M++,_=_.nextZ,_);T++);let b=x;for(;M>0||b>0&&_;)M!==0&&(b===0||!_||g.z<=_.z)?(f=g,g=g.nextZ,M--):(f=_,_=_.nextZ,b--),v?v.nextZ=f:p=f,f.prevZ=v,v=f;g=_}v.nextZ=null,x*=2}while(m>1)})(d)})(r,i,n,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,h=r.next;if(s?tf(r,i,n,s):Qp(r))t.push(l.i,r.i,h.i),_s(r),r=h.next,o=h.next;else if((r=h)===o){a?a===1?xs(r=ef(In(r),t),t,e,i,n,s,2):a===2&&nf(r,t,e,i,n,s):xs(In(r),t,e,i,n,s,1);break}}}function Qp(r){let t=r.prev,e=r,i=r.next;if(de(t,e,i)>=0)return!1;let n=t.x,s=e.x,a=i.x,o=t.y,l=e.y,h=i.y,c=Math.min(n,s,a),u=Math.min(o,l,h),d=Math.max(n,s,a),p=Math.max(o,l,h),m=i.next;for(;m!==t;){if(m.x>=c&&m.x<=d&&m.y>=u&&m.y<=p&&Yr(n,o,s,l,a,h,m.x,m.y)&&de(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function tf(r,t,e,i){let n=r.prev,s=r,a=r.next;if(de(n,s,a)>=0)return!1;let o=n.x,l=s.x,h=a.x,c=n.y,u=s.y,d=a.y,p=Math.min(o,l,h),m=Math.min(c,u,d),x=Math.max(o,l,h),f=Math.max(c,u,d),g=Fl(p,m,t,e,i),v=Fl(x,f,t,e,i),_=r.prevZ,M=r.nextZ;for(;_&&_.z>=g&&M&&M.z<=v;){if(_.x>=p&&_.x<=x&&_.y>=m&&_.y<=f&&_!==n&&_!==a&&Yr(o,c,l,u,h,d,_.x,_.y)&&de(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=p&&M.x<=x&&M.y>=m&&M.y<=f&&M!==n&&M!==a&&Yr(o,c,l,u,h,d,M.x,M.y)&&de(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=g;){if(_.x>=p&&_.x<=x&&_.y>=m&&_.y<=f&&_!==n&&_!==a&&Yr(o,c,l,u,h,d,_.x,_.y)&&de(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=x&&M.y>=m&&M.y<=f&&M!==n&&M!==a&&Yr(o,c,l,u,h,d,M.x,M.y)&&de(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ef(r,t){let e=r;do{let i=e.prev,n=e.next.next;!mr(i,n)&&ad(i,e,e.next,n)&&vs(i,n)&&vs(n,i)&&(t.push(i.i,e.i,n.i),_s(e),_s(e.next),e=r=n),e=e.next}while(e!==r);return In(e)}function nf(r,t,e,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lf(a,o)){let l=od(a,o);return a=In(a,a.next),l=In(l,l.next),xs(a,t,e,i,n,s,0),void xs(l,t,e,i,n,s,0)}o=o.next}a=a.next}while(a!==r)}function rf(r,t){let e=r.x-t.x;return e===0&&(e=r.y-t.y,e===0)&&(e=(r.next.y-r.y)/(r.next.x-r.x)-(t.next.y-t.y)/(t.next.x-t.x)),e}function sf(r,t){let e=(function(n,s){let a=s,o=n.x,l=n.y,h,c=-1/0;if(mr(n,a))return a;do{if(mr(n,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let x=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(x<=o&&x>c&&(c=x,h=a.x<a.next.x?a:a.next,x===o))return h}a=a.next}while(a!==s);if(!h)return null;let u=h,d=h.x,p=h.y,m=1/0;a=h;do{if(o>=a.x&&a.x>=d&&o!==a.x&&sd(l<p?o:c,l,d,p,l<p?c:o,l,a.x,a.y)){let x=Math.abs(l-a.y)/(o-a.x);vs(a,n)&&(x<m||x===m&&(a.x>h.x||a.x===h.x&&af(h,a)))&&(h=a,m=x)}a=a.next}while(a!==u);return h})(r,t);if(!e)return t;let i=od(e,r);return In(i,i.next),In(e,e.next)}function af(r,t){return de(r.prev,r,t.prev)<0&&de(t.next,r,r.next)<0}function Fl(r,t,e,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-e)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-i)*n|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function of(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function sd(r,t,e,i,n,s,a,o){return(n-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(n-a)*(i-o)}function Yr(r,t,e,i,n,s,a,o){return!(r===a&&t===o)&&sd(r,t,e,i,n,s,a,o)}function lf(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!(function(e,i){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==i.i&&n.next.i!==i.i&&ad(n,n.next,e,i))return!0;n=n.next}while(n!==e);return!1})(r,t)&&(vs(r,t)&&vs(t,r)&&(function(e,i){let n=e,s=!1,a=(e.x+i.x)/2,o=(e.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(s=!s),n=n.next;while(n!==e);return s})(r,t)&&(de(r.prev,r,t.prev)||de(r,t.prev,t))||mr(r,t)&&de(r.prev,r,r.next)>0&&de(t.prev,t,t.next)>0)}function de(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function mr(r,t){return r.x===t.x&&r.y===t.y}function ad(r,t,e,i){let n=ga(de(r,t,e)),s=ga(de(r,t,i)),a=ga(de(e,i,r)),o=ga(de(e,i,t));return n!==s&&a!==o||!(n!==0||!ma(r,e,t))||!(s!==0||!ma(r,i,t))||!(a!==0||!ma(e,r,i))||!(o!==0||!ma(e,t,i))}function ma(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function ga(r){return r>0?1:r<0?-1:0}function vs(r,t){return de(r.prev,r,r.next)<0?de(r,t,r.next)>=0&&de(r,r.prev,t)>=0:de(r,t,r.prev)<0||de(r,r.next,t)<0}function od(r,t){let e=Ol(r.i,r.x,r.y),i=Ol(t.i,t.x,t.y),n=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=n,n.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function du(r,t,e,i){let n=Ol(r,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function _s(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Ol(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Bl=class{static triangulate(t,e,i=2){return $p(t,e,i)}},Ai=class r{static area(t){let e=t.length,i=0;for(let n=e-1,s=0;s<e;n=s++)i+=t[n].x*t[s].y-t[s].x*t[n].y;return .5*i}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let i=[],n=[],s=[];pu(t),fu(i,t);let a=t.length;e.forEach(pu);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,fu(i,e[l]);let o=Bl.triangulate(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function pu(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function fu(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var gr=class r extends Xt{constructor(t=new fn([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],s=[];for(let o=0,l=t.length;o<l;o++)a(t[o]);function a(o){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled===void 0||e.bevelEnabled,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:hf,_,M,b,T,I,F=!1;if(g){_=g.getSpacedPoints(c),F=!0,d=!1;let P=!!g.isCatmullRomCurve3&&g.closed;M=g.computeFrenetFrames(c,P),b=new A,T=new A,I=new A}d||(f=0,p=0,m=0,x=0);let C=o.extractPoints(h),z=C.shape,G=C.holes;if(!Ai.isClockWise(z)){z=z.reverse();for(let P=0,y=G.length;P<y;P++){let R=G[P];Ai.isClockWise(R)&&(G[P]=R.reverse())}}function B(P){let y=10000000000000001e-36,R=P[0];for(let L=1;L<=P.length;L++){let N=L%P.length,Z=P[N],J=Z.x-R.x,H=Z.y-R.y,et=J*J+H*H,$=Math.max(Math.abs(Z.x),Math.abs(Z.y),Math.abs(R.x),Math.abs(R.y));et<=y*$*$?(P.splice(N,1),L--):R=Z}}B(z),G.forEach(B);let V=G.length,O=z;for(let P=0;P<V;P++){let y=G[P];z=z.concat(y)}function j(P,y,R){return y||wt("ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(y,R)}let X=z.length;function W(P,y,R){let L,N,Z,J=P.x-y.x,H=P.y-y.y,et=R.x-P.x,$=R.y-P.y,nt=J*J+H*H,it=J*$-H*et;if(Math.abs(it)>Number.EPSILON){let ht=Math.sqrt(nt),At=Math.sqrt(et*et+$*$),Bt=y.x-H/ht,jt=y.y+J/ht,Zt=((R.x-$/At-Bt)*$-(R.y+et/At-jt)*et)/(J*$-H*et);L=Bt+J*Zt-P.x,N=jt+H*Zt-P.y;let xt=L*L+N*N;if(xt<=2)return new rt(L,N);Z=Math.sqrt(xt/2)}else{let ht=!1;J>Number.EPSILON?et>Number.EPSILON&&(ht=!0):J<-Number.EPSILON?et<-Number.EPSILON&&(ht=!0):Math.sign(H)===Math.sign($)&&(ht=!0),ht?(L=-H,N=J,Z=Math.sqrt(nt)):(L=J,N=H,Z=Math.sqrt(nt/2))}return new rt(L/Z,N/Z)}let at=[];for(let P=0,y=O.length,R=y-1,L=P+1;P<y;P++,R++,L++)R===y&&(R=0),L===y&&(L=0),at[P]=W(O[P],O[R],O[L]);let ft=[],dt,lt,Mt=at.concat();for(let P=0,y=V;P<y;P++){let R=G[P];dt=[];for(let L=0,N=R.length,Z=N-1,J=L+1;L<N;L++,Z++,J++)Z===N&&(Z=0),J===N&&(J=0),dt[L]=W(R[L],R[Z],R[J]);ft.push(dt),Mt=Mt.concat(dt)}if(f===0)lt=Ai.triangulateShape(O,G);else{let P=[],y=[];for(let R=0;R<f;R++){let L=R/f,N=p*Math.cos(L*Math.PI/2),Z=m*Math.sin(L*Math.PI/2)+x;for(let J=0,H=O.length;J<H;J++){let et=j(O[J],at[J],Z);bt(et.x,et.y,-N),L===0&&P.push(et)}for(let J=0,H=V;J<H;J++){let et=G[J];dt=ft[J];let $=[];for(let nt=0,it=et.length;nt<it;nt++){let ht=j(et[nt],dt[nt],Z);bt(ht.x,ht.y,-N),L===0&&$.push(ht)}L===0&&y.push($)}}lt=Ai.triangulateShape(P,y)}let Q=lt.length,st=m+x;for(let P=0;P<X;P++){let y=d?j(z[P],Mt[P],st):z[P];F?(T.copy(M.normals[0]).multiplyScalar(y.x),b.copy(M.binormals[0]).multiplyScalar(y.y),I.copy(_[0]).add(T).add(b),bt(I.x,I.y,I.z)):bt(y.x,y.y,0)}for(let P=1;P<=c;P++)for(let y=0;y<X;y++){let R=d?j(z[y],Mt[y],st):z[y];F?(T.copy(M.normals[P]).multiplyScalar(R.x),b.copy(M.binormals[P]).multiplyScalar(R.y),I.copy(_[P]).add(T).add(b),bt(I.x,I.y,I.z)):bt(R.x,R.y,u/c*P)}for(let P=f-1;P>=0;P--){let y=P/f,R=p*Math.cos(y*Math.PI/2),L=m*Math.sin(y*Math.PI/2)+x;for(let N=0,Z=O.length;N<Z;N++){let J=j(O[N],at[N],L);bt(J.x,J.y,u+R)}for(let N=0,Z=G.length;N<Z;N++){let J=G[N];dt=ft[N];for(let H=0,et=J.length;H<et;H++){let $=j(J[H],dt[H],L);F?bt($.x,$.y+_[c-1].y,_[c-1].x+R):bt($.x,$.y,u+R)}}}function ct(P,y){let R=P.length;for(;--R>=0;){let L=R,N=R-1;N<0&&(N=P.length-1);for(let Z=0,J=c+2*f;Z<J;Z++){let H=X*Z,et=X*(Z+1);w(y+L+H,y+N+H,y+N+et,y+L+et)}}}function bt(P,y,R){l.push(P),l.push(y),l.push(R)}function Nt(P,y,R){S(P),S(y),S(R);let L=n.length/3,N=v.generateTopUV(i,n,L-3,L-2,L-1);U(N[0]),U(N[1]),U(N[2])}function w(P,y,R,L){S(P),S(y),S(L),S(y),S(R),S(L);let N=n.length/3,Z=v.generateSideWallUV(i,n,N-6,N-3,N-2,N-1);U(Z[0]),U(Z[1]),U(Z[3]),U(Z[1]),U(Z[2]),U(Z[3])}function S(P){n.push(l[3*P+0]),n.push(l[3*P+1]),n.push(l[3*P+2])}function U(P){s.push(P.x),s.push(P.y)}(function(){let P=n.length/3;if(d){let y=0,R=X*y;for(let L=0;L<Q;L++){let N=lt[L];Nt(N[2]+R,N[1]+R,N[0]+R)}y=c+2*f,R=X*y;for(let L=0;L<Q;L++){let N=lt[L];Nt(N[0]+R,N[1]+R,N[2]+R)}}else{for(let y=0;y<Q;y++){let R=lt[y];Nt(R[2],R[1],R[0])}for(let y=0;y<Q;y++){let R=lt[y];Nt(R[0]+X*c,R[1]+X*c,R[2]+X*c)}}i.addGroup(P,n.length/3-P,0)})(),(function(){let P=n.length/3,y=0;ct(O,y),y+=O.length;for(let R=0,L=G.length;R<L;R++){let N=G[R];ct(N,y),y+=N.length}i.addGroup(P,n.length/3-P,1)})()}this.setAttribute("position",new gt(n,3)),this.setAttribute("uv",new gt(s,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,i,n){if(n.shapes=[],Array.isArray(e))for(let s=0,a=e.length;s<a;s++){let o=e[s];n.shapes.push(o.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){let i=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Ua[n.type]().fromJSON(n)),new r(i,t.options)}},hf={generateTopUV:function(r,t,e,i,n){let s=t[3*e],a=t[3*e+1],o=t[3*i],l=t[3*i+1],h=t[3*n],c=t[3*n+1];return[new rt(s,a),new rt(o,l),new rt(h,c)]},generateSideWallUV:function(r,t,e,i,n,s){let a=t[3*e],o=t[3*e+1],l=t[3*e+2],h=t[3*i],c=t[3*i+1],u=t[3*i+2],d=t[3*n],p=t[3*n+1],m=t[3*n+2],x=t[3*s],f=t[3*s+1],g=t[3*s+2];return Math.abs(o-c)<Math.abs(a-h)?[new rt(a,1-l),new rt(h,1-u),new rt(d,1-m),new rt(x,1-g)]:[new rt(o,1-l),new rt(c,1-u),new rt(p,1-m),new rt(f,1-g)]}},Yi=class r extends pn{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Oa=class r extends Xt{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Ht(n,0,2*Math.PI);let s=[],a=[],o=[],l=[],h=[],c=1/e,u=new A,d=new rt,p=new A,m=new A,x=new A,f=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:f=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,p.x=1*g,p.y=-f,p.z=0*g,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:f=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,p.x=1*g,p.y=-f,p.z=0*g,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(m)}for(let v=0;v<=e;v++){let _=i+v*c*n,M=Math.sin(_),b=Math.cos(_);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*M,u.y=t[T].y,u.z=t[T].x*b,a.push(u.x,u.y,u.z),d.x=v/e,d.y=T/(t.length-1),o.push(d.x,d.y);let I=l[3*T+0]*M,F=l[3*T+1],C=l[3*T+0]*b;h.push(I,F,C)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){let M=_+v*t.length,b=M,T=M+t.length,I=M+t.length+1,F=M+1;s.push(b,T,F),s.push(I,F,T)}this.setIndex(s),this.setAttribute("position",new gt(a,3)),this.setAttribute("uv",new gt(o,2)),this.setAttribute("normal",new gt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},Ba=class r extends pn{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Kt=class r extends Xt{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),h=o+1,c=l+1,u=t/o,d=e/l,p=[],m=[],x=[],f=[];for(let g=0;g<c;g++){let v=g*d-a;for(let _=0;_<h;_++){let M=_*u-s;m.push(M,-v,0),x.push(0,0,1),f.push(_/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let _=v+h*g,M=v+h*(g+1),b=v+1+h*(g+1),T=v+1+h*g;p.push(_,M,T),p.push(M,b,T)}this.setIndex(p),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},xr=class r extends Xt{constructor(t=.5,e=1,i=32,n=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],h=[],c=[],u=t,d=(e-t)/(n=Math.max(1,n)),p=new A,m=new rt;for(let x=0;x<=n;x++){for(let f=0;f<=i;f++){let g=s+f/i*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),h.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,c.push(m.x,m.y)}u+=d}for(let x=0;x<n;x++){let f=x*(i+1);for(let g=0;g<i;g++){let v=g+f,_=v,M=v+i+1,b=v+i+2,T=v+1;o.push(_,M,T),o.push(M,b,T)}}this.setIndex(o),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},vr=class r extends Xt{constructor(t=new fn([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],s=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;function h(c){let u=n.length/3,d=c.extractPoints(e),p=d.shape,m=d.holes;Ai.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=m.length;f<g;f++){let v=m[f];Ai.isClockWise(v)===!0&&(m[f]=v.reverse())}let x=Ai.triangulateShape(p,m);for(let f=0,g=m.length;f<g;f++){let v=m[f];p=p.concat(v)}for(let f=0,g=p.length;f<g;f++){let v=p[f];n.push(v.x,v.y,0),s.push(0,0,1),a.push(v.x,v.y)}for(let f=0,g=x.length;f<g;f++){let v=x[f],_=v[0]+u,M=v[1]+u,b=v[2]+u;i.push(_,M,b),l+=3}}this.setIndex(i),this.setAttribute("position",new gt(n,3)),this.setAttribute("normal",new gt(s,3)),this.setAttribute("uv",new gt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(e,i){if(i.shapes=[],Array.isArray(e))for(let n=0,s=e.length;n<s;n++){let a=e[n];i.shapes.push(a.uuid)}else i.shapes.push(e.uuid);return i})(this.parameters.shapes,t)}static fromJSON(t,e){let i=[];for(let n=0,s=t.shapes.length;n<s;n++){let a=e[t.shapes[n]];i.push(a)}return new r(i,t.curveSegments)}},li=class r extends Xt{constructor(t=1,e=32,i=16,n=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,c=[],u=new A,d=new A,p=[],m=[],x=[],f=[];for(let g=0;g<=i;g++){let v=[],_=g/i,M=0;g===0&&a===0?M=.5/e:g===i&&l===Math.PI&&(M=-.5/e);for(let b=0;b<=e;b++){let T=b/e;u.x=-t*Math.cos(n+T*s)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(n+T*s)*Math.sin(a+_*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),f.push(T+M,1-_),v.push(h++)}c.push(v)}for(let g=0;g<i;g++)for(let v=0;v<e;v++){let _=c[g][v+1],M=c[g][v],b=c[g+1][v],T=c[g+1][v+1];(g!==0||a>0)&&p.push(_,M,T),(g!==i-1||l<Math.PI)&&p.push(M,b,T)}this.setIndex(p),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},za=class r extends pn{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Zi=class r extends Xt{constructor(t=1,e=.4,i=12,n=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],h=[],c=new A,u=new A,d=new A;for(let p=0;p<=i;p++)for(let m=0;m<=n;m++){let x=m/n*s,f=p/i*Math.PI*2;u.x=(t+e*Math.cos(f))*Math.cos(x),u.y=(t+e*Math.cos(f))*Math.sin(x),u.z=e*Math.sin(f),o.push(u.x,u.y,u.z),c.x=t*Math.cos(x),c.y=t*Math.sin(x),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(m/n),h.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=n;m++){let x=(n+1)*p+m-1,f=(n+1)*(p-1)+m-1,g=(n+1)*(p-1)+m,v=(n+1)*p+m;a.push(x,f,v),a.push(f,g,v)}this.setIndex(a),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},ka=class r extends Xt{constructor(t=1,e=.4,i=64,n=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:n,p:s,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],h=[],c=[],u=new A,d=new A,p=new A,m=new A,x=new A,f=new A,g=new A;for(let _=0;_<=i;++_){let M=_/i*s*Math.PI*2;v(M,s,a,t,p),v(M+.01,s,a,t,m),f.subVectors(m,p),g.addVectors(m,p),x.crossVectors(f,g),g.crossVectors(x,f),x.normalize(),g.normalize();for(let b=0;b<=n;++b){let T=b/n*Math.PI*2,I=-e*Math.cos(T),F=e*Math.sin(T);u.x=p.x+(I*g.x+F*x.x),u.y=p.y+(I*g.y+F*x.y),u.z=p.z+(I*g.z+F*x.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),h.push(d.x,d.y,d.z),c.push(_/i),c.push(b/n)}}for(let _=1;_<=i;_++)for(let M=1;M<=n;M++){let b=(n+1)*(_-1)+(M-1),T=(n+1)*_+(M-1),I=(n+1)*_+M,F=(n+1)*(_-1)+M;o.push(b,T,F),o.push(T,I,F)}function v(_,M,b,T,I){let F=Math.cos(_),C=Math.sin(_),z=b/M*_,G=Math.cos(z);I.x=T*(2+G)*.5*F,I.y=T*(2+G)*C*.5,I.z=T*Math.sin(z)*.5}this.setIndex(o),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Ga=class r extends Xt{constructor(t=new ms(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,l=new A,h=new rt,c=new A,u=[],d=[],p=[],m=[];function x(f){c=t.getPointAt(f/e,c);let g=a.normals[f],v=a.binormals[f];for(let _=0;_<=n;_++){let M=_/n*Math.PI*2,b=Math.sin(M),T=-Math.cos(M);l.x=T*g.x+b*v.x,l.y=T*g.y+b*v.y,l.z=T*g.z+b*v.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+i*l.x,o.y=c.y+i*l.y,o.z=c.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<e;f++)x(f);x(s===!1?e:0),(function(){for(let f=0;f<=e;f++)for(let g=0;g<=n;g++)h.x=f/e,h.y=g/n,p.push(h.x,h.y)})(),(function(){for(let f=1;f<=e;f++)for(let g=1;g<=n;g++){let v=(n+1)*(f-1)+(g-1),_=(n+1)*f+(g-1),M=(n+1)*f+g,b=(n+1)*(f-1)+g;m.push(v,_,b),m.push(_,M,b)}})()})(),this.setIndex(m),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new Ua[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Ha=class extends Xt{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],i=new Set,n=new A,s=new A;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let h=0,c=l.length;h<c;++h){let u=l[h],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let x=0;x<3;x++){let f=o.getX(p+x),g=o.getX(p+(x+1)%3);n.fromBufferAttribute(a,f),s.fromBufferAttribute(a,g),mu(n,s,i)===!0&&(e.push(n.x,n.y,n.z),e.push(s.x,s.y,s.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let h=0;h<3;h++){let c=3*o+h,u=3*o+(h+1)%3;n.fromBufferAttribute(a,c),s.fromBufferAttribute(a,u),mu(n,s,i)===!0&&(e.push(n.x,n.y,n.z),e.push(s.x,s.y,s.z))}}this.setAttribute("position",new gt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function mu(r,t,e){let i=`${r.x},${r.y},${r.z}-${t.x},${t.y},${t.z}`,n=`${t.x},${t.y},${t.z}-${r.x},${r.y},${r.z}`;return e.has(i)!==!0&&e.has(n)!==!0&&(e.add(i),e.add(n),!0)}var D0=Object.freeze({__proto__:null,BoxGeometry:xi,CapsuleGeometry:Ra,CircleGeometry:dn,ConeGeometry:pr,CylinderGeometry:qi,DodecahedronGeometry:Ca,EdgesGeometry:Ia,ExtrudeGeometry:gr,IcosahedronGeometry:Yi,LatheGeometry:Oa,OctahedronGeometry:Ba,PlaneGeometry:Kt,PolyhedronGeometry:pn,RingGeometry:xr,ShapeGeometry:vr,SphereGeometry:li,TetrahedronGeometry:za,TorusGeometry:Zi,TorusKnotGeometry:ka,TubeGeometry:Ga,WireframeGeometry:Ha});var Va=class extends Ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_r=class extends Ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Pe=class extends Ri{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new mt(16777215),this.specular=new mt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var pe=class extends Ri{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wa=class extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xa=class extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xa(r,t){return r&&r.constructor!==t?typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r):r}var Pn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ja=class extends Pn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,a=t+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ll:s=t,o=2*e-i;break;case Dl:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ll:a=t,l=2*i-e;break;case Dl:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let h=.5*(i-e),c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-i),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-e)/(n-e),x=m*m,f=x*m,g=-d*f+2*d*x-d*m,v=(1+d)*f+(-1.5-2*d)*x+(-.5+d)*m+1,_=(-1-p)*f+(1.5+p)*x+.5*m,M=p*f-p*x;for(let b=0;b!==o;++b)s[b]=g*a[c+b]+v*a[h+b]+_*a[l+b]+M*a[u+b];return s}},qa=class extends Pn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(i-e)/(n-e),u=1-c;for(let d=0;d!==o;++d)s[d]=a[h+d]*u+a[l+d]*c;return s}},Ya=class extends Pn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ke=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xa(e,this.TimeBufferType),this.values=xa(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:xa(t.times,Array),values:xa(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ja(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Kr:e=this.InterpolantFactoryMethodDiscrete;break;case Ma:e=this.InterpolantFactoryMethodLinear;break;case va:e=this.InterpolantFactoryMethodSmooth}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(t===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return Et("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return va}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Pp(n))for(let o=0,l=n.length;o!==l;++o){let h=n[o];if(isNaN(h)){wt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===va,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,h=t[o];if(h!==t[o+1]&&(o!==1||h!==t[0]))if(n)l=!0;else{let c=o*i,u=c-i,d=c+i;for(let p=0;p!==i;++p){let m=e[c+p];if(m!==e[u+p]||m!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let c=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[c+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,h=0;h!==i;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Ke.prototype.ValueTypeName="",Ke.prototype.TimeBufferType=Float32Array,Ke.prototype.ValueBufferType=Float32Array,Ke.prototype.DefaultInterpolation=Ma;var an=class extends Ke{constructor(t,e,i){super(t,e,i)}};an.prototype.ValueTypeName="bool",an.prototype.ValueBufferType=Array,an.prototype.DefaultInterpolation=Kr,an.prototype.InterpolantFactoryMethodLinear=void 0,an.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends Ke{constructor(t,e,i,n){super(t,e,i,n)}};Za.prototype.ValueTypeName="color";var Ja=class extends Ke{constructor(t,e,i,n){super(t,e,i,n)}};Ja.prototype.ValueTypeName="number";var Ka=class extends Pn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),h=t*o;for(let c=h+o;h!==c;h+=4)$e.slerpFlat(s,0,a,h-o,a,h,l);return s}},ys=class extends Ke{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Ka(this.times,this.values,this.getValueSize(),t)}};ys.prototype.ValueTypeName="quaternion",ys.prototype.InterpolantFactoryMethodSmooth=void 0;var on=class extends Ke{constructor(t,e,i){super(t,e,i)}};on.prototype.ValueTypeName="string",on.prototype.ValueBufferType=Array,on.prototype.DefaultInterpolation=Kr,on.prototype.InterpolantFactoryMethodLinear=void 0,on.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Ke{constructor(t,e,i,n){super(t,e,i,n)}};$a.prototype.ValueTypeName="vector";var Qa=class{constructor(t,e,i){let n=this,s,a=!1,o=0,l=0,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){l++,a===!1&&n.onStart!==void 0&&n.onStart(c,o,l),a=!0},this.itemEnd=function(c){o++,n.onProgress!==void 0&&n.onProgress(c,o,l),o===l&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return s?s(c):c},this.setURLModifier=function(c){return s=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let p=h[u],m=h[u+1];if(p.global&&(p.lastIndex=0),p.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ld=new Qa,to=class{constructor(t){this.manager=t!==void 0?t:ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};to.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr=class extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ms=class extends yr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Cl=new St,gu=new A,xu=new A,eo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cn,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(gu),xu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xu),e.updateMatrixWorld(),Cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Cl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},zl=class extends eo{constructor(){super(new Ie(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=2*es*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;i===e.fov&&n===e.aspect&&s===e.far||(e.fov=i,e.aspect=n,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},bs=class extends yr{constructor(t,e,i=0,n=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.distance=i,this.angle=n,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new zl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Mr=class extends cr{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kl=class extends eo{constructor(){super(new Mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new kl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var N0=new St,U0=new St,F0=new St;var io=class extends Ie{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var O0=new A,B0=new $e,z0=new A,k0=new A,G0=new A;var H0=new A,V0=new $e,W0=new A,X0=new A;var kh="\\[\\]\\.:\\/",cf=new RegExp("["+kh+"]","g"),Il="[^"+kh+"]",uf="[^"+kh.replace("\\.","")+"]",df=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Il)+/(WCOD+)?/.source.replace("WCOD",uf)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Il)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Il)+"$"),pf=["material","materials","bones","map"],re=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cf,"")}static parseTrackName(t){let e=df.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);pf.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void Et("PropertyBinding: No target node found for track: "+this.path+".");if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material)return void wt("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void wt("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(t[i]===void 0)return void wt("PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[i]}if(h!==void 0){if(t[h]===void 0)return void wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[h]}}let a=t[n];if(a===void 0)return void wt("PropertyBinding: Trying to update property for track: "+e.nodeName+"."+n+" but it wasn't found.",t);let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry)return void wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};re.Composite=class{constructor(r,t,e){let i=e||re.parseTrackName(t);this._targetGroup=r,this._bindings=r.subscribe_(t,i)}getValue(r,t){this.bind();let e=this._targetGroup.nCachedObjects_,i=this._bindings[e];i!==void 0&&i.getValue(r,t)}setValue(r,t){let e=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=e.length;i!==n;++i)e[i].setValue(r,t)}bind(){let r=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=r.length;t!==e;++t)r[t].bind()}unbind(){let r=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=r.length;t!==e;++t)r[t].unbind()}},re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},re.prototype.GetterByBindingType=[re.prototype._getValue_direct,re.prototype._getValue_array,re.prototype._getValue_arrayElement,re.prototype._getValue_toArray],re.prototype.SetterByBindingTypeAndVersioning=[[re.prototype._setValue_direct,re.prototype._setValue_direct_setNeedsUpdate,re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[re.prototype._setValue_array,re.prototype._setValue_array_setNeedsUpdate,re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[re.prototype._setValue_arrayElement,re.prototype._setValue_arrayElement_setNeedsUpdate,re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[re.prototype._setValue_fromArray,re.prototype._setValue_fromArray_setNeedsUpdate,re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var j0=new Float32Array(1);var q0=new St;var Y0=new rt;var Z0=new A,J0=new A,K0=new A,$0=new A,Q0=new A,t1=new A,e1=new A;var i1=new A;var n1=new A,r1=new St,s1=new St;var a1=new A,o1=new mt,l1=new mt;var h1=new A,c1=new A,u1=new A;var d1=new A,p1=new cr;var f1=new ai;var m1=new A;function Gh(r,t,e,i){let n=(function(s){switch(s){case ei:case Kl:return{byteLength:1,components:1};case Er:case $l:case Ci:return{byteLength:2,components:1};case mo:case go:return{byteLength:2,components:4};case Ki:case fo:case hi:return{byteLength:4,components:1};case Ql:case th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(e){case 1021:return r*t;case xo:case vo:return r*t/n.components*n.byteLength;case 1030:case 1031:return r*t*2/n.components*n.byteLength;case 1022:return r*t*3/n.components*n.byteLength;case _i:case 1033:return r*t*4/n.components*n.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"182"}})),typeof window<"u"&&(window.__THREE__?Et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="182");function Pd(){let r=null,t=!1,e=null,i=null;function n(s,a){e(s,a),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function mf(r){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);let i=t.get(e);i&&(r.deleteBuffer(i.buffer),t.delete(e))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let s=t.get(e);return void((!s||s.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}let n=t.get(e);if(n===void 0)t.set(e,(function(s,a){let o=s.array,l=s.usage,h=o.byteLength,c=r.createBuffer(),u;if(r.bindBuffer(a,c),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:c,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:h}})(e,i));else if(n.version<e.version){if(n.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,h=a.updateRanges;if(r.bindBuffer(o,s),h.length===0)r.bufferSubData(o,0,l);else{h.sort((u,d)=>u.start-d.start);let c=0;for(let u=1;u<h.length;u++){let d=h[c],p=h[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++c,h[c]=p)}h.length=c+1;for(let u=0,d=h.length;u<d;u++){let p=h[u];r.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(n.buffer,e,i),n.version=e.version}}}}var Ot={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
		float v = 0.5 / ( gv + gl );
		return v;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
}`,lights_fragment_begin:`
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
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
			shadowCoord.z += shadowBias;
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
			shadowCoord.z += shadowBias;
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
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},ut={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},Pi={basic:{uniforms:Be([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Be([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new mt(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Be([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Be([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Be([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new mt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Be([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Be([ut.points,ut.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Be([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Be([ut.common,ut.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Be([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Be([ut.sprite,ut.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distance:{uniforms:Be([ut.common,ut.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distance_vert,fragmentShader:Ot.distance_frag},shadow:{uniforms:Be([ut.lights,ut.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Pi.physical={uniforms:Be([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var wo={r:0,b:0,g:0},zn=new He,gf=new St;function xf(r,t,e,i,n,s,a){let o=new mt(0),l,h,c=s===!0?0:1,u=null,d=0,p=null;function m(f){let g=f.isScene===!0?f.background:null;return g&&g.isTexture&&(g=(f.backgroundBlurriness>0?e:t).get(g)),g}function x(f,g){f.getRGB(wo,Bh(r)),i.buffers.color.setClear(wo.r,wo.g,wo.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(f,g=1){o.set(f),c=g,x(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(f){c=f,x(o,c)},render:function(f){let g=!1,v=m(f);v===null?x(o,c):v&&v.isColor&&(x(v,1),g=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(f,g){let v=m(g);v&&(v.isCubeTexture||v.mapping===As)?(h===void 0&&(h=new Tt(new xi(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:Bn(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),zn.copy(g.backgroundRotation),zn.x*=-1,zn.y*=-1,zn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(zn.y*=-1,zn.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gf.makeRotationFromEuler(zn)),h.material.toneMapped=qt.getTransfer(v.colorSpace)!==Jt,u===v&&d===v.version&&p===r.toneMapping||(h.material.needsUpdate=!0,u=v,d=v.version,p=r.toneMapping),h.layers.enableAll(),f.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Tt(new Kt(2,2),new Ve({name:"BackgroundMaterial",uniforms:Bn(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=qt.getTransfer(v.colorSpace)!==Jt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),u===v&&d===v.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=v,d=v.version,p=r.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function vf(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=h(null),s=n,a=!1;function o(g){return r.bindVertexArray(g)}function l(g){return r.deleteVertexArray(g)}function h(g){let v=[],_=[],M=[];for(let b=0;b<e;b++)v[b]=0,_[b]=0,M[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:_,attributeDivisors:M,object:g,attributes:{},index:null}}function c(){let g=s.newAttributes;for(let v=0,_=g.length;v<_;v++)g[v]=0}function u(g){d(g,0)}function d(g,v){let _=s.newAttributes,M=s.enabledAttributes,b=s.attributeDivisors;_[g]=1,M[g]===0&&(r.enableVertexAttribArray(g),M[g]=1),b[g]!==v&&(r.vertexAttribDivisor(g,v),b[g]=v)}function p(){let g=s.newAttributes,v=s.enabledAttributes;for(let _=0,M=v.length;_<M;_++)v[_]!==g[_]&&(r.disableVertexAttribArray(_),v[_]=0)}function m(g,v,_,M,b,T,I){I===!0?r.vertexAttribIPointer(g,v,_,b,T):r.vertexAttribPointer(g,v,_,M,b,T)}function x(){f(),a=!0,s!==n&&(s=n,o(s.object))}function f(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(g,v,_,M,b){let T=!1,I=(function(F,C,z){let G=z.wireframe===!0,B=i[F.id];B===void 0&&(B={},i[F.id]=B);let V=B[C.id];V===void 0&&(V={},B[C.id]=V);let O=V[G];return O===void 0&&(O=h(r.createVertexArray()),V[G]=O),O})(M,_,v);s!==I&&(s=I,o(s.object)),T=(function(F,C,z,G){let B=s.attributes,V=C.attributes,O=0,j=z.getAttributes();for(let X in j)if(j[X].location>=0){let W=B[X],at=V[X];if(at===void 0&&(X==="instanceMatrix"&&F.instanceMatrix&&(at=F.instanceMatrix),X==="instanceColor"&&F.instanceColor&&(at=F.instanceColor)),W===void 0||W.attribute!==at||at&&W.data!==at.data)return!0;O++}return s.attributesNum!==O||s.index!==G})(g,M,_,b),T&&(function(F,C,z,G){let B={},V=C.attributes,O=0,j=z.getAttributes();for(let X in j)if(j[X].location>=0){let W=V[X];W===void 0&&(X==="instanceMatrix"&&F.instanceMatrix&&(W=F.instanceMatrix),X==="instanceColor"&&F.instanceColor&&(W=F.instanceColor));let at={};at.attribute=W,W&&W.data&&(at.data=W.data),B[X]=at,O++}s.attributes=B,s.attributesNum=O,s.index=G})(g,M,_,b),b!==null&&t.update(b,r.ELEMENT_ARRAY_BUFFER),(T||a)&&(a=!1,(function(F,C,z,G){c();let B=G.attributes,V=z.getAttributes(),O=C.defaultAttributeValues;for(let j in V){let X=V[j];if(X.location>=0){let W=B[j];if(W===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(W=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(W=F.instanceColor)),W!==void 0){let at=W.normalized,ft=W.itemSize,dt=t.get(W);if(dt===void 0)continue;let lt=dt.buffer,Mt=dt.type,Q=dt.bytesPerElement,st=Mt===r.INT||Mt===r.UNSIGNED_INT||W.gpuType===fo;if(W.isInterleavedBufferAttribute){let ct=W.data,bt=ct.stride,Nt=W.offset;if(ct.isInstancedInterleavedBuffer){for(let w=0;w<X.locationSize;w++)d(X.location+w,ct.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let w=0;w<X.locationSize;w++)u(X.location+w);r.bindBuffer(r.ARRAY_BUFFER,lt);for(let w=0;w<X.locationSize;w++)m(X.location+w,ft/X.locationSize,Mt,at,bt*Q,(Nt+ft/X.locationSize*w)*Q,st)}else{if(W.isInstancedBufferAttribute){for(let ct=0;ct<X.locationSize;ct++)d(X.location+ct,W.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ct=0;ct<X.locationSize;ct++)u(X.location+ct);r.bindBuffer(r.ARRAY_BUFFER,lt);for(let ct=0;ct<X.locationSize;ct++)m(X.location+ct,ft/X.locationSize,Mt,at,ft*Q,ft/X.locationSize*ct*Q,st)}}else if(O!==void 0){let at=O[j];if(at!==void 0)switch(at.length){case 2:r.vertexAttrib2fv(X.location,at);break;case 3:r.vertexAttrib3fv(X.location,at);break;case 4:r.vertexAttrib4fv(X.location,at);break;default:r.vertexAttrib1fv(X.location,at)}}}}p()})(g,v,_,M),b!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(b).buffer))},reset:x,resetDefaultState:f,dispose:function(){x();for(let g in i){let v=i[g];for(let _ in v){let M=v[_];for(let b in M)l(M[b].object),delete M[b];delete v[_]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let v=i[g.id];for(let _ in v){let M=v[_];for(let b in M)l(M[b].object),delete M[b];delete v[_]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let v in i){let _=i[v];if(_[g.id]===void 0)continue;let M=_[g.id];for(let b in M)l(M[b].object),delete M[b];delete _[g.id]}},initAttributes:c,enableAttribute:u,disableUnusedAttributes:p}}function _f(r,t,e){let i;function n(s,a,o){o!==0&&(r.drawArraysInstanced(i,s,a,o),e.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){r.drawArrays(i,s,a),e.update(a,i,1)},this.renderInstances=n,this.renderMultiDraw=function(s,a,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let l=0;for(let h=0;h<o;h++)l+=a[h];e.update(l,i,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let c=0;c<s.length;c++)n(s[c],a[c],l[c]);else{h.multiDrawArraysInstancedWEBGL(i,s,0,a,0,l,0,o);let c=0;for(let u=0;u<o;u++)c+=a[u]*l[u];e.update(c,i,1)}}}function yf(r,t,e,i){let n;function s(l){if(l==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";l="mediump"}return l==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",o=s(a);return o!==a&&(Et("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o),{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let l=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:s,textureFormatReadable:function(l){return l===_i||i.convert(l)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(l){let h=l===Ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(l!==ei&&i.convert(l)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&l!==hi&&!h)},precision:a,logarithmicDepthBuffer:e.logarithmicDepthBuffer===!0,reversedDepthBuffer:e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),maxTextures:r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:r.getParameter(r.MAX_SAMPLES),samples:r.getParameter(r.SAMPLES)}}function Mf(r){let t=this,e=null,i=0,n=!1,s=!1,a=new Ei,o=new Pt,l={value:null,needsUpdate:!1};function h(c,u,d,p){let m=c!==null?c.length:0,x=null;if(m!==0){if(x=l.value,p!==!0||x===null){let f=d+4*m,g=u.matrixWorldInverse;o.getNormalMatrix(g),(x===null||x.length<f)&&(x=new Float32Array(f));for(let v=0,_=d;v!==m;++v,_+=4)a.copy(c[v]).applyMatrix4(g,o),a.normal.toArray(x,_),x[_+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,x}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,u){let d=c.length!==0||u||i!==0||n;return n=u,i=c.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(c,u){e=h(c,u,0)},this.setState=function(c,u,d){let p=c.clippingPlanes,m=c.clipIntersection,x=c.clipShadows,f=r.get(c);if(!n||p===null||p.length===0||s&&!x)s?h(null):(function(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0})();else{let g=s?0:i,v=4*g,_=f.clippingState||null;l.value=_,_=h(p,u,v,d);for(let M=0;M!==v;++M)_[M]=e[M];f.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function bf(r){let t=new WeakMap;function e(n,s){return s===co?n.mapping=wr:s===uo&&(n.mapping=Nn),n}function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=t.get(s);a!==void 0&&(t.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping;if(s===co||s===uo){if(t.has(n))return e(t.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new os(a.height);return o.fromEquirectangularTexture(r,n),t.set(n,o),n.addEventListener("dispose",i),e(o.texture,n.mapping)}return null}}}return n},dispose:function(){t=new WeakMap}}}var hd=[.125,.215,.35,.446,.526,.582],Cs=20,Is=new Mr,cd=new mt,Hh=null,Vh=0,Wh=0,Xh=!1,Sf=new A,Lr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:a=256,position:o=Sf}=s;Hh=this._renderer.getRenderTarget(),Vh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Hh,Vh,Wh),this._renderer.xr.enabled=Xh,t.scissorTest=!1,Ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===wr||t.mapping===Nn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hh=this._renderer.getRenderTarget(),Vh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Fe,minFilter:Fe,generateMipmaps:!1,type:Ci,format:_i,colorSpace:An,depthBuffer:!1},n=ud(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ud(t,e,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=(function(a){let o=[],l=[],h=[],c=a,u=a-4+1+hd.length;for(let d=0;d<u;d++){let p=Math.pow(2,c);o.push(p);let m=1/p;d>a-4?m=hd[d-a+4-1]:d===0&&(m=0),l.push(m);let x=1/(p-2),f=-x,g=1+x,v=[f,f,g,f,g,g,f,f,g,g,f,g],_=6,M=6,b=3,T=2,I=1,F=new Float32Array(b*M*_),C=new Float32Array(T*M*_),z=new Float32Array(I*M*_);for(let B=0;B<_;B++){let V=B%3*2/3-1,O=B>2?0:-1,j=[V,O,0,V+2/3,O,0,V+2/3,O+1,0,V,O,0,V+2/3,O+1,0,V,O+1,0];F.set(j,b*M*B),C.set(v,T*M*B);let X=[B,B,B,B,B,B];z.set(X,I*M*B)}let G=new Xt;G.setAttribute("position",new Ue(F,b)),G.setAttribute("uv",new Ue(C,T)),G.setAttribute("faceIndex",new Ue(z,I)),h.push(new Tt(G,null)),c>4&&c--}return{lodMeshes:h,sizeLods:o,sigmas:l}})(s)),this._blurMaterial=(function(a,o,l){let h=new Float32Array(Cs),c=new A(0,1,0);return new Ve({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:h},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Ao(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})})(s,t,e),this._ggxMaterial=(function(a,o,l){return new Ve({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:256,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ao(),fragmentShader:`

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

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})})(s,t,e)}return n}_compileMaterial(t){let e=new Tt(new Xt,t);this._renderer.compile(e,Is)}_sceneToCubeUV(t,e,i,n,s){let a=new Ie(90,1,e,i),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,c=h.autoClear,u=h.toneMapping;h.getClearColor(cd),h.toneMapping=vi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(n),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Tt(new xi,new ee({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,p=d.material,m=!1,x=t.background;x?x.isColor&&(p.color.copy(x),t.background=null,m=!0):(p.color.copy(cd),m=!0);for(let f=0;f<6;f++){let g=f%3;g===0?(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[f],s.y,s.z)):g===1?(a.up.set(0,0,o[f]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[f],s.z)):(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[f]));let v=this._cubeSize;Ir(n,g*v,f>2?v:0,v,v),h.setRenderTarget(n),m&&h.render(d,a),h.render(t,a)}h.toneMapping=u,h.autoClear=c,t.background=x}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===wr||t.mapping===Nn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=pd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dd());let s=n?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s,s.uniforms.envMap.value=t;let o=this._cubeSize;Ir(e,0,0,3*o,2*o),i.setRenderTarget(e),i.render(a,Is)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodMeshes.length;for(let s=1;s<n;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=i}_applyGGXFilter(t,e,i){let n=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,h=i/(this._lodMeshes.length-1),c=e/(this._lodMeshes.length-1),u=Math.sqrt(h*h-c*c)*(0+1.25*h),{_lodMax:d}=this,p=this._sizeLods[i],m=3*p*(i>d-4?i-d+4:0),x=4*(this._cubeSize-p);l.envMap.value=t.texture,l.roughness.value=u,l.mipInt.value=d-e,Ir(s,m,x,3*p,2*p),n.setRenderTarget(s),n.render(o,Is),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=d-i,Ir(t,m,x,3*p,2*p),n.setRenderTarget(t),n.render(o,Is)}_blur(t,e,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",s),this._halfBlur(a,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&wt("blur direction must be either latitudinal or longitudinal!");let c=this._lodMeshes[n];c.material=h;let u=h.uniforms,d=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,m=s/p,x=isFinite(s)?1+Math.floor(3*m):Cs;x>Cs&&Et(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to 20`);let f=[],g=0;for(let M=0;M<Cs;++M){let b=M/m,T=Math.exp(-b*b/2);f.push(T),M===0?g+=T:M<x&&(g+=2*T)}for(let M=0;M<f.length;M++)f[M]=f[M]/g;u.envMap.value=t.texture,u.samples.value=x,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=p,u.mipInt.value=v-i;let _=this._sizeLods[n];Ir(e,3*_*(n>v-4?n-v+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(e),l.render(c,Is)}};function ud(r,t,e){let i=new Qe(r,t,e);return i.texture.mapping=As,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ir(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function dd(){return new Ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ao(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function pd(){return new Ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ao(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Ao(){return`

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
	`}function Tf(r){let t=new WeakMap,e=null;function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=t.get(s);a!==void 0&&(t.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping,a=s===co||s===uo,o=s===wr||s===Nn;if(a||o){let l=t.get(n),h=l!==void 0?l.texture.pmremVersion:0;if(n.isRenderTargetTexture&&n.pmremVersion!==h)return e===null&&(e=new Lr(r)),l=a?e.fromEquirectangular(n,l):e.fromCubemap(n,l),l.texture.pmremVersion=n.pmremVersion,t.set(n,l),l.texture;if(l!==void 0)return l.texture;{let c=n.image;return a&&c&&c.height>0||o&&c&&(function(u){let d=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&d++;return d===p})(c)?(e===null&&(e=new Lr(r)),l=a?e.fromEquirectangular(n):e.fromCubemap(n),l.texture.pmremVersion=n.pmremVersion,t.set(n,l),n.addEventListener("dispose",i),l.texture):null}}}return n},dispose:function(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}}}function wf(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&lr("WebGLRenderer: "+i+" extension not supported."),n}}}function Ef(r,t,e,i){let n={},s=new WeakMap;function a(l){let h=l.target;h.index!==null&&t.remove(h.index);for(let u in h.attributes)t.remove(h.attributes[u]);h.removeEventListener("dispose",a),delete n[h.id];let c=s.get(h);c&&(t.remove(c),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(l){let h=[],c=l.index,u=l.attributes.position,d=0;if(c!==null){let x=c.array;d=c.version;for(let f=0,g=x.length;f<g;f+=3){let v=x[f+0],_=x[f+1],M=x[f+2];h.push(v,_,_,M,M,v)}}else{if(u===void 0)return;{let x=u.array;d=u.version;for(let f=0,g=x.length/3-1;f<g;f+=3){let v=f+0,_=f+1,M=f+2;h.push(v,_,_,M,M,v)}}}let p=new(Fh(h)?ss:rs)(h,1);p.version=d;let m=s.get(l);m&&t.remove(m),s.set(l,p)}return{get:function(l,h){return n[h.id]===!0||(h.addEventListener("dispose",a),n[h.id]=!0,e.memory.geometries++),h},update:function(l){let h=l.attributes;for(let c in h)t.update(h[c],r.ARRAY_BUFFER)},getWireframeAttribute:function(l){let h=s.get(l);if(h){let c=l.index;c!==null&&h.version<c.version&&o(l)}else o(l);return s.get(l)}}}function Af(r,t,e){let i,n,s;function a(o,l,h){h!==0&&(r.drawElementsInstanced(i,l,n,o*s,h),e.update(l,i,h))}this.setMode=function(o){i=o},this.setIndex=function(o){n=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(i,l,n,o*s),e.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,n,o,0,h);let c=0;for(let u=0;u<h;u++)c+=l[u];e.update(c,i,1)},this.renderMultiDrawInstances=function(o,l,h,c){if(h===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],c[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,n,o,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=l[p]*c[p];e.update(d,i,1)}}}function Rf(r){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(e,i,n){switch(t.calls++,i){case r.TRIANGLES:t.triangles+=n*(e/3);break;case r.LINES:t.lines+=n*(e/2);break;case r.LINE_STRIP:t.lines+=n*(e-1);break;case r.LINE_LOOP:t.lines+=n*e;break;case r.POINTS:t.points+=n*e;break;default:wt("WebGLInfo: Unknown draw mode:",i)}}}}function Cf(r,t,e){let i=new WeakMap,n=new se;return{update:function(s,a,o){let l=s.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==c){let F=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),m===!0&&(v=3);let _=a.attributes.position.count*v,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*M*4*c),T=new is(b,_,M,c);T.type=hi,T.needsUpdate=!0;let I=4*v;for(let C=0;C<c;C++){let z=x[C],G=f[C],B=g[C],V=_*M*4*C;for(let O=0;O<z.count;O++){let j=O*I;d===!0&&(n.fromBufferAttribute(z,O),b[V+j+0]=n.x,b[V+j+1]=n.y,b[V+j+2]=n.z,b[V+j+3]=0),p===!0&&(n.fromBufferAttribute(G,O),b[V+j+4]=n.x,b[V+j+5]=n.y,b[V+j+6]=n.z,b[V+j+7]=0),m===!0&&(n.fromBufferAttribute(B,O),b[V+j+8]=n.x,b[V+j+9]=n.y,b[V+j+10]=n.z,b[V+j+11]=B.itemSize===4?n.w:1)}}u={count:c,texture:T,size:new rt(_,M)},i.set(a,u),a.addEventListener("dispose",F)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,e);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function If(r,t,e,i){let n=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),e.remove(o.instanceMatrix),o.instanceColor!==null&&e.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,h=t.get(a,l);if(n.get(h)!==o&&(t.update(h),n.set(h,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),n.get(a)!==o&&(e.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&e.update(a.instanceColor,r.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let c=a.skeleton;n.get(c)!==o&&(c.update(),n.set(c,o))}return h},dispose:function(){n=new WeakMap}}}var Pf={[Wl]:"LINEAR_TONE_MAPPING",[Xl]:"REINHARD_TONE_MAPPING",[jl]:"CINEON_TONE_MAPPING",[Es]:"ACES_FILMIC_TONE_MAPPING",[Yl]:"AGX_TONE_MAPPING",[Zl]:"NEUTRAL_TONE_MAPPING",[ql]:"CUSTOM_TONE_MAPPING"};function Lf(r,t,e,i,n){let s=new Qe(t,e,{type:r,depthBuffer:i,stencilBuffer:n}),a=new Qe(t,e,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),o=new Xt;o.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new gt([0,2,0,0,2,0],2));let l=new Va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Tt(o,l),c=new Mr(-1,1,1,-1,0,1),u,d=null,p=null,m=!1,x=null,f=[],g=!1;this.setSize=function(v,_){s.setSize(v,_),a.setSize(v,_);for(let M=0;M<f.length;M++){let b=f[M];b.setSize&&b.setSize(v,_)}},this.setEffects=function(v){f=v,g=f.length>0&&f[0].isRenderPass===!0;let _=s.width,M=s.height;for(let b=0;b<f.length;b++){let T=f[b];T.setSize&&T.setSize(_,M)}},this.begin=function(v,_){if(m||v.toneMapping===vi&&f.length===0)return!1;if(x=_,_!==null){let M=_.width,b=_.height;s.width===M&&s.height===b||this.setSize(M,b)}return g===!1&&v.setRenderTarget(s),u=v.toneMapping,v.toneMapping=vi,!0},this.hasRenderPass=function(){return g},this.end=function(v,_){v.toneMapping=u,m=!0;let M=s,b=a;for(let T=0;T<f.length;T++){let I=f[T];if(I.enabled!==!1&&(I.render(v,b,M,_),I.needsSwap!==!1)){let F=M;M=b,b=F}}if(d!==v.outputColorSpace||p!==v.toneMapping){d=v.outputColorSpace,p=v.toneMapping,l.defines={},qt.getTransfer(d)===Jt&&(l.defines.SRGB_TRANSFER="");let T=Pf[p];T&&(l.defines[T]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,v.setRenderTarget(x),v.render(h,c),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Ld=new Ge,Yh=new un(1,1),Dd=new is,Nd=new Ta,Ud=new as,fd=[],md=[],gd=new Float32Array(16),xd=new Float32Array(9),vd=new Float32Array(4);function Dr(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=fd[n];if(s===void 0&&(s=new Float32Array(n),fd[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function ye(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Me(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Co(r,t){let e=md[t];e===void 0&&(e=new Int32Array(t),md[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function Df(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Nf(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;r.uniform2fv(this.addr,t),Me(e,t)}}function Uf(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)e[0]===t.r&&e[1]===t.g&&e[2]===t.b||(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;r.uniform3fv(this.addr,t),Me(e,t)}}function Ff(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;r.uniform4fv(this.addr,t),Me(e,t)}}function Of(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,i))return;vd.set(i),r.uniformMatrix2fv(this.addr,!1,vd),Me(e,i)}}function Bf(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,i))return;xd.set(i),r.uniformMatrix3fv(this.addr,!1,xd),Me(e,i)}}function zf(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,i))return;gd.set(i),r.uniformMatrix4fv(this.addr,!1,gd),Me(e,i)}}function kf(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Gf(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;r.uniform2iv(this.addr,t),Me(e,t)}}function Hf(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;r.uniform3iv(this.addr,t),Me(e,t)}}function Vf(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;r.uniform4iv(this.addr,t),Me(e,t)}}function Wf(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Xf(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;r.uniform2uiv(this.addr,t),Me(e,t)}}function jf(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;r.uniform3uiv(this.addr,t),Me(e,t)}}function qf(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;r.uniform4uiv(this.addr,t),Me(e,t)}}function Yf(r,t,e){let i=this.cache,n=e.allocateTextureUnit(),s;i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),this.type===r.SAMPLER_2D_SHADOW?(Yh.compareFunction=e.isReversedDepthBuffer()?To:So,s=Yh):s=Ld,e.setTexture2D(t||s,n)}function Zf(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Nd,n)}function Jf(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Ud,n)}function Kf(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Dd,n)}function $f(r,t){r.uniform1fv(this.addr,t)}function Qf(r,t){let e=Dr(t,this.size,2);r.uniform2fv(this.addr,e)}function tm(r,t){let e=Dr(t,this.size,3);r.uniform3fv(this.addr,e)}function em(r,t){let e=Dr(t,this.size,4);r.uniform4fv(this.addr,e)}function im(r,t){let e=Dr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function nm(r,t){let e=Dr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function rm(r,t){let e=Dr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function sm(r,t){r.uniform1iv(this.addr,t)}function am(r,t){r.uniform2iv(this.addr,t)}function om(r,t){r.uniform3iv(this.addr,t)}function lm(r,t){r.uniform4iv(this.addr,t)}function hm(r,t){r.uniform1uiv(this.addr,t)}function cm(r,t){r.uniform2uiv(this.addr,t)}function um(r,t){r.uniform3uiv(this.addr,t)}function dm(r,t){r.uniform4uiv(this.addr,t)}function pm(r,t,e){let i=this.cache,n=t.length,s=Co(e,n),a;ye(i,s)||(r.uniform1iv(this.addr,s),Me(i,s)),a=this.type===r.SAMPLER_2D_SHADOW?Yh:Ld;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,s[o])}function fm(r,t,e){let i=this.cache,n=t.length,s=Co(e,n);ye(i,s)||(r.uniform1iv(this.addr,s),Me(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Nd,s[a])}function mm(r,t,e){let i=this.cache,n=t.length,s=Co(e,n);ye(i,s)||(r.uniform1iv(this.addr,s),Me(i,s));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||Ud,s[a])}function gm(r,t,e){let i=this.cache,n=t.length,s=Co(e,n);ye(i,s)||(r.uniform1iv(this.addr,s),Me(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Dd,s[a])}var Zh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=(function(n){switch(n){case 5126:return Df;case 35664:return Nf;case 35665:return Uf;case 35666:return Ff;case 35674:return Of;case 35675:return Bf;case 35676:return zf;case 5124:case 35670:return kf;case 35667:case 35671:return Gf;case 35668:case 35672:return Hf;case 35669:case 35673:return Vf;case 5125:return Wf;case 36294:return Xf;case 36295:return jf;case 36296:return qf;case 35678:case 36198:case 36298:case 36306:case 35682:return Yf;case 35679:case 36299:case 36307:return Zf;case 35680:case 36300:case 36308:case 36293:return Jf;case 36289:case 36303:case 36311:case 36292:return Kf}})(e.type)}},Jh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=(function(n){switch(n){case 5126:return $f;case 35664:return Qf;case 35665:return tm;case 35666:return em;case 35674:return im;case 35675:return nm;case 35676:return rm;case 5124:case 35670:return sm;case 35667:case 35671:return am;case 35668:case 35672:return om;case 35669:case 35673:return lm;case 5125:return hm;case 36294:return cm;case 36295:return um;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return pm;case 35679:case 36299:case 36307:return fm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return gm}})(e.type)}},Kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},jh=/(\w+)(\])?(\[|\.)?/g;function _d(r,t){r.seq.push(t),r.map[t.id]=t}function xm(r,t,e){let i=r.name,n=i.length;for(jh.lastIndex=0;;){let s=jh.exec(i),a=jh.lastIndex,o=s[1],l=s[2]==="]",h=s[3];if(l&&(o|=0),h===void 0||h==="["&&a+2===n){_d(e,h===void 0?new Zh(o,r,t):new Jh(o,r,t));break}{let c=e.map[o];c===void 0&&(c=new Kh(o),_d(e,c)),e=c}}}var Pr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a);xm(o,t.getUniformLocation(e,o.name),this)}let n=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function yd(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var vm=0,Md=new Pt;function bd(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),n=(r.getShaderInfoLog(t)||"").trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+(function(o,l){let h=o.split(`
`),c=[],u=Math.max(l-6,0),d=Math.min(l+6,h.length);for(let p=u;p<d;p++){let m=p+1;c.push(`${m===l?">":" "} ${m}: ${h[p]}`)}return c.join(`
`)})(r.getShaderSource(t),a)}return n}function _m(r,t){let e=(function(i){qt._getMatrix(Md,qt.workingColorSpace,i);let n=`mat3( ${Md.elements.map(s=>s.toFixed(4))} )`;switch(qt.getTransfer(i)){case $r:return[n,"LinearTransferOETF"];case Jt:return[n,"sRGBTransferOETF"];default:return Et("WebGLProgram: Unsupported color space: ",i),[n,"LinearTransferOETF"]}})(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var ym={[Wl]:"Linear",[Xl]:"Reinhard",[jl]:"Cineon",[Es]:"ACESFilmic",[Yl]:"AgX",[Zl]:"Neutral",[ql]:"Custom"};function Mm(r,t){let e=ym[t];return e===void 0?(Et("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Eo=new A;function bm(){return qt.getLuminanceCoefficients(Eo),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Eo.x.toFixed(4)}, ${Eo.y.toFixed(4)}, ${Eo.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ps(r){return r!==""}function Sd(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Td(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sm=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(r){return r.replace(Sm,wm)}var Tm=new Map;function wm(r,t){let e=Ot[t];if(e===void 0){let i=Tm.get(t);if(i===void 0)throw new Error("Can not resolve #include <"+t+">");e=Ot[i],Et('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i)}return $h(e)}var Em=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wd(r){return r.replace(Em,Am)}function Am(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Ed(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Rm={[Ln]:"SHADOWMAP_TYPE_PCF",[br]:"SHADOWMAP_TYPE_VSM"},Cm={[wr]:"ENVMAP_TYPE_CUBE",[Nn]:"ENVMAP_TYPE_CUBE",[As]:"ENVMAP_TYPE_CUBE_UV"},Im={[Nn]:"ENVMAP_MODE_REFRACTION"},Pm={[Gu]:"ENVMAP_BLENDING_MULTIPLY",[Hu]:"ENVMAP_BLENDING_MIX",[Vu]:"ENVMAP_BLENDING_ADD"};function Lm(r,t,e,i){let n=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=(function(G){return Rm[G.shadowMapType]||"SHADOWMAP_TYPE_BASIC"})(e),h=(function(G){return G.envMap===!1?"ENVMAP_TYPE_CUBE":Cm[G.envMapMode]||"ENVMAP_TYPE_CUBE"})(e),c=(function(G){return G.envMap===!1?"ENVMAP_MODE_REFLECTION":Im[G.envMapMode]||"ENVMAP_MODE_REFLECTION"})(e),u=(function(G){return G.envMap===!1?"ENVMAP_BLENDING_NONE":Pm[G.combine]||"ENVMAP_BLENDING_NONE"})(e),d=(function(G){let B=G.envMapCubeUVHeight;if(B===null)return null;let V=Math.log2(B)-2,O=1/B;return{texelWidth:1/(3*Math.max(Math.pow(2,V),112)),texelHeight:O,maxMip:V}})(e),p=(function(G){return[G.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",G.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)})(e),m=(function(G){let B=[];for(let V in G){let O=G[V];O!==!1&&B.push("#define "+V+" "+O)}return B.join(`
`)})(s),x=n.createProgram(),f,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ps).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ps).join(`
`),g.length>0&&(g+=`
`)):(f=[Ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),g=[Ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?Ot.tonemapping_pars_fragment:"",e.toneMapping!==vi?Mm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,_m("linearToOutputTexel",e.outputColorSpace),bm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ps).join(`
`)),a=$h(a),a=Sd(a,e),a=Td(a,e),o=$h(o),o=Sd(o,e),o=Td(o,e),a=wd(a),o=wd(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",e.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=v+f+a,M=v+g+o,b=yd(n,n.VERTEX_SHADER,_),T=yd(n,n.FRAGMENT_SHADER,M);function I(G){if(r.debug.checkShaderErrors){let B=n.getProgramInfoLog(x)||"",V=n.getShaderInfoLog(b)||"",O=n.getShaderInfoLog(T)||"",j=B.trim(),X=V.trim(),W=O.trim(),at=!0,ft=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(at=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,x,b,T);else{let dt=bd(n,b,"vertex"),lt=bd(n,T,"fragment");wt("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+j+`
`+dt+`
`+lt)}else j!==""?Et("WebGLProgram: Program Info Log:",j):X!==""&&W!==""||(ft=!1);ft&&(G.diagnostics={runnable:at,programLog:j,vertexShader:{log:X,prefix:f},fragmentShader:{log:W,prefix:g}})}n.deleteShader(b),n.deleteShader(T),F=new Pr(n,x),C=(function(B,V){let O={},j=B.getProgramParameter(V,B.ACTIVE_ATTRIBUTES);for(let X=0;X<j;X++){let W=B.getActiveAttrib(V,X),at=W.name,ft=1;W.type===B.FLOAT_MAT2&&(ft=2),W.type===B.FLOAT_MAT3&&(ft=3),W.type===B.FLOAT_MAT4&&(ft=4),O[at]={type:W.type,location:B.getAttribLocation(V,at),locationSize:ft}}return O})(n,x)}let F,C;n.attachShader(x,b),n.attachShader(x,T),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x),this.getUniforms=function(){return F===void 0&&I(this),F},this.getAttributes=function(){return C===void 0&&I(this),C};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=n.getProgramParameter(x,37297)),z},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=T,this}var Dm=0,Qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new tc(t),e.set(t,i)),i}},tc=class{constructor(t){this.id=Dm++,this.code=t,this.usedTimes=0}};function Nm(r,t,e,i,n,s,a){let o=new ns,l=new Qh,h=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,p=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(f){return h.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,g,v,_,M){let b=_.fog,T=M.geometry,I=f.isMeshStandardMaterial?_.environment:null,F=(f.isMeshStandardMaterial?e:t).get(f.envMap||I),C=F&&F.mapping===As?F.image.height:null,z=m[f.type];f.precision!==null&&(p=n.getMaxPrecision(f.precision),p!==f.precision&&Et("WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let G=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,B=G!==void 0?G.length:0,V,O,j,X,W=0;if(T.morphAttributes.position!==void 0&&(W=1),T.morphAttributes.normal!==void 0&&(W=2),T.morphAttributes.color!==void 0&&(W=3),z){let he=Pi[z];V=he.vertexShader,O=he.fragmentShader}else V=f.vertexShader,O=f.fragmentShader,l.update(f),j=l.getVertexShaderID(f),X=l.getFragmentShaderID(f);let at=r.getRenderTarget(),ft=r.state.buffers.depth.getReversed(),dt=M.isInstancedMesh===!0,lt=M.isBatchedMesh===!0,Mt=!!f.map,Q=!!f.matcap,st=!!F,ct=!!f.aoMap,bt=!!f.lightMap,Nt=!!f.bumpMap,w=!!f.normalMap,S=!!f.displacementMap,U=!!f.emissiveMap,P=!!f.metalnessMap,y=!!f.roughnessMap,R=f.anisotropy>0,L=f.clearcoat>0,N=f.dispersion>0,Z=f.iridescence>0,J=f.sheen>0,H=f.transmission>0,et=R&&!!f.anisotropyMap,$=L&&!!f.clearcoatMap,nt=L&&!!f.clearcoatNormalMap,it=L&&!!f.clearcoatRoughnessMap,ht=Z&&!!f.iridescenceMap,At=Z&&!!f.iridescenceThicknessMap,Bt=J&&!!f.sheenColorMap,jt=J&&!!f.sheenRoughnessMap,Zt=!!f.specularMap,xt=!!f.specularColorMap,Rt=!!f.specularIntensityMap,Qt=H&&!!f.transmissionMap,Se=H&&!!f.thicknessMap,vt=!!f.gradientMap,Ut=!!f.alphaMap,Gt=f.alphaTest>0,Le=!!f.alphaHash,vn=!!f.extensions,ke=vi;f.toneMapped&&(at!==null&&at.isXRRenderTarget!==!0||(ke=r.toneMapping));let Te={shaderID:z,shaderType:f.type,shaderName:f.name,vertexShader:V,fragmentShader:O,defines:f.defines,customVertexShaderID:j,customFragmentShaderID:X,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:lt,batchingColor:lt&&M._colorsTexture!==null,instancing:dt,instancingColor:dt&&M.instanceColor!==null,instancingMorph:dt&&M.morphTexture!==null,outputColorSpace:at===null?r.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:An,alphaToCoverage:!!f.alphaToCoverage,map:Mt,matcap:Q,envMap:st,envMapMode:st&&F.mapping,envMapCubeUVHeight:C,aoMap:ct,lightMap:bt,bumpMap:Nt,normalMap:w,displacementMap:S,emissiveMap:U,normalMapObjectSpace:w&&f.normalMapType===Yu,normalMapTangentSpace:w&&f.normalMapType===qu,metalnessMap:P,roughnessMap:y,anisotropy:R,anisotropyMap:et,clearcoat:L,clearcoatMap:$,clearcoatNormalMap:nt,clearcoatRoughnessMap:it,dispersion:N,iridescence:Z,iridescenceMap:ht,iridescenceThicknessMap:At,sheen:J,sheenColorMap:Bt,sheenRoughnessMap:jt,specularMap:Zt,specularColorMap:xt,specularIntensityMap:Rt,transmission:H,transmissionMap:Qt,thicknessMap:Se,gradientMap:vt,opaque:f.transparent===!1&&f.blending===Ts&&f.alphaToCoverage===!1,alphaMap:Ut,alphaTest:Gt,alphaHash:Le,combine:f.combine,mapUv:Mt&&x(f.map.channel),aoMapUv:ct&&x(f.aoMap.channel),lightMapUv:bt&&x(f.lightMap.channel),bumpMapUv:Nt&&x(f.bumpMap.channel),normalMapUv:w&&x(f.normalMap.channel),displacementMapUv:S&&x(f.displacementMap.channel),emissiveMapUv:U&&x(f.emissiveMap.channel),metalnessMapUv:P&&x(f.metalnessMap.channel),roughnessMapUv:y&&x(f.roughnessMap.channel),anisotropyMapUv:et&&x(f.anisotropyMap.channel),clearcoatMapUv:$&&x(f.clearcoatMap.channel),clearcoatNormalMapUv:nt&&x(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&x(f.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&x(f.iridescenceMap.channel),iridescenceThicknessMapUv:At&&x(f.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&x(f.sheenColorMap.channel),sheenRoughnessMapUv:jt&&x(f.sheenRoughnessMap.channel),specularMapUv:Zt&&x(f.specularMap.channel),specularColorMapUv:xt&&x(f.specularColorMap.channel),specularIntensityMapUv:Rt&&x(f.specularIntensityMap.channel),transmissionMapUv:Qt&&x(f.transmissionMap.channel),thicknessMapUv:Se&&x(f.thicknessMap.channel),alphaMapUv:Ut&&x(f.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(w||R),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!T.attributes.uv&&(Mt||Ut),fog:!!b,useFog:f.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ft,skinning:M.isSkinnedMesh===!0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:W,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&v.length>0,shadowMapType:r.shadowMap.type,toneMapping:ke,decodeVideoTexture:Mt&&f.map.isVideoTexture===!0&&qt.getTransfer(f.map.colorSpace)===Jt,decodeVideoTextureEmissive:U&&f.emissiveMap.isVideoTexture===!0&&qt.getTransfer(f.emissiveMap.colorSpace)===Jt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===qe,flipSided:f.side===We,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:vn&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vn&&f.extensions.multiDraw===!0||lt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Te.vertexUv1s=h.has(1),Te.vertexUv2s=h.has(2),Te.vertexUv3s=h.has(3),h.clear(),Te},getProgramCacheKey:function(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let v in f.defines)g.push(v),g.push(f.defines[v]);return f.isRawShaderMaterial===!1&&((function(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)})(g,f),(function(v,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),v.push(o.mask)})(g,f),g.push(r.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()},getUniforms:function(f){let g=m[f.type],v;if(g){let _=Pi[g];v=rd.clone(_.uniforms)}else v=f.uniforms;return v},acquireProgram:function(f,g){let v=u.get(g);return v!==void 0?++v.usedTimes:(v=new Lm(r,g,f,s),c.push(v),u.set(g,v)),v},releaseProgram:function(f){if(--f.usedTimes===0){let g=c.indexOf(f);c[g]=c[c.length-1],c.pop(),u.delete(f.cacheKey),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:c,dispose:function(){l.dispose()}}}function Um(){let r=new WeakMap;return{has:function(t){return r.has(t)},get:function(t){let e=r.get(t);return e===void 0&&(e={},r.set(t,e)),e},remove:function(t){r.delete(t)},update:function(t,e,i){r.get(t)[e]=i},dispose:function(){r=new WeakMap}}}function Fm(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Ad(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Rd(){let r=[],t=0,e=[],i=[],n=[];function s(a,o,l,h,c,u){let d=r[t];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:h,renderOrder:a.renderOrder,z:c,group:u},r[t]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=h,d.renderOrder=a.renderOrder,d.z=c,d.group=u),t++,d}return{opaque:e,transmissive:i,transparent:n,init:function(){t=0,e.length=0,i.length=0,n.length=0},push:function(a,o,l,h,c,u){let d=s(a,o,l,h,c,u);l.transmission>0?i.push(d):l.transparent===!0?n.push(d):e.push(d)},unshift:function(a,o,l,h,c,u){let d=s(a,o,l,h,c,u);l.transmission>0?i.unshift(d):l.transparent===!0?n.unshift(d):e.unshift(d)},finish:function(){for(let a=t,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){e.length>1&&e.sort(a||Fm),i.length>1&&i.sort(o||Ad),n.length>1&&n.sort(o||Ad)}}}function Om(){let r=new WeakMap;return{get:function(t,e){let i=r.get(t),n;return i===void 0?(n=new Rd,r.set(t,[n])):e>=i.length?(n=new Rd,i.push(n)):n=i[e],n},dispose:function(){r=new WeakMap}}}function Bm(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new mt};break;case"SpotLight":e={position:new A,direction:new A,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":e={color:new mt,position:new A,halfWidth:new A,halfHeight:new A}}return r[t.id]=e,e}}}var zm=0;function km(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Gm(r){let t=new Bm,e=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let h;switch(l.type){case"DirectionalLight":case"SpotLight":h={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":h={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=h,h}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new A);let n=new A,s=new St,a=new St;return{setup:function(o){let l=0,h=0,c=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let u=0,d=0,p=0,m=0,x=0,f=0,g=0,v=0,_=0,M=0,b=0;o.sort(km);for(let I=0,F=o.length;I<F;I++){let C=o[I],z=C.color,G=C.intensity,B=C.distance,V=null;if(C.shadow&&C.shadow.map&&(V=C.shadow.map.texture.format===Rr?C.shadow.map.texture:C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)l+=z.r*G,h+=z.g*G,c+=z.b*G;else if(C.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(C.sh.coefficients[O],G);b++}else if(C.isDirectionalLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,X=e.get(C);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,i.directionalShadow[u]=X,i.directionalShadowMap[u]=V,i.directionalShadowMatrix[u]=C.shadow.matrix,f++}i.directional[u]=O,u++}else if(C.isSpotLight){let O=t.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(z).multiplyScalar(G),O.distance=B,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,i.spot[p]=O;let j=C.shadow;if(C.map&&(i.spotLightMap[_]=C.map,_++,j.updateMatrices(C),C.castShadow&&M++),i.spotLightMatrix[p]=j.matrix,C.castShadow){let X=e.get(C);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,i.spotShadow[p]=X,i.spotShadowMap[p]=V,v++}p++}else if(C.isRectAreaLight){let O=t.get(C);O.color.copy(z).multiplyScalar(G),O.halfWidth.set(.5*C.width,0,0),O.halfHeight.set(0,.5*C.height,0),i.rectArea[m]=O,m++}else if(C.isPointLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let j=C.shadow,X=e.get(C);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,X.shadowCameraNear=j.camera.near,X.shadowCameraFar=j.camera.far,i.pointShadow[d]=X,i.pointShadowMap[d]=V,i.pointShadowMatrix[d]=C.shadow.matrix,g++}i.point[d]=O,d++}else if(C.isHemisphereLight){let O=t.get(C);O.skyColor.copy(C.color).multiplyScalar(G),O.groundColor.copy(C.groundColor).multiplyScalar(G),i.hemi[x]=O,x++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=h,i.ambient[2]=c;let T=i.hash;T.directionalLength===u&&T.pointLength===d&&T.spotLength===p&&T.rectAreaLength===m&&T.hemiLength===x&&T.numDirectionalShadows===f&&T.numPointShadows===g&&T.numSpotShadows===v&&T.numSpotMaps===_&&T.numLightProbes===b||(i.directional.length=u,i.spot.length=p,i.rectArea.length=m,i.point.length=d,i.hemi.length=x,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=v+_-M,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=b,T.directionalLength=u,T.pointLength=d,T.spotLength=p,T.rectAreaLength=m,T.hemiLength=x,T.numDirectionalShadows=f,T.numPointShadows=g,T.numSpotShadows=v,T.numSpotMaps=_,T.numLightProbes=b,i.version=zm++)},setupView:function(o,l){let h=0,c=0,u=0,d=0,p=0,m=l.matrixWorldInverse;for(let x=0,f=o.length;x<f;x++){let g=o[x];if(g.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(g.matrixWorld),n.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(m),h++}else if(g.isSpotLight){let v=i.spot[u];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(g.matrixWorld),n.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(m),u++}else if(g.isRectAreaLight){let v=i.rectArea[d];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(g.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(.5*g.width,0,0),v.halfHeight.set(0,.5*g.height,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),d++}else if(g.isPointLight){let v=i.point[c];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),c++}else if(g.isHemisphereLight){let v=i.hemi[p];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(m),p++}}},state:i}}function Cd(r){let t=new Gm(r),e=[],i=[],n={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(s){n.camera=s,e.length=0,i.length=0},state:n,setupLights:function(){t.setup(e)},setupLightsView:function(s){t.setupView(e,s)},pushLight:function(s){e.push(s)},pushShadow:function(s){i.push(s)}}}function Hm(r){let t=new WeakMap;return{get:function(e,i=0){let n=t.get(e),s;return n===void 0?(s=new Cd(r),t.set(e,[s])):i>=n.length?(s=new Cd(r),n.push(s)):s=n[i],s},dispose:function(){t=new WeakMap}}}var Vm=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],Wm=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],Id=new St,Ls=new A,qh=new A;function Xm(r,t,e){let i=new cn,n=new rt,s=new rt,a=new se,o=new Wa,l=new Xa,h={},c=e.maxTextureSize,u={[Sr]:We,[We]:Sr,[qe]:qe},d=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Xt;m.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Tt(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ln;let g=this.type;function v(T,I){let F=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Qe(n.x,n.y,{format:Rr,type:Ci})),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(I,null,F,d,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(I,null,F,p,x,null)}function _(T,I,F,C){let z=null,G=F.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(G!==void 0)z=G;else if(z=F.isPointLight===!0?l:o,r.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let B=z.uuid,V=I.uuid,O=h[B];O===void 0&&(O={},h[B]=O);let j=O[V];j===void 0&&(j=z.clone(),O[V]=j,I.addEventListener("dispose",b)),z=j}return z.visible=I.visible,z.wireframe=I.wireframe,z.side=C===br?I.shadowSide!==null?I.shadowSide:I.side:I.shadowSide!==null?I.shadowSide:u[I.side],z.alphaMap=I.alphaMap,z.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,z.map=I.map,z.clipShadows=I.clipShadows,z.clippingPlanes=I.clippingPlanes,z.clipIntersection=I.clipIntersection,z.displacementMap=I.displacementMap,z.displacementScale=I.displacementScale,z.displacementBias=I.displacementBias,z.wireframeLinewidth=I.wireframeLinewidth,z.linewidth=I.linewidth,F.isPointLight===!0&&z.isMeshDistanceMaterial===!0&&(r.properties.get(z).light=F),z}function M(T,I,F,C,z){if(T.visible===!1)return;if(T.layers.test(I.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&z===br)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,T.matrixWorld);let B=t.update(T),V=T.material;if(Array.isArray(V)){let O=B.groups;for(let j=0,X=O.length;j<X;j++){let W=O[j],at=V[W.materialIndex];if(at&&at.visible){let ft=_(T,at,C,z);T.onBeforeShadow(r,T,I,F,B,ft,W),r.renderBufferDirect(F,null,B,ft,T,W),T.onAfterShadow(r,T,I,F,B,ft,W)}}}else if(V.visible){let O=_(T,V,C,z);T.onBeforeShadow(r,T,I,F,B,O,null),r.renderBufferDirect(F,null,B,O,T,null),T.onAfterShadow(r,T,I,F,B,O,null)}}let G=T.children;for(let B=0,V=G.length;B<V;B++)M(G[B],I,F,C,z)}function b(T){T.target.removeEventListener("dispose",b);for(let I in h){let F=h[I],C=T.target.uuid;C in F&&(F[C].dispose(),delete F[C])}}this.render=function(T,I,F){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;T.type===yu&&(Et("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),T.type=Ln);let C=r.getRenderTarget(),z=r.getActiveCubeFace(),G=r.getActiveMipmapLevel(),B=r.state;B.setBlending(Ji),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let V=g!==this.type;V&&I.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(j=>j.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,j=T.length;O<j;O++){let X=T[O],W=X.shadow;if(W===void 0){Et("WebGLShadowMap:",X,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;n.copy(W.mapSize);let at=W.getFrameExtents();if(n.multiply(at),s.copy(W.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(s.x=Math.floor(c/at.x),n.x=s.x*at.x,W.mapSize.x=s.x),n.y>c&&(s.y=Math.floor(c/at.y),n.y=s.y*at.y,W.mapSize.y=s.y)),W.map===null||V===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===br){if(X.isPointLight){Et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Qe(n.x,n.y,{format:Rr,type:Ci,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),W.map.texture.name=X.name+".shadowMap",W.map.depthTexture=new un(n.x,n.y,hi),W.map.depthTexture.name=X.name+".shadowMapDepth",W.map.depthTexture.format=mn,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=si,W.map.depthTexture.magFilter=si}else{X.isPointLight?(W.map=new os(n.x),W.map.depthTexture=new Aa(n.x,Ki)):(W.map=new Qe(n.x,n.y),W.map.depthTexture=new un(n.x,n.y,Ki)),W.map.depthTexture.name=X.name+".shadowMap",W.map.depthTexture.format=mn;let dt=r.state.buffers.depth.getReversed();this.type===Ln?(W.map.depthTexture.compareFunction=dt?To:So,W.map.depthTexture.minFilter=Fe,W.map.depthTexture.magFilter=Fe):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=si,W.map.depthTexture.magFilter=si)}W.camera.updateProjectionMatrix()}let ft=W.map.isWebGLCubeRenderTarget?6:1;for(let dt=0;dt<ft;dt++){if(W.map.isWebGLCubeRenderTarget)r.setRenderTarget(W.map,dt),r.clear();else{dt===0&&(r.setRenderTarget(W.map),r.clear());let lt=W.getViewport(dt);a.set(s.x*lt.x,s.y*lt.y,s.x*lt.z,s.y*lt.w),B.viewport(a)}if(X.isPointLight){let lt=W.camera,Mt=W.matrix,Q=X.distance||lt.far;Q!==lt.far&&(lt.far=Q,lt.updateProjectionMatrix()),Ls.setFromMatrixPosition(X.matrixWorld),lt.position.copy(Ls),qh.copy(lt.position),qh.add(Vm[dt]),lt.up.copy(Wm[dt]),lt.lookAt(qh),lt.updateMatrixWorld(),Mt.makeTranslation(-Ls.x,-Ls.y,-Ls.z),Id.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Id,lt.coordinateSystem,lt.reversedDepth)}else W.updateMatrices(X);i=W.getFrustum(),M(I,F,W.camera,X,this.type)}W.isPointLightShadow!==!0&&this.type===br&&v(W,F),W.needsUpdate=!1}g=this.type,f.needsUpdate=!1,r.setRenderTarget(C,z,G)}}var jm={[no]:ro,[so]:lo,[ao]:ho,[ws]:oo,[ro]:no,[lo]:so,[ho]:ao,[oo]:ws};function qm(r,t){let e=new function(){let y=!1,R=new se,L=null,N=new se(0,0,0,0);return{setMask:function(Z){L===Z||y||(r.colorMask(Z,Z,Z,Z),L=Z)},setLocked:function(Z){y=Z},setClear:function(Z,J,H,et,$){$===!0&&(Z*=et,J*=et,H*=et),R.set(Z,J,H,et),N.equals(R)===!1&&(r.clearColor(Z,J,H,et),N.copy(R))},reset:function(){y=!1,L=null,N.set(-1,0,0,0)}}},i=new function(){let y=!1,R=!1,L=null,N=null,Z=null;return{setReversed:function(J){if(R!==J){let H=t.get("EXT_clip_control");J?H.clipControlEXT(H.LOWER_LEFT_EXT,H.ZERO_TO_ONE_EXT):H.clipControlEXT(H.LOWER_LEFT_EXT,H.NEGATIVE_ONE_TO_ONE_EXT),R=J;let et=Z;Z=null,this.setClear(et)}},getReversed:function(){return R},setTest:function(J){J?st(r.DEPTH_TEST):ct(r.DEPTH_TEST)},setMask:function(J){L===J||y||(r.depthMask(J),L=J)},setFunc:function(J){if(R&&(J=jm[J]),N!==J){switch(J){case no:r.depthFunc(r.NEVER);break;case ro:r.depthFunc(r.ALWAYS);break;case so:r.depthFunc(r.LESS);break;case ws:r.depthFunc(r.LEQUAL);break;case ao:r.depthFunc(r.EQUAL);break;case oo:r.depthFunc(r.GEQUAL);break;case lo:r.depthFunc(r.GREATER);break;case ho:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}N=J}},setLocked:function(J){y=J},setClear:function(J){Z!==J&&(R&&(J=1-J),r.clearDepth(J),Z=J)},reset:function(){y=!1,L=null,N=null,Z=null,R=!1}}},n=new function(){let y=!1,R=null,L=null,N=null,Z=null,J=null,H=null,et=null,$=null;return{setTest:function(nt){y||(nt?st(r.STENCIL_TEST):ct(r.STENCIL_TEST))},setMask:function(nt){R===nt||y||(r.stencilMask(nt),R=nt)},setFunc:function(nt,it,ht){L===nt&&N===it&&Z===ht||(r.stencilFunc(nt,it,ht),L=nt,N=it,Z=ht)},setOp:function(nt,it,ht){J===nt&&H===it&&et===ht||(r.stencilOp(nt,it,ht),J=nt,H=it,et=ht)},setLocked:function(nt){y=nt},setClear:function(nt){$!==nt&&(r.clearStencil(nt),$=nt)},reset:function(){y=!1,R=null,L=null,N=null,Z=null,J=null,H=null,et=null,$=null}}},s=new WeakMap,a=new WeakMap,o={},l={},h=new WeakMap,c=[],u=null,d=!1,p=null,m=null,x=null,f=null,g=null,v=null,_=null,M=new mt(0,0,0),b=0,T=!1,I=null,F=null,C=null,z=null,G=null,B=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,O=0,j=r.getParameter(r.VERSION);j.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(j)[1]),V=O>=1):j.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),V=O>=2);let X=null,W={},at=r.getParameter(r.SCISSOR_BOX),ft=r.getParameter(r.VIEWPORT),dt=new se().fromArray(at),lt=new se().fromArray(ft);function Mt(y,R,L,N){let Z=new Uint8Array(4),J=r.createTexture();r.bindTexture(y,J),r.texParameteri(y,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(y,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let H=0;H<L;H++)y===r.TEXTURE_3D||y===r.TEXTURE_2D_ARRAY?r.texImage3D(R,0,r.RGBA,1,1,N,0,r.RGBA,r.UNSIGNED_BYTE,Z):r.texImage2D(R+H,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Z);return J}let Q={};function st(y){o[y]!==!0&&(r.enable(y),o[y]=!0)}function ct(y){o[y]!==!1&&(r.disable(y),o[y]=!1)}Q[r.TEXTURE_2D]=Mt(r.TEXTURE_2D,r.TEXTURE_2D,1),Q[r.TEXTURE_CUBE_MAP]=Mt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[r.TEXTURE_2D_ARRAY]=Mt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Q[r.TEXTURE_3D]=Mt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),e.setClear(0,0,0,1),i.setClear(1),n.setClear(0),st(r.DEPTH_TEST),i.setFunc(ws),S(!1),U(Gl),st(r.CULL_FACE),w(Ji);let bt={[Tr]:r.FUNC_ADD,[bu]:r.FUNC_SUBTRACT,[Su]:r.FUNC_REVERSE_SUBTRACT};bt[Tu]=r.MIN,bt[wu]=r.MAX;let Nt={[Eu]:r.ZERO,[Au]:r.ONE,[Ru]:r.SRC_COLOR,[Iu]:r.SRC_ALPHA,[Fu]:r.SRC_ALPHA_SATURATE,[Nu]:r.DST_COLOR,[Lu]:r.DST_ALPHA,[Cu]:r.ONE_MINUS_SRC_COLOR,[Pu]:r.ONE_MINUS_SRC_ALPHA,[Uu]:r.ONE_MINUS_DST_COLOR,[Du]:r.ONE_MINUS_DST_ALPHA,[Ou]:r.CONSTANT_COLOR,[Bu]:r.ONE_MINUS_CONSTANT_COLOR,[zu]:r.CONSTANT_ALPHA,[ku]:r.ONE_MINUS_CONSTANT_ALPHA};function w(y,R,L,N,Z,J,H,et,$,nt){if(y!==Ji){if(d===!1&&(st(r.BLEND),d=!0),y===Mu)Z=Z||R,J=J||L,H=H||N,R===m&&Z===g||(r.blendEquationSeparate(bt[R],bt[Z]),m=R,g=Z),L===x&&N===f&&J===v&&H===_||(r.blendFuncSeparate(Nt[L],Nt[N],Nt[J],Nt[H]),x=L,f=N,v=J,_=H),et.equals(M)!==!1&&$===b||(r.blendColor(et.r,et.g,et.b,$),M.copy(et),b=$),p=y,T=!1;else if(y!==p||nt!==T){if(m===Tr&&g===Tr||(r.blendEquation(r.FUNC_ADD),m=Tr,g=Tr),nt)switch(y){case Ts:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Dn:r.blendFunc(r.ONE,r.ONE);break;case Hl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Vl:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:wt("WebGLState: Invalid blending: ",y)}else switch(y){case Ts:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Dn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Hl:wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vl:wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:wt("WebGLState: Invalid blending: ",y)}x=null,f=null,v=null,_=null,M.set(0,0,0),b=0,p=y,T=nt}}else d===!0&&(ct(r.BLEND),d=!1)}function S(y){I!==y&&(y?r.frontFace(r.CW):r.frontFace(r.CCW),I=y)}function U(y){y!==vu?(st(r.CULL_FACE),y!==F&&(y===Gl?r.cullFace(r.BACK):y===_u?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ct(r.CULL_FACE),F=y}function P(y,R,L){y?(st(r.POLYGON_OFFSET_FILL),z===R&&G===L||(r.polygonOffset(R,L),z=R,G=L)):ct(r.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:i,stencil:n},enable:st,disable:ct,bindFramebuffer:function(y,R){return l[y]!==R&&(r.bindFramebuffer(y,R),l[y]=R,y===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=R),y===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=R),!0)},drawBuffers:function(y,R){let L=c,N=!1;if(y){L=h.get(R),L===void 0&&(L=[],h.set(R,L));let Z=y.textures;if(L.length!==Z.length||L[0]!==r.COLOR_ATTACHMENT0){for(let J=0,H=Z.length;J<H;J++)L[J]=r.COLOR_ATTACHMENT0+J;L.length=Z.length,N=!0}}else L[0]!==r.BACK&&(L[0]=r.BACK,N=!0);N&&r.drawBuffers(L)},useProgram:function(y){return u!==y&&(r.useProgram(y),u=y,!0)},setBlending:w,setMaterial:function(y,R){y.side===qe?ct(r.CULL_FACE):st(r.CULL_FACE);let L=y.side===We;R&&(L=!L),S(L),y.blending===Ts&&y.transparent===!1?w(Ji):w(y.blending,y.blendEquation,y.blendSrc,y.blendDst,y.blendEquationAlpha,y.blendSrcAlpha,y.blendDstAlpha,y.blendColor,y.blendAlpha,y.premultipliedAlpha),i.setFunc(y.depthFunc),i.setTest(y.depthTest),i.setMask(y.depthWrite),e.setMask(y.colorWrite);let N=y.stencilWrite;n.setTest(N),N&&(n.setMask(y.stencilWriteMask),n.setFunc(y.stencilFunc,y.stencilRef,y.stencilFuncMask),n.setOp(y.stencilFail,y.stencilZFail,y.stencilZPass)),P(y.polygonOffset,y.polygonOffsetFactor,y.polygonOffsetUnits),y.alphaToCoverage===!0?st(r.SAMPLE_ALPHA_TO_COVERAGE):ct(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:S,setCullFace:U,setLineWidth:function(y){y!==C&&(V&&r.lineWidth(y),C=y)},setPolygonOffset:P,setScissorTest:function(y){y?st(r.SCISSOR_TEST):ct(r.SCISSOR_TEST)},activeTexture:function(y){y===void 0&&(y=r.TEXTURE0+B-1),X!==y&&(r.activeTexture(y),X=y)},bindTexture:function(y,R,L){L===void 0&&(L=X===null?r.TEXTURE0+B-1:X);let N=W[L];N===void 0&&(N={type:void 0,texture:void 0},W[L]=N),N.type===y&&N.texture===R||(X!==L&&(r.activeTexture(L),X=L),r.bindTexture(y,R||Q[y]),N.type=y,N.texture=R)},unbindTexture:function(){let y=W[X];y!==void 0&&y.type!==void 0&&(r.bindTexture(y.type,null),y.type=void 0,y.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(y){wt("WebGLState:",y)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(y){wt("WebGLState:",y)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(y){wt("WebGLState:",y)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(y){wt("WebGLState:",y)}},updateUBOMapping:function(y,R){let L=a.get(R);L===void 0&&(L=new WeakMap,a.set(R,L));let N=L.get(y);N===void 0&&(N=r.getUniformBlockIndex(R,y.name),L.set(y,N))},uniformBlockBinding:function(y,R){let L=a.get(R).get(y);s.get(R)!==L&&(r.uniformBlockBinding(R,L,y.__bindingPointIndex),s.set(R,L))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(y){wt("WebGLState:",y)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(y){wt("WebGLState:",y)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(y){wt("WebGLState:",y)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(y){wt("WebGLState:",y)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(y){wt("WebGLState:",y)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(y){wt("WebGLState:",y)}},scissor:function(y){dt.equals(y)===!1&&(r.scissor(y.x,y.y,y.z,y.w),dt.copy(y))},viewport:function(y){lt.equals(y)===!1&&(r.viewport(y.x,y.y,y.z,y.w),lt.copy(y))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),i.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},X=null,W={},l={},h=new WeakMap,c=[],u=null,d=!1,p=null,m=null,x=null,f=null,g=null,v=null,_=null,M=new mt(0,0,0),b=0,T=!1,I=null,F=null,C=null,z=null,G=null,dt.set(0,0,r.canvas.width,r.canvas.height),lt.set(0,0,r.canvas.width,r.canvas.height),e.reset(),i.reset(),n.reset()}}}function Ym(r,t,e,i,n,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new rt,c=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,S){return p?new OffscreenCanvas(w,S):ts("canvas")}function x(w,S,U){let P=1,y=Nt(w);if((y.width>U||y.height>U)&&(P=U/Math.max(y.width,y.height)),P<1){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let R=Math.floor(P*y.width),L=Math.floor(P*y.height);u===void 0&&(u=m(R,L));let N=S?m(R,L):u;return N.width=R,N.height=L,N.getContext("2d").drawImage(w,0,0,R,L),Et("WebGLRenderer: Texture has been resized from ("+y.width+"x"+y.height+") to ("+R+"x"+L+")."),N}return"data"in w&&Et("WebGLRenderer: Image in DataTexture is too big ("+y.width+"x"+y.height+")."),w}return w}function f(w){return w.generateMipmaps}function g(w){r.generateMipmap(w)}function v(w){return w.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?r.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(w,S,U,P,y=!1){if(w!==null){if(r[w]!==void 0)return r[w];Et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let R=S;if(S===r.RED&&(U===r.FLOAT&&(R=r.R32F),U===r.HALF_FLOAT&&(R=r.R16F),U===r.UNSIGNED_BYTE&&(R=r.R8)),S===r.RED_INTEGER&&(U===r.UNSIGNED_BYTE&&(R=r.R8UI),U===r.UNSIGNED_SHORT&&(R=r.R16UI),U===r.UNSIGNED_INT&&(R=r.R32UI),U===r.BYTE&&(R=r.R8I),U===r.SHORT&&(R=r.R16I),U===r.INT&&(R=r.R32I)),S===r.RG&&(U===r.FLOAT&&(R=r.RG32F),U===r.HALF_FLOAT&&(R=r.RG16F),U===r.UNSIGNED_BYTE&&(R=r.RG8)),S===r.RG_INTEGER&&(U===r.UNSIGNED_BYTE&&(R=r.RG8UI),U===r.UNSIGNED_SHORT&&(R=r.RG16UI),U===r.UNSIGNED_INT&&(R=r.RG32UI),U===r.BYTE&&(R=r.RG8I),U===r.SHORT&&(R=r.RG16I),U===r.INT&&(R=r.RG32I)),S===r.RGB_INTEGER&&(U===r.UNSIGNED_BYTE&&(R=r.RGB8UI),U===r.UNSIGNED_SHORT&&(R=r.RGB16UI),U===r.UNSIGNED_INT&&(R=r.RGB32UI),U===r.BYTE&&(R=r.RGB8I),U===r.SHORT&&(R=r.RGB16I),U===r.INT&&(R=r.RGB32I)),S===r.RGBA_INTEGER&&(U===r.UNSIGNED_BYTE&&(R=r.RGBA8UI),U===r.UNSIGNED_SHORT&&(R=r.RGBA16UI),U===r.UNSIGNED_INT&&(R=r.RGBA32UI),U===r.BYTE&&(R=r.RGBA8I),U===r.SHORT&&(R=r.RGBA16I),U===r.INT&&(R=r.RGBA32I)),S===r.RGB&&(U===r.UNSIGNED_INT_5_9_9_9_REV&&(R=r.RGB9_E5),U===r.UNSIGNED_INT_10F_11F_11F_REV&&(R=r.R11F_G11F_B10F)),S===r.RGBA){let L=y?$r:qt.getTransfer(P);U===r.FLOAT&&(R=r.RGBA32F),U===r.HALF_FLOAT&&(R=r.RGBA16F),U===r.UNSIGNED_BYTE&&(R=L===Jt?r.SRGB8_ALPHA8:r.RGBA8),U===r.UNSIGNED_SHORT_4_4_4_4&&(R=r.RGBA4),U===r.UNSIGNED_SHORT_5_5_5_1&&(R=r.RGB5_A1)}return R!==r.R16F&&R!==r.R32F&&R!==r.RG16F&&R!==r.RG32F&&R!==r.RGBA16F&&R!==r.RGBA32F||t.get("EXT_color_buffer_float"),R}function M(w,S){let U;return w?S===null||S===Ki||S===Ar?U=r.DEPTH24_STENCIL8:S===hi?U=r.DEPTH32F_STENCIL8:S===Er&&(U=r.DEPTH24_STENCIL8,Et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ki||S===Ar?U=r.DEPTH_COMPONENT24:S===hi?U=r.DEPTH_COMPONENT32F:S===Er&&(U=r.DEPTH_COMPONENT16),U}function b(w,S){return f(w)===!0||w.isFramebufferTexture&&w.minFilter!==si&&w.minFilter!==Fe?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function T(w){let S=w.target;S.removeEventListener("dispose",T),(function(U){let P=i.get(U);if(P.__webglInit===void 0)return;let y=U.source,R=d.get(y);if(R){let L=R[P.__cacheKey];L.usedTimes--,L.usedTimes===0&&F(U),Object.keys(R).length===0&&d.delete(y)}i.remove(U)})(S),S.isVideoTexture&&c.delete(S)}function I(w){let S=w.target;S.removeEventListener("dispose",I),(function(U){let P=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let R=0;R<6;R++){if(Array.isArray(P.__webglFramebuffer[R]))for(let L=0;L<P.__webglFramebuffer[R].length;L++)r.deleteFramebuffer(P.__webglFramebuffer[R][L]);else r.deleteFramebuffer(P.__webglFramebuffer[R]);P.__webglDepthbuffer&&r.deleteRenderbuffer(P.__webglDepthbuffer[R])}else{if(Array.isArray(P.__webglFramebuffer))for(let R=0;R<P.__webglFramebuffer.length;R++)r.deleteFramebuffer(P.__webglFramebuffer[R]);else r.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&r.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&r.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let R=0;R<P.__webglColorRenderbuffer.length;R++)P.__webglColorRenderbuffer[R]&&r.deleteRenderbuffer(P.__webglColorRenderbuffer[R]);P.__webglDepthRenderbuffer&&r.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let y=U.textures;for(let R=0,L=y.length;R<L;R++){let N=i.get(y[R]);N.__webglTexture&&(r.deleteTexture(N.__webglTexture),a.memory.textures--),i.remove(y[R])}i.remove(U)})(S)}function F(w){let S=i.get(w);r.deleteTexture(S.__webglTexture);let U=w.source;delete d.get(U)[S.__cacheKey],a.memory.textures--}let C=0;function z(w,S){let U=i.get(w);if(w.isVideoTexture&&(function(P){let y=a.render.frame;c.get(P)!==y&&(c.set(P,y),P.update())})(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&U.__version!==w.version){let P=w.image;if(P===null)Et("WebGLRenderer: Texture marked for update but no image data found.");else{if(P.complete!==!1)return void W(U,w,S);Et("WebGLRenderer: Texture marked for update but image is incomplete")}}else w.isExternalTexture&&(U.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,U.__webglTexture,r.TEXTURE0+S)}let G={[ln]:r.REPEAT,[hn]:r.CLAMP_TO_EDGE,[ya]:r.MIRRORED_REPEAT},B={[si]:r.NEAREST,[Wu]:r.NEAREST_MIPMAP_NEAREST,[Rs]:r.NEAREST_MIPMAP_LINEAR,[Fe]:r.LINEAR,[po]:r.LINEAR_MIPMAP_NEAREST,[Un]:r.LINEAR_MIPMAP_LINEAR},V={[Zu]:r.NEVER,[td]:r.ALWAYS,[Ju]:r.LESS,[So]:r.LEQUAL,[Ku]:r.EQUAL,[To]:r.GEQUAL,[$u]:r.GREATER,[Qu]:r.NOTEQUAL};function O(w,S){if(S.type!==hi||t.has("OES_texture_float_linear")!==!1||S.magFilter!==Fe&&S.magFilter!==po&&S.magFilter!==Rs&&S.magFilter!==Un&&S.minFilter!==Fe&&S.minFilter!==po&&S.minFilter!==Rs&&S.minFilter!==Un||Et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(w,r.TEXTURE_WRAP_S,G[S.wrapS]),r.texParameteri(w,r.TEXTURE_WRAP_T,G[S.wrapT]),w!==r.TEXTURE_3D&&w!==r.TEXTURE_2D_ARRAY||r.texParameteri(w,r.TEXTURE_WRAP_R,G[S.wrapR]),r.texParameteri(w,r.TEXTURE_MAG_FILTER,B[S.magFilter]),r.texParameteri(w,r.TEXTURE_MIN_FILTER,B[S.minFilter]),S.compareFunction&&(r.texParameteri(w,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(w,r.TEXTURE_COMPARE_FUNC,V[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===si||S.minFilter!==Rs&&S.minFilter!==Un||S.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");r.texParameterf(w,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function j(w,S){let U=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",T));let P=S.source,y=d.get(P);y===void 0&&(y={},d.set(P,y));let R=(function(L){let N=[];return N.push(L.wrapS),N.push(L.wrapT),N.push(L.wrapR||0),N.push(L.magFilter),N.push(L.minFilter),N.push(L.anisotropy),N.push(L.internalFormat),N.push(L.format),N.push(L.type),N.push(L.generateMipmaps),N.push(L.premultiplyAlpha),N.push(L.flipY),N.push(L.unpackAlignment),N.push(L.colorSpace),N.join()})(S);if(R!==w.__cacheKey){y[R]===void 0&&(y[R]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,U=!0),y[R].usedTimes++;let L=y[w.__cacheKey];L!==void 0&&(y[w.__cacheKey].usedTimes--,L.usedTimes===0&&F(S)),w.__cacheKey=R,w.__webglTexture=y[R].texture}return U}function X(w,S,U){return Math.floor(Math.floor(w/U)/S)}function W(w,S,U){let P=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(P=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(P=r.TEXTURE_3D);let y=j(w,S),R=S.source;e.bindTexture(P,w.__webglTexture,r.TEXTURE0+U);let L=i.get(R);if(R.version!==L.__version||y===!0){e.activeTexture(r.TEXTURE0+U);let N=qt.getPrimaries(qt.workingColorSpace),Z=S.colorSpace===On?null:qt.getPrimaries(S.colorSpace),J=S.colorSpace===On||N===Z?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let H=x(S.image,!1,n.maxTextureSize);H=bt(S,H);let et=s.convert(S.format,S.colorSpace),$=s.convert(S.type),nt,it=_(S.internalFormat,et,$,S.colorSpace,S.isVideoTexture);O(P,S);let ht=S.mipmaps,At=S.isVideoTexture!==!0,Bt=L.__version===void 0||y===!0,jt=R.dataReady,Zt=b(S,H);if(S.isDepthTexture)it=M(S.format===Fn,S.type),Bt&&(At?e.texStorage2D(r.TEXTURE_2D,1,it,H.width,H.height):e.texImage2D(r.TEXTURE_2D,0,it,H.width,H.height,0,et,$,null));else if(S.isDataTexture)if(ht.length>0){At&&Bt&&e.texStorage2D(r.TEXTURE_2D,Zt,it,ht[0].width,ht[0].height);for(let xt=0,Rt=ht.length;xt<Rt;xt++)nt=ht[xt],At?jt&&e.texSubImage2D(r.TEXTURE_2D,xt,0,0,nt.width,nt.height,et,$,nt.data):e.texImage2D(r.TEXTURE_2D,xt,it,nt.width,nt.height,0,et,$,nt.data);S.generateMipmaps=!1}else At?(Bt&&e.texStorage2D(r.TEXTURE_2D,Zt,it,H.width,H.height),jt&&(function(xt,Rt,Qt,Se){let vt=xt.updateRanges;if(vt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,Rt.width,Rt.height,Qt,Se,Rt.data);else{vt.sort((ke,Te)=>ke.start-Te.start);let Ut=0;for(let ke=1;ke<vt.length;ke++){let Te=vt[Ut],he=vt[ke],ii=Te.start+Te.count,Ui=X(he.start,Rt.width,4),D=X(Te.start,Rt.width,4);he.start<=ii+1&&Ui===D&&X(he.start+he.count-1,Rt.width,4)===Ui?Te.count=Math.max(Te.count,he.start+he.count-Te.start):(++Ut,vt[Ut]=he)}vt.length=Ut+1;let Gt=r.getParameter(r.UNPACK_ROW_LENGTH),Le=r.getParameter(r.UNPACK_SKIP_PIXELS),vn=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,Rt.width);for(let ke=0,Te=vt.length;ke<Te;ke++){let he=vt[ke],ii=Math.floor(he.start/4),Ui=Math.ceil(he.count/4),D=ii%Rt.width,zr=Math.floor(ii/Rt.width),Vs=Ui;r.pixelStorei(r.UNPACK_SKIP_PIXELS,D),r.pixelStorei(r.UNPACK_SKIP_ROWS,zr),e.texSubImage2D(r.TEXTURE_2D,0,D,zr,Vs,1,Qt,Se,Rt.data)}xt.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Gt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Le),r.pixelStorei(r.UNPACK_SKIP_ROWS,vn)}})(S,H,et,$)):e.texImage2D(r.TEXTURE_2D,0,it,H.width,H.height,0,et,$,H.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){At&&Bt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Zt,it,ht[0].width,ht[0].height,H.depth);for(let xt=0,Rt=ht.length;xt<Rt;xt++)if(nt=ht[xt],S.format!==_i)if(et!==null)if(At){if(jt)if(S.layerUpdates.size>0){let Qt=Gh(nt.width,nt.height,S.format,S.type);for(let Se of S.layerUpdates){let vt=nt.data.subarray(Se*Qt/nt.data.BYTES_PER_ELEMENT,(Se+1)*Qt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,xt,0,0,Se,nt.width,nt.height,1,et,vt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,xt,0,0,0,nt.width,nt.height,H.depth,et,nt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,xt,it,nt.width,nt.height,H.depth,0,nt.data,0,0);else Et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?jt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,xt,0,0,0,nt.width,nt.height,H.depth,et,$,nt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,xt,it,nt.width,nt.height,H.depth,0,et,$,nt.data)}else{At&&Bt&&e.texStorage2D(r.TEXTURE_2D,Zt,it,ht[0].width,ht[0].height);for(let xt=0,Rt=ht.length;xt<Rt;xt++)nt=ht[xt],S.format!==_i?et!==null?At?jt&&e.compressedTexSubImage2D(r.TEXTURE_2D,xt,0,0,nt.width,nt.height,et,nt.data):e.compressedTexImage2D(r.TEXTURE_2D,xt,it,nt.width,nt.height,0,nt.data):Et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?jt&&e.texSubImage2D(r.TEXTURE_2D,xt,0,0,nt.width,nt.height,et,$,nt.data):e.texImage2D(r.TEXTURE_2D,xt,it,nt.width,nt.height,0,et,$,nt.data)}else if(S.isDataArrayTexture)if(At){if(Bt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Zt,it,H.width,H.height,H.depth),jt)if(S.layerUpdates.size>0){let xt=Gh(H.width,H.height,S.format,S.type);for(let Rt of S.layerUpdates){let Qt=H.data.subarray(Rt*xt/H.data.BYTES_PER_ELEMENT,(Rt+1)*xt/H.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Rt,H.width,H.height,1,et,$,Qt)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,et,$,H.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,it,H.width,H.height,H.depth,0,et,$,H.data);else if(S.isData3DTexture)At?(Bt&&e.texStorage3D(r.TEXTURE_3D,Zt,it,H.width,H.height,H.depth),jt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,et,$,H.data)):e.texImage3D(r.TEXTURE_3D,0,it,H.width,H.height,H.depth,0,et,$,H.data);else if(S.isFramebufferTexture){if(Bt)if(At)e.texStorage2D(r.TEXTURE_2D,Zt,it,H.width,H.height);else{let xt=H.width,Rt=H.height;for(let Qt=0;Qt<Zt;Qt++)e.texImage2D(r.TEXTURE_2D,Qt,it,xt,Rt,0,et,$,null),xt>>=1,Rt>>=1}}else if(ht.length>0){if(At&&Bt){let xt=Nt(ht[0]);e.texStorage2D(r.TEXTURE_2D,Zt,it,xt.width,xt.height)}for(let xt=0,Rt=ht.length;xt<Rt;xt++)nt=ht[xt],At?jt&&e.texSubImage2D(r.TEXTURE_2D,xt,0,0,et,$,nt):e.texImage2D(r.TEXTURE_2D,xt,it,et,$,nt);S.generateMipmaps=!1}else if(At){if(Bt){let xt=Nt(H);e.texStorage2D(r.TEXTURE_2D,Zt,it,xt.width,xt.height)}jt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,et,$,H)}else e.texImage2D(r.TEXTURE_2D,0,it,et,$,H);f(S)&&g(P),L.__version=R.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function at(w,S,U,P,y,R){let L=s.convert(U.format,U.colorSpace),N=s.convert(U.type),Z=_(U.internalFormat,L,N,U.colorSpace),J=i.get(S),H=i.get(U);if(H.__renderTarget=S,!J.__hasExternalTextures){let et=Math.max(1,S.width>>R),$=Math.max(1,S.height>>R);y===r.TEXTURE_3D||y===r.TEXTURE_2D_ARRAY?e.texImage3D(y,R,Z,et,$,S.depth,0,L,N,null):e.texImage2D(y,R,Z,et,$,0,L,N,null)}e.bindFramebuffer(r.FRAMEBUFFER,w),ct(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,P,y,H.__webglTexture,0,st(S)):(y===r.TEXTURE_2D||y>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&y<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,P,y,H.__webglTexture,R),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ft(w,S,U){if(r.bindRenderbuffer(r.RENDERBUFFER,w),S.depthBuffer){let P=S.depthTexture,y=P&&P.isDepthTexture?P.type:null,R=M(S.stencilBuffer,y),L=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ct(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,st(S),R,S.width,S.height):U?r.renderbufferStorageMultisample(r.RENDERBUFFER,st(S),R,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,R,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,L,r.RENDERBUFFER,w)}else{let P=S.textures;for(let y=0;y<P.length;y++){let R=P[y],L=s.convert(R.format,R.colorSpace),N=s.convert(R.type),Z=_(R.internalFormat,L,N,R.colorSpace);ct(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,st(S),Z,S.width,S.height):U?r.renderbufferStorageMultisample(r.RENDERBUFFER,st(S),Z,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,Z,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function dt(w,S,U){let P=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,w),!S.depthTexture||!S.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let y=i.get(S.depthTexture);if(y.__renderTarget=S,y.__webglTexture&&S.depthTexture.image.width===S.width&&S.depthTexture.image.height===S.height||(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),P){if(y.__webglInit===void 0&&(y.__webglInit=!0,S.depthTexture.addEventListener("dispose",T)),y.__webglTexture===void 0){y.__webglTexture=r.createTexture(),e.bindTexture(r.TEXTURE_CUBE_MAP,y.__webglTexture),O(r.TEXTURE_CUBE_MAP,S.depthTexture);let J=s.convert(S.depthTexture.format),H=s.convert(S.depthTexture.type),et;S.depthTexture.format===mn?et=r.DEPTH_COMPONENT24:S.depthTexture.format===Fn&&(et=r.DEPTH24_STENCIL8);for(let $=0;$<6;$++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,et,S.width,S.height,0,J,H,null)}}else z(S.depthTexture,0);let R=y.__webglTexture,L=st(S),N=P?r.TEXTURE_CUBE_MAP_POSITIVE_X+U:r.TEXTURE_2D,Z=S.depthTexture.format===Fn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(S.depthTexture.format===mn)ct(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Z,N,R,0,L):r.framebufferTexture2D(r.FRAMEBUFFER,Z,N,R,0);else{if(S.depthTexture.format!==Fn)throw new Error("Unknown depthTexture format");ct(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Z,N,R,0,L):r.framebufferTexture2D(r.FRAMEBUFFER,Z,N,R,0)}}function lt(w){let S=i.get(w),U=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let P=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),P){let y=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,P.removeEventListener("dispose",y)};P.addEventListener("dispose",y),S.__depthDisposeCallback=y}S.__boundDepthTexture=P}if(w.depthTexture&&!S.__autoAllocateDepthBuffer)if(U)for(let P=0;P<6;P++)dt(S.__webglFramebuffer[P],w,P);else{let P=w.texture.mipmaps;P&&P.length>0?dt(S.__webglFramebuffer[0],w,0):dt(S.__webglFramebuffer,w,0)}else if(U){S.__webglDepthbuffer=[];for(let P=0;P<6;P++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[P]),S.__webglDepthbuffer[P]===void 0)S.__webglDepthbuffer[P]=r.createRenderbuffer(),ft(S.__webglDepthbuffer[P],w,!1);else{let y=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,R=S.__webglDepthbuffer[P];r.bindRenderbuffer(r.RENDERBUFFER,R),r.framebufferRenderbuffer(r.FRAMEBUFFER,y,r.RENDERBUFFER,R)}}else{let P=w.texture.mipmaps;if(P&&P.length>0?e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),ft(S.__webglDepthbuffer,w,!1);else{let y=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,R=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,R),r.framebufferRenderbuffer(r.FRAMEBUFFER,y,r.RENDERBUFFER,R)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}let Mt=[],Q=[];function st(w){return Math.min(n.maxSamples,w.samples)}function ct(w){let S=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function bt(w,S){let U=w.colorSpace,P=w.format,y=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||U!==An&&U!==On&&(qt.getTransfer(U)===Jt?P===_i&&y===ei||Et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):wt("WebGLTextures: Unsupported texture color space:",U)),S}function Nt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(h.width=w.naturalWidth||w.width,h.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(h.width=w.displayWidth,h.height=w.displayHeight):(h.width=w.width,h.height=w.height),h}this.allocateTextureUnit=function(){let w=C;return w>=n.maxTextures&&Et("WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+n.maxTextures),C+=1,w},this.resetTextureUnits=function(){C=0},this.setTexture2D=z,this.setTexture2DArray=function(w,S){let U=i.get(w);w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version?W(U,w,S):(w.isExternalTexture&&(U.__webglTexture=w.sourceTexture?w.sourceTexture:null),e.bindTexture(r.TEXTURE_2D_ARRAY,U.__webglTexture,r.TEXTURE0+S))},this.setTexture3D=function(w,S){let U=i.get(w);w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version?W(U,w,S):e.bindTexture(r.TEXTURE_3D,U.__webglTexture,r.TEXTURE0+S)},this.setTextureCube=function(w,S){let U=i.get(w);w.isCubeDepthTexture!==!0&&w.version>0&&U.__version!==w.version?(function(P,y,R){if(y.image.length!==6)return;let L=j(P,y),N=y.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+R);let Z=i.get(N);if(N.version!==Z.__version||L===!0){e.activeTexture(r.TEXTURE0+R);let J=qt.getPrimaries(qt.workingColorSpace),H=y.colorSpace===On?null:qt.getPrimaries(y.colorSpace),et=y.colorSpace===On||J===H?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let $=y.isCompressedTexture||y.image[0].isCompressedTexture,nt=y.image[0]&&y.image[0].isDataTexture,it=[];for(let vt=0;vt<6;vt++)it[vt]=$||nt?nt?y.image[vt].image:y.image[vt]:x(y.image[vt],!0,n.maxCubemapSize),it[vt]=bt(y,it[vt]);let ht=it[0],At=s.convert(y.format,y.colorSpace),Bt=s.convert(y.type),jt=_(y.internalFormat,At,Bt,y.colorSpace),Zt=y.isVideoTexture!==!0,xt=Z.__version===void 0||L===!0,Rt=N.dataReady,Qt,Se=b(y,ht);if(O(r.TEXTURE_CUBE_MAP,y),$){Zt&&xt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Se,jt,ht.width,ht.height);for(let vt=0;vt<6;vt++){Qt=it[vt].mipmaps;for(let Ut=0;Ut<Qt.length;Ut++){let Gt=Qt[Ut];y.format!==_i?At!==null?Zt?Rt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ut,0,0,Gt.width,Gt.height,At,Gt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ut,jt,Gt.width,Gt.height,0,Gt.data):Et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?Rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ut,0,0,Gt.width,Gt.height,At,Bt,Gt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ut,jt,Gt.width,Gt.height,0,At,Bt,Gt.data)}}}else{if(Qt=y.mipmaps,Zt&&xt){Qt.length>0&&Se++;let vt=Nt(it[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Se,jt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(nt){Zt?Rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,it[vt].width,it[vt].height,At,Bt,it[vt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,jt,it[vt].width,it[vt].height,0,At,Bt,it[vt].data);for(let Ut=0;Ut<Qt.length;Ut++){let Gt=Qt[Ut].image[vt].image;Zt?Rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ut+1,0,0,Gt.width,Gt.height,At,Bt,Gt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ut+1,jt,Gt.width,Gt.height,0,At,Bt,Gt.data)}}else{Zt?Rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,At,Bt,it[vt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,jt,At,Bt,it[vt]);for(let Ut=0;Ut<Qt.length;Ut++){let Gt=Qt[Ut];Zt?Rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ut+1,0,0,At,Bt,Gt.image[vt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ut+1,jt,At,Bt,Gt.image[vt])}}}f(y)&&g(r.TEXTURE_CUBE_MAP),Z.__version=N.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version})(U,w,S):e.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture,r.TEXTURE0+S)},this.rebindTextures=function(w,S,U){let P=i.get(w);S!==void 0&&at(P.__webglFramebuffer,w,w.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),U!==void 0&&lt(w)},this.setupRenderTarget=function(w){let S=w.texture,U=i.get(w),P=i.get(S);w.addEventListener("dispose",I);let y=w.textures,R=w.isWebGLCubeRenderTarget===!0,L=y.length>1;if(L||(P.__webglTexture===void 0&&(P.__webglTexture=r.createTexture()),P.__version=S.version,a.memory.textures++),R){U.__webglFramebuffer=[];for(let N=0;N<6;N++)if(S.mipmaps&&S.mipmaps.length>0){U.__webglFramebuffer[N]=[];for(let Z=0;Z<S.mipmaps.length;Z++)U.__webglFramebuffer[N][Z]=r.createFramebuffer()}else U.__webglFramebuffer[N]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){U.__webglFramebuffer=[];for(let N=0;N<S.mipmaps.length;N++)U.__webglFramebuffer[N]=r.createFramebuffer()}else U.__webglFramebuffer=r.createFramebuffer();if(L)for(let N=0,Z=y.length;N<Z;N++){let J=i.get(y[N]);J.__webglTexture===void 0&&(J.__webglTexture=r.createTexture(),a.memory.textures++)}if(w.samples>0&&ct(w)===!1){U.__webglMultisampledFramebuffer=r.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let N=0;N<y.length;N++){let Z=y[N];U.__webglColorRenderbuffer[N]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,U.__webglColorRenderbuffer[N]);let J=s.convert(Z.format,Z.colorSpace),H=s.convert(Z.type),et=_(Z.internalFormat,J,H,Z.colorSpace,w.isXRRenderTarget===!0),$=st(w);r.renderbufferStorageMultisample(r.RENDERBUFFER,$,et,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+N,r.RENDERBUFFER,U.__webglColorRenderbuffer[N])}r.bindRenderbuffer(r.RENDERBUFFER,null),w.depthBuffer&&(U.__webglDepthRenderbuffer=r.createRenderbuffer(),ft(U.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(R){e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture),O(r.TEXTURE_CUBE_MAP,S);for(let N=0;N<6;N++)if(S.mipmaps&&S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)at(U.__webglFramebuffer[N][Z],w,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+N,Z);else at(U.__webglFramebuffer[N],w,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);f(S)&&g(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(L){for(let N=0,Z=y.length;N<Z;N++){let J=y[N],H=i.get(J),et=r.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(et=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(et,H.__webglTexture),O(et,J),at(U.__webglFramebuffer,w,J,r.COLOR_ATTACHMENT0+N,et,0),f(J)&&g(et)}e.unbindTexture()}else{let N=r.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(N=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(N,P.__webglTexture),O(N,S),S.mipmaps&&S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)at(U.__webglFramebuffer[Z],w,S,r.COLOR_ATTACHMENT0,N,Z);else at(U.__webglFramebuffer,w,S,r.COLOR_ATTACHMENT0,N,0);f(S)&&g(N),e.unbindTexture()}w.depthBuffer&&lt(w)},this.updateRenderTargetMipmap=function(w){let S=w.textures;for(let U=0,P=S.length;U<P;U++){let y=S[U];if(f(y)){let R=v(w),L=i.get(y).__webglTexture;e.bindTexture(R,L),g(R),e.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(w.samples>0){if(ct(w)===!1){let S=w.textures,U=w.width,P=w.height,y=r.COLOR_BUFFER_BIT,R=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,L=i.get(w),N=S.length>1;if(N)for(let J=0;J<S.length;J++)e.bindFramebuffer(r.FRAMEBUFFER,L.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,L.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,L.__webglMultisampledFramebuffer);let Z=w.texture.mipmaps;Z&&Z.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,L.__webglFramebuffer);for(let J=0;J<S.length;J++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(y|=r.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(y|=r.STENCIL_BUFFER_BIT)),N){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,L.__webglColorRenderbuffer[J]);let H=i.get(S[J]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,H,0)}r.blitFramebuffer(0,0,U,P,0,0,U,P,y,r.NEAREST),l===!0&&(Mt.length=0,Q.length=0,Mt.push(r.COLOR_ATTACHMENT0+J),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Mt.push(R),Q.push(R),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Q)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Mt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),N)for(let J=0;J<S.length;J++){e.bindFramebuffer(r.FRAMEBUFFER,L.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,L.__webglColorRenderbuffer[J]);let H=i.get(S[J]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,L.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.TEXTURE_2D,H,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,L.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let S=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}},this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=ct,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Zm(r,t){return{convert:function(e,i=On){let n,s=qt.getTransfer(i);if(e===ei)return r.UNSIGNED_BYTE;if(e===mo)return r.UNSIGNED_SHORT_4_4_4_4;if(e===go)return r.UNSIGNED_SHORT_5_5_5_1;if(e===Ql)return r.UNSIGNED_INT_5_9_9_9_REV;if(e===th)return r.UNSIGNED_INT_10F_11F_11F_REV;if(e===Kl)return r.BYTE;if(e===$l)return r.SHORT;if(e===Er)return r.UNSIGNED_SHORT;if(e===fo)return r.INT;if(e===Ki)return r.UNSIGNED_INT;if(e===hi)return r.FLOAT;if(e===Ci)return r.HALF_FLOAT;if(e===Xu)return r.ALPHA;if(e===ju)return r.RGB;if(e===_i)return r.RGBA;if(e===mn)return r.DEPTH_COMPONENT;if(e===Fn)return r.DEPTH_STENCIL;if(e===xo)return r.RED;if(e===vo)return r.RED_INTEGER;if(e===Rr)return r.RG;if(e===eh)return r.RG_INTEGER;if(e===ih)return r.RGBA_INTEGER;if(e===_o||e===yo||e===Mo||e===bo)if(s===Jt){if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(e===_o)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===yo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===Mo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===bo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=t.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(e===_o)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===yo)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===Mo)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===bo)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(e===nh||e===rh||e===sh||e===ah){if(n=t.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(e===nh)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===rh)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===sh)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===ah)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(e===oh||e===lh||e===hh||e===ch||e===uh||e===dh||e===ph){if(n=t.get("WEBGL_compressed_texture_etc"),n===null)return null;if(e===oh||e===lh)return s===Jt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(e===hh)return s===Jt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(e===ch)return n.COMPRESSED_R11_EAC;if(e===uh)return n.COMPRESSED_SIGNED_R11_EAC;if(e===dh)return n.COMPRESSED_RG11_EAC;if(e===ph)return n.COMPRESSED_SIGNED_RG11_EAC}if(e===fh||e===mh||e===gh||e===xh||e===vh||e===_h||e===yh||e===Mh||e===bh||e===Sh||e===Th||e===wh||e===Eh||e===Ah){if(n=t.get("WEBGL_compressed_texture_astc"),n===null)return null;if(e===fh)return s===Jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===mh)return s===Jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===gh)return s===Jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===xh)return s===Jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===vh)return s===Jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===_h)return s===Jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===yh)return s===Jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===Mh)return s===Jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===bh)return s===Jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===Sh)return s===Jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===Th)return s===Jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===wh)return s===Jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===Eh)return s===Jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===Ah)return s===Jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(e===Rh||e===Ch||e===Ih){if(n=t.get("EXT_texture_compression_bptc"),n===null)return null;if(e===Rh)return s===Jt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===Ch)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===Ih)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(e===Ph||e===Lh||e===Dh||e===Nh){if(n=t.get("EXT_texture_compression_rgtc"),n===null)return null;if(e===Ph)return n.COMPRESSED_RED_RGTC1_EXT;if(e===Lh)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===Dh)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===Nh)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return e===Ar?r.UNSIGNED_INT_24_8:r[e]!==void 0?r[e]:null}}}var ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new us(t.texture);t.depthNear===e.depthNear&&t.depthFar===e.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ve({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Tt(new Kt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ic=class extends Xi{constructor(t,e){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,d=null,p=null,m=null,x=typeof XRWebGLBinding<"u",f=new ec,g={},v=e.getContextAttributes(),_=null,M=null,b=[],T=[],I=new rt,F=null,C=new Ie;C.viewport=new se;let z=new Ie;z.viewport=new se;let G=[C,z],B=new io,V=null,O=null;function j(Q){let st=T.indexOf(Q.inputSource);if(st===-1)return;let ct=b[st];ct!==void 0&&(ct.update(Q.inputSource,Q.frame,h||a),ct.dispatchEvent({type:Q.type,data:Q.inputSource}))}function X(){n.removeEventListener("select",j),n.removeEventListener("selectstart",j),n.removeEventListener("selectend",j),n.removeEventListener("squeeze",j),n.removeEventListener("squeezestart",j),n.removeEventListener("squeezeend",j),n.removeEventListener("end",X),n.removeEventListener("inputsourceschange",W);for(let Q=0;Q<b.length;Q++){let st=T[Q];st!==null&&(T[Q]=null,b[Q].disconnect(st))}V=null,O=null,f.reset();for(let Q in g)delete g[Q];t.setRenderTarget(_),p=null,d=null,u=null,n=null,M=null,Mt.stop(),i.isPresenting=!1,t.setPixelRatio(F),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}function W(Q){for(let st=0;st<Q.removed.length;st++){let ct=Q.removed[st],bt=T.indexOf(ct);bt>=0&&(T[bt]=null,b[bt].disconnect(ct))}for(let st=0;st<Q.added.length;st++){let ct=Q.added[st],bt=T.indexOf(ct);if(bt===-1){for(let w=0;w<b.length;w++){if(w>=T.length){T.push(ct),bt=w;break}if(T[w]===null){T[w]=ct,bt=w;break}}if(bt===-1)break}let Nt=b[bt];Nt&&Nt.connect(ct)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let st=b[Q];return st===void 0&&(st=new ur,b[Q]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Q){let st=b[Q];return st===void 0&&(st=new ur,b[Q]=st),st.getGripSpace()},this.getHand=function(Q){let st=b[Q];return st===void 0&&(st=new ur,b[Q]=st),st.getHandSpace()},this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&Et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&Et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Q){h=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(Q){if(n=Q,n!==null){if(_=t.getRenderTarget(),n.addEventListener("select",j),n.addEventListener("selectstart",j),n.addEventListener("selectend",j),n.addEventListener("squeeze",j),n.addEventListener("squeezestart",j),n.addEventListener("squeezeend",j),n.addEventListener("end",X),n.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await e.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,ct=null,bt=null;v.depth&&(bt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=v.stencil?Fn:mn,ct=v.stencil?Ar:Ki);let Nt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Nt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Qe(d.textureWidth,d.textureHeight,{format:_i,type:ei,depthTexture:new un(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let st={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,e,st),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Qe(p.framebufferWidth,p.framebufferHeight,{format:_i,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await n.requestReferenceSpace(o),Mt.setContext(n),Mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};let at=new A,ft=new A;function dt(Q,st){st===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(st.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(n===null)return;let st=Q.near,ct=Q.far;f.texture!==null&&(f.depthNear>0&&(st=f.depthNear),f.depthFar>0&&(ct=f.depthFar)),B.near=z.near=C.near=st,B.far=z.far=C.far=ct,V===B.near&&O===B.far||(n.updateRenderState({depthNear:B.near,depthFar:B.far}),V=B.near,O=B.far),B.layers.mask=6|Q.layers.mask,C.layers.mask=3&B.layers.mask,z.layers.mask=5&B.layers.mask;let bt=Q.parent,Nt=B.cameras;dt(B,bt);for(let w=0;w<Nt.length;w++)dt(Nt[w],bt);Nt.length===2?(function(w,S,U){at.setFromMatrixPosition(S.matrixWorld),ft.setFromMatrixPosition(U.matrixWorld);let P=at.distanceTo(ft),y=S.projectionMatrix.elements,R=U.projectionMatrix.elements,L=y[14]/(y[10]-1),N=y[14]/(y[10]+1),Z=(y[9]+1)/y[5],J=(y[9]-1)/y[5],H=(y[8]-1)/y[0],et=(R[8]+1)/R[0],$=L*H,nt=L*et,it=P/(-H+et),ht=it*-H;if(S.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(ht),w.translateZ(it),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),y[10]===-1)w.projectionMatrix.copy(S.projectionMatrix),w.projectionMatrixInverse.copy(S.projectionMatrixInverse);else{let At=L+it,Bt=N+it,jt=$-ht,Zt=nt+(P-ht),xt=Z*N/Bt*At,Rt=J*N/Bt*At;w.projectionMatrix.makePerspective(jt,Zt,xt,Rt,At,Bt),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}})(B,C,z):B.projectionMatrix.copy(C.projectionMatrix),(function(w,S,U){U===null?w.matrix.copy(S.matrixWorld):(w.matrix.copy(U.matrixWorld),w.matrix.invert(),w.matrix.multiply(S.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(S.projectionMatrix),w.projectionMatrixInverse.copy(S.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=2*es*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)})(Q,B,bt)},this.getCamera=function(){return B},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(B)},this.getCameraTexture=function(Q){return g[Q]};let lt=null,Mt=new Pd;Mt.setAnimationLoop(function(Q,st){if(c=st.getViewerPose(h||a),m=st,c!==null){let ct=c.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let bt=!1;ct.length!==B.cameras.length&&(B.cameras.length=0,bt=!0);for(let w=0;w<ct.length;w++){let S=ct[w],U=null;if(p!==null)U=p.getViewport(S);else{let y=u.getViewSubImage(d,S);U=y.viewport,w===0&&(t.setRenderTargetTextures(M,y.colorTexture,y.depthStencilTexture),t.setRenderTarget(M))}let P=G[w];P===void 0&&(P=new Ie,P.layers.enable(w),P.viewport=new se,G[w]=P),P.matrix.fromArray(S.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(S.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(U.x,U.y,U.width,U.height),w===0&&(B.matrix.copy(P.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),bt===!0&&B.cameras.push(P)}let Nt=n.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let w=u.getDepthInformation(ct[0]);w&&w.isValid&&w.texture&&f.init(w,n.renderState)}if(Nt&&Nt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let w=0;w<ct.length;w++){let S=ct[w].camera;if(S){let U=g[S];U||(U=new us,g[S]=U);let P=u.getCameraImage(S);U.sourceTexture=P}}}}for(let ct=0;ct<b.length;ct++){let bt=T[ct],Nt=b[ct];bt!==null&&Nt!==void 0&&Nt.update(bt,st,h||a)}lt&&lt(Q,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),m=null}),this.setAnimationLoop=function(Q){lt=Q},this.dispose=function(){}}},kn=new He,Jm=new St;function Km(r,t){function e(n,s){n.matrixAutoUpdate===!0&&n.updateMatrix(),s.value.copy(n.matrix)}function i(n,s){n.opacity.value=s.opacity,s.color&&n.diffuse.value.copy(s.color),s.emissive&&n.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(n.map.value=s.map,e(s.map,n.mapTransform)),s.alphaMap&&(n.alphaMap.value=s.alphaMap,e(s.alphaMap,n.alphaMapTransform)),s.bumpMap&&(n.bumpMap.value=s.bumpMap,e(s.bumpMap,n.bumpMapTransform),n.bumpScale.value=s.bumpScale,s.side===We&&(n.bumpScale.value*=-1)),s.normalMap&&(n.normalMap.value=s.normalMap,e(s.normalMap,n.normalMapTransform),n.normalScale.value.copy(s.normalScale),s.side===We&&n.normalScale.value.negate()),s.displacementMap&&(n.displacementMap.value=s.displacementMap,e(s.displacementMap,n.displacementMapTransform),n.displacementScale.value=s.displacementScale,n.displacementBias.value=s.displacementBias),s.emissiveMap&&(n.emissiveMap.value=s.emissiveMap,e(s.emissiveMap,n.emissiveMapTransform)),s.specularMap&&(n.specularMap.value=s.specularMap,e(s.specularMap,n.specularMapTransform)),s.alphaTest>0&&(n.alphaTest.value=s.alphaTest);let a=t.get(s),o=a.envMap,l=a.envMapRotation;o&&(n.envMap.value=o,kn.copy(l),kn.x*=-1,kn.y*=-1,kn.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(kn.y*=-1,kn.z*=-1),n.envMapRotation.value.setFromMatrix4(Jm.makeRotationFromEuler(kn)),n.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=s.reflectivity,n.ior.value=s.ior,n.refractionRatio.value=s.refractionRatio),s.lightMap&&(n.lightMap.value=s.lightMap,n.lightMapIntensity.value=s.lightMapIntensity,e(s.lightMap,n.lightMapTransform)),s.aoMap&&(n.aoMap.value=s.aoMap,n.aoMapIntensity.value=s.aoMapIntensity,e(s.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,s){s.color.getRGB(n.fogColor.value,Bh(r)),s.isFog?(n.fogNear.value=s.near,n.fogFar.value=s.far):s.isFogExp2&&(n.fogDensity.value=s.density)},refreshMaterialUniforms:function(n,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(n,s):s.isMeshToonMaterial?(i(n,s),(function(h,c){c.gradientMap&&(h.gradientMap.value=c.gradientMap)})(n,s)):s.isMeshPhongMaterial?(i(n,s),(function(h,c){h.specular.value.copy(c.specular),h.shininess.value=Math.max(c.shininess,1e-4)})(n,s)):s.isMeshStandardMaterial?(i(n,s),(function(h,c){h.metalness.value=c.metalness,c.metalnessMap&&(h.metalnessMap.value=c.metalnessMap,e(c.metalnessMap,h.metalnessMapTransform)),h.roughness.value=c.roughness,c.roughnessMap&&(h.roughnessMap.value=c.roughnessMap,e(c.roughnessMap,h.roughnessMapTransform)),c.envMap&&(h.envMapIntensity.value=c.envMapIntensity)})(n,s),s.isMeshPhysicalMaterial&&(function(h,c,u){h.ior.value=c.ior,c.sheen>0&&(h.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),h.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(h.sheenColorMap.value=c.sheenColorMap,e(c.sheenColorMap,h.sheenColorMapTransform)),c.sheenRoughnessMap&&(h.sheenRoughnessMap.value=c.sheenRoughnessMap,e(c.sheenRoughnessMap,h.sheenRoughnessMapTransform))),c.clearcoat>0&&(h.clearcoat.value=c.clearcoat,h.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(h.clearcoatMap.value=c.clearcoatMap,e(c.clearcoatMap,h.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,e(c.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(h.clearcoatNormalMap.value=c.clearcoatNormalMap,e(c.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===We&&h.clearcoatNormalScale.value.negate())),c.dispersion>0&&(h.dispersion.value=c.dispersion),c.iridescence>0&&(h.iridescence.value=c.iridescence,h.iridescenceIOR.value=c.iridescenceIOR,h.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(h.iridescenceMap.value=c.iridescenceMap,e(c.iridescenceMap,h.iridescenceMapTransform)),c.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=c.iridescenceThicknessMap,e(c.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),c.transmission>0&&(h.transmission.value=c.transmission,h.transmissionSamplerMap.value=u.texture,h.transmissionSamplerSize.value.set(u.width,u.height),c.transmissionMap&&(h.transmissionMap.value=c.transmissionMap,e(c.transmissionMap,h.transmissionMapTransform)),h.thickness.value=c.thickness,c.thicknessMap&&(h.thicknessMap.value=c.thicknessMap,e(c.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=c.attenuationDistance,h.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(h.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(h.anisotropyMap.value=c.anisotropyMap,e(c.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=c.specularIntensity,h.specularColor.value.copy(c.specularColor),c.specularColorMap&&(h.specularColorMap.value=c.specularColorMap,e(c.specularColorMap,h.specularColorMapTransform)),c.specularIntensityMap&&(h.specularIntensityMap.value=c.specularIntensityMap,e(c.specularIntensityMap,h.specularIntensityMapTransform))})(n,s,l)):s.isMeshMatcapMaterial?(i(n,s),(function(h,c){c.matcap&&(h.matcap.value=c.matcap)})(n,s)):s.isMeshDepthMaterial?i(n,s):s.isMeshDistanceMaterial?(i(n,s),(function(h,c){let u=t.get(c).light;h.referencePosition.value.setFromMatrixPosition(u.matrixWorld),h.nearDistance.value=u.shadow.camera.near,h.farDistance.value=u.shadow.camera.far})(n,s)):s.isMeshNormalMaterial?i(n,s):s.isLineBasicMaterial?((function(h,c){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,c.map&&(h.map.value=c.map,e(c.map,h.mapTransform))})(n,s),s.isLineDashedMaterial&&(function(h,c){h.dashSize.value=c.dashSize,h.totalSize.value=c.dashSize+c.gapSize,h.scale.value=c.scale})(n,s)):s.isPointsMaterial?(function(h,c,u,d){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,h.size.value=c.size*u,h.scale.value=.5*d,c.map&&(h.map.value=c.map,e(c.map,h.uvTransform)),c.alphaMap&&(h.alphaMap.value=c.alphaMap,e(c.alphaMap,h.alphaMapTransform)),c.alphaTest>0&&(h.alphaTest.value=c.alphaTest)})(n,s,a,o):s.isSpriteMaterial?(function(h,c){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,h.rotation.value=c.rotation,c.map&&(h.map.value=c.map,e(c.map,h.mapTransform)),c.alphaMap&&(h.alphaMap.value=c.alphaMap,e(c.alphaMap,h.alphaMapTransform)),c.alphaTest>0&&(h.alphaTest.value=c.alphaTest)})(n,s):s.isShadowMaterial?(n.color.value.copy(s.color),n.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function $m(r,t,e,i){let n={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,m){let x=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof x=="number"||typeof x=="boolean"?x:x.clone(),!0;{let g=m[f];if(typeof x=="number"||typeof x=="boolean"){if(g!==x)return m[f]=x,!0}else if(g.equals(x)===!1)return g.copy(x),!0}return!1}function h(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?Et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Et("WebGLRenderer: Unsupported uniform value type.",u),d}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(n[d.id]),delete n[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=n[u.id];p===void 0&&((function(f){let g=f.uniforms,v=0,_=16;for(let b=0,T=g.length;b<T;b++){let I=Array.isArray(g[b])?g[b]:[g[b]];for(let F=0,C=I.length;F<C;F++){let z=I[F],G=Array.isArray(z.value)?z.value:[z.value];for(let B=0,V=G.length;B<V;B++){let O=h(G[B]),j=v%_,X=j%O.boundary,W=j+X;v+=X,W!==0&&_-W<O.storage&&(v+=_-W),z.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=O.storage}}}let M=v%_;M>0&&(v+=_-M),f.__size=v,f.__cache={}})(u),p=(function(f){let g=(function(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return wt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=g;let v=r.createBuffer(),_=f.__size,M=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,_,M),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,g,v),v})(u),n[u.id]=p,u.addEventListener("dispose",c));let m=d.program;i.updateUBOMapping(u,m);let x=t.render.frame;s[u.id]!==x&&((function(f){let g=n[f.id],v=f.uniforms,_=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,g);for(let M=0,b=v.length;M<b;M++){let T=Array.isArray(v[M])?v[M]:[v[M]];for(let I=0,F=T.length;I<F;I++){let C=T[I];if(l(C,M,I,_)===!0){let z=C.__offset,G=Array.isArray(C.value)?C.value:[C.value],B=0;for(let V=0;V<G.length;V++){let O=G[V],j=h(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,r.bufferSubData(r.UNIFORM_BUFFER,z+B,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,B),B+=j.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,z,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=x)},dispose:function(){for(let u in n)r.deleteBuffer(n[u]);a=[],n={},s={}}}}var Qm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null,Ro=class{constructor(t={}){let{canvas:e=ed(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=ei}=t,m;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=p,f=new Set([ih,eh,vo]),g=new Set([ei,Ki,Er,Ar,mo,go]),v=new Uint32Array(4),_=new Int32Array(4),M=null,b=null,T=[],I=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,z=!1;this._outputColorSpace=Ce;let G=0,B=0,V=null,O=-1,j=null,X=new se,W=new se,at=null,ft=new mt(0),dt=0,lt=e.width,Mt=e.height,Q=1,st=null,ct=null,bt=new se(0,0,lt,Mt),Nt=new se(0,0,lt,Mt),w=!1,S=new cn,U=!1,P=!1,y=new St,R=new A,L=new se,N={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Z=!1;function J(){return V===null?Q:1}let H,et,$,nt,it,ht,At,Bt,jt,Zt,xt,Rt,Qt,Se,vt,Ut,Gt,Le,vn,ke,Te,he,ii,Ui,D=i;function zr(E,k){return e.getContext(E,k)}try{let E={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"182"}`),e.addEventListener("webglcontextlost",Cc,!1),e.addEventListener("webglcontextrestored",Ic,!1),e.addEventListener("webglcontextcreationerror",Pc,!1),D===null){let k="webgl2";if(D=zr(k,E),D===null)throw zr(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw wt("WebGLRenderer: "+E.message),E}function Vs(){H=new wf(D),H.init(),he=new Zm(D,H),et=new yf(D,H,t,he),$=new qm(D,H),et.reversedDepthBuffer&&d&&$.buffers.depth.setReversed(!0),nt=new Rf(D),it=new Um,ht=new Ym(D,H,$,it,et,he,nt),At=new bf(C),Bt=new Tf(C),jt=new mf(D),ii=new vf(D,jt),Zt=new Ef(D,jt,nt,ii),xt=new If(D,Zt,jt,nt),vn=new Cf(D,et,ht),Ut=new Mf(it),Rt=new Nm(C,At,Bt,H,et,ii,Ut),Qt=new Km(C,it),Se=new Om,vt=new Hm(H),Le=new xf(C,At,Bt,$,xt,m,l),Gt=new Xm(C,xt,et),Ui=new $m(D,nt,et,$),ke=new _f(D,H,nt),Te=new Af(D,H,nt),nt.programs=Rt.programs,C.capabilities=et,C.extensions=H,C.properties=it,C.renderLists=Se,C.shadowMap=Gt,C.state=$,C.info=nt}Vs(),x!==ei&&(F=new Lf(x,e.width,e.height,n,s));let me=new ic(C,D);function Cc(E){E.preventDefault(),Oh("WebGLRenderer: Context Lost."),z=!0}function Ic(){Oh("WebGLRenderer: Context Restored."),z=!1;let E=nt.autoReset,k=Gt.enabled,Y=Gt.autoUpdate,tt=Gt.needsUpdate,q=Gt.type;Vs(),nt.autoReset=E,Gt.enabled=k,Gt.autoUpdate=Y,Gt.needsUpdate=tt,Gt.type=q}function Pc(E){wt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Lc(E){let k=E.target;k.removeEventListener("dispose",Lc),(function(Y){(function(tt){let q=it.get(tt).programs;q!==void 0&&(q.forEach(function(ot){Rt.releaseProgram(ot)}),tt.isShaderMaterial&&Rt.releaseShaderCache(tt))})(Y),it.remove(Y)})(k)}function Dc(E,k,Y){E.transparent===!0&&E.side===qe&&E.forceSinglePass===!1?(E.side=We,E.needsUpdate=!0,Xs(E,k,Y),E.side=Sr,E.needsUpdate=!0,Xs(E,k,Y),E.side=qe):Xs(E,k,Y)}this.xr=me,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=H.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=H.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(E){E!==void 0&&(Q=E,this.setSize(lt,Mt,!1))},this.getSize=function(E){return E.set(lt,Mt)},this.setSize=function(E,k,Y=!0){me.isPresenting?Et("WebGLRenderer: Can't change size while VR device is presenting."):(lt=E,Mt=k,e.width=Math.floor(E*Q),e.height=Math.floor(k*Q),Y===!0&&(e.style.width=E+"px",e.style.height=k+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,E,k))},this.getDrawingBufferSize=function(E){return E.set(lt*Q,Mt*Q).floor()},this.setDrawingBufferSize=function(E,k,Y){lt=E,Mt=k,Q=Y,e.width=Math.floor(E*Y),e.height=Math.floor(k*Y),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(x!==ei){if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(E||[])}else console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(E){return E.copy(X)},this.getViewport=function(E){return E.copy(bt)},this.setViewport=function(E,k,Y,tt){E.isVector4?bt.set(E.x,E.y,E.z,E.w):bt.set(E,k,Y,tt),$.viewport(X.copy(bt).multiplyScalar(Q).round())},this.getScissor=function(E){return E.copy(Nt)},this.setScissor=function(E,k,Y,tt){E.isVector4?Nt.set(E.x,E.y,E.z,E.w):Nt.set(E,k,Y,tt),$.scissor(W.copy(Nt).multiplyScalar(Q).round())},this.getScissorTest=function(){return w},this.setScissorTest=function(E){$.setScissorTest(w=E)},this.setOpaqueSort=function(E){st=E},this.setTransparentSort=function(E){ct=E},this.getClearColor=function(E){return E.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,Y=!0){let tt=0;if(E){let q=!1;if(V!==null){let ot=V.texture.format;q=f.has(ot)}if(q){let ot=V.texture.type,pt=g.has(ot),_t=Le.getClearColor(),yt=Le.getClearAlpha(),It=_t.r,Ft=_t.g,Ct=_t.b;pt?(v[0]=It,v[1]=Ft,v[2]=Ct,v[3]=yt,D.clearBufferuiv(D.COLOR,0,v)):(_[0]=It,_[1]=Ft,_[2]=Ct,_[3]=yt,D.clearBufferiv(D.COLOR,0,_))}else tt|=D.COLOR_BUFFER_BIT}k&&(tt|=D.DEPTH_BUFFER_BIT),Y&&(tt|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Cc,!1),e.removeEventListener("webglcontextrestored",Ic,!1),e.removeEventListener("webglcontextcreationerror",Pc,!1),Le.dispose(),Se.dispose(),vt.dispose(),it.dispose(),At.dispose(),Bt.dispose(),xt.dispose(),ii.dispose(),Ui.dispose(),Rt.dispose(),me.dispose(),me.removeEventListener("sessionstart",Nc),me.removeEventListener("sessionend",Uc),_n.stop()},this.renderBufferDirect=function(E,k,Y,tt,q,ot){k===null&&(k=N);let pt=q.isMesh&&q.matrixWorld.determinant()<0,_t=(function(Wt,ce,Re,kt,Lt){ce.isScene!==!0&&(ce=N),ht.resetTextureUnits();let ui=ce.fog,$o=kt.isMeshStandardMaterial?ce.environment:null,js=V===null?C.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:An,$i=(kt.isMeshStandardMaterial?Bt:At).get(kt.envMap||$o),Mi=kt.vertexColors===!0&&!!Re.attributes.color&&Re.attributes.color.itemSize===4,jn=!!Re.attributes.tangent&&(!!kt.normalMap||kt.anisotropy>0),Fi=!!Re.morphAttributes.position,Qo=!!Re.morphAttributes.normal,qn=!!Re.morphAttributes.color,Gc=vi;kt.toneMapped&&(V!==null&&V.isXRRenderTarget!==!0||(Gc=C.toneMapping));let Hc=Re.morphAttributes.position||Re.morphAttributes.normal||Re.morphAttributes.color,Cp=Hc!==void 0?Hc.length:0,Vt=it.get(kt),yn=b.state.lights;if(U===!0&&(P===!0||Wt!==j)){let ni=Wt===j&&kt.id===O;Ut.setState(kt,Wt,ni)}let di=!1;kt.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==yn.state.version||Vt.outputColorSpace!==js||Lt.isBatchedMesh&&Vt.batching===!1?di=!0:Lt.isBatchedMesh||Vt.batching!==!0?Lt.isBatchedMesh&&Vt.batchingColor===!0&&Lt.colorTexture===null||Lt.isBatchedMesh&&Vt.batchingColor===!1&&Lt.colorTexture!==null||Lt.isInstancedMesh&&Vt.instancing===!1?di=!0:Lt.isInstancedMesh||Vt.instancing!==!0?Lt.isSkinnedMesh&&Vt.skinning===!1?di=!0:Lt.isSkinnedMesh||Vt.skinning!==!0?Lt.isInstancedMesh&&Vt.instancingColor===!0&&Lt.instanceColor===null||Lt.isInstancedMesh&&Vt.instancingColor===!1&&Lt.instanceColor!==null||Lt.isInstancedMesh&&Vt.instancingMorph===!0&&Lt.morphTexture===null||Lt.isInstancedMesh&&Vt.instancingMorph===!1&&Lt.morphTexture!==null||Vt.envMap!==$i||kt.fog===!0&&Vt.fog!==ui?di=!0:Vt.numClippingPlanes===void 0||Vt.numClippingPlanes===Ut.numPlanes&&Vt.numIntersection===Ut.numIntersection?(Vt.vertexAlphas!==Mi||Vt.vertexTangents!==jn||Vt.morphTargets!==Fi||Vt.morphNormals!==Qo||Vt.morphColors!==qn||Vt.toneMapping!==Gc||Vt.morphTargetsCount!==Cp)&&(di=!0):di=!0:di=!0:di=!0:di=!0:(di=!0,Vt.__version=kt.version);let Mn=Vt.currentProgram;di===!0&&(Mn=Xs(kt,ce,Lt));let Vc=!1,kr=!1,tl=!1,ue=Mn.getUniforms(),bi=Vt.uniforms;if($.useProgram(Mn.program)&&(Vc=!0,kr=!0,tl=!0),kt.id!==O&&(O=kt.id,kr=!0),Vc||j!==Wt){$.buffers.depth.getReversed()&&Wt.reversedDepth!==!0&&(Wt._reversedDepth=!0,Wt.updateProjectionMatrix()),ue.setValue(D,"projectionMatrix",Wt.projectionMatrix),ue.setValue(D,"viewMatrix",Wt.matrixWorldInverse);let ni=ue.map.cameraPosition;ni!==void 0&&ni.setValue(D,R.setFromMatrixPosition(Wt.matrixWorld)),et.logarithmicDepthBuffer&&ue.setValue(D,"logDepthBufFC",2/(Math.log(Wt.far+1)/Math.LN2)),(kt.isMeshPhongMaterial||kt.isMeshToonMaterial||kt.isMeshLambertMaterial||kt.isMeshBasicMaterial||kt.isMeshStandardMaterial||kt.isShaderMaterial)&&ue.setValue(D,"isOrthographic",Wt.isOrthographicCamera===!0),j!==Wt&&(j=Wt,kr=!0,tl=!0)}if(Vt.needsLights&&(yn.state.directionalShadowMap.length>0&&ue.setValue(D,"directionalShadowMap",yn.state.directionalShadowMap,ht),yn.state.spotShadowMap.length>0&&ue.setValue(D,"spotShadowMap",yn.state.spotShadowMap,ht),yn.state.pointShadowMap.length>0&&ue.setValue(D,"pointShadowMap",yn.state.pointShadowMap,ht)),Lt.isSkinnedMesh){ue.setOptional(D,Lt,"bindMatrix"),ue.setOptional(D,Lt,"bindMatrixInverse");let ni=Lt.skeleton;ni&&(ni.boneTexture===null&&ni.computeBoneTexture(),ue.setValue(D,"boneTexture",ni.boneTexture,ht))}Lt.isBatchedMesh&&(ue.setOptional(D,Lt,"batchingTexture"),ue.setValue(D,"batchingTexture",Lt._matricesTexture,ht),ue.setOptional(D,Lt,"batchingIdTexture"),ue.setValue(D,"batchingIdTexture",Lt._indirectTexture,ht),ue.setOptional(D,Lt,"batchingColorTexture"),Lt._colorsTexture!==null&&ue.setValue(D,"batchingColorTexture",Lt._colorsTexture,ht));let el=Re.morphAttributes;el.position===void 0&&el.normal===void 0&&el.color===void 0||vn.update(Lt,Re,Mn),(kr||Vt.receiveShadow!==Lt.receiveShadow)&&(Vt.receiveShadow=Lt.receiveShadow,ue.setValue(D,"receiveShadow",Lt.receiveShadow)),kt.isMeshGouraudMaterial&&kt.envMap!==null&&(bi.envMap.value=$i,bi.flipEnvMap.value=$i.isCubeTexture&&$i.isRenderTargetTexture===!1?-1:1),kt.isMeshStandardMaterial&&kt.envMap===null&&ce.environment!==null&&(bi.envMapIntensity.value=ce.environmentIntensity),bi.dfgLUT!==void 0&&(bi.dfgLUT.value=(Ii===null&&(Ii=new hs(Qm,16,16,Rr,Ci),Ii.name="DFG_LUT",Ii.minFilter=Fe,Ii.magFilter=Fe,Ii.wrapS=hn,Ii.wrapT=hn,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii)),kr&&(ue.setValue(D,"toneMappingExposure",C.toneMappingExposure),Vt.needsLights&&(pi=tl,(Si=bi).ambientLightColor.needsUpdate=pi,Si.lightProbe.needsUpdate=pi,Si.directionalLights.needsUpdate=pi,Si.directionalLightShadows.needsUpdate=pi,Si.pointLights.needsUpdate=pi,Si.pointLightShadows.needsUpdate=pi,Si.spotLights.needsUpdate=pi,Si.spotLightShadows.needsUpdate=pi,Si.rectAreaLights.needsUpdate=pi,Si.hemisphereLights.needsUpdate=pi),ui&&kt.fog===!0&&Qt.refreshFogUniforms(bi,ui),Qt.refreshMaterialUniforms(bi,kt,Q,Mt,b.state.transmissionRenderTarget[Wt.id]),Pr.upload(D,zc(Vt),bi,ht));var Si,pi;if(kt.isShaderMaterial&&kt.uniformsNeedUpdate===!0&&(Pr.upload(D,zc(Vt),bi,ht),kt.uniformsNeedUpdate=!1),kt.isSpriteMaterial&&ue.setValue(D,"center",Lt.center),ue.setValue(D,"modelViewMatrix",Lt.modelViewMatrix),ue.setValue(D,"normalMatrix",Lt.normalMatrix),ue.setValue(D,"modelMatrix",Lt.matrixWorld),kt.isShaderMaterial||kt.isRawShaderMaterial){let ni=kt.uniformsGroups;for(let il=0,Ip=ni.length;il<Ip;il++){let Wc=ni[il];Ui.update(Wc,Mn),Ui.bind(Wc,Mn)}}return Mn})(E,k,Y,tt,q);$.setMaterial(tt,pt);let yt=Y.index,It=1;if(tt.wireframe===!0){if(yt=Zt.getWireframeAttribute(Y),yt===void 0)return;It=2}let Ft=Y.drawRange,Ct=Y.attributes.position,zt=Ft.start*It,ae=(Ft.start+Ft.count)*It;ot!==null&&(zt=Math.max(zt,ot.start*It),ae=Math.min(ae,(ot.start+ot.count)*It)),yt!==null?(zt=Math.max(zt,0),ae=Math.min(ae,yt.count)):Ct!=null&&(zt=Math.max(zt,0),ae=Math.min(ae,Ct.count));let _e=ae-zt;if(_e<0||_e===1/0)return;let xe;ii.setup(q,tt,_t,Y,yt);let oe=ke;if(yt!==null&&(xe=jt.get(yt),oe=Te,oe.setIndex(xe)),q.isMesh)tt.wireframe===!0?($.setLineWidth(tt.wireframeLinewidth*J()),oe.setMode(D.LINES)):oe.setMode(D.TRIANGLES);else if(q.isLine){let Wt=tt.linewidth;Wt===void 0&&(Wt=1),$.setLineWidth(Wt*J()),q.isLineSegments?oe.setMode(D.LINES):q.isLineLoop?oe.setMode(D.LINE_LOOP):oe.setMode(D.LINE_STRIP)}else q.isPoints?oe.setMode(D.POINTS):q.isSprite&&oe.setMode(D.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)lr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oe.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))oe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Wt=q._multiDrawStarts,ce=q._multiDrawCounts,Re=q._multiDrawCount,kt=yt?jt.get(yt).bytesPerElement:1,Lt=it.get(tt).currentProgram.getUniforms();for(let ui=0;ui<Re;ui++)Lt.setValue(D,"_gl_DrawID",ui),oe.render(Wt[ui]/kt,ce[ui])}else if(q.isInstancedMesh)oe.renderInstances(zt,_e,q.count);else if(Y.isInstancedBufferGeometry){let Wt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ce=Math.min(Y.instanceCount,Wt);oe.renderInstances(zt,_e,ce)}else oe.render(zt,_e)},this.compile=function(E,k,Y=null){Y===null&&(Y=E),b=vt.get(Y),b.init(k),I.push(b),Y.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),E!==Y&&E.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),b.setupLights();let tt=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ot=q.material;if(ot)if(Array.isArray(ot))for(let pt=0;pt<ot.length;pt++){let _t=ot[pt];Dc(_t,Y,q),tt.add(_t)}else Dc(ot,Y,q),tt.add(ot)}),b=I.pop(),tt},this.compileAsync=function(E,k,Y=null){let tt=this.compile(E,k,Y);return new Promise(q=>{function ot(){tt.forEach(function(pt){it.get(pt).currentProgram.isReady()&&tt.delete(pt)}),tt.size!==0?setTimeout(ot,10):q(E)}H.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Jo=null;function Nc(){_n.stop()}function Uc(){_n.start()}let _n=new Pd;function Ko(E,k,Y,tt){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||S.intersectsSprite(E)){tt&&L.setFromMatrixPosition(E.matrixWorld).applyMatrix4(y);let ot=xt.update(E),pt=E.material;pt.visible&&M.push(E,ot,pt,Y,L.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||S.intersectsObject(E))){let ot=xt.update(E),pt=E.material;if(tt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),L.copy(E.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),L.copy(ot.boundingSphere.center)),L.applyMatrix4(E.matrixWorld).applyMatrix4(y)),Array.isArray(pt)){let _t=ot.groups;for(let yt=0,It=_t.length;yt<It;yt++){let Ft=_t[yt],Ct=pt[Ft.materialIndex];Ct&&Ct.visible&&M.push(E,ot,Ct,Y,L.z,Ft)}}else pt.visible&&M.push(E,ot,pt,Y,L.z,null)}}let q=E.children;for(let ot=0,pt=q.length;ot<pt;ot++)Ko(q[ot],k,Y,tt)}function Fc(E,k,Y,tt){let{opaque:q,transmissive:ot,transparent:pt}=E;b.setupLightsView(Y),U===!0&&Ut.setGlobalState(C.clippingPlanes,Y),tt&&$.viewport(X.copy(tt)),q.length>0&&Ws(q,k,Y),ot.length>0&&Ws(ot,k,Y),pt.length>0&&Ws(pt,k,Y),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Oc(E,k,Y,tt){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[tt.id]===void 0){let Ct=H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[tt.id]=new Qe(1,1,{generateMipmaps:!0,type:Ct?Ci:ei,minFilter:Un,samples:et.samples,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace})}let q=b.state.transmissionRenderTarget[tt.id],ot=tt.viewport||X;q.setSize(ot.z*C.transmissionResolutionScale,ot.w*C.transmissionResolutionScale);let pt=C.getRenderTarget(),_t=C.getActiveCubeFace(),yt=C.getActiveMipmapLevel();C.setRenderTarget(q),C.getClearColor(ft),dt=C.getClearAlpha(),dt<1&&C.setClearColor(16777215,.5),C.clear(),Z&&Le.render(Y);let It=C.toneMapping;C.toneMapping=vi;let Ft=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),b.setupLightsView(tt),U===!0&&Ut.setGlobalState(C.clippingPlanes,tt),Ws(E,Y,tt),ht.updateMultisampleRenderTarget(q),ht.updateRenderTargetMipmap(q),H.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let zt=0,ae=k.length;zt<ae;zt++){let _e=k[zt],{object:xe,geometry:oe,material:Wt,group:ce}=_e;if(Wt.side===qe&&xe.layers.test(tt.layers)){let Re=Wt.side;Wt.side=We,Wt.needsUpdate=!0,Bc(xe,Y,tt,oe,Wt,ce),Wt.side=Re,Wt.needsUpdate=!0,Ct=!0}}Ct===!0&&(ht.updateMultisampleRenderTarget(q),ht.updateRenderTargetMipmap(q))}C.setRenderTarget(pt,_t,yt),C.setClearColor(ft,dt),Ft!==void 0&&(tt.viewport=Ft),C.toneMapping=It}function Ws(E,k,Y){let tt=k.isScene===!0?k.overrideMaterial:null;for(let q=0,ot=E.length;q<ot;q++){let pt=E[q],{object:_t,geometry:yt,group:It}=pt,Ft=pt.material;Ft.allowOverride===!0&&tt!==null&&(Ft=tt),_t.layers.test(Y.layers)&&Bc(_t,k,Y,yt,Ft,It)}}function Bc(E,k,Y,tt,q,ot){E.onBeforeRender(C,k,Y,tt,q,ot),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(C,k,Y,tt,E,ot),q.transparent===!0&&q.side===qe&&q.forceSinglePass===!1?(q.side=We,q.needsUpdate=!0,C.renderBufferDirect(Y,k,tt,q,E,ot),q.side=Sr,q.needsUpdate=!0,C.renderBufferDirect(Y,k,tt,q,E,ot),q.side=qe):C.renderBufferDirect(Y,k,tt,q,E,ot),E.onAfterRender(C,k,Y,tt,q,ot)}function Xs(E,k,Y){k.isScene!==!0&&(k=N);let tt=it.get(E),q=b.state.lights,ot=b.state.shadowsArray,pt=q.state.version,_t=Rt.getParameters(E,q.state,ot,k,Y),yt=Rt.getProgramCacheKey(_t),It=tt.programs;tt.environment=E.isMeshStandardMaterial?k.environment:null,tt.fog=k.fog,tt.envMap=(E.isMeshStandardMaterial?Bt:At).get(E.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,It===void 0&&(E.addEventListener("dispose",Lc),It=new Map,tt.programs=It);let Ft=It.get(yt);if(Ft!==void 0){if(tt.currentProgram===Ft&&tt.lightsStateVersion===pt)return kc(E,_t),Ft}else _t.uniforms=Rt.getUniforms(E),E.onBeforeCompile(_t,C),Ft=Rt.acquireProgram(_t,yt),It.set(yt,Ft),tt.uniforms=_t.uniforms;let Ct=tt.uniforms;return(E.isShaderMaterial||E.isRawShaderMaterial)&&E.clipping!==!0||(Ct.clippingPlanes=Ut.uniform),kc(E,_t),tt.needsLights=(function(zt){return zt.isMeshLambertMaterial||zt.isMeshToonMaterial||zt.isMeshPhongMaterial||zt.isMeshStandardMaterial||zt.isShadowMaterial||zt.isShaderMaterial&&zt.lights===!0})(E),tt.lightsStateVersion=pt,tt.needsLights&&(Ct.ambientLightColor.value=q.state.ambient,Ct.lightProbe.value=q.state.probe,Ct.directionalLights.value=q.state.directional,Ct.directionalLightShadows.value=q.state.directionalShadow,Ct.spotLights.value=q.state.spot,Ct.spotLightShadows.value=q.state.spotShadow,Ct.rectAreaLights.value=q.state.rectArea,Ct.ltc_1.value=q.state.rectAreaLTC1,Ct.ltc_2.value=q.state.rectAreaLTC2,Ct.pointLights.value=q.state.point,Ct.pointLightShadows.value=q.state.pointShadow,Ct.hemisphereLights.value=q.state.hemi,Ct.directionalShadowMap.value=q.state.directionalShadowMap,Ct.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ct.spotShadowMap.value=q.state.spotShadowMap,Ct.spotLightMatrix.value=q.state.spotLightMatrix,Ct.spotLightMap.value=q.state.spotLightMap,Ct.pointShadowMap.value=q.state.pointShadowMap,Ct.pointShadowMatrix.value=q.state.pointShadowMatrix),tt.currentProgram=Ft,tt.uniformsList=null,Ft}function zc(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=Pr.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function kc(E,k){let Y=it.get(E);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}_n.setAnimationLoop(function(E){Jo&&Jo(E)}),typeof self<"u"&&_n.setContext(self),this.setAnimationLoop=function(E){Jo=E,me.setAnimationLoop(E),E===null?_n.stop():_n.start()},me.addEventListener("sessionstart",Nc),me.addEventListener("sessionend",Uc),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0)return void wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(z===!0)return;let Y=me.enabled===!0&&me.isPresenting===!0,tt=F!==null&&(V===null||Y)&&F.begin(C,V);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),me.enabled!==!0||me.isPresenting!==!0||F!==null&&F.isCompositing()!==!1||(me.cameraAutoUpdate===!0&&me.updateCamera(k),k=me.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,k,V),b=vt.get(E,I.length),b.init(k),I.push(b),y.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),S.setFromProjectionMatrix(y,Wi,k.reversedDepth),P=this.localClippingEnabled,U=Ut.init(this.clippingPlanes,P),M=Se.get(E,T.length),M.init(),T.push(M),me.enabled===!0&&me.isPresenting===!0){let ot=C.xr.getDepthSensingMesh();ot!==null&&Ko(ot,k,-1/0,C.sortObjects)}Ko(E,k,0,C.sortObjects),M.finish(),C.sortObjects===!0&&M.sort(st,ct),Z=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Z&&Le.addToRenderList(M,E),this.info.render.frame++,U===!0&&Ut.beginShadows();let q=b.state.shadowsArray;if(Gt.render(q,E,k),U===!0&&Ut.endShadows(),this.info.autoReset===!0&&this.info.reset(),(tt&&F.hasRenderPass())===!1){let ot=M.opaque,pt=M.transmissive;if(b.setupLights(),k.isArrayCamera){let _t=k.cameras;if(pt.length>0)for(let yt=0,It=_t.length;yt<It;yt++)Oc(ot,pt,E,_t[yt]);Z&&Le.render(E);for(let yt=0,It=_t.length;yt<It;yt++){let Ft=_t[yt];Fc(M,E,Ft,Ft.viewport)}}else pt.length>0&&Oc(ot,pt,E,k),Z&&Le.render(E),Fc(M,E,k)}V!==null&&B===0&&(ht.updateMultisampleRenderTarget(V),ht.updateRenderTargetMipmap(V)),tt&&F.end(C),E.isScene===!0&&E.onAfterRender(C,E,k),ii.resetDefaultState(),O=-1,j=null,I.pop(),I.length>0?(b=I[I.length-1],U===!0&&Ut.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,T.pop(),M=T.length>0?T[T.length-1]:null},this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(E,k,Y){let tt=it.get(E);tt.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),it.get(E.texture).__webglTexture=k,it.get(E.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:Y,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let Y=it.get(E);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0};let Ep=D.createFramebuffer();this.setRenderTarget=function(E,k=0,Y=0){V=E,G=k,B=Y;let tt=null,q=!1,ot=!1;if(E){let pt=it.get(E);if(pt.__useDefaultFramebuffer!==void 0)return $.bindFramebuffer(D.FRAMEBUFFER,pt.__webglFramebuffer),X.copy(E.viewport),W.copy(E.scissor),at=E.scissorTest,$.viewport(X),$.scissor(W),$.setScissorTest(at),void(O=-1);if(pt.__webglFramebuffer===void 0)ht.setupRenderTarget(E);else if(pt.__hasExternalTextures)ht.rebindTextures(E,it.get(E.texture).__webglTexture,it.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let It=E.depthTexture;if(pt.__boundDepthTexture!==It){if(It!==null&&it.has(It)&&(E.width!==It.image.width||E.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(E)}}let _t=E.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ot=!0);let yt=it.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(tt=Array.isArray(yt[k])?yt[k][Y]:yt[k],q=!0):tt=E.samples>0&&ht.useMultisampledRTT(E)===!1?it.get(E).__webglMultisampledFramebuffer:Array.isArray(yt)?yt[Y]:yt,X.copy(E.viewport),W.copy(E.scissor),at=E.scissorTest}else X.copy(bt).multiplyScalar(Q).floor(),W.copy(Nt).multiplyScalar(Q).floor(),at=w;if(Y!==0&&(tt=Ep),$.bindFramebuffer(D.FRAMEBUFFER,tt)&&$.drawBuffers(E,tt),$.viewport(X),$.scissor(W),$.setScissorTest(at),q){let pt=it.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,pt.__webglTexture,Y)}else if(ot){let pt=k;for(let _t=0;_t<E.textures.length;_t++){let yt=it.get(E.textures[_t]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+_t,yt.__webglTexture,Y,pt)}}else if(E!==null&&Y!==0){let pt=it.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,pt.__webglTexture,Y)}O=-1},this.readRenderTargetPixels=function(E,k,Y,tt,q,ot,pt,_t=0){if(!E||!E.isWebGLRenderTarget)return void wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=it.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pt!==void 0&&(yt=yt[pt]),yt){$.bindFramebuffer(D.FRAMEBUFFER,yt);try{let It=E.textures[_t],Ft=It.format,Ct=It.type;if(!et.textureFormatReadable(Ft))return void wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Ct))return void wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");k>=0&&k<=E.width-tt&&Y>=0&&Y<=E.height-q&&(E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+_t),D.readPixels(k,Y,tt,q,he.convert(Ft),he.convert(Ct),ot))}finally{let It=V!==null?it.get(V).__webglFramebuffer:null;$.bindFramebuffer(D.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(E,k,Y,tt,q,ot,pt,_t=0){if(!E||!E.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=it.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pt!==void 0&&(yt=yt[pt]),yt){if(k>=0&&k<=E.width-tt&&Y>=0&&Y<=E.height-q){$.bindFramebuffer(D.FRAMEBUFFER,yt);let It=E.textures[_t],Ft=It.format,Ct=It.type;if(!et.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,zt),D.bufferData(D.PIXEL_PACK_BUFFER,ot.byteLength,D.STREAM_READ),E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+_t),D.readPixels(k,Y,tt,q,he.convert(Ft),he.convert(Ct),0);let ae=V!==null?it.get(V).__webglFramebuffer:null;$.bindFramebuffer(D.FRAMEBUFFER,ae);let _e=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await id(D,_e,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,zt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ot),D.deleteBuffer(zt),D.deleteSync(_e),ot}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,k=null,Y=0){let tt=Math.pow(2,-Y),q=Math.floor(E.image.width*tt),ot=Math.floor(E.image.height*tt),pt=k!==null?k.x:0,_t=k!==null?k.y:0;ht.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,pt,_t,q,ot),$.unbindTexture()};let Ap=D.createFramebuffer(),Rp=D.createFramebuffer();this.copyTextureToTexture=function(E,k,Y=null,tt=null,q=0,ot=null){let pt,_t,yt,It,Ft,Ct,zt,ae,_e;ot===null&&(q!==0?(lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=q,q=0):ot=0);let xe=E.isCompressedTexture?E.mipmaps[ot]:E.image;if(Y!==null)pt=Y.max.x-Y.min.x,_t=Y.max.y-Y.min.y,yt=Y.isBox3?Y.max.z-Y.min.z:1,It=Y.min.x,Ft=Y.min.y,Ct=Y.isBox3?Y.min.z:0;else{let Mi=Math.pow(2,-q);pt=Math.floor(xe.width*Mi),_t=Math.floor(xe.height*Mi),yt=E.isDataArrayTexture?xe.depth:E.isData3DTexture?Math.floor(xe.depth*Mi):1,It=0,Ft=0,Ct=0}tt!==null?(zt=tt.x,ae=tt.y,_e=tt.z):(zt=0,ae=0,_e=0);let oe=he.convert(k.format),Wt=he.convert(k.type),ce;k.isData3DTexture?(ht.setTexture3D(k,0),ce=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ht.setTexture2DArray(k,0),ce=D.TEXTURE_2D_ARRAY):(ht.setTexture2D(k,0),ce=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);let Re=D.getParameter(D.UNPACK_ROW_LENGTH),kt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Lt=D.getParameter(D.UNPACK_SKIP_PIXELS),ui=D.getParameter(D.UNPACK_SKIP_ROWS),$o=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,xe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,It),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ft),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ct);let js=E.isDataArrayTexture||E.isData3DTexture,$i=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let Mi=it.get(E),jn=it.get(k),Fi=it.get(Mi.__renderTarget),Qo=it.get(jn.__renderTarget);$.bindFramebuffer(D.READ_FRAMEBUFFER,Fi.__webglFramebuffer),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,Qo.__webglFramebuffer);for(let qn=0;qn<yt;qn++)js&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,it.get(E).__webglTexture,q,Ct+qn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,it.get(k).__webglTexture,ot,_e+qn)),D.blitFramebuffer(It,Ft,pt,_t,zt,ae,pt,_t,D.DEPTH_BUFFER_BIT,D.NEAREST);$.bindFramebuffer(D.READ_FRAMEBUFFER,null),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||it.has(E)){let Mi=it.get(E),jn=it.get(k);$.bindFramebuffer(D.READ_FRAMEBUFFER,Ap),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,Rp);for(let Fi=0;Fi<yt;Fi++)js?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mi.__webglTexture,q,Ct+Fi):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Mi.__webglTexture,q),$i?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,jn.__webglTexture,ot,_e+Fi):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,jn.__webglTexture,ot),q!==0?D.blitFramebuffer(It,Ft,pt,_t,zt,ae,pt,_t,D.COLOR_BUFFER_BIT,D.NEAREST):$i?D.copyTexSubImage3D(ce,ot,zt,ae,_e+Fi,It,Ft,pt,_t):D.copyTexSubImage2D(ce,ot,zt,ae,It,Ft,pt,_t);$.bindFramebuffer(D.READ_FRAMEBUFFER,null),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else $i?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(ce,ot,zt,ae,_e,pt,_t,yt,oe,Wt,xe.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(ce,ot,zt,ae,_e,pt,_t,yt,oe,xe.data):D.texSubImage3D(ce,ot,zt,ae,_e,pt,_t,yt,oe,Wt,xe):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ot,zt,ae,pt,_t,oe,Wt,xe.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ot,zt,ae,xe.width,xe.height,oe,xe.data):D.texSubImage2D(D.TEXTURE_2D,ot,zt,ae,pt,_t,oe,Wt,xe);D.pixelStorei(D.UNPACK_ROW_LENGTH,Re),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,kt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Lt),D.pixelStorei(D.UNPACK_SKIP_ROWS,ui),D.pixelStorei(D.UNPACK_SKIP_IMAGES,$o),ot===0&&k.generateMipmaps&&D.generateMipmap(ce),$.unbindTexture()},this.initRenderTarget=function(E){it.get(E).__webglFramebuffer===void 0&&ht.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ht.setTextureCube(E,0):E.isData3DTexture?ht.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ht.setTexture2DArray(E,0):ht.setTexture2D(E,0),$.unbindTexture()},this.resetState=function(){G=0,B=0,V=null,$.reset(),ii.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}};var $t=(r,t,e)=>Math.max(t,Math.min(e,r)),Ds=(r,t,e)=>r+(t-r)*e,Ye=(r,t,e,i)=>Ds(r,t,1-Math.exp(-e*i)),Nr=r=>Math.atan2(Math.sin(r),Math.cos(r));function ge(r){let t=r>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var ie=(r,t)=>t[Math.floor(r()*t.length)],be=[[1,0],[0,1],[-1,0],[0,-1]],Ur=r=>(r+1)%4,sc=r=>Math.atan2(be[r][0],be[r][1]),Fd=new $e,tg=new He,eg=new A,ig=new A;function K(r,t,e,i=0,n=1,s=1,a=1,o=0,l=0){return Fd.setFromEuler(tg.set(o,i,l,"YXZ")),new St().compose(eg.set(r,t,e),Fd,ig.set(n,s,a))}var ng=new Pt,rg=new mt;function sg(){this.array=null}var Gn=class r{constructor(t=240){this.cell=t,this.buckets=new Map}add(t,e,i,n=16777215,s=!1){var F,C,z;let a=i.elements,l=(s?"far":Math.floor(a[12]/this.cell)+","+Math.floor(a[14]/this.cell))+"|"+t,h=this.buckets.get(l);h||this.buckets.set(l,h={key:t,far:s,p:[],n:[],u:[],c:[],i:[]});let c=e.attributes,u=c.position.array,d=c.normal.array,p=(F=c.uv)==null?void 0:F.array,m=(C=c.color)==null?void 0:C.array,x=c.normal.itemSize,f=c.position.count,g=h.p.length/3,v=ng.getNormalMatrix(i).elements,{r:_,g:M,b}=rg.set(n);for(let G=0,B=0,V=0,O=0;G<f;G++,B+=3,V+=2,O+=x){let j=u[B],X=u[B+1],W=u[B+2],at=d[O],ft=d[O+1],dt=d[O+2];h.p.push(a[0]*j+a[4]*X+a[8]*W+a[12],a[1]*j+a[5]*X+a[9]*W+a[13],a[2]*j+a[6]*X+a[10]*W+a[14]);let lt=v[0]*at+v[3]*ft+v[6]*dt,Mt=v[1]*at+v[4]*ft+v[7]*dt,Q=v[2]*at+v[5]*ft+v[8]*dt,st=127/(Math.sqrt(lt*lt+Mt*Mt+Q*Q)||1);h.n.push(Math.round(lt*st),Math.round(Mt*st),Math.round(Q*st),0),p?h.u.push(p[V],p[V+1]):h.u.push(0,0),m?h.c.push(m[B]*_,m[B+1]*M,m[B+2]*b):h.c.push(_,M,b)}let T=(z=e.index)==null?void 0:z.array,I=T?T.length:f;for(let G=0;G<I;G++)h.i.push(g+(T?T[G]:G))}static toGeometry(t){let e=new Xt;return e.setAttribute("position",new gt(t.p,3)),e.setAttribute("normal",new Ue(new Int8Array(t.n),4,!0)),e.setAttribute("uv",new gt(t.u,2)),e.setAttribute("color",new gt(t.c,3)),e.setIndex(t.i),e.computeBoundingSphere(),e}static release(t){for(let e of[...Object.values(t.attributes),t.index])e.onUpload(sg)}build(t,e){let i=[];for(let n of this.buckets.values()){let s=new Tt(r.toGeometry(n),t[n.key]);r.release(s.geometry),s.matrixAutoUpdate=!1,s.receiveShadow=!n.far,s.castShadow=!n.far&&!/^(road|cross|zebra|walk|grass|dry|ground|water|cotton)/.test(n.key),e.add(s),n.far||i.push({mesh:s,x:s.geometry.boundingSphere.center.x,z:s.geometry.boundingSphere.center.z,r:s.geometry.boundingSphere.radius})}return this.buckets.clear(),i}};function le(r){let t=new Gn(1e9);for(let[e,i,n]of r)t.add("x",e,i,n,!0);return Gn.toGeometry(t.buckets.values().next().value)}var rc=new Yi(1,0);rc.setAttribute("normal",rc.attributes.position.clone());var ag={gem:rc,orb:new li(1,8,5),cap:new li(1,8,3,0,Math.PI*2,0,Math.PI/2),box:new xi(1,1,1),sphere:new li(1,14,9),half:new li(1,14,6,0,Math.PI*2,0,Math.PI/2),ball:new Yi(1,1)},nc=new Map;function ne(r,t,e=16){let i=r.toFixed(3)+"_"+t.toFixed(3)+"_"+e;return nc.has(i)||nc.set(i,new qi(r,t,1,e)),nc.get(i)}var Dt=ag;function ac(r,t,e,i,n){let s=[],a=[],o=[],l=r/2,h=e/2,c=(d,p,m,x,f,g,v)=>{s.push(d,0,p,m,0,x,m,t,x,d,0,p,m,t,x,d,t,p);for(let b=0;b<6;b++)a.push(f,0,g);let _=Math.max(1,Math.round(v/i*4))/4,M=t/n;o.push(0,0,_,0,_,M,0,0,_,M,0,M)};c(-l,h,l,h,0,1,r),c(l,-h,-l,-h,0,-1,r),c(l,h,l,-h,1,0,e),c(-l,-h,-l,h,-1,0,e);let u=new Xt;return u.setAttribute("position",new gt(s,3)),u.setAttribute("normal",new gt(a,3)),u.setAttribute("uv",new gt(o,2)),u}var Io=class{constructor(t=30){this.cell=t,this.map=new Map}put(t,e,i,n,s){let a=this.cell,o=2.5;for(let l=Math.floor((t-o)/a);l<=Math.floor((i+o)/a);l++)for(let h=Math.floor((e-o)/a);h<=Math.floor((n+o)/a);h++){let c=l+","+h;this.map.has(c)||this.map.set(c,[]),this.map.get(c).push(s)}}box(t,e,i,n){this.put(t-i/2,e-n/2,t+i/2,e+n/2,{x0:t-i/2,z0:e-n/2,x1:t+i/2,z1:e+n/2})}circle(t,e,i){this.put(t-i,e-i,t+i,e+i,{x:t,z:e,r:i})}near(t,e){return this.map.get(Math.floor(t/this.cell)+","+Math.floor(e/this.cell))||[]}};var cc=!1;function fe(r,t,e,i=!0){let n=document.createElement("canvas"),s=cc&&Math.max(r,t)>=512?.5:1;n.width=r*s,n.height=t*s;let a=n.getContext("2d");a.scale(s,s),e(a,r,t);let o=new ji(n);return o.colorSpace=Ce,o.anisotropy=cc?2:8,i&&(o.wrapS=o.wrapT=ln),o.onUpdate=()=>{n.width=n.height=0,o.onUpdate=null},o}var oc;function og(){if(oc)return oc;let r=256,t=document.createElement("canvas");t.width=t.height=r;let e=t.getContext("2d"),i=e.createImageData(r,r),n=ge(1);for(let s=0;s<r;s+=2)for(let a=0;a<r;a+=2){let o=n()>.5?255:0,l=n()<.4?n()*255:0;for(let h of[0,1,r,r+1]){let c=(s*r+a+h)*4;i.data[c]=i.data[c+1]=i.data[c+2]=o,i.data[c+3]=l}}return e.putImageData(i,0,0),oc=t}function Fr(r,t,e,i,n,s){r.fillStyle=i,r.fillRect(0,0,t,e),r.save(),r.globalAlpha=n,r.translate(-s*37%256,-s*91%256),r.fillStyle=r.createPattern(og(),"repeat"),r.fillRect(0,0,t+256,e+256),r.restore()}var lc=(r,t,e,i)=>{Fr(r,t,e,"#5a5c60",.1,i);let n=ge(i+5);r.strokeStyle="rgba(30,30,32,.35)",r.lineWidth=1.5;for(let s=0;s<5;s++){let a=n()*t,o=n()*e;r.beginPath(),r.moveTo(a,o);for(let l=0;l<9;l++)a+=(n()-.5)*46,o+=n()*26,r.lineTo(a,o);r.stroke()}};function lg(r){return fe(256,256,(t,e)=>{t.fillStyle="#000",t.fillRect(0,0,e,e);let i=ge(r.seed+100),n=e/4;for(let s=0;s<4;s++)for(let a=0;a<4;a++)if(i()>.42){let o=n*r.ww,l=n*r.wh,h=s*n+(n-o)/2,c=a*n+n*.16;t.fillStyle=i()>.2?`rgb(255,${190+i()*40},${95+i()*60})`:"#b8d4ff",t.fillRect(h,c,o,l),t.fillStyle="rgba(0,0,0,.55)",t.fillRect(h+o/2-1,c,2,l)}})}function hg(r){return fe(512,512,(t,e,i)=>{Fr(t,e,i,r.wall,.05,r.seed);let n=ge(r.seed),s=4,a=e/s,o=i/s;for(let l=0;l<s;l++)for(let h=0;h<s;h++){let c=l*a,u=h*o;if(r.seams&&(t.strokeStyle="rgba(0,0,0,.22)",t.lineWidth=2,t.strokeRect(c,u,a,o)),r.balcony&&l%2){t.fillStyle=r.balcony,t.fillRect(c+10,u+o*.55,a-20,o*.34),t.fillStyle="rgba(0,0,0,.18)",t.fillRect(c+10,u+o*.86,a-20,5);for(let g=0;g<6;g++)t.fillStyle="rgba(0,0,0,.12)",t.fillRect(c+18+g*16,u+o*.58,3,o*.28)}let d=a*r.ww,p=o*r.wh,m=c+(a-d)/2,x=u+o*.16;t.fillStyle=r.frame,t.fillRect(m-5,x-5,d+10,p+10);let f=t.createLinearGradient(m,x,m+d,x+p);f.addColorStop(0,"#9fc0d4"),f.addColorStop(.5,"#4c6a80"),f.addColorStop(1,"#2f4454"),t.fillStyle=f,t.fillRect(m,x,d,p),n()>.5&&(t.fillStyle=`rgba(255,${230+n()*20},${200+n()*30},.55)`,t.fillRect(m,x,d*(.2+n()*.3),p)),t.fillStyle=r.frame,t.fillRect(m+d/2-2,x,4,p),n()>.72&&(t.fillStyle="#e9ebec",t.fillRect(m+d*.55,x+p+7,34,20),t.fillStyle="#9aa0a4",t.fillRect(m+d*.55+5,x+p+10,16,14))}})}var hc=(r,t,e,i,n,s)=>{r.beginPath();for(let a=0;a<s*2;a++){let o=a/(s*2)*Math.PI*2,l=a%2?n:i;r.lineTo(t+Math.cos(o)*l,e+Math.sin(o)*l)}r.closePath()},uc=["NON","DORIXONA","OŞ MARKAZI","SOMSA","ÇOYXONA","GULLAR","SARTAROŞXONA","MEVALAR"];function Od(r){cc=r;let t={};t.road=fe(512,512,(n,s,a)=>{lc(n,s,a,1);let o=s/16;n.fillStyle="#eceee9",n.fillRect(s/2-.28*o,0,.14*o,a),n.fillRect(s/2+.14*o,0,.14*o,a),n.fillRect(.3*o,0,.14*o,a),n.fillRect(s-.44*o,0,.14*o,a);for(let l of[4,12])n.fillRect((l-.07)*o,a*.1,.14*o,a*.36);n.fillStyle="rgba(20,20,22,.10)";for(let l of[1.2,2.9,5.2,6.9,9.1,10.8,13.1,14.8])n.fillRect((l-.3)*o,0,.6*o,a)}),t.cross=fe(512,512,(n,s,a)=>lc(n,s,a,2)),t.zebra=fe(512,160,(n,s,a)=>{lc(n,s,a,3),n.fillStyle="#eceee9";for(let o=0;o<16;o++)n.fillRect(o*32+8,a-118,17,112);n.fillRect(0,8,s/2-8,14)},!1),t.walk=fe(256,256,(n,s,a)=>{Fr(n,s,a,"#b9b2a6",.06,4);let o=ge(9);for(let l=0;l<8;l++)for(let h=0;h<4;h++)n.fillStyle=o()>.55?`rgba(178,92,70,${.35+o()*.3})`:`rgba(120,116,108,${o()*.25})`,n.fillRect(h*64+l%2*32+1,l*32+1,62,30);n.strokeStyle="rgba(60,55,50,.35)";for(let l=0;l<8;l++)n.beginPath(),n.moveTo(0,l*32),n.lineTo(s,l*32),n.stroke()}),t.grass=fe(256,256,(n,s,a)=>{Fr(n,s,a,"#7d9a55",.1,6);let o=ge(7);for(let l=0;l<700;l++){n.strokeStyle=`rgba(${60+o()*90},${120+o()*70},${40+o()*30},.5)`;let h=o()*s,c=o()*a;n.beginPath(),n.moveTo(h,c),n.lineTo(h+(o()-.5)*5,c-3-o()*6),n.stroke()}}),t.dry=fe(256,256,(n,s,a)=>{Fr(n,s,a,"#c9b283",.1,16);let o=ge(17);for(let l=0;l<420;l++)n.fillStyle=`rgba(${110+o()*50},${125+o()*30},60,.28)`,n.beginPath(),n.arc(o()*s,o()*a,1+o()*4,0,7),n.fill()}),t.cotton=fe(256,256,(n,s,a)=>{n.fillStyle="#7b6a44",n.fillRect(0,0,s,a);let o=ge(27);for(let l=0;l<8;l++)for(let h=0;h<90;h++){let c=o()*s,u=l*32+8+o()*16;n.fillStyle=o()>.32?`rgb(${70+o()*40},${105+o()*40},50)`:"#fbfbf4",n.beginPath(),n.arc(c,u,2+o()*2.6,0,7),n.fill()}}),t.water=fe(256,256,(n,s,a)=>{Fr(n,s,a,"#4f8a93",.05,36);let o=ge(37);for(let l=0;l<130;l++){n.strokeStyle=`rgba(220,240,240,${o()*.3})`;let h=o()*s,c=o()*a;n.beginPath(),n.moveTo(h,c),n.quadraticCurveTo(h+14,c-3,h+28,c),n.stroke()}});let e={panel:{wall:"#d9d0bf",frame:"#f3f1ec",balcony:"#c7a27a",ww:.52,wh:.46,seams:!0,seed:11},modern:{wall:"#efe9df",frame:"#54483e",balcony:"#8a5a3c",ww:.62,wh:.6,seed:12},brick:{wall:"#d8bb8c",frame:"#8d5f36",ww:.42,wh:.5,seed:13}};for(let[n,s]of Object.entries(e))t[n]=hg(s),t[n+"Lit"]=lg(s);let i=(n,s,a,o)=>fe(256,256,(l,h)=>{l.fillStyle="#000",l.fillRect(0,0,h,h);let c=ge(a),u=h/n;for(let d=0;d<n;d++)for(let p=0;p<n;p++)c()<s&&(l.fillStyle=o(c),l.fillRect(d*u+2,p*u+2,u-4,u-4))});return t.glassLit=i(8,.4,61,n=>`rgb(${150+n()*100},${170+n()*50},${130+n()*110})`),t.panjaraLit=i(4,.5,62,n=>`rgb(${150+n()*60},${110+n()*40},50)`),t.beam=fe(64,128,n=>{for(let s of[21,43]){let a=n.createRadialGradient(s,124,2,s,90,74);a.addColorStop(0,"rgba(255,255,255,.85)"),a.addColorStop(.5,"rgba(255,255,255,.28)"),a.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=a,n.globalAlpha=.17;for(let o=1;o<=8;o++)n.beginPath(),n.moveTo(s-o*.7,128),n.lineTo(s-o*2.6,0),n.lineTo(s+o*2.6,0),n.lineTo(s+o*.7,128),n.fill();n.globalAlpha=1}},!1),t.pool=fe(128,128,n=>{let s=n.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"rgba(255,255,255,.95)"),s.addColorStop(.45,"rgba(255,255,255,.35)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,128,128)},!1),t.glass=fe(256,256,(n,s,a)=>{let o=ge(14);for(let l=0;l<8;l++)for(let h=0;h<8;h++){let c=o();n.fillStyle=`rgb(${70+c*60},${125+c*55},${165+c*55})`,n.fillRect(l*32,h*32,32,32),n.fillStyle="rgba(255,255,255,.18)",n.fillRect(l*32,h*32,32,9)}n.strokeStyle="#dfe8ee",n.lineWidth=2;for(let l=0;l<=8;l++)n.strokeRect(l*32,-2,32,a+4),n.beginPath(),n.moveTo(0,l*32),n.lineTo(s,l*32),n.stroke()}),t.panjara=fe(512,512,(n,s,a)=>{n.fillStyle="#53656f",n.fillRect(0,0,s,a),n.strokeStyle="#f0eadb",n.lineWidth=11;for(let o=0;o<4;o++)for(let l=0;l<4;l++){let h=o*128+64,c=l*128+64;hc(n,h,c,62,32,8),n.stroke(),n.lineWidth=6,n.beginPath(),n.arc(h,c,20,0,7),n.stroke(),n.lineWidth=11}n.fillStyle="#f0eadb";for(let o=0;o<=4;o++)n.fillRect(0,o*128-5,s,10),n.fillRect(o*128-4,0,8,a)}),t.tile=fe(256,256,(n,s,a)=>{n.fillStyle="#1d5fa8",n.fillRect(0,0,s,a);for(let o=0;o<4;o++)for(let l=0;l<4;l++){let h=o*64+32,c=l*64+32;n.fillStyle="#28b3b8",hc(n,h,c,30,16,8),n.fill(),n.fillStyle="#f4efe0",hc(n,h,c,16,8,8),n.fill(),n.fillStyle="#d9a63a",n.beginPath(),n.arc(h,c,5,0,7),n.fill()}}),t.shops=fe(1024,1024,n=>{let s=["#c2541f","#1c8a4b","#a3231d","#d08a14","#1f6f8b","#c23a78","#30344c","#4d8a26"];uc.forEach((a,o)=>{let l=o%2*512,h=Math.floor(o/2)*256;n.fillStyle="#e8e2d6",n.fillRect(l,h,512,256),n.fillStyle=s[o],n.fillRect(l,h+6,512,88),n.fillStyle="#fff",n.font='800 58px "Arial Narrow",Arial,sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(a,l+256,h+52,470);for(let[c,u]of[[14,180],[206,100],[318,180]]){let d=n.createLinearGradient(0,h+104,0,h+250);d.addColorStop(0,"#8fb3c4"),d.addColorStop(1,"#2e4350"),n.fillStyle=d,n.fillRect(l+c,h+106,u,144),n.fillStyle="rgba(255,226,160,.45)",n.fillRect(l+c+8,h+170,u-16,60)}})},!1),t.checker=fe(256,32,n=>{n.fillStyle="#ffc400",n.fillRect(0,0,256,32),n.fillStyle="#16181d";for(let s=0;s<16;s++)for(let a=0;a<2;a++)(s+a)%2&&n.fillRect(s*16,a*16,16,16)}),t.cloud=fe(256,128,n=>{let s=ge(44);for(let a=0;a<34;a++){let o=50+s()*156,l=52+s()*34,h=14+s()*28,c=n.createRadialGradient(o,l,0,o,l,h);c.addColorStop(0,"rgba(255,255,255,.34)"),c.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=c,n.fillRect(0,0,256,128)}},!1),t.shade=fe(64,64,n=>{let s=n.createImageData(64,64),a=o=>{let l=Math.min(1,Math.max(0,(1-Math.abs(o/31.5-1))/.5));return l*l*(3-2*l)};for(let o=0;o<4096;o++)s.data[o*4+3]=255*a(o%64)*a(o>>6);n.putImageData(s,0,0)},!1),t.chevron=fe(64,64,n=>{n.strokeStyle="#ffc400",n.lineWidth=15,n.lineJoin="miter",n.beginPath(),n.moveTo(8,48),n.lineTo(32,20),n.lineTo(56,48),n.stroke()},!1),t}function Ns(r,{bg:t="#0c55a5",fg:e="#fff",w:i=512,h:n=128,border:s=!0}={}){return fe(i,n,a=>{a.fillStyle=t,a.fillRect(0,0,i,n),s&&(a.strokeStyle=e,a.lineWidth=6,a.strokeRect(9,9,i-18,n-18)),a.fillStyle=e,a.textAlign="center",a.textBaseline="middle";let o=Math.min(n/r.length*.66,120);a.font=`800 ${o}px "Arial Narrow",Arial,sans-serif`,r.forEach((l,h)=>a.fillText(l,i/2,n*(h+.5)/r.length+3,i-48))},!1)}var Bd=r=>fe(256,56,t=>{t.fillStyle="#fff",t.fillRect(0,0,256,56),t.strokeStyle="#111",t.lineWidth=4,t.strokeRect(3,3,250,50),t.fillStyle="#111",t.font="800 38px Arial",t.textBaseline="middle",t.fillText(r.slice(0,2),12,30),t.fillRect(60,4,3,48),t.fillText(r.slice(3),72,30,148),t.fillStyle="#1aa3d6",t.fillRect(228,12,18,7),t.fillStyle="#3aa655",t.fillRect(228,25,18,7),t.font="700 11px Arial",t.fillStyle="#111",t.fillText("UZ",229,43)},!1);var Hn=1382170,Po=13225682,zd=12172996;function cg([r,t,e,i,n]){let s=[[.84*t,e],[.97*t,e+.1],[t,e+.5*(i-e)],[.98*t,i-.06],[.92*t,i],[.58*t,n],[0,n+.015]];return[...s,...s.slice(0,6).reverse().map(([a,o])=>[-a,o])].map(([a,o])=>[a,o,r])}function Lo(r,t,e){let i=[],n=[],s=e-t+1;for(let a of r)for(let o=t;o<=e;o++)i.push(...a[o]);for(let a=0;a<r.length-1;a++)for(let o=0;o<s-1;o++){let l=a*s+o,h=l+1,c=l+s,u=c+1;n.push(l,h,c,h,u,c)}return pc(i,n)}function Do(r,t){let e=[0,r.reduce((n,s)=>n+s[1],0)/r.length,r[0][2]],i=[];r.forEach(n=>e.push(...n));for(let n=1;n<=r.length;n++){let s=n%r.length+1;t?i.push(0,n,s):i.push(0,s,n)}return pc(e,i)}function pc(r,t){let e=new Xt;return e.setAttribute("position",new gt(r,3)),e.setIndex(t),e.computeVertexNormals(),e}function ug(r){let t=[],e=[];for(let i of r){let n=t.length/3;i.forEach(s=>t.push(...s)),e.push(n,n+1,n+2,n,n+2,n+3)}return pc(t,e)}function dc(r,t,e,i){let n=new A(...r),s=new A(...t),a=new St;return a.lookAt(s,n,new A(0,1,0)),a.scale(new A(e,i,n.distanceTo(s))).setPosition(n.add(s).multiplyScalar(.5)),a}var kd=[[-2.27,.7,.44,.84,.88],[-2.2,.79,.32,.95,.99],[-1.7,.86,.23,1,1.04],[-.9,.87,.2,.97,.99],[0,.87,.2,.95,.97],[.95,.87,.2,.93,.98],[1.6,.86,.22,.89,.935],[2.02,.835,.25,.83,.87],[2.2,.79,.28,.76,.8],[2.28,.73,.32,.69,.72]],dg={sedan:{st:kd,gb:[.8,.965,-1.72,1.08],gt:[.585,1.41,-.98,.22],wheels:[1.38,-1.3],r:.325,len:4.55,hw:.87},biznes:{st:kd.map(([r,t,e,i,n])=>[r*1.09,t*1.05,e,i+.01,n+.01]),gb:[.84,.975,-1.98,1.2],gt:[.61,1.42,-1.02,.2],wheels:[1.52,-1.42],r:.355,len:4.98,hw:.915,chrome:!0},mitti:{st:[[-1.78,.68,.4,.9,.94],[-1.72,.77,.28,1,1.02],[-1.2,.8,.22,1,1.02],[0,.8,.2,.97,.99],[.8,.8,.2,.95,1],[1.3,.78,.23,.9,.95],[1.66,.73,.3,.78,.82],[1.79,.62,.38,.64,.67]],gb:[.74,.98,-1.7,.95],gt:[.57,1.47,-1.38,.25],wheels:[1.12,-1.15],r:.285,len:3.6,hw:.8},mikrobus:{st:[[-1.76,.66,.36,1.05,1.08],[-1.72,.71,.28,1.12,1.14],[-.8,.73,.24,1.12,1.14],[.6,.73,.24,1.12,1.14],[1.35,.73,.25,1.08,1.12],[1.62,.7,.3,.98,1.02],[1.72,.62,.36,.86,.88]],gb:[.68,1.1,-1.7,1.5],gt:[.6,1.76,-1.62,1.12],wheels:[1.12,-1.08],r:.27,len:3.5,hw:.73}};function pg(r){let[t,e,i,n]=r.gb,[s,a,o,l]=r.gt,h=[t,e,n],c=[-t,e,n],u=[-t,e,i],d=[t,e,i],p=[s,a,l],m=[-s,a,l],x=[-s,a,o],f=[s,a,o],g=ug([[c,h,p,m],[d,u,x,f],[h,d,f,p],[u,c,m,x]]),v=(T,I)=>{let F=[[s+.035,a-.04+I],[s,a+.035+I],[s*.5,a+.07+I],[0,a+.08+I]];return[...F,...F.slice(0,3).reverse().map(([C,z])=>[-C,z])].map(([C,z])=>[C,z,T])},_=[[o-.06,-.035],[o+.08,0],[l-.1,0],[l+.06,-.035]].map(([T,I])=>v(T,I)),M=[[Lo(_,0,6),K(0,0,0)],[Do(_[0],!1),K(0,0,0)],[Do(_[3],!0),K(0,0,0)]],b=[];for(let T of[1,-1]){M.push([Dt.box,dc([T*t,e-.02,n],[T*s,a,l],.055,.07)]),M.push([Dt.box,dc([T*t*.99,e-.02,i+.06],[T*s,a,o+.03],.07,.2)]);let I=(i+n)/2-.1;b.push([Dt.box,dc([T*t*1.002,e,I],[T*(s+.012),a,(o+l)/2],.03,.09),Hn])}return{glass:g,paint:M,rest:b}}function No(r,t,e=0,i=!1){if(i)return le([[ne(1,1,11),K(0,0,0,0,r,t,r,0,Math.PI/2),1710620],[ne(1,1,7),K(0,0,0,0,r*.64,t+.02,r*.64,0,Math.PI/2),zd]]);let n=[[ne(1,1,22),K(0,0,0,0,r,t,r,0,Math.PI/2),1710620]],s=[zd,2763824,14201418][e],a=[8,5,10][e];for(let o of[1,-1]){n.push([ne(1,1,22),K(o*(t/2+.001),0,0,0,r*.68,.012,r*.68,0,Math.PI/2),3356218]);for(let l=0;l<a;l++){let h=l/a*Math.PI*2;n.push([Dt.box,K(o*(t/2+.012),Math.sin(h)*r*.33,Math.cos(h)*r*.33,0,.016,r*.13,r*.66,-h),s])}n.push([ne(1,1,12),K(o*(t/2+.02),0,0,0,r*.16,.02,r*.16,0,Math.PI/2),s]),n.push([new Zi(r*.66,r*.05,6,24),K(o*(t/2+.01),0,0,Math.PI/2),s])}return le(n)}function Uo(r,t){let e=dg[r],i=e.st.map(cg),n=K(0,0,0),s=pg(e),a=e.st[e.st.length-1][0],o=e.st[0][0],l=r==="mikrobus",h=[[Lo(i,0,4),n],[Lo(i,4,8),n],[Lo(i,8,12),n],[Do(i[0],!1),n],[Do(i[i.length-1],!0),n],...s.paint],c=[[s.glass,n,1450797],...s.rest],u=Dt.box,d=e.hw,p=t?Dt.gem:Dt.sphere,m=l?.78:a>2?.665:.68,x=a-.11;for(let f of[1,-1]){t||c.push([p,K(f*d*.66,m,x+0,f*.42,.235,.095,.13),2830648]),c.push([p,K(f*d*.655,m,x+.03,f*.42,.2,.074,.128),15397883],[p,K(f*d*.86,m,x-.005,f*.75,.085,.062,.075),16758344]),c.push([u,K(f*d*.68,l?.95:.82,o+.02,0,d*.4,l?.26:.15,.1),11735578]),c.push([u,K(f*d*.6,l?.8:.74,o+0,0,d*.22,.05,.1),15921902]),h.push([p,K(f*(d+.1),e.gb[1]+.05,e.gb[3]-.32,0,.1,.075,.07)]);for(let g of e.wheels)c.push([ne(1,1,t?9:24),K(f*(d-.06),e.r+.01,g,0,e.r+.075,.135,e.r+.075,0,Math.PI/2),789774]),t||h.push([new Zi(e.r+.085,.022,6,20,Math.PI),K(f*(d+.004),e.r+.01,g,Math.PI/2)]);for(let g of[e.gb[3]-.25,(e.gb[2]+e.gb[3])/2-.1,e.gb[2]+.45])c.push([u,K(f*(d+.001),.62,g,0,.012,.62,.012),2237480]);if(!t)for(let g of[(e.gb[2]+e.gb[3])/2-.02,e.gb[2]+.6])c.push([u,K(f*(d+.008),.82,g,0,.03,.03,.15),e.chrome?Po:Hn]);c.push([u,K(f*(d-.01),.24,0,0,.05,.08,e.wheels[0]-e.wheels[1]-.8),Hn])}c.push([u,K(0,m-.035,a-.035,0,d*.86,.15,.1),Hn]);for(let f=0;f<(t?1:4);f++)c.push([u,K(0,m-.09+f*.038,a+.018,0,d*.84,.012,.012),Po]);if(c.push([u,K(0,m+.05,a+.01,0,d*.9,.022,.03),Po]),c.push([u,K(0,.345,a-.055,0,d*1.2,.11,.16),Hn],[u,K(0,.36,o+.06,0,d*1.5,.14,.16),Hn]),e.chrome&&c.push([u,K(0,.78,o+0,0,d*.9,.03,.05),Po]),t)for(let f of[1,-1])for(let g of e.wheels)c.push([No(e.r,.2,0,!0),K(f*(d-.07),e.r,g)]);return{paint:le(h),rest:le(c),t:e}}function Gd(){let r=Dt.box,t=[[r,K(0,.95,0,0,2.4,1.1,10)],[r,K(0,2.72,0,0,2.36,.3,9.9)],[r,K(0,2.9,.5,0,1.6,.22,5)]],e=[[r,K(0,2.03,0,0,2.34,1.1,9.94),1780275]];for(let i of[1,-1]){for(let n=0;n<6;n++)t.push([r,K(i*1.175,2.03,-4.6+n*1.84,0,.04,1.1,.12)]);e.push([r,K(i*.85,.75,5,0,.4,.2,.06),16186367],[r,K(i*.95,.85,-5,0,.3,.3,.06),11735578],[r,K(i*1.195,.72,0,0,.02,.14,9.8),16777215]);for(let n of[3.1,-2.9])e.push([No(.48,.3,0,!0),K(i*1.08,.48,n)],[ne(1,1,11),K(i*1.16,.5,n,0,.58,.1,.58,0,Math.PI/2),789774])}return e.push([r,K(0,.45,0,0,2.42,.14,10.05),Hn]),{paint:le(t),rest:le(e),t:{len:10,hw:1.2}}}var fc=new Map,Vn=(r,t)=>(fc.has(r)||fc.set(r,t()),fc.get(r));function Wd(r,t,e){return Vn("uv"+r.uuid+t+"_"+e,()=>{let i=r.clone(),n=i.attributes.uv;for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)*t,n.getY(s)*e);return i})}var ci=(r,t,e=1,i=1)=>Vn(`pl${r}_${t}_${e}_${i}`,()=>Wd(new Kt(r,t).rotateX(-Math.PI/2),e,i)),fg=r=>Vn("dome"+r,()=>{let t=[],e=[],i=r?r*2:20,n=8;for(let a=0;a<=n;a++)for(let o=0;o<=i;o++){let l=a/n,h=o/i*Math.PI*2,c=r?1+.06*Math.abs(Math.sin(h*r/2)):1,u=Math.pow(Math.max(0,1-l*l),.56)*c*(1+.07*Math.sin(l*3)),d=l*1.02+.16*l**7;t.push(Math.cos(h)*u,d,Math.sin(h)*u)}for(let a=0;a<n;a++)for(let o=0;o<i;o++){let l=a*(i+1)+o,h=l+1,c=l+i+1,u=c+1;e.push(l,c,h,h,c,u)}let s=new Xt;return s.setAttribute("position",new gt(t,3)),s.setIndex(e),s.computeVertexNormals(),s});function Xd(r,t,e){r.moveTo(-t/2,0),r.lineTo(-t/2,e*.58),r.quadraticCurveTo(-t/2,e*.84,0,e),r.quadraticCurveTo(t/2,e*.84,t/2,e*.58),r.lineTo(t/2,0),r.closePath()}var mg=(r,t,e,i,n)=>Vn(`po${r}_${t}_${e}_${i}_${n}`,()=>{let s=new fn;s.moveTo(-r/2,0),s.lineTo(r/2,0),s.lineTo(r/2,t),s.lineTo(-r/2,t),s.closePath();let a=new Cn;Xd(a,i,n),s.holes.push(a);let o=new gr(s,{depth:e,bevelEnabled:!1,curveSegments:10}),l=o.attributes.uv;for(let h=0;h<l.count;h++)l.setXY(h,l.getX(h)/5,l.getY(h)/5);return o}),Hd=(r,t)=>Vn(`ar${r}_${t}`,()=>{let e=new fn;return Xd(e,r,t),new vr(e,10)});function gg(){let r=new Xt,t=[-.5,0,.5],e=[.5,0,.5],i=[.5,0,-.5],n=[-.5,0,-.5],s=[-.25,1,0],a=[.25,1,0];return r.setAttribute("position",new gt([t,e,a,t,a,s,i,n,s,i,s,a,e,i,a,n,t,s].flat(),3)),r.computeVertexNormals(),r}var Vd=uc.map((r,t)=>{let e=new Kt(8,4),i=e.attributes.uv,n=t%2/2,s=1-(Math.floor(t/2)+1)/4;for(let a=0;a<i.count;a++)i.setXY(a,n+i.getX(a)/2,s+i.getY(a)/4);return e}),xg={s:0,e:Math.PI/2,n:Math.PI,w:-Math.PI/2},yi=class{constructor(t,e,i,n="s",s=.15){this.w=t,this.cx=e,this.cz=i,this.ry=xg[n],this.L=K(e,s,i,this.ry),this.swap=n==="e"||n==="w"}add(t,e,i,n,s){return this.w.batch.add(t,e,new St().multiplyMatrices(this.L,i),n,s),this}box(t,e,i,n,s,a,o,l={}){return this.add(l.key||"v",Dt.box,K(t,e+s/2,i,l.ry||0,n,s,a,l.rx||0,l.rz||0),o,l.far)}cyl(t,e,i,n,s,a,o,l={}){return this.add(l.key||"v",ne(n,s,l.seg||14),K(t,e+a/2,i,0,1,a,1,l.rx||0,l.rz||0),o,l.far)}drum(t,e,i,n,s){return this.add("tile",Wd(ne(1,1,28),Math.max(3,Math.round(n*1.2)),Math.max(1,Math.round(s/4))),K(t,e+s/2,i,0,n,s,n))}ball(t,e,i,n,s){return this.add("v",n<.5?Dt.gem:Dt.ball,K(t,e,i,0,n,n,n),s)}dome(t,e,i,n,s,a={}){return this.add("v",fg(a.ribs||0),K(t,e,i,0,n,n*(a.h||1),n),s),this.cyl(t,e+n*(a.h||1)*1.17,i,.02*n,.035*n,n*.32,14200906,{seg:6})}walls(t,e,i,n,s,a,o=16777215,l=13,h=12,c=0){return this.add(t,ac(n,s,a,l,h),K(e,c,i),o),this.box(e,c+s,i,n+.5,.5,a+.5,9341572)}portal(t,e,i,n,s,a,o,l="tile",h=16777215,c=0){return this.add(l,mg(i,n,s,a,o),K(t,c,e-s/2),h),this.box(t,c,e-s/2+.15,a*1.05,o,.3,2574950),this.add("v",Hd(a*.42,o*.5),K(t,c,e-s/2+.34),7029542)}minaret(t,e,i,n=1.7,s=14268810){this.cyl(t,0,e,n*.68,n,i,s,{seg:18});for(let a of[.3,.55,.8])this.drum(t,i*a,e,n*(1.03-.32*a),i*.035);return this.cyl(t,i,e,n*.98,n*.7,i*.03,15853260),this.cyl(t,i*1.03,e,n*.55,n*.55,i*.08,15853260),this.dome(t,i*1.11,e,n*.66,2073517,{ribs:12}),this.circ(t,e,n)}m(...t){return K(...t)}arch(t,e){return Hd(t,e)}wallsUnit(t,e,i){return Vn(`wu${t}_${e}_${i}`,()=>ac(t,e,i,16,14))}hip(){return Vn("hip",gg)}shop(t,e,i,n=0){return this.add("shops",Vd[t%Vd.length],K(e,2,i,n))}tree(t,e,i=1,n=0){let s=new A(t,0,e).applyMatrix4(this.L);return this.w.tree(s.x,s.z,i,n),this}col(t,e,i,n){let s=new A(t,0,e).applyMatrix4(this.L);return this.w.colliders.box(s.x,s.z,this.swap?n:i,this.swap?i:n),this}circ(t,e,i){let n=new A(t,0,e).applyMatrix4(this.L);return this.w.colliders.circle(n.x,n.z,i),this}sign(t,e,i,n,s,a,o={}){let l=Ns(t,{w:512,h:Math.max(64,Math.round(512*a/s)),...o}),h=new Tt(new Kt(s,a),new pe({map:l,emissive:16777215,emissiveMap:l,emissiveIntensity:.13}));return this.w.signs.push(h.material),h.applyMatrix4(new St().multiplyMatrices(this.L,K(e,i,n,o.ry||0))),h.updateMatrixWorld(),this.w.root.add(h),this.w.cull.push({mesh:h,x:h.position.x,z:h.position.z,r:s,max:60+s*22}),this}car(t,e,i,n,s){let a=Math.abs(Math.sin(n))>.7,o=new A(e,0,i).applyMatrix4(this.L),l=a!==this.swap;return this.w.parked.push({type:t,x:o.x,y:o.y,z:o.z,h:this.ry+n,color:s}),this.w.shade(o.x,o.z,l?5.8:2.9,l?2.9:5.8),this.col(e,i,a?4.4:1.8,a?1.8:4.4)}};var Fo=2073517,Di=14466444,Ae=15986920,jd=14200906,qd=[16053490,16053490,12172996,2303531,8199970,2572398];function mc(r){let t={key:"far",far:!0};for(let e=0;e<3;e++){let i=e/3*Math.PI*2+Math.PI/2;for(let n=0;n<8;n++){let s=(n+.5)/8,a=21*(1-s)+3.2;r.box(Math.cos(i)*a,n*9,Math.sin(i)*a,4.2-s*1.6,9.4,4.2-s*1.6,15330800,{...t,ry:-i,rz:.284})}r.circ(Math.cos(i)*21,Math.sin(i)*21,4)}r.cyl(0,0,0,3.4,5.2,118,14936300,{...t,seg:12}),r.circ(0,0,6);for(let[e,i,n,s]of[[66,6,3,Ae],[69,11,5,3121092],[74,9.4,4,Ae],[78,7,3,3121092],[104,6.4,3.4,3121092],[107.4,5,2.4,Ae]])r.cyl(0,e,0,i,i*.9,n,s,{...t,seg:24});for(let e=0;e<7;e++)r.cyl(0,118+e*11,0,1.7-e*.2,1.9-e*.2,11,e%2?16053492:13120043,{...t,seg:8});r.cyl(0,0,0,27,28,.5,13617339,{seg:32}),r.sign(["TOŞKENT TELEMINORASI"],0,3.2,41,22,3);for(let e=-4;e<=4;e++)e&&r.tree(e*10,42,1,2)}function Yd(r){r.cyl(0,0,0,15,15.5,.4,13221806,{seg:36}),r.box(0,.4,0,7,4.2,4,9194040),r.box(0,4.6,0,6,.5,3.4,7222567);let t=5986893;r.cyl(0,6.6,0,.95,.95,3.4,t,{rz:Math.PI/2}),r.cyl(1.9,7.2,0,.5,.75,2,t,{rz:-.6}),r.box(2.9,8.3,0,1.5,.7,.55,t,{rz:-.4});for(let[e,i]of[[-1.3,.5],[-1.3,-.5],[1.2,.5]])r.cyl(e,5.1,i,.18,.22,2,t);r.box(1.75,6.6,-.5,1.2,.3,.3,t,{rz:.5}),r.cyl(-.2,8,0,.5,.6,1.6,t),r.dome(-.2,10,0,.38,t),r.cyl(-.2,9.5,0,.3,.3,.6,t),r.box(.55,9.2,.5,1.6,.22,.22,t,{rz:.35}),r.circ(0,0,4.6);for(let e=0;e<22;e++){let i=e/22*Math.PI*2;r.tree(Math.cos(i)*30,Math.sin(i)*30,1.25),r.tree(Math.cos(i)*42,Math.sin(i)*42,1.1)}for(let e=0;e<12;e++){let i=e/12*Math.PI*2;r.box(Math.cos(i)*19,0,Math.sin(i)*19,2,.5,.6,8015404,{ry:-i+Math.PI/2})}}function Zd(r){for(let t=-4;t<=4;t++){let e=t*.095,i=Math.sin(e)*78,n=62-Math.cos(e)*78;r.add("panjara",r.wallsUnit(8,54,12),r.m(i,5,n,e)),r.box(i,59,n,8,1.4,12.6,Ae,{ry:e}),r.box(i,0,n,8,5,11,3559519,{ry:e})}r.col(0,-14,66,16),r.box(0,4.6,-4,30,.8,12,Ae);for(let t=-3;t<=3;t++)r.cyl(t*4.4,0,1,.3,.3,4.6,Ae,{seg:8});r.sign(["ÖZBEKISTON MEHMONXONASI"],0,6.6,2.1,26,2.2,{bg:"#7a1f1c"});for(let t=-4;t<=4;t++)r.tree(t*10,36,1.1)}function Jd(r){r.box(0,0,0,78,.5,12,14275526);for(let t=0;t<16;t++){let e=-37.5+t*5+(t>7,0);for(let i of[-3.6,3.6])r.cyl(e,.5,i,.55,.62,11,Ae,{seg:12});r.circ(e,3.6,.7),r.circ(e,-3.6,.7)}r.box(0,11.5,0,80,2,10,Ae),r.box(0,13.5,0,16,3,8,Ae);for(let t=-3;t<=3;t++){let e=17+Math.cos(t)*1.5;r.box(t*2.4,e,0,.5,.4,2.2,14673386,{rx:.3}),r.box(t*2.4,e+.5,0,3,.12,.8,14673386,{rz:t*.12})}r.cyl(0,0,28,9,9.4,.8,12433064,{seg:32}),r.cyl(0,.5,28,8.3,8.3,.35,5744056,{seg:32});for(let t=0;t<9;t++)r.cyl(Math.cos(t*.7)*5,.8,28+Math.sin(t*.7)*5,.05,.22,4.5,15136507,{seg:6});r.circ(0,28,9);for(let t=-4;t<=4;t++)r.tree(t*10.5,-26,1.2),r.tree(t*10.5,-40,1.1,2),Math.abs(t)>1&&r.tree(t*10.5,40,1)}function Kd(r){r.walls("glass",-20,-14,24,128,24,16777215,26,26),r.box(-20,128,-14,18,9,18,14674158),r.cyl(-20,137,-14,.2,.7,16,Ae,{seg:6}),r.walls("glass",24,-22,20,82,26,14149362,26,26),r.walls("glass",26,18,26,54,18,15260088,26,26),r.walls("modern",-26,26,30,26,14),r.col(-20,-14,25,25).col(24,-22,21,27).col(26,18,27,19).col(-26,26,31,15),r.sign(["TOŞKENT CITY"],-20,8,-1.9,18,3,{bg:"#0d2a3a"});for(let t=-4;t<=4;t++)r.tree(t*10.5,42,.9)}function $d(r){r.cyl(0,0,-6,31,32,6,15326402,{seg:40}),r.drum(0,6,-6,30.6,3.4),r.dome(0,9.4,-6,30,Fo,{ribs:32,h:.56}),r.circ(0,-6,32.5);for(let t=0;t<16;t++){let e=t/16*Math.PI*2;r.add("v",r.arch(3.6,4.6),r.m(Math.sin(e)*32.1,.2,-6+Math.cos(e)*32.1,e),3495275)}for(let t of[-38,-28,28,38])r.walls("brick",t,36,9,5,9,16777215,13,12),r.dome(t,5.5,36,4.2,Fo,{ribs:12}),r.col(t,36,9,9);r.sign(["ÇORSU BOZORI"],0,7.6,25.8,20,2.8);for(let t=0;t<9;t++){let e=-20+t*5;r.box(e,0,38,3.4,.9,1.6,9067059),r.box(e,2.3,38,4,.12,2.4,[13715758,15180317,3116887][t%3]);for(let i=0;i<5;i++)r.ball(e-1.2+i*.6,1.1,38,.24,[14701867,15253803,7319098,12003402][(t+i)%4])}r.col(0,38,46,2.4)}function Qd(r){r.walls("brick",0,-14,44,11,26,16245693,40,12),r.portal(0,.5,17,18,5,9.5,13),r.col(0,-13,46,30);for(let t of[-14,14])r.drum(t,11,-14,6.2,5),r.dome(t,16,-14,6.6,Fo,{ribs:20}),r.portal(t*1.25,-.6,9,9,1.6,5.5,6.6,"v",Di);r.minaret(-31,6,42,2.4),r.minaret(31,6,42,2.4),r.sign(["HAZRATI IMOM"],0,1.9,40,14,2),r.box(0,0,40.2,14.4,3,.3,Di);for(let t of[-40,-30,-20,20,30,40])r.tree(t,30,.9),r.tree(t,41,1,2)}function gc(r,t,e,i){for(let n=0;n<40;n++){let s=n/40*Math.PI*2,a=Math.cos(s)*40,o=Math.sin(s)*34-3,l=Math.atan2(Math.cos(s)*34,Math.sin(s)*40);r.box(a,0,o,6.8,15,1.2,n%2?e:Ae,{ry:l,rx:.16}),r.box(a*.9,13.4,(o+3)*.9-3,6.6,.5,9,Ae,{ry:l,rx:-.12}),r.box(a*.82,2,(o+3)*.82-3,5.6,6,6,i,{ry:l,rx:-.5})}r.box(0,0,-3,44,.1,32,5218378),r.col(0,-3,82,70),r.sign([t],0,9,32.6,26,3.4)}function xc(r,t){r.walls("panjara",0,-12,74,14,20,16777215,16,14),r.walls("modern",0,-12,26,20,22),r.portal(0,.8,24,20,3,15,15,"v",Ae),r.col(0,-11,76,24),r.cyl(0,17.6,2.6,1.7,1.7,.4,16777215,{rx:Math.PI/2,seg:24}),r.box(0,17.6,2.9,.16,1.3,.1,1118481),r.box(.45,17.5,2.9,.9,.16,.1,1118481),r.sign([t],-24,11.6,-1.7,22,2.6);for(let e=0;e<6;e++)r.car(["sedan","mitti","mikrobus"][e%3],-28+e*11.2,22,e%2?0:Math.PI,qd[e]);for(let e=-4;e<=4;e++)Math.abs(e)>1&&r.tree(e*10,40,1);for(let e=-2;e<=2;e++)r.box(e*17,.3,-34,16.4,3.4,3,e===2?1935971:15791091);r.box(0,1.9,-34,84.6,.9,3.06,1867654),r.col(0,-34,86,4)}function vc(r,t){r.walls("modern",0,-16,72,18,16,16774370),r.walls("modern",-30,6,14,14,28,16774370),r.walls("modern",30,6,14,14,28,16774370),r.col(0,-16,73,17).col(-30,6,15,29).col(30,6,15,29);for(let e=-3;e<=3;e++)r.cyl(e*4,0,-4,.6,.7,14,Ae);r.box(0,14,-5,30,2.4,6,Ae),r.sign([t],0,15.2,-1.9,24,2.2),r.cyl(0,0,24,6,6.4,.7,12433064,{seg:28}),r.cyl(0,.5,24,5.4,5.4,.3,5744056,{seg:28}),r.circ(0,24,6.4);for(let e=-4;e<=4;e++)Math.abs(e)>1&&r.tree(e*10,41,1,e%2?0:2)}function tp(r){let t=[15228794,5143512,15905594,5813387,11562185];r.walls("modern",0,-14,34,12,16,16771567),r.portal(0,-4,12,15,4,6.5,9.5,"v",16242654),r.col(0,-12,40,22);for(let[e,i,n,s]of[[-17,-6,22,0],[17,-6,22,1],[-10,-20,30,2],[10,-20,27,4],[0,-14,38,1]])r.cyl(e,0,i,3.2,3.5,n,Ae,{seg:16}),r.cyl(e,n,i,.1,4.4,9,t[s],{seg:16}),r.cyl(e,n-1,i,3.8,3.8,1,t[s],{seg:16});for(let e=0;e<6;e++)for(let i of[-1,1]){let n=i*38,s=-38+e*13;r.walls("modern",n,s,11,8+e%3*2,12,[16767426,14281983,16773314,14939610][e%4]),r.box(n,8.5+e%3*2,s,12,2.4,13,t[(e+i+1)%5]),r.col(n,s,11,12)}r.sign(["MAGIC CITY"],0,16.4,-1.8,13,2.6,{bg:"#6a2f8f"});for(let e of[-22,-12,12,22])r.tree(e,38,.9)}function ep(r){r.walls("brick",0,-12,40,9,24,15980710,40,12),r.portal(0,2,18,19,6,10,14),r.col(0,-10,42,30),r.cyl(0,9,-13,10,10.4,3,Di,{seg:32}),r.drum(0,12,-13,9.6,5),r.dome(0,17,-13,10.4,2329028,{ribs:28,h:1.1});for(let t of[-15,15])r.portal(t,.4,9,8.5,1.6,5.4,6.4,"v",Di),r.dome(t,9.5,-12,4,Di);r.minaret(-27,4,27,1.9),r.sign(["KÖK GUMBAZ MASJIDI"],0,1.9,38,16,2),r.box(0,0,38.2,16.4,3,.3,Di);for(let t of[-38,-28,-18,18,28,38])r.tree(t,34,.95,t%4?0:2)}function ip(r){r.walls("brick",0,-10,50,8,34,15123597,40,12),r.portal(0,8.4,15,15,4,8.5,11,"brick",15849124),r.col(0,-9,52,38);for(let t=-2;t<=2;t++)for(let e=0;e<3;e++)r.cyl(t*9.4,8.4,-21+e*11,3.8,3.8,.8,Di),r.dome(t*9.4,9.2,-21+e*11,3.7,t===0&&e===1?2329028:Di,{h:.8});r.sign(["ODINA MASJIDI"],0,1.8,38,14,1.8),r.box(0,0,38.2,14.4,2.8,.3,Di),r.minaret(31,10,24,1.8);for(let t of[-36,-24,24,36])r.tree(t,36,.95)}var np=r=>_c(r,"OLOY BOZORI");function _c(r,t){for(let e=-3;e<=3;e++)for(let i of[-22,-8])r.walls("brick",e*11,i,10.6,6,13.6,15782816,20,12),r.dome(e*11,6.5,i,4.6,(e+i)%2?Di:Fo,{ribs:14});r.col(0,-15,78,29),r.portal(0,.4,12,13,3,7,9.5),r.sign([typeof t=="string"?t:"QARŞI BOZORI"],-20,5.2,-1,15,2);for(let e=0;e<12;e++){let i=-33+e*6;r.box(i,0,18,4,.9,2,9067059),r.box(i,2.4,18,5,.12,3,[13715758,15180317,3116887,3108776][e%4]);for(let n of[-2.2,2.2])r.cyl(i+n,0,19,.05,.05,2.4,5592405,{seg:5});for(let n=0;n<6;n++)r.ball(i-1.5+n*.6,1.1,18,.27,[15253803,7319098,14701867][(e+n)%3])}r.col(0,18,72,2.6);for(let e=-4;e<=4;e++)r.tree(e*10,38,.9)}function rp(r,t){r.cyl(0,0,0,10,10.4,.8,12433064,{seg:32}),r.cyl(0,.5,0,9.3,9.3,.35,5744056,{seg:32});for(let e=0;e<12;e++)r.cyl(Math.cos(e*.52)*6,.8,Math.sin(e*.52)*6,.05,.2,3.4,15136507,{seg:6});r.cyl(0,.8,0,.1,.5,7,15136507,{seg:8}),r.circ(0,0,10.2);for(let e=0;e<46;e++){let i=t()*6.28,n=16+t()*28;r.tree(Math.cos(i)*n,Math.sin(i)*n,.85+t()*.6,t()>.8?2:0)}for(let e=0;e<10;e++){let i=e/10*6.283;r.box(Math.cos(i)*13,0,Math.sin(i)*13,2,.5,.6,8015404,{ry:-i+Math.PI/2})}}function sp(r,t,e=1,i=48){let n=i-9,s=()=>ie(t,[16777215,16115407,14937327,16178379]);if(t()>.45){let a=()=>12*Math.max(1,Math.round((1+t()*1.6)*e))+.2;for(let l of[-n,n]){let h=a(),c=i*1.5;r.walls("panel",0,l,c,h,12,s()),r.col(0,l,c,12);for(let u=0;u<4;u++)t()>.35&&r.shop(Math.floor(t()*8),-c/2+9+u*(c-18)/3,l+Math.sign(l)*6.07,l>0?0:Math.PI)}let o=a();r.walls("panel",n,0,12,o,i*.9,s()),r.col(n,0,12,i*.9);for(let l=0;l<5;l++)r.car(ie(t,["sedan","mitti","mikrobus"]),-i*.55+l*6,-8,Math.PI/2*(t()>.5?0:2),ie(t,qd))}else{let a=i*.52;for(let[o,l]of[[-a,-a],[a,-a],[-a,a],[a,a]]){let h=12*Math.max(1,Math.round((1.2+t()*3)*e))+.2,c=ie(t,["modern","modern","panel",e>.8?"glass":"brick"]);r.walls(c,o,l,24,h,22,s(),c==="glass"?26:13,c==="glass"?26:12),r.col(o,l,24,22),r.box(o,h+.5,l,7,3,7,12104360),r.shop(Math.floor(t()*8),o-6,l+11.07*Math.sign(l),l>0?0:Math.PI),r.shop(Math.floor(t()*8),o+4,l+11.07*Math.sign(l),l>0?0:Math.PI)}}for(let a=0;a<12;a++)r.tree((t()-.5)*i*.9,(t()-.5)*i*.8,.7+t()*.5)}function ap(r,t,e=43){let n=e*2/3;for(let s=0;s<3;s++)for(let a of[-1,1]){let o=-e+n*(s+.5),l=a*e/2,h=ie(t,[15127211,15787213,14467734,15325636]),c=ie(t,[9124652,3829130,5077586,10132896]),u=a*(e-1);r.box(o,0,u,n-.3,2.5,.4,h),r.box(o-n/2+.3,0,l,.4,2.3,e-2,h),r.box(o,0,u+a*.05,3.4,2.9,.5,ie(t,[2064294,2788467,8014632])),r.box(o,2.9,u,4,.35,.9,15985366);let d=n*.66,p=e*.44,m=o+n*.1,x=l-a*e*.16;r.walls("brick",m,x,d,3.4,p,16773336,13,12),r.add("v",r.hip(),r.m(m,3.9,x,0,d*1.12,2.6,p*1.15),c),r.tree(o-n*.3,l+a*e*.2,.7+t()*.4),t()>.5&&r.tree(o+n*.28,l+a*e*.3,.65)}r.box(e-.2,0,0,.4,2.3,e*2-2,15127211),r.col(0,0,e*2,e*2)}function yc(r,t){r.walls("modern",0,-18,70,18,16,15923451),r.walls("modern",-28,4,14,10,28,15923451),r.col(0,-18,71,17).col(-28,4,15,29),r.box(10,6,-4,26,.8,14,2789301);for(let e of[-1,21])r.cyl(e,0,1,.3,.3,6,Ae,{seg:8}),r.circ(e,1,.4);r.box(0,19.5,-10.4,1.5,5,.5,1870411),r.box(0,21.25,-10.4,5,1.5,.5,1870411),r.sign([t],6,8.2,3.1,24,2.6,{bg:"#0f6f8f"}),r.sign(["QABUL"],10,5.1,-9.8,6,1.4,{bg:"#1c8a4b"});for(let e of[26,32])r.car("mikrobus",e,14,Math.PI,16185076);for(let e of[-38,-14,30,40])r.tree(e,38,1)}function Mc(r){r.walls("panjara",0,-14,64,15,26,16774102,16,14),r.portal(0,1.6,22,20,4,13,15,"v",16445658),r.col(0,-13,66,32);for(let t of[-22,22])r.cyl(t,15,-12,6.2,6.4,3,16445658,{seg:24}),r.dome(t,18,-12,6.2,jd,{ribs:16});r.cyl(0,20,-10,7.6,7.8,3,16445658,{seg:24}),r.dome(0,23,-10,7.6,jd,{ribs:20});for(let t=-5;t<=5;t++)Math.abs(t)>2&&r.cyl(t*5.6,0,.4,.55,.65,12,Ae,{seg:12});r.sign(["TÖYXONA"],0,17.4,1.75,15,2.6,{bg:"#8a1f3d"}),r.cyl(0,0,22,7,7.4,.8,15326402,{seg:28}),r.cyl(0,.5,22,6.4,6.4,.35,5744056,{seg:28}),r.cyl(0,.8,22,.1,.5,5.5,15136507,{seg:8}),r.circ(0,22,7.2);for(let t of[-34,-24,24,34])for(let e of[12,26,40])r.cyl(t,0,e,.9,1.1,1,15326402,{seg:10}),r.ball(t,1.5,e,1,[14697851,16052464,15905594][(t+e)%3===0?0:e%3]),r.circ(t,e,1)}var bc=8,_g=12,Sc=7,op=2,Us=20,Or={toshkent:{key:"toshkent",name:"Toşkent",x0:-360,z0:-360,n:7,B:120,limit:60},qarshi:{key:"qarshi",name:"Qarşi",x0:-220,z0:1660,n:5,B:110,limit:60}};var Br=[1556,1604],yg={toshkent:{"3,0":["Teleminora","s",mc],"2,2":["Toşkent City","s",Kd],"3,2":["Amir Temur xiyoboni","w",Yd],"4,2":["Özbekiston mehmonxonasi","w",Zd],"2,3":["Mustaqillik maydoni","e",Jd],"0,2":["Çorsu bozori","e",$d],"1,1":["Hazrati Imom","s",Qd],"4,4":["Magic City","n",tp],"0,4":["Milliy stadion","e",r=>gc(r,"MILLIY STADION",3108776,2850752)],"5,3":["Şimoliy vokzal","w",r=>xc(r,"ŞIMOLIY VOKZAL")],"5,0":["TATU","s",r=>vc(r,"TATU")],"1,5":["Çilonzor","n"],"4,0":["Yunusobod","s"],"3,5":["Sergeli","n"],"5,5":["Yaşnobod","n"],"5,1":["Mirzo Uluğbek","w"],"0,0":["Olmazor","e"],"1,3":["Oloy bozori","n",np],"3,3":["Milliy boğ","n","bog"],"2,4":["Şahar şifoxonasi","e",r=>yc(r,"ŞAHAR ŞIFOXONASI"),"hospital"],"1,2":["Töyxona","s",Mc,"wedding"]},qarshi:{"2,0":["Kök Gumbaz masjidi","w",ep],"1,1":["Qarşi bozori","e",_c],"2,1":["Odina masjidi","s",ip],"1,2":["Markaziy boğ","n","bog"],"3,2":["Nasaf stadioni","w",r=>gc(r,"NASAF STADIONI",15774237,2379936)],"2,3":["Qarşi vokzali","n",r=>xc(r,"QARŞI VOKZALI")],"3,0":["Qarşi universiteti","s",r=>vc(r,"QARŞI DAVLAT UNIVERSITETI")],"0,3":["Eski şahar","e"],"0,1":["Nasaf mahallasi","s"],"3,1":["Viloyat şifoxonasi","w",r=>yc(r,"VILOYAT ŞIFOXONASI"),"hospital"],"0,2":["Töyxona","n",Mc,"wedding"]}},lp=(r,t)=>(r%t+t)%t,Oo=class{constructor(t,e){this.lite=e,this.root=new te,t.add(this.root),this.batch=new Gn,this.colliders=new Io,this.cull=[],this.nodes=[],this.edges=[],this.pois=[],this.police=[],this.signs=[],this.pools=[],this.shades=[],this.parked=[],this.blocks=[],this.trees=new Map,this.carCache=new Map,this.tex=Od(e),this.makeMaterials();for(let i of Object.values(Or))this.buildCity(i);this.buildHighway(),this.buildGround(),this.buildOutskirts(),this.cull.push(...this.batch.build(this.mats,this.root)),this.buildTrees(),this.buildLamps(),this.buildPools(),this.buildShades(),this.root.traverse(i=>{i.matrixAutoUpdate=!1})}makeMaterials(){let t=this.tex,e=(n,s={})=>new pe({map:n,vertexColors:!0,...s}),i=(n,s)=>e(n,{emissiveMap:s,emissive:16777215,emissiveIntensity:0});this.mats={v:e(null),far:e(null,{fog:!1}),road:e(t.road),cross:e(t.cross),zebra:e(t.zebra,{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),walk:e(t.walk),grass:e(t.grass),dry:e(t.dry),cotton:e(t.cotton),water:new Pe({map:t.water,vertexColors:!0,shininess:90,specular:8956603}),panel:i(t.panel,t.panelLit),modern:i(t.modern,t.modernLit),brick:i(t.brick,t.brickLit),panjara:i(t.panjara,t.panjaraLit),tile:e(t.tile),shops:i(t.shops,t.shops),bulb:new pe({vertexColors:!0,emissive:16769704,emissiveIntensity:0}),glass:new Pe({map:t.glass,vertexColors:!0,shininess:70,specular:10075084,emissiveMap:t.glassLit,emissive:16777215,emissiveIntensity:0}),car:new Pe({vertexColors:!0,shininess:80,specular:6710886})}}carGeo(t){return this.carCache.has(t)||this.carCache.set(t,Uo(t,!0)),this.carCache.get(t)}tree(t,e,i,n){let s=Math.floor(t/120)+","+Math.floor(e/120);this.trees.has(s)||this.trees.set(s,[[],[],[]]),this.trees.get(s)[n].push([t,e,i]),this.colliders.circle(t,e,.35);let a=[6.4,3,4.2][n]*i;this.shade(t+.5,e+.4,a,a)}buildCity(t){let{x0:e,z0:i,n,B:s}=t,a=[],o=ge(t.key==="qarshi"?77:21);for(let c=0;c<n;c++)for(let u=0;u<n;u++)a.push(this.nodes.length),this.nodes.push({id:this.nodes.length,x:e+u*s,z:i+c*s,nb:[-1,-1,-1,-1],city:t.key});let l=(c,u,d)=>this.link(c,u,d,t.key);for(let c=0;c<n;c++)for(let u=0;u<n;u++){let d=a[c*n+u];u<n-1&&l(d,0,a[c*n+u+1]),c<n-1&&l(d,1,a[(c+1)*n+u])}for(let c=0;c<n-1;c++)for(let u=0;u<n-1;u++)this.buildBlock(t,u,c,o);let h=t.key==="qarshi"?[[1,1],[3,3]]:[[3,2],[1,3],[5,2],[4,5]];for(let[c,u]of h)this.police.push({x:e+c*s+10.2,z:i+u*s+27,h:Math.PI,city:t.key})}link(t,e,i,n){let s=this.nodes[t],a=this.nodes[i],o=Math.hypot(a.x-s.x,a.z-s.z);s.nb[e]=i,a.nb[(e+2)%4]=t,this.edges.push({a:t,b:i,d:e,len:o,city:n}),this.batch.add("road",ci(16,1,1,(o-16)/16),K((s.x+a.x)/2,0,(s.z+a.z)/2,e%2?0:Math.PI/2,1,1,o-16),16777215)}buildBlock(t,e,i,n){let{B:s}=t,a=t.x0+(e+.5)*s,o=t.z0+(i+.5)*s,l=s/2-_g,h=t.key==="qarshi",c=s-16,u=s/2-10;this.blocks.push({x:a,z:o,h:u});for(let[g,v,_,M]of[[0,-u,c,4],[0,u,c,4],[-u,0,4,c-8],[u,0,4,c-8]])this.batch.add("walk",ci(_,M,_/2,M/2),K(a+g,.15,o+v),h?15916989:16777215);for(let g of[1,-1])this.batch.add("v",Dt.box,K(a,.07,o+g*(c/2-.1),0,c,.18,.24),14934232),this.batch.add("v",Dt.box,K(a+g*(c/2-.1),.07,o,0,.24,.18,c),14934232);let d=yg[t.key][e+","+i],p=d?d[1]:ie(n,["n","s","e","w"]),m=d&&d[2],x=m&&m!=="bog"&&m!==mc;this.batch.add(x?"walk":h?"dry":"grass",ci(l*2,l*2,l/4,l/4),K(a,.15,o),x?15262422:16777215);let f=new yi(this,a,o,p);typeof m=="function"?m(f,n):m==="bog"?rp(f,n):(h?n()>.35:n()>.72)?ap(f,n,l-2):sp(f,n,h?.55:1,l),d&&this.addPoi(d[0],t,a,o,s,p,d[3]||"");for(let g of["n","s","e","w"])this.street(new yi(this,a,o,g),s,h,n,typeof m=="function"&&g===p)}street(t,e,i,n,s){let a=e/2-9.2,o=e/2-20;for(let l=-o;l<=o;l+=i?18:13.5)n()>.12&&!(s&&Math.abs(l)<27)&&t.tree(l+n()*2,a-1.2,.85+n()*.5,i&&n()>.6?1:0);for(let l of[-o*.62,o*.62])t.cyl(l+5,0,a+.7,.07,.11,7.6,7172984,{seg:6}),t.box(l+5,7.4,a+1.7,.12,.1,2.4,7172984),t.box(l+5,7.32,a+2.9,.34,.12,.9,15330800,{key:"bulb"}),this.pool(t,l+5,a+3.4),t.circ(l+5,a+.7,.15)}pool(t,e,i){let n=new A(e,0,i).applyMatrix4(t.L);this.pools.push([n.x,n.z])}addPoi(t,e,i,n,s,a,o){let l=s/2-6,h=s/2-9.8,[c,u,d]={s:[0,1,2],n:[0,-1,0],e:[1,0,1],w:[-1,0,3]}[a];this.pois.push({name:t,tag:o,city:e.key,x:i+c*l,z:n+u*l,px:i+c*h,pz:n+u*h,d})}buildHighway(){let t=Or.toshkent,e=Or.qarshi,i=(c,u)=>this.nodes.find(d=>d.x===c&&d.z===u).id,n=t.z0+(t.n-1)*t.B,s=e.z0;this.highway=[n,s],this.link(i(0,n),1,i(0,s),"yol");let a=new yi(this,0,0,"s",0),o=ge(5);for(let c=n+26;c<s-20;c+=17)if(!(c>Br[0]-14&&c<Br[1]+14))for(let u of[-1,1])o()>.1&&!(u>0&&c>640&&c<730)&&!(u<0&&c>880&&c<960)&&this.tree(u*(13+o()*2),c,.9+o()*.4,1);for(let c=n+60;c<Br[0]-40;c+=96)for(let u of[-1,1])(Math.abs(c-690)>60||u<0)&&this.batch.add(o()>.35?"cotton":"grass",ci(150,88,15,9),K(u*100,-.1,c+44),16777215);let l=(c,u,d)=>{for(let p of[-10,10])a.cyl(p,0,c,.2,.24,7.4,9146774,{seg:8}),a.circ(p,c,.3);a.box(0,7,c,20.4,.3,.3,9146774),a.sign(u,-4.6,6.2,c-.2,8,2.6,{ry:Math.PI}),a.sign(d,4.6,6.2,c+.2,8,2.6)};l(n+44,["QARŞI ↑","Samarqand ↑"],["TOŞKENT","xuş kelibsiz!"]),l(1e3,["QARŞI 1 km ↑"],["TOŞKENT 1 km ↑"]),l(Br[0]-36,["QARŞI KÖPRIGI"],["TOŞKENT ↑","oq yöl!"]),this.buildMetan(new yi(this,40,690,"w",0)),this.buildPost(new yi(this,-30,920,"e",0)),this.buildQovun(new yi(this,20,1240,"w",0)),this.buildQovun(new yi(this,-20,560,"e",0));let h=a;for(let c of[-1,1])h.box(c*11,0,1632,3.4,13,3.4,14861715),h.drum(c*11,10,1632,1.9,1.4),h.dome(c*11,13,1632,2,2073517,{ribs:12}),h.col(c*11,1632,3.4,3.4);h.box(0,10,1632,20,2.6,1.6,14861715),h.sign(["QARŞI"],0,11.3,1631.1,12,2.2,{ry:Math.PI,bg:"#1d5fa8"}),h.sign(["OQ YÖL!"],0,11.3,1632.9,12,2.2,{bg:"#1d5fa8"}),this.police.push({x:-11,z:905,h:Math.PI,city:"yol"}),this.pois.push({name:"Qarşi köprigi",tag:"",city:"qarshi",x:-6,z:1536,px:-10,pz:1536,d:1}),this.buildBridge(a)}buildMetan(t){this.batch.add("cross",ci(60,44,4,3),K(40,-.02,690),16777215),t.box(0,5,0,30,1,14,15988213),t.box(0,5.1,7.05,30.2,.8,.1,1870411);for(let e of[-11,0,11])for(let i of[-4,4])t.cyl(e,0,i,.22,.22,5,13225682,{seg:8}),t.box(e,0,i*.2,1.1,1.9,.7,1870411),t.circ(e,i,.5);t.sign(["METAN"],0,7.6,7.2,12,3,{bg:"#1c8a4b"}),t.walls("modern",0,-18,24,5,8),t.col(0,-18,24,8);for(let e=0;e<10;e++)t.car(["sedan","mitti","mikrobus","sedan"][e%4],-24+e*5.3,11.5,Math.PI/2,[16053490,16053490,12172996,2303531][e%4]);t.sign(["NAVBAT: 2 SOAT"],24,3.4,12.6,6,1.4,{bg:"#fff",fg:"#c8322b"}),t.box(24,0,12.5,.2,4,.1,9146774)}buildPost(t){this.batch.add("cross",ci(30,44,2,3),K(-24,-.02,920),16777215),t.walls("modern",0,-4,18,7,10,15068924),t.col(0,-4,18,10),t.sign(["YPX POSTI"],0,6,1.2,14,2.2),t.box(0,7.4,-4,5,4,5,15331058),t.box(0,8.6,-4,5.1,1.6,5.1,3559519),t.box(0,11.4,-4,6,.4,6,1920928);for(let e of[-16,16])t.box(e,0,12,.5,1.1,.5,13120043),t.box(e,1.1,12,.6,.3,.6,16777215)}buildQovun(t){t.box(0,0,0,5,.8,2.4,9067059),t.box(0,2.5,0,6.4,.12,3.6,13715758);for(let e of[-3,3])for(let i of[-1.5,1.5])t.cyl(e,0,i,.05,.05,2.5,7829367,{seg:5});for(let e=0;e<26;e++)t.add("v",Dt.orb,t.m(-2.1+e%9*.53,.98+Math.floor(e/18)*.3,-.7+Math.floor(e/9)%2*.7,e,.34,.2,.22),e%3?15317292:13225818);t.sign(["QOVUN · TARVUZ"],0,3.3,1.6,5.6,1.1,{bg:"#1c8a4b"}),t.col(0,0,6,3)}buildBridge(t){let[e,i]=Br,n=i-e+12,s=(e+i)/2;this.batch.add("water",ci(1800,i-e,110,4),K(0,-2.7,s),16777215);for(let a of[-1,1]){let o=a*9.2;t.box(o,0,s,1.2,1.15,n,13209436),t.box(o,1.15,s,1.5,.2,n+.4,15124379),t.box(o,-3.4,s,1,3.4,n,12156750),t.col(o,s,1.6,n+1);for(let l=0;l<6;l++)t.add("v",t.arch(5.6,2.7),K(o+a*.52,-3.2,e+4+l*8,a*Math.PI/2),3812128);for(let l=0;l<5;l++)t.box(o,1.3,e-4+l*14,1.7,1.2,1.7,13209436),t.dome(o,2.5,e-4+l*14,.8,2073517);this.colliders.box(a*460,s,900,i-e+6)}}buildGround(){let t=(n,s,a,o,l,h=-.25)=>this.batch.add(n,ci(o,l,o/10,l/10),K(s,h,a),16777215),[e,i]=Br;t("grass",0,-170,1900,1240),t("dry",0,(450+e)/2,1900,e-450),t("dry",0,(i+2900)/2,1900,2900-i);for(let[n,s]of[[e,1],[i,-1]])this.batch.add("dry",ci(1900,5,190,.5),K(0,-2.15,n+s*1.6,0,1,1,1,s*.85),14731416);for(let n of this.nodes)this.batch.add("cross",ci(16,16),K(n.x,0,n.z),16777215);for(let n of this.nodes)for(let s=0;s<4;s++)n.nb[s]>=0&&this.batch.add("zebra",ci(16,5),K(n.x+be[s][0]*11,.015,n.z+be[s][1]*11,[-Math.PI/2,Math.PI,Math.PI/2,0][s]),16777215)}buildOutskirts(){let t=ge(99);for(let e of Object.values(Or)){let i=(e.n-1)*e.B,n=e.x0+i/2,s=e.z0+i/2,a=e.key==="qarshi";for(let o of["n","s","e","w"])for(let l=-i/2+10;l<i/2;l+=34){if((o==="s"&&!a||o==="n"&&a)&&Math.abs(l)<46)continue;let h=new yi(this,n,s,o,-.2),c=i/2+34+t()*14;(a?t()>.4:t()>.25)&&h.walls(ie(t,a?["brick","brick","panel"]:["panel","panel","modern"]),l,c,24,a?6+t()*6:12*(1+Math.round(t()*2)),12,16777215);for(let u=0;u<3;u++)h.tree(l+t()*30,i/2+13+t()*9,.8+t()*.6,t()>.7?1:0)}}}buildTrees(){let t=!0,e=(m,x,f,g,v,_,M,b,T)=>{let I=new Yi(1,t?1:0).attributes.position,F=new Map,C=new Xt,z=[],G=[],B=[],V=[],O=[],j=new mt(b),X=new mt(T),W=new mt;for(let at=0;at<I.count;at++){let ft=I.getX(at),dt=I.getY(at),lt=I.getZ(at),Mt=`${ft.toFixed(3)},${dt.toFixed(3)},${lt.toFixed(3)}`;if(F.has(Mt)){O.push(F.get(Mt));continue}let Q=z.length/3,st=(t?1:1.08)+.13*Math.sin(ft*5+m)*Math.cos(dt*6+m*2)+.1*Math.sin(lt*9+m);F.set(Mt,Q),O.push(Q),z.push(ft*st,dt*st,lt*st),B.push(ft,dt,lt),G.push(ft*1.1+lt*.8,dt*1.2+lt*.3),W.copy(j).lerp(X,$t(dt*.55+.5+.16*Math.sin(ft*11+lt*7),0,1)),V.push(W.r,W.g,W.b)}for(let[at,ft,dt]of[["position",z,3],["normal",B,3],["uv",G,2],["color",V,3]])C.setAttribute(at,new gt(ft,dt));return C.setIndex(O),[C,K(_,v,M,m,x,f,g),16777215]},i=(m,x)=>[ne(.7,1,t?7:3),K(0,m/2,0,0,x,m,x),6967608],n=(m,x)=>new pr(m,x,t?8:5),s=()=>[le([i(3.6,.2),e(1,2.3,1.7,2.2,5.3,0,0,"#2f5a1c","#86b23f"),e(2,1.7,1.4,1.7,4.4,1.3,.7,"#2b5419","#7aa83a"),e(3,1.7,1.3,1.8,4.5,-1.2,-.8,"#2d571b","#80ae3d"),e(4,1.5,1.2,1.5,6.5,.3,-.4,"#3c6a22","#96c04a")]),le([i(2.4,.16),e(5,.95,4.4,.95,6.2,0,0,"#3a5f22","#8fae4c"),e(6,.75,2.6,.75,8.6,.15,.1,"#45702a","#9dbb58")]),le([i(1.6,.18),[n(1.7,3),K(0,2.7,0),2906676],[n(1.35,2.8),K(0,4.3,0),3500092],[n(.9,2.6),K(0,5.9,0),4290629]])],a=s();t=!1;let o=s(),l=document.createElement("canvas");l.width=l.height=128;let h=l.getContext("2d"),c=ge(8);h.fillStyle="#c6c6c6",h.fillRect(0,0,128,128);for(let m=0;m<520;m++){let x=90+c()*165;h.fillStyle=`rgb(${x},${x},${x})`,h.beginPath(),h.ellipse(c()*128,c()*128,3+c()*3.8,1.6+c()*2,c()*3.1,0,7),h.fill()}let u=new ji(l);u.wrapS=u.wrapT=ln,u.colorSpace=Ce;let d=new pe({map:u,vertexColors:!0}),p=new mt;for(let m of this.trees.values())m.forEach((x,f)=>{if(!x.length)return;let g=new Oe(o[f],d,x.length);x.forEach(([_,M,b],T)=>{let I=(_*7.3+M*3.1)%6.28,F=.92+.16*Math.abs(Math.sin(_+M));g.setMatrixAt(T,K(_,0,M,I,b,b*F,b)),g.setColorAt(T,p.setHSL(.24+.03*Math.sin(_),.12,.86+.1*Math.sin(M)))}),g.castShadow=!0,g.computeBoundingSphere(),this.root.add(g);let v=g.boundingSphere;this.cull.push({mesh:g,x:v.center.x,z:v.center.z,r:v.radius,tree:!0,near:a[f],light:o[f]})})}buildPools(){let t=new Map;for(let e of this.pools){let i=Math.floor(e[0]/240)+","+Math.floor(e[1]/240);t.has(i)||t.set(i,[]),t.get(i).push(e)}this.poolMat=new ee({map:this.tex.pool,color:16766090,transparent:!0,opacity:0,blending:Dn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),this.poolRoot=new te,this.poolRoot.visible=!1,this.root.add(this.poolRoot);for(let e of t.values()){let i=new Oe(new Kt(17,17).rotateX(-Math.PI/2),this.poolMat,e.length);e.forEach(([n,s],a)=>i.setMatrixAt(a,K(n,.19,s))),i.computeBoundingSphere(),i.renderOrder=1,this.poolRoot.add(i)}}shade(t,e,i,n){this.shades.push([t,e,i,n])}buildShades(){let t=new Map,e=new Kt(1,1).rotateX(-Math.PI/2);for(let i of this.shades){let n=Math.floor(i[0]/240)+","+Math.floor(i[1]/240);t.has(n)||t.set(n,[]),t.get(n).push(i)}this.shadeMat=new ee({map:this.tex.shade,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),this.shadeRoot=new te,this.shadeRoot.visible=!1,this.root.add(this.shadeRoot);for(let i of t.values()){let n=new Oe(e,this.shadeMat,i.length);i.forEach(([s,a,o,l],h)=>n.setMatrixAt(h,K(s,this.blocks.some(c=>Math.abs(c.x-s)<c.h+2&&Math.abs(c.z-a)<c.h+2)?.19:-.17,a,0,o,1,l))),n.computeBoundingSphere(),n.renderOrder=1,this.shadeRoot.add(n)}}setNight(t){let e=this.mats;for(let i of["panel","modern","brick","panjara","glass"])e[i].emissiveIntensity=t*.95;e.shops.emissiveIntensity=t*.75,e.bulb.emissiveIntensity=t*2;for(let i of this.signs)i.emissiveIntensity=.13+t*.62;this.poolMat.opacity=t*.8,this.poolRoot.visible=t>.03}buildLamps(){let t=[],e=new Gn;for(let n of this.nodes)if(!(n.nb.filter(s=>s>=0).length<3)){n.light=!0,n.offset=(n.x+n.z)/120*4%Us;for(let s=0;s<4;s++)if(n.nb[s]>=0){let[a,o]=be[s],[l,h]=be[Ur(s)],c=n.x+a*14.4-l*9,u=n.z+o*14.4-h*9,d=Math.atan2(a,o);e.add("v",ne(.09,.13,7),K(c,3,u,0,1,6,1),6120552),e.add("v",Dt.box,K(c+l*2.6,5.9,u+h*2.6,d,5.4,.12,.12),6120552),this.colliders.circle(c,u,.2);for(let[p,m]of[[4.6,5.35],[0,3.1]]){let x=c+l*p,f=u+h*p;e.add("v",Dt.box,K(x,m,f,d,.46,1.35,.3),1447963),t.push({n,d:s,x:x+a*.17,y:m,z:f+o*.17,ry:d})}}}this.cull.push(...e.build(this.mats,this.root));let i=this.lampMesh=new Oe(new dn(.19,8),new ee({toneMapped:!1}),t.length*3);i.setColorAt(0,new mt),i.frustumCulled=!1,this.root.add(i),this.heads=t,this.nearHeads=[],this.lampState=t.map(()=>""),this.time=0,this.cullLamps(0,0)}cullLamps(t,e){let i=this.heads.filter(s=>Math.abs(s.x-t)<270&&Math.abs(s.z-e)<270),n=this.lampMesh;i.length===this.nearHeads.length&&i[0]===this.nearHeads[0]||(this.nearHeads=i,n.count=i.length*3,i.forEach((s,a)=>{this.lampState[a]="";for(let o=0;o<3;o++)n.setMatrixAt(a*3+o,K(s.x,s.y+(1-o)*.4,s.z,s.ry))}),n.instanceMatrix.needsUpdate=!0,this.updateLamps(0))}signal(t,e){if(!t.light)return"g";let i=lp(this.time+t.offset+(e%2?Us/2:0),Us);return i<Sc?"g":i<Sc+op?"y":"r"}redFor(t,e){return this.signal(t,e)==="r"?lp(this.time+t.offset+(e%2?Us/2:0),Us)-Sc-op:0}updateLamps(t){this.time+=t;let e=!1,i=this.lampMesh,n=new mt;this.nearHeads.forEach((s,a)=>{let o=this.signal(s.n,(s.d+2)%4);o!==this.lampState[a]&&(this.lampState[a]=o,e=!0,i.setColorAt(a*3,n.set(o==="r"?16722463:3804941)),i.setColorAt(a*3+1,n.set(o==="y"?16761370:3813132)),i.setColorAt(a*3+2,n.set(o==="g"?2482282:799513)))}),e&&(i.instanceColor.needsUpdate=!0)}updateCull(t,e,i){this.cullLamps(t,e);for(let n of this.cull){let s=Math.hypot(n.x-t,n.z-e)-n.r;n.mesh.visible=s<(n.tree?i*.72:Math.min(i,n.max||i)),n.tree&&(n.mesh.geometry=s<24?n.near:n.light)}}cityAt(t,e){return e<this.highway[0]+30?Or.toshkent:e>this.highway[1]-30?Or.qarshi:null}groundHeight(t,e){let i=this.cityAt(t,e);if(!i)return Math.abs(t)<bc?0:-.1;let n=(i.n-1)*i.B,s=t-i.x0,a=e-i.z0;if(s<0||a<0||s>n||a>n)return 0;let o=s%i.B,l=a%i.B,h=c=>c>bc&&c<i.B-bc;return h(o)&&h(l)?.15:0}nearestEdge(t,e){let i=null,n=1e9;for(let s of this.edges){let a=this.nodes[s.a],[o,l]=be[s.d],h=$t((t-a.x)*o+(e-a.z)*l,0,s.len),c=Math.hypot(a.x+o*h-t,a.z+l*h-e);c<n-.01&&(n=c,i={e:s,s:h,d:c})}return i}route(t,e,i,n){let s=this.nearestEdge(t,e),a=this.nearestEdge(i,n),o=this.nodes,l=(v,_)=>{let M=o[v.a],b=be[v.d];return{x:M.x+b[0]*_,z:M.z+b[1]*_}},h=l(s.e,s.s),c=l(a.e,a.s);if(s.e===a.e)return{pts:[h,c],len:Math.abs(s.s-a.s)};let u=new Map([[s.e.a,s.s],[s.e.b,s.e.len-s.s]]),d=new Map,p=new Set(u.keys()),m=new Set;for(;p.size;){let v=-1;for(let _ of p)(v<0||u.get(_)<u.get(v))&&(v=_);p.delete(v),m.add(v);for(let _ of o[v].nb)if(_>=0&&!m.has(_)){let M=u.get(v)+Math.hypot(o[_].x-o[v].x,o[_].z-o[v].z)+4;M<(u.get(_)??1e9)&&(u.set(_,M),d.set(_,v),p.add(_))}}let x=u.get(a.e.a)+a.s,f=u.get(a.e.b)+a.e.len-a.s,g=[c];for(let v=x<f?a.e.a:a.e.b;v!==void 0;v=d.get(v))g.push(o[v]);return g.push(h),{pts:g.reverse(),len:Math.min(x,f)}}};var Bo=14263420,Xe={head:(r,t)=>le([[t?Dt.orb:Dt.sphere,K(0,1.58,0,0,.105,.135,.118),Bo],[ne(.05,.06,t?5:8),K(0,1.44,0,0,1,.1,1),Bo],[t?Dt.cap:Dt.half,K(0,1.6,-.012,0,.115,.125,.128),1906451],[Dt.box,K(0,1.56,.118,0,.03,.045,.03),Bo],...r==="doppi"?[[ne(.095,.115,t?6:10),K(0,1.7,-.01,0,1,.075,1),1513500],[ne(.118,.118,t?6:10),K(0,1.668,-.01,0,1,.016,1),15986916]]:[],...r==="cap"?[[ne(.15,.12,12),K(0,1.7,0,0,1,.06,1),16053490],[ne(.122,.122,12),K(0,1.655,0,0,1,.04,1),1911893],[Dt.box,K(0,1.645,.12,0,.17,.015,.09),1119e3]]:[]]),torso:r=>le([[r?Dt.orb:Dt.sphere,K(0,1.2,0,0,.2,.24,.125)],[ne(.165,.15,r?7:12),K(0,1.02,0,0,1,.32,.72)],[r?Dt.gem:Dt.sphere,K(0,.9,0,0,.155,.1,.12)]]),leg:r=>le([[ne(.08,.055,r?5:8),K(0,-.4,0,0,1,.82,1)]]),shoe:()=>le([[Dt.box,K(0,-.84,.04,0,.1,.08,.25),1710620]]),arm:r=>le([[ne(.055,.042,r?5:8),K(0,-.25,0,0,1,.52,1)]]),hand:r=>le([[r?Dt.gem:Dt.sphere,K(0,-.55,0,0,.042,.06,.045),Bo]])},Os=[.085,.88],Bs=[.225,1.34],Fs=new pe({vertexColors:!0}),gn=class{constructor({shirt:t=4157352,pants:e=2830138,hat:i="",vest:n=!1,dress:s=!1}={}){let a=this.group=new te,o=u=>new pe({color:u}),l=o(t),h=o(e),c=(u,d,p=a)=>{let m=new Tt(u,d);return m.castShadow=!0,p.add(m),m};this.shirt=l,c(Xe.head(i),Fs),c(Xe.torso(),l),n&&(c(Xe.torso(),o(14217258)).scale.set(1.09,1,1.14),c(le([[ne(.186,.182,12),K(0,1.06,0,0,1,.05,.82),15922420]]),Fs)),s&&c(le([[ne(.16,.46,18),K(0,.5,0,0,1,.96,1),16777215],[ne(.12,.3,14),K(0,1.28,-.1,0,1,.85,.45),16448250],[Dt.sphere,K(0,.98,.24,0,.11,.1,.1),14697851]]),Fs),this.limbs=[];for(let u of[1,-1]){let d=new te;d.position.set(u*Os[0],Os[1],0),c(Xe.leg(),h,d),c(Xe.shoe(),Fs,d),a.add(d);let p=new te;p.position.set(u*Bs[0],Bs[1],0),c(Xe.arm(),l,p),c(Xe.hand(),Fs,p),p.rotation.z=u*.08,a.add(p),this.limbs.push([d,u],[p,-u])}this.phase=0,a.visible=!1}walk(t,e){this.phase+=t*e*3.6;for(let[i,n]of this.limbs)i.rotation.x=Math.sin(this.phase)*.55*n*Math.min(1,e)}wave(t){this.limbs[3][0].rotation.x=-2.7+Math.sin(t*7)*.22}rest(){for(let[t]of this.limbs)t.rotation.x=0}};var Tc=[2,6],zo=8,Mg=14.5,hp=26,bg=[16119283,16119283,16119283,12830925,9212568,2369324,8199970,2572398,4873530,14272931],ko=class{constructor(t,e,i=3){this.w=t,this.r=ge(i),this.cars=[],this.kinds={},this.extra=[],this.siren=!1;let n={sedan:.42,mitti:.24,biznes:.12,mikrobus:.16,bus:.06};for(let[s,a]of Object.entries(n)){let o=Math.max(1,Math.round(e*a)),l=s==="bus"?Gd():t.carGeo(s),h=(d,p)=>{let m=new Oe(d,p,o+(s==="bus"?0:hp));return m.count=o,m.frustumCulled=!1,m.castShadow=!0,t.root.add(m),m},c=h(l.paint,new Pe({shininess:90,specular:7829367})),u=h(l.rest,t.mats.car);this.kinds[s]={paint:c,rest:u,n:o,on:o,parked:t.parked.filter(d=>d.type===s)};for(let d=0;d<o;d++)c.setColorAt(d,new mt(s==="bus"?2923107:ie(this.r,bg))),this.cars.push({type:s,i:d,n:this.cars.length,half:l.t.len/2,hw:l.t.hw,v:0,stuck:0,ghost:0,hit:0,x:0,z:-9999,h:0,active:!1})}this.buildNight(),this.buildShade()}buildShade(){let t=this.shades=new Oe(new Kt(1,1).rotateX(-Math.PI/2),this.w.shadeMat,this.cars.length);t.frustumCulled=!1,t.visible=!1,t.renderOrder=2,this.w.root.add(t)}thin(t){for(let[e,i]of Object.entries(this.kinds)){let n=i.on=Math.max(1,Math.ceil(i.n*t));i.paint.count=i.rest.count=n;for(let s of this.cars)s.type===e&&(s.off=s.i>=n,s.off&&(s.active=!1,s.z=-9999,this.place(s)))}}showParked(t,e,i,n){let s=this.tint||(this.tint=new mt);for(let a of Object.values(this.kinds)){let o=a.on;for(let l of a.parked){let h=l.x-t,c=l.z-e;if(h*h+c*c>28900||h*i+c*n<-14||o>=a.on+hp)continue;let u=K(l.x,l.y,l.z,l.h);a.paint.setMatrixAt(o,u),a.rest.setMatrixAt(o,u),a.paint.setColorAt(o,s.set(l.color)),o++}(o>a.on||a.paint.count>a.on)&&(a.paint.instanceColor.needsUpdate=!0),a.paint.count=a.rest.count=o}}buildNight(){let t=this.cars.length,e=Dt.box,i=le([1,-1].flatMap(a=>[[e,K(a*.66,.7,.985,0,.26,.13,.03),16774876],[e,K(a*.68,.84,-.995,0,.34,.12,.02),13635608]])),n=(a,o)=>{let l=new Oe(a,o,t);return l.frustumCulled=!1,l.visible=!1,this.w.root.add(l),l};this.lamps=n(i,new ee({vertexColors:!0,toneMapped:!1}));let s=new Kt(6,13).rotateX(-Math.PI/2).translate(0,0,6);this.beamMat=new ee({map:this.w.tex.beam,color:16773320,transparent:!0,opacity:.5,blending:Dn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5}),this.beams=n(s,this.beamMat),this.beams.renderOrder=3}setNight(t){this.lamps.visible=this.beams.visible=t>.25,this.beamMat.opacity=.5*t}reset(){for(let t of this.cars)t.active=!1}spawn(t,e,i,n){let{w:s,r:a}=this,o=s.nodes;for(let l=0;l<14;l++){let h=ie(a,s.edges),c=20+a()*(h.len-40);if(h.len>500){let b=$t(i-o[h.a].z,30,h.len-30);c=$t(b+(a()>.5?1:-1)*(n?40+a()*240:190+a()*90),20,h.len-20)}let u=a()>.5,d=u?(h.d+2)%4:h.d,p=o[u?h.b:h.a],m=a()>.5||t.type==="bus"?1:0,[x,f]=be[d],g=be[Ur(d)],v=p.x+x*c+g[0]*Tc[m],_=p.z+f*c+g[1]*Tc[m],M=Math.hypot(v-e,_-i);if(!(M<(n?28:170)||M>300)&&!this.cars.some(b=>b!==t&&b.active&&Math.hypot(b.x-v,b.z-_)<b.half+t.half+5)){Object.assign(t,{active:!0,from:p,dir:d,lane:m,s:c,len:h.len,to:o[u?h.a:h.b],turn:null,next:void 0,wait:0,jam:0,v:8,x:v,z:_,h:sc(d),stuck:0,ghost:0,hit:0,city:h.city,cruise:.85+a()*.3});return}}t.active=!1,t.z=-9999}chooseTurn(t){let e=[];for(let[i,n]of[[0,5],[1,t.lane?3:0],[3,t.lane?0:3]]){let s=(t.dir+i)%4;if(n&&t.to.nb[s]>=0)for(let a=0;a<n;a++)e.push(s)}if(!e.length)for(let i of[1,3,0]){let n=(t.dir+i)%4;t.to.nb[n]>=0&&e.push(n)}t.next=ie(this.r,e.length?e:[(t.dir+2)%4])}update(t,e){var s;let{w:i}=this,n=Math.abs(Math.sin(e.h))>.7?0:1;for(let a of this.cars){if(a.off)continue;let o=Math.hypot(a.x-e.x,a.z-e.z);if((!a.active||o>330)&&(this.spawn(a,e.x,e.z,!this.warm),!a.active)){this.place(a);continue}a.next===void 0&&this.chooseTurn(a);let l=(a.city==="yol"?23:12.5)*a.cruise,h="",[c,u]=[Math.sin(a.h),Math.cos(a.h)];if(a.turn)l=Math.min(l,a.next0===a.dir?11:6);else{let m=a.len-Mg-a.half-a.s;if(a.next!==a.dir&&m<26&&(l=Math.min(l,6+Math.max(0,m)*.3)),m>-1.5){let f=this.siren&&a.dir%2!==n&&Math.hypot(e.x-a.to.x,e.z-a.to.z)<60,g=f?"r":i.signal(a.to,a.dir);if(g==="r"||g==="y"&&m>5){let v=Math.sqrt(Math.max(0,9*(m-.3)));v<l&&(l=v,h="red")}}}let d=this.siren&&o<48&&!a.turn;if(a.shift=Ye(a.shift||0,d?1.5:0,2.5,t),d&&(l=Math.min(l,5.5)),a.ghost<=0){let m=9+a.v*1.3,x=(f,g,v,_)=>{let M=f-a.x,b=g-a.z,T=M*c+b*u,I=Math.abs(M*u-b*c);if(T>0&&T<m+v+a.half&&I<a.hw+_+.35){let F=T-v-a.half-2.2,C=Math.sqrt(Math.max(0,10*F));return C<l&&(l=C,h!=="red"&&(h="car")),!0}};for(let f of this.cars)f!==a&&f.active&&Math.abs(f.x-a.x)<45&&Math.abs(f.z-a.z)<45&&x(f.x,f.z,Math.abs(Math.cos(f.h-a.h))>.7?f.half:f.hw,f.hw);for(let f of this.extra)x(f.x,f.z,Math.abs(Math.cos(f.h-a.h))>.7?f.half:f.hw,f.hw);o<45&&x(e.x,e.z,Math.abs(Math.cos(e.h-a.h))>.7?2.3:1,.95)&&a.v<1&&(a.wait=(a.wait||0)+t,a.wait>2.5&&((s=this.onHonk)==null||s.call(this,a,o),a.wait=-4))}else a.ghost-=t;a.hit>0&&(a.hit-=t,l=0),a.v=a.v<l?Math.min(l,a.v+3.2*t):Math.max(l,a.v-9*t),a.v<.3&&h!=="red"?(a.stuck+=t,a.stuck>7&&(a.ghost=2.5,a.stuck=0)):a.stuck=0,a.jam=a.v<.3&&h!=="red"?a.jam+t:Math.max(0,a.jam-t*2);let p=(a.x-e.x)*Math.sin(e.h)+(a.z-e.z)*Math.cos(e.h)<-9;if(a.jam>(p?9:20)){this.spawn(a,e.x,e.z,!1),this.place(a);continue}this.advance(a,a.v*t),this.place(a)}this.warm=!0;for(let a of Object.values(this.kinds))a.paint.instanceMatrix.needsUpdate=a.rest.instanceMatrix.needsUpdate=!0;this.lamps.visible&&(this.lamps.instanceMatrix.needsUpdate=this.beams.instanceMatrix.needsUpdate=!0),this.shades.visible&&(this.shades.instanceMatrix.needsUpdate=!0)}advance(t,e){if(!t.turn){t.s+=e;let a=be[t.dir],o=be[Ur(t.dir)],l=Tc[t.lane]+(t.shift||0);if(t.x=t.from.x+a[0]*t.s+o[0]*l,t.z=t.from.z+a[1]*t.s+o[1]*l,t.h=sc(t.dir),t.s>=t.len-zo){let h=be[t.next],c=be[Ur(t.next)],u=t.to,d=[u.x+h[0]*zo+c[0]*l,u.z+h[1]*zo+c[1]*l],p=t.next%2===t.dir%2?[(t.x+d[0])/2,(t.z+d[1])/2]:t.dir%2?[t.x,d[1]]:[d[0],t.z];t.turn={p0:[t.x,t.z],p1:p,p2:d,t:0,len:Math.max(6,Math.hypot(d[0]-t.x,d[1]-t.z)*1.1)},t.next0=t.next}return}let i=t.turn;i.t+=e/i.len;let n=Math.min(1,i.t),s=1-n;t.x=s*s*i.p0[0]+2*s*n*i.p1[0]+n*n*i.p2[0],t.z=s*s*i.p0[1]+2*s*n*i.p1[1]+n*n*i.p2[1],t.h=Math.atan2(s*(i.p1[0]-i.p0[0])+n*(i.p2[0]-i.p1[0]),s*(i.p1[1]-i.p0[1])+n*(i.p2[1]-i.p1[1])),i.t>=1&&(t.from=t.to,t.dir=t.next,t.s=zo,t.to=this.w.nodes[t.from.nb[t.dir]],t.len=Math.abs(t.to.x-t.from.x)+Math.abs(t.to.z-t.from.z),t.city=t.len>500?"yol":t.to.city,t.turn=null,t.next=void 0,this.chooseTurn(t))}place(t){let e=this.kinds[t.type],i=K(t.x,t.active?0:-50,t.z,t.h);e.paint.setMatrixAt(t.i,i),e.rest.setMatrixAt(t.i,i),this.shades.visible&&this.shades.setMatrixAt(t.n,K(t.x,t.active?.03:-50,t.z,t.h,t.hw*3.3,1,t.half*2.6)),this.lamps.visible&&(this.lamps.setMatrixAt(t.n,K(t.x,t.active?0:-50,t.z,t.h,t.hw,1,t.half)),this.beams.setMatrixAt(t.n,K(t.x+Math.sin(t.h)*t.half,t.active?.05:-50,t.z+Math.cos(t.h)*t.half,t.h)))}circles(t){let e=t.type==="bus"?4:2,i=t.hw+.08,n=t.half-i,s=Math.sin(t.h),a=Math.cos(t.h);return Array.from({length:e},(o,l)=>{let h=Ds(-n,n,l/(e-1));return{x:t.x+s*h,z:t.z+a*h,r:i}})}},Sg=[4157352,11879214,15262936,3112795,9063302,14262315,4869980,1911893],Go=class{constructor(t,e){this.w=t,this.r=ge(12),this.n=e,this.peds=[];let i=this.doppi=Math.round(e*.3),n=new pe({vertexColors:!0}),s=()=>new pe,a=(o,l,h=e)=>{let c=new Oe(o,l,h);return c.frustumCulled=!1,c.castShadow=!0,t.root.add(c),c};this.m={head:a(Xe.head("",!0),n,e-i),doppi:a(Xe.head("doppi",!0),n,i),torso:a(Xe.torso(!0),s()),leg:a(Xe.leg(!0),s(),e*2),shoe:a(Xe.shoe(),n,e*2),arm:a(Xe.arm(!0),s(),e*2),hand:a(Xe.hand(!0),n,e*2)};for(let o=0;o<e;o++){let l=new mt(ie(this.r,Sg)),h=new mt(ie(this.r,[2303534,3882828,5982778,2766160]));this.m.torso.setColorAt(o,l);for(let c of[0,1])this.m.arm.setColorAt(o*2+c,l),this.m.leg.setColorAt(o*2+c,h);this.peds.push({v:1+this.r()*.6,phase:this.r()*9,x:0,z:1e5,side:0,scale:.93+this.r()*.14})}}thin(t){let e=this.limit=Math.ceil(this.n*t),i=Math.min(this.doppi,e);for(let[n,s]of Object.entries(this.m))s.count=n==="doppi"?i:n==="head"?e-i:n==="torso"?e:e*2}spawn(t,e,i,n){for(let s=0;s<10;s++){let a=ie(this.r,this.w.blocks);if(!(Math.hypot(a.x-e,a.z-i)>230)&&(t.b=a,t.t=this.r()*a.h*8,t.dir=this.r()>.5?1:-1,t.off=(this.r()-.5)*1.5,t.side=0,this.locate(t),Math.hypot(t.x-e,t.z-i)>(n?6:70)))return}t.b=null}locate(t){let e=t.b.h+t.off,i=e*2,n=(t.t%(i*4)+i*4)%(i*4),s=Math.floor(n/i),a=n-s*i-e,o=[[a,-e],[e,a],[-a,e],[-e,-a]][s],l=[[0,1],[-1,0],[0,-1],[1,0]][s];t.x=t.b.x+o[0]+l[0]*t.side,t.z=t.b.z+o[1]+l[1]*t.side,t.h=[Math.PI/2,0,-Math.PI/2,Math.PI][s]+(t.dir<0?Math.PI:0)}update(t,e){let i=this.m,n=new St,s=new St,a=Math.hypot(e.vx,e.vz);this.peds.forEach((o,l)=>{if(l>=this.limit)return;if((!o.b||Math.hypot(o.x-e.x,o.z-e.z)>170)&&this.spawn(o,e.x,e.z,!this.warm),!o.b)n.makeTranslation(0,-60,0),o.phase=0;else{let c=Math.hypot(o.x-e.x,o.z-e.z),u=c<6+a*.35&&a>2.5&&this.w.groundHeight(e.x,e.z)>.05;o.side=Ye(o.side,u?5:0,u?6:.8,t);let d=u?4:o.v;o.t+=o.dir*d*t,o.phase+=t*d*3.4,this.locate(o),n.copy(K(o.x,.15,o.z,o.h,o.scale,o.scale,o.scale))}l<this.doppi?i.doppi.setMatrixAt(l,n):i.head.setMatrixAt(l-this.doppi,n),i.torso.setMatrixAt(l,n);let h=Math.sin(o.phase)*.5;for(let c of[0,1]){let u=c?-1:1;s.multiplyMatrices(n,K(u*Os[0],Os[1],0,0,1,1,1,h*u)),i.leg.setMatrixAt(l*2+c,s),i.shoe.setMatrixAt(l*2+c,s),s.multiplyMatrices(n,K(u*Bs[0],Bs[1],0,0,1,1,1,-h*u*.8,u*.08)),i.arm.setMatrixAt(l*2+c,s),i.hand.setMatrixAt(l*2+c,s)}}),this.warm=!0;for(let o of Object.values(i))o.instanceMatrix.needsUpdate=!0}};var wc=[["Oq",16053489],["Qora",1316378],["Kumuş",11449530],["Köşk rangi",1871792],["Anor",10230571],["Sariq",16761856]],cp=["Oddiy","Sport","Tilla"],Wn={sedan:{name:"Sedan",price:0,mult:1,tier:"Start",acc:1},mikrobus:{name:"Mikrobus",price:4e5,mult:1.35,tier:"Oilaviy",acc:.88},biznes:{name:"Biznes sedan",price:12e5,mult:2,tier:"Biznes",acc:1.2}},Tg=new pe({color:14034010}),wg=new Pe({color:14725184,shininess:100,specular:16771488});function Ec(r,t=!1){let e=new te,i=r.st[r.st.length-1],n=r.st[r.st.length-3],s=(o,l,h)=>{let c=new Tt(Dt.box,Tg),u=new A(...o),d=new A(...l);c.position.copy(u).add(d).multiplyScalar(.5),c.lookAt(d),c.scale.set(h,.02,u.distanceTo(d)),e.add(c)};for(let o of[1,-1])s([o*r.hw*.82,r.gb[1]+.035,r.gb[3]-.02],[o*.06,n[4]+.045,n[0]],.09),s([o*.06,n[4]+.045,n[0]],[o*.01,i[4]+.03,i[0]+.01],.09),s([o*r.hw*.9,r.gb[1]+.04,r.gb[2]-.02],[o*.05,r.st[1][4]+.05,r.st[1][0]+.05],.08);let a=(o,l,h,c,u)=>{let d=new Tt(Dt.ball,new pe({color:u}));d.position.set(o,l,h),d.scale.setScalar(c),e.add(d)};if(a(0,n[4]+.1,n[0]+.05,.1,16777215),a(.11,n[4]+.08,n[0],.08,15755924),a(-.11,n[4]+.08,n[0],.08,15755924),t){let o=r.gt[1]+.1,l=(r.gt[2]+r.gt[3])/2;for(let h=-3;h<=3;h++)a(h*.13,o+.02,l+h%2*.07,.1,[16777215,15755924,14034010][Math.abs(h)%3]);for(let h of[1,-1]){let c=new Tt(new Zi(.2,.026,8,26),wg);c.position.set(h*.13,o+.26,l+h*.03),c.rotation.y=h*.25,e.add(c)}}return e}var Ho=class{constructor(t,e,i){this.w=e,this.group=new te,t.add(this.group),this.env=i,Object.assign(this,{x:0,z:0,h:0,vx:0,vz:0,steer:0,y:0,roll:0,pitch:0,shake:0,engine:0}),this.input={steer:0,gas:0,brake:0,hand:!1},this.paintMat=i?new _r({color:16053489,metalness:.25,roughness:.28,envMap:i,envMapIntensity:.9}):new Pe({color:16053489,shininess:90,specular:7829367}),this.restMat=i?new _r({vertexColors:!0,metalness:.35,roughness:.09,envMap:i,envMapIntensity:.8}):new Pe({vertexColors:!0,shininess:80,specular:6710886}),this.shade=new Tt(new Kt(3,6).rotateX(-Math.PI/2),e.shadeMat),this.shade.position.y=.035,this.shade.renderOrder=2,this.brakeMat=new ee({color:16722466,toneMapped:!1})}setCar(t,e,i,n,s="taxi"){this.type=t,this.engine=n,this.group.clear(),this.body=new te,this.group.add(this.body,this.shade);let{paint:a,rest:o,t:l}=Uo(t,!1),h=(_,M,b=this.body)=>{let T=new Tt(_,M);return T.castShadow=!0,b.add(T),T};this.t=l,this.paintMat.color.set(wc[e][1]),h(a,this.paintMat),h(o,this.restMat),this.wheels=[];let c=No(l.r,.21,i);for(let _ of[1,-1])l.wheels.forEach((M,b)=>{let T=new te;T.position.set(_*(l.hw-.065),l.r,M),this.group.add(T),this.wheels.push({hub:T,spin:h(c,this.restMat,T),front:b===0})});let u=l.st[0][0],d=t==="mikrobus";this.brakes=[1,-1].map(_=>{let M=h(Dt.box,this.brakeMat);return M.scale.set(l.hw*.38,d?.24:.13,.03),M.position.set(_*l.hw*.68,d?.95:.82,u-.035),M.castShadow=!1,M});let p=new ee({map:Bd("01 A 777 TX")});for(let _ of[1,-1]){let M=new Tt(new Kt(.52,.115),p);M.position.set(0,_>0?.5:.62,_>0?l.st[l.st.length-1][0]+.02:u-.02),_<0&&(M.rotation.y=Math.PI),this.body.add(M)}if(this.beacons=[],s==="wedding"){this.body.add(Ec(l,!0));return}if(s==="ambulance"){this.medic(l);return}let m=l.gt[1]+.08,x=(l.gt[2]+l.gt[3])/2,f=h(Dt.box,new ee({color:16761856}));f.scale.set(.62,.17,.2),f.position.set(0,m+.1,x);let g=new ee({map:Ns(["TAKSI"],{bg:"#ffc400",fg:"#16181d",w:256,h:72,border:!1})});for(let _ of[1,-1]){let M=new Tt(new Kt(.6,.16),g);M.position.set(0,m+.1,x+_*.102),_<0&&(M.rotation.y=Math.PI),this.body.add(M)}let v=new pe({map:this.w.tex.checker,polygonOffset:!0,polygonOffsetFactor:-1});for(let _ of[1,-1]){let M=new Tt(new Kt(2,.14),v);M.position.set(_*(l.hw+.012),.72,(l.wheels[0]+l.wheels[1])/2-.06),M.rotation.y=_*Math.PI/2,this.body.add(M)}}medic(t){let e=(a,o,l,h,c,u,d)=>{let p=new Tt(new Kt(o,l),new pe(a));p.position.set(h,c,u),p.rotation.y=d,this.body.add(p)},i=Ns(["TEZ YORDAM 103"],{bg:"#c81e28",w:512,h:72,border:!1});for(let a of[1,-1])e({map:i,polygonOffset:!0,polygonOffsetFactor:-1},2.5,.3,a*(t.hw+.014),.74,-.05,a*Math.PI/2);let n=t.gt[1]+.1;[16722474,2777855].forEach((a,o)=>{let l=new Tt(Dt.box,new ee({color:a,toneMapped:!1}));l.scale.set(.42,.14,.2),l.position.set(o?-.25:.25,n+.07,.7),this.body.add(l),this.beacons.push(l)});let s=new Tt(Dt.box,new pe({color:2237995}));s.scale.set(1,.05,.26),s.position.set(0,n-.01,.7),this.body.add(s)}teleport(t,e,i){Object.assign(this,{x:t,z:e,h:i,vx:0,vz:0,steer:0,y:0}),this.pose(0)}get speed(){return Math.hypot(this.vx,this.vz)}get kmh(){return this.speed*3.6}update(t,e,i){let n=this.input,s=Wn[this.type],a=Math.sin(this.h),o=Math.cos(this.h),l=this.vx*a+this.vz*o,h=-this.vx*o+this.vz*a,c=6.2*s.acc*(1+this.engine*.2),u=36+this.engine*4,d=l;n.gas&&(l+=(l<-.3?14:c*Math.max(0,1-(l/u)**2))*n.gas*t),n.brake&&(l=l>.4?Math.max(0,l-13*n.brake*t):Math.max(-7,l-4*n.brake*t)),n.hand&&(l-=Math.sign(l)*Math.min(Math.abs(l),7*t)),!n.gas&&!n.brake&&(l-=Math.sign(l)*Math.min(Math.abs(l),(.7+.025*Math.abs(l))*t)),this.w.groundHeight(this.x,this.z)!==0&&(l*=Math.exp(-.35*t)),this.steer=Ye(this.steer,n.steer*Ds(.58,.075,$t(Math.abs(l)/30,0,1)**.6),8,t),this.h=Nr(this.h-l/2.65*Math.tan(this.steer)*t),h*=Math.exp(-(n.hand?1.6:8)*t);let m=Math.sin(this.h),x=Math.cos(this.h);this.vx=m*l-x*h,this.vz=x*l+m*h,this.x+=this.vx*t,this.z+=this.vz*t,this.vf=l,this.collide(e,i),this.bounds(),this.pitch=Ye(this.pitch,$t((l-d)/Math.max(t,.001)*-.0042,-.035,.035),7,t),this.roll=Ye(this.roll,$t(l*this.steer*-.012,-.05,.05),7,t),this.brakes.forEach(f=>{f.visible=n.brake>0&&this.vf>-.2||n.hand}),this.pose(t)}collide(t,e){let i=this.t.len/2-.85,n=this.t.hw+.04,s=0;for(let a of[i,0,-i]){let o=()=>this.x+Math.sin(this.h)*a,l=()=>this.z+Math.cos(this.h)*a,h=(c,u,d,p)=>{this.x+=c*d,this.z+=u*d;let m=this.vx*c+this.vz*u;m<0&&(this.vx-=c*m*1.25,this.vz-=u*m*1.25,s=Math.max(s,-m*(p||1)),a&&(this.h=Nr(this.h+$t((Math.cos(this.h)*c-Math.sin(this.h)*u)*Math.sign(a)*-m*.012,-.05,.05))))};for(let c of this.w.colliders.near(o(),l())){let u=o(),d=l();if(c.r){let v=u-c.x,_=d-c.z,M=Math.hypot(v,_)||.01,b=n+c.r-M;b>0&&h(v/M,_/M,b);continue}let p=$t(u,c.x0,c.x1),m=$t(d,c.z0,c.z1),x=u-p,f=d-m,g=Math.hypot(x,f);if(!(g>n))if(g>.001)h(x/g,f/g,n-g);else{let v=[[u-c.x0,-1,0],[c.x1-u,1,0],[d-c.z0,0,-1],[c.z1-d,0,1]].sort((_,M)=>_[0]-M[0])[0];h(v[1],v[2],v[0]+n)}}for(let c of t.cars)if(c.active&&Math.abs(c.x-this.x)<9&&Math.abs(c.z-this.z)<9)for(let u of t.circles(c)){let d=o()-u.x,p=l()-u.z,m=Math.hypot(d,p)||.01,x=n+u.r-m;x>0&&(h(d/m,p/m,x),c.hit=1.6)}}s>1.2&&(this.shake=Math.min(1,s/9),e(s))}bounds(){let t=this.z>385&&this.z<1640,e=t?75:this.z<=385?430:285;if(t&&Math.abs(this.x)>80){this.z=this.z<1e3?385:1640,this.vz=0;return}Math.abs(this.x)>e&&(this.x=Math.sign(this.x)*e,this.vx=0);let i=$t(this.z,-425,2165);i!==this.z&&(this.z=i,this.vz=0)}pose(t){if(this.y=Ye(this.y,this.w.groundHeight(this.x,this.z),14,t||1),this.group.position.set(this.x,this.y,this.z),this.group.rotation.y=this.h,this.body){this.body.rotation.set(this.pitch,0,this.roll);for(let e of this.wheels)e.hub.rotation.y=e.front?-this.steer:0,e.spin.rotation.x+=(this.vf||0)/this.t.r*t}this.shake=Ye(this.shake,0,5,t)}};var up=r=>Math.round(r).toString().replace(/\B(?=(\d{3})+(?!\d))/g," "),ze=r=>up(r)+" söm",dp=["Dilnoza opa","Jasur","Madina","Akmal aka","Nigora","Sardor","Zulfiya xola","Bekzod","Kamola","Rustam aka","Şahnoza","Otabek","Hikmat ota","Laylo"],zs={start:["Assalomu alaykum! {to}ga olib boring, iltimos.","Xayriyat, keldingiz! {to}ga şoşilyapman.","{to}ga ketdik. Konditsioner işlaydimi?","Salom! {to}ga. Orqada ötirsam maylimi?"],chat:["Neça yildan beri taksi haydaysiz?","Bugun havo zör-a?","Şu yerda bir zör somsaxona bor, albatta kiring.","Musiqani sal balandroq qöying!","Oldinlari bu yerlar butunlay boşqaça edi.","Köçalar bugun boş ekan, omadimiz bor!","Şunaqa toza maşina kam uçraydi."],road:["Paxtazorlarni qarang, qanday çiroyli!","Yöl uzoq, bir gaplaşib ketaylik.","Qovun olib ketsakmikan?","Metan navbatini qarang, yaxşiyam şoşilmayapmiz."],fast:["Sekinroq haydang, uyda meni kutişyapti!","Biz uçaqda emasmiz, sekinroq!","Voy, yuragim çiqib ketdi! Sekinroq!"],hit:["Voy! Ehtiyot böling!","Çoyim tökilib ketdi!","Eh, maşinaga uvol boldi!".replace("boldi","böldi")],red:["Qizilda ötdingiz-ku!","Svetoforga qaramadingizmi?"],good:["Rahmat! Haydaşingizga gap yöq!","Zör yetib keldik! Qaytimi kerak emas.","Beş yulduz qöyaman. Oq yöl!"],ok:["Rahmat, yetib keldik.","Mayli, rahmat. Oq yöl!"],bad:["Xudoga şukur, tirik yetib keldik...","Keyingi safar metroda ketaman."]};Object.assign(zs,{lost:["Kortej uzilib qoldi, sekinroq!","Orqadagilar yetolmayapti, sekinroq!"],wedding:{start:["Assalomu alaykum! {to}ga, mehmonlar kutyapti!","Ketdik! Signalni bosib boring, mahalla eşitsin!"],chat:["Signal bosing, töy bölyapti!","Kelin sal hayajonda, silliq haydang.","Karnayçilar oldinroq yetib borgan ekan!","Bugun hamma bizga qarayapti!"],fast:["Sekinroq, kelinning gullari uçib ketdi!"],hit:["Voy! Töy maşinasi-ya!","Ehtiyot böling, kortej buzilmasin!"],good:["Töylar muborak! Sizga katta rahmat!","Eng çiroyli kortej böldi! Rahmat!"],ok:["Yetib keldik, rahmat! Töyga kiring!"],bad:["Töyga yetib keldik-u, yurak qolmadi..."]},ambulance:{start:["Tezroq şifoxonaga, iltimos!","Şifokorlar kutyapti, ketdik!"],chat:["Sirena yoqilgan, yöl berişyapti.","Yana ozgina qoldi, çidab turibman.","Körinib qoldi, yetib boramiz."],hit:["Ehtiyot böling, orqada bemor bor!"],good:["Vaqtida yetkazdingiz. Katta rahmat!","Siz tufayli hammasi yaxşi böladi!"],ok:["Yetib keldik, rahmat."],bad:["Yöl juda oğir ötdi, lekin yetib keldik."]}});var ks={red:{sum:4e4,title:"Qizil çiroqda ötdingiz"},speed:{sum:3e4,title:"Tezlikni oşirdingiz"},hit:{sum:25e3,title:"Boşqa maşinaga urildingiz"}};var Ni=Math.random,Eg=14,Ag=85,Vo=9,pp=r=>Math.round(r/500)*500,Xo={taxi:{name:"Taksi",about:"Yölovçi taşiş"},wedding:{name:"Töy korteji",about:"Kelin-kuyovni töyxonaga"},ambulance:{name:"Tez yordam",about:"Bemorga vaqtida yetib boriş"}},Wo=class{constructor(t){this.g=t,this.state="idle",this.wait=2,this.boxNode=null,this.over=0,this.cool={},this.t=0;let e=i=>(t.scene.add(i.group),i);this.rider=e(new gn),this.bride=e(new gn({shirt:16777215,dress:!0})),this.cop=e(new gn({shirt:2572410,pants:1910594,hat:"cap",vest:!0}))}get kind(){return this.g.save.job}get siren(){return this.kind==="ambulance"&&(this.state==="pickup"||this.state==="drive")}get target(){return this.state==="pickup"?this.job.from:this.state==="drive"?this.job.to:null}get locked(){return this.state==="boarding"||!!(this.pull&&this.pull.cop)}reset(){this.state="idle",this.wait=2,this.job=null,this.pull=null,this.t=0;for(let t of[this.rider,this.bride,this.cop])t.group.visible=!1;this.g.convoy.hide(),this.g.sound.band(!1),this.g.hud.offer(null),this.g.hud.task(null),this.g.hud.show("pull",!1)}makeOffer(){let{world:t,player:e,save:i}=this.g,n=e.z<1e3?"toshkent":"qarshi",s=g=>Math.hypot(g.x-e.x,g.z-e.z),a=t.pois.filter(g=>g.city===n),o=a.filter(g=>!g.tag&&s(g)>45).sort((g,v)=>s(g)-s(v)),l=this.kind,h=ie(Ni,o.slice(0,5)),c,u=!1,d,p=g=>Math.hypot(g.x-h.x,g.z-h.z),m=()=>t.route(h.x,h.z,c.x,c.z).len;l==="ambulance"?(h=ie(Ni,o.slice(1,7)),c=a.find(g=>g.tag==="hospital"),d=45e3+m()*50):l==="wedding"?(u=i.weddings>0&&Ni()<.3,c=t.pois.find(g=>g.tag==="wedding"&&(u?g.city!==n:g.city===n)),h=ie(Ni,o.filter(g=>Math.hypot(g.x-c.x,g.z-c.z)>200).slice(0,6)),d=6e4+m()*(u?85:80)):(u=i.trips>0&&(i.trips%4===3||Ni()<.12),c=ie(Ni,t.pois.filter(g=>g!==h&&(u?g.city!==n:g.city===n)&&p(g)>200)),d=(9e3+m()*(u?75:48))*Wn[i.car].mult);let x=l==="wedding"?"Kelin va kuyov":l==="ambulance"?"Bemor":ie(Ni,dp),f=l==="wedding"?Xo.wedding.name:l==="ambulance"?"103 çaqiruv":u?"Şaharlararo":Wn[i.car].tier;this.job={kind:l,from:h,to:c,far:u,name:x,tier:f,dist:m(),toPickup:t.route(e.x,e.z,h.x,h.z).len,price:pp(d),comfort:100,mood:40,chat:12},this.state="offer",this.wait=18,this.g.hud.offer(this.job),this.g.sound.ding()}accept(){if(this.state!=="offer")return;let t=this.job,e=t.from,i=this.rider;this.state="pickup",this.g.hud.offer(null),this.g.sound.ding(),t.kind==="ambulance"&&(t.time=t.left=t.toPickup/10+28),i.shirt.color.set(t.kind==="wedding"?1776932:ie(Ni,[11879214,4157352,3112795,9063302,15262936])),this.stand(i,e,0),t.kind==="wedding"&&this.stand(this.bride,e,.75)}stand(t,e,i){let n=be[e.d];t.group.position.set(e.px+n[0]*i,.15,e.pz+n[1]*i),t.group.rotation.y=Math.atan2(e.x-e.px,e.z-e.pz),t.group.visible=!0,t.rest()}skip(){this.state==="offer"&&(this.next(2.5),this.g.hud.offer(null))}next(t){this.state="idle",this.wait=t,this.job=null,this.t=0}door(t=1,e=.5){let i=this.g.player,n=Math.sin(i.h),s=Math.cos(i.h);return{x:i.x-s*1.5*t-n*e,z:i.z+n*1.5*t-s*e}}move(t,e,i,n=2.6){let s=t.group.position,a=e.x-s.x,o=e.z-s.z,l=Math.hypot(a,o);if(l<.25)return!0;let h=Math.min(l,n*i);return s.x+=a/l*h,s.z+=o/l*h,s.y=this.g.world.groundHeight(s.x,s.z),t.group.rotation.y=Math.atan2(a,o),t.walk(i,n/1.7),!1}say(t){let e=this.job;if(!e)return;let i=zs[e.kind]&&zs[e.kind][t];this.g.hud.say(e.name,ie(Ni,i||zs[t]).replace("{to}",e.to.name))}upset(t,e){let i=this.job;this.state==="drive"&&(i.comfort=Math.max(0,i.comfort-e),this.cool["say"+t]>0||(this.say(t),this.cool["say"+t]=6))}horn(){let t=this.job;!t||t.kind!=="wedding"||this.state!=="drive"||this.cool.horn>0||(this.cool.horn=.5,t.mood=Math.min(100,t.mood+11),this.g.convoy.honk(this.g.sound))}clock(t){let e=Math.max(0,Math.ceil(t));return t>0?`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`:"Keçikdingiz"}update(t){let{player:e,hud:i,world:n}=this.g,s=this.job,a=e.speed<.9,o=l=>Math.hypot(l.x-e.x,l.z-e.z);for(let l in this.cool)this.cool[l]-=t;switch(this.rules(t),this.police(t),this.state){case"idle":i.task(this.kind==="ambulance"?"Çaqiruv kutilyapti":"Buyurtma kutilyapti","Köçada bemalol yuring"),(this.wait-=t)<=0&&!this.pull&&this.makeOffer();break;case"offer":this.wait-=t,i.task(null),this.wait<=0&&this.skip();break;case"pickup":{let l=o(s.from),h=performance.now()/1e3;if(this.rider.wave(h),s.kind==="wedding"&&this.bride.wave(h+1),s.kind==="ambulance"&&(s.left-=t)<=0){i.toast("Keç qoldingiz, boşqa brigada yetib bordi","bad",4),this.g.sound.bad(),this.rider.group.visible=!1,this.rate(1.5),this.next(3);break}i.task(s.from.name,l<Vo+8?"Şu yerda töxtang":`${s.name} kutyapti`,s.kind==="ambulance"?this.clock(s.left):`${Math.round(this.g.routeLen/5)*5} m`),l<Vo&&a&&(this.state="boarding",this.t=0,this.rider.rest(),this.bride.rest());break}case"boarding":this.board(t,s);break;case"drive":this.drive(t,s,o(s.to),a);break;case"leaving":{this.t+=t;let l=this.move(this.rider,{x:s.to.px,z:s.to.pz},t,1.6),h=s.kind!=="wedding"||this.move(this.bride,{x:s.to.px+1,z:s.to.pz+1},t,1.5);(l&&h&&s.kind!=="wedding"||this.t>(s.kind==="wedding"?7:5))&&(this.rider.group.visible=this.bride.group.visible=!1,this.g.convoy.hide(),this.g.sound.band(!1),this.next(2.5));break}}}board(t,e){this.t+=t,this.g.hud.task(e.from.name,`${e.name} ötiryapti`);let i=this.move(this.rider,this.door(),t),n=e.kind!=="wedding"||this.move(this.bride,this.door(1,1),t,2.2);!(i&&n)&&this.t<8||(this.t=0,this.rider.group.visible=this.bride.group.visible=!1,this.state="drive",e.time=e.left=e.kind==="ambulance"?e.dist/10+26:e.dist/8.5+40,e.kind==="wedding"&&(this.g.convoy.show(),this.g.sound.band(!0)),this.say("start"),this.g.sound.ding())}drive(t,e,i,n){let{hud:s,world:a,player:o,convoy:l}=this.g,h=i<Vo+8;e.left-=t,e.chat-=t,e.chat<0&&(e.chat=16+Ni()*10,this.say(!a.cityAt(o.x,o.z)&&e.kind==="taxi"?"road":"chat")),e.kind==="wedding"?(e.mood=Math.max(0,e.mood-2.2*t),l.lag>48&&this.upset("lost",7*t),s.task(e.to.name,h?"Şu yerda töxtang":`Kortej: ${l.cars.length} maşina · signal bosing`,`Kayfiyat ${Math.round(e.mood)}%`)):s.task(e.to.name,h?"Şu yerda töxtang":`${e.name} · ${ze(e.price)}`,this.clock(e.left)),i<Vo&&n&&this.finish()}rate(t){let e=this.g.save.ratings;e.push(+t.toFixed(1)),e.length>20&&e.shift()}finish(){let{hud:t,save:e,sound:i}=this.g,n=this.job,s=n.left<0&&n.kind!=="wedding",a=$t(5-(100-n.comfort)/22-(s?n.kind==="ambulance"?1.8:.8:0),1,5),o=pp(n.kind==="wedding"?n.price*.4*n.mood/100:n.kind==="ambulance"?s?0:n.price*.3*n.left/n.time:a>4.4?n.price*.15:0),l=n.kind==="ambulance"?"mukofot":n.kind==="wedding"?"töyona":"çoyçaqa";e.money+=n.price+o,e.trips++,n.kind==="wedding"&&(e.weddings=(e.weddings||0)+1),this.rate(a),this.g.persist(),this.say(a>4.4?"good":a>3?"ok":"bad"),t.toast(`+${ze(n.price)}${o?` va ${ze(o)} ${l}`:""}`,"good",3.6),i.cash(),n.kind==="wedding"&&this.g.confetti(n.to);let h=(c,u)=>{c.group.position.set(u.x,0,u.z),c.group.visible=!0};h(this.rider,this.door()),n.kind==="wedding"&&h(this.bride,this.door(1,1.3)),this.state="leaving",this.t=0,t.task("Yetib keldingiz",`Baho: ${a.toFixed(1)} yulduz`)}rules(t){let{world:e,player:i}=this.g,n=i.speed,s=this.limit=e.cityAt(i.x,i.z)?60:100,a=null;for(let o of e.nodes)if(Math.abs(o.x-i.x)<8&&Math.abs(o.z-i.z)<8){a=o;break}if(a&&a!==this.boxNode&&n>2&&a.light&&!this.siren){let o=Math.abs(i.vx)>Math.abs(i.vz)?i.vx>0?0:2:i.vz>0?1:3,l=be[o];(i.x-a.x)*l[0]+(i.z-a.z)*l[1]<0&&e.redFor(a,o)>.6&&(this.violation("red"),this.upset("red",16))}if(this.boxNode=a,this.siren){this.over=0;return}this.over=i.kmh>s+12?this.over+t:0,i.kmh>s+28&&this.state==="drive"&&this.upset("fast",5*t),this.over>1.4&&!(this.cool.speed>0)&&(this.cool.speed=14,this.violation("speed"))}crash(t){this.upset("hit",$t(t*2.4,4,30)),t>5&&!this.siren&&!(this.cool.hit>0)&&(this.cool.hit=8,this.nearPolice()&&this.violation("hit"))}nearPolice(){let{world:t,player:e}=this.g;return t.police.find(i=>Math.hypot(i.x-e.x,i.z-e.z)<Ag)}violation(t){if(this.pull||this.locked)return;let{hud:e,sound:i}=this.g,n=ks[t];if(this.nearPolice()){this.pull={kind:t,t:Eg},i.siren(),e.show("pull",!0);return}t!=="hit"&&(this.pay(n.sum/2),e.toast(`${n.title}. Kamera jarimasi: ${ze(n.sum/2)}`,"bad",4),i.bad())}pay(t){let e=this.g.save;e.money=Math.max(0,e.money-t),this.g.persist()}police(t){let e=this.pull,{player:i,hud:n,sound:s}=this.g,a=Math.sin(i.h),o=Math.cos(i.h);if(!e){this.cop.group.visible=!1;return}if(!e.open){if(e.cop){let l=this.move(this.cop,{x:i.x+o*1.75+a*.35,z:i.z-a*1.75+o*.35},t,3);if(e.walk+=t,!l&&e.walk<5)return;let h=this.cop.group.position;this.cop.rest(),this.cop.group.rotation.y=Math.atan2(i.x-h.x,i.z-h.z),e.open=!0,this.g.openPolice(ks[e.kind]);return}if(e.t-=t,n.set("pullT",String(Math.max(0,Math.ceil(e.t)))),i.speed<.8)e.cop=!0,e.walk=0,n.show("pull",!1),this.cop.group.position.set(i.x+o*2.4-a*7,0,i.z-a*2.4-o*7),this.cop.group.visible=!0;else if(e.t<=0){this.pull=null,n.show("pull",!1);let l=ks[e.kind].sum*2;this.pay(l),n.toast(`YPX işorasida töxtamadingiz. Jarima: ${ze(l)}`,"bad",4.5),s.bad()}}}settle(){let t=ks[this.pull.kind];this.pay(t.sum),this.pull=null,this.cop.group.visible=!1,this.cool.speed=10,this.g.hud.toast(`Jarima tölandi: ${ze(t.sum)}. Oq yöl!`,"",3)}};var fp=9,xn=.5,Rg=420,Cg=18,Ig=28,jo=class{constructor(t,e){this.root=new te,this.root.visible=!1,t.add(this.root),this.shades={set visible(i){this.list.forEach(n=>{n.visible=i})},list:[]},this.trail=[],this.total=0,this.lag=0,this.w=e,this.cars=["sedan","biznes","sedan","mitti"].map((i,n)=>{let{paint:s,rest:a,t:o}=e.carGeo(i),l=new te,h=new Tt(s,new Pe({color:[16185076,1382171,16185076,16185076][n],shininess:90})),c=new Tt(a,e.mats.car);h.castShadow=c.castShadow=!0;let u=new Tt(new Kt(o.hw*3.3,o.len*1.3).rotateX(-Math.PI/2),e.shadeMat);return u.position.y=.035,u.renderOrder=2,this.shades.list.push(u),l.add(h,c,Ec(o),u),this.root.add(l),{g:l,s:0,v:0,x:0,z:0,h:0,half:o.len/2,hw:o.hw}})}resetTrail(t){this.trail=[],this.total=80;let e=Math.sin(t.h),i=Math.cos(t.h);for(let n=80;n>=0;n-=xn)this.trail.push([t.x-e*n,t.z-i*n])}get active(){return this.root.visible}show(){this.root.visible=!0,this.cars.forEach((t,e)=>{t.s=this.total-fp*(e+1),t.v=0})}hide(){this.root.visible=!1,this.lag=0}honk(t){this.cars.forEach((e,i)=>setTimeout(()=>t.horn(.07-i*.012,1+(i%2?.12:-.08)+i*.03),140+i*150))}at(t){let e=this.trail,i=this.total-(e.length-1)*xn,n=$t((t-i)/xn,0,e.length-1.001),s=Math.floor(n),a=n-s,o=e[s],l=e[s+1];return[o[0]+(l[0]-o[0])*a,o[1]+(l[1]-o[1])*a]}update(t,e){let i=this.trail[this.trail.length-1],n=e.x-i[0],s=e.z-i[1],a=Math.hypot(n,s);if(a>25){this.resetTrail(e),this.active&&this.show();return}if(e.vf>0)for(;a>=xn;){let l=this.trail[this.trail.length-1];this.trail.push([l[0]+n/a*xn,l[1]+s/a*xn]),this.total+=xn,a-=xn;let h=this.trail[this.trail.length-1];n=e.x-h[0],s=e.z-h[1],this.trail.length>Rg&&this.trail.shift()}if(!this.active)return;let o=this.w.cityAt(e.x,e.z)?Cg:Ig;this.cars.forEach((l,h)=>{let c=h?this.cars[h-1].s:this.total,u=$t((c-fp-l.s)*1.6,0,o+(c-l.s>30?3:0));l.v=u>l.v?Math.min(u,l.v+5*t):Math.max(u,l.v-12*t),l.s=Math.min(l.s+l.v*t,c-6);let d=this.at(l.s+1.3),p=this.at(l.s-1.3);l.x=(d[0]+p[0])/2,l.z=(d[1]+p[1])/2,l.h=Math.atan2(d[0]-p[0],d[1]-p[1]),l.g.position.set(l.x,this.w.groundHeight(l.x,l.z)*.7,l.z),l.g.rotation.y=l.h}),this.lag=this.total-this.cars[0].s}};var mp=r=>r<950?`${Math.round(r/10)*10} m`:`${(r/1e3).toFixed(1)} km`,Yt=r=>document.getElementById(r),qo=class{constructor(t){this.w=t,this.map=Yt("map"),this.g=this.map.getContext("2d"),this.last={},this.toastT=0,this.sayT=0}set(t,e){this.last[t]!==e&&(this.last[t]=e,Yt(t).textContent=e)}show(t,e){let i="v"+t;this.last[i]!==e&&(this.last[i]=e,Yt(t).hidden=!e)}toast(t,e="",i=3){let n=Yt("toast");n.textContent=t,n.className=e,n.hidden=!1,n.style.animation="none",n.offsetWidth,n.style.animation="",this.toastT=i}say(t,e,i=4.2){this.set("sayName",t),this.set("sayText",e),this.show("say",!0),this.sayT=i}tick(t,e){this.toastT>0&&(this.toastT-=t)<=0&&(Yt("toast").hidden=!0),this.sayT>0&&(this.sayT-=t)<=0&&this.show("say",!1),this.set("kmh",String(Math.round(e.kmh))),this.set("limit",String(e.limit)),Yt("limit").classList.toggle("over",e.kmh>e.limit+3),this.set("money",ze(e.money)),this.set("rating",e.rating.toFixed(1)),this.set("where",e.where)}task(t,e,i=""){this.show("task",!!t),t&&(this.set("taskTitle",t),this.set("taskSub",e),this.set("taskExtra",i))}offer(t){this.show("offer",!!t),t&&(this.set("oTier",t.tier),this.set("oName",t.name),this.set("oFrom",t.from.name),this.set("oTo",t.to.name),this.set("oPrice",ze(t.price)),this.set("oDist",`${mp(t.toPickup)} narida · yöl ${mp(t.dist)}`))}drawMap(t,e,i,n){let s=this.g,a=this.map.width,o=a/2,l=a/330,h=this.w;s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,a,a),s.save(),s.beginPath(),s.arc(o,o,o-2,0,7),s.clip(),s.fillStyle=t.z>450?"#e6d6b2":"#cfe0b4",s.fillRect(0,0,a,a),s.translate(o,o*1.2),s.rotate(t.h-Math.PI),s.scale(l,l),s.translate(-t.x,-t.z),s.fillStyle="#6fb3bd",s.fillRect(t.x-400,1556,800,48),s.lineCap="round";for(let[u,d]of[["#a9a396",19],["#ffffff",15]]){s.strokeStyle=u,s.lineWidth=d,s.beginPath();for(let p of h.edges){let m=h.nodes[p.a],x=h.nodes[p.b];Math.min(Math.abs(m.x-t.x),Math.abs(x.x-t.x))>330||Math.min(m.z,x.z)>t.z+330||Math.max(m.z,x.z)<t.z-330||(s.moveTo(m.x,m.z),s.lineTo(x.x,x.z))}s.stroke()}i&&(s.strokeStyle="#f0a800",s.lineWidth=9,s.lineJoin="round",s.beginPath(),i.forEach((u,d)=>d?s.lineTo(u.x,u.z):s.moveTo(u.x,u.z)),s.stroke());for(let u of n)s.fillStyle="#1d4fa0",s.fillRect(u.x-7,u.z-7,14,14);s.restore();let c=(u,d,p,m)=>{s.fillStyle="#16181d",s.beginPath(),s.arc(u,d,p+3,0,7),s.fill(),s.fillStyle=m,s.beginPath(),s.arc(u,d,p,0,7),s.fill()};if(e){let u=t.h-Math.PI,d=(e.x-t.x)*l,p=(e.z-t.z)*l,m=d*Math.cos(u)-p*Math.sin(u),x=d*Math.sin(u)+p*Math.cos(u)+o*.2,f=Math.hypot(m,x),g=o-13;f>g&&(m*=g/f,x*=g/f),c(o+m,o+x,8,"#ffc400")}s.fillStyle="#d6202a",s.strokeStyle="#fff",s.lineWidth=3,s.beginPath(),s.moveTo(o,o*1.2-14),s.lineTo(o+10,o*1.2+10),s.lineTo(o,o*1.2+5),s.lineTo(o-10,o*1.2+10),s.closePath(),s.stroke(),s.fill(),s.strokeStyle="#16181d",s.lineWidth=5,s.beginPath(),s.arc(o,o,o-3,0,7),s.stroke()}};var Yo=class{constructor(){this.on=!0}start(){var h,c;if(this.ctx){(c=(h=this.ctx).resume)==null||c.call(h);return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.out=e.createGain(),this.out.gain.value=this.on?.5:0,this.out.connect(e.destination);let i=this.filter=e.createBiquadFilter();i.type="lowpass",i.frequency.value=300;let n=this.eng=e.createGain();n.gain.value=0,i.connect(n),n.connect(this.out),this.osc=[["sawtooth",1],["square",.5]].map(([u,d])=>{let p=e.createOscillator();return p.type=u,p.frequency.value=50*d,p.connect(i),p.start(),[p,d]});let s=this.noise=e.createBuffer(1,e.sampleRate,e.sampleRate),a=s.getChannelData(0);for(let u=0;u<a.length;u++)a[u]=Math.random()*2-1;let o=e.createBufferSource();o.buffer=s,o.loop=!0;let l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=700,this.wind=e.createGain(),this.wind.gain.value=0,o.connect(l),l.connect(this.wind),this.wind.connect(this.out),o.start()}sleep(t){var e,i,n,s;this.ctx&&(t?(i=(e=this.ctx).suspend)==null||i.call(e):(s=(n=this.ctx).resume)==null||s.call(n))}wake(){var t,e,i,n;this.ctx&&this.ctx.state!=="running"&&((n=(i=(e=(t=this.ctx).resume)==null?void 0:e.call(t))==null?void 0:i.catch)==null||n.call(i,()=>{}))}toggle(){return this.on=!this.on,this.out&&(this.out.gain.value=this.on?.5:0),this.on}engine(t,e,i){if(!this.ctx)return;let n=this.ctx.currentTime,a=42+(t<7?t/7:t<14?.45+(t-7)/12:t<23?.5+(t-14)/16:.55+(t-23)/30)*88;this.osc.forEach(([o,l])=>o.frequency.setTargetAtTime(a*l,n,.06)),this.filter.frequency.setTargetAtTime(220+e*420+t*12,n,.08),this.eng.gain.setTargetAtTime(i?.1+e*.09:0,n,.08),this.wind.gain.setTargetAtTime(i?Math.min(.09,t*.0026):0,n,.1)}tone(t,e,i="sine",n=.2,s=0,a){if(!this.ctx)return;let o=this.ctx,l=o.currentTime+s,h=o.createOscillator(),c=o.createGain();h.type=i,h.frequency.setValueAtTime(t,l),a&&h.frequency.linearRampToValueAtTime(a,l+e),c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(n,l+.012),c.gain.setValueAtTime(n,l+e*.7),c.gain.linearRampToValueAtTime(0,l+e),h.connect(c),c.connect(this.out),h.start(l),h.stop(l+e+.02)}horn(t=.16,e=1){this.tone(415*e,.42,"square",t*.5),this.tone(523*e,.42,"square",t*.5)}cash(){[880,1175,1568].forEach((t,e)=>this.tone(t,.16,"triangle",.22,e*.08))}ding(){this.tone(988,.13,"sine",.22),this.tone(1319,.24,"sine",.2,.12)}bad(){this.tone(240,.22,"square",.1),this.tone(180,.3,"square",.1,.18)}siren(){for(let t=0;t<4;t++)this.tone(t%2?960:640,.38,"triangle",.16,t*.38,t%2?640:960)}band(t){if(t!==!!this.playing&&(this.playing=t,!(!this.ctx||!t))){this.beat=0,this.nextBeat=this.ctx.currentTime+.1;for(let[e,i]of[98,98,131,98].entries())this.tone(i,.42,"sawtooth",.13,e*.45,i*1.02)}}drum(t,e){let i=this.ctx,n=i.createOscillator(),s=i.createGain();n.type="sine",n.frequency.setValueAtTime(e?130:330,t),n.frequency.exponentialRampToValueAtTime(e?62:210,t+.1),s.gain.setValueAtTime(e?.3:.12,t),s.gain.exponentialRampToValueAtTime(.001,t+(e?.22:.09)),n.connect(s),s.connect(this.out),n.start(t),n.stop(t+.25)}music(){if(!this.playing||!this.ctx||this.ctx.state!=="running")return;let t=.19,e=[0,1,3,4,3,1,0,0,4,5,7,5,4,3,1,0],i=[440,466,554,587,659,698,784,880];for(this.nextBeat<this.ctx.currentTime-1&&(this.nextBeat=this.ctx.currentTime+.05);this.nextBeat<this.ctx.currentTime+.25;){let n=this.beat%8,s=this.nextBeat;if([0,3,6].includes(n)&&this.drum(s,!0),[1,2,4,5,7].includes(n)&&this.drum(s,!1),this.beat%2===0&&this.beat%64>=16){let a=i[e[this.beat/2%16]];this.tone(a,t*1.9,"sawtooth",.035,s-this.ctx.currentTime,a*1.012)}this.beat++,this.nextBeat+=t}}wail(t,e){if(!e){this.wailT=0;return}(this.wailT=(this.wailT||0)-t)<=0&&(this.wailT=.92,this.tone(660,.44,"triangle",.085,0,700),this.tone(880,.44,"triangle",.085,.46,840))}crash(t){if(!this.ctx)return;let e=this.ctx,i=e.createBufferSource(),n=e.createGain(),s=e.createBiquadFilter();i.buffer=this.noise,s.type="lowpass",s.frequency.value=900+t*1500,n.gain.setValueAtTime(Math.min(.7,.2+t*.5),e.currentTime),n.gain.exponentialRampToValueAtTime(.001,e.currentTime+.35),i.connect(s),s.connect(n),n.connect(this.out),i.start(),i.stop(e.currentTime+.4),this.tone(90,.16,"sine",.4)}};var Gs=[{px:[15e5,4e6],shadow:2048,far:620,cars:1},{px:[105e4,21e5],shadow:1024,far:470,cars:1},{px:[8e5,15e5],shadow:0,far:380,cars:.85},{px:[48e4,95e4],shadow:0,far:280,cars:.6},{px:[28e4,55e4],shadow:0,far:220,cars:.45}],gp="shahar-taksi-sifat",Pg=864e5;function xp(){let r=/[?&]sifat=([0-4])/.exec(location.search);if(r)return Number(r[1]);try{let t=JSON.parse(localStorage.getItem(gp));return t&&Date.now()-t.t<Pg&&Gs[t.q]?t.q:-1}catch{return-1}}function vp(r){try{localStorage.setItem(gp,JSON.stringify({q:r,t:Date.now()}))}catch{}}function _p(r,t){let e=r.getExtension("WEBGL_debug_renderer_info"),i=String(r.getParameter(e?e.UNMASKED_RENDERER_WEBGL:r.RENDERER)),n=h=>Number((h.exec(i)||[])[1]||0);if(/swiftshader|llvmpipe|softpipe|basic render/i.test(i))return 4;if(!t)return/apple|nvidia|geforce|radeon (rx|pro)/i.test(i)?0:1;let s=navigator.deviceMemory||4,a=n(/adreno\D*(\d{3})/i),o=n(/mali-g(\d+)/i),l=2;return(/apple|immortalis|xclipse/i.test(i)||a>=640||o>70&&o<80||o>=615)&&(l=1),(/mali-t|powervr.*(ge8|g6)/i.test(i)||a&&a<610||o&&o<52)&&(l=3),s<=2?3:s<=3?Math.max(l,2):l}var Zo=class{constructor(){this.wait=2,this.n=this.sum=this.bad=this.test=0,this.done=!1}tick(t){if(this.done||document.hidden||t>1)return 0;if(this.wait>0)return this.wait-=t,0;if(this.n++,this.sum+=t,this.sum<1.2)return 0;let e=this.n/this.sum,i=e>27.5&&e<32;return this.n=this.sum=0,this.test&&(this.test=0,i)?(this.done=!0,-1):e>=45?(this.bad=0,0):(this.bad+=e<17?2:1,this.bad<2?0:(this.bad=0,this.wait=.8,this.test=i?1:0,e<17?2:1))}};var yp="shahar-taksi-1",Lg=13624046,Hs={paint:4e4,disk:8e4,engine:[15e4,3e5,6e5]},Xn=matchMedia("(pointer: coarse)").matches,Dg=()=>({money:5e4,trips:0,ratings:[],car:"sedan",owned:["sedan"],paint:0,paints:[0],disk:0,disks:[0],engine:0,sound:!0,job:"taxi",hour:10}),Ac=[[0,10466538,.85,1.15,2373212,660016,1],[5,10466538,.85,1.15,2899816,857908,1],[6.4,16757370,1.5,1,15910048,5210040,.35],[8,16773330,2.8,1.5,13624046,2713282,0],[17,16773330,2.9,1.55,13624046,2713282,0],[18.8,16751189,2.1,1.05,16037002,4876966,.3],[20,11055334,.9,1.1,4473966,1318986,.92],[21,10466538,.85,1.15,2373212,660016,1],[24,10466538,.85,1.15,2373212,660016,1]],Rc=class{constructor(t){this.save=Object.assign(Dg(),this.load(),t||{}),this.mode="menu",this.keys={},this.pads={},this.time=0,this.routeLen=0,this.watch=new Zo,this.initScene(),this.world=new Oo(this.scene,Xn||this.quality>1),this.hud=new qo(this.world),this.sound=new Yo,this.sound.on=this.save.sound,this.player=new Ho(this.scene,this.world,this.env),this.traffic=new ko(this.world,Xn?30:44),this.crowd=new Go(this.world,Xn?22:34),this.convoy=new jo(this.scene,this.world),this.jobs=new Wo(this),this.traffic.onHonk=(e,i)=>this.sound.horn($t(.16-i*.003,.02,.12)),this.buildPolice(),this.buildGuides(),this.buildNight(),this.buildConfetti(),this.applyCar(),this.place("toshkent"),this.menuSpot(),this.bind(),this.setQuality(this.quality),this.refreshMenu(),this.step(0)}run(){this.clock=performance.now(),this.renderer.setAnimationLoop(t=>this.frame(t))}load(){try{return JSON.parse(localStorage.getItem(yp))||{}}catch{return{}}}persist(){try{localStorage.setItem(yp,JSON.stringify(this.save))}catch{}}get rating(){let t=this.save.ratings;return t.length?t.reduce((e,i)=>e+i,0)/t.length:5}initScene(){let t=xp(),e=this.renderer=new Ro({canvas:Yt("view"),antialias:t<3&&!(navigator.deviceMemory<=2),powerPreference:"high-performance"});this.quality=t<0?_p(e.getContext(),Xn):t,e.debug.checkShaderErrors=!1,e.toneMapping=Es,e.toneMappingExposure=1.12,e.shadowMap.type=Ln;let i=this.scene=new dr;i.fog=new ls(Lg,130,620),this.cam=new Ie(62,1,.4,1700),this.hemi=new Ms(14478591,9405798,1.55),i.add(this.hemi);let n=this.sun=new Ss(16773330,2.9),s=n.shadow.camera;s.left=s.bottom=-46,s.right=s.top=46,n.shadow.radius=2.2,s.near=10,s.far=320,n.shadow.bias=-6e-4,n.shadow.normalBias=.05,i.add(n,n.target);let a=this.sky=new te;i.add(a);let o=new Tt(new li(1500,24,16),new Ve({side:We,depthWrite:!1,fog:!1,uniforms:{sun:{value:new A(.55,.62,.42).normalize()},low:{value:new mt(.62,.76,.86)},top:{value:new mt(.16,.4,.76)},night:{value:0}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 sun,low,top;uniform float night;float hash(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}void main(){vec3 n=normalize(d);float h=max(n.y,0.);vec3 c=mix(low,top,pow(h,.55));float s=max(dot(n,sun),0.);c+=vec3(1.,.86,.6)*(pow(s,900.)*2.+pow(s,12.)*.16)*(1.-night*.9);vec3 q=floor(n*190.);float t=hash(q);c+=vec3(.9,.95,1.)*step(.9975,t)*night*smoothstep(.05,.3,h)*(.4+.6*fract(t*977.));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));o.renderOrder=-10,a.add(o),this.dome=o;let l=[],h=[],c=150;for(let x=0;x<=c;x++){let f=x/c*Math.PI*2,g=Math.max(0,Math.cos(f-.5)),v=14+(50+110*g)*(.55+.25*Math.sin(f*13)+.2*Math.sin(f*31+2)+.12*Math.sin(f*67));l.push(Math.cos(f)*1300,-20,Math.sin(f)*1300,Math.cos(f)*1300,v,Math.sin(f)*1300),x<c&&h.push(x*2,x*2+1,x*2+2,x*2+1,x*2+3,x*2+2)}let u=new Xt;if(u.setAttribute("position",new gt(l,3)),u.setIndex(h),this.hillMat=new ee({color:11125462,side:qe,fog:!1}),a.add(new Tt(u,this.hillMat)),this.quality>1){this.env=null;return}let d=new dr;d.add(new Tt(new li(50,16,12),o.material.clone()));let p=new Tt(new dn(49,24).rotateX(-Math.PI/2),new ee({color:7170914}));p.position.y=-2,d.add(p);let m=new Lr(e);this.env=m.fromScene(d,.02,.1,100).texture,m.dispose()}buildPolice(){this.flash=[];for(let t of this.world.police){let{paint:e,rest:i,t:n}=this.world.carGeo("sedan"),s=new te,a=new Tt(e,new Pe({color:16119544,shininess:90})),o=new Tt(i,this.world.mats.car);s.add(a,o);let l=new pe({color:1920928});for(let u of[1,-1]){let d=new Tt(new Kt(3.4,.2),l);d.position.set(u*(n.hw+.014),.72,0),d.rotation.y=u*Math.PI/2,s.add(d)}let h=[16722474,2777855].map((u,d)=>{let p=new Tt(new xi(.46,.13,.22),new ee({color:u,toneMapped:!1}));return p.position.set(d?-.26:.26,1.56,-.35),s.add(p),p});this.flash.push(h),s.position.set(t.x,t.city==="yol"?0:.15,t.z),s.rotation.y=t.h,this.scene.add(s),this.world.colliders.box(t.x,t.z,1.9,4.6);let c=new gn({shirt:2572410,pants:1910594,hat:"cap",vest:!0});c.group.visible=!0,c.group.position.set(t.x-1.9,t.city==="yol"?0:.15,t.z-2.6),c.group.rotation.y=-Math.PI/2,c.limbs[3][0].rotation.x=-1.2,this.scene.add(c.group);for(let u of[a,o])u.castShadow=!0;this.world.cull.push({mesh:s,x:t.x,z:t.z,r:4,max:300},{mesh:c.group,x:t.x,z:t.z,r:4,max:160}),this.world.shade(t.x,t.z,2.5,5.4)}}buildGuides(){let t=document.createElement("canvas");t.width=4,t.height=128;let e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,128);i.addColorStop(0,"rgba(255,196,0,0)"),i.addColorStop(1,"rgba(255,196,0,.75)"),e.fillStyle=i,e.fillRect(0,0,4,128),this.beam=new te;let n=new Tt(new qi(3.4,3.4,26,32,1,!0),new ee({map:new ji(t),transparent:!0,side:qe,depthWrite:!1,fog:!1}));n.position.y=13;let s=new Tt(new xr(3.1,3.8,40).rotateX(-Math.PI/2),new ee({color:16761856}));s.position.y=.06,this.beam.add(n,s),this.scene.add(this.beam),this.beam.visible=!1,this.arrows=new Oe(new Kt(2.5,2.9).rotateX(-Math.PI/2),new ee({map:this.world.tex.chevron,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),14),this.arrows.frustumCulled=!1,this.arrows.renderOrder=2,this.scene.add(this.arrows)}buildNight(){this.cloudMat=new ee({map:this.world.tex.cloud,transparent:!0,depthWrite:!1,fog:!1,opacity:.9});let t=[],e=new Kt(1,.42);for(let n=0;n<13;n++){let s=n*2.4,a=1050,o=330+n*97%260,l=new Tt(e);l.position.set(Math.cos(s)*a,210+n*73%260,Math.sin(s)*a),l.lookAt(0,60,0),l.scale.setScalar(o),l.updateMatrix(),t.push([e,l.matrix])}let i=new Tt(le(t),this.cloudMat);if(i.renderOrder=-5,i.frustumCulled=!1,this.sky.add(i),this.beamMat=this.traffic.beamMat.clone(),this.beamMat.opacity=0,this.headBeam=new Tt(new Kt(7,17).rotateX(-Math.PI/2).translate(0,0,8),this.beamMat),this.headBeam.renderOrder=3,this.scene.add(this.headBeam),!Xn){let n=this.spot=new bs(16773324,0,60,.5,.7,1.1);this.scene.add(n,n.target)}}buildConfetti(){let e=this.conf=new Oe(new Kt(.16,.24),new ee({side:qe}),160);e.frustumCulled=!1,e.visible=!1,this.scene.add(e),this.confT=0,this.confP=Array.from({length:160},(i,n)=>(e.setColorAt(n,new mt([14034010,16761856,16777215,2073517,15755924][n%5])),{x:(Math.random()-.5)*14,y:5+Math.random()*9,z:(Math.random()-.5)*14,v:1.4+Math.random()*1.6,r:Math.random()*6}))}confetti(t){this.confT=7,this.confAt=t,this.conf.visible=!0}confettiStep(t){if(this.confT<=0)return;this.confT-=t;let e=7-this.confT;if(this.confT<=0){this.conf.visible=!1;return}this.confP.forEach((i,n)=>this.conf.setMatrixAt(n,K(this.confAt.x+i.x+Math.sin(e*2+i.r)*.6,Math.max(.05,i.y-i.v*e),this.confAt.z+i.z,e*3+i.r,1,1,1,e*4+i.r))),this.conf.instanceMatrix.needsUpdate=!0}daylight(t){let e=this.save,i=e.hour>20||e.hour<5.5;if(e.hour=(e.hour+t*(i?.026:.017))%24,(this.skyT=(this.skyT||0)-t)>0)return;this.skyT=.25;let n=0;for(;Ac[n+1][0]<e.hour;)n++;let s=Ac[n],a=Ac[n+1],o=(e.hour-s[0])/(a[0]-s[0]),l=d=>s[d]+(a[d]-s[d])*o,h=d=>new mt(s[d]).lerp(new mt(a[d]),o),c=this.night=l(6),u=this.dome.material.uniforms;this.sun.color.copy(h(1)),this.sun.intensity=l(2),this.hemi.intensity=l(3),this.hemi.color.set(14478591).lerp(new mt(9414376),c),this.hemi.groundColor.set(9405798).lerp(new mt(4211292),c),this.scene.fog.color.copy(h(4)),u.low.value.copy(h(4)),u.top.value.copy(h(5)),u.night.value=c,this.hillMat.color.copy(h(4)).multiplyScalar(.82),this.cloudMat.color.setHex(16777215).lerp(h(4),.25+c*.6),this.cloudMat.opacity=.9-c*.72,this.world.setNight(c),this.traffic.setNight(c),this.beamMat.opacity=c*.6,this.headBeam.visible=c>.25,this.spot&&(this.spot.intensity=c*75),this.player.paintMat.envMapIntensity=.9-c*.6,this.player.restMat.envMapIntensity=.8-c*.62}applyCar(){let t=this.save;t.job==="wedding"?this.player.setCar("biznes",0,2,Math.max(1,t.engine),"wedding"):t.job==="ambulance"?this.player.setCar("mikrobus",0,0,Math.max(2,t.engine),"ambulance"):this.player.setCar(t.car,t.paint,t.disk,t.engine,"taxi")}setJob(t){!Xo[t]||this.save.job===t||(this.save.job=t,this.persist(),this.jobs.reset(),this.applyCar())}place(t){t==="qarshi"?this.player.teleport(-2,1496,0):this.player.teleport(2,224,Math.PI),this.camH=this.player.h,this.convoy.resetTrail(this.player),this.traffic.reset(),this.traffic.warm=this.crowd.warm=!1,this.crowd.peds.forEach(e=>{e.b=null}),this.jobs.reset()}menuSpot(){this.player.teleport(-2,92,0)}start(t){this.sound.start(),this.place(t),this.mode="drive",this.showPanels(),this.hud.toast(t==="qarshi"?"Qarşiga xuş kelibsiz!":"Toşkent köçalariga xuş kelibsiz!","",3)}drawJobs(t){Yt(t).innerHTML=Object.entries(Xo).map(([e,i])=>`<button type="button" class="item${this.save.job===e?" on":""}" data-job="${e}"><em><b>${i.name}</b><span>${i.about}</span></em></button>`).join("")}showPanels(){let t=this.mode;t!=="drive"&&(Yt("toast").hidden=!0,this.hud.toastT=0),document.body.dataset.mode=t,Yt("menu").hidden=t!=="menu",Yt("game").hidden=t==="menu"||t==="garage",Yt("garage").hidden=t!=="garage",Yt("police").hidden=t!=="police",t!=="drive"&&(this.pads={})}refreshMenu(){let t=this.save;Yt("menuInfo").textContent=t.trips?`Hamyonda ${ze(t.money)} · ${t.trips} ta safar · baho ${this.rating.toFixed(1)}`:Xn?"Yölovçi taşing, pul işlang, maşinangizni yangilang.":"Strelkalar bilan haydang, H tugmasi signal, Enter buyurtmani oladi.",this.drawJobs("mJobs"),this.showPanels()}openPolice(t){this.mode="police",Yt("pTitle").textContent=t.title,Yt("pSum").textContent=ze(t.sum),this.showPanels()}openGarage(){if(this.player.speed>2){this.hud.toast("Avval maşinani töxtating","",2);return}this.mode="garage",this.orbit=this.player.h+2.5,this.showPanels(),this.drawGarage()}drawGarage(){let t=this.save,e=t.job==="taxi";Yt("gMoney").textContent=ze(t.money),this.drawJobs("gJobs");for(let n of["boxCars","boxPaints","boxDisks"])Yt(n).hidden=!e;let i=(n,s,a,o,l,h,c)=>`<button type="button" data-kind="${n}" data-i="${s}" class="item${h?" on":""}"${!l&&o>t.money?' data-poor="1"':""}>${c?`<i style="background:${c}"></i>`:""}<em><b>${a}</b><span>${h?"Tanlangan":l?"Tanlaş":ze(o)}</span></em></button>`;Yt("gCars").innerHTML=Object.entries(Wn).map(([n,s])=>i("car",n,s.name,s.price,t.owned.includes(n),t.car===n)).join(""),Yt("gPaints").innerHTML=wc.map(([n,s],a)=>i("paint",a,n,Hs.paint,t.paints.includes(a),t.paint===a,"#"+s.toString(16).padStart(6,"0"))).join(""),Yt("gDisks").innerHTML=cp.map((n,s)=>i("disk",s,n,Hs.disk,t.disks.includes(s),t.disk===s)).join(""),Yt("gEngine").innerHTML=t.engine>=3?"<p>Motor eng yuqori darajada.</p>":i("engine",t.engine+1,`Motor: ${t.engine+1}-daraja`,Hs.engine[t.engine],!1,!1)}buy(t,e){let i=this.save,n=s=>i.money<s?(this.hud.toast(`Yana ${ze(s-i.money)} kerak`,"bad",2.2),this.sound.bad(),!1):(i.money-=s,s&&this.sound.cash(),!0);if(t==="car"){if(!i.owned.includes(e)){if(!n(Wn[e].price))return;i.owned.push(e)}i.car=e}else if(t==="engine"){if(!n(Hs.engine[i.engine]))return;i.engine++}else{let s=i[t+"s"],a=Number(e);if(!s.includes(a)){if(!n(Hs[t]))return;s.push(a)}i[t]=a}this.persist(),this.applyCar(),this.drawGarage()}bind(){let t={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"gas",KeyW:"gas",ArrowDown:"brake",KeyS:"brake",Space:"hand"};addEventListener("keydown",i=>{t[i.code]&&(this.keys[t[i.code]]=1,this.mode==="drive"&&i.preventDefault()),!i.repeat&&(this.mode==="drive"?(i.code==="Enter"&&(i.preventDefault(),this.jobs.accept()),i.code==="KeyX"&&this.jobs.skip(),i.code==="KeyH"&&this.honk(),i.code==="KeyG"&&this.openGarage(),i.code==="Escape"&&this.toMenu()):this.mode==="garage"&&i.code==="Escape"&&this.closeGarage())}),addEventListener("keyup",i=>{t[i.code]&&(this.keys[t[i.code]]=0)}),addEventListener("blur",()=>{this.keys={},this.pads={}});for(let i of document.querySelectorAll("[data-pad]")){let n=i.dataset.pad,s=()=>{this.pads[n]=0,i.classList.remove("down")};i.addEventListener("pointerdown",a=>{var o;a.preventDefault(),(o=i.setPointerCapture)==null||o.call(i,a.pointerId),this.pads[n]=1,i.classList.add("down"),n==="horn"&&this.honk()});for(let a of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(a,s)}addEventListener("contextmenu",i=>i.preventDefault()),addEventListener("pointerdown",()=>this.sound.wake());let e=(i,n)=>Yt(i).addEventListener("click",n);e("goT",()=>this.start("toshkent")),e("goQ",()=>this.start("qarshi")),e("accept",()=>this.jobs.accept()),e("skip",()=>this.jobs.skip()),e("toGarage",()=>this.openGarage()),e("gClose",()=>this.closeGarage()),e("toMenu",()=>this.toMenu()),e("pPay",()=>{this.jobs.settle(),this.mode="drive",this.showPanels()}),e("mute",()=>{this.save.sound=this.sound.toggle(),this.persist(),this.drawMute()}),this.drawMute();for(let[i,n]of[["mJobs",()=>this.refreshMenu()],["gJobs",()=>this.drawGarage()]])Yt(i).addEventListener("click",s=>{let a=s.target.closest("[data-job]");a&&(this.setJob(a.dataset.job),n())});Yt("garage").addEventListener("click",i=>{let n=i.target.closest("[data-kind]");n&&this.buy(n.dataset.kind,n.dataset.i)}),addEventListener("resize",()=>this.resize()),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.pads={},this.keys={},this.persist()),this.sound.sleep(document.hidden),this.clock=performance.now()}),Yt("view").addEventListener("webglcontextlost",()=>{this.renderer.setAnimationLoop(null),this.persist();let i=Yt("loading");i.textContent="Öyin töxtab qoldi. Davom ettiriş uçun ekranni bosing.",i.hidden=!1,i.addEventListener("click",()=>location.reload(),{once:!0})})}honk(){this.sound.horn(),this.jobs.horn()}drawMute(){Yt("mute").setAttribute("aria-pressed",String(!this.sound.on)),Yt("mute").classList.toggle("off",!this.sound.on)}closeGarage(){this.mode="drive",this.camH=this.player.h,this.showPanels()}toMenu(){this.mode="menu",this.place("toshkent"),this.menuSpot(),this.persist(),this.refreshMenu()}resize(){let t=innerWidth||1,e=innerHeight||1,i=devicePixelRatio||1;this.renderer.setPixelRatio($t(Math.sqrt(Gs[this.quality].px[Xn?0:1]/(t*e)),.5,i)),this.renderer.setSize(t,e,!1),this.cam.aspect=t/e,this.portrait=t<e,this.cam.updateProjectionMatrix();let n=Yt("map"),s=Math.round(n.clientWidth*Math.min(2,i))||260;n.width!==s&&(n.width=n.height=s)}setQuality(t){var s;let e=Gs[this.quality=t],i=this.sun,n=e.shadow>0;this.renderer.shadowMap.enabled=i.castShadow=n,n&&i.shadow.mapSize.x!==e.shadow&&(i.shadow.mapSize.set(e.shadow,e.shadow),(s=i.shadow.map)==null||s.dispose(),i.shadow.map=null),this.scene.fog.near=e.far*.21,this.scene.fog.far=e.far;for(let a of[this.world.shadeRoot,this.traffic.shades,this.convoy.shades,this.player.shade])a.visible=!n;this.traffic.thin(e.cars),this.crowd.thin(e.cars),this.cullT=0,this.resize()}watchSpeed(t){let e=this.watch.tick(t);if(!e)return;let i=e<0?this.before:$t(this.quality+e,0,Gs.length-1);if(i===this.quality){this.watch.done=!0;return}this.before=this.quality,this.setQuality(i),vp(i)}readInput(){let t=this.keys,e=this.pads,i=this.player.input,n=this.jobs.locked;i.steer=$t((t.right||e.right?1:0)-(t.left||e.left?1:0),-1,1),i.gas=n?0:t.gas||e.gas?1:0,i.brake=n?0:t.brake||e.brake?1:0,i.hand=!!t.hand||n,this.auto&&this.auto(i,this)}frame(t=performance.now()){if(t-this.clock<10.4&&t>this.clock)return;let e=Math.max(0,t-this.clock)/1e3;this.clock=t,this.step($t(e,0,.05)),this.watchSpeed(e),this.renderer.render(this.scene,this.cam)}step(t){this.time+=t;let e=this.player,i=this.mode==="drive";if((i||this.mode==="menu")&&(this.world.updateLamps(t),this.traffic.update(t,e),this.crowd.update(t,e)),i){this.readInput();let a=t>.02?3:1;for(let o=0;o<a;o++)e.update(t/a,this.traffic,l=>{this.sound.crash($t(l/14,0,1)),this.jobs.crash(l)});this.convoy.update(t,e),this.jobs.update(t),this.guide(),this.confettiStep(t),this.sound.music(),this.sound.wail(t,this.jobs.siren)}if((i||this.mode==="menu")&&this.daylight(t),this.traffic.siren=this.jobs.siren,this.traffic.extra=this.convoy.active?this.convoy.cars:[],this.headBeam.visible){let a=Math.sin(e.h),o=Math.cos(e.h),l=e.t.len/2;this.headBeam.position.set(e.x+a*l,e.y+.05,e.z+o*l),this.headBeam.rotation.y=e.h,this.spot&&(this.spot.position.set(e.x+a*(l-.3),e.y+.8,e.z+o*(l-.3)),this.spot.target.position.set(e.x+a*22,0,e.z+o*22))}this.sound.engine(e.speed,e.input.gas,i),this.camera(t);let n=Math.floor(this.time*5)%2,s=!!this.jobs.pull;if(this.flash.forEach(a=>{a[0].visible=n===0,a[1].visible=n===1||s}),e.beacons.forEach((a,o)=>{a.visible=!this.jobs.siren||Math.floor(this.time*7)%2===o}),i||this.mode==="police"){let a=this.world.cityAt(e.x,e.z);this.hud.tick(t,{kmh:e.kmh,limit:this.jobs.limit||60,money:this.save.money,rating:this.rating,where:`${a?a.name:"Qarşi yöli"}, ${String(Math.floor(this.save.hour)).padStart(2,"0")}:${String(Math.floor(this.save.hour%1*6)*10).padStart(2,"0")}`}),(this.mapT=(this.mapT||0)-t)<=0&&(this.mapT=this.quality>1?.1:.06,this.hud.drawMap(e,this.jobs.target,this.path,this.world.police))}else this.hud.toastT>0&&(this.hud.toastT-=t,this.hud.toastT<=0&&(Yt("toast").hidden=!0))}guide(){let t=this.jobs.target,e=this.player;if(this.beam.visible=!!t,this.arrows.visible=!!t,!t){this.path=null;return}this.beam.position.set(t.x,0,t.z);let i=1+.05*Math.sin(this.time*4);if(this.beam.scale.set(i,1,i),!this.path||(this.pathT=(this.pathT||0)-1)<=0){this.pathT=14;let l=this.world.route(e.x,e.z,t.x,t.z);this.path=l.pts,this.routeLen=l.len}let n=0,s=9-this.time*7%9+5,a=0,o=this.path;for(;n<14&&a<o.length-1;){let l=o[a],h=o[a+1],c=Math.hypot(h.x-l.x,h.z-l.z);if(s>c){s-=c,a++;continue}let u=(h.x-l.x)/c,d=(h.z-l.z)/c;this.arrows.setMatrixAt(n++,K(l.x+u*s-d*4,.05,l.z+d*s+u*4,Math.atan2(-u,-d))),s+=9}for(;n<14;n++)this.arrows.setMatrixAt(n,K(0,-50,0));this.arrows.instanceMatrix.needsUpdate=!0}freeDistance(t,e,i,n){for(let s=3.4;s<n;s+=.7){let a=t.x-e*s,o=t.z-i*s;for(let l of this.world.colliders.near(a,o))if(l.r?l.r===.35&&Math.hypot(a-l.x,o-l.z)<2.3:a>l.x0-.5&&a<l.x1+.5&&o>l.z0-.5&&o<l.z1+.5)return Math.max(3.4,s-.7)}return n}camera(t){let e=this.player,i=this.cam,n=e.speed,s;if(this.mode==="garage"||this.mode==="menu"){if(this.mode==="menu"){let c=-.62+Math.sin(this.time*.12)*.22,u=this.portrait?9.2:7.6;i.position.set(e.x+Math.sin(e.h+c)*u,1.35,e.z+Math.cos(e.h+c)*u);let d=Math.sin(e.h+c),p=Math.cos(e.h+c),m=this.portrait?0:-2.3;s=[e.x+p*m,this.portrait?-.7:2.3,e.z-d*m]}else{this.orbit+=t*.35;let c=this.portrait?8:6.4;i.position.set(e.x+Math.sin(this.orbit)*c,2,e.z+Math.cos(this.orbit)*c),s=[e.x,this.portrait?-1.7:-1.15,e.z]}i.fov=Ye(i.fov,this.portrait?62:48,6,t)}else{this.camH=Nr(this.camH+Nr(e.h-this.camH)*(1-Math.exp(-4.2*t)));let h=this.camW=Ye(this.camW||0,this.convoy.active?1:0,1.6,t),c=Math.sin(this.camH),u=Math.cos(this.camH),d=(this.portrait?8.2:6.8)+n*.05+h*15,p=this.freeDistance(e,c,u,d),m=this.camD=Ye(this.camD||d,p,p<(this.camD||d)?14:3,t),x=e.shake*.22;i.position.set(e.x-c*m+(Math.random()-.5)*x,e.y+(this.portrait?3.5:2.7)+h*5.2*$t((m-6)/14,0,1)+n*.012+(Math.random()-.5)*x,e.z-u*m),s=[e.x+c*5,e.y+1.25,e.z+u*5],i.fov=Ye(i.fov,(this.portrait?70:58)+$t(n*.42,0,13),4,t)}i.lookAt(...s),i.updateProjectionMatrix(),this.sky.position.set(i.position.x,0,i.position.z);let a=92/this.sun.shadow.mapSize.x*4,o=Math.round((e.x+Math.sin(e.h)*18)/a)*a,l=Math.round((e.z+Math.cos(e.h)*18)/a)*a;if(this.sun.target.position.set(o,0,l),this.sun.position.set(o+99,112,l+76),(this.cullT=(this.cullT||0)-1)<=0){this.cullT=10,this.world.updateCull(i.position.x,i.position.z,this.scene.fog.far);let h=i.matrixWorld.elements;this.traffic.showParked(i.position.x,i.position.z,-h[8],-h[10])}}},Ng=r=>{console.error(r),Yt("loading").textContent="3D grafika işga tuşmadi. Brauzerni butunlay yopib, qaytadan oçing. Yordam bermasa, boşqa brauzerda oçib köring."};async function Ug(r){var t,e,i;try{let n=new Rc(r);await Promise.race([n.renderer.compileAsync(n.scene,n.cam),new Promise(s=>setTimeout(s,4e3))]),n.run(),Yt("loading").hidden=!0,(i=(e=(t=window.claude)==null?void 0:t.hot)==null?void 0:e.snapshot)==null||i.call(e,()=>n.save),location.hash==="#test"&&(window.__game=n)}catch(n){Ng(n)}}var Mp=r=>requestAnimationFrame(()=>setTimeout(()=>Ug(r&&r.money!==void 0?r:null),30)),bp,Sp,Tp,wp;(Sp=(bp=window.claude)==null?void 0:bp.hot)!=null&&Sp.ready?window.claude.hot.ready(Mp):Mp((wp=(Tp=window.claude)==null?void 0:Tp.hot)==null?void 0:wp.data);})();
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
