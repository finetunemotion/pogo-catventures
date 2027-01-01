import*as THREE from"./tres.js";import{N,RZ}from"./mundo.js";const C=h=>new THREE.Color(h);export const EST=new THREE.DataTexture(new Uint8Array(N*N),N,N,THREE.RedFormat);EST.wrapS=EST.wrapT=THREE.RepeatWrapping,EST.magFilter=EST.minFilter=THREE.LinearFilter;const dR=new Uint8Array(65536);{let s=20261229;for(let i=0;i<65536;i++)s=Math.imul(s^s>>>15,s|1)+1831565813|0,dR[i]=(s^s>>>14)>>>7&255}export const RU=new THREE.DataTexture(dR,256,256,THREE.RedFormat);RU.wrapS=RU.wrapT=THREE.RepeatWrapping,RU.magFilter=RU.minFilter=THREE.LinearFilter,RU.needsUpdate=!0;export const U={uRu:{value:RU},uLn:{value:0},uT:{value:0},uP:{value:new THREE.Vector3},uHv:{value:new THREE.Vector3},uCz:{value:1e5},uCt:{value:0},uSol:{value:C("#fff0c8")},uSom:{value:C("#b9c4ee")},uSup:{value:9},uFun:{value:0},uLan:{value:0},uEst:{value:EST},uDa:{value:1},uBeat:{value:0},uNoi:{value:0},uAr:{value:C("#3b3664")},uShm:{value:null},uShq:{value:1},uFq:{value:new THREE.Vector4(0,0,1e-4,1e-4)},uTl:{value:0},uLz:{value:[0,1,2,3,4,5].map(()=>new THREE.Vector4(0,-99,0,0))}};const RUI=`uniform sampler2D uRu;float hs(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float ns(vec2 p){vec2 i=floor(p),f=p-i;return texture2D(uRu,(i+f*f*(3.-2.*f)+.5)/256.).r;}`;export const GLRUI=RUI;const SOMBRA=`#ifdef USE_SHADOWMAP
#if NUM_DIR_LIGHT_SHADOWS > 0
uniform sampler2D directionalShadowMap[NUM_DIR_LIGHT_SHADOWS];varying vec4 vDirectionalShadowCoord[NUM_DIR_LIGHT_SHADOWS];
struct DirectionalLightShadow{float shadowIntensity;float shadowBias;float shadowNormalBias;float shadowRadius;vec2 shadowMapSize;};uniform DirectionalLightShadow directionalLightShadows[NUM_DIR_LIGHT_SHADOWS];
#endif
uniform highp sampler2DShadow uShm;uniform float uShq;
float getShadow(sampler2D sm,vec2 sz,float it,float bi,float ra,vec4 sc){vec3 c=sc.xyz/sc.w;c.z+=bi;if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z>1.||uShq<-.5)return 1.;if(uShq<.5)return texture(uShm,c);vec2 p=.85/sz;return .25*(texture(uShm,vec3(c.xy+vec2(-p.x,-p.y),c.z))+texture(uShm,vec3(c.xy+vec2(p.x,-p.y),c.z))+texture(uShm,vec3(c.xy+vec2(-p.x,p.y),c.z))+texture(uShm,vec3(c.xy+p,c.z)));}
#endif`;export const VCORTE=`uniform float uCz,uCt;uniform vec3 uP,uHv;
float corta(float z){float d=z-uCz;return uCt<=0.||d<=0.?0.:clamp(uCt*3.-d*.05,0.,1.);}
float cortaF(float z){return corta(z-${(RZ*3.1).toFixed(4)});}`,VMUNDO=`vec4 pm=vec4(transformed,1.);
#ifdef USE_INSTANCING
pm=instanceMatrix*pm;
#endif
pm=modelMatrix*pm;`;export function pinta(mat,o={}){return mat.onBeforeCompile=s=>{Object.assign(s.uniforms,U,o.uni||{}),s.vertexShader=`${VCORTE}${o.vh||""}
varying vec3 vM;varying vec3 vNm;varying float vKf;uniform float uT;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
${o.v||""}`).replace("#include <project_vertex>",`${VMUNDO}
float czz=${o.cz||(o.inst?"(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).z":"pm.z")};vM=pm.xyz;vNm=mat3(modelMatrix)*objectNormal;
#ifdef USE_INSTANCING
vNm=mat3(modelMatrix)*mat3(instanceMatrix)*objectNormal;
#endif
vNm=normalize(vNm);vec4 pb=pm;vec2 dp=pm.xz-uP.xz;pb.y-=dot(dp,dp)*.0032;float qc=cortaF(czz);vKf=uCt<=0.?0.:max(0.,((czz-uCz)/${RZ.toFixed(5)}+.23)/.88);pb.y-=qc*qc*27.;vec4 mvPosition=viewMatrix*pb;gl_Position=projectionMatrix*mvPosition;if(qc>=1.)gl_Position=vec4(0.,0.,-9.,1.);`).replace("#include <worldpos_vertex>","vec4 worldPosition=pm;"),s.fragmentShader=`varying vec3 vM;varying vec3 vNm;varying float vKf;float fB=0.,qC=0.;uniform vec4 uFq;uniform float uTl;uniform float uT,uSup,uFun,uLan,uDa,uBeat,uNoi,uCz,uCt,uLn;uniform vec3 uP,uSom,uSol,uAr;uniform vec4 uLz[6];${RUI}${o.fh||""}
`+s.fragmentShader.replace("#include <shadowmap_pars_fragment>",SOMBRA).replace("#include <color_fragment>",`#include <color_fragment>
${o.fora?"":"if(uCt>0.){vec2 hB=(vM.xy-uFq.xy-vec2(0.,vKf*uTl))*uFq.zw;float qB=dot(hB,hB)/uCt;qC=smoothstep(.55,3.4,qB);if(vKf>.55){float oB=smoothstep(vKf-.34,vKf+.42,qB);if(oB<=.07+.86*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;}for(float n=1.;n<3.5;n+=1.)if(n>=vKf-.5){float oN=smoothstep(n-.34,n+.42,qB);fB=max(fB,max(oN*(1.-oN)*1.36,(n<vKf+.5?1.-oN:oN*(1.-smoothstep(n+.6,n+.85,qB)))*.5));}}"}
${o.f||""}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${o.e||""}`).replace("#include <fog_fragment>",`#include <fog_fragment>
${o.fora?"":`if(uCt>0.){float pz=(uCz-vM.z)/${RZ.toFixed(4)}-.85;float fd=smoothstep(-.27,-.09,pz)*smoothstep(-.3,.8,uSup-vM.y)*uCt;float pf=(max(smoothstep(.0,.35,pz)*.3,fd*.2)+clamp(pz/5.,0.,1.)*.5)*uCt;vec3 ar=mix(fogColor*.92,uAr,smoothstep(-.4,1.6,uSup-vM.y));gl_FragColor.rgb=mix(gl_FragColor.rgb,ar,pf)*(1.-.4*fd);${o.vidro?"":"gl_FragColor.a=1.-max(clamp(pz/6.,0.,1.)*.36,fB)*uCt;"}}
if(vKf>0.){float aB=(.42+.68*qC)*uCt;float lB=dot(gl_FragColor.rgb,vec3(.3,.59,.11));gl_FragColor.rgb=mix(gl_FragColor.rgb,lB*vec3(.86,.78,1.12),.34*aB)*(1.-.38*aB);${o.vidro?"":"gl_FragColor.a=1.-max(fB,.1*qC)*uCt;"}}`}`).replace("#include <lights_fragment_end>",`iblIrradiance*=.0;
#include <lights_fragment_end>
float dp=smoothstep(.34,.62,ns(vM.xz*.105+vec2(uT*.02,uT*.013))*.68+ns(vM.xz*.31-vec2(uT*.03,0.))*.32);dp=mix(1.,dp,uDa);
reflectedLight.directDiffuse*=mix(.34,1.1,dp);reflectedLight.indirectDiffuse*=mix(uSom,vec3(1.),dp*.75);reflectedLight.directSpecular*=mix(.15,1.,dp);reflectedLight.indirectSpecular*=mix(uSom*.8,vec3(1.),dp*.75);
float su=clamp((uSup-vM.y)/3.2,0.,1.);float dl=length(vM-uP-vec3(0.,.8,0.));float lz=exp(-dl*dl*.028)*uLan;
float esc=mix(1.,mix(.5,1.,1.-su*.75),uFun)*mix(1.,1.-su*.55,1.-uFun);
reflectedLight.directDiffuse*=mix(1.,mix(1.,.62,su),uFun);
reflectedLight.indirectDiffuse*=esc;reflectedLight.indirectSpecular=reflectedLight.indirectSpecular*esc*mix(1.,.55,uFun*su)+reflectedLight.indirectSpecular*vec3(1.,.82,.56)*lz*.5;reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.82,.56)*lz*(.35+su)*.55;{vec3 lq=vec3(0.);for(int i=0;i<6;i++){if(float(i)>=uLn)break;vec3 d=uLz[i].xyz-vM;lq+=vec3(1.,.72,.38)*uLz[i].w*exp(-dot(d,d)*.13);}reflectedLight.indirectDiffuse+=diffuseColor.rgb*lq;}
${o.luz||""}
${o.rim===0?"":`float rm=pow(1.-clamp(dot(normalize(vNm),normalize(cameraPosition-vM)),0.,1.),3.);reflectedLight.indirectDiffuse+=(diffuseColor.rgb*.6+.12)*uSol*rm*${(o.rim??.35).toFixed(2)}*max(0.,vNm.y*.5+.5);`}`)},mat.customProgramCacheKey=()=>o.k||"p",mat}{const P=THREE.Object3D.prototype;P.onBeforeShadow=(r,o,c,s,g)=>{g.ns&&(g.drawRange.start=g.ns[0],g.drawRange.count=g.ns[1])},P.onAfterShadow=(r,o,c,s,g)=>{g.ns&&(g.drawRange.start=0,g.drawRange.count=g.ns[0])}}export function leveS(g,e=.08){const I=g.index?.array,a=g.attributes.position.array,n=g.attributes.position.count;if(!I||g.ns)return g;const r=new Uint16Array(n),M=new Map,s=[];for(let i=0,j=0;i<n;i++,j+=3){const k=(a[j]/e+512|0)*1048576+(a[j+1]/e+512|0)*1024+(a[j+2]/e+512|0);let q=M.get(k);q===void 0&&M.set(k,q=i),r[i]=q}for(let i=0;i<I.length;i+=3){const x=r[I[i]],y=r[I[i+1]],z=r[I[i+2]];x!==y&&y!==z&&x!==z&&s.push(x,y,z)}const N2=new I.constructor(I.length+s.length);return N2.set(I),N2.set(s,I.length),g.setIndex(new THREE.BufferAttribute(N2,1)),g.setDrawRange(0,I.length),g.ns=[I.length,s.length],g}export const sombra=(cz,v="",vh="",uni={})=>{const m=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});return m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,uni),s.vertexShader=`${VCORTE}uniform float uT;${vh}
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
${v}`).replace("#include <project_vertex>",`${VMUNDO}
float qc=corta(${cz});pm.y-=qc*qc*27.;vec4 mvPosition=viewMatrix*pm;gl_Position=projectionMatrix*mvPosition;if(qc>=1.)gl_Position=vec4(0.,0.,-9.,1.);`)},m.customProgramCacheKey=()=>"s"+cz+v.length,m};
