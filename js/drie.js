/* three.js, (c) three.js authors, MIT: https://threejs.org/license */
(()=>{var lx=Object.defineProperty;var cx=(s,t)=>{for(var e in t)lx(s,e,{get:t[e],enumerable:!0})};var Es={};cx(Es,{ACESFilmicToneMapping:()=>Wu,AddEquation:()=>er,AddOperation:()=>Bd,AdditiveAnimationBlendMode:()=>ef,AdditiveBlending:()=>Fu,AgXToneMapping:()=>qu,AlphaFormat:()=>Qu,AlwaysCompare:()=>rf,AlwaysDepth:()=>No,AlwaysStencilFunc:()=>Jd,AmbientLight:()=>Al,AnimationAction:()=>Fl,AnimationClip:()=>js,AnimationLoader:()=>Zh,AnimationMixer:()=>ou,AnimationObjectGroup:()=>au,AnimationUtils:()=>Yh,ArcCurve:()=>tl,ArrayCamera:()=>Ll,ArrowHelper:()=>Ru,AttachedBindMode:()=>Rh,Audio:()=>Nl,AudioAnalyser:()=>ru,AudioContext:()=>Ka,AudioListener:()=>iu,AudioLoader:()=>eu,AxesHelper:()=>Cu,BackSide:()=>Tn,BasicDepthPacking:()=>Yd,BasicShadowMap:()=>n0,BatchedMesh:()=>Zo,BezierInterpolant:()=>Sl,Bone:()=>Ia,BooleanKeyframeTrack:()=>ss,Box2:()=>zl,Box3:()=>Cn,Box3Helper:()=>Au,BoxGeometry:()=>Xs,BoxHelper:()=>Tu,BufferAttribute:()=>Ce,BufferGeometry:()=>Se,BufferGeometryLoader:()=>Pl,ByteType:()=>Ju,Cache:()=>Oi,Camera:()=>Or,CameraHelper:()=>wu,CanvasTexture:()=>ci,CapsuleGeometry:()=>Cr,CatmullRomCurve3:()=>Hi,CineonToneMapping:()=>Hu,CircleGeometry:()=>Ko,ClampToEdgeWrapping:()=>$n,Clock:()=>fu,Color:()=>Dt,ColorKeyframeTrack:()=>qa,ColorManagement:()=>Xe,Compatibility:()=>G0,CompressedArrayTexture:()=>Hh,CompressedCubeTexture:()=>Wh,CompressedTexture:()=>Rr,CompressedTextureLoader:()=>Jh,ConeGeometry:()=>Ys,ConstantAlphaFactor:()=>Fd,ConstantColorFactor:()=>Nd,Controls:()=>Pu,CubeCamera:()=>kr,CubeDepthTexture:()=>La,CubeReflectionMapping:()=>Ei,CubeRefractionMapping:()=>as,CubeTexture:()=>Ws,CubeTextureLoader:()=>jh,CubicBezierCurve:()=>Na,CubicBezierCurve3:()=>el,CubicInterpolant:()=>yl,CullFaceBack:()=>Uu,CullFaceFront:()=>_d,CullFaceFrontBack:()=>e0,CullFaceNone:()=>xd,Curve:()=>hi,CurvePath:()=>il,CustomBlending:()=>yd,CustomToneMapping:()=>Xu,CylinderGeometry:()=>qs,Cylindrical:()=>pu,Data3DTexture:()=>Sr,DataArrayTexture:()=>Mr,DataTexture:()=>In,DataTextureLoader:()=>Kh,DataUtils:()=>Lu,DecrementStencilOp:()=>_0,DecrementWrapStencilOp:()=>y0,DefaultLoadingManager:()=>cp,DepthFormat:()=>Bi,DepthStencilFormat:()=>Zi,DepthTexture:()=>is,DetachedBindMode:()=>Gd,DirectionalLight:()=>qi,DirectionalLightHelper:()=>bu,DiscreteInterpolant:()=>Ml,DodecahedronGeometry:()=>$o,DoubleSide:()=>An,DstAlphaFactor:()=>Cd,DstColorFactor:()=>Pd,DynamicCopyUsage:()=>N0,DynamicDrawUsage:()=>af,DynamicReadUsage:()=>P0,EdgesGeometry:()=>Qo,EllipseCurve:()=>Ir,EqualCompare:()=>$d,EqualDepth:()=>Fo,EqualStencilFunc:()=>w0,EquirectangularReflectionMapping:()=>Wr,EquirectangularRefractionMapping:()=>Xr,Euler:()=>Qn,EventDispatcher:()=>li,ExternalTexture:()=>Da,ExtrudeGeometry:()=>bs,FileLoader:()=>Ai,Float16BufferAttribute:()=>Oh,Float32BufferAttribute:()=>ne,FloatType:()=>Pn,Fog:()=>Ho,FogExp2:()=>Vo,FramebufferTexture:()=>Vh,FrontSide:()=>Yi,Frustum:()=>es,FrustumArray:()=>Pa,GLBufferAttribute:()=>uu,GLSL1:()=>F0,GLSL3:()=>of,GreaterCompare:()=>Qd,GreaterDepth:()=>Oo,GreaterEqualCompare:()=>sf,GreaterEqualDepth:()=>zo,GreaterEqualStencilFunc:()=>R0,GreaterStencilFunc:()=>A0,GridHelper:()=>Mu,Group:()=>en,HTMLTexture:()=>Xh,HalfFloatType:()=>Ri,HemisphereLight:()=>Xi,HemisphereLightHelper:()=>yu,IcosahedronGeometry:()=>Lr,ImageBitmapLoader:()=>tu,ImageLoader:()=>Ks,ImageUtils:()=>ko,IncrementStencilOp:()=>x0,IncrementWrapStencilOp:()=>v0,InstancedBufferAttribute:()=>gi,InstancedBufferGeometry:()=>Gr,InstancedInterleavedBuffer:()=>Il,InstancedMesh:()=>Yo,Int16BufferAttribute:()=>Fh,Int32BufferAttribute:()=>zh,Int8BufferAttribute:()=>Dh,IntType:()=>Gl,InterleavedBuffer:()=>Vs,InterleavedBufferAttribute:()=>ys,Interpolant:()=>Ts,InterpolateBezier:()=>Ch,InterpolateDiscrete:()=>ba,InterpolateLinear:()=>Go,InterpolateSmooth:()=>Ro,InterpolationSamplingMode:()=>B0,InterpolationSamplingType:()=>O0,InvertStencilOp:()=>M0,KeepStencilOp:()=>Co,KeyframeTrack:()=>ti,LOD:()=>Wo,LatheGeometry:()=>ol,Layers:()=>br,LessCompare:()=>Kd,LessDepth:()=>Uo,LessEqualCompare:()=>nf,LessEqualDepth:()=>vr,LessEqualStencilFunc:()=>T0,LessStencilFunc:()=>b0,Light:()=>Wi,LightProbe:()=>Rl,LightShadow:()=>zr,Line:()=>ki,Line3:()=>gu,LineBasicMaterial:()=>zn,LineCurve:()=>Ua,LineCurve3:()=>nl,LineDashedMaterial:()=>vl,LineLoop:()=>Jo,LineSegments:()=>xi,LinearFilter:()=>qe,LinearInterpolant:()=>Xa,LinearMipMapLinearFilter:()=>o0,LinearMipMapNearestFilter:()=>a0,LinearMipmapLinearFilter:()=>os,LinearMipmapNearestFilter:()=>Zu,LinearSRGBColorSpace:()=>Ta,LinearToneMapping:()=>ku,LinearTransfer:()=>Aa,Loader:()=>Bn,LoaderUtils:()=>ja,LoadingManager:()=>Za,LoopOnce:()=>kd,LoopPingPong:()=>Hd,LoopRepeat:()=>Vd,MOUSE:()=>Qm,Material:()=>bn,MaterialBlending:()=>i0,MaterialLoader:()=>Cl,MathUtils:()=>rp,Matrix2:()=>mu,Matrix3:()=>Ie,Matrix4:()=>Re,MaxEquation:()=>wd,Mesh:()=>Ae,MeshBasicMaterial:()=>wn,MeshDepthMaterial:()=>Ha,MeshDistanceMaterial:()=>Wa,MeshLambertMaterial:()=>xl,MeshMatcapMaterial:()=>_l,MeshNormalMaterial:()=>gl,MeshPhongMaterial:()=>ml,MeshPhysicalMaterial:()=>pl,MeshStandardMaterial:()=>Va,MeshToonMaterial:()=>Nr,MinEquation:()=>bd,MirroredRepeatWrapping:()=>Sa,MixOperation:()=>Od,MultiplyBlending:()=>Ou,MultiplyOperation:()=>$a,NearestFilter:()=>sn,NearestMipMapLinearFilter:()=>r0,NearestMipMapNearestFilter:()=>s0,NearestMipmapLinearFilter:()=>Bl,NearestMipmapNearestFilter:()=>Qa,NeutralToneMapping:()=>Yu,NeverCompare:()=>jd,NeverDepth:()=>Do,NeverStencilFunc:()=>S0,NoBlending:()=>tr,NoColorSpace:()=>cs,NoNormalPacking:()=>f0,NoToneMapping:()=>_i,NormalAnimationBlendMode:()=>Sc,NormalBlending:()=>Hr,NormalGAPacking:()=>p0,NormalRGPacking:()=>d0,NotEqualCompare:()=>tp,NotEqualDepth:()=>Bo,NotEqualStencilFunc:()=>E0,NumberKeyframeTrack:()=>Ur,Object3D:()=>nn,ObjectLoader:()=>Qh,ObjectSpaceNormalMap:()=>Zd,OctahedronGeometry:()=>Ga,OneFactor:()=>Ad,OneMinusConstantAlphaFactor:()=>zd,OneMinusConstantColorFactor:()=>Ud,OneMinusDstAlphaFactor:()=>Id,OneMinusDstColorFactor:()=>Ld,OneMinusSrcAlphaFactor:()=>Gu,OneMinusSrcColorFactor:()=>Rd,OrthographicCamera:()=>Br,PCFShadowMap:()=>Qs,PCFSoftShadowMap:()=>vd,PMREMGenerator:()=>Ec,Path:()=>Zs,PerspectiveCamera:()=>cn,Plane:()=>bi,PlaneGeometry:()=>vn,PlaneHelper:()=>Eu,PointLight:()=>Tl,PointLightHelper:()=>vu,Points:()=>Vi,PointsMaterial:()=>ns,PolarGridHelper:()=>Su,PolyhedronGeometry:()=>Ss,PositionalAudio:()=>su,PropertyBinding:()=>tn,PropertyMixer:()=>Ul,QuadraticBezierCurve:()=>Fa,QuadraticBezierCurve3:()=>za,Quaternion:()=>_n,QuaternionKeyframeTrack:()=>Fr,QuaternionLinearInterpolant:()=>bl,R11_EAC_Format:()=>Ql,RED_GREEN_RGTC2_Format:()=>ao,RED_RGTC1_Format:()=>vc,REVISION:()=>gd,RG11_EAC_Format:()=>ro,RGBADepthPacking:()=>c0,RGBAFormat:()=>Ln,RGBAIntegerFormat:()=>Xl,RGBA_ASTC_10x10_Format:()=>dc,RGBA_ASTC_10x5_Format:()=>hc,RGBA_ASTC_10x6_Format:()=>uc,RGBA_ASTC_10x8_Format:()=>fc,RGBA_ASTC_12x10_Format:()=>pc,RGBA_ASTC_12x12_Format:()=>mc,RGBA_ASTC_4x4_Format:()=>nc,RGBA_ASTC_5x4_Format:()=>ic,RGBA_ASTC_5x5_Format:()=>sc,RGBA_ASTC_6x5_Format:()=>rc,RGBA_ASTC_6x6_Format:()=>ac,RGBA_ASTC_8x5_Format:()=>oc,RGBA_ASTC_8x6_Format:()=>lc,RGBA_ASTC_8x8_Format:()=>cc,RGBA_BPTC_Format:()=>gc,RGBA_ETC2_EAC_Format:()=>$l,RGBA_PVRTC_2BPPV1_Format:()=>Jl,RGBA_PVRTC_4BPPV1_Format:()=>Zl,RGBA_S3TC_DXT1_Format:()=>no,RGBA_S3TC_DXT3_Format:()=>io,RGBA_S3TC_DXT5_Format:()=>so,RGBDepthPacking:()=>h0,RGBFormat:()=>tf,RGBIntegerFormat:()=>l0,RGB_BPTC_SIGNED_Format:()=>xc,RGB_BPTC_UNSIGNED_Format:()=>_c,RGB_ETC1_Format:()=>jl,RGB_ETC2_Format:()=>Kl,RGB_PVRTC_2BPPV1_Format:()=>Yl,RGB_PVRTC_4BPPV1_Format:()=>ql,RGB_S3TC_DXT1_Format:()=>eo,RGDepthPacking:()=>u0,RGFormat:()=>As,RGIntegerFormat:()=>Wl,RawShaderMaterial:()=>ka,Ray:()=>Ms,Raycaster:()=>$s,RectAreaLight:()=>El,RedFormat:()=>Hl,RedIntegerFormat:()=>to,ReinhardToneMapping:()=>Vu,RenderObjectRefreshType:()=>k0,RenderTarget:()=>Ca,RenderTarget3D:()=>lu,RepeatWrapping:()=>Ma,ReplaceStencilOp:()=>g0,ReverseSubtractEquation:()=>Sd,RingGeometry:()=>ll,SIGNED_R11_EAC_Format:()=>tc,SIGNED_RED_GREEN_RGTC2_Format:()=>Mc,SIGNED_RED_RGTC1_Format:()=>yc,SIGNED_RG11_EAC_Format:()=>ec,SRGBColorSpace:()=>ln,SRGBTransfer:()=>Qe,Scene:()=>Gi,ShaderChunk:()=>Ve,ShaderLib:()=>Ji,ShaderMaterial:()=>yn,ShadowMaterial:()=>dl,Shape:()=>Ti,ShapeGeometry:()=>cl,ShapePath:()=>Iu,ShapeUtils:()=>wi,ShortType:()=>ju,Skeleton:()=>qo,SkeletonHelper:()=>_u,SkinnedMesh:()=>Xo,Source:()=>Ih,Sphere:()=>Sn,SphereGeometry:()=>Js,Spherical:()=>du,SphericalHarmonics3:()=>Ja,SplineCurve:()=>Oa,SpotLight:()=>wl,SpotLightHelper:()=>xu,Sprite:()=>Er,SpriteMaterial:()=>Hs,SrcAlphaFactor:()=>Bu,SrcAlphaSaturateFactor:()=>Dd,SrcColorFactor:()=>Ed,StaticCopyUsage:()=>D0,StaticDrawUsage:()=>bc,StaticReadUsage:()=>I0,StereoCamera:()=>nu,StreamCopyUsage:()=>U0,StreamDrawUsage:()=>C0,StreamReadUsage:()=>L0,StringKeyframeTrack:()=>rs,SubtractEquation:()=>Md,SubtractiveBlending:()=>zu,TOUCH:()=>t0,TangentSpaceNormalMap:()=>ls,TetrahedronGeometry:()=>hl,Texture:()=>mn,TextureLoader:()=>$h,TextureSource:()=>mi,TextureUtils:()=>Du,Timer:()=>Dl,TimestampQuery:()=>z0,TorusGeometry:()=>Dr,TorusKnotGeometry:()=>ul,Triangle:()=>ks,TriangleFanDrawMode:()=>qd,TriangleStripDrawMode:()=>Xd,TrianglesDrawMode:()=>Wd,TubeGeometry:()=>ws,UVMapping:()=>Ol,Uint16BufferAttribute:()=>Tr,Uint32BufferAttribute:()=>Ar,Uint8BufferAttribute:()=>Nh,Uint8ClampedBufferAttribute:()=>Uh,Uniform:()=>cu,UniformsGroup:()=>hu,UniformsLib:()=>le,UniformsUtils:()=>lp,UnsignedByteType:()=>ei,UnsignedInt101111Type:()=>$u,UnsignedInt248Type:()=>nr,UnsignedInt5999Type:()=>Ku,UnsignedIntType:()=>vi,UnsignedShort4444Type:()=>kl,UnsignedShort5551Type:()=>Vl,UnsignedShortType:()=>qr,VSMShadowMap:()=>Vr,Vector2:()=>Tt,Vector3:()=>I,Vector4:()=>Ye,VectorKeyframeTrack:()=>Ya,VideoFrameTexture:()=>kh,VideoTexture:()=>jo,WebGL3DRenderTarget:()=>Lh,WebGLArrayRenderTarget:()=>Ph,WebGLCoordinateSystem:()=>oi,WebGLCubeRenderTarget:()=>lo,WebGLRenderTarget:()=>qn,WebGLRenderer:()=>Rc,WebGLUtils:()=>Fg,WebGPUCoordinateSystem:()=>Bs,WebXRController:()=>wr,WireframeGeometry:()=>fl,WrapAroundEnding:()=>wa,ZeroCurvatureEnding:()=>zs,ZeroFactor:()=>Td,ZeroSlopeEnding:()=>Os,ZeroStencilOp:()=>m0,createCanvasElement:()=>ep,error:()=>ge,getConsoleFunction:()=>X0,log:()=>Ra,setConsoleFunction:()=>W0,warn:()=>ae,warnOnce:()=>On});var gd="188",Qm={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},t0={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xd=0,Uu=1,_d=2,e0=3,n0=0,Qs=1,vd=2,Vr=3,Yi=0,Tn=1,An=2,tr=0,Hr=1,Fu=2,zu=3,Ou=4,yd=5,i0=6,er=100,Md=101,Sd=102,bd=103,wd=104,Td=200,Ad=201,Ed=202,Rd=203,Bu=204,Gu=205,Cd=206,Id=207,Pd=208,Ld=209,Dd=210,Nd=211,Ud=212,Fd=213,zd=214,Do=0,No=1,Uo=2,vr=3,Fo=4,zo=5,Oo=6,Bo=7,$a=0,Od=1,Bd=2,_i=0,ku=1,Vu=2,Hu=3,Wu=4,Xu=5,qu=6,Yu=7,Rh="attached",Gd="detached",Ol=300,Ei=301,as=302,Wr=303,Xr=304,Ma=1e3,$n=1001,Sa=1002,sn=1003,Qa=1004,s0=1004,Bl=1005,r0=1005,qe=1006,Zu=1007,a0=1007,os=1008,o0=1008,ei=1009,Ju=1010,ju=1011,qr=1012,Gl=1013,vi=1014,Pn=1015,Ri=1016,kl=1017,Vl=1018,nr=1020,Ku=35902,$u=35899,Qu=1021,tf=1022,Ln=1023,Bi=1026,Zi=1027,Hl=1028,to=1029,As=1030,Wl=1031,l0=1032,Xl=1033,eo=33776,no=33777,io=33778,so=33779,ql=35840,Yl=35841,Zl=35842,Jl=35843,jl=36196,Kl=37492,$l=37496,Ql=37488,tc=37489,ro=37490,ec=37491,nc=37808,ic=37809,sc=37810,rc=37811,ac=37812,oc=37813,lc=37814,cc=37815,hc=37816,uc=37817,fc=37818,dc=37819,pc=37820,mc=37821,gc=36492,xc=36494,_c=36495,vc=36283,yc=36284,ao=36285,Mc=36286,kd=2200,Vd=2201,Hd=2202,ba=2300,Go=2301,Ro=2302,Ch=2303,zs=2400,Os=2401,wa=2402,Sc=2500,ef=2501,Wd=0,Xd=1,qd=2,Yd=3200,c0=3201,h0=3202,u0=3203,ls=0,Zd=1,cs="",ln="srgb",Ta="srgb-linear",Aa="linear",Qe="srgb",f0="",d0="rg",p0="ga",m0=0,Co=7680,g0=7681,x0=7682,_0=7683,v0=34055,y0=34056,M0=5386,S0=512,b0=513,w0=514,T0=515,A0=516,E0=517,R0=518,Jd=519,jd=512,Kd=513,$d=514,nf=515,Qd=516,tp=517,sf=518,rf=519,bc=35044,af=35048,C0=35040,I0=35045,P0=35049,L0=35041,D0=35046,N0=35050,U0=35042,F0="100",of="300 es",oi=2e3,Bs=2001,z0={COMPUTE:"compute",RENDER:"render"},O0={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},B0={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},G0={TEXTURE_COMPARE:"depthTextureCompare"},k0={NONE:0,SHARED:1,FULL:2};function hx(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Np(s,t){let e=s.length;for(s.push(t);e>0;){let n=e-1>>1;if(s[n]<=t)break;s[e]=s[n],e=n}s[e]=t}function Up(s){let t=s[0],e=s.pop(),n=s.length;if(n===0)return t;let i=0,r;for(;(r=2*i+1)<n&&(r+1<n&&s[r+1]<s[r]&&r++,!(s[r]>=e));)s[i]=s[r],i=r;return s[i]=e,t}var V0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(V0.Float16Array=Float16Array);function _a(s,t){return new V0[s](t)}function H0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ea(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ep(){let s=Ea("canvas");return s.style.display="block",s}var Fp={},Gs=null;function W0(s){Gs=s}function X0(){return Gs}function Ra(...s){let t="THREE."+s.shift();Gs?Gs("log",t,...s):console.log(t,...s)}function q0(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ae(...s){s=q0(s);let t="THREE."+s.shift();if(Gs)Gs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ge(...s){s=q0(s);let t="THREE."+s.shift();if(Gs)Gs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function On(...s){let t=s.join(" ");t in Fp||(Fp[t]=!0,ae(...s))}function Y0(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Z0={[Do]:Do,[Uo]:Oo,[Fo]:Fo,[vr]:zo,[No]:No,[Oo]:Uo,[Bo]:Bo,[zo]:vr},li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zp=1234567,_r=Math.PI/180,yr=180/Math.PI;function Ci(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[s&255]+Hn[s>>8&255]+Hn[s>>16&255]+Hn[s>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[e&63|128]+Hn[e>>8&255]+"-"+Hn[e>>16&255]+Hn[e>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function Ee(s,t,e){return Math.max(t,Math.min(e,s))}function np(s,t){return(s%t+t)%t}function ux(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function fx(s,t,e){return s!==t?(e-s)/(t-s):0}function Io(s,t,e){return(1-e)*s+e*t}function dx(s,t,e,n){return Io(s,t,1-Math.exp(-e*n))}function px(s,t=1){return t-Math.abs(np(s,t*2)-t)}function mx(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function gx(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function xx(s,t){return s+Math.floor(Math.random()*(t-s+1))}function _x(s,t){return s+Math.random()*(t-s)}function vx(s){return s*(.5-Math.random())}function yx(s){s!==void 0&&(zp=s);let t=zp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Mx(s){return s*_r}function Sx(s){return s*yr}function bx(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function wx(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function wc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Tx(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),p=r((n-t)/2),d=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*d,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*d,o*c);break;case"ZYZ":s.set(l*d,l*p,o*h,o*c);break;default:ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function lf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ip(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=lf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function sp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=lf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var rp={DEG2RAD:_r,RAD2DEG:yr,generateUUID:Ci,clamp:Ee,euclideanModulo:np,mapLinear:ux,inverseLerp:fx,lerp:Io,damp:dx,pingpong:px,smoothstep:mx,smootherstep:gx,randInt:xx,randFloat:_x,randFloatSpread:vx,seededRandom:yx,degToRad:Mx,radToDeg:Sx,isPowerOfTwo:bx,ceilPowerOfTwo:wx,floorPowerOfTwo:wc,setQuaternionFromProperEuler:Tx,normalize:sp,denormalize:ip},fp=class fp{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fp.prototype.isVector2=!0;var Tt=fp,_n=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],p=r[a+1],d=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==p||h!==d){let m=l*f+c*p+h*d+u*x;m<0&&(f=-f,p=-p,d=-d,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);g=Math.sin(g*v)/S,o=Math.sin(o*v)/S,l=l*g+f*o,c=c*g+p*o,h=h*g+d*o,u=u*g+x*o}else{l=l*g+f*o,c=c*g+p*o,h=h*g+d*o,u=u*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],p=r[a+2],d=r[a+3];return t[e]=o*d+h*u+l*p-c*f,t[e+1]=l*d+h*f+c*u-o*p,t[e+2]=c*d+h*p+o*f-l*u,t[e+3]=h*d-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),p=l(i/2),d=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},dp=class dp{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Op.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Op.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yf.copy(this).projectOnVector(t),this.sub(yf)}reflect(t){return this.sub(yf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dp.prototype.isVector3=!0;var I=dp,yf=new I,Op=new _n,pp=class pp{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],x=i[0],m=i[3],g=i[6],v=i[1],S=i[4],M=i[7],R=i[2],A=i[5],_=i[8];return r[0]=a*x+o*v+l*R,r[3]=a*m+o*S+l*A,r[6]=a*g+o*M+l*_,r[1]=c*x+h*v+u*R,r[4]=c*m+h*S+u*A,r[7]=c*g+h*M+u*_,r[2]=f*x+p*v+d*R,r[5]=f*m+p*S+d*A,r[8]=f*g+p*M+d*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,d=e*u+n*f+i*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return On("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mf.makeScale(t,e)),this}rotate(t){return On("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mf.makeRotation(-t)),this}translate(t,e){return On("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};pp.prototype.isMatrix3=!0;var Ie=pp,Mf=new Ie,Bp=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gp=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ax(){let s={enabled:!0,workingColorSpace:Ta,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Qe&&(i.r=vs(i.r),i.g=vs(i.g),i.b=vs(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qe&&(i.r=ya(i.r),i.g=ya(i.g),i.b=ya(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===cs?Aa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ta]:{primaries:t,whitePoint:n,transfer:Aa,toXYZ:Bp,fromXYZ:Gp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Qe,toXYZ:Bp,fromXYZ:Gp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),s}var Xe=Ax();function vs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ya(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var $r,ko=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$r===void 0&&($r=Ea("canvas")),$r.width=t.width,$r.height=t.height;let i=$r.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=$r}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ea("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=vs(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vs(e[n]/255)*255):e[n]=vs(e[n]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ex=0,mi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=Ci(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Sf(i[a].image)):r.push(Sf(i[a]))}else r=Sf(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ko.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}var Ih=class extends mi{constructor(t=null){On('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(t),this.isSource=!0}},Rx=0,bf=new I,mn=class s extends li{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=$n,i=$n,r=qe,a=os,o=Ln,l=ei,c=s.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=Ci(),this.name="",this.source=new mi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bf).x}get height(){return this.source.getSize(bf).y}get depth(){return this.source.getSize(bf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ol)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ma:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case Sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ma:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case Sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Ol;mn.DEFAULT_ANISOTROPY=1;var mp=class mp{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(p+1)/2,R=(g+1)/2,A=(h+f)/4,_=(u+x)/4,T=(d+m)/4;return S>M&&S>R?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=A/n,r=_/n):M>R?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=A/i,r=T/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=_/r,i=T/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-d)*(m-d)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-d)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mp.prototype.isVector4=!0;var Ye=mp,Ca=class extends li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new mi(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends Ca{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Mr=class extends mn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ph=class extends qn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Mr(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Sr=class extends mn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Lh=class extends qn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Sr(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Nu=class Nu{constructor(t,e,n,i,r,a,o,l,c,h,u,f,p,d,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,p,d,x,m)}set(t,e,n,i,r,a,o,l,c,h,u,f,p,d,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=p,g[7]=d,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nu().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Qr.setFromMatrixColumn(t,0).length(),r=1/Qr.setFromMatrixColumn(t,1).length(),a=1/Qr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,d=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+d*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=d+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,d=c*h,x=c*u;e[0]=f+x*o,e[4]=d*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-d,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,d=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=d+p*o,e[1]=p+d*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*u,d=o*h,x=o*u;e[0]=l*h,e[4]=d*c-p,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=p*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,d=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=d*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+d,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,p=a*c,d=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=p*u-d,e[2]=d*u-p,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cx,t,Ix)}lookAt(t,e,n){let i=this.elements;return di.subVectors(t,e),di.lengthSq()===0&&(di.z=1),di.normalize(),Ls.crossVectors(n,di),Ls.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Ls.crossVectors(n,di)),Ls.normalize(),Nc.crossVectors(di,Ls),i[0]=Ls.x,i[4]=Nc.x,i[8]=di.x,i[1]=Ls.y,i[5]=Nc.y,i[9]=di.y,i[2]=Ls.z,i[6]=Nc.z,i[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],x=n[6],m=n[10],g=n[14],v=n[3],S=n[7],M=n[11],R=n[15],A=i[0],_=i[4],T=i[8],P=i[12],C=i[1],z=i[5],H=i[9],k=i[13],Q=i[2],rt=i[6],ht=i[10],st=i[14],_t=i[3],pt=i[7],bt=i[11],Ft=i[15];return r[0]=a*A+o*C+l*Q+c*_t,r[4]=a*_+o*z+l*rt+c*pt,r[8]=a*T+o*H+l*ht+c*bt,r[12]=a*P+o*k+l*st+c*Ft,r[1]=h*A+u*C+f*Q+p*_t,r[5]=h*_+u*z+f*rt+p*pt,r[9]=h*T+u*H+f*ht+p*bt,r[13]=h*P+u*k+f*st+p*Ft,r[2]=d*A+x*C+m*Q+g*_t,r[6]=d*_+x*z+m*rt+g*pt,r[10]=d*T+x*H+m*ht+g*bt,r[14]=d*P+x*k+m*st+g*Ft,r[3]=v*A+S*C+M*Q+R*_t,r[7]=v*_+S*z+M*rt+R*pt,r[11]=v*T+S*H+M*ht+R*bt,r[15]=v*P+S*k+M*st+R*Ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],d=t[3],x=t[7],m=t[11],g=t[15],v=l*p-c*f,S=o*p-c*u,M=o*f-l*u,R=a*p-c*h,A=a*f-l*h,_=a*u-o*h;return e*(x*v-m*S+g*M)-n*(d*v-m*R+g*A)+i*(d*S-x*R+g*_)-r*(d*M-x*A+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],d=t[12],x=t[13],m=t[14],g=t[15],v=e*o-n*a,S=e*l-i*a,M=e*c-r*a,R=n*l-i*o,A=n*c-r*o,_=i*c-r*l,T=h*x-u*d,P=h*m-f*d,C=h*g-p*d,z=u*m-f*x,H=u*g-p*x,k=f*g-p*m,Q=v*k-S*H+M*z+R*C-A*P+_*T;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let rt=1/Q;return t[0]=(o*k-l*H+c*z)*rt,t[1]=(i*H-n*k-r*z)*rt,t[2]=(x*_-m*A+g*R)*rt,t[3]=(f*A-u*_-p*R)*rt,t[4]=(l*C-a*k-c*P)*rt,t[5]=(e*k-i*C+r*P)*rt,t[6]=(m*M-d*_-g*S)*rt,t[7]=(h*_-f*M+p*S)*rt,t[8]=(a*H-o*C+c*T)*rt,t[9]=(n*C-e*H-r*T)*rt,t[10]=(d*A-x*M+g*v)*rt,t[11]=(u*M-h*A-p*v)*rt,t[12]=(o*P-a*z-l*T)*rt,t[13]=(e*z-n*P+i*T)*rt,t[14]=(x*S-d*R-m*v)*rt,t[15]=(h*R-u*S+f*v)*rt,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,d=r*u,x=a*h,m=a*u,g=o*u,v=l*c,S=l*h,M=l*u,R=n.x,A=n.y,_=n.z;return i[0]=(1-(x+g))*R,i[1]=(p+M)*R,i[2]=(d-S)*R,i[3]=0,i[4]=(p-M)*A,i[5]=(1-(f+g))*A,i[6]=(m+v)*A,i[7]=0,i[8]=(d+S)*_,i[9]=(m-v)*_,i[10]=(1-(f+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Qr.set(i[0],i[1],i[2]).length(),o=Qr.set(i[4],i[5],i[6]).length(),l=Qr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Di.copy(this);let c=1/a,h=1/o,u=1/l;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=u,Di.elements[9]*=u,Di.elements[10]*=u,e.setFromRotationMatrix(Di),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=oi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),p=(n+i)/(n-i),d,x;if(l)d=r/(a-r),x=a*r/(a-r);else if(o===oi)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Bs)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=oi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),p=-(n+i)/(n-i),d,x;if(l)d=1/(a-r),x=a/(a-r);else if(o===oi)d=-2/(a-r),x=-(a+r)/(a-r);else if(o===Bs)d=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Nu.prototype.isMatrix4=!0;var Re=Nu,Qr=new I,Di=new Re,Cx=new I(0,0,0),Ix=new I(1,1,1),Ls=new I,Nc=new I,di=new I,kp=new Re,Vp=new _n,Qn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vp.setFromEuler(this),this.setFromQuaternion(Vp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Px=0,Hp=new I,ta=new _n,fs=new Re,Uc=new I,mo=new I,Lx=new I,Dx=new _n,Wp=new I(1,0,0),Xp=new I(0,1,0),qp=new I(0,0,1),Yp={type:"added"},Nx={type:"removed"},ea={type:"childadded",child:null},wf={type:"childremoved",child:null},Tf=!0,Af=!0,nn=class s extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new Qn,n=new _n,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Re},normalMatrix:{value:new Ie}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=Tf,this.matrixWorldAutoUpdate=Af,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ta.setFromAxisAngle(t,e),this.quaternion.multiply(ta),this}rotateOnWorldAxis(t,e){return ta.setFromAxisAngle(t,e),this.quaternion.premultiply(ta),this}rotateX(t){return this.rotateOnAxis(Wp,t)}rotateY(t){return this.rotateOnAxis(Xp,t)}rotateZ(t){return this.rotateOnAxis(qp,t)}translateOnAxis(t,e){return Hp.copy(t).applyQuaternion(this.quaternion),this.position.add(Hp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wp,t)}translateY(t){return this.translateOnAxis(Xp,t)}translateZ(t){return this.translateOnAxis(qp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Uc.copy(t):Uc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(mo,Uc,this.up):fs.lookAt(Uc,mo,this.up),this.quaternion.setFromRotationMatrix(fs),i&&(fs.extractRotation(i.matrixWorld),ta.setFromRotationMatrix(fs),this.quaternion.premultiply(ta.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ge("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yp),ea.child=t,this.dispatchEvent(ea),ea.child=null):ge("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nx),wf.child=t,this.dispatchEvent(wf),wf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fs.multiply(t.parent.matrixWorld)),t.applyMatrix4(fs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yp),ea.child=t,this.dispatchEvent(ea),ea.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,t,Lx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,Dx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Af}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Af=t}};nn.DEFAULT_UP=new I(0,1,0);var en=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ux={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ux)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},J0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},or={h:0,s:0,l:0};function Ef(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Xe.workingColorSpace){if(t=np(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ef(a,r,t+1/3),this.g=Ef(a,r,t),this.b=Ef(a,r,t-1/3)}return Xe.colorSpaceToWorking(this,i),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=J0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}copyLinearToSRGB(t){return this.r=ya(t.r),this.g=ya(t.g),this.b=ya(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return Xe.workingToColorSpace(Wn.copy(this),t),Math.round(Ee(Wn.r*255,0,255))*65536+Math.round(Ee(Wn.g*255,0,255))*256+Math.round(Ee(Wn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xe.workingColorSpace){Xe.workingToColorSpace(Wn.copy(this),e);let n=Wn.r,i=Wn.g,r=Wn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Xe.workingColorSpace){return Xe.workingToColorSpace(Wn.copy(this),e),t.r=Wn.r,t.g=Wn.g,t.b=Wn.b,t}getStyle(t=ln){Xe.workingToColorSpace(Wn.copy(this),t);let e=Wn.r,n=Wn.g,i=Wn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(or),Ni.s===0&&(Ni.h=or.h),or.s===0&&(or.h=Ni.h);let n=Io(Ni.h,or.h,e),i=Io(Ni.s,or.s,e),r=Io(Ni.l,or.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new Dt;Dt.NAMES=J0;var Vo=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ho=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Gi=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ui=new I,ds=new I,Rf=new I,ps=new I,na=new I,ia=new I,Zp=new I,Cf=new I,If=new I,Pf=new I,Lf=new Ye,Df=new Ye,Nf=new Ye,ks=class s{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ui.subVectors(t,e),i.cross(Ui);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Ui.subVectors(i,e),ds.subVectors(n,e),Rf.subVectors(t,e);let a=Ui.dot(Ui),o=Ui.dot(ds),l=Ui.dot(Rf),c=ds.dot(ds),h=ds.dot(Rf),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,d=(a*h-o*l)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ps.x),l.addScaledVector(a,ps.y),l.addScaledVector(o,ps.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Lf.setScalar(0),Df.setScalar(0),Nf.setScalar(0),Lf.fromBufferAttribute(t,e),Df.fromBufferAttribute(t,n),Nf.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Lf,r.x),a.addScaledVector(Df,r.y),a.addScaledVector(Nf,r.z),a}static isFrontFacing(t,e,n,i){return Ui.subVectors(n,e),ds.subVectors(t,e),Ui.cross(ds).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Ui.cross(ds).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;na.subVectors(i,n),ia.subVectors(r,n),Cf.subVectors(t,n);let l=na.dot(Cf),c=ia.dot(Cf);if(l<=0&&c<=0)return e.copy(n);If.subVectors(t,i);let h=na.dot(If),u=ia.dot(If);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(na,a);Pf.subVectors(t,r);let p=na.dot(Pf),d=ia.dot(Pf);if(d>=0&&p<=d)return e.copy(r);let x=p*c-l*d;if(x<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(ia,o);let m=h*d-p*u;if(m<=0&&u-h>=0&&p-d>=0)return Zp.subVectors(r,i),o=(u-h)/(u-h+(p-d)),e.copy(i).addScaledVector(Zp,o);let g=1/(m+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(na,a).addScaledVector(ia,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fi):Fi.fromBufferAttribute(r,a),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fc.copy(n.boundingBox)),Fc.applyMatrix4(t.matrixWorld),this.union(Fc)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(go),zc.subVectors(this.max,go),sa.subVectors(t.a,go),ra.subVectors(t.b,go),aa.subVectors(t.c,go),!Uf(Fx,sa,ra,aa,zc)))return!1;Ds.subVectors(ra,sa),Ns.subVectors(aa,ra),lr.subVectors(sa,aa);let e=[0,-Ds.z,Ds.y,0,-Ns.z,Ns.y,0,-lr.z,lr.y,Ds.z,0,-Ds.x,Ns.z,0,-Ns.x,lr.z,0,-lr.x,-Ds.y,Ds.x,0,-Ns.y,Ns.x,0,-lr.y,lr.x,0];return Uf(e,sa,ra,aa,zc)?(Oc.crossVectors(Ds,Ns),e=[Oc.x,Oc.y,Oc.z],Uf(e,sa,ra,aa,zc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ms=[new I,new I,new I,new I,new I,new I,new I,new I],Fi=new I,Fc=new Cn,sa=new I,ra=new I,aa=new I,Ds=new I,Ns=new I,lr=new I,go=new I,zc=new I,Oc=new I,cr=new I,Fx=[1,0,0,0,1,0,0,0,1];function Uf(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){cr.fromArray(s,r);let o=i.x*Math.abs(cr.x)+i.y*Math.abs(cr.y)+i.z*Math.abs(cr.z),l=t.dot(cr),c=e.dot(cr),h=n.dot(cr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Mn=new I,Bc=new Tt,zx=0,Ce=class extends li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bc,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?lf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bc.fromBufferAttribute(this,e),Bc.applyMatrix3(t),this.setXY(e,Bc.x,Bc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix3(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ip(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):sp(t,this.array)}},Dh=class extends Ce{constructor(t,e,n){super(new Int8Array(t),e,n)}},Nh=class extends Ce{constructor(t,e,n){super(new Uint8Array(t),e,n)}},Uh=class extends Ce{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},Fh=class extends Ce{constructor(t,e,n){super(new Int16Array(t),e,n)}},Tr=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}},zh=class extends Ce{constructor(t,e,n){super(new Int32Array(t),e,n)}},Ar=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Oh=class extends Ce{constructor(t,e,n){typeof Float16Array<"u"?super(new Float16Array(t),e,n):(On("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(t),e,n)),this.isFloat16BufferAttribute=!0}},ne=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ox=new Cn,xo=new I,Ff=new I,Sn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ox.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xo.subVectors(t,this.center);let e=xo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(xo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ff.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xo.copy(t.center).add(Ff)),this.expandByPoint(xo.copy(t.center).sub(Ff))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bx=0,Si=new Re,zf=new nn,oa=new I,pi=new Cn,_o=new Cn,Ki=new I,Gc=new I,kc=new I,Se=class s extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hx(t)?Ar:Tr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,e,n){return Si.makeTranslation(t,e,n),this.applyMatrix4(Si),this}scale(t,e,n){return Si.makeScale(t,e,n),this.applyMatrix4(Si),this}lookAt(t){return zf.lookAt(t),zf.updateMatrix(),this.applyMatrix4(zf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oa).negate(),this.translate(oa.x,oa.y,oa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Gc.addVectors(this.boundingBox.min,pi.min),kc.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Gc),this.boundingBox.expandByPoint(kc)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];_o.setFromBufferAttribute(o),this.morphTargetsRelative?(Gc.addVectors(pi.min,_o.min),kc.addVectors(pi.max,_o.max),pi.expandByPoint(Gc),pi.expandByPoint(kc)):(pi.expandByPoint(_o.min),pi.expandByPoint(_o.max))}pi.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ki.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ki));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ki.fromBufferAttribute(o,c),l&&(oa.fromBufferAttribute(t,c),Ki.add(oa)),i=Math.max(i,n.distanceToSquared(Ki))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ce(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new I,l[P]=new I;let h=new I,u=new I,f=new I,p=new Tt,d=new Tt,x=new Tt,m=new I,g=new I;function v(P,C,z){c[P]=c[C]=c[z]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,z),p.fromBufferAttribute(r,P),d.fromBufferAttribute(r,C),x.fromBufferAttribute(r,z),u.sub(h),f.sub(h),d.sub(p),x.sub(p);let H=1/(d.x*x.y-x.x*d.y);isFinite(H)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(H),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(H),o[P].add(m),o[C].add(m),o[z].add(m),l[P].add(g),l[C].add(g),l[z].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,C=S.length;P<C;++P){let z=S[P],H=z.start,k=z.count;for(let Q=H,rt=Math.min(t.count,H+k);Q<rt;Q+=3)v(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}let M=new I,R=new I,A=new I,_=new I;function T(P){A.fromBufferAttribute(i,P),_.copy(A);let C=o[P];M.copy(C),M.sub(A.multiplyScalar(A.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),R.crossVectors(_,C);let H=R.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,H)}for(let P=0,C=n.count;P<C;++P)c[P]&&T(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ki.fromBufferAttribute(t,e),Ki.normalize(),t.setXYZ(e,Ki.x,Ki.y,Ki.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let g=0;g<h;g++)f[d++]=c[p++]}return new Ce(f,h,u)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bc,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Jp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Jp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Jp(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ci()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Kn=new I,ys=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?lf(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Kn.fromBufferAttribute(this,e),Kn.applyMatrix4(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Kn.fromBufferAttribute(this,e),Kn.applyNormalMatrix(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Kn.fromBufferAttribute(this,e),Kn.transformDirection(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ip(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):sp(t,this.data.array)}},Of=new I,Gx=new I,kx=new Ie,bi=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Of.subVectors(n,e).cross(Gx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Of),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||kx.getNormalMatrix(t),i=this.coplanarPoint(Of).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Vx=0,bn=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=Hr,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bu,this.blendDst=Gu,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Co,this.stencilZFail=Co,this.stencilZPass=Co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new bi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Hs=class extends bn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},la,vo=new I,ca=new I,ha=new I,ua=new Tt,yo=new Tt,j0=new Re,Vc=new I,Mo=new I,Hc=new I,jp=new Tt,Bf=new Tt,Kp=new Tt,Er=class extends nn{constructor(t=new Hs){if(super(),this.isSprite=!0,this.type="Sprite",la===void 0){la=new Se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vs(e,5);la.setIndex([0,1,2,0,2,3]),la.setAttribute("position",new ys(n,3,0,!1)),la.setAttribute("uv",new ys(n,2,3,!1))}this.geometry=la,this.material=t,this.center=new Tt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ge('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ca.setFromMatrixScale(this.matrixWorld),j0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ha.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ca.multiplyScalar(-ha.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Wc(Vc.set(-.5,-.5,0),ha,a,ca,i,r),Wc(Mo.set(.5,-.5,0),ha,a,ca,i,r),Wc(Hc.set(.5,.5,0),ha,a,ca,i,r),jp.set(0,0),Bf.set(1,0),Kp.set(1,1);let o=t.ray.intersectTriangle(Vc,Mo,Hc,!1,vo);if(o===null&&(Wc(Mo.set(-.5,.5,0),ha,a,ca,i,r),Bf.set(0,1),o=t.ray.intersectTriangle(Vc,Hc,Mo,!1,vo),o===null))return;let l=t.ray.origin.distanceTo(vo);l<t.near||l>t.far||e.push({distance:l,point:vo.clone(),uv:ks.getInterpolation(vo,Vc,Mo,Hc,jp,Bf,Kp,new Tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Wc(s,t,e,n,i,r){ua.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(yo.x=r*ua.x-i*ua.y,yo.y=i*ua.x+r*ua.y):yo.copy(ua),s.copy(t),s.x+=yo.x,s.y+=yo.y,s.applyMatrix4(j0)}var Xc=new I,$p=new I,Wo=class extends nn{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Xc.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(Xc);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Xc.setFromMatrixPosition(t.matrixWorld),$p.setFromMatrixPosition(this.matrixWorld);let n=Xc.distanceTo($p)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let a=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(a-=a*e[i].hysteresis),n>=a)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<r&&e[i].hysteresis>0){let a=e[i].distance,o=a*(1-Math.min(e[i].hysteresis,1));n>o&&(e[i].object.visible=!0,this._transitionProgress=(n-o)/(a-o),i++)}for(;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},gs=new I,Gf=new I,qc=new I,Yc=new I,Ms=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gs.copy(this.origin).addScaledVector(this.direction,e),gs.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Gf.copy(t).add(e).multiplyScalar(.5),qc.copy(e).sub(t).normalize(),Yc.copy(this.origin).sub(Gf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qc),o=Yc.dot(this.direction),l=-Yc.dot(qc),c=Yc.lengthSq(),h=Math.abs(1-a*a),u,f,p,d;if(h>0)if(u=a*l-o,f=a*o-l,d=r*h,u>=0)if(f>=-d)if(f<=d){let x=1/h;u*=x,f*=x,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Gf).addScaledVector(qc,f),p}intersectSphere(t,e){if(t.radius<0)return null;gs.subVectors(t.center,this.origin);let n=gs.dot(this.direction),i=gs.dot(gs)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,gs)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,p=t.z-a.z,d=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,S=n.z-a.z,M=Math.abs(l),R=Math.abs(c),A=Math.abs(h),_,T,P,C,z,H,k,Q,rt,ht,st,_t;if(M>=R&&M>=A?(P=l,H=u,rt=d,_t=g,l>=0?(_=c,T=h,C=f,z=p,k=x,Q=m,ht=v,st=S):(_=h,T=c,C=p,z=f,k=m,Q=x,ht=S,st=v)):R>=A?(P=c,H=f,rt=x,_t=v,c>=0?(_=h,T=l,C=p,z=u,k=m,Q=d,ht=S,st=g):(_=l,T=h,C=u,z=p,k=d,Q=m,ht=g,st=S)):(P=h,H=p,rt=m,_t=S,h>=0?(_=l,T=c,C=u,z=f,k=d,Q=x,ht=g,st=v):(_=c,T=l,C=f,z=u,k=x,Q=d,ht=v,st=g)),P===0)return null;let pt=_/P,bt=T/P,Ft=1/P,se=C-pt*H,ve=z-bt*H,U=k-pt*rt,Ot=Q-bt*rt,re=ht-pt*_t,oe=st-bt*_t,Bt=re*Ot-oe*U,ce=se*oe-ve*re,tt=U*ve-Ot*se;if(i){if(Bt<0||ce<0||tt<0)return null}else if((Bt<0||ce<0||tt<0)&&(Bt>0||ce>0||tt>0))return null;let Kt=Bt+ce+tt;if(Kt===0)return null;let Xt=Ft*(Bt*H+ce*rt+tt*_t);return(Kt>0?Xt<0:Xt>0)?null:this.at(Xt/Kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends bn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=$a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qp=new Re,hr=new Ms,Zc=new Sn,tm=new I,Jc=new I,jc=new I,Kc=new I,em=new I,nm=new I,im=new I,$c=new Tt,Qc=new Tt,th=new Tt,kf=new Ye,eh=new Ye,sm=new I,nh=new I,Ae=class extends nn{constructor(t=new Se,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){eh.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(kf.fromBufferAttribute(a[c],e),o?eh.addScaledVector(kf,u):eh.addScaledVector(kf.sub(n),u))}n.add(eh)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zc.copy(n.boundingSphere),Zc.applyMatrix4(r),hr.copy(t.ray).recast(t.near),!(Zc.containsPoint(hr.origin)===!1&&(hr.intersectSphere(Zc,tm)===null||hr.origin.distanceToSquared(tm)>(t.far-t.near)**2))&&(Qp.copy(r).invert(),hr.copy(t.ray).applyMatrix4(Qp),!(n.boundingBox!==null&&hr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hr)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,x=f.length;d<x;d++){let m=f[d],g=a[m.materialIndex],v=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,R=S;M<R;M+=3){let A=o.getX(M),_=o.getX(M+1),T=o.getX(M+2);i=ih(this,g,t,n,c,h,u,A,_,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let d=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=d,g=x;m<g;m+=3){let v=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);i=ih(this,a,t,n,c,h,u,v,S,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,x=f.length;d<x;d++){let m=f[d],g=a[m.materialIndex],v=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,R=S;M<R;M+=3){let A=M,_=M+1,T=M+2;i=ih(this,g,t,n,c,h,u,A,_,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let d=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=d,g=x;m<g;m+=3){let v=m,S=m+1,M=m+2;i=ih(this,a,t,n,c,h,u,v,S,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Hx(s,t,e,n,i,r,a,o){let l;if(t.side===Tn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Yi,o),l===null)return null;nh.copy(o),nh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(nh);return c<e.near||c>e.far?null:{distance:c,point:nh.clone(),object:s}}function ih(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Jc),s.getVertexAttribute("position",l,jc),s.getVertexAttribute("position",c,Kc);let h=Hx(s,t,e,n,Jc,jc,Kc,sm);if(h){let u=new I;ks.getBarycoord(sm,Jc,jc,Kc,u),i&&(s.getVertexAttribute("uv",o,$c),s.getVertexAttribute("uv",l,Qc),s.getVertexAttribute("uv",c,th),h.uv=new Tt().addScaledVector($c,u.x).addScaledVector(Qc,u.y).addScaledVector(th,u.z)),r&&(s.getVertexAttribute("uv1",o,$c),s.getVertexAttribute("uv1",l,Qc),s.getVertexAttribute("uv1",c,th),h.uv1=new Tt().addScaledVector($c,u.x).addScaledVector(Qc,u.y).addScaledVector(th,u.z)),a&&(s.getVertexAttribute("normal",o,em),s.getVertexAttribute("normal",l,nm),s.getVertexAttribute("normal",c,im),h.normal=new I().addScaledVector(em,u.x).addScaledVector(nm,u.y).addScaledVector(im,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new I,materialIndex:0};ks.getNormal(Jc,jc,Kc,f.normal),h.face=f,h.barycoord=u}return h}var So=new Ye,rm=new Ye,am=new Ye,om=new Ye,bo=new Ye,sh=new I,Vf=new Sn,lm=new Re,Hf=new Ms,Xo=class extends Ae{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rh,this.bindMatrix=new Re,this.bindMatrixInverse=new Re,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Cn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,sh),this.boundingBox.expandByPoint(sh)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,sh),this.boundingSphere.expandByPoint(sh)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vf.copy(this.boundingSphere),Vf.applyMatrix4(i),t.ray.intersectsSphere(Vf)!==!1&&(lm.copy(i).invert(),Hf.copy(t.ray).applyMatrix4(lm),!(this.boundingBox!==null&&Hf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Hf)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(bo.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,bo),n.x=bo.x,n.y=bo.y,n.z=bo.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ye,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Rh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gd?this.bindMatrixInverse.copy(this.bindMatrix).invert():ae("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;rm.fromBufferAttribute(i.attributes.skinIndex,t),am.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(So.copy(e),e.set(0,0,0,0)):(So.set(e.x,e.y,e.z,1),e.set(0,0,0)),So.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=am.getComponent(r);if(a!==0){let o=rm.getComponent(r);om.copy(So).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(om,a)}}return e.isVector4&&(e.w=So.w),e.applyMatrix4(this.bindMatrixInverse)}},Ia=class extends nn{constructor(){super(),this.isBone=!0,this.type="Bone"}},In=class extends mn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=sn,h=sn,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cm=new Re,Wx=new Re,qo=class s{constructor(t=[],e=[]){this.uuid=Ci(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){ae("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Re)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Re;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Wx;cm.multiplyMatrices(o,e[r]),cm.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new In(e,t,t,Ln,Pn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(ae("Skeleton: No bone found with UUID:",r),a=new Ia),this.bones.push(a),this.boneInverses.push(new Re().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},gi=class extends Ce{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fa=new Re,hm=new Re,rh=[],um=new Cn,Xx=new Re,wo=new Ae,To=new Sn,Yo=class extends Ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Xx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fa),um.copy(t.boundingBox).applyMatrix4(fa),this.boundingBox.union(um)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fa),To.copy(t.boundingSphere).applyMatrix4(fa),this.boundingSphere.union(To)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(n),t.ray.intersectsSphere(To)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,fa),hm.multiplyMatrices(n,fa),wo.matrixWorld=hm,wo.raycast(t,rh);for(let a=0,o=rh.length;a<o;a++){let l=rh[a];l.instanceId=r,l.object=this,e.push(l)}rh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new In(new Float32Array(i*this.count),i,this.count,Hl,Pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ur=new Sn,qx=new Tt(.5,.5),ah=new I,es=class{constructor(t=new bi,e=new bi,n=new bi,i=new bi,r=new bi,a=new bi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=oi,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],x=r[9],m=r[10],g=r[11],v=r[12],S=r[13],M=r[14],R=r[15];if(i[0].setComponents(c-a,p-h,g-d,R-v).normalize(),i[1].setComponents(c+a,p+h,g+d,R+v).normalize(),i[2].setComponents(c+o,p+u,g+x,R+S).normalize(),i[3].setComponents(c-o,p-u,g-x,R-S).normalize(),n)i[4].setComponents(l,f,m,M).normalize(),i[5].setComponents(c-l,p-f,g-m,R-M).normalize();else if(i[4].setComponents(c-l,p-f,g-m,R-M).normalize(),e===oi)i[5].setComponents(c+l,p+f,g+m,R+M).normalize();else if(e===Bs)i[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(t){ur.center.set(0,0,0);let e=qx.distanceTo(t.center);return ur.radius=.7071067811865476+e,ur.applyMatrix4(t.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ah.x=i.normal.x>0?t.max.x:t.min.x,ah.y=i.normal.y>0?t.max.y:t.min.y,ah.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ah)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fm=new Re,Pa=class s{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];fm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new es),n[i].setFromProjectionMatrix(fm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new es),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};function Yx(s,t){return s-t}function Zx(s,t){return s.z-t.z}function Jx(s,t){return t.z-s.z}var sd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},ai=new Re,jx=new Dt(1,1,1),Kx=new es,$x=new Pa,oh=new Cn,$i=new Sn,Wf=new I,dm=new I,pm=new I,Qx=new I,Xf=new sd,Xn=new Ae,lh=[];function t_(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,s.getComponent(r,a))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function Qi(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var Zo=class extends Ae{constructor(t,e,n=e*2,i){super(new Se,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new In(e,t,t,to,vi)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new In(e,t,t,Ln,Pn);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new In(e,t,t,Ln,Pn);n.colorSpace=Xe.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new Ce(h,l,c);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new Ce(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,ai),this.getBoundingBoxAt(r,oh).applyMatrix4(ai),t.union(oh)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,ai),this.getBoundingSphereAt(r,$i).applyMatrix4(ai),t.union($i)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(i=Up(this._availableInstanceIds),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;ai.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(jx.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=Up(this._availableGeometryIds),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(i&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let u=e.getAttribute(h),f=n.getAttribute(h);t_(u,f,l);let p=u.itemSize;for(let d=u.count,x=c;d<x;d++){let m=l+d;for(let g=0;g<p;g++)f.setComponent(m,g,0)}f.needsUpdate=!0,f.addUpdateRange(l*p,c*p)}if(i){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let f=0;f<a.count;f++)r.setX(h+f,l+a.getX(f));for(let f=a.count,p=u;f<p;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,Np(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,Np(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,p=r.index,d=p.array,x=t-u;for(let m=h;m<h+f;m++)d[m]=d[m]+x;p.array.copyWithin(e,h,h+f),p.addUpdateRange(e,f),p.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(let p in f){let d=f[p],{array:x,itemSize:m}=d;x.copyWithin(t*m,h*m,(h+u)*m),d.addUpdateRange(t*m,u*m),d.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new Cn,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Wf.fromBufferAttribute(o,h))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new Sn;this.getBoundingBoxAt(t,oh),oh.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;a&&(u=a.getX(u)),Wf.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(Wf))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(Yx);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);Qi(this._multiDrawCounts,i),Qi(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let a=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t);Qi(this._mergedDrawCounts,a),Qi(this._mergedDrawStarts,o),Qi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),Qi(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),Qi(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),Qi(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Se,this._initializeGeometry(r));let a=this.geometry;r.index&&Qi(r.index.array,a.index.array);for(let o in r.attributes)Qi(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),$i.copy(this.boundingSphere),$i.applyMatrix4(r),t.ray.intersectsSphere($i)!==!1){Xn.material=this.material,Xn.geometry.index=a.index,Xn.geometry.attributes=a.attributes,Xn.geometry.boundingBox===null&&(Xn.geometry.boundingBox=new Cn),Xn.geometry.boundingSphere===null&&(Xn.geometry.boundingSphere=new Sn);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=i[c];Xn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Xn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Xn.geometry.boundingBox),this.getBoundingSphereAt(c,Xn.geometry.boundingSphere),Xn.raycast(t,lh);for(let u=0,f=lh.length;u<f;u++){let p=lh[u];p.object=this,p.batchId=o,e.push(p)}lh.length=0}Xn.material=null,Xn.geometry.index=null,Xn.geometry.attributes={},Xn.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,i="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=e.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,u=this._multiDrawCounts,f=this._mergedDrawStarts,p=this._mergedDrawCounts,d=this._mergedDrawInstanceCounts,x=this._geometryInfo,m=this.perObjectFrustumCulled,g=r.image.data,v=t.isArrayCamera?$x:Kx;m&&(t.isArrayCamera?v.setFromArrayCamera(t):(ai.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),v.setFromProjectionMatrix(ai,t.coordinateSystem,t.reversedDepth)));let S=0,M=0;if(this.sortObjects){ai.copy(this.matrixWorld).invert(),dm.setFromMatrixPosition(t.matrixWorld).applyMatrix4(ai),pm.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(ai);for(let _=0,T=c.length;_<T;_++)if(c[_].visible&&c[_].active){let P=c[_].geometryIndex;this.getMatrixAt(_,ai),this.getBoundingSphereAt(P,$i).applyMatrix4(ai);let C=!1;if(m&&(C=!v.intersectsSphere($i)),!C){let z=x[P],H=Qx.subVectors($i.center,dm).dot(pm);Xf.push(z.start,z.count,H,_)}}let R=Xf.list,A=this.customSort;A===null?R.sort(n.transparent?Jx:Zx):A.call(this,R,t);for(let _=0,T=R.length;_<T;_++){let P=R[_],C=P.start*o*l,z=P.count*l;i==="merged"?M>0&&f[M-1]===C&&p[M-1]===z?d[M-1]++:(f[M]=C,p[M]=z,d[M]=1,M++):(h[S]=C,u[S]=z),g[S]=P.index,S++}Xf.reset()}else for(let R=0,A=c.length;R<A;R++)if(c[R].visible&&c[R].active){let _=c[R].geometryIndex,T=!1;if(m&&(this.getMatrixAt(R,ai),this.getBoundingSphereAt(_,$i).applyMatrix4(ai),T=!v.intersectsSphere($i)),!T){let P=x[_],C=P.start*o*l,z=P.count*l;i==="merged"?M>0&&f[M-1]===C&&p[M-1]===z?d[M-1]++:(f[M]=C,p[M]=z,d[M]=1,M++):(h[S]=C,u[S]=z),g[S]=R,S++}}r.needsUpdate=!0,this._multiDrawCount=S,this._mergedDrawCount=M,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,n,i,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(t,e,n,i,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,a)}},zn=class extends bn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Bh=new I,Gh=new I,mm=new Re,Ao=new Ms,ch=new Sn,qf=new I,gm=new I,ki=class extends nn{constructor(t=new Se,e=new zn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Bh.fromBufferAttribute(e,i-1),Gh.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Bh.distanceTo(Gh);t.setAttribute("lineDistance",new ne(n,1))}else ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ch.copy(n.boundingSphere),ch.applyMatrix4(i),ch.radius+=r,t.ray.intersectsSphere(ch)===!1)return;mm.copy(i).invert(),Ao.copy(t.ray).applyMatrix4(mm);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let x=p,m=d-1;x<m;x+=c){let g=h.getX(x),v=h.getX(x+1),S=hh(this,t,Ao,l,g,v,x);S&&e.push(S)}if(this.isLineLoop){let x=h.getX(d-1),m=h.getX(p),g=hh(this,t,Ao,l,x,m,d-1);g&&e.push(g)}}else{let p=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let x=p,m=d-1;x<m;x+=c){let g=hh(this,t,Ao,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=hh(this,t,Ao,l,d-1,p,d-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hh(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(Bh.fromBufferAttribute(o,i),Gh.fromBufferAttribute(o,r),e.distanceSqToSegment(Bh,Gh,qf,gm)>n)return;qf.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(qf);if(!(c<t.near||c>t.far))return{distance:c,point:gm.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var xm=new I,_m=new I,xi=class extends ki{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)xm.fromBufferAttribute(e,i),_m.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+xm.distanceTo(_m);t.setAttribute("lineDistance",new ne(n,1))}else ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Jo=class extends ki{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},ns=class extends bn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vm=new Re,rd=new Ms,uh=new Sn,fh=new I,Vi=class extends nn{constructor(t=new Se,e=new ns){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uh.copy(n.boundingSphere),uh.applyMatrix4(i),uh.radius+=r,t.ray.intersectsSphere(uh)===!1)return;vm.copy(i).invert(),rd.copy(t.ray).applyMatrix4(vm);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let d=f,x=p;d<x;d++){let m=c.getX(d);fh.fromBufferAttribute(u,m),ym(fh,m,l,i,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let d=f,x=p;d<x;d++)fh.fromBufferAttribute(u,d),ym(fh,d,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ym(s,t,e,n,i,r,a){let o=rd.distanceSqToPoint(s);if(o<e){let l=new I;rd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var jo=class extends mn{constructor(t,e,n,i,r=qe,a=qe,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},kh=class extends jo{constructor(t,e,n,i,r,a,o,l){super({},t,e,n,i,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},Vh=class extends mn{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=sn,this.minFilter=sn,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new mi(Object.assign({},t.image)),this}},Rr=class extends mn{constructor(t=[],e,n,i,r,a,o,l,c,h,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},Hh=class extends Rr{constructor(t,e,n,i,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=$n,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Wh=class extends Rr{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Ei),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Ws=class extends mn{constructor(t=[],e=Ei,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ci=class extends mn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xh=class extends mn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=t?t.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},is=class extends mn{constructor(t,e,n=vi,i,r,a,o=sn,l=sn,c,h=Bi,u=1){if(h!==Bi&&h!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},La=class extends is{constructor(t,e=vi,n=Ei,i,r,a=sn,o=sn,l,c=Bi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Da=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xs=class s extends Se{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,i,a,2),d("x","z","y",1,-1,t,n,-e,i,a,3),d("x","y","z",1,-1,t,e,n,i,r,4),d("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function d(x,m,g,v,S,M,R,A,_,T,P){let C=M/_,z=R/T,H=M/2,k=R/2,Q=A/2,rt=_+1,ht=T+1,st=0,_t=0,pt=new I;for(let bt=0;bt<ht;bt++){let Ft=bt*z-k;for(let se=0;se<rt;se++){let ve=se*C-H;pt[x]=ve*v,pt[m]=Ft*S,pt[g]=Q,c.push(pt.x,pt.y,pt.z),pt[x]=0,pt[m]=0,pt[g]=A>0?1:-1,h.push(pt.x,pt.y,pt.z),u.push(se/_),u.push(1-bt/T),st+=1}}for(let bt=0;bt<T;bt++)for(let Ft=0;Ft<_;Ft++){let se=f+Ft+rt*bt,ve=f+Ft+rt*(bt+1),U=f+(Ft+1)+rt*(bt+1),Ot=f+(Ft+1)+rt*bt;l.push(se,ve,Ot),l.push(ve,U,Ot),_t+=6}o.addGroup(p,_t,P),p+=_t,f+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Cr=class s extends Se{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,p=2*u+f,d=n*2+r,x=i+1,m=new I,g=new I;for(let v=0;v<=d;v++){let S=0,M=0,R=0,A=0;if(v<=n){let P=v/n,C=P*Math.PI/2;M=-h-t*Math.cos(C),R=t*Math.sin(C),A=-t*Math.cos(C),S=P*u}else if(v<=n+r){let P=(v-n)/r;M=-h+P*e,R=t,A=0,S=u+P*f}else{let P=(v-n-r)/n,C=P*Math.PI/2;M=h+t*Math.sin(C),R=t*Math.cos(C),A=t*Math.sin(C),S=u+f+P*u}let _=Math.max(0,Math.min(1,S/p)),T=0;v===0?T=-.5/i:v===d&&(T=.5/i);for(let P=0;P<=i;P++){let C=P/i,z=C*Math.PI*2,H=Math.sin(z),k=Math.cos(z);g.x=-R*k,g.y=M,g.z=R*H,o.push(g.x,g.y,g.z),m.set(-R*k,A,R*H),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+T,_)}if(v>0){let P=(v-1)*x;for(let C=0;C<i;C++){let z=P+C,H=P+C+1,k=v*x+C,Q=v*x+C+1;a.push(z,H,k),a.push(H,Q,k)}}}this.setIndex(a),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ko=class s extends Se{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new Tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qs=class s extends Se{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,x=[],m=n/2,g=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(p,2));function v(){let M=new I,R=new I,A=0,_=(e-t)/n;for(let T=0;T<=r;T++){let P=[],C=T/r,z=C*(e-t)+t;for(let H=0;H<=i;H++){let k=H/i,Q=k*l+o,rt=Math.sin(Q),ht=Math.cos(Q);R.x=z*rt,R.y=-C*n+m,R.z=z*ht,u.push(R.x,R.y,R.z),M.set(rt,_,ht).normalize(),f.push(M.x,M.y,M.z),p.push(k,1-C),P.push(d++)}x.push(P)}for(let T=0;T<i;T++)for(let P=0;P<r;P++){let C=x[P][T],z=x[P+1][T],H=x[P+1][T+1],k=x[P][T+1];(t>0||P!==0)&&(h.push(C,z,k),A+=3),(e>0||P!==r-1)&&(h.push(z,H,k),A+=3)}c.addGroup(g,A,0),g+=A}function S(M){let R=d,A=new Tt,_=new I,T=0,P=M===!0?t:e,C=M===!0?1:-1;for(let H=1;H<=i;H++)u.push(0,m*C,0),f.push(0,C,0),p.push(.5,.5),d++;let z=d;for(let H=0;H<=i;H++){let Q=H/i*l+o,rt=Math.cos(Q),ht=Math.sin(Q);_.x=P*ht,_.y=m*C,_.z=P*rt,u.push(_.x,_.y,_.z),f.push(0,C,0),A.x=rt*.5+.5,A.y=ht*.5*C+.5,p.push(A.x,A.y),d++}for(let H=0;H<i;H++){let k=R+H,Q=z+H;M===!0?h.push(Q,Q+1,k):h.push(Q+1,Q,k),T+=3}c.addGroup(g,T,M===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ys=class s extends qs{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ss=class s extends Se{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new I,M=new I,R=new I;for(let A=0;A<e.length;A+=3)p(e[A+0],S),p(e[A+1],M),p(e[A+2],R),l(S,M,R,v)}function l(v,S,M,R){let A=R+1,_=[];for(let T=0;T<=A;T++){_[T]=[];let P=v.clone().lerp(M,T/A),C=S.clone().lerp(M,T/A),z=A-T;for(let H=0;H<=z;H++)H===0&&T===A?_[T][H]=P:_[T][H]=P.clone().lerp(C,H/z)}for(let T=0;T<A;T++)for(let P=0;P<2*(A-T)-1;P++){let C=Math.floor(P/2);P%2===0?(f(_[T][C+1]),f(_[T+1][C]),f(_[T][C])):(f(_[T][C+1]),f(_[T+1][C+1]),f(_[T+1][C]))}}function c(v){let S=new I;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(v),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let v=new I;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let M=m(v)/2/Math.PI+.5,R=g(v)/Math.PI+.5;a.push(M,1-R)}d(),u()}function u(){for(let v=0;v<a.length;v+=6){let S=a[v+0],M=a[v+2],R=a[v+4],A=Math.max(S,M,R),_=Math.min(S,M,R);A>.9&&_<.1&&(S<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function p(v,S){let M=v*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function d(){let v=new I,S=new I,M=new I,R=new I,A=new Tt,_=new Tt,T=new Tt;for(let P=0,C=0;P<r.length;P+=9,C+=6){v.set(r[P+0],r[P+1],r[P+2]),S.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),A.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),T.set(a[C+4],a[C+5]),R.copy(v).add(S).add(M).divideScalar(3);let z=m(R);x(A,C+0,v,z),x(_,C+2,S,z),x(T,C+4,M,z)}}function x(v,S,M,R){R<0&&v.x===1&&(a[S]=v.x-1),M.x===0&&M.z===0&&(a[S]=R/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},$o=class s extends Ss{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},dh=new I,ph=new I,Yf=new I,mh=new ks,Qo=class extends Se{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(_r*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,p=[];for(let d=0;d<l;d+=3){a?(c[0]=a.getX(d),c[1]=a.getX(d+1),c[2]=a.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:x,b:m,c:g}=mh;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),mh.getNormal(Yf),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let S=(v+1)%3,M=u[v],R=u[S],A=mh[h[v]],_=mh[h[S]],T=`${M}_${R}`,P=`${R}_${M}`,C=f.get(P);C?(Yf.dot(C.normal)<=r&&(p.push(A.x,A.y,A.z),p.push(_.x,_.y,_.z)),f.set(P,null)):f.has(T)||f.set(T,{index0:c[v],index1:c[S],normal:Yf.clone()})}}for(let d of f.values())if(d){let{index0:x,index1:m}=d;dh.fromBufferAttribute(o,x),ph.fromBufferAttribute(o,m),p.push(dh.x,dh.y,dh.z),p.push(ph.x,ph.y,ph.z)}this.setAttribute("position",new ne(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,p=(a-h)/f;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Tt:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,i=[],r=[],a=[],o=new I,l=new Re;for(let p=0;p<=t;p++){let d=p/t;i[p]=this.getTangentAt(d,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(Ee(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,d))}a[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(Ee(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(i[d],p*d)),a[d].crossVectors(i[d],r[d])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ir=class extends hi{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Tt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},tl=class extends Ir{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ap(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,i(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Mm=new I,Sm=new I,Zf=new ap,Jf=new ap,jf=new ap,Hi=class extends hi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Sm.subVectors(i[0],i[1]).add(i[0]),c=Sm);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Mm.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Mm),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),d<1e-4&&(d=x),m<1e-4&&(m=x),Zf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,d,x,m),Jf.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,d,x,m),jf.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,d,x,m)}else this.curveType==="catmullrom"&&(Zf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Jf.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),jf.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Zf.calc(l),Jf.calc(l),jf.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bm(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function e_(s,t){let e=1-s;return e*e*t}function n_(s,t){return 2*(1-s)*s*t}function i_(s,t){return s*s*t}function Po(s,t,e,n){return e_(s,t)+n_(s,e)+i_(s,n)}function s_(s,t){let e=1-s;return e*e*e*t}function r_(s,t){let e=1-s;return 3*e*e*s*t}function a_(s,t){return 3*(1-s)*s*s*t}function o_(s,t){return s*s*s*t}function Lo(s,t,e,n,i){return s_(s,t)+r_(s,e)+a_(s,n)+o_(s,i)}var Na=class extends hi{constructor(t=new Tt,e=new Tt,n=new Tt,i=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Tt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lo(t,i.x,r.x,a.x,o.x),Lo(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},el=class extends hi{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lo(t,i.x,r.x,a.x,o.x),Lo(t,i.y,r.y,a.y,o.y),Lo(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ua=class extends hi{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends hi{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends hi{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Po(t,i.x,r.x,a.x),Po(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends hi{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Po(t,i.x,r.x,a.x),Po(t,i.y,r.y,a.y),Po(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(bm(o,l.x,c.x,h.x,u.x),bm(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Tt().fromArray(i))}return this}},qh=Object.freeze({__proto__:null,ArcCurve:tl,CatmullRomCurve3:Hi,CubicBezierCurve:Na,CubicBezierCurve3:el,EllipseCurve:Ir,LineCurve:Ua,LineCurve3:nl,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:za,SplineCurve:Oa}),il=class extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new qh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Zs=class extends il{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ua(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Fa(this.currentPoint.clone(),new Tt(t,e),new Tt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Na(this.currentPoint.clone(),new Tt(t,e),new Tt(n,i),new Tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Oa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Ir(t,e,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ti=class extends Zs{constructor(t){super(t),this.uuid=Ci(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Zs().fromJSON(i))}return this}};function l_(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=K0(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=d_(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let f=e;f<i;f+=e){let p=s[f],d=s[f+1];p<o&&(o=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return sl(r,a,e,o,l,c,0),a}function K0(s,t,e,n,i){let r;if(i===w_(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=wm(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=wm(a/n|0,s[a],s[a+1],r);return r&&Ba(r,r.next)&&(al(r),r=r.next),r}function Pr(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ba(e,e.next)||fn(e.prev,e,e.next)===0)){if(al(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function sl(s,t,e,n,i,r,a){if(!s)return;!a&&r&&__(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?h_(s,n,i,r):c_(s)){t.push(l.i,s.i,c.i),al(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=u_(Pr(s),t),sl(s,t,e,n,i,r,2)):a===2&&f_(s,t,e,n,i,r):sl(Pr(s),t,e,n,i,r,1);break}}}function c_(s){let t=s.prev,e=s,n=s.next;if(fn(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),f=Math.max(i,r,a),p=Math.max(o,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&Eo(i,o,r,l,a,c,d.x,d.y)&&fn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function h_(s,t,e,n){let i=s.prev,r=s,a=s.next;if(fn(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,f=a.y,p=Math.min(o,l,c),d=Math.min(h,u,f),x=Math.max(o,l,c),m=Math.max(h,u,f),g=ad(p,d,t,e,n),v=ad(x,m,t,e,n),S=s.prevZ,M=s.nextZ;for(;S&&S.z>=g&&M&&M.z<=v;){if(S.x>=p&&S.x<=x&&S.y>=d&&S.y<=m&&S!==i&&S!==a&&Eo(o,h,l,u,c,f,S.x,S.y)&&fn(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=p&&M.x<=x&&M.y>=d&&M.y<=m&&M!==i&&M!==a&&Eo(o,h,l,u,c,f,M.x,M.y)&&fn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=g;){if(S.x>=p&&S.x<=x&&S.y>=d&&S.y<=m&&S!==i&&S!==a&&Eo(o,h,l,u,c,f,S.x,S.y)&&fn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=x&&M.y>=d&&M.y<=m&&M!==i&&M!==a&&Eo(o,h,l,u,c,f,M.x,M.y)&&fn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function u_(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Ba(n,i)&&Q0(n,e,e.next,i)&&rl(n,i)&&rl(i,n)&&(t.push(n.i,e.i,i.i),al(e),al(e.next),e=s=i),e=e.next}while(e!==s);return Pr(e)}function f_(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&M_(a,o)){let l=tg(a,o);a=Pr(a,a.next),l=Pr(l,l.next),sl(a,t,e,n,i,r,0),sl(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function d_(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=K0(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(y_(c))}i.sort(p_);for(let r=0;r<i.length;r++)e=m_(i[r],e);return e}function p_(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function m_(s,t){let e=g_(s,t);if(!e)return t;let n=tg(e,s);return Pr(n,n.next),Pr(e,e.next)}function g_(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Ba(s,e))return e;do{if(Ba(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&$0(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);rl(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&x_(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function x_(s,t){return fn(s.prev,s,t.prev)<0&&fn(t.next,s,s.next)<0}function __(s,t,e,n){let i=s;do i.z===0&&(i.z=ad(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,v_(i)}function v_(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function ad(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function y_(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function $0(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Eo(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&$0(s,t,e,n,i,r,a,o)}function M_(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!S_(s,t)&&(rl(s,t)&&rl(t,s)&&b_(s,t)&&(fn(s.prev,s,t.prev)||fn(s,t.prev,t))||Ba(s,t)&&fn(s.prev,s,s.next)>0&&fn(t.prev,t,t.next)>0)}function fn(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ba(s,t){return s.x===t.x&&s.y===t.y}function Q0(s,t,e,n){let i=xh(fn(s,t,e)),r=xh(fn(s,t,n)),a=xh(fn(e,n,s)),o=xh(fn(e,n,t));return!!(i!==r&&a!==o||i===0&&gh(s,e,t)||r===0&&gh(s,n,t)||a===0&&gh(e,s,n)||o===0&&gh(e,t,n))}function gh(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function xh(s){return s>0?1:s<0?-1:0}function S_(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Q0(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function rl(s,t){return fn(s.prev,s,s.next)<0?fn(s,t,s.next)>=0&&fn(s,s.prev,t)>=0:fn(s,t,s.prev)<0||fn(s,s.next,t)<0}function b_(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function tg(s,t){let e=od(s.i,s.x,s.y),n=od(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function wm(s,t,e,n){let i=od(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function al(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function od(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function w_(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var ld=class{static triangulate(t,e,n=2){return l_(t,e,n)}},wi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Tm(t),Am(n,t);let a=t.length;e.forEach(Tm);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Am(n,e[l]);let o=ld.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Tm(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Am(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var bs=class s extends Se{constructor(t=new Ti([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ne(i,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:T_,S,M=!1,R,A,_,T;if(g){S=g.getSpacedPoints(h),M=!0,f=!1;let Mt=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(h,Mt),A=new I,_=new I,T=new I}f||(m=0,p=0,d=0,x=0);let P=o.extractPoints(c),C=P.shape,z=P.holes;!wi.isClockWise(C)&&(C=C.reverse());for(let Mt=0,Ht=z.length;Mt<Ht;Mt++){let Ut=z[Mt];wi.isClockWise(Ut)&&(z[Mt]=Ut.reverse())}function k(Mt){let Ut=10000000000000001e-36,O=Mt[0];for(let b=1;b<=Mt.length;b++){let N=b%Mt.length,B=Mt[N],Z=B.x-O.x,nt=B.y-O.y,K=Z*Z+nt*nt,D=Math.max(Math.abs(B.x),Math.abs(B.y),Math.abs(O.x),Math.abs(O.y)),At=Ut*D*D;if(K<=At){Mt.splice(N,1),b--;continue}O=B}}k(C),z.forEach(k);let Q=z.length,rt=C;for(let Mt=0;Mt<Q;Mt++){let Ht=z[Mt];C=C.concat(Ht)}function ht(Mt,Ht,Ut){return Ht||ge("ExtrudeGeometry: vec does not exist"),Mt.clone().addScaledVector(Ht,Ut)}let st=C.length;function _t(Mt,Ht,Ut){let O,b,N,B=Mt.x-Ht.x,Z=Mt.y-Ht.y,nt=Ut.x-Mt.x,K=Ut.y-Mt.y,D=B*B+Z*Z,At=B*K-Z*nt;if(Math.abs(At)>Number.EPSILON){let ft=Math.sqrt(D),mt=Math.sqrt(nt*nt+K*K),X=Ht.x-Z/ft,Y=Ht.y+B/ft,$=Ut.x-K/mt,W=Ut.y+nt/mt,w=(($-X)*K-(W-Y)*nt)/(B*K-Z*nt);O=X+B*w-Mt.x,b=Y+Z*w-Mt.y;let y=O*O+b*b;if(y<=2)return new Tt(O,b);N=Math.sqrt(y/2)}else{let ft=!1;B>Number.EPSILON?nt>Number.EPSILON&&(ft=!0):B<-Number.EPSILON?nt<-Number.EPSILON&&(ft=!0):Math.sign(Z)===Math.sign(K)&&(ft=!0),ft?(O=-Z,b=B,N=Math.sqrt(D)):(O=B,b=Z,N=Math.sqrt(D/2))}return new Tt(O/N,b/N)}let pt=[];for(let Mt=0,Ht=rt.length,Ut=Ht-1,O=Mt+1;Mt<Ht;Mt++,Ut++,O++)Ut===Ht&&(Ut=0),O===Ht&&(O=0),pt[Mt]=_t(rt[Mt],rt[Ut],rt[O]);let bt=[],Ft,se=pt.concat();for(let Mt=0,Ht=Q;Mt<Ht;Mt++){let Ut=z[Mt];Ft=[];for(let O=0,b=Ut.length,N=b-1,B=O+1;O<b;O++,N++,B++)N===b&&(N=0),B===b&&(B=0),Ft[O]=_t(Ut[O],Ut[N],Ut[B]);bt.push(Ft),se=se.concat(Ft)}let ve;if(m===0)ve=wi.triangulateShape(rt,z);else{let Mt=[],Ht=[];for(let Ut=0;Ut<m;Ut++){let O=Ut/m,b=p*Math.cos(O*Math.PI/2),N=d*Math.sin(O*Math.PI/2)+x;for(let B=0,Z=rt.length;B<Z;B++){let nt=ht(rt[B],pt[B],N);ce(nt.x,nt.y,-b),O===0&&Mt.push(nt)}for(let B=0,Z=Q;B<Z;B++){let nt=z[B];Ft=bt[B];let K=[];for(let D=0,At=nt.length;D<At;D++){let ft=ht(nt[D],Ft[D],N);ce(ft.x,ft.y,-b),O===0&&K.push(ft)}O===0&&Ht.push(K)}}ve=wi.triangulateShape(Mt,Ht)}let U=ve.length,Ot=d+x;for(let Mt=0;Mt<st;Mt++){let Ht=f?ht(C[Mt],se[Mt],Ot):C[Mt];M?(_.copy(R.normals[0]).multiplyScalar(Ht.x),A.copy(R.binormals[0]).multiplyScalar(Ht.y),T.copy(S[0]).add(_).add(A),ce(T.x,T.y,T.z)):ce(Ht.x,Ht.y,0)}for(let Mt=1;Mt<=h;Mt++)for(let Ht=0;Ht<st;Ht++){let Ut=f?ht(C[Ht],se[Ht],Ot):C[Ht];M?(_.copy(R.normals[Mt]).multiplyScalar(Ut.x),A.copy(R.binormals[Mt]).multiplyScalar(Ut.y),T.copy(S[Mt]).add(_).add(A),ce(T.x,T.y,T.z)):ce(Ut.x,Ut.y,u/h*Mt)}for(let Mt=m-1;Mt>=0;Mt--){let Ht=Mt/m,Ut=p*Math.cos(Ht*Math.PI/2),O=d*Math.sin(Ht*Math.PI/2)+x;for(let b=0,N=rt.length;b<N;b++){let B=ht(rt[b],pt[b],O);ce(B.x,B.y,u+Ut)}for(let b=0,N=z.length;b<N;b++){let B=z[b];Ft=bt[b];for(let Z=0,nt=B.length;Z<nt;Z++){let K=ht(B[Z],Ft[Z],O);M?ce(K.x,K.y+S[h-1].y,S[h-1].x+Ut):ce(K.x,K.y,u+Ut)}}}re(),oe();function re(){let Mt=i.length/3;if(f){let Ht=0,Ut=st*Ht;for(let O=0;O<U;O++){let b=ve[O];tt(b[2]+Ut,b[1]+Ut,b[0]+Ut)}Ht=h+m*2,Ut=st*Ht;for(let O=0;O<U;O++){let b=ve[O];tt(b[0]+Ut,b[1]+Ut,b[2]+Ut)}}else{for(let Ht=0;Ht<U;Ht++){let Ut=ve[Ht];tt(Ut[2],Ut[1],Ut[0])}for(let Ht=0;Ht<U;Ht++){let Ut=ve[Ht];tt(Ut[0]+st*h,Ut[1]+st*h,Ut[2]+st*h)}}n.addGroup(Mt,i.length/3-Mt,0)}function oe(){let Mt=i.length/3,Ht=0;Bt(rt,Ht),Ht+=rt.length;for(let Ut=0,O=z.length;Ut<O;Ut++){let b=z[Ut];Bt(b,Ht),Ht+=b.length}n.addGroup(Mt,i.length/3-Mt,1)}function Bt(Mt,Ht){let Ut=Mt.length;for(;--Ut>=0;){let O=Ut,b=Ut-1;b<0&&(b=Mt.length-1);for(let N=0,B=h+m*2;N<B;N++){let Z=st*N,nt=st*(N+1),K=Ht+O+Z,D=Ht+b+Z,At=Ht+b+nt,ft=Ht+O+nt;Kt(K,D,At,ft)}}}function ce(Mt,Ht,Ut){l.push(Mt),l.push(Ht),l.push(Ut)}function tt(Mt,Ht,Ut){Xt(Mt),Xt(Ht),Xt(Ut);let O=i.length/3,b=v.generateTopUV(n,i,O-3,O-2,O-1);Ue(b[0]),Ue(b[1]),Ue(b[2])}function Kt(Mt,Ht,Ut,O){Xt(Mt),Xt(Ht),Xt(O),Xt(Ht),Xt(Ut),Xt(O);let b=i.length/3,N=v.generateSideWallUV(n,i,b-6,b-3,b-2,b-1);Ue(N[0]),Ue(N[1]),Ue(N[3]),Ue(N[1]),Ue(N[2]),Ue(N[3])}function Xt(Mt){i.push(l[Mt*3+0]),i.push(l[Mt*3+1]),i.push(l[Mt*3+2])}function Ue(Mt){r.push(Mt.x),r.push(Mt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return A_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new qh[i.type]().fromJSON(i)),new s(n,t.options)}},T_={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Tt(r,a),new Tt(o,l),new Tt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],p=t[i*3+1],d=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Tt(a,1-l),new Tt(c,1-u),new Tt(f,1-d),new Tt(x,1-g)]:[new Tt(o,1-l),new Tt(h,1-u),new Tt(p,1-d),new Tt(m,1-g)]}};function A_(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Lr=class s extends Ss{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ol=class s extends Se{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ee(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new I,f=new Tt,p=new I,d=new I,x=new I,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,p.x=g*1,p.y=-m,p.z=g*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(d)}for(let v=0;v<=e;v++){let S=n+v*h*i,M=Math.sin(S),R=Math.cos(S);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*M,u.y=t[A].y,u.z=t[A].x*R,a.push(u.x,u.y,u.z),f.x=v/e,f.y=A/(t.length-1),o.push(f.x,f.y);let _=l[3*A+0]*M,T=l[3*A+1],P=l[3*A+0]*R;c.push(_,T,P)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){let M=S+v*t.length,R=M,A=M+t.length,_=M+t.length+1,T=M+1;r.push(R,A,T),r.push(_,T,A)}this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("uv",new ne(o,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Ga=class s extends Ss{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},vn=class s extends Se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,p=[],d=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*f-a;for(let S=0;S<c;S++){let M=S*u-r;d.push(M,-v,0),x.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let S=v+c*g,M=v+c*(g+1),R=v+1+c*(g+1),A=v+1+c*g;p.push(S,M,A),p.push(M,R,A)}this.setIndex(p),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ll=class s extends Se{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/i,p=new I,d=new Tt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/e+1)/2,d.y=(p.y/e+1)/2,h.push(d.x,d.y)}u+=f}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let v=g+m,S=v,M=v+n+1,R=v+n+2,A=v+1;o.push(S,M,A),o.push(M,R,A)}}this.setIndex(o),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},cl=class s extends Se{constructor(t=new Ti([new Tt(0,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ne(i,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(a,2));function c(h){let u=i.length/3,f=h.extractPoints(e),p=f.shape,d=f.holes;wi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let v=d[m];wi.isClockWise(v)===!0&&(d[m]=v.reverse())}let x=wi.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let v=d[m];p=p.concat(v)}for(let m=0,g=p.length;m<g;m++){let v=p[m];i.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){let v=x[m],S=v[0]+u,M=v[1]+u,R=v[2]+u;n.push(S,M,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return E_(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function E_(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Js=class s extends Se{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,f=new I,p=[],d=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],S=g/n,M=a+S*o,R=t*Math.cos(M),A=Math.sqrt(t*t-R*R),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let P=T/e,C=i+P*r;u.x=-A*Math.cos(C),u.y=R,u.z=A*Math.sin(C),d.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(P+_,1-S),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let S=h[g][v+1],M=h[g][v],R=h[g+1][v],A=h[g+1][v+1];(g!==0||a>0)&&p.push(S,M,A),(g!==n-1||l<Math.PI)&&p.push(M,R,A)}this.setIndex(p),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},hl=class s extends Ss{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Dr=class s extends Se{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],f=new I,p=new I,d=new I;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=i;g++){let v=g/i*r;p.x=(t+e*Math.cos(m))*Math.cos(v),p.y=(t+e*Math.cos(m))*Math.sin(v),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(g/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,v=(i+1)*(x-1)+m-1,S=(i+1)*(x-1)+m,M=(i+1)*x+m;l.push(g,v,M),l.push(v,S,M)}this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ul=class s extends Se{constructor(t=1,e=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new I,f=new I,p=new I,d=new I,x=new I,m=new I,g=new I;for(let S=0;S<=n;++S){let M=S/n*r*Math.PI*2;v(M,r,a,t,p),v(M+.01,r,a,t,d),m.subVectors(d,p),g.addVectors(d,p),x.crossVectors(m,g),g.crossVectors(x,m),x.normalize(),g.normalize();for(let R=0;R<=i;++R){let A=R/i*Math.PI*2,_=-e*Math.cos(A),T=e*Math.sin(A);u.x=p.x+(_*g.x+T*x.x),u.y=p.y+(_*g.y+T*x.y),u.z=p.z+(_*g.z+T*x.z),l.push(u.x,u.y,u.z),f.subVectors(u,p).normalize(),c.push(f.x,f.y,f.z),h.push(S/n),h.push(R/i)}}for(let S=1;S<=n;S++)for(let M=1;M<=i;M++){let R=(i+1)*(S-1)+(M-1),A=(i+1)*S+(M-1),_=(i+1)*S+M,T=(i+1)*(S-1)+M;o.push(R,A,T),o.push(A,_,T)}this.setIndex(o),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2));function v(S,M,R,A,_){let T=Math.cos(S),P=Math.sin(S),C=R/M*S,z=Math.cos(C);_.x=A*(2+z)*.5*T,_.y=A*(2+z)*P*.5,_.z=A*Math.sin(C)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},ws=class s extends Se{constructor(t=new za(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new Tt,h=new I,u=[],f=[],p=[],d=[];x(),this.setIndex(d),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(p,2));function x(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),v(),g()}function m(S){h=t.getPointAt(S/e,h);let M=a.normals[S],R=a.binormals[S];for(let A=0;A<=i;A++){let _=A/i*Math.PI*2,T=Math.sin(_),P=-Math.cos(_);l.x=P*M.x+T*R.x,l.y=P*M.y+T*R.y,l.z=P*M.z+T*R.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=e;S++)for(let M=1;M<=i;M++){let R=(i+1)*(S-1)+(M-1),A=(i+1)*S+(M-1),_=(i+1)*S+M,T=(i+1)*(S-1)+M;d.push(R,A,T),d.push(A,_,T)}}function v(){for(let S=0;S<=e;S++)for(let M=0;M<=i;M++)c.x=S/e,c.y=M/i,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new qh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},fl=class extends Se{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new I,r=new I;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,p=u.count;for(let d=f,x=Math.min(o.count,f+p);d<x;d+=3)for(let m=0;m<3;m++){let g=o.getX(d+m),v=o.getX(d+(m+1)%3);i.fromBufferAttribute(a,g),r.fromBufferAttribute(a,v),Em(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),Em(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new ne(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Em(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var Rm=Object.freeze({__proto__:null,BoxGeometry:Xs,CapsuleGeometry:Cr,CircleGeometry:Ko,ConeGeometry:Ys,CylinderGeometry:qs,DodecahedronGeometry:$o,EdgesGeometry:Qo,ExtrudeGeometry:bs,IcosahedronGeometry:Lr,LatheGeometry:ol,OctahedronGeometry:Ga,PlaneGeometry:vn,PolyhedronGeometry:Ss,RingGeometry:ll,ShapeGeometry:cl,SphereGeometry:Js,TetrahedronGeometry:hl,TorusGeometry:Dr,TorusKnotGeometry:ul,TubeGeometry:ws,WireframeGeometry:fl}),dl=class extends bn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Dt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Yr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Cm(i))i.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Cm(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Yn(s){let t={};for(let e=0;e<s.length;e++){let n=Yr(s[e]);for(let i in n)t[i]=n[i]}return t}function Cm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function R_(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function op(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xe.workingColorSpace}var lp={clone:Yr,merge:Yn},C_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends bn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C_,this.fragmentShader=I_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yr(t.uniforms),this.uniformsGroups=R_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Dt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Tt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new I().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ye().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ie().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Re().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ka=class extends yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Va=class extends bn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ls,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pl=class extends Va{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ee(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return On('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){On('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},ml=class extends bn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Dt(16777215),this.specular=new Dt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ls,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=$a,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Nr=class extends bn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Dt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ls,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gl=class extends bn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ls,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},xl=class extends bn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ls,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=$a,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ha=class extends bn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wa=class extends bn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},_l=class extends bn{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Dt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ls,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}},vl=class extends zn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function zi(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function va(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function eg(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function cd(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let l=0;l!==t;++l)i[a++]=s[o+l]}return i}function ng(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}function P_(s,t,e,n,i=30){let r=s.clone();r.name=t;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],f=[];for(let p=0;p<c.times.length;++p){let d=c.times[p]*i;if(!(d<e||d>=n)){u.push(c.times[p]);for(let x=0;x<h;++x)f.push(c.values[p*h+x])}}u.length!==0&&(c.times=zi(u,c.times.constructor),c.values=zi(f,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function L_(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let a=0;a<i;++a){let o=e.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,p=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=p/3);let d=o.times.length-1,x;if(r<=o.times[0]){let g=h,v=u-h;x=o.values.slice(g,v)}else if(r>=o.times[d]){let g=d*u+h,v=g+u-h;x=o.values.slice(g,v)}else{let g=o.createInterpolant();g.evaluate(r),x=g.resultBuffer.slice()}l==="quaternion"&&new _n().fromArray(x).normalize().conjugate().toArray(x);let m=c.times.length;for(let g=0;g<m;++g)if(l==="quaternion")for(let v=0;v<p;v+=4){let S=g*p+v;_n.multiplyQuaternionsFlat(c.values,S,x,0,c.values,S)}else{let v=g*p+f,S=p-f*2;for(let M=0;M<S;++M)c.values[v+M]-=x[M]}}return s.blendMode=ef,s}var Yh=class{static convertArray(t,e){return zi(t,e)}static isTypedArray(t){return H0(t)}static hasTangents(t){return va(t)}static getKeyframeOrder(t){return eg(t)}static sortedArray(t,e,n){return cd(t,e,n)}static flattenJSON(t,e,n,i){ng(t,e,n,i)}static subclip(t,e,n,i,r=30){return P_(t,e,n,i,r)}static makeClipAdditive(t,e=0,n=t,i=30){return L_(t,e,n,i)}},Ts=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yl=class extends Ts{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zs,endingEnd:zs}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Os:r=t,o=2*e-n;break;case wa:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Os:a=t,l=2*n-e;break;case wa:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-e)/(i-e),x=d*d,m=x*d,g=-f*m+2*f*x-f*d,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*d+1,S=(-1-p)*m+(1.5+p)*x+.5*d,M=p*m-p*x;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+v*a[c+R]+S*a[l+R]+M*a[u+R];return r}},Xa=class extends Ts{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Ml=class extends Ts{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Sl=class extends Ts{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-e)/(i-e),x=1-d;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*d;return r}let f=o*2,p=t-1;for(let d=0;d!==o;++d){let x=a[c+d],m=a[l+d],g=p*f+d*2,v=u[g],S=u[g+1],M=t*f+d*2,R=h[M],A=h[M+1],_=N_(n,e,v,R,i);r[d]=ig(_,x,S,A,m)}return r}};function ig(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function D_(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function N_(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=ig(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=D_(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ti=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zi(e,this.TimeBufferType),this.values=zi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zi(t.times,Array),values:zi(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),va(t.settings)&&(n.settings={inTangents:zi(t.settings.inTangents,Array),outTangents:zi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Sl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ba:e=this.InterpolantFactoryMethodDiscrete;break;case Go:e=this.InterpolantFactoryMethodLinear;break;case Ro:e=this.InterpolantFactoryMethodSmooth;break;case Ch:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ae("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ba;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return Ro;case this.InterpolantFactoryMethodBezier:return Ch}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;va(this.settings)&&(Im(this.settings.inTangents,t),Im(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;va(this.settings)&&(Pm(this.settings.inTangents,t),Pm(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ge("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ge("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ge("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ge("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&H0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){ge("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ro,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,f=u-n,p=u+n;for(let d=0;d!==n;++d){let x=e[u+d];if(x!==e[f+d]||x!==e[p+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,va(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Im(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Pm(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Go;var ss=class extends ti{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=ba;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}};qa.prototype.ValueTypeName="color";var Ur=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}};Ur.prototype.ValueTypeName="number";var bl=class extends Ts{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)_n.slerpFlat(r,0,a,c-o,a,c,l);return r}},Fr=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends ti{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=ba;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}};Ya.prototype.ValueTypeName="vector";var js=class{constructor(t="",e=-1,n=[],i=Sc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Ci(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(F_(n[a]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(ti.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=eg(l);l=cd(l,1,h),c=cd(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ur(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function U_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ur;case"vector":case"vector2":case"vector3":case"vector4":return Ya;case"color":return qa;case"quaternion":return Fr;case"bool":case"boolean":return ss;case"string":return rs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function F_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=U_(s.type);if(s.times===void 0){let n=[],i=[];ng(s.keys,n,i,"value"),s.times=n,s.values=i}let e;return t.parse!==void 0?e=t.parse(s):e=new t(s.name,s.times,s.values,s.interpolation),va(s.settings)&&(e.settings={inTangents:zi(s.settings.inTangents,Float32Array),outTangents:zi(s.settings.outTangents,Float32Array)}),e}var Oi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Lm(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Lm(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Lm(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Za=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cp=new Za,Bn=class{constructor(t){this.manager=t!==void 0?t:cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Bn.DEFAULT_MATERIAL_NAME="__DEFAULT";var xs={},hd=class extends Error{constructor(t,e){super(t),this.response=e}},Ai=class extends Bn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Oi.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(xs[t]!==void 0){xs[t].push({onLoad:e,onProgress:n,onError:i});return}xs[t]=[],xs[t].push({onLoad:e,onProgress:n,onError:i});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ae("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=xs[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,d=p!==0,x=0,m=new ReadableStream({start(g){v();function v(){u.read().then(({done:S,value:M})=>{if(S)g.close();else{x+=M.byteLength;let R=new ProgressEvent("progress",{lengthComputable:d,loaded:x,total:p});for(let A=0,_=h.length;A<_;A++){let T=h[A];T.onProgress&&T.onProgress(R)}g.enqueue(M),v()}},S=>{g.error(S)})}}});return new Response(m)}else throw new hd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(d=>p.decode(d))}}}).then(c=>{Oi.add(`file:${t}`,c);let h=xs[t];delete xs[t];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=xs[t];if(h===void 0)throw this.manager.itemError(t),c;delete xs[t];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Zh=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new Ai(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):ge(l),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=js.parse(t[n]);e.push(i)}return e}},Jh=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=[],o=new Rr,l=new Ai(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(t[u],function(f){let p=r.parse(f,!0);a[u]={width:p.width,height:p.height,format:p.format,mipmaps:p.mipmaps},c+=1,c===6&&(p.mipmapCount===1&&(o.minFilter=qe),o.image=a,o.format=p.format,o.needsUpdate=!0,e&&e(o))},n,i)}if(Array.isArray(t))for(let u=0,f=t.length;u<f;++u)h(u);else l.load(t,function(u){let f=r.parse(u,!0);if(f.isCubemap){let p=f.mipmaps.length/f.mipmapCount;for(let d=0;d<p;d++){a[d]={mipmaps:[]};for(let x=0;x<f.mipmapCount;x++)a[d].mipmaps.push(f.mipmaps[d*f.mipmapCount+x]),a[d].format=f.format,a[d].width=f.width,a[d].height=f.height}o.image=a}else o.image.width=f.width,o.image.height=f.height,o.mipmaps=f.mipmaps;f.mipmapCount===1&&(o.minFilter=qe),o.format=f.format,o.needsUpdate=!0,e&&e(o)},n,i);return o}},da=new WeakMap,Ks=class extends Bn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Oi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=da.get(a);u===void 0&&(u=[],da.set(a,u)),u.push({onLoad:e,onError:i})}return a}let o=Ea("img");function l(){h(),e&&e(this);let u=da.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}da.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),Oi.remove(`image:${t}`);let f=da.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(u)}da.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Oi.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},jh=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=new Ws;r.colorSpace=ln;let a=new Ks(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(t[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}},Kh=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new In,o=new Ai(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):ge(h);return}r._applyTexData(a,c),e&&e(a,c)},n,i),a}createDataTexture(t){let e=new In;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:$n,t.wrapT=e.wrapT!==void 0?e.wrapT:$n,t.magFilter=e.magFilter!==void 0?e.magFilter:qe,t.minFilter=e.minFilter!==void 0?e.minFilter:qe,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=os),e.mipmapCount===1&&(t.minFilter=qe),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},$h=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=new mn,a=new Ks(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Wi=class extends nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Xi=class extends Wi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Kf=new Re,Dm=new I,Nm=new I,zr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Dm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dm),Nm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Kf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Kf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Bs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Kf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_h=new I,vh=new _n,ts=new I,Or=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_h,vh,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_h,vh,ts.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(_h,vh,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_h,vh,ts.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Us=new I,Um=new Tt,Fm=new Tt,cn=class extends Or{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Us.x,Us.y).multiplyScalar(-t/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Us.x,Us.y).multiplyScalar(-t/Us.z)}getViewSize(t,e){return this.getViewBounds(t,Um,Fm),e.subVectors(Fm,Um)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_r*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ud=class extends zr{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=yr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},wl=class extends Wi{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ud}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},fd=class extends zr{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},Tl=class extends Wi{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new fd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Br=class extends Or{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dd=class extends zr{constructor(){super(new Br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qi=class extends Wi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new dd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Al=class extends Wi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},El=class extends Wi{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t,e){return super.copy(t,e),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},Ja=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new I)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*i),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*n),e.addScaledVector(a[4],1.092548*(n*i)),e.addScaledVector(a[5],1.092548*(i*r)),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],1.092548*(n*r)),e.addScaledVector(a[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],2*.511664*i),e.addScaledVector(a[2],2*.511664*r),e.addScaledVector(a[3],2*.511664*n),e.addScaledVector(a[4],2*.429043*n*i),e.addScaledVector(a[5],2*.429043*i*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],2*.429043*n*r),e.addScaledVector(a[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},Rl=class extends Wi{constructor(t=new Ja,e=1){super(void 0,e),On('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=t}copy(t,e){return super.copy(t,e),this.sh.copy(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},zm={},Cl=class s extends Bn{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,a=new Ai(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):ge(l),r.manager.itemError(t)}},n,i)}parse(t){let e=this.createMaterialFromType(t.type);return e.fromJSON(t,this.textures),e}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let n={ShadowMaterial:dl,SpriteMaterial:Hs,RawShaderMaterial:ka,ShaderMaterial:yn,PointsMaterial:ns,MeshPhysicalMaterial:pl,MeshStandardMaterial:Va,MeshPhongMaterial:ml,MeshToonMaterial:Nr,MeshNormalMaterial:gl,MeshLambertMaterial:xl,MeshDepthMaterial:Ha,MeshDistanceMaterial:Wa,MeshBasicMaterial:wn,MeshMatcapMaterial:_l,LineDashedMaterial:vl,LineBasicMaterial:zn,Material:bn,...zm}[t],i;return n===void 0?(On(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),i=new bn):i=new n,i}static registerMaterial(t,e){zm[t]=e}},ja=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Gr=class extends Se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Il=class extends Vs{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Pl=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new Ai(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):ge(l),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(p,d){if(e[d]!==void 0)return e[d];let m=p.interleavedBuffers[d],g=r(p,m.buffer),v=_a(m.type,g),S;return m.isInstancedInterleavedBuffer?S=new Il(v,m.stride,m.meshPerAttribute):S=new Vs(v,m.stride),S.uuid=m.uuid,m.usage!==void 0&&S.setUsage(m.usage),e[d]=S,S}function r(p,d){if(n[d]!==void 0)return n[d];let m=p.arrayBuffers[d],g=new Uint32Array(m).buffer;return n[d]=g,g}let a=t.isInstancedBufferGeometry?new Gr:new Se;t.isInstancedBufferGeometry&&typeof t.instanceCount=="number"&&(a.instanceCount=t.instanceCount);let o=t.data.index;if(o!==void 0){let p=_a(o.type,o.array);a.setIndex(new Ce(p,1))}let l=t.data.attributes;for(let p in l){let d=l[p],x;if(d.isInterleavedBufferAttribute){let m=i(t.data,d.data);x=new ys(m,d.itemSize,d.offset,d.normalized)}else{let m=_a(d.type,d.array);d.isInstancedBufferAttribute?x=new gi(m,d.itemSize,d.normalized,d.meshPerAttribute):x=new Ce(m,d.itemSize,d.normalized)}d.name!==void 0&&(x.name=d.name),d.usage!==void 0&&x.setUsage(d.usage),d.gpuType!==void 0&&(x.gpuType=d.gpuType),a.setAttribute(p,x)}let c=t.data.morphAttributes;if(c)for(let p in c){let d=c[p],x=[];for(let m=0,g=d.length;m<g;m++){let v=d[m],S;if(v.isInterleavedBufferAttribute){let M=i(t.data,v.data);S=new ys(M,v.itemSize,v.offset,v.normalized)}else{let M=_a(v.type,v.array);S=new Ce(M,v.itemSize,v.normalized)}v.name!==void 0&&(S.name=v.name),v.usage!==void 0&&S.setUsage(v.usage),v.gpuType!==void 0&&(S.gpuType=v.gpuType),x.push(S)}a.morphAttributes[p]=x}t.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let u=t.data.groups||t.data.drawcalls||t.data.offsets;if(u!==void 0)for(let p=0,d=u.length;p!==d;++p){let x=u[p],m=x.count===null?1/0:x.count;a.addGroup(x.start,m,x.materialIndex)}let f=t.data.boundingSphere;return f!==void 0&&(a.boundingSphere=new Sn().fromJSON(f)),t.name&&(a.name=t.name),t.userData&&(a.userData=t.userData),a}},$f={},Qh=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=this.path===""?ja.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;let o=new Ai(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),ge("ObjectLoader: Can't parse "+t+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),ge("ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?ja.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new Ai(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(t,e),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+t+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(o)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),a=this.parseImages(t.images,function(){e!==void 0&&e(c)}),o=this.parseTextures(t.textures,a),l=this.parseMaterials(t.materials,o),c=this.parseObject(t.object,r,l,o,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let u=!1;for(let f in a)if(a[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,i,o,a,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(t,e){$f[t]=e}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new Ti().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=new qo().fromJSON(t[r],i);n[o.uuid]=o}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new Pl;for(let r=0,a=t.length;r<a;r++){let o,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in Rm?o=Rm[l.type].fromJSON(l,e):l.type in $f?o=$f[l.type].fromJSON(l,e):ae(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new Cl;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){let l=t[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=js.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:_a(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new Za(e);r=new Ks(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let u=t[c],f=u.url;if(Array.isArray(f)){let p=[];for(let d=0,x=f.length;d<x;d++){let m=f[d],g=o(m);g!==null&&(g instanceof HTMLImageElement?p.push(g):p.push(new In(g.data,g.width,g.height)))}i[u.uuid]=new mi(p)}else{let p=o(u.url);i[u.uuid]=new mi(p)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:_a(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){i=new Ks(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){let l=t[a],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u],d=await r(p);d!==null&&(d instanceof HTMLImageElement?h.push(d):h.push(new In(d.data,d.width,d.height)))}n[l.uuid]=new mi(h)}else{let h=await r(l.url);n[l.uuid]=new mi(h)}}}return n}parseTextures(t,e){function n(r,a){return typeof r=="number"?r:(ae("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=t[r];o.image===void 0&&ae('ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&ae("ObjectLoader: Undefined image",o.image);let l=e[o.image],c=l.data,h;Array.isArray(c)?(h=new Ws,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new In:h=new mn,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,z_)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],Om),h.wrapT=n(o.wrap[1],Om)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,Bm)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,Bm)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(t,e,n,i,r){let a;function o(f){return e[f]===void 0&&ae("ObjectLoader: Undefined geometry",f),e[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){let p=[];for(let d=0,x=f.length;d<x;d++){let m=f[d];n[m]===void 0&&ae("ObjectLoader: Undefined material",m),p.push(n[m])}return p}return n[f]===void 0&&ae("ObjectLoader: Undefined material",f),n[f]}}function c(f){return i[f]===void 0&&ae("ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(t.type){case"Scene":a=new Gi,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new Dt(t.background):a.background=c(t.background)),t.environment!==void 0&&(a.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new Ho(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new Vo(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(a.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&a.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":a=new cn(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new Br(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new Al(t.color,t.intensity);break;case"DirectionalLight":a=new qi(t.color,t.intensity),a.target=t.target||"";break;case"PointLight":a=new Tl(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new El(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new wl(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),a.target=t.target||"",t.map!==void 0&&(a.map=c(t.map));break;case"HemisphereLight":a=new Xi(t.color,t.groundColor,t.intensity);break;case"LightProbe":let f=new Ja().fromArray(t.sh);a=new Rl(f,t.intensity);break;case"SkinnedMesh":h=o(t.geometry),u=l(t.material),a=new Xo(h,u),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":h=o(t.geometry),u=l(t.material),a=new Ae(h,u);break;case"InstancedMesh":h=o(t.geometry),u=l(t.material);let p=t.count,d=t.instanceMatrix,x=t.instanceColor;a=new Yo(h,u,p),a.instanceMatrix=new gi(new Float32Array(d.array),16),x!==void 0&&(a.instanceColor=new gi(new Float32Array(x.array),x.itemSize)),t.morphTexture!==void 0&&(a.morphTexture=c(t.morphTexture.uuid));break;case"BatchedMesh":h=o(t.geometry),u=l(t.material),a=new Zo(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,u),a.geometry=h,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._geometryInfo=t.geometryInfo.map(m=>{let g=null,v=null;return m.boundingBox!==void 0&&(g=new Cn().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(v=new Sn().fromJSON(m.boundingSphere)),{...m,boundingBox:g,boundingSphere:v}}),a._instanceInfo=t.instanceInfo,a._availableInstanceIds=t.availableInstanceIds.slice().sort((m,g)=>m-g),a._availableGeometryIds=t.availableGeometryIds.slice().sort((m,g)=>m-g),a._nextIndexStart=t.nextIndexStart,a._nextVertexStart=t.nextVertexStart,a._geometryCount=t.geometryCount,a._maxInstanceCount=t.maxInstanceCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._matricesTexture=c(t.matricesTexture.uuid),a._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(a._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(a.boundingSphere=new Sn().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(a.boundingBox=new Cn().fromJSON(t.boundingBox));break;case"LOD":a=new Wo;break;case"Line":a=new ki(o(t.geometry),l(t.material));break;case"LineLoop":a=new Jo(o(t.geometry),l(t.material));break;case"LineSegments":a=new xi(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":a=new Vi(o(t.geometry),l(t.material));break;case"Sprite":a=new Er(l(t.material)),t.center!==void 0&&a.center.fromArray(t.center);break;case"Group":a=new en;break;case"Bone":a=new Ia;break;default:a=new nn}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.pivot!==void 0&&(a.pivot=new I().fromArray(t.pivot)),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate),t.up!==void 0&&a.up.fromArray(t.up),t.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),t.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=t.morphTargetInfluences.slice()),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(a.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=t.shadow.autoUpdate),t.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=t.shadow.blurSamples),t.shadow.focus!==void 0&&(a.shadow.focus=t.shadow.focus),t.shadow.aspect!==void 0&&(a.shadow.aspect=t.shadow.aspect),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.mapType!==void 0&&(a.shadow.mapType=t.shadow.mapType),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.static!==void 0&&(a.static=t.static),t.count!==void 0&&(a.count=t.count),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){let f=t.children;for(let p=0;p<f.length;p++)a.add(this.parseObject(f[p],e,n,i,r))}if(t.animations!==void 0){let f=t.animations;for(let p=0;p<f.length;p++){let d=f[p];a.animations.push(r[d])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate),t.transition!==void 0&&(a.transition=t.transition);let f=t.levels;for(let p=0;p<f.length;p++){let d=f[p],x=a.getObjectByProperty("uuid",d.object);x!==void 0&&a.addLevel(x,d.distance,d.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?ae("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new nn}})}},z_={UVMapping:Ol,CubeReflectionMapping:Ei,CubeRefractionMapping:as,EquirectangularReflectionMapping:Wr,EquirectangularRefractionMapping:Xr},Om={RepeatWrapping:Ma,ClampToEdgeWrapping:$n,MirroredRepeatWrapping:Sa},Bm={NearestFilter:sn,NearestMipmapNearestFilter:Qa,NearestMipmapLinearFilter:Bl,LinearFilter:qe,LinearMipmapNearestFilter:Zu,LinearMipmapLinearFilter:os},Qf=new WeakMap,tu=class extends Bn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ae("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ae("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Oi.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{Qf.has(a)===!0?(i&&i(Qf.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Oi.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Qf.set(l,c),Oi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Oi.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},yh,Ka=class{static getContext(){return yh===void 0&&(yh=new(window.AudioContext||window.webkitAudioContext)),yh}static setContext(t){yh=t}},eu=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new Ai(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){try{let c=l.slice(0),h=Ka.getContext(),u=t+"#decode";r.manager.itemStart(u),h.decodeAudioData(c,function(f){e(f),r.manager.itemEnd(u)}).catch(function(f){o(f),r.manager.itemEnd(u)})}catch(c){o(c)}},n,i);function o(l){i?i(l):ge(l),r.manager.itemError(t)}}},Gm=new Re,km=new Re,fr=new Re,nu=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new cn,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new cn,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,fr.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,a=e.near*Math.tan(_r*e.fov*.5)/e.zoom,o,l;km.elements[12]=-i,Gm.elements[12]=i,o=-a*e.aspect+r,l=a*e.aspect+r,fr.elements[0]=2*e.near/(l-o),fr.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(fr),o=-a*e.aspect-r,l=a*e.aspect-r,fr.elements[0]=2*e.near/(l-o),fr.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(fr)}this.cameraL.matrix.copy(t.matrixWorld).multiply(km),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(t.matrixWorld).multiply(Gm),this.cameraR.matrixWorldNeedsUpdate=!0}},pa=-90,ma=1,kr=class extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new cn(pa,ma,t,e);i.layers=this.layers,this.add(i);let r=new cn(pa,ma,t,e);r.layers=this.layers,this.add(r);let a=new cn(pa,ma,t,e);a.layers=this.layers,this.add(a);let o=new cn(pa,ma,t,e);o.layers=this.layers,this.add(o);let l=new cn(pa,ma,t,e);l.layers=this.layers,this.add(l);let c=new cn(pa,ma,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===oi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Ll=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Dl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=O_.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function O_(){this._document.hidden===!1&&this.reset()}var dr=new I,td=new _n,B_=new I,pr=new I,mr=new I,iu=class extends nn{constructor(){super(),this.type="AudioListener",this.context=Ka.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Dl}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t),this._timer.update();let e=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(dr,td,B_),pr.set(0,0,-1).applyQuaternion(td),mr.set(0,1,0).applyQuaternion(td),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(dr.x,n),e.positionY.linearRampToValueAtTime(dr.y,n),e.positionZ.linearRampToValueAtTime(dr.z,n),e.forwardX.linearRampToValueAtTime(pr.x,n),e.forwardY.linearRampToValueAtTime(pr.y,n),e.forwardZ.linearRampToValueAtTime(pr.z,n),e.upX.linearRampToValueAtTime(mr.x,n),e.upY.linearRampToValueAtTime(mr.y,n),e.upZ.linearRampToValueAtTime(mr.z,n)}else e.setPosition(dr.x,dr.y,dr.z),e.setOrientation(pr.x,pr.y,pr.z,mr.x,mr.y,mr.z)}},Nl=class extends nn{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){ae("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){ae("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){ae("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){ae("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){ae("Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(ae("Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){ae("Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(ae("Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},gr=new I,Vm=new _n,G_=new I,xr=new I,su=class extends Nl{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(gr,Vm,G_),xr.set(0,0,1).applyQuaternion(Vm);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(gr.x,n),e.positionY.linearRampToValueAtTime(gr.y,n),e.positionZ.linearRampToValueAtTime(gr.z,n),e.orientationX.linearRampToValueAtTime(xr.x,n),e.orientationY.linearRampToValueAtTime(xr.y,n),e.orientationZ.linearRampToValueAtTime(xr.z,n)}else e.setPosition(gr.x,gr.y,gr.z),e.setOrientation(xr.x,xr.y,xr.z)}},ru=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},Ul=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,a;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,a=i;r!==a;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,i){_n.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let a=this._workIndex*r;_n.multiplyQuaternionsFlat(t,a,t,e,t,n),_n.slerpFlat(t,e,t,e,t,a,i)}_lerp(t,e,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[n+o]*i}}_lerpAdditive(t,e,n,i,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[n+a]*i}}},hp="\\[\\]\\.:\\/",k_=new RegExp("["+hp+"]","g"),up="[^"+hp+"]",V_="[^"+hp.replace("\\.","")+"]",H_=/((?:WC+[\/:])*)/.source.replace("WC",up),W_=/(WCOD+)?/.source.replace("WCOD",V_),X_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",up),q_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",up),Y_=new RegExp("^"+H_+W_+X_+q_+"$"),Z_=["material","materials","bones","map"],Mh=["__proto__","constructor","prototype"],pd=class{constructor(t,e,n){let i=n||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},tn=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(k_,"")}static parseTrackName(t){let e=Y_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Z_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(Mh.includes(n)||Mh.includes(e.objectIndex)||Mh.includes(i)||Mh.includes(r)){ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;ge("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=pd;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var au=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Ci(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,l=t.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],p=f.uuid,d=e[p];if(d===void 0){d=l++,e[p]=d,t.push(f);for(let x=0,m=a;x!==m;++x)r[x].push(new tn(f,n[x],i[x]))}else if(d<c){o=t[d];let x=--c,m=t[x];e[m.uuid]=d,t[d]=m,e[p]=x,t[x]=f;for(let g=0,v=a;g!==v;++g){let S=r[g],M=S[x],R=S[d];S[d]=M,R===void 0&&(R=new tn(f,n[g],i[g])),S[x]=R}}else t[d]!==o&&ge("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let u=r++,f=t[u];e[f.uuid]=h,t[h]=f,e[c]=u,t[u]=l;for(let p=0,d=i;p!==d;++p){let x=n[p],m=x[u],g=x[h];x[h]=m,x[u]=g}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=t.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,u=e[h];if(u!==void 0)if(delete e[h],u<r){let f=--r,p=t[f],d=--a,x=t[d];u!==f&&(e[p.uuid]=u),t[u]=p,f!==d&&(e[x.uuid]=f),t[f]=x,t.pop();for(let m=0,g=i;m!==g;++m){let v=n[m],S=v[f],M=v[d];v[u]=S,v[f]=M,v.pop()}}else{let f=--a,p=t[f];u!==f&&(e[p.uuid]=u),t[u]=p,t.pop();for(let d=0,x=i;d!==x;++d){let m=n[d];m[u]=m[f],m.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[t]=i,a.push(t),o.push(e),r.push(u);for(let f=h,p=l.length;f!==p;++f){let d=l[f];u[f]=new tn(d,t,e)}return u}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=i[o];e[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},Fl=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:zs,endingEnd:zs};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Vd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,r=t._clip.duration,a=r/i,o=i/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case ef:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Sc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,a=n===Hd;if(t===0)return r===-1?i:a&&(r&1)===1?e-i:i;if(n===kd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=e||i<0){let o=Math.floor(i/e);i-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings,r=i.endingStart,a=i.endingEnd;if(n?(i.endingStart=Os,i.endingEnd=Os):(t?i.endingStart=this.zeroSlopeAtStart?Os:zs:i.endingStart=wa,e?i.endingEnd=this.zeroSlopeAtEnd?Os:zs:i.endingEnd=wa),i.endingStart!==r||i.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=n,this}},J_=new Float32Array(1),ou=class extends li{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let f=i[u],p=f.name,d=h.get(p);if(d!==void 0)++d.referenceCount,a[u]=d;else{if(d=a[u],d!==void 0){d._cacheIndex===null&&(++d.referenceCount,this._addInactiveBinding(d,l,p));continue}let x=e&&e._propertyBindings[u].binding.parsedPath;d=new Ul(tn.create(n,p,x),f.ValueTypeName,f.getValueSize()),++d.referenceCount,this._addInactiveBinding(d,l,p),a[u]=d}o[u].resultBuffer=d.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,a=r.get(e);if(a===void 0)a={knownActions:[t],actionByRoot:new Map},t._byClipCacheIndex=0,r.set(e,a);else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),a.actionByRoot.set(n,t)}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=o.actionByRoot,f=(t._localRoot||this._root).uuid;u.delete(f),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i.get(e);a===void 0&&(a=new Map,i.set(e,a)),a.set(n,t),t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(i),l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),o.delete(r),o.size===0&&a.delete(i)}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Xa(new Float32Array(2),new Float32Array(2),1,J_),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,a=typeof t=="string"?js.findByName(i,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Sc),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Fl(this,a,e,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?js.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(i)||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(e);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let i=this._bindingsByRootAndName,r=i.get(e);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},lu=class extends Ca{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new Sr(null,t,e,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(i)}},cu=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},j_=0,hu=class extends li{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:j_++}),this.name="",this.usage=bc,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=e[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},uu=class{constructor(t,e,n,i,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=a,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},Hm=new Re,$s=class{constructor(t,e,n=0,i=1/0){this.ray=new Ms(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ge("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hm),this}intersectObject(t,e=!0,n=[]){return md(t,this,n,e),n.sort(Wm),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)md(t[i],this,n,e);return n.sort(Wm),n}};function Wm(s,t){return s.distance-t.distance}function md(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)md(r[a],t,e,!0)}}var fu=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ae("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},du=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ee(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ee(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},pu=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},gp=class gp{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};gp.prototype.isMatrix2=!0;var mu=gp,Xm=new Tt,zl=class{constructor(t=new Tt(1/0,1/0),e=new Tt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xm.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xm).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},qm=new I,Sh=new I,ga=new I,xa=new I,ed=new I,K_=new I,$_=new I,gu=class{constructor(t=new I,e=new I){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){qm.subVectors(t,this.start),Sh.subVectors(this.end,this.start);let n=Sh.dot(Sh);if(n===0)return 0;let r=Sh.dot(qm)/n;return e&&(r=Ee(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=K_,n=$_){let i=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;ga.subVectors(c,o),xa.subVectors(h,l),ed.subVectors(o,l);let u=ga.dot(ga),f=xa.dot(xa),p=xa.dot(ed);if(u<=i&&f<=i)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(u<=i)r=0,a=p/f,a=Ee(a,0,1);else{let d=ga.dot(ed);if(f<=i)a=0,r=Ee(-d/u,0,1);else{let x=ga.dot(xa),m=u*f-x*x;m!==0?r=Ee((x*p-d*f)/m,0,1):r=0,a=(x*r+p)/f,a<0?(a=0,r=Ee(-d/u,0,1)):a>1&&(a=1,r=Ee((x-d)/u,0,1))}}return e.copy(o).addScaledVector(ga,r),n.copy(l).addScaledVector(xa,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Ym=new I,xu=class extends nn{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new Se,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new ne(i,3));let r=new zn({fog:!1,toneMapped:!1});this.cone=new xi(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),Ym.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Ym),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Fs=new I,bh=new Re,nd=new Re,_u=class extends xi{constructor(t){let e=sg(t),n=new Se,i=[],r=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new ne(i,3)),n.setAttribute("color",new ne(r,3));let a=new zn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let o=new Dt(255),l=new Dt(65280);this.setColors(o,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");nd.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){let o=e[r];o.parent&&o.parent.isBone&&(bh.multiplyMatrices(nd,o.matrixWorld),Fs.setFromMatrixPosition(bh),i.setXYZ(a,Fs.x,Fs.y,Fs.z),bh.multiplyMatrices(nd,o.parent.matrixWorld),Fs.setFromMatrixPosition(bh),i.setXYZ(a+1,Fs.x,Fs.y,Fs.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,t.r,t.g,t.b),i.setXYZ(r+1,e.r,e.g,e.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function sg(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push(...sg(s.children[e]));return t}var vu=class extends Ae{constructor(t,e,n){let i=new Js(e,4,2),r=new wn({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Q_=new I,Zm=new Dt,Jm=new Dt,yu=class extends nn{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Ga(e);i.rotateY(Math.PI*.5),this.material=new wn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new Ce(a,3)),this.add(new Ae(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");Zm.copy(this.light.color),Jm.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?Zm:Jm;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),t.lookAt(Q_.setFromMatrixPosition(this.light.matrixWorld).negate())}},Mu=class extends xi{constructor(t=10,e=10,n=4473924,i=8947848){n=new Dt(n),i=new Dt(i);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let f=0,p=0,d=-o;f<=e;f++,d+=a){l.push(-o,0,d,o,0,d),l.push(d,0,-o,d,0,o);let x=f===r?n:i;x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3}let h=new Se;h.setAttribute("position",new ne(l,3)),h.setAttribute("color",new ne(c,3));let u=new zn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Su=class extends xi{constructor(t=10,e=16,n=8,i=64,r=4473924,a=8947848){r=new Dt(r),a=new Dt(a);let o=[],l=[];if(e>1)for(let u=0;u<e;u++){let f=u/e*(Math.PI*2),p=Math.sin(f)*t,d=Math.cos(f)*t;o.push(0,0,0),o.push(p,0,d);let x=u&1?r:a;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let u=0;u<n;u++){let f=u&1?r:a,p=t-t/n*u;for(let d=0;d<i;d++){let x=d/i*(Math.PI*2),m=Math.sin(x)*p,g=Math.cos(x)*p;o.push(m,0,g),l.push(f.r,f.g,f.b),x=(d+1)/i*(Math.PI*2),m=Math.sin(x)*p,g=Math.cos(x)*p,o.push(m,0,g),l.push(f.r,f.g,f.b)}}let c=new Se;c.setAttribute("position",new ne(o,3)),c.setAttribute("color",new ne(l,3));let h=new zn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},jm=new I,wh=new I,Km=new I,bu=class extends nn{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new Se;i.setAttribute("position",new ne([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new zn({fog:!1,toneMapped:!1});this.lightPlane=new ki(i,r),this.add(this.lightPlane),i=new Se,i.setAttribute("position",new ne([0,0,0,0,0,1],3)),this.targetLine=new ki(i,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),jm.setFromMatrixPosition(this.light.matrixWorld),wh.setFromMatrixPosition(this.light.target.matrixWorld),Km.subVectors(wh,jm),this.lightPlane.lookAt(wh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(wh),this.targetLine.scale.z=Km.length()}},Th=new I,pn=new Or,wu=class extends xi{constructor(t){let e=new Se,n=new zn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(d,x){l(d),l(x)}function l(d){i.push(0,0,0),r.push(0,0,0),a[d]===void 0&&(a[d]=[]),a[d].push(i.length/3-1)}e.setAttribute("position",new ne(i,3)),e.setAttribute("color",new ne(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new Dt(16755200),h=new Dt(16711680),u=new Dt(43775),f=new Dt(16777215),p=new Dt(3355443);this.setColors(c,h,u,f,p)}setColors(t,e,n,i,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,i=1,r,a;if(pn.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===oi)r=-1,a=1;else if(this.camera.coordinateSystem===Bs)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);xn("c",e,t,pn,0,0,r),xn("t",e,t,pn,0,0,a),xn("n1",e,t,pn,-n,-i,r),xn("n2",e,t,pn,n,-i,r),xn("n3",e,t,pn,-n,i,r),xn("n4",e,t,pn,n,i,r),xn("f1",e,t,pn,-n,-i,a),xn("f2",e,t,pn,n,-i,a),xn("f3",e,t,pn,-n,i,a),xn("f4",e,t,pn,n,i,a),xn("u1",e,t,pn,n*.7,i*1.1,r),xn("u2",e,t,pn,-n*.7,i*1.1,r),xn("u3",e,t,pn,0,i*2,r),xn("cf1",e,t,pn,-n,0,a),xn("cf2",e,t,pn,n,0,a),xn("cf3",e,t,pn,0,-i,a),xn("cf4",e,t,pn,0,i,a),xn("cn1",e,t,pn,-n,0,r),xn("cn2",e,t,pn,n,0,r),xn("cn3",e,t,pn,0,-i,r),xn("cn4",e,t,pn,0,i,r),t.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function xn(s,t,e,n,i,r,a){Th.set(i,r,a).unproject(n);let o=t[s];if(o!==void 0){let l=e.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],Th.x,Th.y,Th.z)}}var Ah=new Cn,Tu=class extends xi{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new Se;r.setIndex(new Ce(n,1)),r.setAttribute("position",new Ce(i,3)),super(r,new zn({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Ah.setFromObject(this.object),Ah.isEmpty())return;let t=Ah.min,e=Ah.max,n=this.geometry.attributes.position,i=n.array;i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=t.x,i[4]=e.y,i[5]=e.z,i[6]=t.x,i[7]=t.y,i[8]=e.z,i[9]=e.x,i[10]=t.y,i[11]=e.z,i[12]=e.x,i[13]=e.y,i[14]=t.z,i[15]=t.x,i[16]=e.y,i[17]=t.z,i[18]=t.x,i[19]=t.y,i[20]=t.z,i[21]=e.x,i[22]=t.y,i[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Au=class extends xi{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Se;r.setIndex(new Ce(n,1)),r.setAttribute("position",new ne(i,3)),super(r,new zn({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Eu=class extends ki{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new Se;a.setAttribute("position",new ne(r,3)),a.computeBoundingSphere(),super(a,new zn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new Se;l.setAttribute("position",new ne(o,3)),l.computeBoundingSphere(),this.add(new Ae(l,new wn({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},$m=new I,Eh,id,Ru=class extends nn{constructor(t=new I(0,0,1),e=new I(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Eh===void 0&&(Eh=new Se,Eh.setAttribute("position",new ne([0,0,0,0,1,0],3)),id=new Ys(.5,1,5,1),id.translate(0,-.5,0)),this.position.copy(e),this.line=new ki(Eh,new zn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ae(id,new wn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{$m.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle($m,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Cu=class extends xi{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new Se;i.setAttribute("position",new ne(e,3)),i.setAttribute("color",new ne(n,3));let r=new zn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new Dt,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Iu=class{constructor(){this.type="ShapePath",this.color=new Dt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new Zs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,a){return this.currentPath.bezierCurveTo(t,e,n,i,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,u=c.length;for(let f=0,p=u-1;f<u;p=f++){let d=c[f],x=c[p];d.y>l.y!=x.y>l.y&&l.x<(x.x-d.x)*(l.y-d.y)/(x.y-d.y)+d.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new Tt);if(t(h,l))return h;let u=h.y,f=[],p=l.length;for(let d=0;d<p;d++){let x=l[d],m=l[(d+1)%p];if(x.y>u!=m.y>u){let g=x.x+(u-x.y)*(m.x-x.x)/(m.y-x.y);f.push(g)}}return f.length>1&&(f.sort((d,x)=>d-x),h.x=(f[0]+f[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(ae('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=wi.area(c);if(h===0)continue;let u=new zl;for(let f=0;f<c.length;f++)u.expandByPoint(c[f]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:e(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let f=r[u];if(f.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,f.points)){c.container=f.exclude?f.container:f,h=f.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Ti;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new Zs;h.curves=l.subPath.curves,c.holes.push(h)}return a}},Pu=class extends li{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},_s=tv();function tv(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function ev(s){Math.abs(s)>65504&&ae("DataUtils.toHalfFloat(): Value out of range."),s=Ee(s,-65504,65504),_s.floatView[0]=s;let t=_s.uint32View[0],e=t>>23&511;return _s.baseTable[e]+((t&8388607)>>_s.shiftTable[e])}function nv(s){let t=s>>10;return _s.uint32View[0]=_s.mantissaTable[_s.offsetTable[t]+(s&1023)]+_s.exponentTable[t],_s.floatView[0]}var Lu=class{static toHalfFloat(t){return ev(t)}static fromHalfFloat(t){return nv(t)}};function iv(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function sv(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function rv(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function cf(s,t,e,n){let i=av(n);switch(e){case Qu:return s*t;case Hl:return s*t/i.components*i.byteLength;case to:return s*t/i.components*i.byteLength;case As:return s*t*2/i.components*i.byteLength;case Wl:return s*t*2/i.components*i.byteLength;case tf:return s*t*3/i.components*i.byteLength;case Ln:return s*t*4/i.components*i.byteLength;case Xl:return s*t*4/i.components*i.byteLength;case eo:case no:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case io:case so:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Yl:case Jl:return Math.max(s,16)*Math.max(t,8)/4;case ql:case Zl:return Math.max(s,8)*Math.max(t,8)/2;case jl:case Kl:case Ql:case tc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $l:case ro:case ec:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case sc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case rc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ac:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case oc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case lc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case cc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case hc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case uc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case fc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case dc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case pc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case mc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case gc:case xc:case _c:return Math.ceil(s/4)*Math.ceil(t/4)*16;case vc:case yc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ao:case Mc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function av(s){switch(s){case ei:case Ju:return{byteLength:1,components:1};case qr:case ju:case Ri:return{byteLength:2,components:1};case kl:case Vl:return{byteLength:2,components:4};case vi:case Gl:case Pn:return{byteLength:4,components:1};case Ku:case $u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Du=class{static contain(t,e){return iv(t,e)}static cover(t,e){return sv(t,e)}static fill(t){return rv(t)}static getByteLength(t,e,n,i){return cf(t,e,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ag(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ov(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,h,u),l.onUploadCallback();let d;if(h instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=s.HALF_FLOAT;else if(h instanceof Uint16Array)d=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=s.SHORT;else if(h instanceof Uint32Array)d=s.UNSIGNED_INT;else if(h instanceof Int32Array)d=s.INT;else if(h instanceof Int8Array)d=s.BYTE;else if(h instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,u);else{f.sort(i);let p=0;for(let d=1;d<f.length;d++){let x=f[p],m=f[d];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,f[p]=m)}f.length=p+1;for(let d=0,x=f.length;d<x;d++){let m=f[d];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var lv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cv=`#ifdef USE_ALPHAHASH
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
#endif`,hv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,mv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gv=`#ifdef USE_BATCHING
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
#endif`,xv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_v=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mv=`#ifdef USE_IRIDESCENCE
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
#endif`,Sv=`#ifdef USE_BUMPMAP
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
#endif`,bv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Av=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ev=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pv=`#define PI 3.141592653589793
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
} // validated`,Lv=`vec3 transformedNormal = objectNormal;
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
#endif`,Dv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ov=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bv=`#ifdef USE_ENVMAP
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
#endif`,Gv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kv=`#ifdef USE_ENVMAP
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
#endif`,Vv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hv=`#ifdef USE_ENVMAP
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
#endif`,Wv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Jv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$v=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Qv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,t1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s1=`PhysicalMaterial material;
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
#endif`,r1=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,o1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,l1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,_1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M1=`#if defined( USE_MORPHCOLORS )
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
#endif`,S1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b1=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,A1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,I1=`#ifdef USE_NORMALMAP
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
#endif`,P1=`#ifdef USE_CLEARCOAT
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
#endif`,N1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U1=`#ifdef OPAQUE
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
}`,z1=`#ifdef PREMULTIPLIED_ALPHA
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
#endif`,G1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,W1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q1=`float getShadowMask() {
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
#endif`,J1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j1=`#ifdef USE_SKINNING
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
#endif`,$1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ty=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ey=`#ifdef USE_TRANSMISSION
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
#endif`,ny=`#ifdef USE_TRANSMISSION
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ay=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,oy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ly=`uniform sampler2D t2D;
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
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`#include <common>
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
}`,py=`#if DEPTH_PACKING == 3200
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
}`,my=`#define DISTANCE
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
}`,gy=`#define DISTANCE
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
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_y=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vy=`uniform float scale;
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
}`,yy=`uniform vec3 diffuse;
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
}`,My=`#include <common>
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
}`,Sy=`uniform vec3 diffuse;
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
}`,by=`#define LAMBERT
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
}`,wy=`#define LAMBERT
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
}`,Ty=`#define MATCAP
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
}`,Ay=`#define MATCAP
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
}`,Ey=`#define NORMAL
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
}`,Ry=`#define NORMAL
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
}`,Cy=`#define PHONG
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
}`,Iy=`#define PHONG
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
}`,Py=`#define STANDARD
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
}`,Ly=`#define STANDARD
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
}`,Dy=`#define TOON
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
}`,Ny=`#define TOON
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
}`,Uy=`uniform float size;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,zy=`#include <common>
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
}`,Oy=`uniform vec3 color;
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
}`,By=`uniform float rotation;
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
}`,Gy=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:lv,alphahash_pars_fragment:cv,alphamap_fragment:hv,alphamap_pars_fragment:uv,alphatest_fragment:fv,alphatest_pars_fragment:dv,aomap_fragment:pv,aomap_pars_fragment:mv,batching_pars_vertex:gv,batching_vertex:xv,begin_vertex:_v,beginnormal_vertex:vv,bsdfs:yv,iridescence_fragment:Mv,bumpmap_pars_fragment:Sv,clipping_planes_fragment:bv,clipping_planes_pars_fragment:wv,clipping_planes_pars_vertex:Tv,clipping_planes_vertex:Av,color_fragment:Ev,color_pars_fragment:Rv,color_pars_vertex:Cv,color_vertex:Iv,common:Pv,defaultnormal_vertex:Lv,displacementmap_pars_vertex:Dv,displacementmap_vertex:Nv,emissivemap_fragment:Uv,emissivemap_pars_fragment:Fv,colorspace_fragment:zv,colorspace_pars_fragment:Ov,envmap_fragment:Bv,envmap_common_pars_fragment:Gv,envmap_pars_fragment:kv,envmap_pars_vertex:Vv,envmap_physical_pars_fragment:Qv,envmap_vertex:Hv,fog_vertex:Wv,fog_pars_vertex:Xv,fog_fragment:qv,fog_pars_fragment:Yv,gradientmap_pars_fragment:Zv,lightmap_pars_fragment:Jv,lights_lambert_fragment:jv,lights_lambert_pars_fragment:Kv,lights_pars_begin:$v,lights_toon_fragment:t1,lights_toon_pars_fragment:e1,lights_phong_fragment:n1,lights_phong_pars_fragment:i1,lights_physical_fragment:s1,lights_physical_pars_fragment:r1,lights_fragment_begin:a1,lights_fragment_maps:o1,lights_fragment_end:l1,lightprobes_pars_fragment:c1,logdepthbuf_fragment:h1,logdepthbuf_pars_fragment:u1,logdepthbuf_pars_vertex:f1,logdepthbuf_vertex:d1,map_fragment:p1,map_pars_fragment:m1,map_particle_fragment:g1,map_particle_pars_fragment:x1,metalnessmap_fragment:_1,metalnessmap_pars_fragment:v1,morphinstance_vertex:y1,morphcolor_vertex:M1,morphnormal_vertex:S1,morphtarget_pars_vertex:b1,morphtarget_vertex:w1,normal_fragment_begin:T1,normal_fragment_maps:A1,normal_pars_fragment:E1,normal_pars_vertex:R1,normal_vertex:C1,normalmap_pars_fragment:I1,clearcoat_normal_fragment_begin:P1,clearcoat_normal_fragment_maps:L1,clearcoat_pars_fragment:D1,iridescence_pars_fragment:N1,opaque_fragment:U1,packing:F1,premultiplied_alpha_fragment:z1,project_vertex:O1,dithering_fragment:B1,dithering_pars_fragment:G1,roughnessmap_fragment:k1,roughnessmap_pars_fragment:V1,shadowmap_pars_fragment:H1,shadowmap_pars_vertex:W1,shadowmap_vertex:X1,shadowmask_pars_fragment:q1,skinbase_vertex:Y1,skinning_pars_vertex:Z1,skinning_vertex:J1,skinnormal_vertex:j1,specularmap_fragment:K1,specularmap_pars_fragment:$1,tonemapping_fragment:Q1,tonemapping_pars_fragment:ty,transmission_fragment:ey,transmission_pars_fragment:ny,uv_pars_fragment:iy,uv_pars_vertex:sy,uv_vertex:ry,worldpos_vertex:ay,background_vert:oy,background_frag:ly,backgroundCube_vert:cy,backgroundCube_frag:hy,cube_vert:uy,cube_frag:fy,depth_vert:dy,depth_frag:py,distance_vert:my,distance_frag:gy,equirect_vert:xy,equirect_frag:_y,linedashed_vert:vy,linedashed_frag:yy,meshbasic_vert:My,meshbasic_frag:Sy,meshlambert_vert:by,meshlambert_frag:wy,meshmatcap_vert:Ty,meshmatcap_frag:Ay,meshnormal_vert:Ey,meshnormal_frag:Ry,meshphong_vert:Cy,meshphong_frag:Iy,meshphysical_vert:Py,meshphysical_frag:Ly,meshtoon_vert:Dy,meshtoon_frag:Ny,points_vert:Uy,points_frag:Fy,shadow_vert:zy,shadow_frag:Oy,sprite_vert:By,sprite_frag:Gy},lo=class extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ws(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Xs(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:Yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:tr});r.uniforms.tEquirect.value=e;let a=new Ae(i,r),o=e.minFilter;return e.minFilter===os&&(e.minFilter=qe),new kr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},ff=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new kr(1,10,null),this._boxMesh=new Ae(new Xs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ei||t.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=ag(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ag(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function df(s,t,e){return new lo(s,{minFilter:os,generateMipmaps:t,type:Ri,colorSpace:Ta,depthBuffer:e})}function co(s,t,e){return new yn({name:s,uniforms:t,vertexShader:Ve.cube_vert,fragmentShader:e,side:Tn,blending:tr,depthTest:!1,depthWrite:!1})}function rg(s){return co(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ag(s){return co(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ky=256,og=256,Vy=512,vp=class{constructor(t){this._cubeMapGenerator=new ff(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(wc(6/r),16),ky),o=Math.min(2*a,og),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=df(a,!1,!1),n.texture.minFilter=qe);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Hy());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Ei||t.mapping===as?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(wc(i),og),Vy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=df(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Hy(){return co("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var le={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},Ji={basic:{uniforms:Yn([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Yn([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Yn([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Yn([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Yn([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Yn([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Yn([le.points,le.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Yn([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Yn([le.common,le.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Yn([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Yn([le.sprite,le.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:Yn([le.common,le.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:Yn([le.lights,le.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Ji.physical={uniforms:Yn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var hf={r:0,b:0,g:0},Wy=new Re,Eg=new Ie;Eg.set(-1,0,0,0,1,0,0,0,1);function Xy(s,t,e,n,i,r){let a=new Dt(0),o=i===!0?0:1,l,c,h=null,u=0,f=null,p=new WeakMap,d=null;function x(R){let A=R.isScene===!0?R.background:null;if(A&&A.isTexture){let _=A.mapping;(_===Ei||_===as||_===Wr||_===Xr)&&R.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=m(R):A=t.get(A)}return A}function m(R){let A=R.background,_=p.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(R,_));let T=R.backgroundBlurriness;if(_.texture!==A||_.version!==A.pmremVersion||_.blurriness!==T){let P=A.image;if(!(P&&(A.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;d===null&&(d=new vp(s)),_.renderTarget=d.fromTexture(A,T,_.renderTarget),_.texture!==A&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),A.addEventListener("dispose",_.onTextureDispose),_.texture=A),_.version=A.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function g(R){let A=!1,_=x(R);_===null?S(a,o):_&&_.isColor&&(S(_,1),A=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(R,A){let _=x(A);_&&_.isCubeTexture?(c===void 0&&(c=new Ae(new Xs(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Yr(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wy.makeRotationFromEuler(A.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Eg),c.material.toneMapped=Xe.getTransfer(_.colorSpace)!==Qe,(h!==_||u!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ae(new vn(2,2),new yn({name:"BackgroundMaterial",uniforms:Yr(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(_.colorSpace)!==Qe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function S(R,A){R.getRGB(hf,op(s)),e.buffers.color.setClear(hf.r,hf.g,hf.b,A,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(R,A=1){a.set(R),o=A,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,S(a,o)},render:g,addToRenderList:v,dispose:M}}function qy(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(z,H,k,Q,rt){let ht=!1,st=u(z,Q,k,H);r!==st&&(r=st,c(r.object)),ht=p(z,Q,k,rt),ht&&d(z,Q,k,rt),rt!==null&&t.update(rt,s.ELEMENT_ARRAY_BUFFER),(ht||a)&&(a=!1,M(z,H,k,Q),rt!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(rt).buffer))}function l(){return s.createVertexArray()}function c(z){return s.bindVertexArray(z)}function h(z){return s.deleteVertexArray(z)}function u(z,H,k,Q){let rt=Q.wireframe===!0,ht=n[H.id];ht===void 0&&(ht={},n[H.id]=ht);let st=z.isInstancedMesh===!0?z.id:0,_t=ht[st];_t===void 0&&(_t={},ht[st]=_t);let pt=_t[k.id];pt===void 0&&(pt={},_t[k.id]=pt);let bt=pt[rt];return bt===void 0&&(bt=f(l()),pt[rt]=bt),bt}function f(z){let H=[],k=[],Q=[];for(let rt=0;rt<e;rt++)H[rt]=0,k[rt]=0,Q[rt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:k,attributeDivisors:Q,object:z,attributes:{},index:null}}function p(z,H,k,Q){let rt=r.attributes,ht=H.attributes,st=0,_t=k.getAttributes();for(let pt in _t)if(_t[pt].location>=0){let Ft=rt[pt],se=ht[pt];if(se===void 0&&(pt==="instanceMatrix"&&z.instanceMatrix&&(se=z.instanceMatrix),pt==="instanceColor"&&z.instanceColor&&(se=z.instanceColor)),Ft===void 0||Ft.attribute!==se||se&&Ft.data!==se.data)return!0;st++}return r.attributesNum!==st||r.index!==Q}function d(z,H,k,Q){let rt={},ht=H.attributes,st=0,_t=k.getAttributes();for(let pt in _t)if(_t[pt].location>=0){let Ft=ht[pt];Ft===void 0&&(pt==="instanceMatrix"&&z.instanceMatrix&&(Ft=z.instanceMatrix),pt==="instanceColor"&&z.instanceColor&&(Ft=z.instanceColor));let se={};se.attribute=Ft,Ft&&Ft.data&&(se.data=Ft.data),rt[pt]=se,st++}r.attributes=rt,r.attributesNum=st,r.index=Q}function x(){let z=r.newAttributes;for(let H=0,k=z.length;H<k;H++)z[H]=0}function m(z){g(z,0)}function g(z,H){let k=r.newAttributes,Q=r.enabledAttributes,rt=r.attributeDivisors;k[z]=1,Q[z]===0&&(s.enableVertexAttribArray(z),Q[z]=1),rt[z]!==H&&(s.vertexAttribDivisor(z,H),rt[z]=H)}function v(){let z=r.newAttributes,H=r.enabledAttributes;for(let k=0,Q=H.length;k<Q;k++)H[k]!==z[k]&&(s.disableVertexAttribArray(k),H[k]=0)}function S(z,H,k,Q,rt,ht,st){st===!0?s.vertexAttribIPointer(z,H,k,rt,ht):s.vertexAttribPointer(z,H,k,Q,rt,ht)}function M(z,H,k,Q){x();let rt=Q.attributes,ht=k.getAttributes(),st=H.defaultAttributeValues;for(let _t in ht){let pt=ht[_t];if(pt.location>=0){let bt=rt[_t];if(bt===void 0&&(_t==="instanceMatrix"&&z.instanceMatrix&&(bt=z.instanceMatrix),_t==="instanceColor"&&z.instanceColor&&(bt=z.instanceColor)),bt!==void 0){let Ft=bt.normalized,se=bt.itemSize,ve=t.get(bt);if(ve===void 0)continue;let U=ve.buffer,Ot=ve.type,re=ve.bytesPerElement,oe=Ot===s.INT||Ot===s.UNSIGNED_INT||bt.gpuType===Gl;if(bt.isInterleavedBufferAttribute){let Bt=bt.data,ce=Bt.isInterleavedBuffer===!0?Bt.stride:Bt.itemSize,tt=bt.offset;if(Bt.isInstancedInterleavedBuffer||Bt.isInstancedBufferAttribute){for(let Kt=0;Kt<pt.locationSize;Kt++)g(pt.location+Kt,Bt.meshPerAttribute);z.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Bt.meshPerAttribute*Bt.count)}else for(let Kt=0;Kt<pt.locationSize;Kt++)m(pt.location+Kt);s.bindBuffer(s.ARRAY_BUFFER,U);for(let Kt=0;Kt<pt.locationSize;Kt++)S(pt.location+Kt,se/pt.locationSize,Ot,Ft,ce*re,(tt+se/pt.locationSize*Kt)*re,oe)}else{if(bt.isInstancedBufferAttribute){for(let Bt=0;Bt<pt.locationSize;Bt++)g(pt.location+Bt,bt.meshPerAttribute);z.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Bt=0;Bt<pt.locationSize;Bt++)m(pt.location+Bt);s.bindBuffer(s.ARRAY_BUFFER,U);for(let Bt=0;Bt<pt.locationSize;Bt++)S(pt.location+Bt,se/pt.locationSize,Ot,Ft,se*re,se/pt.locationSize*Bt*re,oe)}}else if(st!==void 0){let Ft=st[_t];if(Ft!==void 0)switch(Ft.length){case 2:s.vertexAttrib2fv(pt.location,Ft);break;case 3:s.vertexAttrib3fv(pt.location,Ft);break;case 4:s.vertexAttrib4fv(pt.location,Ft);break;default:s.vertexAttrib1fv(pt.location,Ft)}}}}v()}function R(){P();for(let z in n){let H=n[z];for(let k in H){let Q=H[k];for(let rt in Q){let ht=Q[rt];for(let st in ht)h(ht[st].object),delete ht[st];delete Q[rt]}}delete n[z]}}function A(z){if(n[z.id]===void 0)return;let H=n[z.id];for(let k in H){let Q=H[k];for(let rt in Q){let ht=Q[rt];for(let st in ht)h(ht[st].object),delete ht[st];delete Q[rt]}}delete n[z.id]}function _(z){for(let H in n){let k=n[H];for(let Q in k){let rt=k[Q];if(rt[z.id]===void 0)continue;let ht=rt[z.id];for(let st in ht)h(ht[st].object),delete ht[st];delete rt[z.id]}}}function T(z){for(let H in n){let k=n[H],Q=z.isInstancedMesh===!0?z.id:0,rt=k[Q];if(rt!==void 0){for(let ht in rt){let st=rt[ht];for(let _t in st)h(st[_t].object),delete st[_t];delete rt[ht]}delete k[Q],Object.keys(k).length===0&&delete n[H]}}}function P(){C(),a=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Yy(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Zy(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==Ln&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===Ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ei&&_!==Pn&&!T&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ae("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=s.getParameter(s.MAX_SAMPLES),A=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:R,samples:A}}function Jy(s){let t=this,e=null,n=0,i=!1,r=!1,a=new bi,o=new Ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||i;return i=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let d=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||d===null||d.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,S=v*4,M=g.clippingState||null;l.value=M,M=h(d,f,S,p);for(let R=0;R!==S;++R)M[R]=e[R];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,d){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,d!==!0||m===null){let g=p+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,M=p;S!==x;++S,M+=4)a.copy(u[S]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var lg=256,jy=3,Ky=20,Rg=256,Cg=16,$y=3,Qy=new I,tM=new Dt,Ec=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ff(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=Qy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(tM));let m=new kr(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(lg,wc(t))}_fromTexture(t,e){t.mapping===Ei||t.mapping===as?this._setSize(t.image.length===0?lg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=df(t,!1,!1),n=Math.log2(t)-jy;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=df(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=eM(),this._integrationMaterial=nM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Cg);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-$y)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Rg*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=iM());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function eM(){return co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rg}u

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
	`)}function nM(){return co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cg}},`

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
	`)}function iM(){return co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ky}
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
	`)}function sM(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Wr||p===Xr)if(t.has(f)){let d=t.get(f).texture;return o(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let x=new lo(d.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===Wr||p===Xr,x=p===Ei||p===as;if(d||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ec(s)),m=d?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return d&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Ec(s)),m=d?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,p){return p===Wr?f.mapping=Ei:p===Xr&&(f.mapping=as),f}function l(f){let p=0,d=6;for(let x=0;x<d;x++)f[x]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function rM(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&On("WebGLRenderer: "+n+" extension not supported."),i}}}function aM(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(d=>delete i[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id],a.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(d){let x=d.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(d){let x=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,S=m.count>=65535?Ar:Tr,M=new S(Math.ceil(v/3)*6,1),R=M.array;if(x!==null){let _=x.array;g=x.version;for(let T=0,P=0;T<v;T+=3){let C=_[T+0],z=_[T+1],H=_[T+2];R[P++]=C,R[P++]=z,R[P++]=z,R[P++]=H,R[P++]=H,R[P++]=C}}else{g=m.version;for(let _=0,T=0;_<v;_+=3){let P=_+0,C=_+1,z=_+2;R[T++]=P,R[T++]=C,R[T++]=C,R[T++]=z,R[T++]=z,R[T++]=P}}M.version=g;let A=r.get(d);A&&t.remove(A),r.set(d,M)}function f(d){let x=r.get(d);if(x){let m=d.index;m!==null&&x.version<m.version&&u(d)}else u(d);return r.get(d)}function p(){for(let d in i){let x=i[d].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function oM(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,u*a,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let x=0;for(let m=0;m<p;m++)x+=f[m];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function lM(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:ge("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function cM(s,t,e){let n=new WeakMap,i=new Ye;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;p===!0&&(S=1),d===!0&&(S=2),x===!0&&(S=3);let M=o.attributes.position.count*S,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*R*4*u),_=new Mr(A,M,R,u);_.type=Pn,_.needsUpdate=!0;let T=S*4;for(let C=0;C<u;C++){let z=m[C],H=g[C],k=v[C],Q=M*R*4*C;for(let rt=0;rt<z.count;rt++){let ht=rt*T;p===!0&&(i.fromBufferAttribute(z,rt),A[Q+ht+0]=i.x,A[Q+ht+1]=i.y,A[Q+ht+2]=i.z,A[Q+ht+3]=0),d===!0&&(i.fromBufferAttribute(H,rt),A[Q+ht+4]=i.x,A[Q+ht+5]=i.y,A[Q+ht+6]=i.z,A[Q+ht+7]=0),x===!0&&(i.fromBufferAttribute(k,rt),A[Q+ht+8]=i.x,A[Q+ht+9]=i.y,A[Q+ht+10]=i.z,A[Q+ht+11]=k.itemSize===4?i.w:1)}}f={count:u,texture:_,size:new Tt(M,R)},n.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",d),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function hM(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var uM={[ku]:"LINEAR_TONE_MAPPING",[Vu]:"REINHARD_TONE_MAPPING",[Hu]:"CINEON_TONE_MAPPING",[Wu]:"ACES_FILMIC_TONE_MAPPING",[qu]:"AGX_TONE_MAPPING",[Yu]:"NEUTRAL_TONE_MAPPING",[Xu]:"CUSTOM_TONE_MAPPING"};function fM(s,t,e,n,i,r){let a=new qn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Se;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));let u=new ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ae(h,u),p=new Br(-1,1,1,-1,0,1),d=null,x=null,m=!1,g,v=null,S=[],M=!1,R=performance.now();this.setSize=function(A,_){a.setSize(A,_),o!==null&&o.setSize(A,_),l!==null&&l.setSize(A,_);for(let T=0;T<S.length;T++){let P=S[T];P.setSize&&P.setSize(A,_)}},this.setEffects=function(A){S=A,M=S.length>0&&S[0].isRenderPass===!0;let _=a.width,T=a.height;S.length>0&&o===null&&(o=new qn(_,T,{type:Ri,depthBuffer:!1,stencilBuffer:!1}),l=new qn(_,T,{type:Ri,depthBuffer:!1,stencilBuffer:!1}));let P=i===!0&&S.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new is(_,T),r===!0&&(c.format=Zi,c.type=nr)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<S.length;C++){let z=S[C];z.setSize&&z.setSize(_,T),P&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(A,_){if(m||A.toneMapping===_i&&S.length===0)return!1;if(v=_,_!==null){let T=_.width,P=_.height;(a.width!==T||a.height!==P)&&this.setSize(T,P)}return M===!1&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=_i,!0},this.hasRenderPass=function(){return M},this.end=function(A){A.toneMapping=g,m=!0;let _=performance.now(),T=(_-R)/1e3;R=_;let P=a,C=o;for(let z=0;z<S.length;z++){let H=S[z];H.enabled!==!1&&(H.render(A,C,P,T),H.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(d!==A.outputColorSpace||x!==A.toneMapping){d=A.outputColorSpace,x=A.toneMapping,u.defines={},Xe.getTransfer(d)===Qe&&(u.defines.SRGB_TRANSFER="");let z=uM[x];z&&(u.defines[z]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,A.setRenderTarget(v),A.render(f,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Ig=new mn,Pg=new is(1,1),Lg=new La(1),Dg=new Mr,Ng=new Sr,Ug=new Ws,cg=[],hg=[],ug=new Float32Array(16),fg=new Float32Array(9),dg=new Float32Array(4);function ho(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=cg[i];if(r===void 0&&(r=new Float32Array(i),cg[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Dn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Nn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function pf(s,t){let e=hg[t];e===void 0&&(e=new Int32Array(t),hg[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function dM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function pM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;s.uniform2fv(this.addr,t),Nn(e,t)}}function mM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Dn(e,t))return;s.uniform3fv(this.addr,t),Nn(e,t)}}function gM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;s.uniform4fv(this.addr,t),Nn(e,t)}}function xM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Dn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Nn(e,t)}else{if(Dn(e,n))return;dg.set(n),s.uniformMatrix2fv(this.addr,!1,dg),Nn(e,n)}}function _M(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Dn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Nn(e,t)}else{if(Dn(e,n))return;fg.set(n),s.uniformMatrix3fv(this.addr,!1,fg),Nn(e,n)}}function vM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Dn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Nn(e,t)}else{if(Dn(e,n))return;ug.set(n),s.uniformMatrix4fv(this.addr,!1,ug),Nn(e,n)}}function yM(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function MM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;s.uniform2iv(this.addr,t),Nn(e,t)}}function SM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Dn(e,t))return;s.uniform3iv(this.addr,t),Nn(e,t)}}function bM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;s.uniform4iv(this.addr,t),Nn(e,t)}}function wM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function TM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;s.uniform2uiv(this.addr,t),Nn(e,t)}}function AM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Dn(e,t))return;s.uniform3uiv(this.addr,t),Nn(e,t)}}function EM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;s.uniform4uiv(this.addr,t),Nn(e,t)}}function mf(s){return s.version===0&&(s.compareFunction=rf,s.needsUpdate=!0),s}function RM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=mf(Pg):r=Ig,e.setTexture2D(t||r,i)}function CM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ng,i)}function IM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=mf(Lg):r=Ug,e.setTextureCube(t||r,i)}function PM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Dg,i)}function LM(s){switch(s){case 5126:return dM;case 35664:return pM;case 35665:return mM;case 35666:return gM;case 35674:return xM;case 35675:return _M;case 35676:return vM;case 5124:case 35670:return yM;case 35667:case 35671:return MM;case 35668:case 35672:return SM;case 35669:case 35673:return bM;case 5125:return wM;case 36294:return TM;case 36295:return AM;case 36296:return EM;case 35678:case 36198:case 36298:case 36306:case 35682:return RM;case 35679:case 36299:case 36307:return CM;case 35680:case 36300:case 36308:case 36293:return IM;case 36289:case 36303:case 36311:case 36292:return PM}}function DM(s,t){s.uniform1fv(this.addr,t)}function NM(s,t){let e=ho(t,this.size,2);s.uniform2fv(this.addr,e)}function UM(s,t){let e=ho(t,this.size,3);s.uniform3fv(this.addr,e)}function FM(s,t){let e=ho(t,this.size,4);s.uniform4fv(this.addr,e)}function zM(s,t){let e=ho(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function OM(s,t){let e=ho(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function BM(s,t){let e=ho(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function GM(s,t){s.uniform1iv(this.addr,t)}function kM(s,t){s.uniform2iv(this.addr,t)}function VM(s,t){s.uniform3iv(this.addr,t)}function HM(s,t){s.uniform4iv(this.addr,t)}function WM(s,t){s.uniform1uiv(this.addr,t)}function XM(s,t){s.uniform2uiv(this.addr,t)}function qM(s,t){s.uniform3uiv(this.addr,t)}function YM(s,t){s.uniform4uiv(this.addr,t)}function ZM(s,t,e){let n=this.cache,i=t.length,r=pf(e,i);Dn(n,r)||(s.uniform1iv(this.addr,r),Nn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=mf(Pg):a=Ig;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function JM(s,t,e){let n=this.cache,i=t.length,r=pf(e,i);Dn(n,r)||(s.uniform1iv(this.addr,r),Nn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Ng,r[a])}function jM(s,t,e){let n=this.cache,i=t.length,r=pf(e,i);Dn(n,r)||(s.uniform1iv(this.addr,r),Nn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=mf(Lg):a=Ug;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function KM(s,t,e){let n=this.cache,i=t.length,r=pf(e,i);Dn(n,r)||(s.uniform1iv(this.addr,r),Nn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Dg,r[a])}function $M(s){switch(s){case 5126:return DM;case 35664:return NM;case 35665:return UM;case 35666:return FM;case 35674:return zM;case 35675:return OM;case 35676:return BM;case 5124:case 35670:return GM;case 35667:case 35671:return kM;case 35668:case 35672:return VM;case 35669:case 35673:return HM;case 5125:return WM;case 36294:return XM;case 36295:return qM;case 36296:return YM;case 35678:case 36198:case 36298:case 36306:case 35682:return ZM;case 35679:case 36299:case 36307:return JM;case 35680:case 36300:case 36308:case 36293:return jM;case 36289:case 36303:case 36311:case 36292:return KM}}var yp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=LM(e.type)}},Mp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$M(e.type)}},Sp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},xp=/(\w+)(\])?(\[|\.)?/g;function pg(s,t){s.seq.push(t),s.map[t.id]=t}function QM(s,t,e){let n=s.name,i=n.length;for(xp.lastIndex=0;;){let r=xp.exec(n),a=xp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){pg(e,c===void 0?new yp(o,s,t):new Mp(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Sp(o),pg(e,u)),e=u}}}var oo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);QM(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function mg(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var tS=37297,eS=0;function nS(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var gg=new Ie;function iS(s){Xe._getMatrix(gg,Xe.workingColorSpace,s);let t=`mat3( ${gg.elements.map(e=>e.toFixed(4))} )`;switch(Xe.getTransfer(s)){case Aa:return[t,"LinearTransferOETF"];case Qe:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function xg(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+nS(s.getShaderSource(t),o)}else return r}function sS(s,t){let e=iS(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var rS={[ku]:"Linear",[Vu]:"Reinhard",[Hu]:"Cineon",[Wu]:"ACESFilmic",[qu]:"AgX",[Yu]:"Neutral",[Xu]:"Custom"};function aS(s,t){let e=rS[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var uf=new I;function oS(){Xe.getLuminanceCoefficients(uf);let s=uf.x.toFixed(4),t=uf.y.toFixed(4),e=uf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ac).join(`
`)}function cS(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hS(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ac(s){return s!==""}function _g(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vg(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uS=/^[ \t]*#include +<([\w\d./]+)>/gm;function bp(s){return s.replace(uS,fS)}function fS(s,t){let e=Ve[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bp(e)}var dS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yg(s){return s.replace(dS,pS)}function pS(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Mg(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var mS={[Qs]:"SHADOWMAP_TYPE_PCF",[Vr]:"SHADOWMAP_TYPE_VSM"};function gS(s){return mS[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xS={[as]:"ENVMAP_MODE_REFRACTION"};function _S(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":xS[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vS={[$a]:"ENVMAP_BLENDING_MULTIPLY",[Od]:"ENVMAP_BLENDING_MIX",[Bd]:"ENVMAP_BLENDING_ADD"};function yS(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":vS[s.combine]||"ENVMAP_BLENDING_NONE"}function MS(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=gS(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_S(e),u=yS(e),f=lS(e),p=cS(r),d=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ac).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ac).join(`
`),m.length>0&&(m+=`
`)):(x=[Mg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ac).join(`
`),m=[Mg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?Ve.tonemapping_pars_fragment:"",e.toneMapping!==_i?aS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,sS("linearToOutputTexel",e.outputColorSpace),oS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ac).join(`
`)),a=bp(a),a=_g(a,e),a=vg(a,e),o=bp(o),o=_g(o,e),o=vg(o,e),a=yg(a),o=yg(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===of?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===of?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,S=g+m+o,M=mg(i,i.VERTEX_SHADER,v),R=mg(i,i.FRAGMENT_SHADER,S);i.attachShader(d,M),i.attachShader(d,R),e.index0AttributeName!==void 0?i.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(d,0,"position"),i.linkProgram(d);function A(C){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(d)||"",H=i.getShaderInfoLog(M)||"",k=i.getShaderInfoLog(R)||"",Q=z.trim(),rt=H.trim(),ht=k.trim(),st=!0,_t=!0;if(i.getProgramParameter(d,i.LINK_STATUS)===!1)if(st=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,d,M,R);else{let pt=xg(i,M,"vertex"),bt=xg(i,R,"fragment");ge("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(d,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+Q+`
`+pt+`
`+bt)}else Q!==""?ae("WebGLProgram: Program Info Log:",Q):(rt===""||ht==="")&&(_t=!1);_t&&(C.diagnostics={runnable:st,programLog:Q,vertexShader:{log:rt,prefix:x},fragmentShader:{log:ht,prefix:m}})}i.deleteShader(M),i.deleteShader(R),_=new oo(i,d),T=hS(i,d)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(d,tS)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=eS++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=M,this.fragmentShader=R,this}var SS=0,wp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Tp(t),e.set(t,n)),n}},Tp=class{constructor(t){this.id=SS++,this.code=t,this.usedTimes=0}};function bS(s){return s===As||s===ro||s===ao}function wS(s,t,e,n,i,r){let a=new br,o=new wp,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function d(_,T,P,C,z,H){let k=C.fog,Q=z.geometry,rt=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,ht=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,st=t.get(_.envMap||rt,ht),_t=f[_.type],pt=n.precision;_.precision!==null&&(pt=n.getMaxPrecision(_.precision),pt!==_.precision&&ae("WebGLProgram.getParameters:",_.precision,"not supported, using",pt,"instead."));let bt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ft=bt!==void 0?bt.length:0,se=0;Q.morphAttributes.position!==void 0&&(se=1),Q.morphAttributes.normal!==void 0&&(se=2),Q.morphAttributes.color!==void 0&&(se=3);let ve,U,Ot,re;if(_t){let ie=Ji[_t];ve=ie.vertexShader,U=ie.fragmentShader}else{ve=_.vertexShader,U=_.fragmentShader;let ie=o.getVertexShaderStage(_),Be=o.getFragmentShaderStage(_);o.update(_,ie,Be),Ot=ie.id,re=Be.id}let oe=s.getRenderTarget(),Bt=s.state.buffers.depth.getReversed(),ce=z.isInstancedMesh===!0,tt=z.isBatchedMesh===!0,Kt=!!_.map,Xt=!!_.matcap,Ue=!!st,Mt=Ue&&st.isPMREMTexture===!0,Ht=!!_.aoMap,Ut=!!_.lightMap,O=!!_.bumpMap&&_.wireframe===!1,b=!!_.normalMap,N=!!_.displacementMap,B=!!_.emissiveMap,Z=!!_.metalnessMap,nt=!!_.roughnessMap,K=_.anisotropy>0,D=_.clearcoat>0,At=_.diffuseRoughness>0,ft=_.dispersion>0,mt=_.retroreflectivity>0,X=_.iridescence>0,Y=_.sheen>0,$=_.transmission>0,W=K&&!!_.anisotropyMap,w=D&&!!_.clearcoatMap,y=D&&!!_.clearcoatNormalMap,G=D&&!!_.clearcoatRoughnessMap,J=At&&!!_.diffuseRoughnessMap,ot=X&&!!_.iridescenceMap,vt=X&&!!_.iridescenceThicknessMap,Ct=Y&&!!_.sheenColorMap,lt=Y&&!!_.sheenRoughnessMap,gt=!!_.specularMap,qt=!!_.specularColorMap,fe=!!_.specularIntensityMap,F=$&&!!_.transmissionMap,dt=$&&!!_.thicknessMap,xt=!!_.gradientMap,zt=!!_.alphaMap,Zt=_.alphaTest>0,Jt=!!_.alphaHash,we=!!_.extensions,Pt=_i;_.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Pt=s.toneMapping);let Ne=Mt?st.isCompressedCubeTexture?st.image[0].mipmaps:st.mipmaps:null,de={shaderID:_t,shaderType:_.type,shaderName:_.name,vertexShader:ve,fragmentShader:U,defines:_.defines,customVertexShaderID:Ot,customFragmentShaderID:re,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:pt,batching:tt,batchingColor:tt&&z._colorsTexture!==null,instancing:ce,instancingColor:ce&&z.instanceColor!==null,instancingMorph:ce&&z.morphTexture!==null,outputColorSpace:oe===null?s.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Kt,matcap:Xt,envMap:Ue,envMapMode:Ue&&st.mapping,envMapPMREM:Mt,envMapMaxLod:Mt?Ne.length-1:null,envMapSize:Mt?Ne[0].width:null,aoMap:Ht,lightMap:Ut,bumpMap:O,normalMap:b,displacementMap:N,emissiveMap:B,normalMapObjectSpace:b&&_.normalMapType===Zd,normalMapTangentSpace:b&&_.normalMapType===ls,packedNormalMap:b&&_.normalMapType===ls&&bS(_.normalMap.format),metalnessMap:Z,roughnessMap:nt,anisotropy:K,anisotropyMap:W,clearcoat:D,clearcoatMap:w,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:At,diffuseRoughnessMap:J,dispersion:ft,retroreflection:mt,iridescence:X,iridescenceMap:ot,iridescenceThicknessMap:vt,sheen:Y,sheenColorMap:Ct,sheenRoughnessMap:lt,specularMap:gt,specularColorMap:qt,specularIntensityMap:fe,transmission:$,transmissionMap:F,thicknessMap:dt,gradientMap:xt,opaque:_.transparent===!1&&_.blending===Hr&&_.alphaToCoverage===!1,alphaMap:zt,alphaTest:Zt,alphaHash:Jt,combine:_.combine,mapUv:Kt&&p(_.map.channel),aoMapUv:Ht&&p(_.aoMap.channel),lightMapUv:Ut&&p(_.lightMap.channel),bumpMapUv:O&&p(_.bumpMap.channel),normalMapUv:b&&p(_.normalMap.channel),displacementMapUv:N&&p(_.displacementMap.channel),emissiveMapUv:B&&p(_.emissiveMap.channel),metalnessMapUv:Z&&p(_.metalnessMap.channel),roughnessMapUv:nt&&p(_.roughnessMap.channel),anisotropyMapUv:W&&p(_.anisotropyMap.channel),clearcoatMapUv:w&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:lt&&p(_.sheenRoughnessMap.channel),specularMapUv:gt&&p(_.specularMap.channel),specularColorMapUv:qt&&p(_.specularColorMap.channel),specularIntensityMapUv:fe&&p(_.specularIntensityMap.channel),transmissionMapUv:F&&p(_.transmissionMap.channel),thicknessMapUv:dt&&p(_.thicknessMap.channel),alphaMapUv:zt&&p(_.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(b||K),vertexNormals:!!Q.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Q.attributes.uv&&(Kt||zt),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||Q.attributes.normal===void 0&&b===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Bt,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:Q.attributes.position!==void 0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Ft,morphTextureStride:se,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(ie=>ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Pt,decodeVideoTexture:Kt&&_.map.isVideoTexture===!0&&Xe.getTransfer(_.map.colorSpace)===Qe,decodeVideoTextureEmissive:B&&_.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(_.emissiveMap.colorSpace)===Qe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===An,flipSided:_.side===Tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:we&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&_.extensions.multiDraw===!0||tt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return de.vertexUv1s=l.has(1),de.vertexUv2s=l.has(2),de.vertexUv3s=l.has(3),l.clear(),de}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)T.push(P),T.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(T,_),g(T,_)),T.push(_.customProgramCacheKey),T.join()}function m(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function g(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let T=f[_.type],P;if(T){let C=Ji[T];P=lp.clone(C.uniforms)}else P=_.uniforms;return P}function S(_,T){let P=h.get(T);return P!==void 0?++P.usedTimes:(P=new MS(s,T,_,i),c.push(P),h.set(T,P)),P}function M(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function A(){o.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:A}}function TS(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function AS(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Sg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function bg(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,d,x,m,g){let v=s[t];return v===void 0?(v={id:f.id,object:f,geometry:p,material:d,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},s[t]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=d,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=g),t++,v}function l(f,p,d,x,m,g,v){v.reversedDepth===!0&&(m=-m);let S=o(f,p,d,x,m,g);d.transmission>0?n.push(S):d.transparent===!0?i.push(S):e.push(S)}function c(f,p,d,x,m,g){let v=o(f,p,d,x,m,g);d.transmission>0?n.unshift(v):d.transparent===!0?i.unshift(v):e.unshift(v)}function h(f,p){e.length>1&&e.sort(f||AS),n.length>1&&n.sort(p||Sg),i.length>1&&i.sort(p||Sg)}function u(){for(let f=t,p=s.length;f<p;f++){let d=s[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function ES(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new bg,s.set(n,[a])):i>=r.length?(a=new bg,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function RS(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new Dt};break;case"SpotLight":e={position:new I,direction:new I,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function CS(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var IS=0;function PS(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function LS(s){let t=new RS,e=CS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new I,r=new Re,a=new Re;function o(c){let h=0,u=0,f=0,p=0,d=0,x=0,m=0,g=0,v=0,S=0,M=0,R=0,A=0,_=0,T=0,P=0;c.sort(PS);for(let z=0,H=c.length;z<H;z++){let k=c[z],Q=k.color,rt=k.intensity,ht=k.distance,st=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===As?st=k.shadow.map.texture:st=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=Q.r*rt,u+=Q.g*rt,f+=Q.b*rt;else if(k.isSunLight){let _t=t.get(k);if(_t.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let pt=k.shadow,bt=e.get(k);bt.shadowIntensity=pt.intensity,bt.shadowBias=pt.bias,bt.shadowNormalBias=pt.normalBias,bt.shadowRadius=pt.radius,bt.shadowMapSize.copy(pt.mapSize).multiply(pt.getFrameExtents()),n.sunShadow[d]=bt,n.sunShadowMap[d]=st;let Ft=pt.getViewportCount();for(let se=0;se<Ft;se++)n.sunShadowMatrix[x+se]=pt.getMatrix(se),n.sunShadowCascade[x+se]=pt._cascadeData[se];x+=Ft,d++}n.sun[p]=_t,p++}else if(k.isDirectionalLight){let _t=t.get(k);if(_t.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let pt=k.shadow,bt=e.get(k);bt.shadowIntensity=pt.intensity,bt.shadowBias=pt.bias,bt.shadowNormalBias=pt.normalBias,bt.shadowRadius=pt.radius,bt.shadowMapSize=pt.mapSize,n.directionalShadow[m]=bt,n.directionalShadowMap[m]=st,n.directionalShadowMatrix[m]=k.shadow.matrix,R++}n.directional[m]=_t,m++}else if(k.isSpotLight){let _t=t.get(k);_t.position.setFromMatrixPosition(k.matrixWorld),_t.color.copy(Q).multiplyScalar(rt),_t.distance=ht,_t.coneCos=Math.cos(k.angle),_t.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),_t.decay=k.decay,n.spot[v]=_t;let pt=k.shadow;if(k.map&&(n.spotLightMap[T]=k.map,T++,pt.updateMatrices(k),k.castShadow&&P++),n.spotLightMatrix[v]=pt.matrix,k.castShadow){let bt=e.get(k);bt.shadowIntensity=pt.intensity,bt.shadowBias=pt.bias,bt.shadowNormalBias=pt.normalBias,bt.shadowRadius=pt.radius,bt.shadowMapSize=pt.mapSize,n.spotShadow[v]=bt,n.spotShadowMap[v]=st,_++}v++}else if(k.isRectAreaLight){let _t=t.get(k);_t.color.copy(Q).multiplyScalar(rt),_t.halfWidth.set(k.width*.5,0,0),_t.halfHeight.set(0,k.height*.5,0),n.rectArea[S]=_t,S++}else if(k.isPointLight){let _t=t.get(k);if(_t.color.copy(k.color).multiplyScalar(k.intensity),_t.distance=k.distance,_t.decay=k.decay,k.castShadow){let pt=k.shadow,bt=e.get(k);bt.shadowIntensity=pt.intensity,bt.shadowBias=pt.bias,bt.shadowNormalBias=pt.normalBias,bt.shadowRadius=pt.radius,bt.shadowMapSize=pt.mapSize,bt.shadowCameraNear=pt.camera.near,bt.shadowCameraFar=pt.camera.far,n.pointShadow[g]=bt,n.pointShadowMap[g]=st,n.pointShadowMatrix[g]=k.shadow.matrix,A++}n.point[g]=_t,g++}else if(k.isHemisphereLight){let _t=t.get(k);_t.skyColor.copy(k.color).multiplyScalar(rt),_t.groundColor.copy(k.groundColor).multiplyScalar(rt),n.hemi[M]=_t,M++}}S>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.sunLength!==p||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==S||C.hemiLength!==M||C.numSunShadows!==d||C.numDirectionalShadows!==R||C.numPointShadows!==A||C.numSpotShadows!==_||C.numSpotMaps!==T)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=g,n.hemi.length=M,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-P,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=P,C.sunLength=p,C.directionalLength=m,C.pointLength=g,C.spotLength=v,C.rectAreaLength=S,C.hemiLength=M,C.numSunShadows=d,C.numDirectionalShadows=R,C.numPointShadows=A,C.numSpotShadows=_,C.numSpotMaps=T,n.version=IS++)}function l(c,h){let u=0,f=0,p=0,d=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let R=n.directional[f];R.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(g),f++}else if(M.isSpotLight){let R=n.spot[d];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let R=n.rectArea[x];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let R=n.point[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function wg(s){let t=new LS(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function DS(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new wg(s),t.set(i,[o])):r>=a.length?(o=new wg(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var NS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,US=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,FS=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],zS=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Tg=new Re,Tc=new I,_p=new I;function OS(s,t,e){let n=new es,i=new Tt,r=new Tt,a=new Ye,o=new Ha,l=new Wa,c={},h=e.maxTextureSize,u={[Yi]:Tn,[Tn]:Yi,[An]:An},f=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:NS,fragmentShader:US}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new Se;d.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ae(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qs;let g=this.type;this.render=function(A,_,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===vd&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qs);let P=s.getRenderTarget(),C=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),H=s.state;H.setBlending(tr),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let k=g!==this.type;k&&_.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(rt=>rt.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,rt=A.length;Q<rt;Q++){let ht=A[Q],st=ht.shadow;if(st===void 0){ae("WebGLShadowMap:",ht,"has no shadow.");continue}if(st.autoUpdate===!1&&st.needsUpdate===!1)continue;i.copy(st.mapSize);let _t=st.getFrameExtents();i.multiply(_t),r.copy(st.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/_t.x),i.x=r.x*_t.x,st.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/_t.y),i.y=r.y*_t.y,st.mapSize.y=r.y));let pt=s.state.buffers.depth.getReversed();if(st.camera._reversedDepth=pt,st.map===null||k===!0){if(st.map!==null&&(st.map.depthTexture!==null&&(st.map.depthTexture.dispose(),st.map.depthTexture=null),st.map.dispose()),this.type===Vr){if(ht.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}st.map=new qn(i.x,i.y,{format:As,type:Ri,minFilter:qe,magFilter:qe,generateMipmaps:!1}),st.map.texture.name=ht.name+".shadowMap",st.map.depthTexture=new is(i.x,i.y,Pn),st.map.depthTexture.name=ht.name+".shadowMapDepth",st.map.depthTexture.format=Bi,st.map.depthTexture.compareFunction=null,st.map.depthTexture.minFilter=sn,st.map.depthTexture.magFilter=sn}else ht.isPointLight?(st.map=new lo(i.x),st.map.depthTexture=new La(i.x,vi)):(st.map=new qn(i.x,i.y),st.map.depthTexture=new is(i.x,i.y,vi)),st.map.depthTexture.name=ht.name+".shadowMap",st.map.depthTexture.format=Bi,this.type===Qs?(st.map.depthTexture.compareFunction=pt?sf:nf,st.map.depthTexture.minFilter=qe,st.map.depthTexture.magFilter=qe):(st.map.depthTexture.compareFunction=null,st.map.depthTexture.minFilter=sn,st.map.depthTexture.magFilter=sn);st.camera.updateProjectionMatrix()}st.map.isWebGLCubeRenderTarget!==!0&&(st.map.width!==i.x||st.map.height!==i.y)&&st.map.setSize(i.x,i.y);let bt=st.map.isWebGLCubeRenderTarget?6:st.getViewportCount();ht.isPointLight!==!0&&st.updateMatrices(ht,T);let Ft=(st.camera.layers.mask&4294967294)!==0?st.camera.layers:T.layers;for(let se=0;se<bt;se++){let ve=st.getCamera(se);if(ht.isPointLight){let U=st.camera,Ot=st.matrix,re=ht.distance||U.far;re!==U.far&&(U.far=re,U.updateProjectionMatrix()),Tc.setFromMatrixPosition(ht.matrixWorld),U.position.copy(Tc),_p.copy(U.position),_p.add(FS[se]),U.up.copy(zS[se]),U.lookAt(_p),U.updateMatrixWorld(),Ot.makeTranslation(-Tc.x,-Tc.y,-Tc.z),Tg.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),st._frustum.setFromProjectionMatrix(Tg,U.coordinateSystem,U.reversedDepth)}if(st.map.isWebGLCubeRenderTarget)s.setRenderTarget(st.map,se),s.clear();else{se===0&&(s.setRenderTarget(st.map),s.clear());let U=st.getViewport(se);a.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),H.viewport(a)}n=st.getFrustum(se),M(_,T,ve,ht,Ft,this.type)}st.isPointLightShadow!==!0&&this.type===Vr&&v(st,T),st.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(P,C,z)};function v(A,_){let T=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new qn(i.x,i.y,{format:As,type:Ri}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(_,null,T,f,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(_,null,T,p,x,null)}function S(A,_,T,P){let C=null,z=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(z!==void 0)C=z;else if(C=T.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let H=C.uuid,k=_.uuid,Q=c[H];Q===void 0&&(Q={},c[H]=Q);let rt=Q[k];rt===void 0&&(rt=C.clone(),Q[k]=rt,_.addEventListener("dispose",R)),C=rt}if(C.visible=_.visible,C.wireframe=_.wireframe,P===Vr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:u[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let H=s.properties.get(C);H.light=T}return C}function M(A,_,T,P,C,z){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&z===Vr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let Q=t.update(A),rt=A.material;if(Array.isArray(rt)){let ht=Q.groups;for(let st=0,_t=ht.length;st<_t;st++){let pt=ht[st],bt=rt[pt.materialIndex];if(bt&&bt.visible){let Ft=S(A,bt,P,z);A.onBeforeShadow(s,A,_,T,Q,Ft,pt),s.renderBufferDirect(T,null,Q,Ft,A,pt),A.onAfterShadow(s,A,_,T,Q,Ft,pt)}}}else if(rt.visible){let ht=S(A,rt,P,z);A.onBeforeShadow(s,A,_,T,Q,ht,null),s.renderBufferDirect(T,null,Q,ht,A,null),A.onAfterShadow(s,A,_,T,Q,ht,null)}}let k=A.children;for(let Q=0,rt=k.length;Q<rt;Q++)M(k[Q],_,T,P,C,z)}function R(A){A.target.removeEventListener("dispose",R);for(let T in c){let P=c[T],C=A.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function BS(s,t){function e(){let F=!1,dt=new Ye,xt=null,zt=new Ye(0,0,0,0);return{setMask:function(Zt){xt!==Zt&&!F&&(s.colorMask(Zt,Zt,Zt,Zt),xt=Zt)},setLocked:function(Zt){F=Zt},setClear:function(Zt,Jt,we,Pt,Ne){Ne===!0&&(Zt*=Pt,Jt*=Pt,we*=Pt),dt.set(Zt,Jt,we,Pt),zt.equals(dt)===!1&&(s.clearColor(Zt,Jt,we,Pt),zt.copy(dt))},reset:function(){F=!1,xt=null,zt.set(-1,0,0,0)}}}function n(){let F=!1,dt=!1,xt=null,zt=null,Zt=null;return{setReversed:function(Jt){if(dt!==Jt){let we=t.get("EXT_clip_control");Jt?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),dt=Jt;let Pt=Zt;Zt=null,this.setClear(Pt)}},getReversed:function(){return dt},setTest:function(Jt){Jt?Bt(s.DEPTH_TEST):ce(s.DEPTH_TEST)},setMask:function(Jt){xt!==Jt&&!F&&(s.depthMask(Jt),xt=Jt)},setFunc:function(Jt){if(dt&&(Jt=Z0[Jt]),zt!==Jt){switch(Jt){case Do:s.depthFunc(s.NEVER);break;case No:s.depthFunc(s.ALWAYS);break;case Uo:s.depthFunc(s.LESS);break;case vr:s.depthFunc(s.LEQUAL);break;case Fo:s.depthFunc(s.EQUAL);break;case zo:s.depthFunc(s.GEQUAL);break;case Oo:s.depthFunc(s.GREATER);break;case Bo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}zt=Jt}},setLocked:function(Jt){F=Jt},setClear:function(Jt){Zt!==Jt&&(Zt=Jt,dt&&(Jt=1-Jt),s.clearDepth(Jt))},reset:function(){F=!1,xt=null,zt=null,Zt=null,dt=!1}}}function i(){let F=!1,dt=null,xt=null,zt=null,Zt=null,Jt=null,we=null,Pt=null,Ne=null;return{setTest:function(de){F||(de?Bt(s.STENCIL_TEST):ce(s.STENCIL_TEST))},setMask:function(de){dt!==de&&!F&&(s.stencilMask(de),dt=de)},setFunc:function(de,ie,Be){(xt!==de||zt!==ie||Zt!==Be)&&(s.stencilFunc(de,ie,Be),xt=de,zt=ie,Zt=Be)},setOp:function(de,ie,Be){(Jt!==de||we!==ie||Pt!==Be)&&(s.stencilOp(de,ie,Be),Jt=de,we=ie,Pt=Be)},setLocked:function(de){F=de},setClear:function(de){Ne!==de&&(s.clearStencil(de),Ne=de)},reset:function(){F=!1,dt=null,xt=null,zt=null,Zt=null,Jt=null,we=null,Pt=null,Ne=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,d=[],x=null,m=!1,g=null,v=null,S=null,M=null,R=null,A=null,_=null,T=new Dt(0,0,0),P=0,C=!1,z=null,H=null,k=null,Q=null,rt=null,ht=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),st=!1,_t=0,pt=s.getParameter(s.VERSION);pt.indexOf("WebGL")!==-1?(_t=parseFloat(/^WebGL (\d)/.exec(pt)[1]),st=_t>=1):pt.indexOf("OpenGL ES")!==-1&&(_t=parseFloat(/^OpenGL ES (\d)/.exec(pt)[1]),st=_t>=2);let bt=null,Ft={},se=s.getParameter(s.SCISSOR_BOX),ve=s.getParameter(s.VIEWPORT),U=new Ye().fromArray(se),Ot=new Ye().fromArray(ve);function re(F,dt,xt,zt){let Zt=new Uint8Array(4),Jt=s.createTexture();s.bindTexture(F,Jt),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let we=0;we<xt;we++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(dt,0,s.RGBA,1,1,zt,0,s.RGBA,s.UNSIGNED_BYTE,Zt):s.texImage2D(dt+we,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Zt);return Jt}let oe={};oe[s.TEXTURE_2D]=re(s.TEXTURE_2D,s.TEXTURE_2D,1),oe[s.TEXTURE_CUBE_MAP]=re(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[s.TEXTURE_2D_ARRAY]=re(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),oe[s.TEXTURE_3D]=re(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Bt(s.DEPTH_TEST),a.setFunc(vr),b(!1),N(Uu),Bt(s.CULL_FACE),Ut(tr);function Bt(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function ce(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function tt(F,dt){return F===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===dt&&f[s.READ_FRAMEBUFFER]===dt?!1:(s.bindFramebuffer(s.FRAMEBUFFER,dt),f[s.DRAW_FRAMEBUFFER]=dt,f[s.READ_FRAMEBUFFER]=dt,!0):f[F]===dt?!1:(s.bindFramebuffer(F,dt),f[F]=dt,!0)}function Kt(F){return F===s.FRAMEBUFFER&&(F=s.DRAW_FRAMEBUFFER),f[F]||null}function Xt(F,dt){let xt=d,zt=!1;if(F){xt=p.get(dt),xt===void 0&&(xt=[],p.set(dt,xt));let Zt=F.textures;if(xt.length!==Zt.length||xt[0]!==s.COLOR_ATTACHMENT0){for(let Jt=0,we=Zt.length;Jt<we;Jt++)xt[Jt]=s.COLOR_ATTACHMENT0+Jt;xt.length=Zt.length,zt=!0}}else xt[0]!==s.BACK&&(xt[0]=s.BACK,zt=!0);zt&&s.drawBuffers(xt)}function Ue(F){return x!==F?(s.useProgram(F),x=F,!0):!1}let Mt={[er]:s.FUNC_ADD,[Md]:s.FUNC_SUBTRACT,[Sd]:s.FUNC_REVERSE_SUBTRACT};Mt[bd]=s.MIN,Mt[wd]=s.MAX;let Ht={[Td]:s.ZERO,[Ad]:s.ONE,[Ed]:s.SRC_COLOR,[Bu]:s.SRC_ALPHA,[Dd]:s.SRC_ALPHA_SATURATE,[Pd]:s.DST_COLOR,[Cd]:s.DST_ALPHA,[Rd]:s.ONE_MINUS_SRC_COLOR,[Gu]:s.ONE_MINUS_SRC_ALPHA,[Ld]:s.ONE_MINUS_DST_COLOR,[Id]:s.ONE_MINUS_DST_ALPHA,[Nd]:s.CONSTANT_COLOR,[Ud]:s.ONE_MINUS_CONSTANT_COLOR,[Fd]:s.CONSTANT_ALPHA,[zd]:s.ONE_MINUS_CONSTANT_ALPHA};function Ut(F,dt,xt,zt,Zt,Jt,we,Pt,Ne,de){if(F===tr){m===!0&&(ce(s.BLEND),m=!1);return}if(m===!1&&(Bt(s.BLEND),m=!0),F!==yd){if(F!==g||de!==C){if((v!==er||R!==er)&&(s.blendEquation(s.FUNC_ADD),v=er,R=er),de)switch(F){case Hr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fu:s.blendFunc(s.ONE,s.ONE);break;case zu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ou:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ge("WebGLState: Invalid blending: ",F);break}else switch(F){case Hr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case zu:ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ou:ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ge("WebGLState: Invalid blending: ",F);break}S=null,M=null,A=null,_=null,T.set(0,0,0),P=0,g=F,C=de}return}Zt=Zt||dt,Jt=Jt||xt,we=we||zt,(dt!==v||Zt!==R)&&(s.blendEquationSeparate(Mt[dt],Mt[Zt]),v=dt,R=Zt),(xt!==S||zt!==M||Jt!==A||we!==_)&&(s.blendFuncSeparate(Ht[xt],Ht[zt],Ht[Jt],Ht[we]),S=xt,M=zt,A=Jt,_=we),(Pt.equals(T)===!1||Ne!==P)&&(s.blendColor(Pt.r,Pt.g,Pt.b,Ne),T.copy(Pt),P=Ne),g=F,C=!1}function O(F,dt){F.side===An?ce(s.CULL_FACE):Bt(s.CULL_FACE);let xt=F.side===Tn;dt&&(xt=!xt),b(xt),F.blending===Hr&&F.transparent===!1?Ut(tr):Ut(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let zt=F.stencilWrite;o.setTest(zt),zt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Z(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Bt(s.SAMPLE_ALPHA_TO_COVERAGE):ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function b(F){z!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),z=F)}function N(F){F!==xd?(Bt(s.CULL_FACE),F!==H&&(F===Uu?s.cullFace(s.BACK):F===_d?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ce(s.CULL_FACE),H=F}function B(F){F!==k&&(st&&s.lineWidth(F),k=F)}function Z(F,dt,xt){F?(Bt(s.POLYGON_OFFSET_FILL),(Q!==dt||rt!==xt)&&(Q=dt,rt=xt,a.getReversed()&&(dt=-dt,xt=-xt),s.polygonOffset(dt,xt))):ce(s.POLYGON_OFFSET_FILL)}function nt(F){F?Bt(s.SCISSOR_TEST):ce(s.SCISSOR_TEST)}function K(F){F===void 0&&(F=s.TEXTURE0+ht-1),bt!==F&&(s.activeTexture(F),bt=F)}function D(F,dt,xt){xt===void 0&&(bt===null?xt=s.TEXTURE0+ht-1:xt=bt);let zt=Ft[xt];zt===void 0&&(zt={type:void 0,texture:void 0},Ft[xt]=zt),(zt.type!==F||zt.texture!==dt)&&(bt!==xt&&(s.activeTexture(xt),bt=xt),s.bindTexture(F,dt||oe[F]),zt.type=F,zt.texture=dt)}function At(){let F=Ft[bt];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ft(){try{s.compressedTexImage2D(...arguments)}catch(F){ge("WebGLState:",F)}}function mt(){try{s.compressedTexImage3D(...arguments)}catch(F){ge("WebGLState:",F)}}function X(){try{s.texSubImage2D(...arguments)}catch(F){ge("WebGLState:",F)}}function Y(){try{s.texSubImage3D(...arguments)}catch(F){ge("WebGLState:",F)}}function $(){try{s.compressedTexSubImage2D(...arguments)}catch(F){ge("WebGLState:",F)}}function W(){try{s.compressedTexSubImage3D(...arguments)}catch(F){ge("WebGLState:",F)}}function w(){try{s.texStorage2D(...arguments)}catch(F){ge("WebGLState:",F)}}function y(){try{s.texStorage3D(...arguments)}catch(F){ge("WebGLState:",F)}}function G(){try{s.texImage2D(...arguments)}catch(F){ge("WebGLState:",F)}}function J(){try{s.texImage3D(...arguments)}catch(F){ge("WebGLState:",F)}}function ot(F){return u[F]!==void 0?u[F]:s.getParameter(F)}function vt(F,dt){u[F]!==dt&&(s.pixelStorei(F,dt),u[F]=dt)}function Ct(F){U.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),U.copy(F))}function lt(F){Ot.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),Ot.copy(F))}function gt(F,dt){let xt=c.get(dt);xt===void 0&&(xt=new WeakMap,c.set(dt,xt));let zt=xt.get(F);zt===void 0&&(zt=s.getUniformBlockIndex(dt,F.name),s.uniformBlockBinding(dt,zt,zt),xt.set(F,zt))}function qt(F,dt,xt){let Zt=c.get(dt).get(F);l[Zt]!==xt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Zt,xt),l[Zt]=xt)}function fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},bt=null,Ft={},f={},l={},p=new WeakMap,d=[],x=null,m=!1,g=null,v=null,S=null,M=null,R=null,A=null,_=null,T=new Dt(0,0,0),P=0,C=!1,z=null,H=null,k=null,Q=null,rt=null,U.set(0,0,s.canvas.width,s.canvas.height),Ot.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Bt,disable:ce,bindFramebuffer:tt,getBoundFramebuffer:Kt,drawBuffers:Xt,useProgram:Ue,setBlending:Ut,setMaterial:O,setFlipSided:b,setCullFace:N,setLineWidth:B,setPolygonOffset:Z,setScissorTest:nt,activeTexture:K,bindTexture:D,unbindTexture:At,compressedTexImage2D:ft,compressedTexImage3D:mt,texImage2D:G,texImage3D:J,pixelStorei:vt,getParameter:ot,updateUBOMapping:gt,uniformBlockBinding:qt,texStorage2D:w,texStorage3D:y,texSubImage2D:X,texSubImage3D:Y,compressedTexSubImage2D:$,compressedTexSubImage3D:W,scissor:Ct,viewport:lt,reset:fe}}function GS(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,x=new FinalizationRegistry(w=>d.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,y){return m?new OffscreenCanvas(w,y):Ea("canvas")}function v(w,y,G){let J=1,ot=W(w);if((ot.width>G||ot.height>G)&&(J=G/Math.max(ot.width,ot.height)),J<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let vt=Math.floor(J*ot.width),Ct=Math.floor(J*ot.height);f===void 0&&(f=g(vt,Ct));let lt=y?g(vt,Ct):f;return lt.width=vt,lt.height=Ct,lt.getContext("2d").drawImage(w,0,0,vt,Ct),ae("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+vt+"x"+Ct+")."),lt}else return"data"in w&&ae("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),w;return w}function S(w){return w.type===Pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function M(w){s.generateMipmap(w)}function R(w){return w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?s.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(w,y,G,J,ot,vt=!1){if(w!==null){if(s[w]!==void 0)return s[w];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Ct;J&&(Ct=t.get("EXT_texture_norm16"),Ct||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=y;if(y===s.RED&&(G===s.FLOAT&&(lt=s.R32F),G===s.HALF_FLOAT&&(lt=s.R16F),G===s.UNSIGNED_BYTE&&(lt=s.R8),G===s.UNSIGNED_SHORT&&Ct&&(lt=Ct.R16_EXT),G===s.SHORT&&Ct&&(lt=Ct.R16_SNORM_EXT)),y===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(lt=s.R8UI),G===s.UNSIGNED_SHORT&&(lt=s.R16UI),G===s.UNSIGNED_INT&&(lt=s.R32UI),G===s.BYTE&&(lt=s.R8I),G===s.SHORT&&(lt=s.R16I),G===s.INT&&(lt=s.R32I)),y===s.RG&&(G===s.FLOAT&&(lt=s.RG32F),G===s.HALF_FLOAT&&(lt=s.RG16F),G===s.UNSIGNED_BYTE&&(lt=s.RG8),G===s.UNSIGNED_SHORT&&Ct&&(lt=Ct.RG16_EXT),G===s.SHORT&&Ct&&(lt=Ct.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(lt=s.RG8UI),G===s.UNSIGNED_SHORT&&(lt=s.RG16UI),G===s.UNSIGNED_INT&&(lt=s.RG32UI),G===s.BYTE&&(lt=s.RG8I),G===s.SHORT&&(lt=s.RG16I),G===s.INT&&(lt=s.RG32I)),y===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(lt=s.RGB8UI),G===s.UNSIGNED_SHORT&&(lt=s.RGB16UI),G===s.UNSIGNED_INT&&(lt=s.RGB32UI),G===s.BYTE&&(lt=s.RGB8I),G===s.SHORT&&(lt=s.RGB16I),G===s.INT&&(lt=s.RGB32I)),y===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(lt=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(lt=s.RGBA16UI),G===s.UNSIGNED_INT&&(lt=s.RGBA32UI),G===s.BYTE&&(lt=s.RGBA8I),G===s.SHORT&&(lt=s.RGBA16I),G===s.INT&&(lt=s.RGBA32I)),y===s.RGB&&(G===s.UNSIGNED_SHORT&&Ct&&(lt=Ct.RGB16_EXT),G===s.SHORT&&Ct&&(lt=Ct.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(lt=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(lt=s.R11F_G11F_B10F)),y===s.RGBA){let gt=vt?Aa:Xe.getTransfer(ot);G===s.FLOAT&&(lt=s.RGBA32F),G===s.HALF_FLOAT&&(lt=s.RGBA16F),G===s.UNSIGNED_BYTE&&(lt=gt===Qe?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&Ct&&(lt=Ct.RGBA16_EXT),G===s.SHORT&&Ct&&(lt=Ct.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(lt=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(lt=s.RGB5_A1)}return(lt===s.R16F||lt===s.R32F||lt===s.RG16F||lt===s.RG32F||lt===s.RGBA16F||lt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function _(w,y){let G;return w?y===null||y===vi||y===nr?G=s.DEPTH24_STENCIL8:y===Pn?G=s.DEPTH32F_STENCIL8:y===qr&&(G=s.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===vi||y===nr?G=s.DEPTH_COMPONENT24:y===Pn?G=s.DEPTH_COMPONENT32F:y===qr&&(G=s.DEPTH_COMPONENT16),G}function T(w,y){return S(w)===!0||w.isFramebufferTexture&&w.minFilter!==sn&&w.minFilter!==qe?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function P(w){let y=new WeakRef(w);n.get(w).__ref=y,d.add(y),x.register(w,y,y)}function C(w){let y=n.get(w).__ref;y!==void 0&&(d.delete(y),x.unregister(y))}function z(w){k(w.target)}function H(w){Q(w.target)}function k(w){w.removeEventListener("dispose",z),C(w),ht(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function Q(w){w.removeEventListener("dispose",H),C(w),_t(w)}function rt(){for(let w of d){let y=w.deref();y!==void 0&&(y.isRenderTarget===!0?Q(y):k(y))}d.clear(),u.clear()}function ht(w){let y=n.get(w);if(y.__webglInit===void 0)return;let G=w.source,J=p.get(G);if(J){let ot=J[y.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&st(w),Object.keys(J).length===0&&p.delete(G)}n.remove(w)}function st(w){let y=n.get(w);s.deleteTexture(y.__webglTexture);let G=w.source,J=p.get(G);delete J[y.__cacheKey],a.memory.textures--}function _t(w){let y=n.get(w);y.__depthDisposeCallback&&y.__depthDisposeCallback();let G=w.depthTexture;if(G&&G.renderTarget===w&&k(G),w.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(y.__webglFramebuffer[ot]))for(let vt=0;vt<y.__webglFramebuffer[ot].length;vt++)s.deleteFramebuffer(y.__webglFramebuffer[ot][vt]);else s.deleteFramebuffer(y.__webglFramebuffer[ot]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[ot])}else{if(Array.isArray(y.__webglFramebuffer))for(let ot=0;ot<y.__webglFramebuffer.length;ot++)s.deleteFramebuffer(y.__webglFramebuffer[ot]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ot=0;ot<y.__webglColorRenderbuffer.length;ot++)y.__webglColorRenderbuffer[ot]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[ot]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let J=w.textures;for(let ot=0,vt=J.length;ot<vt;ot++){let Ct=n.get(J[ot]);Ct.__webglTexture&&(s.deleteTexture(Ct.__webglTexture),a.memory.textures--),n.remove(J[ot])}n.remove(w)}let pt=0;function bt(){pt=0}function Ft(){return pt}function se(w){pt=w}function ve(){let w=pt;return w>=i.maxTextures&&ae("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+i.maxTextures),pt+=1,w}function U(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.mipmapsAutoUpdate),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function Ot(w,y){let G=n.get(w);if(w.isVideoTexture&&Y(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&G.__version!==w.version){let J=w.image;if(J===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(G,w,y);return}}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+y)}function re(w,y){let G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){Ut(G,w,y);return}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+y)}function oe(w,y){let G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){Ut(G,w,y);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+y)}function Bt(w,y){let G=n.get(w);if(w.version>0&&G.__version!==w.version){O(G,w,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+y)}let ce={[Ma]:s.REPEAT,[$n]:s.CLAMP_TO_EDGE,[Sa]:s.MIRRORED_REPEAT},tt={[sn]:s.NEAREST,[Qa]:s.NEAREST_MIPMAP_NEAREST,[Bl]:s.NEAREST_MIPMAP_LINEAR,[qe]:s.LINEAR,[Zu]:s.LINEAR_MIPMAP_NEAREST,[os]:s.LINEAR_MIPMAP_LINEAR},Kt={[jd]:s.NEVER,[rf]:s.ALWAYS,[Kd]:s.LESS,[nf]:s.LEQUAL,[$d]:s.EQUAL,[sf]:s.GEQUAL,[Qd]:s.GREATER,[tp]:s.NOTEQUAL};function Xt(w,y){let G=y.magFilter,J=y.minFilter;if(y.type===Pn&&y.format!==Bi&&y.format!==Zi&&t.has("OES_texture_float_linear")===!1&&((G!==sn||J!==sn&&J!==Qa)&&On("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=sn,J=J!==sn&&J!==qe&&y.mipmaps.length>0?Qa:sn),s.texParameteri(w,s.TEXTURE_WRAP_S,ce[y.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,ce[y.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,ce[y.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,tt[G]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,tt[J]),y.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,Kt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===sn||y.minFilter!==Bl&&y.minFilter!==os||y.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");s.texParameterf(w,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ue(w,y){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",z),P(y));let J=y.source,ot=p.get(J);ot===void 0&&(ot={},p.set(J,ot));let vt=U(y);if(vt!==w.__cacheKey){ot[vt]===void 0&&(ot[vt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ot[vt].usedTimes++;let Ct=ot[w.__cacheKey];Ct!==void 0&&(ot[w.__cacheKey].usedTimes--,Ct.usedTimes===0&&st(y)),w.__cacheKey=vt,w.__webglTexture=ot[vt].texture}return G}function Mt(w,y,G){return Math.floor(Math.floor(w/G)/y)}function Ht(w,y,G,J){let vt=w.updateRanges;if(vt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,G,J,y.data);else{vt.sort((fe,F)=>fe.start-F.start);let Ct=0;for(let fe=1;fe<vt.length;fe++){let F=vt[Ct],dt=vt[fe],xt=F.start+F.count,zt=Mt(dt.start,y.width,4),Zt=Mt(F.start,y.width,4);dt.start<=xt+1&&zt===Zt&&Mt(dt.start+dt.count-1,y.width,4)===zt?F.count=Math.max(F.count,dt.start+dt.count-F.start):(++Ct,vt[Ct]=dt)}vt.length=Ct+1;let lt=e.getParameter(s.UNPACK_ROW_LENGTH),gt=e.getParameter(s.UNPACK_SKIP_PIXELS),qt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let fe=0,F=vt.length;fe<F;fe++){let dt=vt[fe],xt=Math.floor(dt.start/4),zt=Math.ceil(dt.count/4),Zt=xt%y.width,Jt=Math.floor(xt/y.width),we=zt,Pt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Zt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Jt),e.texSubImage2D(s.TEXTURE_2D,0,Zt,Jt,we,Pt,G,J,y.data)}w.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,lt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(s.UNPACK_SKIP_ROWS,qt)}}function Ut(w,y,G){let J=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(J=s.TEXTURE_3D);let ot=Ue(w,y),vt=y.source;e.bindTexture(J,w.__webglTexture,s.TEXTURE0+G);let Ct=n.get(vt);if(vt.version!==Ct.__version||ot===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let Pt=Xe.getPrimaries(Xe.workingColorSpace),Ne=y.colorSpace===cs?null:Xe.getPrimaries(y.colorSpace),de=y.colorSpace===cs||Pt===Ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,de)}e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let gt=v(y.image,!1,i.maxTextureSize);gt=$(y,gt);let qt=r.convert(y.format,y.colorSpace),fe=r.convert(y.type),F=A(y.internalFormat,qt,fe,y.normalized,y.colorSpace,y.isVideoTexture);Xt(J,y);let dt,xt=y.mipmaps,zt=y.isVideoTexture!==!0,Zt=Ct.__version===void 0||ot===!0,Jt=vt.dataReady,we=T(y,gt);if(y.isDepthTexture)F=_(y.format===Zi,y.type),Zt&&(zt?e.texStorage2D(s.TEXTURE_2D,1,F,gt.width,gt.height):e.texImage2D(s.TEXTURE_2D,0,F,gt.width,gt.height,0,qt,fe,null));else if(y.isDataTexture)if(xt.length>0){zt&&Zt&&e.texStorage2D(s.TEXTURE_2D,we,F,xt[0].width,xt[0].height);for(let Pt=0,Ne=xt.length;Pt<Ne;Pt++)dt=xt[Pt],zt?Jt&&e.texSubImage2D(s.TEXTURE_2D,Pt,0,0,dt.width,dt.height,qt,fe,dt.data):e.texImage2D(s.TEXTURE_2D,Pt,F,dt.width,dt.height,0,qt,fe,dt.data);y.generateMipmaps=!1}else zt?(Zt&&e.texStorage2D(s.TEXTURE_2D,we,F,gt.width,gt.height),Jt&&Ht(y,gt,qt,fe)):e.texImage2D(s.TEXTURE_2D,0,F,gt.width,gt.height,0,qt,fe,gt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){zt&&Zt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,we,F,xt[0].width,xt[0].height,gt.depth);for(let Pt=0,Ne=xt.length;Pt<Ne;Pt++)if(dt=xt[Pt],y.format!==Ln)if(qt!==null)if(zt){if(Jt)if(y.layerUpdates.size>0){let de=cf(dt.width,dt.height,y.format,y.type);for(let ie of y.layerUpdates){let Be=dt.data.subarray(ie*de/dt.data.BYTES_PER_ELEMENT,(ie+1)*de/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Pt,0,0,ie,dt.width,dt.height,1,qt,Be)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Pt,0,0,0,dt.width,dt.height,gt.depth,qt,dt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Pt,F,dt.width,dt.height,gt.depth,0,dt.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?Jt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Pt,0,0,0,dt.width,dt.height,gt.depth,qt,fe,dt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Pt,F,dt.width,dt.height,gt.depth,0,qt,fe,dt.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{zt&&Zt&&e.texStorage2D(s.TEXTURE_2D,we,F,xt[0].width,xt[0].height);for(let Pt=0,Ne=xt.length;Pt<Ne;Pt++)dt=xt[Pt],y.format!==Ln?qt!==null?zt?Jt&&e.compressedTexSubImage2D(s.TEXTURE_2D,Pt,0,0,dt.width,dt.height,qt,dt.data):e.compressedTexImage2D(s.TEXTURE_2D,Pt,F,dt.width,dt.height,0,dt.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?Jt&&e.texSubImage2D(s.TEXTURE_2D,Pt,0,0,dt.width,dt.height,qt,fe,dt.data):e.texImage2D(s.TEXTURE_2D,Pt,F,dt.width,dt.height,0,qt,fe,dt.data)}else if(y.isDataArrayTexture)if(zt){if(Zt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,we,F,gt.width,gt.height,gt.depth),Jt)if(y.layerUpdates.size>0){let Pt=cf(gt.width,gt.height,y.format,y.type);for(let Ne of y.layerUpdates){let de=gt.data.subarray(Ne*Pt/gt.data.BYTES_PER_ELEMENT,(Ne+1)*Pt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ne,gt.width,gt.height,1,qt,fe,de)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,qt,fe,gt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,F,gt.width,gt.height,gt.depth,0,qt,fe,gt.data);else if(y.isData3DTexture)zt?(Zt&&e.texStorage3D(s.TEXTURE_3D,we,F,gt.width,gt.height,gt.depth),Jt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,qt,fe,gt.data)):e.texImage3D(s.TEXTURE_3D,0,F,gt.width,gt.height,gt.depth,0,qt,fe,gt.data);else if(y.isFramebufferTexture){if(Zt)if(zt)e.texStorage2D(s.TEXTURE_2D,we,F,gt.width,gt.height);else{let Pt=gt.width,Ne=gt.height;for(let de=0;de<we;de++)e.texImage2D(s.TEXTURE_2D,de,F,Pt,Ne,0,qt,fe,null),Pt>>=1,Ne>>=1}}else if(y.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let Pt=s.canvas;if(Pt.getAttribute("content")!=="drawable"&&Pt.setAttribute("content","drawable"),gt.hasAttribute("drawable")||gt.setAttribute("drawable",""),gt.parentNode!==Pt){Pt.appendChild(gt),u.add(y),Pt.onpaint=Be=>{let un=Be.changedElements;for(let si of u)un.includes(si.image)&&(si.needsUpdate=!0)},Pt.requestPaint();return}let Ne;try{Ne=Pt.getElementImageDefaultSize(gt)}catch(Be){if(Be.name!=="InvalidStateError")throw Be;Pt.requestPaint();return}let de=Math.ceil(Ne.width),ie=Math.ceil(Ne.height);if(de===0||ie===0)return;(Zt||w.__width!==de||w.__height!==ie)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,de,ie,0,s.RGBA,s.UNSIGNED_BYTE,null),w.__width=de,w.__height=ie),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,gt,{width:de,height:ie}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(xt.length>0){if(zt&&Zt){let Pt=W(xt[0]);e.texStorage2D(s.TEXTURE_2D,we,F,Pt.width,Pt.height)}for(let Pt=0,Ne=xt.length;Pt<Ne;Pt++)dt=xt[Pt],zt?Jt&&e.texSubImage2D(s.TEXTURE_2D,Pt,0,0,qt,fe,dt):e.texImage2D(s.TEXTURE_2D,Pt,F,qt,fe,dt);y.generateMipmaps=!1}else if(zt){if(Zt){let Pt=W(gt);e.texStorage2D(s.TEXTURE_2D,we,F,Pt.width,Pt.height)}Jt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,qt,fe,gt)}else e.texImage2D(s.TEXTURE_2D,0,F,qt,fe,gt);S(y)&&y.mipmapsAutoUpdate===!0&&M(J),Ct.__version=vt.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function O(w,y,G){if(y.image.length!==6)return;let J=Ue(w,y),ot=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+G);let vt=n.get(ot);if(ot.version!==vt.__version||J===!0){e.activeTexture(s.TEXTURE0+G);let Ct=Xe.getPrimaries(Xe.workingColorSpace),lt=y.colorSpace===cs?null:Xe.getPrimaries(y.colorSpace),gt=y.colorSpace===cs||Ct===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let qt=y.isCompressedTexture||y.image[0].isCompressedTexture,fe=y.image[0]&&y.image[0].isDataTexture,F=[];for(let ie=0;ie<6;ie++)!qt&&!fe?F[ie]=v(y.image[ie],!0,i.maxCubemapSize):F[ie]=fe?y.image[ie].image:y.image[ie],F[ie]=$(y,F[ie]);let dt=F[0],xt=r.convert(y.format,y.colorSpace),zt=r.convert(y.type),Zt=A(y.internalFormat,xt,zt,y.normalized,y.colorSpace),Jt=y.isVideoTexture!==!0,we=vt.__version===void 0||J===!0,Pt=ot.dataReady,Ne=T(y,dt);Xt(s.TEXTURE_CUBE_MAP,y);let de;if(y.isDepthTexture){if(Zt=_(y.format===Zi,y.type),we)if(Jt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Zt,dt.width,dt.height);else for(let ie=0;ie<6;ie++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Zt,dt.width,dt.height,0,xt,zt,null)}else if(qt){Jt&&we&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,Zt,dt.width,dt.height);for(let ie=0;ie<6;ie++){de=F[ie].mipmaps;for(let Be=0;Be<de.length;Be++){let un=de[Be];y.format!==Ln?xt!==null?Jt?Pt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be,0,0,un.width,un.height,xt,un.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be,Zt,un.width,un.height,0,un.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?Pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be,0,0,un.width,un.height,xt,zt,un.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be,Zt,un.width,un.height,0,xt,zt,un.data)}}}else{if(de=y.mipmaps,Jt&&we){de.length>0&&Ne++;let ie=W(F[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,Zt,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(fe){Jt?Pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,F[ie].width,F[ie].height,xt,zt,F[ie].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Zt,F[ie].width,F[ie].height,0,xt,zt,F[ie].data);for(let Be=0;Be<de.length;Be++){let si=de[Be].image[ie].image;Jt?Pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be+1,0,0,si.width,si.height,xt,zt,si.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be+1,Zt,si.width,si.height,0,xt,zt,si.data)}}else{Jt?Pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,xt,zt,F[ie]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Zt,xt,zt,F[ie]);for(let Be=0;Be<de.length;Be++){let un=de[Be];Jt?Pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be+1,0,0,xt,zt,un.image[ie]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be+1,Zt,xt,zt,un.image[ie])}}}S(y)&&y.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),vt.__version=ot.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function b(w,y,G,J,ot,vt){let Ct=r.convert(G.format,G.colorSpace),lt=r.convert(G.type),gt=A(G.internalFormat,Ct,lt,G.normalized,G.colorSpace),qt=n.get(y),fe=n.get(G);if(fe.__renderTarget=y,!qt.__hasExternalTextures){let F=Math.max(1,y.width>>vt),dt=Math.max(1,y.height>>vt);ot===s.TEXTURE_3D||ot===s.TEXTURE_2D_ARRAY?e.texImage3D(ot,vt,gt,F,dt,y.depth,0,Ct,lt,null):e.texImage2D(ot,vt,gt,F,dt,0,Ct,lt,null)}e.bindFramebuffer(s.FRAMEBUFFER,w),X(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,ot,fe.__webglTexture,0,mt(y)):(ot===s.TEXTURE_2D||ot>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,ot,fe.__webglTexture,vt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function N(w,y,G){if(s.bindRenderbuffer(s.RENDERBUFFER,w),y.depthBuffer){let J=y.depthTexture,ot=J&&J.isDepthTexture?J.type:null,vt=_(y.stencilBuffer,ot),Ct=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;X(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt(y),vt,y.width,y.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt(y),vt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,vt,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ct,s.RENDERBUFFER,w)}else{let J=y.textures;for(let ot=0;ot<J.length;ot++){let vt=J[ot],Ct=r.convert(vt.format,vt.colorSpace),lt=r.convert(vt.type),gt=A(vt.internalFormat,Ct,lt,vt.normalized,vt.colorSpace);X(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt(y),gt,y.width,y.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt(y),gt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,gt,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function B(w,y,G){let J=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(y.depthTexture);ot.__renderTarget=y;let vt=J?y.depthTexture.image[0]:y.depthTexture.image;(!ot.__webglTexture||vt.width!==y.width||vt.height!==y.height)&&(vt.width=y.width,vt.height=y.height,y.depthTexture.needsUpdate=!0),J?Bt(y.depthTexture,0):Ot(y.depthTexture,0);let Ct=ot.__webglTexture,lt=mt(y),gt=J?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,qt=y.depthTexture.format===Zi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===Bi)X(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,qt,gt,Ct,0,lt):s.framebufferTexture2D(s.FRAMEBUFFER,qt,gt,Ct,0);else if(y.depthTexture.format===Zi)X(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,qt,gt,Ct,0,lt):s.framebufferTexture2D(s.FRAMEBUFFER,qt,gt,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Z(w){let y=n.get(w),G=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){let J=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),J){let ot=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,J.removeEventListener("dispose",ot)};J.addEventListener("dispose",ot),y.__depthDisposeCallback=ot}y.__boundDepthTexture=J}if(w.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let J=0;J<6;J++)B(y.__webglFramebuffer[J],w,J);else w.texture.mipmaps.length>0?B(y.__webglFramebuffer[0],w,0):B(y.__webglFramebuffer,w,0);else if(G){y.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[J]),y.__webglDepthbuffer[J]===void 0)y.__webglDepthbuffer[J]=s.createRenderbuffer(),N(y.__webglDepthbuffer[J],w,!1);else{let ot=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=y.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,vt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,vt)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),N(y.__webglDepthbuffer,w,!1);else{let ot=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,vt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,vt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function nt(w,y,G){let J=n.get(w);y!==void 0&&b(J.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Z(w)}function K(w){let y=w.texture,G=n.get(w),J=n.get(y);w.addEventListener("dispose",H),P(w);let ot=w.textures,vt=w.isWebGLCubeRenderTarget===!0,Ct=ot.length>1;if(Ct||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=y.version,a.memory.textures++),vt){G.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(y.mipmaps.length>0){G.__webglFramebuffer[lt]=[];for(let gt=0;gt<y.mipmaps.length;gt++)G.__webglFramebuffer[lt][gt]=s.createFramebuffer()}else G.__webglFramebuffer[lt]=s.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let lt=0;lt<y.mipmaps.length;lt++)G.__webglFramebuffer[lt]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Ct)for(let lt=0,gt=ot.length;lt<gt;lt++){let qt=n.get(ot[lt]);qt.__webglTexture===void 0&&(qt.__webglTexture=s.createTexture(),a.memory.textures++)}if(w.samples>0&&X(w)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let lt=0;lt<ot.length;lt++){let gt=ot[lt];G.__webglColorRenderbuffer[lt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[lt]);let qt=r.convert(gt.format,gt.colorSpace),fe=r.convert(gt.type),F=A(gt.internalFormat,qt,fe,gt.normalized,gt.colorSpace,w.isXRRenderTarget===!0),dt=mt(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,dt,F,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,G.__webglColorRenderbuffer[lt])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),N(G.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(vt){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),Xt(s.TEXTURE_CUBE_MAP,y);for(let lt=0;lt<6;lt++)if(y.mipmaps.length>0)for(let gt=0;gt<y.mipmaps.length;gt++)b(G.__webglFramebuffer[lt][gt],w,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,gt);else b(G.__webglFramebuffer[lt],w,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);S(y)?M(s.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let lt=0,gt=ot.length;lt<gt;lt++){let qt=ot[lt],fe=n.get(qt),F=s.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(F=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(F,fe.__webglTexture),Xt(F,qt),b(G.__webglFramebuffer,w,qt,s.COLOR_ATTACHMENT0+lt,F,0),S(qt)&&M(F)}e.unbindTexture()}else{let lt=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(lt=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(lt,J.__webglTexture),Xt(lt,y),y.mipmaps.length>0)for(let gt=0;gt<y.mipmaps.length;gt++)b(G.__webglFramebuffer[gt],w,y,s.COLOR_ATTACHMENT0,lt,gt);else b(G.__webglFramebuffer,w,y,s.COLOR_ATTACHMENT0,lt,0);S(y)?M(lt):y.mipmaps.length>0&&s.texParameteri(lt,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&Z(w)}function D(w){let y=w.textures;for(let G=0,J=y.length;G<J;G++){let ot=y[G];if(S(ot)&&ot.mipmapsAutoUpdate===!0){let vt=R(w),Ct=n.get(ot).__webglTexture;e.bindTexture(vt,Ct),M(vt),e.unbindTexture()}}}let At=[];function ft(w){if(w.samples>0){if(X(w)===!1){let y=w.textures,G=w.width,J=w.height,ot=s.COLOR_BUFFER_BIT,vt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=n.get(w),lt=y.length>1;if(lt)for(let qt=0;qt<y.length;qt++)e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+qt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+qt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let qt=0;qt<y.length;qt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ot|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ot|=s.STENCIL_BUFFER_BIT)),lt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[qt]);let fe=n.get(y[qt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,fe,0)}s.blitFramebuffer(0,0,G,J,0,0,G,J,ot,s.NEAREST),l===!0&&(At.length=0,At.push(s.COLOR_ATTACHMENT0+qt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&At.push(vt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,At))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),lt)for(let qt=0;qt<y.length;qt++){e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+qt,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[qt]);let fe=n.get(y[qt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+qt,s.TEXTURE_2D,fe,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let y=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function mt(w){return Math.min(i.maxSamples,w.samples)}function X(w){let y=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Y(w){let y=a.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function $(w,y){let G=w.colorSpace,J=w.format,ot=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==Ta&&G!==cs&&(Xe.getTransfer(G)===Qe?(J!==Ln||ot!==ei)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ge("WebGLTextures: Unsupported texture color space:",G)),y}function W(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=ve,this.resetTextureUnits=bt,this.getTextureUnits=Ft,this.setTextureUnits=se,this.setTexture2D=Ot,this.setTexture2DArray=re,this.setTexture3D=oe,this.setTextureCube=Bt,this.rebindTextures=nt,this.setupRenderTarget=K,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=b,this.useMultisampledRTT=X,this.dispose=rt}function Fg(s,t){function e(n,i=cs){let r,a=Xe.getTransfer(i);if(n===ei)return s.UNSIGNED_BYTE;if(n===kl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ku)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===$u)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ju)return s.BYTE;if(n===ju)return s.SHORT;if(n===qr)return s.UNSIGNED_SHORT;if(n===Gl)return s.INT;if(n===vi)return s.UNSIGNED_INT;if(n===Pn)return s.FLOAT;if(n===Ri)return s.HALF_FLOAT;if(n===Qu)return s.ALPHA;if(n===tf)return s.RGB;if(n===Ln)return s.RGBA;if(n===Bi)return s.DEPTH_COMPONENT;if(n===Zi)return s.DEPTH_STENCIL;if(n===Hl)return s.RED;if(n===to)return s.RED_INTEGER;if(n===As)return s.RG;if(n===Wl)return s.RG_INTEGER;if(n===Xl)return s.RGBA_INTEGER;if(n===eo||n===no||n===io||n===so)if(a===Qe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ql||n===Yl||n===Zl||n===Jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jl||n===Kl||n===$l||n===Ql||n===tc||n===ro||n===ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jl||n===Kl)return a===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$l)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ql)return r.COMPRESSED_R11_EAC;if(n===tc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ro)return r.COMPRESSED_RG11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ic)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ac)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gc||n===xc||n===_c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===gc)return a===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vc||n===yc||n===ao||n===Mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var kS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VS=`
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

}`,Ap=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Da(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new yn({vertexShader:kS,fragmentShader:VS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ep=class extends li{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,x=typeof XRWebGLBinding<"u",m=new Ap,g={},v=e.getContextAttributes(),S=null,M=null,R=[],A=[],_=new Tt,T=null,P=null,C=new cn;C.viewport=new Ye;let z=new cn;z.viewport=new Ye;let H=[C,z],k=new Ll,Q=null,rt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let Ot=R[U];return Ot===void 0&&(Ot=new wr,R[U]=Ot),Ot.getTargetRaySpace()},this.getControllerGrip=function(U){let Ot=R[U];return Ot===void 0&&(Ot=new wr,R[U]=Ot),Ot.getGripSpace()},this.getHand=function(U){let Ot=R[U];return Ot===void 0&&(Ot=new wr,R[U]=Ot),Ot.getHandSpace()};function ht(U){let Ot=A.indexOf(U.inputSource);if(Ot===-1)return;let re=R[Ot];re!==void 0&&(re.update(U.inputSource,U.frame,c||a),re.dispatchEvent({type:U.type,data:U.inputSource}))}function st(){i.removeEventListener("select",ht),i.removeEventListener("selectstart",ht),i.removeEventListener("selectend",ht),i.removeEventListener("squeeze",ht),i.removeEventListener("squeezestart",ht),i.removeEventListener("squeezeend",ht),i.removeEventListener("end",st),i.removeEventListener("inputsourceschange",_t);for(let U=0;U<R.length;U++){let Ot=A[U];Ot!==null&&(A[U]=null,R[U].disconnect(Ot))}Q=null,rt=null,m.reset();for(let U in g)delete g[U];if(t.setRenderTarget(S),p=null,f=null,u=null,i=null,M=null,ve.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),P!==null){let U=P.camera;U.fov=P.fov,U.zoom=P.zoom,U.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,n.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(U){if(i=U,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",ht),i.addEventListener("selectstart",ht),i.addEventListener("selectend",ht),i.addEventListener("squeeze",ht),i.addEventListener("squeezestart",ht),i.addEventListener("squeezeend",ht),i.addEventListener("end",st),i.addEventListener("inputsourceschange",_t),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,oe=null,Bt=null;v.depth&&(Bt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,re=v.stencil?Zi:Bi,oe=v.stencil?nr:vi);let ce={colorFormat:e.RGBA8,depthFormat:Bt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ce),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new qn(f.textureWidth,f.textureHeight,{format:Ln,type:ei,depthTexture:new is(f.textureWidth,f.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,re),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new qn(p.framebufferWidth,p.framebufferHeight,{format:Ln,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ve.setContext(i),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function _t(U){for(let Ot=0;Ot<U.removed.length;Ot++){let re=U.removed[Ot],oe=A.indexOf(re);oe>=0&&(A[oe]=null,R[oe].disconnect(re))}for(let Ot=0;Ot<U.added.length;Ot++){let re=U.added[Ot],oe=A.indexOf(re);if(oe===-1){for(let ce=0;ce<R.length;ce++)if(ce>=A.length){A.push(re),oe=ce;break}else if(A[ce]===null){A[ce]=re,oe=ce;break}if(oe===-1)break}let Bt=R[oe];Bt&&Bt.connect(re)}}function pt(U,Ot){Ot===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(Ot.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(i===null)return;let Ot=U.near,re=U.far;m.texture!==null&&(m.depthNear>0&&(Ot=m.depthNear),m.depthFar>0&&(re=m.depthFar)),k.near=z.near=C.near=Ot,k.far=z.far=C.far=re,(Q!==k.near||rt!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),Q=k.near,rt=k.far),k.layers.mask=U.layers.mask|6,C.layers.mask=k.layers.mask&-5,z.layers.mask=k.layers.mask&-3;let oe=U.parent,Bt=k.cameras;pt(k,oe);for(let ce=0;ce<Bt.length;ce++)pt(Bt[ce],oe);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&U.isPerspectiveCamera&&(P={camera:U,fov:U.fov,zoom:U.zoom}),bt(U,k,oe)};function bt(U,Ot,re){re===null?U.matrix.copy(Ot.matrixWorld):(U.matrix.copy(re.matrixWorld),U.matrix.invert(),U.matrix.multiply(Ot.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(Ot.projectionMatrix),U.projectionMatrixInverse.copy(Ot.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=yr*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(U){l=U,f!==null&&(f.fixedFoveation=U),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=U)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(U){return g[U]};let Ft=null;function se(U,Ot){if(h=Ot.getViewerPose(c||a),d=Ot,h!==null){let re=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let oe=!1;re.length!==k.cameras.length&&(k.cameras.length=0,oe=!0);for(let Kt=0;Kt<re.length;Kt++){let Xt=re[Kt],Ue=null;if(p!==null)Ue=p.getViewport(Xt);else{let Ht=u.getViewSubImage(f,Xt);Ue=Ht.viewport,Kt===0&&(t.setRenderTargetTextures(M,Ht.colorTexture,Ht.depthStencilTexture),t.setRenderTarget(M))}let Mt=H[Kt];Mt===void 0&&(Mt=new cn,Mt.layers.enable(Kt),Mt.viewport=new Ye,H[Kt]=Mt),Mt.matrix.fromArray(Xt.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(Xt.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),Kt===0&&(k.matrix.copy(Mt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),oe===!0&&k.cameras.push(Mt)}let Bt=i.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Kt=u.getDepthInformation(re[0]);Kt&&Kt.isValid&&Kt.texture&&m.init(Kt,i.renderState)}if(Bt&&Bt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Kt=0;Kt<re.length;Kt++){let Xt=re[Kt].camera;if(Xt){let Ue=g[Xt];Ue||(Ue=new Da,g[Xt]=Ue);let Mt=u.getCameraImage(Xt);Ue.sourceTexture=Mt}}}}for(let re=0;re<R.length;re++){let oe=A[re],Bt=R[re];oe!==null&&Bt!==void 0&&Bt.update(oe,Ot,c||a)}Ft&&Ft(U,Ot),Ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ot}),d=null}let ve=new Ag;ve.setAnimationLoop(se),this.setAnimationLoop=function(U){Ft=U},this.dispose=function(){}}},HS=new Re,zg=new Ie;zg.set(-1,0,0,0,1,0,0,0,1);function WS(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,op(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Tn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Tn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),S=v.envMap,M=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(HS.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(zg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Tn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function XS(s,t,e,n){let i={},r={};function a(v,S){let M=S.program;n.uniformBlockBinding(v,M,i[v.id])}function o(v,S){let M=i[v.id];M===void 0&&(d(v),M=l(v),i[v.id]=M,v.addEventListener("dispose",m));let R=S.program;n.updateUBOMapping(v,R);let A=t.render.frame;r[v.id]!==A&&(c(v),r[v.id]=A)}function l(v){let S=s.createBuffer(),M=v.__size,R=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,M,R),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(v){let S=i[v.id],M=v.uniforms,R=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let A=0,_=M.length;A<_;A++){let T=M[A];if(Array.isArray(T))for(let P=0,C=T.length;P<C;P++)h(T[P],A,P,R);else h(T,A,0,R)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,S,M,R){if(f(v,S,M,R)===!0){let A=v.__offset,_=v.value;if(Array.isArray(_)){let T=0;for(let P=0;P<_.length;P++){let C=_[P],z=x(C,!0);u(C,v.__data,T),T+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,A,v.__data)}}function u(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function f(v,S,M,R){let A=v.value,_=S+"_"+M;if(Array.isArray(A)){R[_]===void 0&&(R[_]=[]);let T=R[_],P=!1;for(let C=0;C<A.length;C++)p(A[C],T,C)===!0&&(P=!0);return P}return p(A,R,_)}function p(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let R=S[M];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function d(v){let S=v.uniforms,M=0,R=16;for(let _=0,T=S.length;_<T;_++){let P=Array.isArray(S[_])?S[_]:[S[_]];for(let C=0,z=P.length;C<z;C++){let H=P[C],k=Array.isArray(H.value)?H.value:[H.value],Q=Array.isArray(S[_])||Array.isArray(H.value),rt=M;for(let st=0,_t=k.length;st<_t;st++){let pt=k[st],bt=x(pt,Q),Ft=M%R,se=Ft%bt.boundary,ve=Ft+se;M+=se,ve!==0&&R-ve<bt.storage&&(M+=R-ve),st===0&&(rt=M),M+=bt.storage}let ht=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new ht((M-rt)/Float32Array.BYTES_PER_ELEMENT),H.__offset=rt}}let A=M%R;return A>0&&(M+=R-A),v.__size=M,v.__cache={},this}function x(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let S=v.target;S.removeEventListener("dispose",m),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:g}}var qS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hs=null;function YS(){return hs===null&&(hs=new In(qS,16,16,As,Ri),hs.name="DFG_LUT",hs.minFilter=qe,hs.magFilter=qe,hs.wrapS=$n,hs.wrapT=$n,hs.generateMipmaps=!1,hs.needsUpdate=!0),hs}var Rc=class{constructor(t={}){let{canvas:e=ep(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ei}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let x=p,m=new Set([Xl,Wl,to]),g=new Set([ei,vi,qr,nr,kl,Vl]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,A=null,_=[],T=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,z=!1,H=null,k=null,Q=null,rt=null;this._outputColorSpace=ln;let ht=0,st=0,_t=null,pt=-1,bt=null,Ft=new Ye,se=new Ye,ve=null,U=new Dt(0),Ot=0,re=e.width,oe=e.height,Bt=1,ce=null,tt=null,Kt=new Ye(0,0,re,oe),Xt=new Ye(0,0,re,oe),Ue=!1,Mt=new es,Ht=new Pa,Ut=!1,O=!1,b=new Re,N=new I,B=new Ye,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function K(){return _t===null?Bt:1}let D=n;function At(E,V){return e.getContext(E,V)}let ft,mt,X,Y,$,W,w,y,G,J,ot,vt,Ct,lt,gt,qt,fe,F,dt,xt,zt,Zt,Jt;try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ne,!1),e.addEventListener("webglcontextrestored",de,!1),e.addEventListener("webglcontextcreationerror",ie,!1),D===null){let V="webgl2";if(D=At(V,E),D===null)throw At(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}we()}catch(E){throw e.removeEventListener("webglcontextlost",Ne,!1),e.removeEventListener("webglcontextrestored",de,!1),e.removeEventListener("webglcontextcreationerror",ie,!1),ge("WebGLRenderer: "+E.message),E}function we(){ft=new rM(D),ft.init(),zt=new Fg(D,ft),mt=new Zy(D,ft,t,zt),X=new BS(D,ft),mt.reversedDepthBuffer&&f&&X.buffers.depth.setReversed(!0),k=D.createFramebuffer(),Q=D.createFramebuffer(),rt=D.createFramebuffer(),Y=new lM(D),$=new TS,W=new GS(D,ft,X,$,mt,zt,Y),w=new sM(C),y=new ov(D),Zt=new qy(D,y),G=new aM(D,y,Y,Zt),J=new hM(D,G,y,Zt,Y),F=new cM(D,mt,W),gt=new Jy($),ot=new wS(C,w,ft,mt,Zt,gt),vt=new WS(C,$),Ct=new ES,lt=new DS(ft),fe=new Xy(C,w,X,J,d,l),qt=new OS(C,J,mt),Jt=new XS(D,Y,mt,X),dt=new Yy(D,ft,Y),xt=new oM(D,ft,Y),Y.programs=ot.programs,C.capabilities=mt,C.extensions=ft,C.properties=$,C.renderLists=Ct,C.shadowMap=qt,C.state=X,C.info=Y}x!==ei&&(P=new fM(x,e.width,e.height,o,i,r));let Pt=new Ep(C,D);this.xr=Pt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=ft.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ft.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Bt},this.setPixelRatio=function(E){E===void 0||E===Bt||(Bt=E,this.setSize(re,oe,!1))},this.getSize=function(E){return E.set(re,oe)},this.setSize=function(E,V,at=!0){if(Pt.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}re=E,oe=V,e.width=Math.floor(E*Bt),e.height=Math.floor(V*Bt),at===!0&&(e.style.width=E+"px",e.style.height=V+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(re*Bt,oe*Bt).floor()},this.setDrawingBufferSize=function(E,V,at){re=E,oe=V,Bt=at,e.width=Math.floor(E*at),e.height=Math.floor(V*at),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,V)},this.setEffects=function(E){if(x===ei){ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let V=0;V<E.length;V++)if(E[V].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Ft)},this.getViewport=function(E){return E.copy(Kt)},this.setViewport=function(E,V,at,j){E.isVector4?Kt.set(E.x,E.y,E.z,E.w):Kt.set(E,V,at,j),X.viewport(Ft.copy(Kt).multiplyScalar(K()).round())},this.getScissor=function(E){return E.copy(Xt)},this.setScissor=function(E,V,at,j){E.isVector4?Xt.set(E.x,E.y,E.z,E.w):Xt.set(E,V,at,j),X.scissor(se.copy(Xt).multiplyScalar(K()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(E){X.setScissorTest(Ue=E)},this.setOpaqueSort=function(E){ce=E},this.setTransparentSort=function(E){tt=E},this.getClearColor=function(E){return E.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,at=!0){let j=0;if(E){let q=!1;if(_t!==null){let Rt=_t.texture.format;q=m.has(Rt)}if(q){let Rt=_t.texture.type,ee=g.has(Rt),kt=fe.getClearColor(),jt=fe.getClearAlpha(),he=kt.r,ye=kt.g,Oe=kt.b;ee?(v[0]=he,v[1]=ye,v[2]=Oe,v[3]=jt,D.clearBufferuiv(D.COLOR,0,v)):(S[0]=he,S[1]=ye,S[2]=Oe,S[3]=jt,D.clearBufferiv(D.COLOR,0,S))}else j|=D.COLOR_BUFFER_BIT}V&&(j|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(j|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&D.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),H=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Ne,!1),e.removeEventListener("webglcontextrestored",de,!1),e.removeEventListener("webglcontextcreationerror",ie,!1),P!==null&&P.dispose(),fe.dispose(),Ct.dispose(),lt.dispose(),W.dispose(),$.dispose(),w.dispose(),J.dispose(),G.dispose(),Zt.dispose(),Jt.dispose(),ot.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",L),Pt.removeEventListener("sessionend",ct),wt.stop()};function Ne(E){E.preventDefault(),Ra("WebGLRenderer: Context Lost."),z=!0}function de(){Ra("WebGLRenderer: Context Restored."),z=!1;let E=Y.autoReset,V=qt.enabled,at=qt.autoUpdate,j=qt.needsUpdate,q=qt.type;we(),Y.autoReset=E,qt.enabled=V,qt.autoUpdate=at,qt.needsUpdate=j,qt.type=q}function ie(E){ge("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Be(E){let V=E.target;V.removeEventListener("dispose",Be),un(V)}function un(E){si(E),$.remove(E)}function si(E){let V=$.get(E).programs;V!==void 0&&(V.forEach(function(at){ot.releaseProgram(at)}),(E.isShaderMaterial||E.isNodeMaterial)&&ot.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,at,j,q,Rt){V===null&&(V=Z);let ee=q.isMesh&&q.matrixWorld.determinantAffine()<0,kt=Me(E,V,at,j,q);X.setMaterial(j,ee);let jt=at.index,he=1;if(j.wireframe===!0){if(jt=G.getWireframeAttribute(at),jt===void 0)return;he=2}let ye=at.drawRange,Oe=at.attributes.position,_e=ye.start*he,We=(ye.start+ye.count)*he;Rt!==null&&(_e=Math.max(_e,Rt.start*he),We=Math.min(We,(Rt.start+Rt.count)*he)),jt!==null?(_e=Math.max(_e,0),We=Math.min(We,jt.count)):Oe!=null&&(_e=Math.max(_e,0),We=Math.min(We,Oe.count));let dn=We-_e;if(dn<0||dn===1/0)return;Zt.setup(q,j,kt,at,jt);let an,rn=dt;if(jt!==null&&(an=y.get(jt),rn=xt,rn.setIndex(an)),q.isMesh)j.wireframe===!0?(X.setLineWidth(j.wireframeLinewidth*K()),rn.setMode(D.LINES)):rn.setMode(D.TRIANGLES);else if(q.isLine){let kn=j.linewidth;kn===void 0&&(kn=1),X.setLineWidth(kn*K()),q.isLineSegments?rn.setMode(D.LINES):q.isLineLoop?rn.setMode(D.LINE_LOOP):rn.setMode(D.LINE_STRIP)}else q.isPoints?rn.setMode(D.POINTS):q.isSprite&&rn.setMode(D.TRIANGLES);if(q.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))rn.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let kn=q._multiDrawStarts,me=q._multiDrawCounts,jn=q._multiDrawCount,$e=jt?y.get(jt).bytesPerElement:1,rr=$.get(j).currentProgram.getUniforms();for(let Vn=0;Vn<jn;Vn++)rr.setValue(D,"_gl_DrawID",Vn),rn.render(kn[Vn]/$e,me[Vn])}else if(q.isInstancedMesh)rn.renderInstances(_e,dn,q.count);else if(at.isInstancedBufferGeometry){let kn=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,me=Math.min(at.instanceCount,kn);rn.renderInstances(_e,dn,me)}else rn.render(_e,dn)};function Is(E,V,at,j){H!==null&&E.isNodeMaterial&&H.setObject(j,E),Ut===!0&&gt.setState(E,at,!1),E.transparent===!0&&E.side===An&&E.forceSinglePass===!1?(E.side=Tn,E.needsUpdate=!0,it(E,V,j),E.side=Yi,E.needsUpdate=!0,it(E,V,j),E.side=An):it(E,V,j)}this.compile=function(E,V,at=null){at===null&&(at=E),H!==null&&H.renderStart(E,V,at),A=lt.get(at),A.init(V),T.push(A),at.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(A.pushLight(q),q.castShadow&&A.pushShadow(q))}),E!==at&&E.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(A.pushLight(q),q.castShadow&&A.pushShadow(q))}),A.setupLights(),H!==null&&H.updateLights(A.state.lightsArray),O=this.localClippingEnabled,Ut=gt.init(this.clippingPlanes,O),Ut===!0&&gt.setGlobalState(this.clippingPlanes,V),H!==null&&qt.render(A.state.shadowsArray,at,V);let j=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Rt=q.material;if(Rt)if(Array.isArray(Rt))for(let ee=0;ee<Rt.length;ee++){let kt=Rt[ee];Is(kt,at,V,q),j.add(kt)}else Is(Rt,at,V,q),j.add(Rt)}),A=T.pop(),H!==null&&H.renderEnd(),j},this.compileAsync=function(E,V,at=null){let j=this.compile(E,V,at);return new Promise(q=>{function Rt(){if(j.forEach(function(ee){let jt=$.get(ee).currentProgram;(jt===void 0||jt.isReady())&&j.delete(ee)}),j.size===0){q(E);return}setTimeout(Rt,10)}ft.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let ri=null;function Fe(E){ri&&ri(E)}function L(){wt.stop()}function ct(){wt.start()}let wt=new Ag;wt.setAnimationLoop(Fe),typeof self<"u"&&wt.setContext(self),this.setAnimationLoop=function(E){ri=E,Pt.setAnimationLoop(E),E===null?wt.stop():wt.start()},Pt.addEventListener("sessionstart",L),Pt.addEventListener("sessionend",ct),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;H!==null&&H.renderStart(E,V);let at=Pt.enabled===!0&&Pt.isPresenting===!0,j=P!==null&&(_t===null||at)&&P.begin(C,_t);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(V),V=Pt.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,V,_t),A=lt.get(E,T.length),A.init(V),A.state.textureUnits=W.getTextureUnits(),T.push(A),b.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Ht.setFromArrayCamera(V):Mt.setFromProjectionMatrix(b,oi,V.reversedDepth),O=this.localClippingEnabled,Ut=gt.init(this.clippingPlanes,O),R=Ct.get(E,_.length),R.init(),_.push(R),this.info.render.frame++,Pt.enabled===!0&&Pt.isPresenting===!0){let ee=C.xr.getDepthSensingMesh();ee!==null&&Et(ee,V,-1/0,C.sortObjects)}Et(E,V,0,C.sortObjects),R.finish(),H!==null&&H.updateLights(A.state.lightsArray),C.sortObjects===!0&&R.sort(ce,tt),nt=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,nt&&fe.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),Ut===!0&&gt.beginShadows();let q=A.state.shadowsArray;if(qt.render(q,E,V),Ut===!0&&gt.endShadows(),(j&&P.hasRenderPass())===!1){let ee=R.opaque,kt=R.transmissive;if(A.setupLights(),V.isArrayCamera){let jt=V.cameras;if(kt.length>0)for(let he=0,ye=jt.length;he<ye;he++){let Oe=jt[he];Gt(ee,kt,E,Oe)}nt&&fe.render(E);for(let he=0,ye=jt.length;he<ye;he++){let Oe=jt[he];$t(R,E,Oe,Oe.viewport)}}else kt.length>0&&Gt(ee,kt,E,V),nt&&fe.render(E),$t(R,E,V)}_t!==null&&st===0&&(W.updateMultisampleRenderTarget(_t),W.updateRenderTargetMipmap(_t)),j&&P.end(C),E.isScene===!0&&E.onAfterRender(C,E,V),Zt.resetDefaultState(),pt=-1,bt=null,T.pop(),T.length>0?(A=T[T.length-1],W.setTextureUnits(A.state.textureUnits),Ut===!0&&gt.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,H!==null&&H.renderEnd()};function Et(E,V,at,j){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)at=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){let ee=V.isArrayCamera?Ht:Mt;if(!E.frustumCulled||E.intersectsFrustum(ee)){j&&B.setFromMatrixPosition(E.matrixWorld).applyMatrix4(b);let kt=J.update(E),jt=E.material;jt.visible&&R.push(E,kt,jt,at,B.z,null,V)}}else if(E.isMesh||E.isLine||E.isPoints){let ee=V.isArrayCamera?Ht:Mt;if(!E.frustumCulled||E.intersectsFrustum(ee)){let kt=J.update(E),jt=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),B.copy(E.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),B.copy(kt.boundingSphere.center)),B.applyMatrix4(E.matrixWorld).applyMatrix4(b)),Array.isArray(jt)){let he=kt.groups;for(let ye=0,Oe=he.length;ye<Oe;ye++){let _e=he[ye],We=jt[_e.materialIndex];We&&We.visible&&R.push(E,kt,We,at,B.z,_e,V)}}else jt.visible&&R.push(E,kt,jt,at,B.z,null,V)}}}let Rt=E.children;for(let ee=0,kt=Rt.length;ee<kt;ee++)Et(Rt[ee],V,at,j)}function $t(E,V,at,j){let{opaque:q,transmissive:Rt,transparent:ee}=E;A.setupLightsView(at),Ut===!0&&gt.setGlobalState(C.clippingPlanes,at),j&&X.viewport(Ft.copy(j)),q.length>0&&Qt(q,V,at),Rt.length>0&&Qt(Rt,V,at),ee.length>0&&Qt(ee,V,at),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function Gt(E,V,at,j){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[j.id]===void 0){let _e=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[j.id]=new qn(1,1,{generateMipmaps:!0,type:_e?Ri:ei,minFilter:os,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}let Rt=A.state.transmissionRenderTarget[j.id],ee=j.viewport||Ft;Rt.setSize(ee.z*C.transmissionResolutionScale,ee.w*C.transmissionResolutionScale);let kt=C.getRenderTarget(),jt=C.getActiveCubeFace(),he=C.getActiveMipmapLevel();C.setRenderTarget(Rt),C.getClearColor(U),Ot=C.getClearAlpha(),Ot<1&&C.setClearColor(16777215,.5),C.clear(),nt&&fe.render(at);let ye=C.toneMapping;C.toneMapping=_i;let Oe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),A.setupLightsView(j),Ut===!0&&gt.setGlobalState(C.clippingPlanes,j),Qt(E,at,j),W.updateMultisampleRenderTarget(Rt),W.updateRenderTargetMipmap(Rt),ft.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let We=0,dn=V.length;We<dn;We++){let an=V[We],{object:rn,geometry:kn,material:me,group:jn}=an;if(me.side===An&&rn.layers.test(j.layers)){let $e=me.side;me.side=Tn,me.needsUpdate=!0,pe(rn,at,j,kn,me,jn),me.side=$e,me.needsUpdate=!0,_e=!0}}_e===!0&&(W.updateMultisampleRenderTarget(Rt),W.updateRenderTargetMipmap(Rt))}C.setRenderTarget(kt,jt,he),C.setClearColor(U,Ot),Oe!==void 0&&(j.viewport=Oe),C.toneMapping=ye}function Qt(E,V,at){let j=V.isScene===!0?V.overrideMaterial:null;for(let q=0,Rt=E.length;q<Rt;q++){let ee=E[q],{object:kt,geometry:jt,group:he}=ee,ye=ee.material;ye.allowOverride===!0&&j!==null&&(ye=j),kt.layers.test(at.layers)&&pe(kt,V,at,jt,ye,he)}}function pe(E,V,at,j,q,Rt){H!==null&&q.isNodeMaterial&&H.setObject(E,q),E.onBeforeRender(C,V,at,j,q,Rt),E.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(C,V,at,j,E,Rt),q.transparent===!0&&q.side===An&&q.forceSinglePass===!1?(q.side=Tn,q.needsUpdate=!0,C.renderBufferDirect(at,V,j,q,E,Rt),q.side=Yi,q.needsUpdate=!0,C.renderBufferDirect(at,V,j,q,E,Rt),q.side=An):C.renderBufferDirect(at,V,j,q,E,Rt),E.onAfterRender(C,V,at,j,q,Rt)}function be(E){let V=0;for(let at of E)at.texture!==null&&V++;return V}function it(E,V,at){V.isScene!==!0&&(V=Z);let j=$.get(E),q=A.state.lights,Rt=A.state.shadowsArray,ee=q.state.version,kt=ot.getParameters(E,q.state,Rt,V,at,A.state.lightProbeGridArray),jt=ot.getProgramCacheKey(kt),he=j.programs;j.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?V.environment:null,j.fog=V.fog;let ye=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;j.envMap=w.get(E.envMap||j.environment,ye),j.envMapRotation=j.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,he===void 0&&(E.addEventListener("dispose",Be),he=new Map,j.programs=he,j.programVariants=new Map);let Oe=he.get(jt);if(Oe!==void 0){if(j.currentProgram===Oe&&j.lightsStateVersion===ee)return xe(E,kt),Oe}else kt.uniforms=ot.getUniforms(E),H!==null&&E.isNodeMaterial&&H.build(E,at,kt),E.onBeforeCompile(kt,C),Oe=ot.acquireProgram(kt,jt),he.set(jt,Oe),j.uniforms=kt.uniforms;let _e=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(_e.clippingPlanes=gt.uniform),xe(E,kt),j.needsLights=De(E),j.lightsStateVersion=ee,j.needsLights&&(_e.ambientLightColor.value=q.state.ambient,_e.sunLights.value=q.state.sun,_e.sunLightShadows.value=q.state.sunShadow,_e.directionalLights.value=q.state.directional,_e.directionalLightShadows.value=q.state.directionalShadow,_e.spotLights.value=q.state.spot,_e.spotLightShadows.value=q.state.spotShadow,_e.rectAreaLights.value=q.state.rectArea,_e.ltc_1.value=q.state.rectAreaLTC1,_e.ltc_2.value=q.state.rectAreaLTC2,_e.pointLights.value=q.state.point,_e.pointLightShadows.value=q.state.pointShadow,_e.hemisphereLights.value=q.state.hemi,_e.sunShadowMatrix.value=q.state.sunShadowMatrix,_e.sunShadowCascade.value=q.state.sunShadowCascade,_e.directionalShadowMatrix.value=q.state.directionalShadowMatrix,_e.spotLightMatrix.value=q.state.spotLightMatrix,_e.spotLightMap.value=q.state.spotLightMap,_e.pointShadowMatrix.value=q.state.pointShadowMatrix),j.numLightProbeGrids=be(A.state.lightProbeGridArray),j.currentProgram=Oe,j.uniformsList=null,Oe}function yt(E,V,at,j,q){let Rt=$.get(E),ee=Rt.currentProgram.id+","+j+","+q,kt=Rt.programVariants.get(ee);return kt===void 0?(kt=it(E,V,at),Rt.programVariants.set(ee,kt)):(Rt.currentProgram=kt,Rt.uniformsList=null,Rt.outputColorSpace=j,Rt.toneMapping=q),kt}function Wt(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=oo.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function xe(E,V){let at=$.get(E);at.outputColorSpace=V.outputColorSpace,at.batching=V.batching,at.batchingColor=V.batchingColor,at.instancing=V.instancing,at.instancingColor=V.instancingColor,at.instancingMorph=V.instancingMorph,at.skinning=V.skinning,at.morphTargets=V.morphTargets,at.morphNormals=V.morphNormals,at.morphColors=V.morphColors,at.morphTargetsCount=V.morphTargetsCount,at.numClippingPlanes=V.numClippingPlanes,at.numIntersection=V.numClipIntersection,at.vertexAlphas=V.vertexAlphas,at.vertexTangents=V.vertexTangents,at.toneMapping=V.toneMapping}function Me(E,V,at,j,q){V.isScene!==!0&&(V=Z),W.resetTextureUnits();let Rt=V.fog,ee=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?V.environment:null,kt=_t===null?C.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:Xe.workingColorSpace,jt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,he=w.get(j.envMap||ee,jt),ye=j.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Oe=!!at.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),_e=!!at.morphAttributes.position,We=!!at.morphAttributes.normal,dn=!!at.morphAttributes.color,an=_i;j.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(an=C.toneMapping);let rn=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,kn=rn!==void 0?rn.length:0,me=$.get(j),jn=A.state.lights;if(Ut===!0&&(O===!0||E!==bt)){let on=E===bt&&j.id===pt;gt.setState(j,E,on)}let $e=!1,rr=!1;j.version===me.__version?me.needsLights&&me.lightsStateVersion!==jn.state.version||q.isBatchedMesh&&me.batching===!1||!q.isBatchedMesh&&me.batching===!0||q.isBatchedMesh&&me.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&me.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&me.instancing===!1||!q.isInstancedMesh&&me.instancing===!0||q.isSkinnedMesh&&me.skinning===!1||!q.isSkinnedMesh&&me.skinning===!0||q.isInstancedMesh&&me.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&me.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&me.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&me.instancingMorph===!1&&q.morphTexture!==null||me.envMap!==he||j.fog===!0&&me.fog!==Rt||me.numClippingPlanes!==void 0&&(me.numClippingPlanes!==gt.numPlanes||me.numIntersection!==gt.numIntersection)||me.vertexAlphas!==ye||me.vertexTangents!==Oe||me.morphTargets!==_e||me.morphNormals!==We||me.morphColors!==dn||me.morphTargetsCount!==kn||me.numLightProbeGrids!==be(A.state.lightProbeGridArray)?$e=!0:(me.outputColorSpace!==kt||me.toneMapping!==an)&&(rr=!0):($e=!0,me.__version=j.version);let Vn=me.currentProgram;($e===!0||rr===!0)&&(Vn=rr===!0?yt(j,V,q,kt,an):it(j,V,q),H&&j.isNodeMaterial&&H.onUpdateProgram(j,Vn,me));let Dc=!1,Ps=!1,ar=!1,Je=Vn.getUniforms(),Fn=me.uniforms;if(X.useProgram(Vn.program)&&(Dc=!0,Ps=!0,ar=!0),j.id!==pt&&(pt=j.id,Ps=!0),Dc||bt!==E){X.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Je.setValue(D,"projectionMatrix",E.projectionMatrix),Je.setValue(D,"viewMatrix",E.matrixWorldInverse);let Rn=Je.map.cameraPosition;Rn!==void 0&&Rn.setValue(D,N.setFromMatrixPosition(E.matrixWorld)),mt.logarithmicDepthBuffer&&Je.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Je.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),bt!==E&&(bt=E,Ps=!0,ar=!0)}if(me.needsLights&&(jn.state.sunShadowMap.length>0&&Je.setValue(D,"sunShadowMap",jn.state.sunShadowMap,W),jn.state.directionalShadowMap.length>0&&Je.setValue(D,"directionalShadowMap",jn.state.directionalShadowMap,W),jn.state.spotShadowMap.length>0&&Je.setValue(D,"spotShadowMap",jn.state.spotShadowMap,W),jn.state.pointShadowMap.length>0&&Je.setValue(D,"pointShadowMap",jn.state.pointShadowMap,W)),q.isSkinnedMesh){Je.setOptional(D,q,"bindMatrix"),Je.setOptional(D,q,"bindMatrixInverse");let on=q.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Je.setValue(D,"boneTexture",on.boneTexture,W))}q.isBatchedMesh&&(Je.setOptional(D,q,"batchingTexture"),Je.setValue(D,"batchingTexture",q._matricesTexture,W),Je.setOptional(D,q,"batchingIdTexture"),Je.setValue(D,"batchingIdTexture",q._indirectTexture,W),Je.setOptional(D,q,"batchingColorTexture"),q._colorsTexture!==null&&Je.setValue(D,"batchingColorTexture",q._colorsTexture,W));let Li=at.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&F.update(q,at,Vn),(Ps||me.receiveShadow!==q.receiveShadow)&&(me.receiveShadow=q.receiveShadow,Je.setValue(D,"receiveShadow",q.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&V.environment!==null&&(Fn.envMapIntensity.value=V.environmentIntensity),Fn.dfgLUT!==void 0&&(Fn.dfgLUT.value=YS()),Ps){if(Je.setValue(D,"toneMappingExposure",C.toneMappingExposure),me.needsLights&&Ze(Fn,ar),Rt&&j.fog===!0&&vt.refreshFogUniforms(Fn,Rt),vt.refreshMaterialUniforms(Fn,j,Bt,oe,A.state.transmissionRenderTarget[E.id]),me.needsLights&&me.numLightProbeGrids>0){let on=M,Rn=0;for(let ji of A.state.lightProbeGridArray)ji.texture!==null&&(on.textures[Rn]=ji.texture,on.min[Rn]=ji.boundingBox.min,on.max[Rn]=ji.boundingBox.max,on.resolution[Rn]=ji.resolution,on.intensity[Rn]=ji.intensity,Rn++);for(let ji in on)on[ji].length=Rn;Fn.probesSH.value=on.textures,Fn.probesMin.value=on.min,Fn.probesMax.value=on.max,Fn.probesResolution.value=on.resolution,Fn.probesIntensity.value=on.intensity}oo.upload(D,Wt(me),Fn,W)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(oo.upload(D,Wt(me),Fn,W),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Je.setValue(D,"center",q.center),Je.setValue(D,"modelViewMatrix",q.modelViewMatrix),Je.setValue(D,"normalMatrix",q.normalMatrix),Je.setValue(D,"modelMatrix",q.matrixWorld),j.uniformsGroups!==void 0){let on=j.uniformsGroups;for(let Rn=0,ji=on.length;Rn<ji;Rn++){let Dp=on[Rn];Jt.update(Dp,Vn),Jt.bind(Dp,Vn)}}return Vn}function Ze(E,V){E.ambientLightColor.needsUpdate=V,E.sunLights.needsUpdate=V,E.sunLightShadows.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function De(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return ht},this.getActiveMipmapLevel=function(){return st},this.getRenderTarget=function(){return _t},this.setRenderTargetTextures=function(E,V,at){let j=$.get(E);j.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),$.get(E.texture).__webglTexture=V,$.get(E.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:at,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,V){let at=$.get(E);at.__webglFramebuffer=V,at.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(E,V=0,at=0){_t=E,ht=V,st=at;let j=null,q=!1,Rt=!1;if(E){let kt=$.get(E);if(kt.__useDefaultFramebuffer!==void 0){X.bindFramebuffer(D.FRAMEBUFFER,kt.__webglFramebuffer),Ft.copy(E.viewport),se.copy(E.scissor),ve=E.scissorTest,X.viewport(Ft),X.scissor(se),X.setScissorTest(ve),pt=-1;return}else if(kt.__webglFramebuffer===void 0)W.setupRenderTarget(E);else if(kt.__hasExternalTextures)W.rebindTextures(E,$.get(E.texture).__webglTexture,$.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ye=E.depthTexture;if(kt.__boundDepthTexture!==ye){if(ye!==null&&$.has(ye)&&(E.width!==ye.image.width||E.height!==ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(E)}}let jt=E.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Rt=!0);let he=$.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(he[V])?j=he[V][at]:j=he[V],q=!0):E.samples>0&&W.useMultisampledRTT(E)===!1?j=$.get(E).__webglMultisampledFramebuffer:Array.isArray(he)?j=he[at]:j=he,Ft.copy(E.viewport),se.copy(E.scissor),ve=E.scissorTest}else Ft.copy(Kt).multiplyScalar(Bt).round(),se.copy(Xt).multiplyScalar(Bt).round(),ve=Ue;if(at!==0&&(j=k),X.bindFramebuffer(D.FRAMEBUFFER,j)&&X.drawBuffers(E,j),X.viewport(Ft),X.scissor(se),X.setScissorTest(ve),q){let kt=$.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,kt.__webglTexture,at)}else if(Rt){let kt=V;for(let jt=0;jt<E.textures.length;jt++){let he=$.get(E.textures[jt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+jt,he.__webglTexture,at,kt)}}else if(E!==null&&at!==0){let kt=$.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,kt.__webglTexture,at)}pt=-1};function Ge(E){let V=$.get(E);return(V.__readFormat!==E.format||V.__readType!==E.type)&&(V.__readFormat=E.format,V.__readType=E.type,V.__formatReadable=mt.textureFormatReadable(E.format),V.__typeReadable=mt.textureTypeReadable(E.type)),V}this.readRenderTargetPixels=function(E,V,at,j,q,Rt,ee,kt=0){if(!(E&&E.isWebGLRenderTarget)){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=$.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ee!==void 0&&(jt=jt[ee]),Array.isArray(jt)&&(jt=jt[0]),jt){let he=X.getBoundFramebuffer(D.READ_FRAMEBUFFER);X.bindFramebuffer(D.READ_FRAMEBUFFER,jt);try{let ye=E.textures[kt],Oe=ye.format,_e=ye.type;E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+kt);let We=Ge(ye);if(We.__formatReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-j&&at>=0&&at<=E.height-q&&D.readPixels(V,at,j,q,zt.convert(Oe),zt.convert(_e),Rt)}finally{X.bindFramebuffer(D.READ_FRAMEBUFFER,he)}}},this.readRenderTargetPixelsAsync=async function(E,V,at,j,q,Rt,ee,kt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let jt=$.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ee!==void 0&&(jt=jt[ee]),Array.isArray(jt)&&(jt=jt[0]),jt)if(V>=0&&V<=E.width-j&&at>=0&&at<=E.height-q){let he=X.getBoundFramebuffer(D.READ_FRAMEBUFFER);X.bindFramebuffer(D.READ_FRAMEBUFFER,jt);let ye=E.textures[kt],Oe=ye.format,_e=ye.type;E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+kt);let We=Ge(ye);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dn=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,dn),D.bufferData(D.PIXEL_PACK_BUFFER,Rt.byteLength,D.STREAM_READ),D.readPixels(V,at,j,q,zt.convert(Oe),zt.convert(_e),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),X.bindFramebuffer(D.READ_FRAMEBUFFER,he);let an=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Y0(D,an,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,dn),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Rt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(dn),D.deleteSync(an),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,at=0){let j=Math.pow(2,-at),q=Math.floor(E.image.width*j),Rt=Math.floor(E.image.height*j),ee=V!==null?V.x:0,kt=V!==null?V.y:0;W.setTexture2D(E,0),X.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,at,0,0,ee,kt,q,Rt),X.unbindTexture()},this.copyTextureToTexture=function(E,V,at=null,j=null,q=0,Rt=0){let ee,kt,jt,he,ye,Oe,_e,We,dn,an=E.isCompressedTexture?E.mipmaps[Rt]:E.image;if(at!==null)ee=at.max.x-at.min.x,kt=at.max.y-at.min.y,jt=at.isBox3?at.max.z-at.min.z:1,he=at.min.x,ye=at.min.y,Oe=at.isBox3?at.min.z:0;else{let Je=Math.pow(2,-q);ee=Math.floor(E.width*Je),kt=Math.floor(E.height*Je),E.isDataArrayTexture?jt=an.depth:E.isData3DTexture?jt=Math.floor(an.depth*Je):jt=1,he=0,ye=0,Oe=0}j!==null?(_e=j.x,We=j.y,dn=j.z):(_e=0,We=0,dn=0);let rn=zt.convert(V.format),kn=zt.convert(V.type),me;V.isData3DTexture?(W.setTexture3D(V,0),me=D.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(W.setTexture2DArray(V,0),me=D.TEXTURE_2D_ARRAY):(W.setTexture2D(V,0),me=D.TEXTURE_2D),X.activeTexture(D.TEXTURE0),X.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),X.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),X.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);let jn=X.getParameter(D.UNPACK_ROW_LENGTH),$e=X.getParameter(D.UNPACK_IMAGE_HEIGHT),rr=X.getParameter(D.UNPACK_SKIP_PIXELS),Vn=X.getParameter(D.UNPACK_SKIP_ROWS),Dc=X.getParameter(D.UNPACK_SKIP_IMAGES);X.pixelStorei(D.UNPACK_ROW_LENGTH,an.width),X.pixelStorei(D.UNPACK_IMAGE_HEIGHT,an.height),X.pixelStorei(D.UNPACK_SKIP_PIXELS,he),X.pixelStorei(D.UNPACK_SKIP_ROWS,ye),X.pixelStorei(D.UNPACK_SKIP_IMAGES,Oe);let Ps=E.isDataArrayTexture||E.isData3DTexture,ar=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){let Je=$.get(E),Fn=$.get(V),Li=$.get(Je.__renderTarget),on=$.get(Fn.__renderTarget);X.bindFramebuffer(D.READ_FRAMEBUFFER,Li.__webglFramebuffer),X.bindFramebuffer(D.DRAW_FRAMEBUFFER,on.__webglFramebuffer);for(let Rn=0;Rn<jt;Rn++)Ps&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$.get(E).__webglTexture,q,Oe+Rn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$.get(V).__webglTexture,Rt,dn+Rn)),D.blitFramebuffer(he,ye,he+ee,ye+kt,_e,We,_e+ee,We+kt,D.DEPTH_BUFFER_BIT,D.NEAREST);X.bindFramebuffer(D.READ_FRAMEBUFFER,null),X.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||$.has(E)){let Je=$.get(E),Fn=$.get(V);X.bindFramebuffer(D.READ_FRAMEBUFFER,Q),X.bindFramebuffer(D.DRAW_FRAMEBUFFER,rt);for(let Li=0;Li<jt;Li++)Ps?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Je.__webglTexture,q,Oe+Li):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Je.__webglTexture,q),ar?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Fn.__webglTexture,Rt,dn+Li):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Fn.__webglTexture,Rt),q!==0?D.blitFramebuffer(he,ye,he+ee,ye+kt,_e,We,_e+ee,We+kt,D.COLOR_BUFFER_BIT,D.NEAREST):ar?D.copyTexSubImage3D(me,Rt,_e,We,dn+Li,he,ye,ee,kt):D.copyTexSubImage2D(me,Rt,_e,We,he,ye,ee,kt);X.bindFramebuffer(D.READ_FRAMEBUFFER,null),X.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ar?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(me,Rt,_e,We,dn,ee,kt,jt,rn,kn,an.data):V.isCompressedArrayTexture?D.compressedTexSubImage3D(me,Rt,_e,We,dn,an.width,an.height,jt,rn,an.data):D.texSubImage3D(me,Rt,_e,We,dn,ee,kt,jt,rn,kn,an):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Rt,_e,We,ee,kt,rn,kn,an.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Rt,_e,We,an.width,an.height,rn,an.data):D.texSubImage2D(D.TEXTURE_2D,Rt,_e,We,ee,kt,rn,kn,an);X.pixelStorei(D.UNPACK_ROW_LENGTH,jn),X.pixelStorei(D.UNPACK_IMAGE_HEIGHT,$e),X.pixelStorei(D.UNPACK_SKIP_PIXELS,rr),X.pixelStorei(D.UNPACK_SKIP_ROWS,Vn),X.pixelStorei(D.UNPACK_SKIP_IMAGES,Dc),Rt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&D.generateMipmap(me),X.unbindTexture()},this.initRenderTarget=function(E){$.get(E).__webglFramebuffer===void 0&&W.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?W.setTextureCube(E,0):E.isData3DTexture?W.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?W.setTexture2DArray(E,0):W.setTexture2D(E,0),X.unbindTexture()},this.resetState=function(){ht=0,st=0,_t=null,X.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xe._getUnpackColorSpace()}};function Bg(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Se;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==s[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<s.length;++f){let p=s[f].index;for(let d=0;d<p.count;++d)u.push(p.getX(d)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Og(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][f]);let d=Og(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function Og(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Pn:h.gpuType;if(i===-1&&(i=u),i!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ce(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let d=0;d<e;d++){let x=h.getComponent(f,d);o.setComponent(f+u,d,x)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}var ZS=new Float64Array(1),cb=new Int32Array(ZS.buffer);var gf=11,St=()=>(gf=gf*16807%2147483647,gf/2147483647),xf=s=>{gf=s},te=Math.PI,ze=te*2,et=Math.sin,Nt=Math.cos,ue=Math.hypot,Le=(s,t,e)=>s<t?t:s>e?e:s,Pe=(s,t,e)=>s+(t-s)*e,yi=(s,t,e)=>(e=Le((e-s)/(t-s),0,1),e*e*(3-2*e)),uo=(s,t)=>{let e=(c,h)=>{let u=et(c*127.1+h*311.7)*43758.5453;return u-Math.floor(u)},n=Math.floor(s),i=Math.floor(t),r=s-n,a=t-i,o=r*r*(3-2*r),l=a*a*(3-2*a);return Pe(Pe(e(n,i),e(n+1,i),o),Pe(e(n,i+1),e(n+1,i+1),o),l)},It=(s,t=1)=>new Lr(s,t),Lt=(s,t,e,n=10)=>new qs(s,t,e,n,1),He=(s,t,e=10)=>new Ys(s,t,e,1),hn=(s,t,e=18,n=6,i=ze)=>new Dr(s,t,n,e,i),us=(s,t)=>new Cr(s,t,3,9);function ut(s,t,e,n=.08,i=1){let r=s/2,a=t/2,o=e/2,l=[],c=(d,x,m)=>[d,x,m];n=Math.min(n,r*.7,a*.7,o*.7);let h=(d,x,m,g)=>{let v=x>0?i:1,S=d*r*v,M=x*a,R=m*o*v;return g==="x"?c(S,M-x*n,R-m*n):g==="y"?c(S-d*n,M,R-m*n):c(S-d*n,M-x*n,R)},u=d=>{let x=[0,0,0];d.forEach(g=>g.forEach((v,S)=>x[S]+=v/d.length)),new I().subVectors(new I(...d[1]),new I(...d[0])).cross(new I().subVectors(new I(...d[2]),new I(...d[0]))).dot(new I(...x))<0&&(d=d.slice().reverse());for(let g=1;g<d.length-1;g++)l.push(...d[0],...d[g],...d[g+1])},f=[-1,1];for(let d of f){u([h(d,-1,-1,"x"),h(d,1,-1,"x"),h(d,1,1,"x"),h(d,-1,1,"x")]),u([h(-1,d,-1,"y"),h(1,d,-1,"y"),h(1,d,1,"y"),h(-1,d,1,"y")]),u([h(-1,-1,d,"z"),h(1,-1,d,"z"),h(1,1,d,"z"),h(-1,1,d,"z")]);for(let x of f){u([h(d,x,-1,"x"),h(d,x,1,"x"),h(d,x,1,"y"),h(d,x,-1,"y")]),u([h(d,-1,x,"x"),h(d,1,x,"x"),h(d,1,x,"z"),h(d,-1,x,"z")]),u([h(-1,d,x,"y"),h(1,d,x,"y"),h(1,d,x,"z"),h(-1,d,x,"z")]);for(let m of f)u([h(d,x,m,"x"),h(d,x,m,"y"),h(d,x,m,"z")])}}let p=new Se;return p.setAttribute("position",new ne(l,3)),p.computeVertexNormals(),p}function Te(s,t,e=1,n=0){let i=s.attributes.position;for(let r=0;r<i.count;r++){let a=i.getX(r),o=i.getY(r),l=i.getZ(r),c=(et(a*3.1*e+n)*et(o*2.7*e+n*2)*Nt(l*2.9*e-n)+.5*et(a*6.3*e-n)*Nt(l*5.7*e+n))*t,h=ue(a,o,l)||1;i.setXYZ(r,a+a/h*c,o+o/h*c,l+l/h*c)}return s.computeVertexNormals(),s}function Mi(s,t,e=.04){let n=new Ti;s.forEach((r,a)=>a?n.lineTo(r[0],r[1]):n.moveTo(r[0],r[1]));let i=new bs(n,{depth:t,bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelSegments:1,curveSegments:6});return i.translate(0,0,-t/2),i}function ui(s,t,e=24,n=7){return new ws(new Hi(s.map(i=>new I(...i))),e,t,n,!1)}var Cc=new Re,JS=new _n,Gg=new Qn,je=class{constructor(t=0,e=0,n=0,i=0){this.d=[],this.o=new Re().compose(new I(t,e,n),new _n().setFromEuler(new Qn(0,i,0)),new I(1,1,1))}z(t,e,n=0,i=0,r=0,a={}){t=t.index?t.toNonIndexed():t.clone(),t.deleteAttribute("uv");let o=a.s||1;Gg.set(a.rx||0,a.ry||0,a.rz||0);let l=t.attributes.position,c=t.attributes.normal,h={},u=l.count,f=_=>Math.round(l.getX(_)*500)+","+Math.round(l.getY(_)*500)+","+Math.round(l.getZ(_)*500);for(let _=0;_<u;_++){let T=f(_),P=h[T]||(h[T]={v:[0,0,0],z:{}}),C=[c.getX(_),c.getY(_),c.getZ(_)],z=C.map(H=>Math.round(H*20)).join();P.z[z]||(P.z[z]=1,P.v[0]+=C[0],P.v[1]+=C[1],P.v[2]+=C[2])}let p=new Float32Array(u*3),d=new Float32Array(u*3),x=new Float32Array(u*3),m=new Dt(e),g=a.onder?new Dt(a.onder):null,v=new Dt;t.computeBoundingBox();let S=t.boundingBox.min.y,M=t.boundingBox.max.y-S||1;for(let _=0;_<u;_++){let T=h[f(_)].v,P=ue(T[0],T[1],T[2])||1;a.zacht&&c.setXYZ(_,T[0]/P,T[1]/P,T[2]/P),p[_*3]=T[0]/P,p[_*3+1]=T[1]/P,p[_*3+2]=T[2]/P,d[_*3]=a.gloei||0,d[_*3+1]=(a.wieg||0)*(a.wiegTop?(l.getY(_)-S)/M:1),d[_*3+2]=a.lijn==null?1:a.lijn}for(let _=0;_<u;_+=3){let T=(St()-.5)*(a.v||0);for(let P=0;P<3;P++)v.copy(m),g&&v.lerp(g,1-Le((l.getY(_+P)-S)/M,0,1)),v.offsetHSL(0,0,T),v.toArray(x,(_+P)*3)}t.setAttribute("color",new Ce(x,3)),t.setAttribute("ex",new Ce(d,3)),t.setAttribute("sn",new Ce(p,3)),Cc.compose(new I(n,i,r),JS.setFromEuler(Gg),Array.isArray(o)?new I(...o):new I(o,o,o)),a.na&&Cc.premultiply(a.na),Cc.premultiply(this.o),t.applyMatrix4(Cc);let R=new Ie().getNormalMatrix(Cc),A=new I;for(let _=0;_<u;_++)A.set(p[_*3],p[_*3+1],p[_*3+2]).applyMatrix3(R).normalize(),p[_*3]=A.x,p[_*3+1]=A.y,p[_*3+2]=A.z;return this.d.push(t),this}klaar(){if(!this.d.length)return null;let t=Bg(this.d);return this.d=[],t.computeBoundingSphere(),t}};var Ke={tijd:{value:0},held:{value:new I},zonk:{value:new Dt("#fff0cf")},rand:{value:new Dt("#ffe9b0")},inkt:{value:new Dt("#241536")},lijn:{value:.0032},mist:{value:new Dt("#9fd6ef")},mistv:{value:new Tt(34,95)},nacht:{value:0},zicht:{value:new I(0,0,-8)}},kg=`float gz = dot(gp, normalize(uZi)), gl = length(uZi); if (gz < gl - 1.1) { float gd = length(gp - normalize(uZi) * gz), gr = mix(.55, 1.9, clamp(gz / gl, 0., 1.)); float gk = smoothstep(gr * 1.25, gr * .7, gd) * 1.02; if (gk > fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715))))) discard; }
`,Vg=`float wg = ex.y * (sin(uT * 1.7 + position.x * .6 + position.z * .5) * .09 + sin(uT * 3.1 + position.z * 1.3) * .035); transformed.x += wg; transformed.z += wg * .6;
`,Zr=null;function jS(){if(Zr)return Zr;let s=new Uint8Array([96,96,96,255,176,176,176,255,255,255,255,255,255,255,255,255]);return Zr=new In(s,4,1,Ln),Zr.minFilter=Zr.magFilter=sn,Zr.needsUpdate=!0,Zr}function Rs(s={}){let t=new Nr({vertexColors:!s.kaart,gradientMap:jS(),transparent:!!s.door,opacity:s.door||1,map:s.kaart||null,side:s.beide?An:Yi});return t.onBeforeCompile=e=>{e.uniforms.uT=Ke.tijd,e.uniforms.uRand=Ke.rand,e.uniforms.uMist=Ke.mist,e.uniforms.uMv=Ke.mistv,e.uniforms.uZi=Ke.zicht;let n=!s.grond&&!s.stil;e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 ex; uniform float uT; varying vec3 vEx; varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vEx = ex;
`+(s.stil?"":Vg)).replace("#include <project_vertex>",`#include <project_vertex>
vWp = (modelMatrix * vec4(transformed, 1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uT; uniform vec3 uRand, uMist; uniform vec2 uMv; varying vec3 vEx; varying vec3 vWp; uniform vec3 uZi;`+(s.kop||"")),n&&(e.fragmentShader=e.fragmentShader.replace("#include <clipping_planes_fragment>","vec3 gp = -vViewPosition; "+kg+"#include <clipping_planes_fragment>")),s.grond&&(e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+s.grond)),e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
      float rd = pow(1. - clamp(dot(normalize(vViewPosition), normal), 0., 1.), 3.2); rd *= smoothstep(-.1, .7, normal.y + normal.x * -.4);
      outgoingLight += (uRand * .35 + diffuseColor.rgb * .8) * step(.36, rd) * ${s.grond?"0.":".34"};
      float fl = .82 + .18 * sin(uT * 7. + vWp.x * 3.) * sin(uT * 11.3 + vWp.z);
      outgoingLight = mix(outgoingLight, diffuseColor.rgb * (1.15 + .25 * fl), vEx.x);
      #include <opaque_fragment>
      float md = smoothstep(uMv.x, uMv.y, length(vViewPosition)); gl_FragColor.rgb = mix(gl_FragColor.rgb, uMist, md * md * .92 * (1. - vEx.x * .5));`);for(let i in s.un||{})e.uniforms[i]=s.un[i]},t.customProgramCacheKey=()=>"v"+(s.grond?1:0)+(s.stil?1:0)+(s.door?1:0)+(s.sleutel||""),t}function Jr(s={}){return new yn({side:Tn,uniforms:{uT:Ke.tijd,uK:Ke.inkt,uL:s.lijn?{value:s.lijn}:Ke.lijn,uMist:Ke.mist,uMv:Ke.mistv,uZi:Ke.zicht},vertexShader:`attribute vec3 ex, sn; uniform float uT, uL; varying float vD; varying vec3 vG; void main() { vec3 transformed = position; ${s.stil?"":Vg} vec4 mv = modelViewMatrix * vec4(transformed, 1.); vec3 n = normalize(normalMatrix * sn); float d = -mv.z; vD = length(mv.xyz); vG = mv.xyz; mv.xyz += n * clamp(d * uL, .012, .075) * ex.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform vec3 uK, uMist; uniform vec2 uMv; uniform vec3 uZi; varying float vD; varying vec3 vG; void main() { ${s.stil?"":"vec3 gp = vG; "+kg.replace("gr * 1.25, gr * .7","gr * 1.9, gr * 1.35")} float md = smoothstep(uMv.x, uMv.y, vD); gl_FragColor = vec4(mix(uK, uMist, md * md * .95), 1.);
#include <colorspace_fragment>
 }`})}var Zn=140,ni=200,Vt={fort:[0,-5],plein:[0,7],slang:[-23,-2],woordslang:[-31,-9],meer:[26,4],zwemmen:[16.5,6.5],toren:[22,-22],klimbos:[18,-20],klimboom:[11.5,-15.5],wingsuit:[30,-30],tover:[-1,-33],labyrint:[-19,-23],memory:[-10.5,-14.5],bultenbaan:[-15,15],baan:[-27,19],trampoline:[-5,27],dorp:[5,31],speelplek:[17,33],draak:[28,22],legowoord:[7,3.5],verfletters:[-8,4.5],brievenbus:[3.4,11.5],omdebeurt:[-4.2,12.6],gekkezinnen:[12.5,15.5],voorleesboek:[-11,24],wacht:[6.5,-25]},Un=Vt,KS=[[[0,40],[1,33],[0,24],[0,14],[0,7],[0,1.5]],[[0,7],[-7,6.6],[-14,2],Un.slang],[Un.slang,[-28,-5],Un.woordslang],[[0,8],[8,7.6],[14.5,6.6]],[[0,7],[-6.6,-1],[-9,-9],Un.memory,[-14,-19],[-19,-19.6]],[Un.memory,[-7,-20],[-3,-24],[-1,-30]],[[0,7],[6.8,0],[9.6,-9],Un.klimboom,[16,-17]],[[16,-17],[24,-24],Un.wingsuit],[[0,14],[-8,14.6],Un.bultenbaan,[-21,17],Un.baan],[[0,14],[6,15.4],Un.gekkezinnen,[20,18],[25,20.5]],[[0,27],[-5,27]],[[1,32],[9,32.6],[17,33]],[[-5,27],Un.voorleesboek],[[0,11.5],Un.brievenbus],[[0,12],Un.omdebeurt],[[6.8,1],Un.legowoord],[[-6.6,5],Un.verfletters],[[-3,-24],[1.5,-24.4],[6.5,-22.6]]],Hg=[];KS.forEach(s=>{for(let t=0;t<s.length-1;t++)Hg.push([s[t][0],s[t][1],s[t+1][0],s[t+1][1]])});function ir(s,t){let e=99;for(let i of Hg){let r=i[2]-i[0],a=i[3]-i[1],o=Le(((s-i[0])*r+(t-i[1])*a)/(r*r+a*a||1),0,1);e=Math.min(e,ue(s-i[0]-o*r,t-i[1]-o*a))}let n=[[0,7,3.4],[Un.slang[0],Un.slang[1],5.2],[0,31,4.6],[Un.tover[0],Un.tover[1],8.4]];for(let i of n)e=Math.min(e,Math.max(0,ue(s-i[0],t-i[1])-i[2]));return e}var Cs=(s,t)=>ue((s-27)/1.15,(t-3.5)/.82)-9.4+1.3*et(s*.5)*Nt(t*.6),Wg=(s,t)=>{let e=Math.atan2(t,s);return 47+3.2*et(e*3+1)+2*et(e*7)-ue(s,t)},$S=[[-1,-35,11,4.2],[-27,-11,11,2.2],[30,-31,9.5,8.5],[20,-22,9,2.6],[-27,20,9.5,2.6],[29,23,8,3.4],[-19,-25,9,1.2],[5,31,11,.9]];function QS(s,t){let e=ir(s,t),n=.5*(uo(s*.09+9,t*.09)-.4);for(let l of $S){let c=ue(s-l[0],t-l[1])+1.6*(uo(s*.22+l[2],t*.22)-.5),h=Pe(8.5,1.3,yi(1.6,3.4,e));n+=l[3]*(1-yi(l[2]-h,l[2]+h*.35,c))}let i=Wg(s,t),r=yi(-4,-34,t+.35*Math.abs(s)),a=yi(7,-3,i);n+=a*r*(9+9*uo(s*.13,t*.13))*yi(1,4,e);let o=Cs(s,t);return n=Pe(n,Math.min(n,-1.7),yi(1.1,-1.4,o)),o<4&&(n=Pe(n,n*.35,yi(4,0,o))),i<0&&(n=Pe(n,-4,yi(0,5,-i)*(1-r))),n-=yi(1.4,.2,e)*.1,n}var Ic=new Float32Array((ni+1)*(ni+1));for(let s=0;s<=ni;s++)for(let t=0;t<=ni;t++)Ic[s*(ni+1)+t]=QS((t/ni-.5)*Zn,(s/ni-.5)*Zn);function Yt(s,t){let e=Le((s/Zn+.5)*ni,0,ni-.001),n=Le((t/Zn+.5)*ni,0,ni-.001),i=e|0,r=n|0,a=e-i,o=n-r,l=r*(ni+1)+i;return Pe(Pe(Ic[l],Ic[l+1],a),Pe(Ic[l+ni+1],Ic[l+ni+2],a),o)}var _f={winter:{gras:"#7fb089",gras2:"#5f9a7c",blad:["#3f8f6b","#2f7a63","#57a37a"],sneeuw:1,mist:"#bfe0f2",lucht:["#3f86d6","#cfeaf8"]},lente:{gras:"#79c142",gras2:"#56a33a",blad:["#62b83c","#f08ab0","#4a9f3c"],sneeuw:0,mist:"#a8dff0",lucht:["#2f86e0","#bfeaf6"]},zomer:{gras:"#6fb536",gras2:"#4b9434",blad:["#4fa436","#3b8a35","#6ab83c"],sneeuw:0,mist:"#9fd6ef",lucht:["#1f78dc","#a8e2f5"]},herfst:{gras:"#a9a63a",gras2:"#8a8a34",blad:["#e0802a","#c9502a","#e8b03a"],sneeuw:0,mist:"#f0d9b0",lucht:["#4f88c8","#f6dcae"]}};function Xg(s,t){let e=_f[t.seizoen],n=t.oud?192:320,i=new Uint8Array(n*n*4);for(let m=0;m<n;m++)for(let g=0;g<n;g++){let v=((g+.5)/n-.5)*Zn,S=((m+.5)/n-.5)*Zn,M=(m*n+g)*4;i[M]=Le(ir(v,S)/3,0,1)*255,i[M+1]=Le((Cs(v,S)+3)/6,0,1)*255,i[M+2]=Le((Wg(v,S)+3)/6,0,1)*255,i[M+3]=255}let r=new In(i,n,n,Ln);r.minFilter=r.magFilter=qe,r.needsUpdate=!0;let a={uK:{value:r},uG:{value:new Dt(e.gras)},uG2:{value:new Dt(e.gras2)},uS:{value:e.sneeuw}},o=`
uniform sampler2D uK; uniform vec3 uG, uG2; uniform float uS;
float hs(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float rs(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hs(i), hs(i + vec2(1., 0.)), f.x), mix(hs(i + vec2(0., 1.)), hs(i + vec2(1., 1.)), f.x), f.y); }`,l=`
  vec2 w = vWp.xz; vec4 km = texture2D(uK, w / ${Zn}. + .5); float n1 = rs(w * .55), n2 = rs(w * 2.3), n3 = rs(w * 6.);
  float pd = km.r * 3. + (n2 - .5) * .34 + (n3 - .5) * .12, st = vEx.z + (n2 - .5) * .22;
  vec3 g = mix(uG2, uG, smoothstep(.44, .5, n1)); g = mix(g, uG * 1.14, step(.66, n1));
  vec2 c = floor(w * 1.9), f = fract(w * 1.9) - .5; float hh = hs(c); f -= (vec2(hs(c + 7.), hs(c + 3.)) - .5) * .5; float spr = step(abs(f.x * 1.5 - abs(f.y) * .7 * sign(hh - .5)), .055) * step(abs(f.y), .2) * step(.62, hh); g = mix(g, uG2 * .74, spr);
  g = mix(g, vec3(.97, .99, 1.), uS * step(.5, n1 * .55 + n2 * .3 + n3 * .15 + .04));
  vec3 a = mix(vec3(.56, .33, .15), vec3(.66, .41, .19), step(.5, n2)); a = mix(a, vec3(.75, .5, .25), step(.7, rs(w * 1.1))); float kei = step(.83, hs(floor(w * 3.1))) * step(length(fract(w * 3.1) - .5), .3); a = mix(a, vec3(.82, .64, .42), kei); a = mix(a, vec3(.86, .9, .96), uS * .55 * step(.55, n1));
  g = mix(g, uG2 * .5, step(pd, 1.5) * step(1.3, pd)); g = mix(g, a, step(pd, 1.3)); g = mix(g, a * .62, step(pd, 1.3) * step(1.13, pd));
  float oe = min(km.g, km.b) * 6. - 3. + (n2 - .5) * .5; g = mix(g, vec3(.84, .67, .36), step(oe, .9) * step(vWp.y, .9)); g = mix(g, vec3(.95, .8, .48), step(oe, .55) * step(vWp.y, .9));
  float la = vWp.y * 1.15 + n1 * 1.3; vec3 r = mix(vec3(.2, .17, .27), vec3(.29, .25, .36), step(.5, fract(la * .5))); r = mix(r, vec3(.38, .34, .45), step(.72, rs(vec2(w.x + w.y, vWp.y * 2.2) * .9))); r = mix(r, vec3(.1, .07, .17), step(.9, fract(la)) ); r = mix(r, vec3(.94, .97, 1.), step(7.4 - uS * 5., vWp.y + n2 * 2.) * step(.55, n1 + .2));
  g = mix(g, r, step(.42, st)); g = mix(g, uG2 * .42, step(.34, st) * step(st, .42) * (1. - uS));
  g = mix(g, vec3(.05, .3, .42), smoothstep(-.2, -1.5, vWp.y)); diffuseColor.rgb = g;`,c=Rs({grond:l,kop:o,un:a,stil:1}),h=(t.oud,5),u=t.oud?80:ni,f=u/h,p=Zn/u;for(let m=0;m<h;m++)for(let g=0;g<h;g++){let v=[],S=[],M=[],R=[],A=f+1;for(let P=0;P<=f;P++)for(let C=0;C<=f;C++){let z=(g*f+C)*p-Zn/2,H=(m*f+P)*p-Zn/2,k=.35,Q=Yt(z+k,H)-Yt(z-k,H),rt=Yt(z,H+k)-Yt(z,H-k),ht=ue(Q,2*k,rt);v.push(z,Yt(z,H),H),M.push(-Q/ht,2*k/ht,-rt/ht),S.push(0,0,1-2*k/ht)}for(let P=0;P<f;P++)for(let C=0;C<f;C++){let z=P*A+C;R.push(z,z+A,z+1,z+1,z+A,z+A+1)}if(!v.some((P,C)=>C%3===1&&P>-3.9))continue;let _=new Se;_.setAttribute("position",new ne(v,3)),_.setAttribute("normal",new ne(M,3)),_.setAttribute("ex",new ne(S,3)),_.setAttribute("color",new ne(v.map(()=>1),3)),_.setIndex(R);let T=new Ae(_,c);T.receiveShadow=!0,T.updateMatrix(),T.matrixAutoUpdate=!1,s.add(T)}let d=new yn({transparent:!0,uniforms:{uT:t.U.tijd,uK:a.uK,uMist:t.U.mist,uMv:t.U.mistv},vertexShader:"varying vec3 vP; varying float vD; void main() { vP = (modelMatrix * vec4(position, 1.)).xyz; vec4 mv = modelViewMatrix * vec4(position, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`varying vec3 vP; varying float vD; uniform float uT; uniform sampler2D uK; uniform vec3 uMist; uniform vec2 uMv; ${o.split(`
`).slice(2).join(`
`)}
    void main() { vec2 w = vP.xz; vec2 q = w / ${Zn}. + .5; float bin = step(abs(q.x - .5), .5) * step(abs(q.y - .5), .5); vec4 km = mix(vec4(1., 1., 0., 1.), texture2D(uK, clamp(q, 0., 1.)), bin); float d = -min(km.g, km.b) * 6. + 3.; float n = rs(w * .9 + vec2(uT * .25, uT * .1)), n2 = rs(w * 2.1 - vec2(uT * .3, -uT * .2));
      vec3 c = mix(vec3(.02, .42, .68), vec3(.05, .56, .8), step(.5, n)); c = mix(c, vec3(.16, .72, .86), step(d + n * .9, 1.5)); c = mix(c, vec3(.62, .93, 1.), step(.79, n * .6 + n2 * .45));
      float g = d + sin(uT * 1.3 + w.x * .4 + w.y * .3) * .22 + (n2 - .5) * .7; c = mix(c, vec3(1.), step(g, .55)); float g2 = d - .95 + sin(uT * 1.3 + 1.5 + w.x * .3) * .22 + (n2 - .5) * .6; c = mix(c, vec3(.9, .98, 1.), step(abs(g2), .1));
      float md = smoothstep(uMv.x, uMv.y * 1.3, vD); gl_FragColor = vec4(mix(c, uMist, md * .9), mix(.9, 1., step(g, .55)));
#include <colorspace_fragment>
 }`}),x=new Ae(new vn(420,420),d);return x.rotation.x=-Math.PI/2,x.position.y=-.42,x.renderOrder=2,s.add(x),{S:e,un:a}}function qg(s,t,e,n){let i=new yn({side:Tn,depthWrite:!1,uniforms:{a:{value:new Dt(t.lucht[0])},b:{value:new Dt(t.lucht[1])},uT:e.tijd,uMist:e.mist,uN:e.nacht},vertexShader:"varying vec3 vP; void main() { vP = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }",fragmentShader:`varying vec3 vP; uniform vec3 a, b, uMist; uniform float uT, uN; float hs(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); } float rs(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hs(i), hs(i + vec2(1., 0.)), f.x), mix(hs(i + vec2(0., 1.)), hs(i + vec2(1., 1.)), f.x), f.y); }
    void main() { vec3 d = normalize(vP); float h = d.y; vec3 c = mix(uMist, b, smoothstep(-.02, .1, h)); c = mix(c, a, smoothstep(.06, .55, h)); vec3 z = normalize(vec3(-.45, .42, -.62)); float s = dot(d, z); c += vec3(1., .8, .45) * pow(max(s, 0.), 24.) * .5; c = mix(c, vec3(1., .97, .82), smoothstep(.9965, .997, s));
      vec2 q = d.xz / (h + .22) * 1.7 + uT * .006; float n = rs(q * 1.3) * .6 + rs(q * 3.1) * .28 + rs(q * 7.) * .12; float w = step(.57, n) * smoothstep(.03, .09, h); float l = rs(q * 1.3 + .12) * .6 + rs(q * 3.1 + .2) * .28 + rs(q * 7.) * .12; c = mix(c, mix(vec3(.72, .83, .95), vec3(1.), step(l, n + .01)), w * .95); if (uN > .5) { vec3 nk = mix(uMist, mix(vec3(.16, .15, .46), vec3(.05, .05, .22), smoothstep(.1, .7, h)), smoothstep(-.02, .14, h)); nk = mix(nk, nk + vec3(.1, .1, .2), w * .8); vec2 sg = d.xz / (h + .5) * 46.; vec2 si = floor(sg); float sr = hs(si); float sd = length(fract(sg) - .5 + (vec2(hs(si + 3.), hs(si + 7.)) - .5) * .5); nk += vec3(1., .96, .8) * step(.93, sr) * smoothstep(.16, .05, sd) * (.6 + .4 * sin(uT * 2. + sr * 90.)) * smoothstep(.06, .2, h) * (1. - w); nk = mix(nk, vec3(1., .97, .8), smoothstep(.995, .9958, s)); nk += vec3(.4, .4, .7) * pow(max(s, 0.), 60.) * .6; c = nk; } gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
 }`}),r=new Ae(new Js(180,32,20),i);return r.renderOrder=-5,r.frustumCulled=!1,s.add(r),r}var Gn="#8a5228",En="#b5733a",ke="#5a3118",fi="#8f889c",Pi="#b3abbb",Jn="#625a72",gn="#ffc233",ii="#d92a2a",Ii="#2660d8";var Pc="#3d9a3a",Rp=(s,t,e,n,i,r,a,o={})=>{let l=Math.max(1,Math.round(r/.42)),c=Math.max(1,Math.round(i/.7)),h=Nt(o.ry||0),u=et(o.ry||0);for(let f=0;f<l;f++){let p=-i/2,d=f%2?.5:0;for(let x=0;x<c+(d?1:0);x++){let m=x===0&&d||x===c&&d?i/c/2:i/c,g=p+m/2;p+=m,!(o.stuk&&f>l*.45&&St()<o.stuk*f/l)&&s.z(ut(m*.96,r/l*.95,a*(.9+St()*.16),.045),[fi,Pi,Jn,fi][St()*4|0],t+g*h,e+(f+.5)*r/l,n-g*u,{ry:(o.ry||0)+(St()-.5)*.04,v:.03})}}},jr=(s,t,e,n,i,r,a={})=>{s.z(Lt(.05,.07,i,6),ke,t,e+i/2,n),s.z(It(.1,1),gn,t,e+i+.05,n);let o=a.b||.8,l=a.l||1.2;s.z(Mi([[0,0],[o,0],[o,-l],[o/2,-l*.74],[0,-l]],.03,.01),r,t+.06,e+i-.1,n,{wieg:.9,ry:a.ry||0}),s.z(Mi([[o*.5,-l*.16],[o*.74,-l*.36],[o*.5,-l*.56],[o*.26,-l*.36]],.05,.01),gn,t+.06,e+i-.1,n,{wieg:.9,lijn:.4,ry:a.ry||0})},sr=(s,t,e,n,i,r=1.5)=>{s.z(Lt(.055,.08,r,6),ke,e,n+r/2,i),s.z(ut(.26,.24,.26,.05,1.3),Jn,e,n+r,i),t.push([e,n+r+.32,i])},vf=(s,t,e,n,i,r,a={})=>{s.z(Mi([[-.5,.55],[0,.68],[.5,.55],[.46,-.1],[0,-.66],[-.46,-.1]],.12,.05),gn,t,e,n,Object.assign({s:i},a)),s.z(Mi([[-.38,.44],[0,.55],[.38,.44],[.35,-.06],[0,-.5],[-.35,-.06]],.2,.02),r,t,e,n,Object.assign({s:i,lijn:.5},a))},Yg=(s,t,e,n,i,r,a,o=8)=>{s.z(He(i,r,o),a,t,e+r/2,n,{v:.05,ry:.2}),s.z(Lt(i*1.04,i*1.1,.16,o),ke,t,e,n,{ry:.2}),s.z(It(.14,1),gn,t,e+r,n),s.z(He(.05,.5,5),gn,t,e+r+.3,n)},fo=(s,t,e,n,i,r=1)=>{s.z(ut(.52*r,.7*r,.12,.04),ke,t,e,n,{ry:i}),s.z(ut(.36*r,.52*r,.17,.03),"#ffd76a",t,e,n,{ry:i,gloei:1,lijn:0}),s.z(ut(.05*r,.54*r,.2,.01),ke,t,e,n,{ry:i,lijn:0})},Cp=(s,t,e,n,i,r,a=4)=>{for(let o=0;o<a;o++){let l=o*2.3,c=(.9-o*.14)*i;s.z(Lt(.02*i,.2*i,c,5),r,t+Nt(l)*.2*i*(o?1:0),e+c*.42,n+et(l)*.2*i*(o?1:0),{rz:-Nt(l)*.4*(o?1:0),rx:et(l)*.4*(o?1:0),gloei:.55})}},Zg=(s,t,e,n,i,r)=>s.z(Te(It(.6,1),.09,1.3,t),r||fi,t,e,n,{s:Array.isArray(i)?i:[i,i*.8,i],v:.05,ry:t*3,onder:Jn}),Ip={fort(s,t,e){let[n,i]=Vt.fort,r=Yt(n,i)-.2,a=e.S.blad;s.z(Te(Lt(1.7,2.9,9,14),.16,.8),Gn,n,r+4.4,i,{onder:ke,v:.03});for(let o=0;o<8;o++){let l=o/8*ze+.2;Math.abs(l-1.57)<.4||s.z(ui([[Nt(l)*1.5,2.6,et(l)*1.5],[Nt(l)*2.9,1,et(l)*2.9],[Nt(l)*4.6,.05,et(l)*4.6],[Nt(l)*5.4,-.7,et(l)*5.4]],.46-o%2*.1,9,7),Gn,n,r,i,{onder:ke})}[[-2.2,7.6,.4,-5.2,10.4,.8],[2.3,7.8,.2,5.3,10.8,.4],[0,8.4,-1,-.6,12.6,-2.6]].forEach(o=>s.z(ui([[o[0]*.3,o[1]-1,o[2]],[o[0],o[1],o[2]],[o[3],o[4],o[5]]],.5,8,7),Gn,n,r,i)),[[0,13.6,-1.6,4.1],[-4.6,11.7,0,3.2],[4.9,12,-.4,3.3],[-2.6,15.7,-1.8,2.9],[2.9,15.9,-2,2.8],[0,11.6,-4.6,3.4],[-6.6,10.5,-2,2.2],[7,10.8,-2,2.2],[0,17.4,-2.2,2.2]].forEach((o,l)=>{s.z(Te(It(o[3],3),.22,.9,l),a[1],n+o[0],r+o[1],i+o[2],{onder:"#1f5a30",wieg:.5,wiegTop:1,zacht:1});for(let c=0;c<4;c++){let h=c*1.9+l,u=o[3]*.62;s.z(Te(It(o[3]*.42,2),.1,1.4,c),a[c%2?0:2],n+o[0]+Nt(h)*u,r+o[1]+o[3]*.5,i+o[2]+et(h)*u,{wieg:.5,lijn:.75,zacht:1})}}),s.z(Lt(4.3,3.9,.42,12),En,n,r+5,i,{v:.03}),s.z(Lt(4.4,4.4,.14,12),ke,n,r+4.78,i);for(let o=0;o<9;o++)s.z(ut(.16,1.9,.16,.03),ke,n+Nt(o*.698)*3.1,r+4,i+et(o*.698)*3.1,{rz:Nt(o*.698)*.55,rx:-et(o*.698)*.55});for(let o=0;o<26;o++){let l=o/26*ze;Math.abs(l-1.57)<.22||(s.z(Lt(.13,.15,1.15,6),o%2?Gn:En,n+Nt(l)*4.05,r+5.7,i+et(l)*4.05),s.z(He(.15,.3,6),o%2?Gn:En,n+Nt(l)*4.05,r+6.42,i+et(l)*4.05,{lijn:.6}))}s.z(ut(3.1,2.1,2.7,.1),"#c98a4a",n,r+6.25,i+.5,{v:.03});for(let o=-1;o<2;o+=2)for(let l=-1;l<2;l+=2)s.z(ut(.3,2.3,.3,.05),ke,n+o*1.5,r+6.3,i+.5+l*1.3);s.z(ut(3.3,.2,2.9,.05),ke,n,r+6.9,i+.5),s.z(ut(1.02,1.5,.16,.06),ke,n,r+5.96,i+1.88),s.z(ut(.74,1.3,.3,.05),Ii,n,r+5.88,i+1.9),s.z(It(.07,1),gn,n+.25,r+5.9,i+2.02),fo(s,n-1.02,r+6.2,i+1.87,0),fo(s,n+1.02,r+6.2,i+1.87,0),s.z(Mi([[-2.2,0],[0,1.9],[2.2,0]],3.5,.05),ii,n,r+7.35,i+.5,{v:.05}),s.z(ut(.3,.3,3.7,.06),gn,n,r+9.2,i+.5),vf(s,n,r+8.05,i+2.38,1,Ii),[[-5.1,2.1,7.4,Ii],[5.2,1.5,8.8,ii]].forEach((o,l)=>{let c=n+o[0],h=i+o[1],u=Yt(c,h)-.3;s.z(Lt(1.12,1.5,o[2]*.62,10),fi,c,u+o[2]*.31,h,{v:.05,onder:Jn});for(let f=0;f<14;f++){let p=St()*ze,d=.5+St()*o[2]*.5;s.z(ut(.5,.3,.2,.05),f%2?Pi:Jn,c+Nt(p)*(1.48-d*.075),u+d,h+et(p)*(1.48-d*.075),{ry:-p+te/2,lijn:.6})}s.z(Lt(1.5,1.2,.5,10),En,c,u+o[2]*.64,h),s.z(Lt(1.28,1.28,1.5,10),"#c98a4a",c,u+o[2]*.74,h,{v:.04}),fo(s,c,u+o[2]*.76,h+1.27,0,.9),fo(s,c+(l?-1.27:1.27),u+o[2]*.76,h,te/2,.9),Yg(s,c,u+o[2]*.85,h,1.95,2.7,o[3]),s.z(ut(.85,1.35,.2,.05),ke,c,u+.95,h+1.42,{rx:-.06}),jr(s,c+(l?.2:-.2),u+o[2]*.85+2.6,h,1.5,l?gn:ii,{b:.9,l:.6})});for(let o=0;o<12;o++)s.z(ut(1.5,.17,.46,.04),En,n,r+.55+o*.4,i+7.2-o*.29,{v:.05});[-.82,.82].forEach(o=>{s.z(ui([[n+o,r+.4,i+7.4],[n+o,r+5.05,i+3.95]],.1,2,6),ke);for(let l=0;l<5;l++)s.z(Lt(.06,.07,1,6),ke,n+o,r+1.2+l*1,i+7-l*.72);s.z(ui([[n+o,r+1.6,i+7.05],[n+o,r+5.9,i+3.9]],.05,4,5),"#e8c98a",0,0,0,{lijn:.5})}),[[-2.7,7.3],[2.7,7.3]].forEach(o=>sr(s,t,n+o[0],Yt(n+o[0],i+o[1]),i+o[1],1.9)),[[-3.4,2.6],[3.4,2.6]].forEach(o=>t.push([n+o[0],r+7,i+o[1]])),jr(s,n-2.2,r+9,i+.2,2.6,Ii,{b:1.3,l:.9}),[[-2.1,9.1],[-3.3,8.2]].forEach(o=>{s.z(ut(.62,.62,.62,.06),En,n+o[0]-1.2,Yt(n+o[0]-1.2,i+o[1])+.3,i+o[1],{ry:o[0]})})},slang(s,t){let[e,n]=Vt.slang,i=Yt(e,n);s.z(Lt(5.2,5.4,.3,24),Pi,e,i-.02,n,{v:.03}),s.z(Lt(4.5,4.5,.34,24),"#c9b98a",e,i,n,{v:.02,lijn:0}),s.z(hn(3.1,.1,30,5),"#7a9a5a",e,i+.17,n,{rx:te/2,lijn:0});for(let u=0;u<16;u++){let f=u/16*ze;s.z(ut(.66,.1,.34,.03),u%2?"#4f8f6a":"#e0a040",e+Nt(f)*3.85,i+.18,n+et(f)*3.85,{ry:-f,lijn:.4})}let r="#5f9f78",a="#3d7560",o=e-4.4,l=n-4.2,c=new je(o,i,l,.78);c.d=s.d;let h=(...u)=>c.z(...u);h(Te(It(2.2,2),.12,.7),r,0,3.1,0,{s:[1.12,.82,1.15],onder:a,v:.05}),h(ut(3.1,1,2.9,.3,.8),r,0,2.75,1.7,{v:.05}),h(ut(2.9,.62,2.7,.2),r,0,.42,1.7,{v:.05,onder:a}),h(ut(2.5,1.7,1.2,.2),"#3a1626",0,1.5,.7,{lijn:0}),h(ut(1.7,.16,2.5,.06),"#d8344a",0,.82,1.9,{lijn:.5}),[-1,1].forEach(u=>{h(ut(.35,.12,.9,.05),"#d8344a",u*.3,.84,3.4,{ry:u*.3,lijn:.6}),h(He(.24,.95,6),"#fff6de",u*1.05,1.95,2.85,{rx:te+.1}),h(He(.16,.5,6),"#fff6de",u*.95,.95,2.8),h(It(.42,2),"#ffcf3a",u*1.5,3.5,1.5,{gloei:1}),h(ut(.13,.62,.2,.04),"#1a0f22",u*1.58,3.5,1.86,{ry:u*.5,lijn:0}),h(ut(1,.3,.7,.1),a,u*1.42,4,1.45,{rz:-u*.35,rx:.15}),h(It(.12,1),"#1a3a30",u*.45,3.1,3.16,{lijn:0})});for(let u=0;u<7;u++)h(He(.3,.8,5),"#e0a040",0,4.9-u*.16,.5-u*.5,{rx:-.5});[[-2.9,.9,-1.4,1.35],[-4.6,.6,.3,1.15],[-4.9,.3,2.6,.95],[3.4,.8,-1.2,1.2],[5.2,.4,.2,.95]].forEach(u=>h(Te(It(u[3],2),.08),r,u[0],u[1],u[2],{onder:a,v:.05})),[[4.3,2.8,2.4],[2.4,4.5,1.2],[-2.2,4.6,2.6],[4.9,-1.6,2.9]].forEach((u,f)=>{let p=e+u[0],d=n+u[1],x=Yt(p,d);s.z(Lt(.52,.6,.3,8),Jn,p,x+.15,d),s.z(Lt(.38,.42,u[2],8),Pi,p,x+u[2]/2+.2,d,{v:.05}),f%2===0?s.z(ut(1,.28,1,.05),fi,p,x+u[2]+.3,d,{ry:.2*f}):s.z(Lt(.38,.4,1.1,8),Pi,p+.9,x+.38,d+.5,{rz:te/2,ry:f}),f%2===0&&t.push([p,x+u[2]+.75,d])})},wacht(s,t){let[e,n]=Vt.wacht,i=Yt(e,n);s.z(Lt(2.9,3.1,.3,16),fi,e,i-.02,n,{v:.04}),s.z(Lt(2.4,2.4,.34,16),"#d8c090",e,i,n+.1,{lijn:0}),s.z(Lt(1.15,1.4,3.6,9),Pi,e-.3,i+1.9,n-.9,{v:.05,onder:Jn}),s.z(Lt(1.5,1.35,.4,9),fi,e-.3,i+3.8,n-.9);for(let r=0;r<8;r++){let a=r/8*ze;s.z(ut(.42,.46,.42,.07),Pi,e-.3+Nt(a)*1.22,i+4.2,n-.9+et(a)*1.22,{ry:-a})}s.z(ut(.8,1.5,.2,.06),ke,e-.3,i+.9,n+.38),s.z(ut(.62,1.3,.26,.05),Gn,e-.3,i+.85,n+.4),s.z(It(.07,1),gn,e-.08,i+.9,n+.56),fo(s,e-.3,i+2.7,n+.28,0,1),s.z(Lt(.34,.42,.5,8),"#2a6ad0",e-.3,i+4.2,n-.9),s.z(Lt(.24,.3,1.5,9),"#3a8af0",e-.05,i+4.75,n-.35,{rx:te/2-.35,ry:.35}),s.z(hn(.28,.09,12,6),gn,e+.2,i+5,n+.32,{rx:-.35,ry:.35}),jr(s,e-1.2,i+4,n-1.5,2.1,ii),Rp(s,e-2.3,i+.1,n+.1,1.7,1.1,.5,{ry:.5}),s.z(ut(1.5,.95,.14,.05),ke,e+1.75,i+1.5,n+1.35,{ry:-.25}),s.z(ut(1.3,.76,.2,.04),"#fff2d4",e+1.75,i+1.5,n+1.35,{ry:-.25,lijn:.3}),s.z(Lt(.06,.08,1.3,6),ke,e+1.75,i+.65,n+1.3),[["#e8483a",-.38],["#2f7be8",0],["#2f9a58",.38]].forEach(r=>s.z(ut(.28,.34,.1,.03),r[0],e+1.75+r[1]*.97,i+1.5,n+1.45+r[1]*.25,{ry:-.25,lijn:.4})),s.z(Te(It(.72,2),.06,.8),"#8a5ae0",e+1.55,i+.62,n-.45,{s:[1.05,.9,1],onder:"#5a34a8",zacht:1}),[-1,1].forEach(r=>{s.z(It(.2,2),"#ffffff",e+1.45+r*.25,i+.86,n+.12),s.z(It(.1,1),"#1a0f22",e+1.43+r*.23,i+.86,n+.28,{lijn:0})}),s.z(It(.17,1),"#3a1030",e+1.5,i+.48,n+.2,{s:[1.3,.5,.5],lijn:.4}),[-2.1,2.5].forEach(r=>sr(s,t,e+r,i,n+1.9,1.5))},woordslang(s,t){let[e,n]=Vt.woordslang,i=Yt(e,n);s.z(Lt(1.9,2.1,.4,10),fi,e,i,n,{v:.05}),Rp(s,e,i+.1,n-1.5,3.6,2.9,.6,{stuk:.3}),s.z(ut(2.3,1.7,.2,.06),ke,e,i+1.75,n-1.12),s.z(ut(2.06,1.46,.26,.05),"#e8d6a6",e,i+1.75,n-1.12,{lijn:.4}),s.z(ui([[-.8,-.2,0],[-.45,.25,0],[-.05,-.15,0],[.35,.25,0],[.7,.05,0]],.13,18,7),Pc,e,i+1.78,n-.95,{lijn:.7}),s.z(It(.2,1),Pc,e+.76,i+1.86,n-.92),s.z(It(.05,1),"#ffffff",e+.82,i+1.93,n-.76,{lijn:.4}),[-1.6,1.6].forEach(r=>sr(s,t,e+r,i,n-.2,1.4))},zwemmen(s,t){let[e,n]=Vt.zwemmen;for(let i=0;i<12;i++)s.z(ut(.52,.16,2,.04),i%3?En:Gn,e+i*.58,.28,n,{v:.05,ry:(St()-.5)*.05});for(let i=0;i<4;i++)[-1,1].forEach(r=>{s.z(Lt(.15,.17,3.2,7),ke,e+.2+i*2,-.5,n+r*.95),s.z(Lt(.2,.2,.12,7),Jn,e+.2+i*2,1.1,n+r*.95)});s.z(ut(2.9,.11,.72,.03),Ii,e+7.6,.6,n,{rz:.07}),s.z(ut(.4,.3,.8,.05),ke,e+6.4,.42,n),s.z(hn(.5,.17,18,8),ii,e+.2,1.15,n+1.12),[0,1.57,3.14,4.71].forEach(i=>s.z(ut(.22,.36,.38,.05),"#ffffff",e+.2+Nt(i)*.5,1.15+et(i)*.5,n+1.12,{rz:i,lijn:0})),jr(s,e-.6,Yt(e-.6,n-1.5),n-1.5,3,"#18b0d0"),sr(s,t,e-.6,Yt(e-.6,n+1.7),n+1.7,1.5)},waterval(s){[[-3.2,3,0,2.6],[3.4,3.2,.4,2.8],[0,4.6,-2.4,3.6],[-4.8,1.2,1.4,1.8],[5,1.2,1.8,1.7]].forEach(n=>s.z(Te(It(n[3],2),.3,.6,n[0]),fi,33+n[0],n[1]-.6,-9.5+n[2],{onder:Jn,v:.06,s:[1,1.15,.9]})),s.z(ut(3.6,.5,1.3,.2),Pi,33,5.6,-9.5+.2),[[22.6,9.5],[31.5,10],[29,-2.6]].forEach((n,i)=>{s.z(Lt(.7,.74,.08,12),"#3f9a48",n[0],-.36,n[1],{lijn:.6}),i<2&&s.z(It(.2,1),"#ff9ac0",n[0]+.15,-.2,n[1])}),s.z(Te(It(1.2,2),.08),Pi,28.5,.1,3,{onder:"#4a7a72",s:[1,1.15,.95],rz:.22,v:.04}),[-.42,.42].forEach(n=>s.z(ut(.34,.2,.2,.04),Jn,28.5+n,.5+n*.2,4.05,{rz:.22,lijn:.5})),s.z(ut(.3,.6,.3,.07),fi,28.45,.15,4.15,{rz:.22}),s.z(ut(2.2,.5,2,.08),Pi,28.2,1.35,3,{rz:.22})},toren(s,t){let e=[[16,-22.5,3.4,Ii],[21.5,-25,5.2,ii],[25.5,-20,4,"#7a46c8"]];e.forEach(i=>{let[r,a,o,l]=i,c=Yt(r,a);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(h=>{s.z(Lt(.16,.2,o+2.4,7),Gn,r+h[0],c+(o+2.4)/2,a+h[1])}),s.z(ut(2.7,.22,2.7,.05),En,r,c+o,a,{v:.04}),[[0,-1.2,2.5,.08],[-1.2,0,.08,2.5],[1.2,0,.08,2.5]].forEach(h=>s.z(ut(h[2],.1,h[3],.02),ke,r+h[0],c+o+.7,a+h[1])),Yg(s,r,c+o+2.2,a,2.1,1.9,l,4);for(let h=0;h<o/.42;h++)s.z(ut(.85,.1,.12,.02),En,r,c+.35+h*.42,a+1.12);s.z(ut(.1,o,.1,.02),ke,r-.42,c+o/2,a+1.12),s.z(ut(.1,o,.1,.02),ke,r+.42,c+o/2,a+1.12)});let n=(i,r)=>{let a=Yt(i[0],i[1])+i[2],o=Yt(r[0],r[1])+r[2],l=-Math.atan2(r[1]-i[1],r[0]-i[0]);for(let c=3;c<13;c++){let h=c/15;s.z(ut(.3,.1,1,.02),En,i[0]+(r[0]-i[0])*h,a+(o-a)*h-.7*et(h*te),i[1]+(r[1]-i[1])*h,{ry:l,v:.05})}[-.5,.5].forEach(c=>{let h=et(l)*c,u=Nt(l)*c;s.z(ui([[i[0]+h,a+.8,i[1]+u],[(i[0]+r[0])/2+h,(a+o)/2+.1,(i[1]+r[1])/2+u],[r[0]+h,o+.8,r[1]+u]],.045,12,5),"#e8c98a",0,0,0,{lijn:.5})})};n(e[0],e[1]),n(e[1],e[2]),s.z(ui([[17.1,Yt(16,-22.5)+3.4,-21.5],[18.4,4.4,-19.6],[17.8,2.9,-18],[16.2,1.9,-17.2]],.42,18,8),"#ffb52e"),sr(s,t,14.6,Yt(14.6,-18.6),-18.6,1.7),sr(s,t,19.6,Yt(19.6,-17.6),-17.6,1.7)},klimboom(s){let[t,e]=Vt.klimboom,n=Yt(t,e-2.2),i=e-2.2;s.z(Te(Lt(.55,.9,5.4,9),.08),Gn,t,n+2.6,i,{onder:ke}),[[-1,1.5],[1,2.8],[-1,4.1]].forEach((r,a)=>{s.z(ui([[0,r[1]-.2,.2],[r[0]*1.3,r[1],.5],[r[0]*2.1,r[1]+.1,.6]],.17,6,6),Gn,t,n,i),s.z(ut(.66,.66,.5,.09),["#e8483a","#2f7be8","#f4b62c"][a],t+r[0]*1.75,n+r[1]+.52,i+.62,{ry:r[0]*.2}),s.z(ut(.46,.46,.56,.05),"#fffaf0",t+r[0]*1.75,n+r[1]+.52,i+.62,{ry:r[0]*.2,lijn:0})}),[[0,6.4,0,1.9],[-1.4,5.5,.2,1.2],[1.5,5.7,0,1.3]].forEach((r,a)=>s.z(Te(It(r[3],2),.13,1,a),["#3b8a35","#4fa436","#6ab83c"][a],t+r[0],n+r[1],i+r[2],{onder:"#1f5a30",wieg:.4,wiegTop:1,zacht:1}))},wingsuit(s,t){let[e,n]=Vt.wingsuit,i=Yt(e,n);s.z(ut(2.6,.24,2.6,.05),En,e,i+.1,n,{v:.05});for(let r=0;r<6;r++)s.z(ut(.56,.14,1.3,.03),En,e+1.4+r*.55,i+.3+r*.05,n,{rz:.09,v:.05});s.z(Lt(.12,.14,3.4,7),ke,e-1,i+1.7,n-1),s.z(ut(1.6,.12,.12,.02),ke,e-.4,i+3.2,n-1),s.z(Mi([[0,.9],[1.15,.55],[.7,-.35],[.2,-.3],[.16,-1],[-.16,-1],[-.2,-.3],[-.7,-.35],[-1.15,.55]],.08,.03),ii,e+.15,i+2.2,n-.98,{wieg:1}),s.z(ut(.3,.9,.2,.06),Ii,e+.15,i+2.3,n-.93,{wieg:1}),jr(s,e-1,i,n+1.2,3.6,gn),t.push([e+1.1,i+.7,n-1.2])},tover(s,t){let[e,n]=Vt.tover,i=Yt(e,n);s.z(Lt(4.6,4.9,.3,20),fi,e,i,n,{v:.04}),s.z(hn(3.6,.12,40,5),"#9a5cff",e,i+.16,n,{rx:te/2,gloei:.9,lijn:0}),s.z(hn(2,.08,30,5),"#58d8ff",e,i+.16,n,{rx:te/2,gloei:.9,lijn:0});for(let r=0;r<8;r++){let a=r/8*ze+.39,o=2.9+r%3*.7;if(Math.abs(a-1.57)<.3)continue;let l=e+Nt(a)*4.9,c=n+et(a)*4.9,h=Yt(l,c);s.z(ut(1.15,o,.72,.14,.72),r%2?fi:Jn,l,h+o/2-.1,c,{ry:-a+te/2,rz:(St()-.5)*.14,v:.04,onder:Jn}),[[0,.2,.1,.7],[.14,.3,.32,.1],[-.14,-.05,.32,.1]].forEach(u=>s.z(ut(u[2],u[3],.1,.02),r%2?"#58d8ff":"#b07cff",l-Nt(a)*.36-et(a)*u[0],h+o*.52+u[1],c-et(a)*.36+Nt(a)*u[0],{ry:-a+te/2,gloei:1,lijn:0}))}s.z(Lt(1,1.3,.5,10),Jn,e,i+.3,n),s.z(Lt(1.15,.8,.75,10),fi,e,i+.9,n,{v:.05}),s.z(Lt(.95,.95,.1,14),"#8a3cff",e,i+1.27,n,{gloei:1,lijn:0}),[[-5.4,1],[5.4,.8],[-4,-3.4],[4.3,-3.2]].forEach((r,a)=>Cp(s,e+r[0],Yt(e+r[0],n+r[1]),n+r[1],1.3,a%2?"#58d8ff":"#a45cff"))},labyrint(s,t){let[e,n]=Vt.labyrint,i=n-4.5;["#########","#...#...#","#.#.#.#.#","#.#...#.#","#.#####.#","#...#...#","###...###"].forEach((o,l)=>[...o].forEach((c,h)=>{if(c!=="#")return;let u=e+(h-4)*1.02,f=i+(l-3)*1.02;s.z(ut(1.02,1.7,1.02,.16),(h+l)%2?"#2f7a3a":"#388a40",u,Yt(u,f)+.8,f,{v:.03,wieg:.12,wiegTop:1})}));let a=Yt(e,n-.9);[-1.7,1.7].forEach(o=>{Rp(s,e+o,a,n-.9,1,3,1),t.push([e+o,a+3.5,n-.9])}),s.z(ut(4.6,.6,1.1,.08),Pi,e,a+3.25,n-.9,{v:.04}),vf(s,e,a+3.5,n-.25,.8,Pc)},memory(s,t){let[e,n]=Vt.memory;for(let i=0;i<6;i++){let r=te+i/5*te,a=e+Nt(r)*2.7,o=n+et(r)*2.1-.3,l=Yt(a,o),c=i%2;s.z(ut(1.05,1.5,.28,.1),c?Ii:"#f3e6c4",a,l+1.15,o,{ry:-r-te/2,rx:-.1}),s.z(ut(.66,1,.34,.05),c?"#7fb4ff":["#e8483a","#2f9a48","#f4b62c"][i>>1],a,l+1.15,o,{ry:-r-te/2,rx:-.1,lijn:.3,gloei:c?.5:0}),s.z(ut(1.3,.4,.7,.08),fi,a,l+.2,o,{ry:-r-te/2,v:.05})}},bultenbaan(s){let[t,e]=Vt.bultenbaan;for(let n=0;n<46;n++){let i=n/45,r=t-5+i*10,a=e-3.4+.7*et(i*5),o=.12+1.15*Math.max(0,et(i*16));s.z(ut(.27,.15,1.9,.03),n%2?En:Gn,r,Yt(r,a)+o,a,{v:.04,rz:.24*Nt(i*16)*(et(i*16)>0?1:0)}),n%7===3&&[-.8,.8].forEach(l=>s.z(Lt(.07,.08,o+.4,5),ke,r,Yt(r,a)+o/2-.1,a+l))}[[-5.3,ii],[5.2,gn]].forEach(n=>jr(s,t+n[0],Yt(t+n[0],e-4.4),e-4.4,3.2,n[1])),[[-2.9,"e8483a"],[0,"2f7be8"],[2.9,"f4b62c"]].forEach(n=>{s.z(Lt(.07,.07,2.7,6),ke,t+n[0],Yt(t,e-4.6)+1.3,e-4.6),s.z(ut(.8,.8,.3,.1),"#"+n[1],t+n[0],Yt(t,e-4.6)+2.9,e-4.6),s.z(ut(.56,.56,.36,.05),"#fffaf0",t+n[0],Yt(t,e-4.6)+2.9,e-4.6,{lijn:0})})},baan(s,t){let[e,n]=Vt.baan,i=Yt(e,n-3);for(let r=0;r<34;r++){let a=-te/2+r/33*ze;s.z(ut(.46,.14,1.6,.03),r%2?"#e8642a":En,e+Nt(a)*2.5,i+2.75+et(a)*2.5,n-3.2+r*.035,{rz:a+te/2,v:.03})}[-2.9,2.9].forEach(r=>s.z(ut(.26,3.6,.3,.04),ke,e+r,i+1.8,n-3,{rz:r*.05}));for(let r=0;r<9;r++)s.z(ut(.5,.14,1.9,.03),En,e-7+r*.5,Yt(e-7+r*.5,n-2.6)+.1+r*r*.025,n-2.6,{rz:r*.05,v:.05});vf(s,e,i+5.9,n-2.5,1.1,"#e8642a"),sr(s,t,e-3.6,Yt(e-3.6,n-1),n-1,1.7),sr(s,t,e+3.6,Yt(e+3.6,n-1),n-1,1.7)},trampoline(s){let[t,e]=Vt.trampoline,n=t-.6,i=e-2.4,r=Yt(n,i);s.z(hn(2.1,.2,26,7),Ii,n,r+1,i,{rx:te/2}),s.z(Lt(1.95,1.95,.07,22),"#1d2238",n,r+.98,i,{lijn:0}),s.z(hn(1.2,.05,24,4),gn,n,r+1.03,i,{rx:te/2,gloei:.6,lijn:0});for(let a=0;a<6;a++){let o=a/6*ze;s.z(Lt(.08,.1,1,6),Jn,n+Nt(o)*2.1,r+.5,i+et(o)*2.1)}[-2.5,2.5].forEach((a,o)=>jr(s,n+a,r,i-.6,3.4,o?ii:gn))},speelplek(s){let[t,e]=Vt.speelplek,n=Yt(t,e-2);[-2,2].forEach(i=>{s.z(ui([[i,0,-.9],[i,3.2,0],[i,0,.9]],.11,10,6),ii,t,n,e-2.4)}),s.z(Lt(.1,.1,4.1,7),gn,t,n+2.95,e-2.4,{rz:te/2}),[-.9,.9].forEach(i=>{[-.25,.25].forEach(r=>s.z(Lt(.025,.025,2.1,4),Jn,t+i+r,n+1.85,e-2.4,{lijn:.5})),s.z(ut(.7,.1,.36,.03),Ii,t+i,n+.82,e-2.4)})},draak(s,t){let[e,n]=Vt.draak;[[-3.4,0,-2.4,2],[3.2,0,-2.6,2.3],[0,.6,-4.4,3],[-4.4,-.2,.6,1.2],[4.5,-.2,.4,1.4]].forEach(r=>{let a=e+r[0],o=n+r[2];s.z(Te(It(r[3],2),.32,.7,r[0]),Jn,a,Yt(a,o)+r[1]+r[3]*.4,o,{onder:"#3a3048",v:.06,s:[1,1.25,1]})});let i=Yt(e,n);for(let r=0;r<22;r++){let a=r/22*ze;s.z(ui([[-.6,0,0],[0,.12,.06],[.6,-.02,0]],.11,5,5),r%2?Gn:En,e+Nt(a)*1.9,i+.2+r%3*.13,n-.4+et(a)*1.5,{ry:-a+te/2+.3,v:.06})}Cp(s,e-2.9,Yt(e-2.9,n+1.4),n+1.4,1.1,"#ff7a3a"),Cp(s,e+3.1,Yt(e+3.1,n+1.3),n+1.3,1,"#ffb02e"),t.push([e-1.9,i+3.3,n-3.9]),t.push([e+2,i+3.6,n-3.9])},legowoord(s){let[t,e]=Vt.legowoord,n=Yt(t,e-1.4),i=e-1.5;s.z(ut(3,.22,1.5,.05),En,t,n+1,i,{v:.05}),[[-1.3,-.5],[1.3,-.5],[-1.3,.5],[1.3,.5]].forEach(r=>s.z(ut(.2,1,.2,.03),ke,t+r[0],n+.5,i+r[1])),["#e8483a","#2f7be8","#f4b62c"].forEach((r,a)=>{s.z(ut(.72,.72,.6,.09),r,t-.85+a*.85,n+1.5,i,{ry:.06*(a-1)}),s.z(ut(.52,.52,.66,.05),"#fffaf0",t-.85+a*.85,n+1.5,i,{ry:.06*(a-1),lijn:0}),s.z(ut(.3,.12,.3,.03),r,t-.85+a*.85,n+1.92,i)}),[-1.5,1.5].forEach(r=>s.z(Lt(.08,.09,3.1,6),ke,t+r,n+1.55,i-.8)),s.z(ut(3.7,.14,2,.04),Pc,t,n+3.1,i-.3,{rx:.22,v:.05})},verfletters(s){let[t,e]=Vt.verfletters,n=Yt(t,e-1.4),i=e-1.5;[[-.8,.14],[.8,-.14]].forEach(r=>s.z(ut(.16,3,.16,.03),ke,t+r[0],n+1.45,i+.1,{rz:-r[1]})),s.z(ut(.16,2.9,.16,.03),ke,t,n+1.4,i-.6,{rx:.25}),s.z(ut(2.1,1.9,.16,.05),En,t,n+1.95,i+.2,{rx:-.1}),s.z(ut(1.85,1.65,.2,.03),"#fffaf0",t,n+1.95,i+.22,{rx:-.1,lijn:.4}),s.z(ui([[.42,.5,0],[-.3,.55,0],[-.42,.2,0],[.3,-.1,0],[.36,-.42,0],[-.4,-.5,0]],.12,26,7),"#e83a8a",t,n+1.98,i+.36,{rx:-.1,lijn:.5}),["#e8483a","#2f7be8","#f4b62c","#2f9a48"].forEach((r,a)=>{let o=t-1.6+a*1.05;s.z(Lt(.24,.2,.42,9),Pi,o,Yt(o,i+1)+.2,i+1),s.z(Lt(.2,.2,.06,9),r,o,Yt(o,i+1)+.42,i+1,{gloei:.3,lijn:0})})},brievenbus(s){let[t,e]=Vt.brievenbus,n=t+.5,i=e-1,r=Yt(n,i);s.z(Lt(.16,.2,1.7,7),Gn,n,r+.8,i),s.z(ut(1.25,.95,.9,.16),ii,n,r+1.95,i),s.z(ut(1.35,.18,1,.06),"#a81d1d",n,r+2.42,i),s.z(ut(.74,.12,.1,.03),"#3a0f14",n,r+2.1,i+.44,{lijn:0}),s.z(ut(.5,.34,.05,.02),"#fff6de",n,r+1.78,i+.46),s.z(ut(.1,.66,.07,.02),gn,n+.7,r+2.35,i),s.z(Te(It(.34,2),.01),"#8a6a4a",n-.1,r+2.9,i,{s:[1,1.25,.95],onder:"#5a4230"}),[-1,1].forEach(a=>{s.z(It(.14,1),"#fff6de",n-.1+a*.14,r+3.05,i+.24,{lijn:.6}),s.z(It(.07,1),"#1a0f22",n-.1+a*.13,r+3.05,i+.35,{lijn:0}),s.z(He(.07,.2,4),"#5a4230",n-.1+a*.22,r+3.32,i)}),s.z(He(.06,.14,4),gn,n-.1,r+2.94,i+.36,{rx:2.4})},omdebeurt(s){let[t,e]=Vt.omdebeurt,n=t-.8,i=e-.8,r=Yt(n,i);s.z(Lt(1.2,1.05,.22,10),En,n,r+.95,i,{v:.05}),s.z(Te(Lt(.45,.62,.9,8),.04),Gn,n,r+.45,i),s.z(ut(.9,.05,.9,.02),"#f3e6c4",n,r+1.08,i,{ry:.4,lijn:.5});for(let a=0;a<9;a++)a%2&&s.z(ut(.28,.06,.28,.01),"#3a2a4a",n+(a%3-1)*.28*Nt(.4)+((a/3|0)-1)*.28*et(.4),r+1.09,i-(a%3-1)*.28*et(.4)+((a/3|0)-1)*.28*Nt(.4),{ry:.4,lijn:0});[[-1.9,.1],[1.8,.3]].forEach((a,o)=>s.z(Te(Lt(.5,.6,.62,9),.03),o?Ii:ii,n+a[0],r+.3,i+a[1],{onder:ke}))},gekkezinnen(s,t){let[e,n]=Vt.gekkezinnen,i=n-2.4,r=Yt(e,i);s.z(ut(5,.6,2.6,.06),En,e,r+.25,i,{v:.05}),[-2.3,2.3].forEach(a=>{s.z(ut(.34,3.8,.34,.05),ke,e+a,r+2.2,i-.6),s.z(ut(.9,3.1,.34,.12),ii,e+a*.8,r+2.1,i-.4,{wieg:.4,v:.05})}),s.z(ut(5.4,.9,.5,.12),ii,e,r+4,i-.5,{v:.04});for(let a=0;a<5;a++)s.z(It(.15,1),gn,e-2+a,r+3.5,i-.2);vf(s,e,r+4.5,i-.2,1,"#7a46c8"),[[-.9,"#f4b62c",1],[.9,"#2f9ae8",-1]].forEach(a=>{s.z(Te(It(.6,2),.01),a[1],e+a[0],r+1.75,i-.2,{s:[.85,1.05,.5]}),[-.2,.2].forEach(o=>s.z(ut(.16,.2,.1,.03),"#1a0f22",e+a[0]+o,r+1.95,i+.09,{lijn:0})),s.z(hn(.22,.05,12,5,te),"#1a0f22",e+a[0],r+(a[2]>0?1.65:1.4),i+.1,{rz:a[2]>0?te:0,lijn:0})}),t.push([e-2.6,r+1.1,i+1.2]),t.push([e+2.6,r+1.1,i+1.2])},voorleesboek(s){let[t,e]=Vt.voorleesboek,n=e-1.7,i=Yt(t,n);s.z(Te(Lt(.7,.95,1,9),.06),Gn,t,i+.5,n),[-1,1].forEach(r=>{s.z(ut(1.5,.16,1.9,.05),"#7a2a8a",t+r*.74,i+1.32,n,{rz:r*.22,rx:.35}),s.z(ut(1.36,.16,1.72,.05),"#fff6de",t+r*.74,i+1.44,n,{rz:r*.22,rx:.35,lijn:.5});for(let a=0;a<4;a++)s.z(ut(.9,.03,.08,.01),"#8a7a9a",t+r*.74,i+1.72-a*.14,n-.55+a*.36,{rz:r*.22,rx:.35,lijn:0})})},dorp(s,t,e){e.dorp=[];let[n,i]=Vt.dorp,r=[ii,Ii,Pc,"#e8862a","#7a46c8","#18a0b8",gn];for(let o=0;o<7;o++){let l=-.35+o/6*3.85,c=8+o%2*1.2,h=n+Nt(l)*c,u=i+et(l)*c*.72+1.5;if(ue(h,u)>44)continue;let f=Yt(h,u),p=Math.atan2(n-h,i+1-u),d=new je(h,f,u,p);d.d=s.d;let x=(...m)=>d.z(...m);x(Te(Lt(1.3,1.5,2,10),.04),"#c98a4a",0,.9,0,{v:.05,onder:Gn});for(let m=0;m<7;m++){let g=m/7*ze+.45;x(Lt(.16,.18,2.1,6),ke,Nt(g)*1.38,.95,et(g)*1.38)}x(Te(He(2.25,2.1,10),.05),r[o],0,2.9,0,{v:.06}),x(Lt(2.1,2.3,.2,10),ke,0,1.95,0),x(It(.2,1),gn,0,4,0),x(ut(.82,1.35,.24,.08),ke,0,.72,1.42),x(ut(.62,1.18,.28,.06),r[(o+3)%7],0,.68,1.44,{lijn:.5}),fo(d,.95,1.15,1.12,.7,.7),e.dorp.push({x:h,y:f,z:u,ry:p,i:o})}let a=Yt(n,i);for(let o=0;o<9;o++)Zg(s,n+Nt(o*.7)*.95,Yt(n,i)+.1,i+1.6+et(o*.7)*.95,.42);for(let o=0;o<3;o++)s.z(Lt(.12,.14,1.3,6),ke,n+Nt(o*1.05)*.2,a+.25,i+1.6,{rz:te/2-.25,ry:o*1.05});t.push([n,a+.75,i+1.6,1.9])}};function Jg(s,t,e){xf(77);let n=t.S.blad,i=(f,p)=>{let d=Le((f+Zn/2)/Zn*7|0,0,6),x=Le((p+Zn/2)/Zn*7|0,0,6),m=d+","+x;return s[m]||(s[m]=new je)},r=Object.values(Vt),a=[],o=(f,p,d)=>ir(f,p)>d&&Cs(f,p)>d+.6&&Yt(f,p)>-.1&&!r.some(x=>ue(f-x[0],p-x[1])<d+4.2)&&ue(f-5,p-33)>11+d&&ue(f-Vt.fort[0],p-Vt.fort[1])>8.5&&ue(f-21,p+22)>8&&ue(f+19,p+27.5)>7,l=(f,p)=>Math.abs(Yt(f+.8,p)-Yt(f-.8,p))+Math.abs(Yt(f,p+.8)-Yt(f,p-.8))>1.1,c=(f,p,d,x,m)=>{f.z(Lt(.16*m,.26*m,1.3*m,6),ke,p,d+.5*m,x);for(let g=0;g<3;g++)f.z(He((1.5-g*.38)*m,1.75*m,8),g%2?"#2c7a4a":"#246a44",p,d+(1.7+g*1.02)*m,x,{ry:g*.5+p,v:.05,wieg:.35,wiegTop:1}),t.S.sneeuw&&f.z(He((1.1-g*.3)*m,.85*m,8),"#f4fafc",p,d+(2.2+g*1.02)*m,x,{ry:g*.5+p,lijn:0,wieg:.35})},h=(f,p,d,x,m,g)=>{f.z(Te(Lt(.24*m,.46*m,2.3*m,8),.04),Gn,p,d+1*m,x,{onder:ke}),[[0,3.1,0,1.45],[-.95,2.55,.25,.95],[.95,2.7,.1,1.05],[.1,2.6,.85,.85]].forEach((v,S)=>f.z(Te(It(v[3]*m,e?1:2),.12*m,1,g+S),n[(g+S)%3],p+v[0]*m,d+v[1]*m,x+v[2]*m,{onder:"#235a34",wieg:.45,wiegTop:1,zacht:1})),t.S.sneeuw&&f.z(Te(It(1.05*m,1),.1),"#f4fafc",p,d+3.95*m,x,{s:[1,.45,1],lijn:.5,wieg:.45})},u=0;for(let f=0;f<2600&&u<(e?95:165);f++){let p=(St()-.5)*98,d=(St()-.5)*98;if(ue(p,d)>46||!o(p,d,1.7)||l(p,d)||a.some(S=>ue(S[0]-p,S[1]-d)<2.5))continue;let x=d<-6+uo(p*.1,3)*14,m=.85+St()*.6,g=i(p,d),v=Yt(p,d)-.1;x?c(g,p,v,d,m*1.05):h(g,p,v,d,m,u),a.push([p,d,.55*m]),u++}for(let f=0,p=0;f<900&&p<(e?60:120);f++){let d=(St()-.5)*94,x=(St()-.5)*94;ue(d,x)>46||!o(d,x,.7)||(Zg(i(d,x),d,Yt(d,x)+.05,x,.45+St()*.9),p++)}for(let f=0,p=0;f<5e3&&p<(e?260:900);f++){let d=(St()-.5)*92,x=(St()-.5)*92;if(ue(d,x)>45||ir(d,x)<1.25||Cs(d,x)<.8||l(d,x))continue;let m=i(d,x),g=Yt(d,x),v=St()*9|0;if(p++,v<6)for(let S=0;S<3;S++)m.z(He(.07,.5+St()*.25,3),S?t.S.gras:t.S.gras2,d+(S-1)*.11,g+.2,x+S%2*.08,{rz:(1-S)*.35,wieg:1,wiegTop:1,lijn:.55});else v<8&&!t.S.sneeuw?(m.z(Lt(.03,.03,.42,4),"#3f8f30",d,g+.2,x,{wieg:1,wiegTop:1,lijn:0}),m.z(It(.14,0),["#ff5a8a","#ffd23f","#ffffff","#8a6cff","#ff8a2e"][St()*5|0],d,g+.46,x,{wieg:1,s:[1,.7,1],lijn:.7})):St()<.25&&(m.z(Lt(.1,.14,.32,6),"#fff0dc",d,g+.14,x),m.z(It(.3,1),St()<.5?"#e0392f":"#a04ce0",d,g+.32,x,{s:[1,.7,1]}))}return a}function Lp(s,t,e,n){let i=new en,r={wortel:i};for(let a in s){let o=s[a],l=new en;if(l.position.set(o[1],o[2],o[3]),(r[o[0]]||i).add(l),r[a]=l,o[4]){let c=new je;o[4](c);let h=c.klaar(),u=new Ae(h,t);u.castShadow=n,l.add(u),l.add(new Ae(h,e))}}return r}var tb="#f6c79a",eb="#ffc82e",nb="#e39a14";function po(s,t,e,n={}){let i=n.pak||"#2258d6",r=n.pakd||"#163a9a",a=n.goud||"#ffc233",o=n.cape||"#d92a2a",l=n.haar||eb,c=n.haard||nb,h=n.huid||tb,u=n.gewoon,f=v=>{v.z(us(.085,.2),i,0,-.15,0),v.z(ut(.25,.17,.25,.05),u?i:a,0,-.01,0)},p=v=>{v.z(us(.075,.16),i,0,-.12,0),v.z(ut(.2,.17,.2,.04,1.15),u?h:o,0,-.2,0),v.z(It(.1,1),h,0,-.34,0)},d=v=>{v.z(us(.11,.2),i,0,-.16,0)},x=v=>{v.z(ut(.22,.3,.22,.05,1.12),u?r:o,0,-.13,0),v.z(ut(.23,.14,.38,.05),u?"#5a3420":"#a81d1d",0,-.31,.06),u||v.z(ut(.16,.1,.06,.02),a,0,-.02,.12)},g=Lp({heup:[0,0,.86,0,v=>{v.z(ut(.42,.24,.3,.07),r,0,0,0),v.z(ut(.48,.1,.35,.03),a,0,.1,0),v.z(ut(.15,.14,.06,.02),"#fff0b0",0,.1,.18,{gloei:.5})}],romp:["heup",0,.14,0,v=>{v.z(ut(.5,.46,.34,.1,1.18),i,0,.24,0),u?v.z(ut(.3,.09,.36,.03,1),a,0,.2,0):(v.z(ut(.36,.3,.08,.05,1.1),r,0,.28,.17),v.z(Mi([[-.1,.02],[0,-.11],[.1,.02],[.1,.11],[0,.06],[-.1,.11]],.03,.012),a,0,.27,.225,{gloei:.35})),v.z(Lt(.1,.11,.1,8),h,0,.5,0)}],hoofd:["romp",0,.54,0,v=>{v.z(Te(It(.31,2),0),h,0,.28,0,{s:[1,1.02,.95]}),[-1,1].forEach(M=>{v.z(It(.07,1),h,M*.3,.26,0),v.z(It(.062,1),"#ffffff",M*.115,.3,.262,{s:[1,1.25,.5],lijn:.5}),v.z(It(.038,1),"#2b6bd0",M*.11,.295,.29,{s:[1,1.2,.5],lijn:0}),v.z(It(.021,1),"#1a0f22",M*.108,.295,.306,{lijn:0}),v.z(ut(.13,.035,.04,.01),c,M*.125,.405,.275,{rz:M*.22,lijn:0})}),v.z(It(.035,1),"#eda877",0,.22,.3,{lijn:0}),v.z(hn(.075,.02,12,5,te),"#8c2f2a",0,.158,.272,{lijn:0,rz:te}),u||v.z(hn(.318,.028,20,5),o,0,.43,-.005,{rx:te/2+.12});let S=n.kapsel||0;if(S===0)[[0,.52,.16,.2,.5,-.5,0],[-.15,.5,.12,.17,.44,-.45,.5],[.16,.5,.12,.17,.42,-.5,-.45],[-.25,.42,-.02,.16,.4,-.1,.95],[.26,.42,-.02,.16,.4,-.1,-.95],[0,.55,-.06,.22,.46,.2,.1],[-.13,.45,-.2,.18,.4,1,.4],[.14,.45,-.2,.18,.4,1,-.4],[0,.32,-.26,.2,.36,1.5,0]].forEach((M,R)=>v.z(He(M[3],M[4],6),R%3===1?c:l,M[0],M[1]+.05,M[2],{rx:M[5],rz:M[6],lijn:.8})),v.z(It(.3,1),l,0,.38,-.06,{s:[1.04,.8,1]});else if(S===1)v.z(It(.325,1),l,0,.37,-.045,{s:[1.03,.88,1]}),v.z(ut(.5,.12,.2,.05),l,0,.47,.2,{rx:.3});else if(S===2)for(let M=0;M<13;M++){let R=M*2.4,A=1-M/13;v.z(It(.13,1),M%2?l:c,Nt(R)*.27*(1.1-A*.7),.36+A*.22,et(R)*.25*(1.1-A*.7)-.04,{lijn:.7})}else v.z(It(.32,1),l,0,.37,-.05,{s:[1.04,.85,1.02]}),v.z(ut(.56,.1,.16,.04),n.muts||o,0,.44,.2),v.z(It(.335,1),n.muts||o,0,.46,-.04,{s:[1,.72,1]})}],armL:["romp",-.34,.42,0,f],handL:["armL",0,-.29,0,p],armR:["romp",.34,.42,0,f],handR:["armR",0,-.29,0,p],beenL:["heup",-.13,-.08,0,d],voetL:["beenL",0,-.33,0,x],beenR:["heup",.13,-.08,0,d],voetR:["beenR",0,-.33,0,x]},s,t,e);if(g.fase=0,g.sn=0,!u){let S=new vn(.62,1.02,4,7).rotateY(te),M=new Dt(o),R=new Dt("#a01a20"),A=[],_=[],T=[];for(let z=0;z<S.attributes.position.count;z++){let H=S.attributes.position.getY(z);(H<-.4?new Dt(a):H>.2?M:R.clone().lerp(M,.6)).toArray(A,z*3),_.push(0,0,1),T.push(0,0,-1)}S.setAttribute("color",new ne(A,3)),S.setAttribute("ex",new ne(_,3)),S.setAttribute("sn",new ne(T,3));let P=s.clone();P.onBeforeCompile=s.onBeforeCompile,P.customProgramCacheKey=()=>"cape",P.side=An;let C=new Ae(S,P);C.castShadow=e,C.frustumCulled=!1,C.position.set(0,.44,-.19),g.romp.add(C),g.cape={g:S,n:7,v:0,w:0,t:0,verf(z){let H=new Dt(z),k=H.clone().multiplyScalar(.72),Q=S.attributes.color;for(let rt=0;rt<Q.count;rt++){let ht=Math.floor(rt/5)/7;(ht>.88?new Dt(a):ht<.3?H:k.clone().lerp(H,.6)).toArray(Q.array,rt*3)}Q.needsUpdate=!0}},[-1,1].forEach(z=>{let H=new je;H.z(It(.07,1),a,z*.2,.44,-.1),g.romp.add(new Ae(H.klaar(),s))})}return g}function Lc(s,t,e,n){let i=(r,a,o,l,c,h)=>{if(s[r]&&(o.remove(s[r]),s[r].children.forEach(x=>x.geometry.dispose()),s[r]=null),!a)return;let u=new je,f=new en,p=(a(u),u.klaar()),d=new Ae(p,t);d.castShadow=!0,f.add(d,new Ae(p,e)),f.position.set(l,c,h),o.add(f),s[r]=f};n.hoed!==void 0&&i("kHoed",n.hoed,s.hoofd,0,.56,0),n.hand!==void 0&&i("kHand",n.hand,s.handR,0,-.34,.03),n.hand&&s.kHand&&(s.kHand.rotation.z=-.2),n.mantel&&s.cape&&s.cape.verf(n.mantel)}function Kr(s,t,e,n,i){s.sn=Pe(s.sn,n,Math.min(1,t*10));let r=s.sn;s.fase+=t*(4+9.5*r)*(r>.04?1:0);let a=s.fase,o=et(a),l=Nt(a),c=Pp(r),h=et(e*2.1)*(1-c);if(s.heup.position.y=.86+Math.abs(o)*.07*c-.03*c+h*.008,s.heup.rotation.y=o*.18*c,s.romp.rotation.set(.24*c+h*.015,-o*.3*c,0),s.hoofd.rotation.set(-.16*c+h*.02,o*.1*c,0),s.beenL.rotation.x=-o*1.05*c,s.beenR.rotation.x=o*1.05*c,s.voetL.rotation.x=Le(.25+l*.95,0,1.5)*c,s.voetR.rotation.x=Le(.25-l*.95,0,1.5)*c,s.armL.rotation.set(o*1.1*c,0,-.16-.1*c+h*.03),s.armR.rotation.set(-o*1.1*c,0,.16+.1*c-h*.03),s.handL.rotation.x=-.35-.95*c,s.handR.rotation.x=-.35-.95*c,i==="spring"&&(s.beenL.rotation.x=-.9,s.voetL.rotation.x=1.2,s.beenR.rotation.x=.35,s.voetR.rotation.x=.5,s.armL.rotation.set(-.4,0,-1.9),s.armR.rotation.set(-.4,0,1.9),s.handL.rotation.x=s.handR.rotation.x=-.2),i==="juich"){let u=Math.abs(et(e*7));s.heup.position.y=.86+u*.28,s.armL.rotation.set(0,0,-2.7+.2*et(e*14)),s.armR.rotation.set(0,0,2.7-.2*et(e*14)),s.handL.rotation.x=s.handR.rotation.x=0,s.beenL.rotation.x=-.3*u,s.beenR.rotation.x=.2*u,s.voetL.rotation.x=.6*u,s.voetR.rotation.x=.5*u,s.hoofd.rotation.x=-.2}if(i==="zwaai"?(s.armR.rotation.set(0,0,2.5),s.handR.rotation.set(0,0,.5*et(e*9)),s.hoofd.rotation.z=.08*et(e*3)):s.handR.rotation.z=0,s.cape){let u=s.cape,f=u.g.attributes.position,p=.2+r*1.15+(i==="spring"?.5:0);u.w=Pe(u.w,p,Math.min(1,t*5));for(let d=0;d<f.count;d++){let x=Math.floor(d/5),m=d%5,g=x/u.n,v=-(m/4-.5)*(.44+.34*g),S=et(e*(3+6*r)-g*4+m*.5)*.07*g*(1+r);f.setXYZ(d,v,-g*1.02*Nt(u.w*g*.9),-g*et(u.w*(.55+.45*g))*1.02-S-.04+.07*Math.pow(Math.abs(m/4-.5)*2,2))}f.needsUpdate=!0,u.g.computeVertexNormals()}}var Pp=s=>(s=Le(s,0,1),s*s*(3-2*s));function jg(s,t,e){let n="#f7f4f0",i="#dcd5dc",r=o=>{o.z(us(.065,.13),n,0,-.1,0),o.z(It(.085,1),n,0,-.2,.03)},a=Lp({lijf:[0,0,.42,0,o=>{o.z(Te(us(.2,.34),.01),n,0,0,0,{rx:te/2,onder:i}),o.z(hn(.17,.035,14,5),"#d92a2a",0,.13,.27,{rx:.5}),o.z(It(.055,1),"#ffc233",0,0,.36,{gloei:.4})}],kop:["lijf",0,.25,.32,o=>{o.z(It(.235,2),n,0,.04,0,{s:[1.06,.92,.95]}),[-1,1].forEach(l=>{o.z(He(.1,.2,4),n,l*.15,.26,-.02,{rz:-l*.22,ry:te/4}),o.z(He(.055,.13,4),"#f2a0b4",l*.15,.25,.03,{rz:-l*.22,ry:te/4,lijn:0}),o.z(It(.05,1),"#38b6ff",l*.095,.07,.195,{s:[1,1.3,.5],lijn:.5,gloei:.35}),o.z(It(.022,1),"#1a0f22",l*.095,.07,.218,{s:[.7,1.7,.5],lijn:0})}),o.z(It(.07,1),n,0,-.03,.2,{s:[1.3,.8,.8],lijn:0}),o.z(It(.026,1),"#e88098",0,0,.255,{lijn:0})}],s1:["lijf",0,.06,-.34,o=>o.z(us(.07,.16),n,0,.1,0)],s2:["s1",0,.22,0,o=>o.z(us(.075,.16),n,0,.09,0)],s3:["s2",0,.2,0,o=>o.z(Te(It(.1,1),.01),i,0,.06,0,{s:[1,1.5,1]})],p1:["lijf",-.11,-.12,.2,r],p2:["lijf",.11,-.12,.2,r],p3:["lijf",-.11,-.12,-.2,r],p4:["lijf",.11,-.12,-.2,r]},s,t,e);return a.fase=0,a.sn=0,a}function Kg(s,t,e,n){s.sn=Pe(s.sn,n,Math.min(1,t*9));let i=s.sn;s.fase+=t*15*i;let r=et(s.fase);s.lijf.position.y=.42+Math.abs(r)*.07*i,s.lijf.rotation.x=r*.1*i,s.p1.rotation.x=s.p4.rotation.x=r*.9*i,s.p2.rotation.x=s.p3.rotation.x=-r*.9*i,s.s1.rotation.set(-.7-.3*i,0,.35*et(e*2)),s.s2.rotation.set(.35,0,.4*et(e*2-.8)),s.s3.rotation.set(.4,0,.5*et(e*2-1.6)),s.kop.rotation.set(-.1*i,.25*et(e*.7)*(1-i),.1*et(e*1.1)*(1-i))}function $g(s,t,e){let n="#2fb58a",i="#1c7f74",r="#ffe09a",a="#ff7a2e",o=h=>{h.z(ut(.2,.26,.22,.06),n,0,-.1,0),h.z(ut(.26,.12,.34,.05),n,0,-.24,.05),[-1,0,1].forEach(u=>h.z(He(.035,.09,5),"#fff4d8",u*.08,-.27,.24,{rx:te/2,lijn:.6}))},l=h=>u=>{u.z(Mi([[0,0],[h*.55,.42],[h*.92,.28],[h*.74,.06],[h*.6,-.1],[h*.42,-.02],[h*.24,-.16]],.035,.012),a,0,0,0),u.z(ib([[0,0],[h*.56,.44],[h*.94,.3]]),i,0,0,0)},c=Lp({lijf:[0,0,.56,0,h=>{h.z(Te(It(.42,2),.015),n,0,0,0,{s:[.95,1,1.15],onder:i}),h.z(It(.35,2),r,0,-.06,.15,{s:[.8,.95,1],lijn:.4}),[-.26,-.02,.2].forEach((u,f)=>h.z(He(.08,.2,4),a,0,.41-Math.abs(u)*.25,u,{rx:-u*.9-.3}))}],nek:["lijf",0,.3,.28,h=>h.z(Lt(.15,.22,.26,9),n,0,.08,.02,{rx:.35})],kop:["nek",0,.26,.12,h=>{h.z(Te(It(.31,2),.01),n,0,.1,0,{s:[1.05,.95,1]}),h.z(ut(.36,.22,.32,.09),n,0,0,.27),h.z(ut(.3,.05,.05,.02),"#8c2f2a",0,-.07,.42,{lijn:0}),[-1,1].forEach(u=>{h.z(It(.095,1),"#fff6d8",u*.17,.2,.2,{s:[1,1.25,.6],lijn:.7}),h.z(It(.05,1),"#1a0f22",u*.165,.2,.258,{s:[.7,1.5,.5],lijn:0}),h.z(It(.02,1),"#ffffff",u*.15,.24,.285,{lijn:0}),h.z(ut(.16,.045,.06,.02),i,u*.175,.32,.2,{rz:u*.25}),h.z(He(.07,.3,6),r,u*.18,.42,-.1,{rx:-.5,rz:-u*.25}),h.z(It(.022,1),"#123f3a",u*.08,.07,.435,{lijn:0}),h.z(He(.03,.07,5),"#ffffff",u*.1,-.1,.4,{rx:te,lijn:.5})})}],vlL:["lijf",-.3,.22,-.08,l(-1)],vlR:["lijf",.3,.22,-.08,l(1)],st1:["lijf",0,-.12,-.42,h=>h.z(Lt(.1,.2,.42,8),n,0,0,-.18,{rx:-te/2})],st2:["st1",0,0,-.38,h=>{h.z(Lt(.05,.1,.36,7),n,0,0,-.15,{rx:-te/2}),h.z(Mi([[0,.2],[.15,0],[0,-.14],[-.15,0]],.05,.015),a,0,0,-.4,{rx:-te/2,gloei:.2})}],p1:["lijf",-.24,-.24,.2,o],p2:["lijf",.24,-.24,.2,o],p3:["lijf",-.24,-.24,-.22,o],p4:["lijf",.24,-.24,-.22,o]},s,t,e);return c.fase=0,c}var ib=s=>{let t=new Hi(s.map(e=>new I(e[0],e[1],0)));return new ws(t,8,.035,5,!1)};function Qg(s,t,e,n){let i=et(t*2),r=s.lijf,a=s.wortel;r.rotation.set(0,0,0),r.position.set(0,.56+i*.012,0),s.nek.rotation.set(0,.2*et(t*.8),0),s.kop.rotation.set(.05*i,0,.07*et(t*1.3)),s.vlL.rotation.set(0,-.3,.1+.07*i),s.vlR.rotation.set(0,.3,-.1-.07*i),s.st1.rotation.set(.15,.35*i,0),s.st2.rotation.set(.2,.4*et(t*2-.8),0),["p1","p2","p3","p4"].forEach(l=>s[l].rotation.set(0,0,0));let o=(l,c)=>{s.vlL.rotation.z=l*et(t*c)-.1,s.vlR.rotation.z=-l*et(t*c)+.1};if(e==="zit"){let l=Math.min(1,n*4);r.rotation.x=-.5*l,r.position.y=.56-.1*l,s.p3.rotation.x=s.p4.rotation.x=.5*l,s.nek.rotation.x=.4*l}if(e==="rol"&&(r.rotation.z=Pp(n)*te*2,r.position.y=.56+et(n*te)*.35,s.vlL.rotation.z=1.2,s.vlR.rotation.z=-1.2),e==="spring"){let l=n*3%1;r.position.y=.56+et(l*te)*.95,o(.7,22),["p1","p2","p3","p4"].forEach(c=>s[c].rotation.x=et(l*te)*.7)}if(e==="slaap"&&(r.position.y=.36,s.nek.rotation.x=.9,s.kop.rotation.set(.3,.3,.2),s.vlL.rotation.set(0,-1,-.6),s.vlR.rotation.set(0,1,.6)),e==="vuur"&&(s.nek.rotation.x=-.35+.5*Pp(n*3),s.kop.rotation.x=-.15,o(.3,8)),e==="dans"&&(r.rotation.y=et(t*7)*.5,r.rotation.z=et(t*7)*.18,r.position.y=.56+Math.abs(et(t*7))*.14,o(.5,14)),e==="vlieg"&&(r.position.y=.56+et(Math.min(1,n)*te)*2.6,o(.9,20),r.rotation.x=-.2),e==="eet"&&(s.nek.rotation.x=.75,s.kop.rotation.x=.25+.2*et(t*14)),e==="loop"){let l=et(t*10);s.p1.rotation.x=s.p4.rotation.x=l*.7,s.p2.rotation.x=s.p3.rotation.x=-l*.7,r.position.y=.56+Math.abs(l)*.06}}function tx(s,t){let e=!!t.oud,n=!e;xf(11);let i=e?s.getContext("webgl",{antialias:!1,alpha:!1,powerPreference:"high-performance"}):void 0,r=new Rc({canvas:s,context:i,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!t.foto});r.toneMapping=_i,r.shadowMap.enabled=n,r.shadowMap.type=Qs,r.shadowMap.autoUpdate=!0;let a=new Gi,o=new cn(46,1,.3,260);Ke.mist.value.set(_f[t.seizoen].mist);let l=new Xi("#cfe4ff","#6a5a8a",e?1.9:1.45);a.add(l);let c=new qi("#ffe7bd",2.7);a.add(c,c.target);let h=new I(-.5,.78,.42).normalize();n&&(c.castShadow=!0,c.shadow.mapSize.set(2048,2048),Object.assign(c.shadow.camera,{left:-17,right:17,top:19,bottom:-15,near:1,far:75}),c.shadow.bias=-6e-4,c.shadow.normalBias=.07,c.shadow.radius=2,c.shadow.intensity=.82);let u=Xg(a,{seizoen:t.seizoen,oud:e,U:Ke});qg(a,u.S,Ke,e);let f=Rs(),p=Jr(),d=Rs({stil:1}),x=Jr({stil:1,lijn:.0036}),m=(L,ct,wt,Et)=>{if(!L)return null;let $t=new en,Gt=new Ae(L,ct||f);Gt.castShadow=Gt.receiveShadow=n,$t.add(Gt);let Qt=new Ae(L,wt||p);return $t.add(Qt),(Et||a).add($t),$t},g=[],v={},S={waterval:"meer",toren:"klimbos"};for(let L in Ip){let ct=new je,wt=[];Ip[L](ct,wt,u);let Et=m(ct.klaar()),$t=S[L]||L,Gt=Vt[L]||Vt[$t];v[L]={id:L,g:Et,x:Gt[0],z:Gt[1],u:0,aan:0},wt.forEach(Qt=>g.push({p:Qt,plek:v[L],f:St()*6}))}let M={},R=Jg(M,u,e);for(let L in M){let ct=M[L].klaar();ct&&m(ct).children.forEach(Et=>{Et.updateMatrix(),Et.matrixAutoUpdate=!1})}let A=R.slice(),_=(L,ct,wt)=>A.push([L,ct,wt]);_(Vt.fort[0],Vt.fort[1],3.1),_(-5.1,-2.9,1.7),_(5.2,-3.5,1.7),_(-27.4,-6.2,3.4),_(-24.2,-7.6,1.6),_(Vt.woordslang[0],Vt.woordslang[1]-1.5,1.7),_(Vt.klimboom[0],Vt.klimboom[1]-2.2,1),[[16,-22.5],[21.5,-25],[25.5,-20]].forEach(L=>_(L[0],L[1],1.6)),_(Vt.tover[0],Vt.tover[1],1.3),_(Vt.wacht[0]-.3,Vt.wacht[1]-.9,1.5),_(Vt.wacht[0]+1.55,Vt.wacht[1]-.45,.8),_(Vt.wacht[0]+1.75,Vt.wacht[1]+1.35,.4);for(let L=0;L<8;L++){let ct=L/8*ze+.39;Math.abs(ct-1.57)>=.3&&_(Vt.tover[0]+Nt(ct)*4.9,Vt.tover[1]+et(ct)*4.9,.75)}_(Vt.labyrint[0],Vt.labyrint[1]-5,4.4),[-1.7,1.7].forEach(L=>_(Vt.labyrint[0]+L,Vt.labyrint[1]-.9,.9)),_(Vt.trampoline[0]-.6,Vt.trampoline[1]-2.4,2.3),A[A.length-1].tr=1,_(Vt.draak[0],Vt.draak[1]-3.6,3.4),_(Vt.legowoord[0],Vt.legowoord[1]-1.5,1.6),_(Vt.verfletters[0],Vt.verfletters[1]-1.5,1.2),_(Vt.brievenbus[0]+.5,Vt.brievenbus[1]-1,.8),_(Vt.omdebeurt[0]-.8,Vt.omdebeurt[1]-.8,1.3),_(Vt.gekkezinnen[0],Vt.gekkezinnen[1]-2.6,2.5),_(Vt.voorleesboek[0],Vt.voorleesboek[1]-1.7,1.5),_(Vt.speelplek[0],Vt.speelplek[1]-2.4,1.6),_(Vt.dorp[0],Vt.dorp[1]+1.6,1.2),u.dorp.forEach(L=>_(L.x,L.z,1.75)),[-4,-1,2,4].forEach(L=>_(Vt.bultenbaan[0]+L,Vt.bultenbaan[1]-3.6,1.1)),[-2.4,0,2.4].forEach(L=>_(Vt.baan[0]+L,Vt.baan[1]-3,1.1));{let L=new yn({transparent:!0,side:An,uniforms:{uT:Ke.tijd,uMist:Ke.mist,uMv:Ke.mistv},vertexShader:"varying vec2 vU; varying float vD; void main() { vU = uv; vec4 m = modelViewMatrix * vec4(position, 1.); vD = length(m.xyz); gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 vU; varying float vD; uniform float uT; uniform vec3 uMist; uniform vec2 uMv; float h(vec2 p) { return fract(sin(dot(p, vec2(12.9, 78.2))) * 43758.5); } float r(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); } void main() { float n = r(vec2(vU.x * 9., vU.y * 3. + uT * 2.6)), k = smoothstep(0., .08, vU.x) * smoothstep(1., .92, vU.x); vec3 c = mix(vec3(.2, .68, .92), vec3(.5, .88, 1.), step(.45, n)); c = mix(c, vec3(1.), step(.64, n + (1. - vU.y) * .22)); float md = smoothstep(uMv.x, uMv.y, vD); gl_FragColor = vec4(mix(c, uMist, md * md * .9), step(.3, k + n * .3));
#include <colorspace_fragment>
 }`}),ct=new vn(3.2,7,8,12),wt=ct.attributes.position;for(let $t=0;$t<wt.count;$t++){let Gt=.5-wt.getY($t)/7;wt.setZ($t,1.3*Math.pow(Gt,.6)+.2*(1-Math.pow(Math.abs(wt.getX($t))/1.6,2)))}let Et=new Ae(ct,L);Et.position.set(33,2.2,-8.9),a.add(Et)}let T=g.length,P=new Gr,C=new vn(1,1.5);P.index=C.index,P.attributes.position=C.attributes.position,P.attributes.uv=C.attributes.uv;let z=new Float32Array(T*4),H=new Float32Array(T);g.forEach((L,ct)=>{z.set([L.p[0],L.p[1],L.p[2],(L.p[3]||1)*.85],ct*4)}),P.setAttribute("ip",new gi(z,4));let k=new gi(H,1);k.setUsage(af),P.setAttribute("ia",k),P.instanceCount=T;let Q=new yn({transparent:!0,depthWrite:!1,uniforms:{uT:Ke.tijd},vertexShader:"attribute vec4 ip; attribute float ia; varying vec2 vU; varying float vF, vA; void main() { vU = uv; vA = ia; vF = ip.x * 7. + ip.z * 3.; vec4 m = modelViewMatrix * vec4(ip.xyz + vec3(0., .12 * ip.w, 0.), 1.); m.xy += position.xy * ip.w * (.25 + .75 * ia) * vec2(1.5, 1.3); gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 vU; varying float vF, vA; uniform float uT; void main() { vec2 p = (vU - vec2(.5, .3)) * vec2(2., 1.55); float t = uT * 6. + vF; p.x += sin(p.y * 5. - t) * .16 * max(p.y, 0.); float d = length(vec2(p.x * (1. + max(p.y, 0.) * 1.5), p.y * (p.y > 0. ? .8 : 1.7))); float g = (1. - smoothstep(.2, 1., length((vU - vec2(.5, .36)) * 2.))) * .34; vec3 c = vec3(1., .33, .05); float a = step(d, .5); c = mix(c, vec3(1., .68, .12), step(d, .36)); c = mix(c, vec3(1., .96, .68), step(d, .2)); if (a < .5) { c = vec3(1., .55, .15); a = g; } gl_FragColor = vec4(c, a * vA);
#include <colorspace_fragment>
 }`}),rt=new Ae(P,Q);rt.frustumCulled=!1,rt.renderOrder=6,a.add(rt);let ht=e?90:220,st=new Se,_t=new Float32Array(ht*3),pt=new Float32Array(ht*4),bt=new Float32Array(ht),Ft=[];st.setAttribute("position",new Ce(_t,3)),st.setAttribute("kl",new Ce(pt,4)),st.setAttribute("gr",new Ce(bt,1));for(let L=0;L<ht;L++)Ft.push({l:0});let se=new yn({transparent:!0,depthWrite:!1,uniforms:{uS:{value:800}},vertexShader:"attribute vec4 kl; attribute float gr; uniform float uS; varying vec4 vK; void main() { vK = kl; vec4 m = modelViewMatrix * vec4(position, 1.); gl_PointSize = gr * uS / -m.z; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec4 vK; void main() { vec2 p = gl_PointCoord - .5; float d = length(p); if (d > .5) discard; gl_FragColor = vec4(vK.rgb * (d > .36 ? .8 : 1.), vK.a);
#include <colorspace_fragment>
 }`}),ve=new Vi(st,se);ve.frustumCulled=!1,ve.renderOrder=7,a.add(ve);let U=0,Ot=new Dt,re=(L,ct,wt,Et,$t,Gt,Qt,pe,be,it)=>{for(let yt=0;yt<$t;yt++){let Wt=Ft[U=(U+1)%ht],xe=St()*ze;Ot.set(Array.isArray(Et)?Et[St()*Et.length|0]:Et),Object.assign(Wt,{l:be*(.7+St()*.6),m:be,x:L,y:ct,z:wt,vx:Nt(xe)*Gt*St(),vz:et(xe)*Gt*St(),vy:Qt*(.5+St()),zw:it??4,g:pe*(.6+St()*.8),r:Ot.r,gg:Ot.g,b:Ot.b})}},oe=po(d,x,n),Bt=jg(d,x,n),ce=$g(d,x,n);a.add(oe.wortel,Bt.wortel,ce.wortel),oe.wortel.scale.setScalar(.98),Bt.wortel.scale.setScalar(.95),ce.wortel.scale.setScalar(1.35);let tt={x:Vt.plein[0]-.7,z:10.4,y:0,ri:te,v:0,vy:0,lucht:0,doe:null,doeT:0},Kt={x:1.2,z:13,ri:te,v:0},Xt={x:Vt.draak[0],z:Vt.draak[1]-.2,ri:0,doe:"sta",t:0,duur:1,volg:0,er:0};ce.wortel.visible=!1;let Ue=new je;Ue.z(Te(It(.62,2),.01),"#fff0cf",0,.75,0,{s:[1,1.28,1],onder:"#e8b87a"}),[[.3,1,.45],[-.35,.7,.42],[.1,.45,.55],[-.1,1.3,.3],[.5,.6,.1]].forEach(L=>Ue.z(It(.12,1),"#ff7a2e",L[0],L[1],L[2],{lijn:0,s:[1,1,.5]}));let Mt=m(Ue.klaar(),d,x);Mt.position.set(Xt.x,Yt(Xt.x,Xt.z)+.15,Xt.z);let Ht=[];(t.vrienden||[]).forEach((L,ct)=>{let wt=u.dorp[ct];if(!wt)return;let Et=["#e07020","#2f9a58","#8a46c8","#d83a5a","#1f8ab8","#c8a020","#4a5ad0"],$t=po(d,x,!1,{gewoon:1,pak:Et[ct%7],pakd:"#3a3a5a",goud:"#f0e0c0",haar:["#5a3420","#2a1a16","#c98a3a","#3a241a","#e0b050","#a8502a","#1a1214"][ct%7],haard:["#3f2415","#1a0f0c","#9a6420","#24140e","#b8862f","#7a341a","#0c080a"][ct%7],huid:["#f6c79a","#c98a5a","#f2b98a","#a8683e","#f8d2aa","#f0bd8e","#d9a070"][ct%7],kapsel:[1,2,3,1,3,2,1][ct%7],muts:Et[(ct+3)%7]}),Gt=wt.x+et(wt.ry)*2.5+Nt(wt.ry)*.9,Qt=wt.z+Nt(wt.ry)*2.5-et(wt.ry)*.9;$t.wortel.position.set(Gt,Yt(Gt,Qt),Qt),$t.wortel.scale.setScalar(.95),$t.wortel.rotation.y=wt.ry,a.add($t.wortel),Ht.push({b:$t,x:Gt,z:Qt,x0:Gt,z0:Qt,ry:wt.ry,i:ct,naam:L}),_(Gt,Qt,.5);let pe=nt(L,2.1,.62,"#8a5228","#fff6de");pe.position.set(wt.x+et(wt.ry)*2.25,wt.y+1.98,wt.z+Nt(wt.ry)*2.25),pe.rotation.y=wt.ry,a.add(pe)});let Ut=po(d,x,n,{gewoon:1,pak:"#5fd0be",pakd:"#9a6030",goud:"#f0c060",haar:"#ffd56a",haard:"#e0a53a",huid:"#f8cfa6",kapsel:1});Ut.wortel.scale.setScalar(.66),Ut.wortel.visible=!1,a.add(Ut.wortel);let O={x:0,z:0,ri:0,v:0,aan:0,doe:null,t:0},b=1,N=1;function B(L,ct,wt,Et,$t,Gt){let Qt=document.createElement("canvas"),pe=128;Qt.width=Math.round(ct*pe),Qt.height=Math.round(wt*pe);let be=Qt.getContext("2d");be.fillStyle=Gt,be.fillRect(0,0,Qt.width,Qt.height);let it=Math.round(.07*pe);be.fillStyle=Et,be.fillRect(it,it,Qt.width-2*it,Qt.height-2*it),be.fillStyle=$t;let yt=Qt.height*.74;be.textAlign="center",be.textBaseline="middle";do be.font="700 "+yt+"px Andika, sans-serif",yt-=2;while(be.measureText(L).width>Qt.width-3.4*it&&yt>10);be.fillText(L,Qt.width/2,Qt.height*.5);let Wt=new ci(Qt);return Wt.colorSpace=ln,e?(Wt.generateMipmaps=!1,Wt.minFilter=qe):Wt.anisotropy=4,Wt}function Z(L){let ct=L.length,wt=Math.ceil(ct/4),Et=e?96:128,$t=Math.round(2.7*Et),Gt=Math.round(.58*Et),Qt=document.createElement("canvas");Qt.width=$t*4,Qt.height=Gt*wt;let pe=Qt.getContext("2d"),be=[],it=[],yt=[],Wt=new je;pe.textAlign="center",pe.textBaseline="middle",L.forEach((De,Ge)=>{let E=Ge%4*$t,V=Math.floor(Ge/4)*Gt,at=Math.round(De.br*Et),j=Math.round(.06*Et);pe.fillStyle=De.rand,pe.fillRect(E,V,at,Gt),pe.fillStyle="#fff6de",pe.fillRect(E+j,V+j,at-2*j,Gt-2*j),pe.fillStyle="#2a1838";let q=Gt*.78;do pe.font="700 "+q+"px Andika, sans-serif",q-=2;while(pe.measureText(De.t).width>at-4*j&&q>10);pe.fillText(De.t,E+at/2,V+Gt*.5);let Rt=et(De.ry),ee=Nt(De.ry),kt=De.y+(De.los?0:1.32);Wt.z(ut(De.br+.1,.68,.12,.04),De.rand,De.x,kt,De.z,{ry:De.ry}),De.los||Wt.z(Lt(.06,.08,1.3,6),"#6a4226",De.x-Rt*.1,De.y+.6,De.z-ee*.1),De.los||Wt.z(Te(It(.2,1),.05),"#8f889c",De.x,De.y+.03,De.z,{s:[1.2,.6,1.1]}),[1,-1].forEach(jt=>{let he=be.length/3;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(ye=>{let Oe=ye[0]*De.br/2*jt;be.push(De.x+ee*Oe+Rt*.078*jt,kt+ye[1]*.29,De.z-Rt*Oe+ee*.078*jt),it.push((E+(ye[0]+1)/2*at)/Qt.width,1-(V+(1-ye[1])/2*Gt)/Qt.height)}),yt.push(he,he+1,he+2,he,he+2,he+3)})});let xe=new ci(Qt);xe.colorSpace=ln,e?(xe.generateMipmaps=!1,xe.minFilter=qe):xe.anisotropy=4;let Me=new Se;Me.setAttribute("position",new ne(be,3)),Me.setAttribute("uv",new ne(it,2)),Me.setIndex(yt);let Ze=new en;return m(Wt.klaar(),f,p,Ze),Ze.add(new Ae(Me,new wn({map:xe,fog:!1}))),a.add(Ze),Ze}function nt(L,ct,wt,Et,$t){let Gt=new en,Qt=new je;Qt.z(ut(ct+.1,wt+.1,.12,.04),Et,0,0,0),m(Qt.klaar(),d,x,Gt);let pe=new Ae(new vn(ct,wt),new wn({map:B(L,ct,wt,$t,"#2a1838",Et),fog:!1}));return pe.position.z=.075,Gt.add(pe),Gt}let K=new en;a.add(K);let D=[],At=(()=>{let L=new je;return L.z(He(.34,.62,6),gn,0,0,0,{rx:te,gloei:.6}),L.z(hn(.52,.07,22,6),"#fff6de",0,.1,0,{rx:te/2,gloei:.8}),m(L.klaar(),d,x)})();At.visible=!1;let ft=[],mt=null,X=null,Y=null,$=0,W=0,w=null,y=0,G=0,J=null,ot=0,vt=!0,Ct=null,lt=new I(tt.x,3,tt.z),gt={x:0,y:0},qt=(L,ct,wt)=>{let Et=Yt(L,ct);return Et-wt<.62&&Et>-.38&&ue(L,ct)<48};function fe(L,ct,wt,Et){let $t=L.x+ct,Gt=L.z+wt;for(let it of A){if(it.tr&&L.lucht)continue;let yt=$t-it[0],Wt=Gt-it[1],xe=ue(yt,Wt),Me=it[2]+Et;xe<Me&&xe>.001&&($t=it[0]+yt/xe*Me,Gt=it[1]+Wt/xe*Me)}let Qt=Yt(L.x,L.z),pe=(it,yt)=>it>Vt.zwemmen[0]-.6&&it<Vt.zwemmen[0]+6.6&&Math.abs(yt-Vt.zwemmen[1])<1,be=(it,yt)=>pe(it,yt)||qt(it,yt,pe(L.x,L.z)?.4:Qt);return be($t,Gt)?(L.x=$t,L.z=Gt,!0):be($t,L.z)?(L.x=$t,!0):be(L.x,Gt)?(L.z=Gt,!0):!1}let F=(L,ct)=>L>Vt.zwemmen[0]-.5&&L<Vt.zwemmen[0]+6.8&&Math.abs(ct-Vt.zwemmen[1])<1.05?Math.max(.36,Yt(L,ct)):Yt(L,ct),dt=(L,ct,wt)=>{let Et=(ct-L)%ze;return Et>te&&(Et-=ze),Et<-te&&(Et+=ze),L+Et*wt},xt=124,zt=.8,Zt=L=>(L-xt/2)*zt,Jt=L=>Le(Math.round(L/zt+xt/2),0,xt-1),we=new Float32Array(xt*xt*4).fill(NaN),Pt=new Int8Array(xt*xt),Ne=new Float32Array(xt*xt),de=(L,ct)=>{let wt=ct*xt*2+L,Et=we[wt];return Et!==Et&&(Et=we[wt]=F((L/2-xt/2)*zt,(ct/2-xt/2)*zt)),Et},ie=(L,ct)=>{if(L<0||ct<0||L>=xt||ct>=xt)return!1;let wt=ct*xt+L;if(!Pt[wt]){let Et=Zt(L),$t=Zt(ct);Pt[wt]=ue(Et,$t)<47&&de(L*2,ct*2)>-.3&&!A.some(Gt=>ue(Et-Gt[0],$t-Gt[1])<Gt[2]+.42)?1:-1,Ne[wt]=1+Le(ir(Et,$t),0,4)*.22}return Pt[wt]>0},Be=(L,ct,wt,Et)=>{let $t=de(L*2,ct*2),Gt=de(L*2+wt,ct*2+Et),Qt=de((L+wt)*2,(ct+Et)*2);return Gt-$t<.5&&Qt-Gt<.5&&Gt>-.34},un=(L,ct,wt,Et)=>{let $t=ue(wt-L,Et-ct),Gt=Math.ceil($t/.35),Qt=F(L,ct);for(let pe=1;pe<=Gt;pe++){let be=Pe(L,wt,pe/Gt),it=Pe(ct,Et,pe/Gt),yt=F(be,it);if(yt-Qt>.3||yt<-.3||A.some(Wt=>ue(be-Wt[0],it-Wt[1])<Wt[2]+.4))return!1;Qt=yt}return!0},si=(L,ct)=>{let wt=Jt(L),Et=Jt(ct);for(let $t=0;$t<9;$t++){let Gt=null,Qt=1e9;for(let pe=-$t;pe<=$t;pe++)for(let be=-$t;be<=$t;be++)if(Math.max(Math.abs(pe),Math.abs(be))===$t&&ie(wt+pe,Et+be)){let it=ue(Zt(wt+pe)-L,Zt(Et+be)-ct);it<Qt&&(Qt=it,Gt=[wt+pe,Et+be])}if(Gt)return Gt}return[wt,Et]};function Is(L,ct,wt,Et){let $t=si(L,ct),Gt=si(wt,Et),Qt=$t[1]*xt+$t[0],pe=Gt[1]*xt+Gt[0],be=new Float32Array(xt*xt).fill(1e9),it=new Int32Array(xt*xt).fill(-1),yt=new Uint8Array(xt*xt),Wt=[[0,Qt]],xe=Qt,Me=1e9;be[Qt]=0;let Ze=q=>{let Rt=Wt.push(q)-1;for(;Rt;){let ee=Rt-1>>1;if(Wt[ee][0]<=q[0])break;Wt[Rt]=Wt[ee],Rt=ee}Wt[Rt]=q},De=()=>{let q=Wt[0],Rt=Wt.pop();if(Wt.length){let ee=0;for(;;){let kt=ee*2+1;if(kt>=Wt.length||(kt+1<Wt.length&&Wt[kt+1][0]<Wt[kt][0]&&kt++,Wt[kt][0]>=Rt[0]))break;Wt[ee]=Wt[kt],ee=kt}Wt[ee]=Rt}return q};for(;Wt.length;){let q=De()[1];if(yt[q])continue;yt[q]=1;let Rt=q%xt,ee=(q-Rt)/xt,kt=ue(Rt-Gt[0],ee-Gt[1]);if(kt<Me&&(Me=kt,xe=q),q===pe)break;for(let jt=-1;jt<2;jt++)for(let he=-1;he<2;he++){if(!jt&&!he||!ie(Rt+jt,ee+he)||jt&&he&&!(ie(Rt+jt,ee)&&ie(Rt,ee+he))||!Be(Rt,ee,jt,he))continue;let ye=(ee+he)*xt+Rt+jt,Oe=be[q]+(jt&&he?1.414:1)*Ne[ye];Oe<be[ye]-1e-4&&(be[ye]=Oe,it[ye]=q,Ze([Oe+ue(Rt+jt-Gt[0],ee+he-Gt[1]),ye]))}}let Ge=[];for(let q=xe;q>=0&&q!==Qt;q=it[q]){let Rt=q%xt;Ge.unshift([Zt(Rt),Zt((q-Rt)/xt)])}xe===pe&&Ge.push([wt,Et]);let E=[],V=L,at=ct,j=0;for(;j<Ge.length;){let q=j;for(let Rt=Math.min(Ge.length-1,j+7);Rt>j;Rt--)if(un(V,at,Ge[Rt][0],Ge[Rt][1])){q=Rt;break}E.push(Ge[q]),V=Ge[q][0],at=Ge[q][1],j=q+1}return E.length?E:[[wt,Et]]}let ri=null,Fe={PLEK:Vt,A:tt,D:Xt,Nn:Kt,Ki:O,plekken:v,vrienden:Ht,dingen:D,H:Yt,meerAf:Cs,T:Es,sc:a,cam:o,ren:r,S:u,maat(L,ct,wt){r.setPixelRatio(wt),r.setSize(L,ct,!1),o.aspect=L/ct,o.fov=L<ct?52:40,o.updateProjectionMatrix(),se.uniforms.uS.value=ct*wt*.9,Fe.smal=L<ct},stuur(L,ct){gt.x=L,gt.y=ct,ue(L,ct)>.15&&(X=null,Y=null)},mag(L){vt=L,L||(gt.x=gt.y=0)},ga(L,ct){X=ue(L-tt.x,ct-tt.z)<5&&un(tt.x,tt.z,L,ct)?[[L,ct]]:Is(tt.x,tt.z,L,ct),tt.opnieuw=0,Y=[L,ct],re(L,Yt(L,ct)+.1,ct,"#fff6c0",7,1.6,1.2,.1,.5)},staStil(){X=null},zoek:Is,gaNaar(L){let ct=Vt[L];ct&&Fe.ga(ct[0],ct[1])},teleport(L,ct,wt){tt.x=L,tt.z=ct,tt.ri=wt??tt.ri,tt.y=F(L,ct),Kt.x=L+1.3,Kt.z=ct+.8,W=tt.ri+te,X=null,lt.set(L,tt.y+1.5,ct)},wijs(L){if(mt=L,ft.length=0,L){let ct=typeof L=="string"?Vt[L]:L;Fe.spoorR=null,Fe.doel=ct}else Fe.doel=null},lanceer(L){tt.vy=L,tt.lucht=1,tt.y+=.3,tt.salto=L>9?1:0,tt.sT=0,tt.sD=2*L/21},pad:ir,spring(){tt.lucht||(tt.vy=7.2,tt.lucht=1)},doe(L,ct){tt.doe=L,tt.doeT=ct||1.5},draak(L,ct){Xt.doe=L,Xt.t=0,Xt.duur=ct||1.6},draakEr(L,ct){Xt.er=L?1:0,Xt.volg=ct?1:0,ce.wortel.visible=!!L,Mt.visible=!L},stof:re,schud(L){ot=L},film(L){J=L},nacht(L){Ke.nacht.value=L?1:0,Ke.mist.value.set(L?"#39407e":_f[t.seizoen].mist),c.intensity=L?1.1:2.7,c.color.set(L?"#b4bcff":"#ffe7bd"),l.intensity=(e?1.9:1.45)*(L?.7:1)},raak(L,ct){let wt=new $s;wt.setFromCamera(new Tt(L,ct),o);let Et=wt.ray,$t=new I;for(let Gt=1;Gt<70;Gt+=.25)if($t.copy(Et.origin).addScaledVector(Et.direction,Gt),$t.y<Math.max(Yt($t.x,$t.z),-.4))return[$t.x,$t.z];return null},plekBij(L,ct,wt){let Et=null,$t=wt||3.6;for(let Gt in Vt){if(Gt==="plein"||Gt==="toren"||Gt==="meer"||Gt==="dorp")continue;let Qt=ue(Vt[Gt][0]-L,Vt[Gt][1]-ct)-(Gt==="fort"?1.4:0);Qt<$t&&($t=Qt,Et=Gt)}return Et},scherm(L,ct,wt){let Et=new I(L,ct,wt).project(o);return Et.z>1?null:[Et.x,Et.y]},afst(L){let ct=Vt[L];return ue(ct[0]-tt.x,ct[1]-tt.z)},yaw:()=>W,kijk(L){w=L,y=1.6},maakDing(L,ct,wt,Et,$t){let Gt=new je;L(Gt);let Qt=m(Gt.klaar(),f,p,K);Qt.position.set(ct,wt,Et),Qt.scale.setScalar(.001);let pe={g:Qt,s:$t||1,t:0,x:ct,y:wt,z:Et};return D.push(pe),pe},wegDing(L){K.remove(L.g);let ct=D.indexOf(L);ct>=0&&D.splice(ct,1),L.g.traverse(wt=>{wt.geometry&&wt.geometry.dispose()}),L.tex&&L.tex.dispose()},letterbord:nt,borden:Z,Bak:je,vorm:{bol:It,blok:ut,keg:He,cil:Lt,ring:hn,klei:Te,plat:Mi,buis:ui,caps:us},plaatDing(L,ct,wt,Et,$t){let Gt=document.createElement("canvas"),Qt=e?128:256;Gt.width=Gt.height=Qt;let pe=L.naturalWidth||L.width,be=L.naturalHeight||L.height,it=Math.min(Qt/pe,Qt/be)*.98;Gt.getContext("2d").drawImage(L,(Qt-pe*it)/2,(Qt-be*it)/2,pe*it,be*it);let yt=new ci(Gt);yt.colorSpace=ln,e&&(yt.generateMipmaps=!1,yt.minFilter=qe);let Wt=new en,xe=new Ae(new vn(1.9,1.9),new wn({map:yt,alphaTest:.5,side:An,fog:!1}));xe.position.y=.95,n&&(xe.castShadow=!0),Wt.add(xe),K.add(Wt),Wt.position.set(ct,wt,Et),Wt.scale.setScalar(.001);let Me={g:Wt,s:$t||1,t:0,x:ct,y:wt,z:Et,plaat:1,tex:yt};return Me.stap=(Ze,De,Ge)=>{Wt.rotation.y=Math.atan2(o.position.x-Wt.position.x,o.position.z-Wt.position.z),xe.rotation.z=.05*et(Ge*1.7+ct)},D.push(Me),Me},hoek(L,ct,wt){let Et=(wt==null?[]:[wt]).concat([.9,-.9,.4,-.4,1.5,-1.5,0,2.2,-2.2].map(Qt=>Math.atan2(L[0]-Vt.tover[0],L[1]-Vt.tover[1])+Qt)),$t=Et[0],Gt=-9;for(let Qt of Et){let pe=9;for(let be=.3;be<=1.01;be+=.1){let it=L[0]+et(Qt)*ct*be,yt=L[1]+Nt(Qt)*ct*be;for(let Wt of A)pe=Math.min(pe,ue(it-Wt[0],yt-Wt[1])-Wt[2]);Yt(it,yt)>Yt(L[0],L[1])+2&&(pe=-1)}pe=Math.min(pe,2.4)+(Qt===Et[0]?.3:0),pe>Gt+.15&&(Gt=pe,$t=Qt)}return $t},U:Ke,weer(L){Fe.neer=L},edel(L){if(Fe.edelN===L)return;Fe.edelN=L,ri&&(a.remove(ri),ri.traverse(Et=>{Et.geometry&&Et.geometry.dispose()}));let ct=new je,wt=["#ffb84a","#6ac4ff","#4fdc96","#ff6a3e","#c07aff","#ffdc3e"];for(let Et=0;Et<6;Et++){let $t=-te/2+(Et-2.5)*.5,Gt=Nt($t)*3.1,Qt=-et($t)*2.1,pe=Et<L,be=pe?wt[Et]:"#5c6478",it=pe?.85:0;ct.z(He(.42,.6,6),be,Gt,Qt+.3,0,{gloei:it}),ct.z(He(.42,.8,6),be,Gt,Qt-.4,0,{rx:te,gloei:it*.7})}ri=m(ct.klaar(),f,p,a),Fe.edelY=Yt(Vt.slang[0],Vt.slang[1])+4.6,ri.position.set(Vt.slang[0]-4.4,Fe.edelY,Vt.slang[1]-4.2)},kiam(L){L&&!O.aan&&(O.x=tt.x-1.6,O.z=tt.z+1.2),O.aan=L?1:0,Ut.wortel.visible=!!L},kiamDoe(L,ct){O.doe=L,O.t=ct||1.4},hoed(L){Lc(oe,d,x,{hoed:L||null})},kleed(L){Lc(oe,d,x,L)},groot(L){N=L},route:Is,ruimte(L,ct){if(!qt(L,ct,Yt(L,ct))||Yt(L,ct)<-.1||Cs(L,ct)<.6)return-1;let wt=9;for(let Et of A)wt=Math.min(wt,ue(L-Et[0],ct-Et[1])-Et[2]*1.25-.3);return Math.abs(Yt(L,ct)-Yt(5,31))>1.8?Math.min(wt,.2):wt},plat(L,ct,wt){return Fe.ruimte(L,ct)>wt},vrij(L,ct,wt){let Et=Yt(L,ct);return qt(L,ct,Et)&&Et>-.1&&Cs(L,ct)>.6&&Math.abs(Et-tt.y)<1.6&&A.every($t=>ue(L-$t[0],ct-$t[1])>$t[2]+(wt||.6))},loop(L,ct,wt,Et){L.naar=[ct,wt],L.sn=Et||5.6},loopWeg(L){L.naar=[L.x0,L.z0],L.sn=5},arena(){return Fe._ar||(Fe._ar=window.LS.Drie.maakArena(r,e))},wacht(){return Fe._wa||(Fe._wa=window.LS.Drie.maakWacht(r,e))},stap(L){$+=L,Ke.tijd.value=$,ri&&(ri.position.y=Fe.edelY+et($*1.3)*.14,ri.rotation.y=Math.atan2(o.position.x-ri.position.x,o.position.z-ri.position.z)*.8+et($*.6)*.1);let ct=0,wt=0,Et=0;if(tt.doeT>0?tt.doeT-=L:tt.doe&&(tt.doe=null),vt&&!J){let it=ue(gt.x,gt.y);if(it>.12){let yt=Math.atan2(gt.x,gt.y)+W;ct=et(yt),wt=Nt(yt),Et=Le((it-.12)/.6,.25,1)}else if(X){let yt=X[0],Wt=yt[0]-tt.x,xe=yt[1]-tt.z,Me=ue(Wt,xe);Me<(X.length>1?.8:.28)?(X.shift(),X.length||(X=null,Fe.opAan&&Fe.opAan())):(ct=Wt/Me,wt=xe/Me,Et=X.length>1||Me>1.6?1:.6)}}if(tt.v=Pe(tt.v,Et,Math.min(1,L*(Et>tt.v?9:13))),Et){let it=Math.atan2(ct,wt);tt.ri=dt(tt.ri,it,Math.min(1,L*13));let yt=6.6*tt.v*L,Wt=tt.x,xe=tt.z;fe(tt,ct*yt,wt*yt,.38),ue(tt.x-Wt,tt.z-xe)<yt*.15?(tt.vast=(tt.vast||0)+L,tt.vast>.45&&(tt.vast=0,X&&Y&&!tt.opnieuw?(tt.opnieuw=1,X=Is(tt.x,tt.z,Y[0],Y[1])):X=null)):tt.vast=0}let $t=F(tt.x,tt.z);if(tt.lucht?(tt.vy-=21*L,tt.y+=tt.vy*L,tt.y<=$t&&tt.vy<0&&(tt.y=$t,tt.lucht=0,re(tt.x,$t+.1,tt.z,"#e8d0a0",6,2,.8,.16,.4),Fe.opLand&&Fe.opLand())):tt.y=Pe(tt.y,$t,Math.min(1,L*16)),oe.wortel.position.set(tt.x,tt.y,tt.z),oe.wortel.rotation.y=tt.ri,Kr(oe,L,$,tt.v,tt.lucht?"spring":tt.doe),tt.salto){tt.sT+=L;let it=Le(tt.sT/tt.sD,0,1);oe.heup.rotation.x=yi(.18,.82,it)*ze,(!tt.lucht||it>=1)&&(tt.salto=0,oe.heup.rotation.x=0)}let Gt=Math.floor(oe.fase/te);Gt!==oe.st&&tt.v>.5&&!tt.lucht&&(oe.st=Gt,re(tt.x,tt.y+.06,tt.z,u.S.sneeuw?"#ffffff":"#dcc08a",2,.8,.7,.12,.38),Fe.opStap&&Fe.opStap());{let it,yt,Wt=Fe.doel;if(Wt&&ue(Wt[0]-tt.x,Wt[1]-tt.z)>4.5){(!Fe.spoorR||ue(tt.x-Fe.spoorR.x,tt.z-Fe.spoorR.z)>2.5)&&(Fe.spoorR={x:tt.x,z:tt.z,r:Is(tt.x,tt.z,Wt[0],Wt[1])});let Ge=Fe.spoorR.r,E=4.2,V=tt.x,at=tt.z;it=Wt[0],yt=Wt[1];for(let j of Ge){let q=ue(j[0]-V,j[1]-at);if(q>=E){it=Pe(V,j[0],E/q),yt=Pe(at,j[1],E/q);break}E-=q,V=j[0],at=j[1]}}else it=tt.x-et(tt.ri)*1.3+Nt(tt.ri)*1.1,yt=tt.z-Nt(tt.ri)*1.3-et(tt.ri)*1.1;let xe=it-Kt.x,Me=yt-Kt.z,Ze=ue(xe,Me);Ze>22&&(Kt.x=it,Kt.z=yt);let De=Ze>.5?Le(Ze/2.2,.3,1.35):0;if(Kt.v=Pe(Kt.v,De,Math.min(1,L*7)),De){Kt.ri=dt(Kt.ri,Math.atan2(xe,Me),Math.min(1,L*10));let Ge=Math.min(7.4*Kt.v*L,Ze);Kt.x+=xe/Ze*Ge,Kt.z+=Me/Ze*Ge}else Wt&&(Kt.ri=dt(Kt.ri,Math.atan2(tt.x-Kt.x,tt.z-Kt.z),Math.min(1,L*5)));Bt.wortel.position.set(Kt.x,F(Kt.x,Kt.z),Kt.z),Bt.wortel.rotation.y=Kt.ri,Kg(Bt,L,$,Le(Kt.v,0,1)),Wt&&Kt.v>.4&&St()<L*16&&re(Kt.x,F(Kt.x,Kt.z)+.5,Kt.z,["#ffe27a","#fff6c0","#ffc233"],1,.3,.6,.11,.9,.6)}if(Xt.er){if(Xt.t+=L,Xt.t>Xt.duur&&Xt.doe!=="sta"&&(Xt.doe="sta",Xt.t=0),Xt.volg&&Xt.doe==="sta"||Xt.doe==="loop"){let it=tt.x-et(tt.ri)*2.2-Nt(tt.ri)*1.5,yt=tt.z-Nt(tt.ri)*2.2+et(tt.ri)*1.5,Wt=it-Xt.x,xe=yt-Xt.z,Me=ue(Wt,xe);if(Me>1){Xt.ri=dt(Xt.ri,Math.atan2(Wt,xe),L*7);let Ze=Math.min(Me,Le(Me,2,7)*L*1);Xt.x+=Wt/Me*Ze,Xt.z+=xe/Me*Ze,Me>26&&(Xt.x=it,Xt.z=yt),Xt.doe="loop"}else Xt.doe="sta"}ce.wortel.position.set(Xt.x,F(Xt.x,Xt.z),Xt.z),ce.wortel.rotation.y=Xt.ri,Qg(ce,$,Xt.doe,Le(Xt.t/Xt.duur,0,1)),Xt.doe==="vuur"&&Xt.t>.35&&St()<L*60&&re(Xt.x+et(Xt.ri)*1.5,Yt(Xt.x,Xt.z)+1.35,Xt.z+Nt(Xt.ri)*1.5,["#ff5a1a","#ffb02e","#fff0a0"],3,1.2,.8,.3,.5,-1)}else Mt.rotation.z=Math.abs(et($*1.1))>.97?.12*et($*40):0;if(N!==b&&(b=Math.abs(b-N)<.01?N:Pe(b,N,Math.min(1,L*4)),oe.wortel.scale.setScalar(.98*b)),O.aan){O.t>0?O.t-=L:O.doe=null;let it=tt.x-et(tt.ri)*1.5-Nt(tt.ri)*1.3,yt=tt.z-Nt(tt.ri)*1.5+et(tt.ri)*1.3,Wt=it-O.x,xe=yt-O.z,Me=ue(Wt,xe);Me>20&&(O.x=it,O.z=yt);let Ze=Me>.7?Le(Me/2.4,.35,1.3):0;if(O.v=Pe(O.v,Ze,Math.min(1,L*7)),Ze){O.ri=dt(O.ri,Math.atan2(Wt,xe),Math.min(1,L*9));let De=Math.min(6.9*O.v*L,Me);O.x+=Wt/Me*De,O.z+=xe/Me*De}Ut.wortel.position.set(O.x,F(O.x,O.z),O.z),Ut.wortel.rotation.y=O.ri,Kr(Ut,L*1.25,$+2,Le(O.v,0,1),O.doe)}Ht.forEach(it=>{if(it.naar){let Wt=it.naar[0]-it.x,xe=it.naar[1]-it.z,Me=ue(Wt,xe);if(Me>.25){let Ze=Math.min(Me,it.sn*L);it.x+=Wt/Me*Ze,it.z+=xe/Me*Ze,it.b.wortel.visible=!0,it.b.wortel.position.set(it.x,F(it.x,it.z),it.z),it.b.wortel.rotation.y=dt(it.b.wortel.rotation.y,Math.atan2(Wt,xe),Math.min(1,L*10)),Kr(it.b,L,$+it.i,1,null);return}it.b.wortel.position.set(it.x,F(it.x,it.z),it.z),it.naar[0]===it.x0&&it.naar[1]===it.z0&&(it.naar=null)}let yt=ue(it.x-tt.x,it.z-tt.z);if(yt>40){it.b.wortel.visible=!1;return}it.b.wortel.visible=!0,it.b.wortel.rotation.y=dt(it.b.wortel.rotation.y,yt<9?Math.atan2(tt.x-it.x,tt.z-it.z):it.ry,Math.min(1,L*4)),Kr(it.b,L,$+it.i,0,it.juich>$?"juich":yt<9&&yt>3.4?"zwaai":null)});for(let it in v){let yt=v[it],Wt=ue(yt.x-tt.x,yt.z-tt.z);Wt<(it==="fort"?99:17)&&!yt.aan&&(yt.aan=1,Fe.opOntdek&&it!=="fort"&&Fe.opOntdek(it)),Wt>34&&(yt.aan=0);let Me=it==="fort"||it==="dorp"||it==="waterval"||it==="toren"?1:yt.aan,Ze=yt.u;yt.u=Me?Math.min(1,yt.u+L*1.25):Math.max(0,yt.u-L*.6);let De=yt.u,Ge=De>=1?1:1+2.2*Math.pow(De-1,3)+1.2*Math.pow(De-1,2);if(yt.g&&Ze!==De||yt.ver!==1){let V=Pe(.34,1,Ge),at=Yt(yt.x,yt.z);if(yt.g.scale.set(1,V,1),yt.g.position.y=at*(1-V)-(1-Ge)*.8,yt.ver=1,De>0&&De<1&&St()<L*40){let j=St()*ze,q=2+St()*2;re(yt.x+Nt(j)*q,at+.2,yt.z+et(j)*q,"#d8c0a0",1,.8,1.4,.3,.7)}}}g.forEach((it,yt)=>{H[yt]=it.plek.u>.7?Math.min(1,(it.plek.u-.7)/.3):0}),k.needsUpdate=!0;for(let it=D.length-1;it>=0;it--){let yt=D[it];yt.t+=L;let Wt=Le(yt.t/.7,0,1),xe=1+2.7*Math.pow(Wt-1,3)+1.7*Math.pow(Wt-1,2);yt.g.scale.setScalar(Math.max(.001,xe*yt.s)),yt.stap&&yt.stap(yt,L,$)}if(Fe.doel&&!J){let it=Fe.doel;At.visible=ue(it[0]-tt.x,it[1]-tt.z)>2.2,At.position.set(it[0],Yt(it[0],it[1])+3.1+.22*et($*4),it[1]),At.rotation.y=$*1.6}else At.visible=!1;if(Fe.neer&&St()<L*(e?25:60)){let it=tt.x+(St()-.5)*20,yt=tt.z+(St()-.75)*20;re(it,tt.y+9,yt,Fe.neer==="sneeuw"?"#ffffff":Fe.neer==="blad"?["#e0802a","#c9502a","#e8b03a"]:Fe.neer==="bloesem"?["#ffb8d0","#ffe0ea"]:"#8fd0ff",1,.8,Fe.neer==="regen"?-11:-1.2,Fe.neer==="regen"?.07:.15,Fe.neer==="regen"?1:5,0)}for(let it=0;it<ht;it++){let yt=Ft[it];yt.l>0?(yt.l-=L,yt.vy-=yt.zw*L,yt.x+=yt.vx*L,yt.y+=yt.vy*L,yt.z+=yt.vz*L,_t[it*3]=yt.x,_t[it*3+1]=yt.y,_t[it*3+2]=yt.z,pt[it*4]=yt.r,pt[it*4+1]=yt.gg,pt[it*4+2]=yt.b,pt[it*4+3]=Le(yt.l/yt.m*2.2,0,1),bt[it]=yt.g):bt[it]=0}if(["position","kl","gr"].forEach(it=>{st.attributes[it].needsUpdate=!0}),J){J.t=(J.t||0)+L;let it=J,yt=it.plek,Wt=it.hoek==null?0:it.hoek,xe=yi(0,1,it.t/(it.in||.9)),Me=yt[0]+et(Wt)*it.af,Ze=yt[1]+Nt(Wt)*it.af,De=Math.max(Yt(yt[0],yt[1])+it.hg,Yt(Me,Ze)+.9);it.van||(it.van=o.position.clone(),it.vk=lt.clone()),o.position.lerpVectors(it.van,new I(Me,De,Ze),xe),lt.lerpVectors(it.vk,new I(yt[0],Yt(yt[0],yt[1])+(it.kh||1.2),yt[1]),xe),o.lookAt(lt)}else{if(w!=null){let Ge=(w-W)%ze;Ge>te&&(Ge-=ze),Ge<-te&&(Ge+=ze),W+=Ge*Math.min(1,L*5),y-=L,(y<0||Math.abs(Ge)<.02)&&(w=null)}else if(Et>.2){let Ge=(tt.ri+te-W)%ze;Ge>te&&(Ge-=ze),Ge<-te&&(Ge+=ze);let E=Math.abs(Ge)>2.35;W+=(E?0:Le(Ge,-1.3,1.3))*L*(X?1.5:1.05)*tt.v}let it=Fe.smal?8.6:9.4,yt=Fe.smal?5:4.6;lt.x=Pe(lt.x,tt.x,Math.min(1,L*9)),lt.z=Pe(lt.z,tt.z,Math.min(1,L*9)),lt.y=Pe(lt.y,tt.y+1.5,Math.min(1,L*5));let Wt=it,xe,Me;for(let Ge=0;Ge<6&&(xe=lt.x+et(W)*Wt,Me=lt.z+Nt(W)*Wt,!(Yt(xe,Me)+.8<lt.y+yt*Wt/it&&!A.some(E=>E[2]>1.25&&E[3]!==0&&ue(xe-E[0],Me-E[1])<E[2]+.25)));Ge++)Wt*=.84;let Ze=Math.max(lt.y+yt*Wt/it-.2,Yt(xe,Me)+1),De=Math.min(1,L*8);o.position.set(Pe(o.position.x,xe,De),Pe(o.position.y,Ze,De),Pe(o.position.z,Me,De)),ue(o.position.x-xe,o.position.z-Me)>20&&o.position.set(xe,Ze,Me),o.lookAt(lt.x-et(W)*2.4,lt.y+(Fe.smal?.75:.3),lt.z-Nt(W)*2.4)}ot>.001&&(o.position.x+=(St()-.5)*ot,o.position.y+=(St()-.5)*ot,ot*=Math.pow(.02,L));let Qt=lt.x-et(W)*3,pe=lt.z-Nt(W)*3,be=34/2048*8;c.target.position.set(Math.round(Qt/be)*be,tt.y,Math.round(pe/be)*be),c.position.copy(c.target.position).addScaledVector(h,38),c.target.updateMatrixWorld()},foto(L,ct,wt){let Et=[oe.wortel,Bt.wortel,Ut.wortel,At,...Ht.map(Qt=>Qt.b.wortel)],$t=Et.map(Qt=>Qt.visible),Gt=o.fov;Et.forEach(Qt=>{Qt.visible=!1}),o.fov=wt,o.updateProjectionMatrix(),o.position.set(...L),o.lookAt(...ct),o.updateMatrixWorld(),Ke.zicht.value.set(0,0,-.1),r.render(a,o),Et.forEach((Qt,pe)=>{Qt.visible=$t[pe]}),o.fov=Gt,o.updateProjectionMatrix()},tijd:()=>$,teken(){o.updateMatrixWorld(),Ke.zicht.value.set(tt.x,tt.y+1,tt.z).applyMatrix4(o.matrixWorldInverse),J&&Ke.zicht.value.set(0,0,-.5),r.render(a,o)},weg(){r.dispose()}};return Fe.teleport(tt.x,tt.z,te),Fe}var ex=[["#c9a86a","#b8935a","#7a5a3a","#8f7a5a","#6a5640","#ffe2b0","#ffb02e","#3a2a3a"],["#d6c79c","#c6b588","#5f8a5a","#5f8a6a","#3d6450","#fff6d8","#7cff9a","#16302e"],["#a9c4dc","#93b0cc","#4a6a9a","#6f93c0","#4a6a98","#e6f4ff","#6ad8ff","#16264a"],["#8a5a58","#744644","#3a1a24","#5a3038","#3a1c28","#ffd0a8","#ff6a2e","#2a0c16"],["#9a86c4","#8470b0","#4a3480","#6a52a4","#46327a","#f0e0ff","#c47aff","#1e1040"],["#e0bf5a","#cda645","#8a5a1e","#b8842e","#865a1c","#fff2c0","#ffe27a","#3a2410"]];function nx(s,t){let e=!t,n=Rs({stil:1}),i=Jr({stil:1,lijn:.0034}),r=new cn(36,1,.5,120),a=te/2,o=1.02,l,c,h,u=null,f={hx:4.3,hz:6},p=null,d=[],x=0;l=new Gi,h=new Xi("#ffffff","#5a4a7a",t?1.9:1.5),c=new qi("#ffffff",2.4),c.position.set(-7,16,6),l.add(h,c,c.target),e&&(c.castShadow=!0,c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:1,far:40}),c.shadow.normalBias=.06,c.shadow.bias=-8e-4,c.shadow.radius=2,c.shadow.intensity=.8);let m=(b,N)=>{let B=new en,Z=new Ae(b,n);return Z.castShadow=Z.receiveShadow=e,B.add(Z,new Ae(b,i)),(N||l).add(B),B},g=b=>{b&&(b.parent&&b.parent.remove(b),b.traverse(N=>{N.geometry&&N.geometry.dispose(),N.material&&N.material.map&&(N.material.map.dispose(),N.material.dispose())}))},v=new Hs({map:S(),transparent:!0,depthWrite:!1});function S(){let b=document.createElement("canvas");b.width=b.height=128;let N=b.getContext("2d"),B=N.createRadialGradient(64,78,4,64,70,60);B.addColorStop(0,"rgba(255,190,80,.6)"),B.addColorStop(1,"rgba(255,120,30,0)"),N.fillStyle=B,N.fillRect(0,0,128,128),[["#ff5a14",1],["#ffae28",.7],["#fff3b0",.38]].forEach(nt=>{N.fillStyle=nt[0];let K=nt[1];N.beginPath(),N.moveTo(64,84-66*K),N.bezierCurveTo(64+14*K,84-34*K,64+30*K,84-22*K,64+23*K,84),N.bezierCurveTo(64+18*K,84+19*K,64-18*K,84+19*K,64-23*K,84),N.bezierCurveTo(64-30*K,84-22*K,64-10*K,84-30*K,64,84-66*K),N.fill()});let Z=new ci(b);return Z.colorSpace=ln,Z}function M(b,N,B,Z,nt,K){let D=[];for(let W=0;W<9;W++){let w=-nt+.5+W*(2*nt-.6)/8;D.push([-Z-.95,w],[Z+.95,w])}for(let W=0;W<4;W++)D.push([-Z+.55+W*(Z-2.1)/2.2,-nt-.95],[Z-.55-W*(Z-2.1)/2.2,-nt-.95]);D.forEach((W,w)=>{if(St()<.3+B%2*.12)return;let y=W[0],G=W[1],J=.8+St()*.5,ot=St()*360;if(N===0)w%3?(b.z(Lt(.26*J,.17*J,.5*J,8),"#c8683a",y,1.62+.2,G,{v:.05,onder:"#8a3c22"}),b.z(hn(.21*J,.055,10,5),"#f0c060",y,1.62+.46*J,G,{rx:a})):(b.z(Te(Lt(.17*J,.2*J,.95*J,7),.03),"#4f9a4a",y,1.62+.4*J,G),[-1,1].forEach(vt=>{b.z(Lt(.09*J,.1*J,.4*J,6),"#5aa852",y+vt*.28*J,1.62+.5*J,G)}),b.z(It(.1*J,1),"#ff7ac0",y,1.62+.92*J,G));else if(N===2){let vt=2+(St()*3|0);for(let Ct=0;Ct<vt;Ct++)b.z(He(.17*J,(.55+St()*.7)*J,5),["#dff4ff","#a8e0ff","#7cc4f4"][Ct%3],y+(St()-.5)*.5,1.62+.28*J,G+(St()-.5)*.5,{gloei:Ct===1?.35:0,ry:ot});b.z(Te(It(.34*J,1),.05),"#ffffff",y,1.62-.04,G,{s:[1.3,.45,1.2]})}else if(N===1)if(w%2){let vt=["#ff7a9a","#ffb24a","#e85ac8"][w%3];for(let Ct=0;Ct<4;Ct++)b.z(Lt(.055*J,.09*J,(.5+St()*.5)*J,6),vt,y+(Ct-1.5)*.15*J,1.62+.28*J,G+(St()-.5)*.2,{rz:(Ct-1.5)*-14*te/180});b.z(It(.16*J,1),vt,y,1.62+.08,G)}else for(let vt=0;vt<3;vt++)b.z(ut(.1,(.7+St()*.5)*J,.05,.02),["#2f9a6a","#4fc080","#1f7a58"][vt],y+(vt-1)*.17,1.62+.36*J,G,{rz:(St()-.5)*.5});else if(N===3)b.z(He(.3*J,.95*J,5),"#4a2430",y,1.62+.35*J,G,{ry:ot,onder:"#2a1018"}),w%2&&b.z(He(.13*J,.42*J,5),"#ffb02e",y,1.62+.78*J,G,{gloei:1,ry:ot}),b.z(Te(It(.24*J,1),.07),"#6a3440",y+.26,1.62,G+.2);else if(N===4){let vt=["#c47aff","#7ae0ff","#ff8ae0"][w%3];for(let Ct=0;Ct<3;Ct++)b.z(Lt(.02,.15*J,(.6+St()*.6)*J,5),vt,y+(Ct-1)*.2,1.62+.32*J,G+(St()-.5)*.25,{gloei:.55,rz:(Ct-1)*-.35,ry:ot})}else if(w%2)b.z(Lt(.3*J,.14*J,.42*J,8),"#ffcf3a",y,1.62+.2,G,{onder:"#b87a14"}),b.z(It(.2*J,1),["#ff5a6a","#4ac8ff","#6adf7a"][w%3],y,1.62+.46*J,G,{gloei:.3});else for(let vt=0;vt<5;vt++)b.z(Lt(.19,.19,.07,10),vt%2?"#ffd84a":"#f0b428",y+(St()-.5)*.12,1.62-.1+vt*.08,G+(St()-.5)*.12)});let ft=Math.min(Z,nt)*.62,mt=K[2],X=N===3?"#ff7a2e":N===4?"#c47aff":N===2?"#dff4ff":mt,Y=N===3||N===4?.7:0,$={rx:a,lijn:0,gloei:Y};if(b.z(hn(ft,.07,44,4),X,0,0,0,$),B===1)for(let W=0;W<8;W++){let w=W*te/4;b.z(ut(.1,.05,ft*.5,.02),X,et(w)*ft*.62,0,Nt(w)*ft*.62,{ry:w,lijn:0,gloei:Y})}if(B===2)for(let W=0;W<46;W++){let w=W*.36,y=ft*.1+ft*.8*W/46;b.z(Lt(.1,.1,.05,7),X,et(w)*y,0,Nt(w)*y,{lijn:0,gloei:Y})}if(B===3&&(b.z(hn(ft*.7,.06,36,4),X,0,0,0,$),b.z(hn(ft*.4,.05,28,4),X,0,0,0,$)),B===4)for(let W=0;W<4;W++){let w=W*a+te/4,y=ft*.5;b.z(ut(ft*1.38,.05,.1,.02),X,et(w)*y*1.38,0,Nt(w)*y*1.38,{ry:w,lijn:0,gloei:Y})}if(B===5&&(b.z(Lt(ft*.5,ft*.5,.05,30),"#f0b428",0,-.01,0,{lijn:.4}),b.z(Lt(ft*.42,ft*.42,.05,30),"#2a1838",0,.01,0,{lijn:0}),[-1,1].forEach(W=>{b.z(Lt(ft*.1,ft*.1,.05,14),"#ffcf3a",W*ft*.17,.03,-ft*.06,{lijn:0,gloei:.6}),b.z(ut(.06,.05,ft*.14,.01),"#1a0f22",W*ft*.17,.06,-ft*.06,{lijn:0})}),b.z(hn(ft*.82,.05,44,4),X,0,0,0,$)),N===3)for(let W=0;W<9;W++){let w=(St()-.5)*2*Z,y=(St()-.5)*2*nt,G=St()*ze;for(let J=0;J<4;J++){let ot=.4+St()*.5;b.z(ut(.09,.04,ot,.01),"#ff8a2e",w+et(G)*ot/2,-.005,y+Nt(G)*ot/2,{ry:G,lijn:0,gloei:1}),w+=et(G)*ot,y+=Nt(G)*ot,G+=(St()-.5)*1.8}}if(N===2)for(let W=0;W<12;W++)b.z(Te(It(.3+St()*.35,1),.05),"#ffffff",(St()<.5?-1:1)*(Z+.25),0,(St()-.5)*2*nt,{s:[1,.5,1.5]})}function R(b,N,B,Z){g(u),g(p),d.forEach(mt=>l.remove(mt.s)),d=[];let nt=ex[b%ex.length],K=new je;f={hx:N,hz:B,stijl:b},l.background=new Dt(nt[7]),Ke.inkt.value.set("#241536");for(let mt=-Math.ceil(N/1.1);mt<=Math.ceil(N/1.1);mt++)for(let X=-Math.ceil(B/1.1);X<=Math.ceil(B/1.1);X++){let Y=mt*1.1,$=X*1.1;if(Math.abs(Y)>N+1.2||Math.abs($)>B+1.2)continue;let W=St();K.z(ut(1.07,.3,1.07,.05),(mt+X)%2?nt[0]:nt[1],Y,-.17+(W>.93?-.03:0),$,{v:.05,lijn:.35}),W<.05&&K.z(ut(.5,.04,.1,.01),nt[2],Y+.1,0,$,{ry:W*90,lijn:0})}M(K,b%6,Z,N,B,nt);let D=(mt,X,Y,$)=>{let W=Math.round(Y/1.05);for(let w=0;w<2;w++)for(let y=0;y<W;y++){let G=(y+.5)/W*Y-Y/2+0,J=.72;K.z(ut(Y/W*.97,J,.9+St()*.1,.09),[nt[3],nt[4],nt[3]][St()*3|0],mt+G*Nt($),.2+w*J,X-G*et($),{ry:$,v:.05})}};D(0,B+.85,2*N+2.6,0),D(-N-.85,0,2*B+.9,a),D(N+.85,0,2*B+.9,a);let At=N-.55;D(-N-.2+At/2-.75,-B-.85,At+.9,0),D(N+.2-At/2+.75,-B-.85,At+.9,0),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(mt=>{let X=mt[0]*(N+.85),Y=mt[1]*(B+.85);K.z(Lt(.62,.74,2.2,8),nt[3],X,.9,Y,{v:.05,onder:nt[4]}),K.z(ut(1.35,.3,1.35,.07),nt[4],X,2.05,Y),d.push({x:X,y:2.75,z:Y})}),[-1.35,1.35].forEach(mt=>{K.z(ut(.7,2.5,1,.12),"#3f8a68",mt,1,-B-.85,{v:.04,onder:"#245a48"}),K.z(It(.2,1),nt[6],mt,1.75,-B-.32,{gloei:1})}),K.z(Te(It(.95,2),.05),"#4f9f78",0,2.5,-B-.9,{s:[1.9,.75,1],onder:"#245a48"}),[-.62,.62].forEach(mt=>{K.z(It(.24,1),"#ffcf3a",mt,2.72,-B-.16,{gloei:1}),K.z(ut(.07,.34,.08,.02),"#1a0f22",mt,2.72,-B+.07,{lijn:0}),K.z(He(.13,.5,5),"#fff6de",mt*.7,1.75,-B-.18,{rx:te})});for(let mt=0;mt<14;mt++){let X=St()*ze,Y=(St()-.5)*2*B,$=St()<.5?-1:1;K.z(Te(It(.22+St()*.2,1),.05),nt[4],$*(N+.22),.08,Y,{v:.05})}u=m(K.klaar());let ft=new je;for(let mt=-2;mt<=2;mt++)ft.z(ut(.34,1.9,.24,.05),"#6a4226",mt*.4,.85,0,{v:.05});[.35,1.4].forEach(mt=>ft.z(ut(2.1,.2,.34,.04),"#ffc233",0,mt,.02)),p=m(ft.klaar()),p.position.set(0,0,-B-.85),p.open=0,d.forEach(mt=>{mt.s=new Er(v),mt.s.scale.set(1.5,1.5,1),mt.s.position.set(mt.x,mt.y,mt.z),l.add(mt.s)}),h.color.set(nt[5]),c.color.set(nt[5])}let A=52,_=10,T=new Se,P=new Float32Array(A*_*3),C=new Float32Array(A*_*3),z=new Float32Array(A*_*3),H=new Float32Array(A*_*3),k=[];for(let b=0;b<A-1;b++)for(let N=0;N<_;N++){let B=b*_+N,Z=b*_+(N+1)%_;k.push(B,Z,B+_,Z,Z+_,B+_)}T.setIndex(k),T.setAttribute("position",new Ce(P,3)),T.setAttribute("normal",new Ce(C,3)),T.setAttribute("sn",new Ce(C,3)),T.setAttribute("color",new Ce(z,3)),T.setAttribute("ex",new Ce(H,3));for(let b=0;b<A*_;b++)H[b*3+2]=1;let Q=new Dt("#35b06a"),rt=new Dt("#1d7a58"),ht=new Dt("#ffb52e"),st=new Dt("#f4e6a0"),_t=new Dt,pt=new Ae(T,n),bt=new Ae(T,i);pt.castShadow=e,pt.frustumCulled=bt.frustumCulled=!1,l.add(pt,bt);let Ft=new en;{let b=new je;b.z(Te(It(.56,2),.01),"#35b06a",0,.46,.08,{s:[1.05,.78,1.2],onder:"#1d7a58",zacht:1}),b.z(ut(.7,.32,.5,.13,.8),"#35b06a",0,.36,.6,{onder:"#1d7a58"}),[-1,1].forEach(N=>{b.z(It(.21,2),"#ffe27a",N*.3,.78,.3),b.z(It(.135,1),"#1a0f22",N*.31,.86,.36,{lijn:0}),b.z(It(.05,1),"#ffffff",N*.26,.97,.38,{lijn:0}),b.z(ut(.34,.1,.15,.03),"#14603c",N*.34,.93,.13,{rz:-N*.35,ry:N*.3}),b.z(It(.04,1),"#14503c",N*.12,.46,.85,{lijn:0})}),b.z(se(),"#ffb52e",0,.87,-.08,{rx:-a+.25}),b.z(hn(.44,.12,18,6),"#d92a2a",0,.36,-.4,{rx:.2}),b.z(ut(.18,.1,.5,.03),"#d92a2a",.3,.4,-.72,{ry:-.5}),m(b.klaar(),Ft)}function se(){let b=new Ti;return b.moveTo(0,.34),b.lineTo(.2,0),b.lineTo(0,-.26),b.lineTo(-.2,0),new bs(b,{depth:.05,bevelEnabled:!1})}let ve=(()=>{let b=new je;return b.z(ut(.07,.04,.42,.01),"#e8344a",0,.32,1),[-1,1].forEach(N=>b.z(ut(.05,.04,.2,.01),"#e8344a",N*.06,.32,1.26,{ry:N*.5})),m(b.klaar(),Ft)})();l.add(Ft);let U={x:0,z:3,ri:te,v:0,len:4.6,spoor:[],bult:[],schud:0,doel:null,vast:0},Ot=[],re=[],oe=new Se,Bt=140,ce=new Float32Array(Bt*3),tt=new Float32Array(Bt*3),Kt=[];for(let b=0;b<Bt;b++)Kt.push({l:0}),ce[b*3+1]=-99;oe.setAttribute("position",new Ce(ce,3)),oe.setAttribute("color",new Ce(tt,3));let Xt=new Vi(oe,new ns({size:.24,vertexColors:!0,transparent:!0}));Xt.frustumCulled=!1,l.add(Xt);let Ue=0,Mt=(b,N,B,Z,nt,K)=>{for(let D=0;D<nt;D++){let At=Kt[Ue=(Ue+1)%Bt],ft=St()*ze,mt=K*(.4+St()*.7);_t.set(Array.isArray(Z)?Z[St()*Z.length|0]:Z),Object.assign(At,{l:.45+St()*.4,x:b,y:N,z:B,vx:Nt(ft)*mt,vz:et(ft)*mt,vy:2+St()*3.4}),tt[Ue*3]=_t.r,tt[Ue*3+1]=_t.g,tt[Ue*3+2]=_t.b}};function Ht(){U.x=0,U.z=f.hz*.2,U.ri=te,U.v=0,U.doel=null,U.bult=[],U.spoor=[];for(let b=0;b<160;b++)U.spoor.push([U.x+et(b*.09)*.25,U.z+b*.06])}function Ut(b){let N=b.breed||(b.beeld?1.9:b.tekst.length>1?Math.max(1.55,.62+b.tekst.length*.44):1.34),B=b.hoog||(b.beeld?1.9:1.34),Z=new en,nt=new je;nt.z(ut(N,B,.42,.13),b.kleur,0,0,0),m(nt.klaar(),Z);let K=document.createElement("canvas"),D=t?96:170;K.width=Math.round(N*D),K.height=Math.round(B*D);let At=K.getContext("2d");At.fillStyle=b.kleur,At.fillRect(0,0,K.width,K.height);let ft=.1*D,mt=.17*D,X=K.width-2*ft,Y=K.height-2*ft;if(At.fillStyle="#fffaf0",At.beginPath(),At.moveTo(ft+mt,ft),At.arcTo(ft+X,ft,ft+X,ft+Y,mt),At.arcTo(ft+X,ft+Y,ft,ft+Y,mt),At.arcTo(ft,ft+Y,ft,ft,mt),At.arcTo(ft,ft,ft+X,ft,mt),At.fill(),b.beeld){let w=b.beeld.naturalWidth||b.beeld.width,y=b.beeld.naturalHeight||b.beeld.height,G=Math.min(X*.96/w,Y*.94/y);At.drawImage(b.beeld,K.width/2-w*G/2,K.height/2-y*G/2,w*G,y*G)}else{At.fillStyle="#2a1838",At.textAlign="center",At.textBaseline="alphabetic";let w=Y*(b.tekst.length>2?.6:.82);do At.font="700 "+w+"px Andika, sans-serif",w-=2;while(At.measureText(b.tekst).width>X*.9);At.fillText(b.tekst,K.width/2,K.height/2+w*.3)}let $=new ci(K);$.colorSpace=ln,t?($.generateMipmaps=!1,$.minFilter=qe):$.anisotropy=4;let W=new Ae(new vn(N*.93,B*.93),new wn({map:$}));return W.position.z=.222,Z.add(W),Z.rotation.x=-o,Z.br=N,Z.ho=B,Z}let O={S:U,stenen:Ot,cam:r,bouw(b,N,B,Z){N?R(b,6.6,3.9,B||0):R(b,4.1,Z||5.5,B||0),U.volg=null,Ht(),O.leeg()},begin:Ht,leeg(){Ot.splice(0).forEach(b=>g(b.g))},vonk:Mt,A:()=>f,maat(b,N,B,Z){s.setPixelRatio(B),s.setSize(b,N,!1),r.aspect=b/N,r.updateProjectionMatrix();let nt=[],K=new I,D=new I;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(mt=>nt.push([mt[0]*(f.hx+.75),mt[1]*(f.hz+.55)]));let At=0,ft=0;for(let mt=8;mt<60;mt+=.3){for(let X=0;X<8;X++){D.set(ft,0,At),r.position.set(ft,mt*et(o),At+mt*Nt(o)),r.lookAt(D),r.updateMatrixWorld();let Y=9,$=-9,W=9,w=-9;nt.forEach(vt=>{K.set(vt[0],0,vt[1]).project(r),Y=Math.min(Y,K.x),$=Math.max($,K.x),W=Math.min(W,K.y),w=Math.max(w,K.y)});let y=Z.x0+Z.x1-1,G=1-(Z.y0+Z.y1),J=(Y+$)/2-y,ot=(W+w)/2-G;ft+=J*mt*.32*r.aspect,At-=ot*mt*.36,O.past=[$-Y,w-W]}if(O.past[0]<=2*(Z.x1-Z.x0)&&O.past[1]<=2*(Z.y1-Z.y0))break}},steen(b){let N=Ut(b);if(l.add(N),b.drijf){let Z=St()*ze;b.dx=Nt(Z)*.5,b.dz=et(Z)*.34}let B=Object.assign({g:N,x:0,z:0,t:-(b.na||0),weg:0,wip:0,gloei:0},b);return N.position.set(B.x,.6,B.z),N.visible=!1,Ot.push(B),B},plek(b,N){let B=Math.max(.95,(N||0)*.46),Z=Math.max(1.25,(N||0)*.86),nt=null,K=-9,D=[];for(let At=0,ft=0;At<U.spoor.length&&ft<U.len;At++)At&&(ft+=ue(U.spoor[At][0]-U.spoor[At-1][0],U.spoor[At][1]-U.spoor[At-1][1])),At%4===0&&D.push(U.spoor[At]);for(let At=0;At<220;At++){let ft=(St()-.5)*2*(f.hx-b/2-.1),mt=(St()-.5)*2*(f.hz-B)+.1,X=Math.min(ue(ft-U.x,mt-U.z)-1.2,...Ot.filter(W=>!W.weg).map(W=>Math.max(Math.abs(W.x-ft)-(W.g.br+b)/2,Math.abs(W.z-mt)*1.1-Z)*1.6),3),Y=ue(ft-U.x-et(U.ri)*2,mt-U.z-Nt(U.ri)*2),$=Math.min(X,Y-.8,...D.map(W=>Math.max(Math.abs(ft-W[0])-b/2,Math.abs(mt-W[1])-.7)*1.2-.5));$>K&&(K=$,nt=[ft,mt])}return nt},grond(b,N){let B=new $s;B.setFromCamera(new Tt(b,N),r);let Z=B.ray,nt=-(Z.origin.y-.4)/Z.direction.y;return[Z.origin.x+Z.direction.x*nt,Z.origin.z+Z.direction.z*nt]},scherm(b,N,B){let Z=new I(b,N,B).project(r);return[Z.x,Z.y]},deur(b){p.wil=b?1:0},door:!1,uit(){O.door=!0,U.doel=[0,-f.hz-3.4]},stap(b){if(x+=b,Ke.tijd.value+=b,d.forEach((X,Y)=>{let $=1.5+.16*et(x*9+Y*2)+.08*et(x*17+Y);X.s.scale.set($*.92,$*1.06,1)}),p&&(p.open=Pe(p.open,p.wil||0,Math.min(1,b*4)),p.position.y=-2.3*p.open),U.volg&&(U.volg.weg||Ot.indexOf(U.volg)<0?U.volg=null:U.doel&&(U.doel=[U.volg.x,U.volg.z])),!U.stil){let Y=5.1*(U.doel?1:0);if(U.doel){let w=U.doel[0]-U.x,y=U.doel[1]-U.z,G=ue(w,y);if(G<.3)U.ri+=0,Y=0,U.vinger||(U.doel=null);else{let J=(Math.atan2(w,y)-U.ri)%ze;J>te&&(J-=ze),J<-te&&(J+=ze);let ot=8.5*b;U.ri+=Le(J,-ot,ot),Y*=Le(1.15-Math.abs(J)*.22,.55,1)*Le(G/.9,.45,1)}}U.v=Pe(U.v,Y,Math.min(1,b*9));let $=U.v*b;U.x+=et(U.ri)*$,U.z+=Nt(U.ri)*$,O.door||(U.x=Le(U.x,-f.hx+.1,f.hx-.1),U.z=Le(U.z,-f.hz+.15,f.hz-.1));let W=U.spoor[0];(!W||ue(W[0]-U.x,W[1]-U.z)>.05)&&(U.spoor.unshift([U.x,U.z]),U.spoor.length>420&&(U.spoor.length=420))}U.schud>0&&(U.schud-=b),Ft.position.set(U.x+(U.schud>0?et(U.schud*40)*.1:0),.02+Math.abs(et(x*7))*.03*U.v,U.z),Ft.rotation.set(0,U.ri+(U.schud>0?et(U.schud*30)*.35:et(x*6)*.07*U.v/5),0);let N=x*.7%1;ve.scale.z=N<.16?1:.01,ve.visible=N<.16;let B=U.spoor,Z=0,nt=0,K=U.len/(A-1);U.bult=U.bult.filter(X=>(X.u+=b*7)<U.len+1);let D=U.x-et(U.ri)*.2,At=U.z-Nt(U.ri)*.2,ft=et(U.ri),mt=Nt(U.ri);for(let X=0;X<A;X++){let Y=.2+X*K,$=0,W=B[B.length-1][0],w=B[B.length-1][1],y=Z,G=nt;for(;y<B.length-1;){let dt=ue(B[y+1][0]-B[y][0],B[y+1][1]-B[y][1]);if(G+dt>=Y){let xt=(Y-G)/(dt||1);W=Pe(B[y][0],B[y+1][0],xt),w=Pe(B[y][1],B[y+1][1],xt);break}G+=dt,y++}Z=y,nt=G,y>=B.length-1&&(W=D-ft*K,w=At-mt*K);let J=D-W,ot=At-w,vt=ue(J,ot)||1;X&&(ft=J/vt,mt=ot/vt),D=W,At=w;let Ct=X/(A-1),lt=.42*Math.min(1,.82+Ct*3)*Math.pow(1-Ct,.42)+.015;U.bult.forEach(dt=>{let xt=Math.abs(Y-dt.u);xt<.55&&(lt+=.2*(1-xt/.55))});let gt=et(x*7-X*.5)*.035*Math.min(1,U.v),qt=W+-mt*gt,fe=w+ft*gt,F=Math.floor(X/3.2)%4===3;for(let dt=0;dt<_;dt++){let xt=dt/_*ze,zt=Nt(xt),Zt=et(xt),Jt=(X*_+dt)*3,we=-mt*zt,Pt=Zt,Ne=ft*zt;P[Jt]=qt+we*lt,P[Jt+1]=lt*.92+Pt*lt,P[Jt+2]=fe+Ne*lt,C[Jt]=we,C[Jt+1]=Pt,C[Jt+2]=Ne;let de=Zt<-.3?st:F?ht:Zt<.25?rt:Q;z[Jt]=de.r,z[Jt+1]=de.g,z[Jt+2]=de.b}}["position","normal","color","sn"].forEach(X=>{T.attributes[X].needsUpdate=!0});for(let X=Ot.length-1;X>=0;X--){let Y=Ot[X];if(Y.t+=b,Y.t<0)continue;Y.g.visible=!0;let $=Le(Y.t/.4,0,1),w=1+2.7*Math.pow($-1,3)+1.7*Math.pow($-1,2),y=.6+.06*et(x*2.3+Y.x*2);if(Y.weg){Y.weg+=b;let G=Le(Y.weg/.22,0,1);if(w=1-G*.95,Y.g.position.x=Pe(Y.x,U.x+et(U.ri)*.5,G),Y.g.position.z=Pe(Y.z,U.z+Nt(U.ri)*.5,G),G>=1){g(Y.g),Ot.splice(X,1);continue}}else{if(Y.drijf&&!Y.vx&&!Y.vz&&$>=1){let G=f.hx-Y.g.br/2-.15,J=f.hz-Math.max(.95,Y.g.ho*.46);Math.abs(Y.x)>G&&Y.x*Y.dx>0&&(Y.dx*=-1),Math.abs(Y.z)>J&&Y.z*Y.dz>0&&(Y.dz*=-1),Ot.forEach(vt=>{if(vt===Y||vt.weg||vt.t<0)return;let Ct=Y.x-vt.x,lt=Y.z-vt.z;Math.abs(Ct)<(Y.g.br+vt.g.br)/2+.35&&Math.abs(lt)<Math.max(1.55,Y.g.ho*.9)&&(Math.abs(Ct)/(Y.g.br+vt.g.br)>Math.abs(lt)/3?Ct*Y.dx<0&&(Y.dx*=-1):lt*Y.dz<0&&(Y.dz*=-1))});let ot=ue(Y.x-U.x,Y.z-U.z)<2?.25:1;Y.x+=Y.dx*b*ot,Y.z+=Y.dz*b*ot}Y.vx&&(Y.x=Le(Y.x+Y.vx*b,-f.hx+Y.g.br/2,f.hx-Y.g.br/2),Y.z=Le(Y.z+Y.vz*b,-f.hz+.8,f.hz-.7),Y.vx*=Math.pow(.01,b),Y.vz*=Math.pow(.01,b),Math.abs(Y.vx)+Math.abs(Y.vz)<.1&&(Y.vx=Y.vz=0)),Y.wip>0&&(Y.wip-=b,y+=Math.abs(et(Y.wip*12))*.3*Y.wip),Y.gloei&&(w*=1.08+.09*et(x*7),St()<b*12&&Mt(Y.x+(St()-.5)*Y.g.br,.9,Y.z,["#ffe27a","#fff6c0"],1,.5)),Y.g.position.set(Y.x,y,Y.z)}if(Y.g.scale.setScalar(Math.max(.001,w)),Y.g.rotation.z=Y.wip>0?et(Y.wip*26)*.16*Y.wip:0,!Y.weg&&$>=1&&!U.stil&&!O.door&&!(Y.rust>x)){let G=Math.max(0,Math.abs(Y.x-(U.x+et(U.ri)*.42))-Y.g.br/2+.12),J=Math.max(0,Math.abs(Y.z-(U.z+Nt(U.ri)*.42))-.42);if(ue(G,J)<.36)if(O.opHap?O.opHap(Y):!0)Y.weg=.001,U.bult.push({u:0}),U.len=Math.min(9,U.len+.28),Mt(Y.x,.9,Y.z,[Y.kleur,"#ffe27a","#ffffff"],16,2.4);else{Y.wip=.7,Y.rust=x+.9;let vt=Math.atan2(Y.x-U.x,Y.z-U.z);Y.vx=et(vt)*4.2,Y.vz=Nt(vt)*4.2,U.schud=.45,U.doel=null,U.v=0,U.x-=et(U.ri)*.3,U.z-=Nt(U.ri)*.3}}}for(let X=0;X<Bt;X++){let Y=Kt[X];Y.l>0?(Y.l-=b,Y.vy-=12*b,Y.x+=Y.vx*b,Y.y+=Y.vy*b,Y.z+=Y.vz*b,Y.y<.05&&(Y.y=.05,Y.vy*=-.4),ce[X*3]=Y.x,ce[X*3+1]=Y.y,ce[X*3+2]=Y.z):ce[X*3+1]=-99}oe.attributes.position.needsUpdate=!0,oe.attributes.color.needsUpdate=!0},teken(){s.render(l,r)}};return O}var ix=[{gras:"#74b84a",gras2:"#4c8f3a",pad:"#e8cb92",rand:"#b08a52",rots:"#7a5a44",licht:"#fff2d0",lucht:"#2a5a7a",wolk:"#9ccbe0",k:["#8a5ae0","#5a34a8"]},{gras:"#5a9a7a",gras2:"#3a7058",pad:"#c9b08a",rand:"#8a7050",rots:"#4a4a52",licht:"#e8ffe8",lucht:"#16383a",wolk:"#4a8a84",k:["#e0588a","#a02e5c"]},{gras:"#e6f2fa",gras2:"#b4cfe2",pad:"#a9b8d2",rand:"#7488ac",rots:"#5f6f90",licht:"#f0f6ff",lucht:"#1c2f62",wolk:"#a8c4ea",k:["#3aa8d8","#1f6a9c"]},{gras:"#7a4650",gras2:"#54303c",pad:"#e0a868",rand:"#8a5030",rots:"#3c2028",licht:"#ffd8b8",lucht:"#34101c",wolk:"#8a3440",k:["#5ac85a","#2f8a3c"]}],sx={smal:[[-5.9,-3.9],[-3.2,-4.1],[1.6,-3.9],[3.9,-2.6],[2.6,-1.1],[-1.8,-.7],[-3.9,.5],[-2.9,2.1],[.6,2.5],[3.5,3.3],[3.7,5.4]],breed:[[-10.6,-2.4],[-7.6,-2.7],[-5.6,-1],[-4.9,1.6],[-2.6,2.6],[-.5,1.2],[.4,-1.6],[2.6,-2.7],[4.9,-1.4],[5.6,1.2],[7.6,2.2],[10.2,2]]},rx={smal:[[-.6,-2.4],[1,.9],[-4.6,-1.9]],breed:[[-3.2,-1.2],[2.5,.2],[7.4,-1.1]]},ax=["#5ac8ff","#ff8ac8","#e8fff4","#ffdc4a"];function ox(s,t){let e=!t,n=Rs({stil:1}),i=Jr({stil:1,lijn:.0036}),r=new cn(34,1,.5,140),a=.92,o=null,l=null,c={hx:5.6,hz:5},h=[],u=1,f=0,p=null,d=[],x=ix[0],m=[0,0],g=new Gi,v=new Xi("#ffffff","#5a4a7a",t?1.9:1.5),S=new qi("#ffffff",2.5);S.position.set(-8,17,7),g.add(v,S,S.target),e&&(S.castShadow=!0,S.shadow.mapSize.set(1024,1024),Object.assign(S.shadow.camera,{left:-14,right:14,top:13,bottom:-13,near:1,far:44}),S.shadow.normalBias=.06,S.shadow.bias=-8e-4,S.shadow.radius=2,S.shadow.intensity=.75);let M=(O,b)=>{let N=new en;if(!O)return N;let B=new Ae(O,n);return B.castShadow=B.receiveShadow=e,N.add(B,new Ae(O,i)),(b||g).add(N),N},R=O=>{O&&(O.parent&&O.parent.remove(O),O.traverse(b=>{b.geometry&&b.geometry!==o&&b.geometry.dispose(),b.material&&b.material.map&&(b.material.map.dispose(),b.material.dispose())}))},A=po(n,i,e);g.add(A.wortel),A.wortel.scale.setScalar(.92);function _(O){let b=new Hi(O.map(Z=>new I(Z[0],0,Z[1])),!1,"centripetal"),N=220;h=[],u=0;let B=null;for(let Z=0;Z<=N;Z++){let nt=b.getPoint(Z/N);B&&(u+=ue(nt.x-B.x,nt.z-B.z)),h.push([nt.x,nt.z,u]),B=nt}}function T(O){if(O<=0){let nt=h[0],K=h[4],D=ue(K[0]-nt[0],K[1]-nt[1]);return[nt[0]+(K[0]-nt[0])/D*O,nt[1]+(K[1]-nt[1])/D*O,Math.atan2(K[0]-nt[0],K[1]-nt[1])]}let b=Math.min(h.length-2,Math.floor(O/u*(h.length-1)));for(;b>0&&h[b][2]>O;)b--;for(;b<h.length-2&&h[b+1][2]<O;)b++;let N=h[b],B=h[b+1],Z=Le((O-N[2])/(B[2]-N[2]||1),0,1);return[Pe(N[0],B[0],Z),Pe(N[1],B[1],Z),Math.atan2(B[0]-N[0],B[1]-N[1])]}let P=(O,b)=>{let N=99;for(let B=0;B<h.length;B+=3)N=Math.min(N,ue(h[B][0]-O,h[B][1]-b));return N};function C(O,b,N,B,Z){if(b===0)O.z(Lt(.12*Z,.17*Z,.8*Z,6),"#7a4a28",N,.4*Z,B),[[.72,.9],[.58,1.4],[.4,1.85]].forEach((nt,K)=>O.z(Te(It(nt[0]*Z,1),.09),["#3f9a44","#55b04c","#74c85a"][K],N+(St()-.5)*.2,nt[1]*Z,B+(St()-.5)*.2,{onder:"#2a6a38",v:.05}));else if(b===1){O.z(Lt(.13*Z,.2*Z,.9*Z,7),"#e8dcc0",N,.45*Z,B);let nt=["#e0568a","#8a5ae0","#4ac0b0"][St()*3|0];O.z(Te(It(.68*Z,2),.04),nt,N,1*Z,B,{s:[1.15,.68,1.15],onder:"#f0e0d0"});for(let K=0;K<4;K++){let D=K*1.7;O.z(It(.11*Z,1),"#fff6de",N+Nt(D)*.42*Z,1.25*Z,B+et(D)*.42*Z,{lijn:.4})}}else b===2?(O.z(Lt(.1*Z,.14*Z,.6*Z,6),"#5a4030",N,.3*Z,B),[[.72,.95,.75],[.56,.8,1.25],[.38,.7,1.7]].forEach((nt,K)=>{O.z(He(nt[0]*Z,nt[1]*Z,7),"#3a7a78",N,nt[2]*Z,B,{onder:"#24524f"}),O.z(He(nt[0]*.8*Z,nt[1]*.5*Z,7),"#ffffff",N,(nt[2]+nt[1]*.28)*Z,B,{lijn:.4})})):(O.z(He(.5*Z,1.5*Z,5),"#4a2a34",N,.7*Z,B,{ry:St()*3,onder:"#24121a",v:.05}),St()<.5&&O.z(He(.2*Z,.6*Z,5),"#ffae3a",N,1.35*Z,B,{gloei:1}))}function z(O,b,N,B){Mt(),o&&(o.dispose(),o=null),R(l),R(p),H.forEach($=>R($.g)),H.length=0,x=ix[O%4],c=b?{hx:9.6,hz:4.3}:{hx:5.5,hz:B||5};let Z=b?1:c.hz/5;_(b?sx.breed:sx.smal.map($=>[$[0],$[1]*Z])),g.background=new Dt(x.lucht),Ke.inkt.value.set("#241536"),v.color.set(x.licht),S.color.set(x.licht);let nt=new je,{hx:K,hz:D}=c,At=h[h.length-1],ft=($,W)=>1+.12*et($*1.7+N)*Nt(W*1.3);nt.z(Te(ut(2*K+1.5,.7,2*D+1.5,.32),.06,.4),x.gras,0,-.36,0,{v:.04,onder:x.gras2}),nt.z(Te(ut(2*K+.9,1.1,2*D+.9,.4,.9),.22,.5),x.rots,0,-1.15,0,{v:.07,onder:"#2a1a26"});for(let $=0;$<9;$++)nt.z(Te(He(.9+St()*.9,1.6+St()*1.6,6),.12),x.rots,($/8-.5)*2*K*.86,-2.3,(St()-.5)*D*1.4,{rx:te,v:.06,onder:"#2a1a26"});for(let $=0;$<26;$++){let W=(St()-.5)*2*K,w=(St()-.5)*2*D;P(W,w)>1.1&&nt.z(Lt(.4+St()*.7,.4+St()*.7,.03,9),St()<.5?x.gras2:x.gras,W,0,w,{lijn:0,v:.03})}for(let $=0;$<h.length;$+=5){let W=h[$],w=.86*ft(W[0],W[1]);Math.abs(W[0])>K+.6||W[1]>D-.5||W[1]<-D-.6||nt.z(Lt(w+.14,w+.14,.05,12),x.rand,W[0],.005,W[1],{lijn:0})}for(let $=0;$<h.length;$+=4){let W=h[$],w=.84*ft(W[0],W[1]);Math.abs(W[0])>K+.6||W[1]>D-.5||W[1]<-D-.6||(nt.z(Lt(w,w,.06,12),x.pad,W[0],.022+$%8*.0012,W[1],{lijn:0,v:.02}),$%12===0&&nt.z(ut(.3,.05,.2,.04),x.rand,W[0]+(St()-.5)*.9,.06,W[1]+(St()-.5)*.9,{ry:St()*3,lijn:.3}))}{let $=T(.7),W=b?.75:.7;for(let w=0;w<7;w++){let y=-1.35+w*.45;nt.z(Te(It(.62,1),.1,1,w),x.rots,$[0]+Nt(W)*et(y)*1.35,.25+Nt(y)*1.5,$[1]-et(W)*et(y)*1.35,{v:.06,onder:"#2a1a26"})}nt.z(Lt(1.12,1.12,.12,16).rotateX(te/2),"#140a1e",$[0]-et(W)*.25,.75,$[1]-Nt(W)*.25,{ry:W,lijn:0}),[-.34,.34].forEach(w=>nt.z(It(.1,1),"#ffe27a",$[0]-et(W)*.15+Nt(W)*w,1,$[1]-Nt(W)*.15-et(W)*w,{gloei:1,lijn:0}));for(let w=0;w<4;w++)nt.z(Te(It(.55+St()*.3,1),.1,1,w+9),x.rots,$[0]-et(W)*(.9+w*.12)+Nt(W)*(w-1.5)*.7,.35,$[1]-Nt(W)*(.9+w*.1)-et(W)*(w-1.5)*.7,{v:.06,onder:"#2a1a26"})}{let $=b?te/2:0,W=b?K-.25:At[0],w=b?At[1]:D-.2,y=Nt($),G=et($),J=(ot,vt,Ct,lt,gt,qt)=>nt.z(ot,vt,W+y*Ct+G*gt,lt,w-G*Ct+y*gt,Object.assign({ry:$},qt));m=b?[W-1.6,w]:[W,w-1.3],[-1.55,1.55].forEach(ot=>{J(Lt(.66,.76,2.3,9),"#b9b2c4",ot,1.1,0,{v:.05,onder:"#7a7290"}),J(Lt(.8,.8,.26,9),"#8a82a0",ot,2.3,0);for(let vt=0;vt<6;vt++){let Ct=vt/6*ze;J(ut(.26,.3,.26,.05),"#c9c2d4",ot+Nt(Ct)*.62,2.55,et(Ct)*.62)}J(He(.74,1.1,9),"#d8342e",ot,3.2,0,{v:.05,onder:"#8a1c20"}),J(It(.11,1),"#ffc233",ot,3.8,0)}),J(ut(2.1,.6,.7,.1),"#a79fb6",0,2.05,0,{v:.05}),[-.75,-.25,.25,.75].forEach(ot=>J(ut(.32,.3,.6,.05),"#c9c2d4",ot,2.48,0)),J(ut(1.9,1.7,.24,.05),"#6a4226",0,.85,.12),[-.6,-.2,.2,.6].forEach(ot=>J(ut(.07,1.66,.3,.02),"#4a2c18",ot,.85,.1,{lijn:.3})),J(ut(.5,.5,.36,.1),"#ffc233",0,1.3,b?-.02:-.05)}let mt=b?rx.breed:rx.smal.map($=>[$[0],$[1]*Z]);d=mt;let X=0;for(let $=0;$<240&&X<(b?26:17);$++){let W=(St()-.5)*2*(K-.1),w=(St()-.5)*2*(D-.1);P(W,w)<1.5||mt.some(y=>ue(y[0]-W,y[1]-w)<1.5)||ue(W-m[0],w-m[1])<2.4||ue(W-m[0]+2.75,w-m[1]-.9)<1.5||w>-1&&P(W,w-1.2)<1.25||(X++,X%3?C(nt,O%4,W,w,.62+St()*.34):nt.z(Te(It(.3+St()*.22,1),.08),x.rots,W,.12,w,{v:.06,s:[1.1,.8,1]}))}for(let $=0;$<34;$++){let W=(St()-.5)*2*K,w=(St()-.5)*2*D;if(P(W,w)<1.05)continue;let y=[["#ffe27a","#ffffff","#ff8ab0"],["#7cff9a","#ffe27a","#c48aff"],["#ffffff","#bfe6ff","#9fd0f0"],["#ff8a2e","#ffc24a","#ff5a2e"]][O%4][$%3];nt.z(It(.07+St()*.05,1),y,W,.07,w,{lijn:.4,gloei:O===3?.8:0})}if(O%4===3)for(let $=0;$<5;$++){let W=(St()-.5)*2*K*.9,w=(St()-.5)*2*D*.9;P(W,w)>1.5&&mt.every(y=>ue(y[0]-W,y[1]-w)>1.4)&&(nt.z(Lt(.7,.75,.06,11),"#2a1018",W,.01,w),nt.z(Lt(.55,.55,.08,11),"#ff8a2e",W,.03,w,{gloei:1,lijn:0}))}if(O%4===1)for(let $=0;$<4;$++){let W=(St()-.5)*2*K*.85,w=(St()-.5)*2*D*.85;P(W,w)>1.7&&mt.every(y=>ue(y[0]-W,y[1]-w)>1.6)&&(nt.z(Lt(.9,.95,.05,13),"#2a5a50",W,.01,w),nt.z(Lt(.78,.78,.07,13),"#4ac0c8",W,.02,w,{lijn:0}),nt.z(Lt(.24,.24,.04,8),"#7ae06a",W+.3,.08,w,{lijn:.5}))}l=M(nt.klaar());let Y=new je;for(let $=0;$<16;$++){let W=$/16*ze,w=1.25+St()*.35;for(let y=0;y<3;y++)Y.z(Te(It(1+St()*.9,1),.08),x.wolk,Nt(W)*(K+2)*w+y*1.1,-4.6-St()*1.4,et(W)*(D+2.4)*w+(St()-.5),{s:[1.5,.55,1],lijn:0,v:.03})}p=M(Y.klaar()),A.wortel.position.set(m[0]+(b?.2:-2.75),.02,m[1]+(b?2:.9)),A.wortel.rotation.y=b?-te*.4:.5,Mt(),k.juich=0}let H=[],k={juich:0};function Q(O,b){let N=H[O];N&&R(N.g);let B=d[O],Z=new en,nt=new je,K=new je;Z.position.set(B[0],0,B[1]),g.add(Z),nt.z(Lt(.82,.95,.34,9),"#8a82a0",0,.12,0,{v:.05}),nt.z(Lt(.6,.74,1.25,8),"#b9b2c4",0,.8,0,{v:.06,onder:"#7a7290"}),nt.z(Lt(.78,.72,.24,9),"#8a82a0",0,1.5,0);for(let ft=0;ft<6;ft++){let mt=ft/6*ze;nt.z(ut(.24,.26,.24,.05),"#c9c2d4",Nt(mt)*.62,1.72,et(mt)*.62)}if(nt.z(ut(.3,.5,.1,.04),"#4a2c18",0,.62,.68),M(nt.klaar(),Z),b===0)K.z(Lt(.3,.36,.5,8),"#2a6ad0",0,.1,0),K.z(It(.34,2),"#3a8af0",0,.34,0),K.z(Lt(.17,.22,.95,8),"#3a8af0",0,.42,.5,{rx:te/2-.2}),K.z(hn(.2,.07,12,6),"#ffc233",0,.52,.96,{rx:-.2}),K.z(It(.15,1),"#9ae0ff",0,.7,-.1,{gloei:.6});else if(b===1){K.z(Lt(.1,.14,.7,6),"#3f9a44",0,.2,0);for(let ft=0;ft<8;ft++){let mt=ft/8*ze;K.z(It(.24,1),ft%2?"#ff8ac8":"#ff5aa0",Nt(mt)*.38,.75+et(mt)*.38,.2,{s:[1,1,.5]})}K.z(Lt(.24,.2,.34,10),"#ffd84a",0,.75,.3,{rx:te/2}),K.z(It(.17,1),"#5a2a10",0,.75,.45,{lijn:.4}),[-1,1].forEach(ft=>K.z(It(.2,1),"#55b04c",ft*.3,.15,0,{s:[1.3,.4,.8]}))}else if(b===2)K.z(Lt(.14,.2,.9,7),"#8a5228",0,.3,0),K.z(It(.22,1),"#d8342e",0,.85,.1);else{K.z(Lt(.34,.42,.3,8),"#5a34a8",0,.08,0),K.z(He(.3,.75,5),"#ffe27a",0,.66,0,{gloei:.7}),K.z(He(.3,.4,5),"#ffd23a",0,.16,0,{rx:te,gloei:.5});for(let ft=0;ft<4;ft++){let mt=ft*te/2;K.z(He(.1,.36,4),"#c48aff",Nt(mt)*.36,.3,et(mt)*.36,{gloei:.6})}}let D=M(K.klaar(),Z);D.position.y=1.62;let At=null;if(b===2){let ft=new je;for(let mt=0;mt<4;mt++){let X=mt*te/2;ft.z(ut(.34,.95,.07,.03),mt%2?"#ffffff":"#7ae0c8",-et(X)*.55,Nt(X)*.55,0,{rz:X})}At=M(ft.klaar(),D),At.position.set(0,.85,.34)}return H[O]={g:Z,kop:D,wiek:At,soort:b,x:B[0],z:B[1],ri:0,wil:0,terug:0,t:N?0:9},H[O]}function rt(O){let b=O.tekst,N=O.breed||(O.beeld?1.75:Math.max(1.5,.6+b.length*.44)),B=O.hoog||(O.beeld?1.6:1.12),Z=new en,nt=new je;nt.z(ut(N,B,.2,.1),O.rand||"#8a5228",0,0,0,{v:.03}),M(nt.klaar(),Z);let K=document.createElement("canvas"),D=t?90:150;K.width=Math.round(N*D),K.height=Math.round(B*D);let At=K.getContext("2d"),ft=K.width,mt=K.height,X=.07*D,Y=.14*D;if(At.fillStyle=O.rand||"#8a5228",At.fillRect(0,0,ft,mt),At.fillStyle=O.beeld?"#fffaf0":"#fff2d4",At.beginPath(),At.moveTo(X+Y,X),At.arcTo(ft-X,X,ft-X,mt-X,Y),At.arcTo(ft-X,mt-X,X,mt-X,Y),At.arcTo(X,mt-X,X,X,Y),At.arcTo(X,X,ft-X,X,Y),At.fill(),O.beeld){let w=O.beeld.naturalWidth||O.beeld.width,y=O.beeld.naturalHeight||O.beeld.height,G=Math.min((ft-2*X)*.95/w,(mt-2*X)*.95/y);At.drawImage(O.beeld,ft/2-w*G/2,mt/2-y*G/2,w*G,y*G)}else{At.fillStyle="#2a1838",At.textAlign="center",At.textBaseline="alphabetic";let w=mt*.72;do At.font="700 "+w+"px Andika, sans-serif",w-=2;while(At.measureText(b).width>ft*.86);At.fillText(b,ft/2,mt/2+w*.32)}let $=new ci(K);$.colorSpace=ln,t?($.generateMipmaps=!1,$.minFilter=qe):$.anisotropy=4;let W=new Ae(new vn(N*.96,B*.96),new wn({map:$}));return W.position.z=.112,Z.add(W),Z.rotation.x=-a*.8,Z.br=N,Z}let ht=[],st=[],_t=[];function pt(O){let b=new en,N=new en,B=O.groot?1.5:1,Z=x.k;if(b.add(N),!o){let K=new je;K.z(Te(It(.78,3),.07,.8,St()*9),Z[0],0,.62,0,{s:[1.06,.86,1],onder:Z[1],zacht:1}),K.z(Te(Lt(.86,1.02,.2,14),.06),Z[1],0,.1,0,{zacht:1});for(let D=0;D<6;D++){let At=D*1.05+.3;K.z(It(.15+St()*.08,1),Z[1],Nt(At)*.86,.1,et(At)*.84,{s:[1,.6,1]})}[-1,1].forEach(D=>{K.z(It(.21,2),"#ffffff",D*.28,.86,.6),K.z(It(.11,1),"#1a0f22",D*.25,.86,.78,{lijn:0}),K.z(It(.04,1),"#ffffff",D*.22,.91,.86,{lijn:0}),K.z(It(.1,1),Z[0],D*.42,1.34,0,{onder:Z[1]}),K.z(Lt(.04,.06,.3,5),Z[1],D*.36,1.2,0,{rz:-D*.4})}),K.z(It(.2,1),"#3a1030",0,.48,.7,{s:[1.3,.55,.5],lijn:.4}),K.z(It(.1,1),"#ff8ab0",0,.42,.76,{s:[1.3,.5,.5],lijn:0}),K.z(It(.14,1),"#ffffff",-.4,1.06,.3,{s:[1,.6,.6],lijn:0,gloei:.3}),o=K.klaar()}M(o,N),N.scale.setScalar(B),b.visible=!1,g.add(b);let nt=Object.assign({g:b,b:N,d:-2,wil:99,v:.8,G:B,maat:1,wip:0,duw:0,t:St()*5,giechel:0,licht:0},O);return(O.tekst||O.beeld)&&bt(nt,O),ht.push(nt),nt}function bt(O,b){return O.bord&&R(O.bord),O.bord=rt(b),O.g.add(O.bord),O.bordT=0,O}let Ft=new Se,se=170,ve=new Float32Array(se*3),U=new Float32Array(se*3),Ot=[],re=new Dt;for(let O=0;O<se;O++)Ot.push({l:0}),ve[O*3+1]=-99;Ft.setAttribute("position",new Ce(ve,3)),Ft.setAttribute("color",new Ce(U,3));let oe=new Vi(Ft,new ns({size:.26,vertexColors:!0,transparent:!0}));oe.frustumCulled=!1,g.add(oe);let Bt=0,ce=(O,b,N,B,Z,nt)=>{for(let K=0;K<Z;K++){let D=Ot[Bt=(Bt+1)%se],At=St()*ze,ft=nt*(.3+St()*.8);re.set(Array.isArray(B)?B[St()*B.length|0]:B),Object.assign(D,{l:.5+St()*.5,x:O,y:b,z:N,vx:Nt(At)*ft,vz:et(At)*ft,vy:2+St()*3.6}),U[Bt*3]=re.r,U[Bt*3+1]=re.g,U[Bt*3+2]=re.b}},tt=It(.2,1),Kt=ax.map(O=>new wn({color:O}));function Xt(O,b,N){let B=H[O];if(!B){N&&N();return}let Z=b.g.position.x-B.x,nt=b.g.position.z-B.z;B.wil=Math.atan2(Z,nt),B.ri=B.wil,B.terug=1;let K=new Ae(tt,Kt[B.soort]);g.add(K),st.push({m:K,d:b,u:0,x:B.x+et(B.wil)*.6,y:2.1,z:B.z+Nt(B.wil)*.6,s:B.soort,klap:N,duur:Le(ue(Z,nt)/15,.22,.5)}),ce(B.x+et(B.wil)*.8,2.1,B.z+Nt(B.wil)*.8,[ax[B.soort],"#ffffff"],6,1.2)}function Ue(O,b){let N=ht.indexOf(O);if(N<0)return;ht.splice(N,1);let B=O.g.position.x,Z=O.g.position.z;if(ce(B,.9,Z,[O.kleur?O.kleur[0]:x.k[0],x.k[1],"#ffffff","#ffe27a"],O.groot?60:36,3.6),R(O.g),O.dood=1,b){let nt=document.createElement("canvas"),K=t?128:220,D=b.naturalWidth||b.width,At=b.naturalHeight||b.height,ft=K/Math.max(D,At);nt.width=Math.round(D*ft),nt.height=Math.round(At*ft),nt.getContext("2d").drawImage(b,0,0,nt.width,nt.height);let mt=new ci(nt);mt.colorSpace=ln,t&&(mt.generateMipmaps=!1,mt.minFilter=qe);let X=1.7,Y=new Ae(new vn(X*nt.width/K,X*nt.height/K),new wn({map:mt,alphaTest:.4,side:An})),$=new en;Y.position.y=X*.5,$.add(Y),$.position.set(B,.2,Z),$.rotation.x=-a*.6,g.add($),_t.push({g:$,d:Math.max(0,O.d),t:0,x:B,z:Z})}k.juich=1.5}function Mt(){ht.splice(0).forEach(O=>R(O.g)),_t.splice(0).forEach(O=>R(O.g)),st.splice(0).forEach(O=>g.remove(O.m))}let Ht={S:k,cam:r,klodders:ht,torens:H,vrij:_t,bouw:z,toren:Q,klodder:pt,bordje:bt,schiet:Xt,bevrijd:Ue,leeg:Mt,vonk:ce,A:()=>c,lang:()=>u,op:T,HEL:a,maat(O,b,N,B){s.setPixelRatio(N),s.setSize(O,b,!1),r.aspect=O/b,r.updateProjectionMatrix();let Z=[],nt=new I,K=new I;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(mt=>{Z.push([mt[0]*(c.hx+.7),0,mt[1]*(c.hz+.7)])}),Z.push([0,2.4,-c.hz]);let D=0,At=0,ft=[9,9];for(let mt=10;mt<90;mt+=.35){for(let X=0;X<8;X++){K.set(At,0,D),r.position.set(At,mt*et(a),D+mt*Nt(a)),r.lookAt(K),r.updateMatrixWorld();let Y=9,$=-9,W=9,w=-9;Z.forEach(J=>{nt.set(J[0],J[1],J[2]).project(r),Y=Math.min(Y,nt.x),$=Math.max($,nt.x),W=Math.min(W,nt.y),w=Math.max(w,nt.y)});let y=B.x0+B.x1-1,G=1-(B.y0+B.y1);At+=((Y+$)/2-y)*mt*.3*r.aspect,D-=((W+w)/2-G)*mt*.36,ft=[$-Y,w-W]}if(ft[0]<=2*(B.x1-B.x0)&&ft[1]<=2*(B.y1-B.y0))break}},scherm(O,b,N){let B=new I(O,b,N).project(r);return[B.x,B.y]},bordPlek(O){let b=O.g.position;return Ht.scherm(b.x,2.25*O.G,b.z)},stap(O){f+=O,Ke.tijd.value+=O,p&&(p.position.x=et(f*.08)*.8,p.position.y=et(f*.3)*.12),k.juich-=O,Kr(A,O,f,0,k.juich>0?"juich":k.zwaai>f?"zwaai":null),H.forEach(b=>{b.t+=O,b.ri=Ut(b.ri,b.wil,O*6),b.kop.rotation.y=b.ri,b.terug=Math.max(0,b.terug-O*4),b.kop.position.y=1.62+et(f*2+b.x)*.03,b.kop.position.x=-et(b.ri)*b.terug*.25,b.kop.position.z=-Nt(b.ri)*b.terug*.25,b.wiek&&(b.wiek.rotation.z+=O*(1.6+b.terug*16));let N=Le(b.t/.4,0,1),B=1+2.7*Math.pow(N-1,3)+1.7*Math.pow(N-1,2);b.g.scale.setScalar(b.t<.4?.6+.4*B:1)}),ht.sort((b,N)=>N.d-b.d),ht.forEach((b,N)=>{b.t+=O;let B=N?ht[N-1].d-(b.ruim||3.1):99,Z=Math.min(b.wil,B,u-1.5),nt=b.d<Z-.05;if(b.loop=Pe(b.loop||0,nt?1:0,Math.min(1,O*5)),b.d+=Math.min(Math.max(0,Z-b.d),b.v*b.loop*O*(b.d<.8?2.2:1)),b.duw>0){let X=Math.min(b.duw,O*4);b.duw-=X,b.d=Math.max(.6,b.d-X*.5)}let K=T(b.d);b.g.position.set(K[0],0,K[1]),b.g.visible=b.d>-.9,b.ri=b.ri==null?K[2]:Ut(b.ri,b.loop>.3?K[2]*.55:0,O*4),b.b.rotation.y=b.ri,b.giechel=Math.max(0,b.giechel-O);let D=et(b.t*(b.loop>.3?7:2.6)),At=(b.loop>.3?.1:.035)+b.giechel*.14,ft=b.toon==null?1:b.toon;b.maatT=Pe(b.maatT==null?1:b.maatT,b.maat,Math.min(1,O*7)),b.wip=Math.max(0,b.wip-O*3);let mt=b.G*b.maatT*Le((b.d+1.2)/1.2,.05,1);if(b.b.scale.set(mt*(1+D*At+b.wip*.25),mt*(1-D*At-b.wip*.22),mt*(1+D*At+b.wip*.25)),b.b.position.y=Math.abs(et(b.t*3.5))*.1*b.loop+Math.abs(et(b.giechel*16))*.22*Math.min(1,b.giechel*2),b.b.rotation.z=b.giechel?et(f*30)*.08*b.giechel:0,b.bord){b.bordT+=O;let X=Le(b.bordT/.35,0,1)*Le((b.d+.4)/1.1,0,1);b.bord.visible=X>.02,b.bord.scale.setScalar(Math.max(.01,X*(c.hx<7?b.sleutel?1.12:1.3:1.12)*(1+(b.licht?.07+.05*et(f*6):0))*(b.groot?1.2:1))),b.bord.position.set(0,1.55*b.G*b.maatT+(c.hx<7?.95:.82)+et(b.t*2.2)*.05,.1),b.bord.rotation.z=et(b.t*2.1)*.035}});for(let b=st.length-1;b>=0;b--){let N=st[b];N.u+=O/N.duur;let B=N.d.g.position,Z=Math.min(1,N.u);N.m.position.set(Pe(N.x,B.x,Z),Pe(N.y,.8,Z)+et(Z*te)*1.5,Pe(N.z,B.z,Z)),N.m.scale.setScalar(1+.3*et(f*40)),Z>=1&&(g.remove(N.m),st.splice(b,1),N.d.dood||(N.d.wip=1,N.d.duw=.5,ce(B.x,1,B.z,N.s===0?["#5ac8ff","#bfeaff","#ffffff"]:N.s===1?["#ff8ac8","#ffd0e8","#ffe27a"]:N.s===2?["#e8fff4","#9af0d8","#ffffff"]:["#ffdc4a","#fff6c0","#c48aff"],15,2.4)),N.klap&&N.klap())}for(let b=_t.length-1;b>=0;b--){let N=_t[b];N.t+=O,N.t>.7&&(N.d+=O*6.5);let B=T(Math.min(N.d,u)),Z=Le((N.t-.7)*3,0,1),nt=Math.abs(et(N.t*7));N.g.position.set(Pe(N.x,B[0],Z),.15+nt*.55+(N.t<.7?et(N.t/.7*te)*1.3:0),Pe(N.z,B[1],Z)),N.g.rotation.z=et(N.t*7)*.12;let K=N.t<.35?N.t/.35:N.d>u-1.2?Le((u-N.d+.3)/1.4,0,1):1;N.g.scale.setScalar(Math.max(.01,K)),N.d>=u&&(ce(B[0],1,B[1],["#ffe27a","#ffffff","#7cff9a"],14,2),R(N.g),_t.splice(b,1))}for(let b=0;b<se;b++){let N=Ot[b];N.l>0?(N.l-=O,N.vy-=12*O,N.x+=N.vx*O,N.y+=N.vy*O,N.z+=N.vz*O,N.y<.08&&(N.y=.08,N.vy*=-.4),ve[b*3]=N.x,ve[b*3+1]=N.y,ve[b*3+2]=N.z):ve[b*3+1]=-99}Ft.attributes.position.needsUpdate=!0,Ft.attributes.color.needsUpdate=!0},teken(){s.render(g,r)}},Ut=(O,b,N)=>{let B=(b-O)%ze;return B>te&&(B-=ze),B<-te&&(B+=ze),O+B*Math.min(1,N)};return Ht.kleed=O=>Lc(A,n,i,O),Ht}window.LS=window.LS||{};window.LS.Drie={maak:tx,maakArena:nx,maakWacht:ox,oud:!1};})();
