/* three.js, (c) three.js authors, MIT: https://threejs.org/license */
(()=>{var ox=Object.defineProperty;var lx=(s,t)=>{for(var e in t)ox(s,e,{get:t[e],enumerable:!0})};var Es={};lx(Es,{ACESFilmicToneMapping:()=>Hu,AddEquation:()=>tr,AddOperation:()=>Od,AdditiveAnimationBlendMode:()=>tf,AdditiveBlending:()=>Uu,AgXToneMapping:()=>Xu,AlphaFormat:()=>$u,AlwaysCompare:()=>sf,AlwaysDepth:()=>No,AlwaysStencilFunc:()=>Zd,AmbientLight:()=>Al,AnimationAction:()=>Fl,AnimationClip:()=>Js,AnimationLoader:()=>Yh,AnimationMixer:()=>au,AnimationObjectGroup:()=>ru,AnimationUtils:()=>qh,ArcCurve:()=>tl,ArrayCamera:()=>Ll,ArrowHelper:()=>Eu,AttachedBindMode:()=>Eh,Audio:()=>Nl,AudioAnalyser:()=>su,AudioContext:()=>ja,AudioListener:()=>nu,AudioLoader:()=>tu,AxesHelper:()=>Ru,BackSide:()=>wn,BasicDepthPacking:()=>qd,BasicShadowMap:()=>e0,BatchedMesh:()=>Zo,BezierInterpolant:()=>Sl,Bone:()=>Ca,BooleanKeyframeTrack:()=>is,Box2:()=>zl,Box3:()=>Rn,Box3Helper:()=>Tu,BoxGeometry:()=>Ws,BoxHelper:()=>wu,BufferAttribute:()=>Ce,BufferGeometry:()=>be,BufferGeometryLoader:()=>Pl,ByteType:()=>Zu,Cache:()=>zi,Camera:()=>Fr,CameraHelper:()=>bu,CanvasTexture:()=>oi,CapsuleGeometry:()=>Er,CatmullRomCurve3:()=>Vi,CineonToneMapping:()=>Vu,CircleGeometry:()=>Ko,ClampToEdgeWrapping:()=>Kn,Clock:()=>uu,Color:()=>Ft,ColorKeyframeTrack:()=>Xa,ColorManagement:()=>We,Compatibility:()=>B0,CompressedArrayTexture:()=>Vh,CompressedCubeTexture:()=>Hh,CompressedTexture:()=>Ar,CompressedTextureLoader:()=>Zh,ConeGeometry:()=>qs,ConstantAlphaFactor:()=>Ud,ConstantColorFactor:()=>Dd,Controls:()=>Iu,CubeCamera:()=>Br,CubeDepthTexture:()=>Pa,CubeReflectionMapping:()=>Ti,CubeRefractionMapping:()=>rs,CubeTexture:()=>Hs,CubeTextureLoader:()=>Jh,CubicBezierCurve:()=>Da,CubicBezierCurve3:()=>el,CubicInterpolant:()=>yl,CullFaceBack:()=>Nu,CullFaceFront:()=>xd,CullFaceFrontBack:()=>t0,CullFaceNone:()=>gd,Curve:()=>li,CurvePath:()=>il,CustomBlending:()=>vd,CustomToneMapping:()=>Wu,CylinderGeometry:()=>Xs,Cylindrical:()=>du,Data3DTexture:()=>yr,DataArrayTexture:()=>vr,DataTexture:()=>Cn,DataTextureLoader:()=>jh,DataUtils:()=>Pu,DecrementStencilOp:()=>x0,DecrementWrapStencilOp:()=>v0,DefaultLoadingManager:()=>lp,DepthFormat:()=>Oi,DepthStencilFormat:()=>Yi,DepthTexture:()=>ns,DetachedBindMode:()=>Bd,DirectionalLight:()=>Xi,DirectionalLightHelper:()=>Su,DiscreteInterpolant:()=>Ml,DodecahedronGeometry:()=>$o,DoubleSide:()=>Tn,DstAlphaFactor:()=>Rd,DstColorFactor:()=>Id,DynamicCopyUsage:()=>D0,DynamicDrawUsage:()=>rf,DynamicReadUsage:()=>I0,EdgesGeometry:()=>Qo,EllipseCurve:()=>Rr,EqualCompare:()=>Kd,EqualDepth:()=>Fo,EqualStencilFunc:()=>b0,EquirectangularReflectionMapping:()=>Vr,EquirectangularRefractionMapping:()=>Hr,Euler:()=>$n,EventDispatcher:()=>ai,ExternalTexture:()=>La,ExtrudeGeometry:()=>bs,FileLoader:()=>wi,Float16BufferAttribute:()=>zh,Float32BufferAttribute:()=>ne,FloatType:()=>In,Fog:()=>Ho,FogExp2:()=>Vo,FramebufferTexture:()=>kh,FrontSide:()=>qi,Frustum:()=>ts,FrustumArray:()=>Ia,GLBufferAttribute:()=>hu,GLSL1:()=>U0,GLSL3:()=>af,GreaterCompare:()=>$d,GreaterDepth:()=>Oo,GreaterEqualCompare:()=>nf,GreaterEqualDepth:()=>zo,GreaterEqualStencilFunc:()=>E0,GreaterStencilFunc:()=>T0,GridHelper:()=>yu,Group:()=>en,HTMLTexture:()=>Wh,HalfFloatType:()=>Ai,HemisphereLight:()=>Wi,HemisphereLightHelper:()=>vu,IcosahedronGeometry:()=>Ir,ImageBitmapLoader:()=>Qh,ImageLoader:()=>js,ImageUtils:()=>ko,IncrementStencilOp:()=>g0,IncrementWrapStencilOp:()=>_0,InstancedBufferAttribute:()=>pi,InstancedBufferGeometry:()=>Or,InstancedInterleavedBuffer:()=>Il,InstancedMesh:()=>Yo,Int16BufferAttribute:()=>Uh,Int32BufferAttribute:()=>Fh,Int8BufferAttribute:()=>Lh,IntType:()=>Gl,InterleavedBuffer:()=>ks,InterleavedBufferAttribute:()=>ys,Interpolant:()=>Ts,InterpolateBezier:()=>Rh,InterpolateDiscrete:()=>Sa,InterpolateLinear:()=>Go,InterpolateSmooth:()=>Ro,InterpolationSamplingMode:()=>O0,InterpolationSamplingType:()=>z0,InvertStencilOp:()=>y0,KeepStencilOp:()=>Co,KeyframeTrack:()=>Qn,LOD:()=>Wo,LatheGeometry:()=>ol,Layers:()=>Mr,LessCompare:()=>jd,LessDepth:()=>Uo,LessEqualCompare:()=>ef,LessEqualDepth:()=>xr,LessEqualStencilFunc:()=>w0,LessStencilFunc:()=>S0,Light:()=>Hi,LightProbe:()=>Rl,LightShadow:()=>Ur,Line:()=>Gi,Line3:()=>mu,LineBasicMaterial:()=>Fn,LineCurve:()=>Na,LineCurve3:()=>nl,LineDashedMaterial:()=>vl,LineLoop:()=>Jo,LineSegments:()=>mi,LinearFilter:()=>Xe,LinearInterpolant:()=>Wa,LinearMipMapLinearFilter:()=>a0,LinearMipMapNearestFilter:()=>r0,LinearMipmapLinearFilter:()=>as,LinearMipmapNearestFilter:()=>Yu,LinearSRGBColorSpace:()=>wa,LinearToneMapping:()=>Gu,LinearTransfer:()=>Ta,Loader:()=>On,LoaderUtils:()=>Ja,LoadingManager:()=>Ya,LoopOnce:()=>Gd,LoopPingPong:()=>Vd,LoopRepeat:()=>kd,MOUSE:()=>$m,Material:()=>Sn,MaterialBlending:()=>n0,MaterialLoader:()=>Cl,MathUtils:()=>sp,Matrix2:()=>pu,Matrix3:()=>Ie,Matrix4:()=>Ee,MaxEquation:()=>bd,Mesh:()=>Re,MeshBasicMaterial:()=>bn,MeshDepthMaterial:()=>Va,MeshDistanceMaterial:()=>Ha,MeshLambertMaterial:()=>xl,MeshMatcapMaterial:()=>_l,MeshNormalMaterial:()=>gl,MeshPhongMaterial:()=>ml,MeshPhysicalMaterial:()=>pl,MeshStandardMaterial:()=>ka,MeshToonMaterial:()=>Lr,MinEquation:()=>Sd,MirroredRepeatWrapping:()=>Ma,MixOperation:()=>zd,MultiplyBlending:()=>zu,MultiplyOperation:()=>Ka,NearestFilter:()=>nn,NearestMipMapLinearFilter:()=>s0,NearestMipMapNearestFilter:()=>i0,NearestMipmapLinearFilter:()=>Bl,NearestMipmapNearestFilter:()=>$a,NeutralToneMapping:()=>qu,NeverCompare:()=>Jd,NeverDepth:()=>Do,NeverStencilFunc:()=>M0,NoBlending:()=>Qs,NoColorSpace:()=>ls,NoNormalPacking:()=>u0,NoToneMapping:()=>gi,NormalAnimationBlendMode:()=>Sc,NormalBlending:()=>kr,NormalGAPacking:()=>d0,NormalRGPacking:()=>f0,NotEqualCompare:()=>Qd,NotEqualDepth:()=>Bo,NotEqualStencilFunc:()=>A0,NumberKeyframeTrack:()=>Dr,Object3D:()=>tn,ObjectLoader:()=>$h,ObjectSpaceNormalMap:()=>Yd,OctahedronGeometry:()=>Ba,OneFactor:()=>Td,OneMinusConstantAlphaFactor:()=>Fd,OneMinusConstantColorFactor:()=>Nd,OneMinusDstAlphaFactor:()=>Cd,OneMinusDstColorFactor:()=>Pd,OneMinusSrcAlphaFactor:()=>Bu,OneMinusSrcColorFactor:()=>Ed,OrthographicCamera:()=>zr,PCFShadowMap:()=>$s,PCFSoftShadowMap:()=>_d,PMREMGenerator:()=>Ec,Path:()=>Ys,PerspectiveCamera:()=>ln,Plane:()=>Mi,PlaneGeometry:()=>_n,PlaneHelper:()=>Au,PointLight:()=>Tl,PointLightHelper:()=>_u,Points:()=>ki,PointsMaterial:()=>es,PolarGridHelper:()=>Mu,PolyhedronGeometry:()=>Ss,PositionalAudio:()=>iu,PropertyBinding:()=>Qe,PropertyMixer:()=>Ul,QuadraticBezierCurve:()=>Ua,QuadraticBezierCurve3:()=>Fa,Quaternion:()=>xn,QuaternionKeyframeTrack:()=>Nr,QuaternionLinearInterpolant:()=>bl,R11_EAC_Format:()=>Ql,RED_GREEN_RGTC2_Format:()=>ro,RED_RGTC1_Format:()=>vc,REVISION:()=>md,RG11_EAC_Format:()=>so,RGBADepthPacking:()=>l0,RGBAFormat:()=>Pn,RGBAIntegerFormat:()=>Xl,RGBA_ASTC_10x10_Format:()=>dc,RGBA_ASTC_10x5_Format:()=>hc,RGBA_ASTC_10x6_Format:()=>uc,RGBA_ASTC_10x8_Format:()=>fc,RGBA_ASTC_12x10_Format:()=>pc,RGBA_ASTC_12x12_Format:()=>mc,RGBA_ASTC_4x4_Format:()=>nc,RGBA_ASTC_5x4_Format:()=>ic,RGBA_ASTC_5x5_Format:()=>sc,RGBA_ASTC_6x5_Format:()=>rc,RGBA_ASTC_6x6_Format:()=>ac,RGBA_ASTC_8x5_Format:()=>oc,RGBA_ASTC_8x6_Format:()=>lc,RGBA_ASTC_8x8_Format:()=>cc,RGBA_BPTC_Format:()=>gc,RGBA_ETC2_EAC_Format:()=>$l,RGBA_PVRTC_2BPPV1_Format:()=>Jl,RGBA_PVRTC_4BPPV1_Format:()=>Zl,RGBA_S3TC_DXT1_Format:()=>eo,RGBA_S3TC_DXT3_Format:()=>no,RGBA_S3TC_DXT5_Format:()=>io,RGBDepthPacking:()=>c0,RGBFormat:()=>Qu,RGBIntegerFormat:()=>o0,RGB_BPTC_SIGNED_Format:()=>xc,RGB_BPTC_UNSIGNED_Format:()=>_c,RGB_ETC1_Format:()=>jl,RGB_ETC2_Format:()=>Kl,RGB_PVRTC_2BPPV1_Format:()=>Yl,RGB_PVRTC_4BPPV1_Format:()=>ql,RGB_S3TC_DXT1_Format:()=>to,RGDepthPacking:()=>h0,RGFormat:()=>As,RGIntegerFormat:()=>Wl,RawShaderMaterial:()=>Ga,Ray:()=>Ms,Raycaster:()=>Ks,RectAreaLight:()=>El,RedFormat:()=>Hl,RedIntegerFormat:()=>Qa,ReinhardToneMapping:()=>ku,RenderObjectRefreshType:()=>G0,RenderTarget:()=>Ra,RenderTarget3D:()=>ou,RepeatWrapping:()=>ya,ReplaceStencilOp:()=>m0,ReverseSubtractEquation:()=>Md,RingGeometry:()=>ll,SIGNED_R11_EAC_Format:()=>tc,SIGNED_RED_GREEN_RGTC2_Format:()=>Mc,SIGNED_RED_RGTC1_Format:()=>yc,SIGNED_RG11_EAC_Format:()=>ec,SRGBColorSpace:()=>on,SRGBTransfer:()=>$e,Scene:()=>Bi,ShaderChunk:()=>ke,ShaderLib:()=>Zi,ShaderMaterial:()=>vn,ShadowMaterial:()=>dl,Shape:()=>bi,ShapeGeometry:()=>cl,ShapePath:()=>Cu,ShapeUtils:()=>Si,ShortType:()=>Ju,Skeleton:()=>qo,SkeletonHelper:()=>xu,SkinnedMesh:()=>Xo,Source:()=>Ch,Sphere:()=>Mn,SphereGeometry:()=>Zs,Spherical:()=>fu,SphericalHarmonics3:()=>Za,SplineCurve:()=>za,SpotLight:()=>wl,SpotLightHelper:()=>gu,Sprite:()=>Tr,SpriteMaterial:()=>Vs,SrcAlphaFactor:()=>Ou,SrcAlphaSaturateFactor:()=>Ld,SrcColorFactor:()=>Ad,StaticCopyUsage:()=>L0,StaticDrawUsage:()=>bc,StaticReadUsage:()=>C0,StereoCamera:()=>eu,StreamCopyUsage:()=>N0,StreamDrawUsage:()=>R0,StreamReadUsage:()=>P0,StringKeyframeTrack:()=>ss,SubtractEquation:()=>yd,SubtractiveBlending:()=>Fu,TOUCH:()=>Qm,TangentSpaceNormalMap:()=>os,TetrahedronGeometry:()=>hl,Texture:()=>pn,TextureLoader:()=>Kh,TextureSource:()=>di,TextureUtils:()=>Lu,Timer:()=>Dl,TimestampQuery:()=>F0,TorusGeometry:()=>Pr,TorusKnotGeometry:()=>ul,Triangle:()=>Gs,TriangleFanDrawMode:()=>Xd,TriangleStripDrawMode:()=>Wd,TrianglesDrawMode:()=>Hd,TubeGeometry:()=>ws,UVMapping:()=>Ol,Uint16BufferAttribute:()=>br,Uint32BufferAttribute:()=>wr,Uint8BufferAttribute:()=>Dh,Uint8ClampedBufferAttribute:()=>Nh,Uniform:()=>lu,UniformsGroup:()=>cu,UniformsLib:()=>oe,UniformsUtils:()=>op,UnsignedByteType:()=>ti,UnsignedInt101111Type:()=>Ku,UnsignedInt248Type:()=>er,UnsignedInt5999Type:()=>ju,UnsignedIntType:()=>xi,UnsignedShort4444Type:()=>kl,UnsignedShort5551Type:()=>Vl,UnsignedShortType:()=>Wr,VSMShadowMap:()=>Gr,Vector2:()=>Rt,Vector3:()=>I,Vector4:()=>qe,VectorKeyframeTrack:()=>qa,VideoFrameTexture:()=>Gh,VideoTexture:()=>jo,WebGL3DRenderTarget:()=>Ph,WebGLArrayRenderTarget:()=>Ih,WebGLCoordinateSystem:()=>ri,WebGLCubeRenderTarget:()=>oo,WebGLRenderTarget:()=>Xn,WebGLRenderer:()=>Rc,WebGLUtils:()=>Ug,WebGPUCoordinateSystem:()=>Os,WebXRController:()=>Sr,WireframeGeometry:()=>fl,WrapAroundEnding:()=>ba,ZeroCurvatureEnding:()=>Fs,ZeroFactor:()=>wd,ZeroSlopeEnding:()=>zs,ZeroStencilOp:()=>p0,createCanvasElement:()=>tp,error:()=>_e,getConsoleFunction:()=>W0,log:()=>Ea,setConsoleFunction:()=>H0,warn:()=>ae,warnOnce:()=>zn});var md="188",$m={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Qm={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gd=0,Nu=1,xd=2,t0=3,e0=0,$s=1,_d=2,Gr=3,qi=0,wn=1,Tn=2,Qs=0,kr=1,Uu=2,Fu=3,zu=4,vd=5,n0=6,tr=100,yd=101,Md=102,Sd=103,bd=104,wd=200,Td=201,Ad=202,Ed=203,Ou=204,Bu=205,Rd=206,Cd=207,Id=208,Pd=209,Ld=210,Dd=211,Nd=212,Ud=213,Fd=214,Do=0,No=1,Uo=2,xr=3,Fo=4,zo=5,Oo=6,Bo=7,Ka=0,zd=1,Od=2,gi=0,Gu=1,ku=2,Vu=3,Hu=4,Wu=5,Xu=6,qu=7,Eh="attached",Bd="detached",Ol=300,Ti=301,rs=302,Vr=303,Hr=304,ya=1e3,Kn=1001,Ma=1002,nn=1003,$a=1004,i0=1004,Bl=1005,s0=1005,Xe=1006,Yu=1007,r0=1007,as=1008,a0=1008,ti=1009,Zu=1010,Ju=1011,Wr=1012,Gl=1013,xi=1014,In=1015,Ai=1016,kl=1017,Vl=1018,er=1020,ju=35902,Ku=35899,$u=1021,Qu=1022,Pn=1023,Oi=1026,Yi=1027,Hl=1028,Qa=1029,As=1030,Wl=1031,o0=1032,Xl=1033,to=33776,eo=33777,no=33778,io=33779,ql=35840,Yl=35841,Zl=35842,Jl=35843,jl=36196,Kl=37492,$l=37496,Ql=37488,tc=37489,so=37490,ec=37491,nc=37808,ic=37809,sc=37810,rc=37811,ac=37812,oc=37813,lc=37814,cc=37815,hc=37816,uc=37817,fc=37818,dc=37819,pc=37820,mc=37821,gc=36492,xc=36494,_c=36495,vc=36283,yc=36284,ro=36285,Mc=36286,Gd=2200,kd=2201,Vd=2202,Sa=2300,Go=2301,Ro=2302,Rh=2303,Fs=2400,zs=2401,ba=2402,Sc=2500,tf=2501,Hd=0,Wd=1,Xd=2,qd=3200,l0=3201,c0=3202,h0=3203,os=0,Yd=1,ls="",on="srgb",wa="srgb-linear",Ta="linear",$e="srgb",u0="",f0="rg",d0="ga",p0=0,Co=7680,m0=7681,g0=7682,x0=7683,_0=34055,v0=34056,y0=5386,M0=512,S0=513,b0=514,w0=515,T0=516,A0=517,E0=518,Zd=519,Jd=512,jd=513,Kd=514,ef=515,$d=516,Qd=517,nf=518,sf=519,bc=35044,rf=35048,R0=35040,C0=35045,I0=35049,P0=35041,L0=35046,D0=35050,N0=35042,U0="100",af="300 es",ri=2e3,Os=2001,F0={COMPUTE:"compute",RENDER:"render"},z0={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},O0={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},B0={TEXTURE_COMPARE:"depthTextureCompare"},G0={NONE:0,SHARED:1,FULL:2};function cx(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Dp(s,t){let e=s.length;for(s.push(t);e>0;){let n=e-1>>1;if(s[n]<=t)break;s[e]=s[n],e=n}s[e]=t}function Np(s){let t=s[0],e=s.pop(),n=s.length;if(n===0)return t;let i=0,r;for(;(r=2*i+1)<n&&(r+1<n&&s[r+1]<s[r]&&r++,!(s[r]>=e));)s[i]=s[r],i=r;return s[i]=e,t}var k0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(k0.Float16Array=Float16Array);function xa(s,t){return new k0[s](t)}function V0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Aa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function tp(){let s=Aa("canvas");return s.style.display="block",s}var Up={},Bs=null;function H0(s){Bs=s}function W0(){return Bs}function Ea(...s){let t="THREE."+s.shift();Bs?Bs("log",t,...s):console.log(t,...s)}function X0(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ae(...s){s=X0(s);let t="THREE."+s.shift();if(Bs)Bs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function _e(...s){s=X0(s);let t="THREE."+s.shift();if(Bs)Bs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function zn(...s){let t=s.join(" ");t in Up||(Up[t]=!0,ae(...s))}function q0(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Y0={[Do]:Do,[Uo]:Oo,[Fo]:Fo,[xr]:zo,[No]:No,[Oo]:Uo,[Bo]:Bo,[zo]:xr},ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fp=1234567,gr=Math.PI/180,_r=180/Math.PI;function Ei(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[s&255]+Vn[s>>8&255]+Vn[s>>16&255]+Vn[s>>24&255]+"-"+Vn[t&255]+Vn[t>>8&255]+"-"+Vn[t>>16&15|64]+Vn[t>>24&255]+"-"+Vn[e&63|128]+Vn[e>>8&255]+"-"+Vn[e>>16&255]+Vn[e>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function Ae(s,t,e){return Math.max(t,Math.min(e,s))}function ep(s,t){return(s%t+t)%t}function hx(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function ux(s,t,e){return s!==t?(e-s)/(t-s):0}function Io(s,t,e){return(1-e)*s+e*t}function fx(s,t,e,n){return Io(s,t,1-Math.exp(-e*n))}function dx(s,t=1){return t-Math.abs(ep(s,t*2)-t)}function px(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function mx(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function gx(s,t){return s+Math.floor(Math.random()*(t-s+1))}function xx(s,t){return s+Math.random()*(t-s)}function _x(s){return s*(.5-Math.random())}function vx(s){s!==void 0&&(Fp=s);let t=Fp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yx(s){return s*gr}function Mx(s){return s*_r}function Sx(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function bx(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function wc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function wx(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),p=r((n-t)/2),d=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*d,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*d,o*c);break;case"ZYZ":s.set(l*d,l*p,o*h,o*c);break;default:ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function of(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function np(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=of(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function ip(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=of(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var sp={DEG2RAD:gr,RAD2DEG:_r,generateUUID:Ei,clamp:Ae,euclideanModulo:ep,mapLinear:hx,inverseLerp:ux,lerp:Io,damp:fx,pingpong:dx,smoothstep:px,smootherstep:mx,randInt:gx,randFloat:xx,randFloatSpread:_x,seededRandom:vx,degToRad:yx,radToDeg:Mx,isPowerOfTwo:Sx,ceilPowerOfTwo:bx,floorPowerOfTwo:wc,setQuaternionFromProperEuler:wx,normalize:ip,denormalize:np},up=class up{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};up.prototype.isVector2=!0;var Rt=up,xn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],p=r[a+1],d=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==p||h!==d){let m=l*f+c*p+h*d+u*x;m<0&&(f=-f,p=-p,d=-d,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);g=Math.sin(g*v)/S,o=Math.sin(o*v)/S,l=l*g+f*o,c=c*g+p*o,h=h*g+d*o,u=u*g+x*o}else{l=l*g+f*o,c=c*g+p*o,h=h*g+d*o,u=u*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],p=r[a+2],d=r[a+3];return t[e]=o*d+h*u+l*p-c*f,t[e+1]=l*d+h*f+c*u-o*p,t[e+2]=c*d+h*p+o*f-l*u,t[e+3]=h*d-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),p=l(i/2),d=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fp=class fp{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vf.copy(this).projectOnVector(t),this.sub(vf)}reflect(t){return this.sub(vf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fp.prototype.isVector3=!0;var I=fp,vf=new I,zp=new xn,dp=class dp{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],x=i[0],m=i[3],g=i[6],v=i[1],S=i[4],M=i[7],R=i[2],A=i[5],_=i[8];return r[0]=a*x+o*v+l*R,r[3]=a*m+o*S+l*A,r[6]=a*g+o*M+l*_,r[1]=c*x+h*v+u*R,r[4]=c*m+h*S+u*A,r[7]=c*g+h*M+u*_,r[2]=f*x+p*v+d*R,r[5]=f*m+p*S+d*A,r[8]=f*g+p*M+d*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,d=e*u+n*f+i*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yf.makeScale(t,e)),this}rotate(t){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yf.makeRotation(-t)),this}translate(t,e){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};dp.prototype.isMatrix3=!0;var Ie=dp,yf=new Ie,Op=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bp=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tx(){let s={enabled:!0,workingColorSpace:wa,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===$e&&(i.r=vs(i.r),i.g=vs(i.g),i.b=vs(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$e&&(i.r=va(i.r),i.g=va(i.g),i.b=va(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ls?Ta:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[wa]:{primaries:t,whitePoint:n,transfer:Ta,toXYZ:Op,fromXYZ:Bp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:$e,toXYZ:Op,fromXYZ:Bp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),s}var We=Tx();function vs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function va(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Kr,ko=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Kr===void 0&&(Kr=Aa("canvas")),Kr.width=t.width,Kr.height=t.height;let i=Kr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Kr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Aa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=vs(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vs(e[n]/255)*255):e[n]=vs(e[n]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ax=0,di=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=Ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Mf(i[a].image)):r.push(Mf(i[a]))}else r=Mf(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Mf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ko.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}var Ch=class extends di{constructor(t=null){zn('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(t),this.isSource=!0}},Ex=0,Sf=new I,pn=class s extends ai{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Kn,i=Kn,r=Xe,a=as,o=Pn,l=ti,c=s.DEFAULT_ANISOTROPY,h=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=Ei(),this.name="",this.source=new di(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sf).x}get height(){return this.source.getSize(Sf).y}get depth(){return this.source.getSize(Sf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ol)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ya:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case Ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ya:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case Ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Ol;pn.DEFAULT_ANISOTROPY=1;var pp=class pp{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(p+1)/2,R=(g+1)/2,A=(h+f)/4,_=(u+x)/4,T=(d+m)/4;return S>M&&S>R?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=A/n,r=_/n):M>R?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=A/i,r=T/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=_/r,i=T/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-d)*(m-d)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-d)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pp.prototype.isVector4=!0;var qe=pp,Ra=class extends ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new di(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends Ra{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},vr=class extends pn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ih=class extends Xn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new vr(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},yr=class extends pn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Ph=class extends Xn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new yr(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Du=class Du{constructor(t,e,n,i,r,a,o,l,c,h,u,f,p,d,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,p,d,x,m)}set(t,e,n,i,r,a,o,l,c,h,u,f,p,d,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=p,g[7]=d,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Du().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/$r.setFromMatrixColumn(t,0).length(),r=1/$r.setFromMatrixColumn(t,1).length(),a=1/$r.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,d=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+d*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=d+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,d=c*h,x=c*u;e[0]=f+x*o,e[4]=d*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-d,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,d=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=d+p*o,e[1]=p+d*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*u,d=o*h,x=o*u;e[0]=l*h,e[4]=d*c-p,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=p*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,d=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=d*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+d,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,p=a*c,d=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=p*u-d,e[2]=d*u-p,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rx,t,Cx)}lookAt(t,e,n){let i=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Ps.crossVectors(n,ui),Ps.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Ps.crossVectors(n,ui)),Ps.normalize(),Dc.crossVectors(ui,Ps),i[0]=Ps.x,i[4]=Dc.x,i[8]=ui.x,i[1]=Ps.y,i[5]=Dc.y,i[9]=ui.y,i[2]=Ps.z,i[6]=Dc.z,i[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],x=n[6],m=n[10],g=n[14],v=n[3],S=n[7],M=n[11],R=n[15],A=i[0],_=i[4],T=i[8],P=i[12],C=i[1],z=i[5],X=i[9],V=i[13],$=i[2],at=i[6],dt=i[10],nt=i[14],_t=i[3],pt=i[7],St=i[11],Bt=i[15];return r[0]=a*A+o*C+l*$+c*_t,r[4]=a*_+o*z+l*at+c*pt,r[8]=a*T+o*X+l*dt+c*St,r[12]=a*P+o*V+l*nt+c*Bt,r[1]=h*A+u*C+f*$+p*_t,r[5]=h*_+u*z+f*at+p*pt,r[9]=h*T+u*X+f*dt+p*St,r[13]=h*P+u*V+f*nt+p*Bt,r[2]=d*A+x*C+m*$+g*_t,r[6]=d*_+x*z+m*at+g*pt,r[10]=d*T+x*X+m*dt+g*St,r[14]=d*P+x*V+m*nt+g*Bt,r[3]=v*A+S*C+M*$+R*_t,r[7]=v*_+S*z+M*at+R*pt,r[11]=v*T+S*X+M*dt+R*St,r[15]=v*P+S*V+M*nt+R*Bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],d=t[3],x=t[7],m=t[11],g=t[15],v=l*p-c*f,S=o*p-c*u,M=o*f-l*u,R=a*p-c*h,A=a*f-l*h,_=a*u-o*h;return e*(x*v-m*S+g*M)-n*(d*v-m*R+g*A)+i*(d*S-x*R+g*_)-r*(d*M-x*A+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],d=t[12],x=t[13],m=t[14],g=t[15],v=e*o-n*a,S=e*l-i*a,M=e*c-r*a,R=n*l-i*o,A=n*c-r*o,_=i*c-r*l,T=h*x-u*d,P=h*m-f*d,C=h*g-p*d,z=u*m-f*x,X=u*g-p*x,V=f*g-p*m,$=v*V-S*X+M*z+R*C-A*P+_*T;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let at=1/$;return t[0]=(o*V-l*X+c*z)*at,t[1]=(i*X-n*V-r*z)*at,t[2]=(x*_-m*A+g*R)*at,t[3]=(f*A-u*_-p*R)*at,t[4]=(l*C-a*V-c*P)*at,t[5]=(e*V-i*C+r*P)*at,t[6]=(m*M-d*_-g*S)*at,t[7]=(h*_-f*M+p*S)*at,t[8]=(a*X-o*C+c*T)*at,t[9]=(n*C-e*X-r*T)*at,t[10]=(d*A-x*M+g*v)*at,t[11]=(u*M-h*A-p*v)*at,t[12]=(o*P-a*z-l*T)*at,t[13]=(e*z-n*P+i*T)*at,t[14]=(x*S-d*R-m*v)*at,t[15]=(h*R-u*S+f*v)*at,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,d=r*u,x=a*h,m=a*u,g=o*u,v=l*c,S=l*h,M=l*u,R=n.x,A=n.y,_=n.z;return i[0]=(1-(x+g))*R,i[1]=(p+M)*R,i[2]=(d-S)*R,i[3]=0,i[4]=(p-M)*A,i[5]=(1-(f+g))*A,i[6]=(m+v)*A,i[7]=0,i[8]=(d+S)*_,i[9]=(m-v)*_,i[10]=(1-(f+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=$r.set(i[0],i[1],i[2]).length(),o=$r.set(i[4],i[5],i[6]).length(),l=$r.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Li.copy(this);let c=1/a,h=1/o,u=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=h,Li.elements[5]*=h,Li.elements[6]*=h,Li.elements[8]*=u,Li.elements[9]*=u,Li.elements[10]*=u,e.setFromRotationMatrix(Li),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=ri,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),p=(n+i)/(n-i),d,x;if(l)d=r/(a-r),x=a*r/(a-r);else if(o===ri)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Os)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=ri,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),p=-(n+i)/(n-i),d,x;if(l)d=1/(a-r),x=a/(a-r);else if(o===ri)d=-2/(a-r),x=-(a+r)/(a-r);else if(o===Os)d=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Du.prototype.isMatrix4=!0;var Ee=Du,$r=new I,Li=new Ee,Rx=new I(0,0,0),Cx=new I(1,1,1),Ps=new I,Dc=new I,ui=new I,Gp=new Ee,kp=new xn,$n=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kp.setFromEuler(this),this.setFromQuaternion(kp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ix=0,Vp=new I,Qr=new xn,fs=new Ee,Nc=new I,mo=new I,Px=new I,Lx=new xn,Hp=new I(1,0,0),Wp=new I(0,1,0),Xp=new I(0,0,1),qp={type:"added"},Dx={type:"removed"},ta={type:"childadded",child:null},bf={type:"childremoved",child:null},wf=!0,Tf=!0,tn=class s extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new $n,n=new xn,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Ie}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=wf,this.matrixWorldAutoUpdate=Tf,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qr.setFromAxisAngle(t,e),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(t,e){return Qr.setFromAxisAngle(t,e),this.quaternion.premultiply(Qr),this}rotateX(t){return this.rotateOnAxis(Hp,t)}rotateY(t){return this.rotateOnAxis(Wp,t)}rotateZ(t){return this.rotateOnAxis(Xp,t)}translateOnAxis(t,e){return Vp.copy(t).applyQuaternion(this.quaternion),this.position.add(Vp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hp,t)}translateY(t){return this.translateOnAxis(Wp,t)}translateZ(t){return this.translateOnAxis(Xp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nc.copy(t):Nc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(mo,Nc,this.up):fs.lookAt(Nc,mo,this.up),this.quaternion.setFromRotationMatrix(fs),i&&(fs.extractRotation(i.matrixWorld),Qr.setFromRotationMatrix(fs),this.quaternion.premultiply(Qr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(_e("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qp),ta.child=t,this.dispatchEvent(ta),ta.child=null):_e("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dx),bf.child=t,this.dispatchEvent(bf),bf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fs.multiply(t.parent.matrixWorld)),t.applyMatrix4(fs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qp),ta.child=t,this.dispatchEvent(ta),ta.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,t,Px),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,Lx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tf=t}};tn.DEFAULT_UP=new I(0,1,0);var en=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nx={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nx)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Z0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},rr={h:0,s:0,l:0};function Af(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,We.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=We.workingColorSpace){return this.r=t,this.g=e,this.b=n,We.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=We.workingColorSpace){if(t=ep(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Af(a,r,t+1/3),this.g=Af(a,r,t),this.b=Af(a,r,t-1/3)}return We.colorSpaceToWorking(this,i),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=Z0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}copyLinearToSRGB(t){return this.r=va(t.r),this.g=va(t.g),this.b=va(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return We.workingToColorSpace(Hn.copy(this),t),Math.round(Ae(Hn.r*255,0,255))*65536+Math.round(Ae(Hn.g*255,0,255))*256+Math.round(Ae(Hn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=We.workingColorSpace){We.workingToColorSpace(Hn.copy(this),e);let n=Hn.r,i=Hn.g,r=Hn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=We.workingColorSpace){return We.workingToColorSpace(Hn.copy(this),e),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=on){We.workingToColorSpace(Hn.copy(this),t);let e=Hn.r,n=Hn.g,i=Hn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(rr),Di.s===0&&(Di.h=rr.h),rr.s===0&&(rr.h=Di.h);let n=Io(Di.h,rr.h,e),i=Io(Di.s,rr.s,e),r=Io(Di.l,rr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new Ft;Ft.NAMES=Z0;var Vo=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ho=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bi=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ni=new I,ds=new I,Ef=new I,ps=new I,ea=new I,na=new I,Yp=new I,Rf=new I,Cf=new I,If=new I,Pf=new qe,Lf=new qe,Df=new qe,Gs=class s{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ni.subVectors(t,e),i.cross(Ni);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Ni.subVectors(i,e),ds.subVectors(n,e),Ef.subVectors(t,e);let a=Ni.dot(Ni),o=Ni.dot(ds),l=Ni.dot(Ef),c=ds.dot(ds),h=ds.dot(Ef),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,d=(a*h-o*l)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ps.x),l.addScaledVector(a,ps.y),l.addScaledVector(o,ps.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Pf.setScalar(0),Lf.setScalar(0),Df.setScalar(0),Pf.fromBufferAttribute(t,e),Lf.fromBufferAttribute(t,n),Df.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Pf,r.x),a.addScaledVector(Lf,r.y),a.addScaledVector(Df,r.z),a}static isFrontFacing(t,e,n,i){return Ni.subVectors(n,e),ds.subVectors(t,e),Ni.cross(ds).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Ni.cross(ds).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;ea.subVectors(i,n),na.subVectors(r,n),Rf.subVectors(t,n);let l=ea.dot(Rf),c=na.dot(Rf);if(l<=0&&c<=0)return e.copy(n);Cf.subVectors(t,i);let h=ea.dot(Cf),u=na.dot(Cf);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ea,a);If.subVectors(t,r);let p=ea.dot(If),d=na.dot(If);if(d>=0&&p<=d)return e.copy(r);let x=p*c-l*d;if(x<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(na,o);let m=h*d-p*u;if(m<=0&&u-h>=0&&p-d>=0)return Yp.subVectors(r,i),o=(u-h)/(u-h+(p-d)),e.copy(i).addScaledVector(Yp,o);let g=1/(m+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(ea,a).addScaledVector(na,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ui):Ui.fromBufferAttribute(r,a),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Uc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Uc.copy(n.boundingBox)),Uc.applyMatrix4(t.matrixWorld),this.union(Uc)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(go),Fc.subVectors(this.max,go),ia.subVectors(t.a,go),sa.subVectors(t.b,go),ra.subVectors(t.c,go),!Nf(Ux,ia,sa,ra,Fc)))return!1;Ls.subVectors(sa,ia),Ds.subVectors(ra,sa),ar.subVectors(ia,ra);let e=[0,-Ls.z,Ls.y,0,-Ds.z,Ds.y,0,-ar.z,ar.y,Ls.z,0,-Ls.x,Ds.z,0,-Ds.x,ar.z,0,-ar.x,-Ls.y,Ls.x,0,-Ds.y,Ds.x,0,-ar.y,ar.x,0];return Nf(e,ia,sa,ra,Fc)?(zc.crossVectors(Ls,Ds),e=[zc.x,zc.y,zc.z],Nf(e,ia,sa,ra,Fc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ms=[new I,new I,new I,new I,new I,new I,new I,new I],Ui=new I,Uc=new Rn,ia=new I,sa=new I,ra=new I,Ls=new I,Ds=new I,ar=new I,go=new I,Fc=new I,zc=new I,or=new I,Ux=[1,0,0,0,1,0,0,0,1];function Nf(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){or.fromArray(s,r);let o=i.x*Math.abs(or.x)+i.y*Math.abs(or.y)+i.z*Math.abs(or.z),l=t.dot(or),c=e.dot(or),h=n.dot(or);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var yn=new I,Oc=new Rt,Fx=0,Ce=class extends ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bc,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=t!==void 0?of(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Oc.fromBufferAttribute(this,e),Oc.applyMatrix3(t),this.setXY(e,Oc.x,Oc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix3(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):np(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ip(t,this.array)}},Lh=class extends Ce{constructor(t,e,n){super(new Int8Array(t),e,n)}},Dh=class extends Ce{constructor(t,e,n){super(new Uint8Array(t),e,n)}},Nh=class extends Ce{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},Uh=class extends Ce{constructor(t,e,n){super(new Int16Array(t),e,n)}},br=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Fh=class extends Ce{constructor(t,e,n){super(new Int32Array(t),e,n)}},wr=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}},zh=class extends Ce{constructor(t,e,n){typeof Float16Array<"u"?super(new Float16Array(t),e,n):(zn("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(t),e,n)),this.isFloat16BufferAttribute=!0}},ne=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},zx=new Rn,xo=new I,Uf=new I,Mn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zx.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xo.subVectors(t,this.center);let e=xo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(xo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xo.copy(t.center).add(Uf)),this.expandByPoint(xo.copy(t.center).sub(Uf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ox=0,yi=new Ee,Ff=new tn,aa=new I,fi=new Rn,_o=new Rn,ji=new I,Bc=new I,Gc=new I,be=class s extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cx(t)?wr:br)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,n){return yi.makeTranslation(t,e,n),this.applyMatrix4(yi),this}scale(t,e,n){return yi.makeScale(t,e,n),this.applyMatrix4(yi),this}lookAt(t){return Ff.lookAt(t),Ff.updateMatrix(),this.applyMatrix4(Ff.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(aa).negate(),this.translate(aa.x,aa.y,aa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Bc.addVectors(this.boundingBox.min,fi.min),Gc.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Bc),this.boundingBox.expandByPoint(Gc)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];_o.setFromBufferAttribute(o),this.morphTargetsRelative?(Bc.addVectors(fi.min,_o.min),Gc.addVectors(fi.max,_o.max),fi.expandByPoint(Bc),fi.expandByPoint(Gc)):(fi.expandByPoint(_o.min),fi.expandByPoint(_o.max))}fi.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)ji.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ji));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ji.fromBufferAttribute(o,c),l&&(aa.fromBufferAttribute(t,c),ji.add(aa)),i=Math.max(i,n.distanceToSquared(ji))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&_e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){_e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ce(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new I,l[P]=new I;let h=new I,u=new I,f=new I,p=new Rt,d=new Rt,x=new Rt,m=new I,g=new I;function v(P,C,z){c[P]=c[C]=c[z]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,z),p.fromBufferAttribute(r,P),d.fromBufferAttribute(r,C),x.fromBufferAttribute(r,z),u.sub(h),f.sub(h),d.sub(p),x.sub(p);let X=1/(d.x*x.y-x.x*d.y);isFinite(X)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(X),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(X),o[P].add(m),o[C].add(m),o[z].add(m),l[P].add(g),l[C].add(g),l[z].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,C=S.length;P<C;++P){let z=S[P],X=z.start,V=z.count;for(let $=X,at=Math.min(t.count,X+V);$<at;$+=3)v(t.getX($+0),t.getX($+1),t.getX($+2))}let M=new I,R=new I,A=new I,_=new I;function T(P){A.fromBufferAttribute(i,P),_.copy(A);let C=o[P];M.copy(C),M.sub(A.multiplyScalar(A.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),R.crossVectors(_,C);let X=R.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,X)}for(let P=0,C=n.count;P<C;++P)c[P]&&T(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ji.fromBufferAttribute(t,e),ji.normalize(),t.setXYZ(e,ji.x,ji.y,ji.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let g=0;g<h;g++)f[d++]=c[p++]}return new Ce(f,h,u)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ks=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bc,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Zp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Zp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zp(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ei()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var jn=new I,ys=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?of(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)jn.fromBufferAttribute(this,e),jn.applyMatrix4(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)jn.fromBufferAttribute(this,e),jn.applyNormalMatrix(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)jn.fromBufferAttribute(this,e),jn.transformDirection(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):np(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ip(t,this.data.array)}},zf=new I,Bx=new I,Gx=new Ie,Mi=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=zf.subVectors(n,e).cross(Bx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(zf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gx.getNormalMatrix(t),i=this.coplanarPoint(zf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},kx=0,Sn=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=kr,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ou,this.blendDst=Bu,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Co,this.stencilZFail=Co,this.stencilZPass=Co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Vs=class extends Sn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},oa,vo=new I,la=new I,ca=new I,ha=new Rt,yo=new Rt,J0=new Ee,kc=new I,Mo=new I,Vc=new I,Jp=new Rt,Of=new Rt,jp=new Rt,Tr=class extends tn{constructor(t=new Vs){if(super(),this.isSprite=!0,this.type="Sprite",oa===void 0){oa=new be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ks(e,5);oa.setIndex([0,1,2,0,2,3]),oa.setAttribute("position",new ys(n,3,0,!1)),oa.setAttribute("uv",new ys(n,2,3,!1))}this.geometry=oa,this.material=t,this.center=new Rt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&_e('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),la.setFromMatrixScale(this.matrixWorld),J0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ca.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&la.multiplyScalar(-ca.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Hc(kc.set(-.5,-.5,0),ca,a,la,i,r),Hc(Mo.set(.5,-.5,0),ca,a,la,i,r),Hc(Vc.set(.5,.5,0),ca,a,la,i,r),Jp.set(0,0),Of.set(1,0),jp.set(1,1);let o=t.ray.intersectTriangle(kc,Mo,Vc,!1,vo);if(o===null&&(Hc(Mo.set(-.5,.5,0),ca,a,la,i,r),Of.set(0,1),o=t.ray.intersectTriangle(kc,Vc,Mo,!1,vo),o===null))return;let l=t.ray.origin.distanceTo(vo);l<t.near||l>t.far||e.push({distance:l,point:vo.clone(),uv:Gs.getInterpolation(vo,kc,Mo,Vc,Jp,Of,jp,new Rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Hc(s,t,e,n,i,r){ha.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(yo.x=r*ha.x-i*ha.y,yo.y=i*ha.x+r*ha.y):yo.copy(ha),s.copy(t),s.x+=yo.x,s.y+=yo.y,s.applyMatrix4(J0)}var Wc=new I,Kp=new I,Wo=class extends tn{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Wc.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(Wc);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Wc.setFromMatrixPosition(t.matrixWorld),Kp.setFromMatrixPosition(this.matrixWorld);let n=Wc.distanceTo(Kp)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let a=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(a-=a*e[i].hysteresis),n>=a)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<r&&e[i].hysteresis>0){let a=e[i].distance,o=a*(1-Math.min(e[i].hysteresis,1));n>o&&(e[i].object.visible=!0,this._transitionProgress=(n-o)/(a-o),i++)}for(;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},gs=new I,Bf=new I,Xc=new I,qc=new I,Ms=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gs.copy(this.origin).addScaledVector(this.direction,e),gs.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Bf.copy(t).add(e).multiplyScalar(.5),Xc.copy(e).sub(t).normalize(),qc.copy(this.origin).sub(Bf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xc),o=qc.dot(this.direction),l=-qc.dot(Xc),c=qc.lengthSq(),h=Math.abs(1-a*a),u,f,p,d;if(h>0)if(u=a*l-o,f=a*o-l,d=r*h,u>=0)if(f>=-d)if(f<=d){let x=1/h;u*=x,f*=x,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Bf).addScaledVector(Xc,f),p}intersectSphere(t,e){if(t.radius<0)return null;gs.subVectors(t.center,this.origin);let n=gs.dot(this.direction),i=gs.dot(gs)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,gs)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,p=t.z-a.z,d=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,S=n.z-a.z,M=Math.abs(l),R=Math.abs(c),A=Math.abs(h),_,T,P,C,z,X,V,$,at,dt,nt,_t;if(M>=R&&M>=A?(P=l,X=u,at=d,_t=g,l>=0?(_=c,T=h,C=f,z=p,V=x,$=m,dt=v,nt=S):(_=h,T=c,C=p,z=f,V=m,$=x,dt=S,nt=v)):R>=A?(P=c,X=f,at=x,_t=v,c>=0?(_=h,T=l,C=p,z=u,V=m,$=d,dt=S,nt=g):(_=l,T=h,C=u,z=p,V=d,$=m,dt=g,nt=S)):(P=h,X=p,at=m,_t=S,h>=0?(_=l,T=c,C=u,z=f,V=d,$=x,dt=g,nt=v):(_=c,T=l,C=f,z=u,V=x,$=d,dt=v,nt=g)),P===0)return null;let pt=_/P,St=T/P,Bt=1/P,se=C-pt*X,ve=z-St*X,U=V-pt*at,Gt=$-St*at,re=dt-pt*_t,le=nt-St*_t,kt=re*Gt-le*U,ce=se*le-ve*re,st=U*ve-Gt*se;if(i){if(kt<0||ce<0||st<0)return null}else if((kt<0||ce<0||st<0)&&(kt>0||ce>0||st>0))return null;let $t=kt+ce+st;if($t===0)return null;let Zt=Bt*(kt*X+ce*at+st*_t);return($t>0?Zt<0:Zt>0)?null:this.at(Zt/$t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bn=class extends Sn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$p=new Ee,lr=new Ms,Yc=new Mn,Qp=new I,Zc=new I,Jc=new I,jc=new I,tm=new I,em=new I,nm=new I,Kc=new Rt,$c=new Rt,Qc=new Rt,Gf=new qe,th=new qe,im=new I,eh=new I,Re=class extends tn{constructor(t=new be,e=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){th.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Gf.fromBufferAttribute(a[c],e),o?th.addScaledVector(Gf,u):th.addScaledVector(Gf.sub(n),u))}n.add(th)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yc.copy(n.boundingSphere),Yc.applyMatrix4(r),lr.copy(t.ray).recast(t.near),!(Yc.containsPoint(lr.origin)===!1&&(lr.intersectSphere(Yc,Qp)===null||lr.origin.distanceToSquared(Qp)>(t.far-t.near)**2))&&($p.copy(r).invert(),lr.copy(t.ray).applyMatrix4($p),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,lr)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,x=f.length;d<x;d++){let m=f[d],g=a[m.materialIndex],v=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,R=S;M<R;M+=3){let A=o.getX(M),_=o.getX(M+1),T=o.getX(M+2);i=nh(this,g,t,n,c,h,u,A,_,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let d=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=d,g=x;m<g;m+=3){let v=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);i=nh(this,a,t,n,c,h,u,v,S,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,x=f.length;d<x;d++){let m=f[d],g=a[m.materialIndex],v=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,R=S;M<R;M+=3){let A=M,_=M+1,T=M+2;i=nh(this,g,t,n,c,h,u,A,_,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let d=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=d,g=x;m<g;m+=3){let v=m,S=m+1,M=m+2;i=nh(this,a,t,n,c,h,u,v,S,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Vx(s,t,e,n,i,r,a,o){let l;if(t.side===wn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===qi,o),l===null)return null;eh.copy(o),eh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(eh);return c<e.near||c>e.far?null:{distance:c,point:eh.clone(),object:s}}function nh(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Zc),s.getVertexAttribute("position",l,Jc),s.getVertexAttribute("position",c,jc);let h=Vx(s,t,e,n,Zc,Jc,jc,im);if(h){let u=new I;Gs.getBarycoord(im,Zc,Jc,jc,u),i&&(s.getVertexAttribute("uv",o,Kc),s.getVertexAttribute("uv",l,$c),s.getVertexAttribute("uv",c,Qc),h.uv=new Rt().addScaledVector(Kc,u.x).addScaledVector($c,u.y).addScaledVector(Qc,u.z)),r&&(s.getVertexAttribute("uv1",o,Kc),s.getVertexAttribute("uv1",l,$c),s.getVertexAttribute("uv1",c,Qc),h.uv1=new Rt().addScaledVector(Kc,u.x).addScaledVector($c,u.y).addScaledVector(Qc,u.z)),a&&(s.getVertexAttribute("normal",o,tm),s.getVertexAttribute("normal",l,em),s.getVertexAttribute("normal",c,nm),h.normal=new I().addScaledVector(tm,u.x).addScaledVector(em,u.y).addScaledVector(nm,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new I,materialIndex:0};Gs.getNormal(Zc,Jc,jc,f.normal),h.face=f,h.barycoord=u}return h}var So=new qe,sm=new qe,rm=new qe,am=new qe,bo=new qe,ih=new I,kf=new Mn,om=new Ee,Vf=new Ms,Xo=class extends Re{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Eh,this.bindMatrix=new Ee,this.bindMatrixInverse=new Ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ih),this.boundingBox.expandByPoint(ih)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ih),this.boundingSphere.expandByPoint(ih)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kf.copy(this.boundingSphere),kf.applyMatrix4(i),t.ray.intersectsSphere(kf)!==!1&&(om.copy(i).invert(),Vf.copy(t.ray).applyMatrix4(om),!(this.boundingBox!==null&&Vf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Vf)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(bo.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,bo),n.x=bo.x,n.y=bo.y,n.z=bo.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new qe,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Eh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bd?this.bindMatrixInverse.copy(this.bindMatrix).invert():ae("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;sm.fromBufferAttribute(i.attributes.skinIndex,t),rm.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(So.copy(e),e.set(0,0,0,0)):(So.set(e.x,e.y,e.z,1),e.set(0,0,0)),So.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=rm.getComponent(r);if(a!==0){let o=sm.getComponent(r);am.copy(So).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(am,a)}}return e.isVector4&&(e.w=So.w),e.applyMatrix4(this.bindMatrixInverse)}},Ca=class extends tn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Cn=class extends pn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=nn,h=nn,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lm=new Ee,Hx=new Ee,qo=class s{constructor(t=[],e=[]){this.uuid=Ei(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){ae("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ee)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ee;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Hx;lm.multiplyMatrices(o,e[r]),lm.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Cn(e,t,t,Pn,In);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(ae("Skeleton: No bone found with UUID:",r),a=new Ca),this.bones.push(a),this.boneInverses.push(new Ee().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},pi=class extends Ce{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ua=new Ee,cm=new Ee,sh=[],hm=new Rn,Wx=new Ee,wo=new Re,To=new Mn,Yo=class extends Re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Wx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ua),hm.copy(t.boundingBox).applyMatrix4(ua),this.boundingBox.union(hm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ua),To.copy(t.boundingSphere).applyMatrix4(ua),this.boundingSphere.union(To)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(n),t.ray.intersectsSphere(To)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ua),cm.multiplyMatrices(n,ua),wo.matrixWorld=cm,wo.raycast(t,sh);for(let a=0,o=sh.length;a<o;a++){let l=sh[a];l.instanceId=r,l.object=this,e.push(l)}sh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cn(new Float32Array(i*this.count),i,this.count,Hl,In));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},cr=new Mn,Xx=new Rt(.5,.5),rh=new I,ts=class{constructor(t=new Mi,e=new Mi,n=new Mi,i=new Mi,r=new Mi,a=new Mi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],x=r[9],m=r[10],g=r[11],v=r[12],S=r[13],M=r[14],R=r[15];if(i[0].setComponents(c-a,p-h,g-d,R-v).normalize(),i[1].setComponents(c+a,p+h,g+d,R+v).normalize(),i[2].setComponents(c+o,p+u,g+x,R+S).normalize(),i[3].setComponents(c-o,p-u,g-x,R-S).normalize(),n)i[4].setComponents(l,f,m,M).normalize(),i[5].setComponents(c-l,p-f,g-m,R-M).normalize();else if(i[4].setComponents(c-l,p-f,g-m,R-M).normalize(),e===ri)i[5].setComponents(c+l,p+f,g+m,R+M).normalize();else if(e===Os)i[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(t){cr.center.set(0,0,0);let e=Xx.distanceTo(t.center);return cr.radius=.7071067811865476+e,cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(rh.x=i.normal.x>0?t.max.x:t.min.x,rh.y=i.normal.y>0?t.max.y:t.min.y,rh.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(rh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},um=new Ee,Ia=class s{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];um.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ts),n[i].setFromProjectionMatrix(um,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ts),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};function qx(s,t){return s-t}function Yx(s,t){return s.z-t.z}function Zx(s,t){return t.z-s.z}var id=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},si=new Ee,Jx=new Ft(1,1,1),jx=new ts,Kx=new Ia,ah=new Rn,Ki=new Mn,Hf=new I,fm=new I,dm=new I,$x=new I,Wf=new id,Wn=new Re,oh=[];function Qx(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,s.getComponent(r,a))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function $i(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var Zo=class extends Re{constructor(t,e,n=e*2,i){super(new be,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new Cn(e,t,t,Qa,xi)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Cn(e,t,t,Pn,In);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new Cn(e,t,t,Pn,In);n.colorSpace=We.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new Ce(h,l,c);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new Ce(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,si),this.getBoundingBoxAt(r,ah).applyMatrix4(si),t.union(ah)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,si),this.getBoundingSphereAt(r,Ki).applyMatrix4(si),t.union(Ki)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(i=Np(this._availableInstanceIds),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;si.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(Jx.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=Np(this._availableGeometryIds),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(i&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let u=e.getAttribute(h),f=n.getAttribute(h);Qx(u,f,l);let p=u.itemSize;for(let d=u.count,x=c;d<x;d++){let m=l+d;for(let g=0;g<p;g++)f.setComponent(m,g,0)}f.needsUpdate=!0,f.addUpdateRange(l*p,c*p)}if(i){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let f=0;f<a.count;f++)r.setX(h+f,l+a.getX(f));for(let f=a.count,p=u;f<p;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,Dp(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,Dp(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,p=r.index,d=p.array,x=t-u;for(let m=h;m<h+f;m++)d[m]=d[m]+x;p.array.copyWithin(e,h,h+f),p.addUpdateRange(e,f),p.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(let p in f){let d=f[p],{array:x,itemSize:m}=d;x.copyWithin(t*m,h*m,(h+u)*m),d.addUpdateRange(t*m,u*m),d.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new Rn,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Hf.fromBufferAttribute(o,h))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new Mn;this.getBoundingBoxAt(t,ah),ah.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;a&&(u=a.getX(u)),Hf.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(Hf))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(qx);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);$i(this._multiDrawCounts,i),$i(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let a=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t);$i(this._mergedDrawCounts,a),$i(this._mergedDrawStarts,o),$i(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),$i(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),$i(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),$i(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new be,this._initializeGeometry(r));let a=this.geometry;r.index&&$i(r.index.array,a.index.array);for(let o in r.attributes)$i(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),Ki.copy(this.boundingSphere),Ki.applyMatrix4(r),t.ray.intersectsSphere(Ki)!==!1){Wn.material=this.material,Wn.geometry.index=a.index,Wn.geometry.attributes=a.attributes,Wn.geometry.boundingBox===null&&(Wn.geometry.boundingBox=new Rn),Wn.geometry.boundingSphere===null&&(Wn.geometry.boundingSphere=new Mn);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=i[c];Wn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Wn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Wn.geometry.boundingBox),this.getBoundingSphereAt(c,Wn.geometry.boundingSphere),Wn.raycast(t,oh);for(let u=0,f=oh.length;u<f;u++){let p=oh[u];p.object=this,p.batchId=o,e.push(p)}oh.length=0}Wn.material=null,Wn.geometry.index=null,Wn.geometry.attributes={},Wn.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,i="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=e.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,u=this._multiDrawCounts,f=this._mergedDrawStarts,p=this._mergedDrawCounts,d=this._mergedDrawInstanceCounts,x=this._geometryInfo,m=this.perObjectFrustumCulled,g=r.image.data,v=t.isArrayCamera?Kx:jx;m&&(t.isArrayCamera?v.setFromArrayCamera(t):(si.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),v.setFromProjectionMatrix(si,t.coordinateSystem,t.reversedDepth)));let S=0,M=0;if(this.sortObjects){si.copy(this.matrixWorld).invert(),fm.setFromMatrixPosition(t.matrixWorld).applyMatrix4(si),dm.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(si);for(let _=0,T=c.length;_<T;_++)if(c[_].visible&&c[_].active){let P=c[_].geometryIndex;this.getMatrixAt(_,si),this.getBoundingSphereAt(P,Ki).applyMatrix4(si);let C=!1;if(m&&(C=!v.intersectsSphere(Ki)),!C){let z=x[P],X=$x.subVectors(Ki.center,fm).dot(dm);Wf.push(z.start,z.count,X,_)}}let R=Wf.list,A=this.customSort;A===null?R.sort(n.transparent?Zx:Yx):A.call(this,R,t);for(let _=0,T=R.length;_<T;_++){let P=R[_],C=P.start*o*l,z=P.count*l;i==="merged"?M>0&&f[M-1]===C&&p[M-1]===z?d[M-1]++:(f[M]=C,p[M]=z,d[M]=1,M++):(h[S]=C,u[S]=z),g[S]=P.index,S++}Wf.reset()}else for(let R=0,A=c.length;R<A;R++)if(c[R].visible&&c[R].active){let _=c[R].geometryIndex,T=!1;if(m&&(this.getMatrixAt(R,si),this.getBoundingSphereAt(_,Ki).applyMatrix4(si),T=!v.intersectsSphere(Ki)),!T){let P=x[_],C=P.start*o*l,z=P.count*l;i==="merged"?M>0&&f[M-1]===C&&p[M-1]===z?d[M-1]++:(f[M]=C,p[M]=z,d[M]=1,M++):(h[S]=C,u[S]=z),g[S]=R,S++}}r.needsUpdate=!0,this._multiDrawCount=S,this._mergedDrawCount=M,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,n,i,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(t,e,n,i,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,a)}},Fn=class extends Sn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Oh=new I,Bh=new I,pm=new Ee,Ao=new Ms,lh=new Mn,Xf=new I,mm=new I,Gi=class extends tn{constructor(t=new be,e=new Fn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Oh.fromBufferAttribute(e,i-1),Bh.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Oh.distanceTo(Bh);t.setAttribute("lineDistance",new ne(n,1))}else ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lh.copy(n.boundingSphere),lh.applyMatrix4(i),lh.radius+=r,t.ray.intersectsSphere(lh)===!1)return;pm.copy(i).invert(),Ao.copy(t.ray).applyMatrix4(pm);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let x=p,m=d-1;x<m;x+=c){let g=h.getX(x),v=h.getX(x+1),S=ch(this,t,Ao,l,g,v,x);S&&e.push(S)}if(this.isLineLoop){let x=h.getX(d-1),m=h.getX(p),g=ch(this,t,Ao,l,x,m,d-1);g&&e.push(g)}}else{let p=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let x=p,m=d-1;x<m;x+=c){let g=ch(this,t,Ao,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=ch(this,t,Ao,l,d-1,p,d-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ch(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(Oh.fromBufferAttribute(o,i),Bh.fromBufferAttribute(o,r),e.distanceSqToSegment(Oh,Bh,Xf,mm)>n)return;Xf.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Xf);if(!(c<t.near||c>t.far))return{distance:c,point:mm.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var gm=new I,xm=new I,mi=class extends Gi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)gm.fromBufferAttribute(e,i),xm.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+gm.distanceTo(xm);t.setAttribute("lineDistance",new ne(n,1))}else ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Jo=class extends Gi{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},es=class extends Sn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_m=new Ee,sd=new Ms,hh=new Mn,uh=new I,ki=class extends tn{constructor(t=new be,e=new es){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hh.copy(n.boundingSphere),hh.applyMatrix4(i),hh.radius+=r,t.ray.intersectsSphere(hh)===!1)return;_m.copy(i).invert(),sd.copy(t.ray).applyMatrix4(_m);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let d=f,x=p;d<x;d++){let m=c.getX(d);uh.fromBufferAttribute(u,m),vm(uh,m,l,i,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let d=f,x=p;d<x;d++)uh.fromBufferAttribute(u,d),vm(uh,d,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vm(s,t,e,n,i,r,a){let o=sd.distanceSqToPoint(s);if(o<e){let l=new I;sd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var jo=class extends pn{constructor(t,e,n,i,r=Xe,a=Xe,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Gh=class extends jo{constructor(t,e,n,i,r,a,o,l){super({},t,e,n,i,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},kh=class extends pn{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=nn,this.minFilter=nn,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new di(Object.assign({},t.image)),this}},Ar=class extends pn{constructor(t=[],e,n,i,r,a,o,l,c,h,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},Vh=class extends Ar{constructor(t,e,n,i,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Kn,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Hh=class extends Ar{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Ti),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Hs=class extends pn{constructor(t=[],e=Ti,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oi=class extends pn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wh=class extends pn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=t?t.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},ns=class extends pn{constructor(t,e,n=xi,i,r,a,o=nn,l=nn,c,h=Oi,u=1){if(h!==Oi&&h!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new di(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Pa=class extends ns{constructor(t,e=xi,n=Ti,i,r,a=nn,o=nn,l,c=Oi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},La=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ws=class s extends be{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,i,a,2),d("x","z","y",1,-1,t,n,-e,i,a,3),d("x","y","z",1,-1,t,e,n,i,r,4),d("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function d(x,m,g,v,S,M,R,A,_,T,P){let C=M/_,z=R/T,X=M/2,V=R/2,$=A/2,at=_+1,dt=T+1,nt=0,_t=0,pt=new I;for(let St=0;St<dt;St++){let Bt=St*z-V;for(let se=0;se<at;se++){let ve=se*C-X;pt[x]=ve*v,pt[m]=Bt*S,pt[g]=$,c.push(pt.x,pt.y,pt.z),pt[x]=0,pt[m]=0,pt[g]=A>0?1:-1,h.push(pt.x,pt.y,pt.z),u.push(se/_),u.push(1-St/T),nt+=1}}for(let St=0;St<T;St++)for(let Bt=0;Bt<_;Bt++){let se=f+Bt+at*St,ve=f+Bt+at*(St+1),U=f+(Bt+1)+at*(St+1),Gt=f+(Bt+1)+at*St;l.push(se,ve,Gt),l.push(ve,U,Gt),_t+=6}o.addGroup(p,_t,P),p+=_t,f+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Er=class s extends be{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,p=2*u+f,d=n*2+r,x=i+1,m=new I,g=new I;for(let v=0;v<=d;v++){let S=0,M=0,R=0,A=0;if(v<=n){let P=v/n,C=P*Math.PI/2;M=-h-t*Math.cos(C),R=t*Math.sin(C),A=-t*Math.cos(C),S=P*u}else if(v<=n+r){let P=(v-n)/r;M=-h+P*e,R=t,A=0,S=u+P*f}else{let P=(v-n-r)/n,C=P*Math.PI/2;M=h+t*Math.sin(C),R=t*Math.cos(C),A=t*Math.sin(C),S=u+f+P*u}let _=Math.max(0,Math.min(1,S/p)),T=0;v===0?T=-.5/i:v===d&&(T=.5/i);for(let P=0;P<=i;P++){let C=P/i,z=C*Math.PI*2,X=Math.sin(z),V=Math.cos(z);g.x=-R*V,g.y=M,g.z=R*X,o.push(g.x,g.y,g.z),m.set(-R*V,A,R*X),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+T,_)}if(v>0){let P=(v-1)*x;for(let C=0;C<i;C++){let z=P+C,X=P+C+1,V=v*x+C,$=v*x+C+1;a.push(z,X,V),a.push(X,$,V)}}}this.setIndex(a),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ko=class s extends be{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new Rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xs=class s extends be{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,x=[],m=n/2,g=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(p,2));function v(){let M=new I,R=new I,A=0,_=(e-t)/n;for(let T=0;T<=r;T++){let P=[],C=T/r,z=C*(e-t)+t;for(let X=0;X<=i;X++){let V=X/i,$=V*l+o,at=Math.sin($),dt=Math.cos($);R.x=z*at,R.y=-C*n+m,R.z=z*dt,u.push(R.x,R.y,R.z),M.set(at,_,dt).normalize(),f.push(M.x,M.y,M.z),p.push(V,1-C),P.push(d++)}x.push(P)}for(let T=0;T<i;T++)for(let P=0;P<r;P++){let C=x[P][T],z=x[P+1][T],X=x[P+1][T+1],V=x[P][T+1];(t>0||P!==0)&&(h.push(C,z,V),A+=3),(e>0||P!==r-1)&&(h.push(z,X,V),A+=3)}c.addGroup(g,A,0),g+=A}function S(M){let R=d,A=new Rt,_=new I,T=0,P=M===!0?t:e,C=M===!0?1:-1;for(let X=1;X<=i;X++)u.push(0,m*C,0),f.push(0,C,0),p.push(.5,.5),d++;let z=d;for(let X=0;X<=i;X++){let $=X/i*l+o,at=Math.cos($),dt=Math.sin($);_.x=P*dt,_.y=m*C,_.z=P*at,u.push(_.x,_.y,_.z),f.push(0,C,0),A.x=at*.5+.5,A.y=dt*.5*C+.5,p.push(A.x,A.y),d++}for(let X=0;X<i;X++){let V=R+X,$=z+X;M===!0?h.push($,$+1,V):h.push($+1,$,V),T+=3}c.addGroup(g,T,M===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qs=class s extends Xs{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ss=class s extends be{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new I,M=new I,R=new I;for(let A=0;A<e.length;A+=3)p(e[A+0],S),p(e[A+1],M),p(e[A+2],R),l(S,M,R,v)}function l(v,S,M,R){let A=R+1,_=[];for(let T=0;T<=A;T++){_[T]=[];let P=v.clone().lerp(M,T/A),C=S.clone().lerp(M,T/A),z=A-T;for(let X=0;X<=z;X++)X===0&&T===A?_[T][X]=P:_[T][X]=P.clone().lerp(C,X/z)}for(let T=0;T<A;T++)for(let P=0;P<2*(A-T)-1;P++){let C=Math.floor(P/2);P%2===0?(f(_[T][C+1]),f(_[T+1][C]),f(_[T][C])):(f(_[T][C+1]),f(_[T+1][C+1]),f(_[T+1][C]))}}function c(v){let S=new I;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(v),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let v=new I;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let M=m(v)/2/Math.PI+.5,R=g(v)/Math.PI+.5;a.push(M,1-R)}d(),u()}function u(){for(let v=0;v<a.length;v+=6){let S=a[v+0],M=a[v+2],R=a[v+4],A=Math.max(S,M,R),_=Math.min(S,M,R);A>.9&&_<.1&&(S<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function p(v,S){let M=v*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function d(){let v=new I,S=new I,M=new I,R=new I,A=new Rt,_=new Rt,T=new Rt;for(let P=0,C=0;P<r.length;P+=9,C+=6){v.set(r[P+0],r[P+1],r[P+2]),S.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),A.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),T.set(a[C+4],a[C+5]),R.copy(v).add(S).add(M).divideScalar(3);let z=m(R);x(A,C+0,v,z),x(_,C+2,S,z),x(T,C+4,M,z)}}function x(v,S,M,R){R<0&&v.x===1&&(a[S]=v.x-1),M.x===0&&M.z===0&&(a[S]=R/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},$o=class s extends Ss{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},fh=new I,dh=new I,qf=new I,ph=new Gs,Qo=class extends be{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(gr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,p=[];for(let d=0;d<l;d+=3){a?(c[0]=a.getX(d),c[1]=a.getX(d+1),c[2]=a.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:x,b:m,c:g}=ph;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),ph.getNormal(qf),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let S=(v+1)%3,M=u[v],R=u[S],A=ph[h[v]],_=ph[h[S]],T=`${M}_${R}`,P=`${R}_${M}`,C=f.get(P);C?(qf.dot(C.normal)<=r&&(p.push(A.x,A.y,A.z),p.push(_.x,_.y,_.z)),f.set(P,null)):f.has(T)||f.set(T,{index0:c[v],index1:c[S],normal:qf.clone()})}}for(let d of f.values())if(d){let{index0:x,index1:m}=d;fh.fromBufferAttribute(o,x),dh.fromBufferAttribute(o,m),p.push(fh.x,fh.y,fh.z),p.push(dh.x,dh.y,dh.z)}this.setAttribute("position",new ne(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,p=(a-h)/f;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Rt:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,i=[],r=[],a=[],o=new I,l=new Ee;for(let p=0;p<=t;p++){let d=p/t;i[p]=this.getTangentAt(d,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(Ae(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,d))}a[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(Ae(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(i[d],p*d)),a[d].crossVectors(i[d],r[d])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Rr=class extends li{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Rt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},tl=class extends Rr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function rp(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,i(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var ym=new I,Mm=new I,Yf=new rp,Zf=new rp,Jf=new rp,Vi=class extends li{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Mm.subVectors(i[0],i[1]).add(i[0]),c=Mm);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(ym.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ym),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),d<1e-4&&(d=x),m<1e-4&&(m=x),Yf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,d,x,m),Zf.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,d,x,m),Jf.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,d,x,m)}else this.curveType==="catmullrom"&&(Yf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Zf.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Jf.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Yf.calc(l),Zf.calc(l),Jf.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Sm(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function t_(s,t){let e=1-s;return e*e*t}function e_(s,t){return 2*(1-s)*s*t}function n_(s,t){return s*s*t}function Po(s,t,e,n){return t_(s,t)+e_(s,e)+n_(s,n)}function i_(s,t){let e=1-s;return e*e*e*t}function s_(s,t){let e=1-s;return 3*e*e*s*t}function r_(s,t){return 3*(1-s)*s*s*t}function a_(s,t){return s*s*s*t}function Lo(s,t,e,n,i){return i_(s,t)+s_(s,e)+r_(s,n)+a_(s,i)}var Da=class extends li{constructor(t=new Rt,e=new Rt,n=new Rt,i=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Rt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lo(t,i.x,r.x,a.x,o.x),Lo(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},el=class extends li{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lo(t,i.x,r.x,a.x,o.x),Lo(t,i.y,r.y,a.y,o.y),Lo(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Na=class extends li{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends li{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends li{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Po(t,i.x,r.x,a.x),Po(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends li{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Po(t,i.x,r.x,a.x),Po(t,i.y,r.y,a.y),Po(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Sm(o,l.x,c.x,h.x,u.x),Sm(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Rt().fromArray(i))}return this}},Xh=Object.freeze({__proto__:null,ArcCurve:tl,CatmullRomCurve3:Vi,CubicBezierCurve:Da,CubicBezierCurve3:el,EllipseCurve:Rr,LineCurve:Na,LineCurve3:nl,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:Fa,SplineCurve:za}),il=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Xh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ys=class extends il{constructor(t){super(),this.type="Path",this.currentPoint=new Rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Na(this.currentPoint.clone(),new Rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Ua(this.currentPoint.clone(),new Rt(t,e),new Rt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Da(this.currentPoint.clone(),new Rt(t,e),new Rt(n,i),new Rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new za(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Rr(t,e,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},bi=class extends Ys{constructor(t){super(t),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ys().fromJSON(i))}return this}};function o_(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=j0(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=f_(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let f=e;f<i;f+=e){let p=s[f],d=s[f+1];p<o&&(o=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return sl(r,a,e,o,l,c,0),a}function j0(s,t,e,n,i){let r;if(i===b_(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=bm(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=bm(a/n|0,s[a],s[a+1],r);return r&&Oa(r,r.next)&&(al(r),r=r.next),r}function Cr(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Oa(e,e.next)||hn(e.prev,e,e.next)===0)){if(al(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function sl(s,t,e,n,i,r,a){if(!s)return;!a&&r&&x_(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?c_(s,n,i,r):l_(s)){t.push(l.i,s.i,c.i),al(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=h_(Cr(s),t),sl(s,t,e,n,i,r,2)):a===2&&u_(s,t,e,n,i,r):sl(Cr(s),t,e,n,i,r,1);break}}}function l_(s){let t=s.prev,e=s,n=s.next;if(hn(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),f=Math.max(i,r,a),p=Math.max(o,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&Eo(i,o,r,l,a,c,d.x,d.y)&&hn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function c_(s,t,e,n){let i=s.prev,r=s,a=s.next;if(hn(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,f=a.y,p=Math.min(o,l,c),d=Math.min(h,u,f),x=Math.max(o,l,c),m=Math.max(h,u,f),g=rd(p,d,t,e,n),v=rd(x,m,t,e,n),S=s.prevZ,M=s.nextZ;for(;S&&S.z>=g&&M&&M.z<=v;){if(S.x>=p&&S.x<=x&&S.y>=d&&S.y<=m&&S!==i&&S!==a&&Eo(o,h,l,u,c,f,S.x,S.y)&&hn(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=p&&M.x<=x&&M.y>=d&&M.y<=m&&M!==i&&M!==a&&Eo(o,h,l,u,c,f,M.x,M.y)&&hn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=g;){if(S.x>=p&&S.x<=x&&S.y>=d&&S.y<=m&&S!==i&&S!==a&&Eo(o,h,l,u,c,f,S.x,S.y)&&hn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=x&&M.y>=d&&M.y<=m&&M!==i&&M!==a&&Eo(o,h,l,u,c,f,M.x,M.y)&&hn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function h_(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Oa(n,i)&&$0(n,e,e.next,i)&&rl(n,i)&&rl(i,n)&&(t.push(n.i,e.i,i.i),al(e),al(e.next),e=s=i),e=e.next}while(e!==s);return Cr(e)}function u_(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&y_(a,o)){let l=Q0(a,o);a=Cr(a,a.next),l=Cr(l,l.next),sl(a,t,e,n,i,r,0),sl(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function f_(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=j0(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(v_(c))}i.sort(d_);for(let r=0;r<i.length;r++)e=p_(i[r],e);return e}function d_(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function p_(s,t){let e=m_(s,t);if(!e)return t;let n=Q0(e,s);return Cr(n,n.next),Cr(e,e.next)}function m_(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Oa(s,e))return e;do{if(Oa(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&K0(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);rl(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&g_(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function g_(s,t){return hn(s.prev,s,t.prev)<0&&hn(t.next,s,s.next)<0}function x_(s,t,e,n){let i=s;do i.z===0&&(i.z=rd(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,__(i)}function __(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function rd(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function v_(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function K0(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Eo(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&K0(s,t,e,n,i,r,a,o)}function y_(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!M_(s,t)&&(rl(s,t)&&rl(t,s)&&S_(s,t)&&(hn(s.prev,s,t.prev)||hn(s,t.prev,t))||Oa(s,t)&&hn(s.prev,s,s.next)>0&&hn(t.prev,t,t.next)>0)}function hn(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Oa(s,t){return s.x===t.x&&s.y===t.y}function $0(s,t,e,n){let i=gh(hn(s,t,e)),r=gh(hn(s,t,n)),a=gh(hn(e,n,s)),o=gh(hn(e,n,t));return!!(i!==r&&a!==o||i===0&&mh(s,e,t)||r===0&&mh(s,n,t)||a===0&&mh(e,s,n)||o===0&&mh(e,t,n))}function mh(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function gh(s){return s>0?1:s<0?-1:0}function M_(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&$0(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function rl(s,t){return hn(s.prev,s,s.next)<0?hn(s,t,s.next)>=0&&hn(s,s.prev,t)>=0:hn(s,t,s.prev)<0||hn(s,s.next,t)<0}function S_(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Q0(s,t){let e=ad(s.i,s.x,s.y),n=ad(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bm(s,t,e,n){let i=ad(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function al(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ad(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function b_(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var od=class{static triangulate(t,e,n=2){return o_(t,e,n)}},Si=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];wm(t),Tm(n,t);let a=t.length;e.forEach(wm);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Tm(n,e[l]);let o=od.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wm(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Tm(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var bs=class s extends be{constructor(t=new bi([new Rt(.5,.5),new Rt(-.5,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ne(i,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:w_,S,M=!1,R,A,_,T;if(g){S=g.getSpacedPoints(h),M=!0,f=!1;let yt=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(h,yt),A=new I,_=new I,T=new I}f||(m=0,p=0,d=0,x=0);let P=o.extractPoints(c),C=P.shape,z=P.holes;!Si.isClockWise(C)&&(C=C.reverse());for(let yt=0,Xt=z.length;yt<Xt;yt++){let zt=z[yt];Si.isClockWise(zt)&&(z[yt]=zt.reverse())}function V(yt){let zt=10000000000000001e-36,O=yt[0];for(let b=1;b<=yt.length;b++){let N=b%yt.length,F=yt[N],q=F.x-O.x,et=F.y-O.y,J=q*q+et*et,L=Math.max(Math.abs(F.x),Math.abs(F.y),Math.abs(O.x),Math.abs(O.y)),Et=zt*L*L;if(J<=Et){yt.splice(N,1),b--;continue}O=F}}V(C),z.forEach(V);let $=z.length,at=C;for(let yt=0;yt<$;yt++){let Xt=z[yt];C=C.concat(Xt)}function dt(yt,Xt,zt){return Xt||_e("ExtrudeGeometry: vec does not exist"),yt.clone().addScaledVector(Xt,zt)}let nt=C.length;function _t(yt,Xt,zt){let O,b,N,F=yt.x-Xt.x,q=yt.y-Xt.y,et=zt.x-yt.x,J=zt.y-yt.y,L=F*F+q*q,Et=F*J-q*et;if(Math.abs(Et)>Number.EPSILON){let ct=Math.sqrt(L),mt=Math.sqrt(et*et+J*J),Y=Xt.x-q/ct,W=Xt.y+F/ct,Q=zt.x-J/mt,H=zt.y+et/mt,w=((Q-Y)*J-(H-W)*et)/(F*J-q*et);O=Y+F*w-yt.x,b=W+q*w-yt.y;let y=O*O+b*b;if(y<=2)return new Rt(O,b);N=Math.sqrt(y/2)}else{let ct=!1;F>Number.EPSILON?et>Number.EPSILON&&(ct=!0):F<-Number.EPSILON?et<-Number.EPSILON&&(ct=!0):Math.sign(q)===Math.sign(J)&&(ct=!0),ct?(O=-q,b=F,N=Math.sqrt(L)):(O=F,b=q,N=Math.sqrt(L/2))}return new Rt(O/N,b/N)}let pt=[];for(let yt=0,Xt=at.length,zt=Xt-1,O=yt+1;yt<Xt;yt++,zt++,O++)zt===Xt&&(zt=0),O===Xt&&(O=0),pt[yt]=_t(at[yt],at[zt],at[O]);let St=[],Bt,se=pt.concat();for(let yt=0,Xt=$;yt<Xt;yt++){let zt=z[yt];Bt=[];for(let O=0,b=zt.length,N=b-1,F=O+1;O<b;O++,N++,F++)N===b&&(N=0),F===b&&(F=0),Bt[O]=_t(zt[O],zt[N],zt[F]);St.push(Bt),se=se.concat(Bt)}let ve;if(m===0)ve=Si.triangulateShape(at,z);else{let yt=[],Xt=[];for(let zt=0;zt<m;zt++){let O=zt/m,b=p*Math.cos(O*Math.PI/2),N=d*Math.sin(O*Math.PI/2)+x;for(let F=0,q=at.length;F<q;F++){let et=dt(at[F],pt[F],N);ce(et.x,et.y,-b),O===0&&yt.push(et)}for(let F=0,q=$;F<q;F++){let et=z[F];Bt=St[F];let J=[];for(let L=0,Et=et.length;L<Et;L++){let ct=dt(et[L],Bt[L],N);ce(ct.x,ct.y,-b),O===0&&J.push(ct)}O===0&&Xt.push(J)}}ve=Si.triangulateShape(yt,Xt)}let U=ve.length,Gt=d+x;for(let yt=0;yt<nt;yt++){let Xt=f?dt(C[yt],se[yt],Gt):C[yt];M?(_.copy(R.normals[0]).multiplyScalar(Xt.x),A.copy(R.binormals[0]).multiplyScalar(Xt.y),T.copy(S[0]).add(_).add(A),ce(T.x,T.y,T.z)):ce(Xt.x,Xt.y,0)}for(let yt=1;yt<=h;yt++)for(let Xt=0;Xt<nt;Xt++){let zt=f?dt(C[Xt],se[Xt],Gt):C[Xt];M?(_.copy(R.normals[yt]).multiplyScalar(zt.x),A.copy(R.binormals[yt]).multiplyScalar(zt.y),T.copy(S[yt]).add(_).add(A),ce(T.x,T.y,T.z)):ce(zt.x,zt.y,u/h*yt)}for(let yt=m-1;yt>=0;yt--){let Xt=yt/m,zt=p*Math.cos(Xt*Math.PI/2),O=d*Math.sin(Xt*Math.PI/2)+x;for(let b=0,N=at.length;b<N;b++){let F=dt(at[b],pt[b],O);ce(F.x,F.y,u+zt)}for(let b=0,N=z.length;b<N;b++){let F=z[b];Bt=St[b];for(let q=0,et=F.length;q<et;q++){let J=dt(F[q],Bt[q],O);M?ce(J.x,J.y+S[h-1].y,S[h-1].x+zt):ce(J.x,J.y,u+zt)}}}re(),le();function re(){let yt=i.length/3;if(f){let Xt=0,zt=nt*Xt;for(let O=0;O<U;O++){let b=ve[O];st(b[2]+zt,b[1]+zt,b[0]+zt)}Xt=h+m*2,zt=nt*Xt;for(let O=0;O<U;O++){let b=ve[O];st(b[0]+zt,b[1]+zt,b[2]+zt)}}else{for(let Xt=0;Xt<U;Xt++){let zt=ve[Xt];st(zt[2],zt[1],zt[0])}for(let Xt=0;Xt<U;Xt++){let zt=ve[Xt];st(zt[0]+nt*h,zt[1]+nt*h,zt[2]+nt*h)}}n.addGroup(yt,i.length/3-yt,0)}function le(){let yt=i.length/3,Xt=0;kt(at,Xt),Xt+=at.length;for(let zt=0,O=z.length;zt<O;zt++){let b=z[zt];kt(b,Xt),Xt+=b.length}n.addGroup(yt,i.length/3-yt,1)}function kt(yt,Xt){let zt=yt.length;for(;--zt>=0;){let O=zt,b=zt-1;b<0&&(b=yt.length-1);for(let N=0,F=h+m*2;N<F;N++){let q=nt*N,et=nt*(N+1),J=Xt+O+q,L=Xt+b+q,Et=Xt+b+et,ct=Xt+O+et;$t(J,L,Et,ct)}}}function ce(yt,Xt,zt){l.push(yt),l.push(Xt),l.push(zt)}function st(yt,Xt,zt){Zt(yt),Zt(Xt),Zt(zt);let O=i.length/3,b=v.generateTopUV(n,i,O-3,O-2,O-1);Fe(b[0]),Fe(b[1]),Fe(b[2])}function $t(yt,Xt,zt,O){Zt(yt),Zt(Xt),Zt(O),Zt(Xt),Zt(zt),Zt(O);let b=i.length/3,N=v.generateSideWallUV(n,i,b-6,b-3,b-2,b-1);Fe(N[0]),Fe(N[1]),Fe(N[3]),Fe(N[1]),Fe(N[2]),Fe(N[3])}function Zt(yt){i.push(l[yt*3+0]),i.push(l[yt*3+1]),i.push(l[yt*3+2])}function Fe(yt){r.push(yt.x),r.push(yt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return T_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Xh[i.type]().fromJSON(i)),new s(n,t.options)}},w_={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Rt(r,a),new Rt(o,l),new Rt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],p=t[i*3+1],d=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Rt(a,1-l),new Rt(c,1-u),new Rt(f,1-d),new Rt(x,1-g)]:[new Rt(o,1-l),new Rt(h,1-u),new Rt(p,1-d),new Rt(m,1-g)]}};function T_(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ir=class s extends Ss{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ol=class s extends be{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ae(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new I,f=new Rt,p=new I,d=new I,x=new I,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,p.x=g*1,p.y=-m,p.z=g*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(d)}for(let v=0;v<=e;v++){let S=n+v*h*i,M=Math.sin(S),R=Math.cos(S);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*M,u.y=t[A].y,u.z=t[A].x*R,a.push(u.x,u.y,u.z),f.x=v/e,f.y=A/(t.length-1),o.push(f.x,f.y);let _=l[3*A+0]*M,T=l[3*A+1],P=l[3*A+0]*R;c.push(_,T,P)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){let M=S+v*t.length,R=M,A=M+t.length,_=M+t.length+1,T=M+1;r.push(R,A,T),r.push(_,T,A)}this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("uv",new ne(o,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Ba=class s extends Ss{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},_n=class s extends be{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,p=[],d=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*f-a;for(let S=0;S<c;S++){let M=S*u-r;d.push(M,-v,0),x.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let S=v+c*g,M=v+c*(g+1),R=v+1+c*(g+1),A=v+1+c*g;p.push(S,M,A),p.push(M,R,A)}this.setIndex(p),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ll=class s extends be{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/i,p=new I,d=new Rt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/e+1)/2,d.y=(p.y/e+1)/2,h.push(d.x,d.y)}u+=f}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let v=g+m,S=v,M=v+n+1,R=v+n+2,A=v+1;o.push(S,M,A),o.push(M,R,A)}}this.setIndex(o),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},cl=class s extends be{constructor(t=new bi([new Rt(0,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ne(i,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(a,2));function c(h){let u=i.length/3,f=h.extractPoints(e),p=f.shape,d=f.holes;Si.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let v=d[m];Si.isClockWise(v)===!0&&(d[m]=v.reverse())}let x=Si.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let v=d[m];p=p.concat(v)}for(let m=0,g=p.length;m<g;m++){let v=p[m];i.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){let v=x[m],S=v[0]+u,M=v[1]+u,R=v[2]+u;n.push(S,M,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return A_(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function A_(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Zs=class s extends be{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,f=new I,p=[],d=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],S=g/n,M=a+S*o,R=t*Math.cos(M),A=Math.sqrt(t*t-R*R),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let P=T/e,C=i+P*r;u.x=-A*Math.cos(C),u.y=R,u.z=A*Math.sin(C),d.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(P+_,1-S),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let S=h[g][v+1],M=h[g][v],R=h[g+1][v],A=h[g+1][v+1];(g!==0||a>0)&&p.push(S,M,A),(g!==n-1||l<Math.PI)&&p.push(M,R,A)}this.setIndex(p),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},hl=class s extends Ss{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Pr=class s extends be{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],f=new I,p=new I,d=new I;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=i;g++){let v=g/i*r;p.x=(t+e*Math.cos(m))*Math.cos(v),p.y=(t+e*Math.cos(m))*Math.sin(v),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(g/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,v=(i+1)*(x-1)+m-1,S=(i+1)*(x-1)+m,M=(i+1)*x+m;l.push(g,v,M),l.push(v,S,M)}this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ul=class s extends be{constructor(t=1,e=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new I,f=new I,p=new I,d=new I,x=new I,m=new I,g=new I;for(let S=0;S<=n;++S){let M=S/n*r*Math.PI*2;v(M,r,a,t,p),v(M+.01,r,a,t,d),m.subVectors(d,p),g.addVectors(d,p),x.crossVectors(m,g),g.crossVectors(x,m),x.normalize(),g.normalize();for(let R=0;R<=i;++R){let A=R/i*Math.PI*2,_=-e*Math.cos(A),T=e*Math.sin(A);u.x=p.x+(_*g.x+T*x.x),u.y=p.y+(_*g.y+T*x.y),u.z=p.z+(_*g.z+T*x.z),l.push(u.x,u.y,u.z),f.subVectors(u,p).normalize(),c.push(f.x,f.y,f.z),h.push(S/n),h.push(R/i)}}for(let S=1;S<=n;S++)for(let M=1;M<=i;M++){let R=(i+1)*(S-1)+(M-1),A=(i+1)*S+(M-1),_=(i+1)*S+M,T=(i+1)*(S-1)+M;o.push(R,A,T),o.push(A,_,T)}this.setIndex(o),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2));function v(S,M,R,A,_){let T=Math.cos(S),P=Math.sin(S),C=R/M*S,z=Math.cos(C);_.x=A*(2+z)*.5*T,_.y=A*(2+z)*P*.5,_.z=A*Math.sin(C)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},ws=class s extends be{constructor(t=new Fa(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new Rt,h=new I,u=[],f=[],p=[],d=[];x(),this.setIndex(d),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(p,2));function x(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),v(),g()}function m(S){h=t.getPointAt(S/e,h);let M=a.normals[S],R=a.binormals[S];for(let A=0;A<=i;A++){let _=A/i*Math.PI*2,T=Math.sin(_),P=-Math.cos(_);l.x=P*M.x+T*R.x,l.y=P*M.y+T*R.y,l.z=P*M.z+T*R.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=e;S++)for(let M=1;M<=i;M++){let R=(i+1)*(S-1)+(M-1),A=(i+1)*S+(M-1),_=(i+1)*S+M,T=(i+1)*(S-1)+M;d.push(R,A,T),d.push(A,_,T)}}function v(){for(let S=0;S<=e;S++)for(let M=0;M<=i;M++)c.x=S/e,c.y=M/i,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Xh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},fl=class extends be{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new I,r=new I;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,p=u.count;for(let d=f,x=Math.min(o.count,f+p);d<x;d+=3)for(let m=0;m<3;m++){let g=o.getX(d+m),v=o.getX(d+(m+1)%3);i.fromBufferAttribute(a,g),r.fromBufferAttribute(a,v),Am(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),Am(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new ne(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Am(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var Em=Object.freeze({__proto__:null,BoxGeometry:Ws,CapsuleGeometry:Er,CircleGeometry:Ko,ConeGeometry:qs,CylinderGeometry:Xs,DodecahedronGeometry:$o,EdgesGeometry:Qo,ExtrudeGeometry:bs,IcosahedronGeometry:Ir,LatheGeometry:ol,OctahedronGeometry:Ba,PlaneGeometry:_n,PolyhedronGeometry:Ss,RingGeometry:ll,ShapeGeometry:cl,SphereGeometry:Zs,TetrahedronGeometry:hl,TorusGeometry:Pr,TorusKnotGeometry:ul,TubeGeometry:ws,WireframeGeometry:fl}),dl=class extends Sn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ft(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Xr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Rm(i))i.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Rm(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function qn(s){let t={};for(let e=0;e<s.length;e++){let n=Xr(s[e]);for(let i in n)t[i]=n[i]}return t}function Rm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function E_(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ap(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:We.workingColorSpace}var op={clone:Xr,merge:qn},R_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends Sn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R_,this.fragmentShader=C_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xr(t.uniforms),this.uniformsGroups=E_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ft().setHex(i.value);break;case"v2":this.uniforms[n].value=new Rt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new I().fromArray(i.value);break;case"v4":this.uniforms[n].value=new qe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ie().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ga=class extends vn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ka=class extends Sn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=os,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pl=class extends ka{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ae(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},ml=class extends Sn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ft(16777215),this.specular=new Ft(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=os,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Ka,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Lr=class extends Sn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ft(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=os,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gl=class extends Sn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=os,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},xl=class extends Sn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=os,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Ka,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Va=class extends Sn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ha=class extends Sn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},_l=class extends Sn{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ft(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=os,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}},vl=class extends Fn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Fi(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function _a(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function tg(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function ld(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let l=0;l!==t;++l)i[a++]=s[o+l]}return i}function eg(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}function I_(s,t,e,n,i=30){let r=s.clone();r.name=t;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],f=[];for(let p=0;p<c.times.length;++p){let d=c.times[p]*i;if(!(d<e||d>=n)){u.push(c.times[p]);for(let x=0;x<h;++x)f.push(c.values[p*h+x])}}u.length!==0&&(c.times=Fi(u,c.times.constructor),c.values=Fi(f,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function P_(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let a=0;a<i;++a){let o=e.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,p=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=p/3);let d=o.times.length-1,x;if(r<=o.times[0]){let g=h,v=u-h;x=o.values.slice(g,v)}else if(r>=o.times[d]){let g=d*u+h,v=g+u-h;x=o.values.slice(g,v)}else{let g=o.createInterpolant();g.evaluate(r),x=g.resultBuffer.slice()}l==="quaternion"&&new xn().fromArray(x).normalize().conjugate().toArray(x);let m=c.times.length;for(let g=0;g<m;++g)if(l==="quaternion")for(let v=0;v<p;v+=4){let S=g*p+v;xn.multiplyQuaternionsFlat(c.values,S,x,0,c.values,S)}else{let v=g*p+f,S=p-f*2;for(let M=0;M<S;++M)c.values[v+M]-=x[M]}}return s.blendMode=tf,s}var qh=class{static convertArray(t,e){return Fi(t,e)}static isTypedArray(t){return V0(t)}static hasTangents(t){return _a(t)}static getKeyframeOrder(t){return tg(t)}static sortedArray(t,e,n){return ld(t,e,n)}static flattenJSON(t,e,n,i){eg(t,e,n,i)}static subclip(t,e,n,i,r=30){return I_(t,e,n,i,r)}static makeClipAdditive(t,e=0,n=t,i=30){return P_(t,e,n,i)}},Ts=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yl=class extends Ts{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fs,endingEnd:Fs}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case zs:r=t,o=2*e-n;break;case ba:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zs:a=t,l=2*n-e;break;case ba:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-e)/(i-e),x=d*d,m=x*d,g=-f*m+2*f*x-f*d,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*d+1,S=(-1-p)*m+(1.5+p)*x+.5*d,M=p*m-p*x;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+v*a[c+R]+S*a[l+R]+M*a[u+R];return r}},Wa=class extends Ts{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Ml=class extends Ts{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Sl=class extends Ts{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-e)/(i-e),x=1-d;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*d;return r}let f=o*2,p=t-1;for(let d=0;d!==o;++d){let x=a[c+d],m=a[l+d],g=p*f+d*2,v=u[g],S=u[g+1],M=t*f+d*2,R=h[M],A=h[M+1],_=D_(n,e,v,R,i);r[d]=ng(_,x,S,A,m)}return r}};function ng(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function L_(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function D_(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=ng(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=L_(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Qn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fi(e,this.TimeBufferType),this.values=Fi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fi(t.times,Array),values:Fi(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),_a(t.settings)&&(n.settings={inTangents:Fi(t.settings.inTangents,Array),outTangents:Fi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Sl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Sa:e=this.InterpolantFactoryMethodDiscrete;break;case Go:e=this.InterpolantFactoryMethodLinear;break;case Ro:e=this.InterpolantFactoryMethodSmooth;break;case Rh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ae("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sa;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return Ro;case this.InterpolantFactoryMethodBezier:return Rh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;_a(this.settings)&&(Cm(this.settings.inTangents,t),Cm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;_a(this.settings)&&(Im(this.settings.inTangents,t),Im(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(_e("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(_e("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){_e("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){_e("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&V0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){_e("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ro,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,f=u-n,p=u+n;for(let d=0;d!==n;++d){let x=e[u+d];if(x!==e[f+d]||x!==e[p+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,_a(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Cm(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Im(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Go;var is=class extends Qn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Sa;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends Qn{constructor(t,e,n,i){super(t,e,n,i)}};Xa.prototype.ValueTypeName="color";var Dr=class extends Qn{constructor(t,e,n,i){super(t,e,n,i)}};Dr.prototype.ValueTypeName="number";var bl=class extends Ts{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)xn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Nr=class extends Qn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Qn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Sa;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends Qn{constructor(t,e,n,i){super(t,e,n,i)}};qa.prototype.ValueTypeName="vector";var Js=class{constructor(t="",e=-1,n=[],i=Sc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Ei(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(U_(n[a]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(Qn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=tg(l);l=ld(l,1,h),c=ld(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Dr(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function N_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Dr;case"vector":case"vector2":case"vector3":case"vector4":return qa;case"color":return Xa;case"quaternion":return Nr;case"bool":case"boolean":return is;case"string":return ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function U_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=N_(s.type);if(s.times===void 0){let n=[],i=[];eg(s.keys,n,i,"value"),s.times=n,s.values=i}let e;return t.parse!==void 0?e=t.parse(s):e=new t(s.name,s.times,s.values,s.interpolation),_a(s.settings)&&(e.settings={inTangents:Fi(s.settings.inTangents,Float32Array),outTangents:Fi(s.settings.outTangents,Float32Array)}),e}var zi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Pm(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Pm(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Pm(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ya=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lp=new Ya,On=class{constructor(t){this.manager=t!==void 0?t:lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};On.DEFAULT_MATERIAL_NAME="__DEFAULT";var xs={},cd=class extends Error{constructor(t,e){super(t),this.response=e}},wi=class extends On{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=zi.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(xs[t]!==void 0){xs[t].push({onLoad:e,onProgress:n,onError:i});return}xs[t]=[],xs[t].push({onLoad:e,onProgress:n,onError:i});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ae("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=xs[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,d=p!==0,x=0,m=new ReadableStream({start(g){v();function v(){u.read().then(({done:S,value:M})=>{if(S)g.close();else{x+=M.byteLength;let R=new ProgressEvent("progress",{lengthComputable:d,loaded:x,total:p});for(let A=0,_=h.length;A<_;A++){let T=h[A];T.onProgress&&T.onProgress(R)}g.enqueue(M),v()}},S=>{g.error(S)})}}});return new Response(m)}else throw new cd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(d=>p.decode(d))}}}).then(c=>{zi.add(`file:${t}`,c);let h=xs[t];delete xs[t];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=xs[t];if(h===void 0)throw this.manager.itemError(t),c;delete xs[t];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Yh=class extends On{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new wi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):_e(l),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=Js.parse(t[n]);e.push(i)}return e}},Zh=class extends On{constructor(t){super(t)}load(t,e,n,i){let r=this,a=[],o=new Ar,l=new wi(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(t[u],function(f){let p=r.parse(f,!0);a[u]={width:p.width,height:p.height,format:p.format,mipmaps:p.mipmaps},c+=1,c===6&&(p.mipmapCount===1&&(o.minFilter=Xe),o.image=a,o.format=p.format,o.needsUpdate=!0,e&&e(o))},n,i)}if(Array.isArray(t))for(let u=0,f=t.length;u<f;++u)h(u);else l.load(t,function(u){let f=r.parse(u,!0);if(f.isCubemap){let p=f.mipmaps.length/f.mipmapCount;for(let d=0;d<p;d++){a[d]={mipmaps:[]};for(let x=0;x<f.mipmapCount;x++)a[d].mipmaps.push(f.mipmaps[d*f.mipmapCount+x]),a[d].format=f.format,a[d].width=f.width,a[d].height=f.height}o.image=a}else o.image.width=f.width,o.image.height=f.height,o.mipmaps=f.mipmaps;f.mipmapCount===1&&(o.minFilter=Xe),o.format=f.format,o.needsUpdate=!0,e&&e(o)},n,i);return o}},fa=new WeakMap,js=class extends On{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=zi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=fa.get(a);u===void 0&&(u=[],fa.set(a,u)),u.push({onLoad:e,onError:i})}return a}let o=Aa("img");function l(){h(),e&&e(this);let u=fa.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}fa.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),zi.remove(`image:${t}`);let f=fa.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(u)}fa.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),zi.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},Jh=class extends On{constructor(t){super(t)}load(t,e,n,i){let r=new Hs;r.colorSpace=on;let a=new js(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(t[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}},jh=class extends On{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new Cn,o=new wi(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):_e(h);return}r._applyTexData(a,c),e&&e(a,c)},n,i),a}createDataTexture(t){let e=new Cn;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:Kn,t.wrapT=e.wrapT!==void 0?e.wrapT:Kn,t.magFilter=e.magFilter!==void 0?e.magFilter:Xe,t.minFilter=e.minFilter!==void 0?e.minFilter:Xe,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=as),e.mipmapCount===1&&(t.minFilter=Xe),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Kh=class extends On{constructor(t){super(t)}load(t,e,n,i){let r=new pn,a=new js(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Hi=class extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Wi=class extends Hi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},jf=new Ee,Lm=new I,Dm=new I,Ur=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Lm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lm),Dm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){jf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(jf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Os||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(jf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xh=new I,_h=new xn,Qi=new I,Fr=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xh,_h,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xh,_h,Qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(xh,_h,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xh,_h,Qi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ns=new I,Nm=new Rt,Um=new Rt,ln=class extends Fr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ns.x,Ns.y).multiplyScalar(-t/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ns.x,Ns.y).multiplyScalar(-t/Ns.z)}getViewSize(t,e){return this.getViewBounds(t,Nm,Um),e.subVectors(Um,Nm)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hd=class extends Ur{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=_r*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},wl=class extends Hi{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new hd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},ud=class extends Ur{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},Tl=class extends Hi{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ud}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},zr=class extends Fr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fd=class extends Ur{constructor(){super(new zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xi=class extends Hi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new fd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Al=class extends Hi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},El=class extends Hi{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t,e){return super.copy(t,e),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},Za=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new I)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*i),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*n),e.addScaledVector(a[4],1.092548*(n*i)),e.addScaledVector(a[5],1.092548*(i*r)),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],1.092548*(n*r)),e.addScaledVector(a[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],2*.511664*i),e.addScaledVector(a[2],2*.511664*r),e.addScaledVector(a[3],2*.511664*n),e.addScaledVector(a[4],2*.429043*n*i),e.addScaledVector(a[5],2*.429043*i*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],2*.429043*n*r),e.addScaledVector(a[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},Rl=class extends Hi{constructor(t=new Za,e=1){super(void 0,e),zn('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=t}copy(t,e){return super.copy(t,e),this.sh.copy(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},Fm={},Cl=class s extends On{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,a=new wi(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):_e(l),r.manager.itemError(t)}},n,i)}parse(t){let e=this.createMaterialFromType(t.type);return e.fromJSON(t,this.textures),e}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let n={ShadowMaterial:dl,SpriteMaterial:Vs,RawShaderMaterial:Ga,ShaderMaterial:vn,PointsMaterial:es,MeshPhysicalMaterial:pl,MeshStandardMaterial:ka,MeshPhongMaterial:ml,MeshToonMaterial:Lr,MeshNormalMaterial:gl,MeshLambertMaterial:xl,MeshDepthMaterial:Va,MeshDistanceMaterial:Ha,MeshBasicMaterial:bn,MeshMatcapMaterial:_l,LineDashedMaterial:vl,LineBasicMaterial:Fn,Material:Sn,...Fm}[t],i;return n===void 0?(zn(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),i=new Sn):i=new n,i}static registerMaterial(t,e){Fm[t]=e}},Ja=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Or=class extends be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Il=class extends ks{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Pl=class extends On{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new wi(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):_e(l),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(p,d){if(e[d]!==void 0)return e[d];let m=p.interleavedBuffers[d],g=r(p,m.buffer),v=xa(m.type,g),S;return m.isInstancedInterleavedBuffer?S=new Il(v,m.stride,m.meshPerAttribute):S=new ks(v,m.stride),S.uuid=m.uuid,m.usage!==void 0&&S.setUsage(m.usage),e[d]=S,S}function r(p,d){if(n[d]!==void 0)return n[d];let m=p.arrayBuffers[d],g=new Uint32Array(m).buffer;return n[d]=g,g}let a=t.isInstancedBufferGeometry?new Or:new be;t.isInstancedBufferGeometry&&typeof t.instanceCount=="number"&&(a.instanceCount=t.instanceCount);let o=t.data.index;if(o!==void 0){let p=xa(o.type,o.array);a.setIndex(new Ce(p,1))}let l=t.data.attributes;for(let p in l){let d=l[p],x;if(d.isInterleavedBufferAttribute){let m=i(t.data,d.data);x=new ys(m,d.itemSize,d.offset,d.normalized)}else{let m=xa(d.type,d.array);d.isInstancedBufferAttribute?x=new pi(m,d.itemSize,d.normalized,d.meshPerAttribute):x=new Ce(m,d.itemSize,d.normalized)}d.name!==void 0&&(x.name=d.name),d.usage!==void 0&&x.setUsage(d.usage),d.gpuType!==void 0&&(x.gpuType=d.gpuType),a.setAttribute(p,x)}let c=t.data.morphAttributes;if(c)for(let p in c){let d=c[p],x=[];for(let m=0,g=d.length;m<g;m++){let v=d[m],S;if(v.isInterleavedBufferAttribute){let M=i(t.data,v.data);S=new ys(M,v.itemSize,v.offset,v.normalized)}else{let M=xa(v.type,v.array);S=new Ce(M,v.itemSize,v.normalized)}v.name!==void 0&&(S.name=v.name),v.usage!==void 0&&S.setUsage(v.usage),v.gpuType!==void 0&&(S.gpuType=v.gpuType),x.push(S)}a.morphAttributes[p]=x}t.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let u=t.data.groups||t.data.drawcalls||t.data.offsets;if(u!==void 0)for(let p=0,d=u.length;p!==d;++p){let x=u[p],m=x.count===null?1/0:x.count;a.addGroup(x.start,m,x.materialIndex)}let f=t.data.boundingSphere;return f!==void 0&&(a.boundingSphere=new Mn().fromJSON(f)),t.name&&(a.name=t.name),t.userData&&(a.userData=t.userData),a}},Kf={},$h=class extends On{constructor(t){super(t)}load(t,e,n,i){let r=this,a=this.path===""?Ja.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;let o=new wi(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),_e("ObjectLoader: Can't parse "+t+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),_e("ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?Ja.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new wi(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(t,e),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+t+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(o)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),a=this.parseImages(t.images,function(){e!==void 0&&e(c)}),o=this.parseTextures(t.textures,a),l=this.parseMaterials(t.materials,o),c=this.parseObject(t.object,r,l,o,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let u=!1;for(let f in a)if(a[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,i,o,a,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(t,e){Kf[t]=e}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new bi().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=new qo().fromJSON(t[r],i);n[o.uuid]=o}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new Pl;for(let r=0,a=t.length;r<a;r++){let o,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in Em?o=Em[l.type].fromJSON(l,e):l.type in Kf?o=Kf[l.type].fromJSON(l,e):ae(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new Cl;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){let l=t[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=Js.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:xa(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new Ya(e);r=new js(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let u=t[c],f=u.url;if(Array.isArray(f)){let p=[];for(let d=0,x=f.length;d<x;d++){let m=f[d],g=o(m);g!==null&&(g instanceof HTMLImageElement?p.push(g):p.push(new Cn(g.data,g.width,g.height)))}i[u.uuid]=new di(p)}else{let p=o(u.url);i[u.uuid]=new di(p)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:xa(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){i=new js(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){let l=t[a],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u],d=await r(p);d!==null&&(d instanceof HTMLImageElement?h.push(d):h.push(new Cn(d.data,d.width,d.height)))}n[l.uuid]=new di(h)}else{let h=await r(l.url);n[l.uuid]=new di(h)}}}return n}parseTextures(t,e){function n(r,a){return typeof r=="number"?r:(ae("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=t[r];o.image===void 0&&ae('ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&ae("ObjectLoader: Undefined image",o.image);let l=e[o.image],c=l.data,h;Array.isArray(c)?(h=new Hs,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new Cn:h=new pn,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,F_)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],zm),h.wrapT=n(o.wrap[1],zm)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,Om)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,Om)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(t,e,n,i,r){let a;function o(f){return e[f]===void 0&&ae("ObjectLoader: Undefined geometry",f),e[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){let p=[];for(let d=0,x=f.length;d<x;d++){let m=f[d];n[m]===void 0&&ae("ObjectLoader: Undefined material",m),p.push(n[m])}return p}return n[f]===void 0&&ae("ObjectLoader: Undefined material",f),n[f]}}function c(f){return i[f]===void 0&&ae("ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(t.type){case"Scene":a=new Bi,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new Ft(t.background):a.background=c(t.background)),t.environment!==void 0&&(a.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new Ho(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new Vo(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(a.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&a.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":a=new ln(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new zr(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new Al(t.color,t.intensity);break;case"DirectionalLight":a=new Xi(t.color,t.intensity),a.target=t.target||"";break;case"PointLight":a=new Tl(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new El(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new wl(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),a.target=t.target||"",t.map!==void 0&&(a.map=c(t.map));break;case"HemisphereLight":a=new Wi(t.color,t.groundColor,t.intensity);break;case"LightProbe":let f=new Za().fromArray(t.sh);a=new Rl(f,t.intensity);break;case"SkinnedMesh":h=o(t.geometry),u=l(t.material),a=new Xo(h,u),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":h=o(t.geometry),u=l(t.material),a=new Re(h,u);break;case"InstancedMesh":h=o(t.geometry),u=l(t.material);let p=t.count,d=t.instanceMatrix,x=t.instanceColor;a=new Yo(h,u,p),a.instanceMatrix=new pi(new Float32Array(d.array),16),x!==void 0&&(a.instanceColor=new pi(new Float32Array(x.array),x.itemSize)),t.morphTexture!==void 0&&(a.morphTexture=c(t.morphTexture.uuid));break;case"BatchedMesh":h=o(t.geometry),u=l(t.material),a=new Zo(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,u),a.geometry=h,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._geometryInfo=t.geometryInfo.map(m=>{let g=null,v=null;return m.boundingBox!==void 0&&(g=new Rn().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(v=new Mn().fromJSON(m.boundingSphere)),{...m,boundingBox:g,boundingSphere:v}}),a._instanceInfo=t.instanceInfo,a._availableInstanceIds=t.availableInstanceIds.slice().sort((m,g)=>m-g),a._availableGeometryIds=t.availableGeometryIds.slice().sort((m,g)=>m-g),a._nextIndexStart=t.nextIndexStart,a._nextVertexStart=t.nextVertexStart,a._geometryCount=t.geometryCount,a._maxInstanceCount=t.maxInstanceCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._matricesTexture=c(t.matricesTexture.uuid),a._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(a._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(a.boundingSphere=new Mn().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(a.boundingBox=new Rn().fromJSON(t.boundingBox));break;case"LOD":a=new Wo;break;case"Line":a=new Gi(o(t.geometry),l(t.material));break;case"LineLoop":a=new Jo(o(t.geometry),l(t.material));break;case"LineSegments":a=new mi(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":a=new ki(o(t.geometry),l(t.material));break;case"Sprite":a=new Tr(l(t.material)),t.center!==void 0&&a.center.fromArray(t.center);break;case"Group":a=new en;break;case"Bone":a=new Ca;break;default:a=new tn}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.pivot!==void 0&&(a.pivot=new I().fromArray(t.pivot)),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate),t.up!==void 0&&a.up.fromArray(t.up),t.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),t.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=t.morphTargetInfluences.slice()),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(a.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=t.shadow.autoUpdate),t.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=t.shadow.blurSamples),t.shadow.focus!==void 0&&(a.shadow.focus=t.shadow.focus),t.shadow.aspect!==void 0&&(a.shadow.aspect=t.shadow.aspect),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.mapType!==void 0&&(a.shadow.mapType=t.shadow.mapType),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.static!==void 0&&(a.static=t.static),t.count!==void 0&&(a.count=t.count),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){let f=t.children;for(let p=0;p<f.length;p++)a.add(this.parseObject(f[p],e,n,i,r))}if(t.animations!==void 0){let f=t.animations;for(let p=0;p<f.length;p++){let d=f[p];a.animations.push(r[d])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate),t.transition!==void 0&&(a.transition=t.transition);let f=t.levels;for(let p=0;p<f.length;p++){let d=f[p],x=a.getObjectByProperty("uuid",d.object);x!==void 0&&a.addLevel(x,d.distance,d.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?ae("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new tn}})}},F_={UVMapping:Ol,CubeReflectionMapping:Ti,CubeRefractionMapping:rs,EquirectangularReflectionMapping:Vr,EquirectangularRefractionMapping:Hr},zm={RepeatWrapping:ya,ClampToEdgeWrapping:Kn,MirroredRepeatWrapping:Ma},Om={NearestFilter:nn,NearestMipmapNearestFilter:$a,NearestMipmapLinearFilter:Bl,LinearFilter:Xe,LinearMipmapNearestFilter:Yu,LinearMipmapLinearFilter:as},$f=new WeakMap,Qh=class extends On{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ae("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ae("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=zi.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{$f.has(a)===!0?(i&&i($f.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return zi.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),$f.set(l,c),zi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});zi.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},vh,ja=class{static getContext(){return vh===void 0&&(vh=new(window.AudioContext||window.webkitAudioContext)),vh}static setContext(t){vh=t}},tu=class extends On{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new wi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){try{let c=l.slice(0),h=ja.getContext(),u=t+"#decode";r.manager.itemStart(u),h.decodeAudioData(c,function(f){e(f),r.manager.itemEnd(u)}).catch(function(f){o(f),r.manager.itemEnd(u)})}catch(c){o(c)}},n,i);function o(l){i?i(l):_e(l),r.manager.itemError(t)}}},Bm=new Ee,Gm=new Ee,hr=new Ee,eu=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new ln,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new ln,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,hr.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,a=e.near*Math.tan(gr*e.fov*.5)/e.zoom,o,l;Gm.elements[12]=-i,Bm.elements[12]=i,o=-a*e.aspect+r,l=a*e.aspect+r,hr.elements[0]=2*e.near/(l-o),hr.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(hr),o=-a*e.aspect-r,l=a*e.aspect-r,hr.elements[0]=2*e.near/(l-o),hr.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(hr)}this.cameraL.matrix.copy(t.matrixWorld).multiply(Gm),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(t.matrixWorld).multiply(Bm),this.cameraR.matrixWorldNeedsUpdate=!0}},da=-90,pa=1,Br=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ln(da,pa,t,e);i.layers=this.layers,this.add(i);let r=new ln(da,pa,t,e);r.layers=this.layers,this.add(r);let a=new ln(da,pa,t,e);a.layers=this.layers,this.add(a);let o=new ln(da,pa,t,e);o.layers=this.layers,this.add(o);let l=new ln(da,pa,t,e);l.layers=this.layers,this.add(l);let c=new ln(da,pa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Ll=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Dl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=z_.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function z_(){this._document.hidden===!1&&this.reset()}var ur=new I,Qf=new xn,O_=new I,fr=new I,dr=new I,nu=class extends tn{constructor(){super(),this.type="AudioListener",this.context=ja.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Dl}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t),this._timer.update();let e=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(ur,Qf,O_),fr.set(0,0,-1).applyQuaternion(Qf),dr.set(0,1,0).applyQuaternion(Qf),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(ur.x,n),e.positionY.linearRampToValueAtTime(ur.y,n),e.positionZ.linearRampToValueAtTime(ur.z,n),e.forwardX.linearRampToValueAtTime(fr.x,n),e.forwardY.linearRampToValueAtTime(fr.y,n),e.forwardZ.linearRampToValueAtTime(fr.z,n),e.upX.linearRampToValueAtTime(dr.x,n),e.upY.linearRampToValueAtTime(dr.y,n),e.upZ.linearRampToValueAtTime(dr.z,n)}else e.setPosition(ur.x,ur.y,ur.z),e.setOrientation(fr.x,fr.y,fr.z,dr.x,dr.y,dr.z)}},Nl=class extends tn{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){ae("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){ae("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){ae("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){ae("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){ae("Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(ae("Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){ae("Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(ae("Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},pr=new I,km=new xn,B_=new I,mr=new I,iu=class extends Nl{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(pr,km,B_),mr.set(0,0,1).applyQuaternion(km);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(pr.x,n),e.positionY.linearRampToValueAtTime(pr.y,n),e.positionZ.linearRampToValueAtTime(pr.z,n),e.orientationX.linearRampToValueAtTime(mr.x,n),e.orientationY.linearRampToValueAtTime(mr.y,n),e.orientationZ.linearRampToValueAtTime(mr.z,n)}else e.setPosition(pr.x,pr.y,pr.z),e.setOrientation(mr.x,mr.y,mr.z)}},su=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},Ul=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,a;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,a=i;r!==a;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,i){xn.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let a=this._workIndex*r;xn.multiplyQuaternionsFlat(t,a,t,e,t,n),xn.slerpFlat(t,e,t,e,t,a,i)}_lerp(t,e,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[n+o]*i}}_lerpAdditive(t,e,n,i,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[n+a]*i}}},cp="\\[\\]\\.:\\/",G_=new RegExp("["+cp+"]","g"),hp="[^"+cp+"]",k_="[^"+cp.replace("\\.","")+"]",V_=/((?:WC+[\/:])*)/.source.replace("WC",hp),H_=/(WCOD+)?/.source.replace("WCOD",k_),W_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hp),X_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hp),q_=new RegExp("^"+V_+H_+W_+X_+"$"),Y_=["material","materials","bones","map"],yh=["__proto__","constructor","prototype"],dd=class{constructor(t,e,n){let i=n||Qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Qe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(G_,"")}static parseTrackName(t){let e=q_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Y_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(yh.includes(n)||yh.includes(e.objectIndex)||yh.includes(i)||yh.includes(r)){_e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){_e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){_e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){_e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){_e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){_e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){_e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){_e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;_e("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){_e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){_e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){_e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=dd;Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray];Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ru=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Ei(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,l=t.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],p=f.uuid,d=e[p];if(d===void 0){d=l++,e[p]=d,t.push(f);for(let x=0,m=a;x!==m;++x)r[x].push(new Qe(f,n[x],i[x]))}else if(d<c){o=t[d];let x=--c,m=t[x];e[m.uuid]=d,t[d]=m,e[p]=x,t[x]=f;for(let g=0,v=a;g!==v;++g){let S=r[g],M=S[x],R=S[d];S[d]=M,R===void 0&&(R=new Qe(f,n[g],i[g])),S[x]=R}}else t[d]!==o&&_e("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let u=r++,f=t[u];e[f.uuid]=h,t[h]=f,e[c]=u,t[u]=l;for(let p=0,d=i;p!==d;++p){let x=n[p],m=x[u],g=x[h];x[h]=m,x[u]=g}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=t.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,u=e[h];if(u!==void 0)if(delete e[h],u<r){let f=--r,p=t[f],d=--a,x=t[d];u!==f&&(e[p.uuid]=u),t[u]=p,f!==d&&(e[x.uuid]=f),t[f]=x,t.pop();for(let m=0,g=i;m!==g;++m){let v=n[m],S=v[f],M=v[d];v[u]=S,v[f]=M,v.pop()}}else{let f=--a,p=t[f];u!==f&&(e[p.uuid]=u),t[u]=p,t.pop();for(let d=0,x=i;d!==x;++d){let m=n[d];m[u]=m[f],m.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[t]=i,a.push(t),o.push(e),r.push(u);for(let f=h,p=l.length;f!==p;++f){let d=l[f];u[f]=new Qe(d,t,e)}return u}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=i[o];e[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},Fl=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:Fs,endingEnd:Fs};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=kd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,r=t._clip.duration,a=r/i,o=i/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case tf:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Sc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,a=n===Vd;if(t===0)return r===-1?i:a&&(r&1)===1?e-i:i;if(n===Gd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=e||i<0){let o=Math.floor(i/e);i-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings,r=i.endingStart,a=i.endingEnd;if(n?(i.endingStart=zs,i.endingEnd=zs):(t?i.endingStart=this.zeroSlopeAtStart?zs:Fs:i.endingStart=ba,e?i.endingEnd=this.zeroSlopeAtEnd?zs:Fs:i.endingEnd=ba),i.endingStart!==r||i.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=n,this}},Z_=new Float32Array(1),au=class extends ai{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let f=i[u],p=f.name,d=h.get(p);if(d!==void 0)++d.referenceCount,a[u]=d;else{if(d=a[u],d!==void 0){d._cacheIndex===null&&(++d.referenceCount,this._addInactiveBinding(d,l,p));continue}let x=e&&e._propertyBindings[u].binding.parsedPath;d=new Ul(Qe.create(n,p,x),f.ValueTypeName,f.getValueSize()),++d.referenceCount,this._addInactiveBinding(d,l,p),a[u]=d}o[u].resultBuffer=d.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,a=r.get(e);if(a===void 0)a={knownActions:[t],actionByRoot:new Map},t._byClipCacheIndex=0,r.set(e,a);else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),a.actionByRoot.set(n,t)}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=o.actionByRoot,f=(t._localRoot||this._root).uuid;u.delete(f),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i.get(e);a===void 0&&(a=new Map,i.set(e,a)),a.set(n,t),t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(i),l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),o.delete(r),o.size===0&&a.delete(i)}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Wa(new Float32Array(2),new Float32Array(2),1,Z_),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,a=typeof t=="string"?Js.findByName(i,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Sc),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Fl(this,a,e,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?Js.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(i)||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(e);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let i=this._bindingsByRootAndName,r=i.get(e);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},ou=class extends Ra{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new yr(null,t,e,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(i)}},lu=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},J_=0,cu=class extends ai{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:J_++}),this.name="",this.usage=bc,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=e[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},hu=class{constructor(t,e,n,i,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=a,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},Vm=new Ee,Ks=class{constructor(t,e,n=0,i=1/0){this.ray=new Ms(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):_e("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vm),this}intersectObject(t,e=!0,n=[]){return pd(t,this,n,e),n.sort(Hm),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)pd(t[i],this,n,e);return n.sort(Hm),n}};function Hm(s,t){return s.distance-t.distance}function pd(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)pd(r[a],t,e,!0)}}var uu=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ae("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},fu=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ae(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ae(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},du=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},mp=class mp{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};mp.prototype.isMatrix2=!0;var pu=mp,Wm=new Rt,zl=class{constructor(t=new Rt(1/0,1/0),e=new Rt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wm.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wm).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Xm=new I,Mh=new I,ma=new I,ga=new I,td=new I,j_=new I,K_=new I,mu=class{constructor(t=new I,e=new I){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Xm.subVectors(t,this.start),Mh.subVectors(this.end,this.start);let n=Mh.dot(Mh);if(n===0)return 0;let r=Mh.dot(Xm)/n;return e&&(r=Ae(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=j_,n=K_){let i=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;ma.subVectors(c,o),ga.subVectors(h,l),td.subVectors(o,l);let u=ma.dot(ma),f=ga.dot(ga),p=ga.dot(td);if(u<=i&&f<=i)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(u<=i)r=0,a=p/f,a=Ae(a,0,1);else{let d=ma.dot(td);if(f<=i)a=0,r=Ae(-d/u,0,1);else{let x=ma.dot(ga),m=u*f-x*x;m!==0?r=Ae((x*p-d*f)/m,0,1):r=0,a=(x*r+p)/f,a<0?(a=0,r=Ae(-d/u,0,1)):a>1&&(a=1,r=Ae((x-d)/u,0,1))}}return e.copy(o).addScaledVector(ma,r),n.copy(l).addScaledVector(ga,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},qm=new I,gu=class extends tn{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new be,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new ne(i,3));let r=new Fn({fog:!1,toneMapped:!1});this.cone=new mi(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),qm.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(qm),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Us=new I,Sh=new Ee,ed=new Ee,xu=class extends mi{constructor(t){let e=ig(t),n=new be,i=[],r=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new ne(i,3)),n.setAttribute("color",new ne(r,3));let a=new Fn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let o=new Ft(255),l=new Ft(65280);this.setColors(o,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");ed.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){let o=e[r];o.parent&&o.parent.isBone&&(Sh.multiplyMatrices(ed,o.matrixWorld),Us.setFromMatrixPosition(Sh),i.setXYZ(a,Us.x,Us.y,Us.z),Sh.multiplyMatrices(ed,o.parent.matrixWorld),Us.setFromMatrixPosition(Sh),i.setXYZ(a+1,Us.x,Us.y,Us.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,t.r,t.g,t.b),i.setXYZ(r+1,e.r,e.g,e.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function ig(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push(...ig(s.children[e]));return t}var _u=class extends Re{constructor(t,e,n){let i=new Zs(e,4,2),r=new bn({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},$_=new I,Ym=new Ft,Zm=new Ft,vu=class extends tn{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Ba(e);i.rotateY(Math.PI*.5),this.material=new bn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new Ce(a,3)),this.add(new Re(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");Ym.copy(this.light.color),Zm.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?Ym:Zm;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),t.lookAt($_.setFromMatrixPosition(this.light.matrixWorld).negate())}},yu=class extends mi{constructor(t=10,e=10,n=4473924,i=8947848){n=new Ft(n),i=new Ft(i);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let f=0,p=0,d=-o;f<=e;f++,d+=a){l.push(-o,0,d,o,0,d),l.push(d,0,-o,d,0,o);let x=f===r?n:i;x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3}let h=new be;h.setAttribute("position",new ne(l,3)),h.setAttribute("color",new ne(c,3));let u=new Fn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Mu=class extends mi{constructor(t=10,e=16,n=8,i=64,r=4473924,a=8947848){r=new Ft(r),a=new Ft(a);let o=[],l=[];if(e>1)for(let u=0;u<e;u++){let f=u/e*(Math.PI*2),p=Math.sin(f)*t,d=Math.cos(f)*t;o.push(0,0,0),o.push(p,0,d);let x=u&1?r:a;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let u=0;u<n;u++){let f=u&1?r:a,p=t-t/n*u;for(let d=0;d<i;d++){let x=d/i*(Math.PI*2),m=Math.sin(x)*p,g=Math.cos(x)*p;o.push(m,0,g),l.push(f.r,f.g,f.b),x=(d+1)/i*(Math.PI*2),m=Math.sin(x)*p,g=Math.cos(x)*p,o.push(m,0,g),l.push(f.r,f.g,f.b)}}let c=new be;c.setAttribute("position",new ne(o,3)),c.setAttribute("color",new ne(l,3));let h=new Fn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Jm=new I,bh=new I,jm=new I,Su=class extends tn{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new be;i.setAttribute("position",new ne([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new Fn({fog:!1,toneMapped:!1});this.lightPlane=new Gi(i,r),this.add(this.lightPlane),i=new be,i.setAttribute("position",new ne([0,0,0,0,0,1],3)),this.targetLine=new Gi(i,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Jm.setFromMatrixPosition(this.light.matrixWorld),bh.setFromMatrixPosition(this.light.target.matrixWorld),jm.subVectors(bh,Jm),this.lightPlane.lookAt(bh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(bh),this.targetLine.scale.z=jm.length()}},wh=new I,dn=new Fr,bu=class extends mi{constructor(t){let e=new be,n=new Fn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(d,x){l(d),l(x)}function l(d){i.push(0,0,0),r.push(0,0,0),a[d]===void 0&&(a[d]=[]),a[d].push(i.length/3-1)}e.setAttribute("position",new ne(i,3)),e.setAttribute("color",new ne(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new Ft(16755200),h=new Ft(16711680),u=new Ft(43775),f=new Ft(16777215),p=new Ft(3355443);this.setColors(c,h,u,f,p)}setColors(t,e,n,i,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,i=1,r,a;if(dn.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===ri)r=-1,a=1;else if(this.camera.coordinateSystem===Os)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);gn("c",e,t,dn,0,0,r),gn("t",e,t,dn,0,0,a),gn("n1",e,t,dn,-n,-i,r),gn("n2",e,t,dn,n,-i,r),gn("n3",e,t,dn,-n,i,r),gn("n4",e,t,dn,n,i,r),gn("f1",e,t,dn,-n,-i,a),gn("f2",e,t,dn,n,-i,a),gn("f3",e,t,dn,-n,i,a),gn("f4",e,t,dn,n,i,a),gn("u1",e,t,dn,n*.7,i*1.1,r),gn("u2",e,t,dn,-n*.7,i*1.1,r),gn("u3",e,t,dn,0,i*2,r),gn("cf1",e,t,dn,-n,0,a),gn("cf2",e,t,dn,n,0,a),gn("cf3",e,t,dn,0,-i,a),gn("cf4",e,t,dn,0,i,a),gn("cn1",e,t,dn,-n,0,r),gn("cn2",e,t,dn,n,0,r),gn("cn3",e,t,dn,0,-i,r),gn("cn4",e,t,dn,0,i,r),t.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function gn(s,t,e,n,i,r,a){wh.set(i,r,a).unproject(n);let o=t[s];if(o!==void 0){let l=e.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],wh.x,wh.y,wh.z)}}var Th=new Rn,wu=class extends mi{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new be;r.setIndex(new Ce(n,1)),r.setAttribute("position",new Ce(i,3)),super(r,new Fn({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Th.setFromObject(this.object),Th.isEmpty())return;let t=Th.min,e=Th.max,n=this.geometry.attributes.position,i=n.array;i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=t.x,i[4]=e.y,i[5]=e.z,i[6]=t.x,i[7]=t.y,i[8]=e.z,i[9]=e.x,i[10]=t.y,i[11]=e.z,i[12]=e.x,i[13]=e.y,i[14]=t.z,i[15]=t.x,i[16]=e.y,i[17]=t.z,i[18]=t.x,i[19]=t.y,i[20]=t.z,i[21]=e.x,i[22]=t.y,i[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Tu=class extends mi{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new be;r.setIndex(new Ce(n,1)),r.setAttribute("position",new ne(i,3)),super(r,new Fn({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Au=class extends Gi{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new be;a.setAttribute("position",new ne(r,3)),a.computeBoundingSphere(),super(a,new Fn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new be;l.setAttribute("position",new ne(o,3)),l.computeBoundingSphere(),this.add(new Re(l,new bn({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Km=new I,Ah,nd,Eu=class extends tn{constructor(t=new I(0,0,1),e=new I(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Ah===void 0&&(Ah=new be,Ah.setAttribute("position",new ne([0,0,0,0,1,0],3)),nd=new qs(.5,1,5,1),nd.translate(0,-.5,0)),this.position.copy(e),this.line=new Gi(Ah,new Fn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Re(nd,new bn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Km.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Km,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Ru=class extends mi{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new be;i.setAttribute("position",new ne(e,3)),i.setAttribute("color",new ne(n,3));let r=new Fn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new Ft,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Cu=class{constructor(){this.type="ShapePath",this.color=new Ft,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new Ys,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,a){return this.currentPath.bezierCurveTo(t,e,n,i,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,u=c.length;for(let f=0,p=u-1;f<u;p=f++){let d=c[f],x=c[p];d.y>l.y!=x.y>l.y&&l.x<(x.x-d.x)*(l.y-d.y)/(x.y-d.y)+d.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new Rt);if(t(h,l))return h;let u=h.y,f=[],p=l.length;for(let d=0;d<p;d++){let x=l[d],m=l[(d+1)%p];if(x.y>u!=m.y>u){let g=x.x+(u-x.y)*(m.x-x.x)/(m.y-x.y);f.push(g)}}return f.length>1&&(f.sort((d,x)=>d-x),h.x=(f[0]+f[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(ae('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Si.area(c);if(h===0)continue;let u=new zl;for(let f=0;f<c.length;f++)u.expandByPoint(c[f]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:e(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let f=r[u];if(f.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,f.points)){c.container=f.exclude?f.container:f,h=f.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new bi;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new Ys;h.curves=l.subPath.curves,c.holes.push(h)}return a}},Iu=class extends ai{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},_s=Q_();function Q_(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function tv(s){Math.abs(s)>65504&&ae("DataUtils.toHalfFloat(): Value out of range."),s=Ae(s,-65504,65504),_s.floatView[0]=s;let t=_s.uint32View[0],e=t>>23&511;return _s.baseTable[e]+((t&8388607)>>_s.shiftTable[e])}function ev(s){let t=s>>10;return _s.uint32View[0]=_s.mantissaTable[_s.offsetTable[t]+(s&1023)]+_s.exponentTable[t],_s.floatView[0]}var Pu=class{static toHalfFloat(t){return tv(t)}static fromHalfFloat(t){return ev(t)}};function nv(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function iv(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function sv(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function lf(s,t,e,n){let i=rv(n);switch(e){case $u:return s*t;case Hl:return s*t/i.components*i.byteLength;case Qa:return s*t/i.components*i.byteLength;case As:return s*t*2/i.components*i.byteLength;case Wl:return s*t*2/i.components*i.byteLength;case Qu:return s*t*3/i.components*i.byteLength;case Pn:return s*t*4/i.components*i.byteLength;case Xl:return s*t*4/i.components*i.byteLength;case to:case eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case no:case io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Yl:case Jl:return Math.max(s,16)*Math.max(t,8)/4;case ql:case Zl:return Math.max(s,8)*Math.max(t,8)/2;case jl:case Kl:case Ql:case tc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $l:case so:case ec:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case sc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case rc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ac:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case oc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case lc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case cc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case hc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case uc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case fc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case dc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case pc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case mc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case gc:case xc:case _c:return Math.ceil(s/4)*Math.ceil(t/4)*16;case vc:case yc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ro:case Mc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rv(s){switch(s){case ti:case Zu:return{byteLength:1,components:1};case Wr:case Ju:case Ai:return{byteLength:2,components:1};case kl:case Vl:return{byteLength:2,components:4};case xi:case Gl:case In:return{byteLength:4,components:1};case ju:case Ku:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Lu=class{static contain(t,e){return nv(t,e)}static cover(t,e){return iv(t,e)}static fill(t){return sv(t)}static getByteLength(t,e,n,i){return lf(t,e,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Tg(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function av(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,h,u),l.onUploadCallback();let d;if(h instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=s.HALF_FLOAT;else if(h instanceof Uint16Array)d=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=s.SHORT;else if(h instanceof Uint32Array)d=s.UNSIGNED_INT;else if(h instanceof Int32Array)d=s.INT;else if(h instanceof Int8Array)d=s.BYTE;else if(h instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,u);else{f.sort(i);let p=0;for(let d=1;d<f.length;d++){let x=f[p],m=f[d];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,f[p]=m)}f.length=p+1;for(let d=0,x=f.length;d<x;d++){let m=f[d];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var ov=`#ifdef USE_ALPHAHASH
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
}`,ke={alphahash_fragment:ov,alphahash_pars_fragment:lv,alphamap_fragment:cv,alphamap_pars_fragment:hv,alphatest_fragment:uv,alphatest_pars_fragment:fv,aomap_fragment:dv,aomap_pars_fragment:pv,batching_pars_vertex:mv,batching_vertex:gv,begin_vertex:xv,beginnormal_vertex:_v,bsdfs:vv,iridescence_fragment:yv,bumpmap_pars_fragment:Mv,clipping_planes_fragment:Sv,clipping_planes_pars_fragment:bv,clipping_planes_pars_vertex:wv,clipping_planes_vertex:Tv,color_fragment:Av,color_pars_fragment:Ev,color_pars_vertex:Rv,color_vertex:Cv,common:Iv,defaultnormal_vertex:Pv,displacementmap_pars_vertex:Lv,displacementmap_vertex:Dv,emissivemap_fragment:Nv,emissivemap_pars_fragment:Uv,colorspace_fragment:Fv,colorspace_pars_fragment:zv,envmap_fragment:Ov,envmap_common_pars_fragment:Bv,envmap_pars_fragment:Gv,envmap_pars_vertex:kv,envmap_physical_pars_fragment:$v,envmap_vertex:Vv,fog_vertex:Hv,fog_pars_vertex:Wv,fog_fragment:Xv,fog_pars_fragment:qv,gradientmap_pars_fragment:Yv,lightmap_pars_fragment:Zv,lights_lambert_fragment:Jv,lights_lambert_pars_fragment:jv,lights_pars_begin:Kv,lights_toon_fragment:Qv,lights_toon_pars_fragment:t1,lights_phong_fragment:e1,lights_phong_pars_fragment:n1,lights_physical_fragment:i1,lights_physical_pars_fragment:s1,lights_fragment_begin:r1,lights_fragment_maps:a1,lights_fragment_end:o1,lightprobes_pars_fragment:l1,logdepthbuf_fragment:c1,logdepthbuf_pars_fragment:h1,logdepthbuf_pars_vertex:u1,logdepthbuf_vertex:f1,map_fragment:d1,map_pars_fragment:p1,map_particle_fragment:m1,map_particle_pars_fragment:g1,metalnessmap_fragment:x1,metalnessmap_pars_fragment:_1,morphinstance_vertex:v1,morphcolor_vertex:y1,morphnormal_vertex:M1,morphtarget_pars_vertex:S1,morphtarget_vertex:b1,normal_fragment_begin:w1,normal_fragment_maps:T1,normal_pars_fragment:A1,normal_pars_vertex:E1,normal_vertex:R1,normalmap_pars_fragment:C1,clearcoat_normal_fragment_begin:I1,clearcoat_normal_fragment_maps:P1,clearcoat_pars_fragment:L1,iridescence_pars_fragment:D1,opaque_fragment:N1,packing:U1,premultiplied_alpha_fragment:F1,project_vertex:z1,dithering_fragment:O1,dithering_pars_fragment:B1,roughnessmap_fragment:G1,roughnessmap_pars_fragment:k1,shadowmap_pars_fragment:V1,shadowmap_pars_vertex:H1,shadowmap_vertex:W1,shadowmask_pars_fragment:X1,skinbase_vertex:q1,skinning_pars_vertex:Y1,skinning_vertex:Z1,skinnormal_vertex:J1,specularmap_fragment:j1,specularmap_pars_fragment:K1,tonemapping_fragment:$1,tonemapping_pars_fragment:Q1,transmission_fragment:ty,transmission_pars_fragment:ey,uv_pars_fragment:ny,uv_pars_vertex:iy,uv_vertex:sy,worldpos_vertex:ry,background_vert:ay,background_frag:oy,backgroundCube_vert:ly,backgroundCube_frag:cy,cube_vert:hy,cube_frag:uy,depth_vert:fy,depth_frag:dy,distance_vert:py,distance_frag:my,equirect_vert:gy,equirect_frag:xy,linedashed_vert:_y,linedashed_frag:vy,meshbasic_vert:yy,meshbasic_frag:My,meshlambert_vert:Sy,meshlambert_frag:by,meshmatcap_vert:wy,meshmatcap_frag:Ty,meshnormal_vert:Ay,meshnormal_frag:Ey,meshphong_vert:Ry,meshphong_frag:Cy,meshphysical_vert:Iy,meshphysical_frag:Py,meshtoon_vert:Ly,meshtoon_frag:Dy,points_vert:Ny,points_frag:Uy,shadow_vert:Fy,shadow_frag:zy,sprite_vert:Oy,sprite_frag:By},oo=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Hs(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ws(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:Xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:Qs});r.uniforms.tEquirect.value=e;let a=new Re(i,r),o=e.minFilter;return e.minFilter===as&&(e.minFilter=Xe),new Br(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},uf=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Br(1,10,null),this._boxMesh=new Re(new Ws(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ti||t.mapping===rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=rg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ff(s,t,e){return new oo(s,{minFilter:as,generateMipmaps:t,type:Ai,colorSpace:wa,depthBuffer:e})}function lo(s,t,e){return new vn({name:s,uniforms:t,vertexShader:ke.cube_vert,fragmentShader:e,side:wn,blending:Qs,depthTest:!1,depthWrite:!1})}function sg(s){return lo(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rg(s){return lo(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Gy=256,ag=256,ky=512,_p=class{constructor(t){this._cubeMapGenerator=new uf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(wc(6/r),16),Gy),o=Math.min(2*a,ag),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ff(a,!1,!1),n.texture.minFilter=Xe);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Vy());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Ti||t.mapping===rs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(wc(i),ag),ky);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ff(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Vy(){return lo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var oe={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},Zi={basic:{uniforms:qn([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:qn([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:qn([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:qn([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:qn([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Ft(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:qn([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:qn([oe.points,oe.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:qn([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:qn([oe.common,oe.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:qn([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:qn([oe.sprite,oe.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distance:{uniforms:qn([oe.common,oe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distance_vert,fragmentShader:ke.distance_frag},shadow:{uniforms:qn([oe.lights,oe.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};Zi.physical={uniforms:qn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var cf={r:0,b:0,g:0},Hy=new Ee,Ag=new Ie;Ag.set(-1,0,0,0,1,0,0,0,1);function Wy(s,t,e,n,i,r){let a=new Ft(0),o=i===!0?0:1,l,c,h=null,u=0,f=null,p=new WeakMap,d=null;function x(R){let A=R.isScene===!0?R.background:null;if(A&&A.isTexture){let _=A.mapping;(_===Ti||_===rs||_===Vr||_===Hr)&&R.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=m(R):A=t.get(A)}return A}function m(R){let A=R.background,_=p.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(R,_));let T=R.backgroundBlurriness;if(_.texture!==A||_.version!==A.pmremVersion||_.blurriness!==T){let P=A.image;if(!(P&&(A.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;d===null&&(d=new _p(s)),_.renderTarget=d.fromTexture(A,T,_.renderTarget),_.texture!==A&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),A.addEventListener("dispose",_.onTextureDispose),_.texture=A),_.version=A.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function g(R){let A=!1,_=x(R);_===null?S(a,o):_&&_.isColor&&(S(_,1),A=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(R,A){let _=x(A);_&&_.isCubeTexture?(c===void 0&&(c=new Re(new Ws(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Xr(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hy.makeRotationFromEuler(A.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ag),c.material.toneMapped=We.getTransfer(_.colorSpace)!==$e,(h!==_||u!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Re(new _n(2,2),new vn({name:"BackgroundMaterial",uniforms:Xr(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=We.getTransfer(_.colorSpace)!==$e,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function S(R,A){R.getRGB(cf,ap(s)),e.buffers.color.setClear(cf.r,cf.g,cf.b,A,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(R,A=1){a.set(R),o=A,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,S(a,o)},render:g,addToRenderList:v,dispose:M}}function Xy(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(z,X,V,$,at){let dt=!1,nt=u(z,$,V,X);r!==nt&&(r=nt,c(r.object)),dt=p(z,$,V,at),dt&&d(z,$,V,at),at!==null&&t.update(at,s.ELEMENT_ARRAY_BUFFER),(dt||a)&&(a=!1,M(z,X,V,$),at!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(at).buffer))}function l(){return s.createVertexArray()}function c(z){return s.bindVertexArray(z)}function h(z){return s.deleteVertexArray(z)}function u(z,X,V,$){let at=$.wireframe===!0,dt=n[X.id];dt===void 0&&(dt={},n[X.id]=dt);let nt=z.isInstancedMesh===!0?z.id:0,_t=dt[nt];_t===void 0&&(_t={},dt[nt]=_t);let pt=_t[V.id];pt===void 0&&(pt={},_t[V.id]=pt);let St=pt[at];return St===void 0&&(St=f(l()),pt[at]=St),St}function f(z){let X=[],V=[],$=[];for(let at=0;at<e;at++)X[at]=0,V[at]=0,$[at]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:V,attributeDivisors:$,object:z,attributes:{},index:null}}function p(z,X,V,$){let at=r.attributes,dt=X.attributes,nt=0,_t=V.getAttributes();for(let pt in _t)if(_t[pt].location>=0){let Bt=at[pt],se=dt[pt];if(se===void 0&&(pt==="instanceMatrix"&&z.instanceMatrix&&(se=z.instanceMatrix),pt==="instanceColor"&&z.instanceColor&&(se=z.instanceColor)),Bt===void 0||Bt.attribute!==se||se&&Bt.data!==se.data)return!0;nt++}return r.attributesNum!==nt||r.index!==$}function d(z,X,V,$){let at={},dt=X.attributes,nt=0,_t=V.getAttributes();for(let pt in _t)if(_t[pt].location>=0){let Bt=dt[pt];Bt===void 0&&(pt==="instanceMatrix"&&z.instanceMatrix&&(Bt=z.instanceMatrix),pt==="instanceColor"&&z.instanceColor&&(Bt=z.instanceColor));let se={};se.attribute=Bt,Bt&&Bt.data&&(se.data=Bt.data),at[pt]=se,nt++}r.attributes=at,r.attributesNum=nt,r.index=$}function x(){let z=r.newAttributes;for(let X=0,V=z.length;X<V;X++)z[X]=0}function m(z){g(z,0)}function g(z,X){let V=r.newAttributes,$=r.enabledAttributes,at=r.attributeDivisors;V[z]=1,$[z]===0&&(s.enableVertexAttribArray(z),$[z]=1),at[z]!==X&&(s.vertexAttribDivisor(z,X),at[z]=X)}function v(){let z=r.newAttributes,X=r.enabledAttributes;for(let V=0,$=X.length;V<$;V++)X[V]!==z[V]&&(s.disableVertexAttribArray(V),X[V]=0)}function S(z,X,V,$,at,dt,nt){nt===!0?s.vertexAttribIPointer(z,X,V,at,dt):s.vertexAttribPointer(z,X,V,$,at,dt)}function M(z,X,V,$){x();let at=$.attributes,dt=V.getAttributes(),nt=X.defaultAttributeValues;for(let _t in dt){let pt=dt[_t];if(pt.location>=0){let St=at[_t];if(St===void 0&&(_t==="instanceMatrix"&&z.instanceMatrix&&(St=z.instanceMatrix),_t==="instanceColor"&&z.instanceColor&&(St=z.instanceColor)),St!==void 0){let Bt=St.normalized,se=St.itemSize,ve=t.get(St);if(ve===void 0)continue;let U=ve.buffer,Gt=ve.type,re=ve.bytesPerElement,le=Gt===s.INT||Gt===s.UNSIGNED_INT||St.gpuType===Gl;if(St.isInterleavedBufferAttribute){let kt=St.data,ce=kt.isInterleavedBuffer===!0?kt.stride:kt.itemSize,st=St.offset;if(kt.isInstancedInterleavedBuffer||kt.isInstancedBufferAttribute){for(let $t=0;$t<pt.locationSize;$t++)g(pt.location+$t,kt.meshPerAttribute);z.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=kt.meshPerAttribute*kt.count)}else for(let $t=0;$t<pt.locationSize;$t++)m(pt.location+$t);s.bindBuffer(s.ARRAY_BUFFER,U);for(let $t=0;$t<pt.locationSize;$t++)S(pt.location+$t,se/pt.locationSize,Gt,Bt,ce*re,(st+se/pt.locationSize*$t)*re,le)}else{if(St.isInstancedBufferAttribute){for(let kt=0;kt<pt.locationSize;kt++)g(pt.location+kt,St.meshPerAttribute);z.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let kt=0;kt<pt.locationSize;kt++)m(pt.location+kt);s.bindBuffer(s.ARRAY_BUFFER,U);for(let kt=0;kt<pt.locationSize;kt++)S(pt.location+kt,se/pt.locationSize,Gt,Bt,se*re,se/pt.locationSize*kt*re,le)}}else if(nt!==void 0){let Bt=nt[_t];if(Bt!==void 0)switch(Bt.length){case 2:s.vertexAttrib2fv(pt.location,Bt);break;case 3:s.vertexAttrib3fv(pt.location,Bt);break;case 4:s.vertexAttrib4fv(pt.location,Bt);break;default:s.vertexAttrib1fv(pt.location,Bt)}}}}v()}function R(){P();for(let z in n){let X=n[z];for(let V in X){let $=X[V];for(let at in $){let dt=$[at];for(let nt in dt)h(dt[nt].object),delete dt[nt];delete $[at]}}delete n[z]}}function A(z){if(n[z.id]===void 0)return;let X=n[z.id];for(let V in X){let $=X[V];for(let at in $){let dt=$[at];for(let nt in dt)h(dt[nt].object),delete dt[nt];delete $[at]}}delete n[z.id]}function _(z){for(let X in n){let V=n[X];for(let $ in V){let at=V[$];if(at[z.id]===void 0)continue;let dt=at[z.id];for(let nt in dt)h(dt[nt].object),delete dt[nt];delete at[z.id]}}}function T(z){for(let X in n){let V=n[X],$=z.isInstancedMesh===!0?z.id:0,at=V[$];if(at!==void 0){for(let dt in at){let nt=at[dt];for(let _t in nt)h(nt[_t].object),delete nt[_t];delete at[dt]}delete V[$],Object.keys(V).length===0&&delete n[X]}}}function P(){C(),a=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function qy(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yy(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==Pn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===Ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ti&&_!==In&&!T&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ae("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=s.getParameter(s.MAX_SAMPLES),A=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:R,samples:A}}function Zy(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Mi,o=new Ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||i;return i=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let d=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||d===null||d.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,S=v*4,M=g.clippingState||null;l.value=M,M=h(d,f,S,p);for(let R=0;R!==S;++R)M[R]=e[R];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,d){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,d!==!0||m===null){let g=p+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,M=p;S!==x;++S,M+=4)a.copy(u[S]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var og=256,Jy=3,jy=20,Eg=256,Rg=16,Ky=3,$y=new I,Qy=new Ft,Ec=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=$y}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Qy));let m=new Br(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(og,wc(t))}_fromTexture(t,e){t.mapping===Ti||t.mapping===rs?this._setSize(t.image.length===0?og:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ff(t,!1,!1),n=Math.log2(t)-Jy;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ff(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tM(),this._integrationMaterial=eM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Rg);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Ky)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Eg*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=nM());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function tM(){return lo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function eM(){return lo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rg}},`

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
	`)}function nM(){return lo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function iM(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Vr||p===Hr)if(t.has(f)){let d=t.get(f).texture;return o(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let x=new oo(d.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===Vr||p===Hr,x=p===Ti||p===rs;if(d||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ec(s)),m=d?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return d&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Ec(s)),m=d?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,p){return p===Vr?f.mapping=Ti:p===Hr&&(f.mapping=rs),f}function l(f){let p=0,d=6;for(let x=0;x<d;x++)f[x]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function sM(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&zn("WebGLRenderer: "+n+" extension not supported."),i}}}function rM(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(d=>delete i[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id],a.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(d){let x=d.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(d){let x=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,S=m.count>=65535?wr:br,M=new S(Math.ceil(v/3)*6,1),R=M.array;if(x!==null){let _=x.array;g=x.version;for(let T=0,P=0;T<v;T+=3){let C=_[T+0],z=_[T+1],X=_[T+2];R[P++]=C,R[P++]=z,R[P++]=z,R[P++]=X,R[P++]=X,R[P++]=C}}else{g=m.version;for(let _=0,T=0;_<v;_+=3){let P=_+0,C=_+1,z=_+2;R[T++]=P,R[T++]=C,R[T++]=C,R[T++]=z,R[T++]=z,R[T++]=P}}M.version=g;let A=r.get(d);A&&t.remove(A),r.set(d,M)}function f(d){let x=r.get(d);if(x){let m=d.index;m!==null&&x.version<m.version&&u(d)}else u(d);return r.get(d)}function p(){for(let d in i){let x=i[d].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function aM(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,u*a,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let x=0;for(let m=0;m<p;m++)x+=f[m];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function oM(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:_e("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function lM(s,t,e){let n=new WeakMap,i=new qe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;p===!0&&(S=1),d===!0&&(S=2),x===!0&&(S=3);let M=o.attributes.position.count*S,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*R*4*u),_=new vr(A,M,R,u);_.type=In,_.needsUpdate=!0;let T=S*4;for(let C=0;C<u;C++){let z=m[C],X=g[C],V=v[C],$=M*R*4*C;for(let at=0;at<z.count;at++){let dt=at*T;p===!0&&(i.fromBufferAttribute(z,at),A[$+dt+0]=i.x,A[$+dt+1]=i.y,A[$+dt+2]=i.z,A[$+dt+3]=0),d===!0&&(i.fromBufferAttribute(X,at),A[$+dt+4]=i.x,A[$+dt+5]=i.y,A[$+dt+6]=i.z,A[$+dt+7]=0),x===!0&&(i.fromBufferAttribute(V,at),A[$+dt+8]=i.x,A[$+dt+9]=i.y,A[$+dt+10]=i.z,A[$+dt+11]=V.itemSize===4?i.w:1)}}f={count:u,texture:_,size:new Rt(M,R)},n.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",d),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function cM(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var hM={[Gu]:"LINEAR_TONE_MAPPING",[ku]:"REINHARD_TONE_MAPPING",[Vu]:"CINEON_TONE_MAPPING",[Hu]:"ACES_FILMIC_TONE_MAPPING",[Xu]:"AGX_TONE_MAPPING",[qu]:"NEUTRAL_TONE_MAPPING",[Wu]:"CUSTOM_TONE_MAPPING"};function uM(s,t,e,n,i,r){let a=new Xn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new be;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));let u=new Ga({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Re(h,u),p=new zr(-1,1,1,-1,0,1),d=null,x=null,m=!1,g,v=null,S=[],M=!1,R=performance.now();this.setSize=function(A,_){a.setSize(A,_),o!==null&&o.setSize(A,_),l!==null&&l.setSize(A,_);for(let T=0;T<S.length;T++){let P=S[T];P.setSize&&P.setSize(A,_)}},this.setEffects=function(A){S=A,M=S.length>0&&S[0].isRenderPass===!0;let _=a.width,T=a.height;S.length>0&&o===null&&(o=new Xn(_,T,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new Xn(_,T,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));let P=i===!0&&S.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new ns(_,T),r===!0&&(c.format=Yi,c.type=er)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<S.length;C++){let z=S[C];z.setSize&&z.setSize(_,T),P&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(A,_){if(m||A.toneMapping===gi&&S.length===0)return!1;if(v=_,_!==null){let T=_.width,P=_.height;(a.width!==T||a.height!==P)&&this.setSize(T,P)}return M===!1&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=gi,!0},this.hasRenderPass=function(){return M},this.end=function(A){A.toneMapping=g,m=!0;let _=performance.now(),T=(_-R)/1e3;R=_;let P=a,C=o;for(let z=0;z<S.length;z++){let X=S[z];X.enabled!==!1&&(X.render(A,C,P,T),X.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(d!==A.outputColorSpace||x!==A.toneMapping){d=A.outputColorSpace,x=A.toneMapping,u.defines={},We.getTransfer(d)===$e&&(u.defines.SRGB_TRANSFER="");let z=hM[x];z&&(u.defines[z]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,A.setRenderTarget(v),A.render(f,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Cg=new pn,Ig=new ns(1,1),Pg=new Pa(1),Lg=new vr,Dg=new yr,Ng=new Hs,lg=[],cg=[],hg=new Float32Array(16),ug=new Float32Array(9),fg=new Float32Array(4);function co(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=lg[i];if(r===void 0&&(r=new Float32Array(i),lg[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ln(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Dn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function df(s,t){let e=cg[t];e===void 0&&(e=new Int32Array(t),cg[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function fM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function dM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ln(e,t))return;s.uniform2fv(this.addr,t),Dn(e,t)}}function pM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ln(e,t))return;s.uniform3fv(this.addr,t),Dn(e,t)}}function mM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ln(e,t))return;s.uniform4fv(this.addr,t),Dn(e,t)}}function gM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ln(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Dn(e,t)}else{if(Ln(e,n))return;fg.set(n),s.uniformMatrix2fv(this.addr,!1,fg),Dn(e,n)}}function xM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ln(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Dn(e,t)}else{if(Ln(e,n))return;ug.set(n),s.uniformMatrix3fv(this.addr,!1,ug),Dn(e,n)}}function _M(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ln(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Dn(e,t)}else{if(Ln(e,n))return;hg.set(n),s.uniformMatrix4fv(this.addr,!1,hg),Dn(e,n)}}function vM(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function yM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ln(e,t))return;s.uniform2iv(this.addr,t),Dn(e,t)}}function MM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ln(e,t))return;s.uniform3iv(this.addr,t),Dn(e,t)}}function SM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ln(e,t))return;s.uniform4iv(this.addr,t),Dn(e,t)}}function bM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function wM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ln(e,t))return;s.uniform2uiv(this.addr,t),Dn(e,t)}}function TM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ln(e,t))return;s.uniform3uiv(this.addr,t),Dn(e,t)}}function AM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ln(e,t))return;s.uniform4uiv(this.addr,t),Dn(e,t)}}function pf(s){return s.version===0&&(s.compareFunction=sf,s.needsUpdate=!0),s}function EM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=pf(Ig):r=Cg,e.setTexture2D(t||r,i)}function RM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Dg,i)}function CM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=pf(Pg):r=Ng,e.setTextureCube(t||r,i)}function IM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Lg,i)}function PM(s){switch(s){case 5126:return fM;case 35664:return dM;case 35665:return pM;case 35666:return mM;case 35674:return gM;case 35675:return xM;case 35676:return _M;case 5124:case 35670:return vM;case 35667:case 35671:return yM;case 35668:case 35672:return MM;case 35669:case 35673:return SM;case 5125:return bM;case 36294:return wM;case 36295:return TM;case 36296:return AM;case 35678:case 36198:case 36298:case 36306:case 35682:return EM;case 35679:case 36299:case 36307:return RM;case 35680:case 36300:case 36308:case 36293:return CM;case 36289:case 36303:case 36311:case 36292:return IM}}function LM(s,t){s.uniform1fv(this.addr,t)}function DM(s,t){let e=co(t,this.size,2);s.uniform2fv(this.addr,e)}function NM(s,t){let e=co(t,this.size,3);s.uniform3fv(this.addr,e)}function UM(s,t){let e=co(t,this.size,4);s.uniform4fv(this.addr,e)}function FM(s,t){let e=co(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function zM(s,t){let e=co(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function OM(s,t){let e=co(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function BM(s,t){s.uniform1iv(this.addr,t)}function GM(s,t){s.uniform2iv(this.addr,t)}function kM(s,t){s.uniform3iv(this.addr,t)}function VM(s,t){s.uniform4iv(this.addr,t)}function HM(s,t){s.uniform1uiv(this.addr,t)}function WM(s,t){s.uniform2uiv(this.addr,t)}function XM(s,t){s.uniform3uiv(this.addr,t)}function qM(s,t){s.uniform4uiv(this.addr,t)}function YM(s,t,e){let n=this.cache,i=t.length,r=df(e,i);Ln(n,r)||(s.uniform1iv(this.addr,r),Dn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=pf(Ig):a=Cg;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function ZM(s,t,e){let n=this.cache,i=t.length,r=df(e,i);Ln(n,r)||(s.uniform1iv(this.addr,r),Dn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Dg,r[a])}function JM(s,t,e){let n=this.cache,i=t.length,r=df(e,i);Ln(n,r)||(s.uniform1iv(this.addr,r),Dn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=pf(Pg):a=Ng;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function jM(s,t,e){let n=this.cache,i=t.length,r=df(e,i);Ln(n,r)||(s.uniform1iv(this.addr,r),Dn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Lg,r[a])}function KM(s){switch(s){case 5126:return LM;case 35664:return DM;case 35665:return NM;case 35666:return UM;case 35674:return FM;case 35675:return zM;case 35676:return OM;case 5124:case 35670:return BM;case 35667:case 35671:return GM;case 35668:case 35672:return kM;case 35669:case 35673:return VM;case 5125:return HM;case 36294:return WM;case 36295:return XM;case 36296:return qM;case 35678:case 36198:case 36298:case 36306:case 35682:return YM;case 35679:case 36299:case 36307:return ZM;case 35680:case 36300:case 36308:case 36293:return JM;case 36289:case 36303:case 36311:case 36292:return jM}}var vp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=PM(e.type)}},yp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=KM(e.type)}},Mp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},gp=/(\w+)(\])?(\[|\.)?/g;function dg(s,t){s.seq.push(t),s.map[t.id]=t}function $M(s,t,e){let n=s.name,i=n.length;for(gp.lastIndex=0;;){let r=gp.exec(n),a=gp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){dg(e,c===void 0?new vp(o,s,t):new yp(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Mp(o),dg(e,u)),e=u}}}var ao=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);$M(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function pg(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var QM=37297,tS=0;function eS(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var mg=new Ie;function nS(s){We._getMatrix(mg,We.workingColorSpace,s);let t=`mat3( ${mg.elements.map(e=>e.toFixed(4))} )`;switch(We.getTransfer(s)){case Ta:return[t,"LinearTransferOETF"];case $e:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function gg(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+eS(s.getShaderSource(t),o)}else return r}function iS(s,t){let e=nS(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sS={[Gu]:"Linear",[ku]:"Reinhard",[Vu]:"Cineon",[Hu]:"ACESFilmic",[Xu]:"AgX",[qu]:"Neutral",[Wu]:"Custom"};function rS(s,t){let e=sS[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hf=new I;function aS(){We.getLuminanceCoefficients(hf);let s=hf.x.toFixed(4),t=hf.y.toFixed(4),e=hf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ac).join(`
`)}function lS(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cS(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ac(s){return s!==""}function xg(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _g(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sp(s){return s.replace(hS,uS)}function uS(s,t){let e=ke[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sp(e)}var fS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vg(s){return s.replace(fS,dS)}function dS(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function yg(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var pS={[$s]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function mS(s){return pS[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gS={[rs]:"ENVMAP_MODE_REFRACTION"};function xS(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":gS[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _S={[Ka]:"ENVMAP_BLENDING_MULTIPLY",[zd]:"ENVMAP_BLENDING_MIX",[Od]:"ENVMAP_BLENDING_ADD"};function vS(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":_S[s.combine]||"ENVMAP_BLENDING_NONE"}function yS(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=mS(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xS(e),u=vS(e),f=oS(e),p=lS(r),d=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ac).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ac).join(`
`),m.length>0&&(m+=`
`)):(x=[yg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ac).join(`
`),m=[yg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?ke.tonemapping_pars_fragment:"",e.toneMapping!==gi?rS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,iS("linearToOutputTexel",e.outputColorSpace),aS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ac).join(`
`)),a=Sp(a),a=xg(a,e),a=_g(a,e),o=Sp(o),o=xg(o,e),o=_g(o,e),a=vg(a),o=vg(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===af?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,S=g+m+o,M=pg(i,i.VERTEX_SHADER,v),R=pg(i,i.FRAGMENT_SHADER,S);i.attachShader(d,M),i.attachShader(d,R),e.index0AttributeName!==void 0?i.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(d,0,"position"),i.linkProgram(d);function A(C){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(d)||"",X=i.getShaderInfoLog(M)||"",V=i.getShaderInfoLog(R)||"",$=z.trim(),at=X.trim(),dt=V.trim(),nt=!0,_t=!0;if(i.getProgramParameter(d,i.LINK_STATUS)===!1)if(nt=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,d,M,R);else{let pt=gg(i,M,"vertex"),St=gg(i,R,"fragment");_e("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(d,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+$+`
`+pt+`
`+St)}else $!==""?ae("WebGLProgram: Program Info Log:",$):(at===""||dt==="")&&(_t=!1);_t&&(C.diagnostics={runnable:nt,programLog:$,vertexShader:{log:at,prefix:x},fragmentShader:{log:dt,prefix:m}})}i.deleteShader(M),i.deleteShader(R),_=new ao(i,d),T=cS(i,d)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(d,QM)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tS++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=M,this.fragmentShader=R,this}var MS=0,bp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wp(t),e.set(t,n)),n}},wp=class{constructor(t){this.id=MS++,this.code=t,this.usedTimes=0}};function SS(s){return s===As||s===so||s===ro}function bS(s,t,e,n,i,r){let a=new Mr,o=new bp,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function d(_,T,P,C,z,X){let V=C.fog,$=z.geometry,at=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,dt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,nt=t.get(_.envMap||at,dt),_t=f[_.type],pt=n.precision;_.precision!==null&&(pt=n.getMaxPrecision(_.precision),pt!==_.precision&&ae("WebGLProgram.getParameters:",_.precision,"not supported, using",pt,"instead."));let St=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Bt=St!==void 0?St.length:0,se=0;$.morphAttributes.position!==void 0&&(se=1),$.morphAttributes.normal!==void 0&&(se=2),$.morphAttributes.color!==void 0&&(se=3);let ve,U,Gt,re;if(_t){let ie=Zi[_t];ve=ie.vertexShader,U=ie.fragmentShader}else{ve=_.vertexShader,U=_.fragmentShader;let ie=o.getVertexShaderStage(_),Oe=o.getFragmentShaderStage(_);o.update(_,ie,Oe),Gt=ie.id,re=Oe.id}let le=s.getRenderTarget(),kt=s.state.buffers.depth.getReversed(),ce=z.isInstancedMesh===!0,st=z.isBatchedMesh===!0,$t=!!_.map,Zt=!!_.matcap,Fe=!!nt,yt=Fe&&nt.isPMREMTexture===!0,Xt=!!_.aoMap,zt=!!_.lightMap,O=!!_.bumpMap&&_.wireframe===!1,b=!!_.normalMap,N=!!_.displacementMap,F=!!_.emissiveMap,q=!!_.metalnessMap,et=!!_.roughnessMap,J=_.anisotropy>0,L=_.clearcoat>0,Et=_.diffuseRoughness>0,ct=_.dispersion>0,mt=_.retroreflectivity>0,Y=_.iridescence>0,W=_.sheen>0,Q=_.transmission>0,H=J&&!!_.anisotropyMap,w=L&&!!_.clearcoatMap,y=L&&!!_.clearcoatNormalMap,G=L&&!!_.clearcoatRoughnessMap,Z=Et&&!!_.diffuseRoughnessMap,rt=Y&&!!_.iridescenceMap,xt=Y&&!!_.iridescenceThicknessMap,It=W&&!!_.sheenColorMap,gt=W&&!!_.sheenRoughnessMap,ft=!!_.specularMap,Vt=!!_.specularColorMap,ue=!!_.specularIntensityMap,B=Q&&!!_.transmissionMap,ht=Q&&!!_.thicknessMap,Tt=!!_.gradientMap,bt=!!_.alphaMap,jt=_.alphaTest>0,Yt=!!_.alphaHash,we=!!_.extensions,Lt=gi;_.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Lt=s.toneMapping);let Le=yt?nt.isCompressedCubeTexture?nt.image[0].mipmaps:nt.mipmaps:null,pe={shaderID:_t,shaderType:_.type,shaderName:_.name,vertexShader:ve,fragmentShader:U,defines:_.defines,customVertexShaderID:Gt,customFragmentShaderID:re,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:pt,batching:st,batchingColor:st&&z._colorsTexture!==null,instancing:ce,instancingColor:ce&&z.instanceColor!==null,instancingMorph:ce&&z.morphTexture!==null,outputColorSpace:le===null?s.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:We.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:$t,matcap:Zt,envMap:Fe,envMapMode:Fe&&nt.mapping,envMapPMREM:yt,envMapMaxLod:yt?Le.length-1:null,envMapSize:yt?Le[0].width:null,aoMap:Xt,lightMap:zt,bumpMap:O,normalMap:b,displacementMap:N,emissiveMap:F,normalMapObjectSpace:b&&_.normalMapType===Yd,normalMapTangentSpace:b&&_.normalMapType===os,packedNormalMap:b&&_.normalMapType===os&&SS(_.normalMap.format),metalnessMap:q,roughnessMap:et,anisotropy:J,anisotropyMap:H,clearcoat:L,clearcoatMap:w,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:Et,diffuseRoughnessMap:Z,dispersion:ct,retroreflection:mt,iridescence:Y,iridescenceMap:rt,iridescenceThicknessMap:xt,sheen:W,sheenColorMap:It,sheenRoughnessMap:gt,specularMap:ft,specularColorMap:Vt,specularIntensityMap:ue,transmission:Q,transmissionMap:B,thicknessMap:ht,gradientMap:Tt,opaque:_.transparent===!1&&_.blending===kr&&_.alphaToCoverage===!1,alphaMap:bt,alphaTest:jt,alphaHash:Yt,combine:_.combine,mapUv:$t&&p(_.map.channel),aoMapUv:Xt&&p(_.aoMap.channel),lightMapUv:zt&&p(_.lightMap.channel),bumpMapUv:O&&p(_.bumpMap.channel),normalMapUv:b&&p(_.normalMap.channel),displacementMapUv:N&&p(_.displacementMap.channel),emissiveMapUv:F&&p(_.emissiveMap.channel),metalnessMapUv:q&&p(_.metalnessMap.channel),roughnessMapUv:et&&p(_.roughnessMap.channel),anisotropyMapUv:H&&p(_.anisotropyMap.channel),clearcoatMapUv:w&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:It&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:gt&&p(_.sheenRoughnessMap.channel),specularMapUv:ft&&p(_.specularMap.channel),specularColorMapUv:Vt&&p(_.specularColorMap.channel),specularIntensityMapUv:ue&&p(_.specularIntensityMap.channel),transmissionMapUv:B&&p(_.transmissionMap.channel),thicknessMapUv:ht&&p(_.thicknessMap.channel),alphaMapUv:bt&&p(_.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(b||J),vertexNormals:!!$.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!$.attributes.uv&&($t||bt),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||$.attributes.normal===void 0&&b===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:kt,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Bt,morphTextureStride:se,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(ie=>ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Lt,decodeVideoTexture:$t&&_.map.isVideoTexture===!0&&We.getTransfer(_.map.colorSpace)===$e,decodeVideoTextureEmissive:F&&_.emissiveMap.isVideoTexture===!0&&We.getTransfer(_.emissiveMap.colorSpace)===$e,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Tn,flipSided:_.side===wn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:we&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&_.extensions.multiDraw===!0||st)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)T.push(P),T.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(T,_),g(T,_)),T.push(_.customProgramCacheKey),T.join()}function m(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function g(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let T=f[_.type],P;if(T){let C=Zi[T];P=op.clone(C.uniforms)}else P=_.uniforms;return P}function S(_,T){let P=h.get(T);return P!==void 0?++P.usedTimes:(P=new yS(s,T,_,i),c.push(P),h.set(T,P)),P}function M(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function A(){o.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:A}}function wS(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function TS(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Mg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Sg(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,d,x,m,g){let v=s[t];return v===void 0?(v={id:f.id,object:f,geometry:p,material:d,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},s[t]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=d,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=g),t++,v}function l(f,p,d,x,m,g,v){v.reversedDepth===!0&&(m=-m);let S=o(f,p,d,x,m,g);d.transmission>0?n.push(S):d.transparent===!0?i.push(S):e.push(S)}function c(f,p,d,x,m,g){let v=o(f,p,d,x,m,g);d.transmission>0?n.unshift(v):d.transparent===!0?i.unshift(v):e.unshift(v)}function h(f,p){e.length>1&&e.sort(f||TS),n.length>1&&n.sort(p||Mg),i.length>1&&i.sort(p||Mg)}function u(){for(let f=t,p=s.length;f<p;f++){let d=s[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function AS(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Sg,s.set(n,[a])):i>=r.length?(a=new Sg,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function ES(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new Ft};break;case"SpotLight":e={position:new I,direction:new I,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function RS(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var CS=0;function IS(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function PS(s){let t=new ES,e=RS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new I,r=new Ee,a=new Ee;function o(c){let h=0,u=0,f=0,p=0,d=0,x=0,m=0,g=0,v=0,S=0,M=0,R=0,A=0,_=0,T=0,P=0;c.sort(IS);for(let z=0,X=c.length;z<X;z++){let V=c[z],$=V.color,at=V.intensity,dt=V.distance,nt=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===As?nt=V.shadow.map.texture:nt=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)h+=$.r*at,u+=$.g*at,f+=$.b*at;else if(V.isSunLight){let _t=t.get(V);if(_t.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let pt=V.shadow,St=e.get(V);St.shadowIntensity=pt.intensity,St.shadowBias=pt.bias,St.shadowNormalBias=pt.normalBias,St.shadowRadius=pt.radius,St.shadowMapSize.copy(pt.mapSize).multiply(pt.getFrameExtents()),n.sunShadow[d]=St,n.sunShadowMap[d]=nt;let Bt=pt.getViewportCount();for(let se=0;se<Bt;se++)n.sunShadowMatrix[x+se]=pt.getMatrix(se),n.sunShadowCascade[x+se]=pt._cascadeData[se];x+=Bt,d++}n.sun[p]=_t,p++}else if(V.isDirectionalLight){let _t=t.get(V);if(_t.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let pt=V.shadow,St=e.get(V);St.shadowIntensity=pt.intensity,St.shadowBias=pt.bias,St.shadowNormalBias=pt.normalBias,St.shadowRadius=pt.radius,St.shadowMapSize=pt.mapSize,n.directionalShadow[m]=St,n.directionalShadowMap[m]=nt,n.directionalShadowMatrix[m]=V.shadow.matrix,R++}n.directional[m]=_t,m++}else if(V.isSpotLight){let _t=t.get(V);_t.position.setFromMatrixPosition(V.matrixWorld),_t.color.copy($).multiplyScalar(at),_t.distance=dt,_t.coneCos=Math.cos(V.angle),_t.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),_t.decay=V.decay,n.spot[v]=_t;let pt=V.shadow;if(V.map&&(n.spotLightMap[T]=V.map,T++,pt.updateMatrices(V),V.castShadow&&P++),n.spotLightMatrix[v]=pt.matrix,V.castShadow){let St=e.get(V);St.shadowIntensity=pt.intensity,St.shadowBias=pt.bias,St.shadowNormalBias=pt.normalBias,St.shadowRadius=pt.radius,St.shadowMapSize=pt.mapSize,n.spotShadow[v]=St,n.spotShadowMap[v]=nt,_++}v++}else if(V.isRectAreaLight){let _t=t.get(V);_t.color.copy($).multiplyScalar(at),_t.halfWidth.set(V.width*.5,0,0),_t.halfHeight.set(0,V.height*.5,0),n.rectArea[S]=_t,S++}else if(V.isPointLight){let _t=t.get(V);if(_t.color.copy(V.color).multiplyScalar(V.intensity),_t.distance=V.distance,_t.decay=V.decay,V.castShadow){let pt=V.shadow,St=e.get(V);St.shadowIntensity=pt.intensity,St.shadowBias=pt.bias,St.shadowNormalBias=pt.normalBias,St.shadowRadius=pt.radius,St.shadowMapSize=pt.mapSize,St.shadowCameraNear=pt.camera.near,St.shadowCameraFar=pt.camera.far,n.pointShadow[g]=St,n.pointShadowMap[g]=nt,n.pointShadowMatrix[g]=V.shadow.matrix,A++}n.point[g]=_t,g++}else if(V.isHemisphereLight){let _t=t.get(V);_t.skyColor.copy(V.color).multiplyScalar(at),_t.groundColor.copy(V.groundColor).multiplyScalar(at),n.hemi[M]=_t,M++}}S>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.sunLength!==p||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==S||C.hemiLength!==M||C.numSunShadows!==d||C.numDirectionalShadows!==R||C.numPointShadows!==A||C.numSpotShadows!==_||C.numSpotMaps!==T)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=g,n.hemi.length=M,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-P,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=P,C.sunLength=p,C.directionalLength=m,C.pointLength=g,C.spotLength=v,C.rectAreaLength=S,C.hemiLength=M,C.numSunShadows=d,C.numDirectionalShadows=R,C.numPointShadows=A,C.numSpotShadows=_,C.numSpotMaps=T,n.version=CS++)}function l(c,h){let u=0,f=0,p=0,d=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let R=n.directional[f];R.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(g),f++}else if(M.isSpotLight){let R=n.spot[d];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let R=n.rectArea[x];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let R=n.point[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function bg(s){let t=new PS(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function LS(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new bg(s),t.set(i,[o])):r>=a.length?(o=new bg(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var DS=`void main() {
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
}`,US=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],FS=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],wg=new Ee,Tc=new I,xp=new I;function zS(s,t,e){let n=new ts,i=new Rt,r=new Rt,a=new qe,o=new Va,l=new Ha,c={},h=e.maxTextureSize,u={[qi]:wn,[wn]:qi,[Tn]:Tn},f=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:DS,fragmentShader:NS}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new be;d.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Re(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$s;let g=this.type;this.render=function(A,_,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===_d&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$s);let P=s.getRenderTarget(),C=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),X=s.state;X.setBlending(Qs),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let V=g!==this.type;V&&_.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(at=>at.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,at=A.length;$<at;$++){let dt=A[$],nt=dt.shadow;if(nt===void 0){ae("WebGLShadowMap:",dt,"has no shadow.");continue}if(nt.autoUpdate===!1&&nt.needsUpdate===!1)continue;i.copy(nt.mapSize);let _t=nt.getFrameExtents();i.multiply(_t),r.copy(nt.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/_t.x),i.x=r.x*_t.x,nt.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/_t.y),i.y=r.y*_t.y,nt.mapSize.y=r.y));let pt=s.state.buffers.depth.getReversed();if(nt.camera._reversedDepth=pt,nt.map===null||V===!0){if(nt.map!==null&&(nt.map.depthTexture!==null&&(nt.map.depthTexture.dispose(),nt.map.depthTexture=null),nt.map.dispose()),this.type===Gr){if(dt.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}nt.map=new Xn(i.x,i.y,{format:As,type:Ai,minFilter:Xe,magFilter:Xe,generateMipmaps:!1}),nt.map.texture.name=dt.name+".shadowMap",nt.map.depthTexture=new ns(i.x,i.y,In),nt.map.depthTexture.name=dt.name+".shadowMapDepth",nt.map.depthTexture.format=Oi,nt.map.depthTexture.compareFunction=null,nt.map.depthTexture.minFilter=nn,nt.map.depthTexture.magFilter=nn}else dt.isPointLight?(nt.map=new oo(i.x),nt.map.depthTexture=new Pa(i.x,xi)):(nt.map=new Xn(i.x,i.y),nt.map.depthTexture=new ns(i.x,i.y,xi)),nt.map.depthTexture.name=dt.name+".shadowMap",nt.map.depthTexture.format=Oi,this.type===$s?(nt.map.depthTexture.compareFunction=pt?nf:ef,nt.map.depthTexture.minFilter=Xe,nt.map.depthTexture.magFilter=Xe):(nt.map.depthTexture.compareFunction=null,nt.map.depthTexture.minFilter=nn,nt.map.depthTexture.magFilter=nn);nt.camera.updateProjectionMatrix()}nt.map.isWebGLCubeRenderTarget!==!0&&(nt.map.width!==i.x||nt.map.height!==i.y)&&nt.map.setSize(i.x,i.y);let St=nt.map.isWebGLCubeRenderTarget?6:nt.getViewportCount();dt.isPointLight!==!0&&nt.updateMatrices(dt,T);let Bt=(nt.camera.layers.mask&4294967294)!==0?nt.camera.layers:T.layers;for(let se=0;se<St;se++){let ve=nt.getCamera(se);if(dt.isPointLight){let U=nt.camera,Gt=nt.matrix,re=dt.distance||U.far;re!==U.far&&(U.far=re,U.updateProjectionMatrix()),Tc.setFromMatrixPosition(dt.matrixWorld),U.position.copy(Tc),xp.copy(U.position),xp.add(US[se]),U.up.copy(FS[se]),U.lookAt(xp),U.updateMatrixWorld(),Gt.makeTranslation(-Tc.x,-Tc.y,-Tc.z),wg.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),nt._frustum.setFromProjectionMatrix(wg,U.coordinateSystem,U.reversedDepth)}if(nt.map.isWebGLCubeRenderTarget)s.setRenderTarget(nt.map,se),s.clear();else{se===0&&(s.setRenderTarget(nt.map),s.clear());let U=nt.getViewport(se);a.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),X.viewport(a)}n=nt.getFrustum(se),M(_,T,ve,dt,Bt,this.type)}nt.isPointLightShadow!==!0&&this.type===Gr&&v(nt,T),nt.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(P,C,z)};function v(A,_){let T=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Xn(i.x,i.y,{format:As,type:Ai}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(_,null,T,f,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(_,null,T,p,x,null)}function S(A,_,T,P){let C=null,z=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(z!==void 0)C=z;else if(C=T.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let X=C.uuid,V=_.uuid,$=c[X];$===void 0&&($={},c[X]=$);let at=$[V];at===void 0&&(at=C.clone(),$[V]=at,_.addEventListener("dispose",R)),C=at}if(C.visible=_.visible,C.wireframe=_.wireframe,P===Gr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:u[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let X=s.properties.get(C);X.light=T}return C}function M(A,_,T,P,C,z){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&z===Gr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let $=t.update(A),at=A.material;if(Array.isArray(at)){let dt=$.groups;for(let nt=0,_t=dt.length;nt<_t;nt++){let pt=dt[nt],St=at[pt.materialIndex];if(St&&St.visible){let Bt=S(A,St,P,z);A.onBeforeShadow(s,A,_,T,$,Bt,pt),s.renderBufferDirect(T,null,$,Bt,A,pt),A.onAfterShadow(s,A,_,T,$,Bt,pt)}}}else if(at.visible){let dt=S(A,at,P,z);A.onBeforeShadow(s,A,_,T,$,dt,null),s.renderBufferDirect(T,null,$,dt,A,null),A.onAfterShadow(s,A,_,T,$,dt,null)}}let V=A.children;for(let $=0,at=V.length;$<at;$++)M(V[$],_,T,P,C,z)}function R(A){A.target.removeEventListener("dispose",R);for(let T in c){let P=c[T],C=A.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function OS(s,t){function e(){let B=!1,ht=new qe,Tt=null,bt=new qe(0,0,0,0);return{setMask:function(jt){Tt!==jt&&!B&&(s.colorMask(jt,jt,jt,jt),Tt=jt)},setLocked:function(jt){B=jt},setClear:function(jt,Yt,we,Lt,Le){Le===!0&&(jt*=Lt,Yt*=Lt,we*=Lt),ht.set(jt,Yt,we,Lt),bt.equals(ht)===!1&&(s.clearColor(jt,Yt,we,Lt),bt.copy(ht))},reset:function(){B=!1,Tt=null,bt.set(-1,0,0,0)}}}function n(){let B=!1,ht=!1,Tt=null,bt=null,jt=null;return{setReversed:function(Yt){if(ht!==Yt){let we=t.get("EXT_clip_control");Yt?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),ht=Yt;let Lt=jt;jt=null,this.setClear(Lt)}},getReversed:function(){return ht},setTest:function(Yt){Yt?kt(s.DEPTH_TEST):ce(s.DEPTH_TEST)},setMask:function(Yt){Tt!==Yt&&!B&&(s.depthMask(Yt),Tt=Yt)},setFunc:function(Yt){if(ht&&(Yt=Y0[Yt]),bt!==Yt){switch(Yt){case Do:s.depthFunc(s.NEVER);break;case No:s.depthFunc(s.ALWAYS);break;case Uo:s.depthFunc(s.LESS);break;case xr:s.depthFunc(s.LEQUAL);break;case Fo:s.depthFunc(s.EQUAL);break;case zo:s.depthFunc(s.GEQUAL);break;case Oo:s.depthFunc(s.GREATER);break;case Bo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}bt=Yt}},setLocked:function(Yt){B=Yt},setClear:function(Yt){jt!==Yt&&(jt=Yt,ht&&(Yt=1-Yt),s.clearDepth(Yt))},reset:function(){B=!1,Tt=null,bt=null,jt=null,ht=!1}}}function i(){let B=!1,ht=null,Tt=null,bt=null,jt=null,Yt=null,we=null,Lt=null,Le=null;return{setTest:function(pe){B||(pe?kt(s.STENCIL_TEST):ce(s.STENCIL_TEST))},setMask:function(pe){ht!==pe&&!B&&(s.stencilMask(pe),ht=pe)},setFunc:function(pe,ie,Oe){(Tt!==pe||bt!==ie||jt!==Oe)&&(s.stencilFunc(pe,ie,Oe),Tt=pe,bt=ie,jt=Oe)},setOp:function(pe,ie,Oe){(Yt!==pe||we!==ie||Lt!==Oe)&&(s.stencilOp(pe,ie,Oe),Yt=pe,we=ie,Lt=Oe)},setLocked:function(pe){B=pe},setClear:function(pe){Le!==pe&&(s.clearStencil(pe),Le=pe)},reset:function(){B=!1,ht=null,Tt=null,bt=null,jt=null,Yt=null,we=null,Lt=null,Le=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,d=[],x=null,m=!1,g=null,v=null,S=null,M=null,R=null,A=null,_=null,T=new Ft(0,0,0),P=0,C=!1,z=null,X=null,V=null,$=null,at=null,dt=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),nt=!1,_t=0,pt=s.getParameter(s.VERSION);pt.indexOf("WebGL")!==-1?(_t=parseFloat(/^WebGL (\d)/.exec(pt)[1]),nt=_t>=1):pt.indexOf("OpenGL ES")!==-1&&(_t=parseFloat(/^OpenGL ES (\d)/.exec(pt)[1]),nt=_t>=2);let St=null,Bt={},se=s.getParameter(s.SCISSOR_BOX),ve=s.getParameter(s.VIEWPORT),U=new qe().fromArray(se),Gt=new qe().fromArray(ve);function re(B,ht,Tt,bt){let jt=new Uint8Array(4),Yt=s.createTexture();s.bindTexture(B,Yt),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let we=0;we<Tt;we++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(ht,0,s.RGBA,1,1,bt,0,s.RGBA,s.UNSIGNED_BYTE,jt):s.texImage2D(ht+we,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,jt);return Yt}let le={};le[s.TEXTURE_2D]=re(s.TEXTURE_2D,s.TEXTURE_2D,1),le[s.TEXTURE_CUBE_MAP]=re(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[s.TEXTURE_2D_ARRAY]=re(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),le[s.TEXTURE_3D]=re(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),kt(s.DEPTH_TEST),a.setFunc(xr),b(!1),N(Nu),kt(s.CULL_FACE),zt(Qs);function kt(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function ce(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function st(B,ht){return B===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===ht&&f[s.READ_FRAMEBUFFER]===ht?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ht),f[s.DRAW_FRAMEBUFFER]=ht,f[s.READ_FRAMEBUFFER]=ht,!0):f[B]===ht?!1:(s.bindFramebuffer(B,ht),f[B]=ht,!0)}function $t(B){return B===s.FRAMEBUFFER&&(B=s.DRAW_FRAMEBUFFER),f[B]||null}function Zt(B,ht){let Tt=d,bt=!1;if(B){Tt=p.get(ht),Tt===void 0&&(Tt=[],p.set(ht,Tt));let jt=B.textures;if(Tt.length!==jt.length||Tt[0]!==s.COLOR_ATTACHMENT0){for(let Yt=0,we=jt.length;Yt<we;Yt++)Tt[Yt]=s.COLOR_ATTACHMENT0+Yt;Tt.length=jt.length,bt=!0}}else Tt[0]!==s.BACK&&(Tt[0]=s.BACK,bt=!0);bt&&s.drawBuffers(Tt)}function Fe(B){return x!==B?(s.useProgram(B),x=B,!0):!1}let yt={[tr]:s.FUNC_ADD,[yd]:s.FUNC_SUBTRACT,[Md]:s.FUNC_REVERSE_SUBTRACT};yt[Sd]=s.MIN,yt[bd]=s.MAX;let Xt={[wd]:s.ZERO,[Td]:s.ONE,[Ad]:s.SRC_COLOR,[Ou]:s.SRC_ALPHA,[Ld]:s.SRC_ALPHA_SATURATE,[Id]:s.DST_COLOR,[Rd]:s.DST_ALPHA,[Ed]:s.ONE_MINUS_SRC_COLOR,[Bu]:s.ONE_MINUS_SRC_ALPHA,[Pd]:s.ONE_MINUS_DST_COLOR,[Cd]:s.ONE_MINUS_DST_ALPHA,[Dd]:s.CONSTANT_COLOR,[Nd]:s.ONE_MINUS_CONSTANT_COLOR,[Ud]:s.CONSTANT_ALPHA,[Fd]:s.ONE_MINUS_CONSTANT_ALPHA};function zt(B,ht,Tt,bt,jt,Yt,we,Lt,Le,pe){if(B===Qs){m===!0&&(ce(s.BLEND),m=!1);return}if(m===!1&&(kt(s.BLEND),m=!0),B!==vd){if(B!==g||pe!==C){if((v!==tr||R!==tr)&&(s.blendEquation(s.FUNC_ADD),v=tr,R=tr),pe)switch(B){case kr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Uu:s.blendFunc(s.ONE,s.ONE);break;case Fu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case zu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:_e("WebGLState: Invalid blending: ",B);break}else switch(B){case kr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Uu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Fu:_e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zu:_e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_e("WebGLState: Invalid blending: ",B);break}S=null,M=null,A=null,_=null,T.set(0,0,0),P=0,g=B,C=pe}return}jt=jt||ht,Yt=Yt||Tt,we=we||bt,(ht!==v||jt!==R)&&(s.blendEquationSeparate(yt[ht],yt[jt]),v=ht,R=jt),(Tt!==S||bt!==M||Yt!==A||we!==_)&&(s.blendFuncSeparate(Xt[Tt],Xt[bt],Xt[Yt],Xt[we]),S=Tt,M=bt,A=Yt,_=we),(Lt.equals(T)===!1||Le!==P)&&(s.blendColor(Lt.r,Lt.g,Lt.b,Le),T.copy(Lt),P=Le),g=B,C=!1}function O(B,ht){B.side===Tn?ce(s.CULL_FACE):kt(s.CULL_FACE);let Tt=B.side===wn;ht&&(Tt=!Tt),b(Tt),B.blending===kr&&B.transparent===!1?zt(Qs):zt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let bt=B.stencilWrite;o.setTest(bt),bt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),q(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?kt(s.SAMPLE_ALPHA_TO_COVERAGE):ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function b(B){z!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),z=B)}function N(B){B!==gd?(kt(s.CULL_FACE),B!==X&&(B===Nu?s.cullFace(s.BACK):B===xd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ce(s.CULL_FACE),X=B}function F(B){B!==V&&(nt&&s.lineWidth(B),V=B)}function q(B,ht,Tt){B?(kt(s.POLYGON_OFFSET_FILL),($!==ht||at!==Tt)&&($=ht,at=Tt,a.getReversed()&&(ht=-ht,Tt=-Tt),s.polygonOffset(ht,Tt))):ce(s.POLYGON_OFFSET_FILL)}function et(B){B?kt(s.SCISSOR_TEST):ce(s.SCISSOR_TEST)}function J(B){B===void 0&&(B=s.TEXTURE0+dt-1),St!==B&&(s.activeTexture(B),St=B)}function L(B,ht,Tt){Tt===void 0&&(St===null?Tt=s.TEXTURE0+dt-1:Tt=St);let bt=Bt[Tt];bt===void 0&&(bt={type:void 0,texture:void 0},Bt[Tt]=bt),(bt.type!==B||bt.texture!==ht)&&(St!==Tt&&(s.activeTexture(Tt),St=Tt),s.bindTexture(B,ht||le[B]),bt.type=B,bt.texture=ht)}function Et(){let B=Bt[St];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ct(){try{s.compressedTexImage2D(...arguments)}catch(B){_e("WebGLState:",B)}}function mt(){try{s.compressedTexImage3D(...arguments)}catch(B){_e("WebGLState:",B)}}function Y(){try{s.texSubImage2D(...arguments)}catch(B){_e("WebGLState:",B)}}function W(){try{s.texSubImage3D(...arguments)}catch(B){_e("WebGLState:",B)}}function Q(){try{s.compressedTexSubImage2D(...arguments)}catch(B){_e("WebGLState:",B)}}function H(){try{s.compressedTexSubImage3D(...arguments)}catch(B){_e("WebGLState:",B)}}function w(){try{s.texStorage2D(...arguments)}catch(B){_e("WebGLState:",B)}}function y(){try{s.texStorage3D(...arguments)}catch(B){_e("WebGLState:",B)}}function G(){try{s.texImage2D(...arguments)}catch(B){_e("WebGLState:",B)}}function Z(){try{s.texImage3D(...arguments)}catch(B){_e("WebGLState:",B)}}function rt(B){return u[B]!==void 0?u[B]:s.getParameter(B)}function xt(B,ht){u[B]!==ht&&(s.pixelStorei(B,ht),u[B]=ht)}function It(B){U.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),U.copy(B))}function gt(B){Gt.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),Gt.copy(B))}function ft(B,ht){let Tt=c.get(ht);Tt===void 0&&(Tt=new WeakMap,c.set(ht,Tt));let bt=Tt.get(B);bt===void 0&&(bt=s.getUniformBlockIndex(ht,B.name),s.uniformBlockBinding(ht,bt,bt),Tt.set(B,bt))}function Vt(B,ht,Tt){let jt=c.get(ht).get(B);l[jt]!==Tt&&(s.bindBufferBase(s.UNIFORM_BUFFER,jt,Tt),l[jt]=Tt)}function ue(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},St=null,Bt={},f={},l={},p=new WeakMap,d=[],x=null,m=!1,g=null,v=null,S=null,M=null,R=null,A=null,_=null,T=new Ft(0,0,0),P=0,C=!1,z=null,X=null,V=null,$=null,at=null,U.set(0,0,s.canvas.width,s.canvas.height),Gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:kt,disable:ce,bindFramebuffer:st,getBoundFramebuffer:$t,drawBuffers:Zt,useProgram:Fe,setBlending:zt,setMaterial:O,setFlipSided:b,setCullFace:N,setLineWidth:F,setPolygonOffset:q,setScissorTest:et,activeTexture:J,bindTexture:L,unbindTexture:Et,compressedTexImage2D:ct,compressedTexImage3D:mt,texImage2D:G,texImage3D:Z,pixelStorei:xt,getParameter:rt,updateUBOMapping:ft,uniformBlockBinding:Vt,texStorage2D:w,texStorage3D:y,texSubImage2D:Y,texSubImage3D:W,compressedTexSubImage2D:Q,compressedTexSubImage3D:H,scissor:It,viewport:gt,reset:ue}}function BS(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,x=new FinalizationRegistry(w=>d.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,y){return m?new OffscreenCanvas(w,y):Aa("canvas")}function v(w,y,G){let Z=1,rt=H(w);if((rt.width>G||rt.height>G)&&(Z=G/Math.max(rt.width,rt.height)),Z<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let xt=Math.floor(Z*rt.width),It=Math.floor(Z*rt.height);f===void 0&&(f=g(xt,It));let gt=y?g(xt,It):f;return gt.width=xt,gt.height=It,gt.getContext("2d").drawImage(w,0,0,xt,It),ae("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+xt+"x"+It+")."),gt}else return"data"in w&&ae("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),w;return w}function S(w){return w.type===In&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function M(w){s.generateMipmap(w)}function R(w){return w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?s.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(w,y,G,Z,rt,xt=!1){if(w!==null){if(s[w]!==void 0)return s[w];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let It;Z&&(It=t.get("EXT_texture_norm16"),It||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let gt=y;if(y===s.RED&&(G===s.FLOAT&&(gt=s.R32F),G===s.HALF_FLOAT&&(gt=s.R16F),G===s.UNSIGNED_BYTE&&(gt=s.R8),G===s.UNSIGNED_SHORT&&It&&(gt=It.R16_EXT),G===s.SHORT&&It&&(gt=It.R16_SNORM_EXT)),y===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(gt=s.R8UI),G===s.UNSIGNED_SHORT&&(gt=s.R16UI),G===s.UNSIGNED_INT&&(gt=s.R32UI),G===s.BYTE&&(gt=s.R8I),G===s.SHORT&&(gt=s.R16I),G===s.INT&&(gt=s.R32I)),y===s.RG&&(G===s.FLOAT&&(gt=s.RG32F),G===s.HALF_FLOAT&&(gt=s.RG16F),G===s.UNSIGNED_BYTE&&(gt=s.RG8),G===s.UNSIGNED_SHORT&&It&&(gt=It.RG16_EXT),G===s.SHORT&&It&&(gt=It.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(gt=s.RG8UI),G===s.UNSIGNED_SHORT&&(gt=s.RG16UI),G===s.UNSIGNED_INT&&(gt=s.RG32UI),G===s.BYTE&&(gt=s.RG8I),G===s.SHORT&&(gt=s.RG16I),G===s.INT&&(gt=s.RG32I)),y===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(gt=s.RGB8UI),G===s.UNSIGNED_SHORT&&(gt=s.RGB16UI),G===s.UNSIGNED_INT&&(gt=s.RGB32UI),G===s.BYTE&&(gt=s.RGB8I),G===s.SHORT&&(gt=s.RGB16I),G===s.INT&&(gt=s.RGB32I)),y===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(gt=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(gt=s.RGBA16UI),G===s.UNSIGNED_INT&&(gt=s.RGBA32UI),G===s.BYTE&&(gt=s.RGBA8I),G===s.SHORT&&(gt=s.RGBA16I),G===s.INT&&(gt=s.RGBA32I)),y===s.RGB&&(G===s.UNSIGNED_SHORT&&It&&(gt=It.RGB16_EXT),G===s.SHORT&&It&&(gt=It.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(gt=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(gt=s.R11F_G11F_B10F)),y===s.RGBA){let ft=xt?Ta:We.getTransfer(rt);G===s.FLOAT&&(gt=s.RGBA32F),G===s.HALF_FLOAT&&(gt=s.RGBA16F),G===s.UNSIGNED_BYTE&&(gt=ft===$e?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&It&&(gt=It.RGBA16_EXT),G===s.SHORT&&It&&(gt=It.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(gt=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(gt=s.RGB5_A1)}return(gt===s.R16F||gt===s.R32F||gt===s.RG16F||gt===s.RG32F||gt===s.RGBA16F||gt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function _(w,y){let G;return w?y===null||y===xi||y===er?G=s.DEPTH24_STENCIL8:y===In?G=s.DEPTH32F_STENCIL8:y===Wr&&(G=s.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===xi||y===er?G=s.DEPTH_COMPONENT24:y===In?G=s.DEPTH_COMPONENT32F:y===Wr&&(G=s.DEPTH_COMPONENT16),G}function T(w,y){return S(w)===!0||w.isFramebufferTexture&&w.minFilter!==nn&&w.minFilter!==Xe?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function P(w){let y=new WeakRef(w);n.get(w).__ref=y,d.add(y),x.register(w,y,y)}function C(w){let y=n.get(w).__ref;y!==void 0&&(d.delete(y),x.unregister(y))}function z(w){V(w.target)}function X(w){$(w.target)}function V(w){w.removeEventListener("dispose",z),C(w),dt(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function $(w){w.removeEventListener("dispose",X),C(w),_t(w)}function at(){for(let w of d){let y=w.deref();y!==void 0&&(y.isRenderTarget===!0?$(y):V(y))}d.clear(),u.clear()}function dt(w){let y=n.get(w);if(y.__webglInit===void 0)return;let G=w.source,Z=p.get(G);if(Z){let rt=Z[y.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&nt(w),Object.keys(Z).length===0&&p.delete(G)}n.remove(w)}function nt(w){let y=n.get(w);s.deleteTexture(y.__webglTexture);let G=w.source,Z=p.get(G);delete Z[y.__cacheKey],a.memory.textures--}function _t(w){let y=n.get(w);y.__depthDisposeCallback&&y.__depthDisposeCallback();let G=w.depthTexture;if(G&&G.renderTarget===w&&V(G),w.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(y.__webglFramebuffer[rt]))for(let xt=0;xt<y.__webglFramebuffer[rt].length;xt++)s.deleteFramebuffer(y.__webglFramebuffer[rt][xt]);else s.deleteFramebuffer(y.__webglFramebuffer[rt]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[rt])}else{if(Array.isArray(y.__webglFramebuffer))for(let rt=0;rt<y.__webglFramebuffer.length;rt++)s.deleteFramebuffer(y.__webglFramebuffer[rt]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let rt=0;rt<y.__webglColorRenderbuffer.length;rt++)y.__webglColorRenderbuffer[rt]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[rt]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let Z=w.textures;for(let rt=0,xt=Z.length;rt<xt;rt++){let It=n.get(Z[rt]);It.__webglTexture&&(s.deleteTexture(It.__webglTexture),a.memory.textures--),n.remove(Z[rt])}n.remove(w)}let pt=0;function St(){pt=0}function Bt(){return pt}function se(w){pt=w}function ve(){let w=pt;return w>=i.maxTextures&&ae("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+i.maxTextures),pt+=1,w}function U(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.mipmapsAutoUpdate),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function Gt(w,y){let G=n.get(w);if(w.isVideoTexture&&W(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&G.__version!==w.version){let Z=w.image;if(Z===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(G,w,y);return}}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+y)}function re(w,y){let G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){zt(G,w,y);return}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+y)}function le(w,y){let G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){zt(G,w,y);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+y)}function kt(w,y){let G=n.get(w);if(w.version>0&&G.__version!==w.version){O(G,w,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+y)}let ce={[ya]:s.REPEAT,[Kn]:s.CLAMP_TO_EDGE,[Ma]:s.MIRRORED_REPEAT},st={[nn]:s.NEAREST,[$a]:s.NEAREST_MIPMAP_NEAREST,[Bl]:s.NEAREST_MIPMAP_LINEAR,[Xe]:s.LINEAR,[Yu]:s.LINEAR_MIPMAP_NEAREST,[as]:s.LINEAR_MIPMAP_LINEAR},$t={[Jd]:s.NEVER,[sf]:s.ALWAYS,[jd]:s.LESS,[ef]:s.LEQUAL,[Kd]:s.EQUAL,[nf]:s.GEQUAL,[$d]:s.GREATER,[Qd]:s.NOTEQUAL};function Zt(w,y){let G=y.magFilter,Z=y.minFilter;if(y.type===In&&y.format!==Oi&&y.format!==Yi&&t.has("OES_texture_float_linear")===!1&&((G!==nn||Z!==nn&&Z!==$a)&&zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=nn,Z=Z!==nn&&Z!==Xe&&y.mipmaps.length>0?$a:nn),s.texParameteri(w,s.TEXTURE_WRAP_S,ce[y.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,ce[y.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,ce[y.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,st[G]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,st[Z]),y.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,$t[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===nn||y.minFilter!==Bl&&y.minFilter!==as||y.type===In&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(w,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Fe(w,y){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",z),P(y));let Z=y.source,rt=p.get(Z);rt===void 0&&(rt={},p.set(Z,rt));let xt=U(y);if(xt!==w.__cacheKey){rt[xt]===void 0&&(rt[xt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),rt[xt].usedTimes++;let It=rt[w.__cacheKey];It!==void 0&&(rt[w.__cacheKey].usedTimes--,It.usedTimes===0&&nt(y)),w.__cacheKey=xt,w.__webglTexture=rt[xt].texture}return G}function yt(w,y,G){return Math.floor(Math.floor(w/G)/y)}function Xt(w,y,G,Z){let xt=w.updateRanges;if(xt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,G,Z,y.data);else{xt.sort((ue,B)=>ue.start-B.start);let It=0;for(let ue=1;ue<xt.length;ue++){let B=xt[It],ht=xt[ue],Tt=B.start+B.count,bt=yt(ht.start,y.width,4),jt=yt(B.start,y.width,4);ht.start<=Tt+1&&bt===jt&&yt(ht.start+ht.count-1,y.width,4)===bt?B.count=Math.max(B.count,ht.start+ht.count-B.start):(++It,xt[It]=ht)}xt.length=It+1;let gt=e.getParameter(s.UNPACK_ROW_LENGTH),ft=e.getParameter(s.UNPACK_SKIP_PIXELS),Vt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let ue=0,B=xt.length;ue<B;ue++){let ht=xt[ue],Tt=Math.floor(ht.start/4),bt=Math.ceil(ht.count/4),jt=Tt%y.width,Yt=Math.floor(Tt/y.width),we=bt,Lt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,jt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Yt),e.texSubImage2D(s.TEXTURE_2D,0,jt,Yt,we,Lt,G,Z,y.data)}w.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,gt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(s.UNPACK_SKIP_ROWS,Vt)}}function zt(w,y,G){let Z=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Z=s.TEXTURE_3D);let rt=Fe(w,y),xt=y.source;e.bindTexture(Z,w.__webglTexture,s.TEXTURE0+G);let It=n.get(xt);if(xt.version!==It.__version||rt===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let Lt=We.getPrimaries(We.workingColorSpace),Le=y.colorSpace===ls?null:We.getPrimaries(y.colorSpace),pe=y.colorSpace===ls||Lt===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let ft=v(y.image,!1,i.maxTextureSize);ft=Q(y,ft);let Vt=r.convert(y.format,y.colorSpace),ue=r.convert(y.type),B=A(y.internalFormat,Vt,ue,y.normalized,y.colorSpace,y.isVideoTexture);Zt(Z,y);let ht,Tt=y.mipmaps,bt=y.isVideoTexture!==!0,jt=It.__version===void 0||rt===!0,Yt=xt.dataReady,we=T(y,ft);if(y.isDepthTexture)B=_(y.format===Yi,y.type),jt&&(bt?e.texStorage2D(s.TEXTURE_2D,1,B,ft.width,ft.height):e.texImage2D(s.TEXTURE_2D,0,B,ft.width,ft.height,0,Vt,ue,null));else if(y.isDataTexture)if(Tt.length>0){bt&&jt&&e.texStorage2D(s.TEXTURE_2D,we,B,Tt[0].width,Tt[0].height);for(let Lt=0,Le=Tt.length;Lt<Le;Lt++)ht=Tt[Lt],bt?Yt&&e.texSubImage2D(s.TEXTURE_2D,Lt,0,0,ht.width,ht.height,Vt,ue,ht.data):e.texImage2D(s.TEXTURE_2D,Lt,B,ht.width,ht.height,0,Vt,ue,ht.data);y.generateMipmaps=!1}else bt?(jt&&e.texStorage2D(s.TEXTURE_2D,we,B,ft.width,ft.height),Yt&&Xt(y,ft,Vt,ue)):e.texImage2D(s.TEXTURE_2D,0,B,ft.width,ft.height,0,Vt,ue,ft.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){bt&&jt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,we,B,Tt[0].width,Tt[0].height,ft.depth);for(let Lt=0,Le=Tt.length;Lt<Le;Lt++)if(ht=Tt[Lt],y.format!==Pn)if(Vt!==null)if(bt){if(Yt)if(y.layerUpdates.size>0){let pe=lf(ht.width,ht.height,y.format,y.type);for(let ie of y.layerUpdates){let Oe=ht.data.subarray(ie*pe/ht.data.BYTES_PER_ELEMENT,(ie+1)*pe/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Lt,0,0,ie,ht.width,ht.height,1,Vt,Oe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Lt,0,0,0,ht.width,ht.height,ft.depth,Vt,ht.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Lt,B,ht.width,ht.height,ft.depth,0,ht.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Yt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Lt,0,0,0,ht.width,ht.height,ft.depth,Vt,ue,ht.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Lt,B,ht.width,ht.height,ft.depth,0,Vt,ue,ht.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{bt&&jt&&e.texStorage2D(s.TEXTURE_2D,we,B,Tt[0].width,Tt[0].height);for(let Lt=0,Le=Tt.length;Lt<Le;Lt++)ht=Tt[Lt],y.format!==Pn?Vt!==null?bt?Yt&&e.compressedTexSubImage2D(s.TEXTURE_2D,Lt,0,0,ht.width,ht.height,Vt,ht.data):e.compressedTexImage2D(s.TEXTURE_2D,Lt,B,ht.width,ht.height,0,ht.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Yt&&e.texSubImage2D(s.TEXTURE_2D,Lt,0,0,ht.width,ht.height,Vt,ue,ht.data):e.texImage2D(s.TEXTURE_2D,Lt,B,ht.width,ht.height,0,Vt,ue,ht.data)}else if(y.isDataArrayTexture)if(bt){if(jt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,we,B,ft.width,ft.height,ft.depth),Yt)if(y.layerUpdates.size>0){let Lt=lf(ft.width,ft.height,y.format,y.type);for(let Le of y.layerUpdates){let pe=ft.data.subarray(Le*Lt/ft.data.BYTES_PER_ELEMENT,(Le+1)*Lt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Le,ft.width,ft.height,1,Vt,ue,pe)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Vt,ue,ft.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,B,ft.width,ft.height,ft.depth,0,Vt,ue,ft.data);else if(y.isData3DTexture)bt?(jt&&e.texStorage3D(s.TEXTURE_3D,we,B,ft.width,ft.height,ft.depth),Yt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Vt,ue,ft.data)):e.texImage3D(s.TEXTURE_3D,0,B,ft.width,ft.height,ft.depth,0,Vt,ue,ft.data);else if(y.isFramebufferTexture){if(jt)if(bt)e.texStorage2D(s.TEXTURE_2D,we,B,ft.width,ft.height);else{let Lt=ft.width,Le=ft.height;for(let pe=0;pe<we;pe++)e.texImage2D(s.TEXTURE_2D,pe,B,Lt,Le,0,Vt,ue,null),Lt>>=1,Le>>=1}}else if(y.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let Lt=s.canvas;if(Lt.getAttribute("content")!=="drawable"&&Lt.setAttribute("content","drawable"),ft.hasAttribute("drawable")||ft.setAttribute("drawable",""),ft.parentNode!==Lt){Lt.appendChild(ft),u.add(y),Lt.onpaint=Oe=>{let un=Oe.changedElements;for(let ii of u)un.includes(ii.image)&&(ii.needsUpdate=!0)},Lt.requestPaint();return}let Le;try{Le=Lt.getElementImageDefaultSize(ft)}catch(Oe){if(Oe.name!=="InvalidStateError")throw Oe;Lt.requestPaint();return}let pe=Math.ceil(Le.width),ie=Math.ceil(Le.height);if(pe===0||ie===0)return;(jt||w.__width!==pe||w.__height!==ie)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,pe,ie,0,s.RGBA,s.UNSIGNED_BYTE,null),w.__width=pe,w.__height=ie),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ft,{width:pe,height:ie}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Tt.length>0){if(bt&&jt){let Lt=H(Tt[0]);e.texStorage2D(s.TEXTURE_2D,we,B,Lt.width,Lt.height)}for(let Lt=0,Le=Tt.length;Lt<Le;Lt++)ht=Tt[Lt],bt?Yt&&e.texSubImage2D(s.TEXTURE_2D,Lt,0,0,Vt,ue,ht):e.texImage2D(s.TEXTURE_2D,Lt,B,Vt,ue,ht);y.generateMipmaps=!1}else if(bt){if(jt){let Lt=H(ft);e.texStorage2D(s.TEXTURE_2D,we,B,Lt.width,Lt.height)}Yt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Vt,ue,ft)}else e.texImage2D(s.TEXTURE_2D,0,B,Vt,ue,ft);S(y)&&y.mipmapsAutoUpdate===!0&&M(Z),It.__version=xt.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function O(w,y,G){if(y.image.length!==6)return;let Z=Fe(w,y),rt=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+G);let xt=n.get(rt);if(rt.version!==xt.__version||Z===!0){e.activeTexture(s.TEXTURE0+G);let It=We.getPrimaries(We.workingColorSpace),gt=y.colorSpace===ls?null:We.getPrimaries(y.colorSpace),ft=y.colorSpace===ls||It===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Vt=y.isCompressedTexture||y.image[0].isCompressedTexture,ue=y.image[0]&&y.image[0].isDataTexture,B=[];for(let ie=0;ie<6;ie++)!Vt&&!ue?B[ie]=v(y.image[ie],!0,i.maxCubemapSize):B[ie]=ue?y.image[ie].image:y.image[ie],B[ie]=Q(y,B[ie]);let ht=B[0],Tt=r.convert(y.format,y.colorSpace),bt=r.convert(y.type),jt=A(y.internalFormat,Tt,bt,y.normalized,y.colorSpace),Yt=y.isVideoTexture!==!0,we=xt.__version===void 0||Z===!0,Lt=rt.dataReady,Le=T(y,ht);Zt(s.TEXTURE_CUBE_MAP,y);let pe;if(y.isDepthTexture){if(jt=_(y.format===Yi,y.type),we)if(Yt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,jt,ht.width,ht.height);else for(let ie=0;ie<6;ie++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,jt,ht.width,ht.height,0,Tt,bt,null)}else if(Vt){Yt&&we&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Le,jt,ht.width,ht.height);for(let ie=0;ie<6;ie++){pe=B[ie].mipmaps;for(let Oe=0;Oe<pe.length;Oe++){let un=pe[Oe];y.format!==Pn?Tt!==null?Yt?Lt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Oe,0,0,un.width,un.height,Tt,un.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Oe,jt,un.width,un.height,0,un.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?Lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Oe,0,0,un.width,un.height,Tt,bt,un.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Oe,jt,un.width,un.height,0,Tt,bt,un.data)}}}else{if(pe=y.mipmaps,Yt&&we){pe.length>0&&Le++;let ie=H(B[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Le,jt,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ue){Yt?Lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,B[ie].width,B[ie].height,Tt,bt,B[ie].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,jt,B[ie].width,B[ie].height,0,Tt,bt,B[ie].data);for(let Oe=0;Oe<pe.length;Oe++){let ii=pe[Oe].image[ie].image;Yt?Lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Oe+1,0,0,ii.width,ii.height,Tt,bt,ii.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Oe+1,jt,ii.width,ii.height,0,Tt,bt,ii.data)}}else{Yt?Lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Tt,bt,B[ie]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,jt,Tt,bt,B[ie]);for(let Oe=0;Oe<pe.length;Oe++){let un=pe[Oe];Yt?Lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Oe+1,0,0,Tt,bt,un.image[ie]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Oe+1,jt,Tt,bt,un.image[ie])}}}S(y)&&y.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),xt.__version=rt.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function b(w,y,G,Z,rt,xt){let It=r.convert(G.format,G.colorSpace),gt=r.convert(G.type),ft=A(G.internalFormat,It,gt,G.normalized,G.colorSpace),Vt=n.get(y),ue=n.get(G);if(ue.__renderTarget=y,!Vt.__hasExternalTextures){let B=Math.max(1,y.width>>xt),ht=Math.max(1,y.height>>xt);rt===s.TEXTURE_3D||rt===s.TEXTURE_2D_ARRAY?e.texImage3D(rt,xt,ft,B,ht,y.depth,0,It,gt,null):e.texImage2D(rt,xt,ft,B,ht,0,It,gt,null)}e.bindFramebuffer(s.FRAMEBUFFER,w),Y(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,rt,ue.__webglTexture,0,mt(y)):(rt===s.TEXTURE_2D||rt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,rt,ue.__webglTexture,xt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function N(w,y,G){if(s.bindRenderbuffer(s.RENDERBUFFER,w),y.depthBuffer){let Z=y.depthTexture,rt=Z&&Z.isDepthTexture?Z.type:null,xt=_(y.stencilBuffer,rt),It=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Y(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt(y),xt,y.width,y.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt(y),xt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,xt,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,It,s.RENDERBUFFER,w)}else{let Z=y.textures;for(let rt=0;rt<Z.length;rt++){let xt=Z[rt],It=r.convert(xt.format,xt.colorSpace),gt=r.convert(xt.type),ft=A(xt.internalFormat,It,gt,xt.normalized,xt.colorSpace);Y(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt(y),ft,y.width,y.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt(y),ft,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,ft,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function F(w,y,G){let Z=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(y.depthTexture);rt.__renderTarget=y;let xt=Z?y.depthTexture.image[0]:y.depthTexture.image;(!rt.__webglTexture||xt.width!==y.width||xt.height!==y.height)&&(xt.width=y.width,xt.height=y.height,y.depthTexture.needsUpdate=!0),Z?kt(y.depthTexture,0):Gt(y.depthTexture,0);let It=rt.__webglTexture,gt=mt(y),ft=Z?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,Vt=y.depthTexture.format===Yi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===Oi)Y(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Vt,ft,It,0,gt):s.framebufferTexture2D(s.FRAMEBUFFER,Vt,ft,It,0);else if(y.depthTexture.format===Yi)Y(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Vt,ft,It,0,gt):s.framebufferTexture2D(s.FRAMEBUFFER,Vt,ft,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function q(w){let y=n.get(w),G=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){let Z=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Z){let rt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Z.removeEventListener("dispose",rt)};Z.addEventListener("dispose",rt),y.__depthDisposeCallback=rt}y.__boundDepthTexture=Z}if(w.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let Z=0;Z<6;Z++)F(y.__webglFramebuffer[Z],w,Z);else w.texture.mipmaps.length>0?F(y.__webglFramebuffer[0],w,0):F(y.__webglFramebuffer,w,0);else if(G){y.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[Z]),y.__webglDepthbuffer[Z]===void 0)y.__webglDepthbuffer[Z]=s.createRenderbuffer(),N(y.__webglDepthbuffer[Z],w,!1);else{let rt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=y.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,xt),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,xt)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),N(y.__webglDepthbuffer,w,!1);else{let rt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xt),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,xt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function et(w,y,G){let Z=n.get(w);y!==void 0&&b(Z.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&q(w)}function J(w){let y=w.texture,G=n.get(w),Z=n.get(y);w.addEventListener("dispose",X),P(w);let rt=w.textures,xt=w.isWebGLCubeRenderTarget===!0,It=rt.length>1;if(It||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=y.version,a.memory.textures++),xt){G.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(y.mipmaps.length>0){G.__webglFramebuffer[gt]=[];for(let ft=0;ft<y.mipmaps.length;ft++)G.__webglFramebuffer[gt][ft]=s.createFramebuffer()}else G.__webglFramebuffer[gt]=s.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let gt=0;gt<y.mipmaps.length;gt++)G.__webglFramebuffer[gt]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(It)for(let gt=0,ft=rt.length;gt<ft;gt++){let Vt=n.get(rt[gt]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=s.createTexture(),a.memory.textures++)}if(w.samples>0&&Y(w)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let gt=0;gt<rt.length;gt++){let ft=rt[gt];G.__webglColorRenderbuffer[gt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[gt]);let Vt=r.convert(ft.format,ft.colorSpace),ue=r.convert(ft.type),B=A(ft.internalFormat,Vt,ue,ft.normalized,ft.colorSpace,w.isXRRenderTarget===!0),ht=mt(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,B,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,G.__webglColorRenderbuffer[gt])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),N(G.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(xt){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Zt(s.TEXTURE_CUBE_MAP,y);for(let gt=0;gt<6;gt++)if(y.mipmaps.length>0)for(let ft=0;ft<y.mipmaps.length;ft++)b(G.__webglFramebuffer[gt][ft],w,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ft);else b(G.__webglFramebuffer[gt],w,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);S(y)?M(s.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(It){for(let gt=0,ft=rt.length;gt<ft;gt++){let Vt=rt[gt],ue=n.get(Vt),B=s.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(B=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(B,ue.__webglTexture),Zt(B,Vt),b(G.__webglFramebuffer,w,Vt,s.COLOR_ATTACHMENT0+gt,B,0),S(Vt)&&M(B)}e.unbindTexture()}else{let gt=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(gt=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(gt,Z.__webglTexture),Zt(gt,y),y.mipmaps.length>0)for(let ft=0;ft<y.mipmaps.length;ft++)b(G.__webglFramebuffer[ft],w,y,s.COLOR_ATTACHMENT0,gt,ft);else b(G.__webglFramebuffer,w,y,s.COLOR_ATTACHMENT0,gt,0);S(y)?M(gt):y.mipmaps.length>0&&s.texParameteri(gt,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&q(w)}function L(w){let y=w.textures;for(let G=0,Z=y.length;G<Z;G++){let rt=y[G];if(S(rt)&&rt.mipmapsAutoUpdate===!0){let xt=R(w),It=n.get(rt).__webglTexture;e.bindTexture(xt,It),M(xt),e.unbindTexture()}}}let Et=[];function ct(w){if(w.samples>0){if(Y(w)===!1){let y=w.textures,G=w.width,Z=w.height,rt=s.COLOR_BUFFER_BIT,xt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,It=n.get(w),gt=y.length>1;if(gt)for(let Vt=0;Vt<y.length;Vt++)e.bindFramebuffer(s.FRAMEBUFFER,It.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Vt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,It.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Vt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Vt=0;Vt<y.length;Vt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(rt|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(rt|=s.STENCIL_BUFFER_BIT)),gt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,It.__webglColorRenderbuffer[Vt]);let ue=n.get(y[Vt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ue,0)}s.blitFramebuffer(0,0,G,Z,0,0,G,Z,rt,s.NEAREST),l===!0&&(Et.length=0,Et.push(s.COLOR_ATTACHMENT0+Vt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Et.push(xt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Et))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),gt)for(let Vt=0;Vt<y.length;Vt++){e.bindFramebuffer(s.FRAMEBUFFER,It.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Vt,s.RENDERBUFFER,It.__webglColorRenderbuffer[Vt]);let ue=n.get(y[Vt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,It.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Vt,s.TEXTURE_2D,ue,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let y=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function mt(w){return Math.min(i.maxSamples,w.samples)}function Y(w){let y=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function W(w){let y=a.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function Q(w,y){let G=w.colorSpace,Z=w.format,rt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==wa&&G!==ls&&(We.getTransfer(G)===$e?(Z!==Pn||rt!==ti)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_e("WebGLTextures: Unsupported texture color space:",G)),y}function H(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=ve,this.resetTextureUnits=St,this.getTextureUnits=Bt,this.setTextureUnits=se,this.setTexture2D=Gt,this.setTexture2DArray=re,this.setTexture3D=le,this.setTextureCube=kt,this.rebindTextures=et,this.setupRenderTarget=J,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=b,this.useMultisampledRTT=Y,this.dispose=at}function Ug(s,t){function e(n,i=ls){let r,a=We.getTransfer(i);if(n===ti)return s.UNSIGNED_BYTE;if(n===kl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ju)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zu)return s.BYTE;if(n===Ju)return s.SHORT;if(n===Wr)return s.UNSIGNED_SHORT;if(n===Gl)return s.INT;if(n===xi)return s.UNSIGNED_INT;if(n===In)return s.FLOAT;if(n===Ai)return s.HALF_FLOAT;if(n===$u)return s.ALPHA;if(n===Qu)return s.RGB;if(n===Pn)return s.RGBA;if(n===Oi)return s.DEPTH_COMPONENT;if(n===Yi)return s.DEPTH_STENCIL;if(n===Hl)return s.RED;if(n===Qa)return s.RED_INTEGER;if(n===As)return s.RG;if(n===Wl)return s.RG_INTEGER;if(n===Xl)return s.RGBA_INTEGER;if(n===to||n===eo||n===no||n===io)if(a===$e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===to)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===to)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ql||n===Yl||n===Zl||n===Jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jl||n===Kl||n===$l||n===Ql||n===tc||n===so||n===ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jl||n===Kl)return a===$e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$l)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ql)return r.COMPRESSED_R11_EAC;if(n===tc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===so)return r.COMPRESSED_RG11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nc)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ic)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ac)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oc)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lc)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cc)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uc)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pc)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mc)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gc||n===xc||n===_c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===gc)return a===$e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vc||n===yc||n===ro||n===Mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var GS=`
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

}`,Tp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new La(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new vn({vertexShader:GS,fragmentShader:kS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ap=class extends ai{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,x=typeof XRWebGLBinding<"u",m=new Tp,g={},v=e.getContextAttributes(),S=null,M=null,R=[],A=[],_=new Rt,T=null,P=null,C=new ln;C.viewport=new qe;let z=new ln;z.viewport=new qe;let X=[C,z],V=new Ll,$=null,at=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let Gt=R[U];return Gt===void 0&&(Gt=new Sr,R[U]=Gt),Gt.getTargetRaySpace()},this.getControllerGrip=function(U){let Gt=R[U];return Gt===void 0&&(Gt=new Sr,R[U]=Gt),Gt.getGripSpace()},this.getHand=function(U){let Gt=R[U];return Gt===void 0&&(Gt=new Sr,R[U]=Gt),Gt.getHandSpace()};function dt(U){let Gt=A.indexOf(U.inputSource);if(Gt===-1)return;let re=R[Gt];re!==void 0&&(re.update(U.inputSource,U.frame,c||a),re.dispatchEvent({type:U.type,data:U.inputSource}))}function nt(){i.removeEventListener("select",dt),i.removeEventListener("selectstart",dt),i.removeEventListener("selectend",dt),i.removeEventListener("squeeze",dt),i.removeEventListener("squeezestart",dt),i.removeEventListener("squeezeend",dt),i.removeEventListener("end",nt),i.removeEventListener("inputsourceschange",_t);for(let U=0;U<R.length;U++){let Gt=A[U];Gt!==null&&(A[U]=null,R[U].disconnect(Gt))}$=null,at=null,m.reset();for(let U in g)delete g[U];if(t.setRenderTarget(S),p=null,f=null,u=null,i=null,M=null,ve.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),P!==null){let U=P.camera;U.fov=P.fov,U.zoom=P.zoom,U.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,n.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(U){if(i=U,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",dt),i.addEventListener("selectstart",dt),i.addEventListener("selectend",dt),i.addEventListener("squeeze",dt),i.addEventListener("squeezestart",dt),i.addEventListener("squeezeend",dt),i.addEventListener("end",nt),i.addEventListener("inputsourceschange",_t),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,le=null,kt=null;v.depth&&(kt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,re=v.stencil?Yi:Oi,le=v.stencil?er:xi);let ce={colorFormat:e.RGBA8,depthFormat:kt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ce),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Xn(f.textureWidth,f.textureHeight,{format:Pn,type:ti,depthTexture:new ns(f.textureWidth,f.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,re),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Xn(p.framebufferWidth,p.framebufferHeight,{format:Pn,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ve.setContext(i),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function _t(U){for(let Gt=0;Gt<U.removed.length;Gt++){let re=U.removed[Gt],le=A.indexOf(re);le>=0&&(A[le]=null,R[le].disconnect(re))}for(let Gt=0;Gt<U.added.length;Gt++){let re=U.added[Gt],le=A.indexOf(re);if(le===-1){for(let ce=0;ce<R.length;ce++)if(ce>=A.length){A.push(re),le=ce;break}else if(A[ce]===null){A[ce]=re,le=ce;break}if(le===-1)break}let kt=R[le];kt&&kt.connect(re)}}function pt(U,Gt){Gt===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(Gt.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(i===null)return;let Gt=U.near,re=U.far;m.texture!==null&&(m.depthNear>0&&(Gt=m.depthNear),m.depthFar>0&&(re=m.depthFar)),V.near=z.near=C.near=Gt,V.far=z.far=C.far=re,($!==V.near||at!==V.far)&&(i.updateRenderState({depthNear:V.near,depthFar:V.far}),$=V.near,at=V.far),V.layers.mask=U.layers.mask|6,C.layers.mask=V.layers.mask&-5,z.layers.mask=V.layers.mask&-3;let le=U.parent,kt=V.cameras;pt(V,le);for(let ce=0;ce<kt.length;ce++)pt(kt[ce],le);V.projectionMatrix.copy(C.projectionMatrix),V.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&U.isPerspectiveCamera&&(P={camera:U,fov:U.fov,zoom:U.zoom}),St(U,V,le)};function St(U,Gt,re){re===null?U.matrix.copy(Gt.matrixWorld):(U.matrix.copy(re.matrixWorld),U.matrix.invert(),U.matrix.multiply(Gt.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(Gt.projectionMatrix),U.projectionMatrixInverse.copy(Gt.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=_r*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(U){l=U,f!==null&&(f.fixedFoveation=U),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=U)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(U){return g[U]};let Bt=null;function se(U,Gt){if(h=Gt.getViewerPose(c||a),d=Gt,h!==null){let re=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let le=!1;re.length!==V.cameras.length&&(V.cameras.length=0,le=!0);for(let $t=0;$t<re.length;$t++){let Zt=re[$t],Fe=null;if(p!==null)Fe=p.getViewport(Zt);else{let Xt=u.getViewSubImage(f,Zt);Fe=Xt.viewport,$t===0&&(t.setRenderTargetTextures(M,Xt.colorTexture,Xt.depthStencilTexture),t.setRenderTarget(M))}let yt=X[$t];yt===void 0&&(yt=new ln,yt.layers.enable($t),yt.viewport=new qe,X[$t]=yt),yt.matrix.fromArray(Zt.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(Zt.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),$t===0&&(V.matrix.copy(yt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),le===!0&&V.cameras.push(yt)}let kt=i.enabledFeatures;if(kt&&kt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let $t=u.getDepthInformation(re[0]);$t&&$t.isValid&&$t.texture&&m.init($t,i.renderState)}if(kt&&kt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let $t=0;$t<re.length;$t++){let Zt=re[$t].camera;if(Zt){let Fe=g[Zt];Fe||(Fe=new La,g[Zt]=Fe);let yt=u.getCameraImage(Zt);Fe.sourceTexture=yt}}}}for(let re=0;re<R.length;re++){let le=A[re],kt=R[re];le!==null&&kt!==void 0&&kt.update(le,Gt,c||a)}Bt&&Bt(U,Gt),Gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Gt}),d=null}let ve=new Tg;ve.setAnimationLoop(se),this.setAnimationLoop=function(U){Bt=U},this.dispose=function(){}}},VS=new Ee,Fg=new Ie;Fg.set(-1,0,0,0,1,0,0,0,1);function HS(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,ap(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===wn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===wn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),S=v.envMap,M=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(VS.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Fg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===wn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function WS(s,t,e,n){let i={},r={};function a(v,S){let M=S.program;n.uniformBlockBinding(v,M,i[v.id])}function o(v,S){let M=i[v.id];M===void 0&&(d(v),M=l(v),i[v.id]=M,v.addEventListener("dispose",m));let R=S.program;n.updateUBOMapping(v,R);let A=t.render.frame;r[v.id]!==A&&(c(v),r[v.id]=A)}function l(v){let S=s.createBuffer(),M=v.__size,R=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,M,R),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(v){let S=i[v.id],M=v.uniforms,R=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let A=0,_=M.length;A<_;A++){let T=M[A];if(Array.isArray(T))for(let P=0,C=T.length;P<C;P++)h(T[P],A,P,R);else h(T,A,0,R)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,S,M,R){if(f(v,S,M,R)===!0){let A=v.__offset,_=v.value;if(Array.isArray(_)){let T=0;for(let P=0;P<_.length;P++){let C=_[P],z=x(C,!0);u(C,v.__data,T),T+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,A,v.__data)}}function u(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function f(v,S,M,R){let A=v.value,_=S+"_"+M;if(Array.isArray(A)){R[_]===void 0&&(R[_]=[]);let T=R[_],P=!1;for(let C=0;C<A.length;C++)p(A[C],T,C)===!0&&(P=!0);return P}return p(A,R,_)}function p(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let R=S[M];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function d(v){let S=v.uniforms,M=0,R=16;for(let _=0,T=S.length;_<T;_++){let P=Array.isArray(S[_])?S[_]:[S[_]];for(let C=0,z=P.length;C<z;C++){let X=P[C],V=Array.isArray(X.value)?X.value:[X.value],$=Array.isArray(S[_])||Array.isArray(X.value),at=M;for(let nt=0,_t=V.length;nt<_t;nt++){let pt=V[nt],St=x(pt,$),Bt=M%R,se=Bt%St.boundary,ve=Bt+se;M+=se,ve!==0&&R-ve<St.storage&&(M+=R-ve),nt===0&&(at=M),M+=St.storage}let dt=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new dt((M-at)/Float32Array.BYTES_PER_ELEMENT),X.__offset=at}}let A=M%R;return A>0&&(M+=R-A),v.__size=M,v.__cache={},this}function x(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let S=v.target;S.removeEventListener("dispose",m),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:g}}var XS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cs=null;function qS(){return cs===null&&(cs=new Cn(XS,16,16,As,Ai),cs.name="DFG_LUT",cs.minFilter=Xe,cs.magFilter=Xe,cs.wrapS=Kn,cs.wrapT=Kn,cs.generateMipmaps=!1,cs.needsUpdate=!0),cs}var Rc=class{constructor(t={}){let{canvas:e=tp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ti}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let x=p,m=new Set([Xl,Wl,Qa]),g=new Set([ti,xi,Wr,er,kl,Vl]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,A=null,_=[],T=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,z=!1,X=null,V=null,$=null,at=null;this._outputColorSpace=on;let dt=0,nt=0,_t=null,pt=-1,St=null,Bt=new qe,se=new qe,ve=null,U=new Ft(0),Gt=0,re=e.width,le=e.height,kt=1,ce=null,st=null,$t=new qe(0,0,re,le),Zt=new qe(0,0,re,le),Fe=!1,yt=new ts,Xt=new Ia,zt=!1,O=!1,b=new Ee,N=new I,F=new qe,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function J(){return _t===null?kt:1}let L=n;function Et(E,k){return e.getContext(E,k)}let ct,mt,Y,W,Q,H,w,y,G,Z,rt,xt,It,gt,ft,Vt,ue,B,ht,Tt,bt,jt,Yt;try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Le,!1),e.addEventListener("webglcontextrestored",pe,!1),e.addEventListener("webglcontextcreationerror",ie,!1),L===null){let k="webgl2";if(L=Et(k,E),L===null)throw Et(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}we()}catch(E){throw e.removeEventListener("webglcontextlost",Le,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",ie,!1),_e("WebGLRenderer: "+E.message),E}function we(){ct=new sM(L),ct.init(),bt=new Ug(L,ct),mt=new Yy(L,ct,t,bt),Y=new OS(L,ct),mt.reversedDepthBuffer&&f&&Y.buffers.depth.setReversed(!0),V=L.createFramebuffer(),$=L.createFramebuffer(),at=L.createFramebuffer(),W=new oM(L),Q=new wS,H=new BS(L,ct,Y,Q,mt,bt,W),w=new iM(C),y=new av(L),jt=new Xy(L,y),G=new rM(L,y,W,jt),Z=new cM(L,G,y,jt,W),B=new lM(L,mt,H),ft=new Zy(Q),rt=new bS(C,w,ct,mt,jt,ft),xt=new HS(C,Q),It=new AS,gt=new LS(ct),ue=new Wy(C,w,Y,Z,d,l),Vt=new zS(C,Z,mt),Yt=new WS(L,W,mt,Y),ht=new qy(L,ct,W),Tt=new aM(L,ct,W),W.programs=rt.programs,C.capabilities=mt,C.extensions=ct,C.properties=Q,C.renderLists=It,C.shadowMap=Vt,C.state=Y,C.info=W}x!==ti&&(P=new uM(x,e.width,e.height,o,i,r));let Lt=new Ap(C,L);this.xr=Lt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=ct.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ct.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return kt},this.setPixelRatio=function(E){E===void 0||E===kt||(kt=E,this.setSize(re,le,!1))},this.getSize=function(E){return E.set(re,le)},this.setSize=function(E,k,lt=!0){if(Lt.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}re=E,le=k,e.width=Math.floor(E*kt),e.height=Math.floor(k*kt),lt===!0&&(e.style.width=E+"px",e.style.height=k+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(re*kt,le*kt).floor()},this.setDrawingBufferSize=function(E,k,lt){re=E,le=k,kt=lt,e.width=Math.floor(E*lt),e.height=Math.floor(k*lt),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(x===ti){_e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Bt)},this.getViewport=function(E){return E.copy($t)},this.setViewport=function(E,k,lt,K){E.isVector4?$t.set(E.x,E.y,E.z,E.w):$t.set(E,k,lt,K),Y.viewport(Bt.copy($t).multiplyScalar(J()).round())},this.getScissor=function(E){return E.copy(Zt)},this.setScissor=function(E,k,lt,K){E.isVector4?Zt.set(E.x,E.y,E.z,E.w):Zt.set(E,k,lt,K),Y.scissor(se.copy(Zt).multiplyScalar(J()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(E){Y.setScissorTest(Fe=E)},this.setOpaqueSort=function(E){ce=E},this.setTransparentSort=function(E){st=E},this.getClearColor=function(E){return E.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor(...arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,lt=!0){let K=0;if(E){let j=!1;if(_t!==null){let wt=_t.texture.format;j=m.has(wt)}if(j){let wt=_t.texture.type,qt=g.has(wt),Ut=ue.getClearColor(),Kt=ue.getClearAlpha(),fe=Ut.r,ge=Ut.g,Ue=Ut.b;qt?(v[0]=fe,v[1]=ge,v[2]=Ue,v[3]=Kt,L.clearBufferuiv(L.COLOR,0,v)):(S[0]=fe,S[1]=ge,S[2]=Ue,S[3]=Kt,L.clearBufferiv(L.COLOR,0,S))}else K|=L.COLOR_BUFFER_BIT}k&&(K|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(K|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&L.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),X=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Le,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",ie,!1),P!==null&&P.dispose(),ue.dispose(),It.dispose(),gt.dispose(),H.dispose(),Q.dispose(),w.dispose(),Z.dispose(),G.dispose(),jt.dispose(),Yt.dispose(),rt.dispose(),Lt.dispose(),Lt.removeEventListener("sessionstart",Ne),Lt.removeEventListener("sessionend",D),it.stop()};function Le(E){E.preventDefault(),Ea("WebGLRenderer: Context Lost."),z=!0}function pe(){Ea("WebGLRenderer: Context Restored."),z=!1;let E=W.autoReset,k=Vt.enabled,lt=Vt.autoUpdate,K=Vt.needsUpdate,j=Vt.type;we(),W.autoReset=E,Vt.enabled=k,Vt.autoUpdate=lt,Vt.needsUpdate=K,Vt.type=j}function ie(E){_e("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Oe(E){let k=E.target;k.removeEventListener("dispose",Oe),un(k)}function un(E){ii(E),Q.remove(E)}function ii(E){let k=Q.get(E).programs;k!==void 0&&(k.forEach(function(lt){rt.releaseProgram(lt)}),(E.isShaderMaterial||E.isNodeMaterial)&&rt.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,lt,K,j,wt){k===null&&(k=q);let qt=j.isMesh&&j.matrixWorld.determinantAffine()<0,Ut=Me(E,k,lt,K,j);Y.setMaterial(K,qt);let Kt=lt.index,fe=1;if(K.wireframe===!0){if(Kt=G.getWireframeAttribute(lt),Kt===void 0)return;fe=2}let ge=lt.drawRange,Ue=lt.attributes.position,de=ge.start*fe,He=(ge.start+ge.count)*fe;wt!==null&&(de=Math.max(de,wt.start*fe),He=Math.min(He,(wt.start+wt.count)*fe)),Kt!==null?(de=Math.max(de,0),He=Math.min(He,Kt.count)):Ue!=null&&(de=Math.max(de,0),He=Math.min(He,Ue.count));let fn=He-de;if(fn<0||fn===1/0)return;jt.setup(j,K,Ut,lt,Kt);let rn,sn=ht;if(Kt!==null&&(rn=y.get(Kt),sn=Tt,sn.setIndex(rn)),j.isMesh)K.wireframe===!0?(Y.setLineWidth(K.wireframeLinewidth*J()),sn.setMode(L.LINES)):sn.setMode(L.TRIANGLES);else if(j.isLine){let Gn=K.linewidth;Gn===void 0&&(Gn=1),Y.setLineWidth(Gn*J()),j.isLineSegments?sn.setMode(L.LINES):j.isLineLoop?sn.setMode(L.LINE_LOOP):sn.setMode(L.LINE_STRIP)}else j.isPoints?sn.setMode(L.POINTS):j.isSprite&&sn.setMode(L.TRIANGLES);if(j.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))sn.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Gn=j._multiDrawStarts,xe=j._multiDrawCounts,Jn=j._multiDrawCount,Ke=Kt?y.get(Kt).bytesPerElement:1,ir=Q.get(K).currentProgram.getUniforms();for(let kn=0;kn<Jn;kn++)ir.setValue(L,"_gl_DrawID",kn),sn.render(Gn[kn]/Ke,xe[kn])}else if(j.isInstancedMesh)sn.renderInstances(de,fn,j.count);else if(lt.isInstancedBufferGeometry){let Gn=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,xe=Math.min(lt.instanceCount,Gn);sn.renderInstances(de,fn,xe)}else sn.render(de,fn)};function po(E,k,lt,K){X!==null&&E.isNodeMaterial&&X.setObject(K,E),zt===!0&&ft.setState(E,lt,!1),E.transparent===!0&&E.side===Tn&&E.forceSinglePass===!1?(E.side=wn,E.needsUpdate=!0,ye(E,k,K),E.side=qi,E.needsUpdate=!0,ye(E,k,K),E.side=Tn):ye(E,k,K)}this.compile=function(E,k,lt=null){lt===null&&(lt=E),X!==null&&X.renderStart(E,k,lt),A=gt.get(lt),A.init(k),T.push(A),lt.traverseVisible(function(j){j.isLight&&j.layers.test(k.layers)&&(A.pushLight(j),j.castShadow&&A.pushShadow(j))}),E!==lt&&E.traverseVisible(function(j){j.isLight&&j.layers.test(k.layers)&&(A.pushLight(j),j.castShadow&&A.pushShadow(j))}),A.setupLights(),X!==null&&X.updateLights(A.state.lightsArray),O=this.localClippingEnabled,zt=ft.init(this.clippingPlanes,O),zt===!0&&ft.setGlobalState(this.clippingPlanes,k),X!==null&&Vt.render(A.state.shadowsArray,lt,k);let K=new Set;return E.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let wt=j.material;if(wt)if(Array.isArray(wt))for(let qt=0;qt<wt.length;qt++){let Ut=wt[qt];po(Ut,lt,k,j),K.add(Ut)}else po(wt,lt,k,j),K.add(wt)}),A=T.pop(),X!==null&&X.renderEnd(),K},this.compileAsync=function(E,k,lt=null){let K=this.compile(E,k,lt);return new Promise(j=>{function wt(){if(K.forEach(function(qt){let Kt=Q.get(qt).currentProgram;(Kt===void 0||Kt.isReady())&&K.delete(qt)}),K.size===0){j(E);return}setTimeout(wt,10)}ct.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let us=null;function vi(E){us&&us(E)}function Ne(){it.stop()}function D(){it.start()}let it=new Tg;it.setAnimationLoop(vi),typeof self<"u"&&it.setContext(self),this.setAnimationLoop=function(E){us=E,Lt.setAnimationLoop(E),E===null?it.stop():it.start()},Lt.addEventListener("sessionstart",Ne),Lt.addEventListener("sessionend",D),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){_e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;X!==null&&X.renderStart(E,k);let lt=Lt.enabled===!0&&Lt.isPresenting===!0,K=P!==null&&(_t===null||lt)&&P.begin(C,_t);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Lt.enabled===!0&&Lt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Lt.cameraAutoUpdate===!0&&Lt.updateCamera(k),k=Lt.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,k,_t),A=gt.get(E,T.length),A.init(k),A.state.textureUnits=H.getTextureUnits(),T.push(A),b.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Xt.setFromArrayCamera(k):yt.setFromProjectionMatrix(b,ri,k.reversedDepth),O=this.localClippingEnabled,zt=ft.init(this.clippingPlanes,O),R=It.get(E,_.length),R.init(),_.push(R),this.info.render.frame++,Lt.enabled===!0&&Lt.isPresenting===!0){let qt=C.xr.getDepthSensingMesh();qt!==null&&At(qt,k,-1/0,C.sortObjects)}At(E,k,0,C.sortObjects),R.finish(),X!==null&&X.updateLights(A.state.lightsArray),C.sortObjects===!0&&R.sort(ce,st),et=Lt.enabled===!1||Lt.isPresenting===!1||Lt.hasDepthSensing()===!1,et&&ue.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),zt===!0&&ft.beginShadows();let j=A.state.shadowsArray;if(Vt.render(j,E,k),zt===!0&&ft.endShadows(),(K&&P.hasRenderPass())===!1){let qt=R.opaque,Ut=R.transmissive;if(A.setupLights(),k.isArrayCamera){let Kt=k.cameras;if(Ut.length>0)for(let fe=0,ge=Kt.length;fe<ge;fe++){let Ue=Kt[fe];Qt(qt,Ut,E,Ue)}et&&ue.render(E);for(let fe=0,ge=Kt.length;fe<ge;fe++){let Ue=Kt[fe];Ct(R,E,Ue,Ue.viewport)}}else Ut.length>0&&Qt(qt,Ut,E,k),et&&ue.render(E),Ct(R,E,k)}_t!==null&&nt===0&&(H.updateMultisampleRenderTarget(_t),H.updateRenderTargetMipmap(_t)),K&&P.end(C),E.isScene===!0&&E.onAfterRender(C,E,k),jt.resetDefaultState(),pt=-1,St=null,T.pop(),T.length>0?(A=T[T.length-1],H.setTextureUnits(A.state.textureUnits),zt===!0&&ft.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,X!==null&&X.renderEnd()};function At(E,k,lt,K){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)lt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){let qt=k.isArrayCamera?Xt:yt;if(!E.frustumCulled||E.intersectsFrustum(qt)){K&&F.setFromMatrixPosition(E.matrixWorld).applyMatrix4(b);let Ut=Z.update(E),Kt=E.material;Kt.visible&&R.push(E,Ut,Kt,lt,F.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){let qt=k.isArrayCamera?Xt:yt;if(!E.frustumCulled||E.intersectsFrustum(qt)){let Ut=Z.update(E),Kt=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),F.copy(E.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),F.copy(Ut.boundingSphere.center)),F.applyMatrix4(E.matrixWorld).applyMatrix4(b)),Array.isArray(Kt)){let fe=Ut.groups;for(let ge=0,Ue=fe.length;ge<Ue;ge++){let de=fe[ge],He=Kt[de.materialIndex];He&&He.visible&&R.push(E,Ut,He,lt,F.z,de,k)}}else Kt.visible&&R.push(E,Ut,Kt,lt,F.z,null,k)}}}let wt=E.children;for(let qt=0,Ut=wt.length;qt<Ut;qt++)At(wt[qt],k,lt,K)}function Ct(E,k,lt,K){let{opaque:j,transmissive:wt,transparent:qt}=E;A.setupLightsView(lt),zt===!0&&ft.setGlobalState(C.clippingPlanes,lt),K&&Y.viewport(Bt.copy(K)),j.length>0&&Ot(j,k,lt),wt.length>0&&Ot(wt,k,lt),qt.length>0&&Ot(qt,k,lt),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function Qt(E,k,lt,K){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[K.id]===void 0){let de=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[K.id]=new Xn(1,1,{generateMipmaps:!0,type:de?Ai:ti,minFilter:as,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:We.workingColorSpace})}let wt=A.state.transmissionRenderTarget[K.id],qt=K.viewport||Bt;wt.setSize(qt.z*C.transmissionResolutionScale,qt.w*C.transmissionResolutionScale);let Ut=C.getRenderTarget(),Kt=C.getActiveCubeFace(),fe=C.getActiveMipmapLevel();C.setRenderTarget(wt),C.getClearColor(U),Gt=C.getClearAlpha(),Gt<1&&C.setClearColor(16777215,.5),C.clear(),et&&ue.render(lt);let ge=C.toneMapping;C.toneMapping=gi;let Ue=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),A.setupLightsView(K),zt===!0&&ft.setGlobalState(C.clippingPlanes,K),Ot(E,lt,K),H.updateMultisampleRenderTarget(wt),H.updateRenderTargetMipmap(wt),ct.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let He=0,fn=k.length;He<fn;He++){let rn=k[He],{object:sn,geometry:Gn,material:xe,group:Jn}=rn;if(xe.side===Tn&&sn.layers.test(K.layers)){let Ke=xe.side;xe.side=wn,xe.needsUpdate=!0,ee(sn,lt,K,Gn,xe,Jn),xe.side=Ke,xe.needsUpdate=!0,de=!0}}de===!0&&(H.updateMultisampleRenderTarget(wt),H.updateRenderTargetMipmap(wt))}C.setRenderTarget(Ut,Kt,fe),C.setClearColor(U,Gt),Ue!==void 0&&(K.viewport=Ue),C.toneMapping=ge}function Ot(E,k,lt){let K=k.isScene===!0?k.overrideMaterial:null;for(let j=0,wt=E.length;j<wt;j++){let qt=E[j],{object:Ut,geometry:Kt,group:fe}=qt,ge=qt.material;ge.allowOverride===!0&&K!==null&&(ge=K),Ut.layers.test(lt.layers)&&ee(Ut,k,lt,Kt,ge,fe)}}function ee(E,k,lt,K,j,wt){X!==null&&j.isNodeMaterial&&X.setObject(E,j),E.onBeforeRender(C,k,lt,K,j,wt),E.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),j.onBeforeRender(C,k,lt,K,E,wt),j.transparent===!0&&j.side===Tn&&j.forceSinglePass===!1?(j.side=wn,j.needsUpdate=!0,C.renderBufferDirect(lt,k,K,j,E,wt),j.side=qi,j.needsUpdate=!0,C.renderBufferDirect(lt,k,K,j,E,wt),j.side=Tn):C.renderBufferDirect(lt,k,K,j,E,wt),E.onAfterRender(C,k,lt,K,j,wt)}function me(E){let k=0;for(let lt of E)lt.texture!==null&&k++;return k}function ye(E,k,lt){k.isScene!==!0&&(k=q);let K=Q.get(E),j=A.state.lights,wt=A.state.shadowsArray,qt=j.state.version,Ut=rt.getParameters(E,j.state,wt,k,lt,A.state.lightProbeGridArray),Kt=rt.getProgramCacheKey(Ut),fe=K.programs;K.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,K.fog=k.fog;let ge=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;K.envMap=w.get(E.envMap||K.environment,ge),K.envMapRotation=K.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,fe===void 0&&(E.addEventListener("dispose",Oe),fe=new Map,K.programs=fe,K.programVariants=new Map);let Ue=fe.get(Kt);if(Ue!==void 0){if(K.currentProgram===Ue&&K.lightsStateVersion===qt)return Wt(E,Ut),Ue}else Ut.uniforms=rt.getUniforms(E),X!==null&&E.isNodeMaterial&&X.build(E,lt,Ut),E.onBeforeCompile(Ut,C),Ue=rt.acquireProgram(Ut,Kt),fe.set(Kt,Ue),K.uniforms=Ut.uniforms;let de=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(de.clippingPlanes=ft.uniform),Wt(E,Ut),K.needsLights=Ye(E),K.lightsStateVersion=qt,K.needsLights&&(de.ambientLightColor.value=j.state.ambient,de.sunLights.value=j.state.sun,de.sunLightShadows.value=j.state.sunShadow,de.directionalLights.value=j.state.directional,de.directionalLightShadows.value=j.state.directionalShadow,de.spotLights.value=j.state.spot,de.spotLightShadows.value=j.state.spotShadow,de.rectAreaLights.value=j.state.rectArea,de.ltc_1.value=j.state.rectAreaLTC1,de.ltc_2.value=j.state.rectAreaLTC2,de.pointLights.value=j.state.point,de.pointLightShadows.value=j.state.pointShadow,de.hemisphereLights.value=j.state.hemi,de.sunShadowMatrix.value=j.state.sunShadowMatrix,de.sunShadowCascade.value=j.state.sunShadowCascade,de.directionalShadowMatrix.value=j.state.directionalShadowMatrix,de.spotLightMatrix.value=j.state.spotLightMatrix,de.spotLightMap.value=j.state.spotLightMap,de.pointShadowMatrix.value=j.state.pointShadowMatrix),K.numLightProbeGrids=me(A.state.lightProbeGridArray),K.currentProgram=Ue,K.uniformsList=null,Ue}function ot(E,k,lt,K,j){let wt=Q.get(E),qt=wt.currentProgram.id+","+K+","+j,Ut=wt.programVariants.get(qt);return Ut===void 0?(Ut=ye(E,k,lt),wt.programVariants.set(qt,Ut)):(wt.currentProgram=Ut,wt.uniformsList=null,wt.outputColorSpace=K,wt.toneMapping=j),Ut}function vt(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=ao.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Wt(E,k){let lt=Q.get(E);lt.outputColorSpace=k.outputColorSpace,lt.batching=k.batching,lt.batchingColor=k.batchingColor,lt.instancing=k.instancing,lt.instancingColor=k.instancingColor,lt.instancingMorph=k.instancingMorph,lt.skinning=k.skinning,lt.morphTargets=k.morphTargets,lt.morphNormals=k.morphNormals,lt.morphColors=k.morphColors,lt.morphTargetsCount=k.morphTargetsCount,lt.numClippingPlanes=k.numClippingPlanes,lt.numIntersection=k.numClipIntersection,lt.vertexAlphas=k.vertexAlphas,lt.vertexTangents=k.vertexTangents,lt.toneMapping=k.toneMapping}function Me(E,k,lt,K,j){k.isScene!==!0&&(k=q),H.resetTextureUnits();let wt=k.fog,qt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?k.environment:null,Ut=_t===null?C.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:We.workingColorSpace,Kt=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,fe=w.get(K.envMap||qt,Kt),ge=K.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,Ue=!!lt.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),de=!!lt.morphAttributes.position,He=!!lt.morphAttributes.normal,fn=!!lt.morphAttributes.color,rn=gi;K.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(rn=C.toneMapping);let sn=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Gn=sn!==void 0?sn.length:0,xe=Q.get(K),Jn=A.state.lights;if(zt===!0&&(O===!0||E!==St)){let an=E===St&&K.id===pt;ft.setState(K,E,an)}let Ke=!1,ir=!1;K.version===xe.__version?xe.needsLights&&xe.lightsStateVersion!==Jn.state.version||j.isBatchedMesh&&xe.batching===!1||!j.isBatchedMesh&&xe.batching===!0||j.isBatchedMesh&&xe.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&xe.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&xe.instancing===!1||!j.isInstancedMesh&&xe.instancing===!0||j.isSkinnedMesh&&xe.skinning===!1||!j.isSkinnedMesh&&xe.skinning===!0||j.isInstancedMesh&&xe.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&xe.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&xe.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&xe.instancingMorph===!1&&j.morphTexture!==null||xe.envMap!==fe||K.fog===!0&&xe.fog!==wt||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==ft.numPlanes||xe.numIntersection!==ft.numIntersection)||xe.vertexAlphas!==ge||xe.vertexTangents!==Ue||xe.morphTargets!==de||xe.morphNormals!==He||xe.morphColors!==fn||xe.morphTargetsCount!==Gn||xe.numLightProbeGrids!==me(A.state.lightProbeGridArray)?Ke=!0:(xe.outputColorSpace!==Ut||xe.toneMapping!==rn)&&(ir=!0):(Ke=!0,xe.__version=K.version);let kn=xe.currentProgram;(Ke===!0||ir===!0)&&(kn=ir===!0?ot(K,k,j,Ut,rn):ye(K,k,j),X&&K.isNodeMaterial&&X.onUpdateProgram(K,kn,xe));let Lc=!1,Is=!1,sr=!1,Ze=kn.getUniforms(),Un=xe.uniforms;if(Y.useProgram(kn.program)&&(Lc=!0,Is=!0,sr=!0),K.id!==pt&&(pt=K.id,Is=!0),Lc||St!==E){Y.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ze.setValue(L,"projectionMatrix",E.projectionMatrix),Ze.setValue(L,"viewMatrix",E.matrixWorldInverse);let En=Ze.map.cameraPosition;En!==void 0&&En.setValue(L,N.setFromMatrixPosition(E.matrixWorld)),mt.logarithmicDepthBuffer&&Ze.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ze.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),St!==E&&(St=E,Is=!0,sr=!0)}if(xe.needsLights&&(Jn.state.sunShadowMap.length>0&&Ze.setValue(L,"sunShadowMap",Jn.state.sunShadowMap,H),Jn.state.directionalShadowMap.length>0&&Ze.setValue(L,"directionalShadowMap",Jn.state.directionalShadowMap,H),Jn.state.spotShadowMap.length>0&&Ze.setValue(L,"spotShadowMap",Jn.state.spotShadowMap,H),Jn.state.pointShadowMap.length>0&&Ze.setValue(L,"pointShadowMap",Jn.state.pointShadowMap,H)),j.isSkinnedMesh){Ze.setOptional(L,j,"bindMatrix"),Ze.setOptional(L,j,"bindMatrixInverse");let an=j.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ze.setValue(L,"boneTexture",an.boneTexture,H))}j.isBatchedMesh&&(Ze.setOptional(L,j,"batchingTexture"),Ze.setValue(L,"batchingTexture",j._matricesTexture,H),Ze.setOptional(L,j,"batchingIdTexture"),Ze.setValue(L,"batchingIdTexture",j._indirectTexture,H),Ze.setOptional(L,j,"batchingColorTexture"),j._colorsTexture!==null&&Ze.setValue(L,"batchingColorTexture",j._colorsTexture,H));let Pi=lt.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&B.update(j,lt,kn),(Is||xe.receiveShadow!==j.receiveShadow)&&(xe.receiveShadow=j.receiveShadow,Ze.setValue(L,"receiveShadow",j.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&k.environment!==null&&(Un.envMapIntensity.value=k.environmentIntensity),Un.dfgLUT!==void 0&&(Un.dfgLUT.value=qS()),Is){if(Ze.setValue(L,"toneMappingExposure",C.toneMappingExposure),xe.needsLights&&Se(Un,sr),wt&&K.fog===!0&&xt.refreshFogUniforms(Un,wt),xt.refreshMaterialUniforms(Un,K,kt,le,A.state.transmissionRenderTarget[E.id]),xe.needsLights&&xe.numLightProbeGrids>0){let an=M,En=0;for(let Ji of A.state.lightProbeGridArray)Ji.texture!==null&&(an.textures[En]=Ji.texture,an.min[En]=Ji.boundingBox.min,an.max[En]=Ji.boundingBox.max,an.resolution[En]=Ji.resolution,an.intensity[En]=Ji.intensity,En++);for(let Ji in an)an[Ji].length=En;Un.probesSH.value=an.textures,Un.probesMin.value=an.min,Un.probesMax.value=an.max,Un.probesResolution.value=an.resolution,Un.probesIntensity.value=an.intensity}ao.upload(L,vt(xe),Un,H)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ao.upload(L,vt(xe),Un,H),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ze.setValue(L,"center",j.center),Ze.setValue(L,"modelViewMatrix",j.modelViewMatrix),Ze.setValue(L,"normalMatrix",j.normalMatrix),Ze.setValue(L,"modelMatrix",j.matrixWorld),K.uniformsGroups!==void 0){let an=K.uniformsGroups;for(let En=0,Ji=an.length;En<Ji;En++){let Lp=an[En];Yt.update(Lp,kn),Yt.bind(Lp,kn)}}return kn}function Se(E,k){E.ambientLightColor.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Ye(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return dt},this.getActiveMipmapLevel=function(){return nt},this.getRenderTarget=function(){return _t},this.setRenderTargetTextures=function(E,k,lt){let K=Q.get(E);K.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Q.get(E.texture).__webglTexture=k,Q.get(E.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:lt,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let lt=Q.get(E);lt.__webglFramebuffer=k,lt.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,lt=0){_t=E,dt=k,nt=lt;let K=null,j=!1,wt=!1;if(E){let Ut=Q.get(E);if(Ut.__useDefaultFramebuffer!==void 0){Y.bindFramebuffer(L.FRAMEBUFFER,Ut.__webglFramebuffer),Bt.copy(E.viewport),se.copy(E.scissor),ve=E.scissorTest,Y.viewport(Bt),Y.scissor(se),Y.setScissorTest(ve),pt=-1;return}else if(Ut.__webglFramebuffer===void 0)H.setupRenderTarget(E);else if(Ut.__hasExternalTextures)H.rebindTextures(E,Q.get(E.texture).__webglTexture,Q.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ge=E.depthTexture;if(Ut.__boundDepthTexture!==ge){if(ge!==null&&Q.has(ge)&&(E.width!==ge.image.width||E.height!==ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(E)}}let Kt=E.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(wt=!0);let fe=Q.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(fe[k])?K=fe[k][lt]:K=fe[k],j=!0):E.samples>0&&H.useMultisampledRTT(E)===!1?K=Q.get(E).__webglMultisampledFramebuffer:Array.isArray(fe)?K=fe[lt]:K=fe,Bt.copy(E.viewport),se.copy(E.scissor),ve=E.scissorTest}else Bt.copy($t).multiplyScalar(kt).round(),se.copy(Zt).multiplyScalar(kt).round(),ve=Fe;if(lt!==0&&(K=V),Y.bindFramebuffer(L.FRAMEBUFFER,K)&&Y.drawBuffers(E,K),Y.viewport(Bt),Y.scissor(se),Y.setScissorTest(ve),j){let Ut=Q.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ut.__webglTexture,lt)}else if(wt){let Ut=k;for(let Kt=0;Kt<E.textures.length;Kt++){let fe=Q.get(E.textures[Kt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Kt,fe.__webglTexture,lt,Ut)}}else if(E!==null&&lt!==0){let Ut=Q.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ut.__webglTexture,lt)}pt=-1};function ze(E){let k=Q.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=mt.textureFormatReadable(E.format),k.__typeReadable=mt.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,lt,K,j,wt,qt,Ut=0){if(!(E&&E.isWebGLRenderTarget)){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=Q.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&qt!==void 0&&(Kt=Kt[qt]),Array.isArray(Kt)&&(Kt=Kt[0]),Kt){let fe=Y.getBoundFramebuffer(L.READ_FRAMEBUFFER);Y.bindFramebuffer(L.READ_FRAMEBUFFER,Kt);try{let ge=E.textures[Ut],Ue=ge.format,de=ge.type;E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ut);let He=ze(ge);if(He.__formatReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-K&&lt>=0&&lt<=E.height-j&&L.readPixels(k,lt,K,j,bt.convert(Ue),bt.convert(de),wt)}finally{Y.bindFramebuffer(L.READ_FRAMEBUFFER,fe)}}},this.readRenderTargetPixelsAsync=async function(E,k,lt,K,j,wt,qt,Ut=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=Q.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&qt!==void 0&&(Kt=Kt[qt]),Array.isArray(Kt)&&(Kt=Kt[0]),Kt)if(k>=0&&k<=E.width-K&&lt>=0&&lt<=E.height-j){let fe=Y.getBoundFramebuffer(L.READ_FRAMEBUFFER);Y.bindFramebuffer(L.READ_FRAMEBUFFER,Kt);let ge=E.textures[Ut],Ue=ge.format,de=ge.type;E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ut);let He=ze(ge);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fn=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,fn),L.bufferData(L.PIXEL_PACK_BUFFER,wt.byteLength,L.STREAM_READ),L.readPixels(k,lt,K,j,bt.convert(Ue),bt.convert(de),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),Y.bindFramebuffer(L.READ_FRAMEBUFFER,fe);let rn=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await q0(L,rn,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,fn),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,wt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(fn),L.deleteSync(rn),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,lt=0){let K=Math.pow(2,-lt),j=Math.floor(E.image.width*K),wt=Math.floor(E.image.height*K),qt=k!==null?k.x:0,Ut=k!==null?k.y:0;H.setTexture2D(E,0),Y.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,lt,0,0,qt,Ut,j,wt),Y.unbindTexture()},this.copyTextureToTexture=function(E,k,lt=null,K=null,j=0,wt=0){let qt,Ut,Kt,fe,ge,Ue,de,He,fn,rn=E.isCompressedTexture?E.mipmaps[wt]:E.image;if(lt!==null)qt=lt.max.x-lt.min.x,Ut=lt.max.y-lt.min.y,Kt=lt.isBox3?lt.max.z-lt.min.z:1,fe=lt.min.x,ge=lt.min.y,Ue=lt.isBox3?lt.min.z:0;else{let Ze=Math.pow(2,-j);qt=Math.floor(E.width*Ze),Ut=Math.floor(E.height*Ze),E.isDataArrayTexture?Kt=rn.depth:E.isData3DTexture?Kt=Math.floor(rn.depth*Ze):Kt=1,fe=0,ge=0,Ue=0}K!==null?(de=K.x,He=K.y,fn=K.z):(de=0,He=0,fn=0);let sn=bt.convert(k.format),Gn=bt.convert(k.type),xe;k.isData3DTexture?(H.setTexture3D(k,0),xe=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(H.setTexture2DArray(k,0),xe=L.TEXTURE_2D_ARRAY):(H.setTexture2D(k,0),xe=L.TEXTURE_2D),Y.activeTexture(L.TEXTURE0),Y.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),Y.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Y.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);let Jn=Y.getParameter(L.UNPACK_ROW_LENGTH),Ke=Y.getParameter(L.UNPACK_IMAGE_HEIGHT),ir=Y.getParameter(L.UNPACK_SKIP_PIXELS),kn=Y.getParameter(L.UNPACK_SKIP_ROWS),Lc=Y.getParameter(L.UNPACK_SKIP_IMAGES);Y.pixelStorei(L.UNPACK_ROW_LENGTH,rn.width),Y.pixelStorei(L.UNPACK_IMAGE_HEIGHT,rn.height),Y.pixelStorei(L.UNPACK_SKIP_PIXELS,fe),Y.pixelStorei(L.UNPACK_SKIP_ROWS,ge),Y.pixelStorei(L.UNPACK_SKIP_IMAGES,Ue);let Is=E.isDataArrayTexture||E.isData3DTexture,sr=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let Ze=Q.get(E),Un=Q.get(k),Pi=Q.get(Ze.__renderTarget),an=Q.get(Un.__renderTarget);Y.bindFramebuffer(L.READ_FRAMEBUFFER,Pi.__webglFramebuffer),Y.bindFramebuffer(L.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let En=0;En<Kt;En++)Is&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Q.get(E).__webglTexture,j,Ue+En),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Q.get(k).__webglTexture,wt,fn+En)),L.blitFramebuffer(fe,ge,fe+qt,ge+Ut,de,He,de+qt,He+Ut,L.DEPTH_BUFFER_BIT,L.NEAREST);Y.bindFramebuffer(L.READ_FRAMEBUFFER,null),Y.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(j!==0||E.isRenderTargetTexture||Q.has(E)){let Ze=Q.get(E),Un=Q.get(k);Y.bindFramebuffer(L.READ_FRAMEBUFFER,$),Y.bindFramebuffer(L.DRAW_FRAMEBUFFER,at);for(let Pi=0;Pi<Kt;Pi++)Is?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ze.__webglTexture,j,Ue+Pi):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ze.__webglTexture,j),sr?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Un.__webglTexture,wt,fn+Pi):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Un.__webglTexture,wt),j!==0?L.blitFramebuffer(fe,ge,fe+qt,ge+Ut,de,He,de+qt,He+Ut,L.COLOR_BUFFER_BIT,L.NEAREST):sr?L.copyTexSubImage3D(xe,wt,de,He,fn+Pi,fe,ge,qt,Ut):L.copyTexSubImage2D(xe,wt,de,He,fe,ge,qt,Ut);Y.bindFramebuffer(L.READ_FRAMEBUFFER,null),Y.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else sr?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(xe,wt,de,He,fn,qt,Ut,Kt,sn,Gn,rn.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(xe,wt,de,He,fn,rn.width,rn.height,Kt,sn,rn.data):L.texSubImage3D(xe,wt,de,He,fn,qt,Ut,Kt,sn,Gn,rn):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,wt,de,He,qt,Ut,sn,Gn,rn.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,wt,de,He,rn.width,rn.height,sn,rn.data):L.texSubImage2D(L.TEXTURE_2D,wt,de,He,qt,Ut,sn,Gn,rn);Y.pixelStorei(L.UNPACK_ROW_LENGTH,Jn),Y.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ke),Y.pixelStorei(L.UNPACK_SKIP_PIXELS,ir),Y.pixelStorei(L.UNPACK_SKIP_ROWS,kn),Y.pixelStorei(L.UNPACK_SKIP_IMAGES,Lc),wt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&L.generateMipmap(xe),Y.unbindTexture()},this.initRenderTarget=function(E){Q.get(E).__webglFramebuffer===void 0&&H.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?H.setTextureCube(E,0):E.isData3DTexture?H.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?H.setTexture2DArray(E,0):H.setTexture2D(E,0),Y.unbindTexture()},this.resetState=function(){dt=0,nt=0,_t=null,Y.reset(),jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=We._getDrawingBufferColorSpace(t),e.unpackColorSpace=We._getUnpackColorSpace()}};function Og(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new be;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==s[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<s.length;++f){let p=s[f].index;for(let d=0;d<p.count;++d)u.push(p.getX(d)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=zg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][f]);let d=zg(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function zg(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?In:h.gpuType;if(i===-1&&(i=u),i!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ce(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let d=0;d<e;d++){let x=h.getComponent(f,d);o.setComponent(f+u,d,x)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}var YS=new Float64Array(1),lb=new Int32Array(YS.buffer);var mf=11,Mt=()=>(mf=mf*16807%2147483647,mf/2147483647),gf=s=>{mf=s},te=Math.PI,Be=te*2,tt=Math.sin,Nt=Math.cos,he=Math.hypot,De=(s,t,e)=>s<t?t:s>e?e:s,Pe=(s,t,e)=>s+(t-s)*e,Ri=(s,t,e)=>(e=De((e-s)/(t-s),0,1),e*e*(3-2*e)),ho=(s,t)=>{let e=(c,h)=>{let u=tt(c*127.1+h*311.7)*43758.5453;return u-Math.floor(u)},n=Math.floor(s),i=Math.floor(t),r=s-n,a=t-i,o=r*r*(3-2*r),l=a*a*(3-2*a);return Pe(Pe(e(n,i),e(n+1,i),o),Pe(e(n,i+1),e(n+1,i+1),o),l)},Pt=(s,t=1)=>new Ir(s,t),Dt=(s,t,e,n=10)=>new Xs(s,t,e,n,1),Ve=(s,t,e=10)=>new qs(s,t,e,1),cn=(s,t,e=18,n=6,i=Be)=>new Pr(s,t,n,e,i),hs=(s,t)=>new Er(s,t,3,9);function ut(s,t,e,n=.08,i=1){let r=s/2,a=t/2,o=e/2,l=[],c=(d,x,m)=>[d,x,m];n=Math.min(n,r*.7,a*.7,o*.7);let h=(d,x,m,g)=>{let v=x>0?i:1,S=d*r*v,M=x*a,R=m*o*v;return g==="x"?c(S,M-x*n,R-m*n):g==="y"?c(S-d*n,M,R-m*n):c(S-d*n,M-x*n,R)},u=d=>{let x=[0,0,0];d.forEach(g=>g.forEach((v,S)=>x[S]+=v/d.length)),new I().subVectors(new I(...d[1]),new I(...d[0])).cross(new I().subVectors(new I(...d[2]),new I(...d[0]))).dot(new I(...x))<0&&(d=d.slice().reverse());for(let g=1;g<d.length-1;g++)l.push(...d[0],...d[g],...d[g+1])},f=[-1,1];for(let d of f){u([h(d,-1,-1,"x"),h(d,1,-1,"x"),h(d,1,1,"x"),h(d,-1,1,"x")]),u([h(-1,d,-1,"y"),h(1,d,-1,"y"),h(1,d,1,"y"),h(-1,d,1,"y")]),u([h(-1,-1,d,"z"),h(1,-1,d,"z"),h(1,1,d,"z"),h(-1,1,d,"z")]);for(let x of f){u([h(d,x,-1,"x"),h(d,x,1,"x"),h(d,x,1,"y"),h(d,x,-1,"y")]),u([h(d,-1,x,"x"),h(d,1,x,"x"),h(d,1,x,"z"),h(d,-1,x,"z")]),u([h(-1,d,x,"y"),h(1,d,x,"y"),h(1,d,x,"z"),h(-1,d,x,"z")]);for(let m of f)u([h(d,x,m,"x"),h(d,x,m,"y"),h(d,x,m,"z")])}}let p=new be;return p.setAttribute("position",new ne(l,3)),p.computeVertexNormals(),p}function Te(s,t,e=1,n=0){let i=s.attributes.position;for(let r=0;r<i.count;r++){let a=i.getX(r),o=i.getY(r),l=i.getZ(r),c=(tt(a*3.1*e+n)*tt(o*2.7*e+n*2)*Nt(l*2.9*e-n)+.5*tt(a*6.3*e-n)*Nt(l*5.7*e+n))*t,h=he(a,o,l)||1;i.setXYZ(r,a+a/h*c,o+o/h*c,l+l/h*c)}return s.computeVertexNormals(),s}function _i(s,t,e=.04){let n=new bi;s.forEach((r,a)=>a?n.lineTo(r[0],r[1]):n.moveTo(r[0],r[1]));let i=new bs(n,{depth:t,bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelSegments:1,curveSegments:6});return i.translate(0,0,-t/2),i}function ci(s,t,e=24,n=7){return new ws(new Vi(s.map(i=>new I(...i))),e,t,n,!1)}var Cc=new Ee,ZS=new xn,Bg=new $n,Je=class{constructor(t=0,e=0,n=0,i=0){this.d=[],this.o=new Ee().compose(new I(t,e,n),new xn().setFromEuler(new $n(0,i,0)),new I(1,1,1))}z(t,e,n=0,i=0,r=0,a={}){t=t.index?t.toNonIndexed():t.clone(),t.deleteAttribute("uv");let o=a.s||1;Bg.set(a.rx||0,a.ry||0,a.rz||0);let l=t.attributes.position,c=t.attributes.normal,h={},u=l.count,f=_=>Math.round(l.getX(_)*500)+","+Math.round(l.getY(_)*500)+","+Math.round(l.getZ(_)*500);for(let _=0;_<u;_++){let T=f(_),P=h[T]||(h[T]={v:[0,0,0],z:{}}),C=[c.getX(_),c.getY(_),c.getZ(_)],z=C.map(X=>Math.round(X*20)).join();P.z[z]||(P.z[z]=1,P.v[0]+=C[0],P.v[1]+=C[1],P.v[2]+=C[2])}let p=new Float32Array(u*3),d=new Float32Array(u*3),x=new Float32Array(u*3),m=new Ft(e),g=a.onder?new Ft(a.onder):null,v=new Ft;t.computeBoundingBox();let S=t.boundingBox.min.y,M=t.boundingBox.max.y-S||1;for(let _=0;_<u;_++){let T=h[f(_)].v,P=he(T[0],T[1],T[2])||1;a.zacht&&c.setXYZ(_,T[0]/P,T[1]/P,T[2]/P),p[_*3]=T[0]/P,p[_*3+1]=T[1]/P,p[_*3+2]=T[2]/P,d[_*3]=a.gloei||0,d[_*3+1]=(a.wieg||0)*(a.wiegTop?(l.getY(_)-S)/M:1),d[_*3+2]=a.lijn==null?1:a.lijn}for(let _=0;_<u;_+=3){let T=(Mt()-.5)*(a.v||0);for(let P=0;P<3;P++)v.copy(m),g&&v.lerp(g,1-De((l.getY(_+P)-S)/M,0,1)),v.offsetHSL(0,0,T),v.toArray(x,(_+P)*3)}t.setAttribute("color",new Ce(x,3)),t.setAttribute("ex",new Ce(d,3)),t.setAttribute("sn",new Ce(p,3)),Cc.compose(new I(n,i,r),ZS.setFromEuler(Bg),Array.isArray(o)?new I(...o):new I(o,o,o)),a.na&&Cc.premultiply(a.na),Cc.premultiply(this.o),t.applyMatrix4(Cc);let R=new Ie().getNormalMatrix(Cc),A=new I;for(let _=0;_<u;_++)A.set(p[_*3],p[_*3+1],p[_*3+2]).applyMatrix3(R).normalize(),p[_*3]=A.x,p[_*3+1]=A.y,p[_*3+2]=A.z;return this.d.push(t),this}klaar(){if(!this.d.length)return null;let t=Og(this.d);return this.d=[],t.computeBoundingSphere(),t}};var je={tijd:{value:0},held:{value:new I},zonk:{value:new Ft("#fff0cf")},rand:{value:new Ft("#ffe9b0")},inkt:{value:new Ft("#241536")},lijn:{value:.0032},mist:{value:new Ft("#9fd6ef")},mistv:{value:new Rt(34,95)},nacht:{value:0},zicht:{value:new I(0,0,-8)}},Gg=`float gz = dot(gp, normalize(uZi)), gl = length(uZi); if (gz < gl - 1.1) { float gd = length(gp - normalize(uZi) * gz), gr = mix(.55, 1.9, clamp(gz / gl, 0., 1.)); float gk = smoothstep(gr * 1.25, gr * .7, gd) * 1.02; if (gk > fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715))))) discard; }
`,kg=`float wg = ex.y * (sin(uT * 1.7 + position.x * .6 + position.z * .5) * .09 + sin(uT * 3.1 + position.z * 1.3) * .035); transformed.x += wg; transformed.z += wg * .6;
`,qr=null;function JS(){if(qr)return qr;let s=new Uint8Array([96,96,96,255,176,176,176,255,255,255,255,255,255,255,255,255]);return qr=new Cn(s,4,1,Pn),qr.minFilter=qr.magFilter=nn,qr.needsUpdate=!0,qr}function Rs(s={}){let t=new Lr({vertexColors:!s.kaart,gradientMap:JS(),transparent:!!s.door,opacity:s.door||1,map:s.kaart||null,side:s.beide?Tn:qi});return t.onBeforeCompile=e=>{e.uniforms.uT=je.tijd,e.uniforms.uRand=je.rand,e.uniforms.uMist=je.mist,e.uniforms.uMv=je.mistv,e.uniforms.uZi=je.zicht;let n=!s.grond&&!s.stil;e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
      float md = smoothstep(uMv.x, uMv.y, length(vViewPosition)); gl_FragColor.rgb = mix(gl_FragColor.rgb, uMist, md * md * .92 * (1. - vEx.x * .5));`);for(let i in s.un||{})e.uniforms[i]=s.un[i]},t.customProgramCacheKey=()=>"v"+(s.grond?1:0)+(s.stil?1:0)+(s.door?1:0)+(s.sleutel||""),t}function Yr(s={}){return new vn({side:wn,uniforms:{uT:je.tijd,uK:je.inkt,uL:s.lijn?{value:s.lijn}:je.lijn,uMist:je.mist,uMv:je.mistv,uZi:je.zicht},vertexShader:`attribute vec3 ex, sn; uniform float uT, uL; varying float vD; varying vec3 vG; void main() { vec3 transformed = position; ${s.stil?"":kg} vec4 mv = modelViewMatrix * vec4(transformed, 1.); vec3 n = normalize(normalMatrix * sn); float d = -mv.z; vD = length(mv.xyz); vG = mv.xyz; mv.xyz += n * clamp(d * uL, .012, .075) * ex.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform vec3 uK, uMist; uniform vec2 uMv; uniform vec3 uZi; varying float vD; varying vec3 vG; void main() { ${s.stil?"":"vec3 gp = vG; "+Gg.replace("gr * 1.25, gr * .7","gr * 1.9, gr * 1.35")} float md = smoothstep(uMv.x, uMv.y, vD); gl_FragColor = vec4(mix(uK, uMist, md * md * .95), 1.);
#include <colorspace_fragment>
 }`})}var Yn=140,ei=200,Ht={fort:[0,-5],plein:[0,7],slang:[-23,-2],woordslang:[-31,-9],meer:[26,4],zwemmen:[16.5,6.5],toren:[22,-22],klimbos:[18,-20],klimboom:[11.5,-15.5],wingsuit:[30,-30],tover:[-1,-33],labyrint:[-19,-23],memory:[-10.5,-14.5],bultenbaan:[-15,15],baan:[-27,19],trampoline:[-5,27],dorp:[5,31],speelplek:[17,33],draak:[28,22],legowoord:[7,3.5],verfletters:[-8,4.5],brievenbus:[3.4,11.5],omdebeurt:[-4.2,12.6],gekkezinnen:[12.5,15.5],voorleesboek:[-11,24],wacht:[6.5,-25]},Nn=Ht,jS=[[[0,40],[1,33],[0,24],[0,14],[0,7],[0,1.5]],[[0,7],[-7,6.6],[-14,2],Nn.slang],[Nn.slang,[-28,-5],Nn.woordslang],[[0,8],[8,7.6],[14.5,6.6]],[[0,7],[-6.6,-1],[-9,-9],Nn.memory,[-14,-19],[-19,-19.6]],[Nn.memory,[-7,-20],[-3,-24],[-1,-30]],[[0,7],[6.8,0],[9.6,-9],Nn.klimboom,[16,-17]],[[16,-17],[24,-24],Nn.wingsuit],[[0,14],[-8,14.6],Nn.bultenbaan,[-21,17],Nn.baan],[[0,14],[6,15.4],Nn.gekkezinnen,[20,18],[25,20.5]],[[0,27],[-5,27]],[[1,32],[9,32.6],[17,33]],[[-5,27],Nn.voorleesboek],[[0,11.5],Nn.brievenbus],[[0,12],Nn.omdebeurt],[[6.8,1],Nn.legowoord],[[-6.6,5],Nn.verfletters],[[-3,-24],[1.5,-24.4],[6.5,-22.6]]],Vg=[];jS.forEach(s=>{for(let t=0;t<s.length-1;t++)Vg.push([s[t][0],s[t][1],s[t+1][0],s[t+1][1]])});function Zr(s,t){let e=99;for(let i of Vg){let r=i[2]-i[0],a=i[3]-i[1],o=De(((s-i[0])*r+(t-i[1])*a)/(r*r+a*a||1),0,1);e=Math.min(e,he(s-i[0]-o*r,t-i[1]-o*a))}let n=[[0,7,3.4],[Nn.slang[0],Nn.slang[1],5.2],[0,31,4.6],[Nn.tover[0],Nn.tover[1],8.4]];for(let i of n)e=Math.min(e,Math.max(0,he(s-i[0],t-i[1])-i[2]));return e}var Cs=(s,t)=>he((s-27)/1.15,(t-3.5)/.82)-9.4+1.3*tt(s*.5)*Nt(t*.6),Hg=(s,t)=>{let e=Math.atan2(t,s);return 47+3.2*tt(e*3+1)+2*tt(e*7)-he(s,t)},KS=[[-1,-35,11,4.2],[-27,-11,11,2.2],[30,-31,9.5,8.5],[20,-22,9,2.6],[-27,20,9.5,2.6],[29,23,8,3.4],[-19,-25,9,1.2],[5,31,11,.9]];function $S(s,t){let e=Zr(s,t),n=.5*(ho(s*.09+9,t*.09)-.4);for(let l of KS){let c=he(s-l[0],t-l[1])+1.6*(ho(s*.22+l[2],t*.22)-.5),h=Pe(8.5,1.3,Ri(1.6,3.4,e));n+=l[3]*(1-Ri(l[2]-h,l[2]+h*.35,c))}let i=Hg(s,t),r=Ri(-4,-34,t+.35*Math.abs(s)),a=Ri(7,-3,i);n+=a*r*(9+9*ho(s*.13,t*.13))*Ri(1,4,e);let o=Cs(s,t);return n=Pe(n,Math.min(n,-1.7),Ri(1.1,-1.4,o)),o<4&&(n=Pe(n,n*.35,Ri(4,0,o))),i<0&&(n=Pe(n,-4,Ri(0,5,-i)*(1-r))),n-=Ri(1.4,.2,e)*.1,n}var Ic=new Float32Array((ei+1)*(ei+1));for(let s=0;s<=ei;s++)for(let t=0;t<=ei;t++)Ic[s*(ei+1)+t]=$S((t/ei-.5)*Yn,(s/ei-.5)*Yn);function Jt(s,t){let e=De((s/Yn+.5)*ei,0,ei-.001),n=De((t/Yn+.5)*ei,0,ei-.001),i=e|0,r=n|0,a=e-i,o=n-r,l=r*(ei+1)+i;return Pe(Pe(Ic[l],Ic[l+1],a),Pe(Ic[l+ei+1],Ic[l+ei+2],a),o)}var xf={winter:{gras:"#7fb089",gras2:"#5f9a7c",blad:["#3f8f6b","#2f7a63","#57a37a"],sneeuw:1,mist:"#bfe0f2",lucht:["#3f86d6","#cfeaf8"]},lente:{gras:"#79c142",gras2:"#56a33a",blad:["#62b83c","#f08ab0","#4a9f3c"],sneeuw:0,mist:"#a8dff0",lucht:["#2f86e0","#bfeaf6"]},zomer:{gras:"#6fb536",gras2:"#4b9434",blad:["#4fa436","#3b8a35","#6ab83c"],sneeuw:0,mist:"#9fd6ef",lucht:["#1f78dc","#a8e2f5"]},herfst:{gras:"#a9a63a",gras2:"#8a8a34",blad:["#e0802a","#c9502a","#e8b03a"],sneeuw:0,mist:"#f0d9b0",lucht:["#4f88c8","#f6dcae"]}};function Wg(s,t){let e=xf[t.seizoen],n=t.oud?192:320,i=new Uint8Array(n*n*4);for(let m=0;m<n;m++)for(let g=0;g<n;g++){let v=((g+.5)/n-.5)*Yn,S=((m+.5)/n-.5)*Yn,M=(m*n+g)*4;i[M]=De(Zr(v,S)/3,0,1)*255,i[M+1]=De((Cs(v,S)+3)/6,0,1)*255,i[M+2]=De((Hg(v,S)+3)/6,0,1)*255,i[M+3]=255}let r=new Cn(i,n,n,Pn);r.minFilter=r.magFilter=Xe,r.needsUpdate=!0;let a={uK:{value:r},uG:{value:new Ft(e.gras)},uG2:{value:new Ft(e.gras2)},uS:{value:e.sneeuw}},o=`
uniform sampler2D uK; uniform vec3 uG, uG2; uniform float uS;
float hs(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float rs(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hs(i), hs(i + vec2(1., 0.)), f.x), mix(hs(i + vec2(0., 1.)), hs(i + vec2(1., 1.)), f.x), f.y); }`,l=`
  vec2 w = vWp.xz; vec4 km = texture2D(uK, w / ${Yn}. + .5); float n1 = rs(w * .55), n2 = rs(w * 2.3), n3 = rs(w * 6.);
  float pd = km.r * 3. + (n2 - .5) * .34 + (n3 - .5) * .12, st = vEx.z + (n2 - .5) * .22;
  vec3 g = mix(uG2, uG, smoothstep(.44, .5, n1)); g = mix(g, uG * 1.14, step(.66, n1));
  vec2 c = floor(w * 1.9), f = fract(w * 1.9) - .5; float hh = hs(c); f -= (vec2(hs(c + 7.), hs(c + 3.)) - .5) * .5; float spr = step(abs(f.x * 1.5 - abs(f.y) * .7 * sign(hh - .5)), .055) * step(abs(f.y), .2) * step(.62, hh); g = mix(g, uG2 * .74, spr);
  g = mix(g, vec3(.97, .99, 1.), uS * step(.5, n1 * .55 + n2 * .3 + n3 * .15 + .04));
  vec3 a = mix(vec3(.56, .33, .15), vec3(.66, .41, .19), step(.5, n2)); a = mix(a, vec3(.75, .5, .25), step(.7, rs(w * 1.1))); float kei = step(.83, hs(floor(w * 3.1))) * step(length(fract(w * 3.1) - .5), .3); a = mix(a, vec3(.82, .64, .42), kei); a = mix(a, vec3(.86, .9, .96), uS * .55 * step(.55, n1));
  g = mix(g, uG2 * .5, step(pd, 1.5) * step(1.3, pd)); g = mix(g, a, step(pd, 1.3)); g = mix(g, a * .62, step(pd, 1.3) * step(1.13, pd));
  float oe = min(km.g, km.b) * 6. - 3. + (n2 - .5) * .5; g = mix(g, vec3(.84, .67, .36), step(oe, .9) * step(vWp.y, .9)); g = mix(g, vec3(.95, .8, .48), step(oe, .55) * step(vWp.y, .9));
  float la = vWp.y * 1.15 + n1 * 1.3; vec3 r = mix(vec3(.2, .17, .27), vec3(.29, .25, .36), step(.5, fract(la * .5))); r = mix(r, vec3(.38, .34, .45), step(.72, rs(vec2(w.x + w.y, vWp.y * 2.2) * .9))); r = mix(r, vec3(.1, .07, .17), step(.9, fract(la)) ); r = mix(r, vec3(.94, .97, 1.), step(7.4 - uS * 5., vWp.y + n2 * 2.) * step(.55, n1 + .2));
  g = mix(g, r, step(.42, st)); g = mix(g, uG2 * .42, step(.34, st) * step(st, .42) * (1. - uS));
  g = mix(g, vec3(.05, .3, .42), smoothstep(-.2, -1.5, vWp.y)); diffuseColor.rgb = g;`,c=Rs({grond:l,kop:o,un:a,stil:1}),h=(t.oud,5),u=t.oud?80:ei,f=u/h,p=Yn/u;for(let m=0;m<h;m++)for(let g=0;g<h;g++){let v=[],S=[],M=[],R=[],A=f+1;for(let P=0;P<=f;P++)for(let C=0;C<=f;C++){let z=(g*f+C)*p-Yn/2,X=(m*f+P)*p-Yn/2,V=.35,$=Jt(z+V,X)-Jt(z-V,X),at=Jt(z,X+V)-Jt(z,X-V),dt=he($,2*V,at);v.push(z,Jt(z,X),X),M.push(-$/dt,2*V/dt,-at/dt),S.push(0,0,1-2*V/dt)}for(let P=0;P<f;P++)for(let C=0;C<f;C++){let z=P*A+C;R.push(z,z+A,z+1,z+1,z+A,z+A+1)}if(!v.some((P,C)=>C%3===1&&P>-3.9))continue;let _=new be;_.setAttribute("position",new ne(v,3)),_.setAttribute("normal",new ne(M,3)),_.setAttribute("ex",new ne(S,3)),_.setAttribute("color",new ne(v.map(()=>1),3)),_.setIndex(R);let T=new Re(_,c);T.receiveShadow=!0,T.updateMatrix(),T.matrixAutoUpdate=!1,s.add(T)}let d=new vn({transparent:!0,uniforms:{uT:t.U.tijd,uK:a.uK,uMist:t.U.mist,uMv:t.U.mistv},vertexShader:"varying vec3 vP; varying float vD; void main() { vP = (modelMatrix * vec4(position, 1.)).xyz; vec4 mv = modelViewMatrix * vec4(position, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`varying vec3 vP; varying float vD; uniform float uT; uniform sampler2D uK; uniform vec3 uMist; uniform vec2 uMv; ${o.split(`
`).slice(2).join(`
`)}
    void main() { vec2 w = vP.xz; vec2 q = w / ${Yn}. + .5; float bin = step(abs(q.x - .5), .5) * step(abs(q.y - .5), .5); vec4 km = mix(vec4(1., 1., 0., 1.), texture2D(uK, clamp(q, 0., 1.)), bin); float d = -min(km.g, km.b) * 6. + 3.; float n = rs(w * .9 + vec2(uT * .25, uT * .1)), n2 = rs(w * 2.1 - vec2(uT * .3, -uT * .2));
      vec3 c = mix(vec3(.02, .42, .68), vec3(.05, .56, .8), step(.5, n)); c = mix(c, vec3(.16, .72, .86), step(d + n * .9, 1.5)); c = mix(c, vec3(.62, .93, 1.), step(.79, n * .6 + n2 * .45));
      float g = d + sin(uT * 1.3 + w.x * .4 + w.y * .3) * .22 + (n2 - .5) * .7; c = mix(c, vec3(1.), step(g, .55)); float g2 = d - .95 + sin(uT * 1.3 + 1.5 + w.x * .3) * .22 + (n2 - .5) * .6; c = mix(c, vec3(.9, .98, 1.), step(abs(g2), .1));
      float md = smoothstep(uMv.x, uMv.y * 1.3, vD); gl_FragColor = vec4(mix(c, uMist, md * .9), mix(.9, 1., step(g, .55)));
#include <colorspace_fragment>
 }`}),x=new Re(new _n(420,420),d);return x.rotation.x=-Math.PI/2,x.position.y=-.42,x.renderOrder=2,s.add(x),{S:e,un:a}}function Xg(s,t,e,n){let i=new vn({side:wn,depthWrite:!1,uniforms:{a:{value:new Ft(t.lucht[0])},b:{value:new Ft(t.lucht[1])},uT:e.tijd,uMist:e.mist,uN:e.nacht},vertexShader:"varying vec3 vP; void main() { vP = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }",fragmentShader:`varying vec3 vP; uniform vec3 a, b, uMist; uniform float uT, uN; float hs(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); } float rs(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hs(i), hs(i + vec2(1., 0.)), f.x), mix(hs(i + vec2(0., 1.)), hs(i + vec2(1., 1.)), f.x), f.y); }
    void main() { vec3 d = normalize(vP); float h = d.y; vec3 c = mix(uMist, b, smoothstep(-.02, .1, h)); c = mix(c, a, smoothstep(.06, .55, h)); vec3 z = normalize(vec3(-.45, .42, -.62)); float s = dot(d, z); c += vec3(1., .8, .45) * pow(max(s, 0.), 24.) * .5; c = mix(c, vec3(1., .97, .82), smoothstep(.9965, .997, s));
      vec2 q = d.xz / (h + .22) * 1.7 + uT * .006; float n = rs(q * 1.3) * .6 + rs(q * 3.1) * .28 + rs(q * 7.) * .12; float w = step(.57, n) * smoothstep(.03, .09, h); float l = rs(q * 1.3 + .12) * .6 + rs(q * 3.1 + .2) * .28 + rs(q * 7.) * .12; c = mix(c, mix(vec3(.72, .83, .95), vec3(1.), step(l, n + .01)), w * .95); if (uN > .5) { vec3 nk = mix(uMist, mix(vec3(.16, .15, .46), vec3(.05, .05, .22), smoothstep(.1, .7, h)), smoothstep(-.02, .14, h)); nk = mix(nk, nk + vec3(.1, .1, .2), w * .8); vec2 sg = d.xz / (h + .5) * 46.; vec2 si = floor(sg); float sr = hs(si); float sd = length(fract(sg) - .5 + (vec2(hs(si + 3.), hs(si + 7.)) - .5) * .5); nk += vec3(1., .96, .8) * step(.93, sr) * smoothstep(.16, .05, sd) * (.6 + .4 * sin(uT * 2. + sr * 90.)) * smoothstep(.06, .2, h) * (1. - w); nk = mix(nk, vec3(1., .97, .8), smoothstep(.995, .9958, s)); nk += vec3(.4, .4, .7) * pow(max(s, 0.), 60.) * .6; c = nk; } gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
 }`}),r=new Re(new Zs(180,32,20),i);return r.renderOrder=-5,r.frustumCulled=!1,s.add(r),r}var Bn="#8a5228",An="#b5733a",Ge="#5a3118",hi="#8f889c",Ii="#b3abbb",Zn="#625a72",mn="#ffc233",ni="#d92a2a",Ci="#2660d8";var Pc="#3d9a3a",Ep=(s,t,e,n,i,r,a,o={})=>{let l=Math.max(1,Math.round(r/.42)),c=Math.max(1,Math.round(i/.7)),h=Nt(o.ry||0),u=tt(o.ry||0);for(let f=0;f<l;f++){let p=-i/2,d=f%2?.5:0;for(let x=0;x<c+(d?1:0);x++){let m=x===0&&d||x===c&&d?i/c/2:i/c,g=p+m/2;p+=m,!(o.stuk&&f>l*.45&&Mt()<o.stuk*f/l)&&s.z(ut(m*.96,r/l*.95,a*(.9+Mt()*.16),.045),[hi,Ii,Zn,hi][Mt()*4|0],t+g*h,e+(f+.5)*r/l,n-g*u,{ry:(o.ry||0)+(Mt()-.5)*.04,v:.03})}}},Jr=(s,t,e,n,i,r,a={})=>{s.z(Dt(.05,.07,i,6),Ge,t,e+i/2,n),s.z(Pt(.1,1),mn,t,e+i+.05,n);let o=a.b||.8,l=a.l||1.2;s.z(_i([[0,0],[o,0],[o,-l],[o/2,-l*.74],[0,-l]],.03,.01),r,t+.06,e+i-.1,n,{wieg:.9,ry:a.ry||0}),s.z(_i([[o*.5,-l*.16],[o*.74,-l*.36],[o*.5,-l*.56],[o*.26,-l*.36]],.05,.01),mn,t+.06,e+i-.1,n,{wieg:.9,lijn:.4,ry:a.ry||0})},nr=(s,t,e,n,i,r=1.5)=>{s.z(Dt(.055,.08,r,6),Ge,e,n+r/2,i),s.z(ut(.26,.24,.26,.05,1.3),Zn,e,n+r,i),t.push([e,n+r+.32,i])},_f=(s,t,e,n,i,r,a={})=>{s.z(_i([[-.5,.55],[0,.68],[.5,.55],[.46,-.1],[0,-.66],[-.46,-.1]],.12,.05),mn,t,e,n,Object.assign({s:i},a)),s.z(_i([[-.38,.44],[0,.55],[.38,.44],[.35,-.06],[0,-.5],[-.35,-.06]],.2,.02),r,t,e,n,Object.assign({s:i,lijn:.5},a))},qg=(s,t,e,n,i,r,a,o=8)=>{s.z(Ve(i,r,o),a,t,e+r/2,n,{v:.05,ry:.2}),s.z(Dt(i*1.04,i*1.1,.16,o),Ge,t,e,n,{ry:.2}),s.z(Pt(.14,1),mn,t,e+r,n),s.z(Ve(.05,.5,5),mn,t,e+r+.3,n)},uo=(s,t,e,n,i,r=1)=>{s.z(ut(.52*r,.7*r,.12,.04),Ge,t,e,n,{ry:i}),s.z(ut(.36*r,.52*r,.17,.03),"#ffd76a",t,e,n,{ry:i,gloei:1,lijn:0}),s.z(ut(.05*r,.54*r,.2,.01),Ge,t,e,n,{ry:i,lijn:0})},Rp=(s,t,e,n,i,r,a=4)=>{for(let o=0;o<a;o++){let l=o*2.3,c=(.9-o*.14)*i;s.z(Dt(.02*i,.2*i,c,5),r,t+Nt(l)*.2*i*(o?1:0),e+c*.42,n+tt(l)*.2*i*(o?1:0),{rz:-Nt(l)*.4*(o?1:0),rx:tt(l)*.4*(o?1:0),gloei:.55})}},Yg=(s,t,e,n,i,r)=>s.z(Te(Pt(.6,1),.09,1.3,t),r||hi,t,e,n,{s:Array.isArray(i)?i:[i,i*.8,i],v:.05,ry:t*3,onder:Zn}),Cp={fort(s,t,e){let[n,i]=Ht.fort,r=Jt(n,i)-.2,a=e.S.blad;s.z(Te(Dt(1.7,2.9,9,14),.16,.8),Bn,n,r+4.4,i,{onder:Ge,v:.03});for(let o=0;o<8;o++){let l=o/8*Be+.2;Math.abs(l-1.57)<.4||s.z(ci([[Nt(l)*1.5,2.6,tt(l)*1.5],[Nt(l)*2.9,1,tt(l)*2.9],[Nt(l)*4.6,.05,tt(l)*4.6],[Nt(l)*5.4,-.7,tt(l)*5.4]],.46-o%2*.1,9,7),Bn,n,r,i,{onder:Ge})}[[-2.2,7.6,.4,-5.2,10.4,.8],[2.3,7.8,.2,5.3,10.8,.4],[0,8.4,-1,-.6,12.6,-2.6]].forEach(o=>s.z(ci([[o[0]*.3,o[1]-1,o[2]],[o[0],o[1],o[2]],[o[3],o[4],o[5]]],.5,8,7),Bn,n,r,i)),[[0,13.6,-1.6,4.1],[-4.6,11.7,0,3.2],[4.9,12,-.4,3.3],[-2.6,15.7,-1.8,2.9],[2.9,15.9,-2,2.8],[0,11.6,-4.6,3.4],[-6.6,10.5,-2,2.2],[7,10.8,-2,2.2],[0,17.4,-2.2,2.2]].forEach((o,l)=>{s.z(Te(Pt(o[3],3),.22,.9,l),a[1],n+o[0],r+o[1],i+o[2],{onder:"#1f5a30",wieg:.5,wiegTop:1,zacht:1});for(let c=0;c<4;c++){let h=c*1.9+l,u=o[3]*.62;s.z(Te(Pt(o[3]*.42,2),.1,1.4,c),a[c%2?0:2],n+o[0]+Nt(h)*u,r+o[1]+o[3]*.5,i+o[2]+tt(h)*u,{wieg:.5,lijn:.75,zacht:1})}}),s.z(Dt(4.3,3.9,.42,12),An,n,r+5,i,{v:.03}),s.z(Dt(4.4,4.4,.14,12),Ge,n,r+4.78,i);for(let o=0;o<9;o++)s.z(ut(.16,1.9,.16,.03),Ge,n+Nt(o*.698)*3.1,r+4,i+tt(o*.698)*3.1,{rz:Nt(o*.698)*.55,rx:-tt(o*.698)*.55});for(let o=0;o<26;o++){let l=o/26*Be;Math.abs(l-1.57)<.22||(s.z(Dt(.13,.15,1.15,6),o%2?Bn:An,n+Nt(l)*4.05,r+5.7,i+tt(l)*4.05),s.z(Ve(.15,.3,6),o%2?Bn:An,n+Nt(l)*4.05,r+6.42,i+tt(l)*4.05,{lijn:.6}))}s.z(ut(3.1,2.1,2.7,.1),"#c98a4a",n,r+6.25,i+.5,{v:.03});for(let o=-1;o<2;o+=2)for(let l=-1;l<2;l+=2)s.z(ut(.3,2.3,.3,.05),Ge,n+o*1.5,r+6.3,i+.5+l*1.3);s.z(ut(3.3,.2,2.9,.05),Ge,n,r+6.9,i+.5),s.z(ut(1.02,1.5,.16,.06),Ge,n,r+5.96,i+1.88),s.z(ut(.74,1.3,.3,.05),Ci,n,r+5.88,i+1.9),s.z(Pt(.07,1),mn,n+.25,r+5.9,i+2.02),uo(s,n-1.02,r+6.2,i+1.87,0),uo(s,n+1.02,r+6.2,i+1.87,0),s.z(_i([[-2.2,0],[0,1.9],[2.2,0]],3.5,.05),ni,n,r+7.35,i+.5,{v:.05}),s.z(ut(.3,.3,3.7,.06),mn,n,r+9.2,i+.5),_f(s,n,r+8.05,i+2.38,1,Ci),[[-5.1,2.1,7.4,Ci],[5.2,1.5,8.8,ni]].forEach((o,l)=>{let c=n+o[0],h=i+o[1],u=Jt(c,h)-.3;s.z(Dt(1.12,1.5,o[2]*.62,10),hi,c,u+o[2]*.31,h,{v:.05,onder:Zn});for(let f=0;f<14;f++){let p=Mt()*Be,d=.5+Mt()*o[2]*.5;s.z(ut(.5,.3,.2,.05),f%2?Ii:Zn,c+Nt(p)*(1.48-d*.075),u+d,h+tt(p)*(1.48-d*.075),{ry:-p+te/2,lijn:.6})}s.z(Dt(1.5,1.2,.5,10),An,c,u+o[2]*.64,h),s.z(Dt(1.28,1.28,1.5,10),"#c98a4a",c,u+o[2]*.74,h,{v:.04}),uo(s,c,u+o[2]*.76,h+1.27,0,.9),uo(s,c+(l?-1.27:1.27),u+o[2]*.76,h,te/2,.9),qg(s,c,u+o[2]*.85,h,1.95,2.7,o[3]),s.z(ut(.85,1.35,.2,.05),Ge,c,u+.95,h+1.42,{rx:-.06}),Jr(s,c+(l?.2:-.2),u+o[2]*.85+2.6,h,1.5,l?mn:ni,{b:.9,l:.6})});for(let o=0;o<12;o++)s.z(ut(1.5,.17,.46,.04),An,n,r+.55+o*.4,i+7.2-o*.29,{v:.05});[-.82,.82].forEach(o=>{s.z(ci([[n+o,r+.4,i+7.4],[n+o,r+5.05,i+3.95]],.1,2,6),Ge);for(let l=0;l<5;l++)s.z(Dt(.06,.07,1,6),Ge,n+o,r+1.2+l*1,i+7-l*.72);s.z(ci([[n+o,r+1.6,i+7.05],[n+o,r+5.9,i+3.9]],.05,4,5),"#e8c98a",0,0,0,{lijn:.5})}),[[-2.7,7.3],[2.7,7.3]].forEach(o=>nr(s,t,n+o[0],Jt(n+o[0],i+o[1]),i+o[1],1.9)),[[-3.4,2.6],[3.4,2.6]].forEach(o=>t.push([n+o[0],r+7,i+o[1]])),Jr(s,n-2.2,r+9,i+.2,2.6,Ci,{b:1.3,l:.9}),[[-2.1,9.1],[-3.3,8.2]].forEach(o=>{s.z(ut(.62,.62,.62,.06),An,n+o[0]-1.2,Jt(n+o[0]-1.2,i+o[1])+.3,i+o[1],{ry:o[0]})})},slang(s,t){let[e,n]=Ht.slang,i=Jt(e,n);s.z(Dt(5.2,5.4,.3,24),Ii,e,i-.02,n,{v:.03}),s.z(Dt(4.5,4.5,.34,24),"#c9b98a",e,i,n,{v:.02,lijn:0}),s.z(cn(3.1,.1,30,5),"#7a9a5a",e,i+.17,n,{rx:te/2,lijn:0});for(let u=0;u<16;u++){let f=u/16*Be;s.z(ut(.66,.1,.34,.03),u%2?"#4f8f6a":"#e0a040",e+Nt(f)*3.85,i+.18,n+tt(f)*3.85,{ry:-f,lijn:.4})}let r="#5f9f78",a="#3d7560",o=e-4.4,l=n-4.2,c=new Je(o,i,l,.78);c.d=s.d;let h=(...u)=>c.z(...u);h(Te(Pt(2.2,2),.12,.7),r,0,3.1,0,{s:[1.12,.82,1.15],onder:a,v:.05}),h(ut(3.1,1,2.9,.3,.8),r,0,2.75,1.7,{v:.05}),h(ut(2.9,.62,2.7,.2),r,0,.42,1.7,{v:.05,onder:a}),h(ut(2.5,1.7,1.2,.2),"#3a1626",0,1.5,.7,{lijn:0}),h(ut(1.7,.16,2.5,.06),"#d8344a",0,.82,1.9,{lijn:.5}),[-1,1].forEach(u=>{h(ut(.35,.12,.9,.05),"#d8344a",u*.3,.84,3.4,{ry:u*.3,lijn:.6}),h(Ve(.24,.95,6),"#fff6de",u*1.05,1.95,2.85,{rx:te+.1}),h(Ve(.16,.5,6),"#fff6de",u*.95,.95,2.8),h(Pt(.42,2),"#ffcf3a",u*1.5,3.5,1.5,{gloei:1}),h(ut(.13,.62,.2,.04),"#1a0f22",u*1.58,3.5,1.86,{ry:u*.5,lijn:0}),h(ut(1,.3,.7,.1),a,u*1.42,4,1.45,{rz:-u*.35,rx:.15}),h(Pt(.12,1),"#1a3a30",u*.45,3.1,3.16,{lijn:0})});for(let u=0;u<7;u++)h(Ve(.3,.8,5),"#e0a040",0,4.9-u*.16,.5-u*.5,{rx:-.5});[[-2.9,.9,-1.4,1.35],[-4.6,.6,.3,1.15],[-4.9,.3,2.6,.95],[3.4,.8,-1.2,1.2],[5.2,.4,.2,.95]].forEach(u=>h(Te(Pt(u[3],2),.08),r,u[0],u[1],u[2],{onder:a,v:.05})),[[4.3,2.8,2.4],[2.4,4.5,1.2],[-2.2,4.6,2.6],[4.9,-1.6,2.9]].forEach((u,f)=>{let p=e+u[0],d=n+u[1],x=Jt(p,d);s.z(Dt(.52,.6,.3,8),Zn,p,x+.15,d),s.z(Dt(.38,.42,u[2],8),Ii,p,x+u[2]/2+.2,d,{v:.05}),f%2===0?s.z(ut(1,.28,1,.05),hi,p,x+u[2]+.3,d,{ry:.2*f}):s.z(Dt(.38,.4,1.1,8),Ii,p+.9,x+.38,d+.5,{rz:te/2,ry:f}),f%2===0&&t.push([p,x+u[2]+.75,d])})},wacht(s,t){let[e,n]=Ht.wacht,i=Jt(e,n);s.z(Dt(2.9,3.1,.3,16),hi,e,i-.02,n,{v:.04}),s.z(Dt(2.4,2.4,.34,16),"#d8c090",e,i,n+.1,{lijn:0}),s.z(Dt(1.15,1.4,3.6,9),Ii,e-.3,i+1.9,n-.9,{v:.05,onder:Zn}),s.z(Dt(1.5,1.35,.4,9),hi,e-.3,i+3.8,n-.9);for(let r=0;r<8;r++){let a=r/8*Be;s.z(ut(.42,.46,.42,.07),Ii,e-.3+Nt(a)*1.22,i+4.2,n-.9+tt(a)*1.22,{ry:-a})}s.z(ut(.8,1.5,.2,.06),Ge,e-.3,i+.9,n+.38),s.z(ut(.62,1.3,.26,.05),Bn,e-.3,i+.85,n+.4),s.z(Pt(.07,1),mn,e-.08,i+.9,n+.56),uo(s,e-.3,i+2.7,n+.28,0,1),s.z(Dt(.34,.42,.5,8),"#2a6ad0",e-.3,i+4.2,n-.9),s.z(Dt(.24,.3,1.5,9),"#3a8af0",e-.05,i+4.75,n-.35,{rx:te/2-.35,ry:.35}),s.z(cn(.28,.09,12,6),mn,e+.2,i+5,n+.32,{rx:-.35,ry:.35}),Jr(s,e-1.2,i+4,n-1.5,2.1,ni),Ep(s,e-2.3,i+.1,n+.1,1.7,1.1,.5,{ry:.5}),s.z(ut(1.5,.95,.14,.05),Ge,e+1.75,i+1.5,n+1.35,{ry:-.25}),s.z(ut(1.3,.76,.2,.04),"#fff2d4",e+1.75,i+1.5,n+1.35,{ry:-.25,lijn:.3}),s.z(Dt(.06,.08,1.3,6),Ge,e+1.75,i+.65,n+1.3),[["#e8483a",-.38],["#2f7be8",0],["#2f9a58",.38]].forEach(r=>s.z(ut(.28,.34,.1,.03),r[0],e+1.75+r[1]*.97,i+1.5,n+1.45+r[1]*.25,{ry:-.25,lijn:.4})),s.z(Te(Pt(.72,2),.06,.8),"#8a5ae0",e+1.55,i+.62,n-.45,{s:[1.05,.9,1],onder:"#5a34a8",zacht:1}),[-1,1].forEach(r=>{s.z(Pt(.2,2),"#ffffff",e+1.45+r*.25,i+.86,n+.12),s.z(Pt(.1,1),"#1a0f22",e+1.43+r*.23,i+.86,n+.28,{lijn:0})}),s.z(Pt(.17,1),"#3a1030",e+1.5,i+.48,n+.2,{s:[1.3,.5,.5],lijn:.4}),[-2.1,2.5].forEach(r=>nr(s,t,e+r,i,n+1.9,1.5))},woordslang(s,t){let[e,n]=Ht.woordslang,i=Jt(e,n);s.z(Dt(1.9,2.1,.4,10),hi,e,i,n,{v:.05}),Ep(s,e,i+.1,n-1.5,3.6,2.9,.6,{stuk:.3}),s.z(ut(2.3,1.7,.2,.06),Ge,e,i+1.75,n-1.12),s.z(ut(2.06,1.46,.26,.05),"#e8d6a6",e,i+1.75,n-1.12,{lijn:.4}),s.z(ci([[-.8,-.2,0],[-.45,.25,0],[-.05,-.15,0],[.35,.25,0],[.7,.05,0]],.13,18,7),Pc,e,i+1.78,n-.95,{lijn:.7}),s.z(Pt(.2,1),Pc,e+.76,i+1.86,n-.92),s.z(Pt(.05,1),"#ffffff",e+.82,i+1.93,n-.76,{lijn:.4}),[-1.6,1.6].forEach(r=>nr(s,t,e+r,i,n-.2,1.4))},zwemmen(s,t){let[e,n]=Ht.zwemmen;for(let i=0;i<12;i++)s.z(ut(.52,.16,2,.04),i%3?An:Bn,e+i*.58,.28,n,{v:.05,ry:(Mt()-.5)*.05});for(let i=0;i<4;i++)[-1,1].forEach(r=>{s.z(Dt(.15,.17,3.2,7),Ge,e+.2+i*2,-.5,n+r*.95),s.z(Dt(.2,.2,.12,7),Zn,e+.2+i*2,1.1,n+r*.95)});s.z(ut(2.9,.11,.72,.03),Ci,e+7.6,.6,n,{rz:.07}),s.z(ut(.4,.3,.8,.05),Ge,e+6.4,.42,n),s.z(cn(.5,.17,18,8),ni,e+.2,1.15,n+1.12),[0,1.57,3.14,4.71].forEach(i=>s.z(ut(.22,.36,.38,.05),"#ffffff",e+.2+Nt(i)*.5,1.15+tt(i)*.5,n+1.12,{rz:i,lijn:0})),Jr(s,e-.6,Jt(e-.6,n-1.5),n-1.5,3,"#18b0d0"),nr(s,t,e-.6,Jt(e-.6,n+1.7),n+1.7,1.5)},waterval(s){[[-3.2,3,0,2.6],[3.4,3.2,.4,2.8],[0,4.6,-2.4,3.6],[-4.8,1.2,1.4,1.8],[5,1.2,1.8,1.7]].forEach(n=>s.z(Te(Pt(n[3],2),.3,.6,n[0]),hi,33+n[0],n[1]-.6,-9.5+n[2],{onder:Zn,v:.06,s:[1,1.15,.9]})),s.z(ut(3.6,.5,1.3,.2),Ii,33,5.6,-9.5+.2),[[22.6,9.5],[31.5,10],[29,-2.6]].forEach((n,i)=>{s.z(Dt(.7,.74,.08,12),"#3f9a48",n[0],-.36,n[1],{lijn:.6}),i<2&&s.z(Pt(.2,1),"#ff9ac0",n[0]+.15,-.2,n[1])}),s.z(Te(Pt(1.2,2),.08),Ii,28.5,.1,3,{onder:"#4a7a72",s:[1,1.15,.95],rz:.22,v:.04}),[-.42,.42].forEach(n=>s.z(ut(.34,.2,.2,.04),Zn,28.5+n,.5+n*.2,4.05,{rz:.22,lijn:.5})),s.z(ut(.3,.6,.3,.07),hi,28.45,.15,4.15,{rz:.22}),s.z(ut(2.2,.5,2,.08),Ii,28.2,1.35,3,{rz:.22})},toren(s,t){let e=[[16,-22.5,3.4,Ci],[21.5,-25,5.2,ni],[25.5,-20,4,"#7a46c8"]];e.forEach(i=>{let[r,a,o,l]=i,c=Jt(r,a);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(h=>{s.z(Dt(.16,.2,o+2.4,7),Bn,r+h[0],c+(o+2.4)/2,a+h[1])}),s.z(ut(2.7,.22,2.7,.05),An,r,c+o,a,{v:.04}),[[0,-1.2,2.5,.08],[-1.2,0,.08,2.5],[1.2,0,.08,2.5]].forEach(h=>s.z(ut(h[2],.1,h[3],.02),Ge,r+h[0],c+o+.7,a+h[1])),qg(s,r,c+o+2.2,a,2.1,1.9,l,4);for(let h=0;h<o/.42;h++)s.z(ut(.85,.1,.12,.02),An,r,c+.35+h*.42,a+1.12);s.z(ut(.1,o,.1,.02),Ge,r-.42,c+o/2,a+1.12),s.z(ut(.1,o,.1,.02),Ge,r+.42,c+o/2,a+1.12)});let n=(i,r)=>{let a=Jt(i[0],i[1])+i[2],o=Jt(r[0],r[1])+r[2],l=-Math.atan2(r[1]-i[1],r[0]-i[0]);for(let c=3;c<13;c++){let h=c/15;s.z(ut(.3,.1,1,.02),An,i[0]+(r[0]-i[0])*h,a+(o-a)*h-.7*tt(h*te),i[1]+(r[1]-i[1])*h,{ry:l,v:.05})}[-.5,.5].forEach(c=>{let h=tt(l)*c,u=Nt(l)*c;s.z(ci([[i[0]+h,a+.8,i[1]+u],[(i[0]+r[0])/2+h,(a+o)/2+.1,(i[1]+r[1])/2+u],[r[0]+h,o+.8,r[1]+u]],.045,12,5),"#e8c98a",0,0,0,{lijn:.5})})};n(e[0],e[1]),n(e[1],e[2]),s.z(ci([[17.1,Jt(16,-22.5)+3.4,-21.5],[18.4,4.4,-19.6],[17.8,2.9,-18],[16.2,1.9,-17.2]],.42,18,8),"#ffb52e"),nr(s,t,14.6,Jt(14.6,-18.6),-18.6,1.7),nr(s,t,19.6,Jt(19.6,-17.6),-17.6,1.7)},klimboom(s){let[t,e]=Ht.klimboom,n=Jt(t,e-2.2),i=e-2.2;s.z(Te(Dt(.55,.9,5.4,9),.08),Bn,t,n+2.6,i,{onder:Ge}),[[-1,1.5],[1,2.8],[-1,4.1]].forEach((r,a)=>{s.z(ci([[0,r[1]-.2,.2],[r[0]*1.3,r[1],.5],[r[0]*2.1,r[1]+.1,.6]],.17,6,6),Bn,t,n,i),s.z(ut(.66,.66,.5,.09),["#e8483a","#2f7be8","#f4b62c"][a],t+r[0]*1.75,n+r[1]+.52,i+.62,{ry:r[0]*.2}),s.z(ut(.46,.46,.56,.05),"#fffaf0",t+r[0]*1.75,n+r[1]+.52,i+.62,{ry:r[0]*.2,lijn:0})}),[[0,6.4,0,1.9],[-1.4,5.5,.2,1.2],[1.5,5.7,0,1.3]].forEach((r,a)=>s.z(Te(Pt(r[3],2),.13,1,a),["#3b8a35","#4fa436","#6ab83c"][a],t+r[0],n+r[1],i+r[2],{onder:"#1f5a30",wieg:.4,wiegTop:1,zacht:1}))},wingsuit(s,t){let[e,n]=Ht.wingsuit,i=Jt(e,n);s.z(ut(2.6,.24,2.6,.05),An,e,i+.1,n,{v:.05});for(let r=0;r<6;r++)s.z(ut(.56,.14,1.3,.03),An,e+1.4+r*.55,i+.3+r*.05,n,{rz:.09,v:.05});s.z(Dt(.12,.14,3.4,7),Ge,e-1,i+1.7,n-1),s.z(ut(1.6,.12,.12,.02),Ge,e-.4,i+3.2,n-1),s.z(_i([[0,.9],[1.15,.55],[.7,-.35],[.2,-.3],[.16,-1],[-.16,-1],[-.2,-.3],[-.7,-.35],[-1.15,.55]],.08,.03),ni,e+.15,i+2.2,n-.98,{wieg:1}),s.z(ut(.3,.9,.2,.06),Ci,e+.15,i+2.3,n-.93,{wieg:1}),Jr(s,e-1,i,n+1.2,3.6,mn),t.push([e+1.1,i+.7,n-1.2])},tover(s,t){let[e,n]=Ht.tover,i=Jt(e,n);s.z(Dt(4.6,4.9,.3,20),hi,e,i,n,{v:.04}),s.z(cn(3.6,.12,40,5),"#9a5cff",e,i+.16,n,{rx:te/2,gloei:.9,lijn:0}),s.z(cn(2,.08,30,5),"#58d8ff",e,i+.16,n,{rx:te/2,gloei:.9,lijn:0});for(let r=0;r<8;r++){let a=r/8*Be+.39,o=2.9+r%3*.7;if(Math.abs(a-1.57)<.3)continue;let l=e+Nt(a)*4.9,c=n+tt(a)*4.9,h=Jt(l,c);s.z(ut(1.15,o,.72,.14,.72),r%2?hi:Zn,l,h+o/2-.1,c,{ry:-a+te/2,rz:(Mt()-.5)*.14,v:.04,onder:Zn}),[[0,.2,.1,.7],[.14,.3,.32,.1],[-.14,-.05,.32,.1]].forEach(u=>s.z(ut(u[2],u[3],.1,.02),r%2?"#58d8ff":"#b07cff",l-Nt(a)*.36-tt(a)*u[0],h+o*.52+u[1],c-tt(a)*.36+Nt(a)*u[0],{ry:-a+te/2,gloei:1,lijn:0}))}s.z(Dt(1,1.3,.5,10),Zn,e,i+.3,n),s.z(Dt(1.15,.8,.75,10),hi,e,i+.9,n,{v:.05}),s.z(Dt(.95,.95,.1,14),"#8a3cff",e,i+1.27,n,{gloei:1,lijn:0}),[[-5.4,1],[5.4,.8],[-4,-3.4],[4.3,-3.2]].forEach((r,a)=>Rp(s,e+r[0],Jt(e+r[0],n+r[1]),n+r[1],1.3,a%2?"#58d8ff":"#a45cff"))},labyrint(s,t){let[e,n]=Ht.labyrint,i=n-4.5;["#########","#...#...#","#.#.#.#.#","#.#...#.#","#.#####.#","#...#...#","###...###"].forEach((o,l)=>[...o].forEach((c,h)=>{if(c!=="#")return;let u=e+(h-4)*1.02,f=i+(l-3)*1.02;s.z(ut(1.02,1.7,1.02,.16),(h+l)%2?"#2f7a3a":"#388a40",u,Jt(u,f)+.8,f,{v:.03,wieg:.12,wiegTop:1})}));let a=Jt(e,n-.9);[-1.7,1.7].forEach(o=>{Ep(s,e+o,a,n-.9,1,3,1),t.push([e+o,a+3.5,n-.9])}),s.z(ut(4.6,.6,1.1,.08),Ii,e,a+3.25,n-.9,{v:.04}),_f(s,e,a+3.5,n-.25,.8,Pc)},memory(s,t){let[e,n]=Ht.memory;for(let i=0;i<6;i++){let r=te+i/5*te,a=e+Nt(r)*2.7,o=n+tt(r)*2.1-.3,l=Jt(a,o),c=i%2;s.z(ut(1.05,1.5,.28,.1),c?Ci:"#f3e6c4",a,l+1.15,o,{ry:-r-te/2,rx:-.1}),s.z(ut(.66,1,.34,.05),c?"#7fb4ff":["#e8483a","#2f9a48","#f4b62c"][i>>1],a,l+1.15,o,{ry:-r-te/2,rx:-.1,lijn:.3,gloei:c?.5:0}),s.z(ut(1.3,.4,.7,.08),hi,a,l+.2,o,{ry:-r-te/2,v:.05})}},bultenbaan(s){let[t,e]=Ht.bultenbaan;for(let n=0;n<46;n++){let i=n/45,r=t-5+i*10,a=e-3.4+.7*tt(i*5),o=.12+1.15*Math.max(0,tt(i*16));s.z(ut(.27,.15,1.9,.03),n%2?An:Bn,r,Jt(r,a)+o,a,{v:.04,rz:.24*Nt(i*16)*(tt(i*16)>0?1:0)}),n%7===3&&[-.8,.8].forEach(l=>s.z(Dt(.07,.08,o+.4,5),Ge,r,Jt(r,a)+o/2-.1,a+l))}[[-5.3,ni],[5.2,mn]].forEach(n=>Jr(s,t+n[0],Jt(t+n[0],e-4.4),e-4.4,3.2,n[1])),[[-2.9,"e8483a"],[0,"2f7be8"],[2.9,"f4b62c"]].forEach(n=>{s.z(Dt(.07,.07,2.7,6),Ge,t+n[0],Jt(t,e-4.6)+1.3,e-4.6),s.z(ut(.8,.8,.3,.1),"#"+n[1],t+n[0],Jt(t,e-4.6)+2.9,e-4.6),s.z(ut(.56,.56,.36,.05),"#fffaf0",t+n[0],Jt(t,e-4.6)+2.9,e-4.6,{lijn:0})})},baan(s,t){let[e,n]=Ht.baan,i=Jt(e,n-3);for(let r=0;r<34;r++){let a=-te/2+r/33*Be;s.z(ut(.46,.14,1.6,.03),r%2?"#e8642a":An,e+Nt(a)*2.5,i+2.75+tt(a)*2.5,n-3.2+r*.035,{rz:a+te/2,v:.03})}[-2.9,2.9].forEach(r=>s.z(ut(.26,3.6,.3,.04),Ge,e+r,i+1.8,n-3,{rz:r*.05}));for(let r=0;r<9;r++)s.z(ut(.5,.14,1.9,.03),An,e-7+r*.5,Jt(e-7+r*.5,n-2.6)+.1+r*r*.025,n-2.6,{rz:r*.05,v:.05});_f(s,e,i+5.9,n-2.5,1.1,"#e8642a"),nr(s,t,e-3.6,Jt(e-3.6,n-1),n-1,1.7),nr(s,t,e+3.6,Jt(e+3.6,n-1),n-1,1.7)},trampoline(s){let[t,e]=Ht.trampoline,n=t-.6,i=e-2.4,r=Jt(n,i);s.z(cn(2.1,.2,26,7),Ci,n,r+1,i,{rx:te/2}),s.z(Dt(1.95,1.95,.07,22),"#1d2238",n,r+.98,i,{lijn:0}),s.z(cn(1.2,.05,24,4),mn,n,r+1.03,i,{rx:te/2,gloei:.6,lijn:0});for(let a=0;a<6;a++){let o=a/6*Be;s.z(Dt(.08,.1,1,6),Zn,n+Nt(o)*2.1,r+.5,i+tt(o)*2.1)}[-2.5,2.5].forEach((a,o)=>Jr(s,n+a,r,i-.6,3.4,o?ni:mn))},speelplek(s){let[t,e]=Ht.speelplek,n=Jt(t,e-2);[-2,2].forEach(i=>{s.z(ci([[i,0,-.9],[i,3.2,0],[i,0,.9]],.11,10,6),ni,t,n,e-2.4)}),s.z(Dt(.1,.1,4.1,7),mn,t,n+2.95,e-2.4,{rz:te/2}),[-.9,.9].forEach(i=>{[-.25,.25].forEach(r=>s.z(Dt(.025,.025,2.1,4),Zn,t+i+r,n+1.85,e-2.4,{lijn:.5})),s.z(ut(.7,.1,.36,.03),Ci,t+i,n+.82,e-2.4)})},draak(s,t){let[e,n]=Ht.draak;[[-3.4,0,-2.4,2],[3.2,0,-2.6,2.3],[0,.6,-4.4,3],[-4.4,-.2,.6,1.2],[4.5,-.2,.4,1.4]].forEach(r=>{let a=e+r[0],o=n+r[2];s.z(Te(Pt(r[3],2),.32,.7,r[0]),Zn,a,Jt(a,o)+r[1]+r[3]*.4,o,{onder:"#3a3048",v:.06,s:[1,1.25,1]})});let i=Jt(e,n);for(let r=0;r<22;r++){let a=r/22*Be;s.z(ci([[-.6,0,0],[0,.12,.06],[.6,-.02,0]],.11,5,5),r%2?Bn:An,e+Nt(a)*1.9,i+.2+r%3*.13,n-.4+tt(a)*1.5,{ry:-a+te/2+.3,v:.06})}Rp(s,e-2.9,Jt(e-2.9,n+1.4),n+1.4,1.1,"#ff7a3a"),Rp(s,e+3.1,Jt(e+3.1,n+1.3),n+1.3,1,"#ffb02e"),t.push([e-1.9,i+3.3,n-3.9]),t.push([e+2,i+3.6,n-3.9])},legowoord(s){let[t,e]=Ht.legowoord,n=Jt(t,e-1.4),i=e-1.5;s.z(ut(3,.22,1.5,.05),An,t,n+1,i,{v:.05}),[[-1.3,-.5],[1.3,-.5],[-1.3,.5],[1.3,.5]].forEach(r=>s.z(ut(.2,1,.2,.03),Ge,t+r[0],n+.5,i+r[1])),["#e8483a","#2f7be8","#f4b62c"].forEach((r,a)=>{s.z(ut(.72,.72,.6,.09),r,t-.85+a*.85,n+1.5,i,{ry:.06*(a-1)}),s.z(ut(.52,.52,.66,.05),"#fffaf0",t-.85+a*.85,n+1.5,i,{ry:.06*(a-1),lijn:0}),s.z(ut(.3,.12,.3,.03),r,t-.85+a*.85,n+1.92,i)}),[-1.5,1.5].forEach(r=>s.z(Dt(.08,.09,3.1,6),Ge,t+r,n+1.55,i-.8)),s.z(ut(3.7,.14,2,.04),Pc,t,n+3.1,i-.3,{rx:.22,v:.05})},verfletters(s){let[t,e]=Ht.verfletters,n=Jt(t,e-1.4),i=e-1.5;[[-.8,.14],[.8,-.14]].forEach(r=>s.z(ut(.16,3,.16,.03),Ge,t+r[0],n+1.45,i+.1,{rz:-r[1]})),s.z(ut(.16,2.9,.16,.03),Ge,t,n+1.4,i-.6,{rx:.25}),s.z(ut(2.1,1.9,.16,.05),An,t,n+1.95,i+.2,{rx:-.1}),s.z(ut(1.85,1.65,.2,.03),"#fffaf0",t,n+1.95,i+.22,{rx:-.1,lijn:.4}),s.z(ci([[.42,.5,0],[-.3,.55,0],[-.42,.2,0],[.3,-.1,0],[.36,-.42,0],[-.4,-.5,0]],.12,26,7),"#e83a8a",t,n+1.98,i+.36,{rx:-.1,lijn:.5}),["#e8483a","#2f7be8","#f4b62c","#2f9a48"].forEach((r,a)=>{let o=t-1.6+a*1.05;s.z(Dt(.24,.2,.42,9),Ii,o,Jt(o,i+1)+.2,i+1),s.z(Dt(.2,.2,.06,9),r,o,Jt(o,i+1)+.42,i+1,{gloei:.3,lijn:0})})},brievenbus(s){let[t,e]=Ht.brievenbus,n=t+.5,i=e-1,r=Jt(n,i);s.z(Dt(.16,.2,1.7,7),Bn,n,r+.8,i),s.z(ut(1.25,.95,.9,.16),ni,n,r+1.95,i),s.z(ut(1.35,.18,1,.06),"#a81d1d",n,r+2.42,i),s.z(ut(.74,.12,.1,.03),"#3a0f14",n,r+2.1,i+.44,{lijn:0}),s.z(ut(.5,.34,.05,.02),"#fff6de",n,r+1.78,i+.46),s.z(ut(.1,.66,.07,.02),mn,n+.7,r+2.35,i),s.z(Te(Pt(.34,2),.01),"#8a6a4a",n-.1,r+2.9,i,{s:[1,1.25,.95],onder:"#5a4230"}),[-1,1].forEach(a=>{s.z(Pt(.14,1),"#fff6de",n-.1+a*.14,r+3.05,i+.24,{lijn:.6}),s.z(Pt(.07,1),"#1a0f22",n-.1+a*.13,r+3.05,i+.35,{lijn:0}),s.z(Ve(.07,.2,4),"#5a4230",n-.1+a*.22,r+3.32,i)}),s.z(Ve(.06,.14,4),mn,n-.1,r+2.94,i+.36,{rx:2.4})},omdebeurt(s){let[t,e]=Ht.omdebeurt,n=t-.8,i=e-.8,r=Jt(n,i);s.z(Dt(1.2,1.05,.22,10),An,n,r+.95,i,{v:.05}),s.z(Te(Dt(.45,.62,.9,8),.04),Bn,n,r+.45,i),s.z(ut(.9,.05,.9,.02),"#f3e6c4",n,r+1.08,i,{ry:.4,lijn:.5});for(let a=0;a<9;a++)a%2&&s.z(ut(.28,.06,.28,.01),"#3a2a4a",n+(a%3-1)*.28*Nt(.4)+((a/3|0)-1)*.28*tt(.4),r+1.09,i-(a%3-1)*.28*tt(.4)+((a/3|0)-1)*.28*Nt(.4),{ry:.4,lijn:0});[[-1.9,.1],[1.8,.3]].forEach((a,o)=>s.z(Te(Dt(.5,.6,.62,9),.03),o?Ci:ni,n+a[0],r+.3,i+a[1],{onder:Ge}))},gekkezinnen(s,t){let[e,n]=Ht.gekkezinnen,i=n-2.4,r=Jt(e,i);s.z(ut(5,.6,2.6,.06),An,e,r+.25,i,{v:.05}),[-2.3,2.3].forEach(a=>{s.z(ut(.34,3.8,.34,.05),Ge,e+a,r+2.2,i-.6),s.z(ut(.9,3.1,.34,.12),ni,e+a*.8,r+2.1,i-.4,{wieg:.4,v:.05})}),s.z(ut(5.4,.9,.5,.12),ni,e,r+4,i-.5,{v:.04});for(let a=0;a<5;a++)s.z(Pt(.15,1),mn,e-2+a,r+3.5,i-.2);_f(s,e,r+4.5,i-.2,1,"#7a46c8"),[[-.9,"#f4b62c",1],[.9,"#2f9ae8",-1]].forEach(a=>{s.z(Te(Pt(.6,2),.01),a[1],e+a[0],r+1.75,i-.2,{s:[.85,1.05,.5]}),[-.2,.2].forEach(o=>s.z(ut(.16,.2,.1,.03),"#1a0f22",e+a[0]+o,r+1.95,i+.09,{lijn:0})),s.z(cn(.22,.05,12,5,te),"#1a0f22",e+a[0],r+(a[2]>0?1.65:1.4),i+.1,{rz:a[2]>0?te:0,lijn:0})}),t.push([e-2.6,r+1.1,i+1.2]),t.push([e+2.6,r+1.1,i+1.2])},voorleesboek(s){let[t,e]=Ht.voorleesboek,n=e-1.7,i=Jt(t,n);s.z(Te(Dt(.7,.95,1,9),.06),Bn,t,i+.5,n),[-1,1].forEach(r=>{s.z(ut(1.5,.16,1.9,.05),"#7a2a8a",t+r*.74,i+1.32,n,{rz:r*.22,rx:.35}),s.z(ut(1.36,.16,1.72,.05),"#fff6de",t+r*.74,i+1.44,n,{rz:r*.22,rx:.35,lijn:.5});for(let a=0;a<4;a++)s.z(ut(.9,.03,.08,.01),"#8a7a9a",t+r*.74,i+1.72-a*.14,n-.55+a*.36,{rz:r*.22,rx:.35,lijn:0})})},dorp(s,t,e){e.dorp=[];let[n,i]=Ht.dorp,r=[ni,Ci,Pc,"#e8862a","#7a46c8","#18a0b8",mn];for(let o=0;o<7;o++){let l=-.35+o/6*3.85,c=8+o%2*1.2,h=n+Nt(l)*c,u=i+tt(l)*c*.72+1.5;if(he(h,u)>44)continue;let f=Jt(h,u),p=Math.atan2(n-h,i+1-u),d=new Je(h,f,u,p);d.d=s.d;let x=(...m)=>d.z(...m);x(Te(Dt(1.3,1.5,2,10),.04),"#c98a4a",0,.9,0,{v:.05,onder:Bn});for(let m=0;m<7;m++){let g=m/7*Be+.45;x(Dt(.16,.18,2.1,6),Ge,Nt(g)*1.38,.95,tt(g)*1.38)}x(Te(Ve(2.25,2.1,10),.05),r[o],0,2.9,0,{v:.06}),x(Dt(2.1,2.3,.2,10),Ge,0,1.95,0),x(Pt(.2,1),mn,0,4,0),x(ut(.82,1.35,.24,.08),Ge,0,.72,1.42),x(ut(.62,1.18,.28,.06),r[(o+3)%7],0,.68,1.44,{lijn:.5}),uo(d,.95,1.15,1.12,.7,.7),e.dorp.push({x:h,y:f,z:u,ry:p,i:o})}let a=Jt(n,i);for(let o=0;o<9;o++)Yg(s,n+Nt(o*.7)*.95,Jt(n,i)+.1,i+1.6+tt(o*.7)*.95,.42);for(let o=0;o<3;o++)s.z(Dt(.12,.14,1.3,6),Ge,n+Nt(o*1.05)*.2,a+.25,i+1.6,{rz:te/2-.25,ry:o*1.05});t.push([n,a+.75,i+1.6,1.9])}};function Zg(s,t,e){gf(77);let n=t.S.blad,i=(f,p)=>{let d=De((f+Yn/2)/Yn*7|0,0,6),x=De((p+Yn/2)/Yn*7|0,0,6),m=d+","+x;return s[m]||(s[m]=new Je)},r=Object.values(Ht),a=[],o=(f,p,d)=>Zr(f,p)>d&&Cs(f,p)>d+.6&&Jt(f,p)>-.1&&!r.some(x=>he(f-x[0],p-x[1])<d+4.2)&&he(f-5,p-33)>11+d&&he(f-Ht.fort[0],p-Ht.fort[1])>8.5&&he(f-21,p+22)>8&&he(f+19,p+27.5)>7,l=(f,p)=>Math.abs(Jt(f+.8,p)-Jt(f-.8,p))+Math.abs(Jt(f,p+.8)-Jt(f,p-.8))>1.1,c=(f,p,d,x,m)=>{f.z(Dt(.16*m,.26*m,1.3*m,6),Ge,p,d+.5*m,x);for(let g=0;g<3;g++)f.z(Ve((1.5-g*.38)*m,1.75*m,8),g%2?"#2c7a4a":"#246a44",p,d+(1.7+g*1.02)*m,x,{ry:g*.5+p,v:.05,wieg:.35,wiegTop:1}),t.S.sneeuw&&f.z(Ve((1.1-g*.3)*m,.85*m,8),"#f4fafc",p,d+(2.2+g*1.02)*m,x,{ry:g*.5+p,lijn:0,wieg:.35})},h=(f,p,d,x,m,g)=>{f.z(Te(Dt(.24*m,.46*m,2.3*m,8),.04),Bn,p,d+1*m,x,{onder:Ge}),[[0,3.1,0,1.45],[-.95,2.55,.25,.95],[.95,2.7,.1,1.05],[.1,2.6,.85,.85]].forEach((v,S)=>f.z(Te(Pt(v[3]*m,e?1:2),.12*m,1,g+S),n[(g+S)%3],p+v[0]*m,d+v[1]*m,x+v[2]*m,{onder:"#235a34",wieg:.45,wiegTop:1,zacht:1})),t.S.sneeuw&&f.z(Te(Pt(1.05*m,1),.1),"#f4fafc",p,d+3.95*m,x,{s:[1,.45,1],lijn:.5,wieg:.45})},u=0;for(let f=0;f<2600&&u<(e?95:165);f++){let p=(Mt()-.5)*98,d=(Mt()-.5)*98;if(he(p,d)>46||!o(p,d,1.7)||l(p,d)||a.some(S=>he(S[0]-p,S[1]-d)<2.5))continue;let x=d<-6+ho(p*.1,3)*14,m=.85+Mt()*.6,g=i(p,d),v=Jt(p,d)-.1;x?c(g,p,v,d,m*1.05):h(g,p,v,d,m,u),a.push([p,d,.55*m]),u++}for(let f=0,p=0;f<900&&p<(e?60:120);f++){let d=(Mt()-.5)*94,x=(Mt()-.5)*94;he(d,x)>46||!o(d,x,.7)||(Yg(i(d,x),d,Jt(d,x)+.05,x,.45+Mt()*.9),p++)}for(let f=0,p=0;f<5e3&&p<(e?260:900);f++){let d=(Mt()-.5)*92,x=(Mt()-.5)*92;if(he(d,x)>45||Zr(d,x)<1.25||Cs(d,x)<.8||l(d,x))continue;let m=i(d,x),g=Jt(d,x),v=Mt()*9|0;if(p++,v<6)for(let S=0;S<3;S++)m.z(Ve(.07,.5+Mt()*.25,3),S?t.S.gras:t.S.gras2,d+(S-1)*.11,g+.2,x+S%2*.08,{rz:(1-S)*.35,wieg:1,wiegTop:1,lijn:.55});else v<8&&!t.S.sneeuw?(m.z(Dt(.03,.03,.42,4),"#3f8f30",d,g+.2,x,{wieg:1,wiegTop:1,lijn:0}),m.z(Pt(.14,0),["#ff5a8a","#ffd23f","#ffffff","#8a6cff","#ff8a2e"][Mt()*5|0],d,g+.46,x,{wieg:1,s:[1,.7,1],lijn:.7})):Mt()<.25&&(m.z(Dt(.1,.14,.32,6),"#fff0dc",d,g+.14,x),m.z(Pt(.3,1),Mt()<.5?"#e0392f":"#a04ce0",d,g+.32,x,{s:[1,.7,1]}))}return a}function Pp(s,t,e,n){let i=new en,r={wortel:i};for(let a in s){let o=s[a],l=new en;if(l.position.set(o[1],o[2],o[3]),(r[o[0]]||i).add(l),r[a]=l,o[4]){let c=new Je;o[4](c);let h=c.klaar(),u=new Re(h,t);u.castShadow=n,l.add(u),l.add(new Re(h,e))}}return r}var QS="#f6c79a",tb="#ffc82e",eb="#e39a14";function fo(s,t,e,n={}){let i=n.pak||"#2258d6",r=n.pakd||"#163a9a",a=n.goud||"#ffc233",o=n.cape||"#d92a2a",l=n.haar||tb,c=n.haard||eb,h=n.huid||QS,u=n.gewoon,f=v=>{v.z(hs(.085,.2),i,0,-.15,0),v.z(ut(.25,.17,.25,.05),u?i:a,0,-.01,0)},p=v=>{v.z(hs(.075,.16),i,0,-.12,0),v.z(ut(.2,.17,.2,.04,1.15),u?h:o,0,-.2,0),v.z(Pt(.1,1),h,0,-.34,0)},d=v=>{v.z(hs(.11,.2),i,0,-.16,0)},x=v=>{v.z(ut(.22,.3,.22,.05,1.12),u?r:o,0,-.13,0),v.z(ut(.23,.14,.38,.05),u?"#5a3420":"#a81d1d",0,-.31,.06),u||v.z(ut(.16,.1,.06,.02),a,0,-.02,.12)},g=Pp({heup:[0,0,.86,0,v=>{v.z(ut(.42,.24,.3,.07),r,0,0,0),v.z(ut(.48,.1,.35,.03),a,0,.1,0),v.z(ut(.15,.14,.06,.02),"#fff0b0",0,.1,.18,{gloei:.5})}],romp:["heup",0,.14,0,v=>{v.z(ut(.5,.46,.34,.1,1.18),i,0,.24,0),u?v.z(ut(.3,.09,.36,.03,1),a,0,.2,0):(v.z(ut(.36,.3,.08,.05,1.1),r,0,.28,.17),v.z(_i([[-.1,.02],[0,-.11],[.1,.02],[.1,.11],[0,.06],[-.1,.11]],.03,.012),a,0,.27,.225,{gloei:.35})),v.z(Dt(.1,.11,.1,8),h,0,.5,0)}],hoofd:["romp",0,.54,0,v=>{v.z(Te(Pt(.31,2),0),h,0,.28,0,{s:[1,1.02,.95]}),[-1,1].forEach(M=>{v.z(Pt(.07,1),h,M*.3,.26,0),v.z(Pt(.062,1),"#ffffff",M*.115,.3,.262,{s:[1,1.25,.5],lijn:.5}),v.z(Pt(.038,1),"#2b6bd0",M*.11,.295,.29,{s:[1,1.2,.5],lijn:0}),v.z(Pt(.021,1),"#1a0f22",M*.108,.295,.306,{lijn:0}),v.z(ut(.13,.035,.04,.01),c,M*.125,.405,.275,{rz:M*.22,lijn:0})}),v.z(Pt(.035,1),"#eda877",0,.22,.3,{lijn:0}),v.z(cn(.075,.02,12,5,te),"#8c2f2a",0,.158,.272,{lijn:0,rz:te}),u||v.z(cn(.318,.028,20,5),o,0,.43,-.005,{rx:te/2+.12});let S=n.kapsel||0;if(S===0)[[0,.52,.16,.2,.5,-.5,0],[-.15,.5,.12,.17,.44,-.45,.5],[.16,.5,.12,.17,.42,-.5,-.45],[-.25,.42,-.02,.16,.4,-.1,.95],[.26,.42,-.02,.16,.4,-.1,-.95],[0,.55,-.06,.22,.46,.2,.1],[-.13,.45,-.2,.18,.4,1,.4],[.14,.45,-.2,.18,.4,1,-.4],[0,.32,-.26,.2,.36,1.5,0]].forEach((M,R)=>v.z(Ve(M[3],M[4],6),R%3===1?c:l,M[0],M[1]+.05,M[2],{rx:M[5],rz:M[6],lijn:.8})),v.z(Pt(.3,1),l,0,.38,-.06,{s:[1.04,.8,1]});else if(S===1)v.z(Pt(.325,1),l,0,.37,-.045,{s:[1.03,.88,1]}),v.z(ut(.5,.12,.2,.05),l,0,.47,.2,{rx:.3});else if(S===2)for(let M=0;M<13;M++){let R=M*2.4,A=1-M/13;v.z(Pt(.13,1),M%2?l:c,Nt(R)*.27*(1.1-A*.7),.36+A*.22,tt(R)*.25*(1.1-A*.7)-.04,{lijn:.7})}else v.z(Pt(.32,1),l,0,.37,-.05,{s:[1.04,.85,1.02]}),v.z(ut(.56,.1,.16,.04),n.muts||o,0,.44,.2),v.z(Pt(.335,1),n.muts||o,0,.46,-.04,{s:[1,.72,1]})}],armL:["romp",-.34,.42,0,f],handL:["armL",0,-.29,0,p],armR:["romp",.34,.42,0,f],handR:["armR",0,-.29,0,p],beenL:["heup",-.13,-.08,0,d],voetL:["beenL",0,-.33,0,x],beenR:["heup",.13,-.08,0,d],voetR:["beenR",0,-.33,0,x]},s,t,e);if(g.fase=0,g.sn=0,!u){let S=new _n(.62,1.02,4,7).rotateY(te),M=new Ft(o),R=new Ft("#a01a20"),A=[],_=[],T=[];for(let z=0;z<S.attributes.position.count;z++){let X=S.attributes.position.getY(z);(X<-.4?new Ft(a):X>.2?M:R.clone().lerp(M,.6)).toArray(A,z*3),_.push(0,0,1),T.push(0,0,-1)}S.setAttribute("color",new ne(A,3)),S.setAttribute("ex",new ne(_,3)),S.setAttribute("sn",new ne(T,3));let P=s.clone();P.onBeforeCompile=s.onBeforeCompile,P.customProgramCacheKey=()=>"cape",P.side=Tn;let C=new Re(S,P);C.castShadow=e,C.frustumCulled=!1,C.position.set(0,.44,-.19),g.romp.add(C),g.cape={g:S,n:7,v:0,w:0,t:0},[-1,1].forEach(z=>{let X=new Je;X.z(Pt(.07,1),a,z*.2,.44,-.1),g.romp.add(new Re(X.klaar(),s))})}return g}function jr(s,t,e,n,i){s.sn=Pe(s.sn,n,Math.min(1,t*10));let r=s.sn;s.fase+=t*(4+9.5*r)*(r>.04?1:0);let a=s.fase,o=tt(a),l=Nt(a),c=Ip(r),h=tt(e*2.1)*(1-c);if(s.heup.position.y=.86+Math.abs(o)*.07*c-.03*c+h*.008,s.heup.rotation.y=o*.18*c,s.romp.rotation.set(.24*c+h*.015,-o*.3*c,0),s.hoofd.rotation.set(-.16*c+h*.02,o*.1*c,0),s.beenL.rotation.x=-o*1.05*c,s.beenR.rotation.x=o*1.05*c,s.voetL.rotation.x=De(.25+l*.95,0,1.5)*c,s.voetR.rotation.x=De(.25-l*.95,0,1.5)*c,s.armL.rotation.set(o*1.1*c,0,-.16-.1*c+h*.03),s.armR.rotation.set(-o*1.1*c,0,.16+.1*c-h*.03),s.handL.rotation.x=-.35-.95*c,s.handR.rotation.x=-.35-.95*c,i==="spring"&&(s.beenL.rotation.x=-.9,s.voetL.rotation.x=1.2,s.beenR.rotation.x=.35,s.voetR.rotation.x=.5,s.armL.rotation.set(-.4,0,-1.9),s.armR.rotation.set(-.4,0,1.9),s.handL.rotation.x=s.handR.rotation.x=-.2),i==="juich"){let u=Math.abs(tt(e*7));s.heup.position.y=.86+u*.28,s.armL.rotation.set(0,0,-2.7+.2*tt(e*14)),s.armR.rotation.set(0,0,2.7-.2*tt(e*14)),s.handL.rotation.x=s.handR.rotation.x=0,s.beenL.rotation.x=-.3*u,s.beenR.rotation.x=.2*u,s.voetL.rotation.x=.6*u,s.voetR.rotation.x=.5*u,s.hoofd.rotation.x=-.2}if(i==="zwaai"?(s.armR.rotation.set(0,0,2.5),s.handR.rotation.set(0,0,.5*tt(e*9)),s.hoofd.rotation.z=.08*tt(e*3)):s.handR.rotation.z=0,s.cape){let u=s.cape,f=u.g.attributes.position,p=.2+r*1.15+(i==="spring"?.5:0);u.w=Pe(u.w,p,Math.min(1,t*5));for(let d=0;d<f.count;d++){let x=Math.floor(d/5),m=d%5,g=x/u.n,v=-(m/4-.5)*(.44+.34*g),S=tt(e*(3+6*r)-g*4+m*.5)*.07*g*(1+r);f.setXYZ(d,v,-g*1.02*Nt(u.w*g*.9),-g*tt(u.w*(.55+.45*g))*1.02-S-.04+.07*Math.pow(Math.abs(m/4-.5)*2,2))}f.needsUpdate=!0,u.g.computeVertexNormals()}}var Ip=s=>(s=De(s,0,1),s*s*(3-2*s));function Jg(s,t,e){let n="#f7f4f0",i="#dcd5dc",r=o=>{o.z(hs(.065,.13),n,0,-.1,0),o.z(Pt(.085,1),n,0,-.2,.03)},a=Pp({lijf:[0,0,.42,0,o=>{o.z(Te(hs(.2,.34),.01),n,0,0,0,{rx:te/2,onder:i}),o.z(cn(.17,.035,14,5),"#d92a2a",0,.13,.27,{rx:.5}),o.z(Pt(.055,1),"#ffc233",0,0,.36,{gloei:.4})}],kop:["lijf",0,.25,.32,o=>{o.z(Pt(.235,2),n,0,.04,0,{s:[1.06,.92,.95]}),[-1,1].forEach(l=>{o.z(Ve(.1,.2,4),n,l*.15,.26,-.02,{rz:-l*.22,ry:te/4}),o.z(Ve(.055,.13,4),"#f2a0b4",l*.15,.25,.03,{rz:-l*.22,ry:te/4,lijn:0}),o.z(Pt(.05,1),"#38b6ff",l*.095,.07,.195,{s:[1,1.3,.5],lijn:.5,gloei:.35}),o.z(Pt(.022,1),"#1a0f22",l*.095,.07,.218,{s:[.7,1.7,.5],lijn:0})}),o.z(Pt(.07,1),n,0,-.03,.2,{s:[1.3,.8,.8],lijn:0}),o.z(Pt(.026,1),"#e88098",0,0,.255,{lijn:0})}],s1:["lijf",0,.06,-.34,o=>o.z(hs(.07,.16),n,0,.1,0)],s2:["s1",0,.22,0,o=>o.z(hs(.075,.16),n,0,.09,0)],s3:["s2",0,.2,0,o=>o.z(Te(Pt(.1,1),.01),i,0,.06,0,{s:[1,1.5,1]})],p1:["lijf",-.11,-.12,.2,r],p2:["lijf",.11,-.12,.2,r],p3:["lijf",-.11,-.12,-.2,r],p4:["lijf",.11,-.12,-.2,r]},s,t,e);return a.fase=0,a.sn=0,a}function jg(s,t,e,n){s.sn=Pe(s.sn,n,Math.min(1,t*9));let i=s.sn;s.fase+=t*15*i;let r=tt(s.fase);s.lijf.position.y=.42+Math.abs(r)*.07*i,s.lijf.rotation.x=r*.1*i,s.p1.rotation.x=s.p4.rotation.x=r*.9*i,s.p2.rotation.x=s.p3.rotation.x=-r*.9*i,s.s1.rotation.set(-.7-.3*i,0,.35*tt(e*2)),s.s2.rotation.set(.35,0,.4*tt(e*2-.8)),s.s3.rotation.set(.4,0,.5*tt(e*2-1.6)),s.kop.rotation.set(-.1*i,.25*tt(e*.7)*(1-i),.1*tt(e*1.1)*(1-i))}function Kg(s,t,e){let n="#2fb58a",i="#1c7f74",r="#ffe09a",a="#ff7a2e",o=h=>{h.z(ut(.2,.26,.22,.06),n,0,-.1,0),h.z(ut(.26,.12,.34,.05),n,0,-.24,.05),[-1,0,1].forEach(u=>h.z(Ve(.035,.09,5),"#fff4d8",u*.08,-.27,.24,{rx:te/2,lijn:.6}))},l=h=>u=>{u.z(_i([[0,0],[h*.55,.42],[h*.92,.28],[h*.74,.06],[h*.6,-.1],[h*.42,-.02],[h*.24,-.16]],.035,.012),a,0,0,0),u.z(nb([[0,0],[h*.56,.44],[h*.94,.3]]),i,0,0,0)},c=Pp({lijf:[0,0,.56,0,h=>{h.z(Te(Pt(.42,2),.015),n,0,0,0,{s:[.95,1,1.15],onder:i}),h.z(Pt(.35,2),r,0,-.06,.15,{s:[.8,.95,1],lijn:.4}),[-.26,-.02,.2].forEach((u,f)=>h.z(Ve(.08,.2,4),a,0,.41-Math.abs(u)*.25,u,{rx:-u*.9-.3}))}],nek:["lijf",0,.3,.28,h=>h.z(Dt(.15,.22,.26,9),n,0,.08,.02,{rx:.35})],kop:["nek",0,.26,.12,h=>{h.z(Te(Pt(.31,2),.01),n,0,.1,0,{s:[1.05,.95,1]}),h.z(ut(.36,.22,.32,.09),n,0,0,.27),h.z(ut(.3,.05,.05,.02),"#8c2f2a",0,-.07,.42,{lijn:0}),[-1,1].forEach(u=>{h.z(Pt(.095,1),"#fff6d8",u*.17,.2,.2,{s:[1,1.25,.6],lijn:.7}),h.z(Pt(.05,1),"#1a0f22",u*.165,.2,.258,{s:[.7,1.5,.5],lijn:0}),h.z(Pt(.02,1),"#ffffff",u*.15,.24,.285,{lijn:0}),h.z(ut(.16,.045,.06,.02),i,u*.175,.32,.2,{rz:u*.25}),h.z(Ve(.07,.3,6),r,u*.18,.42,-.1,{rx:-.5,rz:-u*.25}),h.z(Pt(.022,1),"#123f3a",u*.08,.07,.435,{lijn:0}),h.z(Ve(.03,.07,5),"#ffffff",u*.1,-.1,.4,{rx:te,lijn:.5})})}],vlL:["lijf",-.3,.22,-.08,l(-1)],vlR:["lijf",.3,.22,-.08,l(1)],st1:["lijf",0,-.12,-.42,h=>h.z(Dt(.1,.2,.42,8),n,0,0,-.18,{rx:-te/2})],st2:["st1",0,0,-.38,h=>{h.z(Dt(.05,.1,.36,7),n,0,0,-.15,{rx:-te/2}),h.z(_i([[0,.2],[.15,0],[0,-.14],[-.15,0]],.05,.015),a,0,0,-.4,{rx:-te/2,gloei:.2})}],p1:["lijf",-.24,-.24,.2,o],p2:["lijf",.24,-.24,.2,o],p3:["lijf",-.24,-.24,-.22,o],p4:["lijf",.24,-.24,-.22,o]},s,t,e);return c.fase=0,c}var nb=s=>{let t=new Vi(s.map(e=>new I(e[0],e[1],0)));return new ws(t,8,.035,5,!1)};function $g(s,t,e,n){let i=tt(t*2),r=s.lijf,a=s.wortel;r.rotation.set(0,0,0),r.position.set(0,.56+i*.012,0),s.nek.rotation.set(0,.2*tt(t*.8),0),s.kop.rotation.set(.05*i,0,.07*tt(t*1.3)),s.vlL.rotation.set(0,-.3,.1+.07*i),s.vlR.rotation.set(0,.3,-.1-.07*i),s.st1.rotation.set(.15,.35*i,0),s.st2.rotation.set(.2,.4*tt(t*2-.8),0),["p1","p2","p3","p4"].forEach(l=>s[l].rotation.set(0,0,0));let o=(l,c)=>{s.vlL.rotation.z=l*tt(t*c)-.1,s.vlR.rotation.z=-l*tt(t*c)+.1};if(e==="zit"){let l=Math.min(1,n*4);r.rotation.x=-.5*l,r.position.y=.56-.1*l,s.p3.rotation.x=s.p4.rotation.x=.5*l,s.nek.rotation.x=.4*l}if(e==="rol"&&(r.rotation.z=Ip(n)*te*2,r.position.y=.56+tt(n*te)*.35,s.vlL.rotation.z=1.2,s.vlR.rotation.z=-1.2),e==="spring"){let l=n*3%1;r.position.y=.56+tt(l*te)*.95,o(.7,22),["p1","p2","p3","p4"].forEach(c=>s[c].rotation.x=tt(l*te)*.7)}if(e==="slaap"&&(r.position.y=.36,s.nek.rotation.x=.9,s.kop.rotation.set(.3,.3,.2),s.vlL.rotation.set(0,-1,-.6),s.vlR.rotation.set(0,1,.6)),e==="vuur"&&(s.nek.rotation.x=-.35+.5*Ip(n*3),s.kop.rotation.x=-.15,o(.3,8)),e==="dans"&&(r.rotation.y=tt(t*7)*.5,r.rotation.z=tt(t*7)*.18,r.position.y=.56+Math.abs(tt(t*7))*.14,o(.5,14)),e==="vlieg"&&(r.position.y=.56+tt(Math.min(1,n)*te)*2.6,o(.9,20),r.rotation.x=-.2),e==="eet"&&(s.nek.rotation.x=.75,s.kop.rotation.x=.25+.2*tt(t*14)),e==="loop"){let l=tt(t*10);s.p1.rotation.x=s.p4.rotation.x=l*.7,s.p2.rotation.x=s.p3.rotation.x=-l*.7,r.position.y=.56+Math.abs(l)*.06}}function Qg(s,t){let e=!!t.oud,n=!e;gf(11);let i=e?s.getContext("webgl",{antialias:!1,alpha:!1,powerPreference:"high-performance"}):void 0,r=new Rc({canvas:s,context:i,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!t.foto});r.toneMapping=gi,r.shadowMap.enabled=n,r.shadowMap.type=$s,r.shadowMap.autoUpdate=!0;let a=new Bi,o=new ln(46,1,.3,260);je.mist.value.set(xf[t.seizoen].mist);let l=new Wi("#cfe4ff","#6a5a8a",e?1.9:1.45);a.add(l);let c=new Xi("#ffe7bd",2.7);a.add(c,c.target);let h=new I(-.5,.78,.42).normalize();n&&(c.castShadow=!0,c.shadow.mapSize.set(2048,2048),Object.assign(c.shadow.camera,{left:-17,right:17,top:19,bottom:-15,near:1,far:75}),c.shadow.bias=-6e-4,c.shadow.normalBias=.07,c.shadow.radius=2,c.shadow.intensity=.82);let u=Wg(a,{seizoen:t.seizoen,oud:e,U:je});Xg(a,u.S,je,e);let f=Rs(),p=Yr(),d=Rs({stil:1}),x=Yr({stil:1,lijn:.0036}),m=(D,it,At,Ct)=>{if(!D)return null;let Qt=new en,Ot=new Re(D,it||f);Ot.castShadow=Ot.receiveShadow=n,Qt.add(Ot);let ee=new Re(D,At||p);return Qt.add(ee),(Ct||a).add(Qt),Qt},g=[],v={},S={waterval:"meer",toren:"klimbos"};for(let D in Cp){let it=new Je,At=[];Cp[D](it,At,u);let Ct=m(it.klaar()),Qt=S[D]||D,Ot=Ht[D]||Ht[Qt];v[D]={id:D,g:Ct,x:Ot[0],z:Ot[1],u:0,aan:0},At.forEach(ee=>g.push({p:ee,plek:v[D],f:Mt()*6}))}let M={},R=Zg(M,u,e);for(let D in M){let it=M[D].klaar();it&&m(it).children.forEach(Ct=>{Ct.updateMatrix(),Ct.matrixAutoUpdate=!1})}let A=R.slice(),_=(D,it,At)=>A.push([D,it,At]);_(Ht.fort[0],Ht.fort[1],3.1),_(-5.1,-2.9,1.7),_(5.2,-3.5,1.7),_(-27.4,-6.2,3.4),_(-24.2,-7.6,1.6),_(Ht.woordslang[0],Ht.woordslang[1]-1.5,1.7),_(Ht.klimboom[0],Ht.klimboom[1]-2.2,1),[[16,-22.5],[21.5,-25],[25.5,-20]].forEach(D=>_(D[0],D[1],1.6)),_(Ht.tover[0],Ht.tover[1],1.3),_(Ht.wacht[0]-.3,Ht.wacht[1]-.9,1.5),_(Ht.wacht[0]+1.55,Ht.wacht[1]-.45,.8),_(Ht.wacht[0]+1.75,Ht.wacht[1]+1.35,.4);for(let D=0;D<8;D++){let it=D/8*Be+.39;Math.abs(it-1.57)>=.3&&_(Ht.tover[0]+Nt(it)*4.9,Ht.tover[1]+tt(it)*4.9,.75)}_(Ht.labyrint[0],Ht.labyrint[1]-5,4.4),[-1.7,1.7].forEach(D=>_(Ht.labyrint[0]+D,Ht.labyrint[1]-.9,.9)),_(Ht.trampoline[0]-.6,Ht.trampoline[1]-2.4,2.3),_(Ht.draak[0],Ht.draak[1]-3.6,3.4),_(Ht.legowoord[0],Ht.legowoord[1]-1.5,1.6),_(Ht.verfletters[0],Ht.verfletters[1]-1.5,1.2),_(Ht.brievenbus[0]+.5,Ht.brievenbus[1]-1,.8),_(Ht.omdebeurt[0]-.8,Ht.omdebeurt[1]-.8,1.3),_(Ht.gekkezinnen[0],Ht.gekkezinnen[1]-2.6,2.5),_(Ht.voorleesboek[0],Ht.voorleesboek[1]-1.7,1.5),_(Ht.speelplek[0],Ht.speelplek[1]-2.4,1.6),_(Ht.dorp[0],Ht.dorp[1]+1.6,1.2),u.dorp.forEach(D=>_(D.x,D.z,1.75)),[-4,-1,2,4].forEach(D=>_(Ht.bultenbaan[0]+D,Ht.bultenbaan[1]-3.6,1.1)),[-2.4,0,2.4].forEach(D=>_(Ht.baan[0]+D,Ht.baan[1]-3,1.1));{let D=new vn({transparent:!0,side:Tn,uniforms:{uT:je.tijd,uMist:je.mist,uMv:je.mistv},vertexShader:"varying vec2 vU; varying float vD; void main() { vU = uv; vec4 m = modelViewMatrix * vec4(position, 1.); vD = length(m.xyz); gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 vU; varying float vD; uniform float uT; uniform vec3 uMist; uniform vec2 uMv; float h(vec2 p) { return fract(sin(dot(p, vec2(12.9, 78.2))) * 43758.5); } float r(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); } void main() { float n = r(vec2(vU.x * 9., vU.y * 3. + uT * 2.6)), k = smoothstep(0., .08, vU.x) * smoothstep(1., .92, vU.x); vec3 c = mix(vec3(.2, .68, .92), vec3(.5, .88, 1.), step(.45, n)); c = mix(c, vec3(1.), step(.64, n + (1. - vU.y) * .22)); float md = smoothstep(uMv.x, uMv.y, vD); gl_FragColor = vec4(mix(c, uMist, md * md * .9), step(.3, k + n * .3));
#include <colorspace_fragment>
 }`}),it=new _n(3.2,7,8,12),At=it.attributes.position;for(let Qt=0;Qt<At.count;Qt++){let Ot=.5-At.getY(Qt)/7;At.setZ(Qt,1.3*Math.pow(Ot,.6)+.2*(1-Math.pow(Math.abs(At.getX(Qt))/1.6,2)))}let Ct=new Re(it,D);Ct.position.set(33,2.2,-8.9),a.add(Ct)}let T=g.length,P=new Or,C=new _n(1,1.5);P.index=C.index,P.attributes.position=C.attributes.position,P.attributes.uv=C.attributes.uv;let z=new Float32Array(T*4),X=new Float32Array(T);g.forEach((D,it)=>{z.set([D.p[0],D.p[1],D.p[2],(D.p[3]||1)*.85],it*4)}),P.setAttribute("ip",new pi(z,4));let V=new pi(X,1);V.setUsage(rf),P.setAttribute("ia",V),P.instanceCount=T;let $=new vn({transparent:!0,depthWrite:!1,uniforms:{uT:je.tijd},vertexShader:"attribute vec4 ip; attribute float ia; varying vec2 vU; varying float vF, vA; void main() { vU = uv; vA = ia; vF = ip.x * 7. + ip.z * 3.; vec4 m = modelViewMatrix * vec4(ip.xyz + vec3(0., .12 * ip.w, 0.), 1.); m.xy += position.xy * ip.w * (.25 + .75 * ia) * vec2(1.5, 1.3); gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 vU; varying float vF, vA; uniform float uT; void main() { vec2 p = (vU - vec2(.5, .3)) * vec2(2., 1.55); float t = uT * 6. + vF; p.x += sin(p.y * 5. - t) * .16 * max(p.y, 0.); float d = length(vec2(p.x * (1. + max(p.y, 0.) * 1.5), p.y * (p.y > 0. ? .8 : 1.7))); float g = (1. - smoothstep(.2, 1., length((vU - vec2(.5, .36)) * 2.))) * .34; vec3 c = vec3(1., .33, .05); float a = step(d, .5); c = mix(c, vec3(1., .68, .12), step(d, .36)); c = mix(c, vec3(1., .96, .68), step(d, .2)); if (a < .5) { c = vec3(1., .55, .15); a = g; } gl_FragColor = vec4(c, a * vA);
#include <colorspace_fragment>
 }`}),at=new Re(P,$);at.frustumCulled=!1,at.renderOrder=6,a.add(at);let dt=e?90:220,nt=new be,_t=new Float32Array(dt*3),pt=new Float32Array(dt*4),St=new Float32Array(dt),Bt=[];nt.setAttribute("position",new Ce(_t,3)),nt.setAttribute("kl",new Ce(pt,4)),nt.setAttribute("gr",new Ce(St,1));for(let D=0;D<dt;D++)Bt.push({l:0});let se=new vn({transparent:!0,depthWrite:!1,uniforms:{uS:{value:800}},vertexShader:"attribute vec4 kl; attribute float gr; uniform float uS; varying vec4 vK; void main() { vK = kl; vec4 m = modelViewMatrix * vec4(position, 1.); gl_PointSize = gr * uS / -m.z; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec4 vK; void main() { vec2 p = gl_PointCoord - .5; float d = length(p); if (d > .5) discard; gl_FragColor = vec4(vK.rgb * (d > .36 ? .8 : 1.), vK.a);
#include <colorspace_fragment>
 }`}),ve=new ki(nt,se);ve.frustumCulled=!1,ve.renderOrder=7,a.add(ve);let U=0,Gt=new Ft,re=(D,it,At,Ct,Qt,Ot,ee,me,ye,ot)=>{for(let vt=0;vt<Qt;vt++){let Wt=Bt[U=(U+1)%dt],Me=Mt()*Be;Gt.set(Array.isArray(Ct)?Ct[Mt()*Ct.length|0]:Ct),Object.assign(Wt,{l:ye*(.7+Mt()*.6),m:ye,x:D,y:it,z:At,vx:Nt(Me)*Ot*Mt(),vz:tt(Me)*Ot*Mt(),vy:ee*(.5+Mt()),zw:ot??4,g:me*(.6+Mt()*.8),r:Gt.r,gg:Gt.g,b:Gt.b})}},le=fo(d,x,n),kt=Jg(d,x,n),ce=Kg(d,x,n);a.add(le.wortel,kt.wortel,ce.wortel),le.wortel.scale.setScalar(.98),kt.wortel.scale.setScalar(.95),ce.wortel.scale.setScalar(1.35);let st={x:Ht.plein[0]-.7,z:10.4,y:0,ri:te,v:0,vy:0,lucht:0,doe:null,doeT:0},$t={x:1.2,z:13,ri:te,v:0},Zt={x:Ht.draak[0],z:Ht.draak[1]-.2,ri:0,doe:"sta",t:0,duur:1,volg:0,er:0};ce.wortel.visible=!1;let Fe=new Je;Fe.z(Te(Pt(.62,2),.01),"#fff0cf",0,.75,0,{s:[1,1.28,1],onder:"#e8b87a"}),[[.3,1,.45],[-.35,.7,.42],[.1,.45,.55],[-.1,1.3,.3],[.5,.6,.1]].forEach(D=>Fe.z(Pt(.12,1),"#ff7a2e",D[0],D[1],D[2],{lijn:0,s:[1,1,.5]}));let yt=m(Fe.klaar(),d,x);yt.position.set(Zt.x,Jt(Zt.x,Zt.z)+.15,Zt.z);let Xt=[];(t.vrienden||[]).forEach((D,it)=>{let At=u.dorp[it];if(!At)return;let Ct=["#e07020","#2f9a58","#8a46c8","#d83a5a","#1f8ab8","#c8a020","#4a5ad0"],Qt=fo(d,x,!1,{gewoon:1,pak:Ct[it%7],pakd:"#3a3a5a",goud:"#f0e0c0",haar:["#5a3420","#2a1a16","#c98a3a","#3a241a","#e0b050","#a8502a","#1a1214"][it%7],haard:["#3f2415","#1a0f0c","#9a6420","#24140e","#b8862f","#7a341a","#0c080a"][it%7],huid:["#f6c79a","#c98a5a","#f2b98a","#a8683e","#f8d2aa","#f0bd8e","#d9a070"][it%7],kapsel:[1,2,3,1,3,2,1][it%7],muts:Ct[(it+3)%7]}),Ot=At.x+tt(At.ry)*2.5+Nt(At.ry)*.9,ee=At.z+Nt(At.ry)*2.5-tt(At.ry)*.9;Qt.wortel.position.set(Ot,Jt(Ot,ee),ee),Qt.wortel.scale.setScalar(.95),Qt.wortel.rotation.y=At.ry,a.add(Qt.wortel),Xt.push({b:Qt,x:Ot,z:ee,x0:Ot,z0:ee,ry:At.ry,i:it,naam:D}),_(Ot,ee,.5);let me=J(D,2.1,.62,"#8a5228","#fff6de");me.position.set(At.x+tt(At.ry)*2.25,At.y+1.98,At.z+Nt(At.ry)*2.25),me.rotation.y=At.ry,a.add(me)});let zt=fo(d,x,n,{gewoon:1,pak:"#5fd0be",pakd:"#9a6030",goud:"#f0c060",haar:"#ffd56a",haard:"#e0a53a",huid:"#f8cfa6",kapsel:1});zt.wortel.scale.setScalar(.66),zt.wortel.visible=!1,a.add(zt.wortel);let O={x:0,z:0,ri:0,v:0,aan:0,doe:null,t:0},b=null,N=1,F=1;function q(D,it,At,Ct,Qt,Ot){let ee=document.createElement("canvas"),me=128;ee.width=Math.round(it*me),ee.height=Math.round(At*me);let ye=ee.getContext("2d");ye.fillStyle=Ot,ye.fillRect(0,0,ee.width,ee.height);let ot=Math.round(.07*me);ye.fillStyle=Ct,ye.fillRect(ot,ot,ee.width-2*ot,ee.height-2*ot),ye.fillStyle=Qt;let vt=ee.height*.74;ye.textAlign="center",ye.textBaseline="middle";do ye.font="700 "+vt+"px Andika, sans-serif",vt-=2;while(ye.measureText(D).width>ee.width-3.4*ot&&vt>10);ye.fillText(D,ee.width/2,ee.height*.5);let Wt=new oi(ee);return Wt.colorSpace=on,e?(Wt.generateMipmaps=!1,Wt.minFilter=Xe):Wt.anisotropy=4,Wt}function et(D){let it=D.length,At=Math.ceil(it/4),Ct=e?96:128,Qt=Math.round(2.7*Ct),Ot=Math.round(.58*Ct),ee=document.createElement("canvas");ee.width=Qt*4,ee.height=Ot*At;let me=ee.getContext("2d"),ye=[],ot=[],vt=[],Wt=new Je;me.textAlign="center",me.textBaseline="middle",D.forEach((ze,E)=>{let k=E%4*Qt,lt=Math.floor(E/4)*Ot,K=Math.round(ze.br*Ct),j=Math.round(.06*Ct);me.fillStyle=ze.rand,me.fillRect(k,lt,K,Ot),me.fillStyle="#fff6de",me.fillRect(k+j,lt+j,K-2*j,Ot-2*j),me.fillStyle="#2a1838";let wt=Ot*.78;do me.font="700 "+wt+"px Andika, sans-serif",wt-=2;while(me.measureText(ze.t).width>K-4*j&&wt>10);me.fillText(ze.t,k+K/2,lt+Ot*.5);let qt=tt(ze.ry),Ut=Nt(ze.ry),Kt=ze.y+1.32;Wt.z(ut(ze.br+.1,.68,.12,.04),ze.rand,ze.x,Kt,ze.z,{ry:ze.ry}),Wt.z(Dt(.06,.08,1.3,6),"#6a4226",ze.x-qt*.1,ze.y+.6,ze.z-Ut*.1),Wt.z(Te(Pt(.2,1),.05),"#8f889c",ze.x,ze.y+.03,ze.z,{s:[1.2,.6,1.1]}),[1,-1].forEach(fe=>{let ge=ye.length/3;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(Ue=>{let de=Ue[0]*ze.br/2*fe;ye.push(ze.x+Ut*de+qt*.078*fe,Kt+Ue[1]*.29,ze.z-qt*de+Ut*.078*fe),ot.push((k+(Ue[0]+1)/2*K)/ee.width,1-(lt+(1-Ue[1])/2*Ot)/ee.height)}),vt.push(ge,ge+1,ge+2,ge,ge+2,ge+3)})});let Me=new oi(ee);Me.colorSpace=on,e?(Me.generateMipmaps=!1,Me.minFilter=Xe):Me.anisotropy=4;let Se=new be;Se.setAttribute("position",new ne(ye,3)),Se.setAttribute("uv",new ne(ot,2)),Se.setIndex(vt);let Ye=new en;return m(Wt.klaar(),f,p,Ye),Ye.add(new Re(Se,new bn({map:Me,fog:!1}))),a.add(Ye),Ye}function J(D,it,At,Ct,Qt){let Ot=new en,ee=new Je;ee.z(ut(it+.1,At+.1,.12,.04),Ct,0,0,0),m(ee.klaar(),d,x,Ot);let me=new Re(new _n(it,At),new bn({map:q(D,it,At,Qt,"#2a1838",Ct),fog:!1}));return me.position.z=.075,Ot.add(me),Ot}let L=new en;a.add(L);let Et=[],ct=(()=>{let D=new Je;return D.z(Ve(.34,.62,6),mn,0,0,0,{rx:te,gloei:.6}),D.z(cn(.52,.07,22,6),"#fff6de",0,.1,0,{rx:te/2,gloei:.8}),m(D.klaar(),d,x)})();ct.visible=!1;let mt=[],Y=null,W=null,Q=null,H=0,w=0,y=null,G=0,Z=0,rt=null,xt=0,It=!0,gt=null,ft=new I(st.x,3,st.z),Vt={x:0,y:0},ue=(D,it,At)=>{let Ct=Jt(D,it);return Ct-At<.62&&Ct>-.38&&he(D,it)<48};function B(D,it,At,Ct){let Qt=D.x+it,Ot=D.z+At;for(let ot of A){let vt=Qt-ot[0],Wt=Ot-ot[1],Me=he(vt,Wt),Se=ot[2]+Ct;Me<Se&&Me>.001&&(Qt=ot[0]+vt/Me*Se,Ot=ot[1]+Wt/Me*Se)}let ee=Jt(D.x,D.z),me=(ot,vt)=>ot>Ht.zwemmen[0]-.6&&ot<Ht.zwemmen[0]+6.6&&Math.abs(vt-Ht.zwemmen[1])<1,ye=(ot,vt)=>me(ot,vt)||ue(ot,vt,me(D.x,D.z)?.4:ee);return ye(Qt,Ot)?(D.x=Qt,D.z=Ot,!0):ye(Qt,D.z)?(D.x=Qt,!0):ye(D.x,Ot)?(D.z=Ot,!0):!1}let ht=(D,it)=>D>Ht.zwemmen[0]-.5&&D<Ht.zwemmen[0]+6.8&&Math.abs(it-Ht.zwemmen[1])<1.05?Math.max(.36,Jt(D,it)):Jt(D,it),Tt=(D,it,At)=>{let Ct=(it-D)%Be;return Ct>te&&(Ct-=Be),Ct<-te&&(Ct+=Be),D+Ct*At},bt=124,jt=.8,Yt=D=>(D-bt/2)*jt,we=D=>De(Math.round(D/jt+bt/2),0,bt-1),Lt=new Float32Array(bt*bt*4).fill(NaN),Le=new Int8Array(bt*bt),pe=new Float32Array(bt*bt),ie=(D,it)=>{let At=it*bt*2+D,Ct=Lt[At];return Ct!==Ct&&(Ct=Lt[At]=ht((D/2-bt/2)*jt,(it/2-bt/2)*jt)),Ct},Oe=(D,it)=>{if(D<0||it<0||D>=bt||it>=bt)return!1;let At=it*bt+D;if(!Le[At]){let Ct=Yt(D),Qt=Yt(it);Le[At]=he(Ct,Qt)<47&&ie(D*2,it*2)>-.3&&!A.some(Ot=>he(Ct-Ot[0],Qt-Ot[1])<Ot[2]+.42)?1:-1,pe[At]=1+De(Zr(Ct,Qt),0,4)*.22}return Le[At]>0},un=(D,it,At,Ct)=>{let Qt=ie(D*2,it*2),Ot=ie(D*2+At,it*2+Ct),ee=ie((D+At)*2,(it+Ct)*2);return Ot-Qt<.5&&ee-Ot<.5&&Ot>-.34},ii=(D,it,At,Ct)=>{let Qt=he(At-D,Ct-it),Ot=Math.ceil(Qt/.35),ee=ht(D,it);for(let me=1;me<=Ot;me++){let ye=Pe(D,At,me/Ot),ot=Pe(it,Ct,me/Ot),vt=ht(ye,ot);if(vt-ee>.3||vt<-.3||A.some(Wt=>he(ye-Wt[0],ot-Wt[1])<Wt[2]+.4))return!1;ee=vt}return!0},po=(D,it)=>{let At=we(D),Ct=we(it);for(let Qt=0;Qt<9;Qt++){let Ot=null,ee=1e9;for(let me=-Qt;me<=Qt;me++)for(let ye=-Qt;ye<=Qt;ye++)if(Math.max(Math.abs(me),Math.abs(ye))===Qt&&Oe(At+me,Ct+ye)){let ot=he(Yt(At+me)-D,Yt(Ct+ye)-it);ot<ee&&(ee=ot,Ot=[At+me,Ct+ye])}if(Ot)return Ot}return[At,Ct]};function us(D,it,At,Ct){let Qt=po(D,it),Ot=po(At,Ct),ee=Qt[1]*bt+Qt[0],me=Ot[1]*bt+Ot[0],ye=new Float32Array(bt*bt).fill(1e9),ot=new Int32Array(bt*bt).fill(-1),vt=new Uint8Array(bt*bt),Wt=[[0,ee]],Me=ee,Se=1e9;ye[ee]=0;let Ye=wt=>{let qt=Wt.push(wt)-1;for(;qt;){let Ut=qt-1>>1;if(Wt[Ut][0]<=wt[0])break;Wt[qt]=Wt[Ut],qt=Ut}Wt[qt]=wt},ze=()=>{let wt=Wt[0],qt=Wt.pop();if(Wt.length){let Ut=0;for(;;){let Kt=Ut*2+1;if(Kt>=Wt.length||(Kt+1<Wt.length&&Wt[Kt+1][0]<Wt[Kt][0]&&Kt++,Wt[Kt][0]>=qt[0]))break;Wt[Ut]=Wt[Kt],Ut=Kt}Wt[Ut]=qt}return wt};for(;Wt.length;){let wt=ze()[1];if(vt[wt])continue;vt[wt]=1;let qt=wt%bt,Ut=(wt-qt)/bt,Kt=he(qt-Ot[0],Ut-Ot[1]);if(Kt<Se&&(Se=Kt,Me=wt),wt===me)break;for(let fe=-1;fe<2;fe++)for(let ge=-1;ge<2;ge++){if(!fe&&!ge||!Oe(qt+fe,Ut+ge)||fe&&ge&&!(Oe(qt+fe,Ut)&&Oe(qt,Ut+ge))||!un(qt,Ut,fe,ge))continue;let Ue=(Ut+ge)*bt+qt+fe,de=ye[wt]+(fe&&ge?1.414:1)*pe[Ue];de<ye[Ue]-1e-4&&(ye[Ue]=de,ot[Ue]=wt,Ye([de+he(qt+fe-Ot[0],Ut+ge-Ot[1]),Ue]))}}let E=[];for(let wt=Me;wt>=0&&wt!==ee;wt=ot[wt]){let qt=wt%bt;E.unshift([Yt(qt),Yt((wt-qt)/bt)])}Me===me&&E.push([At,Ct]);let k=[],lt=D,K=it,j=0;for(;j<E.length;){let wt=j;for(let qt=Math.min(E.length-1,j+7);qt>j;qt--)if(ii(lt,K,E[qt][0],E[qt][1])){wt=qt;break}k.push(E[wt]),lt=E[wt][0],K=E[wt][1],j=wt+1}return k.length?k:[[At,Ct]]}let vi=null,Ne={PLEK:Ht,A:st,D:Zt,Nn:$t,Ki:O,plekken:v,vrienden:Xt,dingen:Et,H:Jt,meerAf:Cs,T:Es,sc:a,cam:o,ren:r,S:u,maat(D,it,At){r.setPixelRatio(At),r.setSize(D,it,!1),o.aspect=D/it,o.fov=D<it?52:40,o.updateProjectionMatrix(),se.uniforms.uS.value=it*At*.9,Ne.smal=D<it},stuur(D,it){Vt.x=D,Vt.y=it,he(D,it)>.15&&(W=null,Q=null)},mag(D){It=D,D||(Vt.x=Vt.y=0)},ga(D,it){W=he(D-st.x,it-st.z)<5&&ii(st.x,st.z,D,it)?[[D,it]]:us(st.x,st.z,D,it),st.opnieuw=0,Q=[D,it],re(D,Jt(D,it)+.1,it,"#fff6c0",7,1.6,1.2,.1,.5)},staStil(){W=null},zoek:us,gaNaar(D){let it=Ht[D];it&&Ne.ga(it[0],it[1])},teleport(D,it,At){st.x=D,st.z=it,st.ri=At??st.ri,st.y=ht(D,it),$t.x=D+1.3,$t.z=it+.8,w=st.ri+te,W=null,ft.set(D,st.y+1.5,it)},wijs(D){if(Y=D,mt.length=0,D){let it=typeof D=="string"?Ht[D]:D;Ne.spoorR=null,Ne.doel=it}else Ne.doel=null},spring(){st.lucht||(st.vy=7.2,st.lucht=1)},doe(D,it){st.doe=D,st.doeT=it||1.5},draak(D,it){Zt.doe=D,Zt.t=0,Zt.duur=it||1.6},draakEr(D,it){Zt.er=D?1:0,Zt.volg=it?1:0,ce.wortel.visible=!!D,yt.visible=!D},stof:re,schud(D){xt=D},film(D){rt=D},nacht(D){je.nacht.value=D?1:0,je.mist.value.set(D?"#39407e":xf[t.seizoen].mist),c.intensity=D?1.1:2.7,c.color.set(D?"#b4bcff":"#ffe7bd"),l.intensity=(e?1.9:1.45)*(D?.7:1)},raak(D,it){let At=new Ks;At.setFromCamera(new Rt(D,it),o);let Ct=At.ray,Qt=new I;for(let Ot=1;Ot<70;Ot+=.25)if(Qt.copy(Ct.origin).addScaledVector(Ct.direction,Ot),Qt.y<Math.max(Jt(Qt.x,Qt.z),-.4))return[Qt.x,Qt.z];return null},plekBij(D,it,At){let Ct=null,Qt=At||3.6;for(let Ot in Ht){if(Ot==="plein"||Ot==="toren"||Ot==="meer"||Ot==="dorp")continue;let ee=he(Ht[Ot][0]-D,Ht[Ot][1]-it)-(Ot==="fort"?1.4:0);ee<Qt&&(Qt=ee,Ct=Ot)}return Ct},scherm(D,it,At){let Ct=new I(D,it,At).project(o);return Ct.z>1?null:[Ct.x,Ct.y]},afst(D){let it=Ht[D];return he(it[0]-st.x,it[1]-st.z)},yaw:()=>w,kijk(D){y=D,G=1.6},maakDing(D,it,At,Ct,Qt){let Ot=new Je;D(Ot);let ee=m(Ot.klaar(),f,p,L);ee.position.set(it,At,Ct),ee.scale.setScalar(.001);let me={g:ee,s:Qt||1,t:0,x:it,y:At,z:Ct};return Et.push(me),me},wegDing(D){L.remove(D.g);let it=Et.indexOf(D);it>=0&&Et.splice(it,1),D.g.traverse(At=>{At.geometry&&At.geometry.dispose()}),D.tex&&D.tex.dispose()},letterbord:J,borden:et,Bak:Je,vorm:{bol:Pt,blok:ut,keg:Ve,cil:Dt,ring:cn,klei:Te,plat:_i,buis:ci,caps:hs},plaatDing(D,it,At,Ct,Qt){let Ot=document.createElement("canvas"),ee=e?128:256;Ot.width=Ot.height=ee;let me=D.naturalWidth||D.width,ye=D.naturalHeight||D.height,ot=Math.min(ee/me,ee/ye)*.98;Ot.getContext("2d").drawImage(D,(ee-me*ot)/2,(ee-ye*ot)/2,me*ot,ye*ot);let vt=new oi(Ot);vt.colorSpace=on,e&&(vt.generateMipmaps=!1,vt.minFilter=Xe);let Wt=new en,Me=new Re(new _n(1.9,1.9),new bn({map:vt,alphaTest:.5,side:Tn,fog:!1}));Me.position.y=.95,n&&(Me.castShadow=!0),Wt.add(Me),L.add(Wt),Wt.position.set(it,At,Ct),Wt.scale.setScalar(.001);let Se={g:Wt,s:Qt||1,t:0,x:it,y:At,z:Ct,plaat:1,tex:vt};return Se.stap=(Ye,ze,E)=>{Wt.rotation.y=Math.atan2(o.position.x-Wt.position.x,o.position.z-Wt.position.z),Me.rotation.z=.05*tt(E*1.7+it)},Et.push(Se),Se},hoek(D,it,At){let Ct=(At==null?[]:[At]).concat([.9,-.9,.4,-.4,1.5,-1.5,0,2.2,-2.2].map(ee=>Math.atan2(D[0]-Ht.tover[0],D[1]-Ht.tover[1])+ee)),Qt=Ct[0],Ot=-9;for(let ee of Ct){let me=9;for(let ye=.3;ye<=1.01;ye+=.1){let ot=D[0]+tt(ee)*it*ye,vt=D[1]+Nt(ee)*it*ye;for(let Wt of A)me=Math.min(me,he(ot-Wt[0],vt-Wt[1])-Wt[2]);Jt(ot,vt)>Jt(D[0],D[1])+2&&(me=-1)}me=Math.min(me,2.4)+(ee===Ct[0]?.3:0),me>Ot+.15&&(Ot=me,Qt=ee)}return Qt},U:je,weer(D){Ne.neer=D},edel(D){if(Ne.edelN===D)return;Ne.edelN=D,vi&&(a.remove(vi),vi.traverse(Ct=>{Ct.geometry&&Ct.geometry.dispose()}));let it=new Je,At=["#ffb84a","#6ac4ff","#4fdc96","#ff6a3e","#c07aff","#ffdc3e"];for(let Ct=0;Ct<6;Ct++){let Qt=-te/2+(Ct-2.5)*.5,Ot=Nt(Qt)*3.1,ee=-tt(Qt)*2.1,me=Ct<D,ye=me?At[Ct]:"#5c6478",ot=me?.85:0;it.z(Ve(.42,.6,6),ye,Ot,ee+.3,0,{gloei:ot}),it.z(Ve(.42,.8,6),ye,Ot,ee-.4,0,{rx:te,gloei:ot*.7})}vi=m(it.klaar(),f,p,a),Ne.edelY=Jt(Ht.slang[0],Ht.slang[1])+4.6,vi.position.set(Ht.slang[0]-4.4,Ne.edelY,Ht.slang[1]-4.2)},kiam(D){D&&!O.aan&&(O.x=st.x-1.6,O.z=st.z+1.2),O.aan=D?1:0,zt.wortel.visible=!!D},kiamDoe(D,it){O.doe=D,O.t=it||1.4},hoed(D,it){if(b&&(le.hoofd.remove(b),b=null),D){let At=new Je;D(At),b=m(At.klaar(),d,x,le.hoofd),b.position.y=.56,b.scale.setScalar(it||1)}},groot(D){F=D},route:us,ruimte(D,it){if(!ue(D,it,Jt(D,it))||Jt(D,it)<-.1||Cs(D,it)<.6)return-1;let At=9;for(let Ct of A)At=Math.min(At,he(D-Ct[0],it-Ct[1])-Ct[2]*1.25-.3);return Math.abs(Jt(D,it)-Jt(5,31))>1.8?Math.min(At,.2):At},plat(D,it,At){return Ne.ruimte(D,it)>At},vrij(D,it,At){let Ct=Jt(D,it);return ue(D,it,Ct)&&Ct>-.1&&Cs(D,it)>.6&&Math.abs(Ct-st.y)<1.6&&A.every(Qt=>he(D-Qt[0],it-Qt[1])>Qt[2]+(At||.6))},loop(D,it,At,Ct){D.naar=[it,At],D.sn=Ct||5.6},loopWeg(D){D.naar=[D.x0,D.z0],D.sn=5},arena(){return Ne._ar||(Ne._ar=window.LS.Drie.maakArena(r,e))},wacht(){return Ne._wa||(Ne._wa=window.LS.Drie.maakWacht(r,e))},stap(D){H+=D,je.tijd.value=H,vi&&(vi.position.y=Ne.edelY+tt(H*1.3)*.14,vi.rotation.y=Math.atan2(o.position.x-vi.position.x,o.position.z-vi.position.z)*.8+tt(H*.6)*.1);let it=0,At=0,Ct=0;if(st.doeT>0?st.doeT-=D:st.doe&&(st.doe=null),It&&!rt){let ot=he(Vt.x,Vt.y);if(ot>.12){let vt=Math.atan2(Vt.x,Vt.y)+w;it=tt(vt),At=Nt(vt),Ct=De((ot-.12)/.6,.25,1)}else if(W){let vt=W[0],Wt=vt[0]-st.x,Me=vt[1]-st.z,Se=he(Wt,Me);Se<(W.length>1?.8:.28)?(W.shift(),W.length||(W=null,Ne.opAan&&Ne.opAan())):(it=Wt/Se,At=Me/Se,Ct=W.length>1||Se>1.6?1:.6)}}if(st.v=Pe(st.v,Ct,Math.min(1,D*(Ct>st.v?9:13))),Ct){let ot=Math.atan2(it,At);st.ri=Tt(st.ri,ot,Math.min(1,D*13));let vt=6.6*st.v*D,Wt=st.x,Me=st.z;B(st,it*vt,At*vt,.38),he(st.x-Wt,st.z-Me)<vt*.15?(st.vast=(st.vast||0)+D,st.vast>.45&&(st.vast=0,W&&Q&&!st.opnieuw?(st.opnieuw=1,W=us(st.x,st.z,Q[0],Q[1])):W=null)):st.vast=0}let Qt=ht(st.x,st.z);st.lucht?(st.vy-=21*D,st.y+=st.vy*D,st.y<=Qt&&st.vy<0&&(st.y=Qt,st.lucht=0,re(st.x,Qt+.1,st.z,"#e8d0a0",6,2,.8,.16,.4),Ne.opLand&&Ne.opLand())):st.y=Pe(st.y,Qt,Math.min(1,D*16)),le.wortel.position.set(st.x,st.y,st.z),le.wortel.rotation.y=st.ri,jr(le,D,H,st.v,st.lucht?"spring":st.doe);let Ot=Math.floor(le.fase/te);Ot!==le.st&&st.v>.5&&!st.lucht&&(le.st=Ot,re(st.x,st.y+.06,st.z,u.S.sneeuw?"#ffffff":"#dcc08a",2,.8,.7,.12,.38),Ne.opStap&&Ne.opStap());{let ot,vt,Wt=Ne.doel;if(Wt&&he(Wt[0]-st.x,Wt[1]-st.z)>4.5){(!Ne.spoorR||he(st.x-Ne.spoorR.x,st.z-Ne.spoorR.z)>2.5)&&(Ne.spoorR={x:st.x,z:st.z,r:us(st.x,st.z,Wt[0],Wt[1])});let E=Ne.spoorR.r,k=4.2,lt=st.x,K=st.z;ot=Wt[0],vt=Wt[1];for(let j of E){let wt=he(j[0]-lt,j[1]-K);if(wt>=k){ot=Pe(lt,j[0],k/wt),vt=Pe(K,j[1],k/wt);break}k-=wt,lt=j[0],K=j[1]}}else ot=st.x-tt(st.ri)*1.3+Nt(st.ri)*1.1,vt=st.z-Nt(st.ri)*1.3-tt(st.ri)*1.1;let Me=ot-$t.x,Se=vt-$t.z,Ye=he(Me,Se);Ye>22&&($t.x=ot,$t.z=vt);let ze=Ye>.5?De(Ye/2.2,.3,1.35):0;if($t.v=Pe($t.v,ze,Math.min(1,D*7)),ze){$t.ri=Tt($t.ri,Math.atan2(Me,Se),Math.min(1,D*10));let E=Math.min(7.4*$t.v*D,Ye);$t.x+=Me/Ye*E,$t.z+=Se/Ye*E}else Wt&&($t.ri=Tt($t.ri,Math.atan2(st.x-$t.x,st.z-$t.z),Math.min(1,D*5)));kt.wortel.position.set($t.x,ht($t.x,$t.z),$t.z),kt.wortel.rotation.y=$t.ri,jg(kt,D,H,De($t.v,0,1)),Wt&&$t.v>.4&&Mt()<D*16&&re($t.x,ht($t.x,$t.z)+.5,$t.z,["#ffe27a","#fff6c0","#ffc233"],1,.3,.6,.11,.9,.6)}if(Zt.er){if(Zt.t+=D,Zt.t>Zt.duur&&Zt.doe!=="sta"&&(Zt.doe="sta",Zt.t=0),Zt.volg&&Zt.doe==="sta"||Zt.doe==="loop"){let ot=st.x-tt(st.ri)*2.2-Nt(st.ri)*1.5,vt=st.z-Nt(st.ri)*2.2+tt(st.ri)*1.5,Wt=ot-Zt.x,Me=vt-Zt.z,Se=he(Wt,Me);if(Se>1){Zt.ri=Tt(Zt.ri,Math.atan2(Wt,Me),D*7);let Ye=Math.min(Se,De(Se,2,7)*D*1);Zt.x+=Wt/Se*Ye,Zt.z+=Me/Se*Ye,Se>26&&(Zt.x=ot,Zt.z=vt),Zt.doe="loop"}else Zt.doe="sta"}ce.wortel.position.set(Zt.x,ht(Zt.x,Zt.z),Zt.z),ce.wortel.rotation.y=Zt.ri,$g(ce,H,Zt.doe,De(Zt.t/Zt.duur,0,1)),Zt.doe==="vuur"&&Zt.t>.35&&Mt()<D*60&&re(Zt.x+tt(Zt.ri)*1.5,Jt(Zt.x,Zt.z)+1.35,Zt.z+Nt(Zt.ri)*1.5,["#ff5a1a","#ffb02e","#fff0a0"],3,1.2,.8,.3,.5,-1)}else yt.rotation.z=Math.abs(tt(H*1.1))>.97?.12*tt(H*40):0;if(F!==N&&(N=Math.abs(N-F)<.01?F:Pe(N,F,Math.min(1,D*4)),le.wortel.scale.setScalar(.98*N)),O.aan){O.t>0?O.t-=D:O.doe=null;let ot=st.x-tt(st.ri)*1.5-Nt(st.ri)*1.3,vt=st.z-Nt(st.ri)*1.5+tt(st.ri)*1.3,Wt=ot-O.x,Me=vt-O.z,Se=he(Wt,Me);Se>20&&(O.x=ot,O.z=vt);let Ye=Se>.7?De(Se/2.4,.35,1.3):0;if(O.v=Pe(O.v,Ye,Math.min(1,D*7)),Ye){O.ri=Tt(O.ri,Math.atan2(Wt,Me),Math.min(1,D*9));let ze=Math.min(6.9*O.v*D,Se);O.x+=Wt/Se*ze,O.z+=Me/Se*ze}zt.wortel.position.set(O.x,ht(O.x,O.z),O.z),zt.wortel.rotation.y=O.ri,jr(zt,D*1.25,H+2,De(O.v,0,1),O.doe)}Xt.forEach(ot=>{if(ot.naar){let Wt=ot.naar[0]-ot.x,Me=ot.naar[1]-ot.z,Se=he(Wt,Me);if(Se>.25){let Ye=Math.min(Se,ot.sn*D);ot.x+=Wt/Se*Ye,ot.z+=Me/Se*Ye,ot.b.wortel.visible=!0,ot.b.wortel.position.set(ot.x,ht(ot.x,ot.z),ot.z),ot.b.wortel.rotation.y=Tt(ot.b.wortel.rotation.y,Math.atan2(Wt,Me),Math.min(1,D*10)),jr(ot.b,D,H+ot.i,1,null);return}ot.b.wortel.position.set(ot.x,ht(ot.x,ot.z),ot.z),ot.naar[0]===ot.x0&&ot.naar[1]===ot.z0&&(ot.naar=null)}let vt=he(ot.x-st.x,ot.z-st.z);if(vt>40){ot.b.wortel.visible=!1;return}ot.b.wortel.visible=!0,ot.b.wortel.rotation.y=Tt(ot.b.wortel.rotation.y,vt<9?Math.atan2(st.x-ot.x,st.z-ot.z):ot.ry,Math.min(1,D*4)),jr(ot.b,D,H+ot.i,0,ot.juich>H?"juich":vt<9&&vt>3.4?"zwaai":null)});for(let ot in v){let vt=v[ot],Wt=he(vt.x-st.x,vt.z-st.z);Wt<(ot==="fort"?99:17)&&!vt.aan&&(vt.aan=1,Ne.opOntdek&&ot!=="fort"&&Ne.opOntdek(ot)),Wt>34&&(vt.aan=0);let Se=ot==="fort"||ot==="dorp"||ot==="waterval"||ot==="toren"?1:vt.aan,Ye=vt.u;vt.u=Se?Math.min(1,vt.u+D*1.25):Math.max(0,vt.u-D*.6);let ze=vt.u,E=ze>=1?1:1+2.2*Math.pow(ze-1,3)+1.2*Math.pow(ze-1,2);if(vt.g&&Ye!==ze||vt.ver!==1){let lt=Pe(.34,1,E),K=Jt(vt.x,vt.z);if(vt.g.scale.set(1,lt,1),vt.g.position.y=K*(1-lt)-(1-E)*.8,vt.ver=1,ze>0&&ze<1&&Mt()<D*40){let j=Mt()*Be,wt=2+Mt()*2;re(vt.x+Nt(j)*wt,K+.2,vt.z+tt(j)*wt,"#d8c0a0",1,.8,1.4,.3,.7)}}}g.forEach((ot,vt)=>{X[vt]=ot.plek.u>.7?Math.min(1,(ot.plek.u-.7)/.3):0}),V.needsUpdate=!0;for(let ot=Et.length-1;ot>=0;ot--){let vt=Et[ot];vt.t+=D;let Wt=De(vt.t/.7,0,1),Me=1+2.7*Math.pow(Wt-1,3)+1.7*Math.pow(Wt-1,2);vt.g.scale.setScalar(Math.max(.001,Me*vt.s)),vt.stap&&vt.stap(vt,D,H)}if(Ne.doel&&!rt){let ot=Ne.doel;ct.visible=he(ot[0]-st.x,ot[1]-st.z)>2.2,ct.position.set(ot[0],Jt(ot[0],ot[1])+3.1+.22*tt(H*4),ot[1]),ct.rotation.y=H*1.6}else ct.visible=!1;if(Ne.neer&&Mt()<D*(e?25:60)){let ot=st.x+(Mt()-.5)*20,vt=st.z+(Mt()-.75)*20;re(ot,st.y+9,vt,Ne.neer==="sneeuw"?"#ffffff":Ne.neer==="blad"?["#e0802a","#c9502a","#e8b03a"]:Ne.neer==="bloesem"?["#ffb8d0","#ffe0ea"]:"#8fd0ff",1,.8,Ne.neer==="regen"?-11:-1.2,Ne.neer==="regen"?.07:.15,Ne.neer==="regen"?1:5,0)}for(let ot=0;ot<dt;ot++){let vt=Bt[ot];vt.l>0?(vt.l-=D,vt.vy-=vt.zw*D,vt.x+=vt.vx*D,vt.y+=vt.vy*D,vt.z+=vt.vz*D,_t[ot*3]=vt.x,_t[ot*3+1]=vt.y,_t[ot*3+2]=vt.z,pt[ot*4]=vt.r,pt[ot*4+1]=vt.gg,pt[ot*4+2]=vt.b,pt[ot*4+3]=De(vt.l/vt.m*2.2,0,1),St[ot]=vt.g):St[ot]=0}if(["position","kl","gr"].forEach(ot=>{nt.attributes[ot].needsUpdate=!0}),rt){rt.t=(rt.t||0)+D;let ot=rt,vt=ot.plek,Wt=ot.hoek==null?0:ot.hoek,Me=Ri(0,1,ot.t/(ot.in||.9)),Se=vt[0]+tt(Wt)*ot.af,Ye=vt[1]+Nt(Wt)*ot.af,ze=Math.max(Jt(vt[0],vt[1])+ot.hg,Jt(Se,Ye)+.9);ot.van||(ot.van=o.position.clone(),ot.vk=ft.clone()),o.position.lerpVectors(ot.van,new I(Se,ze,Ye),Me),ft.lerpVectors(ot.vk,new I(vt[0],Jt(vt[0],vt[1])+(ot.kh||1.2),vt[1]),Me),o.lookAt(ft)}else{if(y!=null){let E=(y-w)%Be;E>te&&(E-=Be),E<-te&&(E+=Be),w+=E*Math.min(1,D*5),G-=D,(G<0||Math.abs(E)<.02)&&(y=null)}else if(Ct>.2){let E=(st.ri+te-w)%Be;E>te&&(E-=Be),E<-te&&(E+=Be);let k=Math.abs(E)>2.35;w+=(k?0:De(E,-1.3,1.3))*D*(W?1.5:1.05)*st.v}let ot=Ne.smal?8.6:9.4,vt=Ne.smal?5:4.6;ft.x=Pe(ft.x,st.x,Math.min(1,D*9)),ft.z=Pe(ft.z,st.z,Math.min(1,D*9)),ft.y=Pe(ft.y,st.y+1.5,Math.min(1,D*5));let Wt=ot,Me,Se;for(let E=0;E<6&&(Me=ft.x+tt(w)*Wt,Se=ft.z+Nt(w)*Wt,!(Jt(Me,Se)+.8<ft.y+vt*Wt/ot&&!A.some(k=>k[2]>1.25&&k[3]!==0&&he(Me-k[0],Se-k[1])<k[2]+.25)));E++)Wt*=.84;let Ye=Math.max(ft.y+vt*Wt/ot-.2,Jt(Me,Se)+1),ze=Math.min(1,D*8);o.position.set(Pe(o.position.x,Me,ze),Pe(o.position.y,Ye,ze),Pe(o.position.z,Se,ze)),he(o.position.x-Me,o.position.z-Se)>20&&o.position.set(Me,Ye,Se),o.lookAt(ft.x-tt(w)*2.4,ft.y+(Ne.smal?.75:.3),ft.z-Nt(w)*2.4)}xt>.001&&(o.position.x+=(Mt()-.5)*xt,o.position.y+=(Mt()-.5)*xt,xt*=Math.pow(.02,D));let ee=ft.x-tt(w)*3,me=ft.z-Nt(w)*3,ye=34/2048*8;c.target.position.set(Math.round(ee/ye)*ye,st.y,Math.round(me/ye)*ye),c.position.copy(c.target.position).addScaledVector(h,38),c.target.updateMatrixWorld()},foto(D,it,At){let Ct=[le.wortel,kt.wortel,zt.wortel,ct,...Xt.map(ee=>ee.b.wortel)],Qt=Ct.map(ee=>ee.visible),Ot=o.fov;Ct.forEach(ee=>{ee.visible=!1}),o.fov=At,o.updateProjectionMatrix(),o.position.set(...D),o.lookAt(...it),o.updateMatrixWorld(),je.zicht.value.set(0,0,-.1),r.render(a,o),Ct.forEach((ee,me)=>{ee.visible=Qt[me]}),o.fov=Ot,o.updateProjectionMatrix()},tijd:()=>H,teken(){o.updateMatrixWorld(),je.zicht.value.set(st.x,st.y+1,st.z).applyMatrix4(o.matrixWorldInverse),rt&&je.zicht.value.set(0,0,-.5),r.render(a,o)},weg(){r.dispose()}};return Ne.teleport(st.x,st.z,te),Ne}var tx=[["#c9a86a","#b8935a","#7a5a3a","#8f7a5a","#6a5640","#ffe2b0","#ffb02e","#3a2a3a"],["#d6c79c","#c6b588","#5f8a5a","#5f8a6a","#3d6450","#fff6d8","#7cff9a","#16302e"],["#a9c4dc","#93b0cc","#4a6a9a","#6f93c0","#4a6a98","#e6f4ff","#6ad8ff","#16264a"],["#8a5a58","#744644","#3a1a24","#5a3038","#3a1c28","#ffd0a8","#ff6a2e","#2a0c16"],["#9a86c4","#8470b0","#4a3480","#6a52a4","#46327a","#f0e0ff","#c47aff","#1e1040"],["#e0bf5a","#cda645","#8a5a1e","#b8842e","#865a1c","#fff2c0","#ffe27a","#3a2410"]];function ex(s,t){let e=!t,n=Rs({stil:1}),i=Yr({stil:1,lijn:.0034}),r=new ln(36,1,.5,120),a=te/2,o=1.02,l,c,h,u=null,f={hx:4.3,hz:6},p=null,d=[],x=0;l=new Bi,h=new Wi("#ffffff","#5a4a7a",t?1.9:1.5),c=new Xi("#ffffff",2.4),c.position.set(-7,16,6),l.add(h,c,c.target),e&&(c.castShadow=!0,c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:1,far:40}),c.shadow.normalBias=.06,c.shadow.bias=-8e-4,c.shadow.radius=2,c.shadow.intensity=.8);let m=(b,N)=>{let F=new en,q=new Re(b,n);return q.castShadow=q.receiveShadow=e,F.add(q,new Re(b,i)),(N||l).add(F),F},g=b=>{b&&(b.parent&&b.parent.remove(b),b.traverse(N=>{N.geometry&&N.geometry.dispose(),N.material&&N.material.map&&(N.material.map.dispose(),N.material.dispose())}))},v=new Vs({map:S(),transparent:!0,depthWrite:!1});function S(){let b=document.createElement("canvas");b.width=b.height=128;let N=b.getContext("2d"),F=N.createRadialGradient(64,78,4,64,70,60);F.addColorStop(0,"rgba(255,190,80,.6)"),F.addColorStop(1,"rgba(255,120,30,0)"),N.fillStyle=F,N.fillRect(0,0,128,128),[["#ff5a14",1],["#ffae28",.7],["#fff3b0",.38]].forEach(et=>{N.fillStyle=et[0];let J=et[1];N.beginPath(),N.moveTo(64,84-66*J),N.bezierCurveTo(64+14*J,84-34*J,64+30*J,84-22*J,64+23*J,84),N.bezierCurveTo(64+18*J,84+19*J,64-18*J,84+19*J,64-23*J,84),N.bezierCurveTo(64-30*J,84-22*J,64-10*J,84-30*J,64,84-66*J),N.fill()});let q=new oi(b);return q.colorSpace=on,q}function M(b,N,F,q,et,J){let L=[];for(let H=0;H<9;H++){let w=-et+.5+H*(2*et-.6)/8;L.push([-q-.95,w],[q+.95,w])}for(let H=0;H<4;H++)L.push([-q+.55+H*(q-2.1)/2.2,-et-.95],[q-.55-H*(q-2.1)/2.2,-et-.95]);L.forEach((H,w)=>{if(Mt()<.3+F%2*.12)return;let y=H[0],G=H[1],Z=.8+Mt()*.5,rt=Mt()*360;if(N===0)w%3?(b.z(Dt(.26*Z,.17*Z,.5*Z,8),"#c8683a",y,1.62+.2,G,{v:.05,onder:"#8a3c22"}),b.z(cn(.21*Z,.055,10,5),"#f0c060",y,1.62+.46*Z,G,{rx:a})):(b.z(Te(Dt(.17*Z,.2*Z,.95*Z,7),.03),"#4f9a4a",y,1.62+.4*Z,G),[-1,1].forEach(xt=>{b.z(Dt(.09*Z,.1*Z,.4*Z,6),"#5aa852",y+xt*.28*Z,1.62+.5*Z,G)}),b.z(Pt(.1*Z,1),"#ff7ac0",y,1.62+.92*Z,G));else if(N===2){let xt=2+(Mt()*3|0);for(let It=0;It<xt;It++)b.z(Ve(.17*Z,(.55+Mt()*.7)*Z,5),["#dff4ff","#a8e0ff","#7cc4f4"][It%3],y+(Mt()-.5)*.5,1.62+.28*Z,G+(Mt()-.5)*.5,{gloei:It===1?.35:0,ry:rt});b.z(Te(Pt(.34*Z,1),.05),"#ffffff",y,1.62-.04,G,{s:[1.3,.45,1.2]})}else if(N===1)if(w%2){let xt=["#ff7a9a","#ffb24a","#e85ac8"][w%3];for(let It=0;It<4;It++)b.z(Dt(.055*Z,.09*Z,(.5+Mt()*.5)*Z,6),xt,y+(It-1.5)*.15*Z,1.62+.28*Z,G+(Mt()-.5)*.2,{rz:(It-1.5)*-14*te/180});b.z(Pt(.16*Z,1),xt,y,1.62+.08,G)}else for(let xt=0;xt<3;xt++)b.z(ut(.1,(.7+Mt()*.5)*Z,.05,.02),["#2f9a6a","#4fc080","#1f7a58"][xt],y+(xt-1)*.17,1.62+.36*Z,G,{rz:(Mt()-.5)*.5});else if(N===3)b.z(Ve(.3*Z,.95*Z,5),"#4a2430",y,1.62+.35*Z,G,{ry:rt,onder:"#2a1018"}),w%2&&b.z(Ve(.13*Z,.42*Z,5),"#ffb02e",y,1.62+.78*Z,G,{gloei:1,ry:rt}),b.z(Te(Pt(.24*Z,1),.07),"#6a3440",y+.26,1.62,G+.2);else if(N===4){let xt=["#c47aff","#7ae0ff","#ff8ae0"][w%3];for(let It=0;It<3;It++)b.z(Dt(.02,.15*Z,(.6+Mt()*.6)*Z,5),xt,y+(It-1)*.2,1.62+.32*Z,G+(Mt()-.5)*.25,{gloei:.55,rz:(It-1)*-.35,ry:rt})}else if(w%2)b.z(Dt(.3*Z,.14*Z,.42*Z,8),"#ffcf3a",y,1.62+.2,G,{onder:"#b87a14"}),b.z(Pt(.2*Z,1),["#ff5a6a","#4ac8ff","#6adf7a"][w%3],y,1.62+.46*Z,G,{gloei:.3});else for(let xt=0;xt<5;xt++)b.z(Dt(.19,.19,.07,10),xt%2?"#ffd84a":"#f0b428",y+(Mt()-.5)*.12,1.62-.1+xt*.08,G+(Mt()-.5)*.12)});let ct=Math.min(q,et)*.62,mt=J[2],Y=N===3?"#ff7a2e":N===4?"#c47aff":N===2?"#dff4ff":mt,W=N===3||N===4?.7:0,Q={rx:a,lijn:0,gloei:W};if(b.z(cn(ct,.07,44,4),Y,0,0,0,Q),F===1)for(let H=0;H<8;H++){let w=H*te/4;b.z(ut(.1,.05,ct*.5,.02),Y,tt(w)*ct*.62,0,Nt(w)*ct*.62,{ry:w,lijn:0,gloei:W})}if(F===2)for(let H=0;H<46;H++){let w=H*.36,y=ct*.1+ct*.8*H/46;b.z(Dt(.1,.1,.05,7),Y,tt(w)*y,0,Nt(w)*y,{lijn:0,gloei:W})}if(F===3&&(b.z(cn(ct*.7,.06,36,4),Y,0,0,0,Q),b.z(cn(ct*.4,.05,28,4),Y,0,0,0,Q)),F===4)for(let H=0;H<4;H++){let w=H*a+te/4,y=ct*.5;b.z(ut(ct*1.38,.05,.1,.02),Y,tt(w)*y*1.38,0,Nt(w)*y*1.38,{ry:w,lijn:0,gloei:W})}if(F===5&&(b.z(Dt(ct*.5,ct*.5,.05,30),"#f0b428",0,-.01,0,{lijn:.4}),b.z(Dt(ct*.42,ct*.42,.05,30),"#2a1838",0,.01,0,{lijn:0}),[-1,1].forEach(H=>{b.z(Dt(ct*.1,ct*.1,.05,14),"#ffcf3a",H*ct*.17,.03,-ct*.06,{lijn:0,gloei:.6}),b.z(ut(.06,.05,ct*.14,.01),"#1a0f22",H*ct*.17,.06,-ct*.06,{lijn:0})}),b.z(cn(ct*.82,.05,44,4),Y,0,0,0,Q)),N===3)for(let H=0;H<9;H++){let w=(Mt()-.5)*2*q,y=(Mt()-.5)*2*et,G=Mt()*Be;for(let Z=0;Z<4;Z++){let rt=.4+Mt()*.5;b.z(ut(.09,.04,rt,.01),"#ff8a2e",w+tt(G)*rt/2,-.005,y+Nt(G)*rt/2,{ry:G,lijn:0,gloei:1}),w+=tt(G)*rt,y+=Nt(G)*rt,G+=(Mt()-.5)*1.8}}if(N===2)for(let H=0;H<12;H++)b.z(Te(Pt(.3+Mt()*.35,1),.05),"#ffffff",(Mt()<.5?-1:1)*(q+.25),0,(Mt()-.5)*2*et,{s:[1,.5,1.5]})}function R(b,N,F,q){g(u),g(p),d.forEach(mt=>l.remove(mt.s)),d=[];let et=tx[b%tx.length],J=new Je;f={hx:N,hz:F,stijl:b},l.background=new Ft(et[7]),je.inkt.value.set("#241536");for(let mt=-Math.ceil(N/1.1);mt<=Math.ceil(N/1.1);mt++)for(let Y=-Math.ceil(F/1.1);Y<=Math.ceil(F/1.1);Y++){let W=mt*1.1,Q=Y*1.1;if(Math.abs(W)>N+1.2||Math.abs(Q)>F+1.2)continue;let H=Mt();J.z(ut(1.07,.3,1.07,.05),(mt+Y)%2?et[0]:et[1],W,-.17+(H>.93?-.03:0),Q,{v:.05,lijn:.35}),H<.05&&J.z(ut(.5,.04,.1,.01),et[2],W+.1,0,Q,{ry:H*90,lijn:0})}M(J,b%6,q,N,F,et);let L=(mt,Y,W,Q)=>{let H=Math.round(W/1.05);for(let w=0;w<2;w++)for(let y=0;y<H;y++){let G=(y+.5)/H*W-W/2+0,Z=.72;J.z(ut(W/H*.97,Z,.9+Mt()*.1,.09),[et[3],et[4],et[3]][Mt()*3|0],mt+G*Nt(Q),.2+w*Z,Y-G*tt(Q),{ry:Q,v:.05})}};L(0,F+.85,2*N+2.6,0),L(-N-.85,0,2*F+.9,a),L(N+.85,0,2*F+.9,a);let Et=N-.55;L(-N-.2+Et/2-.75,-F-.85,Et+.9,0),L(N+.2-Et/2+.75,-F-.85,Et+.9,0),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(mt=>{let Y=mt[0]*(N+.85),W=mt[1]*(F+.85);J.z(Dt(.62,.74,2.2,8),et[3],Y,.9,W,{v:.05,onder:et[4]}),J.z(ut(1.35,.3,1.35,.07),et[4],Y,2.05,W),d.push({x:Y,y:2.75,z:W})}),[-1.35,1.35].forEach(mt=>{J.z(ut(.7,2.5,1,.12),"#3f8a68",mt,1,-F-.85,{v:.04,onder:"#245a48"}),J.z(Pt(.2,1),et[6],mt,1.75,-F-.32,{gloei:1})}),J.z(Te(Pt(.95,2),.05),"#4f9f78",0,2.5,-F-.9,{s:[1.9,.75,1],onder:"#245a48"}),[-.62,.62].forEach(mt=>{J.z(Pt(.24,1),"#ffcf3a",mt,2.72,-F-.16,{gloei:1}),J.z(ut(.07,.34,.08,.02),"#1a0f22",mt,2.72,-F+.07,{lijn:0}),J.z(Ve(.13,.5,5),"#fff6de",mt*.7,1.75,-F-.18,{rx:te})});for(let mt=0;mt<14;mt++){let Y=Mt()*Be,W=(Mt()-.5)*2*F,Q=Mt()<.5?-1:1;J.z(Te(Pt(.22+Mt()*.2,1),.05),et[4],Q*(N+.22),.08,W,{v:.05})}u=m(J.klaar());let ct=new Je;for(let mt=-2;mt<=2;mt++)ct.z(ut(.34,1.9,.24,.05),"#6a4226",mt*.4,.85,0,{v:.05});[.35,1.4].forEach(mt=>ct.z(ut(2.1,.2,.34,.04),"#ffc233",0,mt,.02)),p=m(ct.klaar()),p.position.set(0,0,-F-.85),p.open=0,d.forEach(mt=>{mt.s=new Tr(v),mt.s.scale.set(1.5,1.5,1),mt.s.position.set(mt.x,mt.y,mt.z),l.add(mt.s)}),h.color.set(et[5]),c.color.set(et[5])}let A=52,_=10,T=new be,P=new Float32Array(A*_*3),C=new Float32Array(A*_*3),z=new Float32Array(A*_*3),X=new Float32Array(A*_*3),V=[];for(let b=0;b<A-1;b++)for(let N=0;N<_;N++){let F=b*_+N,q=b*_+(N+1)%_;V.push(F,q,F+_,q,q+_,F+_)}T.setIndex(V),T.setAttribute("position",new Ce(P,3)),T.setAttribute("normal",new Ce(C,3)),T.setAttribute("sn",new Ce(C,3)),T.setAttribute("color",new Ce(z,3)),T.setAttribute("ex",new Ce(X,3));for(let b=0;b<A*_;b++)X[b*3+2]=1;let $=new Ft("#35b06a"),at=new Ft("#1d7a58"),dt=new Ft("#ffb52e"),nt=new Ft("#f4e6a0"),_t=new Ft,pt=new Re(T,n),St=new Re(T,i);pt.castShadow=e,pt.frustumCulled=St.frustumCulled=!1,l.add(pt,St);let Bt=new en;{let b=new Je;b.z(Te(Pt(.56,2),.01),"#35b06a",0,.46,.08,{s:[1.05,.78,1.2],onder:"#1d7a58",zacht:1}),b.z(ut(.7,.32,.5,.13,.8),"#35b06a",0,.36,.6,{onder:"#1d7a58"}),[-1,1].forEach(N=>{b.z(Pt(.21,2),"#ffe27a",N*.3,.78,.3),b.z(Pt(.135,1),"#1a0f22",N*.31,.86,.36,{lijn:0}),b.z(Pt(.05,1),"#ffffff",N*.26,.97,.38,{lijn:0}),b.z(ut(.34,.1,.15,.03),"#14603c",N*.34,.93,.13,{rz:-N*.35,ry:N*.3}),b.z(Pt(.04,1),"#14503c",N*.12,.46,.85,{lijn:0})}),b.z(se(),"#ffb52e",0,.87,-.08,{rx:-a+.25}),b.z(cn(.44,.12,18,6),"#d92a2a",0,.36,-.4,{rx:.2}),b.z(ut(.18,.1,.5,.03),"#d92a2a",.3,.4,-.72,{ry:-.5}),m(b.klaar(),Bt)}function se(){let b=new bi;return b.moveTo(0,.34),b.lineTo(.2,0),b.lineTo(0,-.26),b.lineTo(-.2,0),new bs(b,{depth:.05,bevelEnabled:!1})}let ve=(()=>{let b=new Je;return b.z(ut(.07,.04,.42,.01),"#e8344a",0,.32,1),[-1,1].forEach(N=>b.z(ut(.05,.04,.2,.01),"#e8344a",N*.06,.32,1.26,{ry:N*.5})),m(b.klaar(),Bt)})();l.add(Bt);let U={x:0,z:3,ri:te,v:0,len:4.6,spoor:[],bult:[],schud:0,doel:null,vast:0},Gt=[],re=[],le=new be,kt=140,ce=new Float32Array(kt*3),st=new Float32Array(kt*3),$t=[];for(let b=0;b<kt;b++)$t.push({l:0}),ce[b*3+1]=-99;le.setAttribute("position",new Ce(ce,3)),le.setAttribute("color",new Ce(st,3));let Zt=new ki(le,new es({size:.24,vertexColors:!0,transparent:!0}));Zt.frustumCulled=!1,l.add(Zt);let Fe=0,yt=(b,N,F,q,et,J)=>{for(let L=0;L<et;L++){let Et=$t[Fe=(Fe+1)%kt],ct=Mt()*Be,mt=J*(.4+Mt()*.7);_t.set(Array.isArray(q)?q[Mt()*q.length|0]:q),Object.assign(Et,{l:.45+Mt()*.4,x:b,y:N,z:F,vx:Nt(ct)*mt,vz:tt(ct)*mt,vy:2+Mt()*3.4}),st[Fe*3]=_t.r,st[Fe*3+1]=_t.g,st[Fe*3+2]=_t.b}};function Xt(){U.x=0,U.z=f.hz*.2,U.ri=te,U.v=0,U.doel=null,U.bult=[],U.spoor=[];for(let b=0;b<160;b++)U.spoor.push([U.x+tt(b*.09)*.25,U.z+b*.06])}function zt(b){let N=b.breed||(b.beeld?1.9:b.tekst.length>1?Math.max(1.55,.62+b.tekst.length*.44):1.34),F=b.hoog||(b.beeld?1.9:1.34),q=new en,et=new Je;et.z(ut(N,F,.42,.13),b.kleur,0,0,0),m(et.klaar(),q);let J=document.createElement("canvas"),L=t?96:170;J.width=Math.round(N*L),J.height=Math.round(F*L);let Et=J.getContext("2d");Et.fillStyle=b.kleur,Et.fillRect(0,0,J.width,J.height);let ct=.1*L,mt=.17*L,Y=J.width-2*ct,W=J.height-2*ct;if(Et.fillStyle="#fffaf0",Et.beginPath(),Et.moveTo(ct+mt,ct),Et.arcTo(ct+Y,ct,ct+Y,ct+W,mt),Et.arcTo(ct+Y,ct+W,ct,ct+W,mt),Et.arcTo(ct,ct+W,ct,ct,mt),Et.arcTo(ct,ct,ct+Y,ct,mt),Et.fill(),b.beeld){let w=b.beeld.naturalWidth||b.beeld.width,y=b.beeld.naturalHeight||b.beeld.height,G=Math.min(Y*.96/w,W*.94/y);Et.drawImage(b.beeld,J.width/2-w*G/2,J.height/2-y*G/2,w*G,y*G)}else{Et.fillStyle="#2a1838",Et.textAlign="center",Et.textBaseline="alphabetic";let w=W*(b.tekst.length>2?.6:.82);do Et.font="700 "+w+"px Andika, sans-serif",w-=2;while(Et.measureText(b.tekst).width>Y*.9);Et.fillText(b.tekst,J.width/2,J.height/2+w*.3)}let Q=new oi(J);Q.colorSpace=on,t?(Q.generateMipmaps=!1,Q.minFilter=Xe):Q.anisotropy=4;let H=new Re(new _n(N*.93,F*.93),new bn({map:Q}));return H.position.z=.222,q.add(H),q.rotation.x=-o,q.br=N,q.ho=F,q}let O={S:U,stenen:Gt,cam:r,bouw(b,N,F,q){N?R(b,6.6,3.9,F||0):R(b,4.1,q||5.5,F||0),U.volg=null,Xt(),O.leeg()},begin:Xt,leeg(){Gt.splice(0).forEach(b=>g(b.g))},vonk:yt,A:()=>f,maat(b,N,F,q){s.setPixelRatio(F),s.setSize(b,N,!1),r.aspect=b/N,r.updateProjectionMatrix();let et=[],J=new I,L=new I;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(mt=>et.push([mt[0]*(f.hx+.75),mt[1]*(f.hz+.55)]));let Et=0,ct=0;for(let mt=8;mt<60;mt+=.3){for(let Y=0;Y<8;Y++){L.set(ct,0,Et),r.position.set(ct,mt*tt(o),Et+mt*Nt(o)),r.lookAt(L),r.updateMatrixWorld();let W=9,Q=-9,H=9,w=-9;et.forEach(xt=>{J.set(xt[0],0,xt[1]).project(r),W=Math.min(W,J.x),Q=Math.max(Q,J.x),H=Math.min(H,J.y),w=Math.max(w,J.y)});let y=q.x0+q.x1-1,G=1-(q.y0+q.y1),Z=(W+Q)/2-y,rt=(H+w)/2-G;ct+=Z*mt*.32*r.aspect,Et-=rt*mt*.36,O.past=[Q-W,w-H]}if(O.past[0]<=2*(q.x1-q.x0)&&O.past[1]<=2*(q.y1-q.y0))break}},steen(b){let N=zt(b);if(l.add(N),b.drijf){let q=Mt()*Be;b.dx=Nt(q)*.5,b.dz=tt(q)*.34}let F=Object.assign({g:N,x:0,z:0,t:-(b.na||0),weg:0,wip:0,gloei:0},b);return N.position.set(F.x,.6,F.z),N.visible=!1,Gt.push(F),F},plek(b,N){let F=Math.max(.95,(N||0)*.46),q=Math.max(1.25,(N||0)*.86),et=null,J=-9,L=[];for(let Et=0,ct=0;Et<U.spoor.length&&ct<U.len;Et++)Et&&(ct+=he(U.spoor[Et][0]-U.spoor[Et-1][0],U.spoor[Et][1]-U.spoor[Et-1][1])),Et%4===0&&L.push(U.spoor[Et]);for(let Et=0;Et<220;Et++){let ct=(Mt()-.5)*2*(f.hx-b/2-.1),mt=(Mt()-.5)*2*(f.hz-F)+.1,Y=Math.min(he(ct-U.x,mt-U.z)-1.2,...Gt.filter(H=>!H.weg).map(H=>Math.max(Math.abs(H.x-ct)-(H.g.br+b)/2,Math.abs(H.z-mt)*1.1-q)*1.6),3),W=he(ct-U.x-tt(U.ri)*2,mt-U.z-Nt(U.ri)*2),Q=Math.min(Y,W-.8,...L.map(H=>Math.max(Math.abs(ct-H[0])-b/2,Math.abs(mt-H[1])-.7)*1.2-.5));Q>J&&(J=Q,et=[ct,mt])}return et},grond(b,N){let F=new Ks;F.setFromCamera(new Rt(b,N),r);let q=F.ray,et=-(q.origin.y-.4)/q.direction.y;return[q.origin.x+q.direction.x*et,q.origin.z+q.direction.z*et]},scherm(b,N,F){let q=new I(b,N,F).project(r);return[q.x,q.y]},deur(b){p.wil=b?1:0},door:!1,uit(){O.door=!0,U.doel=[0,-f.hz-3.4]},stap(b){if(x+=b,je.tijd.value+=b,d.forEach((Y,W)=>{let Q=1.5+.16*tt(x*9+W*2)+.08*tt(x*17+W);Y.s.scale.set(Q*.92,Q*1.06,1)}),p&&(p.open=Pe(p.open,p.wil||0,Math.min(1,b*4)),p.position.y=-2.3*p.open),U.volg&&(U.volg.weg||Gt.indexOf(U.volg)<0?U.volg=null:U.doel&&(U.doel=[U.volg.x,U.volg.z])),!U.stil){let W=5.1*(U.doel?1:0);if(U.doel){let w=U.doel[0]-U.x,y=U.doel[1]-U.z,G=he(w,y);if(G<.3)U.ri+=0,W=0,U.vinger||(U.doel=null);else{let Z=(Math.atan2(w,y)-U.ri)%Be;Z>te&&(Z-=Be),Z<-te&&(Z+=Be);let rt=8.5*b;U.ri+=De(Z,-rt,rt),W*=De(1.15-Math.abs(Z)*.22,.55,1)*De(G/.9,.45,1)}}U.v=Pe(U.v,W,Math.min(1,b*9));let Q=U.v*b;U.x+=tt(U.ri)*Q,U.z+=Nt(U.ri)*Q,O.door||(U.x=De(U.x,-f.hx+.1,f.hx-.1),U.z=De(U.z,-f.hz+.15,f.hz-.1));let H=U.spoor[0];(!H||he(H[0]-U.x,H[1]-U.z)>.05)&&(U.spoor.unshift([U.x,U.z]),U.spoor.length>420&&(U.spoor.length=420))}U.schud>0&&(U.schud-=b),Bt.position.set(U.x+(U.schud>0?tt(U.schud*40)*.1:0),.02+Math.abs(tt(x*7))*.03*U.v,U.z),Bt.rotation.set(0,U.ri+(U.schud>0?tt(U.schud*30)*.35:tt(x*6)*.07*U.v/5),0);let N=x*.7%1;ve.scale.z=N<.16?1:.01,ve.visible=N<.16;let F=U.spoor,q=0,et=0,J=U.len/(A-1);U.bult=U.bult.filter(Y=>(Y.u+=b*7)<U.len+1);let L=U.x-tt(U.ri)*.2,Et=U.z-Nt(U.ri)*.2,ct=tt(U.ri),mt=Nt(U.ri);for(let Y=0;Y<A;Y++){let W=.2+Y*J,Q=0,H=F[F.length-1][0],w=F[F.length-1][1],y=q,G=et;for(;y<F.length-1;){let ht=he(F[y+1][0]-F[y][0],F[y+1][1]-F[y][1]);if(G+ht>=W){let Tt=(W-G)/(ht||1);H=Pe(F[y][0],F[y+1][0],Tt),w=Pe(F[y][1],F[y+1][1],Tt);break}G+=ht,y++}q=y,et=G,y>=F.length-1&&(H=L-ct*J,w=Et-mt*J);let Z=L-H,rt=Et-w,xt=he(Z,rt)||1;Y&&(ct=Z/xt,mt=rt/xt),L=H,Et=w;let It=Y/(A-1),gt=.42*Math.min(1,.82+It*3)*Math.pow(1-It,.42)+.015;U.bult.forEach(ht=>{let Tt=Math.abs(W-ht.u);Tt<.55&&(gt+=.2*(1-Tt/.55))});let ft=tt(x*7-Y*.5)*.035*Math.min(1,U.v),Vt=H+-mt*ft,ue=w+ct*ft,B=Math.floor(Y/3.2)%4===3;for(let ht=0;ht<_;ht++){let Tt=ht/_*Be,bt=Nt(Tt),jt=tt(Tt),Yt=(Y*_+ht)*3,we=-mt*bt,Lt=jt,Le=ct*bt;P[Yt]=Vt+we*gt,P[Yt+1]=gt*.92+Lt*gt,P[Yt+2]=ue+Le*gt,C[Yt]=we,C[Yt+1]=Lt,C[Yt+2]=Le;let pe=jt<-.3?nt:B?dt:jt<.25?at:$;z[Yt]=pe.r,z[Yt+1]=pe.g,z[Yt+2]=pe.b}}["position","normal","color","sn"].forEach(Y=>{T.attributes[Y].needsUpdate=!0});for(let Y=Gt.length-1;Y>=0;Y--){let W=Gt[Y];if(W.t+=b,W.t<0)continue;W.g.visible=!0;let Q=De(W.t/.4,0,1),w=1+2.7*Math.pow(Q-1,3)+1.7*Math.pow(Q-1,2),y=.6+.06*tt(x*2.3+W.x*2);if(W.weg){W.weg+=b;let G=De(W.weg/.22,0,1);if(w=1-G*.95,W.g.position.x=Pe(W.x,U.x+tt(U.ri)*.5,G),W.g.position.z=Pe(W.z,U.z+Nt(U.ri)*.5,G),G>=1){g(W.g),Gt.splice(Y,1);continue}}else{if(W.drijf&&!W.vx&&!W.vz&&Q>=1){let G=f.hx-W.g.br/2-.15,Z=f.hz-Math.max(.95,W.g.ho*.46);Math.abs(W.x)>G&&W.x*W.dx>0&&(W.dx*=-1),Math.abs(W.z)>Z&&W.z*W.dz>0&&(W.dz*=-1),Gt.forEach(xt=>{if(xt===W||xt.weg||xt.t<0)return;let It=W.x-xt.x,gt=W.z-xt.z;Math.abs(It)<(W.g.br+xt.g.br)/2+.35&&Math.abs(gt)<Math.max(1.55,W.g.ho*.9)&&(Math.abs(It)/(W.g.br+xt.g.br)>Math.abs(gt)/3?It*W.dx<0&&(W.dx*=-1):gt*W.dz<0&&(W.dz*=-1))});let rt=he(W.x-U.x,W.z-U.z)<2?.25:1;W.x+=W.dx*b*rt,W.z+=W.dz*b*rt}W.vx&&(W.x=De(W.x+W.vx*b,-f.hx+W.g.br/2,f.hx-W.g.br/2),W.z=De(W.z+W.vz*b,-f.hz+.8,f.hz-.7),W.vx*=Math.pow(.01,b),W.vz*=Math.pow(.01,b),Math.abs(W.vx)+Math.abs(W.vz)<.1&&(W.vx=W.vz=0)),W.wip>0&&(W.wip-=b,y+=Math.abs(tt(W.wip*12))*.3*W.wip),W.gloei&&(w*=1.08+.09*tt(x*7),Mt()<b*12&&yt(W.x+(Mt()-.5)*W.g.br,.9,W.z,["#ffe27a","#fff6c0"],1,.5)),W.g.position.set(W.x,y,W.z)}if(W.g.scale.setScalar(Math.max(.001,w)),W.g.rotation.z=W.wip>0?tt(W.wip*26)*.16*W.wip:0,!W.weg&&Q>=1&&!U.stil&&!O.door&&!(W.rust>x)){let G=Math.max(0,Math.abs(W.x-(U.x+tt(U.ri)*.42))-W.g.br/2+.12),Z=Math.max(0,Math.abs(W.z-(U.z+Nt(U.ri)*.42))-.42);if(he(G,Z)<.36)if(O.opHap?O.opHap(W):!0)W.weg=.001,U.bult.push({u:0}),U.len=Math.min(9,U.len+.28),yt(W.x,.9,W.z,[W.kleur,"#ffe27a","#ffffff"],16,2.4);else{W.wip=.7,W.rust=x+.9;let xt=Math.atan2(W.x-U.x,W.z-U.z);W.vx=tt(xt)*4.2,W.vz=Nt(xt)*4.2,U.schud=.45,U.doel=null,U.v=0,U.x-=tt(U.ri)*.3,U.z-=Nt(U.ri)*.3}}}for(let Y=0;Y<kt;Y++){let W=$t[Y];W.l>0?(W.l-=b,W.vy-=12*b,W.x+=W.vx*b,W.y+=W.vy*b,W.z+=W.vz*b,W.y<.05&&(W.y=.05,W.vy*=-.4),ce[Y*3]=W.x,ce[Y*3+1]=W.y,ce[Y*3+2]=W.z):ce[Y*3+1]=-99}le.attributes.position.needsUpdate=!0,le.attributes.color.needsUpdate=!0},teken(){s.render(l,r)}};return O}var nx=[{gras:"#74b84a",gras2:"#4c8f3a",pad:"#e8cb92",rand:"#b08a52",rots:"#7a5a44",licht:"#fff2d0",lucht:"#2a5a7a",wolk:"#9ccbe0",k:["#8a5ae0","#5a34a8"]},{gras:"#5a9a7a",gras2:"#3a7058",pad:"#c9b08a",rand:"#8a7050",rots:"#4a4a52",licht:"#e8ffe8",lucht:"#16383a",wolk:"#4a8a84",k:["#e0588a","#a02e5c"]},{gras:"#e6f2fa",gras2:"#b4cfe2",pad:"#a9b8d2",rand:"#7488ac",rots:"#5f6f90",licht:"#f0f6ff",lucht:"#1c2f62",wolk:"#a8c4ea",k:["#3aa8d8","#1f6a9c"]},{gras:"#7a4650",gras2:"#54303c",pad:"#e0a868",rand:"#8a5030",rots:"#3c2028",licht:"#ffd8b8",lucht:"#34101c",wolk:"#8a3440",k:["#5ac85a","#2f8a3c"]}],ix={smal:[[-5.9,-3.9],[-3.2,-4.1],[1.6,-3.9],[3.9,-2.6],[2.6,-1.1],[-1.8,-.7],[-3.9,.5],[-2.9,2.1],[.6,2.5],[3.5,3.3],[3.7,5.4]],breed:[[-10.6,-2.4],[-7.6,-2.7],[-5.6,-1],[-4.9,1.6],[-2.6,2.6],[-.5,1.2],[.4,-1.6],[2.6,-2.7],[4.9,-1.4],[5.6,1.2],[7.6,2.2],[10.2,2]]},sx={smal:[[-.6,-2.4],[1,.9],[-4.6,-1.9]],breed:[[-3.2,-1.2],[2.5,.2],[7.4,-1.1]]},rx=["#5ac8ff","#ff8ac8","#e8fff4","#ffdc4a"];function ax(s,t){let e=!t,n=Rs({stil:1}),i=Yr({stil:1,lijn:.0036}),r=new ln(34,1,.5,140),a=.92,o=null,l=null,c={hx:5.6,hz:5},h=[],u=1,f=0,p=null,d=[],x=nx[0],m=[0,0],g=new Bi,v=new Wi("#ffffff","#5a4a7a",t?1.9:1.5),S=new Xi("#ffffff",2.5);S.position.set(-8,17,7),g.add(v,S,S.target),e&&(S.castShadow=!0,S.shadow.mapSize.set(1024,1024),Object.assign(S.shadow.camera,{left:-14,right:14,top:13,bottom:-13,near:1,far:44}),S.shadow.normalBias=.06,S.shadow.bias=-8e-4,S.shadow.radius=2,S.shadow.intensity=.75);let M=(O,b)=>{let N=new en;if(!O)return N;let F=new Re(O,n);return F.castShadow=F.receiveShadow=e,N.add(F,new Re(O,i)),(b||g).add(N),N},R=O=>{O&&(O.parent&&O.parent.remove(O),O.traverse(b=>{b.geometry&&b.geometry!==o&&b.geometry.dispose(),b.material&&b.material.map&&(b.material.map.dispose(),b.material.dispose())}))},A=fo(n,i,e);g.add(A.wortel),A.wortel.scale.setScalar(.92);function _(O){let b=new Vi(O.map(q=>new I(q[0],0,q[1])),!1,"centripetal"),N=220;h=[],u=0;let F=null;for(let q=0;q<=N;q++){let et=b.getPoint(q/N);F&&(u+=he(et.x-F.x,et.z-F.z)),h.push([et.x,et.z,u]),F=et}}function T(O){if(O<=0){let et=h[0],J=h[4],L=he(J[0]-et[0],J[1]-et[1]);return[et[0]+(J[0]-et[0])/L*O,et[1]+(J[1]-et[1])/L*O,Math.atan2(J[0]-et[0],J[1]-et[1])]}let b=Math.min(h.length-2,Math.floor(O/u*(h.length-1)));for(;b>0&&h[b][2]>O;)b--;for(;b<h.length-2&&h[b+1][2]<O;)b++;let N=h[b],F=h[b+1],q=De((O-N[2])/(F[2]-N[2]||1),0,1);return[Pe(N[0],F[0],q),Pe(N[1],F[1],q),Math.atan2(F[0]-N[0],F[1]-N[1])]}let P=(O,b)=>{let N=99;for(let F=0;F<h.length;F+=3)N=Math.min(N,he(h[F][0]-O,h[F][1]-b));return N};function C(O,b,N,F,q){if(b===0)O.z(Dt(.12*q,.17*q,.8*q,6),"#7a4a28",N,.4*q,F),[[.72,.9],[.58,1.4],[.4,1.85]].forEach((et,J)=>O.z(Te(Pt(et[0]*q,1),.09),["#3f9a44","#55b04c","#74c85a"][J],N+(Mt()-.5)*.2,et[1]*q,F+(Mt()-.5)*.2,{onder:"#2a6a38",v:.05}));else if(b===1){O.z(Dt(.13*q,.2*q,.9*q,7),"#e8dcc0",N,.45*q,F);let et=["#e0568a","#8a5ae0","#4ac0b0"][Mt()*3|0];O.z(Te(Pt(.68*q,2),.04),et,N,1*q,F,{s:[1.15,.68,1.15],onder:"#f0e0d0"});for(let J=0;J<4;J++){let L=J*1.7;O.z(Pt(.11*q,1),"#fff6de",N+Nt(L)*.42*q,1.25*q,F+tt(L)*.42*q,{lijn:.4})}}else b===2?(O.z(Dt(.1*q,.14*q,.6*q,6),"#5a4030",N,.3*q,F),[[.72,.95,.75],[.56,.8,1.25],[.38,.7,1.7]].forEach((et,J)=>{O.z(Ve(et[0]*q,et[1]*q,7),"#3a7a78",N,et[2]*q,F,{onder:"#24524f"}),O.z(Ve(et[0]*.8*q,et[1]*.5*q,7),"#ffffff",N,(et[2]+et[1]*.28)*q,F,{lijn:.4})})):(O.z(Ve(.5*q,1.5*q,5),"#4a2a34",N,.7*q,F,{ry:Mt()*3,onder:"#24121a",v:.05}),Mt()<.5&&O.z(Ve(.2*q,.6*q,5),"#ffae3a",N,1.35*q,F,{gloei:1}))}function z(O,b,N,F){yt(),o&&(o.dispose(),o=null),R(l),R(p),X.forEach(Q=>R(Q.g)),X.length=0,x=nx[O%4],c=b?{hx:9.6,hz:4.3}:{hx:5.5,hz:F||5};let q=b?1:c.hz/5;_(b?ix.breed:ix.smal.map(Q=>[Q[0],Q[1]*q])),g.background=new Ft(x.lucht),je.inkt.value.set("#241536"),v.color.set(x.licht),S.color.set(x.licht);let et=new Je,{hx:J,hz:L}=c,Et=h[h.length-1],ct=(Q,H)=>1+.12*tt(Q*1.7+N)*Nt(H*1.3);et.z(Te(ut(2*J+1.5,.7,2*L+1.5,.32),.06,.4),x.gras,0,-.36,0,{v:.04,onder:x.gras2}),et.z(Te(ut(2*J+.9,1.1,2*L+.9,.4,.9),.22,.5),x.rots,0,-1.15,0,{v:.07,onder:"#2a1a26"});for(let Q=0;Q<9;Q++)et.z(Te(Ve(.9+Mt()*.9,1.6+Mt()*1.6,6),.12),x.rots,(Q/8-.5)*2*J*.86,-2.3,(Mt()-.5)*L*1.4,{rx:te,v:.06,onder:"#2a1a26"});for(let Q=0;Q<26;Q++){let H=(Mt()-.5)*2*J,w=(Mt()-.5)*2*L;P(H,w)>1.1&&et.z(Dt(.4+Mt()*.7,.4+Mt()*.7,.03,9),Mt()<.5?x.gras2:x.gras,H,0,w,{lijn:0,v:.03})}for(let Q=0;Q<h.length;Q+=5){let H=h[Q],w=.86*ct(H[0],H[1]);Math.abs(H[0])>J+.6||H[1]>L-.5||H[1]<-L-.6||et.z(Dt(w+.14,w+.14,.05,12),x.rand,H[0],.005,H[1],{lijn:0})}for(let Q=0;Q<h.length;Q+=4){let H=h[Q],w=.84*ct(H[0],H[1]);Math.abs(H[0])>J+.6||H[1]>L-.5||H[1]<-L-.6||(et.z(Dt(w,w,.06,12),x.pad,H[0],.022+Q%8*.0012,H[1],{lijn:0,v:.02}),Q%12===0&&et.z(ut(.3,.05,.2,.04),x.rand,H[0]+(Mt()-.5)*.9,.06,H[1]+(Mt()-.5)*.9,{ry:Mt()*3,lijn:.3}))}{let Q=T(.7),H=b?.75:.7;for(let w=0;w<7;w++){let y=-1.35+w*.45;et.z(Te(Pt(.62,1),.1,1,w),x.rots,Q[0]+Nt(H)*tt(y)*1.35,.25+Nt(y)*1.5,Q[1]-tt(H)*tt(y)*1.35,{v:.06,onder:"#2a1a26"})}et.z(Dt(1.12,1.12,.12,16).rotateX(te/2),"#140a1e",Q[0]-tt(H)*.25,.75,Q[1]-Nt(H)*.25,{ry:H,lijn:0}),[-.34,.34].forEach(w=>et.z(Pt(.1,1),"#ffe27a",Q[0]-tt(H)*.15+Nt(H)*w,1,Q[1]-Nt(H)*.15-tt(H)*w,{gloei:1,lijn:0}));for(let w=0;w<4;w++)et.z(Te(Pt(.55+Mt()*.3,1),.1,1,w+9),x.rots,Q[0]-tt(H)*(.9+w*.12)+Nt(H)*(w-1.5)*.7,.35,Q[1]-Nt(H)*(.9+w*.1)-tt(H)*(w-1.5)*.7,{v:.06,onder:"#2a1a26"})}{let Q=b?te/2:0,H=b?J-.25:Et[0],w=b?Et[1]:L-.2,y=Nt(Q),G=tt(Q),Z=(rt,xt,It,gt,ft,Vt)=>et.z(rt,xt,H+y*It+G*ft,gt,w-G*It+y*ft,Object.assign({ry:Q},Vt));m=b?[H-1.6,w]:[H,w-1.3],[-1.55,1.55].forEach(rt=>{Z(Dt(.66,.76,2.3,9),"#b9b2c4",rt,1.1,0,{v:.05,onder:"#7a7290"}),Z(Dt(.8,.8,.26,9),"#8a82a0",rt,2.3,0);for(let xt=0;xt<6;xt++){let It=xt/6*Be;Z(ut(.26,.3,.26,.05),"#c9c2d4",rt+Nt(It)*.62,2.55,tt(It)*.62)}Z(Ve(.74,1.1,9),"#d8342e",rt,3.2,0,{v:.05,onder:"#8a1c20"}),Z(Pt(.11,1),"#ffc233",rt,3.8,0)}),Z(ut(2.1,.6,.7,.1),"#a79fb6",0,2.05,0,{v:.05}),[-.75,-.25,.25,.75].forEach(rt=>Z(ut(.32,.3,.6,.05),"#c9c2d4",rt,2.48,0)),Z(ut(1.9,1.7,.24,.05),"#6a4226",0,.85,.12),[-.6,-.2,.2,.6].forEach(rt=>Z(ut(.07,1.66,.3,.02),"#4a2c18",rt,.85,.1,{lijn:.3})),Z(ut(.5,.5,.36,.1),"#ffc233",0,1.3,b?-.02:-.05)}let mt=b?sx.breed:sx.smal.map(Q=>[Q[0],Q[1]*q]);d=mt;let Y=0;for(let Q=0;Q<240&&Y<(b?26:17);Q++){let H=(Mt()-.5)*2*(J-.1),w=(Mt()-.5)*2*(L-.1);P(H,w)<1.5||mt.some(y=>he(y[0]-H,y[1]-w)<1.5)||he(H-m[0],w-m[1])<2.4||he(H-m[0]+2.75,w-m[1]-.9)<1.5||w>-1&&P(H,w-1.2)<1.25||(Y++,Y%3?C(et,O%4,H,w,.62+Mt()*.34):et.z(Te(Pt(.3+Mt()*.22,1),.08),x.rots,H,.12,w,{v:.06,s:[1.1,.8,1]}))}for(let Q=0;Q<34;Q++){let H=(Mt()-.5)*2*J,w=(Mt()-.5)*2*L;if(P(H,w)<1.05)continue;let y=[["#ffe27a","#ffffff","#ff8ab0"],["#7cff9a","#ffe27a","#c48aff"],["#ffffff","#bfe6ff","#9fd0f0"],["#ff8a2e","#ffc24a","#ff5a2e"]][O%4][Q%3];et.z(Pt(.07+Mt()*.05,1),y,H,.07,w,{lijn:.4,gloei:O===3?.8:0})}if(O%4===3)for(let Q=0;Q<5;Q++){let H=(Mt()-.5)*2*J*.9,w=(Mt()-.5)*2*L*.9;P(H,w)>1.5&&mt.every(y=>he(y[0]-H,y[1]-w)>1.4)&&(et.z(Dt(.7,.75,.06,11),"#2a1018",H,.01,w),et.z(Dt(.55,.55,.08,11),"#ff8a2e",H,.03,w,{gloei:1,lijn:0}))}if(O%4===1)for(let Q=0;Q<4;Q++){let H=(Mt()-.5)*2*J*.85,w=(Mt()-.5)*2*L*.85;P(H,w)>1.7&&mt.every(y=>he(y[0]-H,y[1]-w)>1.6)&&(et.z(Dt(.9,.95,.05,13),"#2a5a50",H,.01,w),et.z(Dt(.78,.78,.07,13),"#4ac0c8",H,.02,w,{lijn:0}),et.z(Dt(.24,.24,.04,8),"#7ae06a",H+.3,.08,w,{lijn:.5}))}l=M(et.klaar());let W=new Je;for(let Q=0;Q<16;Q++){let H=Q/16*Be,w=1.25+Mt()*.35;for(let y=0;y<3;y++)W.z(Te(Pt(1+Mt()*.9,1),.08),x.wolk,Nt(H)*(J+2)*w+y*1.1,-4.6-Mt()*1.4,tt(H)*(L+2.4)*w+(Mt()-.5),{s:[1.5,.55,1],lijn:0,v:.03})}p=M(W.klaar()),A.wortel.position.set(m[0]+(b?.2:-2.75),.02,m[1]+(b?2:.9)),A.wortel.rotation.y=b?-te*.4:.5,yt(),V.juich=0}let X=[],V={juich:0};function $(O,b){let N=X[O];N&&R(N.g);let F=d[O],q=new en,et=new Je,J=new Je;q.position.set(F[0],0,F[1]),g.add(q),et.z(Dt(.82,.95,.34,9),"#8a82a0",0,.12,0,{v:.05}),et.z(Dt(.6,.74,1.25,8),"#b9b2c4",0,.8,0,{v:.06,onder:"#7a7290"}),et.z(Dt(.78,.72,.24,9),"#8a82a0",0,1.5,0);for(let ct=0;ct<6;ct++){let mt=ct/6*Be;et.z(ut(.24,.26,.24,.05),"#c9c2d4",Nt(mt)*.62,1.72,tt(mt)*.62)}if(et.z(ut(.3,.5,.1,.04),"#4a2c18",0,.62,.68),M(et.klaar(),q),b===0)J.z(Dt(.3,.36,.5,8),"#2a6ad0",0,.1,0),J.z(Pt(.34,2),"#3a8af0",0,.34,0),J.z(Dt(.17,.22,.95,8),"#3a8af0",0,.42,.5,{rx:te/2-.2}),J.z(cn(.2,.07,12,6),"#ffc233",0,.52,.96,{rx:-.2}),J.z(Pt(.15,1),"#9ae0ff",0,.7,-.1,{gloei:.6});else if(b===1){J.z(Dt(.1,.14,.7,6),"#3f9a44",0,.2,0);for(let ct=0;ct<8;ct++){let mt=ct/8*Be;J.z(Pt(.24,1),ct%2?"#ff8ac8":"#ff5aa0",Nt(mt)*.38,.75+tt(mt)*.38,.2,{s:[1,1,.5]})}J.z(Dt(.24,.2,.34,10),"#ffd84a",0,.75,.3,{rx:te/2}),J.z(Pt(.17,1),"#5a2a10",0,.75,.45,{lijn:.4}),[-1,1].forEach(ct=>J.z(Pt(.2,1),"#55b04c",ct*.3,.15,0,{s:[1.3,.4,.8]}))}else if(b===2)J.z(Dt(.14,.2,.9,7),"#8a5228",0,.3,0),J.z(Pt(.22,1),"#d8342e",0,.85,.1);else{J.z(Dt(.34,.42,.3,8),"#5a34a8",0,.08,0),J.z(Ve(.3,.75,5),"#ffe27a",0,.66,0,{gloei:.7}),J.z(Ve(.3,.4,5),"#ffd23a",0,.16,0,{rx:te,gloei:.5});for(let ct=0;ct<4;ct++){let mt=ct*te/2;J.z(Ve(.1,.36,4),"#c48aff",Nt(mt)*.36,.3,tt(mt)*.36,{gloei:.6})}}let L=M(J.klaar(),q);L.position.y=1.62;let Et=null;if(b===2){let ct=new Je;for(let mt=0;mt<4;mt++){let Y=mt*te/2;ct.z(ut(.34,.95,.07,.03),mt%2?"#ffffff":"#7ae0c8",-tt(Y)*.55,Nt(Y)*.55,0,{rz:Y})}Et=M(ct.klaar(),L),Et.position.set(0,.85,.34)}return X[O]={g:q,kop:L,wiek:Et,soort:b,x:F[0],z:F[1],ri:0,wil:0,terug:0,t:N?0:9},X[O]}function at(O){let b=O.tekst,N=O.breed||(O.beeld?1.75:Math.max(1.5,.6+b.length*.44)),F=O.hoog||(O.beeld?1.6:1.12),q=new en,et=new Je;et.z(ut(N,F,.2,.1),O.rand||"#8a5228",0,0,0,{v:.03}),M(et.klaar(),q);let J=document.createElement("canvas"),L=t?90:150;J.width=Math.round(N*L),J.height=Math.round(F*L);let Et=J.getContext("2d"),ct=J.width,mt=J.height,Y=.07*L,W=.14*L;if(Et.fillStyle=O.rand||"#8a5228",Et.fillRect(0,0,ct,mt),Et.fillStyle=O.beeld?"#fffaf0":"#fff2d4",Et.beginPath(),Et.moveTo(Y+W,Y),Et.arcTo(ct-Y,Y,ct-Y,mt-Y,W),Et.arcTo(ct-Y,mt-Y,Y,mt-Y,W),Et.arcTo(Y,mt-Y,Y,Y,W),Et.arcTo(Y,Y,ct-Y,Y,W),Et.fill(),O.beeld){let w=O.beeld.naturalWidth||O.beeld.width,y=O.beeld.naturalHeight||O.beeld.height,G=Math.min((ct-2*Y)*.95/w,(mt-2*Y)*.95/y);Et.drawImage(O.beeld,ct/2-w*G/2,mt/2-y*G/2,w*G,y*G)}else{Et.fillStyle="#2a1838",Et.textAlign="center",Et.textBaseline="alphabetic";let w=mt*.72;do Et.font="700 "+w+"px Andika, sans-serif",w-=2;while(Et.measureText(b).width>ct*.86);Et.fillText(b,ct/2,mt/2+w*.32)}let Q=new oi(J);Q.colorSpace=on,t?(Q.generateMipmaps=!1,Q.minFilter=Xe):Q.anisotropy=4;let H=new Re(new _n(N*.96,F*.96),new bn({map:Q}));return H.position.z=.112,q.add(H),q.rotation.x=-a*.8,q.br=N,q}let dt=[],nt=[],_t=[];function pt(O){let b=new en,N=new en,F=O.groot?1.5:1,q=x.k;if(b.add(N),!o){let J=new Je;J.z(Te(Pt(.78,3),.07,.8,Mt()*9),q[0],0,.62,0,{s:[1.06,.86,1],onder:q[1],zacht:1}),J.z(Te(Dt(.86,1.02,.2,14),.06),q[1],0,.1,0,{zacht:1});for(let L=0;L<6;L++){let Et=L*1.05+.3;J.z(Pt(.15+Mt()*.08,1),q[1],Nt(Et)*.86,.1,tt(Et)*.84,{s:[1,.6,1]})}[-1,1].forEach(L=>{J.z(Pt(.21,2),"#ffffff",L*.28,.86,.6),J.z(Pt(.11,1),"#1a0f22",L*.25,.86,.78,{lijn:0}),J.z(Pt(.04,1),"#ffffff",L*.22,.91,.86,{lijn:0}),J.z(Pt(.1,1),q[0],L*.42,1.34,0,{onder:q[1]}),J.z(Dt(.04,.06,.3,5),q[1],L*.36,1.2,0,{rz:-L*.4})}),J.z(Pt(.2,1),"#3a1030",0,.48,.7,{s:[1.3,.55,.5],lijn:.4}),J.z(Pt(.1,1),"#ff8ab0",0,.42,.76,{s:[1.3,.5,.5],lijn:0}),J.z(Pt(.14,1),"#ffffff",-.4,1.06,.3,{s:[1,.6,.6],lijn:0,gloei:.3}),o=J.klaar()}M(o,N),N.scale.setScalar(F),b.visible=!1,g.add(b);let et=Object.assign({g:b,b:N,d:-2,wil:99,v:.8,G:F,maat:1,wip:0,duw:0,t:Mt()*5,giechel:0,licht:0},O);return(O.tekst||O.beeld)&&St(et,O),dt.push(et),et}function St(O,b){return O.bord&&R(O.bord),O.bord=at(b),O.g.add(O.bord),O.bordT=0,O}let Bt=new be,se=170,ve=new Float32Array(se*3),U=new Float32Array(se*3),Gt=[],re=new Ft;for(let O=0;O<se;O++)Gt.push({l:0}),ve[O*3+1]=-99;Bt.setAttribute("position",new Ce(ve,3)),Bt.setAttribute("color",new Ce(U,3));let le=new ki(Bt,new es({size:.26,vertexColors:!0,transparent:!0}));le.frustumCulled=!1,g.add(le);let kt=0,ce=(O,b,N,F,q,et)=>{for(let J=0;J<q;J++){let L=Gt[kt=(kt+1)%se],Et=Mt()*Be,ct=et*(.3+Mt()*.8);re.set(Array.isArray(F)?F[Mt()*F.length|0]:F),Object.assign(L,{l:.5+Mt()*.5,x:O,y:b,z:N,vx:Nt(Et)*ct,vz:tt(Et)*ct,vy:2+Mt()*3.6}),U[kt*3]=re.r,U[kt*3+1]=re.g,U[kt*3+2]=re.b}},st=Pt(.2,1),$t=rx.map(O=>new bn({color:O}));function Zt(O,b,N){let F=X[O];if(!F){N&&N();return}let q=b.g.position.x-F.x,et=b.g.position.z-F.z;F.wil=Math.atan2(q,et),F.ri=F.wil,F.terug=1;let J=new Re(st,$t[F.soort]);g.add(J),nt.push({m:J,d:b,u:0,x:F.x+tt(F.wil)*.6,y:2.1,z:F.z+Nt(F.wil)*.6,s:F.soort,klap:N,duur:De(he(q,et)/15,.22,.5)}),ce(F.x+tt(F.wil)*.8,2.1,F.z+Nt(F.wil)*.8,[rx[F.soort],"#ffffff"],6,1.2)}function Fe(O,b){let N=dt.indexOf(O);if(N<0)return;dt.splice(N,1);let F=O.g.position.x,q=O.g.position.z;if(ce(F,.9,q,[O.kleur?O.kleur[0]:x.k[0],x.k[1],"#ffffff","#ffe27a"],O.groot?60:36,3.6),R(O.g),O.dood=1,b){let et=document.createElement("canvas"),J=t?128:220,L=b.naturalWidth||b.width,Et=b.naturalHeight||b.height,ct=J/Math.max(L,Et);et.width=Math.round(L*ct),et.height=Math.round(Et*ct),et.getContext("2d").drawImage(b,0,0,et.width,et.height);let mt=new oi(et);mt.colorSpace=on,t&&(mt.generateMipmaps=!1,mt.minFilter=Xe);let Y=1.7,W=new Re(new _n(Y*et.width/J,Y*et.height/J),new bn({map:mt,alphaTest:.4,side:Tn})),Q=new en;W.position.y=Y*.5,Q.add(W),Q.position.set(F,.2,q),Q.rotation.x=-a*.6,g.add(Q),_t.push({g:Q,d:Math.max(0,O.d),t:0,x:F,z:q})}V.juich=1.5}function yt(){dt.splice(0).forEach(O=>R(O.g)),_t.splice(0).forEach(O=>R(O.g)),nt.splice(0).forEach(O=>g.remove(O.m))}let Xt={S:V,cam:r,klodders:dt,torens:X,vrij:_t,bouw:z,toren:$,klodder:pt,bordje:St,schiet:Zt,bevrijd:Fe,leeg:yt,vonk:ce,A:()=>c,lang:()=>u,op:T,HEL:a,maat(O,b,N,F){s.setPixelRatio(N),s.setSize(O,b,!1),r.aspect=O/b,r.updateProjectionMatrix();let q=[],et=new I,J=new I;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(mt=>{q.push([mt[0]*(c.hx+.7),0,mt[1]*(c.hz+.7)])}),q.push([0,2.4,-c.hz]);let L=0,Et=0,ct=[9,9];for(let mt=10;mt<90;mt+=.35){for(let Y=0;Y<8;Y++){J.set(Et,0,L),r.position.set(Et,mt*tt(a),L+mt*Nt(a)),r.lookAt(J),r.updateMatrixWorld();let W=9,Q=-9,H=9,w=-9;q.forEach(Z=>{et.set(Z[0],Z[1],Z[2]).project(r),W=Math.min(W,et.x),Q=Math.max(Q,et.x),H=Math.min(H,et.y),w=Math.max(w,et.y)});let y=F.x0+F.x1-1,G=1-(F.y0+F.y1);Et+=((W+Q)/2-y)*mt*.3*r.aspect,L-=((H+w)/2-G)*mt*.36,ct=[Q-W,w-H]}if(ct[0]<=2*(F.x1-F.x0)&&ct[1]<=2*(F.y1-F.y0))break}},scherm(O,b,N){let F=new I(O,b,N).project(r);return[F.x,F.y]},bordPlek(O){let b=O.g.position;return Xt.scherm(b.x,2.25*O.G,b.z)},stap(O){f+=O,je.tijd.value+=O,p&&(p.position.x=tt(f*.08)*.8,p.position.y=tt(f*.3)*.12),V.juich-=O,jr(A,O,f,0,V.juich>0?"juich":V.zwaai>f?"zwaai":null),X.forEach(b=>{b.t+=O,b.ri=zt(b.ri,b.wil,O*6),b.kop.rotation.y=b.ri,b.terug=Math.max(0,b.terug-O*4),b.kop.position.y=1.62+tt(f*2+b.x)*.03,b.kop.position.x=-tt(b.ri)*b.terug*.25,b.kop.position.z=-Nt(b.ri)*b.terug*.25,b.wiek&&(b.wiek.rotation.z+=O*(1.6+b.terug*16));let N=De(b.t/.4,0,1),F=1+2.7*Math.pow(N-1,3)+1.7*Math.pow(N-1,2);b.g.scale.setScalar(b.t<.4?.6+.4*F:1)}),dt.sort((b,N)=>N.d-b.d),dt.forEach((b,N)=>{b.t+=O;let F=N?dt[N-1].d-(b.ruim||3.1):99,q=Math.min(b.wil,F,u-1.5),et=b.d<q-.05;if(b.loop=Pe(b.loop||0,et?1:0,Math.min(1,O*5)),b.d+=Math.min(Math.max(0,q-b.d),b.v*b.loop*O*(b.d<.8?2.2:1)),b.duw>0){let Y=Math.min(b.duw,O*4);b.duw-=Y,b.d=Math.max(.6,b.d-Y*.5)}let J=T(b.d);b.g.position.set(J[0],0,J[1]),b.g.visible=b.d>-.9,b.ri=b.ri==null?J[2]:zt(b.ri,b.loop>.3?J[2]*.55:0,O*4),b.b.rotation.y=b.ri,b.giechel=Math.max(0,b.giechel-O);let L=tt(b.t*(b.loop>.3?7:2.6)),Et=(b.loop>.3?.1:.035)+b.giechel*.14,ct=b.toon==null?1:b.toon;b.maatT=Pe(b.maatT==null?1:b.maatT,b.maat,Math.min(1,O*7)),b.wip=Math.max(0,b.wip-O*3);let mt=b.G*b.maatT*De((b.d+1.2)/1.2,.05,1);if(b.b.scale.set(mt*(1+L*Et+b.wip*.25),mt*(1-L*Et-b.wip*.22),mt*(1+L*Et+b.wip*.25)),b.b.position.y=Math.abs(tt(b.t*3.5))*.1*b.loop+Math.abs(tt(b.giechel*16))*.22*Math.min(1,b.giechel*2),b.b.rotation.z=b.giechel?tt(f*30)*.08*b.giechel:0,b.bord){b.bordT+=O;let Y=De(b.bordT/.35,0,1)*De((b.d+.4)/1.1,0,1);b.bord.visible=Y>.02,b.bord.scale.setScalar(Math.max(.01,Y*(c.hx<7?b.sleutel?1.12:1.3:1.12)*(1+(b.licht?.07+.05*tt(f*6):0))*(b.groot?1.2:1))),b.bord.position.set(0,1.55*b.G*b.maatT+(c.hx<7?.95:.82)+tt(b.t*2.2)*.05,.1),b.bord.rotation.z=tt(b.t*2.1)*.035}});for(let b=nt.length-1;b>=0;b--){let N=nt[b];N.u+=O/N.duur;let F=N.d.g.position,q=Math.min(1,N.u);N.m.position.set(Pe(N.x,F.x,q),Pe(N.y,.8,q)+tt(q*te)*1.5,Pe(N.z,F.z,q)),N.m.scale.setScalar(1+.3*tt(f*40)),q>=1&&(g.remove(N.m),nt.splice(b,1),N.d.dood||(N.d.wip=1,N.d.duw=.5,ce(F.x,1,F.z,N.s===0?["#5ac8ff","#bfeaff","#ffffff"]:N.s===1?["#ff8ac8","#ffd0e8","#ffe27a"]:N.s===2?["#e8fff4","#9af0d8","#ffffff"]:["#ffdc4a","#fff6c0","#c48aff"],15,2.4)),N.klap&&N.klap())}for(let b=_t.length-1;b>=0;b--){let N=_t[b];N.t+=O,N.t>.7&&(N.d+=O*6.5);let F=T(Math.min(N.d,u)),q=De((N.t-.7)*3,0,1),et=Math.abs(tt(N.t*7));N.g.position.set(Pe(N.x,F[0],q),.15+et*.55+(N.t<.7?tt(N.t/.7*te)*1.3:0),Pe(N.z,F[1],q)),N.g.rotation.z=tt(N.t*7)*.12;let J=N.t<.35?N.t/.35:N.d>u-1.2?De((u-N.d+.3)/1.4,0,1):1;N.g.scale.setScalar(Math.max(.01,J)),N.d>=u&&(ce(F[0],1,F[1],["#ffe27a","#ffffff","#7cff9a"],14,2),R(N.g),_t.splice(b,1))}for(let b=0;b<se;b++){let N=Gt[b];N.l>0?(N.l-=O,N.vy-=12*O,N.x+=N.vx*O,N.y+=N.vy*O,N.z+=N.vz*O,N.y<.08&&(N.y=.08,N.vy*=-.4),ve[b*3]=N.x,ve[b*3+1]=N.y,ve[b*3+2]=N.z):ve[b*3+1]=-99}Bt.attributes.position.needsUpdate=!0,Bt.attributes.color.needsUpdate=!0},teken(){s.render(g,r)}},zt=(O,b,N)=>{let F=(b-O)%Be;return F>te&&(F-=Be),F<-te&&(F+=Be),O+F*Math.min(1,N)};return Xt}window.LS=window.LS||{};window.LS.Drie={maak:Qg,maakArena:ex,maakWacht:ax,oud:!1};})();
