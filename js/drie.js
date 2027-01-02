/* three.js, (c) three.js authors, MIT: https://threejs.org/license */
(()=>{var ox=Object.defineProperty;var lx=(s,t)=>{for(var e in t)ox(s,e,{get:t[e],enumerable:!0})};var Rs={};lx(Rs,{ACESFilmicToneMapping:()=>Hu,AddEquation:()=>er,AddOperation:()=>Od,AdditiveAnimationBlendMode:()=>tf,AdditiveBlending:()=>Uu,AgXToneMapping:()=>Xu,AlphaFormat:()=>$u,AlwaysCompare:()=>sf,AlwaysDepth:()=>No,AlwaysStencilFunc:()=>Zd,AmbientLight:()=>Al,AnimationAction:()=>Fl,AnimationClip:()=>js,AnimationLoader:()=>Yh,AnimationMixer:()=>au,AnimationObjectGroup:()=>ru,AnimationUtils:()=>qh,ArcCurve:()=>tl,ArrayCamera:()=>Ll,ArrowHelper:()=>Eu,AttachedBindMode:()=>Eh,Audio:()=>Nl,AudioAnalyser:()=>su,AudioContext:()=>Ka,AudioListener:()=>nu,AudioLoader:()=>tu,AxesHelper:()=>Ru,BackSide:()=>Tn,BasicDepthPacking:()=>qd,BasicShadowMap:()=>e0,BatchedMesh:()=>Zo,BezierInterpolant:()=>Sl,Bone:()=>Ia,BooleanKeyframeTrack:()=>rs,Box2:()=>zl,Box3:()=>In,Box3Helper:()=>Tu,BoxGeometry:()=>Xs,BoxHelper:()=>wu,BufferAttribute:()=>Re,BufferGeometry:()=>_e,BufferGeometryLoader:()=>Pl,ByteType:()=>Zu,Cache:()=>Bi,Camera:()=>zr,CameraHelper:()=>bu,CanvasTexture:()=>xi,CapsuleGeometry:()=>Rr,CatmullRomCurve3:()=>Wi,CineonToneMapping:()=>Vu,CircleGeometry:()=>Ko,ClampToEdgeWrapping:()=>ti,Clock:()=>uu,Color:()=>Nt,ColorKeyframeTrack:()=>qa,ColorManagement:()=>Ve,Compatibility:()=>B0,CompressedArrayTexture:()=>Vh,CompressedCubeTexture:()=>Hh,CompressedTexture:()=>Er,CompressedTextureLoader:()=>Zh,ConeGeometry:()=>Ys,ConstantAlphaFactor:()=>Ud,ConstantColorFactor:()=>Dd,Controls:()=>Iu,CubeCamera:()=>Gr,CubeDepthTexture:()=>La,CubeReflectionMapping:()=>Ei,CubeRefractionMapping:()=>os,CubeTexture:()=>Ws,CubeTextureLoader:()=>Jh,CubicBezierCurve:()=>Na,CubicBezierCurve3:()=>el,CubicInterpolant:()=>yl,CullFaceBack:()=>Nu,CullFaceFront:()=>xd,CullFaceFrontBack:()=>t0,CullFaceNone:()=>gd,Curve:()=>ci,CurvePath:()=>il,CustomBlending:()=>vd,CustomToneMapping:()=>Wu,CylinderGeometry:()=>qs,Cylindrical:()=>du,Data3DTexture:()=>Mr,DataArrayTexture:()=>yr,DataTexture:()=>Pn,DataTextureLoader:()=>jh,DataUtils:()=>Pu,DecrementStencilOp:()=>x0,DecrementWrapStencilOp:()=>v0,DefaultLoadingManager:()=>lp,DepthFormat:()=>Gi,DepthStencilFormat:()=>Ji,DepthTexture:()=>ss,DetachedBindMode:()=>Bd,DirectionalLight:()=>Yi,DirectionalLightHelper:()=>Su,DiscreteInterpolant:()=>Ml,DodecahedronGeometry:()=>$o,DoubleSide:()=>An,DstAlphaFactor:()=>Rd,DstColorFactor:()=>Id,DynamicCopyUsage:()=>D0,DynamicDrawUsage:()=>rf,DynamicReadUsage:()=>I0,EdgesGeometry:()=>Qo,EllipseCurve:()=>Cr,EqualCompare:()=>Kd,EqualDepth:()=>Fo,EqualStencilFunc:()=>b0,EquirectangularReflectionMapping:()=>Hr,EquirectangularRefractionMapping:()=>Wr,Euler:()=>ei,EventDispatcher:()=>li,ExternalTexture:()=>Da,ExtrudeGeometry:()=>ws,FileLoader:()=>Ai,Float16BufferAttribute:()=>zh,Float32BufferAttribute:()=>te,FloatType:()=>Ln,Fog:()=>Ho,FogExp2:()=>Vo,FramebufferTexture:()=>kh,FrontSide:()=>Zi,Frustum:()=>ns,FrustumArray:()=>Pa,GLBufferAttribute:()=>hu,GLSL1:()=>U0,GLSL3:()=>af,GreaterCompare:()=>$d,GreaterDepth:()=>Oo,GreaterEqualCompare:()=>nf,GreaterEqualDepth:()=>zo,GreaterEqualStencilFunc:()=>E0,GreaterStencilFunc:()=>T0,GridHelper:()=>yu,Group:()=>nn,HTMLTexture:()=>Wh,HalfFloatType:()=>Ri,HemisphereLight:()=>qi,HemisphereLightHelper:()=>vu,IcosahedronGeometry:()=>Pr,ImageBitmapLoader:()=>Qh,ImageLoader:()=>Ks,ImageUtils:()=>ko,IncrementStencilOp:()=>g0,IncrementWrapStencilOp:()=>_0,InstancedBufferAttribute:()=>mi,InstancedBufferGeometry:()=>Br,InstancedInterleavedBuffer:()=>Il,InstancedMesh:()=>Yo,Int16BufferAttribute:()=>Uh,Int32BufferAttribute:()=>Fh,Int8BufferAttribute:()=>Lh,IntType:()=>Gl,InterleavedBuffer:()=>Vs,InterleavedBufferAttribute:()=>Ms,Interpolant:()=>As,InterpolateBezier:()=>Rh,InterpolateDiscrete:()=>ba,InterpolateLinear:()=>Go,InterpolateSmooth:()=>Ro,InterpolationSamplingMode:()=>O0,InterpolationSamplingType:()=>z0,InvertStencilOp:()=>y0,KeepStencilOp:()=>Co,KeyframeTrack:()=>ni,LOD:()=>Wo,LatheGeometry:()=>ol,Layers:()=>Sr,LessCompare:()=>jd,LessDepth:()=>Uo,LessEqualCompare:()=>ef,LessEqualDepth:()=>_r,LessEqualStencilFunc:()=>w0,LessStencilFunc:()=>S0,Light:()=>Xi,LightProbe:()=>Rl,LightShadow:()=>Fr,Line:()=>Vi,Line3:()=>mu,LineBasicMaterial:()=>Bn,LineCurve:()=>Ua,LineCurve3:()=>nl,LineDashedMaterial:()=>vl,LineLoop:()=>Jo,LineSegments:()=>gi,LinearFilter:()=>We,LinearInterpolant:()=>Xa,LinearMipMapLinearFilter:()=>a0,LinearMipMapNearestFilter:()=>r0,LinearMipmapLinearFilter:()=>ls,LinearMipmapNearestFilter:()=>Yu,LinearSRGBColorSpace:()=>Ta,LinearToneMapping:()=>Gu,LinearTransfer:()=>Aa,Loader:()=>kn,LoaderUtils:()=>ja,LoadingManager:()=>Za,LoopOnce:()=>Gd,LoopPingPong:()=>Vd,LoopRepeat:()=>kd,MOUSE:()=>$m,Material:()=>wn,MaterialBlending:()=>n0,MaterialLoader:()=>Cl,MathUtils:()=>sp,Matrix2:()=>pu,Matrix3:()=>Ce,Matrix4:()=>Ae,MaxEquation:()=>bd,Mesh:()=>Ie,MeshBasicMaterial:()=>Nn,MeshDepthMaterial:()=>Ha,MeshDistanceMaterial:()=>Wa,MeshLambertMaterial:()=>xl,MeshMatcapMaterial:()=>_l,MeshNormalMaterial:()=>gl,MeshPhongMaterial:()=>ml,MeshPhysicalMaterial:()=>pl,MeshStandardMaterial:()=>Va,MeshToonMaterial:()=>Dr,MinEquation:()=>Sd,MirroredRepeatWrapping:()=>Sa,MixOperation:()=>zd,MultiplyBlending:()=>zu,MultiplyOperation:()=>$a,NearestFilter:()=>en,NearestMipMapLinearFilter:()=>s0,NearestMipMapNearestFilter:()=>i0,NearestMipmapLinearFilter:()=>Bl,NearestMipmapNearestFilter:()=>Qa,NeutralToneMapping:()=>qu,NeverCompare:()=>Jd,NeverDepth:()=>Do,NeverStencilFunc:()=>M0,NoBlending:()=>tr,NoColorSpace:()=>hs,NoNormalPacking:()=>u0,NoToneMapping:()=>_i,NormalAnimationBlendMode:()=>Sc,NormalBlending:()=>Vr,NormalGAPacking:()=>d0,NormalRGPacking:()=>f0,NotEqualCompare:()=>Qd,NotEqualDepth:()=>Bo,NotEqualStencilFunc:()=>A0,NumberKeyframeTrack:()=>Nr,Object3D:()=>Qe,ObjectLoader:()=>$h,ObjectSpaceNormalMap:()=>Yd,OctahedronGeometry:()=>Ga,OneFactor:()=>Td,OneMinusConstantAlphaFactor:()=>Fd,OneMinusConstantColorFactor:()=>Nd,OneMinusDstAlphaFactor:()=>Cd,OneMinusDstColorFactor:()=>Pd,OneMinusSrcAlphaFactor:()=>Bu,OneMinusSrcColorFactor:()=>Ed,OrthographicCamera:()=>Or,PCFShadowMap:()=>Qs,PCFSoftShadowMap:()=>_d,PMREMGenerator:()=>Ec,Path:()=>Zs,PerspectiveCamera:()=>ln,Plane:()=>bi,PlaneGeometry:()=>yn,PlaneHelper:()=>Au,PointLight:()=>Tl,PointLightHelper:()=>_u,Points:()=>Hi,PointsMaterial:()=>is,PolarGridHelper:()=>Mu,PolyhedronGeometry:()=>bs,PositionalAudio:()=>iu,PropertyBinding:()=>$e,PropertyMixer:()=>Ul,QuadraticBezierCurve:()=>Fa,QuadraticBezierCurve3:()=>za,Quaternion:()=>vn,QuaternionKeyframeTrack:()=>Ur,QuaternionLinearInterpolant:()=>bl,R11_EAC_Format:()=>Ql,RED_GREEN_RGTC2_Format:()=>ao,RED_RGTC1_Format:()=>vc,REVISION:()=>md,RG11_EAC_Format:()=>ro,RGBADepthPacking:()=>l0,RGBAFormat:()=>Dn,RGBAIntegerFormat:()=>Xl,RGBA_ASTC_10x10_Format:()=>dc,RGBA_ASTC_10x5_Format:()=>hc,RGBA_ASTC_10x6_Format:()=>uc,RGBA_ASTC_10x8_Format:()=>fc,RGBA_ASTC_12x10_Format:()=>pc,RGBA_ASTC_12x12_Format:()=>mc,RGBA_ASTC_4x4_Format:()=>nc,RGBA_ASTC_5x4_Format:()=>ic,RGBA_ASTC_5x5_Format:()=>sc,RGBA_ASTC_6x5_Format:()=>rc,RGBA_ASTC_6x6_Format:()=>ac,RGBA_ASTC_8x5_Format:()=>oc,RGBA_ASTC_8x6_Format:()=>lc,RGBA_ASTC_8x8_Format:()=>cc,RGBA_BPTC_Format:()=>gc,RGBA_ETC2_EAC_Format:()=>$l,RGBA_PVRTC_2BPPV1_Format:()=>Jl,RGBA_PVRTC_4BPPV1_Format:()=>Zl,RGBA_S3TC_DXT1_Format:()=>no,RGBA_S3TC_DXT3_Format:()=>io,RGBA_S3TC_DXT5_Format:()=>so,RGBDepthPacking:()=>c0,RGBFormat:()=>Qu,RGBIntegerFormat:()=>o0,RGB_BPTC_SIGNED_Format:()=>xc,RGB_BPTC_UNSIGNED_Format:()=>_c,RGB_ETC1_Format:()=>jl,RGB_ETC2_Format:()=>Kl,RGB_PVRTC_2BPPV1_Format:()=>Yl,RGB_PVRTC_4BPPV1_Format:()=>ql,RGB_S3TC_DXT1_Format:()=>eo,RGDepthPacking:()=>h0,RGFormat:()=>Es,RGIntegerFormat:()=>Wl,RawShaderMaterial:()=>ka,Ray:()=>Ss,Raycaster:()=>$s,RectAreaLight:()=>El,RedFormat:()=>Hl,RedIntegerFormat:()=>to,ReinhardToneMapping:()=>ku,RenderObjectRefreshType:()=>G0,RenderTarget:()=>Ca,RenderTarget3D:()=>ou,RepeatWrapping:()=>Ma,ReplaceStencilOp:()=>m0,ReverseSubtractEquation:()=>Md,RingGeometry:()=>ll,SIGNED_R11_EAC_Format:()=>tc,SIGNED_RED_GREEN_RGTC2_Format:()=>Mc,SIGNED_RED_RGTC1_Format:()=>yc,SIGNED_RG11_EAC_Format:()=>ec,SRGBColorSpace:()=>hn,SRGBTransfer:()=>Ke,Scene:()=>ki,ShaderChunk:()=>Oe,ShaderLib:()=>ji,ShaderMaterial:()=>Mn,ShadowMaterial:()=>dl,Shape:()=>Ti,ShapeGeometry:()=>cl,ShapePath:()=>Cu,ShapeUtils:()=>wi,ShortType:()=>Ju,Skeleton:()=>qo,SkeletonHelper:()=>xu,SkinnedMesh:()=>Xo,Source:()=>Ch,Sphere:()=>bn,SphereGeometry:()=>Js,Spherical:()=>fu,SphericalHarmonics3:()=>Ja,SplineCurve:()=>Oa,SpotLight:()=>wl,SpotLightHelper:()=>gu,Sprite:()=>Ar,SpriteMaterial:()=>Hs,SrcAlphaFactor:()=>Ou,SrcAlphaSaturateFactor:()=>Ld,SrcColorFactor:()=>Ad,StaticCopyUsage:()=>L0,StaticDrawUsage:()=>bc,StaticReadUsage:()=>C0,StereoCamera:()=>eu,StreamCopyUsage:()=>N0,StreamDrawUsage:()=>R0,StreamReadUsage:()=>P0,StringKeyframeTrack:()=>as,SubtractEquation:()=>yd,SubtractiveBlending:()=>Fu,TOUCH:()=>Qm,TangentSpaceNormalMap:()=>cs,TetrahedronGeometry:()=>hl,Texture:()=>gn,TextureLoader:()=>Kh,TextureSource:()=>pi,TextureUtils:()=>Lu,Timer:()=>Dl,TimestampQuery:()=>F0,TorusGeometry:()=>Lr,TorusKnotGeometry:()=>ul,Triangle:()=>ks,TriangleFanDrawMode:()=>Xd,TriangleStripDrawMode:()=>Wd,TrianglesDrawMode:()=>Hd,TubeGeometry:()=>Ts,UVMapping:()=>Ol,Uint16BufferAttribute:()=>wr,Uint32BufferAttribute:()=>Tr,Uint8BufferAttribute:()=>Dh,Uint8ClampedBufferAttribute:()=>Nh,Uniform:()=>lu,UniformsGroup:()=>cu,UniformsLib:()=>oe,UniformsUtils:()=>op,UnsignedByteType:()=>ii,UnsignedInt101111Type:()=>Ku,UnsignedInt248Type:()=>nr,UnsignedInt5999Type:()=>ju,UnsignedIntType:()=>vi,UnsignedShort4444Type:()=>kl,UnsignedShort5551Type:()=>Vl,UnsignedShortType:()=>Xr,VSMShadowMap:()=>kr,Vector2:()=>Tt,Vector3:()=>P,Vector4:()=>Xe,VectorKeyframeTrack:()=>Ya,VideoFrameTexture:()=>Gh,VideoTexture:()=>jo,WebGL3DRenderTarget:()=>Ph,WebGLArrayRenderTarget:()=>Ih,WebGLCoordinateSystem:()=>oi,WebGLCubeRenderTarget:()=>lo,WebGLRenderTarget:()=>Zn,WebGLRenderer:()=>Rc,WebGLUtils:()=>Ug,WebGPUCoordinateSystem:()=>Bs,WebXRController:()=>br,WireframeGeometry:()=>fl,WrapAroundEnding:()=>wa,ZeroCurvatureEnding:()=>zs,ZeroFactor:()=>wd,ZeroSlopeEnding:()=>Os,ZeroStencilOp:()=>p0,createCanvasElement:()=>tp,error:()=>pe,getConsoleFunction:()=>W0,log:()=>Ra,setConsoleFunction:()=>H0,warn:()=>ie,warnOnce:()=>Gn});var md="188",$m={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Qm={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gd=0,Nu=1,xd=2,t0=3,e0=0,Qs=1,_d=2,kr=3,Zi=0,Tn=1,An=2,tr=0,Vr=1,Uu=2,Fu=3,zu=4,vd=5,n0=6,er=100,yd=101,Md=102,Sd=103,bd=104,wd=200,Td=201,Ad=202,Ed=203,Ou=204,Bu=205,Rd=206,Cd=207,Id=208,Pd=209,Ld=210,Dd=211,Nd=212,Ud=213,Fd=214,Do=0,No=1,Uo=2,_r=3,Fo=4,zo=5,Oo=6,Bo=7,$a=0,zd=1,Od=2,_i=0,Gu=1,ku=2,Vu=3,Hu=4,Wu=5,Xu=6,qu=7,Eh="attached",Bd="detached",Ol=300,Ei=301,os=302,Hr=303,Wr=304,Ma=1e3,ti=1001,Sa=1002,en=1003,Qa=1004,i0=1004,Bl=1005,s0=1005,We=1006,Yu=1007,r0=1007,ls=1008,a0=1008,ii=1009,Zu=1010,Ju=1011,Xr=1012,Gl=1013,vi=1014,Ln=1015,Ri=1016,kl=1017,Vl=1018,nr=1020,ju=35902,Ku=35899,$u=1021,Qu=1022,Dn=1023,Gi=1026,Ji=1027,Hl=1028,to=1029,Es=1030,Wl=1031,o0=1032,Xl=1033,eo=33776,no=33777,io=33778,so=33779,ql=35840,Yl=35841,Zl=35842,Jl=35843,jl=36196,Kl=37492,$l=37496,Ql=37488,tc=37489,ro=37490,ec=37491,nc=37808,ic=37809,sc=37810,rc=37811,ac=37812,oc=37813,lc=37814,cc=37815,hc=37816,uc=37817,fc=37818,dc=37819,pc=37820,mc=37821,gc=36492,xc=36494,_c=36495,vc=36283,yc=36284,ao=36285,Mc=36286,Gd=2200,kd=2201,Vd=2202,ba=2300,Go=2301,Ro=2302,Rh=2303,zs=2400,Os=2401,wa=2402,Sc=2500,tf=2501,Hd=0,Wd=1,Xd=2,qd=3200,l0=3201,c0=3202,h0=3203,cs=0,Yd=1,hs="",hn="srgb",Ta="srgb-linear",Aa="linear",Ke="srgb",u0="",f0="rg",d0="ga",p0=0,Co=7680,m0=7681,g0=7682,x0=7683,_0=34055,v0=34056,y0=5386,M0=512,S0=513,b0=514,w0=515,T0=516,A0=517,E0=518,Zd=519,Jd=512,jd=513,Kd=514,ef=515,$d=516,Qd=517,nf=518,sf=519,bc=35044,rf=35048,R0=35040,C0=35045,I0=35049,P0=35041,L0=35046,D0=35050,N0=35042,U0="100",af="300 es",oi=2e3,Bs=2001,F0={COMPUTE:"compute",RENDER:"render"},z0={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},O0={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},B0={TEXTURE_COMPARE:"depthTextureCompare"},G0={NONE:0,SHARED:1,FULL:2};function cx(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Dp(s,t){let e=s.length;for(s.push(t);e>0;){let n=e-1>>1;if(s[n]<=t)break;s[e]=s[n],e=n}s[e]=t}function Np(s){let t=s[0],e=s.pop(),n=s.length;if(n===0)return t;let i=0,r;for(;(r=2*i+1)<n&&(r+1<n&&s[r+1]<s[r]&&r++,!(s[r]>=e));)s[i]=s[r],i=r;return s[i]=e,t}var k0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(k0.Float16Array=Float16Array);function _a(s,t){return new k0[s](t)}function V0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ea(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function tp(){let s=Ea("canvas");return s.style.display="block",s}var Up={},Gs=null;function H0(s){Gs=s}function W0(){return Gs}function Ra(...s){let t="THREE."+s.shift();Gs?Gs("log",t,...s):console.log(t,...s)}function X0(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ie(...s){s=X0(s);let t="THREE."+s.shift();if(Gs)Gs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function pe(...s){s=X0(s);let t="THREE."+s.shift();if(Gs)Gs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Gn(...s){let t=s.join(" ");t in Up||(Up[t]=!0,ie(...s))}function q0(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Y0={[Do]:Do,[Uo]:Oo,[Fo]:Fo,[_r]:zo,[No]:No,[Oo]:Uo,[Bo]:Bo,[zo]:_r},li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fp=1234567,xr=Math.PI/180,vr=180/Math.PI;function Ci(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xn[s&255]+Xn[s>>8&255]+Xn[s>>16&255]+Xn[s>>24&255]+"-"+Xn[t&255]+Xn[t>>8&255]+"-"+Xn[t>>16&15|64]+Xn[t>>24&255]+"-"+Xn[e&63|128]+Xn[e>>8&255]+"-"+Xn[e>>16&255]+Xn[e>>24&255]+Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]).toLowerCase()}function Te(s,t,e){return Math.max(t,Math.min(e,s))}function ep(s,t){return(s%t+t)%t}function hx(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function ux(s,t,e){return s!==t?(e-s)/(t-s):0}function Io(s,t,e){return(1-e)*s+e*t}function fx(s,t,e,n){return Io(s,t,1-Math.exp(-e*n))}function dx(s,t=1){return t-Math.abs(ep(s,t*2)-t)}function px(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function mx(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function gx(s,t){return s+Math.floor(Math.random()*(t-s+1))}function xx(s,t){return s+Math.random()*(t-s)}function _x(s){return s*(.5-Math.random())}function vx(s){s!==void 0&&(Fp=s);let t=Fp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yx(s){return s*xr}function Mx(s){return s*vr}function Sx(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function bx(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function wc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function wx(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),p=r((n-t)/2),d=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*d,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*d,o*c);break;case"ZYZ":s.set(l*d,l*p,o*h,o*c);break;default:ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function of(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function np(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=of(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function ip(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=of(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var sp={DEG2RAD:xr,RAD2DEG:vr,generateUUID:Ci,clamp:Te,euclideanModulo:ep,mapLinear:hx,inverseLerp:ux,lerp:Io,damp:fx,pingpong:dx,smoothstep:px,smootherstep:mx,randInt:gx,randFloat:xx,randFloatSpread:_x,seededRandom:vx,degToRad:yx,radToDeg:Mx,isPowerOfTwo:Sx,ceilPowerOfTwo:bx,floorPowerOfTwo:wc,setQuaternionFromProperEuler:wx,normalize:ip,denormalize:np},up=class up{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};up.prototype.isVector2=!0;var Tt=up,vn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],p=r[a+1],d=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==p||h!==d){let m=l*f+c*p+h*d+u*x;m<0&&(f=-f,p=-p,d=-d,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);g=Math.sin(g*v)/S,o=Math.sin(o*v)/S,l=l*g+f*o,c=c*g+p*o,h=h*g+d*o,u=u*g+x*o}else{l=l*g+f*o,c=c*g+p*o,h=h*g+d*o,u=u*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],p=r[a+2],d=r[a+3];return t[e]=o*d+h*u+l*p-c*f,t[e+1]=l*d+h*f+c*u-o*p,t[e+2]=c*d+h*p+o*f-l*u,t[e+3]=h*d-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),p=l(i/2),d=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fp=class fp{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vf.copy(this).projectOnVector(t),this.sub(vf)}reflect(t){return this.sub(vf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fp.prototype.isVector3=!0;var P=fp,vf=new P,zp=new vn,dp=class dp{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],x=i[0],m=i[3],g=i[6],v=i[1],S=i[4],y=i[7],R=i[2],w=i[5],_=i[8];return r[0]=a*x+o*v+l*R,r[3]=a*m+o*S+l*w,r[6]=a*g+o*y+l*_,r[1]=c*x+h*v+u*R,r[4]=c*m+h*S+u*w,r[7]=c*g+h*y+u*_,r[2]=f*x+p*v+d*R,r[5]=f*m+p*S+d*w,r[8]=f*g+p*y+d*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,d=e*u+n*f+i*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yf.makeScale(t,e)),this}rotate(t){return Gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yf.makeRotation(-t)),this}translate(t,e){return Gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};dp.prototype.isMatrix3=!0;var Ce=dp,yf=new Ce,Op=new Ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bp=new Ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tx(){let s={enabled:!0,workingColorSpace:Ta,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ke&&(i.r=ys(i.r),i.g=ys(i.g),i.b=ys(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ke&&(i.r=ya(i.r),i.g=ya(i.g),i.b=ya(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hs?Aa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ta]:{primaries:t,whitePoint:n,transfer:Aa,toXYZ:Op,fromXYZ:Bp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:n,transfer:Ke,toXYZ:Op,fromXYZ:Bp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),s}var Ve=Tx();function ys(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ya(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var $r,ko=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$r===void 0&&($r=Ea("canvas")),$r.width=t.width,$r.height=t.height;let i=$r.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=$r}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ea("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ys(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ys(e[n]/255)*255):e[n]=ys(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ax=0,pi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=Ci(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Mf(i[a].image)):r.push(Mf(i[a]))}else r=Mf(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Mf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ko.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var Ch=class extends pi{constructor(t=null){Gn('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(t),this.isSource=!0}},Ex=0,Sf=new P,gn=class s extends li{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ti,i=ti,r=We,a=ls,o=Dn,l=ii,c=s.DEFAULT_ANISOTROPY,h=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=Ci(),this.name="",this.source=new pi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sf).x}get height(){return this.source.getSize(Sf).y}get depth(){return this.source.getSize(Sf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ol)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ma:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case Sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ma:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case Sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Ol;gn.DEFAULT_ANISOTROPY=1;var pp=class pp{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Te(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(p+1)/2,R=(g+1)/2,w=(h+f)/4,_=(u+x)/4,b=(d+m)/4;return S>y&&S>R?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=w/n,r=_/n):y>R?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=w/i,r=b/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=_/r,i=b/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-d)*(m-d)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-d)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this.w=Te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this.w=Te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pp.prototype.isVector4=!0;var Xe=pp,Ca=class extends li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new gn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new pi(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends Ca{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},yr=class extends gn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ih=class extends Zn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new yr(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Mr=class extends gn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Ph=class extends Zn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Mr(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Du=class Du{constructor(t,e,n,i,r,a,o,l,c,h,u,f,p,d,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,p,d,x,m)}set(t,e,n,i,r,a,o,l,c,h,u,f,p,d,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=p,g[7]=d,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Du().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Qr.setFromMatrixColumn(t,0).length(),r=1/Qr.setFromMatrixColumn(t,1).length(),a=1/Qr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,d=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+d*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=d+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,d=c*h,x=c*u;e[0]=f+x*o,e[4]=d*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-d,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,d=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=d+p*o,e[1]=p+d*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*u,d=o*h,x=o*u;e[0]=l*h,e[4]=d*c-p,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=p*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,d=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=d*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+d,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,p=a*c,d=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=p*u-d,e[2]=d*u-p,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rx,t,Cx)}lookAt(t,e,n){let i=this.elements;return fi.subVectors(t,e),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Ls.crossVectors(n,fi),Ls.lengthSq()===0&&(Math.abs(n.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Ls.crossVectors(n,fi)),Ls.normalize(),Dc.crossVectors(fi,Ls),i[0]=Ls.x,i[4]=Dc.x,i[8]=fi.x,i[1]=Ls.y,i[5]=Dc.y,i[9]=fi.y,i[2]=Ls.z,i[6]=Dc.z,i[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],x=n[6],m=n[10],g=n[14],v=n[3],S=n[7],y=n[11],R=n[15],w=i[0],_=i[4],b=i[8],L=i[12],C=i[1],O=i[5],X=i[9],W=i[13],tt=i[2],nt=i[6],dt=i[10],it=i[14],vt=i[3],ut=i[7],yt=i[11],Ut=i[15];return r[0]=a*w+o*C+l*tt+c*vt,r[4]=a*_+o*O+l*nt+c*ut,r[8]=a*b+o*X+l*dt+c*yt,r[12]=a*L+o*W+l*it+c*Ut,r[1]=h*w+u*C+f*tt+p*vt,r[5]=h*_+u*O+f*nt+p*ut,r[9]=h*b+u*X+f*dt+p*yt,r[13]=h*L+u*W+f*it+p*Ut,r[2]=d*w+x*C+m*tt+g*vt,r[6]=d*_+x*O+m*nt+g*ut,r[10]=d*b+x*X+m*dt+g*yt,r[14]=d*L+x*W+m*it+g*Ut,r[3]=v*w+S*C+y*tt+R*vt,r[7]=v*_+S*O+y*nt+R*ut,r[11]=v*b+S*X+y*dt+R*yt,r[15]=v*L+S*W+y*it+R*Ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],d=t[3],x=t[7],m=t[11],g=t[15],v=l*p-c*f,S=o*p-c*u,y=o*f-l*u,R=a*p-c*h,w=a*f-l*h,_=a*u-o*h;return e*(x*v-m*S+g*y)-n*(d*v-m*R+g*w)+i*(d*S-x*R+g*_)-r*(d*y-x*w+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],d=t[12],x=t[13],m=t[14],g=t[15],v=e*o-n*a,S=e*l-i*a,y=e*c-r*a,R=n*l-i*o,w=n*c-r*o,_=i*c-r*l,b=h*x-u*d,L=h*m-f*d,C=h*g-p*d,O=u*m-f*x,X=u*g-p*x,W=f*g-p*m,tt=v*W-S*X+y*O+R*C-w*L+_*b;if(tt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let nt=1/tt;return t[0]=(o*W-l*X+c*O)*nt,t[1]=(i*X-n*W-r*O)*nt,t[2]=(x*_-m*w+g*R)*nt,t[3]=(f*w-u*_-p*R)*nt,t[4]=(l*C-a*W-c*L)*nt,t[5]=(e*W-i*C+r*L)*nt,t[6]=(m*y-d*_-g*S)*nt,t[7]=(h*_-f*y+p*S)*nt,t[8]=(a*X-o*C+c*b)*nt,t[9]=(n*C-e*X-r*b)*nt,t[10]=(d*w-x*y+g*v)*nt,t[11]=(u*y-h*w-p*v)*nt,t[12]=(o*L-a*O-l*b)*nt,t[13]=(e*O-n*L+i*b)*nt,t[14]=(x*S-d*R-m*v)*nt,t[15]=(h*R-u*S+f*v)*nt,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,d=r*u,x=a*h,m=a*u,g=o*u,v=l*c,S=l*h,y=l*u,R=n.x,w=n.y,_=n.z;return i[0]=(1-(x+g))*R,i[1]=(p+y)*R,i[2]=(d-S)*R,i[3]=0,i[4]=(p-y)*w,i[5]=(1-(f+g))*w,i[6]=(m+v)*w,i[7]=0,i[8]=(d+S)*_,i[9]=(m-v)*_,i[10]=(1-(f+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Qr.set(i[0],i[1],i[2]).length(),o=Qr.set(i[4],i[5],i[6]).length(),l=Qr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Ni.copy(this);let c=1/a,h=1/o,u=1/l;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=h,Ni.elements[5]*=h,Ni.elements[6]*=h,Ni.elements[8]*=u,Ni.elements[9]*=u,Ni.elements[10]*=u,e.setFromRotationMatrix(Ni),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=oi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),p=(n+i)/(n-i),d,x;if(l)d=r/(a-r),x=a*r/(a-r);else if(o===oi)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Bs)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=oi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),p=-(n+i)/(n-i),d,x;if(l)d=1/(a-r),x=a/(a-r);else if(o===oi)d=-2/(a-r),x=-(a+r)/(a-r);else if(o===Bs)d=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Du.prototype.isMatrix4=!0;var Ae=Du,Qr=new P,Ni=new Ae,Rx=new P(0,0,0),Cx=new P(1,1,1),Ls=new P,Dc=new P,fi=new P,Gp=new Ae,kp=new vn,ei=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kp.setFromEuler(this),this.setFromQuaternion(kp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ix=0,Vp=new P,ta=new vn,ds=new Ae,Nc=new P,mo=new P,Px=new P,Lx=new vn,Hp=new P(1,0,0),Wp=new P(0,1,0),Xp=new P(0,0,1),qp={type:"added"},Dx={type:"removed"},ea={type:"childadded",child:null},bf={type:"childremoved",child:null},wf=!0,Tf=!0,Qe=class s extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new ei,n=new vn,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Ce}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=wf,this.matrixWorldAutoUpdate=Tf,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ta.setFromAxisAngle(t,e),this.quaternion.multiply(ta),this}rotateOnWorldAxis(t,e){return ta.setFromAxisAngle(t,e),this.quaternion.premultiply(ta),this}rotateX(t){return this.rotateOnAxis(Hp,t)}rotateY(t){return this.rotateOnAxis(Wp,t)}rotateZ(t){return this.rotateOnAxis(Xp,t)}translateOnAxis(t,e){return Vp.copy(t).applyQuaternion(this.quaternion),this.position.add(Vp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hp,t)}translateY(t){return this.translateOnAxis(Wp,t)}translateZ(t){return this.translateOnAxis(Xp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nc.copy(t):Nc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(mo,Nc,this.up):ds.lookAt(Nc,mo,this.up),this.quaternion.setFromRotationMatrix(ds),i&&(ds.extractRotation(i.matrixWorld),ta.setFromRotationMatrix(ds),this.quaternion.premultiply(ta.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qp),ea.child=t,this.dispatchEvent(ea),ea.child=null):pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dx),bf.child=t,this.dispatchEvent(bf),bf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(ds),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qp),ea.child=t,this.dispatchEvent(ea),ea.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,t,Px),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,Lx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tf=t}};Qe.DEFAULT_UP=new P(0,1,0);var nn=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nx={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nx)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Z0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},ar={h:0,s:0,l:0};function Af(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ve.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ve.workingColorSpace){if(t=ep(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Af(a,r,t+1/3),this.g=Af(a,r,t),this.b=Af(a,r,t-1/3)}return Ve.colorSpaceToWorking(this,i),this}setStyle(t,e=hn){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let n=Z0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}copyLinearToSRGB(t){return this.r=ya(t.r),this.g=ya(t.g),this.b=ya(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return Ve.workingToColorSpace(qn.copy(this),t),Math.round(Te(qn.r*255,0,255))*65536+Math.round(Te(qn.g*255,0,255))*256+Math.round(Te(qn.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ve.workingColorSpace){Ve.workingToColorSpace(qn.copy(this),e);let n=qn.r,i=qn.g,r=qn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ve.workingColorSpace){return Ve.workingToColorSpace(qn.copy(this),e),t.r=qn.r,t.g=qn.g,t.b=qn.b,t}getStyle(t=hn){Ve.workingToColorSpace(qn.copy(this),t);let e=qn.r,n=qn.g,i=qn.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(ar),Ui.s===0&&(Ui.h=ar.h),ar.s===0&&(ar.h=Ui.h);let n=Io(Ui.h,ar.h,e),i=Io(Ui.s,ar.s,e),r=Io(Ui.l,ar.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qn=new Nt;Nt.NAMES=Z0;var Vo=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ho=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Nt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ki=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fi=new P,ps=new P,Ef=new P,ms=new P,na=new P,ia=new P,Yp=new P,Rf=new P,Cf=new P,If=new P,Pf=new Xe,Lf=new Xe,Df=new Xe,ks=class s{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Fi.subVectors(t,e),i.cross(Fi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Fi.subVectors(i,e),ps.subVectors(n,e),Ef.subVectors(t,e);let a=Fi.dot(Fi),o=Fi.dot(ps),l=Fi.dot(Ef),c=ps.dot(ps),h=ps.dot(Ef),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,d=(a*h-o*l)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,ms)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ms.x),l.addScaledVector(a,ms.y),l.addScaledVector(o,ms.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Pf.setScalar(0),Lf.setScalar(0),Df.setScalar(0),Pf.fromBufferAttribute(t,e),Lf.fromBufferAttribute(t,n),Df.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Pf,r.x),a.addScaledVector(Lf,r.y),a.addScaledVector(Df,r.z),a}static isFrontFacing(t,e,n,i){return Fi.subVectors(n,e),ps.subVectors(t,e),Fi.cross(ps).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Fi.cross(ps).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;na.subVectors(i,n),ia.subVectors(r,n),Rf.subVectors(t,n);let l=na.dot(Rf),c=ia.dot(Rf);if(l<=0&&c<=0)return e.copy(n);Cf.subVectors(t,i);let h=na.dot(Cf),u=ia.dot(Cf);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(na,a);If.subVectors(t,r);let p=na.dot(If),d=ia.dot(If);if(d>=0&&p<=d)return e.copy(r);let x=p*c-l*d;if(x<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(ia,o);let m=h*d-p*u;if(m<=0&&u-h>=0&&p-d>=0)return Yp.subVectors(r,i),o=(u-h)/(u-h+(p-d)),e.copy(i).addScaledVector(Yp,o);let g=1/(m+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(na,a).addScaledVector(ia,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},In=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zi):zi.fromBufferAttribute(r,a),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Uc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Uc.copy(n.boundingBox)),Uc.applyMatrix4(t.matrixWorld),this.union(Uc)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(go),Fc.subVectors(this.max,go),sa.subVectors(t.a,go),ra.subVectors(t.b,go),aa.subVectors(t.c,go),!Nf(Ux,sa,ra,aa,Fc)))return!1;Ds.subVectors(ra,sa),Ns.subVectors(aa,ra),or.subVectors(sa,aa);let e=[0,-Ds.z,Ds.y,0,-Ns.z,Ns.y,0,-or.z,or.y,Ds.z,0,-Ds.x,Ns.z,0,-Ns.x,or.z,0,-or.x,-Ds.y,Ds.x,0,-Ns.y,Ns.x,0,-or.y,or.x,0];return Nf(e,sa,ra,aa,Fc)?(zc.crossVectors(Ds,Ns),e=[zc.x,zc.y,zc.z],Nf(e,sa,ra,aa,Fc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gs=[new P,new P,new P,new P,new P,new P,new P,new P],zi=new P,Uc=new In,sa=new P,ra=new P,aa=new P,Ds=new P,Ns=new P,or=new P,go=new P,Fc=new P,zc=new P,lr=new P,Ux=[1,0,0,0,1,0,0,0,1];function Nf(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){lr.fromArray(s,r);let o=i.x*Math.abs(lr.x)+i.y*Math.abs(lr.y)+i.z*Math.abs(lr.z),l=t.dot(lr),c=e.dot(lr),h=n.dot(lr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Sn=new P,Oc=new Tt,Fx=0,Re=class extends li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bc,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=t!==void 0?of(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Oc.fromBufferAttribute(this,e),Oc.applyMatrix3(t),this.setXY(e,Oc.x,Oc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix3(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):np(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ip(t,this.array)}},Lh=class extends Re{constructor(t,e,n){super(new Int8Array(t),e,n)}},Dh=class extends Re{constructor(t,e,n){super(new Uint8Array(t),e,n)}},Nh=class extends Re{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},Uh=class extends Re{constructor(t,e,n){super(new Int16Array(t),e,n)}},wr=class extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Fh=class extends Re{constructor(t,e,n){super(new Int32Array(t),e,n)}},Tr=class extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}},zh=class extends Re{constructor(t,e,n){typeof Float16Array<"u"?super(new Float16Array(t),e,n):(Gn("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(t),e,n)),this.isFloat16BufferAttribute=!0}},te=class extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}},zx=new In,xo=new P,Uf=new P,bn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zx.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xo.subVectors(t,this.center);let e=xo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(xo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xo.copy(t.center).add(Uf)),this.expandByPoint(xo.copy(t.center).sub(Uf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ox=0,Si=new Ae,Ff=new Qe,oa=new P,di=new In,_o=new In,$i=new P,Bc=new P,Gc=new P,_e=class s extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cx(t)?Tr:wr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,e,n){return Si.makeTranslation(t,e,n),this.applyMatrix4(Si),this}scale(t,e,n){return Si.makeScale(t,e,n),this.applyMatrix4(Si),this}lookAt(t){return Ff.lookAt(t),Ff.updateMatrix(),this.applyMatrix4(Ff.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oa).negate(),this.translate(oa.x,oa.y,oa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];di.setFromBufferAttribute(r),this.morphTargetsRelative?(Bc.addVectors(this.boundingBox.min,di.min),Gc.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Bc),this.boundingBox.expandByPoint(Gc)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];_o.setFromBufferAttribute(o),this.morphTargetsRelative?(Bc.addVectors(di.min,_o.min),Gc.addVectors(di.max,_o.max),di.expandByPoint(Bc),di.expandByPoint(Gc)):(di.expandByPoint(_o.min),di.expandByPoint(_o.max))}di.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)$i.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared($i));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)$i.fromBufferAttribute(o,c),l&&(oa.fromBufferAttribute(t,c),$i.add(oa)),i=Math.max(i,n.distanceToSquared($i))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Re(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new P,l[L]=new P;let h=new P,u=new P,f=new P,p=new Tt,d=new Tt,x=new Tt,m=new P,g=new P;function v(L,C,O){c[L]=c[C]=c[O]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,O),p.fromBufferAttribute(r,L),d.fromBufferAttribute(r,C),x.fromBufferAttribute(r,O),u.sub(h),f.sub(h),d.sub(p),x.sub(p);let X=1/(d.x*x.y-x.x*d.y);isFinite(X)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(X),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(X),o[L].add(m),o[C].add(m),o[O].add(m),l[L].add(g),l[C].add(g),l[O].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,C=S.length;L<C;++L){let O=S[L],X=O.start,W=O.count;for(let tt=X,nt=Math.min(t.count,X+W);tt<nt;tt+=3)v(t.getX(tt+0),t.getX(tt+1),t.getX(tt+2))}let y=new P,R=new P,w=new P,_=new P;function b(L){w.fromBufferAttribute(i,L),_.copy(w);let C=o[L];y.copy(C),y.sub(w.multiplyScalar(w.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),R.crossVectors(_,C);let X=R.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,X)}for(let L=0,C=n.count;L<C;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$i.fromBufferAttribute(t,e),$i.normalize(),t.setXYZ(e,$i.x,$i.y,$i.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let g=0;g<h;g++)f[d++]=c[p++]}return new Re(f,h,u)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bc,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Zp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Zp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zp(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ci()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Qn=new P,Ms=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?of(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.applyMatrix4(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.applyNormalMatrix(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.transformDirection(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):np(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ip(t,this.data.array)}},zf=new P,Bx=new P,Gx=new Ce,bi=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=zf.subVectors(n,e).cross(Bx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(zf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gx.getNormalMatrix(t),i=this.coplanarPoint(zf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},kx=0,wn=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=Vr,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ou,this.blendDst=Bu,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Co,this.stencilZFail=Co,this.stencilZPass=Co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new bi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Hs=class extends wn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},la,vo=new P,ca=new P,ha=new P,ua=new Tt,yo=new Tt,J0=new Ae,kc=new P,Mo=new P,Vc=new P,Jp=new Tt,Of=new Tt,jp=new Tt,Ar=class extends Qe{constructor(t=new Hs){if(super(),this.isSprite=!0,this.type="Sprite",la===void 0){la=new _e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vs(e,5);la.setIndex([0,1,2,0,2,3]),la.setAttribute("position",new Ms(n,3,0,!1)),la.setAttribute("uv",new Ms(n,2,3,!1))}this.geometry=la,this.material=t,this.center=new Tt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&pe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ca.setFromMatrixScale(this.matrixWorld),J0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ha.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ca.multiplyScalar(-ha.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Hc(kc.set(-.5,-.5,0),ha,a,ca,i,r),Hc(Mo.set(.5,-.5,0),ha,a,ca,i,r),Hc(Vc.set(.5,.5,0),ha,a,ca,i,r),Jp.set(0,0),Of.set(1,0),jp.set(1,1);let o=t.ray.intersectTriangle(kc,Mo,Vc,!1,vo);if(o===null&&(Hc(Mo.set(-.5,.5,0),ha,a,ca,i,r),Of.set(0,1),o=t.ray.intersectTriangle(kc,Vc,Mo,!1,vo),o===null))return;let l=t.ray.origin.distanceTo(vo);l<t.near||l>t.far||e.push({distance:l,point:vo.clone(),uv:ks.getInterpolation(vo,kc,Mo,Vc,Jp,Of,jp,new Tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Hc(s,t,e,n,i,r){ua.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(yo.x=r*ua.x-i*ua.y,yo.y=i*ua.x+r*ua.y):yo.copy(ua),s.copy(t),s.x+=yo.x,s.y+=yo.y,s.applyMatrix4(J0)}var Wc=new P,Kp=new P,Wo=class extends Qe{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Wc.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(Wc);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Wc.setFromMatrixPosition(t.matrixWorld),Kp.setFromMatrixPosition(this.matrixWorld);let n=Wc.distanceTo(Kp)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let a=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(a-=a*e[i].hysteresis),n>=a)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<r&&e[i].hysteresis>0){let a=e[i].distance,o=a*(1-Math.min(e[i].hysteresis,1));n>o&&(e[i].object.visible=!0,this._transitionProgress=(n-o)/(a-o),i++)}for(;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},xs=new P,Bf=new P,Xc=new P,qc=new P,Ss=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xs.copy(this.origin).addScaledVector(this.direction,e),xs.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Bf.copy(t).add(e).multiplyScalar(.5),Xc.copy(e).sub(t).normalize(),qc.copy(this.origin).sub(Bf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xc),o=qc.dot(this.direction),l=-qc.dot(Xc),c=qc.lengthSq(),h=Math.abs(1-a*a),u,f,p,d;if(h>0)if(u=a*l-o,f=a*o-l,d=r*h,u>=0)if(f>=-d)if(f<=d){let x=1/h;u*=x,f*=x,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Bf).addScaledVector(Xc,f),p}intersectSphere(t,e){if(t.radius<0)return null;xs.subVectors(t.center,this.origin);let n=xs.dot(this.direction),i=xs.dot(xs)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,xs)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,p=t.z-a.z,d=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,S=n.z-a.z,y=Math.abs(l),R=Math.abs(c),w=Math.abs(h),_,b,L,C,O,X,W,tt,nt,dt,it,vt;if(y>=R&&y>=w?(L=l,X=u,nt=d,vt=g,l>=0?(_=c,b=h,C=f,O=p,W=x,tt=m,dt=v,it=S):(_=h,b=c,C=p,O=f,W=m,tt=x,dt=S,it=v)):R>=w?(L=c,X=f,nt=x,vt=v,c>=0?(_=h,b=l,C=p,O=u,W=m,tt=d,dt=S,it=g):(_=l,b=h,C=u,O=p,W=d,tt=m,dt=g,it=S)):(L=h,X=p,nt=m,vt=S,h>=0?(_=l,b=c,C=u,O=f,W=d,tt=x,dt=g,it=v):(_=c,b=l,C=f,O=u,W=x,tt=d,dt=v,it=g)),L===0)return null;let ut=_/L,yt=b/L,Ut=1/L,Qt=C-ut*X,xe=O-yt*X,B=W-ut*nt,Ft=tt-yt*nt,se=dt-ut*vt,re=it-yt*vt,Ot=se*Ft-re*B,ue=Qt*re-xe*se,st=B*xe-Ft*Qt;if(i){if(Ot<0||ue<0||st<0)return null}else if((Ot<0||ue<0||st<0)&&(Ot>0||ue>0||st>0))return null;let jt=Ot+ue+st;if(jt===0)return null;let Xt=Ut*(Ot*X+ue*nt+st*vt);return(jt>0?Xt<0:Xt>0)?null:this.at(Xt/jt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nn=class extends wn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=$a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$p=new Ae,cr=new Ss,Yc=new bn,Qp=new P,Zc=new P,Jc=new P,jc=new P,tm=new P,em=new P,nm=new P,Kc=new Tt,$c=new Tt,Qc=new Tt,Gf=new Xe,th=new Xe,im=new P,eh=new P,Ie=class extends Qe{constructor(t=new _e,e=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){th.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Gf.fromBufferAttribute(a[c],e),o?th.addScaledVector(Gf,u):th.addScaledVector(Gf.sub(n),u))}n.add(th)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yc.copy(n.boundingSphere),Yc.applyMatrix4(r),cr.copy(t.ray).recast(t.near),!(Yc.containsPoint(cr.origin)===!1&&(cr.intersectSphere(Yc,Qp)===null||cr.origin.distanceToSquared(Qp)>(t.far-t.near)**2))&&($p.copy(r).invert(),cr.copy(t.ray).applyMatrix4($p),!(n.boundingBox!==null&&cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cr)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,x=f.length;d<x;d++){let m=f[d],g=a[m.materialIndex],v=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,R=S;y<R;y+=3){let w=o.getX(y),_=o.getX(y+1),b=o.getX(y+2);i=nh(this,g,t,n,c,h,u,w,_,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let d=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=d,g=x;m<g;m+=3){let v=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);i=nh(this,a,t,n,c,h,u,v,S,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,x=f.length;d<x;d++){let m=f[d],g=a[m.materialIndex],v=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,R=S;y<R;y+=3){let w=y,_=y+1,b=y+2;i=nh(this,g,t,n,c,h,u,w,_,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let d=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=d,g=x;m<g;m+=3){let v=m,S=m+1,y=m+2;i=nh(this,a,t,n,c,h,u,v,S,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Vx(s,t,e,n,i,r,a,o){let l;if(t.side===Tn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Zi,o),l===null)return null;eh.copy(o),eh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(eh);return c<e.near||c>e.far?null:{distance:c,point:eh.clone(),object:s}}function nh(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Zc),s.getVertexAttribute("position",l,Jc),s.getVertexAttribute("position",c,jc);let h=Vx(s,t,e,n,Zc,Jc,jc,im);if(h){let u=new P;ks.getBarycoord(im,Zc,Jc,jc,u),i&&(s.getVertexAttribute("uv",o,Kc),s.getVertexAttribute("uv",l,$c),s.getVertexAttribute("uv",c,Qc),h.uv=new Tt().addScaledVector(Kc,u.x).addScaledVector($c,u.y).addScaledVector(Qc,u.z)),r&&(s.getVertexAttribute("uv1",o,Kc),s.getVertexAttribute("uv1",l,$c),s.getVertexAttribute("uv1",c,Qc),h.uv1=new Tt().addScaledVector(Kc,u.x).addScaledVector($c,u.y).addScaledVector(Qc,u.z)),a&&(s.getVertexAttribute("normal",o,tm),s.getVertexAttribute("normal",l,em),s.getVertexAttribute("normal",c,nm),h.normal=new P().addScaledVector(tm,u.x).addScaledVector(em,u.y).addScaledVector(nm,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new P,materialIndex:0};ks.getNormal(Zc,Jc,jc,f.normal),h.face=f,h.barycoord=u}return h}var So=new Xe,sm=new Xe,rm=new Xe,am=new Xe,bo=new Xe,ih=new P,kf=new bn,om=new Ae,Vf=new Ss,Xo=class extends Ie{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Eh,this.bindMatrix=new Ae,this.bindMatrixInverse=new Ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ih),this.boundingBox.expandByPoint(ih)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ih),this.boundingSphere.expandByPoint(ih)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kf.copy(this.boundingSphere),kf.applyMatrix4(i),t.ray.intersectsSphere(kf)!==!1&&(om.copy(i).invert(),Vf.copy(t.ray).applyMatrix4(om),!(this.boundingBox!==null&&Vf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Vf)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(bo.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,bo),n.x=bo.x,n.y=bo.y,n.z=bo.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Xe,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Eh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bd?this.bindMatrixInverse.copy(this.bindMatrix).invert():ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;sm.fromBufferAttribute(i.attributes.skinIndex,t),rm.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(So.copy(e),e.set(0,0,0,0)):(So.set(e.x,e.y,e.z,1),e.set(0,0,0)),So.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=rm.getComponent(r);if(a!==0){let o=sm.getComponent(r);am.copy(So).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(am,a)}}return e.isVector4&&(e.w=So.w),e.applyMatrix4(this.bindMatrixInverse)}},Ia=class extends Qe{constructor(){super(),this.isBone=!0,this.type="Bone"}},Pn=class extends gn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=en,h=en,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lm=new Ae,Hx=new Ae,qo=class s{constructor(t=[],e=[]){this.uuid=Ci(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ae)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ae;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Hx;lm.multiplyMatrices(o,e[r]),lm.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Pn(e,t,t,Dn,Ln);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(ie("Skeleton: No bone found with UUID:",r),a=new Ia),this.bones.push(a),this.boneInverses.push(new Ae().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},mi=class extends Re{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fa=new Ae,cm=new Ae,sh=[],hm=new In,Wx=new Ae,wo=new Ie,To=new bn,Yo=class extends Ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Wx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new In),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fa),hm.copy(t.boundingBox).applyMatrix4(fa),this.boundingBox.union(hm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fa),To.copy(t.boundingSphere).applyMatrix4(fa),this.boundingSphere.union(To)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(n),t.ray.intersectsSphere(To)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,fa),cm.multiplyMatrices(n,fa),wo.matrixWorld=cm,wo.raycast(t,sh);for(let a=0,o=sh.length;a<o;a++){let l=sh[a];l.instanceId=r,l.object=this,e.push(l)}sh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pn(new Float32Array(i*this.count),i,this.count,Hl,Ln));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hr=new bn,Xx=new Tt(.5,.5),rh=new P,ns=class{constructor(t=new bi,e=new bi,n=new bi,i=new bi,r=new bi,a=new bi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=oi,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],x=r[9],m=r[10],g=r[11],v=r[12],S=r[13],y=r[14],R=r[15];if(i[0].setComponents(c-a,p-h,g-d,R-v).normalize(),i[1].setComponents(c+a,p+h,g+d,R+v).normalize(),i[2].setComponents(c+o,p+u,g+x,R+S).normalize(),i[3].setComponents(c-o,p-u,g-x,R-S).normalize(),n)i[4].setComponents(l,f,m,y).normalize(),i[5].setComponents(c-l,p-f,g-m,R-y).normalize();else if(i[4].setComponents(c-l,p-f,g-m,R-y).normalize(),e===oi)i[5].setComponents(c+l,p+f,g+m,R+y).normalize();else if(e===Bs)i[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(t){hr.center.set(0,0,0);let e=Xx.distanceTo(t.center);return hr.radius=.7071067811865476+e,hr.applyMatrix4(t.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(rh.x=i.normal.x>0?t.max.x:t.min.x,rh.y=i.normal.y>0?t.max.y:t.min.y,rh.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(rh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},um=new Ae,Pa=class s{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];um.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ns),n[i].setFromProjectionMatrix(um,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ns),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};function qx(s,t){return s-t}function Yx(s,t){return s.z-t.z}function Zx(s,t){return t.z-s.z}var id=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},ai=new Ae,Jx=new Nt(1,1,1),jx=new ns,Kx=new Pa,ah=new In,Qi=new bn,Hf=new P,fm=new P,dm=new P,$x=new P,Wf=new id,Yn=new Ie,oh=[];function Qx(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,s.getComponent(r,a))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function ts(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var Zo=class extends Ie{constructor(t,e,n=e*2,i){super(new _e,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new Pn(e,t,t,to,vi)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Pn(e,t,t,Dn,Ln);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new Pn(e,t,t,Dn,Ln);n.colorSpace=Ve.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new Re(h,l,c);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new Re(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,ai),this.getBoundingBoxAt(r,ah).applyMatrix4(ai),t.union(ah)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,ai),this.getBoundingSphereAt(r,Qi).applyMatrix4(ai),t.union(Qi)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(i=Np(this._availableInstanceIds),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;ai.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(Jx.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=Np(this._availableGeometryIds),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(i&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let u=e.getAttribute(h),f=n.getAttribute(h);Qx(u,f,l);let p=u.itemSize;for(let d=u.count,x=c;d<x;d++){let m=l+d;for(let g=0;g<p;g++)f.setComponent(m,g,0)}f.needsUpdate=!0,f.addUpdateRange(l*p,c*p)}if(i){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let f=0;f<a.count;f++)r.setX(h+f,l+a.getX(f));for(let f=a.count,p=u;f<p;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,Dp(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,Dp(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,p=r.index,d=p.array,x=t-u;for(let m=h;m<h+f;m++)d[m]=d[m]+x;p.array.copyWithin(e,h,h+f),p.addUpdateRange(e,f),p.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(let p in f){let d=f[p],{array:x,itemSize:m}=d;x.copyWithin(t*m,h*m,(h+u)*m),d.addUpdateRange(t*m,u*m),d.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new In,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Hf.fromBufferAttribute(o,h))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new bn;this.getBoundingBoxAt(t,ah),ah.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;a&&(u=a.getX(u)),Hf.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(Hf))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(qx);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);ts(this._multiDrawCounts,i),ts(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let a=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t);ts(this._mergedDrawCounts,a),ts(this._mergedDrawStarts,o),ts(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),ts(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),ts(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),ts(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new _e,this._initializeGeometry(r));let a=this.geometry;r.index&&ts(r.index.array,a.index.array);for(let o in r.attributes)ts(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),Qi.copy(this.boundingSphere),Qi.applyMatrix4(r),t.ray.intersectsSphere(Qi)!==!1){Yn.material=this.material,Yn.geometry.index=a.index,Yn.geometry.attributes=a.attributes,Yn.geometry.boundingBox===null&&(Yn.geometry.boundingBox=new In),Yn.geometry.boundingSphere===null&&(Yn.geometry.boundingSphere=new bn);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=i[c];Yn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Yn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Yn.geometry.boundingBox),this.getBoundingSphereAt(c,Yn.geometry.boundingSphere),Yn.raycast(t,oh);for(let u=0,f=oh.length;u<f;u++){let p=oh[u];p.object=this,p.batchId=o,e.push(p)}oh.length=0}Yn.material=null,Yn.geometry.index=null,Yn.geometry.attributes={},Yn.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,i="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=e.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,u=this._multiDrawCounts,f=this._mergedDrawStarts,p=this._mergedDrawCounts,d=this._mergedDrawInstanceCounts,x=this._geometryInfo,m=this.perObjectFrustumCulled,g=r.image.data,v=t.isArrayCamera?Kx:jx;m&&(t.isArrayCamera?v.setFromArrayCamera(t):(ai.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),v.setFromProjectionMatrix(ai,t.coordinateSystem,t.reversedDepth)));let S=0,y=0;if(this.sortObjects){ai.copy(this.matrixWorld).invert(),fm.setFromMatrixPosition(t.matrixWorld).applyMatrix4(ai),dm.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(ai);for(let _=0,b=c.length;_<b;_++)if(c[_].visible&&c[_].active){let L=c[_].geometryIndex;this.getMatrixAt(_,ai),this.getBoundingSphereAt(L,Qi).applyMatrix4(ai);let C=!1;if(m&&(C=!v.intersectsSphere(Qi)),!C){let O=x[L],X=$x.subVectors(Qi.center,fm).dot(dm);Wf.push(O.start,O.count,X,_)}}let R=Wf.list,w=this.customSort;w===null?R.sort(n.transparent?Zx:Yx):w.call(this,R,t);for(let _=0,b=R.length;_<b;_++){let L=R[_],C=L.start*o*l,O=L.count*l;i==="merged"?y>0&&f[y-1]===C&&p[y-1]===O?d[y-1]++:(f[y]=C,p[y]=O,d[y]=1,y++):(h[S]=C,u[S]=O),g[S]=L.index,S++}Wf.reset()}else for(let R=0,w=c.length;R<w;R++)if(c[R].visible&&c[R].active){let _=c[R].geometryIndex,b=!1;if(m&&(this.getMatrixAt(R,ai),this.getBoundingSphereAt(_,Qi).applyMatrix4(ai),b=!v.intersectsSphere(Qi)),!b){let L=x[_],C=L.start*o*l,O=L.count*l;i==="merged"?y>0&&f[y-1]===C&&p[y-1]===O?d[y-1]++:(f[y]=C,p[y]=O,d[y]=1,y++):(h[S]=C,u[S]=O),g[S]=R,S++}}r.needsUpdate=!0,this._multiDrawCount=S,this._mergedDrawCount=y,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,n,i,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(t,e,n,i,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,a)}},Bn=class extends wn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Oh=new P,Bh=new P,pm=new Ae,Ao=new Ss,lh=new bn,Xf=new P,mm=new P,Vi=class extends Qe{constructor(t=new _e,e=new Bn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Oh.fromBufferAttribute(e,i-1),Bh.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Oh.distanceTo(Bh);t.setAttribute("lineDistance",new te(n,1))}else ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lh.copy(n.boundingSphere),lh.applyMatrix4(i),lh.radius+=r,t.ray.intersectsSphere(lh)===!1)return;pm.copy(i).invert(),Ao.copy(t.ray).applyMatrix4(pm);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let x=p,m=d-1;x<m;x+=c){let g=h.getX(x),v=h.getX(x+1),S=ch(this,t,Ao,l,g,v,x);S&&e.push(S)}if(this.isLineLoop){let x=h.getX(d-1),m=h.getX(p),g=ch(this,t,Ao,l,x,m,d-1);g&&e.push(g)}}else{let p=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let x=p,m=d-1;x<m;x+=c){let g=ch(this,t,Ao,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=ch(this,t,Ao,l,d-1,p,d-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ch(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(Oh.fromBufferAttribute(o,i),Bh.fromBufferAttribute(o,r),e.distanceSqToSegment(Oh,Bh,Xf,mm)>n)return;Xf.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Xf);if(!(c<t.near||c>t.far))return{distance:c,point:mm.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var gm=new P,xm=new P,gi=class extends Vi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)gm.fromBufferAttribute(e,i),xm.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+gm.distanceTo(xm);t.setAttribute("lineDistance",new te(n,1))}else ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Jo=class extends Vi{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},is=class extends wn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_m=new Ae,sd=new Ss,hh=new bn,uh=new P,Hi=class extends Qe{constructor(t=new _e,e=new is){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hh.copy(n.boundingSphere),hh.applyMatrix4(i),hh.radius+=r,t.ray.intersectsSphere(hh)===!1)return;_m.copy(i).invert(),sd.copy(t.ray).applyMatrix4(_m);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let d=f,x=p;d<x;d++){let m=c.getX(d);uh.fromBufferAttribute(u,m),vm(uh,m,l,i,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let d=f,x=p;d<x;d++)uh.fromBufferAttribute(u,d),vm(uh,d,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vm(s,t,e,n,i,r,a){let o=sd.distanceSqToPoint(s);if(o<e){let l=new P;sd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var jo=class extends gn{constructor(t,e,n,i,r=We,a=We,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Gh=class extends jo{constructor(t,e,n,i,r,a,o,l){super({},t,e,n,i,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},kh=class extends gn{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=en,this.minFilter=en,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new pi(Object.assign({},t.image)),this}},Er=class extends gn{constructor(t=[],e,n,i,r,a,o,l,c,h,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},Vh=class extends Er{constructor(t,e,n,i,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=ti,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Hh=class extends Er{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Ei),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Ws=class extends gn{constructor(t=[],e=Ei,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xi=class extends gn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wh=class extends gn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=t?t.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},ss=class extends gn{constructor(t,e,n=vi,i,r,a,o=en,l=en,c,h=Gi,u=1){if(h!==Gi&&h!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new pi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},La=class extends ss{constructor(t,e=vi,n=Ei,i,r,a=en,o=en,l,c=Gi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Da=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xs=class s extends _e{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,i,a,2),d("x","z","y",1,-1,t,n,-e,i,a,3),d("x","y","z",1,-1,t,e,n,i,r,4),d("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function d(x,m,g,v,S,y,R,w,_,b,L){let C=y/_,O=R/b,X=y/2,W=R/2,tt=w/2,nt=_+1,dt=b+1,it=0,vt=0,ut=new P;for(let yt=0;yt<dt;yt++){let Ut=yt*O-W;for(let Qt=0;Qt<nt;Qt++){let xe=Qt*C-X;ut[x]=xe*v,ut[m]=Ut*S,ut[g]=tt,c.push(ut.x,ut.y,ut.z),ut[x]=0,ut[m]=0,ut[g]=w>0?1:-1,h.push(ut.x,ut.y,ut.z),u.push(Qt/_),u.push(1-yt/b),it+=1}}for(let yt=0;yt<b;yt++)for(let Ut=0;Ut<_;Ut++){let Qt=f+Ut+nt*yt,xe=f+Ut+nt*(yt+1),B=f+(Ut+1)+nt*(yt+1),Ft=f+(Ut+1)+nt*yt;l.push(Qt,xe,Ft),l.push(xe,B,Ft),vt+=6}o.addGroup(p,vt,L),p+=vt,f+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Rr=class s extends _e{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,p=2*u+f,d=n*2+r,x=i+1,m=new P,g=new P;for(let v=0;v<=d;v++){let S=0,y=0,R=0,w=0;if(v<=n){let L=v/n,C=L*Math.PI/2;y=-h-t*Math.cos(C),R=t*Math.sin(C),w=-t*Math.cos(C),S=L*u}else if(v<=n+r){let L=(v-n)/r;y=-h+L*e,R=t,w=0,S=u+L*f}else{let L=(v-n-r)/n,C=L*Math.PI/2;y=h+t*Math.sin(C),R=t*Math.cos(C),w=t*Math.sin(C),S=u+f+L*u}let _=Math.max(0,Math.min(1,S/p)),b=0;v===0?b=-.5/i:v===d&&(b=.5/i);for(let L=0;L<=i;L++){let C=L/i,O=C*Math.PI*2,X=Math.sin(O),W=Math.cos(O);g.x=-R*W,g.y=y,g.z=R*X,o.push(g.x,g.y,g.z),m.set(-R*W,w,R*X),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+b,_)}if(v>0){let L=(v-1)*x;for(let C=0;C<i;C++){let O=L+C,X=L+C+1,W=v*x+C,tt=v*x+C+1;a.push(O,X,W),a.push(X,tt,W)}}}this.setIndex(a),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ko=class s extends _e{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new P,h=new Tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qs=class s extends _e{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,x=[],m=n/2,g=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(p,2));function v(){let y=new P,R=new P,w=0,_=(e-t)/n;for(let b=0;b<=r;b++){let L=[],C=b/r,O=C*(e-t)+t;for(let X=0;X<=i;X++){let W=X/i,tt=W*l+o,nt=Math.sin(tt),dt=Math.cos(tt);R.x=O*nt,R.y=-C*n+m,R.z=O*dt,u.push(R.x,R.y,R.z),y.set(nt,_,dt).normalize(),f.push(y.x,y.y,y.z),p.push(W,1-C),L.push(d++)}x.push(L)}for(let b=0;b<i;b++)for(let L=0;L<r;L++){let C=x[L][b],O=x[L+1][b],X=x[L+1][b+1],W=x[L][b+1];(t>0||L!==0)&&(h.push(C,O,W),w+=3),(e>0||L!==r-1)&&(h.push(O,X,W),w+=3)}c.addGroup(g,w,0),g+=w}function S(y){let R=d,w=new Tt,_=new P,b=0,L=y===!0?t:e,C=y===!0?1:-1;for(let X=1;X<=i;X++)u.push(0,m*C,0),f.push(0,C,0),p.push(.5,.5),d++;let O=d;for(let X=0;X<=i;X++){let tt=X/i*l+o,nt=Math.cos(tt),dt=Math.sin(tt);_.x=L*dt,_.y=m*C,_.z=L*nt,u.push(_.x,_.y,_.z),f.push(0,C,0),w.x=nt*.5+.5,w.y=dt*.5*C+.5,p.push(w.x,w.y),d++}for(let X=0;X<i;X++){let W=R+X,tt=O+X;y===!0?h.push(tt,tt+1,W):h.push(tt+1,tt,W),b+=3}c.addGroup(g,b,y===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ys=class s extends qs{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bs=class s extends _e{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new P,y=new P,R=new P;for(let w=0;w<e.length;w+=3)p(e[w+0],S),p(e[w+1],y),p(e[w+2],R),l(S,y,R,v)}function l(v,S,y,R){let w=R+1,_=[];for(let b=0;b<=w;b++){_[b]=[];let L=v.clone().lerp(y,b/w),C=S.clone().lerp(y,b/w),O=w-b;for(let X=0;X<=O;X++)X===0&&b===w?_[b][X]=L:_[b][X]=L.clone().lerp(C,X/O)}for(let b=0;b<w;b++)for(let L=0;L<2*(w-b)-1;L++){let C=Math.floor(L/2);L%2===0?(f(_[b][C+1]),f(_[b+1][C]),f(_[b][C])):(f(_[b][C+1]),f(_[b+1][C+1]),f(_[b+1][C]))}}function c(v){let S=new P;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(v),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let v=new P;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let y=m(v)/2/Math.PI+.5,R=g(v)/Math.PI+.5;a.push(y,1-R)}d(),u()}function u(){for(let v=0;v<a.length;v+=6){let S=a[v+0],y=a[v+2],R=a[v+4],w=Math.max(S,y,R),_=Math.min(S,y,R);w>.9&&_<.1&&(S<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function p(v,S){let y=v*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function d(){let v=new P,S=new P,y=new P,R=new P,w=new Tt,_=new Tt,b=new Tt;for(let L=0,C=0;L<r.length;L+=9,C+=6){v.set(r[L+0],r[L+1],r[L+2]),S.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),w.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),R.copy(v).add(S).add(y).divideScalar(3);let O=m(R);x(w,C+0,v,O),x(_,C+2,S,O),x(b,C+4,y,O)}}function x(v,S,y,R){R<0&&v.x===1&&(a[S]=v.x-1),y.x===0&&y.z===0&&(a[S]=R/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},$o=class s extends bs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},fh=new P,dh=new P,qf=new P,ph=new ks,Qo=class extends _e{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(xr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,p=[];for(let d=0;d<l;d+=3){a?(c[0]=a.getX(d),c[1]=a.getX(d+1),c[2]=a.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:x,b:m,c:g}=ph;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),ph.getNormal(qf),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let S=(v+1)%3,y=u[v],R=u[S],w=ph[h[v]],_=ph[h[S]],b=`${y}_${R}`,L=`${R}_${y}`,C=f.get(L);C?(qf.dot(C.normal)<=r&&(p.push(w.x,w.y,w.z),p.push(_.x,_.y,_.z)),f.set(L,null)):f.has(b)||f.set(b,{index0:c[v],index1:c[S],normal:qf.clone()})}}for(let d of f.values())if(d){let{index0:x,index1:m}=d;fh.fromBufferAttribute(o,x),dh.fromBufferAttribute(o,m),p.push(fh.x,fh.y,fh.z),p.push(dh.x,dh.y,dh.z)}this.setAttribute("position",new te(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,p=(a-h)/f;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Tt:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,i=[],r=[],a=[],o=new P,l=new Ae;for(let p=0;p<=t;p++){let d=p/t;i[p]=this.getTangentAt(d,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(Te(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,d))}a[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(Te(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(i[d],p*d)),a[d].crossVectors(i[d],r[d])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Cr=class extends ci{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Tt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},tl=class extends Cr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function rp(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,i(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var ym=new P,Mm=new P,Yf=new rp,Zf=new rp,Jf=new rp,Wi=class extends ci{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Mm.subVectors(i[0],i[1]).add(i[0]),c=Mm);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(ym.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ym),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),d<1e-4&&(d=x),m<1e-4&&(m=x),Yf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,d,x,m),Zf.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,d,x,m),Jf.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,d,x,m)}else this.curveType==="catmullrom"&&(Yf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Zf.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Jf.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Yf.calc(l),Zf.calc(l),Jf.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Sm(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function t_(s,t){let e=1-s;return e*e*t}function e_(s,t){return 2*(1-s)*s*t}function n_(s,t){return s*s*t}function Po(s,t,e,n){return t_(s,t)+e_(s,e)+n_(s,n)}function i_(s,t){let e=1-s;return e*e*e*t}function s_(s,t){let e=1-s;return 3*e*e*s*t}function r_(s,t){return 3*(1-s)*s*s*t}function a_(s,t){return s*s*s*t}function Lo(s,t,e,n,i){return i_(s,t)+s_(s,e)+r_(s,n)+a_(s,i)}var Na=class extends ci{constructor(t=new Tt,e=new Tt,n=new Tt,i=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Tt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lo(t,i.x,r.x,a.x,o.x),Lo(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},el=class extends ci{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lo(t,i.x,r.x,a.x,o.x),Lo(t,i.y,r.y,a.y,o.y),Lo(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ua=class extends ci{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends ci{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends ci{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Po(t,i.x,r.x,a.x),Po(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends ci{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Po(t,i.x,r.x,a.x),Po(t,i.y,r.y,a.y),Po(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Sm(o,l.x,c.x,h.x,u.x),Sm(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Tt().fromArray(i))}return this}},Xh=Object.freeze({__proto__:null,ArcCurve:tl,CatmullRomCurve3:Wi,CubicBezierCurve:Na,CubicBezierCurve3:el,EllipseCurve:Cr,LineCurve:Ua,LineCurve3:nl,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:za,SplineCurve:Oa}),il=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Xh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Zs=class extends il{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ua(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Fa(this.currentPoint.clone(),new Tt(t,e),new Tt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Na(this.currentPoint.clone(),new Tt(t,e),new Tt(n,i),new Tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Oa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Cr(t,e,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ti=class extends Zs{constructor(t){super(t),this.uuid=Ci(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Zs().fromJSON(i))}return this}};function o_(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=j0(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=f_(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let f=e;f<i;f+=e){let p=s[f],d=s[f+1];p<o&&(o=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return sl(r,a,e,o,l,c,0),a}function j0(s,t,e,n,i){let r;if(i===b_(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=bm(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=bm(a/n|0,s[a],s[a+1],r);return r&&Ba(r,r.next)&&(al(r),r=r.next),r}function Ir(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ba(e,e.next)||fn(e.prev,e,e.next)===0)){if(al(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function sl(s,t,e,n,i,r,a){if(!s)return;!a&&r&&x_(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?c_(s,n,i,r):l_(s)){t.push(l.i,s.i,c.i),al(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=h_(Ir(s),t),sl(s,t,e,n,i,r,2)):a===2&&u_(s,t,e,n,i,r):sl(Ir(s),t,e,n,i,r,1);break}}}function l_(s){let t=s.prev,e=s,n=s.next;if(fn(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),f=Math.max(i,r,a),p=Math.max(o,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&Eo(i,o,r,l,a,c,d.x,d.y)&&fn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function c_(s,t,e,n){let i=s.prev,r=s,a=s.next;if(fn(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,f=a.y,p=Math.min(o,l,c),d=Math.min(h,u,f),x=Math.max(o,l,c),m=Math.max(h,u,f),g=rd(p,d,t,e,n),v=rd(x,m,t,e,n),S=s.prevZ,y=s.nextZ;for(;S&&S.z>=g&&y&&y.z<=v;){if(S.x>=p&&S.x<=x&&S.y>=d&&S.y<=m&&S!==i&&S!==a&&Eo(o,h,l,u,c,f,S.x,S.y)&&fn(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=p&&y.x<=x&&y.y>=d&&y.y<=m&&y!==i&&y!==a&&Eo(o,h,l,u,c,f,y.x,y.y)&&fn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=g;){if(S.x>=p&&S.x<=x&&S.y>=d&&S.y<=m&&S!==i&&S!==a&&Eo(o,h,l,u,c,f,S.x,S.y)&&fn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=d&&y.y<=m&&y!==i&&y!==a&&Eo(o,h,l,u,c,f,y.x,y.y)&&fn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function h_(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Ba(n,i)&&$0(n,e,e.next,i)&&rl(n,i)&&rl(i,n)&&(t.push(n.i,e.i,i.i),al(e),al(e.next),e=s=i),e=e.next}while(e!==s);return Ir(e)}function u_(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&y_(a,o)){let l=Q0(a,o);a=Ir(a,a.next),l=Ir(l,l.next),sl(a,t,e,n,i,r,0),sl(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function f_(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=j0(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(v_(c))}i.sort(d_);for(let r=0;r<i.length;r++)e=p_(i[r],e);return e}function d_(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function p_(s,t){let e=m_(s,t);if(!e)return t;let n=Q0(e,s);return Ir(n,n.next),Ir(e,e.next)}function m_(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Ba(s,e))return e;do{if(Ba(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&K0(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);rl(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&g_(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function g_(s,t){return fn(s.prev,s,t.prev)<0&&fn(t.next,s,s.next)<0}function x_(s,t,e,n){let i=s;do i.z===0&&(i.z=rd(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,__(i)}function __(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function rd(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function v_(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function K0(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Eo(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&K0(s,t,e,n,i,r,a,o)}function y_(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!M_(s,t)&&(rl(s,t)&&rl(t,s)&&S_(s,t)&&(fn(s.prev,s,t.prev)||fn(s,t.prev,t))||Ba(s,t)&&fn(s.prev,s,s.next)>0&&fn(t.prev,t,t.next)>0)}function fn(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ba(s,t){return s.x===t.x&&s.y===t.y}function $0(s,t,e,n){let i=gh(fn(s,t,e)),r=gh(fn(s,t,n)),a=gh(fn(e,n,s)),o=gh(fn(e,n,t));return!!(i!==r&&a!==o||i===0&&mh(s,e,t)||r===0&&mh(s,n,t)||a===0&&mh(e,s,n)||o===0&&mh(e,t,n))}function mh(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function gh(s){return s>0?1:s<0?-1:0}function M_(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&$0(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function rl(s,t){return fn(s.prev,s,s.next)<0?fn(s,t,s.next)>=0&&fn(s,s.prev,t)>=0:fn(s,t,s.prev)<0||fn(s,s.next,t)<0}function S_(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Q0(s,t){let e=ad(s.i,s.x,s.y),n=ad(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bm(s,t,e,n){let i=ad(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function al(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ad(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function b_(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var od=class{static triangulate(t,e,n=2){return o_(t,e,n)}},wi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];wm(t),Tm(n,t);let a=t.length;e.forEach(wm);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Tm(n,e[l]);let o=od.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wm(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Tm(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var ws=class s extends _e{constructor(t=new Ti([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new te(i,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:w_,S,y=!1,R,w,_,b;if(g){S=g.getSpacedPoints(h),y=!0,f=!1;let Mt=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(h,Mt),w=new P,_=new P,b=new P}f||(m=0,p=0,d=0,x=0);let L=o.extractPoints(c),C=L.shape,O=L.holes;!wi.isClockWise(C)&&(C=C.reverse());for(let Mt=0,kt=O.length;Mt<kt;Mt++){let G=O[Mt];wi.isClockWise(G)&&(O[Mt]=G.reverse())}function W(Mt){let G=10000000000000001e-36,I=Mt[0];for(let E=1;E<=Mt.length;E++){let F=E%Mt.length,V=Mt[F],Y=V.x-I.x,at=V.y-I.y,ct=Y*Y+at*at,N=Math.max(Math.abs(V.x),Math.abs(V.y),Math.abs(I.x),Math.abs(I.y)),At=G*N*N;if(ct<=At){Mt.splice(F,1),E--;continue}I=V}}W(C),O.forEach(W);let tt=O.length,nt=C;for(let Mt=0;Mt<tt;Mt++){let kt=O[Mt];C=C.concat(kt)}function dt(Mt,kt,G){return kt||pe("ExtrudeGeometry: vec does not exist"),Mt.clone().addScaledVector(kt,G)}let it=C.length;function vt(Mt,kt,G){let I,E,F,V=Mt.x-kt.x,Y=Mt.y-kt.y,at=G.x-Mt.x,ct=G.y-Mt.y,N=V*V+Y*Y,At=V*ct-Y*at;if(Math.abs(At)>Number.EPSILON){let lt=Math.sqrt(N),xt=Math.sqrt(at*at+ct*ct),$=kt.x-Y/lt,z=kt.y+V/lt,J=G.x-ct/xt,q=G.y+at/xt,A=((J-$)*ct-(q-z)*at)/(V*ct-Y*at);I=$+V*A-Mt.x,E=z+Y*A-Mt.y;let M=I*I+E*E;if(M<=2)return new Tt(I,E);F=Math.sqrt(M/2)}else{let lt=!1;V>Number.EPSILON?at>Number.EPSILON&&(lt=!0):V<-Number.EPSILON?at<-Number.EPSILON&&(lt=!0):Math.sign(Y)===Math.sign(ct)&&(lt=!0),lt?(I=-Y,E=V,F=Math.sqrt(N)):(I=V,E=Y,F=Math.sqrt(N/2))}return new Tt(I/F,E/F)}let ut=[];for(let Mt=0,kt=nt.length,G=kt-1,I=Mt+1;Mt<kt;Mt++,G++,I++)G===kt&&(G=0),I===kt&&(I=0),ut[Mt]=vt(nt[Mt],nt[G],nt[I]);let yt=[],Ut,Qt=ut.concat();for(let Mt=0,kt=tt;Mt<kt;Mt++){let G=O[Mt];Ut=[];for(let I=0,E=G.length,F=E-1,V=I+1;I<E;I++,F++,V++)F===E&&(F=0),V===E&&(V=0),Ut[I]=vt(G[I],G[F],G[V]);yt.push(Ut),Qt=Qt.concat(Ut)}let xe;if(m===0)xe=wi.triangulateShape(nt,O);else{let Mt=[],kt=[];for(let G=0;G<m;G++){let I=G/m,E=p*Math.cos(I*Math.PI/2),F=d*Math.sin(I*Math.PI/2)+x;for(let V=0,Y=nt.length;V<Y;V++){let at=dt(nt[V],ut[V],F);ue(at.x,at.y,-E),I===0&&Mt.push(at)}for(let V=0,Y=tt;V<Y;V++){let at=O[V];Ut=yt[V];let ct=[];for(let N=0,At=at.length;N<At;N++){let lt=dt(at[N],Ut[N],F);ue(lt.x,lt.y,-E),I===0&&ct.push(lt)}I===0&&kt.push(ct)}}xe=wi.triangulateShape(Mt,kt)}let B=xe.length,Ft=d+x;for(let Mt=0;Mt<it;Mt++){let kt=f?dt(C[Mt],Qt[Mt],Ft):C[Mt];y?(_.copy(R.normals[0]).multiplyScalar(kt.x),w.copy(R.binormals[0]).multiplyScalar(kt.y),b.copy(S[0]).add(_).add(w),ue(b.x,b.y,b.z)):ue(kt.x,kt.y,0)}for(let Mt=1;Mt<=h;Mt++)for(let kt=0;kt<it;kt++){let G=f?dt(C[kt],Qt[kt],Ft):C[kt];y?(_.copy(R.normals[Mt]).multiplyScalar(G.x),w.copy(R.binormals[Mt]).multiplyScalar(G.y),b.copy(S[Mt]).add(_).add(w),ue(b.x,b.y,b.z)):ue(G.x,G.y,u/h*Mt)}for(let Mt=m-1;Mt>=0;Mt--){let kt=Mt/m,G=p*Math.cos(kt*Math.PI/2),I=d*Math.sin(kt*Math.PI/2)+x;for(let E=0,F=nt.length;E<F;E++){let V=dt(nt[E],ut[E],I);ue(V.x,V.y,u+G)}for(let E=0,F=O.length;E<F;E++){let V=O[E];Ut=yt[E];for(let Y=0,at=V.length;Y<at;Y++){let ct=dt(V[Y],Ut[Y],I);y?ue(ct.x,ct.y+S[h-1].y,S[h-1].x+G):ue(ct.x,ct.y,u+G)}}}se(),re();function se(){let Mt=i.length/3;if(f){let kt=0,G=it*kt;for(let I=0;I<B;I++){let E=xe[I];st(E[2]+G,E[1]+G,E[0]+G)}kt=h+m*2,G=it*kt;for(let I=0;I<B;I++){let E=xe[I];st(E[0]+G,E[1]+G,E[2]+G)}}else{for(let kt=0;kt<B;kt++){let G=xe[kt];st(G[2],G[1],G[0])}for(let kt=0;kt<B;kt++){let G=xe[kt];st(G[0]+it*h,G[1]+it*h,G[2]+it*h)}}n.addGroup(Mt,i.length/3-Mt,0)}function re(){let Mt=i.length/3,kt=0;Ot(nt,kt),kt+=nt.length;for(let G=0,I=O.length;G<I;G++){let E=O[G];Ot(E,kt),kt+=E.length}n.addGroup(Mt,i.length/3-Mt,1)}function Ot(Mt,kt){let G=Mt.length;for(;--G>=0;){let I=G,E=G-1;E<0&&(E=Mt.length-1);for(let F=0,V=h+m*2;F<V;F++){let Y=it*F,at=it*(F+1),ct=kt+I+Y,N=kt+E+Y,At=kt+E+at,lt=kt+I+at;jt(ct,N,At,lt)}}}function ue(Mt,kt,G){l.push(Mt),l.push(kt),l.push(G)}function st(Mt,kt,G){Xt(Mt),Xt(kt),Xt(G);let I=i.length/3,E=v.generateTopUV(n,i,I-3,I-2,I-1);Ne(E[0]),Ne(E[1]),Ne(E[2])}function jt(Mt,kt,G,I){Xt(Mt),Xt(kt),Xt(I),Xt(kt),Xt(G),Xt(I);let E=i.length/3,F=v.generateSideWallUV(n,i,E-6,E-3,E-2,E-1);Ne(F[0]),Ne(F[1]),Ne(F[3]),Ne(F[1]),Ne(F[2]),Ne(F[3])}function Xt(Mt){i.push(l[Mt*3+0]),i.push(l[Mt*3+1]),i.push(l[Mt*3+2])}function Ne(Mt){r.push(Mt.x),r.push(Mt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return T_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Xh[i.type]().fromJSON(i)),new s(n,t.options)}},w_={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Tt(r,a),new Tt(o,l),new Tt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],p=t[i*3+1],d=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Tt(a,1-l),new Tt(c,1-u),new Tt(f,1-d),new Tt(x,1-g)]:[new Tt(o,1-l),new Tt(h,1-u),new Tt(p,1-d),new Tt(m,1-g)]}};function T_(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Pr=class s extends bs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ol=class s extends _e{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Te(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new P,f=new Tt,p=new P,d=new P,x=new P,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,p.x=g*1,p.y=-m,p.z=g*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(d)}for(let v=0;v<=e;v++){let S=n+v*h*i,y=Math.sin(S),R=Math.cos(S);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*y,u.y=t[w].y,u.z=t[w].x*R,a.push(u.x,u.y,u.z),f.x=v/e,f.y=w/(t.length-1),o.push(f.x,f.y);let _=l[3*w+0]*y,b=l[3*w+1],L=l[3*w+0]*R;c.push(_,b,L)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){let y=S+v*t.length,R=y,w=y+t.length,_=y+t.length+1,b=y+1;r.push(R,w,b),r.push(_,b,w)}this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("uv",new te(o,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Ga=class s extends bs{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},yn=class s extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,p=[],d=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*f-a;for(let S=0;S<c;S++){let y=S*u-r;d.push(y,-v,0),x.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let S=v+c*g,y=v+c*(g+1),R=v+1+c*(g+1),w=v+1+c*g;p.push(S,y,w),p.push(y,R,w)}this.setIndex(p),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ll=class s extends _e{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/i,p=new P,d=new Tt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/e+1)/2,d.y=(p.y/e+1)/2,h.push(d.x,d.y)}u+=f}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let v=g+m,S=v,y=v+n+1,R=v+n+2,w=v+1;o.push(S,y,w),o.push(y,R,w)}}this.setIndex(o),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},cl=class s extends _e{constructor(t=new Ti([new Tt(0,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new te(i,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(a,2));function c(h){let u=i.length/3,f=h.extractPoints(e),p=f.shape,d=f.holes;wi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let v=d[m];wi.isClockWise(v)===!0&&(d[m]=v.reverse())}let x=wi.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let v=d[m];p=p.concat(v)}for(let m=0,g=p.length;m<g;m++){let v=p[m];i.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){let v=x[m],S=v[0]+u,y=v[1]+u,R=v[2]+u;n.push(S,y,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return A_(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function A_(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Js=class s extends _e{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,f=new P,p=[],d=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],S=g/n,y=a+S*o,R=t*Math.cos(y),w=Math.sqrt(t*t-R*R),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let L=b/e,C=i+L*r;u.x=-w*Math.cos(C),u.y=R,u.z=w*Math.sin(C),d.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(L+_,1-S),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let S=h[g][v+1],y=h[g][v],R=h[g+1][v],w=h[g+1][v+1];(g!==0||a>0)&&p.push(S,y,w),(g!==n-1||l<Math.PI)&&p.push(y,R,w)}this.setIndex(p),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},hl=class s extends bs{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Lr=class s extends _e{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],f=new P,p=new P,d=new P;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=i;g++){let v=g/i*r;p.x=(t+e*Math.cos(m))*Math.cos(v),p.y=(t+e*Math.cos(m))*Math.sin(v),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(g/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,v=(i+1)*(x-1)+m-1,S=(i+1)*(x-1)+m,y=(i+1)*x+m;l.push(g,v,y),l.push(v,S,y)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ul=class s extends _e{constructor(t=1,e=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new P,f=new P,p=new P,d=new P,x=new P,m=new P,g=new P;for(let S=0;S<=n;++S){let y=S/n*r*Math.PI*2;v(y,r,a,t,p),v(y+.01,r,a,t,d),m.subVectors(d,p),g.addVectors(d,p),x.crossVectors(m,g),g.crossVectors(x,m),x.normalize(),g.normalize();for(let R=0;R<=i;++R){let w=R/i*Math.PI*2,_=-e*Math.cos(w),b=e*Math.sin(w);u.x=p.x+(_*g.x+b*x.x),u.y=p.y+(_*g.y+b*x.y),u.z=p.z+(_*g.z+b*x.z),l.push(u.x,u.y,u.z),f.subVectors(u,p).normalize(),c.push(f.x,f.y,f.z),h.push(S/n),h.push(R/i)}}for(let S=1;S<=n;S++)for(let y=1;y<=i;y++){let R=(i+1)*(S-1)+(y-1),w=(i+1)*S+(y-1),_=(i+1)*S+y,b=(i+1)*(S-1)+y;o.push(R,w,b),o.push(w,_,b)}this.setIndex(o),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2));function v(S,y,R,w,_){let b=Math.cos(S),L=Math.sin(S),C=R/y*S,O=Math.cos(C);_.x=w*(2+O)*.5*b,_.y=w*(2+O)*L*.5,_.z=w*Math.sin(C)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Ts=class s extends _e{constructor(t=new za(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new Tt,h=new P,u=[],f=[],p=[],d=[];x(),this.setIndex(d),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(p,2));function x(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),v(),g()}function m(S){h=t.getPointAt(S/e,h);let y=a.normals[S],R=a.binormals[S];for(let w=0;w<=i;w++){let _=w/i*Math.PI*2,b=Math.sin(_),L=-Math.cos(_);l.x=L*y.x+b*R.x,l.y=L*y.y+b*R.y,l.z=L*y.z+b*R.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=e;S++)for(let y=1;y<=i;y++){let R=(i+1)*(S-1)+(y-1),w=(i+1)*S+(y-1),_=(i+1)*S+y,b=(i+1)*(S-1)+y;d.push(R,w,b),d.push(w,_,b)}}function v(){for(let S=0;S<=e;S++)for(let y=0;y<=i;y++)c.x=S/e,c.y=y/i,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Xh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},fl=class extends _e{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new P,r=new P;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,p=u.count;for(let d=f,x=Math.min(o.count,f+p);d<x;d+=3)for(let m=0;m<3;m++){let g=o.getX(d+m),v=o.getX(d+(m+1)%3);i.fromBufferAttribute(a,g),r.fromBufferAttribute(a,v),Am(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),Am(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new te(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Am(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var Em=Object.freeze({__proto__:null,BoxGeometry:Xs,CapsuleGeometry:Rr,CircleGeometry:Ko,ConeGeometry:Ys,CylinderGeometry:qs,DodecahedronGeometry:$o,EdgesGeometry:Qo,ExtrudeGeometry:ws,IcosahedronGeometry:Pr,LatheGeometry:ol,OctahedronGeometry:Ga,PlaneGeometry:yn,PolyhedronGeometry:bs,RingGeometry:ll,ShapeGeometry:cl,SphereGeometry:Js,TetrahedronGeometry:hl,TorusGeometry:Lr,TorusKnotGeometry:ul,TubeGeometry:Ts,WireframeGeometry:fl}),dl=class extends wn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Nt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function qr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Rm(i))i.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Rm(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Jn(s){let t={};for(let e=0;e<s.length;e++){let n=qr(s[e]);for(let i in n)t[i]=n[i]}return t}function Rm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function E_(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ap(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ve.workingColorSpace}var op={clone:qr,merge:Jn},R_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends wn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R_,this.fragmentShader=C_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qr(t.uniforms),this.uniformsGroups=E_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Nt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Tt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Xe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ce().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ae().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ka=class extends Mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Va=class extends wn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cs,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pl=class extends Va{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Te(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},ml=class extends wn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Nt(16777215),this.specular=new Nt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cs,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=$a,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Dr=class extends wn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Nt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cs,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gl=class extends wn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cs,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},xl=class extends wn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cs,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=$a,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ha=class extends wn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wa=class extends wn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},_l=class extends wn{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Nt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cs,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}},vl=class extends Bn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Oi(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function va(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function tg(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function ld(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let l=0;l!==t;++l)i[a++]=s[o+l]}return i}function eg(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}function I_(s,t,e,n,i=30){let r=s.clone();r.name=t;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],f=[];for(let p=0;p<c.times.length;++p){let d=c.times[p]*i;if(!(d<e||d>=n)){u.push(c.times[p]);for(let x=0;x<h;++x)f.push(c.values[p*h+x])}}u.length!==0&&(c.times=Oi(u,c.times.constructor),c.values=Oi(f,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function P_(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let a=0;a<i;++a){let o=e.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,p=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=p/3);let d=o.times.length-1,x;if(r<=o.times[0]){let g=h,v=u-h;x=o.values.slice(g,v)}else if(r>=o.times[d]){let g=d*u+h,v=g+u-h;x=o.values.slice(g,v)}else{let g=o.createInterpolant();g.evaluate(r),x=g.resultBuffer.slice()}l==="quaternion"&&new vn().fromArray(x).normalize().conjugate().toArray(x);let m=c.times.length;for(let g=0;g<m;++g)if(l==="quaternion")for(let v=0;v<p;v+=4){let S=g*p+v;vn.multiplyQuaternionsFlat(c.values,S,x,0,c.values,S)}else{let v=g*p+f,S=p-f*2;for(let y=0;y<S;++y)c.values[v+y]-=x[y]}}return s.blendMode=tf,s}var qh=class{static convertArray(t,e){return Oi(t,e)}static isTypedArray(t){return V0(t)}static hasTangents(t){return va(t)}static getKeyframeOrder(t){return tg(t)}static sortedArray(t,e,n){return ld(t,e,n)}static flattenJSON(t,e,n,i){eg(t,e,n,i)}static subclip(t,e,n,i,r=30){return I_(t,e,n,i,r)}static makeClipAdditive(t,e=0,n=t,i=30){return P_(t,e,n,i)}},As=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yl=class extends As{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zs,endingEnd:zs}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Os:r=t,o=2*e-n;break;case wa:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Os:a=t,l=2*n-e;break;case wa:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-e)/(i-e),x=d*d,m=x*d,g=-f*m+2*f*x-f*d,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*d+1,S=(-1-p)*m+(1.5+p)*x+.5*d,y=p*m-p*x;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+v*a[c+R]+S*a[l+R]+y*a[u+R];return r}},Xa=class extends As{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Ml=class extends As{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Sl=class extends As{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-e)/(i-e),x=1-d;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*d;return r}let f=o*2,p=t-1;for(let d=0;d!==o;++d){let x=a[c+d],m=a[l+d],g=p*f+d*2,v=u[g],S=u[g+1],y=t*f+d*2,R=h[y],w=h[y+1],_=D_(n,e,v,R,i);r[d]=ng(_,x,S,w,m)}return r}};function ng(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function L_(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function D_(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=ng(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=L_(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ni=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Oi(e,this.TimeBufferType),this.values=Oi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Oi(t.times,Array),values:Oi(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),va(t.settings)&&(n.settings={inTangents:Oi(t.settings.inTangents,Array),outTangents:Oi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Sl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ba:e=this.InterpolantFactoryMethodDiscrete;break;case Go:e=this.InterpolantFactoryMethodLinear;break;case Ro:e=this.InterpolantFactoryMethodSmooth;break;case Rh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ba;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return Ro;case this.InterpolantFactoryMethodBezier:return Rh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;va(this.settings)&&(Cm(this.settings.inTangents,t),Cm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;va(this.settings)&&(Im(this.settings.inTangents,t),Im(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(pe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(pe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){pe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){pe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&V0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){pe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ro,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,f=u-n,p=u+n;for(let d=0;d!==n;++d){let x=e[u+d];if(x!==e[f+d]||x!==e[p+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,va(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Cm(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Im(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Go;var rs=class extends ni{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=ba;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends ni{constructor(t,e,n,i){super(t,e,n,i)}};qa.prototype.ValueTypeName="color";var Nr=class extends ni{constructor(t,e,n,i){super(t,e,n,i)}};Nr.prototype.ValueTypeName="number";var bl=class extends As{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)vn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ur=class extends ni{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}};Ur.prototype.ValueTypeName="quaternion";Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends ni{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=ba;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends ni{constructor(t,e,n,i){super(t,e,n,i)}};Ya.prototype.ValueTypeName="vector";var js=class{constructor(t="",e=-1,n=[],i=Sc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Ci(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(U_(n[a]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(ni.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=tg(l);l=ld(l,1,h),c=ld(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Nr(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function N_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Nr;case"vector":case"vector2":case"vector3":case"vector4":return Ya;case"color":return qa;case"quaternion":return Ur;case"bool":case"boolean":return rs;case"string":return as}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function U_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=N_(s.type);if(s.times===void 0){let n=[],i=[];eg(s.keys,n,i,"value"),s.times=n,s.values=i}let e;return t.parse!==void 0?e=t.parse(s):e=new t(s.name,s.times,s.values,s.interpolation),va(s.settings)&&(e.settings={inTangents:Oi(s.settings.inTangents,Float32Array),outTangents:Oi(s.settings.outTangents,Float32Array)}),e}var Bi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Pm(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Pm(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Pm(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Za=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lp=new Za,kn=class{constructor(t){this.manager=t!==void 0?t:lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};kn.DEFAULT_MATERIAL_NAME="__DEFAULT";var _s={},cd=class extends Error{constructor(t,e){super(t),this.response=e}},Ai=class extends kn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Bi.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(_s[t]!==void 0){_s[t].push({onLoad:e,onProgress:n,onError:i});return}_s[t]=[],_s[t].push({onLoad:e,onProgress:n,onError:i});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=_s[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,d=p!==0,x=0,m=new ReadableStream({start(g){v();function v(){u.read().then(({done:S,value:y})=>{if(S)g.close();else{x+=y.byteLength;let R=new ProgressEvent("progress",{lengthComputable:d,loaded:x,total:p});for(let w=0,_=h.length;w<_;w++){let b=h[w];b.onProgress&&b.onProgress(R)}g.enqueue(y),v()}},S=>{g.error(S)})}}});return new Response(m)}else throw new cd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(d=>p.decode(d))}}}).then(c=>{Bi.add(`file:${t}`,c);let h=_s[t];delete _s[t];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=_s[t];if(h===void 0)throw this.manager.itemError(t),c;delete _s[t];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Yh=class extends kn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new Ai(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):pe(l),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=js.parse(t[n]);e.push(i)}return e}},Zh=class extends kn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=[],o=new Er,l=new Ai(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(t[u],function(f){let p=r.parse(f,!0);a[u]={width:p.width,height:p.height,format:p.format,mipmaps:p.mipmaps},c+=1,c===6&&(p.mipmapCount===1&&(o.minFilter=We),o.image=a,o.format=p.format,o.needsUpdate=!0,e&&e(o))},n,i)}if(Array.isArray(t))for(let u=0,f=t.length;u<f;++u)h(u);else l.load(t,function(u){let f=r.parse(u,!0);if(f.isCubemap){let p=f.mipmaps.length/f.mipmapCount;for(let d=0;d<p;d++){a[d]={mipmaps:[]};for(let x=0;x<f.mipmapCount;x++)a[d].mipmaps.push(f.mipmaps[d*f.mipmapCount+x]),a[d].format=f.format,a[d].width=f.width,a[d].height=f.height}o.image=a}else o.image.width=f.width,o.image.height=f.height,o.mipmaps=f.mipmaps;f.mipmapCount===1&&(o.minFilter=We),o.format=f.format,o.needsUpdate=!0,e&&e(o)},n,i);return o}},da=new WeakMap,Ks=class extends kn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Bi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=da.get(a);u===void 0&&(u=[],da.set(a,u)),u.push({onLoad:e,onError:i})}return a}let o=Ea("img");function l(){h(),e&&e(this);let u=da.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}da.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),Bi.remove(`image:${t}`);let f=da.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(u)}da.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Bi.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},Jh=class extends kn{constructor(t){super(t)}load(t,e,n,i){let r=new Ws;r.colorSpace=hn;let a=new Ks(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(t[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}},jh=class extends kn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new Pn,o=new Ai(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):pe(h);return}r._applyTexData(a,c),e&&e(a,c)},n,i),a}createDataTexture(t){let e=new Pn;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:ti,t.wrapT=e.wrapT!==void 0?e.wrapT:ti,t.magFilter=e.magFilter!==void 0?e.magFilter:We,t.minFilter=e.minFilter!==void 0?e.minFilter:We,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=ls),e.mipmapCount===1&&(t.minFilter=We),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Kh=class extends kn{constructor(t){super(t)}load(t,e,n,i){let r=new gn,a=new Ks(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Xi=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},qi=class extends Xi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},jf=new Ae,Lm=new P,Dm=new P,Fr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Lm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lm),Dm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){jf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(jf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Bs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(jf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xh=new P,_h=new vn,es=new P,zr=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xh,_h,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xh,_h,es.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(xh,_h,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xh,_h,es.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Us=new P,Nm=new Tt,Um=new Tt,ln=class extends zr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Us.x,Us.y).multiplyScalar(-t/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Us.x,Us.y).multiplyScalar(-t/Us.z)}getViewSize(t,e){return this.getViewBounds(t,Nm,Um),e.subVectors(Um,Nm)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hd=class extends Fr{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=vr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},wl=class extends Xi{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new hd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},ud=class extends Fr{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},Tl=class extends Xi{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ud}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Or=class extends zr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fd=class extends Fr{constructor(){super(new Or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yi=class extends Xi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new fd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Al=class extends Xi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},El=class extends Xi{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t,e){return super.copy(t,e),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},Ja=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new P)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*i),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*n),e.addScaledVector(a[4],1.092548*(n*i)),e.addScaledVector(a[5],1.092548*(i*r)),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],1.092548*(n*r)),e.addScaledVector(a[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],2*.511664*i),e.addScaledVector(a[2],2*.511664*r),e.addScaledVector(a[3],2*.511664*n),e.addScaledVector(a[4],2*.429043*n*i),e.addScaledVector(a[5],2*.429043*i*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],2*.429043*n*r),e.addScaledVector(a[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},Rl=class extends Xi{constructor(t=new Ja,e=1){super(void 0,e),Gn('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=t}copy(t,e){return super.copy(t,e),this.sh.copy(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},Fm={},Cl=class s extends kn{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,a=new Ai(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):pe(l),r.manager.itemError(t)}},n,i)}parse(t){let e=this.createMaterialFromType(t.type);return e.fromJSON(t,this.textures),e}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let n={ShadowMaterial:dl,SpriteMaterial:Hs,RawShaderMaterial:ka,ShaderMaterial:Mn,PointsMaterial:is,MeshPhysicalMaterial:pl,MeshStandardMaterial:Va,MeshPhongMaterial:ml,MeshToonMaterial:Dr,MeshNormalMaterial:gl,MeshLambertMaterial:xl,MeshDepthMaterial:Ha,MeshDistanceMaterial:Wa,MeshBasicMaterial:Nn,MeshMatcapMaterial:_l,LineDashedMaterial:vl,LineBasicMaterial:Bn,Material:wn,...Fm}[t],i;return n===void 0?(Gn(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),i=new wn):i=new n,i}static registerMaterial(t,e){Fm[t]=e}},ja=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Br=class extends _e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Il=class extends Vs{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Pl=class extends kn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new Ai(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):pe(l),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(p,d){if(e[d]!==void 0)return e[d];let m=p.interleavedBuffers[d],g=r(p,m.buffer),v=_a(m.type,g),S;return m.isInstancedInterleavedBuffer?S=new Il(v,m.stride,m.meshPerAttribute):S=new Vs(v,m.stride),S.uuid=m.uuid,m.usage!==void 0&&S.setUsage(m.usage),e[d]=S,S}function r(p,d){if(n[d]!==void 0)return n[d];let m=p.arrayBuffers[d],g=new Uint32Array(m).buffer;return n[d]=g,g}let a=t.isInstancedBufferGeometry?new Br:new _e;t.isInstancedBufferGeometry&&typeof t.instanceCount=="number"&&(a.instanceCount=t.instanceCount);let o=t.data.index;if(o!==void 0){let p=_a(o.type,o.array);a.setIndex(new Re(p,1))}let l=t.data.attributes;for(let p in l){let d=l[p],x;if(d.isInterleavedBufferAttribute){let m=i(t.data,d.data);x=new Ms(m,d.itemSize,d.offset,d.normalized)}else{let m=_a(d.type,d.array);d.isInstancedBufferAttribute?x=new mi(m,d.itemSize,d.normalized,d.meshPerAttribute):x=new Re(m,d.itemSize,d.normalized)}d.name!==void 0&&(x.name=d.name),d.usage!==void 0&&x.setUsage(d.usage),d.gpuType!==void 0&&(x.gpuType=d.gpuType),a.setAttribute(p,x)}let c=t.data.morphAttributes;if(c)for(let p in c){let d=c[p],x=[];for(let m=0,g=d.length;m<g;m++){let v=d[m],S;if(v.isInterleavedBufferAttribute){let y=i(t.data,v.data);S=new Ms(y,v.itemSize,v.offset,v.normalized)}else{let y=_a(v.type,v.array);S=new Re(y,v.itemSize,v.normalized)}v.name!==void 0&&(S.name=v.name),v.usage!==void 0&&S.setUsage(v.usage),v.gpuType!==void 0&&(S.gpuType=v.gpuType),x.push(S)}a.morphAttributes[p]=x}t.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let u=t.data.groups||t.data.drawcalls||t.data.offsets;if(u!==void 0)for(let p=0,d=u.length;p!==d;++p){let x=u[p],m=x.count===null?1/0:x.count;a.addGroup(x.start,m,x.materialIndex)}let f=t.data.boundingSphere;return f!==void 0&&(a.boundingSphere=new bn().fromJSON(f)),t.name&&(a.name=t.name),t.userData&&(a.userData=t.userData),a}},Kf={},$h=class extends kn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=this.path===""?ja.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;let o=new Ai(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),pe("ObjectLoader: Can't parse "+t+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),pe("ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?ja.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new Ai(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(t,e),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+t+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(o)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),a=this.parseImages(t.images,function(){e!==void 0&&e(c)}),o=this.parseTextures(t.textures,a),l=this.parseMaterials(t.materials,o),c=this.parseObject(t.object,r,l,o,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let u=!1;for(let f in a)if(a[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,i,o,a,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(t,e){Kf[t]=e}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new Ti().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=new qo().fromJSON(t[r],i);n[o.uuid]=o}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new Pl;for(let r=0,a=t.length;r<a;r++){let o,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in Em?o=Em[l.type].fromJSON(l,e):l.type in Kf?o=Kf[l.type].fromJSON(l,e):ie(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new Cl;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){let l=t[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=js.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:_a(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new Za(e);r=new Ks(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let u=t[c],f=u.url;if(Array.isArray(f)){let p=[];for(let d=0,x=f.length;d<x;d++){let m=f[d],g=o(m);g!==null&&(g instanceof HTMLImageElement?p.push(g):p.push(new Pn(g.data,g.width,g.height)))}i[u.uuid]=new pi(p)}else{let p=o(u.url);i[u.uuid]=new pi(p)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:_a(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){i=new Ks(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){let l=t[a],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u],d=await r(p);d!==null&&(d instanceof HTMLImageElement?h.push(d):h.push(new Pn(d.data,d.width,d.height)))}n[l.uuid]=new pi(h)}else{let h=await r(l.url);n[l.uuid]=new pi(h)}}}return n}parseTextures(t,e){function n(r,a){return typeof r=="number"?r:(ie("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=t[r];o.image===void 0&&ie('ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&ie("ObjectLoader: Undefined image",o.image);let l=e[o.image],c=l.data,h;Array.isArray(c)?(h=new Ws,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new Pn:h=new gn,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,F_)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],zm),h.wrapT=n(o.wrap[1],zm)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,Om)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,Om)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(t,e,n,i,r){let a;function o(f){return e[f]===void 0&&ie("ObjectLoader: Undefined geometry",f),e[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){let p=[];for(let d=0,x=f.length;d<x;d++){let m=f[d];n[m]===void 0&&ie("ObjectLoader: Undefined material",m),p.push(n[m])}return p}return n[f]===void 0&&ie("ObjectLoader: Undefined material",f),n[f]}}function c(f){return i[f]===void 0&&ie("ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(t.type){case"Scene":a=new ki,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new Nt(t.background):a.background=c(t.background)),t.environment!==void 0&&(a.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new Ho(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new Vo(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(a.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&a.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":a=new ln(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new Or(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new Al(t.color,t.intensity);break;case"DirectionalLight":a=new Yi(t.color,t.intensity),a.target=t.target||"";break;case"PointLight":a=new Tl(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new El(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new wl(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),a.target=t.target||"",t.map!==void 0&&(a.map=c(t.map));break;case"HemisphereLight":a=new qi(t.color,t.groundColor,t.intensity);break;case"LightProbe":let f=new Ja().fromArray(t.sh);a=new Rl(f,t.intensity);break;case"SkinnedMesh":h=o(t.geometry),u=l(t.material),a=new Xo(h,u),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":h=o(t.geometry),u=l(t.material),a=new Ie(h,u);break;case"InstancedMesh":h=o(t.geometry),u=l(t.material);let p=t.count,d=t.instanceMatrix,x=t.instanceColor;a=new Yo(h,u,p),a.instanceMatrix=new mi(new Float32Array(d.array),16),x!==void 0&&(a.instanceColor=new mi(new Float32Array(x.array),x.itemSize)),t.morphTexture!==void 0&&(a.morphTexture=c(t.morphTexture.uuid));break;case"BatchedMesh":h=o(t.geometry),u=l(t.material),a=new Zo(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,u),a.geometry=h,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._geometryInfo=t.geometryInfo.map(m=>{let g=null,v=null;return m.boundingBox!==void 0&&(g=new In().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(v=new bn().fromJSON(m.boundingSphere)),{...m,boundingBox:g,boundingSphere:v}}),a._instanceInfo=t.instanceInfo,a._availableInstanceIds=t.availableInstanceIds.slice().sort((m,g)=>m-g),a._availableGeometryIds=t.availableGeometryIds.slice().sort((m,g)=>m-g),a._nextIndexStart=t.nextIndexStart,a._nextVertexStart=t.nextVertexStart,a._geometryCount=t.geometryCount,a._maxInstanceCount=t.maxInstanceCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._matricesTexture=c(t.matricesTexture.uuid),a._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(a._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(a.boundingSphere=new bn().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(a.boundingBox=new In().fromJSON(t.boundingBox));break;case"LOD":a=new Wo;break;case"Line":a=new Vi(o(t.geometry),l(t.material));break;case"LineLoop":a=new Jo(o(t.geometry),l(t.material));break;case"LineSegments":a=new gi(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":a=new Hi(o(t.geometry),l(t.material));break;case"Sprite":a=new Ar(l(t.material)),t.center!==void 0&&a.center.fromArray(t.center);break;case"Group":a=new nn;break;case"Bone":a=new Ia;break;default:a=new Qe}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.pivot!==void 0&&(a.pivot=new P().fromArray(t.pivot)),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate),t.up!==void 0&&a.up.fromArray(t.up),t.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),t.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=t.morphTargetInfluences.slice()),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(a.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=t.shadow.autoUpdate),t.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=t.shadow.blurSamples),t.shadow.focus!==void 0&&(a.shadow.focus=t.shadow.focus),t.shadow.aspect!==void 0&&(a.shadow.aspect=t.shadow.aspect),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.mapType!==void 0&&(a.shadow.mapType=t.shadow.mapType),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.static!==void 0&&(a.static=t.static),t.count!==void 0&&(a.count=t.count),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){let f=t.children;for(let p=0;p<f.length;p++)a.add(this.parseObject(f[p],e,n,i,r))}if(t.animations!==void 0){let f=t.animations;for(let p=0;p<f.length;p++){let d=f[p];a.animations.push(r[d])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate),t.transition!==void 0&&(a.transition=t.transition);let f=t.levels;for(let p=0;p<f.length;p++){let d=f[p],x=a.getObjectByProperty("uuid",d.object);x!==void 0&&a.addLevel(x,d.distance,d.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?ie("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new Qe}})}},F_={UVMapping:Ol,CubeReflectionMapping:Ei,CubeRefractionMapping:os,EquirectangularReflectionMapping:Hr,EquirectangularRefractionMapping:Wr},zm={RepeatWrapping:Ma,ClampToEdgeWrapping:ti,MirroredRepeatWrapping:Sa},Om={NearestFilter:en,NearestMipmapNearestFilter:Qa,NearestMipmapLinearFilter:Bl,LinearFilter:We,LinearMipmapNearestFilter:Yu,LinearMipmapLinearFilter:ls},$f=new WeakMap,Qh=class extends kn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ie("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ie("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Bi.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{$f.has(a)===!0?(i&&i($f.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Bi.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),$f.set(l,c),Bi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Bi.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},vh,Ka=class{static getContext(){return vh===void 0&&(vh=new(window.AudioContext||window.webkitAudioContext)),vh}static setContext(t){vh=t}},tu=class extends kn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new Ai(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){try{let c=l.slice(0),h=Ka.getContext(),u=t+"#decode";r.manager.itemStart(u),h.decodeAudioData(c,function(f){e(f),r.manager.itemEnd(u)}).catch(function(f){o(f),r.manager.itemEnd(u)})}catch(c){o(c)}},n,i);function o(l){i?i(l):pe(l),r.manager.itemError(t)}}},Bm=new Ae,Gm=new Ae,ur=new Ae,eu=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new ln,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new ln,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,ur.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,a=e.near*Math.tan(xr*e.fov*.5)/e.zoom,o,l;Gm.elements[12]=-i,Bm.elements[12]=i,o=-a*e.aspect+r,l=a*e.aspect+r,ur.elements[0]=2*e.near/(l-o),ur.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(ur),o=-a*e.aspect-r,l=a*e.aspect-r,ur.elements[0]=2*e.near/(l-o),ur.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(ur)}this.cameraL.matrix.copy(t.matrixWorld).multiply(Gm),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(t.matrixWorld).multiply(Bm),this.cameraR.matrixWorldNeedsUpdate=!0}},pa=-90,ma=1,Gr=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ln(pa,ma,t,e);i.layers=this.layers,this.add(i);let r=new ln(pa,ma,t,e);r.layers=this.layers,this.add(r);let a=new ln(pa,ma,t,e);a.layers=this.layers,this.add(a);let o=new ln(pa,ma,t,e);o.layers=this.layers,this.add(o);let l=new ln(pa,ma,t,e);l.layers=this.layers,this.add(l);let c=new ln(pa,ma,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===oi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Ll=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Dl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=z_.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function z_(){this._document.hidden===!1&&this.reset()}var fr=new P,Qf=new vn,O_=new P,dr=new P,pr=new P,nu=class extends Qe{constructor(){super(),this.type="AudioListener",this.context=Ka.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Dl}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t),this._timer.update();let e=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(fr,Qf,O_),dr.set(0,0,-1).applyQuaternion(Qf),pr.set(0,1,0).applyQuaternion(Qf),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(fr.x,n),e.positionY.linearRampToValueAtTime(fr.y,n),e.positionZ.linearRampToValueAtTime(fr.z,n),e.forwardX.linearRampToValueAtTime(dr.x,n),e.forwardY.linearRampToValueAtTime(dr.y,n),e.forwardZ.linearRampToValueAtTime(dr.z,n),e.upX.linearRampToValueAtTime(pr.x,n),e.upY.linearRampToValueAtTime(pr.y,n),e.upZ.linearRampToValueAtTime(pr.z,n)}else e.setPosition(fr.x,fr.y,fr.z),e.setOrientation(dr.x,dr.y,dr.z,pr.x,pr.y,pr.z)}},Nl=class extends Qe{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){ie("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){ie("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){ie("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){ie("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){ie("Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(ie("Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){ie("Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(ie("Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},mr=new P,km=new vn,B_=new P,gr=new P,iu=class extends Nl{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(mr,km,B_),gr.set(0,0,1).applyQuaternion(km);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(mr.x,n),e.positionY.linearRampToValueAtTime(mr.y,n),e.positionZ.linearRampToValueAtTime(mr.z,n),e.orientationX.linearRampToValueAtTime(gr.x,n),e.orientationY.linearRampToValueAtTime(gr.y,n),e.orientationZ.linearRampToValueAtTime(gr.z,n)}else e.setPosition(mr.x,mr.y,mr.z),e.setOrientation(gr.x,gr.y,gr.z)}},su=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},Ul=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,a;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,a=i;r!==a;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,i){vn.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let a=this._workIndex*r;vn.multiplyQuaternionsFlat(t,a,t,e,t,n),vn.slerpFlat(t,e,t,e,t,a,i)}_lerp(t,e,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[n+o]*i}}_lerpAdditive(t,e,n,i,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[n+a]*i}}},cp="\\[\\]\\.:\\/",G_=new RegExp("["+cp+"]","g"),hp="[^"+cp+"]",k_="[^"+cp.replace("\\.","")+"]",V_=/((?:WC+[\/:])*)/.source.replace("WC",hp),H_=/(WCOD+)?/.source.replace("WCOD",k_),W_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hp),X_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hp),q_=new RegExp("^"+V_+H_+W_+X_+"$"),Y_=["material","materials","bones","map"],yh=["__proto__","constructor","prototype"],dd=class{constructor(t,e,n){let i=n||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},$e=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(G_,"")}static parseTrackName(t){let e=q_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Y_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(yh.includes(n)||yh.includes(e.objectIndex)||yh.includes(i)||yh.includes(r)){pe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;pe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){pe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=dd;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ru=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Ci(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,l=t.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],p=f.uuid,d=e[p];if(d===void 0){d=l++,e[p]=d,t.push(f);for(let x=0,m=a;x!==m;++x)r[x].push(new $e(f,n[x],i[x]))}else if(d<c){o=t[d];let x=--c,m=t[x];e[m.uuid]=d,t[d]=m,e[p]=x,t[x]=f;for(let g=0,v=a;g!==v;++g){let S=r[g],y=S[x],R=S[d];S[d]=y,R===void 0&&(R=new $e(f,n[g],i[g])),S[x]=R}}else t[d]!==o&&pe("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let u=r++,f=t[u];e[f.uuid]=h,t[h]=f,e[c]=u,t[u]=l;for(let p=0,d=i;p!==d;++p){let x=n[p],m=x[u],g=x[h];x[h]=m,x[u]=g}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=t.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,u=e[h];if(u!==void 0)if(delete e[h],u<r){let f=--r,p=t[f],d=--a,x=t[d];u!==f&&(e[p.uuid]=u),t[u]=p,f!==d&&(e[x.uuid]=f),t[f]=x,t.pop();for(let m=0,g=i;m!==g;++m){let v=n[m],S=v[f],y=v[d];v[u]=S,v[f]=y,v.pop()}}else{let f=--a,p=t[f];u!==f&&(e[p.uuid]=u),t[u]=p,t.pop();for(let d=0,x=i;d!==x;++d){let m=n[d];m[u]=m[f],m.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[t]=i,a.push(t),o.push(e),r.push(u);for(let f=h,p=l.length;f!==p;++f){let d=l[f];u[f]=new $e(d,t,e)}return u}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=i[o];e[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},Fl=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:zs,endingEnd:zs};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=kd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,r=t._clip.duration,a=r/i,o=i/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case tf:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Sc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,a=n===Vd;if(t===0)return r===-1?i:a&&(r&1)===1?e-i:i;if(n===Gd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=e||i<0){let o=Math.floor(i/e);i-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings,r=i.endingStart,a=i.endingEnd;if(n?(i.endingStart=Os,i.endingEnd=Os):(t?i.endingStart=this.zeroSlopeAtStart?Os:zs:i.endingStart=wa,e?i.endingEnd=this.zeroSlopeAtEnd?Os:zs:i.endingEnd=wa),i.endingStart!==r||i.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=n,this}},Z_=new Float32Array(1),au=class extends li{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let f=i[u],p=f.name,d=h.get(p);if(d!==void 0)++d.referenceCount,a[u]=d;else{if(d=a[u],d!==void 0){d._cacheIndex===null&&(++d.referenceCount,this._addInactiveBinding(d,l,p));continue}let x=e&&e._propertyBindings[u].binding.parsedPath;d=new Ul($e.create(n,p,x),f.ValueTypeName,f.getValueSize()),++d.referenceCount,this._addInactiveBinding(d,l,p),a[u]=d}o[u].resultBuffer=d.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,a=r.get(e);if(a===void 0)a={knownActions:[t],actionByRoot:new Map},t._byClipCacheIndex=0,r.set(e,a);else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),a.actionByRoot.set(n,t)}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=o.actionByRoot,f=(t._localRoot||this._root).uuid;u.delete(f),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i.get(e);a===void 0&&(a=new Map,i.set(e,a)),a.set(n,t),t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(i),l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),o.delete(r),o.size===0&&a.delete(i)}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Xa(new Float32Array(2),new Float32Array(2),1,Z_),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,a=typeof t=="string"?js.findByName(i,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Sc),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Fl(this,a,e,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?js.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(i)||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(e);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let i=this._bindingsByRootAndName,r=i.get(e);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},ou=class extends Ca{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new Mr(null,t,e,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(i)}},lu=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},J_=0,cu=class extends li{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:J_++}),this.name="",this.usage=bc,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=e[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},hu=class{constructor(t,e,n,i,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=a,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},Vm=new Ae,$s=class{constructor(t,e,n=0,i=1/0){this.ray=new Ss(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):pe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vm),this}intersectObject(t,e=!0,n=[]){return pd(t,this,n,e),n.sort(Hm),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)pd(t[i],this,n,e);return n.sort(Hm),n}};function Hm(s,t){return s.distance-t.distance}function pd(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)pd(r[a],t,e,!0)}}var uu=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ie("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},fu=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Te(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Te(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},du=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},mp=class mp{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};mp.prototype.isMatrix2=!0;var pu=mp,Wm=new Tt,zl=class{constructor(t=new Tt(1/0,1/0),e=new Tt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wm.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wm).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Xm=new P,Mh=new P,ga=new P,xa=new P,td=new P,j_=new P,K_=new P,mu=class{constructor(t=new P,e=new P){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Xm.subVectors(t,this.start),Mh.subVectors(this.end,this.start);let n=Mh.dot(Mh);if(n===0)return 0;let r=Mh.dot(Xm)/n;return e&&(r=Te(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=j_,n=K_){let i=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;ga.subVectors(c,o),xa.subVectors(h,l),td.subVectors(o,l);let u=ga.dot(ga),f=xa.dot(xa),p=xa.dot(td);if(u<=i&&f<=i)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(u<=i)r=0,a=p/f,a=Te(a,0,1);else{let d=ga.dot(td);if(f<=i)a=0,r=Te(-d/u,0,1);else{let x=ga.dot(xa),m=u*f-x*x;m!==0?r=Te((x*p-d*f)/m,0,1):r=0,a=(x*r+p)/f,a<0?(a=0,r=Te(-d/u,0,1)):a>1&&(a=1,r=Te((x-d)/u,0,1))}}return e.copy(o).addScaledVector(ga,r),n.copy(l).addScaledVector(xa,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},qm=new P,gu=class extends Qe{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new _e,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new te(i,3));let r=new Bn({fog:!1,toneMapped:!1});this.cone=new gi(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),qm.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(qm),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Fs=new P,Sh=new Ae,ed=new Ae,xu=class extends gi{constructor(t){let e=ig(t),n=new _e,i=[],r=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new te(i,3)),n.setAttribute("color",new te(r,3));let a=new Bn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let o=new Nt(255),l=new Nt(65280);this.setColors(o,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");ed.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){let o=e[r];o.parent&&o.parent.isBone&&(Sh.multiplyMatrices(ed,o.matrixWorld),Fs.setFromMatrixPosition(Sh),i.setXYZ(a,Fs.x,Fs.y,Fs.z),Sh.multiplyMatrices(ed,o.parent.matrixWorld),Fs.setFromMatrixPosition(Sh),i.setXYZ(a+1,Fs.x,Fs.y,Fs.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,t.r,t.g,t.b),i.setXYZ(r+1,e.r,e.g,e.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function ig(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push(...ig(s.children[e]));return t}var _u=class extends Ie{constructor(t,e,n){let i=new Js(e,4,2),r=new Nn({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},$_=new P,Ym=new Nt,Zm=new Nt,vu=class extends Qe{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Ga(e);i.rotateY(Math.PI*.5),this.material=new Nn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new Re(a,3)),this.add(new Ie(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");Ym.copy(this.light.color),Zm.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?Ym:Zm;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),t.lookAt($_.setFromMatrixPosition(this.light.matrixWorld).negate())}},yu=class extends gi{constructor(t=10,e=10,n=4473924,i=8947848){n=new Nt(n),i=new Nt(i);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let f=0,p=0,d=-o;f<=e;f++,d+=a){l.push(-o,0,d,o,0,d),l.push(d,0,-o,d,0,o);let x=f===r?n:i;x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3}let h=new _e;h.setAttribute("position",new te(l,3)),h.setAttribute("color",new te(c,3));let u=new Bn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Mu=class extends gi{constructor(t=10,e=16,n=8,i=64,r=4473924,a=8947848){r=new Nt(r),a=new Nt(a);let o=[],l=[];if(e>1)for(let u=0;u<e;u++){let f=u/e*(Math.PI*2),p=Math.sin(f)*t,d=Math.cos(f)*t;o.push(0,0,0),o.push(p,0,d);let x=u&1?r:a;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let u=0;u<n;u++){let f=u&1?r:a,p=t-t/n*u;for(let d=0;d<i;d++){let x=d/i*(Math.PI*2),m=Math.sin(x)*p,g=Math.cos(x)*p;o.push(m,0,g),l.push(f.r,f.g,f.b),x=(d+1)/i*(Math.PI*2),m=Math.sin(x)*p,g=Math.cos(x)*p,o.push(m,0,g),l.push(f.r,f.g,f.b)}}let c=new _e;c.setAttribute("position",new te(o,3)),c.setAttribute("color",new te(l,3));let h=new Bn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Jm=new P,bh=new P,jm=new P,Su=class extends Qe{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new _e;i.setAttribute("position",new te([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new Bn({fog:!1,toneMapped:!1});this.lightPlane=new Vi(i,r),this.add(this.lightPlane),i=new _e,i.setAttribute("position",new te([0,0,0,0,0,1],3)),this.targetLine=new Vi(i,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Jm.setFromMatrixPosition(this.light.matrixWorld),bh.setFromMatrixPosition(this.light.target.matrixWorld),jm.subVectors(bh,Jm),this.lightPlane.lookAt(bh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(bh),this.targetLine.scale.z=jm.length()}},wh=new P,mn=new zr,bu=class extends gi{constructor(t){let e=new _e,n=new Bn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(d,x){l(d),l(x)}function l(d){i.push(0,0,0),r.push(0,0,0),a[d]===void 0&&(a[d]=[]),a[d].push(i.length/3-1)}e.setAttribute("position",new te(i,3)),e.setAttribute("color",new te(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new Nt(16755200),h=new Nt(16711680),u=new Nt(43775),f=new Nt(16777215),p=new Nt(3355443);this.setColors(c,h,u,f,p)}setColors(t,e,n,i,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,i=1,r,a;if(mn.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===oi)r=-1,a=1;else if(this.camera.coordinateSystem===Bs)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);_n("c",e,t,mn,0,0,r),_n("t",e,t,mn,0,0,a),_n("n1",e,t,mn,-n,-i,r),_n("n2",e,t,mn,n,-i,r),_n("n3",e,t,mn,-n,i,r),_n("n4",e,t,mn,n,i,r),_n("f1",e,t,mn,-n,-i,a),_n("f2",e,t,mn,n,-i,a),_n("f3",e,t,mn,-n,i,a),_n("f4",e,t,mn,n,i,a),_n("u1",e,t,mn,n*.7,i*1.1,r),_n("u2",e,t,mn,-n*.7,i*1.1,r),_n("u3",e,t,mn,0,i*2,r),_n("cf1",e,t,mn,-n,0,a),_n("cf2",e,t,mn,n,0,a),_n("cf3",e,t,mn,0,-i,a),_n("cf4",e,t,mn,0,i,a),_n("cn1",e,t,mn,-n,0,r),_n("cn2",e,t,mn,n,0,r),_n("cn3",e,t,mn,0,-i,r),_n("cn4",e,t,mn,0,i,r),t.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function _n(s,t,e,n,i,r,a){wh.set(i,r,a).unproject(n);let o=t[s];if(o!==void 0){let l=e.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],wh.x,wh.y,wh.z)}}var Th=new In,wu=class extends gi{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new _e;r.setIndex(new Re(n,1)),r.setAttribute("position",new Re(i,3)),super(r,new Bn({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Th.setFromObject(this.object),Th.isEmpty())return;let t=Th.min,e=Th.max,n=this.geometry.attributes.position,i=n.array;i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=t.x,i[4]=e.y,i[5]=e.z,i[6]=t.x,i[7]=t.y,i[8]=e.z,i[9]=e.x,i[10]=t.y,i[11]=e.z,i[12]=e.x,i[13]=e.y,i[14]=t.z,i[15]=t.x,i[16]=e.y,i[17]=t.z,i[18]=t.x,i[19]=t.y,i[20]=t.z,i[21]=e.x,i[22]=t.y,i[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Tu=class extends gi{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new _e;r.setIndex(new Re(n,1)),r.setAttribute("position",new te(i,3)),super(r,new Bn({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Au=class extends Vi{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new _e;a.setAttribute("position",new te(r,3)),a.computeBoundingSphere(),super(a,new Bn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new _e;l.setAttribute("position",new te(o,3)),l.computeBoundingSphere(),this.add(new Ie(l,new Nn({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Km=new P,Ah,nd,Eu=class extends Qe{constructor(t=new P(0,0,1),e=new P(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Ah===void 0&&(Ah=new _e,Ah.setAttribute("position",new te([0,0,0,0,1,0],3)),nd=new Ys(.5,1,5,1),nd.translate(0,-.5,0)),this.position.copy(e),this.line=new Vi(Ah,new Bn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ie(nd,new Nn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Km.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Km,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Ru=class extends gi{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new _e;i.setAttribute("position",new te(e,3)),i.setAttribute("color",new te(n,3));let r=new Bn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new Nt,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Cu=class{constructor(){this.type="ShapePath",this.color=new Nt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new Zs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,a){return this.currentPath.bezierCurveTo(t,e,n,i,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,u=c.length;for(let f=0,p=u-1;f<u;p=f++){let d=c[f],x=c[p];d.y>l.y!=x.y>l.y&&l.x<(x.x-d.x)*(l.y-d.y)/(x.y-d.y)+d.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new Tt);if(t(h,l))return h;let u=h.y,f=[],p=l.length;for(let d=0;d<p;d++){let x=l[d],m=l[(d+1)%p];if(x.y>u!=m.y>u){let g=x.x+(u-x.y)*(m.x-x.x)/(m.y-x.y);f.push(g)}}return f.length>1&&(f.sort((d,x)=>d-x),h.x=(f[0]+f[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(ie('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=wi.area(c);if(h===0)continue;let u=new zl;for(let f=0;f<c.length;f++)u.expandByPoint(c[f]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:e(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let f=r[u];if(f.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,f.points)){c.container=f.exclude?f.container:f,h=f.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Ti;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new Zs;h.curves=l.subPath.curves,c.holes.push(h)}return a}},Iu=class extends li{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},vs=Q_();function Q_(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function tv(s){Math.abs(s)>65504&&ie("DataUtils.toHalfFloat(): Value out of range."),s=Te(s,-65504,65504),vs.floatView[0]=s;let t=vs.uint32View[0],e=t>>23&511;return vs.baseTable[e]+((t&8388607)>>vs.shiftTable[e])}function ev(s){let t=s>>10;return vs.uint32View[0]=vs.mantissaTable[vs.offsetTable[t]+(s&1023)]+vs.exponentTable[t],vs.floatView[0]}var Pu=class{static toHalfFloat(t){return tv(t)}static fromHalfFloat(t){return ev(t)}};function nv(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function iv(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function sv(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function lf(s,t,e,n){let i=rv(n);switch(e){case $u:return s*t;case Hl:return s*t/i.components*i.byteLength;case to:return s*t/i.components*i.byteLength;case Es:return s*t*2/i.components*i.byteLength;case Wl:return s*t*2/i.components*i.byteLength;case Qu:return s*t*3/i.components*i.byteLength;case Dn:return s*t*4/i.components*i.byteLength;case Xl:return s*t*4/i.components*i.byteLength;case eo:case no:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case io:case so:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Yl:case Jl:return Math.max(s,16)*Math.max(t,8)/4;case ql:case Zl:return Math.max(s,8)*Math.max(t,8)/2;case jl:case Kl:case Ql:case tc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $l:case ro:case ec:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case sc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case rc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ac:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case oc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case lc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case cc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case hc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case uc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case fc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case dc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case pc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case mc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case gc:case xc:case _c:return Math.ceil(s/4)*Math.ceil(t/4)*16;case vc:case yc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ao:case Mc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rv(s){switch(s){case ii:case Zu:return{byteLength:1,components:1};case Xr:case Ju:case Ri:return{byteLength:2,components:1};case kl:case Vl:return{byteLength:2,components:4};case vi:case Gl:case Ln:return{byteLength:4,components:1};case ju:case Ku:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Lu=class{static contain(t,e){return nv(t,e)}static cover(t,e){return iv(t,e)}static fill(t){return sv(t)}static getByteLength(t,e,n,i){return lf(t,e,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Tg(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function av(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,h,u),l.onUploadCallback();let d;if(h instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=s.HALF_FLOAT;else if(h instanceof Uint16Array)d=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=s.SHORT;else if(h instanceof Uint32Array)d=s.UNSIGNED_INT;else if(h instanceof Int32Array)d=s.INT;else if(h instanceof Int8Array)d=s.BYTE;else if(h instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,u);else{f.sort(i);let p=0;for(let d=1;d<f.length;d++){let x=f[p],m=f[d];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,f[p]=m)}f.length=p+1;for(let d=0,x=f.length;d<x;d++){let m=f[d];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var ov=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lv=`#ifdef USE_ALPHAHASH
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
#endif`,cv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dv=`#ifdef USE_AOMAP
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
#endif`,pv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mv=`#ifdef USE_BATCHING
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
#endif`,gv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_v=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yv=`#ifdef USE_IRIDESCENCE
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
#endif`,Mv=`#ifdef USE_BUMPMAP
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
#endif`,Sv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ev=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Iv=`#define PI 3.141592653589793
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
} // validated`,Pv=`vec3 transformedNormal = objectNormal;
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
#endif`,Lv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fv="gl_FragColor = linearToOutputTexel( gl_FragColor );",zv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ov=`#ifdef USE_ENVMAP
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
#endif`,Bv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gv=`#ifdef USE_ENVMAP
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
#endif`,kv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vv=`#ifdef USE_ENVMAP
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
#endif`,Hv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yv=`#ifdef USE_GRADIENTMAP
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
}`,Zv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$v=`#ifdef USE_ANISOTROPY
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
#endif`,Qv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i1=`PhysicalMaterial material;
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
#endif`,s1=`uniform sampler2D dfgLUT;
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
}`,r1=`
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
#endif`,a1=`#if defined( RE_IndirectDiffuse )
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
#endif`,o1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,c1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g1=`#if defined( USE_POINTS_UV )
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
#endif`,x1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y1=`#if defined( USE_MORPHCOLORS )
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
#endif`,b1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E1=`#ifndef FLAT_SHADED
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
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,C1=`#ifdef USE_NORMALMAP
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
#endif`,P1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D1=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X1=`float getShadowMask() {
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
}`,q1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y1=`#ifdef USE_SKINNING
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
#endif`,Z1=`#ifdef USE_SKINNING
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
#endif`,j1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ty=`#ifdef USE_TRANSMISSION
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
#endif`,ey=`#ifdef USE_TRANSMISSION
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ay=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,oy=`uniform sampler2D t2D;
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cy=`uniform float backgroundBlurriness;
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`#include <common>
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
}`,dy=`#if DEPTH_PACKING == 3200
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
}`,py=`#define DISTANCE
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
}`,my=`#define DISTANCE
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`uniform float scale;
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
}`,vy=`uniform vec3 diffuse;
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
}`,yy=`#include <common>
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
}`,My=`uniform vec3 diffuse;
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
}`,Sy=`#define LAMBERT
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
}`,by=`#define LAMBERT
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
}`,wy=`#define MATCAP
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
}`,Ty=`#define MATCAP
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
}`,Ay=`#define NORMAL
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
}`,Ey=`#define NORMAL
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
}`,Ry=`#define PHONG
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
}`,Cy=`#define PHONG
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
}`,Iy=`#define STANDARD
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
}`,Py=`#define STANDARD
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
}`,Ly=`#define TOON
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
}`,Dy=`#define TOON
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
}`,Ny=`uniform float size;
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
}`,Uy=`uniform vec3 diffuse;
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
}`,Fy=`#include <common>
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
}`,zy=`uniform vec3 color;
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
}`,Oy=`uniform float rotation;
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
}`,By=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:ov,alphahash_pars_fragment:lv,alphamap_fragment:cv,alphamap_pars_fragment:hv,alphatest_fragment:uv,alphatest_pars_fragment:fv,aomap_fragment:dv,aomap_pars_fragment:pv,batching_pars_vertex:mv,batching_vertex:gv,begin_vertex:xv,beginnormal_vertex:_v,bsdfs:vv,iridescence_fragment:yv,bumpmap_pars_fragment:Mv,clipping_planes_fragment:Sv,clipping_planes_pars_fragment:bv,clipping_planes_pars_vertex:wv,clipping_planes_vertex:Tv,color_fragment:Av,color_pars_fragment:Ev,color_pars_vertex:Rv,color_vertex:Cv,common:Iv,defaultnormal_vertex:Pv,displacementmap_pars_vertex:Lv,displacementmap_vertex:Dv,emissivemap_fragment:Nv,emissivemap_pars_fragment:Uv,colorspace_fragment:Fv,colorspace_pars_fragment:zv,envmap_fragment:Ov,envmap_common_pars_fragment:Bv,envmap_pars_fragment:Gv,envmap_pars_vertex:kv,envmap_physical_pars_fragment:$v,envmap_vertex:Vv,fog_vertex:Hv,fog_pars_vertex:Wv,fog_fragment:Xv,fog_pars_fragment:qv,gradientmap_pars_fragment:Yv,lightmap_pars_fragment:Zv,lights_lambert_fragment:Jv,lights_lambert_pars_fragment:jv,lights_pars_begin:Kv,lights_toon_fragment:Qv,lights_toon_pars_fragment:t1,lights_phong_fragment:e1,lights_phong_pars_fragment:n1,lights_physical_fragment:i1,lights_physical_pars_fragment:s1,lights_fragment_begin:r1,lights_fragment_maps:a1,lights_fragment_end:o1,lightprobes_pars_fragment:l1,logdepthbuf_fragment:c1,logdepthbuf_pars_fragment:h1,logdepthbuf_pars_vertex:u1,logdepthbuf_vertex:f1,map_fragment:d1,map_pars_fragment:p1,map_particle_fragment:m1,map_particle_pars_fragment:g1,metalnessmap_fragment:x1,metalnessmap_pars_fragment:_1,morphinstance_vertex:v1,morphcolor_vertex:y1,morphnormal_vertex:M1,morphtarget_pars_vertex:S1,morphtarget_vertex:b1,normal_fragment_begin:w1,normal_fragment_maps:T1,normal_pars_fragment:A1,normal_pars_vertex:E1,normal_vertex:R1,normalmap_pars_fragment:C1,clearcoat_normal_fragment_begin:I1,clearcoat_normal_fragment_maps:P1,clearcoat_pars_fragment:L1,iridescence_pars_fragment:D1,opaque_fragment:N1,packing:U1,premultiplied_alpha_fragment:F1,project_vertex:z1,dithering_fragment:O1,dithering_pars_fragment:B1,roughnessmap_fragment:G1,roughnessmap_pars_fragment:k1,shadowmap_pars_fragment:V1,shadowmap_pars_vertex:H1,shadowmap_vertex:W1,shadowmask_pars_fragment:X1,skinbase_vertex:q1,skinning_pars_vertex:Y1,skinning_vertex:Z1,skinnormal_vertex:J1,specularmap_fragment:j1,specularmap_pars_fragment:K1,tonemapping_fragment:$1,tonemapping_pars_fragment:Q1,transmission_fragment:ty,transmission_pars_fragment:ey,uv_pars_fragment:ny,uv_pars_vertex:iy,uv_vertex:sy,worldpos_vertex:ry,background_vert:ay,background_frag:oy,backgroundCube_vert:ly,backgroundCube_frag:cy,cube_vert:hy,cube_frag:uy,depth_vert:fy,depth_frag:dy,distance_vert:py,distance_frag:my,equirect_vert:gy,equirect_frag:xy,linedashed_vert:_y,linedashed_frag:vy,meshbasic_vert:yy,meshbasic_frag:My,meshlambert_vert:Sy,meshlambert_frag:by,meshmatcap_vert:wy,meshmatcap_frag:Ty,meshnormal_vert:Ay,meshnormal_frag:Ey,meshphong_vert:Ry,meshphong_frag:Cy,meshphysical_vert:Iy,meshphysical_frag:Py,meshtoon_vert:Ly,meshtoon_frag:Dy,points_vert:Ny,points_frag:Uy,shadow_vert:Fy,shadow_frag:zy,sprite_vert:Oy,sprite_frag:By},lo=class extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ws(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Xs(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:qr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:tr});r.uniforms.tEquirect.value=e;let a=new Ie(i,r),o=e.minFilter;return e.minFilter===ls&&(e.minFilter=We),new Gr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},uf=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Gr(1,10,null),this._boxMesh=new Ie(new Xs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ei||t.mapping===os?(this._cubemapMaterial===null&&(this._cubemapMaterial=rg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ff(s,t,e){return new lo(s,{minFilter:ls,generateMipmaps:t,type:Ri,colorSpace:Ta,depthBuffer:e})}function co(s,t,e){return new Mn({name:s,uniforms:t,vertexShader:Oe.cube_vert,fragmentShader:e,side:Tn,blending:tr,depthTest:!1,depthWrite:!1})}function sg(s){return co(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rg(s){return co(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Gy=256,ag=256,ky=512,_p=class{constructor(t){this._cubeMapGenerator=new uf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(wc(6/r),16),Gy),o=Math.min(2*a,ag),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ff(a,!1,!1),n.texture.minFilter=We);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Vy());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Ei||t.mapping===os?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(wc(i),ag),ky);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ff(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Vy(){return co("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var oe={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ce}},envmap:{envMap:{value:null},envMapRotation:{value:new Ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ce},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0},uvTransform:{value:new Ce}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}}},ji={basic:{uniforms:Jn([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Jn([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Jn([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Jn([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Jn([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Jn([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Jn([oe.points,oe.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Jn([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Jn([oe.common,oe.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Jn([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Jn([oe.sprite,oe.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ce}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distance:{uniforms:Jn([oe.common,oe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distance_vert,fragmentShader:Oe.distance_frag},shadow:{uniforms:Jn([oe.lights,oe.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};ji.physical={uniforms:Jn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ce},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ce},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ce},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ce},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ce},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ce}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var cf={r:0,b:0,g:0},Hy=new Ae,Ag=new Ce;Ag.set(-1,0,0,0,1,0,0,0,1);function Wy(s,t,e,n,i,r){let a=new Nt(0),o=i===!0?0:1,l,c,h=null,u=0,f=null,p=new WeakMap,d=null;function x(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let _=w.mapping;(_===Ei||_===os||_===Hr||_===Wr)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(R):w=t.get(w)}return w}function m(R){let w=R.background,_=p.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(R,_));let b=R.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==b){let L=w.image;if(!(L&&(w.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;d===null&&(d=new _p(s)),_.renderTarget=d.fromTexture(w,b,_.renderTarget),_.texture!==w&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),w.addEventListener("dispose",_.onTextureDispose),_.texture=w),_.version=w.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function g(R){let w=!1,_=x(R);_===null?S(a,o):_&&_.isColor&&(S(_,1),w=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(R,w){let _=x(w);_&&_.isCubeTexture?(c===void 0&&(c=new Ie(new Xs(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:qr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hy.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ag),c.material.toneMapped=Ve.getTransfer(_.colorSpace)!==Ke,(h!==_||u!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ie(new yn(2,2),new Mn({name:"BackgroundMaterial",uniforms:qr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ve.getTransfer(_.colorSpace)!==Ke,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function S(R,w){R.getRGB(cf,ap(s)),e.buffers.color.setClear(cf.r,cf.g,cf.b,w,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(R,w=1){a.set(R),o=w,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,S(a,o)},render:g,addToRenderList:v,dispose:y}}function Xy(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(O,X,W,tt,nt){let dt=!1,it=u(O,tt,W,X);r!==it&&(r=it,c(r.object)),dt=p(O,tt,W,nt),dt&&d(O,tt,W,nt),nt!==null&&t.update(nt,s.ELEMENT_ARRAY_BUFFER),(dt||a)&&(a=!1,y(O,X,W,tt),nt!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function l(){return s.createVertexArray()}function c(O){return s.bindVertexArray(O)}function h(O){return s.deleteVertexArray(O)}function u(O,X,W,tt){let nt=tt.wireframe===!0,dt=n[X.id];dt===void 0&&(dt={},n[X.id]=dt);let it=O.isInstancedMesh===!0?O.id:0,vt=dt[it];vt===void 0&&(vt={},dt[it]=vt);let ut=vt[W.id];ut===void 0&&(ut={},vt[W.id]=ut);let yt=ut[nt];return yt===void 0&&(yt=f(l()),ut[nt]=yt),yt}function f(O){let X=[],W=[],tt=[];for(let nt=0;nt<e;nt++)X[nt]=0,W[nt]=0,tt[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:W,attributeDivisors:tt,object:O,attributes:{},index:null}}function p(O,X,W,tt){let nt=r.attributes,dt=X.attributes,it=0,vt=W.getAttributes();for(let ut in vt)if(vt[ut].location>=0){let Ut=nt[ut],Qt=dt[ut];if(Qt===void 0&&(ut==="instanceMatrix"&&O.instanceMatrix&&(Qt=O.instanceMatrix),ut==="instanceColor"&&O.instanceColor&&(Qt=O.instanceColor)),Ut===void 0||Ut.attribute!==Qt||Qt&&Ut.data!==Qt.data)return!0;it++}return r.attributesNum!==it||r.index!==tt}function d(O,X,W,tt){let nt={},dt=X.attributes,it=0,vt=W.getAttributes();for(let ut in vt)if(vt[ut].location>=0){let Ut=dt[ut];Ut===void 0&&(ut==="instanceMatrix"&&O.instanceMatrix&&(Ut=O.instanceMatrix),ut==="instanceColor"&&O.instanceColor&&(Ut=O.instanceColor));let Qt={};Qt.attribute=Ut,Ut&&Ut.data&&(Qt.data=Ut.data),nt[ut]=Qt,it++}r.attributes=nt,r.attributesNum=it,r.index=tt}function x(){let O=r.newAttributes;for(let X=0,W=O.length;X<W;X++)O[X]=0}function m(O){g(O,0)}function g(O,X){let W=r.newAttributes,tt=r.enabledAttributes,nt=r.attributeDivisors;W[O]=1,tt[O]===0&&(s.enableVertexAttribArray(O),tt[O]=1),nt[O]!==X&&(s.vertexAttribDivisor(O,X),nt[O]=X)}function v(){let O=r.newAttributes,X=r.enabledAttributes;for(let W=0,tt=X.length;W<tt;W++)X[W]!==O[W]&&(s.disableVertexAttribArray(W),X[W]=0)}function S(O,X,W,tt,nt,dt,it){it===!0?s.vertexAttribIPointer(O,X,W,nt,dt):s.vertexAttribPointer(O,X,W,tt,nt,dt)}function y(O,X,W,tt){x();let nt=tt.attributes,dt=W.getAttributes(),it=X.defaultAttributeValues;for(let vt in dt){let ut=dt[vt];if(ut.location>=0){let yt=nt[vt];if(yt===void 0&&(vt==="instanceMatrix"&&O.instanceMatrix&&(yt=O.instanceMatrix),vt==="instanceColor"&&O.instanceColor&&(yt=O.instanceColor)),yt!==void 0){let Ut=yt.normalized,Qt=yt.itemSize,xe=t.get(yt);if(xe===void 0)continue;let B=xe.buffer,Ft=xe.type,se=xe.bytesPerElement,re=Ft===s.INT||Ft===s.UNSIGNED_INT||yt.gpuType===Gl;if(yt.isInterleavedBufferAttribute){let Ot=yt.data,ue=Ot.isInterleavedBuffer===!0?Ot.stride:Ot.itemSize,st=yt.offset;if(Ot.isInstancedInterleavedBuffer||Ot.isInstancedBufferAttribute){for(let jt=0;jt<ut.locationSize;jt++)g(ut.location+jt,Ot.meshPerAttribute);O.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=Ot.meshPerAttribute*Ot.count)}else for(let jt=0;jt<ut.locationSize;jt++)m(ut.location+jt);s.bindBuffer(s.ARRAY_BUFFER,B);for(let jt=0;jt<ut.locationSize;jt++)S(ut.location+jt,Qt/ut.locationSize,Ft,Ut,ue*se,(st+Qt/ut.locationSize*jt)*se,re)}else{if(yt.isInstancedBufferAttribute){for(let Ot=0;Ot<ut.locationSize;Ot++)g(ut.location+Ot,yt.meshPerAttribute);O.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Ot=0;Ot<ut.locationSize;Ot++)m(ut.location+Ot);s.bindBuffer(s.ARRAY_BUFFER,B);for(let Ot=0;Ot<ut.locationSize;Ot++)S(ut.location+Ot,Qt/ut.locationSize,Ft,Ut,Qt*se,Qt/ut.locationSize*Ot*se,re)}}else if(it!==void 0){let Ut=it[vt];if(Ut!==void 0)switch(Ut.length){case 2:s.vertexAttrib2fv(ut.location,Ut);break;case 3:s.vertexAttrib3fv(ut.location,Ut);break;case 4:s.vertexAttrib4fv(ut.location,Ut);break;default:s.vertexAttrib1fv(ut.location,Ut)}}}}v()}function R(){L();for(let O in n){let X=n[O];for(let W in X){let tt=X[W];for(let nt in tt){let dt=tt[nt];for(let it in dt)h(dt[it].object),delete dt[it];delete tt[nt]}}delete n[O]}}function w(O){if(n[O.id]===void 0)return;let X=n[O.id];for(let W in X){let tt=X[W];for(let nt in tt){let dt=tt[nt];for(let it in dt)h(dt[it].object),delete dt[it];delete tt[nt]}}delete n[O.id]}function _(O){for(let X in n){let W=n[X];for(let tt in W){let nt=W[tt];if(nt[O.id]===void 0)continue;let dt=nt[O.id];for(let it in dt)h(dt[it].object),delete dt[it];delete nt[O.id]}}}function b(O){for(let X in n){let W=n[X],tt=O.isInstancedMesh===!0?O.id:0,nt=W[tt];if(nt!==void 0){for(let dt in nt){let it=nt[dt];for(let vt in it)h(it[vt].object),delete it[vt];delete nt[dt]}delete W[tt],Object.keys(W).length===0&&delete n[X]}}}function L(){C(),a=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function qy(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yy(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==Dn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===Ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ii&&_!==Ln&&!b&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:R,samples:w}}function Zy(s){let t=this,e=null,n=0,i=!1,r=!1,a=new bi,o=new Ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||i;return i=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let d=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||d===null||d.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,S=v*4,y=g.clippingState||null;l.value=y,y=h(d,f,S,p);for(let R=0;R!==S;++R)y[R]=e[R];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,d){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,d!==!0||m===null){let g=p+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,y=p;S!==x;++S,y+=4)a.copy(u[S]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var og=256,Jy=3,jy=20,Eg=256,Rg=16,Ky=3,$y=new P,Qy=new Nt,Ec=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=$y}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Qy));let m=new Gr(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(og,wc(t))}_fromTexture(t,e){t.mapping===Ei||t.mapping===os?this._setSize(t.image.length===0?og:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ff(t,!1,!1),n=Math.log2(t)-Jy;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ff(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tM(),this._integrationMaterial=eM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Rg);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Ky)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Eg*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=nM());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function tM(){return co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Eg}u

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
	`)}function eM(){return co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rg}},`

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
	`)}function nM(){return co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jy}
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
	`)}function iM(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Hr||p===Wr)if(t.has(f)){let d=t.get(f).texture;return o(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let x=new lo(d.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===Hr||p===Wr,x=p===Ei||p===os;if(d||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ec(s)),m=d?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return d&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Ec(s)),m=d?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,p){return p===Hr?f.mapping=Ei:p===Wr&&(f.mapping=os),f}function l(f){let p=0,d=6;for(let x=0;x<d;x++)f[x]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function sM(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Gn("WebGLRenderer: "+n+" extension not supported."),i}}}function rM(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(d=>delete i[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id],a.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(d){let x=d.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(d){let x=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,S=m.count>=65535?Tr:wr,y=new S(Math.ceil(v/3)*6,1),R=y.array;if(x!==null){let _=x.array;g=x.version;for(let b=0,L=0;b<v;b+=3){let C=_[b+0],O=_[b+1],X=_[b+2];R[L++]=C,R[L++]=O,R[L++]=O,R[L++]=X,R[L++]=X,R[L++]=C}}else{g=m.version;for(let _=0,b=0;_<v;_+=3){let L=_+0,C=_+1,O=_+2;R[b++]=L,R[b++]=C,R[b++]=C,R[b++]=O,R[b++]=O,R[b++]=L}}y.version=g;let w=r.get(d);w&&t.remove(w),r.set(d,y)}function f(d){let x=r.get(d);if(x){let m=d.index;m!==null&&x.version<m.version&&u(d)}else u(d);return r.get(d)}function p(){for(let d in i){let x=i[d].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function aM(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,u*a,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let x=0;for(let m=0;m<p;m++)x+=f[m];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function oM(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:pe("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function lM(s,t,e){let n=new WeakMap,i=new Xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let L=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;p===!0&&(S=1),d===!0&&(S=2),x===!0&&(S=3);let y=o.attributes.position.count*S,R=1;y>t.maxTextureSize&&(R=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*R*4*u),_=new yr(w,y,R,u);_.type=Ln,_.needsUpdate=!0;let b=S*4;for(let C=0;C<u;C++){let O=m[C],X=g[C],W=v[C],tt=y*R*4*C;for(let nt=0;nt<O.count;nt++){let dt=nt*b;p===!0&&(i.fromBufferAttribute(O,nt),w[tt+dt+0]=i.x,w[tt+dt+1]=i.y,w[tt+dt+2]=i.z,w[tt+dt+3]=0),d===!0&&(i.fromBufferAttribute(X,nt),w[tt+dt+4]=i.x,w[tt+dt+5]=i.y,w[tt+dt+6]=i.z,w[tt+dt+7]=0),x===!0&&(i.fromBufferAttribute(W,nt),w[tt+dt+8]=i.x,w[tt+dt+9]=i.y,w[tt+dt+10]=i.z,w[tt+dt+11]=W.itemSize===4?i.w:1)}}f={count:u,texture:_,size:new Tt(y,R)},n.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",d),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function cM(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var hM={[Gu]:"LINEAR_TONE_MAPPING",[ku]:"REINHARD_TONE_MAPPING",[Vu]:"CINEON_TONE_MAPPING",[Hu]:"ACES_FILMIC_TONE_MAPPING",[Xu]:"AGX_TONE_MAPPING",[qu]:"NEUTRAL_TONE_MAPPING",[Wu]:"CUSTOM_TONE_MAPPING"};function uM(s,t,e,n,i,r){let a=new Zn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _e;h.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new te([0,2,0,0,2,0],2));let u=new ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ie(h,u),p=new Or(-1,1,1,-1,0,1),d=null,x=null,m=!1,g,v=null,S=[],y=!1,R=performance.now();this.setSize=function(w,_){a.setSize(w,_),o!==null&&o.setSize(w,_),l!==null&&l.setSize(w,_);for(let b=0;b<S.length;b++){let L=S[b];L.setSize&&L.setSize(w,_)}},this.setEffects=function(w){S=w,y=S.length>0&&S[0].isRenderPass===!0;let _=a.width,b=a.height;S.length>0&&o===null&&(o=new Zn(_,b,{type:Ri,depthBuffer:!1,stencilBuffer:!1}),l=new Zn(_,b,{type:Ri,depthBuffer:!1,stencilBuffer:!1}));let L=i===!0&&S.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new ss(_,b),r===!0&&(c.format=Ji,c.type=nr)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<S.length;C++){let O=S[C];O.setSize&&O.setSize(_,b),L&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(w,_){if(m||w.toneMapping===_i&&S.length===0)return!1;if(v=_,_!==null){let b=_.width,L=_.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return y===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=_i,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=g,m=!0;let _=performance.now(),b=(_-R)/1e3;R=_;let L=a,C=o;for(let O=0;O<S.length;O++){let X=S[O];X.enabled!==!1&&(X.render(w,C,L,b),X.needsSwap!==!1&&(L=C,C=C===o?l:o))}if(d!==w.outputColorSpace||x!==w.toneMapping){d=w.outputColorSpace,x=w.toneMapping,u.defines={},Ve.getTransfer(d)===Ke&&(u.defines.SRGB_TRANSFER="");let O=hM[x];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,w.setRenderTarget(v),w.render(f,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Cg=new gn,Ig=new ss(1,1),Pg=new La(1),Lg=new yr,Dg=new Mr,Ng=new Ws,lg=[],cg=[],hg=new Float32Array(16),ug=new Float32Array(9),fg=new Float32Array(4);function ho(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=lg[i];if(r===void 0&&(r=new Float32Array(i),lg[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Un(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Fn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function df(s,t){let e=cg[t];e===void 0&&(e=new Int32Array(t),cg[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function fM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function dM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Un(e,t))return;s.uniform2fv(this.addr,t),Fn(e,t)}}function pM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Un(e,t))return;s.uniform3fv(this.addr,t),Fn(e,t)}}function mM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Un(e,t))return;s.uniform4fv(this.addr,t),Fn(e,t)}}function gM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Un(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Fn(e,t)}else{if(Un(e,n))return;fg.set(n),s.uniformMatrix2fv(this.addr,!1,fg),Fn(e,n)}}function xM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Un(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Fn(e,t)}else{if(Un(e,n))return;ug.set(n),s.uniformMatrix3fv(this.addr,!1,ug),Fn(e,n)}}function _M(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Un(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Fn(e,t)}else{if(Un(e,n))return;hg.set(n),s.uniformMatrix4fv(this.addr,!1,hg),Fn(e,n)}}function vM(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function yM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Un(e,t))return;s.uniform2iv(this.addr,t),Fn(e,t)}}function MM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Un(e,t))return;s.uniform3iv(this.addr,t),Fn(e,t)}}function SM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Un(e,t))return;s.uniform4iv(this.addr,t),Fn(e,t)}}function bM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function wM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Un(e,t))return;s.uniform2uiv(this.addr,t),Fn(e,t)}}function TM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Un(e,t))return;s.uniform3uiv(this.addr,t),Fn(e,t)}}function AM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Un(e,t))return;s.uniform4uiv(this.addr,t),Fn(e,t)}}function pf(s){return s.version===0&&(s.compareFunction=sf,s.needsUpdate=!0),s}function EM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=pf(Ig):r=Cg,e.setTexture2D(t||r,i)}function RM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Dg,i)}function CM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=pf(Pg):r=Ng,e.setTextureCube(t||r,i)}function IM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Lg,i)}function PM(s){switch(s){case 5126:return fM;case 35664:return dM;case 35665:return pM;case 35666:return mM;case 35674:return gM;case 35675:return xM;case 35676:return _M;case 5124:case 35670:return vM;case 35667:case 35671:return yM;case 35668:case 35672:return MM;case 35669:case 35673:return SM;case 5125:return bM;case 36294:return wM;case 36295:return TM;case 36296:return AM;case 35678:case 36198:case 36298:case 36306:case 35682:return EM;case 35679:case 36299:case 36307:return RM;case 35680:case 36300:case 36308:case 36293:return CM;case 36289:case 36303:case 36311:case 36292:return IM}}function LM(s,t){s.uniform1fv(this.addr,t)}function DM(s,t){let e=ho(t,this.size,2);s.uniform2fv(this.addr,e)}function NM(s,t){let e=ho(t,this.size,3);s.uniform3fv(this.addr,e)}function UM(s,t){let e=ho(t,this.size,4);s.uniform4fv(this.addr,e)}function FM(s,t){let e=ho(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function zM(s,t){let e=ho(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function OM(s,t){let e=ho(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function BM(s,t){s.uniform1iv(this.addr,t)}function GM(s,t){s.uniform2iv(this.addr,t)}function kM(s,t){s.uniform3iv(this.addr,t)}function VM(s,t){s.uniform4iv(this.addr,t)}function HM(s,t){s.uniform1uiv(this.addr,t)}function WM(s,t){s.uniform2uiv(this.addr,t)}function XM(s,t){s.uniform3uiv(this.addr,t)}function qM(s,t){s.uniform4uiv(this.addr,t)}function YM(s,t,e){let n=this.cache,i=t.length,r=df(e,i);Un(n,r)||(s.uniform1iv(this.addr,r),Fn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=pf(Ig):a=Cg;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function ZM(s,t,e){let n=this.cache,i=t.length,r=df(e,i);Un(n,r)||(s.uniform1iv(this.addr,r),Fn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Dg,r[a])}function JM(s,t,e){let n=this.cache,i=t.length,r=df(e,i);Un(n,r)||(s.uniform1iv(this.addr,r),Fn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=pf(Pg):a=Ng;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function jM(s,t,e){let n=this.cache,i=t.length,r=df(e,i);Un(n,r)||(s.uniform1iv(this.addr,r),Fn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Lg,r[a])}function KM(s){switch(s){case 5126:return LM;case 35664:return DM;case 35665:return NM;case 35666:return UM;case 35674:return FM;case 35675:return zM;case 35676:return OM;case 5124:case 35670:return BM;case 35667:case 35671:return GM;case 35668:case 35672:return kM;case 35669:case 35673:return VM;case 5125:return HM;case 36294:return WM;case 36295:return XM;case 36296:return qM;case 35678:case 36198:case 36298:case 36306:case 35682:return YM;case 35679:case 36299:case 36307:return ZM;case 35680:case 36300:case 36308:case 36293:return JM;case 36289:case 36303:case 36311:case 36292:return jM}}var vp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=PM(e.type)}},yp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=KM(e.type)}},Mp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},gp=/(\w+)(\])?(\[|\.)?/g;function dg(s,t){s.seq.push(t),s.map[t.id]=t}function $M(s,t,e){let n=s.name,i=n.length;for(gp.lastIndex=0;;){let r=gp.exec(n),a=gp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){dg(e,c===void 0?new vp(o,s,t):new yp(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Mp(o),dg(e,u)),e=u}}}var oo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);$M(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function pg(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var QM=37297,tS=0;function eS(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var mg=new Ce;function nS(s){Ve._getMatrix(mg,Ve.workingColorSpace,s);let t=`mat3( ${mg.elements.map(e=>e.toFixed(4))} )`;switch(Ve.getTransfer(s)){case Aa:return[t,"LinearTransferOETF"];case Ke:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function gg(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+eS(s.getShaderSource(t),o)}else return r}function iS(s,t){let e=nS(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sS={[Gu]:"Linear",[ku]:"Reinhard",[Vu]:"Cineon",[Hu]:"ACESFilmic",[Xu]:"AgX",[qu]:"Neutral",[Wu]:"Custom"};function rS(s,t){let e=sS[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hf=new P;function aS(){Ve.getLuminanceCoefficients(hf);let s=hf.x.toFixed(4),t=hf.y.toFixed(4),e=hf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ac).join(`
`)}function lS(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cS(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ac(s){return s!==""}function xg(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _g(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sp(s){return s.replace(hS,uS)}function uS(s,t){let e=Oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sp(e)}var fS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vg(s){return s.replace(fS,dS)}function dS(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function yg(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var pS={[Qs]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function mS(s){return pS[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gS={[os]:"ENVMAP_MODE_REFRACTION"};function xS(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":gS[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _S={[$a]:"ENVMAP_BLENDING_MULTIPLY",[zd]:"ENVMAP_BLENDING_MIX",[Od]:"ENVMAP_BLENDING_ADD"};function vS(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":_S[s.combine]||"ENVMAP_BLENDING_NONE"}function yS(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=mS(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xS(e),u=vS(e),f=oS(e),p=lS(r),d=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ac).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ac).join(`
`),m.length>0&&(m+=`
`)):(x=[yg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ac).join(`
`),m=[yg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?Oe.tonemapping_pars_fragment:"",e.toneMapping!==_i?rS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,iS("linearToOutputTexel",e.outputColorSpace),aS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ac).join(`
`)),a=Sp(a),a=xg(a,e),a=_g(a,e),o=Sp(o),o=xg(o,e),o=_g(o,e),a=vg(a),o=vg(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===af?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,S=g+m+o,y=pg(i,i.VERTEX_SHADER,v),R=pg(i,i.FRAGMENT_SHADER,S);i.attachShader(d,y),i.attachShader(d,R),e.index0AttributeName!==void 0?i.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(d,0,"position"),i.linkProgram(d);function w(C){if(s.debug.checkShaderErrors){let O=i.getProgramInfoLog(d)||"",X=i.getShaderInfoLog(y)||"",W=i.getShaderInfoLog(R)||"",tt=O.trim(),nt=X.trim(),dt=W.trim(),it=!0,vt=!0;if(i.getProgramParameter(d,i.LINK_STATUS)===!1)if(it=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,d,y,R);else{let ut=gg(i,y,"vertex"),yt=gg(i,R,"fragment");pe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(d,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+tt+`
`+ut+`
`+yt)}else tt!==""?ie("WebGLProgram: Program Info Log:",tt):(nt===""||dt==="")&&(vt=!1);vt&&(C.diagnostics={runnable:it,programLog:tt,vertexShader:{log:nt,prefix:x},fragmentShader:{log:dt,prefix:m}})}i.deleteShader(y),i.deleteShader(R),_=new oo(i,d),b=cS(i,d)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(d,QM)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tS++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=R,this}var MS=0,bp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wp(t),e.set(t,n)),n}},wp=class{constructor(t){this.id=MS++,this.code=t,this.usedTimes=0}};function SS(s){return s===Es||s===ro||s===ao}function bS(s,t,e,n,i,r){let a=new Sr,o=new bp,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function d(_,b,L,C,O,X){let W=C.fog,tt=O.geometry,nt=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,dt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,it=t.get(_.envMap||nt,dt),vt=f[_.type],ut=n.precision;_.precision!==null&&(ut=n.getMaxPrecision(_.precision),ut!==_.precision&&ie("WebGLProgram.getParameters:",_.precision,"not supported, using",ut,"instead."));let yt=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Ut=yt!==void 0?yt.length:0,Qt=0;tt.morphAttributes.position!==void 0&&(Qt=1),tt.morphAttributes.normal!==void 0&&(Qt=2),tt.morphAttributes.color!==void 0&&(Qt=3);let xe,B,Ft,se;if(vt){let ee=ji[vt];xe=ee.vertexShader,B=ee.fragmentShader}else{xe=_.vertexShader,B=_.fragmentShader;let ee=o.getVertexShaderStage(_),Fe=o.getFragmentShaderStage(_);o.update(_,ee,Fe),Ft=ee.id,se=Fe.id}let re=s.getRenderTarget(),Ot=s.state.buffers.depth.getReversed(),ue=O.isInstancedMesh===!0,st=O.isBatchedMesh===!0,jt=!!_.map,Xt=!!_.matcap,Ne=!!it,Mt=Ne&&it.isPMREMTexture===!0,kt=!!_.aoMap,G=!!_.lightMap,I=!!_.bumpMap&&_.wireframe===!1,E=!!_.normalMap,F=!!_.displacementMap,V=!!_.emissiveMap,Y=!!_.metalnessMap,at=!!_.roughnessMap,ct=_.anisotropy>0,N=_.clearcoat>0,At=_.diffuseRoughness>0,lt=_.dispersion>0,xt=_.retroreflectivity>0,$=_.iridescence>0,z=_.sheen>0,J=_.transmission>0,q=ct&&!!_.anisotropyMap,A=N&&!!_.clearcoatMap,M=N&&!!_.clearcoatNormalMap,k=N&&!!_.clearcoatRoughnessMap,j=At&&!!_.diffuseRoughnessMap,ft=$&&!!_.iridescenceMap,mt=$&&!!_.iridescenceThicknessMap,Rt=z&&!!_.sheenColorMap,gt=z&&!!_.sheenRoughnessMap,_t=!!_.specularMap,zt=!!_.specularColorMap,le=!!_.specularIntensityMap,U=J&&!!_.transmissionMap,pt=J&&!!_.thicknessMap,wt=!!_.gradientMap,Gt=!!_.alphaMap,Kt=_.alphaTest>0,Yt=!!_.alphaHash,ve=!!_.extensions,Ct=_i;_.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Ct=s.toneMapping);let Ee=Mt?it.isCompressedCubeTexture?it.image[0].mipmaps:it.mipmaps:null,fe={shaderID:vt,shaderType:_.type,shaderName:_.name,vertexShader:xe,fragmentShader:B,defines:_.defines,customVertexShaderID:Ft,customFragmentShaderID:se,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:ut,batching:st,batchingColor:st&&O._colorsTexture!==null,instancing:ue,instancingColor:ue&&O.instanceColor!==null,instancingMorph:ue&&O.morphTexture!==null,outputColorSpace:re===null?s.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Ve.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:jt,matcap:Xt,envMap:Ne,envMapMode:Ne&&it.mapping,envMapPMREM:Mt,envMapMaxLod:Mt?Ee.length-1:null,envMapSize:Mt?Ee[0].width:null,aoMap:kt,lightMap:G,bumpMap:I,normalMap:E,displacementMap:F,emissiveMap:V,normalMapObjectSpace:E&&_.normalMapType===Yd,normalMapTangentSpace:E&&_.normalMapType===cs,packedNormalMap:E&&_.normalMapType===cs&&SS(_.normalMap.format),metalnessMap:Y,roughnessMap:at,anisotropy:ct,anisotropyMap:q,clearcoat:N,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:At,diffuseRoughnessMap:j,dispersion:lt,retroreflection:xt,iridescence:$,iridescenceMap:ft,iridescenceThicknessMap:mt,sheen:z,sheenColorMap:Rt,sheenRoughnessMap:gt,specularMap:_t,specularColorMap:zt,specularIntensityMap:le,transmission:J,transmissionMap:U,thicknessMap:pt,gradientMap:wt,opaque:_.transparent===!1&&_.blending===Vr&&_.alphaToCoverage===!1,alphaMap:Gt,alphaTest:Kt,alphaHash:Yt,combine:_.combine,mapUv:jt&&p(_.map.channel),aoMapUv:kt&&p(_.aoMap.channel),lightMapUv:G&&p(_.lightMap.channel),bumpMapUv:I&&p(_.bumpMap.channel),normalMapUv:E&&p(_.normalMap.channel),displacementMapUv:F&&p(_.displacementMap.channel),emissiveMapUv:V&&p(_.emissiveMap.channel),metalnessMapUv:Y&&p(_.metalnessMap.channel),roughnessMapUv:at&&p(_.roughnessMap.channel),anisotropyMapUv:q&&p(_.anisotropyMap.channel),clearcoatMapUv:A&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:gt&&p(_.sheenRoughnessMap.channel),specularMapUv:_t&&p(_.specularMap.channel),specularColorMapUv:zt&&p(_.specularColorMap.channel),specularIntensityMapUv:le&&p(_.specularIntensityMap.channel),transmissionMapUv:U&&p(_.transmissionMap.channel),thicknessMapUv:pt&&p(_.thicknessMap.channel),alphaMapUv:Gt&&p(_.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(E||ct),vertexNormals:!!tt.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!tt.attributes.uv&&(jt||Gt),fog:!!W,useFog:_.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||tt.attributes.normal===void 0&&E===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ot,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:tt.attributes.position!==void 0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:Qt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(ee=>ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ct,decodeVideoTexture:jt&&_.map.isVideoTexture===!0&&Ve.getTransfer(_.map.colorSpace)===Ke,decodeVideoTextureEmissive:V&&_.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(_.emissiveMap.colorSpace)===Ke,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===An,flipSided:_.side===Tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ve&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&_.extensions.multiDraw===!0||st)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return fe.vertexUv1s=l.has(1),fe.vertexUv2s=l.has(2),fe.vertexUv3s=l.has(3),l.clear(),fe}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)b.push(L),b.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(m(b,_),g(b,_)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let b=f[_.type],L;if(b){let C=ji[b];L=op.clone(C.uniforms)}else L=_.uniforms;return L}function S(_,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new yS(s,b,_,i),c.push(L),h.set(b,L)),L}function y(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function w(){o.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:R,programs:c,dispose:w}}function wS(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function TS(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Mg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Sg(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,d,x,m,g){let v=s[t];return v===void 0?(v={id:f.id,object:f,geometry:p,material:d,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},s[t]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=d,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=g),t++,v}function l(f,p,d,x,m,g,v){v.reversedDepth===!0&&(m=-m);let S=o(f,p,d,x,m,g);d.transmission>0?n.push(S):d.transparent===!0?i.push(S):e.push(S)}function c(f,p,d,x,m,g){let v=o(f,p,d,x,m,g);d.transmission>0?n.unshift(v):d.transparent===!0?i.unshift(v):e.unshift(v)}function h(f,p){e.length>1&&e.sort(f||TS),n.length>1&&n.sort(p||Mg),i.length>1&&i.sort(p||Mg)}function u(){for(let f=t,p=s.length;f<p;f++){let d=s[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function AS(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Sg,s.set(n,[a])):i>=r.length?(a=new Sg,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function ES(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Nt};break;case"SpotLight":e={position:new P,direction:new P,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function RS(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var CS=0;function IS(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function PS(s){let t=new ES,e=RS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new P,r=new Ae,a=new Ae;function o(c){let h=0,u=0,f=0,p=0,d=0,x=0,m=0,g=0,v=0,S=0,y=0,R=0,w=0,_=0,b=0,L=0;c.sort(IS);for(let O=0,X=c.length;O<X;O++){let W=c[O],tt=W.color,nt=W.intensity,dt=W.distance,it=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===Es?it=W.shadow.map.texture:it=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)h+=tt.r*nt,u+=tt.g*nt,f+=tt.b*nt;else if(W.isSunLight){let vt=t.get(W);if(vt.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let ut=W.shadow,yt=e.get(W);yt.shadowIntensity=ut.intensity,yt.shadowBias=ut.bias,yt.shadowNormalBias=ut.normalBias,yt.shadowRadius=ut.radius,yt.shadowMapSize.copy(ut.mapSize).multiply(ut.getFrameExtents()),n.sunShadow[d]=yt,n.sunShadowMap[d]=it;let Ut=ut.getViewportCount();for(let Qt=0;Qt<Ut;Qt++)n.sunShadowMatrix[x+Qt]=ut.getMatrix(Qt),n.sunShadowCascade[x+Qt]=ut._cascadeData[Qt];x+=Ut,d++}n.sun[p]=vt,p++}else if(W.isDirectionalLight){let vt=t.get(W);if(vt.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let ut=W.shadow,yt=e.get(W);yt.shadowIntensity=ut.intensity,yt.shadowBias=ut.bias,yt.shadowNormalBias=ut.normalBias,yt.shadowRadius=ut.radius,yt.shadowMapSize=ut.mapSize,n.directionalShadow[m]=yt,n.directionalShadowMap[m]=it,n.directionalShadowMatrix[m]=W.shadow.matrix,R++}n.directional[m]=vt,m++}else if(W.isSpotLight){let vt=t.get(W);vt.position.setFromMatrixPosition(W.matrixWorld),vt.color.copy(tt).multiplyScalar(nt),vt.distance=dt,vt.coneCos=Math.cos(W.angle),vt.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),vt.decay=W.decay,n.spot[v]=vt;let ut=W.shadow;if(W.map&&(n.spotLightMap[b]=W.map,b++,ut.updateMatrices(W),W.castShadow&&L++),n.spotLightMatrix[v]=ut.matrix,W.castShadow){let yt=e.get(W);yt.shadowIntensity=ut.intensity,yt.shadowBias=ut.bias,yt.shadowNormalBias=ut.normalBias,yt.shadowRadius=ut.radius,yt.shadowMapSize=ut.mapSize,n.spotShadow[v]=yt,n.spotShadowMap[v]=it,_++}v++}else if(W.isRectAreaLight){let vt=t.get(W);vt.color.copy(tt).multiplyScalar(nt),vt.halfWidth.set(W.width*.5,0,0),vt.halfHeight.set(0,W.height*.5,0),n.rectArea[S]=vt,S++}else if(W.isPointLight){let vt=t.get(W);if(vt.color.copy(W.color).multiplyScalar(W.intensity),vt.distance=W.distance,vt.decay=W.decay,W.castShadow){let ut=W.shadow,yt=e.get(W);yt.shadowIntensity=ut.intensity,yt.shadowBias=ut.bias,yt.shadowNormalBias=ut.normalBias,yt.shadowRadius=ut.radius,yt.shadowMapSize=ut.mapSize,yt.shadowCameraNear=ut.camera.near,yt.shadowCameraFar=ut.camera.far,n.pointShadow[g]=yt,n.pointShadowMap[g]=it,n.pointShadowMatrix[g]=W.shadow.matrix,w++}n.point[g]=vt,g++}else if(W.isHemisphereLight){let vt=t.get(W);vt.skyColor.copy(W.color).multiplyScalar(nt),vt.groundColor.copy(W.groundColor).multiplyScalar(nt),n.hemi[y]=vt,y++}}S>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.sunLength!==p||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==S||C.hemiLength!==y||C.numSunShadows!==d||C.numDirectionalShadows!==R||C.numPointShadows!==w||C.numSpotShadows!==_||C.numSpotMaps!==b)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=g,n.hemi.length=y,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,C.sunLength=p,C.directionalLength=m,C.pointLength=g,C.spotLength=v,C.rectAreaLength=S,C.hemiLength=y,C.numSunShadows=d,C.numDirectionalShadows=R,C.numPointShadows=w,C.numSpotShadows=_,C.numSpotMaps=b,n.version=CS++)}function l(c,h){let u=0,f=0,p=0,d=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let y=c[v];if(y.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let R=n.directional[f];R.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(g),f++}else if(y.isSpotLight){let R=n.spot[d];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let R=n.rectArea[x];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(y.width*.5,0,0),R.halfHeight.set(0,y.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let R=n.point[p];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function bg(s){let t=new PS(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function LS(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new bg(s),t.set(i,[o])):r>=a.length?(o=new bg(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var DS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NS=`uniform sampler2D shadow_pass;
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
}`,US=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],FS=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],wg=new Ae,Tc=new P,xp=new P;function zS(s,t,e){let n=new ns,i=new Tt,r=new Tt,a=new Xe,o=new Ha,l=new Wa,c={},h=e.maxTextureSize,u={[Zi]:Tn,[Tn]:Zi,[An]:An},f=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:DS,fragmentShader:NS}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new _e;d.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ie(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qs;let g=this.type;this.render=function(w,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===_d&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qs);let L=s.getRenderTarget(),C=s.getActiveCubeFace(),O=s.getActiveMipmapLevel(),X=s.state;X.setBlending(tr),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let W=g!==this.type;W&&_.traverse(function(tt){tt.material&&(Array.isArray(tt.material)?tt.material.forEach(nt=>nt.needsUpdate=!0):tt.material.needsUpdate=!0)});for(let tt=0,nt=w.length;tt<nt;tt++){let dt=w[tt],it=dt.shadow;if(it===void 0){ie("WebGLShadowMap:",dt,"has no shadow.");continue}if(it.autoUpdate===!1&&it.needsUpdate===!1)continue;i.copy(it.mapSize);let vt=it.getFrameExtents();i.multiply(vt),r.copy(it.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/vt.x),i.x=r.x*vt.x,it.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/vt.y),i.y=r.y*vt.y,it.mapSize.y=r.y));let ut=s.state.buffers.depth.getReversed();if(it.camera._reversedDepth=ut,it.map===null||W===!0){if(it.map!==null&&(it.map.depthTexture!==null&&(it.map.depthTexture.dispose(),it.map.depthTexture=null),it.map.dispose()),this.type===kr){if(dt.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}it.map=new Zn(i.x,i.y,{format:Es,type:Ri,minFilter:We,magFilter:We,generateMipmaps:!1}),it.map.texture.name=dt.name+".shadowMap",it.map.depthTexture=new ss(i.x,i.y,Ln),it.map.depthTexture.name=dt.name+".shadowMapDepth",it.map.depthTexture.format=Gi,it.map.depthTexture.compareFunction=null,it.map.depthTexture.minFilter=en,it.map.depthTexture.magFilter=en}else dt.isPointLight?(it.map=new lo(i.x),it.map.depthTexture=new La(i.x,vi)):(it.map=new Zn(i.x,i.y),it.map.depthTexture=new ss(i.x,i.y,vi)),it.map.depthTexture.name=dt.name+".shadowMap",it.map.depthTexture.format=Gi,this.type===Qs?(it.map.depthTexture.compareFunction=ut?nf:ef,it.map.depthTexture.minFilter=We,it.map.depthTexture.magFilter=We):(it.map.depthTexture.compareFunction=null,it.map.depthTexture.minFilter=en,it.map.depthTexture.magFilter=en);it.camera.updateProjectionMatrix()}it.map.isWebGLCubeRenderTarget!==!0&&(it.map.width!==i.x||it.map.height!==i.y)&&it.map.setSize(i.x,i.y);let yt=it.map.isWebGLCubeRenderTarget?6:it.getViewportCount();dt.isPointLight!==!0&&it.updateMatrices(dt,b);let Ut=(it.camera.layers.mask&4294967294)!==0?it.camera.layers:b.layers;for(let Qt=0;Qt<yt;Qt++){let xe=it.getCamera(Qt);if(dt.isPointLight){let B=it.camera,Ft=it.matrix,se=dt.distance||B.far;se!==B.far&&(B.far=se,B.updateProjectionMatrix()),Tc.setFromMatrixPosition(dt.matrixWorld),B.position.copy(Tc),xp.copy(B.position),xp.add(US[Qt]),B.up.copy(FS[Qt]),B.lookAt(xp),B.updateMatrixWorld(),Ft.makeTranslation(-Tc.x,-Tc.y,-Tc.z),wg.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),it._frustum.setFromProjectionMatrix(wg,B.coordinateSystem,B.reversedDepth)}if(it.map.isWebGLCubeRenderTarget)s.setRenderTarget(it.map,Qt),s.clear();else{Qt===0&&(s.setRenderTarget(it.map),s.clear());let B=it.getViewport(Qt);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),X.viewport(a)}n=it.getFrustum(Qt),y(_,b,xe,dt,Ut,this.type)}it.isPointLightShadow!==!0&&this.type===kr&&v(it,b),it.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(L,C,O)};function v(w,_){let b=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Zn(i.x,i.y,{format:Es,type:Ri}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(_,null,b,f,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(_,null,b,p,x,null)}function S(w,_,b,L){let C=null,O=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(O!==void 0)C=O;else if(C=b.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let X=C.uuid,W=_.uuid,tt=c[X];tt===void 0&&(tt={},c[X]=tt);let nt=tt[W];nt===void 0&&(nt=C.clone(),tt[W]=nt,_.addEventListener("dispose",R)),C=nt}if(C.visible=_.visible,C.wireframe=_.wireframe,L===kr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:u[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let X=s.properties.get(C);X.light=b}return C}function y(w,_,b,L,C,O){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&O===kr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let tt=t.update(w),nt=w.material;if(Array.isArray(nt)){let dt=tt.groups;for(let it=0,vt=dt.length;it<vt;it++){let ut=dt[it],yt=nt[ut.materialIndex];if(yt&&yt.visible){let Ut=S(w,yt,L,O);w.onBeforeShadow(s,w,_,b,tt,Ut,ut),s.renderBufferDirect(b,null,tt,Ut,w,ut),w.onAfterShadow(s,w,_,b,tt,Ut,ut)}}}else if(nt.visible){let dt=S(w,nt,L,O);w.onBeforeShadow(s,w,_,b,tt,dt,null),s.renderBufferDirect(b,null,tt,dt,w,null),w.onAfterShadow(s,w,_,b,tt,dt,null)}}let W=w.children;for(let tt=0,nt=W.length;tt<nt;tt++)y(W[tt],_,b,L,C,O)}function R(w){w.target.removeEventListener("dispose",R);for(let b in c){let L=c[b],C=w.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function OS(s,t){function e(){let U=!1,pt=new Xe,wt=null,Gt=new Xe(0,0,0,0);return{setMask:function(Kt){wt!==Kt&&!U&&(s.colorMask(Kt,Kt,Kt,Kt),wt=Kt)},setLocked:function(Kt){U=Kt},setClear:function(Kt,Yt,ve,Ct,Ee){Ee===!0&&(Kt*=Ct,Yt*=Ct,ve*=Ct),pt.set(Kt,Yt,ve,Ct),Gt.equals(pt)===!1&&(s.clearColor(Kt,Yt,ve,Ct),Gt.copy(pt))},reset:function(){U=!1,wt=null,Gt.set(-1,0,0,0)}}}function n(){let U=!1,pt=!1,wt=null,Gt=null,Kt=null;return{setReversed:function(Yt){if(pt!==Yt){let ve=t.get("EXT_clip_control");Yt?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),pt=Yt;let Ct=Kt;Kt=null,this.setClear(Ct)}},getReversed:function(){return pt},setTest:function(Yt){Yt?Ot(s.DEPTH_TEST):ue(s.DEPTH_TEST)},setMask:function(Yt){wt!==Yt&&!U&&(s.depthMask(Yt),wt=Yt)},setFunc:function(Yt){if(pt&&(Yt=Y0[Yt]),Gt!==Yt){switch(Yt){case Do:s.depthFunc(s.NEVER);break;case No:s.depthFunc(s.ALWAYS);break;case Uo:s.depthFunc(s.LESS);break;case _r:s.depthFunc(s.LEQUAL);break;case Fo:s.depthFunc(s.EQUAL);break;case zo:s.depthFunc(s.GEQUAL);break;case Oo:s.depthFunc(s.GREATER);break;case Bo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Gt=Yt}},setLocked:function(Yt){U=Yt},setClear:function(Yt){Kt!==Yt&&(Kt=Yt,pt&&(Yt=1-Yt),s.clearDepth(Yt))},reset:function(){U=!1,wt=null,Gt=null,Kt=null,pt=!1}}}function i(){let U=!1,pt=null,wt=null,Gt=null,Kt=null,Yt=null,ve=null,Ct=null,Ee=null;return{setTest:function(fe){U||(fe?Ot(s.STENCIL_TEST):ue(s.STENCIL_TEST))},setMask:function(fe){pt!==fe&&!U&&(s.stencilMask(fe),pt=fe)},setFunc:function(fe,ee,Fe){(wt!==fe||Gt!==ee||Kt!==Fe)&&(s.stencilFunc(fe,ee,Fe),wt=fe,Gt=ee,Kt=Fe)},setOp:function(fe,ee,Fe){(Yt!==fe||ve!==ee||Ct!==Fe)&&(s.stencilOp(fe,ee,Fe),Yt=fe,ve=ee,Ct=Fe)},setLocked:function(fe){U=fe},setClear:function(fe){Ee!==fe&&(s.clearStencil(fe),Ee=fe)},reset:function(){U=!1,pt=null,wt=null,Gt=null,Kt=null,Yt=null,ve=null,Ct=null,Ee=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,d=[],x=null,m=!1,g=null,v=null,S=null,y=null,R=null,w=null,_=null,b=new Nt(0,0,0),L=0,C=!1,O=null,X=null,W=null,tt=null,nt=null,dt=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),it=!1,vt=0,ut=s.getParameter(s.VERSION);ut.indexOf("WebGL")!==-1?(vt=parseFloat(/^WebGL (\d)/.exec(ut)[1]),it=vt>=1):ut.indexOf("OpenGL ES")!==-1&&(vt=parseFloat(/^OpenGL ES (\d)/.exec(ut)[1]),it=vt>=2);let yt=null,Ut={},Qt=s.getParameter(s.SCISSOR_BOX),xe=s.getParameter(s.VIEWPORT),B=new Xe().fromArray(Qt),Ft=new Xe().fromArray(xe);function se(U,pt,wt,Gt){let Kt=new Uint8Array(4),Yt=s.createTexture();s.bindTexture(U,Yt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ve=0;ve<wt;ve++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(pt,0,s.RGBA,1,1,Gt,0,s.RGBA,s.UNSIGNED_BYTE,Kt):s.texImage2D(pt+ve,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Kt);return Yt}let re={};re[s.TEXTURE_2D]=se(s.TEXTURE_2D,s.TEXTURE_2D,1),re[s.TEXTURE_CUBE_MAP]=se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[s.TEXTURE_2D_ARRAY]=se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),re[s.TEXTURE_3D]=se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ot(s.DEPTH_TEST),a.setFunc(_r),E(!1),F(Nu),Ot(s.CULL_FACE),G(tr);function Ot(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function ue(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function st(U,pt){return U===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===pt&&f[s.READ_FRAMEBUFFER]===pt?!1:(s.bindFramebuffer(s.FRAMEBUFFER,pt),f[s.DRAW_FRAMEBUFFER]=pt,f[s.READ_FRAMEBUFFER]=pt,!0):f[U]===pt?!1:(s.bindFramebuffer(U,pt),f[U]=pt,!0)}function jt(U){return U===s.FRAMEBUFFER&&(U=s.DRAW_FRAMEBUFFER),f[U]||null}function Xt(U,pt){let wt=d,Gt=!1;if(U){wt=p.get(pt),wt===void 0&&(wt=[],p.set(pt,wt));let Kt=U.textures;if(wt.length!==Kt.length||wt[0]!==s.COLOR_ATTACHMENT0){for(let Yt=0,ve=Kt.length;Yt<ve;Yt++)wt[Yt]=s.COLOR_ATTACHMENT0+Yt;wt.length=Kt.length,Gt=!0}}else wt[0]!==s.BACK&&(wt[0]=s.BACK,Gt=!0);Gt&&s.drawBuffers(wt)}function Ne(U){return x!==U?(s.useProgram(U),x=U,!0):!1}let Mt={[er]:s.FUNC_ADD,[yd]:s.FUNC_SUBTRACT,[Md]:s.FUNC_REVERSE_SUBTRACT};Mt[Sd]=s.MIN,Mt[bd]=s.MAX;let kt={[wd]:s.ZERO,[Td]:s.ONE,[Ad]:s.SRC_COLOR,[Ou]:s.SRC_ALPHA,[Ld]:s.SRC_ALPHA_SATURATE,[Id]:s.DST_COLOR,[Rd]:s.DST_ALPHA,[Ed]:s.ONE_MINUS_SRC_COLOR,[Bu]:s.ONE_MINUS_SRC_ALPHA,[Pd]:s.ONE_MINUS_DST_COLOR,[Cd]:s.ONE_MINUS_DST_ALPHA,[Dd]:s.CONSTANT_COLOR,[Nd]:s.ONE_MINUS_CONSTANT_COLOR,[Ud]:s.CONSTANT_ALPHA,[Fd]:s.ONE_MINUS_CONSTANT_ALPHA};function G(U,pt,wt,Gt,Kt,Yt,ve,Ct,Ee,fe){if(U===tr){m===!0&&(ue(s.BLEND),m=!1);return}if(m===!1&&(Ot(s.BLEND),m=!0),U!==vd){if(U!==g||fe!==C){if((v!==er||R!==er)&&(s.blendEquation(s.FUNC_ADD),v=er,R=er),fe)switch(U){case Vr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Uu:s.blendFunc(s.ONE,s.ONE);break;case Fu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case zu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:pe("WebGLState: Invalid blending: ",U);break}else switch(U){case Vr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Uu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Fu:pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zu:pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pe("WebGLState: Invalid blending: ",U);break}S=null,y=null,w=null,_=null,b.set(0,0,0),L=0,g=U,C=fe}return}Kt=Kt||pt,Yt=Yt||wt,ve=ve||Gt,(pt!==v||Kt!==R)&&(s.blendEquationSeparate(Mt[pt],Mt[Kt]),v=pt,R=Kt),(wt!==S||Gt!==y||Yt!==w||ve!==_)&&(s.blendFuncSeparate(kt[wt],kt[Gt],kt[Yt],kt[ve]),S=wt,y=Gt,w=Yt,_=ve),(Ct.equals(b)===!1||Ee!==L)&&(s.blendColor(Ct.r,Ct.g,Ct.b,Ee),b.copy(Ct),L=Ee),g=U,C=!1}function I(U,pt){U.side===An?ue(s.CULL_FACE):Ot(s.CULL_FACE);let wt=U.side===Tn;pt&&(wt=!wt),E(wt),U.blending===Vr&&U.transparent===!1?G(tr):G(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Gt=U.stencilWrite;o.setTest(Gt),Gt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Y(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Ot(s.SAMPLE_ALPHA_TO_COVERAGE):ue(s.SAMPLE_ALPHA_TO_COVERAGE)}function E(U){O!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),O=U)}function F(U){U!==gd?(Ot(s.CULL_FACE),U!==X&&(U===Nu?s.cullFace(s.BACK):U===xd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ue(s.CULL_FACE),X=U}function V(U){U!==W&&(it&&s.lineWidth(U),W=U)}function Y(U,pt,wt){U?(Ot(s.POLYGON_OFFSET_FILL),(tt!==pt||nt!==wt)&&(tt=pt,nt=wt,a.getReversed()&&(pt=-pt,wt=-wt),s.polygonOffset(pt,wt))):ue(s.POLYGON_OFFSET_FILL)}function at(U){U?Ot(s.SCISSOR_TEST):ue(s.SCISSOR_TEST)}function ct(U){U===void 0&&(U=s.TEXTURE0+dt-1),yt!==U&&(s.activeTexture(U),yt=U)}function N(U,pt,wt){wt===void 0&&(yt===null?wt=s.TEXTURE0+dt-1:wt=yt);let Gt=Ut[wt];Gt===void 0&&(Gt={type:void 0,texture:void 0},Ut[wt]=Gt),(Gt.type!==U||Gt.texture!==pt)&&(yt!==wt&&(s.activeTexture(wt),yt=wt),s.bindTexture(U,pt||re[U]),Gt.type=U,Gt.texture=pt)}function At(){let U=Ut[yt];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function lt(){try{s.compressedTexImage2D(...arguments)}catch(U){pe("WebGLState:",U)}}function xt(){try{s.compressedTexImage3D(...arguments)}catch(U){pe("WebGLState:",U)}}function $(){try{s.texSubImage2D(...arguments)}catch(U){pe("WebGLState:",U)}}function z(){try{s.texSubImage3D(...arguments)}catch(U){pe("WebGLState:",U)}}function J(){try{s.compressedTexSubImage2D(...arguments)}catch(U){pe("WebGLState:",U)}}function q(){try{s.compressedTexSubImage3D(...arguments)}catch(U){pe("WebGLState:",U)}}function A(){try{s.texStorage2D(...arguments)}catch(U){pe("WebGLState:",U)}}function M(){try{s.texStorage3D(...arguments)}catch(U){pe("WebGLState:",U)}}function k(){try{s.texImage2D(...arguments)}catch(U){pe("WebGLState:",U)}}function j(){try{s.texImage3D(...arguments)}catch(U){pe("WebGLState:",U)}}function ft(U){return u[U]!==void 0?u[U]:s.getParameter(U)}function mt(U,pt){u[U]!==pt&&(s.pixelStorei(U,pt),u[U]=pt)}function Rt(U){B.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),B.copy(U))}function gt(U){Ft.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),Ft.copy(U))}function _t(U,pt){let wt=c.get(pt);wt===void 0&&(wt=new WeakMap,c.set(pt,wt));let Gt=wt.get(U);Gt===void 0&&(Gt=s.getUniformBlockIndex(pt,U.name),s.uniformBlockBinding(pt,Gt,Gt),wt.set(U,Gt))}function zt(U,pt,wt){let Kt=c.get(pt).get(U);l[Kt]!==wt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Kt,wt),l[Kt]=wt)}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},yt=null,Ut={},f={},l={},p=new WeakMap,d=[],x=null,m=!1,g=null,v=null,S=null,y=null,R=null,w=null,_=null,b=new Nt(0,0,0),L=0,C=!1,O=null,X=null,W=null,tt=null,nt=null,B.set(0,0,s.canvas.width,s.canvas.height),Ft.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ot,disable:ue,bindFramebuffer:st,getBoundFramebuffer:jt,drawBuffers:Xt,useProgram:Ne,setBlending:G,setMaterial:I,setFlipSided:E,setCullFace:F,setLineWidth:V,setPolygonOffset:Y,setScissorTest:at,activeTexture:ct,bindTexture:N,unbindTexture:At,compressedTexImage2D:lt,compressedTexImage3D:xt,texImage2D:k,texImage3D:j,pixelStorei:mt,getParameter:ft,updateUBOMapping:_t,uniformBlockBinding:zt,texStorage2D:A,texStorage3D:M,texSubImage2D:$,texSubImage3D:z,compressedTexSubImage2D:J,compressedTexSubImage3D:q,scissor:Rt,viewport:gt,reset:le}}function BS(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,x=new FinalizationRegistry(A=>d.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return m?new OffscreenCanvas(A,M):Ea("canvas")}function v(A,M,k){let j=1,ft=q(A);if((ft.width>k||ft.height>k)&&(j=k/Math.max(ft.width,ft.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let mt=Math.floor(j*ft.width),Rt=Math.floor(j*ft.height);f===void 0&&(f=g(mt,Rt));let gt=M?g(mt,Rt):f;return gt.width=mt,gt.height=Rt,gt.getContext("2d").drawImage(A,0,0,mt,Rt),ie("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+mt+"x"+Rt+")."),gt}else return"data"in A&&ie("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),A;return A}function S(A){return A.type===Ln&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function y(A){s.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(A,M,k,j,ft,mt=!1){if(A!==null){if(s[A]!==void 0)return s[A];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Rt;j&&(Rt=t.get("EXT_texture_norm16"),Rt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let gt=M;if(M===s.RED&&(k===s.FLOAT&&(gt=s.R32F),k===s.HALF_FLOAT&&(gt=s.R16F),k===s.UNSIGNED_BYTE&&(gt=s.R8),k===s.UNSIGNED_SHORT&&Rt&&(gt=Rt.R16_EXT),k===s.SHORT&&Rt&&(gt=Rt.R16_SNORM_EXT)),M===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(gt=s.R8UI),k===s.UNSIGNED_SHORT&&(gt=s.R16UI),k===s.UNSIGNED_INT&&(gt=s.R32UI),k===s.BYTE&&(gt=s.R8I),k===s.SHORT&&(gt=s.R16I),k===s.INT&&(gt=s.R32I)),M===s.RG&&(k===s.FLOAT&&(gt=s.RG32F),k===s.HALF_FLOAT&&(gt=s.RG16F),k===s.UNSIGNED_BYTE&&(gt=s.RG8),k===s.UNSIGNED_SHORT&&Rt&&(gt=Rt.RG16_EXT),k===s.SHORT&&Rt&&(gt=Rt.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(gt=s.RG8UI),k===s.UNSIGNED_SHORT&&(gt=s.RG16UI),k===s.UNSIGNED_INT&&(gt=s.RG32UI),k===s.BYTE&&(gt=s.RG8I),k===s.SHORT&&(gt=s.RG16I),k===s.INT&&(gt=s.RG32I)),M===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(gt=s.RGB8UI),k===s.UNSIGNED_SHORT&&(gt=s.RGB16UI),k===s.UNSIGNED_INT&&(gt=s.RGB32UI),k===s.BYTE&&(gt=s.RGB8I),k===s.SHORT&&(gt=s.RGB16I),k===s.INT&&(gt=s.RGB32I)),M===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(gt=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(gt=s.RGBA16UI),k===s.UNSIGNED_INT&&(gt=s.RGBA32UI),k===s.BYTE&&(gt=s.RGBA8I),k===s.SHORT&&(gt=s.RGBA16I),k===s.INT&&(gt=s.RGBA32I)),M===s.RGB&&(k===s.UNSIGNED_SHORT&&Rt&&(gt=Rt.RGB16_EXT),k===s.SHORT&&Rt&&(gt=Rt.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(gt=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(gt=s.R11F_G11F_B10F)),M===s.RGBA){let _t=mt?Aa:Ve.getTransfer(ft);k===s.FLOAT&&(gt=s.RGBA32F),k===s.HALF_FLOAT&&(gt=s.RGBA16F),k===s.UNSIGNED_BYTE&&(gt=_t===Ke?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&Rt&&(gt=Rt.RGBA16_EXT),k===s.SHORT&&Rt&&(gt=Rt.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(gt=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(gt=s.RGB5_A1)}return(gt===s.R16F||gt===s.R32F||gt===s.RG16F||gt===s.RG32F||gt===s.RGBA16F||gt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function _(A,M){let k;return A?M===null||M===vi||M===nr?k=s.DEPTH24_STENCIL8:M===Ln?k=s.DEPTH32F_STENCIL8:M===Xr&&(k=s.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===vi||M===nr?k=s.DEPTH_COMPONENT24:M===Ln?k=s.DEPTH_COMPONENT32F:M===Xr&&(k=s.DEPTH_COMPONENT16),k}function b(A,M){return S(A)===!0||A.isFramebufferTexture&&A.minFilter!==en&&A.minFilter!==We?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function L(A){let M=new WeakRef(A);n.get(A).__ref=M,d.add(M),x.register(A,M,M)}function C(A){let M=n.get(A).__ref;M!==void 0&&(d.delete(M),x.unregister(M))}function O(A){W(A.target)}function X(A){tt(A.target)}function W(A){A.removeEventListener("dispose",O),C(A),dt(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function tt(A){A.removeEventListener("dispose",X),C(A),vt(A)}function nt(){for(let A of d){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?tt(M):W(M))}d.clear(),u.clear()}function dt(A){let M=n.get(A);if(M.__webglInit===void 0)return;let k=A.source,j=p.get(k);if(j){let ft=j[M.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&it(A),Object.keys(j).length===0&&p.delete(k)}n.remove(A)}function it(A){let M=n.get(A);s.deleteTexture(M.__webglTexture);let k=A.source,j=p.get(k);delete j[M.__cacheKey],a.memory.textures--}function vt(A){let M=n.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&W(k),A.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(M.__webglFramebuffer[ft]))for(let mt=0;mt<M.__webglFramebuffer[ft].length;mt++)s.deleteFramebuffer(M.__webglFramebuffer[ft][mt]);else s.deleteFramebuffer(M.__webglFramebuffer[ft]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[ft])}else{if(Array.isArray(M.__webglFramebuffer))for(let ft=0;ft<M.__webglFramebuffer.length;ft++)s.deleteFramebuffer(M.__webglFramebuffer[ft]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ft=0;ft<M.__webglColorRenderbuffer.length;ft++)M.__webglColorRenderbuffer[ft]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[ft]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let j=A.textures;for(let ft=0,mt=j.length;ft<mt;ft++){let Rt=n.get(j[ft]);Rt.__webglTexture&&(s.deleteTexture(Rt.__webglTexture),a.memory.textures--),n.remove(j[ft])}n.remove(A)}let ut=0;function yt(){ut=0}function Ut(){return ut}function Qt(A){ut=A}function xe(){let A=ut;return A>=i.maxTextures&&ie("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),ut+=1,A}function B(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function Ft(A,M){let k=n.get(A);if(A.isVideoTexture&&z(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let j=A.image;if(j===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{G(k,A,M);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+M)}function se(A,M){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){G(k,A,M);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+M)}function re(A,M){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){G(k,A,M);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+M)}function Ot(A,M){let k=n.get(A);if(A.version>0&&k.__version!==A.version){I(k,A,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+M)}let ue={[Ma]:s.REPEAT,[ti]:s.CLAMP_TO_EDGE,[Sa]:s.MIRRORED_REPEAT},st={[en]:s.NEAREST,[Qa]:s.NEAREST_MIPMAP_NEAREST,[Bl]:s.NEAREST_MIPMAP_LINEAR,[We]:s.LINEAR,[Yu]:s.LINEAR_MIPMAP_NEAREST,[ls]:s.LINEAR_MIPMAP_LINEAR},jt={[Jd]:s.NEVER,[sf]:s.ALWAYS,[jd]:s.LESS,[ef]:s.LEQUAL,[Kd]:s.EQUAL,[nf]:s.GEQUAL,[$d]:s.GREATER,[Qd]:s.NOTEQUAL};function Xt(A,M){let k=M.magFilter,j=M.minFilter;if(M.type===Ln&&M.format!==Gi&&M.format!==Ji&&t.has("OES_texture_float_linear")===!1&&((k!==en||j!==en&&j!==Qa)&&Gn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=en,j=j!==en&&j!==We&&M.mipmaps.length>0?Qa:en),s.texParameteri(A,s.TEXTURE_WRAP_S,ue[M.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,ue[M.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,ue[M.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,st[k]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,st[j]),M.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,jt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===en||M.minFilter!==Bl&&M.minFilter!==ls||M.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ne(A,M){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",O),L(M));let j=M.source,ft=p.get(j);ft===void 0&&(ft={},p.set(j,ft));let mt=B(M);if(mt!==A.__cacheKey){ft[mt]===void 0&&(ft[mt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ft[mt].usedTimes++;let Rt=ft[A.__cacheKey];Rt!==void 0&&(ft[A.__cacheKey].usedTimes--,Rt.usedTimes===0&&it(M)),A.__cacheKey=mt,A.__webglTexture=ft[mt].texture}return k}function Mt(A,M,k){return Math.floor(Math.floor(A/k)/M)}function kt(A,M,k,j){let mt=A.updateRanges;if(mt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,k,j,M.data);else{mt.sort((le,U)=>le.start-U.start);let Rt=0;for(let le=1;le<mt.length;le++){let U=mt[Rt],pt=mt[le],wt=U.start+U.count,Gt=Mt(pt.start,M.width,4),Kt=Mt(U.start,M.width,4);pt.start<=wt+1&&Gt===Kt&&Mt(pt.start+pt.count-1,M.width,4)===Gt?U.count=Math.max(U.count,pt.start+pt.count-U.start):(++Rt,mt[Rt]=pt)}mt.length=Rt+1;let gt=e.getParameter(s.UNPACK_ROW_LENGTH),_t=e.getParameter(s.UNPACK_SKIP_PIXELS),zt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let le=0,U=mt.length;le<U;le++){let pt=mt[le],wt=Math.floor(pt.start/4),Gt=Math.ceil(pt.count/4),Kt=wt%M.width,Yt=Math.floor(wt/M.width),ve=Gt,Ct=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Kt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Yt),e.texSubImage2D(s.TEXTURE_2D,0,Kt,Yt,ve,Ct,k,j,M.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,gt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(s.UNPACK_SKIP_ROWS,zt)}}function G(A,M,k){let j=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=s.TEXTURE_3D);let ft=Ne(A,M),mt=M.source;e.bindTexture(j,A.__webglTexture,s.TEXTURE0+k);let Rt=n.get(mt);if(mt.version!==Rt.__version||ft===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Ct=Ve.getPrimaries(Ve.workingColorSpace),Ee=M.colorSpace===hs?null:Ve.getPrimaries(M.colorSpace),fe=M.colorSpace===hs||Ct===Ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe)}e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let _t=v(M.image,!1,i.maxTextureSize);_t=J(M,_t);let zt=r.convert(M.format,M.colorSpace),le=r.convert(M.type),U=w(M.internalFormat,zt,le,M.normalized,M.colorSpace,M.isVideoTexture);Xt(j,M);let pt,wt=M.mipmaps,Gt=M.isVideoTexture!==!0,Kt=Rt.__version===void 0||ft===!0,Yt=mt.dataReady,ve=b(M,_t);if(M.isDepthTexture)U=_(M.format===Ji,M.type),Kt&&(Gt?e.texStorage2D(s.TEXTURE_2D,1,U,_t.width,_t.height):e.texImage2D(s.TEXTURE_2D,0,U,_t.width,_t.height,0,zt,le,null));else if(M.isDataTexture)if(wt.length>0){Gt&&Kt&&e.texStorage2D(s.TEXTURE_2D,ve,U,wt[0].width,wt[0].height);for(let Ct=0,Ee=wt.length;Ct<Ee;Ct++)pt=wt[Ct],Gt?Yt&&e.texSubImage2D(s.TEXTURE_2D,Ct,0,0,pt.width,pt.height,zt,le,pt.data):e.texImage2D(s.TEXTURE_2D,Ct,U,pt.width,pt.height,0,zt,le,pt.data);M.generateMipmaps=!1}else Gt?(Kt&&e.texStorage2D(s.TEXTURE_2D,ve,U,_t.width,_t.height),Yt&&kt(M,_t,zt,le)):e.texImage2D(s.TEXTURE_2D,0,U,_t.width,_t.height,0,zt,le,_t.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Gt&&Kt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ve,U,wt[0].width,wt[0].height,_t.depth);for(let Ct=0,Ee=wt.length;Ct<Ee;Ct++)if(pt=wt[Ct],M.format!==Dn)if(zt!==null)if(Gt){if(Yt)if(M.layerUpdates.size>0){let fe=lf(pt.width,pt.height,M.format,M.type);for(let ee of M.layerUpdates){let Fe=pt.data.subarray(ee*fe/pt.data.BYTES_PER_ELEMENT,(ee+1)*fe/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ct,0,0,ee,pt.width,pt.height,1,zt,Fe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ct,0,0,0,pt.width,pt.height,_t.depth,zt,pt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ct,U,pt.width,pt.height,_t.depth,0,pt.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?Yt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Ct,0,0,0,pt.width,pt.height,_t.depth,zt,le,pt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Ct,U,pt.width,pt.height,_t.depth,0,zt,le,pt.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Gt&&Kt&&e.texStorage2D(s.TEXTURE_2D,ve,U,wt[0].width,wt[0].height);for(let Ct=0,Ee=wt.length;Ct<Ee;Ct++)pt=wt[Ct],M.format!==Dn?zt!==null?Gt?Yt&&e.compressedTexSubImage2D(s.TEXTURE_2D,Ct,0,0,pt.width,pt.height,zt,pt.data):e.compressedTexImage2D(s.TEXTURE_2D,Ct,U,pt.width,pt.height,0,pt.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?Yt&&e.texSubImage2D(s.TEXTURE_2D,Ct,0,0,pt.width,pt.height,zt,le,pt.data):e.texImage2D(s.TEXTURE_2D,Ct,U,pt.width,pt.height,0,zt,le,pt.data)}else if(M.isDataArrayTexture)if(Gt){if(Kt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ve,U,_t.width,_t.height,_t.depth),Yt)if(M.layerUpdates.size>0){let Ct=lf(_t.width,_t.height,M.format,M.type);for(let Ee of M.layerUpdates){let fe=_t.data.subarray(Ee*Ct/_t.data.BYTES_PER_ELEMENT,(Ee+1)*Ct/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ee,_t.width,_t.height,1,zt,le,fe)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,zt,le,_t.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,U,_t.width,_t.height,_t.depth,0,zt,le,_t.data);else if(M.isData3DTexture)Gt?(Kt&&e.texStorage3D(s.TEXTURE_3D,ve,U,_t.width,_t.height,_t.depth),Yt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,zt,le,_t.data)):e.texImage3D(s.TEXTURE_3D,0,U,_t.width,_t.height,_t.depth,0,zt,le,_t.data);else if(M.isFramebufferTexture){if(Kt)if(Gt)e.texStorage2D(s.TEXTURE_2D,ve,U,_t.width,_t.height);else{let Ct=_t.width,Ee=_t.height;for(let fe=0;fe<ve;fe++)e.texImage2D(s.TEXTURE_2D,fe,U,Ct,Ee,0,zt,le,null),Ct>>=1,Ee>>=1}}else if(M.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let Ct=s.canvas;if(Ct.getAttribute("content")!=="drawable"&&Ct.setAttribute("content","drawable"),_t.hasAttribute("drawable")||_t.setAttribute("drawable",""),_t.parentNode!==Ct){Ct.appendChild(_t),u.add(M),Ct.onpaint=Fe=>{let rn=Fe.changedElements;for(let dn of u)rn.includes(dn.image)&&(dn.needsUpdate=!0)},Ct.requestPaint();return}let Ee;try{Ee=Ct.getElementImageDefaultSize(_t)}catch(Fe){if(Fe.name!=="InvalidStateError")throw Fe;Ct.requestPaint();return}let fe=Math.ceil(Ee.width),ee=Math.ceil(Ee.height);if(fe===0||ee===0)return;(Kt||A.__width!==fe||A.__height!==ee)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,fe,ee,0,s.RGBA,s.UNSIGNED_BYTE,null),A.__width=fe,A.__height=ee),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,_t,{width:fe,height:ee}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(wt.length>0){if(Gt&&Kt){let Ct=q(wt[0]);e.texStorage2D(s.TEXTURE_2D,ve,U,Ct.width,Ct.height)}for(let Ct=0,Ee=wt.length;Ct<Ee;Ct++)pt=wt[Ct],Gt?Yt&&e.texSubImage2D(s.TEXTURE_2D,Ct,0,0,zt,le,pt):e.texImage2D(s.TEXTURE_2D,Ct,U,zt,le,pt);M.generateMipmaps=!1}else if(Gt){if(Kt){let Ct=q(_t);e.texStorage2D(s.TEXTURE_2D,ve,U,Ct.width,Ct.height)}Yt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,zt,le,_t)}else e.texImage2D(s.TEXTURE_2D,0,U,zt,le,_t);S(M)&&M.mipmapsAutoUpdate===!0&&y(j),Rt.__version=mt.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function I(A,M,k){if(M.image.length!==6)return;let j=Ne(A,M),ft=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+k);let mt=n.get(ft);if(ft.version!==mt.__version||j===!0){e.activeTexture(s.TEXTURE0+k);let Rt=Ve.getPrimaries(Ve.workingColorSpace),gt=M.colorSpace===hs?null:Ve.getPrimaries(M.colorSpace),_t=M.colorSpace===hs||Rt===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let zt=M.isCompressedTexture||M.image[0].isCompressedTexture,le=M.image[0]&&M.image[0].isDataTexture,U=[];for(let ee=0;ee<6;ee++)!zt&&!le?U[ee]=v(M.image[ee],!0,i.maxCubemapSize):U[ee]=le?M.image[ee].image:M.image[ee],U[ee]=J(M,U[ee]);let pt=U[0],wt=r.convert(M.format,M.colorSpace),Gt=r.convert(M.type),Kt=w(M.internalFormat,wt,Gt,M.normalized,M.colorSpace),Yt=M.isVideoTexture!==!0,ve=mt.__version===void 0||j===!0,Ct=ft.dataReady,Ee=b(M,pt);Xt(s.TEXTURE_CUBE_MAP,M);let fe;if(M.isDepthTexture){if(Kt=_(M.format===Ji,M.type),ve)if(Yt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Kt,pt.width,pt.height);else for(let ee=0;ee<6;ee++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Kt,pt.width,pt.height,0,wt,Gt,null)}else if(zt){Yt&&ve&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ee,Kt,pt.width,pt.height);for(let ee=0;ee<6;ee++){fe=U[ee].mipmaps;for(let Fe=0;Fe<fe.length;Fe++){let rn=fe[Fe];M.format!==Dn?wt!==null?Yt?Ct&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe,0,0,rn.width,rn.height,wt,rn.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe,Kt,rn.width,rn.height,0,rn.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?Ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe,0,0,rn.width,rn.height,wt,Gt,rn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe,Kt,rn.width,rn.height,0,wt,Gt,rn.data)}}}else{if(fe=M.mipmaps,Yt&&ve){fe.length>0&&Ee++;let ee=q(U[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ee,Kt,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(le){Yt?Ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,U[ee].width,U[ee].height,wt,Gt,U[ee].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Kt,U[ee].width,U[ee].height,0,wt,Gt,U[ee].data);for(let Fe=0;Fe<fe.length;Fe++){let dn=fe[Fe].image[ee].image;Yt?Ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe+1,0,0,dn.width,dn.height,wt,Gt,dn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe+1,Kt,dn.width,dn.height,0,wt,Gt,dn.data)}}else{Yt?Ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,wt,Gt,U[ee]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Kt,wt,Gt,U[ee]);for(let Fe=0;Fe<fe.length;Fe++){let rn=fe[Fe];Yt?Ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe+1,0,0,wt,Gt,rn.image[ee]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe+1,Kt,wt,Gt,rn.image[ee])}}}S(M)&&M.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),mt.__version=ft.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function E(A,M,k,j,ft,mt){let Rt=r.convert(k.format,k.colorSpace),gt=r.convert(k.type),_t=w(k.internalFormat,Rt,gt,k.normalized,k.colorSpace),zt=n.get(M),le=n.get(k);if(le.__renderTarget=M,!zt.__hasExternalTextures){let U=Math.max(1,M.width>>mt),pt=Math.max(1,M.height>>mt);ft===s.TEXTURE_3D||ft===s.TEXTURE_2D_ARRAY?e.texImage3D(ft,mt,_t,U,pt,M.depth,0,Rt,gt,null):e.texImage2D(ft,mt,_t,U,pt,0,Rt,gt,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),$(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,ft,le.__webglTexture,0,xt(M)):(ft===s.TEXTURE_2D||ft>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,ft,le.__webglTexture,mt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function F(A,M,k){if(s.bindRenderbuffer(s.RENDERBUFFER,A),M.depthBuffer){let j=M.depthTexture,ft=j&&j.isDepthTexture?j.type:null,mt=_(M.stencilBuffer,ft),Rt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;$(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt(M),mt,M.width,M.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt(M),mt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,mt,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,A)}else{let j=M.textures;for(let ft=0;ft<j.length;ft++){let mt=j[ft],Rt=r.convert(mt.format,mt.colorSpace),gt=r.convert(mt.type),_t=w(mt.internalFormat,Rt,gt,mt.normalized,mt.colorSpace);$(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt(M),_t,M.width,M.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt(M),_t,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,_t,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function V(A,M,k){let j=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(M.depthTexture);ft.__renderTarget=M;let mt=j?M.depthTexture.image[0]:M.depthTexture.image;(!ft.__webglTexture||mt.width!==M.width||mt.height!==M.height)&&(mt.width=M.width,mt.height=M.height,M.depthTexture.needsUpdate=!0),j?Ot(M.depthTexture,0):Ft(M.depthTexture,0);let Rt=ft.__webglTexture,gt=xt(M),_t=j?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,zt=M.depthTexture.format===Ji?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===Gi)$(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,zt,_t,Rt,0,gt):s.framebufferTexture2D(s.FRAMEBUFFER,zt,_t,Rt,0);else if(M.depthTexture.format===Ji)$(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,zt,_t,Rt,0,gt):s.framebufferTexture2D(s.FRAMEBUFFER,zt,_t,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Y(A){let M=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let j=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){let ft=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",ft)};j.addEventListener("dispose",ft),M.__depthDisposeCallback=ft}M.__boundDepthTexture=j}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let j=0;j<6;j++)V(M.__webglFramebuffer[j],A,j);else A.texture.mipmaps.length>0?V(M.__webglFramebuffer[0],A,0):V(M.__webglFramebuffer,A,0);else if(k){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=s.createRenderbuffer(),F(M.__webglDepthbuffer[j],A,!1);else{let ft=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=M.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,mt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),F(M.__webglDepthbuffer,A,!1);else{let ft=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,mt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function at(A,M,k){let j=n.get(A);M!==void 0&&E(j.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Y(A)}function ct(A){let M=A.texture,k=n.get(A),j=n.get(M);A.addEventListener("dispose",X),L(A);let ft=A.textures,mt=A.isWebGLCubeRenderTarget===!0,Rt=ft.length>1;if(Rt||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=M.version,a.memory.textures++),mt){k.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(M.mipmaps.length>0){k.__webglFramebuffer[gt]=[];for(let _t=0;_t<M.mipmaps.length;_t++)k.__webglFramebuffer[gt][_t]=s.createFramebuffer()}else k.__webglFramebuffer[gt]=s.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let gt=0;gt<M.mipmaps.length;gt++)k.__webglFramebuffer[gt]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let gt=0,_t=ft.length;gt<_t;gt++){let zt=n.get(ft[gt]);zt.__webglTexture===void 0&&(zt.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&$(A)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let gt=0;gt<ft.length;gt++){let _t=ft[gt];k.__webglColorRenderbuffer[gt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[gt]);let zt=r.convert(_t.format,_t.colorSpace),le=r.convert(_t.type),U=w(_t.internalFormat,zt,le,_t.normalized,_t.colorSpace,A.isXRRenderTarget===!0),pt=xt(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,pt,U,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,k.__webglColorRenderbuffer[gt])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),F(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(mt){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),Xt(s.TEXTURE_CUBE_MAP,M);for(let gt=0;gt<6;gt++)if(M.mipmaps.length>0)for(let _t=0;_t<M.mipmaps.length;_t++)E(k.__webglFramebuffer[gt][_t],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,_t);else E(k.__webglFramebuffer[gt],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);S(M)?y(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let gt=0,_t=ft.length;gt<_t;gt++){let zt=ft[gt],le=n.get(zt),U=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(U=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(U,le.__webglTexture),Xt(U,zt),E(k.__webglFramebuffer,A,zt,s.COLOR_ATTACHMENT0+gt,U,0),S(zt)&&y(U)}e.unbindTexture()}else{let gt=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(gt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(gt,j.__webglTexture),Xt(gt,M),M.mipmaps.length>0)for(let _t=0;_t<M.mipmaps.length;_t++)E(k.__webglFramebuffer[_t],A,M,s.COLOR_ATTACHMENT0,gt,_t);else E(k.__webglFramebuffer,A,M,s.COLOR_ATTACHMENT0,gt,0);S(M)?y(gt):M.mipmaps.length>0&&s.texParameteri(gt,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Y(A)}function N(A){let M=A.textures;for(let k=0,j=M.length;k<j;k++){let ft=M[k];if(S(ft)&&ft.mipmapsAutoUpdate===!0){let mt=R(A),Rt=n.get(ft).__webglTexture;e.bindTexture(mt,Rt),y(mt),e.unbindTexture()}}}let At=[];function lt(A){if(A.samples>0){if($(A)===!1){let M=A.textures,k=A.width,j=A.height,ft=s.COLOR_BUFFER_BIT,mt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=n.get(A),gt=M.length>1;if(gt)for(let zt=0;zt<M.length;zt++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+zt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+zt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let zt=0;zt<M.length;zt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ft|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ft|=s.STENCIL_BUFFER_BIT)),gt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[zt]);let le=n.get(M[zt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,le,0)}s.blitFramebuffer(0,0,k,j,0,0,k,j,ft,s.NEAREST),l===!0&&(At.length=0,At.push(s.COLOR_ATTACHMENT0+zt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&At.push(mt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,At))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),gt)for(let zt=0;zt<M.length;zt++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+zt,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[zt]);let le=n.get(M[zt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+zt,s.TEXTURE_2D,le,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function xt(A){return Math.min(i.maxSamples,A.samples)}function $(A){let M=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function z(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function J(A,M){let k=A.colorSpace,j=A.format,ft=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Ta&&k!==hs&&(Ve.getTransfer(k)===Ke?(j!==Dn||ft!==ii)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pe("WebGLTextures: Unsupported texture color space:",k)),M}function q(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=xe,this.resetTextureUnits=yt,this.getTextureUnits=Ut,this.setTextureUnits=Qt,this.setTexture2D=Ft,this.setTexture2DArray=se,this.setTexture3D=re,this.setTextureCube=Ot,this.rebindTextures=at,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=E,this.useMultisampledRTT=$,this.dispose=nt}function Ug(s,t){function e(n,i=hs){let r,a=Ve.getTransfer(i);if(n===ii)return s.UNSIGNED_BYTE;if(n===kl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ju)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zu)return s.BYTE;if(n===Ju)return s.SHORT;if(n===Xr)return s.UNSIGNED_SHORT;if(n===Gl)return s.INT;if(n===vi)return s.UNSIGNED_INT;if(n===Ln)return s.FLOAT;if(n===Ri)return s.HALF_FLOAT;if(n===$u)return s.ALPHA;if(n===Qu)return s.RGB;if(n===Dn)return s.RGBA;if(n===Gi)return s.DEPTH_COMPONENT;if(n===Ji)return s.DEPTH_STENCIL;if(n===Hl)return s.RED;if(n===to)return s.RED_INTEGER;if(n===Es)return s.RG;if(n===Wl)return s.RG_INTEGER;if(n===Xl)return s.RGBA_INTEGER;if(n===eo||n===no||n===io||n===so)if(a===Ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ql||n===Yl||n===Zl||n===Jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jl||n===Kl||n===$l||n===Ql||n===tc||n===ro||n===ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jl||n===Kl)return a===Ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$l)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ql)return r.COMPRESSED_R11_EAC;if(n===tc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ro)return r.COMPRESSED_RG11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ic)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ac)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gc||n===xc||n===_c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===gc)return a===Ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vc||n===yc||n===ao||n===Mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var GS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kS=`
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

}`,Tp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Da(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Mn({vertexShader:GS,fragmentShader:kS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ap=class extends li{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,x=typeof XRWebGLBinding<"u",m=new Tp,g={},v=e.getContextAttributes(),S=null,y=null,R=[],w=[],_=new Tt,b=null,L=null,C=new ln;C.viewport=new Xe;let O=new ln;O.viewport=new Xe;let X=[C,O],W=new Ll,tt=null,nt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Ft=R[B];return Ft===void 0&&(Ft=new br,R[B]=Ft),Ft.getTargetRaySpace()},this.getControllerGrip=function(B){let Ft=R[B];return Ft===void 0&&(Ft=new br,R[B]=Ft),Ft.getGripSpace()},this.getHand=function(B){let Ft=R[B];return Ft===void 0&&(Ft=new br,R[B]=Ft),Ft.getHandSpace()};function dt(B){let Ft=w.indexOf(B.inputSource);if(Ft===-1)return;let se=R[Ft];se!==void 0&&(se.update(B.inputSource,B.frame,c||a),se.dispatchEvent({type:B.type,data:B.inputSource}))}function it(){i.removeEventListener("select",dt),i.removeEventListener("selectstart",dt),i.removeEventListener("selectend",dt),i.removeEventListener("squeeze",dt),i.removeEventListener("squeezestart",dt),i.removeEventListener("squeezeend",dt),i.removeEventListener("end",it),i.removeEventListener("inputsourceschange",vt);for(let B=0;B<R.length;B++){let Ft=w[B];Ft!==null&&(w[B]=null,R[B].disconnect(Ft))}tt=null,nt=null,m.reset();for(let B in g)delete g[B];if(t.setRenderTarget(S),p=null,f=null,u=null,i=null,y=null,xe.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),L!==null){let B=L.camera;B.fov=L.fov,B.zoom=L.zoom,B.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",dt),i.addEventListener("selectstart",dt),i.addEventListener("selectend",dt),i.addEventListener("squeeze",dt),i.addEventListener("squeezestart",dt),i.addEventListener("squeezeend",dt),i.addEventListener("end",it),i.addEventListener("inputsourceschange",vt),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,re=null,Ot=null;v.depth&&(Ot=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,se=v.stencil?Ji:Gi,re=v.stencil?nr:vi);let ue={colorFormat:e.RGBA8,depthFormat:Ot,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ue),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Zn(f.textureWidth,f.textureHeight,{format:Dn,type:ii,depthTexture:new ss(f.textureWidth,f.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,se),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Zn(p.framebufferWidth,p.framebufferHeight,{format:Dn,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),xe.setContext(i),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function vt(B){for(let Ft=0;Ft<B.removed.length;Ft++){let se=B.removed[Ft],re=w.indexOf(se);re>=0&&(w[re]=null,R[re].disconnect(se))}for(let Ft=0;Ft<B.added.length;Ft++){let se=B.added[Ft],re=w.indexOf(se);if(re===-1){for(let ue=0;ue<R.length;ue++)if(ue>=w.length){w.push(se),re=ue;break}else if(w[ue]===null){w[ue]=se,re=ue;break}if(re===-1)break}let Ot=R[re];Ot&&Ot.connect(se)}}function ut(B,Ft){Ft===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Ft.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;let Ft=B.near,se=B.far;m.texture!==null&&(m.depthNear>0&&(Ft=m.depthNear),m.depthFar>0&&(se=m.depthFar)),W.near=O.near=C.near=Ft,W.far=O.far=C.far=se,(tt!==W.near||nt!==W.far)&&(i.updateRenderState({depthNear:W.near,depthFar:W.far}),tt=W.near,nt=W.far),W.layers.mask=B.layers.mask|6,C.layers.mask=W.layers.mask&-5,O.layers.mask=W.layers.mask&-3;let re=B.parent,Ot=W.cameras;ut(W,re);for(let ue=0;ue<Ot.length;ue++)ut(Ot[ue],re);W.projectionMatrix.copy(C.projectionMatrix),W.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&B.isPerspectiveCamera&&(L={camera:B,fov:B.fov,zoom:B.zoom}),yt(B,W,re)};function yt(B,Ft,se){se===null?B.matrix.copy(Ft.matrixWorld):(B.matrix.copy(se.matrixWorld),B.matrix.invert(),B.matrix.multiply(Ft.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Ft.projectionMatrix),B.projectionMatrixInverse.copy(Ft.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=vr*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(W)},this.getCameraTexture=function(B){return g[B]};let Ut=null;function Qt(B,Ft){if(h=Ft.getViewerPose(c||a),d=Ft,h!==null){let se=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let re=!1;se.length!==W.cameras.length&&(W.cameras.length=0,re=!0);for(let jt=0;jt<se.length;jt++){let Xt=se[jt],Ne=null;if(p!==null)Ne=p.getViewport(Xt);else{let kt=u.getViewSubImage(f,Xt);Ne=kt.viewport,jt===0&&(t.setRenderTargetTextures(y,kt.colorTexture,kt.depthStencilTexture),t.setRenderTarget(y))}let Mt=X[jt];Mt===void 0&&(Mt=new ln,Mt.layers.enable(jt),Mt.viewport=new Xe,X[jt]=Mt),Mt.matrix.fromArray(Xt.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(Xt.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),jt===0&&(W.matrix.copy(Mt.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),re===!0&&W.cameras.push(Mt)}let Ot=i.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let jt=u.getDepthInformation(se[0]);jt&&jt.isValid&&jt.texture&&m.init(jt,i.renderState)}if(Ot&&Ot.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let jt=0;jt<se.length;jt++){let Xt=se[jt].camera;if(Xt){let Ne=g[Xt];Ne||(Ne=new Da,g[Xt]=Ne);let Mt=u.getCameraImage(Xt);Ne.sourceTexture=Mt}}}}for(let se=0;se<R.length;se++){let re=w[se],Ot=R[se];re!==null&&Ot!==void 0&&Ot.update(re,Ft,c||a)}Ut&&Ut(B,Ft),Ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ft}),d=null}let xe=new Tg;xe.setAnimationLoop(Qt),this.setAnimationLoop=function(B){Ut=B},this.dispose=function(){}}},VS=new Ae,Fg=new Ce;Fg.set(-1,0,0,0,1,0,0,0,1);function HS(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,ap(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Tn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Tn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),S=v.envMap,y=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(VS.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Fg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Tn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function WS(s,t,e,n){let i={},r={};function a(v,S){let y=S.program;n.uniformBlockBinding(v,y,i[v.id])}function o(v,S){let y=i[v.id];y===void 0&&(d(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",m));let R=S.program;n.updateUBOMapping(v,R);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let S=s.createBuffer(),y=v.__size,R=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,y,R),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(v){let S=i[v.id],y=v.uniforms,R=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let w=0,_=y.length;w<_;w++){let b=y[w];if(Array.isArray(b))for(let L=0,C=b.length;L<C;L++)h(b[L],w,L,R);else h(b,w,0,R)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,S,y,R){if(f(v,S,y,R)===!0){let w=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let L=0;L<_.length;L++){let C=_[L],O=x(C,!0);u(C,v.__data,b),b+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,v.__data)}}function u(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function f(v,S,y,R){let w=v.value,_=S+"_"+y;if(Array.isArray(w)){R[_]===void 0&&(R[_]=[]);let b=R[_],L=!1;for(let C=0;C<w.length;C++)p(w[C],b,C)===!0&&(L=!0);return L}return p(w,R,_)}function p(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let R=S[y];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function d(v){let S=v.uniforms,y=0,R=16;for(let _=0,b=S.length;_<b;_++){let L=Array.isArray(S[_])?S[_]:[S[_]];for(let C=0,O=L.length;C<O;C++){let X=L[C],W=Array.isArray(X.value)?X.value:[X.value],tt=Array.isArray(S[_])||Array.isArray(X.value),nt=y;for(let it=0,vt=W.length;it<vt;it++){let ut=W[it],yt=x(ut,tt),Ut=y%R,Qt=Ut%yt.boundary,xe=Ut+Qt;y+=Qt,xe!==0&&R-xe<yt.storage&&(y+=R-xe),it===0&&(nt=y),y+=yt.storage}let dt=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new dt((y-nt)/Float32Array.BYTES_PER_ELEMENT),X.__offset=nt}}let w=y%R;return w>0&&(y+=R-w),v.__size=y,v.__cache={},this}function x(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let S=v.target;S.removeEventListener("dispose",m),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:g}}var XS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),us=null;function qS(){return us===null&&(us=new Pn(XS,16,16,Es,Ri),us.name="DFG_LUT",us.minFilter=We,us.magFilter=We,us.wrapS=ti,us.wrapT=ti,us.generateMipmaps=!1,us.needsUpdate=!0),us}var Rc=class{constructor(t={}){let{canvas:e=tp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ii}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let x=p,m=new Set([Xl,Wl,to]),g=new Set([ii,vi,Xr,nr,kl,Vl]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,_=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,O=!1,X=null,W=null,tt=null,nt=null;this._outputColorSpace=hn;let dt=0,it=0,vt=null,ut=-1,yt=null,Ut=new Xe,Qt=new Xe,xe=null,B=new Nt(0),Ft=0,se=e.width,re=e.height,Ot=1,ue=null,st=null,jt=new Xe(0,0,se,re),Xt=new Xe(0,0,se,re),Ne=!1,Mt=new ns,kt=new Pa,G=!1,I=!1,E=new Ae,F=new P,V=new Xe,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ct(){return vt===null?Ot:1}let N=n;function At(T,H){return e.getContext(T,H)}let lt,xt,$,z,J,q,A,M,k,j,ft,mt,Rt,gt,_t,zt,le,U,pt,wt,Gt,Kt,Yt;try{let T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ee,!1),e.addEventListener("webglcontextrestored",fe,!1),e.addEventListener("webglcontextcreationerror",ee,!1),N===null){let H="webgl2";if(N=At(H,T),N===null)throw At(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ve()}catch(T){throw e.removeEventListener("webglcontextlost",Ee,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",ee,!1),pe("WebGLRenderer: "+T.message),T}function ve(){lt=new sM(N),lt.init(),Gt=new Ug(N,lt),xt=new Yy(N,lt,t,Gt),$=new OS(N,lt),xt.reversedDepthBuffer&&f&&$.buffers.depth.setReversed(!0),W=N.createFramebuffer(),tt=N.createFramebuffer(),nt=N.createFramebuffer(),z=new oM(N),J=new wS,q=new BS(N,lt,$,J,xt,Gt,z),A=new iM(C),M=new av(N),Kt=new Xy(N,M),k=new rM(N,M,z,Kt),j=new cM(N,k,M,Kt,z),U=new lM(N,xt,q),_t=new Zy(J),ft=new bS(C,A,lt,xt,Kt,_t),mt=new HS(C,J),Rt=new AS,gt=new LS(lt),le=new Wy(C,A,$,j,d,l),zt=new zS(C,j,xt),Yt=new WS(N,z,xt,$),pt=new qy(N,lt,z),wt=new aM(N,lt,z),z.programs=ft.programs,C.capabilities=xt,C.extensions=lt,C.properties=J,C.renderLists=Rt,C.shadowMap=zt,C.state=$,C.info=z}x!==ii&&(L=new uM(x,e.width,e.height,o,i,r));let Ct=new Ap(C,N);this.xr=Ct,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=lt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=lt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Ot},this.setPixelRatio=function(T){T===void 0||T===Ot||(Ot=T,this.setSize(se,re,!1))},this.getSize=function(T){return T.set(se,re)},this.setSize=function(T,H,K=!0){if(Ct.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}se=T,re=H,e.width=Math.floor(T*Ot),e.height=Math.floor(H*Ot),K===!0&&(e.style.width=T+"px",e.style.height=H+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(se*Ot,re*Ot).floor()},this.setDrawingBufferSize=function(T,H,K){se=T,re=H,Ot=K,e.width=Math.floor(T*K),e.height=Math.floor(H*K),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,H)},this.setEffects=function(T){if(x===ii){pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let H=0;H<T.length;H++)if(T[H].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Ut)},this.getViewport=function(T){return T.copy(jt)},this.setViewport=function(T,H,K,Z){T.isVector4?jt.set(T.x,T.y,T.z,T.w):jt.set(T,H,K,Z),$.viewport(Ut.copy(jt).multiplyScalar(ct()).round())},this.getScissor=function(T){return T.copy(Xt)},this.setScissor=function(T,H,K,Z){T.isVector4?Xt.set(T.x,T.y,T.z,T.w):Xt.set(T,H,K,Z),$.scissor(Qt.copy(Xt).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(T){$.setScissorTest(Ne=T)},this.setOpaqueSort=function(T){ue=T},this.setTransparentSort=function(T){st=T},this.getClearColor=function(T){return T.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor(...arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,K=!0){let Z=0;if(T){let Q=!1;if(vt!==null){let Ht=vt.texture.format;Q=m.has(Ht)}if(Q){let Ht=vt.texture.type,ce=g.has(Ht),Wt=le.getClearColor(),ne=le.getClearAlpha(),ge=Wt.r,Le=Wt.g,He=Wt.b;ce?(v[0]=ge,v[1]=Le,v[2]=He,v[3]=ne,N.clearBufferuiv(N.COLOR,0,v)):(S[0]=ge,S[1]=Le,S[2]=He,S[3]=ne,N.clearBufferiv(N.COLOR,0,S))}else Z|=N.COLOR_BUFFER_BIT}H&&(Z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(Z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&N.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),X=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ee,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",ee,!1),L!==null&&L.dispose(),le.dispose(),Rt.dispose(),gt.dispose(),q.dispose(),J.dispose(),A.dispose(),j.dispose(),k.dispose(),Kt.dispose(),Yt.dispose(),ft.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",Et),Ct.removeEventListener("sessionend",It),Zt.stop()};function Ee(T){T.preventDefault(),Ra("WebGLRenderer: Context Lost."),O=!0}function fe(){Ra("WebGLRenderer: Context Restored."),O=!1;let T=z.autoReset,H=zt.enabled,K=zt.autoUpdate,Z=zt.needsUpdate,Q=zt.type;ve(),z.autoReset=T,zt.enabled=H,zt.autoUpdate=K,zt.needsUpdate=Z,zt.type=Q}function ee(T){pe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Fe(T){let H=T.target;H.removeEventListener("dispose",Fe),rn(H)}function rn(T){dn(T),J.remove(T)}function dn(T){let H=J.get(T).programs;H!==void 0&&(H.forEach(function(K){ft.releaseProgram(K)}),(T.isShaderMaterial||T.isNodeMaterial)&&ft.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,K,Z,Q,Ht){H===null&&(H=Y);let ce=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Wt=un(T,H,K,Z,Q);$.setMaterial(Z,ce);let ne=K.index,ge=1;if(Z.wireframe===!0){if(ne=k.getWireframeAttribute(K),ne===void 0)return;ge=2}let Le=K.drawRange,He=K.attributes.position,me=Le.start*ge,ke=(Le.start+Le.count)*ge;Ht!==null&&(me=Math.max(me,Ht.start*ge),ke=Math.min(ke,(Ht.start+Ht.count)*ge)),ne!==null?(me=Math.max(me,0),ke=Math.min(ke,ne.count)):He!=null&&(me=Math.max(me,0),ke=Math.min(ke,He.count));let pn=ke-me;if(pn<0||pn===1/0)return;Kt.setup(Q,Z,Wt,K,ne);let an,sn=pt;if(ne!==null&&(an=M.get(ne),sn=wt,sn.setIndex(an)),Q.isMesh)Z.wireframe===!0?($.setLineWidth(Z.wireframeLinewidth*ct()),sn.setMode(N.LINES)):sn.setMode(N.TRIANGLES);else if(Q.isLine){let Hn=Z.linewidth;Hn===void 0&&(Hn=1),$.setLineWidth(Hn*ct()),Q.isLineSegments?sn.setMode(N.LINES):Q.isLineLoop?sn.setMode(N.LINE_LOOP):sn.setMode(N.LINE_STRIP)}else Q.isPoints?sn.setMode(N.POINTS):Q.isSprite&&sn.setMode(N.TRIANGLES);if(Q.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))sn.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Hn=Q._multiDrawStarts,de=Q._multiDrawCounts,$n=Q._multiDrawCount,je=ne?M.get(ne).bytesPerElement:1,sr=J.get(Z).currentProgram.getUniforms();for(let Wn=0;Wn<$n;Wn++)sr.setValue(N,"_gl_DrawID",Wn),sn.render(Hn[Wn]/je,de[Wn])}else if(Q.isInstancedMesh)sn.renderInstances(me,pn,Q.count);else if(K.isInstancedBufferGeometry){let Hn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,de=Math.min(K.instanceCount,Hn);sn.renderInstances(me,pn,de)}else sn.render(me,pn)};function Ue(T,H,K,Z){X!==null&&T.isNodeMaterial&&X.setObject(Z,T),G===!0&&_t.setState(T,K,!1),T.transparent===!0&&T.side===An&&T.forceSinglePass===!1?(T.side=Tn,T.needsUpdate=!0,Vt(T,H,Z),T.side=Zi,T.needsUpdate=!0,Vt(T,H,Z),T.side=An):Vt(T,H,Z)}this.compile=function(T,H,K=null){K===null&&(K=T),X!==null&&X.renderStart(T,H,K),w=gt.get(K),w.init(H),b.push(w),K.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),T!==K&&T.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),w.setupLights(),X!==null&&X.updateLights(w.state.lightsArray),I=this.localClippingEnabled,G=_t.init(this.clippingPlanes,I),G===!0&&_t.setGlobalState(this.clippingPlanes,H),X!==null&&zt.render(w.state.shadowsArray,K,H);let Z=new Set;return T.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Ht=Q.material;if(Ht)if(Array.isArray(Ht))for(let ce=0;ce<Ht.length;ce++){let Wt=Ht[ce];Ue(Wt,K,H,Q),Z.add(Wt)}else Ue(Ht,K,H,Q),Z.add(Ht)}),w=b.pop(),X!==null&&X.renderEnd(),Z},this.compileAsync=function(T,H,K=null){let Z=this.compile(T,H,K);return new Promise(Q=>{function Ht(){if(Z.forEach(function(ce){let ne=J.get(ce).currentProgram;(ne===void 0||ne.isReady())&&Z.delete(ce)}),Z.size===0){Q(T);return}setTimeout(Ht,10)}lt.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let D=null;function ot(T){D&&D(T)}function Et(){Zt.stop()}function It(){Zt.start()}let Zt=new Tg;Zt.setAnimationLoop(ot),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(T){D=T,Ct.setAnimationLoop(T),T===null?Zt.stop():Zt.start()},Ct.addEventListener("sessionstart",Et),Ct.addEventListener("sessionend",It),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;X!==null&&X.renderStart(T,H);let K=Ct.enabled===!0&&Ct.isPresenting===!0,Z=L!==null&&(vt===null||K)&&L.begin(C,vt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(H),H=Ct.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,H,vt),w=gt.get(T,b.length),w.init(H),w.state.textureUnits=q.getTextureUnits(),b.push(w),E.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?kt.setFromArrayCamera(H):Mt.setFromProjectionMatrix(E,oi,H.reversedDepth),I=this.localClippingEnabled,G=_t.init(this.clippingPlanes,I),R=Rt.get(T,_.length),R.init(),_.push(R),this.info.render.frame++,Ct.enabled===!0&&Ct.isPresenting===!0){let ce=C.xr.getDepthSensingMesh();ce!==null&&Jt(ce,H,-1/0,C.sortObjects)}Jt(T,H,0,C.sortObjects),R.finish(),X!==null&&X.updateLights(w.state.lightsArray),C.sortObjects===!0&&R.sort(ue,st),at=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,at&&le.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),G===!0&&_t.beginShadows();let Q=w.state.shadowsArray;if(zt.render(Q,T,H),G===!0&&_t.endShadows(),(Z&&L.hasRenderPass())===!1){let ce=R.opaque,Wt=R.transmissive;if(w.setupLights(),H.isArrayCamera){let ne=H.cameras;if(Wt.length>0)for(let ge=0,Le=ne.length;ge<Le;ge++){let He=ne[ge];ye(ce,Wt,T,He)}at&&le.render(T);for(let ge=0,Le=ne.length;ge<Le;ge++){let He=ne[ge];ae(R,T,He,He.viewport)}}else Wt.length>0&&ye(ce,Wt,T,H),at&&le.render(T),ae(R,T,H)}vt!==null&&it===0&&(q.updateMultisampleRenderTarget(vt),q.updateRenderTargetMipmap(vt)),Z&&L.end(C),T.isScene===!0&&T.onAfterRender(C,T,H),Kt.resetDefaultState(),ut=-1,yt=null,b.pop(),b.length>0?(w=b[b.length-1],q.setTextureUnits(w.state.textureUnits),G===!0&&_t.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,X!==null&&X.renderEnd()};function Jt(T,H,K,Z){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let ce=H.isArrayCamera?kt:Mt;if(!T.frustumCulled||T.intersectsFrustum(ce)){Z&&V.setFromMatrixPosition(T.matrixWorld).applyMatrix4(E);let Wt=j.update(T),ne=T.material;ne.visible&&R.push(T,Wt,ne,K,V.z,null,H)}}else if(T.isMesh||T.isLine||T.isPoints){let ce=H.isArrayCamera?kt:Mt;if(!T.frustumCulled||T.intersectsFrustum(ce)){let Wt=j.update(T),ne=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),V.copy(T.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),V.copy(Wt.boundingSphere.center)),V.applyMatrix4(T.matrixWorld).applyMatrix4(E)),Array.isArray(ne)){let ge=Wt.groups;for(let Le=0,He=ge.length;Le<He;Le++){let me=ge[Le],ke=ne[me.materialIndex];ke&&ke.visible&&R.push(T,Wt,ke,K,V.z,me,H)}}else ne.visible&&R.push(T,Wt,ne,K,V.z,null,H)}}}let Ht=T.children;for(let ce=0,Wt=Ht.length;ce<Wt;ce++)Jt(Ht[ce],H,K,Z)}function ae(T,H,K,Z){let{opaque:Q,transmissive:Ht,transparent:ce}=T;w.setupLightsView(K),G===!0&&_t.setGlobalState(C.clippingPlanes,K),Z&&$.viewport(Ut.copy(Z)),Q.length>0&&Me(Q,H,K),Ht.length>0&&Me(Ht,H,K),ce.length>0&&Me(ce,H,K),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function ye(T,H,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){let me=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new Zn(1,1,{generateMipmaps:!0,type:me?Ri:ii,minFilter:ls,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ve.workingColorSpace})}let Ht=w.state.transmissionRenderTarget[Z.id],ce=Z.viewport||Ut;Ht.setSize(ce.z*C.transmissionResolutionScale,ce.w*C.transmissionResolutionScale);let Wt=C.getRenderTarget(),ne=C.getActiveCubeFace(),ge=C.getActiveMipmapLevel();C.setRenderTarget(Ht),C.getClearColor(B),Ft=C.getClearAlpha(),Ft<1&&C.setClearColor(16777215,.5),C.clear(),at&&le.render(K);let Le=C.toneMapping;C.toneMapping=_i;let He=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),G===!0&&_t.setGlobalState(C.clippingPlanes,Z),Me(T,K,Z),q.updateMultisampleRenderTarget(Ht),q.updateRenderTargetMipmap(Ht),lt.has("WEBGL_multisampled_render_to_texture")===!1){let me=!1;for(let ke=0,pn=H.length;ke<pn;ke++){let an=H[ke],{object:sn,geometry:Hn,material:de,group:$n}=an;if(de.side===An&&sn.layers.test(Z.layers)){let je=de.side;de.side=Tn,de.needsUpdate=!0,rt(sn,K,Z,Hn,de,$n),de.side=je,de.needsUpdate=!0,me=!0}}me===!0&&(q.updateMultisampleRenderTarget(Ht),q.updateRenderTargetMipmap(Ht))}C.setRenderTarget(Wt,ne,ge),C.setClearColor(B,Ft),He!==void 0&&(Z.viewport=He),C.toneMapping=Le}function Me(T,H,K){let Z=H.isScene===!0?H.overrideMaterial:null;for(let Q=0,Ht=T.length;Q<Ht;Q++){let ce=T[Q],{object:Wt,geometry:ne,group:ge}=ce,Le=ce.material;Le.allowOverride===!0&&Z!==null&&(Le=Z),Wt.layers.test(K.layers)&&rt(Wt,H,K,ne,Le,ge)}}function rt(T,H,K,Z,Q,Ht){X!==null&&Q.isNodeMaterial&&X.setObject(T,Q),T.onBeforeRender(C,H,K,Z,Q,Ht),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Q.onBeforeRender(C,H,K,Z,T,Ht),Q.transparent===!0&&Q.side===An&&Q.forceSinglePass===!1?(Q.side=Tn,Q.needsUpdate=!0,C.renderBufferDirect(K,H,Z,Q,T,Ht),Q.side=Zi,Q.needsUpdate=!0,C.renderBufferDirect(K,H,Z,Q,T,Ht),Q.side=An):C.renderBufferDirect(K,H,Z,Q,T,Ht),T.onAfterRender(C,H,K,Z,Q,Ht)}function St(T){let H=0;for(let K of T)K.texture!==null&&H++;return H}function Vt(T,H,K){H.isScene!==!0&&(H=Y);let Z=J.get(T),Q=w.state.lights,Ht=w.state.shadowsArray,ce=Q.state.version,Wt=ft.getParameters(T,Q.state,Ht,H,K,w.state.lightProbeGridArray),ne=ft.getProgramCacheKey(Wt),ge=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?H.environment:null,Z.fog=H.fog;let Le=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=A.get(T.envMap||Z.environment,Le),Z.envMapRotation=Z.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,ge===void 0&&(T.addEventListener("dispose",Fe),ge=new Map,Z.programs=ge,Z.programVariants=new Map);let He=ge.get(ne);if(He!==void 0){if(Z.currentProgram===He&&Z.lightsStateVersion===ce)return tn(T,Wt),He}else Wt.uniforms=ft.getUniforms(T),X!==null&&T.isNodeMaterial&&X.build(T,K,Wt),T.onBeforeCompile(Wt,C),He=ft.acquireProgram(Wt,ne),ge.set(ne,He),Z.uniforms=Wt.uniforms;let me=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(me.clippingPlanes=_t.uniform),tn(T,Wt),Z.needsLights=Rn(T),Z.lightsStateVersion=ce,Z.needsLights&&(me.ambientLightColor.value=Q.state.ambient,me.sunLights.value=Q.state.sun,me.sunLightShadows.value=Q.state.sunShadow,me.directionalLights.value=Q.state.directional,me.directionalLightShadows.value=Q.state.directionalShadow,me.spotLights.value=Q.state.spot,me.spotLightShadows.value=Q.state.spotShadow,me.rectAreaLights.value=Q.state.rectArea,me.ltc_1.value=Q.state.rectAreaLTC1,me.ltc_2.value=Q.state.rectAreaLTC2,me.pointLights.value=Q.state.point,me.pointLightShadows.value=Q.state.pointShadow,me.hemisphereLights.value=Q.state.hemi,me.sunShadowMatrix.value=Q.state.sunShadowMatrix,me.sunShadowCascade.value=Q.state.sunShadowCascade,me.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,me.spotLightMatrix.value=Q.state.spotLightMatrix,me.spotLightMap.value=Q.state.spotLightMap,me.pointShadowMatrix.value=Q.state.pointShadowMatrix),Z.numLightProbeGrids=St(w.state.lightProbeGridArray),Z.currentProgram=He,Z.uniformsList=null,He}function be(T,H,K,Z,Q){let Ht=J.get(T),ce=Ht.currentProgram.id+","+Z+","+Q,Wt=Ht.programVariants.get(ce);return Wt===void 0?(Wt=Vt(T,H,K),Ht.programVariants.set(ce,Wt)):(Ht.currentProgram=Wt,Ht.uniformsList=null,Ht.outputColorSpace=Z,Ht.toneMapping=Q),Wt}function Se(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=oo.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function tn(T,H){let K=J.get(T);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function un(T,H,K,Z,Q){H.isScene!==!0&&(H=Y),q.resetTextureUnits();let Ht=H.fog,ce=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?H.environment:null,Wt=vt===null?C.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Ve.workingColorSpace,ne=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,ge=A.get(Z.envMap||ce,ne),Le=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,He=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),me=!!K.morphAttributes.position,ke=!!K.morphAttributes.normal,pn=!!K.morphAttributes.color,an=_i;Z.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(an=C.toneMapping);let sn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Hn=sn!==void 0?sn.length:0,de=J.get(Z),$n=w.state.lights;if(G===!0&&(I===!0||T!==yt)){let on=T===yt&&Z.id===ut;_t.setState(Z,T,on)}let je=!1,sr=!1;Z.version===de.__version?de.needsLights&&de.lightsStateVersion!==$n.state.version||Q.isBatchedMesh&&de.batching===!1||!Q.isBatchedMesh&&de.batching===!0||Q.isBatchedMesh&&de.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&de.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&de.instancing===!1||!Q.isInstancedMesh&&de.instancing===!0||Q.isSkinnedMesh&&de.skinning===!1||!Q.isSkinnedMesh&&de.skinning===!0||Q.isInstancedMesh&&de.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&de.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&de.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&de.instancingMorph===!1&&Q.morphTexture!==null||de.envMap!==ge||Z.fog===!0&&de.fog!==Ht||de.numClippingPlanes!==void 0&&(de.numClippingPlanes!==_t.numPlanes||de.numIntersection!==_t.numIntersection)||de.vertexAlphas!==Le||de.vertexTangents!==He||de.morphTargets!==me||de.morphNormals!==ke||de.morphColors!==pn||de.morphTargetsCount!==Hn||de.numLightProbeGrids!==St(w.state.lightProbeGridArray)?je=!0:(de.outputColorSpace!==Wt||de.toneMapping!==an)&&(sr=!0):(je=!0,de.__version=Z.version);let Wn=de.currentProgram;(je===!0||sr===!0)&&(Wn=sr===!0?be(Z,H,Q,Wt,an):Vt(Z,H,Q),X&&Z.isNodeMaterial&&X.onUpdateProgram(Z,Wn,de));let Lc=!1,Ps=!1,rr=!1,qe=Wn.getUniforms(),On=de.uniforms;if($.useProgram(Wn.program)&&(Lc=!0,Ps=!0,rr=!0),Z.id!==ut&&(ut=Z.id,Ps=!0),Lc||yt!==T){$.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),qe.setValue(N,"projectionMatrix",T.projectionMatrix),qe.setValue(N,"viewMatrix",T.matrixWorldInverse);let Cn=qe.map.cameraPosition;Cn!==void 0&&Cn.setValue(N,F.setFromMatrixPosition(T.matrixWorld)),xt.logarithmicDepthBuffer&&qe.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&qe.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),yt!==T&&(yt=T,Ps=!0,rr=!0)}if(de.needsLights&&($n.state.sunShadowMap.length>0&&qe.setValue(N,"sunShadowMap",$n.state.sunShadowMap,q),$n.state.directionalShadowMap.length>0&&qe.setValue(N,"directionalShadowMap",$n.state.directionalShadowMap,q),$n.state.spotShadowMap.length>0&&qe.setValue(N,"spotShadowMap",$n.state.spotShadowMap,q),$n.state.pointShadowMap.length>0&&qe.setValue(N,"pointShadowMap",$n.state.pointShadowMap,q)),Q.isSkinnedMesh){qe.setOptional(N,Q,"bindMatrix"),qe.setOptional(N,Q,"bindMatrixInverse");let on=Q.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),qe.setValue(N,"boneTexture",on.boneTexture,q))}Q.isBatchedMesh&&(qe.setOptional(N,Q,"batchingTexture"),qe.setValue(N,"batchingTexture",Q._matricesTexture,q),qe.setOptional(N,Q,"batchingIdTexture"),qe.setValue(N,"batchingIdTexture",Q._indirectTexture,q),qe.setOptional(N,Q,"batchingColorTexture"),Q._colorsTexture!==null&&qe.setValue(N,"batchingColorTexture",Q._colorsTexture,q));let Di=K.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&U.update(Q,K,Wn),(Ps||de.receiveShadow!==Q.receiveShadow)&&(de.receiveShadow=Q.receiveShadow,qe.setValue(N,"receiveShadow",Q.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&H.environment!==null&&(On.envMapIntensity.value=H.environmentIntensity),On.dfgLUT!==void 0&&(On.dfgLUT.value=qS()),Ps){if(qe.setValue(N,"toneMappingExposure",C.toneMappingExposure),de.needsLights&&Je(On,rr),Ht&&Z.fog===!0&&mt.refreshFogUniforms(On,Ht),mt.refreshMaterialUniforms(On,Z,Ot,re,w.state.transmissionRenderTarget[T.id]),de.needsLights&&de.numLightProbeGrids>0){let on=y,Cn=0;for(let Ki of w.state.lightProbeGridArray)Ki.texture!==null&&(on.textures[Cn]=Ki.texture,on.min[Cn]=Ki.boundingBox.min,on.max[Cn]=Ki.boundingBox.max,on.resolution[Cn]=Ki.resolution,on.intensity[Cn]=Ki.intensity,Cn++);for(let Ki in on)on[Ki].length=Cn;On.probesSH.value=on.textures,On.probesMin.value=on.min,On.probesMax.value=on.max,On.probesResolution.value=on.resolution,On.probesIntensity.value=on.intensity}oo.upload(N,Se(de),On,q)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(oo.upload(N,Se(de),On,q),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&qe.setValue(N,"center",Q.center),qe.setValue(N,"modelViewMatrix",Q.modelViewMatrix),qe.setValue(N,"normalMatrix",Q.normalMatrix),qe.setValue(N,"modelMatrix",Q.matrixWorld),Z.uniformsGroups!==void 0){let on=Z.uniformsGroups;for(let Cn=0,Ki=on.length;Cn<Ki;Cn++){let Lp=on[Cn];Yt.update(Lp,Wn),Yt.bind(Lp,Wn)}}return Wn}function Je(T,H){T.ambientLightColor.needsUpdate=H,T.sunLights.needsUpdate=H,T.sunLightShadows.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function Rn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return dt},this.getActiveMipmapLevel=function(){return it},this.getRenderTarget=function(){return vt},this.setRenderTargetTextures=function(T,H,K){let Z=J.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),J.get(T.texture).__webglTexture=H,J.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:K,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let K=J.get(T);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,K=0){vt=T,dt=H,it=K;let Z=null,Q=!1,Ht=!1;if(T){let Wt=J.get(T);if(Wt.__useDefaultFramebuffer!==void 0){$.bindFramebuffer(N.FRAMEBUFFER,Wt.__webglFramebuffer),Ut.copy(T.viewport),Qt.copy(T.scissor),xe=T.scissorTest,$.viewport(Ut),$.scissor(Qt),$.setScissorTest(xe),ut=-1;return}else if(Wt.__webglFramebuffer===void 0)q.setupRenderTarget(T);else if(Wt.__hasExternalTextures)q.rebindTextures(T,J.get(T.texture).__webglTexture,J.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Le=T.depthTexture;if(Wt.__boundDepthTexture!==Le){if(Le!==null&&J.has(Le)&&(T.width!==Le.image.width||T.height!==Le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(T)}}let ne=T.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Ht=!0);let ge=J.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ge[H])?Z=ge[H][K]:Z=ge[H],Q=!0):T.samples>0&&q.useMultisampledRTT(T)===!1?Z=J.get(T).__webglMultisampledFramebuffer:Array.isArray(ge)?Z=ge[K]:Z=ge,Ut.copy(T.viewport),Qt.copy(T.scissor),xe=T.scissorTest}else Ut.copy(jt).multiplyScalar(Ot).round(),Qt.copy(Xt).multiplyScalar(Ot).round(),xe=Ne;if(K!==0&&(Z=W),$.bindFramebuffer(N.FRAMEBUFFER,Z)&&$.drawBuffers(T,Z),$.viewport(Ut),$.scissor(Qt),$.setScissorTest(xe),Q){let Wt=J.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+H,Wt.__webglTexture,K)}else if(Ht){let Wt=H;for(let ne=0;ne<T.textures.length;ne++){let ge=J.get(T.textures[ne]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+ne,ge.__webglTexture,K,Wt)}}else if(T!==null&&K!==0){let Wt=J.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Wt.__webglTexture,K)}ut=-1};function Mi(T){let H=J.get(T);return(H.__readFormat!==T.format||H.__readType!==T.type)&&(H.__readFormat=T.format,H.__readType=T.type,H.__formatReadable=xt.textureFormatReadable(T.format),H.__typeReadable=xt.textureTypeReadable(T.type)),H}this.readRenderTargetPixels=function(T,H,K,Z,Q,Ht,ce,Wt=0){if(!(T&&T.isWebGLRenderTarget)){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ne=J.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ce!==void 0&&(ne=ne[ce]),Array.isArray(ne)&&(ne=ne[0]),ne){let ge=$.getBoundFramebuffer(N.READ_FRAMEBUFFER);$.bindFramebuffer(N.READ_FRAMEBUFFER,ne);try{let Le=T.textures[Wt],He=Le.format,me=Le.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Wt);let ke=Mi(Le);if(ke.__formatReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-Z&&K>=0&&K<=T.height-Q&&N.readPixels(H,K,Z,Q,Gt.convert(He),Gt.convert(me),Ht)}finally{$.bindFramebuffer(N.READ_FRAMEBUFFER,ge)}}},this.readRenderTargetPixelsAsync=async function(T,H,K,Z,Q,Ht,ce,Wt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ne=J.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ce!==void 0&&(ne=ne[ce]),Array.isArray(ne)&&(ne=ne[0]),ne)if(H>=0&&H<=T.width-Z&&K>=0&&K<=T.height-Q){let ge=$.getBoundFramebuffer(N.READ_FRAMEBUFFER);$.bindFramebuffer(N.READ_FRAMEBUFFER,ne);let Le=T.textures[Wt],He=Le.format,me=Le.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Wt);let ke=Mi(Le);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pn=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,pn),N.bufferData(N.PIXEL_PACK_BUFFER,Ht.byteLength,N.STREAM_READ),N.readPixels(H,K,Z,Q,Gt.convert(He),Gt.convert(me),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),$.bindFramebuffer(N.READ_FRAMEBUFFER,ge);let an=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await q0(N,an,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,pn),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ht),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(pn),N.deleteSync(an),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,K=0){let Z=Math.pow(2,-K),Q=Math.floor(T.image.width*Z),Ht=Math.floor(T.image.height*Z),ce=H!==null?H.x:0,Wt=H!==null?H.y:0;q.setTexture2D(T,0),$.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,K,0,0,ce,Wt,Q,Ht),$.unbindTexture()},this.copyTextureToTexture=function(T,H,K=null,Z=null,Q=0,Ht=0){let ce,Wt,ne,ge,Le,He,me,ke,pn,an=T.isCompressedTexture?T.mipmaps[Ht]:T.image;if(K!==null)ce=K.max.x-K.min.x,Wt=K.max.y-K.min.y,ne=K.isBox3?K.max.z-K.min.z:1,ge=K.min.x,Le=K.min.y,He=K.isBox3?K.min.z:0;else{let qe=Math.pow(2,-Q);ce=Math.floor(T.width*qe),Wt=Math.floor(T.height*qe),T.isDataArrayTexture?ne=an.depth:T.isData3DTexture?ne=Math.floor(an.depth*qe):ne=1,ge=0,Le=0,He=0}Z!==null?(me=Z.x,ke=Z.y,pn=Z.z):(me=0,ke=0,pn=0);let sn=Gt.convert(H.format),Hn=Gt.convert(H.type),de;H.isData3DTexture?(q.setTexture3D(H,0),de=N.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(q.setTexture2DArray(H,0),de=N.TEXTURE_2D_ARRAY):(q.setTexture2D(H,0),de=N.TEXTURE_2D),$.activeTexture(N.TEXTURE0),$.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,H.flipY),$.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),$.pixelStorei(N.UNPACK_ALIGNMENT,H.unpackAlignment);let $n=$.getParameter(N.UNPACK_ROW_LENGTH),je=$.getParameter(N.UNPACK_IMAGE_HEIGHT),sr=$.getParameter(N.UNPACK_SKIP_PIXELS),Wn=$.getParameter(N.UNPACK_SKIP_ROWS),Lc=$.getParameter(N.UNPACK_SKIP_IMAGES);$.pixelStorei(N.UNPACK_ROW_LENGTH,an.width),$.pixelStorei(N.UNPACK_IMAGE_HEIGHT,an.height),$.pixelStorei(N.UNPACK_SKIP_PIXELS,ge),$.pixelStorei(N.UNPACK_SKIP_ROWS,Le),$.pixelStorei(N.UNPACK_SKIP_IMAGES,He);let Ps=T.isDataArrayTexture||T.isData3DTexture,rr=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let qe=J.get(T),On=J.get(H),Di=J.get(qe.__renderTarget),on=J.get(On.__renderTarget);$.bindFramebuffer(N.READ_FRAMEBUFFER,Di.__webglFramebuffer),$.bindFramebuffer(N.DRAW_FRAMEBUFFER,on.__webglFramebuffer);for(let Cn=0;Cn<ne;Cn++)Ps&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,J.get(T).__webglTexture,Q,He+Cn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,J.get(H).__webglTexture,Ht,pn+Cn)),N.blitFramebuffer(ge,Le,ge+ce,Le+Wt,me,ke,me+ce,ke+Wt,N.DEPTH_BUFFER_BIT,N.NEAREST);$.bindFramebuffer(N.READ_FRAMEBUFFER,null),$.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Q!==0||T.isRenderTargetTexture||J.has(T)){let qe=J.get(T),On=J.get(H);$.bindFramebuffer(N.READ_FRAMEBUFFER,tt),$.bindFramebuffer(N.DRAW_FRAMEBUFFER,nt);for(let Di=0;Di<ne;Di++)Ps?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qe.__webglTexture,Q,He+Di):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,qe.__webglTexture,Q),rr?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,On.__webglTexture,Ht,pn+Di):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,On.__webglTexture,Ht),Q!==0?N.blitFramebuffer(ge,Le,ge+ce,Le+Wt,me,ke,me+ce,ke+Wt,N.COLOR_BUFFER_BIT,N.NEAREST):rr?N.copyTexSubImage3D(de,Ht,me,ke,pn+Di,ge,Le,ce,Wt):N.copyTexSubImage2D(de,Ht,me,ke,ge,Le,ce,Wt);$.bindFramebuffer(N.READ_FRAMEBUFFER,null),$.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else rr?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(de,Ht,me,ke,pn,ce,Wt,ne,sn,Hn,an.data):H.isCompressedArrayTexture?N.compressedTexSubImage3D(de,Ht,me,ke,pn,an.width,an.height,ne,sn,an.data):N.texSubImage3D(de,Ht,me,ke,pn,ce,Wt,ne,sn,Hn,an):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ht,me,ke,ce,Wt,sn,Hn,an.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ht,me,ke,an.width,an.height,sn,an.data):N.texSubImage2D(N.TEXTURE_2D,Ht,me,ke,ce,Wt,sn,Hn,an);$.pixelStorei(N.UNPACK_ROW_LENGTH,$n),$.pixelStorei(N.UNPACK_IMAGE_HEIGHT,je),$.pixelStorei(N.UNPACK_SKIP_PIXELS,sr),$.pixelStorei(N.UNPACK_SKIP_ROWS,Wn),$.pixelStorei(N.UNPACK_SKIP_IMAGES,Lc),Ht===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&N.generateMipmap(de),$.unbindTexture()},this.initRenderTarget=function(T){J.get(T).__webglFramebuffer===void 0&&q.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?q.setTextureCube(T,0):T.isData3DTexture?q.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?q.setTexture2DArray(T,0):q.setTexture2D(T,0),$.unbindTexture()},this.resetState=function(){dt=0,it=0,vt=null,$.reset(),Kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ve._getUnpackColorSpace()}};function Og(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new _e;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==s[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<s.length;++f){let p=s[f].index;for(let d=0;d<p.count;++d)u.push(p.getX(d)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=zg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][f]);let d=zg(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function zg(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Ln:h.gpuType;if(i===-1&&(i=u),i!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Re(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let d=0;d<e;d++){let x=h.getComponent(f,d);o.setComponent(f+u,d,x)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}var YS=new Float64Array(1),lb=new Int32Array(YS.buffer);var mf=11,bt=()=>(mf=mf*16807%2147483647,mf/2147483647),gf=s=>{mf=s},$t=Math.PI,Ge=$t*2,et=Math.sin,Dt=Math.cos,he=Math.hypot,De=(s,t,e)=>s<t?t:s>e?e:s,Pe=(s,t,e)=>s+(t-s)*e,Ii=(s,t,e)=>(e=De((e-s)/(t-s),0,1),e*e*(3-2*e)),uo=(s,t)=>{let e=(c,h)=>{let u=et(c*127.1+h*311.7)*43758.5453;return u-Math.floor(u)},n=Math.floor(s),i=Math.floor(t),r=s-n,a=t-i,o=r*r*(3-2*r),l=a*a*(3-2*a);return Pe(Pe(e(n,i),e(n+1,i),o),Pe(e(n,i+1),e(n+1,i+1),o),l)},Pt=(s,t=1)=>new Pr(s,t),Lt=(s,t,e,n=10)=>new qs(s,t,e,n,1),Be=(s,t,e=10)=>new Ys(s,t,e,1),cn=(s,t,e=18,n=6,i=Ge)=>new Lr(s,t,n,e,i),fs=(s,t)=>new Rr(s,t,3,9);function ht(s,t,e,n=.08,i=1){let r=s/2,a=t/2,o=e/2,l=[],c=(d,x,m)=>[d,x,m];n=Math.min(n,r*.7,a*.7,o*.7);let h=(d,x,m,g)=>{let v=x>0?i:1,S=d*r*v,y=x*a,R=m*o*v;return g==="x"?c(S,y-x*n,R-m*n):g==="y"?c(S-d*n,y,R-m*n):c(S-d*n,y-x*n,R)},u=d=>{let x=[0,0,0];d.forEach(g=>g.forEach((v,S)=>x[S]+=v/d.length)),new P().subVectors(new P(...d[1]),new P(...d[0])).cross(new P().subVectors(new P(...d[2]),new P(...d[0]))).dot(new P(...x))<0&&(d=d.slice().reverse());for(let g=1;g<d.length-1;g++)l.push(...d[0],...d[g],...d[g+1])},f=[-1,1];for(let d of f){u([h(d,-1,-1,"x"),h(d,1,-1,"x"),h(d,1,1,"x"),h(d,-1,1,"x")]),u([h(-1,d,-1,"y"),h(1,d,-1,"y"),h(1,d,1,"y"),h(-1,d,1,"y")]),u([h(-1,-1,d,"z"),h(1,-1,d,"z"),h(1,1,d,"z"),h(-1,1,d,"z")]);for(let x of f){u([h(d,x,-1,"x"),h(d,x,1,"x"),h(d,x,1,"y"),h(d,x,-1,"y")]),u([h(d,-1,x,"x"),h(d,1,x,"x"),h(d,1,x,"z"),h(d,-1,x,"z")]),u([h(-1,d,x,"y"),h(1,d,x,"y"),h(1,d,x,"z"),h(-1,d,x,"z")]);for(let m of f)u([h(d,x,m,"x"),h(d,x,m,"y"),h(d,x,m,"z")])}}let p=new _e;return p.setAttribute("position",new te(l,3)),p.computeVertexNormals(),p}function we(s,t,e=1,n=0){let i=s.attributes.position;for(let r=0;r<i.count;r++){let a=i.getX(r),o=i.getY(r),l=i.getZ(r),c=(et(a*3.1*e+n)*et(o*2.7*e+n*2)*Dt(l*2.9*e-n)+.5*et(a*6.3*e-n)*Dt(l*5.7*e+n))*t,h=he(a,o,l)||1;i.setXYZ(r,a+a/h*c,o+o/h*c,l+l/h*c)}return s.computeVertexNormals(),s}function yi(s,t,e=.04){let n=new Ti;s.forEach((r,a)=>a?n.lineTo(r[0],r[1]):n.moveTo(r[0],r[1]));let i=new ws(n,{depth:t,bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelSegments:1,curveSegments:6});return i.translate(0,0,-t/2),i}function hi(s,t,e=24,n=7){return new Ts(new Wi(s.map(i=>new P(...i))),e,t,n,!1)}var Cc=new Ae,ZS=new vn,Bg=new ei,Ye=class{constructor(t=0,e=0,n=0,i=0){this.d=[],this.o=new Ae().compose(new P(t,e,n),new vn().setFromEuler(new ei(0,i,0)),new P(1,1,1))}z(t,e,n=0,i=0,r=0,a={}){t=t.index?t.toNonIndexed():t.clone(),t.deleteAttribute("uv");let o=a.s||1;Bg.set(a.rx||0,a.ry||0,a.rz||0);let l=t.attributes.position,c=t.attributes.normal,h={},u=l.count,f=_=>Math.round(l.getX(_)*500)+","+Math.round(l.getY(_)*500)+","+Math.round(l.getZ(_)*500);for(let _=0;_<u;_++){let b=f(_),L=h[b]||(h[b]={v:[0,0,0],z:{}}),C=[c.getX(_),c.getY(_),c.getZ(_)],O=C.map(X=>Math.round(X*20)).join();L.z[O]||(L.z[O]=1,L.v[0]+=C[0],L.v[1]+=C[1],L.v[2]+=C[2])}let p=new Float32Array(u*3),d=new Float32Array(u*3),x=new Float32Array(u*3),m=new Nt(e),g=a.onder?new Nt(a.onder):null,v=new Nt;t.computeBoundingBox();let S=t.boundingBox.min.y,y=t.boundingBox.max.y-S||1;for(let _=0;_<u;_++){let b=h[f(_)].v,L=he(b[0],b[1],b[2])||1;a.zacht&&c.setXYZ(_,b[0]/L,b[1]/L,b[2]/L),p[_*3]=b[0]/L,p[_*3+1]=b[1]/L,p[_*3+2]=b[2]/L,d[_*3]=a.gloei||0,d[_*3+1]=(a.wieg||0)*(a.wiegTop?(l.getY(_)-S)/y:1),d[_*3+2]=a.lijn==null?1:a.lijn}for(let _=0;_<u;_+=3){let b=(bt()-.5)*(a.v||0);for(let L=0;L<3;L++)v.copy(m),g&&v.lerp(g,1-De((l.getY(_+L)-S)/y,0,1)),v.offsetHSL(0,0,b),v.toArray(x,(_+L)*3)}t.setAttribute("color",new Re(x,3)),t.setAttribute("ex",new Re(d,3)),t.setAttribute("sn",new Re(p,3)),Cc.compose(new P(n,i,r),ZS.setFromEuler(Bg),Array.isArray(o)?new P(...o):new P(o,o,o)),a.na&&Cc.premultiply(a.na),Cc.premultiply(this.o),t.applyMatrix4(Cc);let R=new Ce().getNormalMatrix(Cc),w=new P;for(let _=0;_<u;_++)w.set(p[_*3],p[_*3+1],p[_*3+2]).applyMatrix3(R).normalize(),p[_*3]=w.x,p[_*3+1]=w.y,p[_*3+2]=w.z;return this.d.push(t),this}klaar(){if(!this.d.length)return null;let t=Og(this.d);return this.d=[],t.computeBoundingSphere(),t}};var Ze={tijd:{value:0},held:{value:new P},zonk:{value:new Nt("#fff0cf")},rand:{value:new Nt("#ffe9b0")},inkt:{value:new Nt("#241536")},lijn:{value:.0032},mist:{value:new Nt("#9fd6ef")},mistv:{value:new Tt(34,95)},nacht:{value:0},zicht:{value:new P(0,0,-8)}},Gg=`float gz = dot(gp, normalize(uZi)), gl = length(uZi); if (gz < gl - 1.1) { float gd = length(gp - normalize(uZi) * gz), gr = mix(.55, 1.9, clamp(gz / gl, 0., 1.)); float gk = smoothstep(gr * 1.25, gr * .7, gd) * 1.02; if (gk > fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715))))) discard; }
`,kg=`float wg = ex.y * (sin(uT * 1.7 + position.x * .6 + position.z * .5) * .09 + sin(uT * 3.1 + position.z * 1.3) * .035); transformed.x += wg; transformed.z += wg * .6;
`,Yr=null;function JS(){if(Yr)return Yr;let s=new Uint8Array([96,96,96,255,176,176,176,255,255,255,255,255,255,255,255,255]);return Yr=new Pn(s,4,1,Dn),Yr.minFilter=Yr.magFilter=en,Yr.needsUpdate=!0,Yr}function Cs(s={}){let t=new Dr({vertexColors:!s.kaart,gradientMap:JS(),transparent:!!s.door,opacity:s.door||1,map:s.kaart||null,side:s.beide?An:Zi});return t.onBeforeCompile=e=>{e.uniforms.uT=Ze.tijd,e.uniforms.uRand=Ze.rand,e.uniforms.uMist=Ze.mist,e.uniforms.uMv=Ze.mistv,e.uniforms.uZi=Ze.zicht;let n=!s.grond&&!s.stil;e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 ex; uniform float uT; varying vec3 vEx; varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vEx = ex;
`+(s.stil?"":kg)).replace("#include <project_vertex>",`#include <project_vertex>
vWp = (modelMatrix * vec4(transformed, 1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uT; uniform vec3 uRand, uMist; uniform vec2 uMv; varying vec3 vEx; varying vec3 vWp; uniform vec3 uZi;`+(s.kop||"")),n&&(e.fragmentShader=e.fragmentShader.replace("#include <clipping_planes_fragment>","vec3 gp = -vViewPosition; "+Gg+"#include <clipping_planes_fragment>")),s.grond&&(e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+s.grond)),e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
      float rd = pow(1. - clamp(dot(normalize(vViewPosition), normal), 0., 1.), 3.2); rd *= smoothstep(-.1, .7, normal.y + normal.x * -.4);
      outgoingLight += (uRand * .35 + diffuseColor.rgb * .8) * step(.36, rd) * ${s.grond?"0.":".34"};
      float fl = .82 + .18 * sin(uT * 7. + vWp.x * 3.) * sin(uT * 11.3 + vWp.z);
      outgoingLight = mix(outgoingLight, diffuseColor.rgb * (1.15 + .25 * fl), vEx.x);
      #include <opaque_fragment>
      float md = smoothstep(uMv.x, uMv.y, length(vViewPosition)); gl_FragColor.rgb = mix(gl_FragColor.rgb, uMist, md * md * .92 * (1. - vEx.x * .5));`);for(let i in s.un||{})e.uniforms[i]=s.un[i]},t.customProgramCacheKey=()=>"v"+(s.grond?1:0)+(s.stil?1:0)+(s.door?1:0)+(s.sleutel||""),t}function Zr(s={}){return new Mn({side:Tn,uniforms:{uT:Ze.tijd,uK:Ze.inkt,uL:s.lijn?{value:s.lijn}:Ze.lijn,uMist:Ze.mist,uMv:Ze.mistv,uZi:Ze.zicht},vertexShader:`attribute vec3 ex, sn; uniform float uT, uL; varying float vD; varying vec3 vG; void main() { vec3 transformed = position; ${s.stil?"":kg} vec4 mv = modelViewMatrix * vec4(transformed, 1.); vec3 n = normalize(normalMatrix * sn); float d = -mv.z; vD = length(mv.xyz); vG = mv.xyz; mv.xyz += n * clamp(d * uL, .012, .075) * ex.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform vec3 uK, uMist; uniform vec2 uMv; uniform vec3 uZi; varying float vD; varying vec3 vG; void main() { ${s.stil?"":"vec3 gp = vG; "+Gg.replace("gr * 1.25, gr * .7","gr * 1.9, gr * 1.35")} float md = smoothstep(uMv.x, uMv.y, vD); gl_FragColor = vec4(mix(uK, uMist, md * md * .95), 1.);
#include <colorspace_fragment>
 }`})}var jn=140,si=200,Bt={fort:[0,-5],plein:[0,7],slang:[-23,-2],woordslang:[-31,-9],meer:[26,4],zwemmen:[16.5,6.5],toren:[22,-22],klimbos:[18,-20],klimboom:[11.5,-15.5],wingsuit:[30,-30],tover:[-1,-33],labyrint:[-19,-23],memory:[-10.5,-14.5],bultenbaan:[-15,15],baan:[-27,19],trampoline:[-5,27],dorp:[5,31],speelplek:[17,33],draak:[28,22],legowoord:[7,3.5],verfletters:[-8,4.5],brievenbus:[3.4,11.5],omdebeurt:[-4.2,12.6],gekkezinnen:[12.5,15.5],voorleesboek:[-11,24],wacht:[6.5,-25]},zn=Bt,jS=[[[0,40],[1,33],[0,24],[0,14],[0,7],[0,1.5]],[[0,7],[-7,6.6],[-14,2],zn.slang],[zn.slang,[-28,-5],zn.woordslang],[[0,8],[8,7.6],[14.5,6.6]],[[0,7],[-6.6,-1],[-9,-9],zn.memory,[-14,-19],[-19,-19.6]],[zn.memory,[-7,-20],[-3,-24],[-1,-30]],[[0,7],[6.8,0],[9.6,-9],zn.klimboom,[16,-17]],[[16,-17],[24,-24],zn.wingsuit],[[0,14],[-8,14.6],zn.bultenbaan,[-21,17],zn.baan],[[0,14],[6,15.4],zn.gekkezinnen,[20,18],[25,20.5]],[[0,27],[-5,27]],[[1,32],[9,32.6],[17,33]],[[-5,27],zn.voorleesboek],[[0,11.5],zn.brievenbus],[[0,12],zn.omdebeurt],[[6.8,1],zn.legowoord],[[-6.6,5],zn.verfletters],[[-3,-24],[1.5,-24.4],[6.5,-22.6]]],Vg=[];jS.forEach(s=>{for(let t=0;t<s.length-1;t++)Vg.push([s[t][0],s[t][1],s[t+1][0],s[t+1][1]])});function Jr(s,t){let e=99;for(let i of Vg){let r=i[2]-i[0],a=i[3]-i[1],o=De(((s-i[0])*r+(t-i[1])*a)/(r*r+a*a||1),0,1);e=Math.min(e,he(s-i[0]-o*r,t-i[1]-o*a))}let n=[[0,7,3.4],[zn.slang[0],zn.slang[1],5.2],[0,31,4.6],[zn.tover[0],zn.tover[1],8.4]];for(let i of n)e=Math.min(e,Math.max(0,he(s-i[0],t-i[1])-i[2]));return e}var Is=(s,t)=>he((s-27)/1.15,(t-3.5)/.82)-9.4+1.3*et(s*.5)*Dt(t*.6),Hg=(s,t)=>{let e=Math.atan2(t,s);return 47+3.2*et(e*3+1)+2*et(e*7)-he(s,t)},KS=[[-1,-35,11,4.2],[-27,-11,11,2.2],[30,-31,9.5,8.5],[20,-22,9,2.6],[-27,20,9.5,2.6],[29,23,8,3.4],[-19,-25,9,1.2],[5,31,11,.9]];function $S(s,t){let e=Jr(s,t),n=.5*(uo(s*.09+9,t*.09)-.4);for(let l of KS){let c=he(s-l[0],t-l[1])+1.6*(uo(s*.22+l[2],t*.22)-.5),h=Pe(8.5,1.3,Ii(1.6,3.4,e));n+=l[3]*(1-Ii(l[2]-h,l[2]+h*.35,c))}let i=Hg(s,t),r=Ii(-4,-34,t+.35*Math.abs(s)),a=Ii(7,-3,i);n+=a*r*(9+9*uo(s*.13,t*.13))*Ii(1,4,e);let o=Is(s,t);return n=Pe(n,Math.min(n,-1.7),Ii(1.1,-1.4,o)),o<4&&(n=Pe(n,n*.35,Ii(4,0,o))),i<0&&(n=Pe(n,-4,Ii(0,5,-i)*(1-r))),n-=Ii(1.4,.2,e)*.1,n}var Ic=new Float32Array((si+1)*(si+1));for(let s=0;s<=si;s++)for(let t=0;t<=si;t++)Ic[s*(si+1)+t]=$S((t/si-.5)*jn,(s/si-.5)*jn);function qt(s,t){let e=De((s/jn+.5)*si,0,si-.001),n=De((t/jn+.5)*si,0,si-.001),i=e|0,r=n|0,a=e-i,o=n-r,l=r*(si+1)+i;return Pe(Pe(Ic[l],Ic[l+1],a),Pe(Ic[l+si+1],Ic[l+si+2],a),o)}var xf={winter:{gras:"#7fb089",gras2:"#5f9a7c",blad:["#3f8f6b","#2f7a63","#57a37a"],sneeuw:1,mist:"#bfe0f2",lucht:["#3f86d6","#cfeaf8"]},lente:{gras:"#79c142",gras2:"#56a33a",blad:["#62b83c","#f08ab0","#4a9f3c"],sneeuw:0,mist:"#a8dff0",lucht:["#2f86e0","#bfeaf6"]},zomer:{gras:"#6fb536",gras2:"#4b9434",blad:["#4fa436","#3b8a35","#6ab83c"],sneeuw:0,mist:"#9fd6ef",lucht:["#1f78dc","#a8e2f5"]},herfst:{gras:"#a9a63a",gras2:"#8a8a34",blad:["#e0802a","#c9502a","#e8b03a"],sneeuw:0,mist:"#f0d9b0",lucht:["#4f88c8","#f6dcae"]}};function Wg(s,t){let e=xf[t.seizoen],n=t.oud?192:320,i=new Uint8Array(n*n*4);for(let m=0;m<n;m++)for(let g=0;g<n;g++){let v=((g+.5)/n-.5)*jn,S=((m+.5)/n-.5)*jn,y=(m*n+g)*4;i[y]=De(Jr(v,S)/3,0,1)*255,i[y+1]=De((Is(v,S)+3)/6,0,1)*255,i[y+2]=De((Hg(v,S)+3)/6,0,1)*255,i[y+3]=255}let r=new Pn(i,n,n,Dn);r.minFilter=r.magFilter=We,r.needsUpdate=!0;let a={uK:{value:r},uG:{value:new Nt(e.gras)},uG2:{value:new Nt(e.gras2)},uS:{value:e.sneeuw}},o=`
uniform sampler2D uK; uniform vec3 uG, uG2; uniform float uS;
float hs(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float rs(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hs(i), hs(i + vec2(1., 0.)), f.x), mix(hs(i + vec2(0., 1.)), hs(i + vec2(1., 1.)), f.x), f.y); }`,l=`
  vec2 w = vWp.xz; vec4 km = texture2D(uK, w / ${jn}. + .5); float n1 = rs(w * .55), n2 = rs(w * 2.3), n3 = rs(w * 6.);
  float pd = km.r * 3. + (n2 - .5) * .34 + (n3 - .5) * .12, st = vEx.z + (n2 - .5) * .22;
  vec3 g = mix(uG2, uG, smoothstep(.44, .5, n1)); g = mix(g, uG * 1.14, step(.66, n1));
  vec2 c = floor(w * 1.9), f = fract(w * 1.9) - .5; float hh = hs(c); f -= (vec2(hs(c + 7.), hs(c + 3.)) - .5) * .5; float spr = step(abs(f.x * 1.5 - abs(f.y) * .7 * sign(hh - .5)), .055) * step(abs(f.y), .2) * step(.62, hh); g = mix(g, uG2 * .74, spr);
  g = mix(g, vec3(.97, .99, 1.), uS * step(.5, n1 * .55 + n2 * .3 + n3 * .15 + .04));
  vec3 a = mix(vec3(.56, .33, .15), vec3(.66, .41, .19), step(.5, n2)); a = mix(a, vec3(.75, .5, .25), step(.7, rs(w * 1.1))); float kei = step(.83, hs(floor(w * 3.1))) * step(length(fract(w * 3.1) - .5), .3); a = mix(a, vec3(.82, .64, .42), kei); a = mix(a, vec3(.86, .9, .96), uS * .55 * step(.55, n1));
  g = mix(g, uG2 * .5, step(pd, 1.5) * step(1.3, pd)); g = mix(g, a, step(pd, 1.3)); g = mix(g, a * .62, step(pd, 1.3) * step(1.13, pd));
  float oe = min(km.g, km.b) * 6. - 3. + (n2 - .5) * .5; g = mix(g, vec3(.84, .67, .36), step(oe, .9) * step(vWp.y, .9)); g = mix(g, vec3(.95, .8, .48), step(oe, .55) * step(vWp.y, .9));
  float la = vWp.y * 1.15 + n1 * 1.3; vec3 r = mix(vec3(.2, .17, .27), vec3(.29, .25, .36), step(.5, fract(la * .5))); r = mix(r, vec3(.38, .34, .45), step(.72, rs(vec2(w.x + w.y, vWp.y * 2.2) * .9))); r = mix(r, vec3(.1, .07, .17), step(.9, fract(la)) ); r = mix(r, vec3(.94, .97, 1.), step(7.4 - uS * 5., vWp.y + n2 * 2.) * step(.55, n1 + .2));
  g = mix(g, r, step(.42, st)); g = mix(g, uG2 * .42, step(.34, st) * step(st, .42) * (1. - uS));
  g = mix(g, vec3(.05, .3, .42), smoothstep(-.2, -1.5, vWp.y)); diffuseColor.rgb = g;`,c=Cs({grond:l,kop:o,un:a,stil:1}),h=(t.oud,5),u=t.oud?80:si,f=u/h,p=jn/u;for(let m=0;m<h;m++)for(let g=0;g<h;g++){let v=[],S=[],y=[],R=[],w=f+1;for(let L=0;L<=f;L++)for(let C=0;C<=f;C++){let O=(g*f+C)*p-jn/2,X=(m*f+L)*p-jn/2,W=.35,tt=qt(O+W,X)-qt(O-W,X),nt=qt(O,X+W)-qt(O,X-W),dt=he(tt,2*W,nt);v.push(O,qt(O,X),X),y.push(-tt/dt,2*W/dt,-nt/dt),S.push(0,0,1-2*W/dt)}for(let L=0;L<f;L++)for(let C=0;C<f;C++){let O=L*w+C;R.push(O,O+w,O+1,O+1,O+w,O+w+1)}if(!v.some((L,C)=>C%3===1&&L>-3.9))continue;let _=new _e;_.setAttribute("position",new te(v,3)),_.setAttribute("normal",new te(y,3)),_.setAttribute("ex",new te(S,3)),_.setAttribute("color",new te(v.map(()=>1),3)),_.setIndex(R);let b=new Ie(_,c);b.receiveShadow=!0,b.updateMatrix(),b.matrixAutoUpdate=!1,s.add(b)}let d=new Mn({transparent:!0,uniforms:{uT:t.U.tijd,uK:a.uK,uMist:t.U.mist,uMv:t.U.mistv},vertexShader:"varying vec3 vP; varying float vD; void main() { vP = (modelMatrix * vec4(position, 1.)).xyz; vec4 mv = modelViewMatrix * vec4(position, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`varying vec3 vP; varying float vD; uniform float uT; uniform sampler2D uK; uniform vec3 uMist; uniform vec2 uMv; ${o.split(`
`).slice(2).join(`
`)}
    void main() { vec2 w = vP.xz; vec2 q = w / ${jn}. + .5; float bin = step(abs(q.x - .5), .5) * step(abs(q.y - .5), .5); vec4 km = mix(vec4(1., 1., 0., 1.), texture2D(uK, clamp(q, 0., 1.)), bin); float d = -min(km.g, km.b) * 6. + 3.; float n = rs(w * .9 + vec2(uT * .25, uT * .1)), n2 = rs(w * 2.1 - vec2(uT * .3, -uT * .2));
      vec3 c = mix(vec3(.02, .42, .68), vec3(.05, .56, .8), step(.5, n)); c = mix(c, vec3(.16, .72, .86), step(d + n * .9, 1.5)); c = mix(c, vec3(.62, .93, 1.), step(.79, n * .6 + n2 * .45));
      float g = d + sin(uT * 1.3 + w.x * .4 + w.y * .3) * .22 + (n2 - .5) * .7; c = mix(c, vec3(1.), step(g, .55)); float g2 = d - .95 + sin(uT * 1.3 + 1.5 + w.x * .3) * .22 + (n2 - .5) * .6; c = mix(c, vec3(.9, .98, 1.), step(abs(g2), .1));
      float md = smoothstep(uMv.x, uMv.y * 1.3, vD); gl_FragColor = vec4(mix(c, uMist, md * .9), mix(.9, 1., step(g, .55)));
#include <colorspace_fragment>
 }`}),x=new Ie(new yn(420,420),d);return x.rotation.x=-Math.PI/2,x.position.y=-.42,x.renderOrder=2,s.add(x),{S:e,un:a}}function Xg(s,t,e,n){let i=new Mn({side:Tn,depthWrite:!1,uniforms:{a:{value:new Nt(t.lucht[0])},b:{value:new Nt(t.lucht[1])},uT:e.tijd,uMist:e.mist,uN:e.nacht},vertexShader:"varying vec3 vP; void main() { vP = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }",fragmentShader:`varying vec3 vP; uniform vec3 a, b, uMist; uniform float uT, uN; float hs(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); } float rs(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hs(i), hs(i + vec2(1., 0.)), f.x), mix(hs(i + vec2(0., 1.)), hs(i + vec2(1., 1.)), f.x), f.y); }
    void main() { vec3 d = normalize(vP); float h = d.y; vec3 c = mix(uMist, b, smoothstep(-.02, .1, h)); c = mix(c, a, smoothstep(.06, .55, h)); vec3 z = normalize(vec3(-.45, .42, -.62)); float s = dot(d, z); c += vec3(1., .8, .45) * pow(max(s, 0.), 24.) * .5; c = mix(c, vec3(1., .97, .82), smoothstep(.9965, .997, s));
      vec2 q = d.xz / (h + .22) * 1.7 + uT * .006; float n = rs(q * 1.3) * .6 + rs(q * 3.1) * .28 + rs(q * 7.) * .12; float w = step(.57, n) * smoothstep(.03, .09, h); float l = rs(q * 1.3 + .12) * .6 + rs(q * 3.1 + .2) * .28 + rs(q * 7.) * .12; c = mix(c, mix(vec3(.72, .83, .95), vec3(1.), step(l, n + .01)), w * .95); if (uN > .5) { vec3 nk = mix(uMist, mix(vec3(.16, .15, .46), vec3(.05, .05, .22), smoothstep(.1, .7, h)), smoothstep(-.02, .14, h)); nk = mix(nk, nk + vec3(.1, .1, .2), w * .8); vec2 sg = d.xz / (h + .5) * 46.; vec2 si = floor(sg); float sr = hs(si); float sd = length(fract(sg) - .5 + (vec2(hs(si + 3.), hs(si + 7.)) - .5) * .5); nk += vec3(1., .96, .8) * step(.93, sr) * smoothstep(.16, .05, sd) * (.6 + .4 * sin(uT * 2. + sr * 90.)) * smoothstep(.06, .2, h) * (1. - w); nk = mix(nk, vec3(1., .97, .8), smoothstep(.995, .9958, s)); nk += vec3(.4, .4, .7) * pow(max(s, 0.), 60.) * .6; c = nk; } gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
 }`}),r=new Ie(new Js(180,32,20),i);return r.renderOrder=-5,r.frustumCulled=!1,s.add(r),r}var Vn="#8a5228",En="#b5733a",ze="#5a3118",ui="#8f889c",Li="#b3abbb",Kn="#625a72",xn="#ffc233",ri="#d92a2a",Pi="#2660d8";var Pc="#3d9a3a",Ep=(s,t,e,n,i,r,a,o={})=>{let l=Math.max(1,Math.round(r/.42)),c=Math.max(1,Math.round(i/.7)),h=Dt(o.ry||0),u=et(o.ry||0);for(let f=0;f<l;f++){let p=-i/2,d=f%2?.5:0;for(let x=0;x<c+(d?1:0);x++){let m=x===0&&d||x===c&&d?i/c/2:i/c,g=p+m/2;p+=m,!(o.stuk&&f>l*.45&&bt()<o.stuk*f/l)&&s.z(ht(m*.96,r/l*.95,a*(.9+bt()*.16),.045),[ui,Li,Kn,ui][bt()*4|0],t+g*h,e+(f+.5)*r/l,n-g*u,{ry:(o.ry||0)+(bt()-.5)*.04,v:.03})}}},jr=(s,t,e,n,i,r,a={})=>{s.z(Lt(.05,.07,i,6),ze,t,e+i/2,n),s.z(Pt(.1,1),xn,t,e+i+.05,n);let o=a.b||.8,l=a.l||1.2;s.z(yi([[0,0],[o,0],[o,-l],[o/2,-l*.74],[0,-l]],.03,.01),r,t+.06,e+i-.1,n,{wieg:.9,ry:a.ry||0}),s.z(yi([[o*.5,-l*.16],[o*.74,-l*.36],[o*.5,-l*.56],[o*.26,-l*.36]],.05,.01),xn,t+.06,e+i-.1,n,{wieg:.9,lijn:.4,ry:a.ry||0})},ir=(s,t,e,n,i,r=1.5)=>{s.z(Lt(.055,.08,r,6),ze,e,n+r/2,i),s.z(ht(.26,.24,.26,.05,1.3),Kn,e,n+r,i),t.push([e,n+r+.32,i])},_f=(s,t,e,n,i,r,a={})=>{s.z(yi([[-.5,.55],[0,.68],[.5,.55],[.46,-.1],[0,-.66],[-.46,-.1]],.12,.05),xn,t,e,n,Object.assign({s:i},a)),s.z(yi([[-.38,.44],[0,.55],[.38,.44],[.35,-.06],[0,-.5],[-.35,-.06]],.2,.02),r,t,e,n,Object.assign({s:i,lijn:.5},a))},qg=(s,t,e,n,i,r,a,o=8)=>{s.z(Be(i,r,o),a,t,e+r/2,n,{v:.05,ry:.2}),s.z(Lt(i*1.04,i*1.1,.16,o),ze,t,e,n,{ry:.2}),s.z(Pt(.14,1),xn,t,e+r,n),s.z(Be(.05,.5,5),xn,t,e+r+.3,n)},fo=(s,t,e,n,i,r=1)=>{s.z(ht(.52*r,.7*r,.12,.04),ze,t,e,n,{ry:i}),s.z(ht(.36*r,.52*r,.17,.03),"#ffd76a",t,e,n,{ry:i,gloei:1,lijn:0}),s.z(ht(.05*r,.54*r,.2,.01),ze,t,e,n,{ry:i,lijn:0})},Rp=(s,t,e,n,i,r,a=4)=>{for(let o=0;o<a;o++){let l=o*2.3,c=(.9-o*.14)*i;s.z(Lt(.02*i,.2*i,c,5),r,t+Dt(l)*.2*i*(o?1:0),e+c*.42,n+et(l)*.2*i*(o?1:0),{rz:-Dt(l)*.4*(o?1:0),rx:et(l)*.4*(o?1:0),gloei:.55})}},Yg=(s,t,e,n,i,r)=>s.z(we(Pt(.6,1),.09,1.3,t),r||ui,t,e,n,{s:Array.isArray(i)?i:[i,i*.8,i],v:.05,ry:t*3,onder:Kn}),Cp={fort(s,t,e){let[n,i]=Bt.fort,r=qt(n,i)-.2,a=e.S.blad;s.z(we(Lt(1.7,2.9,9,14),.16,.8),Vn,n,r+4.4,i,{onder:ze,v:.03});for(let o=0;o<8;o++){let l=o/8*Ge+.2;Math.abs(l-1.57)<.4||s.z(hi([[Dt(l)*1.5,2.6,et(l)*1.5],[Dt(l)*2.9,1,et(l)*2.9],[Dt(l)*4.6,.05,et(l)*4.6],[Dt(l)*5.4,-.7,et(l)*5.4]],.46-o%2*.1,9,7),Vn,n,r,i,{onder:ze})}[[-2.2,7.6,.4,-5.2,10.4,.8],[2.3,7.8,.2,5.3,10.8,.4],[0,8.4,-1,-.6,12.6,-2.6]].forEach(o=>s.z(hi([[o[0]*.3,o[1]-1,o[2]],[o[0],o[1],o[2]],[o[3],o[4],o[5]]],.5,8,7),Vn,n,r,i)),[[0,13.6,-1.6,4.1],[-4.6,11.7,0,3.2],[4.9,12,-.4,3.3],[-2.6,15.7,-1.8,2.9],[2.9,15.9,-2,2.8],[0,11.6,-4.6,3.4],[-6.6,10.5,-2,2.2],[7,10.8,-2,2.2],[0,17.4,-2.2,2.2]].forEach((o,l)=>{s.z(we(Pt(o[3],3),.22,.9,l),a[1],n+o[0],r+o[1],i+o[2],{onder:"#1f5a30",wieg:.5,wiegTop:1,zacht:1});for(let c=0;c<4;c++){let h=c*1.9+l,u=o[3]*.62;s.z(we(Pt(o[3]*.42,2),.1,1.4,c),a[c%2?0:2],n+o[0]+Dt(h)*u,r+o[1]+o[3]*.5,i+o[2]+et(h)*u,{wieg:.5,lijn:.75,zacht:1})}}),s.z(Lt(4.3,3.9,.42,12),En,n,r+5,i,{v:.03}),s.z(Lt(4.4,4.4,.14,12),ze,n,r+4.78,i);for(let o=0;o<9;o++)s.z(ht(.16,1.9,.16,.03),ze,n+Dt(o*.698)*3.1,r+4,i+et(o*.698)*3.1,{rz:Dt(o*.698)*.55,rx:-et(o*.698)*.55});for(let o=0;o<26;o++){let l=o/26*Ge;Math.abs(l-1.57)<.22||(s.z(Lt(.13,.15,1.15,6),o%2?Vn:En,n+Dt(l)*4.05,r+5.7,i+et(l)*4.05),s.z(Be(.15,.3,6),o%2?Vn:En,n+Dt(l)*4.05,r+6.42,i+et(l)*4.05,{lijn:.6}))}s.z(ht(3.1,2.1,2.7,.1),"#c98a4a",n,r+6.25,i+.5,{v:.03});for(let o=-1;o<2;o+=2)for(let l=-1;l<2;l+=2)s.z(ht(.3,2.3,.3,.05),ze,n+o*1.5,r+6.3,i+.5+l*1.3);s.z(ht(3.3,.2,2.9,.05),ze,n,r+6.9,i+.5),s.z(ht(1.02,1.5,.16,.06),ze,n,r+5.96,i+1.88),s.z(ht(.74,1.3,.3,.05),Pi,n,r+5.88,i+1.9),s.z(Pt(.07,1),xn,n+.25,r+5.9,i+2.02),fo(s,n-1.02,r+6.2,i+1.87,0),fo(s,n+1.02,r+6.2,i+1.87,0),s.z(yi([[-2.2,0],[0,1.9],[2.2,0]],3.5,.05),ri,n,r+7.35,i+.5,{v:.05}),s.z(ht(.3,.3,3.7,.06),xn,n,r+9.2,i+.5),_f(s,n,r+8.05,i+2.38,1,Pi),[[-5.1,2.1,7.4,Pi],[5.2,1.5,8.8,ri]].forEach((o,l)=>{let c=n+o[0],h=i+o[1],u=qt(c,h)-.3;s.z(Lt(1.12,1.5,o[2]*.62,10),ui,c,u+o[2]*.31,h,{v:.05,onder:Kn});for(let f=0;f<14;f++){let p=bt()*Ge,d=.5+bt()*o[2]*.5;s.z(ht(.5,.3,.2,.05),f%2?Li:Kn,c+Dt(p)*(1.48-d*.075),u+d,h+et(p)*(1.48-d*.075),{ry:-p+$t/2,lijn:.6})}s.z(Lt(1.5,1.2,.5,10),En,c,u+o[2]*.64,h),s.z(Lt(1.28,1.28,1.5,10),"#c98a4a",c,u+o[2]*.74,h,{v:.04}),fo(s,c,u+o[2]*.76,h+1.27,0,.9),fo(s,c+(l?-1.27:1.27),u+o[2]*.76,h,$t/2,.9),qg(s,c,u+o[2]*.85,h,1.95,2.7,o[3]),s.z(ht(.85,1.35,.2,.05),ze,c,u+.95,h+1.42,{rx:-.06}),jr(s,c+(l?.2:-.2),u+o[2]*.85+2.6,h,1.5,l?xn:ri,{b:.9,l:.6})});for(let o=0;o<12;o++)s.z(ht(1.5,.17,.46,.04),En,n,r+.55+o*.4,i+7.2-o*.29,{v:.05});[-.82,.82].forEach(o=>{s.z(hi([[n+o,r+.4,i+7.4],[n+o,r+5.05,i+3.95]],.1,2,6),ze);for(let l=0;l<5;l++)s.z(Lt(.06,.07,1,6),ze,n+o,r+1.2+l*1,i+7-l*.72);s.z(hi([[n+o,r+1.6,i+7.05],[n+o,r+5.9,i+3.9]],.05,4,5),"#e8c98a",0,0,0,{lijn:.5})}),[[-2.7,7.3],[2.7,7.3]].forEach(o=>ir(s,t,n+o[0],qt(n+o[0],i+o[1]),i+o[1],1.9)),[[-3.4,2.6],[3.4,2.6]].forEach(o=>t.push([n+o[0],r+7,i+o[1]])),jr(s,n-2.2,r+9,i+.2,2.6,Pi,{b:1.3,l:.9}),[[-2.1,9.1],[-3.3,8.2]].forEach(o=>{s.z(ht(.62,.62,.62,.06),En,n+o[0]-1.2,qt(n+o[0]-1.2,i+o[1])+.3,i+o[1],{ry:o[0]})})},slang(s,t){let[e,n]=Bt.slang,i=qt(e,n);s.z(Lt(5.2,5.4,.3,24),Li,e,i-.02,n,{v:.03}),s.z(Lt(4.5,4.5,.34,24),"#c9b98a",e,i,n,{v:.02,lijn:0}),s.z(cn(3.1,.1,30,5),"#7a9a5a",e,i+.17,n,{rx:$t/2,lijn:0});for(let u=0;u<16;u++){let f=u/16*Ge;s.z(ht(.66,.1,.34,.03),u%2?"#4f8f6a":"#e0a040",e+Dt(f)*3.85,i+.18,n+et(f)*3.85,{ry:-f,lijn:.4})}let r="#5f9f78",a="#3d7560",o=e-4.4,l=n-4.2,c=new Ye(o,i,l,.78);c.d=s.d;let h=(...u)=>c.z(...u);h(we(Pt(2.2,2),.12,.7),r,0,3.1,0,{s:[1.12,.82,1.15],onder:a,v:.05}),h(ht(3.1,1,2.9,.3,.8),r,0,2.75,1.7,{v:.05}),h(ht(2.9,.62,2.7,.2),r,0,.42,1.7,{v:.05,onder:a}),h(ht(2.5,1.7,1.2,.2),"#3a1626",0,1.5,.7,{lijn:0}),h(ht(1.7,.16,2.5,.06),"#d8344a",0,.82,1.9,{lijn:.5}),[-1,1].forEach(u=>{h(ht(.35,.12,.9,.05),"#d8344a",u*.3,.84,3.4,{ry:u*.3,lijn:.6}),h(Be(.24,.95,6),"#fff6de",u*1.05,1.95,2.85,{rx:$t+.1}),h(Be(.16,.5,6),"#fff6de",u*.95,.95,2.8),h(Pt(.42,2),"#ffcf3a",u*1.5,3.5,1.5,{gloei:1}),h(ht(.13,.62,.2,.04),"#1a0f22",u*1.58,3.5,1.86,{ry:u*.5,lijn:0}),h(ht(1,.3,.7,.1),a,u*1.42,4,1.45,{rz:-u*.35,rx:.15}),h(Pt(.12,1),"#1a3a30",u*.45,3.1,3.16,{lijn:0})});for(let u=0;u<7;u++)h(Be(.3,.8,5),"#e0a040",0,4.9-u*.16,.5-u*.5,{rx:-.5});[[-2.9,.9,-1.4,1.35],[-4.6,.6,.3,1.15],[-4.9,.3,2.6,.95],[3.4,.8,-1.2,1.2],[5.2,.4,.2,.95]].forEach(u=>h(we(Pt(u[3],2),.08),r,u[0],u[1],u[2],{onder:a,v:.05})),[[4.3,2.8,2.4],[2.4,4.5,1.2],[-2.2,4.6,2.6],[4.9,-1.6,2.9]].forEach((u,f)=>{let p=e+u[0],d=n+u[1],x=qt(p,d);s.z(Lt(.52,.6,.3,8),Kn,p,x+.15,d),s.z(Lt(.38,.42,u[2],8),Li,p,x+u[2]/2+.2,d,{v:.05}),f%2===0?s.z(ht(1,.28,1,.05),ui,p,x+u[2]+.3,d,{ry:.2*f}):s.z(Lt(.38,.4,1.1,8),Li,p+.9,x+.38,d+.5,{rz:$t/2,ry:f}),f%2===0&&t.push([p,x+u[2]+.75,d])})},wacht(s,t){let[e,n]=Bt.wacht,i=qt(e,n);s.z(Lt(2.9,3.1,.3,16),ui,e,i-.02,n,{v:.04}),s.z(Lt(2.4,2.4,.34,16),"#d8c090",e,i,n+.1,{lijn:0}),s.z(Lt(1.15,1.4,3.6,9),Li,e-.3,i+1.9,n-.9,{v:.05,onder:Kn}),s.z(Lt(1.5,1.35,.4,9),ui,e-.3,i+3.8,n-.9);for(let r=0;r<8;r++){let a=r/8*Ge;s.z(ht(.42,.46,.42,.07),Li,e-.3+Dt(a)*1.22,i+4.2,n-.9+et(a)*1.22,{ry:-a})}s.z(ht(.8,1.5,.2,.06),ze,e-.3,i+.9,n+.38),s.z(ht(.62,1.3,.26,.05),Vn,e-.3,i+.85,n+.4),s.z(Pt(.07,1),xn,e-.08,i+.9,n+.56),fo(s,e-.3,i+2.7,n+.28,0,1),s.z(Lt(.34,.42,.5,8),"#2a6ad0",e-.3,i+4.2,n-.9),s.z(Lt(.24,.3,1.5,9),"#3a8af0",e-.05,i+4.75,n-.35,{rx:$t/2-.35,ry:.35}),s.z(cn(.28,.09,12,6),xn,e+.2,i+5,n+.32,{rx:-.35,ry:.35}),jr(s,e-1.2,i+4,n-1.5,2.1,ri),Ep(s,e-2.3,i+.1,n+.1,1.7,1.1,.5,{ry:.5}),s.z(ht(1.5,.95,.14,.05),ze,e+1.75,i+1.5,n+1.35,{ry:-.25}),s.z(ht(1.3,.76,.2,.04),"#fff2d4",e+1.75,i+1.5,n+1.35,{ry:-.25,lijn:.3}),s.z(Lt(.06,.08,1.3,6),ze,e+1.75,i+.65,n+1.3),[["#e8483a",-.38],["#2f7be8",0],["#2f9a58",.38]].forEach(r=>s.z(ht(.28,.34,.1,.03),r[0],e+1.75+r[1]*.97,i+1.5,n+1.45+r[1]*.25,{ry:-.25,lijn:.4})),s.z(we(Pt(.72,2),.06,.8),"#8a5ae0",e+1.55,i+.62,n-.45,{s:[1.05,.9,1],onder:"#5a34a8",zacht:1}),[-1,1].forEach(r=>{s.z(Pt(.2,2),"#ffffff",e+1.45+r*.25,i+.86,n+.12),s.z(Pt(.1,1),"#1a0f22",e+1.43+r*.23,i+.86,n+.28,{lijn:0})}),s.z(Pt(.17,1),"#3a1030",e+1.5,i+.48,n+.2,{s:[1.3,.5,.5],lijn:.4}),[-2.1,2.5].forEach(r=>ir(s,t,e+r,i,n+1.9,1.5))},woordslang(s,t){let[e,n]=Bt.woordslang,i=qt(e,n);s.z(Lt(1.9,2.1,.4,10),ui,e,i,n,{v:.05}),Ep(s,e,i+.1,n-1.5,3.6,2.9,.6,{stuk:.3}),s.z(ht(2.3,1.7,.2,.06),ze,e,i+1.75,n-1.12),s.z(ht(2.06,1.46,.26,.05),"#e8d6a6",e,i+1.75,n-1.12,{lijn:.4}),s.z(hi([[-.8,-.2,0],[-.45,.25,0],[-.05,-.15,0],[.35,.25,0],[.7,.05,0]],.13,18,7),Pc,e,i+1.78,n-.95,{lijn:.7}),s.z(Pt(.2,1),Pc,e+.76,i+1.86,n-.92),s.z(Pt(.05,1),"#ffffff",e+.82,i+1.93,n-.76,{lijn:.4}),[-1.6,1.6].forEach(r=>ir(s,t,e+r,i,n-.2,1.4))},zwemmen(s,t){let[e,n]=Bt.zwemmen;for(let i=0;i<12;i++)s.z(ht(.52,.16,2,.04),i%3?En:Vn,e+i*.58,.28,n,{v:.05,ry:(bt()-.5)*.05});for(let i=0;i<4;i++)[-1,1].forEach(r=>{s.z(Lt(.15,.17,3.2,7),ze,e+.2+i*2,-.5,n+r*.95),s.z(Lt(.2,.2,.12,7),Kn,e+.2+i*2,1.1,n+r*.95)});s.z(ht(2.9,.11,.72,.03),Pi,e+7.6,.6,n,{rz:.07}),s.z(ht(.4,.3,.8,.05),ze,e+6.4,.42,n),s.z(cn(.5,.17,18,8),ri,e+.2,1.15,n+1.12),[0,1.57,3.14,4.71].forEach(i=>s.z(ht(.22,.36,.38,.05),"#ffffff",e+.2+Dt(i)*.5,1.15+et(i)*.5,n+1.12,{rz:i,lijn:0})),jr(s,e-.6,qt(e-.6,n-1.5),n-1.5,3,"#18b0d0"),ir(s,t,e-.6,qt(e-.6,n+1.7),n+1.7,1.5)},waterval(s){[[-3.2,3,0,2.6],[3.4,3.2,.4,2.8],[0,4.6,-2.4,3.6],[-4.8,1.2,1.4,1.8],[5,1.2,1.8,1.7]].forEach(n=>s.z(we(Pt(n[3],2),.3,.6,n[0]),ui,33+n[0],n[1]-.6,-9.5+n[2],{onder:Kn,v:.06,s:[1,1.15,.9]})),s.z(ht(3.6,.5,1.3,.2),Li,33,5.6,-9.5+.2),[[22.6,9.5],[31.5,10],[29,-2.6]].forEach((n,i)=>{s.z(Lt(.7,.74,.08,12),"#3f9a48",n[0],-.36,n[1],{lijn:.6}),i<2&&s.z(Pt(.2,1),"#ff9ac0",n[0]+.15,-.2,n[1])}),s.z(we(Pt(1.2,2),.08),Li,28.5,.1,3,{onder:"#4a7a72",s:[1,1.15,.95],rz:.22,v:.04}),[-.42,.42].forEach(n=>s.z(ht(.34,.2,.2,.04),Kn,28.5+n,.5+n*.2,4.05,{rz:.22,lijn:.5})),s.z(ht(.3,.6,.3,.07),ui,28.45,.15,4.15,{rz:.22}),s.z(ht(2.2,.5,2,.08),Li,28.2,1.35,3,{rz:.22})},toren(s,t){let e=[[16,-22.5,3.4,Pi],[21.5,-25,5.2,ri],[25.5,-20,4,"#7a46c8"]];e.forEach(i=>{let[r,a,o,l]=i,c=qt(r,a);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(h=>{s.z(Lt(.16,.2,o+2.4,7),Vn,r+h[0],c+(o+2.4)/2,a+h[1])}),s.z(ht(2.7,.22,2.7,.05),En,r,c+o,a,{v:.04}),[[0,-1.2,2.5,.08],[-1.2,0,.08,2.5],[1.2,0,.08,2.5]].forEach(h=>s.z(ht(h[2],.1,h[3],.02),ze,r+h[0],c+o+.7,a+h[1])),qg(s,r,c+o+2.2,a,2.1,1.9,l,4);for(let h=0;h<o/.42;h++)s.z(ht(.85,.1,.12,.02),En,r,c+.35+h*.42,a+1.12);s.z(ht(.1,o,.1,.02),ze,r-.42,c+o/2,a+1.12),s.z(ht(.1,o,.1,.02),ze,r+.42,c+o/2,a+1.12)});let n=(i,r)=>{let a=qt(i[0],i[1])+i[2],o=qt(r[0],r[1])+r[2],l=-Math.atan2(r[1]-i[1],r[0]-i[0]);for(let c=3;c<13;c++){let h=c/15;s.z(ht(.3,.1,1,.02),En,i[0]+(r[0]-i[0])*h,a+(o-a)*h-.7*et(h*$t),i[1]+(r[1]-i[1])*h,{ry:l,v:.05})}[-.5,.5].forEach(c=>{let h=et(l)*c,u=Dt(l)*c;s.z(hi([[i[0]+h,a+.8,i[1]+u],[(i[0]+r[0])/2+h,(a+o)/2+.1,(i[1]+r[1])/2+u],[r[0]+h,o+.8,r[1]+u]],.045,12,5),"#e8c98a",0,0,0,{lijn:.5})})};n(e[0],e[1]),n(e[1],e[2]),s.z(hi([[17.1,qt(16,-22.5)+3.4,-21.5],[18.4,4.4,-19.6],[17.8,2.9,-18],[16.2,1.9,-17.2]],.42,18,8),"#ffb52e"),ir(s,t,14.6,qt(14.6,-18.6),-18.6,1.7),ir(s,t,19.6,qt(19.6,-17.6),-17.6,1.7)},klimboom(s){let[t,e]=Bt.klimboom,n=qt(t,e-2.2),i=e-2.2;s.z(we(Lt(.55,.9,5.4,9),.08),Vn,t,n+2.6,i,{onder:ze}),[[-1,1.5],[1,2.8],[-1,4.1]].forEach((r,a)=>{s.z(hi([[0,r[1]-.2,.2],[r[0]*1.3,r[1],.5],[r[0]*2.1,r[1]+.1,.6]],.17,6,6),Vn,t,n,i),s.z(ht(.66,.66,.5,.09),["#e8483a","#2f7be8","#f4b62c"][a],t+r[0]*1.75,n+r[1]+.52,i+.62,{ry:r[0]*.2}),s.z(ht(.46,.46,.56,.05),"#fffaf0",t+r[0]*1.75,n+r[1]+.52,i+.62,{ry:r[0]*.2,lijn:0})}),[[0,6.4,0,1.9],[-1.4,5.5,.2,1.2],[1.5,5.7,0,1.3]].forEach((r,a)=>s.z(we(Pt(r[3],2),.13,1,a),["#3b8a35","#4fa436","#6ab83c"][a],t+r[0],n+r[1],i+r[2],{onder:"#1f5a30",wieg:.4,wiegTop:1,zacht:1}))},wingsuit(s,t){let[e,n]=Bt.wingsuit,i=qt(e,n);s.z(ht(2.6,.24,2.6,.05),En,e,i+.1,n,{v:.05});for(let r=0;r<6;r++)s.z(ht(.56,.14,1.3,.03),En,e+1.4+r*.55,i+.3+r*.05,n,{rz:.09,v:.05});s.z(Lt(.12,.14,3.4,7),ze,e-1,i+1.7,n-1),s.z(ht(1.6,.12,.12,.02),ze,e-.4,i+3.2,n-1),s.z(yi([[0,.9],[1.15,.55],[.7,-.35],[.2,-.3],[.16,-1],[-.16,-1],[-.2,-.3],[-.7,-.35],[-1.15,.55]],.08,.03),ri,e+.15,i+2.2,n-.98,{wieg:1}),s.z(ht(.3,.9,.2,.06),Pi,e+.15,i+2.3,n-.93,{wieg:1}),jr(s,e-1,i,n+1.2,3.6,xn),t.push([e+1.1,i+.7,n-1.2])},tover(s,t){let[e,n]=Bt.tover,i=qt(e,n);s.z(Lt(4.6,4.9,.3,20),ui,e,i,n,{v:.04}),s.z(cn(3.6,.12,40,5),"#9a5cff",e,i+.16,n,{rx:$t/2,gloei:.9,lijn:0}),s.z(cn(2,.08,30,5),"#58d8ff",e,i+.16,n,{rx:$t/2,gloei:.9,lijn:0});for(let r=0;r<8;r++){let a=r/8*Ge+.39,o=2.9+r%3*.7;if(Math.abs(a-1.57)<.3)continue;let l=e+Dt(a)*4.9,c=n+et(a)*4.9,h=qt(l,c);s.z(ht(1.15,o,.72,.14,.72),r%2?ui:Kn,l,h+o/2-.1,c,{ry:-a+$t/2,rz:(bt()-.5)*.14,v:.04,onder:Kn}),[[0,.2,.1,.7],[.14,.3,.32,.1],[-.14,-.05,.32,.1]].forEach(u=>s.z(ht(u[2],u[3],.1,.02),r%2?"#58d8ff":"#b07cff",l-Dt(a)*.36-et(a)*u[0],h+o*.52+u[1],c-et(a)*.36+Dt(a)*u[0],{ry:-a+$t/2,gloei:1,lijn:0}))}s.z(Lt(1,1.3,.5,10),Kn,e,i+.3,n),s.z(Lt(1.15,.8,.75,10),ui,e,i+.9,n,{v:.05}),s.z(Lt(.95,.95,.1,14),"#8a3cff",e,i+1.27,n,{gloei:1,lijn:0}),[[-5.4,1],[5.4,.8],[-4,-3.4],[4.3,-3.2]].forEach((r,a)=>Rp(s,e+r[0],qt(e+r[0],n+r[1]),n+r[1],1.3,a%2?"#58d8ff":"#a45cff"))},labyrint(s,t){let[e,n]=Bt.labyrint,i=n-4.5;["#########","#...#...#","#.#.#.#.#","#.#...#.#","#.#####.#","#...#...#","###...###"].forEach((o,l)=>[...o].forEach((c,h)=>{if(c!=="#")return;let u=e+(h-4)*1.02,f=i+(l-3)*1.02;s.z(ht(1.02,1.7,1.02,.16),(h+l)%2?"#2f7a3a":"#388a40",u,qt(u,f)+.8,f,{v:.03,wieg:.12,wiegTop:1})}));let a=qt(e,n-.9);[-1.7,1.7].forEach(o=>{Ep(s,e+o,a,n-.9,1,3,1),t.push([e+o,a+3.5,n-.9])}),s.z(ht(4.6,.6,1.1,.08),Li,e,a+3.25,n-.9,{v:.04}),_f(s,e,a+3.5,n-.25,.8,Pc)},memory(s,t){let[e,n]=Bt.memory;for(let i=0;i<6;i++){let r=$t+i/5*$t,a=e+Dt(r)*2.7,o=n+et(r)*2.1-.3,l=qt(a,o),c=i%2;s.z(ht(1.05,1.5,.28,.1),c?Pi:"#f3e6c4",a,l+1.15,o,{ry:-r-$t/2,rx:-.1}),s.z(ht(.66,1,.34,.05),c?"#7fb4ff":["#e8483a","#2f9a48","#f4b62c"][i>>1],a,l+1.15,o,{ry:-r-$t/2,rx:-.1,lijn:.3,gloei:c?.5:0}),s.z(ht(1.3,.4,.7,.08),ui,a,l+.2,o,{ry:-r-$t/2,v:.05})}},bultenbaan(s){let[t,e]=Bt.bultenbaan;for(let n=0;n<46;n++){let i=n/45,r=t-5+i*10,a=e-3.4+.7*et(i*5),o=.12+1.15*Math.max(0,et(i*16));s.z(ht(.27,.15,1.9,.03),n%2?En:Vn,r,qt(r,a)+o,a,{v:.04,rz:.24*Dt(i*16)*(et(i*16)>0?1:0)}),n%7===3&&[-.8,.8].forEach(l=>s.z(Lt(.07,.08,o+.4,5),ze,r,qt(r,a)+o/2-.1,a+l))}[[-5.3,ri],[5.2,xn]].forEach(n=>jr(s,t+n[0],qt(t+n[0],e-4.4),e-4.4,3.2,n[1])),[[-2.9,"e8483a"],[0,"2f7be8"],[2.9,"f4b62c"]].forEach(n=>{s.z(Lt(.07,.07,2.7,6),ze,t+n[0],qt(t,e-4.6)+1.3,e-4.6),s.z(ht(.8,.8,.3,.1),"#"+n[1],t+n[0],qt(t,e-4.6)+2.9,e-4.6),s.z(ht(.56,.56,.36,.05),"#fffaf0",t+n[0],qt(t,e-4.6)+2.9,e-4.6,{lijn:0})})},baan(s,t){let[e,n]=Bt.baan,i=qt(e,n-3);for(let r=0;r<34;r++){let a=-$t/2+r/33*Ge;s.z(ht(.46,.14,1.6,.03),r%2?"#e8642a":En,e+Dt(a)*2.5,i+2.75+et(a)*2.5,n-3.2+r*.035,{rz:a+$t/2,v:.03})}[-2.9,2.9].forEach(r=>s.z(ht(.26,3.6,.3,.04),ze,e+r,i+1.8,n-3,{rz:r*.05}));for(let r=0;r<9;r++)s.z(ht(.5,.14,1.9,.03),En,e-7+r*.5,qt(e-7+r*.5,n-2.6)+.1+r*r*.025,n-2.6,{rz:r*.05,v:.05});_f(s,e,i+5.9,n-2.5,1.1,"#e8642a"),ir(s,t,e-3.6,qt(e-3.6,n-1),n-1,1.7),ir(s,t,e+3.6,qt(e+3.6,n-1),n-1,1.7)},trampoline(s){let[t,e]=Bt.trampoline,n=t-.6,i=e-2.4,r=qt(n,i);s.z(cn(2.1,.2,26,7),Pi,n,r+1,i,{rx:$t/2}),s.z(Lt(1.95,1.95,.07,22),"#1d2238",n,r+.98,i,{lijn:0}),s.z(cn(1.2,.05,24,4),xn,n,r+1.03,i,{rx:$t/2,gloei:.6,lijn:0});for(let a=0;a<6;a++){let o=a/6*Ge;s.z(Lt(.08,.1,1,6),Kn,n+Dt(o)*2.1,r+.5,i+et(o)*2.1)}[-2.5,2.5].forEach((a,o)=>jr(s,n+a,r,i-.6,3.4,o?ri:xn))},speelplek(s){let[t,e]=Bt.speelplek,n=qt(t,e-2);[-2,2].forEach(i=>{s.z(hi([[i,0,-.9],[i,3.2,0],[i,0,.9]],.11,10,6),ri,t,n,e-2.4)}),s.z(Lt(.1,.1,4.1,7),xn,t,n+2.95,e-2.4,{rz:$t/2}),[-.9,.9].forEach(i=>{[-.25,.25].forEach(r=>s.z(Lt(.025,.025,2.1,4),Kn,t+i+r,n+1.85,e-2.4,{lijn:.5})),s.z(ht(.7,.1,.36,.03),Pi,t+i,n+.82,e-2.4)})},draak(s,t){let[e,n]=Bt.draak;[[-3.4,0,-2.4,2],[3.2,0,-2.6,2.3],[0,.6,-4.4,3],[-4.4,-.2,.6,1.2],[4.5,-.2,.4,1.4]].forEach(r=>{let a=e+r[0],o=n+r[2];s.z(we(Pt(r[3],2),.32,.7,r[0]),Kn,a,qt(a,o)+r[1]+r[3]*.4,o,{onder:"#3a3048",v:.06,s:[1,1.25,1]})});let i=qt(e,n);for(let r=0;r<22;r++){let a=r/22*Ge;s.z(hi([[-.6,0,0],[0,.12,.06],[.6,-.02,0]],.11,5,5),r%2?Vn:En,e+Dt(a)*1.9,i+.2+r%3*.13,n-.4+et(a)*1.5,{ry:-a+$t/2+.3,v:.06})}Rp(s,e-2.9,qt(e-2.9,n+1.4),n+1.4,1.1,"#ff7a3a"),Rp(s,e+3.1,qt(e+3.1,n+1.3),n+1.3,1,"#ffb02e"),t.push([e-1.9,i+3.3,n-3.9]),t.push([e+2,i+3.6,n-3.9])},legowoord(s){let[t,e]=Bt.legowoord,n=qt(t,e-1.4),i=e-1.5;s.z(ht(3,.22,1.5,.05),En,t,n+1,i,{v:.05}),[[-1.3,-.5],[1.3,-.5],[-1.3,.5],[1.3,.5]].forEach(r=>s.z(ht(.2,1,.2,.03),ze,t+r[0],n+.5,i+r[1])),["#e8483a","#2f7be8","#f4b62c"].forEach((r,a)=>{s.z(ht(.72,.72,.6,.09),r,t-.85+a*.85,n+1.5,i,{ry:.06*(a-1)}),s.z(ht(.52,.52,.66,.05),"#fffaf0",t-.85+a*.85,n+1.5,i,{ry:.06*(a-1),lijn:0}),s.z(ht(.3,.12,.3,.03),r,t-.85+a*.85,n+1.92,i)}),[-1.5,1.5].forEach(r=>s.z(Lt(.08,.09,3.1,6),ze,t+r,n+1.55,i-.8)),s.z(ht(3.7,.14,2,.04),Pc,t,n+3.1,i-.3,{rx:.22,v:.05})},verfletters(s){let[t,e]=Bt.verfletters,n=qt(t,e-1.4),i=e-1.5;[[-.8,.14],[.8,-.14]].forEach(r=>s.z(ht(.16,3,.16,.03),ze,t+r[0],n+1.45,i+.1,{rz:-r[1]})),s.z(ht(.16,2.9,.16,.03),ze,t,n+1.4,i-.6,{rx:.25}),s.z(ht(2.1,1.9,.16,.05),En,t,n+1.95,i+.2,{rx:-.1}),s.z(ht(1.85,1.65,.2,.03),"#fffaf0",t,n+1.95,i+.22,{rx:-.1,lijn:.4}),s.z(hi([[.42,.5,0],[-.3,.55,0],[-.42,.2,0],[.3,-.1,0],[.36,-.42,0],[-.4,-.5,0]],.12,26,7),"#e83a8a",t,n+1.98,i+.36,{rx:-.1,lijn:.5}),["#e8483a","#2f7be8","#f4b62c","#2f9a48"].forEach((r,a)=>{let o=t-1.6+a*1.05;s.z(Lt(.24,.2,.42,9),Li,o,qt(o,i+1)+.2,i+1),s.z(Lt(.2,.2,.06,9),r,o,qt(o,i+1)+.42,i+1,{gloei:.3,lijn:0})})},brievenbus(s){let[t,e]=Bt.brievenbus,n=t+.5,i=e-1,r=qt(n,i);s.z(Lt(.16,.2,1.7,7),Vn,n,r+.8,i),s.z(ht(1.25,.95,.9,.16),ri,n,r+1.95,i),s.z(ht(1.35,.18,1,.06),"#a81d1d",n,r+2.42,i),s.z(ht(.74,.12,.1,.03),"#3a0f14",n,r+2.1,i+.44,{lijn:0}),s.z(ht(.5,.34,.05,.02),"#fff6de",n,r+1.78,i+.46),s.z(ht(.1,.66,.07,.02),xn,n+.7,r+2.35,i),s.z(we(Pt(.34,2),.01),"#8a6a4a",n-.1,r+2.9,i,{s:[1,1.25,.95],onder:"#5a4230"}),[-1,1].forEach(a=>{s.z(Pt(.14,1),"#fff6de",n-.1+a*.14,r+3.05,i+.24,{lijn:.6}),s.z(Pt(.07,1),"#1a0f22",n-.1+a*.13,r+3.05,i+.35,{lijn:0}),s.z(Be(.07,.2,4),"#5a4230",n-.1+a*.22,r+3.32,i)}),s.z(Be(.06,.14,4),xn,n-.1,r+2.94,i+.36,{rx:2.4})},omdebeurt(s){let[t,e]=Bt.omdebeurt,n=t-.8,i=e-.8,r=qt(n,i);s.z(Lt(1.2,1.05,.22,10),En,n,r+.95,i,{v:.05}),s.z(we(Lt(.45,.62,.9,8),.04),Vn,n,r+.45,i),s.z(ht(.9,.05,.9,.02),"#f3e6c4",n,r+1.08,i,{ry:.4,lijn:.5});for(let a=0;a<9;a++)a%2&&s.z(ht(.28,.06,.28,.01),"#3a2a4a",n+(a%3-1)*.28*Dt(.4)+((a/3|0)-1)*.28*et(.4),r+1.09,i-(a%3-1)*.28*et(.4)+((a/3|0)-1)*.28*Dt(.4),{ry:.4,lijn:0});[[-1.9,.1],[1.8,.3]].forEach((a,o)=>s.z(we(Lt(.5,.6,.62,9),.03),o?Pi:ri,n+a[0],r+.3,i+a[1],{onder:ze}))},gekkezinnen(s,t){let[e,n]=Bt.gekkezinnen,i=n-2.4,r=qt(e,i);s.z(ht(5,.6,2.6,.06),En,e,r+.25,i,{v:.05}),[-2.3,2.3].forEach(a=>{s.z(ht(.34,3.8,.34,.05),ze,e+a,r+2.2,i-.6),s.z(ht(.9,3.1,.34,.12),ri,e+a*.8,r+2.1,i-.4,{wieg:.4,v:.05})}),s.z(ht(5.4,.9,.5,.12),ri,e,r+4,i-.5,{v:.04});for(let a=0;a<5;a++)s.z(Pt(.15,1),xn,e-2+a,r+3.5,i-.2);_f(s,e,r+4.5,i-.2,1,"#7a46c8"),[[-.9,"#f4b62c",1],[.9,"#2f9ae8",-1]].forEach(a=>{s.z(we(Pt(.6,2),.01),a[1],e+a[0],r+1.75,i-.2,{s:[.85,1.05,.5]}),[-.2,.2].forEach(o=>s.z(ht(.16,.2,.1,.03),"#1a0f22",e+a[0]+o,r+1.95,i+.09,{lijn:0})),s.z(cn(.22,.05,12,5,$t),"#1a0f22",e+a[0],r+(a[2]>0?1.65:1.4),i+.1,{rz:a[2]>0?$t:0,lijn:0})}),t.push([e-2.6,r+1.1,i+1.2]),t.push([e+2.6,r+1.1,i+1.2])},voorleesboek(s){let[t,e]=Bt.voorleesboek,n=e-1.7,i=qt(t,n);s.z(we(Lt(.7,.95,1,9),.06),Vn,t,i+.5,n),[-1,1].forEach(r=>{s.z(ht(1.5,.16,1.9,.05),"#7a2a8a",t+r*.74,i+1.32,n,{rz:r*.22,rx:.35}),s.z(ht(1.36,.16,1.72,.05),"#fff6de",t+r*.74,i+1.44,n,{rz:r*.22,rx:.35,lijn:.5});for(let a=0;a<4;a++)s.z(ht(.9,.03,.08,.01),"#8a7a9a",t+r*.74,i+1.72-a*.14,n-.55+a*.36,{rz:r*.22,rx:.35,lijn:0})})},dorp(s,t,e){e.dorp=[];let[n,i]=Bt.dorp,r=[ri,Pi,Pc,"#e8862a","#7a46c8","#18a0b8",xn];for(let o=0;o<7;o++){let l=-.35+o/6*3.85,c=8+o%2*1.2,h=n+Dt(l)*c,u=i+et(l)*c*.72+1.5;if(he(h,u)>44)continue;let f=qt(h,u),p=Math.atan2(n-h,i+1-u),d=new Ye(h,f,u,p);d.d=s.d;let x=(...m)=>d.z(...m);x(we(Lt(1.3,1.5,2,10),.04),"#c98a4a",0,.9,0,{v:.05,onder:Vn});for(let m=0;m<7;m++){let g=m/7*Ge+.45;x(Lt(.16,.18,2.1,6),ze,Dt(g)*1.38,.95,et(g)*1.38)}x(we(Be(2.25,2.1,10),.05),r[o],0,2.9,0,{v:.06}),x(Lt(2.1,2.3,.2,10),ze,0,1.95,0),x(Pt(.2,1),xn,0,4,0),x(ht(.82,1.35,.24,.08),ze,0,.72,1.42),x(ht(.62,1.18,.28,.06),r[(o+3)%7],0,.68,1.44,{lijn:.5}),fo(d,.95,1.15,1.12,.7,.7),e.dorp.push({x:h,y:f,z:u,ry:p,i:o})}let a=qt(n,i);for(let o=0;o<9;o++)Yg(s,n+Dt(o*.7)*.95,qt(n,i)+.1,i+1.6+et(o*.7)*.95,.42);for(let o=0;o<3;o++)s.z(Lt(.12,.14,1.3,6),ze,n+Dt(o*1.05)*.2,a+.25,i+1.6,{rz:$t/2-.25,ry:o*1.05});t.push([n,a+.75,i+1.6,1.9])}};function Zg(s,t,e){gf(77);let n=t.S.blad,i=(f,p)=>{let d=De((f+jn/2)/jn*7|0,0,6),x=De((p+jn/2)/jn*7|0,0,6),m=d+","+x;return s[m]||(s[m]=new Ye)},r=Object.values(Bt),a=[],o=(f,p,d)=>Jr(f,p)>d&&Is(f,p)>d+.6&&qt(f,p)>-.1&&!r.some(x=>he(f-x[0],p-x[1])<d+4.2)&&he(f-5,p-33)>11+d&&he(f-Bt.fort[0],p-Bt.fort[1])>8.5&&he(f-21,p+22)>8&&he(f+19,p+27.5)>7,l=(f,p)=>Math.abs(qt(f+.8,p)-qt(f-.8,p))+Math.abs(qt(f,p+.8)-qt(f,p-.8))>1.1,c=(f,p,d,x,m)=>{f.z(Lt(.16*m,.26*m,1.3*m,6),ze,p,d+.5*m,x);for(let g=0;g<3;g++)f.z(Be((1.5-g*.38)*m,1.75*m,8),g%2?"#2c7a4a":"#246a44",p,d+(1.7+g*1.02)*m,x,{ry:g*.5+p,v:.05,wieg:.35,wiegTop:1}),t.S.sneeuw&&f.z(Be((1.1-g*.3)*m,.85*m,8),"#f4fafc",p,d+(2.2+g*1.02)*m,x,{ry:g*.5+p,lijn:0,wieg:.35})},h=(f,p,d,x,m,g)=>{f.z(we(Lt(.24*m,.46*m,2.3*m,8),.04),Vn,p,d+1*m,x,{onder:ze}),[[0,3.1,0,1.45],[-.95,2.55,.25,.95],[.95,2.7,.1,1.05],[.1,2.6,.85,.85]].forEach((v,S)=>f.z(we(Pt(v[3]*m,e?1:2),.12*m,1,g+S),n[(g+S)%3],p+v[0]*m,d+v[1]*m,x+v[2]*m,{onder:"#235a34",wieg:.45,wiegTop:1,zacht:1})),t.S.sneeuw&&f.z(we(Pt(1.05*m,1),.1),"#f4fafc",p,d+3.95*m,x,{s:[1,.45,1],lijn:.5,wieg:.45})},u=0;for(let f=0;f<2600&&u<(e?95:165);f++){let p=(bt()-.5)*98,d=(bt()-.5)*98;if(he(p,d)>46||!o(p,d,1.7)||l(p,d)||a.some(S=>he(S[0]-p,S[1]-d)<2.5))continue;let x=d<-6+uo(p*.1,3)*14,m=.85+bt()*.6,g=i(p,d),v=qt(p,d)-.1;x?c(g,p,v,d,m*1.05):h(g,p,v,d,m,u),a.push([p,d,.55*m]),u++}for(let f=0,p=0;f<900&&p<(e?60:120);f++){let d=(bt()-.5)*94,x=(bt()-.5)*94;he(d,x)>46||!o(d,x,.7)||(Yg(i(d,x),d,qt(d,x)+.05,x,.45+bt()*.9),p++)}for(let f=0,p=0;f<5e3&&p<(e?260:900);f++){let d=(bt()-.5)*92,x=(bt()-.5)*92;if(he(d,x)>45||Jr(d,x)<1.25||Is(d,x)<.8||l(d,x))continue;let m=i(d,x),g=qt(d,x),v=bt()*9|0;if(p++,v<6)for(let S=0;S<3;S++)m.z(Be(.07,.5+bt()*.25,3),S?t.S.gras:t.S.gras2,d+(S-1)*.11,g+.2,x+S%2*.08,{rz:(1-S)*.35,wieg:1,wiegTop:1,lijn:.55});else v<8&&!t.S.sneeuw?(m.z(Lt(.03,.03,.42,4),"#3f8f30",d,g+.2,x,{wieg:1,wiegTop:1,lijn:0}),m.z(Pt(.14,0),["#ff5a8a","#ffd23f","#ffffff","#8a6cff","#ff8a2e"][bt()*5|0],d,g+.46,x,{wieg:1,s:[1,.7,1],lijn:.7})):bt()<.25&&(m.z(Lt(.1,.14,.32,6),"#fff0dc",d,g+.14,x),m.z(Pt(.3,1),bt()<.5?"#e0392f":"#a04ce0",d,g+.32,x,{s:[1,.7,1]}))}return a}function Pp(s,t,e,n){let i=new nn,r={wortel:i};for(let a in s){let o=s[a],l=new nn;if(l.position.set(o[1],o[2],o[3]),(r[o[0]]||i).add(l),r[a]=l,o[4]){let c=new Ye;o[4](c);let h=c.klaar(),u=new Ie(h,t);u.castShadow=n,l.add(u),l.add(new Ie(h,e))}}return r}var QS="#f6c79a",tb="#ffc82e",eb="#e39a14";function po(s,t,e,n={}){let i=n.pak||"#2258d6",r=n.pakd||"#163a9a",a=n.goud||"#ffc233",o=n.cape||"#d92a2a",l=n.haar||tb,c=n.haard||eb,h=n.huid||QS,u=n.gewoon,f=v=>{v.z(fs(.085,.2),i,0,-.15,0),v.z(ht(.25,.17,.25,.05),u?i:a,0,-.01,0)},p=v=>{v.z(fs(.075,.16),i,0,-.12,0),v.z(ht(.2,.17,.2,.04,1.15),u?h:o,0,-.2,0),v.z(Pt(.1,1),h,0,-.34,0)},d=v=>{v.z(fs(.11,.2),i,0,-.16,0)},x=v=>{v.z(ht(.22,.3,.22,.05,1.12),u?r:o,0,-.13,0),v.z(ht(.23,.14,.38,.05),u?"#5a3420":"#a81d1d",0,-.31,.06),u||v.z(ht(.16,.1,.06,.02),a,0,-.02,.12)},g=Pp({heup:[0,0,.86,0,v=>{v.z(ht(.42,.24,.3,.07),r,0,0,0),v.z(ht(.48,.1,.35,.03),a,0,.1,0),v.z(ht(.15,.14,.06,.02),"#fff0b0",0,.1,.18,{gloei:.5})}],romp:["heup",0,.14,0,v=>{v.z(ht(.5,.46,.34,.1,1.18),i,0,.24,0),u?v.z(ht(.3,.09,.36,.03,1),a,0,.2,0):(v.z(ht(.36,.3,.08,.05,1.1),r,0,.28,.17),v.z(yi([[-.1,.02],[0,-.11],[.1,.02],[.1,.11],[0,.06],[-.1,.11]],.03,.012),a,0,.27,.225,{gloei:.35})),v.z(Lt(.1,.11,.1,8),h,0,.5,0)}],hoofd:["romp",0,.54,0,v=>{v.z(we(Pt(.31,2),0),h,0,.28,0,{s:[1,1.02,.95]}),[-1,1].forEach(y=>{v.z(Pt(.07,1),h,y*.3,.26,0),v.z(Pt(.062,1),"#ffffff",y*.115,.3,.262,{s:[1,1.25,.5],lijn:.5}),v.z(Pt(.038,1),"#2b6bd0",y*.11,.295,.29,{s:[1,1.2,.5],lijn:0}),v.z(Pt(.021,1),"#1a0f22",y*.108,.295,.306,{lijn:0}),v.z(ht(.13,.035,.04,.01),c,y*.125,.405,.275,{rz:y*.22,lijn:0})}),v.z(Pt(.035,1),"#eda877",0,.22,.3,{lijn:0}),v.z(cn(.075,.02,12,5,$t),"#8c2f2a",0,.158,.272,{lijn:0,rz:$t}),u||v.z(cn(.318,.028,20,5),o,0,.43,-.005,{rx:$t/2+.12});let S=n.kapsel||0;if(S===0)[[0,.52,.16,.2,.5,-.5,0],[-.15,.5,.12,.17,.44,-.45,.5],[.16,.5,.12,.17,.42,-.5,-.45],[-.25,.42,-.02,.16,.4,-.1,.95],[.26,.42,-.02,.16,.4,-.1,-.95],[0,.55,-.06,.22,.46,.2,.1],[-.13,.45,-.2,.18,.4,1,.4],[.14,.45,-.2,.18,.4,1,-.4],[0,.32,-.26,.2,.36,1.5,0]].forEach((y,R)=>v.z(Be(y[3],y[4],6),R%3===1?c:l,y[0],y[1]+.05,y[2],{rx:y[5],rz:y[6],lijn:.8})),v.z(Pt(.3,1),l,0,.38,-.06,{s:[1.04,.8,1]});else if(S===1)v.z(Pt(.325,1),l,0,.37,-.045,{s:[1.03,.88,1]}),v.z(ht(.5,.12,.2,.05),l,0,.47,.2,{rx:.3});else if(S===2)for(let y=0;y<13;y++){let R=y*2.4,w=1-y/13;v.z(Pt(.13,1),y%2?l:c,Dt(R)*.27*(1.1-w*.7),.36+w*.22,et(R)*.25*(1.1-w*.7)-.04,{lijn:.7})}else v.z(Pt(.32,1),l,0,.37,-.05,{s:[1.04,.85,1.02]}),v.z(ht(.56,.1,.16,.04),n.muts||o,0,.44,.2),v.z(Pt(.335,1),n.muts||o,0,.46,-.04,{s:[1,.72,1]})}],armL:["romp",-.34,.42,0,f],handL:["armL",0,-.29,0,p],armR:["romp",.34,.42,0,f],handR:["armR",0,-.29,0,p],beenL:["heup",-.13,-.08,0,d],voetL:["beenL",0,-.33,0,x],beenR:["heup",.13,-.08,0,d],voetR:["beenR",0,-.33,0,x]},s,t,e);if(g.fase=0,g.sn=0,!u){let S=new yn(.62,1.02,4,7).rotateY($t),y=new Nt(o),R=new Nt("#a01a20"),w=[],_=[],b=[];for(let O=0;O<S.attributes.position.count;O++){let X=S.attributes.position.getY(O);(X<-.4?new Nt(a):X>.2?y:R.clone().lerp(y,.6)).toArray(w,O*3),_.push(0,0,1),b.push(0,0,-1)}S.setAttribute("color",new te(w,3)),S.setAttribute("ex",new te(_,3)),S.setAttribute("sn",new te(b,3));let L=s.clone();L.onBeforeCompile=s.onBeforeCompile,L.customProgramCacheKey=()=>"cape",L.side=An;let C=new Ie(S,L);C.castShadow=e,C.frustumCulled=!1,C.position.set(0,.44,-.19),g.romp.add(C),g.cape={g:S,n:7,v:0,w:0,t:0},[-1,1].forEach(O=>{let X=new Ye;X.z(Pt(.07,1),a,O*.2,.44,-.1),g.romp.add(new Ie(X.klaar(),s))})}return g}function Kr(s,t,e,n,i){s.sn=Pe(s.sn,n,Math.min(1,t*10));let r=s.sn;s.fase+=t*(4+9.5*r)*(r>.04?1:0);let a=s.fase,o=et(a),l=Dt(a),c=Ip(r),h=et(e*2.1)*(1-c);if(s.heup.position.y=.86+Math.abs(o)*.07*c-.03*c+h*.008,s.heup.rotation.y=o*.18*c,s.romp.rotation.set(.24*c+h*.015,-o*.3*c,0),s.hoofd.rotation.set(-.16*c+h*.02,o*.1*c,0),s.beenL.rotation.x=-o*1.05*c,s.beenR.rotation.x=o*1.05*c,s.voetL.rotation.x=De(.25+l*.95,0,1.5)*c,s.voetR.rotation.x=De(.25-l*.95,0,1.5)*c,s.armL.rotation.set(o*1.1*c,0,-.16-.1*c+h*.03),s.armR.rotation.set(-o*1.1*c,0,.16+.1*c-h*.03),s.handL.rotation.x=-.35-.95*c,s.handR.rotation.x=-.35-.95*c,i==="spring"&&(s.beenL.rotation.x=-.9,s.voetL.rotation.x=1.2,s.beenR.rotation.x=.35,s.voetR.rotation.x=.5,s.armL.rotation.set(-.4,0,-1.9),s.armR.rotation.set(-.4,0,1.9),s.handL.rotation.x=s.handR.rotation.x=-.2),i==="juich"){let u=Math.abs(et(e*7));s.heup.position.y=.86+u*.28,s.armL.rotation.set(0,0,-2.7+.2*et(e*14)),s.armR.rotation.set(0,0,2.7-.2*et(e*14)),s.handL.rotation.x=s.handR.rotation.x=0,s.beenL.rotation.x=-.3*u,s.beenR.rotation.x=.2*u,s.voetL.rotation.x=.6*u,s.voetR.rotation.x=.5*u,s.hoofd.rotation.x=-.2}if(i==="zwaai"?(s.armR.rotation.set(0,0,2.5),s.handR.rotation.set(0,0,.5*et(e*9)),s.hoofd.rotation.z=.08*et(e*3)):s.handR.rotation.z=0,s.cape){let u=s.cape,f=u.g.attributes.position,p=.2+r*1.15+(i==="spring"?.5:0);u.w=Pe(u.w,p,Math.min(1,t*5));for(let d=0;d<f.count;d++){let x=Math.floor(d/5),m=d%5,g=x/u.n,v=-(m/4-.5)*(.44+.34*g),S=et(e*(3+6*r)-g*4+m*.5)*.07*g*(1+r);f.setXYZ(d,v,-g*1.02*Dt(u.w*g*.9),-g*et(u.w*(.55+.45*g))*1.02-S-.04+.07*Math.pow(Math.abs(m/4-.5)*2,2))}f.needsUpdate=!0,u.g.computeVertexNormals()}}var Ip=s=>(s=De(s,0,1),s*s*(3-2*s));function Jg(s,t,e){let n="#f7f4f0",i="#dcd5dc",r=o=>{o.z(fs(.065,.13),n,0,-.1,0),o.z(Pt(.085,1),n,0,-.2,.03)},a=Pp({lijf:[0,0,.42,0,o=>{o.z(we(fs(.2,.34),.01),n,0,0,0,{rx:$t/2,onder:i}),o.z(cn(.17,.035,14,5),"#d92a2a",0,.13,.27,{rx:.5}),o.z(Pt(.055,1),"#ffc233",0,0,.36,{gloei:.4})}],kop:["lijf",0,.25,.32,o=>{o.z(Pt(.235,2),n,0,.04,0,{s:[1.06,.92,.95]}),[-1,1].forEach(l=>{o.z(Be(.1,.2,4),n,l*.15,.26,-.02,{rz:-l*.22,ry:$t/4}),o.z(Be(.055,.13,4),"#f2a0b4",l*.15,.25,.03,{rz:-l*.22,ry:$t/4,lijn:0}),o.z(Pt(.05,1),"#38b6ff",l*.095,.07,.195,{s:[1,1.3,.5],lijn:.5,gloei:.35}),o.z(Pt(.022,1),"#1a0f22",l*.095,.07,.218,{s:[.7,1.7,.5],lijn:0})}),o.z(Pt(.07,1),n,0,-.03,.2,{s:[1.3,.8,.8],lijn:0}),o.z(Pt(.026,1),"#e88098",0,0,.255,{lijn:0})}],s1:["lijf",0,.06,-.34,o=>o.z(fs(.07,.16),n,0,.1,0)],s2:["s1",0,.22,0,o=>o.z(fs(.075,.16),n,0,.09,0)],s3:["s2",0,.2,0,o=>o.z(we(Pt(.1,1),.01),i,0,.06,0,{s:[1,1.5,1]})],p1:["lijf",-.11,-.12,.2,r],p2:["lijf",.11,-.12,.2,r],p3:["lijf",-.11,-.12,-.2,r],p4:["lijf",.11,-.12,-.2,r]},s,t,e);return a.fase=0,a.sn=0,a}function jg(s,t,e,n){s.sn=Pe(s.sn,n,Math.min(1,t*9));let i=s.sn;s.fase+=t*15*i;let r=et(s.fase);s.lijf.position.y=.42+Math.abs(r)*.07*i,s.lijf.rotation.x=r*.1*i,s.p1.rotation.x=s.p4.rotation.x=r*.9*i,s.p2.rotation.x=s.p3.rotation.x=-r*.9*i,s.s1.rotation.set(-.7-.3*i,0,.35*et(e*2)),s.s2.rotation.set(.35,0,.4*et(e*2-.8)),s.s3.rotation.set(.4,0,.5*et(e*2-1.6)),s.kop.rotation.set(-.1*i,.25*et(e*.7)*(1-i),.1*et(e*1.1)*(1-i))}function Kg(s,t,e){let n="#2fb58a",i="#1c7f74",r="#ffe09a",a="#ff7a2e",o=h=>{h.z(ht(.2,.26,.22,.06),n,0,-.1,0),h.z(ht(.26,.12,.34,.05),n,0,-.24,.05),[-1,0,1].forEach(u=>h.z(Be(.035,.09,5),"#fff4d8",u*.08,-.27,.24,{rx:$t/2,lijn:.6}))},l=h=>u=>{u.z(yi([[0,0],[h*.55,.42],[h*.92,.28],[h*.74,.06],[h*.6,-.1],[h*.42,-.02],[h*.24,-.16]],.035,.012),a,0,0,0),u.z(nb([[0,0],[h*.56,.44],[h*.94,.3]]),i,0,0,0)},c=Pp({lijf:[0,0,.56,0,h=>{h.z(we(Pt(.42,2),.015),n,0,0,0,{s:[.95,1,1.15],onder:i}),h.z(Pt(.35,2),r,0,-.06,.15,{s:[.8,.95,1],lijn:.4}),[-.26,-.02,.2].forEach((u,f)=>h.z(Be(.08,.2,4),a,0,.41-Math.abs(u)*.25,u,{rx:-u*.9-.3}))}],nek:["lijf",0,.3,.28,h=>h.z(Lt(.15,.22,.26,9),n,0,.08,.02,{rx:.35})],kop:["nek",0,.26,.12,h=>{h.z(we(Pt(.31,2),.01),n,0,.1,0,{s:[1.05,.95,1]}),h.z(ht(.36,.22,.32,.09),n,0,0,.27),h.z(ht(.3,.05,.05,.02),"#8c2f2a",0,-.07,.42,{lijn:0}),[-1,1].forEach(u=>{h.z(Pt(.095,1),"#fff6d8",u*.17,.2,.2,{s:[1,1.25,.6],lijn:.7}),h.z(Pt(.05,1),"#1a0f22",u*.165,.2,.258,{s:[.7,1.5,.5],lijn:0}),h.z(Pt(.02,1),"#ffffff",u*.15,.24,.285,{lijn:0}),h.z(ht(.16,.045,.06,.02),i,u*.175,.32,.2,{rz:u*.25}),h.z(Be(.07,.3,6),r,u*.18,.42,-.1,{rx:-.5,rz:-u*.25}),h.z(Pt(.022,1),"#123f3a",u*.08,.07,.435,{lijn:0}),h.z(Be(.03,.07,5),"#ffffff",u*.1,-.1,.4,{rx:$t,lijn:.5})})}],vlL:["lijf",-.3,.22,-.08,l(-1)],vlR:["lijf",.3,.22,-.08,l(1)],st1:["lijf",0,-.12,-.42,h=>h.z(Lt(.1,.2,.42,8),n,0,0,-.18,{rx:-$t/2})],st2:["st1",0,0,-.38,h=>{h.z(Lt(.05,.1,.36,7),n,0,0,-.15,{rx:-$t/2}),h.z(yi([[0,.2],[.15,0],[0,-.14],[-.15,0]],.05,.015),a,0,0,-.4,{rx:-$t/2,gloei:.2})}],p1:["lijf",-.24,-.24,.2,o],p2:["lijf",.24,-.24,.2,o],p3:["lijf",-.24,-.24,-.22,o],p4:["lijf",.24,-.24,-.22,o]},s,t,e);return c.fase=0,c}var nb=s=>{let t=new Wi(s.map(e=>new P(e[0],e[1],0)));return new Ts(t,8,.035,5,!1)};function $g(s,t,e,n){let i=et(t*2),r=s.lijf,a=s.wortel;r.rotation.set(0,0,0),r.position.set(0,.56+i*.012,0),s.nek.rotation.set(0,.2*et(t*.8),0),s.kop.rotation.set(.05*i,0,.07*et(t*1.3)),s.vlL.rotation.set(0,-.3,.1+.07*i),s.vlR.rotation.set(0,.3,-.1-.07*i),s.st1.rotation.set(.15,.35*i,0),s.st2.rotation.set(.2,.4*et(t*2-.8),0),["p1","p2","p3","p4"].forEach(l=>s[l].rotation.set(0,0,0));let o=(l,c)=>{s.vlL.rotation.z=l*et(t*c)-.1,s.vlR.rotation.z=-l*et(t*c)+.1};if(e==="zit"){let l=Math.min(1,n*4);r.rotation.x=-.5*l,r.position.y=.56-.1*l,s.p3.rotation.x=s.p4.rotation.x=.5*l,s.nek.rotation.x=.4*l}if(e==="rol"&&(r.rotation.z=Ip(n)*$t*2,r.position.y=.56+et(n*$t)*.35,s.vlL.rotation.z=1.2,s.vlR.rotation.z=-1.2),e==="spring"){let l=n*3%1;r.position.y=.56+et(l*$t)*.95,o(.7,22),["p1","p2","p3","p4"].forEach(c=>s[c].rotation.x=et(l*$t)*.7)}if(e==="slaap"&&(r.position.y=.36,s.nek.rotation.x=.9,s.kop.rotation.set(.3,.3,.2),s.vlL.rotation.set(0,-1,-.6),s.vlR.rotation.set(0,1,.6)),e==="vuur"&&(s.nek.rotation.x=-.35+.5*Ip(n*3),s.kop.rotation.x=-.15,o(.3,8)),e==="dans"&&(r.rotation.y=et(t*7)*.5,r.rotation.z=et(t*7)*.18,r.position.y=.56+Math.abs(et(t*7))*.14,o(.5,14)),e==="vlieg"&&(r.position.y=.56+et(Math.min(1,n)*$t)*2.6,o(.9,20),r.rotation.x=-.2),e==="eet"&&(s.nek.rotation.x=.75,s.kop.rotation.x=.25+.2*et(t*14)),e==="loop"){let l=et(t*10);s.p1.rotation.x=s.p4.rotation.x=l*.7,s.p2.rotation.x=s.p3.rotation.x=-l*.7,r.position.y=.56+Math.abs(l)*.06}}function Qg(s,t){let e=!!t.oud,n=!e;gf(11);let i=e?s.getContext("webgl",{antialias:!1,alpha:!1,powerPreference:"high-performance"}):void 0,r=new Rc({canvas:s,context:i,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!t.foto});r.toneMapping=_i,r.shadowMap.enabled=n,r.shadowMap.type=Qs,r.shadowMap.autoUpdate=!0;let a=new ki,o=new ln(46,1,.3,260);Ze.mist.value.set(xf[t.seizoen].mist);let l=new qi("#cfe4ff","#6a5a8a",e?1.9:1.45);a.add(l);let c=new Yi("#ffe7bd",2.7);a.add(c,c.target);let h=new P(-.5,.78,.42).normalize();n&&(c.castShadow=!0,c.shadow.mapSize.set(2048,2048),Object.assign(c.shadow.camera,{left:-17,right:17,top:19,bottom:-15,near:1,far:75}),c.shadow.bias=-6e-4,c.shadow.normalBias=.07,c.shadow.radius=2,c.shadow.intensity=.82);let u=Wg(a,{seizoen:t.seizoen,oud:e,U:Ze});Xg(a,u.S,Ze,e);let f=Cs(),p=Zr(),d=Cs({stil:1}),x=Zr({stil:1,lijn:.0036}),m=(D,ot,Et,It)=>{if(!D)return null;let Zt=new nn,Jt=new Ie(D,ot||f);Jt.castShadow=Jt.receiveShadow=n,Zt.add(Jt);let ae=new Ie(D,Et||p);return Zt.add(ae),(It||a).add(Zt),Zt},g=[],v={},S={waterval:"meer",toren:"klimbos"};for(let D in Cp){let ot=new Ye,Et=[];Cp[D](ot,Et,u);let It=m(ot.klaar()),Zt=S[D]||D,Jt=Bt[D]||Bt[Zt];v[D]={id:D,g:It,x:Jt[0],z:Jt[1],u:0,aan:0},Et.forEach(ae=>g.push({p:ae,plek:v[D],f:bt()*6}))}let y={},R=Zg(y,u,e);for(let D in y){let ot=y[D].klaar();ot&&m(ot).children.forEach(It=>{It.updateMatrix(),It.matrixAutoUpdate=!1})}let w=R.slice(),_=(D,ot,Et)=>w.push([D,ot,Et]);_(Bt.fort[0],Bt.fort[1],3.1),_(-5.1,-2.9,1.7),_(5.2,-3.5,1.7),_(-27.4,-6.2,3.4),_(-24.2,-7.6,1.6),_(Bt.woordslang[0],Bt.woordslang[1]-1.5,1.7),_(Bt.klimboom[0],Bt.klimboom[1]-2.2,1),[[16,-22.5],[21.5,-25],[25.5,-20]].forEach(D=>_(D[0],D[1],1.6)),_(Bt.tover[0],Bt.tover[1],1.3),_(Bt.wacht[0]-.3,Bt.wacht[1]-.9,1.5),_(Bt.wacht[0]+1.55,Bt.wacht[1]-.45,.8),_(Bt.wacht[0]+1.75,Bt.wacht[1]+1.35,.4);for(let D=0;D<8;D++){let ot=D/8*Ge+.39;Math.abs(ot-1.57)>=.3&&_(Bt.tover[0]+Dt(ot)*4.9,Bt.tover[1]+et(ot)*4.9,.75)}_(Bt.labyrint[0],Bt.labyrint[1]-5,4.4),[-1.7,1.7].forEach(D=>_(Bt.labyrint[0]+D,Bt.labyrint[1]-.9,.9)),_(Bt.trampoline[0]-.6,Bt.trampoline[1]-2.4,2.3),_(Bt.draak[0],Bt.draak[1]-3.6,3.4),_(Bt.legowoord[0],Bt.legowoord[1]-1.5,1.6),_(Bt.verfletters[0],Bt.verfletters[1]-1.5,1.2),_(Bt.brievenbus[0]+.5,Bt.brievenbus[1]-1,.8),_(Bt.omdebeurt[0]-.8,Bt.omdebeurt[1]-.8,1.3),_(Bt.gekkezinnen[0],Bt.gekkezinnen[1]-2.6,2.5),_(Bt.voorleesboek[0],Bt.voorleesboek[1]-1.7,1.5),_(Bt.speelplek[0],Bt.speelplek[1]-2.4,1.6),_(Bt.dorp[0],Bt.dorp[1]+1.6,1.2),u.dorp.forEach(D=>_(D.x,D.z,1.75)),[-4,-1,2,4].forEach(D=>_(Bt.bultenbaan[0]+D,Bt.bultenbaan[1]-3.6,1.1)),[-2.4,0,2.4].forEach(D=>_(Bt.baan[0]+D,Bt.baan[1]-3,1.1));{let D=new Mn({transparent:!0,side:An,uniforms:{uT:Ze.tijd,uMist:Ze.mist,uMv:Ze.mistv},vertexShader:"varying vec2 vU; varying float vD; void main() { vU = uv; vec4 m = modelViewMatrix * vec4(position, 1.); vD = length(m.xyz); gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 vU; varying float vD; uniform float uT; uniform vec3 uMist; uniform vec2 uMv; float h(vec2 p) { return fract(sin(dot(p, vec2(12.9, 78.2))) * 43758.5); } float r(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); } void main() { float n = r(vec2(vU.x * 9., vU.y * 3. + uT * 2.6)), k = smoothstep(0., .08, vU.x) * smoothstep(1., .92, vU.x); vec3 c = mix(vec3(.2, .68, .92), vec3(.5, .88, 1.), step(.45, n)); c = mix(c, vec3(1.), step(.64, n + (1. - vU.y) * .22)); float md = smoothstep(uMv.x, uMv.y, vD); gl_FragColor = vec4(mix(c, uMist, md * md * .9), step(.3, k + n * .3));
#include <colorspace_fragment>
 }`}),ot=new yn(3.2,7,8,12),Et=ot.attributes.position;for(let Zt=0;Zt<Et.count;Zt++){let Jt=.5-Et.getY(Zt)/7;Et.setZ(Zt,1.3*Math.pow(Jt,.6)+.2*(1-Math.pow(Math.abs(Et.getX(Zt))/1.6,2)))}let It=new Ie(ot,D);It.position.set(33,2.2,-8.9),a.add(It)}let b=g.length,L=new Br,C=new yn(1,1.5);L.index=C.index,L.attributes.position=C.attributes.position,L.attributes.uv=C.attributes.uv;let O=new Float32Array(b*4),X=new Float32Array(b);g.forEach((D,ot)=>{O.set([D.p[0],D.p[1],D.p[2],(D.p[3]||1)*.85],ot*4)}),L.setAttribute("ip",new mi(O,4));let W=new mi(X,1);W.setUsage(rf),L.setAttribute("ia",W),L.instanceCount=b;let tt=new Mn({transparent:!0,depthWrite:!1,uniforms:{uT:Ze.tijd},vertexShader:"attribute vec4 ip; attribute float ia; varying vec2 vU; varying float vF, vA; void main() { vU = uv; vA = ia; vF = ip.x * 7. + ip.z * 3.; vec4 m = modelViewMatrix * vec4(ip.xyz + vec3(0., .12 * ip.w, 0.), 1.); m.xy += position.xy * ip.w * (.25 + .75 * ia) * vec2(1.5, 1.3); gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 vU; varying float vF, vA; uniform float uT; void main() { vec2 p = (vU - vec2(.5, .3)) * vec2(2., 1.55); float t = uT * 6. + vF; p.x += sin(p.y * 5. - t) * .16 * max(p.y, 0.); float d = length(vec2(p.x * (1. + max(p.y, 0.) * 1.5), p.y * (p.y > 0. ? .8 : 1.7))); float g = (1. - smoothstep(.2, 1., length((vU - vec2(.5, .36)) * 2.))) * .34; vec3 c = vec3(1., .33, .05); float a = step(d, .5); c = mix(c, vec3(1., .68, .12), step(d, .36)); c = mix(c, vec3(1., .96, .68), step(d, .2)); if (a < .5) { c = vec3(1., .55, .15); a = g; } gl_FragColor = vec4(c, a * vA);
#include <colorspace_fragment>
 }`}),nt=new Ie(L,tt);nt.frustumCulled=!1,nt.renderOrder=6,a.add(nt);let dt=e?90:220,it=new _e,vt=new Float32Array(dt*3),ut=new Float32Array(dt*4),yt=new Float32Array(dt),Ut=[];it.setAttribute("position",new Re(vt,3)),it.setAttribute("kl",new Re(ut,4)),it.setAttribute("gr",new Re(yt,1));for(let D=0;D<dt;D++)Ut.push({l:0});let Qt=new Mn({transparent:!0,depthWrite:!1,uniforms:{uS:{value:800}},vertexShader:"attribute vec4 kl; attribute float gr; uniform float uS; varying vec4 vK; void main() { vK = kl; vec4 m = modelViewMatrix * vec4(position, 1.); gl_PointSize = gr * uS / -m.z; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec4 vK; void main() { vec2 p = gl_PointCoord - .5; float d = length(p); if (d > .5) discard; gl_FragColor = vec4(vK.rgb * (d > .36 ? .8 : 1.), vK.a);
#include <colorspace_fragment>
 }`}),xe=new Hi(it,Qt);xe.frustumCulled=!1,xe.renderOrder=7,a.add(xe);let B=0,Ft=new Nt,se=(D,ot,Et,It,Zt,Jt,ae,ye,Me,rt)=>{for(let St=0;St<Zt;St++){let Vt=Ut[B=(B+1)%dt],be=bt()*Ge;Ft.set(Array.isArray(It)?It[bt()*It.length|0]:It),Object.assign(Vt,{l:Me*(.7+bt()*.6),m:Me,x:D,y:ot,z:Et,vx:Dt(be)*Jt*bt(),vz:et(be)*Jt*bt(),vy:ae*(.5+bt()),zw:rt??4,g:ye*(.6+bt()*.8),r:Ft.r,gg:Ft.g,b:Ft.b})}},re=po(d,x,n),Ot=Jg(d,x,n),ue=Kg(d,x,n);a.add(re.wortel,Ot.wortel,ue.wortel),re.wortel.scale.setScalar(.98),Ot.wortel.scale.setScalar(.95),ue.wortel.scale.setScalar(1.35);let st={x:Bt.plein[0]-.7,z:10.4,y:0,ri:$t,v:0,vy:0,lucht:0,doe:null,doeT:0},jt={x:1.2,z:13,ri:$t,v:0},Xt={x:Bt.draak[0],z:Bt.draak[1]-.2,ri:0,doe:"sta",t:0,duur:1,volg:0,er:0};ue.wortel.visible=!1;let Ne=new Ye;Ne.z(we(Pt(.62,2),.01),"#fff0cf",0,.75,0,{s:[1,1.28,1],onder:"#e8b87a"}),[[.3,1,.45],[-.35,.7,.42],[.1,.45,.55],[-.1,1.3,.3],[.5,.6,.1]].forEach(D=>Ne.z(Pt(.12,1),"#ff7a2e",D[0],D[1],D[2],{lijn:0,s:[1,1,.5]}));let Mt=m(Ne.klaar(),d,x);Mt.position.set(Xt.x,qt(Xt.x,Xt.z)+.15,Xt.z);let kt=[];(t.vrienden||[]).forEach((D,ot)=>{let Et=u.dorp[ot];if(!Et)return;let It=["#e07020","#2f9a58","#8a46c8","#d83a5a","#1f8ab8","#c8a020","#4a5ad0"],Zt=po(d,x,!1,{gewoon:1,pak:It[ot%7],pakd:"#3a3a5a",goud:"#f0e0c0",haar:["#5a3420","#2a1a16","#c98a3a","#3a241a","#e0b050","#a8502a","#1a1214"][ot%7],haard:["#3f2415","#1a0f0c","#9a6420","#24140e","#b8862f","#7a341a","#0c080a"][ot%7],huid:["#f6c79a","#c98a5a","#f2b98a","#a8683e","#f8d2aa","#f0bd8e","#d9a070"][ot%7],kapsel:[1,2,3,1,3,2,1][ot%7],muts:It[(ot+3)%7]}),Jt=Et.x+et(Et.ry)*2.5+Dt(Et.ry)*.9,ae=Et.z+Dt(Et.ry)*2.5-et(Et.ry)*.9;Zt.wortel.position.set(Jt,qt(Jt,ae),ae),Zt.wortel.scale.setScalar(.95),Zt.wortel.rotation.y=Et.ry,a.add(Zt.wortel),kt.push({b:Zt,x:Jt,z:ae,x0:Jt,z0:ae,ry:Et.ry,i:ot,naam:D}),_(Jt,ae,.5);let ye=at(D,2.1,.62,"#8a5228","#fff6de");ye.position.set(Et.x+et(Et.ry)*2.25,Et.y+1.98,Et.z+Dt(Et.ry)*2.25),ye.rotation.y=Et.ry,a.add(ye)});let G=po(d,x,n,{gewoon:1,pak:"#5fd0be",pakd:"#9a6030",goud:"#f0c060",haar:"#ffd56a",haard:"#e0a53a",huid:"#f8cfa6",kapsel:1});G.wortel.scale.setScalar(.66),G.wortel.visible=!1,a.add(G.wortel);let I={x:0,z:0,ri:0,v:0,aan:0,doe:null,t:0},E=null,F=1,V=1;function Y(D,ot,Et,It,Zt,Jt){let ae=document.createElement("canvas"),ye=128;ae.width=Math.round(ot*ye),ae.height=Math.round(Et*ye);let Me=ae.getContext("2d");Me.fillStyle=Jt,Me.fillRect(0,0,ae.width,ae.height);let rt=Math.round(.07*ye);Me.fillStyle=It,Me.fillRect(rt,rt,ae.width-2*rt,ae.height-2*rt),Me.fillStyle=Zt;let St=ae.height*.74;Me.textAlign="center",Me.textBaseline="middle";do Me.font="700 "+St+"px Andika, sans-serif",St-=2;while(Me.measureText(D).width>ae.width-3.4*rt&&St>10);Me.fillText(D,ae.width/2,ae.height*.5);let Vt=new xi(ae);return Vt.colorSpace=hn,e?(Vt.generateMipmaps=!1,Vt.minFilter=We):Vt.anisotropy=4,Vt}function at(D,ot,Et,It,Zt){let Jt=new nn,ae=new Ye;ae.z(ht(ot+.1,Et+.1,.12,.04),It,0,0,0),m(ae.klaar(),d,x,Jt);let ye=new Ie(new yn(ot,Et),new Nn({map:Y(D,ot,Et,Zt,"#2a1838",It),fog:!1}));return ye.position.z=.075,Jt.add(ye),Jt}let ct=new nn;a.add(ct);let N=[],At=(()=>{let D=new Ye;return D.z(Be(.34,.62,6),xn,0,0,0,{rx:$t,gloei:.6}),D.z(cn(.52,.07,22,6),"#fff6de",0,.1,0,{rx:$t/2,gloei:.8}),m(D.klaar(),d,x)})();At.visible=!1;let lt=[],xt=null,$=null,z=null,J=0,q=0,A=0,M=null,k=0,j=!0,ft=null,mt=new P(st.x,3,st.z),Rt={x:0,y:0},gt=(D,ot,Et)=>{let It=qt(D,ot);return It-Et<.62&&It>-.38&&he(D,ot)<48};function _t(D,ot,Et,It){let Zt=D.x+ot,Jt=D.z+Et;for(let rt of w){let St=Zt-rt[0],Vt=Jt-rt[1],be=he(St,Vt),Se=rt[2]+It;be<Se&&be>.001&&(Zt=rt[0]+St/be*Se,Jt=rt[1]+Vt/be*Se)}let ae=qt(D.x,D.z),ye=(rt,St)=>rt>Bt.zwemmen[0]-.6&&rt<Bt.zwemmen[0]+6.6&&Math.abs(St-Bt.zwemmen[1])<1,Me=(rt,St)=>ye(rt,St)||gt(rt,St,ye(D.x,D.z)?.4:ae);return Me(Zt,Jt)?(D.x=Zt,D.z=Jt,!0):Me(Zt,D.z)?(D.x=Zt,!0):Me(D.x,Jt)?(D.z=Jt,!0):!1}let zt=(D,ot)=>D>Bt.zwemmen[0]-.5&&D<Bt.zwemmen[0]+6.8&&Math.abs(ot-Bt.zwemmen[1])<1.05?Math.max(.36,qt(D,ot)):qt(D,ot),le=(D,ot,Et)=>{let It=(ot-D)%Ge;return It>$t&&(It-=Ge),It<-$t&&(It+=Ge),D+It*Et},U=124,pt=.8,wt=D=>(D-U/2)*pt,Gt=D=>De(Math.round(D/pt+U/2),0,U-1),Kt=new Float32Array(U*U*4).fill(NaN),Yt=new Int8Array(U*U),ve=new Float32Array(U*U),Ct=(D,ot)=>{let Et=ot*U*2+D,It=Kt[Et];return It!==It&&(It=Kt[Et]=zt((D/2-U/2)*pt,(ot/2-U/2)*pt)),It},Ee=(D,ot)=>{if(D<0||ot<0||D>=U||ot>=U)return!1;let Et=ot*U+D;if(!Yt[Et]){let It=wt(D),Zt=wt(ot);Yt[Et]=he(It,Zt)<47&&Ct(D*2,ot*2)>-.3&&!w.some(Jt=>he(It-Jt[0],Zt-Jt[1])<Jt[2]+.42)?1:-1,ve[Et]=1+De(Jr(It,Zt),0,4)*.22}return Yt[Et]>0},fe=(D,ot,Et,It)=>{let Zt=Ct(D*2,ot*2),Jt=Ct(D*2+Et,ot*2+It),ae=Ct((D+Et)*2,(ot+It)*2);return Jt-Zt<.5&&ae-Jt<.5&&Jt>-.34},ee=(D,ot,Et,It)=>{let Zt=he(Et-D,It-ot),Jt=Math.ceil(Zt/.35),ae=zt(D,ot);for(let ye=1;ye<=Jt;ye++){let Me=Pe(D,Et,ye/Jt),rt=Pe(ot,It,ye/Jt),St=zt(Me,rt);if(St-ae>.3||St<-.3||w.some(Vt=>he(Me-Vt[0],rt-Vt[1])<Vt[2]+.4))return!1;ae=St}return!0},Fe=(D,ot)=>{let Et=Gt(D),It=Gt(ot);for(let Zt=0;Zt<9;Zt++){let Jt=null,ae=1e9;for(let ye=-Zt;ye<=Zt;ye++)for(let Me=-Zt;Me<=Zt;Me++)if(Math.max(Math.abs(ye),Math.abs(Me))===Zt&&Ee(Et+ye,It+Me)){let rt=he(wt(Et+ye)-D,wt(It+Me)-ot);rt<ae&&(ae=rt,Jt=[Et+ye,It+Me])}if(Jt)return Jt}return[Et,It]};function rn(D,ot,Et,It){let Zt=Fe(D,ot),Jt=Fe(Et,It),ae=Zt[1]*U+Zt[0],ye=Jt[1]*U+Jt[0],Me=new Float32Array(U*U).fill(1e9),rt=new Int32Array(U*U).fill(-1),St=new Uint8Array(U*U),Vt=[[0,ae]],be=ae,Se=1e9;Me[ae]=0;let tn=K=>{let Z=Vt.push(K)-1;for(;Z;){let Q=Z-1>>1;if(Vt[Q][0]<=K[0])break;Vt[Z]=Vt[Q],Z=Q}Vt[Z]=K},un=()=>{let K=Vt[0],Z=Vt.pop();if(Vt.length){let Q=0;for(;;){let Ht=Q*2+1;if(Ht>=Vt.length||(Ht+1<Vt.length&&Vt[Ht+1][0]<Vt[Ht][0]&&Ht++,Vt[Ht][0]>=Z[0]))break;Vt[Q]=Vt[Ht],Q=Ht}Vt[Q]=Z}return K};for(;Vt.length;){let K=un()[1];if(St[K])continue;St[K]=1;let Z=K%U,Q=(K-Z)/U,Ht=he(Z-Jt[0],Q-Jt[1]);if(Ht<Se&&(Se=Ht,be=K),K===ye)break;for(let ce=-1;ce<2;ce++)for(let Wt=-1;Wt<2;Wt++){if(!ce&&!Wt||!Ee(Z+ce,Q+Wt)||ce&&Wt&&!(Ee(Z+ce,Q)&&Ee(Z,Q+Wt))||!fe(Z,Q,ce,Wt))continue;let ne=(Q+Wt)*U+Z+ce,ge=Me[K]+(ce&&Wt?1.414:1)*ve[ne];ge<Me[ne]-1e-4&&(Me[ne]=ge,rt[ne]=K,tn([ge+he(Z+ce-Jt[0],Q+Wt-Jt[1]),ne]))}}let Je=[];for(let K=be;K>=0&&K!==ae;K=rt[K]){let Z=K%U;Je.unshift([wt(Z),wt((K-Z)/U)])}be===ye&&Je.push([Et,It]);let Rn=[],Mi=D,T=ot,H=0;for(;H<Je.length;){let K=H;for(let Z=Math.min(Je.length-1,H+7);Z>H;Z--)if(ee(Mi,T,Je[Z][0],Je[Z][1])){K=Z;break}Rn.push(Je[K]),Mi=Je[K][0],T=Je[K][1],H=K+1}return Rn.length?Rn:[[Et,It]]}let dn=null,Ue={PLEK:Bt,A:st,D:Xt,Nn:jt,Ki:I,plekken:v,vrienden:kt,dingen:N,H:qt,meerAf:Is,T:Rs,sc:a,cam:o,ren:r,S:u,maat(D,ot,Et){r.setPixelRatio(Et),r.setSize(D,ot,!1),o.aspect=D/ot,o.fov=D<ot?52:40,o.updateProjectionMatrix(),Qt.uniforms.uS.value=ot*Et*.9,Ue.smal=D<ot},stuur(D,ot){Rt.x=D,Rt.y=ot,he(D,ot)>.15&&($=null,z=null)},mag(D){j=D,D||(Rt.x=Rt.y=0)},ga(D,ot){$=he(D-st.x,ot-st.z)<5&&ee(st.x,st.z,D,ot)?[[D,ot]]:rn(st.x,st.z,D,ot),st.opnieuw=0,z=[D,ot],se(D,qt(D,ot)+.1,ot,"#fff6c0",7,1.6,1.2,.1,.5)},staStil(){$=null},zoek:rn,gaNaar(D){let ot=Bt[D];ot&&Ue.ga(ot[0],ot[1])},teleport(D,ot,Et){st.x=D,st.z=ot,st.ri=Et??st.ri,st.y=zt(D,ot),jt.x=D+1.3,jt.z=ot+.8,q=st.ri+$t,$=null,mt.set(D,st.y+1.5,ot)},wijs(D){if(xt=D,lt.length=0,D){let ot=typeof D=="string"?Bt[D]:D;Ue.spoorR=null,Ue.doel=ot}else Ue.doel=null},spring(){st.lucht||(st.vy=7.2,st.lucht=1)},doe(D,ot){st.doe=D,st.doeT=ot||1.5},draak(D,ot){Xt.doe=D,Xt.t=0,Xt.duur=ot||1.6},draakEr(D,ot){Xt.er=D?1:0,Xt.volg=ot?1:0,ue.wortel.visible=!!D,Mt.visible=!D},stof:se,schud(D){k=D},film(D){M=D},nacht(D){Ze.nacht.value=D?1:0,Ze.mist.value.set(D?"#39407e":xf[t.seizoen].mist),c.intensity=D?1.1:2.7,c.color.set(D?"#b4bcff":"#ffe7bd"),l.intensity=(e?1.9:1.45)*(D?.7:1)},raak(D,ot){let Et=new $s;Et.setFromCamera(new Tt(D,ot),o);let It=Et.ray,Zt=new P;for(let Jt=1;Jt<70;Jt+=.25)if(Zt.copy(It.origin).addScaledVector(It.direction,Jt),Zt.y<Math.max(qt(Zt.x,Zt.z),-.4))return[Zt.x,Zt.z];return null},plekBij(D,ot,Et){let It=null,Zt=Et||3.6;for(let Jt in Bt){if(Jt==="plein"||Jt==="toren"||Jt==="meer"||Jt==="dorp")continue;let ae=he(Bt[Jt][0]-D,Bt[Jt][1]-ot)-(Jt==="fort"?1.4:0);ae<Zt&&(Zt=ae,It=Jt)}return It},scherm(D,ot,Et){let It=new P(D,ot,Et).project(o);return It.z>1?null:[It.x,It.y]},afst(D){let ot=Bt[D];return he(ot[0]-st.x,ot[1]-st.z)},yaw:()=>q,maakDing(D,ot,Et,It,Zt){let Jt=new Ye;D(Jt);let ae=m(Jt.klaar(),f,p,ct);ae.position.set(ot,Et,It),ae.scale.setScalar(.001);let ye={g:ae,s:Zt||1,t:0,x:ot,y:Et,z:It};return N.push(ye),ye},wegDing(D){ct.remove(D.g);let ot=N.indexOf(D);ot>=0&&N.splice(ot,1),D.g.traverse(Et=>{Et.geometry&&Et.geometry.dispose()}),D.tex&&D.tex.dispose()},letterbord:at,Bak:Ye,vorm:{bol:Pt,blok:ht,keg:Be,cil:Lt,ring:cn,klei:we,plat:yi,buis:hi,caps:fs},plaatDing(D,ot,Et,It,Zt){let Jt=document.createElement("canvas"),ae=e?128:256;Jt.width=Jt.height=ae;let ye=D.naturalWidth||D.width,Me=D.naturalHeight||D.height,rt=Math.min(ae/ye,ae/Me)*.98;Jt.getContext("2d").drawImage(D,(ae-ye*rt)/2,(ae-Me*rt)/2,ye*rt,Me*rt);let St=new xi(Jt);St.colorSpace=hn,e&&(St.generateMipmaps=!1,St.minFilter=We);let Vt=new nn,be=new Ie(new yn(1.9,1.9),new Nn({map:St,alphaTest:.5,side:An,fog:!1}));be.position.y=.95,n&&(be.castShadow=!0),Vt.add(be),ct.add(Vt),Vt.position.set(ot,Et,It),Vt.scale.setScalar(.001);let Se={g:Vt,s:Zt||1,t:0,x:ot,y:Et,z:It,plaat:1,tex:St};return Se.stap=(tn,un,Je)=>{Vt.rotation.y=Math.atan2(o.position.x-Vt.position.x,o.position.z-Vt.position.z),be.rotation.z=.05*et(Je*1.7+ot)},N.push(Se),Se},hoek(D,ot,Et){let It=(Et==null?[]:[Et]).concat([.9,-.9,.4,-.4,1.5,-1.5,0,2.2,-2.2].map(ae=>Math.atan2(D[0]-Bt.tover[0],D[1]-Bt.tover[1])+ae)),Zt=It[0],Jt=-9;for(let ae of It){let ye=9;for(let Me=.3;Me<=1.01;Me+=.1){let rt=D[0]+et(ae)*ot*Me,St=D[1]+Dt(ae)*ot*Me;for(let Vt of w)ye=Math.min(ye,he(rt-Vt[0],St-Vt[1])-Vt[2]);qt(rt,St)>qt(D[0],D[1])+2&&(ye=-1)}ye=Math.min(ye,2.4)+(ae===It[0]?.3:0),ye>Jt+.15&&(Jt=ye,Zt=ae)}return Zt},U:Ze,weer(D){Ue.neer=D},edel(D){if(Ue.edelN===D)return;Ue.edelN=D,dn&&(a.remove(dn),dn.traverse(It=>{It.geometry&&It.geometry.dispose()}));let ot=new Ye,Et=["#ffb84a","#6ac4ff","#4fdc96","#ff6a3e","#c07aff","#ffdc3e"];for(let It=0;It<6;It++){let Zt=-$t/2+(It-2.5)*.5,Jt=Dt(Zt)*3.1,ae=-et(Zt)*2.1,ye=It<D,Me=ye?Et[It]:"#5c6478",rt=ye?.85:0;ot.z(Be(.42,.6,6),Me,Jt,ae+.3,0,{gloei:rt}),ot.z(Be(.42,.8,6),Me,Jt,ae-.4,0,{rx:$t,gloei:rt*.7})}dn=m(ot.klaar(),f,p,a),Ue.edelY=qt(Bt.slang[0],Bt.slang[1])+4.6,dn.position.set(Bt.slang[0]-4.4,Ue.edelY,Bt.slang[1]-4.2)},kiam(D){D&&!I.aan&&(I.x=st.x-1.6,I.z=st.z+1.2),I.aan=D?1:0,G.wortel.visible=!!D},kiamDoe(D,ot){I.doe=D,I.t=ot||1.4},hoed(D,ot){if(E&&(re.hoofd.remove(E),E=null),D){let Et=new Ye;D(Et),E=m(Et.klaar(),d,x,re.hoofd),E.position.y=.56,E.scale.setScalar(ot||1)}},groot(D){V=D},route:rn,ruimte(D,ot){if(!gt(D,ot,qt(D,ot))||qt(D,ot)<-.1||Is(D,ot)<.6)return-1;let Et=9;for(let It of w)Et=Math.min(Et,he(D-It[0],ot-It[1])-It[2]*1.25-.3);return Math.abs(qt(D,ot)-qt(5,31))>1.8?Math.min(Et,.2):Et},plat(D,ot,Et){return Ue.ruimte(D,ot)>Et},vrij(D,ot,Et){let It=qt(D,ot);return gt(D,ot,It)&&It>-.1&&Is(D,ot)>.6&&Math.abs(It-st.y)<1.6&&w.every(Zt=>he(D-Zt[0],ot-Zt[1])>Zt[2]+(Et||.6))},loop(D,ot,Et,It){D.naar=[ot,Et],D.sn=It||5.6},loopWeg(D){D.naar=[D.x0,D.z0],D.sn=5},arena(){return Ue._ar||(Ue._ar=window.LS.Drie.maakArena(r,e))},wacht(){return Ue._wa||(Ue._wa=window.LS.Drie.maakWacht(r,e))},stap(D){J+=D,Ze.tijd.value=J,dn&&(dn.position.y=Ue.edelY+et(J*1.3)*.14,dn.rotation.y=Math.atan2(o.position.x-dn.position.x,o.position.z-dn.position.z)*.8+et(J*.6)*.1);let ot=0,Et=0,It=0;if(st.doeT>0?st.doeT-=D:st.doe&&(st.doe=null),j&&!M){let rt=he(Rt.x,Rt.y);if(rt>.12){let St=Math.atan2(Rt.x,Rt.y)+q;ot=et(St),Et=Dt(St),It=De((rt-.12)/.6,.25,1)}else if($){let St=$[0],Vt=St[0]-st.x,be=St[1]-st.z,Se=he(Vt,be);Se<($.length>1?.8:.28)?($.shift(),$.length||($=null,Ue.opAan&&Ue.opAan())):(ot=Vt/Se,Et=be/Se,It=$.length>1||Se>1.6?1:.6)}}if(st.v=Pe(st.v,It,Math.min(1,D*(It>st.v?9:13))),It){let rt=Math.atan2(ot,Et);st.ri=le(st.ri,rt,Math.min(1,D*13));let St=6.6*st.v*D,Vt=st.x,be=st.z;_t(st,ot*St,Et*St,.38),he(st.x-Vt,st.z-be)<St*.15?(st.vast=(st.vast||0)+D,st.vast>.45&&(st.vast=0,$&&z&&!st.opnieuw?(st.opnieuw=1,$=rn(st.x,st.z,z[0],z[1])):$=null)):st.vast=0}let Zt=zt(st.x,st.z);st.lucht?(st.vy-=21*D,st.y+=st.vy*D,st.y<=Zt&&st.vy<0&&(st.y=Zt,st.lucht=0,se(st.x,Zt+.1,st.z,"#e8d0a0",6,2,.8,.16,.4),Ue.opLand&&Ue.opLand())):st.y=Pe(st.y,Zt,Math.min(1,D*16)),re.wortel.position.set(st.x,st.y,st.z),re.wortel.rotation.y=st.ri,Kr(re,D,J,st.v,st.lucht?"spring":st.doe);let Jt=Math.floor(re.fase/$t);Jt!==re.st&&st.v>.5&&!st.lucht&&(re.st=Jt,se(st.x,st.y+.06,st.z,u.S.sneeuw?"#ffffff":"#dcc08a",2,.8,.7,.12,.38),Ue.opStap&&Ue.opStap());{let rt,St,Vt=Ue.doel;if(Vt&&he(Vt[0]-st.x,Vt[1]-st.z)>4.5){(!Ue.spoorR||he(st.x-Ue.spoorR.x,st.z-Ue.spoorR.z)>2.5)&&(Ue.spoorR={x:st.x,z:st.z,r:rn(st.x,st.z,Vt[0],Vt[1])});let Je=Ue.spoorR.r,Rn=4.2,Mi=st.x,T=st.z;rt=Vt[0],St=Vt[1];for(let H of Je){let K=he(H[0]-Mi,H[1]-T);if(K>=Rn){rt=Pe(Mi,H[0],Rn/K),St=Pe(T,H[1],Rn/K);break}Rn-=K,Mi=H[0],T=H[1]}}else rt=st.x-et(st.ri)*1.3+Dt(st.ri)*1.1,St=st.z-Dt(st.ri)*1.3-et(st.ri)*1.1;let be=rt-jt.x,Se=St-jt.z,tn=he(be,Se);tn>22&&(jt.x=rt,jt.z=St);let un=tn>.5?De(tn/2.2,.3,1.35):0;if(jt.v=Pe(jt.v,un,Math.min(1,D*7)),un){jt.ri=le(jt.ri,Math.atan2(be,Se),Math.min(1,D*10));let Je=Math.min(7.4*jt.v*D,tn);jt.x+=be/tn*Je,jt.z+=Se/tn*Je}else Vt&&(jt.ri=le(jt.ri,Math.atan2(st.x-jt.x,st.z-jt.z),Math.min(1,D*5)));Ot.wortel.position.set(jt.x,zt(jt.x,jt.z),jt.z),Ot.wortel.rotation.y=jt.ri,jg(Ot,D,J,De(jt.v,0,1)),Vt&&jt.v>.4&&bt()<D*16&&se(jt.x,zt(jt.x,jt.z)+.5,jt.z,["#ffe27a","#fff6c0","#ffc233"],1,.3,.6,.11,.9,.6)}if(Xt.er){if(Xt.t+=D,Xt.t>Xt.duur&&Xt.doe!=="sta"&&(Xt.doe="sta",Xt.t=0),Xt.volg&&Xt.doe==="sta"||Xt.doe==="loop"){let rt=st.x-et(st.ri)*2.2-Dt(st.ri)*1.5,St=st.z-Dt(st.ri)*2.2+et(st.ri)*1.5,Vt=rt-Xt.x,be=St-Xt.z,Se=he(Vt,be);if(Se>1){Xt.ri=le(Xt.ri,Math.atan2(Vt,be),D*7);let tn=Math.min(Se,De(Se,2,7)*D*1);Xt.x+=Vt/Se*tn,Xt.z+=be/Se*tn,Se>26&&(Xt.x=rt,Xt.z=St),Xt.doe="loop"}else Xt.doe="sta"}ue.wortel.position.set(Xt.x,zt(Xt.x,Xt.z),Xt.z),ue.wortel.rotation.y=Xt.ri,$g(ue,J,Xt.doe,De(Xt.t/Xt.duur,0,1)),Xt.doe==="vuur"&&Xt.t>.35&&bt()<D*60&&se(Xt.x+et(Xt.ri)*1.5,qt(Xt.x,Xt.z)+1.35,Xt.z+Dt(Xt.ri)*1.5,["#ff5a1a","#ffb02e","#fff0a0"],3,1.2,.8,.3,.5,-1)}else Mt.rotation.z=Math.abs(et(J*1.1))>.97?.12*et(J*40):0;if(V!==F&&(F=Math.abs(F-V)<.01?V:Pe(F,V,Math.min(1,D*4)),re.wortel.scale.setScalar(.98*F)),I.aan){I.t>0?I.t-=D:I.doe=null;let rt=st.x-et(st.ri)*1.5-Dt(st.ri)*1.3,St=st.z-Dt(st.ri)*1.5+et(st.ri)*1.3,Vt=rt-I.x,be=St-I.z,Se=he(Vt,be);Se>20&&(I.x=rt,I.z=St);let tn=Se>.7?De(Se/2.4,.35,1.3):0;if(I.v=Pe(I.v,tn,Math.min(1,D*7)),tn){I.ri=le(I.ri,Math.atan2(Vt,be),Math.min(1,D*9));let un=Math.min(6.9*I.v*D,Se);I.x+=Vt/Se*un,I.z+=be/Se*un}G.wortel.position.set(I.x,zt(I.x,I.z),I.z),G.wortel.rotation.y=I.ri,Kr(G,D*1.25,J+2,De(I.v,0,1),I.doe)}kt.forEach(rt=>{if(rt.naar){let Vt=rt.naar[0]-rt.x,be=rt.naar[1]-rt.z,Se=he(Vt,be);if(Se>.25){let tn=Math.min(Se,rt.sn*D);rt.x+=Vt/Se*tn,rt.z+=be/Se*tn,rt.b.wortel.visible=!0,rt.b.wortel.position.set(rt.x,zt(rt.x,rt.z),rt.z),rt.b.wortel.rotation.y=le(rt.b.wortel.rotation.y,Math.atan2(Vt,be),Math.min(1,D*10)),Kr(rt.b,D,J+rt.i,1,null);return}rt.b.wortel.position.set(rt.x,zt(rt.x,rt.z),rt.z),rt.naar[0]===rt.x0&&rt.naar[1]===rt.z0&&(rt.naar=null)}let St=he(rt.x-st.x,rt.z-st.z);if(St>40){rt.b.wortel.visible=!1;return}rt.b.wortel.visible=!0,rt.b.wortel.rotation.y=le(rt.b.wortel.rotation.y,St<9?Math.atan2(st.x-rt.x,st.z-rt.z):rt.ry,Math.min(1,D*4)),Kr(rt.b,D,J+rt.i,0,rt.juich>J?"juich":St<9&&St>3.4?"zwaai":null)});for(let rt in v){let St=v[rt],Vt=he(St.x-st.x,St.z-st.z);Vt<(rt==="fort"?99:17)&&!St.aan&&(St.aan=1,Ue.opOntdek&&rt!=="fort"&&Ue.opOntdek(rt)),Vt>34&&(St.aan=0);let Se=rt==="fort"||rt==="dorp"||rt==="waterval"||rt==="toren"?1:St.aan,tn=St.u;St.u=Se?Math.min(1,St.u+D*1.25):Math.max(0,St.u-D*.6);let un=St.u,Je=un>=1?1:1+2.2*Math.pow(un-1,3)+1.2*Math.pow(un-1,2);if(St.g&&tn!==un||St.ver!==1){let Mi=Pe(.34,1,Je),T=qt(St.x,St.z);if(St.g.scale.set(1,Mi,1),St.g.position.y=T*(1-Mi)-(1-Je)*.8,St.ver=1,un>0&&un<1&&bt()<D*40){let H=bt()*Ge,K=2+bt()*2;se(St.x+Dt(H)*K,T+.2,St.z+et(H)*K,"#d8c0a0",1,.8,1.4,.3,.7)}}}g.forEach((rt,St)=>{X[St]=rt.plek.u>.7?Math.min(1,(rt.plek.u-.7)/.3):0}),W.needsUpdate=!0;for(let rt=N.length-1;rt>=0;rt--){let St=N[rt];St.t+=D;let Vt=De(St.t/.7,0,1),be=1+2.7*Math.pow(Vt-1,3)+1.7*Math.pow(Vt-1,2);St.g.scale.setScalar(Math.max(.001,be*St.s)),St.stap&&St.stap(St,D,J)}if(Ue.doel&&!M){let rt=Ue.doel;At.visible=he(rt[0]-st.x,rt[1]-st.z)>2.2,At.position.set(rt[0],qt(rt[0],rt[1])+3.1+.22*et(J*4),rt[1]),At.rotation.y=J*1.6}else At.visible=!1;if(Ue.neer&&bt()<D*(e?25:60)){let rt=st.x+(bt()-.5)*20,St=st.z+(bt()-.75)*20;se(rt,st.y+9,St,Ue.neer==="sneeuw"?"#ffffff":Ue.neer==="blad"?["#e0802a","#c9502a","#e8b03a"]:Ue.neer==="bloesem"?["#ffb8d0","#ffe0ea"]:"#8fd0ff",1,.8,Ue.neer==="regen"?-11:-1.2,Ue.neer==="regen"?.07:.15,Ue.neer==="regen"?1:5,0)}for(let rt=0;rt<dt;rt++){let St=Ut[rt];St.l>0?(St.l-=D,St.vy-=St.zw*D,St.x+=St.vx*D,St.y+=St.vy*D,St.z+=St.vz*D,vt[rt*3]=St.x,vt[rt*3+1]=St.y,vt[rt*3+2]=St.z,ut[rt*4]=St.r,ut[rt*4+1]=St.gg,ut[rt*4+2]=St.b,ut[rt*4+3]=De(St.l/St.m*2.2,0,1),yt[rt]=St.g):yt[rt]=0}if(["position","kl","gr"].forEach(rt=>{it.attributes[rt].needsUpdate=!0}),M){M.t=(M.t||0)+D;let rt=M,St=rt.plek,Vt=rt.hoek==null?0:rt.hoek,be=Ii(0,1,rt.t/(rt.in||.9)),Se=St[0]+et(Vt)*rt.af,tn=St[1]+Dt(Vt)*rt.af,un=Math.max(qt(St[0],St[1])+rt.hg,qt(Se,tn)+.9);rt.van||(rt.van=o.position.clone(),rt.vk=mt.clone()),o.position.lerpVectors(rt.van,new P(Se,un,tn),be),mt.lerpVectors(rt.vk,new P(St[0],qt(St[0],St[1])+(rt.kh||1.2),St[1]),be),o.lookAt(mt)}else{if(It>.2){let Je=(st.ri+$t-q)%Ge;Je>$t&&(Je-=Ge),Je<-$t&&(Je+=Ge);let Rn=Math.abs(Je)>2.35;q+=(Rn?0:De(Je,-1.3,1.3))*D*($?1.5:1.05)*st.v}let rt=Ue.smal?8.6:9.4,St=Ue.smal?5:4.6;mt.x=Pe(mt.x,st.x,Math.min(1,D*9)),mt.z=Pe(mt.z,st.z,Math.min(1,D*9)),mt.y=Pe(mt.y,st.y+1.5,Math.min(1,D*5));let Vt=rt,be,Se;for(let Je=0;Je<6&&(be=mt.x+et(q)*Vt,Se=mt.z+Dt(q)*Vt,!(qt(be,Se)+.8<mt.y+St*Vt/rt&&!w.some(Rn=>Rn[2]>1.25&&Rn[3]!==0&&he(be-Rn[0],Se-Rn[1])<Rn[2]+.25)));Je++)Vt*=.84;let tn=Math.max(mt.y+St*Vt/rt-.2,qt(be,Se)+1),un=Math.min(1,D*8);o.position.set(Pe(o.position.x,be,un),Pe(o.position.y,tn,un),Pe(o.position.z,Se,un)),he(o.position.x-be,o.position.z-Se)>20&&o.position.set(be,tn,Se),o.lookAt(mt.x-et(q)*2.4,mt.y+(Ue.smal?.75:.3),mt.z-Dt(q)*2.4)}k>.001&&(o.position.x+=(bt()-.5)*k,o.position.y+=(bt()-.5)*k,k*=Math.pow(.02,D));let ae=mt.x-et(q)*3,ye=mt.z-Dt(q)*3,Me=34/2048*8;c.target.position.set(Math.round(ae/Me)*Me,st.y,Math.round(ye/Me)*Me),c.position.copy(c.target.position).addScaledVector(h,38),c.target.updateMatrixWorld()},foto(D,ot,Et){let It=[re.wortel,Ot.wortel,G.wortel,At,...kt.map(ae=>ae.b.wortel)],Zt=It.map(ae=>ae.visible),Jt=o.fov;It.forEach(ae=>{ae.visible=!1}),o.fov=Et,o.updateProjectionMatrix(),o.position.set(...D),o.lookAt(...ot),o.updateMatrixWorld(),Ze.zicht.value.set(0,0,-.1),r.render(a,o),It.forEach((ae,ye)=>{ae.visible=Zt[ye]}),o.fov=Jt,o.updateProjectionMatrix()},tijd:()=>J,teken(){o.updateMatrixWorld(),Ze.zicht.value.set(st.x,st.y+1,st.z).applyMatrix4(o.matrixWorldInverse),M&&Ze.zicht.value.set(0,0,-.5),r.render(a,o)},weg(){r.dispose()}};return Ue.teleport(st.x,st.z,$t),Ue}var tx=[["#c9a86a","#b8935a","#7a5a3a","#8f7a5a","#6a5640","#ffe2b0","#ffb02e","#3a2a3a"],["#d6c79c","#c6b588","#5f8a5a","#5f8a6a","#3d6450","#fff6d8","#7cff9a","#16302e"],["#a9c4dc","#93b0cc","#4a6a9a","#6f93c0","#4a6a98","#e6f4ff","#6ad8ff","#16264a"],["#8a5a58","#744644","#3a1a24","#5a3038","#3a1c28","#ffd0a8","#ff6a2e","#2a0c16"],["#9a86c4","#8470b0","#4a3480","#6a52a4","#46327a","#f0e0ff","#c47aff","#1e1040"],["#e0bf5a","#cda645","#8a5a1e","#b8842e","#865a1c","#fff2c0","#ffe27a","#3a2410"]];function ex(s,t){let e=!t,n=Cs({stil:1}),i=Zr({stil:1,lijn:.0034}),r=new ln(36,1,.5,120),a=$t/2,o=1.02,l,c,h,u=null,f={hx:4.3,hz:6},p=null,d=[],x=0;l=new ki,h=new qi("#ffffff","#5a4a7a",t?1.9:1.5),c=new Yi("#ffffff",2.4),c.position.set(-7,16,6),l.add(h,c,c.target),e&&(c.castShadow=!0,c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:1,far:40}),c.shadow.normalBias=.06,c.shadow.bias=-8e-4,c.shadow.radius=2,c.shadow.intensity=.8);let m=(E,F)=>{let V=new nn,Y=new Ie(E,n);return Y.castShadow=Y.receiveShadow=e,V.add(Y,new Ie(E,i)),(F||l).add(V),V},g=E=>{E&&(E.parent&&E.parent.remove(E),E.traverse(F=>{F.geometry&&F.geometry.dispose(),F.material&&F.material.map&&(F.material.map.dispose(),F.material.dispose())}))},v=new Hs({map:S(),transparent:!0,depthWrite:!1});function S(){let E=document.createElement("canvas");E.width=E.height=128;let F=E.getContext("2d"),V=F.createRadialGradient(64,78,4,64,70,60);V.addColorStop(0,"rgba(255,190,80,.6)"),V.addColorStop(1,"rgba(255,120,30,0)"),F.fillStyle=V,F.fillRect(0,0,128,128),[["#ff5a14",1],["#ffae28",.7],["#fff3b0",.38]].forEach(at=>{F.fillStyle=at[0];let ct=at[1];F.beginPath(),F.moveTo(64,84-66*ct),F.bezierCurveTo(64+14*ct,84-34*ct,64+30*ct,84-22*ct,64+23*ct,84),F.bezierCurveTo(64+18*ct,84+19*ct,64-18*ct,84+19*ct,64-23*ct,84),F.bezierCurveTo(64-30*ct,84-22*ct,64-10*ct,84-30*ct,64,84-66*ct),F.fill()});let Y=new xi(E);return Y.colorSpace=hn,Y}function y(E,F,V,Y,at,ct){let N=[];for(let q=0;q<9;q++){let A=-at+.5+q*(2*at-.6)/8;N.push([-Y-.95,A],[Y+.95,A])}for(let q=0;q<4;q++)N.push([-Y+.55+q*(Y-2.1)/2.2,-at-.95],[Y-.55-q*(Y-2.1)/2.2,-at-.95]);N.forEach((q,A)=>{if(bt()<.3+V%2*.12)return;let M=q[0],k=q[1],j=.8+bt()*.5,ft=bt()*360;if(F===0)A%3?(E.z(Lt(.26*j,.17*j,.5*j,8),"#c8683a",M,1.62+.2,k,{v:.05,onder:"#8a3c22"}),E.z(cn(.21*j,.055,10,5),"#f0c060",M,1.62+.46*j,k,{rx:a})):(E.z(we(Lt(.17*j,.2*j,.95*j,7),.03),"#4f9a4a",M,1.62+.4*j,k),[-1,1].forEach(mt=>{E.z(Lt(.09*j,.1*j,.4*j,6),"#5aa852",M+mt*.28*j,1.62+.5*j,k)}),E.z(Pt(.1*j,1),"#ff7ac0",M,1.62+.92*j,k));else if(F===2){let mt=2+(bt()*3|0);for(let Rt=0;Rt<mt;Rt++)E.z(Be(.17*j,(.55+bt()*.7)*j,5),["#dff4ff","#a8e0ff","#7cc4f4"][Rt%3],M+(bt()-.5)*.5,1.62+.28*j,k+(bt()-.5)*.5,{gloei:Rt===1?.35:0,ry:ft});E.z(we(Pt(.34*j,1),.05),"#ffffff",M,1.62-.04,k,{s:[1.3,.45,1.2]})}else if(F===1)if(A%2){let mt=["#ff7a9a","#ffb24a","#e85ac8"][A%3];for(let Rt=0;Rt<4;Rt++)E.z(Lt(.055*j,.09*j,(.5+bt()*.5)*j,6),mt,M+(Rt-1.5)*.15*j,1.62+.28*j,k+(bt()-.5)*.2,{rz:(Rt-1.5)*-14*$t/180});E.z(Pt(.16*j,1),mt,M,1.62+.08,k)}else for(let mt=0;mt<3;mt++)E.z(ht(.1,(.7+bt()*.5)*j,.05,.02),["#2f9a6a","#4fc080","#1f7a58"][mt],M+(mt-1)*.17,1.62+.36*j,k,{rz:(bt()-.5)*.5});else if(F===3)E.z(Be(.3*j,.95*j,5),"#4a2430",M,1.62+.35*j,k,{ry:ft,onder:"#2a1018"}),A%2&&E.z(Be(.13*j,.42*j,5),"#ffb02e",M,1.62+.78*j,k,{gloei:1,ry:ft}),E.z(we(Pt(.24*j,1),.07),"#6a3440",M+.26,1.62,k+.2);else if(F===4){let mt=["#c47aff","#7ae0ff","#ff8ae0"][A%3];for(let Rt=0;Rt<3;Rt++)E.z(Lt(.02,.15*j,(.6+bt()*.6)*j,5),mt,M+(Rt-1)*.2,1.62+.32*j,k+(bt()-.5)*.25,{gloei:.55,rz:(Rt-1)*-.35,ry:ft})}else if(A%2)E.z(Lt(.3*j,.14*j,.42*j,8),"#ffcf3a",M,1.62+.2,k,{onder:"#b87a14"}),E.z(Pt(.2*j,1),["#ff5a6a","#4ac8ff","#6adf7a"][A%3],M,1.62+.46*j,k,{gloei:.3});else for(let mt=0;mt<5;mt++)E.z(Lt(.19,.19,.07,10),mt%2?"#ffd84a":"#f0b428",M+(bt()-.5)*.12,1.62-.1+mt*.08,k+(bt()-.5)*.12)});let lt=Math.min(Y,at)*.62,xt=ct[2],$=F===3?"#ff7a2e":F===4?"#c47aff":F===2?"#dff4ff":xt,z=F===3||F===4?.7:0,J={rx:a,lijn:0,gloei:z};if(E.z(cn(lt,.07,44,4),$,0,0,0,J),V===1)for(let q=0;q<8;q++){let A=q*$t/4;E.z(ht(.1,.05,lt*.5,.02),$,et(A)*lt*.62,0,Dt(A)*lt*.62,{ry:A,lijn:0,gloei:z})}if(V===2)for(let q=0;q<46;q++){let A=q*.36,M=lt*.1+lt*.8*q/46;E.z(Lt(.1,.1,.05,7),$,et(A)*M,0,Dt(A)*M,{lijn:0,gloei:z})}if(V===3&&(E.z(cn(lt*.7,.06,36,4),$,0,0,0,J),E.z(cn(lt*.4,.05,28,4),$,0,0,0,J)),V===4)for(let q=0;q<4;q++){let A=q*a+$t/4,M=lt*.5;E.z(ht(lt*1.38,.05,.1,.02),$,et(A)*M*1.38,0,Dt(A)*M*1.38,{ry:A,lijn:0,gloei:z})}if(V===5&&(E.z(Lt(lt*.5,lt*.5,.05,30),"#f0b428",0,-.01,0,{lijn:.4}),E.z(Lt(lt*.42,lt*.42,.05,30),"#2a1838",0,.01,0,{lijn:0}),[-1,1].forEach(q=>{E.z(Lt(lt*.1,lt*.1,.05,14),"#ffcf3a",q*lt*.17,.03,-lt*.06,{lijn:0,gloei:.6}),E.z(ht(.06,.05,lt*.14,.01),"#1a0f22",q*lt*.17,.06,-lt*.06,{lijn:0})}),E.z(cn(lt*.82,.05,44,4),$,0,0,0,J)),F===3)for(let q=0;q<9;q++){let A=(bt()-.5)*2*Y,M=(bt()-.5)*2*at,k=bt()*Ge;for(let j=0;j<4;j++){let ft=.4+bt()*.5;E.z(ht(.09,.04,ft,.01),"#ff8a2e",A+et(k)*ft/2,-.005,M+Dt(k)*ft/2,{ry:k,lijn:0,gloei:1}),A+=et(k)*ft,M+=Dt(k)*ft,k+=(bt()-.5)*1.8}}if(F===2)for(let q=0;q<12;q++)E.z(we(Pt(.3+bt()*.35,1),.05),"#ffffff",(bt()<.5?-1:1)*(Y+.25),0,(bt()-.5)*2*at,{s:[1,.5,1.5]})}function R(E,F,V,Y){g(u),g(p),d.forEach(xt=>l.remove(xt.s)),d=[];let at=tx[E%tx.length],ct=new Ye;f={hx:F,hz:V,stijl:E},l.background=new Nt(at[7]),Ze.inkt.value.set("#241536");for(let xt=-Math.ceil(F/1.1);xt<=Math.ceil(F/1.1);xt++)for(let $=-Math.ceil(V/1.1);$<=Math.ceil(V/1.1);$++){let z=xt*1.1,J=$*1.1;if(Math.abs(z)>F+1.2||Math.abs(J)>V+1.2)continue;let q=bt();ct.z(ht(1.07,.3,1.07,.05),(xt+$)%2?at[0]:at[1],z,-.17+(q>.93?-.03:0),J,{v:.05,lijn:.35}),q<.05&&ct.z(ht(.5,.04,.1,.01),at[2],z+.1,0,J,{ry:q*90,lijn:0})}y(ct,E%6,Y,F,V,at);let N=(xt,$,z,J)=>{let q=Math.round(z/1.05);for(let A=0;A<2;A++)for(let M=0;M<q;M++){let k=(M+.5)/q*z-z/2+0,j=.72;ct.z(ht(z/q*.97,j,.9+bt()*.1,.09),[at[3],at[4],at[3]][bt()*3|0],xt+k*Dt(J),.2+A*j,$-k*et(J),{ry:J,v:.05})}};N(0,V+.85,2*F+2.6,0),N(-F-.85,0,2*V+.9,a),N(F+.85,0,2*V+.9,a);let At=F-.55;N(-F-.2+At/2-.75,-V-.85,At+.9,0),N(F+.2-At/2+.75,-V-.85,At+.9,0),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(xt=>{let $=xt[0]*(F+.85),z=xt[1]*(V+.85);ct.z(Lt(.62,.74,2.2,8),at[3],$,.9,z,{v:.05,onder:at[4]}),ct.z(ht(1.35,.3,1.35,.07),at[4],$,2.05,z),d.push({x:$,y:2.75,z})}),[-1.35,1.35].forEach(xt=>{ct.z(ht(.7,2.5,1,.12),"#3f8a68",xt,1,-V-.85,{v:.04,onder:"#245a48"}),ct.z(Pt(.2,1),at[6],xt,1.75,-V-.32,{gloei:1})}),ct.z(we(Pt(.95,2),.05),"#4f9f78",0,2.5,-V-.9,{s:[1.9,.75,1],onder:"#245a48"}),[-.62,.62].forEach(xt=>{ct.z(Pt(.24,1),"#ffcf3a",xt,2.72,-V-.16,{gloei:1}),ct.z(ht(.07,.34,.08,.02),"#1a0f22",xt,2.72,-V+.07,{lijn:0}),ct.z(Be(.13,.5,5),"#fff6de",xt*.7,1.75,-V-.18,{rx:$t})});for(let xt=0;xt<14;xt++){let $=bt()*Ge,z=(bt()-.5)*2*V,J=bt()<.5?-1:1;ct.z(we(Pt(.22+bt()*.2,1),.05),at[4],J*(F+.22),.08,z,{v:.05})}u=m(ct.klaar());let lt=new Ye;for(let xt=-2;xt<=2;xt++)lt.z(ht(.34,1.9,.24,.05),"#6a4226",xt*.4,.85,0,{v:.05});[.35,1.4].forEach(xt=>lt.z(ht(2.1,.2,.34,.04),"#ffc233",0,xt,.02)),p=m(lt.klaar()),p.position.set(0,0,-V-.85),p.open=0,d.forEach(xt=>{xt.s=new Ar(v),xt.s.scale.set(1.5,1.5,1),xt.s.position.set(xt.x,xt.y,xt.z),l.add(xt.s)}),h.color.set(at[5]),c.color.set(at[5])}let w=52,_=10,b=new _e,L=new Float32Array(w*_*3),C=new Float32Array(w*_*3),O=new Float32Array(w*_*3),X=new Float32Array(w*_*3),W=[];for(let E=0;E<w-1;E++)for(let F=0;F<_;F++){let V=E*_+F,Y=E*_+(F+1)%_;W.push(V,Y,V+_,Y,Y+_,V+_)}b.setIndex(W),b.setAttribute("position",new Re(L,3)),b.setAttribute("normal",new Re(C,3)),b.setAttribute("sn",new Re(C,3)),b.setAttribute("color",new Re(O,3)),b.setAttribute("ex",new Re(X,3));for(let E=0;E<w*_;E++)X[E*3+2]=1;let tt=new Nt("#35b06a"),nt=new Nt("#1d7a58"),dt=new Nt("#ffb52e"),it=new Nt("#f4e6a0"),vt=new Nt,ut=new Ie(b,n),yt=new Ie(b,i);ut.castShadow=e,ut.frustumCulled=yt.frustumCulled=!1,l.add(ut,yt);let Ut=new nn;{let E=new Ye;E.z(we(Pt(.56,2),.01),"#35b06a",0,.46,.08,{s:[1.05,.78,1.2],onder:"#1d7a58",zacht:1}),E.z(ht(.7,.32,.5,.13,.8),"#35b06a",0,.36,.6,{onder:"#1d7a58"}),[-1,1].forEach(F=>{E.z(Pt(.21,2),"#ffe27a",F*.3,.78,.3),E.z(Pt(.135,1),"#1a0f22",F*.31,.86,.36,{lijn:0}),E.z(Pt(.05,1),"#ffffff",F*.26,.97,.38,{lijn:0}),E.z(ht(.34,.1,.15,.03),"#14603c",F*.34,.93,.13,{rz:-F*.35,ry:F*.3}),E.z(Pt(.04,1),"#14503c",F*.12,.46,.85,{lijn:0})}),E.z(Qt(),"#ffb52e",0,.87,-.08,{rx:-a+.25}),E.z(cn(.44,.12,18,6),"#d92a2a",0,.36,-.4,{rx:.2}),E.z(ht(.18,.1,.5,.03),"#d92a2a",.3,.4,-.72,{ry:-.5}),m(E.klaar(),Ut)}function Qt(){let E=new Ti;return E.moveTo(0,.34),E.lineTo(.2,0),E.lineTo(0,-.26),E.lineTo(-.2,0),new ws(E,{depth:.05,bevelEnabled:!1})}let xe=(()=>{let E=new Ye;return E.z(ht(.07,.04,.42,.01),"#e8344a",0,.32,1),[-1,1].forEach(F=>E.z(ht(.05,.04,.2,.01),"#e8344a",F*.06,.32,1.26,{ry:F*.5})),m(E.klaar(),Ut)})();l.add(Ut);let B={x:0,z:3,ri:$t,v:0,len:4.6,spoor:[],bult:[],schud:0,doel:null,vast:0},Ft=[],se=[],re=new _e,Ot=140,ue=new Float32Array(Ot*3),st=new Float32Array(Ot*3),jt=[];for(let E=0;E<Ot;E++)jt.push({l:0}),ue[E*3+1]=-99;re.setAttribute("position",new Re(ue,3)),re.setAttribute("color",new Re(st,3));let Xt=new Hi(re,new is({size:.24,vertexColors:!0,transparent:!0}));Xt.frustumCulled=!1,l.add(Xt);let Ne=0,Mt=(E,F,V,Y,at,ct)=>{for(let N=0;N<at;N++){let At=jt[Ne=(Ne+1)%Ot],lt=bt()*Ge,xt=ct*(.4+bt()*.7);vt.set(Array.isArray(Y)?Y[bt()*Y.length|0]:Y),Object.assign(At,{l:.45+bt()*.4,x:E,y:F,z:V,vx:Dt(lt)*xt,vz:et(lt)*xt,vy:2+bt()*3.4}),st[Ne*3]=vt.r,st[Ne*3+1]=vt.g,st[Ne*3+2]=vt.b}};function kt(){B.x=0,B.z=f.hz*.2,B.ri=$t,B.v=0,B.doel=null,B.bult=[],B.spoor=[];for(let E=0;E<160;E++)B.spoor.push([B.x+et(E*.09)*.25,B.z+E*.06])}function G(E){let F=E.breed||(E.beeld?1.9:E.tekst.length>1?Math.max(1.55,.62+E.tekst.length*.44):1.34),V=E.hoog||(E.beeld?1.9:1.34),Y=new nn,at=new Ye;at.z(ht(F,V,.42,.13),E.kleur,0,0,0),m(at.klaar(),Y);let ct=document.createElement("canvas"),N=t?96:170;ct.width=Math.round(F*N),ct.height=Math.round(V*N);let At=ct.getContext("2d");At.fillStyle=E.kleur,At.fillRect(0,0,ct.width,ct.height);let lt=.1*N,xt=.17*N,$=ct.width-2*lt,z=ct.height-2*lt;if(At.fillStyle="#fffaf0",At.beginPath(),At.moveTo(lt+xt,lt),At.arcTo(lt+$,lt,lt+$,lt+z,xt),At.arcTo(lt+$,lt+z,lt,lt+z,xt),At.arcTo(lt,lt+z,lt,lt,xt),At.arcTo(lt,lt,lt+$,lt,xt),At.fill(),E.beeld){let A=E.beeld.naturalWidth||E.beeld.width,M=E.beeld.naturalHeight||E.beeld.height,k=Math.min($*.96/A,z*.94/M);At.drawImage(E.beeld,ct.width/2-A*k/2,ct.height/2-M*k/2,A*k,M*k)}else{At.fillStyle="#2a1838",At.textAlign="center",At.textBaseline="alphabetic";let A=z*(E.tekst.length>2?.6:.82);do At.font="700 "+A+"px Andika, sans-serif",A-=2;while(At.measureText(E.tekst).width>$*.9);At.fillText(E.tekst,ct.width/2,ct.height/2+A*.3)}let J=new xi(ct);J.colorSpace=hn,t?(J.generateMipmaps=!1,J.minFilter=We):J.anisotropy=4;let q=new Ie(new yn(F*.93,V*.93),new Nn({map:J}));return q.position.z=.222,Y.add(q),Y.rotation.x=-o,Y.br=F,Y.ho=V,Y}let I={S:B,stenen:Ft,cam:r,bouw(E,F,V,Y){F?R(E,6.6,3.9,V||0):R(E,4.1,Y||5.5,V||0),B.volg=null,kt(),I.leeg()},begin:kt,leeg(){Ft.splice(0).forEach(E=>g(E.g))},vonk:Mt,A:()=>f,maat(E,F,V,Y){s.setPixelRatio(V),s.setSize(E,F,!1),r.aspect=E/F,r.updateProjectionMatrix();let at=[],ct=new P,N=new P;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(xt=>at.push([xt[0]*(f.hx+.75),xt[1]*(f.hz+.55)]));let At=0,lt=0;for(let xt=8;xt<60;xt+=.3){for(let $=0;$<8;$++){N.set(lt,0,At),r.position.set(lt,xt*et(o),At+xt*Dt(o)),r.lookAt(N),r.updateMatrixWorld();let z=9,J=-9,q=9,A=-9;at.forEach(mt=>{ct.set(mt[0],0,mt[1]).project(r),z=Math.min(z,ct.x),J=Math.max(J,ct.x),q=Math.min(q,ct.y),A=Math.max(A,ct.y)});let M=Y.x0+Y.x1-1,k=1-(Y.y0+Y.y1),j=(z+J)/2-M,ft=(q+A)/2-k;lt+=j*xt*.32*r.aspect,At-=ft*xt*.36,I.past=[J-z,A-q]}if(I.past[0]<=2*(Y.x1-Y.x0)&&I.past[1]<=2*(Y.y1-Y.y0))break}},steen(E){let F=G(E);if(l.add(F),E.drijf){let Y=bt()*Ge;E.dx=Dt(Y)*.5,E.dz=et(Y)*.34}let V=Object.assign({g:F,x:0,z:0,t:-(E.na||0),weg:0,wip:0,gloei:0},E);return F.position.set(V.x,.6,V.z),F.visible=!1,Ft.push(V),V},plek(E,F){let V=Math.max(.95,(F||0)*.46),Y=Math.max(1.25,(F||0)*.86),at=null,ct=-9,N=[];for(let At=0,lt=0;At<B.spoor.length&&lt<B.len;At++)At&&(lt+=he(B.spoor[At][0]-B.spoor[At-1][0],B.spoor[At][1]-B.spoor[At-1][1])),At%4===0&&N.push(B.spoor[At]);for(let At=0;At<220;At++){let lt=(bt()-.5)*2*(f.hx-E/2-.1),xt=(bt()-.5)*2*(f.hz-V)+.1,$=Math.min(he(lt-B.x,xt-B.z)-1.2,...Ft.filter(q=>!q.weg).map(q=>Math.max(Math.abs(q.x-lt)-(q.g.br+E)/2,Math.abs(q.z-xt)*1.1-Y)*1.6),3),z=he(lt-B.x-et(B.ri)*2,xt-B.z-Dt(B.ri)*2),J=Math.min($,z-.8,...N.map(q=>Math.max(Math.abs(lt-q[0])-E/2,Math.abs(xt-q[1])-.7)*1.2-.5));J>ct&&(ct=J,at=[lt,xt])}return at},grond(E,F){let V=new $s;V.setFromCamera(new Tt(E,F),r);let Y=V.ray,at=-(Y.origin.y-.4)/Y.direction.y;return[Y.origin.x+Y.direction.x*at,Y.origin.z+Y.direction.z*at]},scherm(E,F,V){let Y=new P(E,F,V).project(r);return[Y.x,Y.y]},deur(E){p.wil=E?1:0},door:!1,uit(){I.door=!0,B.doel=[0,-f.hz-3.4]},stap(E){if(x+=E,Ze.tijd.value+=E,d.forEach(($,z)=>{let J=1.5+.16*et(x*9+z*2)+.08*et(x*17+z);$.s.scale.set(J*.92,J*1.06,1)}),p&&(p.open=Pe(p.open,p.wil||0,Math.min(1,E*4)),p.position.y=-2.3*p.open),B.volg&&(B.volg.weg||Ft.indexOf(B.volg)<0?B.volg=null:B.doel&&(B.doel=[B.volg.x,B.volg.z])),!B.stil){let z=5.1*(B.doel?1:0);if(B.doel){let A=B.doel[0]-B.x,M=B.doel[1]-B.z,k=he(A,M);if(k<.3)B.ri+=0,z=0,B.vinger||(B.doel=null);else{let j=(Math.atan2(A,M)-B.ri)%Ge;j>$t&&(j-=Ge),j<-$t&&(j+=Ge);let ft=8.5*E;B.ri+=De(j,-ft,ft),z*=De(1.15-Math.abs(j)*.22,.55,1)*De(k/.9,.45,1)}}B.v=Pe(B.v,z,Math.min(1,E*9));let J=B.v*E;B.x+=et(B.ri)*J,B.z+=Dt(B.ri)*J,I.door||(B.x=De(B.x,-f.hx+.1,f.hx-.1),B.z=De(B.z,-f.hz+.15,f.hz-.1));let q=B.spoor[0];(!q||he(q[0]-B.x,q[1]-B.z)>.05)&&(B.spoor.unshift([B.x,B.z]),B.spoor.length>420&&(B.spoor.length=420))}B.schud>0&&(B.schud-=E),Ut.position.set(B.x+(B.schud>0?et(B.schud*40)*.1:0),.02+Math.abs(et(x*7))*.03*B.v,B.z),Ut.rotation.set(0,B.ri+(B.schud>0?et(B.schud*30)*.35:et(x*6)*.07*B.v/5),0);let F=x*.7%1;xe.scale.z=F<.16?1:.01,xe.visible=F<.16;let V=B.spoor,Y=0,at=0,ct=B.len/(w-1);B.bult=B.bult.filter($=>($.u+=E*7)<B.len+1);let N=B.x-et(B.ri)*.2,At=B.z-Dt(B.ri)*.2,lt=et(B.ri),xt=Dt(B.ri);for(let $=0;$<w;$++){let z=.2+$*ct,J=0,q=V[V.length-1][0],A=V[V.length-1][1],M=Y,k=at;for(;M<V.length-1;){let pt=he(V[M+1][0]-V[M][0],V[M+1][1]-V[M][1]);if(k+pt>=z){let wt=(z-k)/(pt||1);q=Pe(V[M][0],V[M+1][0],wt),A=Pe(V[M][1],V[M+1][1],wt);break}k+=pt,M++}Y=M,at=k,M>=V.length-1&&(q=N-lt*ct,A=At-xt*ct);let j=N-q,ft=At-A,mt=he(j,ft)||1;$&&(lt=j/mt,xt=ft/mt),N=q,At=A;let Rt=$/(w-1),gt=.42*Math.min(1,.82+Rt*3)*Math.pow(1-Rt,.42)+.015;B.bult.forEach(pt=>{let wt=Math.abs(z-pt.u);wt<.55&&(gt+=.2*(1-wt/.55))});let _t=et(x*7-$*.5)*.035*Math.min(1,B.v),zt=q+-xt*_t,le=A+lt*_t,U=Math.floor($/3.2)%4===3;for(let pt=0;pt<_;pt++){let wt=pt/_*Ge,Gt=Dt(wt),Kt=et(wt),Yt=($*_+pt)*3,ve=-xt*Gt,Ct=Kt,Ee=lt*Gt;L[Yt]=zt+ve*gt,L[Yt+1]=gt*.92+Ct*gt,L[Yt+2]=le+Ee*gt,C[Yt]=ve,C[Yt+1]=Ct,C[Yt+2]=Ee;let fe=Kt<-.3?it:U?dt:Kt<.25?nt:tt;O[Yt]=fe.r,O[Yt+1]=fe.g,O[Yt+2]=fe.b}}["position","normal","color","sn"].forEach($=>{b.attributes[$].needsUpdate=!0});for(let $=Ft.length-1;$>=0;$--){let z=Ft[$];if(z.t+=E,z.t<0)continue;z.g.visible=!0;let J=De(z.t/.4,0,1),A=1+2.7*Math.pow(J-1,3)+1.7*Math.pow(J-1,2),M=.6+.06*et(x*2.3+z.x*2);if(z.weg){z.weg+=E;let k=De(z.weg/.22,0,1);if(A=1-k*.95,z.g.position.x=Pe(z.x,B.x+et(B.ri)*.5,k),z.g.position.z=Pe(z.z,B.z+Dt(B.ri)*.5,k),k>=1){g(z.g),Ft.splice($,1);continue}}else{if(z.drijf&&!z.vx&&!z.vz&&J>=1){let k=f.hx-z.g.br/2-.15,j=f.hz-Math.max(.95,z.g.ho*.46);Math.abs(z.x)>k&&z.x*z.dx>0&&(z.dx*=-1),Math.abs(z.z)>j&&z.z*z.dz>0&&(z.dz*=-1),Ft.forEach(mt=>{if(mt===z||mt.weg||mt.t<0)return;let Rt=z.x-mt.x,gt=z.z-mt.z;Math.abs(Rt)<(z.g.br+mt.g.br)/2+.35&&Math.abs(gt)<Math.max(1.55,z.g.ho*.9)&&(Math.abs(Rt)/(z.g.br+mt.g.br)>Math.abs(gt)/3?Rt*z.dx<0&&(z.dx*=-1):gt*z.dz<0&&(z.dz*=-1))});let ft=he(z.x-B.x,z.z-B.z)<2?.25:1;z.x+=z.dx*E*ft,z.z+=z.dz*E*ft}z.vx&&(z.x=De(z.x+z.vx*E,-f.hx+z.g.br/2,f.hx-z.g.br/2),z.z=De(z.z+z.vz*E,-f.hz+.8,f.hz-.7),z.vx*=Math.pow(.01,E),z.vz*=Math.pow(.01,E),Math.abs(z.vx)+Math.abs(z.vz)<.1&&(z.vx=z.vz=0)),z.wip>0&&(z.wip-=E,M+=Math.abs(et(z.wip*12))*.3*z.wip),z.gloei&&(A*=1.08+.09*et(x*7),bt()<E*12&&Mt(z.x+(bt()-.5)*z.g.br,.9,z.z,["#ffe27a","#fff6c0"],1,.5)),z.g.position.set(z.x,M,z.z)}if(z.g.scale.setScalar(Math.max(.001,A)),z.g.rotation.z=z.wip>0?et(z.wip*26)*.16*z.wip:0,!z.weg&&J>=1&&!B.stil&&!I.door&&!(z.rust>x)){let k=Math.max(0,Math.abs(z.x-(B.x+et(B.ri)*.42))-z.g.br/2+.12),j=Math.max(0,Math.abs(z.z-(B.z+Dt(B.ri)*.42))-.42);if(he(k,j)<.36)if(I.opHap?I.opHap(z):!0)z.weg=.001,B.bult.push({u:0}),B.len=Math.min(9,B.len+.28),Mt(z.x,.9,z.z,[z.kleur,"#ffe27a","#ffffff"],16,2.4);else{z.wip=.7,z.rust=x+.9;let mt=Math.atan2(z.x-B.x,z.z-B.z);z.vx=et(mt)*4.2,z.vz=Dt(mt)*4.2,B.schud=.45,B.doel=null,B.v=0,B.x-=et(B.ri)*.3,B.z-=Dt(B.ri)*.3}}}for(let $=0;$<Ot;$++){let z=jt[$];z.l>0?(z.l-=E,z.vy-=12*E,z.x+=z.vx*E,z.y+=z.vy*E,z.z+=z.vz*E,z.y<.05&&(z.y=.05,z.vy*=-.4),ue[$*3]=z.x,ue[$*3+1]=z.y,ue[$*3+2]=z.z):ue[$*3+1]=-99}re.attributes.position.needsUpdate=!0,re.attributes.color.needsUpdate=!0},teken(){s.render(l,r)}};return I}var nx=[{gras:"#74b84a",gras2:"#4c8f3a",pad:"#e8cb92",rand:"#b08a52",rots:"#7a5a44",licht:"#fff2d0",lucht:"#2a5a7a",wolk:"#9ccbe0",k:["#8a5ae0","#5a34a8"]},{gras:"#5a9a7a",gras2:"#3a7058",pad:"#c9b08a",rand:"#8a7050",rots:"#4a4a52",licht:"#e8ffe8",lucht:"#16383a",wolk:"#4a8a84",k:["#e0588a","#a02e5c"]},{gras:"#e6f2fa",gras2:"#b4cfe2",pad:"#a9b8d2",rand:"#7488ac",rots:"#5f6f90",licht:"#f0f6ff",lucht:"#1c2f62",wolk:"#a8c4ea",k:["#3aa8d8","#1f6a9c"]},{gras:"#7a4650",gras2:"#54303c",pad:"#e0a868",rand:"#8a5030",rots:"#3c2028",licht:"#ffd8b8",lucht:"#34101c",wolk:"#8a3440",k:["#5ac85a","#2f8a3c"]}],ix={smal:[[-5.9,-3.9],[-3.2,-4.1],[1.6,-3.9],[3.9,-2.6],[2.6,-1.1],[-1.8,-.7],[-3.9,.5],[-2.9,2.1],[.6,2.5],[3.5,3.3],[3.7,5.4]],breed:[[-10.6,-2.4],[-7.6,-2.7],[-5.6,-1],[-4.9,1.6],[-2.6,2.6],[-.5,1.2],[.4,-1.6],[2.6,-2.7],[4.9,-1.4],[5.6,1.2],[7.6,2.2],[10.2,2]]},sx={smal:[[-.6,-2.4],[1,.9],[-4.6,-1.9]],breed:[[-3.2,-1.2],[2.5,.2],[7.4,-1.1]]},rx=["#5ac8ff","#ff8ac8","#e8fff4","#ffdc4a"];function ax(s,t){let e=!t,n=Cs({stil:1}),i=Zr({stil:1,lijn:.0036}),r=new ln(34,1,.5,140),a=.92,o=null,l={hx:5.6,hz:5},c=[],h=1,u=0,f=null,p=[],d=nx[0],x=[0,0],m=new ki,g=new qi("#ffffff","#5a4a7a",t?1.9:1.5),v=new Yi("#ffffff",2.5);v.position.set(-8,17,7),m.add(g,v,v.target),e&&(v.castShadow=!0,v.shadow.mapSize.set(1024,1024),Object.assign(v.shadow.camera,{left:-14,right:14,top:13,bottom:-13,near:1,far:44}),v.shadow.normalBias=.06,v.shadow.bias=-8e-4,v.shadow.radius=2,v.shadow.intensity=.75);let S=(G,I)=>{let E=new nn;if(!G)return E;let F=new Ie(G,n);return F.castShadow=F.receiveShadow=e,E.add(F,new Ie(G,i)),(I||m).add(E),E},y=G=>{G&&(G.parent&&G.parent.remove(G),G.traverse(I=>{I.geometry&&I.geometry.dispose(),I.material&&I.material.map&&(I.material.map.dispose(),I.material.dispose())}))},R=po(n,i,e);m.add(R.wortel),R.wortel.scale.setScalar(.92);function w(G){let I=new Wi(G.map(V=>new P(V[0],0,V[1])),!1,"centripetal"),E=220;c=[],h=0;let F=null;for(let V=0;V<=E;V++){let Y=I.getPoint(V/E);F&&(h+=he(Y.x-F.x,Y.z-F.z)),c.push([Y.x,Y.z,h]),F=Y}}function _(G){if(G<=0){let Y=c[0],at=c[4],ct=he(at[0]-Y[0],at[1]-Y[1]);return[Y[0]+(at[0]-Y[0])/ct*G,Y[1]+(at[1]-Y[1])/ct*G,Math.atan2(at[0]-Y[0],at[1]-Y[1])]}let I=Math.min(c.length-2,Math.floor(G/h*(c.length-1)));for(;I>0&&c[I][2]>G;)I--;for(;I<c.length-2&&c[I+1][2]<G;)I++;let E=c[I],F=c[I+1],V=De((G-E[2])/(F[2]-E[2]||1),0,1);return[Pe(E[0],F[0],V),Pe(E[1],F[1],V),Math.atan2(F[0]-E[0],F[1]-E[1])]}let b=(G,I)=>{let E=99;for(let F=0;F<c.length;F+=3)E=Math.min(E,he(c[F][0]-G,c[F][1]-I));return E};function L(G,I,E,F,V){if(I===0)G.z(Lt(.12*V,.17*V,.8*V,6),"#7a4a28",E,.4*V,F),[[.72,.9],[.58,1.4],[.4,1.85]].forEach((Y,at)=>G.z(we(Pt(Y[0]*V,1),.09),["#3f9a44","#55b04c","#74c85a"][at],E+(bt()-.5)*.2,Y[1]*V,F+(bt()-.5)*.2,{onder:"#2a6a38",v:.05}));else if(I===1){G.z(Lt(.13*V,.2*V,.9*V,7),"#e8dcc0",E,.45*V,F);let Y=["#e0568a","#8a5ae0","#4ac0b0"][bt()*3|0];G.z(we(Pt(.68*V,2),.04),Y,E,1*V,F,{s:[1.15,.68,1.15],onder:"#f0e0d0"});for(let at=0;at<4;at++){let ct=at*1.7;G.z(Pt(.11*V,1),"#fff6de",E+Dt(ct)*.42*V,1.25*V,F+et(ct)*.42*V,{lijn:.4})}}else I===2?(G.z(Lt(.1*V,.14*V,.6*V,6),"#5a4030",E,.3*V,F),[[.72,.95,.75],[.56,.8,1.25],[.38,.7,1.7]].forEach((Y,at)=>{G.z(Be(Y[0]*V,Y[1]*V,7),"#3a7a78",E,Y[2]*V,F,{onder:"#24524f"}),G.z(Be(Y[0]*.8*V,Y[1]*.5*V,7),"#ffffff",E,(Y[2]+Y[1]*.28)*V,F,{lijn:.4})})):(G.z(Be(.5*V,1.5*V,5),"#4a2a34",E,.7*V,F,{ry:bt()*3,onder:"#24121a",v:.05}),bt()<.5&&G.z(Be(.2*V,.6*V,5),"#ffae3a",E,1.35*V,F,{gloei:1}))}function C(G,I,E,F){y(o),y(f),O.forEach(z=>y(z.g)),O.length=0,d=nx[G%4],l=I?{hx:9.6,hz:4.3}:{hx:5.5,hz:F||5};let V=I?1:l.hz/5;w(I?ix.breed:ix.smal.map(z=>[z[0],z[1]*V])),m.background=new Nt(d.lucht),Ze.inkt.value.set("#241536"),g.color.set(d.licht),v.color.set(d.licht);let Y=new Ye,{hx:at,hz:ct}=l,N=c[c.length-1],At=(z,J)=>1+.12*et(z*1.7+E)*Dt(J*1.3);Y.z(we(ht(2*at+1.5,.7,2*ct+1.5,.32),.06,.4),d.gras,0,-.36,0,{v:.04,onder:d.gras2}),Y.z(we(ht(2*at+.9,1.1,2*ct+.9,.4,.9),.22,.5),d.rots,0,-1.15,0,{v:.07,onder:"#2a1a26"});for(let z=0;z<9;z++)Y.z(we(Be(.9+bt()*.9,1.6+bt()*1.6,6),.12),d.rots,(z/8-.5)*2*at*.86,-2.3,(bt()-.5)*ct*1.4,{rx:$t,v:.06,onder:"#2a1a26"});for(let z=0;z<26;z++){let J=(bt()-.5)*2*at,q=(bt()-.5)*2*ct;b(J,q)>1.1&&Y.z(Lt(.4+bt()*.7,.4+bt()*.7,.03,9),bt()<.5?d.gras2:d.gras,J,0,q,{lijn:0,v:.03})}for(let z=0;z<c.length;z+=5){let J=c[z],q=.86*At(J[0],J[1]);Math.abs(J[0])>at+.6||J[1]>ct-.5||J[1]<-ct-.6||Y.z(Lt(q+.14,q+.14,.05,12),d.rand,J[0],.005,J[1],{lijn:0})}for(let z=0;z<c.length;z+=4){let J=c[z],q=.84*At(J[0],J[1]);Math.abs(J[0])>at+.6||J[1]>ct-.5||J[1]<-ct-.6||(Y.z(Lt(q,q,.06,12),d.pad,J[0],.022+z%8*.0012,J[1],{lijn:0,v:.02}),z%12===0&&Y.z(ht(.3,.05,.2,.04),d.rand,J[0]+(bt()-.5)*.9,.06,J[1]+(bt()-.5)*.9,{ry:bt()*3,lijn:.3}))}{let z=_(.7),J=I?.75:.7;for(let q=0;q<7;q++){let A=-1.35+q*.45;Y.z(we(Pt(.62,1),.1,1,q),d.rots,z[0]+Dt(J)*et(A)*1.35,.25+Dt(A)*1.5,z[1]-et(J)*et(A)*1.35,{v:.06,onder:"#2a1a26"})}Y.z(Lt(1.12,1.12,.12,16).rotateX($t/2),"#140a1e",z[0]-et(J)*.25,.75,z[1]-Dt(J)*.25,{ry:J,lijn:0}),[-.34,.34].forEach(q=>Y.z(Pt(.1,1),"#ffe27a",z[0]-et(J)*.15+Dt(J)*q,1,z[1]-Dt(J)*.15-et(J)*q,{gloei:1,lijn:0}));for(let q=0;q<4;q++)Y.z(we(Pt(.55+bt()*.3,1),.1,1,q+9),d.rots,z[0]-et(J)*(.9+q*.12)+Dt(J)*(q-1.5)*.7,.35,z[1]-Dt(J)*(.9+q*.1)-et(J)*(q-1.5)*.7,{v:.06,onder:"#2a1a26"})}{let z=I?$t/2:0,J=I?at-.25:N[0],q=I?N[1]:ct-.2,A=Dt(z),M=et(z),k=(j,ft,mt,Rt,gt,_t)=>Y.z(j,ft,J+A*mt+M*gt,Rt,q-M*mt+A*gt,Object.assign({ry:z},_t));x=I?[J-1.6,q]:[J,q-1.3],[-1.55,1.55].forEach(j=>{k(Lt(.66,.76,2.3,9),"#b9b2c4",j,1.1,0,{v:.05,onder:"#7a7290"}),k(Lt(.8,.8,.26,9),"#8a82a0",j,2.3,0);for(let ft=0;ft<6;ft++){let mt=ft/6*Ge;k(ht(.26,.3,.26,.05),"#c9c2d4",j+Dt(mt)*.62,2.55,et(mt)*.62)}k(Be(.74,1.1,9),"#d8342e",j,3.2,0,{v:.05,onder:"#8a1c20"}),k(Pt(.11,1),"#ffc233",j,3.8,0)}),k(ht(2.1,.6,.7,.1),"#a79fb6",0,2.05,0,{v:.05}),[-.75,-.25,.25,.75].forEach(j=>k(ht(.32,.3,.6,.05),"#c9c2d4",j,2.48,0)),k(ht(1.9,1.7,.24,.05),"#6a4226",0,.85,.12),[-.6,-.2,.2,.6].forEach(j=>k(ht(.07,1.66,.3,.02),"#4a2c18",j,.85,.1,{lijn:.3})),k(ht(.5,.5,.36,.1),"#ffc233",0,1.3,I?-.02:-.05)}let lt=I?sx.breed:sx.smal.map(z=>[z[0],z[1]*V]);p=lt;let xt=0;for(let z=0;z<240&&xt<(I?26:17);z++){let J=(bt()-.5)*2*(at-.1),q=(bt()-.5)*2*(ct-.1);b(J,q)<1.5||lt.some(A=>he(A[0]-J,A[1]-q)<1.5)||he(J-x[0],q-x[1])<2.4||he(J-x[0]+2.75,q-x[1]-.9)<1.5||q>-1&&b(J,q-1.2)<1.25||(xt++,xt%3?L(Y,G%4,J,q,.62+bt()*.34):Y.z(we(Pt(.3+bt()*.22,1),.08),d.rots,J,.12,q,{v:.06,s:[1.1,.8,1]}))}for(let z=0;z<34;z++){let J=(bt()-.5)*2*at,q=(bt()-.5)*2*ct;if(b(J,q)<1.05)continue;let A=[["#ffe27a","#ffffff","#ff8ab0"],["#7cff9a","#ffe27a","#c48aff"],["#ffffff","#bfe6ff","#9fd0f0"],["#ff8a2e","#ffc24a","#ff5a2e"]][G%4][z%3];Y.z(Pt(.07+bt()*.05,1),A,J,.07,q,{lijn:.4,gloei:G===3?.8:0})}if(G%4===3)for(let z=0;z<5;z++){let J=(bt()-.5)*2*at*.9,q=(bt()-.5)*2*ct*.9;b(J,q)>1.5&&lt.every(A=>he(A[0]-J,A[1]-q)>1.4)&&(Y.z(Lt(.7,.75,.06,11),"#2a1018",J,.01,q),Y.z(Lt(.55,.55,.08,11),"#ff8a2e",J,.03,q,{gloei:1,lijn:0}))}if(G%4===1)for(let z=0;z<4;z++){let J=(bt()-.5)*2*at*.85,q=(bt()-.5)*2*ct*.85;b(J,q)>1.7&&lt.every(A=>he(A[0]-J,A[1]-q)>1.6)&&(Y.z(Lt(.9,.95,.05,13),"#2a5a50",J,.01,q),Y.z(Lt(.78,.78,.07,13),"#4ac0c8",J,.02,q,{lijn:0}),Y.z(Lt(.24,.24,.04,8),"#7ae06a",J+.3,.08,q,{lijn:.5}))}o=S(Y.klaar());let $=new Ye;for(let z=0;z<16;z++){let J=z/16*Ge,q=1.25+bt()*.35;for(let A=0;A<3;A++)$.z(we(Pt(1+bt()*.9,1),.08),d.wolk,Dt(J)*(at+2)*q+A*1.1,-4.6-bt()*1.4,et(J)*(ct+2.4)*q+(bt()-.5),{s:[1.5,.55,1],lijn:0,v:.03})}f=S($.klaar()),R.wortel.position.set(x[0]+(I?.2:-2.75),.02,x[1]+(I?2:.9)),R.wortel.rotation.y=I?-$t*.4:.5,Ne(),X.juich=0}let O=[],X={juich:0};function W(G,I){let E=O[G];E&&y(E.g);let F=p[G],V=new nn,Y=new Ye,at=new Ye;V.position.set(F[0],0,F[1]),m.add(V),Y.z(Lt(.82,.95,.34,9),"#8a82a0",0,.12,0,{v:.05}),Y.z(Lt(.6,.74,1.25,8),"#b9b2c4",0,.8,0,{v:.06,onder:"#7a7290"}),Y.z(Lt(.78,.72,.24,9),"#8a82a0",0,1.5,0);for(let At=0;At<6;At++){let lt=At/6*Ge;Y.z(ht(.24,.26,.24,.05),"#c9c2d4",Dt(lt)*.62,1.72,et(lt)*.62)}if(Y.z(ht(.3,.5,.1,.04),"#4a2c18",0,.62,.68),S(Y.klaar(),V),I===0)at.z(Lt(.3,.36,.5,8),"#2a6ad0",0,.1,0),at.z(Pt(.34,2),"#3a8af0",0,.34,0),at.z(Lt(.17,.22,.95,8),"#3a8af0",0,.42,.5,{rx:$t/2-.2}),at.z(cn(.2,.07,12,6),"#ffc233",0,.52,.96,{rx:-.2}),at.z(Pt(.15,1),"#9ae0ff",0,.7,-.1,{gloei:.6});else if(I===1){at.z(Lt(.1,.14,.7,6),"#3f9a44",0,.2,0);for(let At=0;At<8;At++){let lt=At/8*Ge;at.z(Pt(.24,1),At%2?"#ff8ac8":"#ff5aa0",Dt(lt)*.38,.75+et(lt)*.38,.2,{s:[1,1,.5]})}at.z(Lt(.24,.2,.34,10),"#ffd84a",0,.75,.3,{rx:$t/2}),at.z(Pt(.17,1),"#5a2a10",0,.75,.45,{lijn:.4}),[-1,1].forEach(At=>at.z(Pt(.2,1),"#55b04c",At*.3,.15,0,{s:[1.3,.4,.8]}))}else if(I===2)at.z(Lt(.14,.2,.9,7),"#8a5228",0,.3,0),at.z(Pt(.22,1),"#d8342e",0,.85,.1);else{at.z(Lt(.34,.42,.3,8),"#5a34a8",0,.08,0),at.z(Be(.3,.75,5),"#ffe27a",0,.66,0,{gloei:.7}),at.z(Be(.3,.4,5),"#ffd23a",0,.16,0,{rx:$t,gloei:.5});for(let At=0;At<4;At++){let lt=At*$t/2;at.z(Be(.1,.36,4),"#c48aff",Dt(lt)*.36,.3,et(lt)*.36,{gloei:.6})}}let ct=S(at.klaar(),V);ct.position.y=1.62;let N=null;if(I===2){let At=new Ye;for(let lt=0;lt<4;lt++){let xt=lt*$t/2;At.z(ht(.34,.95,.07,.03),lt%2?"#ffffff":"#7ae0c8",-et(xt)*.55,Dt(xt)*.55,0,{rz:xt})}N=S(At.klaar(),ct),N.position.set(0,.85,.34)}return O[G]={g:V,kop:ct,wiek:N,soort:I,x:F[0],z:F[1],ri:0,wil:0,terug:0,t:E?0:9},O[G]}function tt(G){let I=G.tekst,E=G.breed||(G.beeld?1.75:Math.max(1.5,.6+I.length*.44)),F=G.hoog||(G.beeld?1.6:1.12),V=new nn,Y=new Ye;Y.z(ht(E,F,.2,.1),G.rand||"#8a5228",0,0,0,{v:.03}),S(Y.klaar(),V);let at=document.createElement("canvas"),ct=t?90:150;at.width=Math.round(E*ct),at.height=Math.round(F*ct);let N=at.getContext("2d"),At=at.width,lt=at.height,xt=.07*ct,$=.14*ct;if(N.fillStyle=G.rand||"#8a5228",N.fillRect(0,0,At,lt),N.fillStyle=G.beeld?"#fffaf0":"#fff2d4",N.beginPath(),N.moveTo(xt+$,xt),N.arcTo(At-xt,xt,At-xt,lt-xt,$),N.arcTo(At-xt,lt-xt,xt,lt-xt,$),N.arcTo(xt,lt-xt,xt,xt,$),N.arcTo(xt,xt,At-xt,xt,$),N.fill(),G.beeld){let q=G.beeld.naturalWidth||G.beeld.width,A=G.beeld.naturalHeight||G.beeld.height,M=Math.min((At-2*xt)*.95/q,(lt-2*xt)*.95/A);N.drawImage(G.beeld,At/2-q*M/2,lt/2-A*M/2,q*M,A*M)}else{N.fillStyle="#2a1838",N.textAlign="center",N.textBaseline="alphabetic";let q=lt*.72;do N.font="700 "+q+"px Andika, sans-serif",q-=2;while(N.measureText(I).width>At*.86);N.fillText(I,At/2,lt/2+q*.32)}let z=new xi(at);z.colorSpace=hn,t?(z.generateMipmaps=!1,z.minFilter=We):z.anisotropy=4;let J=new Ie(new yn(E*.96,F*.96),new Nn({map:z}));return J.position.z=.112,V.add(J),V.rotation.x=-a*.8,V.br=E,V}let nt=[],dt=[],it=[];function vt(G){let I=new nn,E=new nn,F=new Ye,V=G.groot?1.5:1,Y=G.kleur||d.k;I.add(E),F.z(we(Pt(.78,3),.07,.8,bt()*9),Y[0],0,.62,0,{s:[1.06,.86,1],onder:Y[1],zacht:1}),F.z(we(Lt(.86,1.02,.2,14),.06),Y[1],0,.1,0,{zacht:1});for(let ct=0;ct<6;ct++){let N=ct*1.05+.3;F.z(Pt(.15+bt()*.08,1),Y[1],Dt(N)*.86,.1,et(N)*.84,{s:[1,.6,1]})}[-1,1].forEach(ct=>{F.z(Pt(.21,2),"#ffffff",ct*.28,.86,.6),F.z(Pt(.11,1),"#1a0f22",ct*.25,.86,.78,{lijn:0}),F.z(Pt(.04,1),"#ffffff",ct*.22,.91,.86,{lijn:0}),F.z(Pt(.1,1),Y[0],ct*.42,1.34,0,{onder:Y[1]}),F.z(Lt(.04,.06,.3,5),Y[1],ct*.36,1.2,0,{rz:-ct*.4})}),F.z(Pt(.2,1),"#3a1030",0,.48,.7,{s:[1.3,.55,.5],lijn:.4}),F.z(Pt(.1,1),"#ff8ab0",0,.42,.76,{s:[1.3,.5,.5],lijn:0}),F.z(Pt(.14,1),"#ffffff",-.4,1.06,.3,{s:[1,.6,.6],lijn:0,gloei:.3}),S(F.klaar(),E),E.scale.setScalar(V),I.visible=!1,m.add(I);let at=Object.assign({g:I,b:E,d:-2,wil:99,v:.8,G:V,maat:1,wip:0,duw:0,t:bt()*5,giechel:0,licht:0},G);return(G.tekst||G.beeld)&&ut(at,G),nt.push(at),at}function ut(G,I){return G.bord&&y(G.bord),G.bord=tt(I),G.g.add(G.bord),G.bordT=0,G}let yt=new _e,Ut=170,Qt=new Float32Array(Ut*3),xe=new Float32Array(Ut*3),B=[],Ft=new Nt;for(let G=0;G<Ut;G++)B.push({l:0}),Qt[G*3+1]=-99;yt.setAttribute("position",new Re(Qt,3)),yt.setAttribute("color",new Re(xe,3));let se=new Hi(yt,new is({size:.26,vertexColors:!0,transparent:!0}));se.frustumCulled=!1,m.add(se);let re=0,Ot=(G,I,E,F,V,Y)=>{for(let at=0;at<V;at++){let ct=B[re=(re+1)%Ut],N=bt()*Ge,At=Y*(.3+bt()*.8);Ft.set(Array.isArray(F)?F[bt()*F.length|0]:F),Object.assign(ct,{l:.5+bt()*.5,x:G,y:I,z:E,vx:Dt(N)*At,vz:et(N)*At,vy:2+bt()*3.6}),xe[re*3]=Ft.r,xe[re*3+1]=Ft.g,xe[re*3+2]=Ft.b}},ue=Pt(.2,1),st=rx.map(G=>new Nn({color:G}));function jt(G,I,E){let F=O[G];if(!F){E&&E();return}let V=I.g.position.x-F.x,Y=I.g.position.z-F.z;F.wil=Math.atan2(V,Y),F.ri=F.wil,F.terug=1;let at=new Ie(ue,st[F.soort]);m.add(at),dt.push({m:at,d:I,u:0,x:F.x+et(F.wil)*.6,y:2.1,z:F.z+Dt(F.wil)*.6,s:F.soort,klap:E,duur:De(he(V,Y)/15,.22,.5)}),Ot(F.x+et(F.wil)*.8,2.1,F.z+Dt(F.wil)*.8,[rx[F.soort],"#ffffff"],6,1.2)}function Xt(G,I){let E=nt.indexOf(G);if(E<0)return;nt.splice(E,1);let F=G.g.position.x,V=G.g.position.z;if(Ot(F,.9,V,[G.kleur?G.kleur[0]:d.k[0],d.k[1],"#ffffff","#ffe27a"],G.groot?60:36,3.6),y(G.g),G.dood=1,I){let Y=document.createElement("canvas"),at=t?128:220,ct=I.naturalWidth||I.width,N=I.naturalHeight||I.height,At=at/Math.max(ct,N);Y.width=Math.round(ct*At),Y.height=Math.round(N*At),Y.getContext("2d").drawImage(I,0,0,Y.width,Y.height);let lt=new xi(Y);lt.colorSpace=hn,t&&(lt.generateMipmaps=!1,lt.minFilter=We);let xt=1.7,$=new Ie(new yn(xt*Y.width/at,xt*Y.height/at),new Nn({map:lt,alphaTest:.4,side:An})),z=new nn;$.position.y=xt*.5,z.add($),z.position.set(F,.2,V),z.rotation.x=-a*.6,m.add(z),it.push({g:z,d:Math.max(0,G.d),t:0,x:F,z:V})}X.juich=1.5}function Ne(){nt.splice(0).forEach(G=>y(G.g)),it.splice(0).forEach(G=>y(G.g)),dt.splice(0).forEach(G=>m.remove(G.m))}let Mt={S:X,cam:r,klodders:nt,torens:O,vrij:it,bouw:C,toren:W,klodder:vt,bordje:ut,schiet:jt,bevrijd:Xt,leeg:Ne,vonk:Ot,A:()=>l,lang:()=>h,op:_,HEL:a,maat(G,I,E,F){s.setPixelRatio(E),s.setSize(G,I,!1),r.aspect=G/I,r.updateProjectionMatrix();let V=[],Y=new P,at=new P;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(lt=>{V.push([lt[0]*(l.hx+.7),0,lt[1]*(l.hz+.7)])}),V.push([0,2.4,-l.hz]);let ct=0,N=0,At=[9,9];for(let lt=10;lt<90;lt+=.35){for(let xt=0;xt<8;xt++){at.set(N,0,ct),r.position.set(N,lt*et(a),ct+lt*Dt(a)),r.lookAt(at),r.updateMatrixWorld();let $=9,z=-9,J=9,q=-9;V.forEach(k=>{Y.set(k[0],k[1],k[2]).project(r),$=Math.min($,Y.x),z=Math.max(z,Y.x),J=Math.min(J,Y.y),q=Math.max(q,Y.y)});let A=F.x0+F.x1-1,M=1-(F.y0+F.y1);N+=(($+z)/2-A)*lt*.3*r.aspect,ct-=((J+q)/2-M)*lt*.36,At=[z-$,q-J]}if(At[0]<=2*(F.x1-F.x0)&&At[1]<=2*(F.y1-F.y0))break}},scherm(G,I,E){let F=new P(G,I,E).project(r);return[F.x,F.y]},bordPlek(G){let I=G.g.position;return Mt.scherm(I.x,2.25*G.G,I.z)},stap(G){u+=G,Ze.tijd.value+=G,f&&(f.position.x=et(u*.08)*.8,f.position.y=et(u*.3)*.12),X.juich-=G,Kr(R,G,u,0,X.juich>0?"juich":X.zwaai>u?"zwaai":null),O.forEach(I=>{I.t+=G,I.ri=kt(I.ri,I.wil,G*6),I.kop.rotation.y=I.ri,I.terug=Math.max(0,I.terug-G*4),I.kop.position.y=1.62+et(u*2+I.x)*.03,I.kop.position.x=-et(I.ri)*I.terug*.25,I.kop.position.z=-Dt(I.ri)*I.terug*.25,I.wiek&&(I.wiek.rotation.z+=G*(1.6+I.terug*16));let E=De(I.t/.4,0,1),F=1+2.7*Math.pow(E-1,3)+1.7*Math.pow(E-1,2);I.g.scale.setScalar(I.t<.4?.6+.4*F:1)}),nt.sort((I,E)=>E.d-I.d),nt.forEach((I,E)=>{I.t+=G;let F=E?nt[E-1].d-(I.ruim||3.1):99,V=Math.min(I.wil,F,h-1.5),Y=I.d<V-.05;if(I.loop=Pe(I.loop||0,Y?1:0,Math.min(1,G*5)),I.d+=Math.min(Math.max(0,V-I.d),I.v*I.loop*G*(I.d<.8?2.2:1)),I.duw>0){let xt=Math.min(I.duw,G*4);I.duw-=xt,I.d=Math.max(.6,I.d-xt*.5)}let at=_(I.d);I.g.position.set(at[0],0,at[1]),I.g.visible=I.d>-.9,I.ri=I.ri==null?at[2]:kt(I.ri,I.loop>.3?at[2]*.55:0,G*4),I.b.rotation.y=I.ri,I.giechel=Math.max(0,I.giechel-G);let ct=et(I.t*(I.loop>.3?7:2.6)),N=(I.loop>.3?.1:.035)+I.giechel*.14,At=I.toon==null?1:I.toon;I.maatT=Pe(I.maatT==null?1:I.maatT,I.maat,Math.min(1,G*7)),I.wip=Math.max(0,I.wip-G*3);let lt=I.G*I.maatT*De((I.d+1.2)/1.2,.05,1);if(I.b.scale.set(lt*(1+ct*N+I.wip*.25),lt*(1-ct*N-I.wip*.22),lt*(1+ct*N+I.wip*.25)),I.b.position.y=Math.abs(et(I.t*3.5))*.1*I.loop+Math.abs(et(I.giechel*16))*.22*Math.min(1,I.giechel*2),I.b.rotation.z=I.giechel?et(u*30)*.08*I.giechel:0,I.bord){I.bordT+=G;let xt=De(I.bordT/.35,0,1)*De((I.d+.4)/1.1,0,1);I.bord.visible=xt>.02,I.bord.scale.setScalar(Math.max(.01,xt*(l.hx<7?I.sleutel?1.12:1.3:1.12)*(1+(I.licht?.07+.05*et(u*6):0))*(I.groot?1.2:1))),I.bord.position.set(0,1.55*I.G*I.maatT+(l.hx<7?.95:.82)+et(I.t*2.2)*.05,.1),I.bord.rotation.z=et(I.t*2.1)*.035}});for(let I=dt.length-1;I>=0;I--){let E=dt[I];E.u+=G/E.duur;let F=E.d.g.position,V=Math.min(1,E.u);E.m.position.set(Pe(E.x,F.x,V),Pe(E.y,.8,V)+et(V*$t)*1.5,Pe(E.z,F.z,V)),E.m.scale.setScalar(1+.3*et(u*40)),V>=1&&(m.remove(E.m),dt.splice(I,1),E.d.dood||(E.d.wip=1,E.d.duw=.5,Ot(F.x,1,F.z,E.s===0?["#5ac8ff","#bfeaff","#ffffff"]:E.s===1?["#ff8ac8","#ffd0e8","#ffe27a"]:E.s===2?["#e8fff4","#9af0d8","#ffffff"]:["#ffdc4a","#fff6c0","#c48aff"],15,2.4)),E.klap&&E.klap())}for(let I=it.length-1;I>=0;I--){let E=it[I];E.t+=G,E.t>.7&&(E.d+=G*6.5);let F=_(Math.min(E.d,h)),V=De((E.t-.7)*3,0,1),Y=Math.abs(et(E.t*7));E.g.position.set(Pe(E.x,F[0],V),.15+Y*.55+(E.t<.7?et(E.t/.7*$t)*1.3:0),Pe(E.z,F[1],V)),E.g.rotation.z=et(E.t*7)*.12;let at=E.t<.35?E.t/.35:E.d>h-1.2?De((h-E.d+.3)/1.4,0,1):1;E.g.scale.setScalar(Math.max(.01,at)),E.d>=h&&(Ot(F[0],1,F[1],["#ffe27a","#ffffff","#7cff9a"],14,2),y(E.g),it.splice(I,1))}for(let I=0;I<Ut;I++){let E=B[I];E.l>0?(E.l-=G,E.vy-=12*G,E.x+=E.vx*G,E.y+=E.vy*G,E.z+=E.vz*G,E.y<.08&&(E.y=.08,E.vy*=-.4),Qt[I*3]=E.x,Qt[I*3+1]=E.y,Qt[I*3+2]=E.z):Qt[I*3+1]=-99}yt.attributes.position.needsUpdate=!0,yt.attributes.color.needsUpdate=!0},teken(){s.render(m,r)}},kt=(G,I,E)=>{let F=(I-G)%Ge;return F>$t&&(F-=Ge),F<-$t&&(F+=Ge),G+F*Math.min(1,E)};return Mt}window.LS=window.LS||{};window.LS.Drie={maak:Qg,maakArena:ex,maakWacht:ax,oud:!1};})();
