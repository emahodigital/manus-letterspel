/* three.js, (c) three.js authors, MIT: https://threejs.org/license */
(()=>{var nx=Object.defineProperty;var ix=(s,t)=>{for(var e in t)nx(s,e,{get:t[e],enumerable:!0})};var er={};ix(er,{ACESFilmicToneMapping:()=>Vu,AddEquation:()=>Qs,AddOperation:()=>zd,AdditiveAnimationBlendMode:()=>Qu,AdditiveBlending:()=>Nu,AgXToneMapping:()=>Wu,AlphaFormat:()=>$u,AlwaysCompare:()=>nf,AlwaysDepth:()=>Io,AlwaysStencilFunc:()=>Zd,AmbientLight:()=>Sl,AnimationAction:()=>Ll,AnimationClip:()=>Zs,AnimationLoader:()=>qh,AnimationMixer:()=>ru,AnimationObjectGroup:()=>su,AnimationUtils:()=>Xh,ArcCurve:()=>Ko,ArrayCamera:()=>Rl,ArrowHelper:()=>Au,AttachedBindMode:()=>Ah,Audio:()=>Il,AudioAnalyser:()=>iu,AudioContext:()=>Za,AudioListener:()=>eu,AudioLoader:()=>Qh,AxesHelper:()=>Eu,BackSide:()=>Mn,BasicDepthPacking:()=>qd,BasicShadowMap:()=>tg,BatchedMesh:()=>Wo,BezierInterpolant:()=>_l,Bone:()=>Ea,BooleanKeyframeTrack:()=>ji,Box2:()=>Dl,Box3:()=>An,Box3Helper:()=>wu,BoxGeometry:()=>Hs,BoxHelper:()=>bu,BufferAttribute:()=>Ie,BufferGeometry:()=>ye,BufferGeometryLoader:()=>El,ByteType:()=>Yu,Cache:()=>Oi,Camera:()=>Ur,CameraHelper:()=>Su,CanvasTexture:()=>Ki,CapsuleGeometry:()=>Ar,CatmullRomCurve3:()=>ys,CineonToneMapping:()=>ku,CircleGeometry:()=>Yo,ClampToEdgeWrapping:()=>$n,Clock:()=>hu,Color:()=>Mt,ColorKeyframeTrack:()=>Ha,ColorManagement:()=>Be,Compatibility:()=>zg,CompressedArrayTexture:()=>kh,CompressedCubeTexture:()=>Vh,CompressedTexture:()=>Tr,CompressedTextureLoader:()=>Yh,ConeGeometry:()=>Xs,ConstantAlphaFactor:()=>Ud,ConstantColorFactor:()=>Dd,Controls:()=>Cu,CubeCamera:()=>zr,CubeDepthTexture:()=>Ca,CubeReflectionMapping:()=>wi,CubeRefractionMapping:()=>ts,CubeTexture:()=>Vs,CubeTextureLoader:()=>Zh,CubicBezierCurve:()=>Pa,CubicBezierCurve3:()=>$o,CubicInterpolant:()=>gl,CullFaceBack:()=>Du,CullFaceFront:()=>xd,CullFaceFrontBack:()=>Qm,CullFaceNone:()=>gd,Curve:()=>oi,CurvePath:()=>Qo,CustomBlending:()=>vd,CustomToneMapping:()=>Hu,CylinderGeometry:()=>Ws,Cylindrical:()=>fu,Data3DTexture:()=>vr,DataArrayTexture:()=>_r,DataTexture:()=>En,DataTextureLoader:()=>Jh,DataUtils:()=>Iu,DecrementStencilOp:()=>gg,DecrementWrapStencilOp:()=>_g,DefaultLoadingManager:()=>lp,DepthFormat:()=>zi,DepthStencilFormat:()=>Vi,DepthTexture:()=>$i,DetachedBindMode:()=>Bd,DirectionalLight:()=>Ts,DirectionalLightHelper:()=>Mu,DiscreteInterpolant:()=>xl,DodecahedronGeometry:()=>Zo,DoubleSide:()=>Fn,DstAlphaFactor:()=>Rd,DstColorFactor:()=>Id,DynamicCopyUsage:()=>Lg,DynamicDrawUsage:()=>sf,DynamicReadUsage:()=>Cg,EdgesGeometry:()=>Jo,EllipseCurve:()=>Er,EqualCompare:()=>$d,EqualDepth:()=>Lo,EqualStencilFunc:()=>Sg,EquirectangularReflectionMapping:()=>kr,EquirectangularRefractionMapping:()=>Vr,Euler:()=>jn,EventDispatcher:()=>ai,ExternalTexture:()=>Ia,ExtrudeGeometry:()=>Ms,FileLoader:()=>bi,Float16BufferAttribute:()=>Fh,Float32BufferAttribute:()=>Wt,FloatType:()=>Rn,Fog:()=>Bo,FogExp2:()=>zo,FramebufferTexture:()=>Gh,FrontSide:()=>ki,Frustum:()=>Ji,FrustumArray:()=>Ra,GLBufferAttribute:()=>cu,GLSL1:()=>Ng,GLSL3:()=>rf,GreaterCompare:()=>jd,GreaterDepth:()=>No,GreaterEqualCompare:()=>ef,GreaterEqualDepth:()=>Do,GreaterEqualStencilFunc:()=>Ag,GreaterStencilFunc:()=>wg,GridHelper:()=>vu,Group:()=>mn,HTMLTexture:()=>Hh,HalfFloatType:()=>Ti,HemisphereLight:()=>ws,HemisphereLightHelper:()=>_u,IcosahedronGeometry:()=>Cr,ImageBitmapLoader:()=>jh,ImageLoader:()=>Js,ImageUtils:()=>Oo,IncrementStencilOp:()=>mg,IncrementWrapStencilOp:()=>xg,InstancedBufferAttribute:()=>di,InstancedBufferGeometry:()=>Or,InstancedInterleavedBuffer:()=>Al,InstancedMesh:()=>Ho,Int16BufferAttribute:()=>Nh,Int32BufferAttribute:()=>Uh,Int8BufferAttribute:()=>Ph,IntType:()=>Fl,InterleavedBuffer:()=>Bs,InterleavedBufferAttribute:()=>gs,Interpolant:()=>bs,InterpolateBezier:()=>Eh,InterpolateDiscrete:()=>ya,InterpolateLinear:()=>Fo,InterpolateSmooth:()=>wo,InterpolationSamplingMode:()=>Og,InterpolationSamplingType:()=>Fg,InvertStencilOp:()=>vg,KeepStencilOp:()=>To,KeyframeTrack:()=>ti,LOD:()=>Go,LatheGeometry:()=>il,Layers:()=>yr,LessCompare:()=>Kd,LessDepth:()=>Po,LessEqualCompare:()=>tf,LessEqualDepth:()=>gr,LessEqualStencilFunc:()=>bg,LessStencilFunc:()=>Mg,Light:()=>Gi,LightProbe:()=>wl,LightShadow:()=>Nr,Line:()=>Bi,Line3:()=>pu,LineBasicMaterial:()=>Nn,LineCurve:()=>La,LineCurve3:()=>jo,LineDashedMaterial:()=>ml,LineLoop:()=>Xo,LineSegments:()=>pi,LinearFilter:()=>qe,LinearInterpolant:()=>Va,LinearMipMapLinearFilter:()=>rg,LinearMipMapNearestFilter:()=>sg,LinearMipmapLinearFilter:()=>es,LinearMipmapNearestFilter:()=>qu,LinearSRGBColorSpace:()=>Sa,LinearToneMapping:()=>Bu,LinearTransfer:()=>ba,Loader:()=>Bn,LoaderUtils:()=>Ya,LoadingManager:()=>Xa,LoopOnce:()=>Gd,LoopPingPong:()=>Vd,LoopRepeat:()=>kd,MOUSE:()=>$m,Material:()=>yn,MaterialBlending:()=>eg,MaterialLoader:()=>Tl,MathUtils:()=>sp,Matrix2:()=>du,Matrix3:()=>Re,Matrix4:()=>Te,MaxEquation:()=>bd,Mesh:()=>Le,MeshBasicMaterial:()=>Qn,MeshDepthMaterial:()=>Ga,MeshDistanceMaterial:()=>ka,MeshLambertMaterial:()=>dl,MeshMatcapMaterial:()=>pl,MeshNormalMaterial:()=>fl,MeshPhongMaterial:()=>ul,MeshPhysicalMaterial:()=>hl,MeshStandardMaterial:()=>Ba,MeshToonMaterial:()=>Pr,MinEquation:()=>Sd,MirroredRepeatWrapping:()=>va,MixOperation:()=>Od,MultiplyBlending:()=>Fu,MultiplyOperation:()=>Ja,NearestFilter:()=>$e,NearestMipMapLinearFilter:()=>ig,NearestMipMapNearestFilter:()=>ng,NearestMipmapLinearFilter:()=>Ul,NearestMipmapNearestFilter:()=>Ka,NeutralToneMapping:()=>Xu,NeverCompare:()=>Jd,NeverDepth:()=>Co,NeverStencilFunc:()=>yg,NoBlending:()=>js,NoColorSpace:()=>is,NoNormalPacking:()=>hg,NoToneMapping:()=>mi,NormalAnimationBlendMode:()=>_c,NormalBlending:()=>Gr,NormalGAPacking:()=>fg,NormalRGPacking:()=>ug,NotEqualCompare:()=>Qd,NotEqualDepth:()=>Uo,NotEqualStencilFunc:()=>Tg,NumberKeyframeTrack:()=>Lr,Object3D:()=>Je,ObjectLoader:()=>$h,ObjectSpaceNormalMap:()=>Yd,OctahedronGeometry:()=>Oa,OneFactor:()=>Td,OneMinusConstantAlphaFactor:()=>Fd,OneMinusConstantColorFactor:()=>Nd,OneMinusDstAlphaFactor:()=>Cd,OneMinusDstColorFactor:()=>Pd,OneMinusSrcAlphaFactor:()=>zu,OneMinusSrcColorFactor:()=>Ed,OrthographicCamera:()=>Fr,PCFShadowMap:()=>$s,PCFSoftShadowMap:()=>_d,PMREMGenerator:()=>bc,Path:()=>qs,PerspectiveCamera:()=>on,Plane:()=>yi,PlaneGeometry:()=>Un,PlaneHelper:()=>Tu,PointLight:()=>Ml,PointLightHelper:()=>xu,Points:()=>_s,PointsMaterial:()=>ks,PolarGridHelper:()=>yu,PolyhedronGeometry:()=>vs,PositionalAudio:()=>nu,PropertyBinding:()=>Ze,PropertyMixer:()=>Pl,QuadraticBezierCurve:()=>Da,QuadraticBezierCurve3:()=>Na,Quaternion:()=>gn,QuaternionKeyframeTrack:()=>Dr,QuaternionLinearInterpolant:()=>vl,R11_EAC_Format:()=>Jl,RED_GREEN_RGTC2_Format:()=>io,RED_RGTC1_Format:()=>mc,REVISION:()=>md,RG11_EAC_Format:()=>no,RGBADepthPacking:()=>og,RGBAFormat:()=>Cn,RGBAIntegerFormat:()=>kl,RGBA_ASTC_10x10_Format:()=>cc,RGBA_ASTC_10x5_Format:()=>ac,RGBA_ASTC_10x6_Format:()=>oc,RGBA_ASTC_10x8_Format:()=>lc,RGBA_ASTC_12x10_Format:()=>hc,RGBA_ASTC_12x12_Format:()=>uc,RGBA_ASTC_4x4_Format:()=>jl,RGBA_ASTC_5x4_Format:()=>Ql,RGBA_ASTC_5x5_Format:()=>tc,RGBA_ASTC_6x5_Format:()=>ec,RGBA_ASTC_6x6_Format:()=>nc,RGBA_ASTC_8x5_Format:()=>ic,RGBA_ASTC_8x6_Format:()=>sc,RGBA_ASTC_8x8_Format:()=>rc,RGBA_BPTC_Format:()=>fc,RGBA_ETC2_EAC_Format:()=>Zl,RGBA_PVRTC_2BPPV1_Format:()=>Xl,RGBA_PVRTC_4BPPV1_Format:()=>Wl,RGBA_S3TC_DXT1_Format:()=>Qa,RGBA_S3TC_DXT3_Format:()=>to,RGBA_S3TC_DXT5_Format:()=>eo,RGBDepthPacking:()=>lg,RGBFormat:()=>ju,RGBIntegerFormat:()=>ag,RGB_BPTC_SIGNED_Format:()=>dc,RGB_BPTC_UNSIGNED_Format:()=>pc,RGB_ETC1_Format:()=>ql,RGB_ETC2_Format:()=>Yl,RGB_PVRTC_2BPPV1_Format:()=>Hl,RGB_PVRTC_4BPPV1_Format:()=>Vl,RGB_S3TC_DXT1_Format:()=>ja,RGDepthPacking:()=>cg,RGFormat:()=>As,RGIntegerFormat:()=>Gl,RawShaderMaterial:()=>za,Ray:()=>xs,Raycaster:()=>Ks,RectAreaLight:()=>bl,RedFormat:()=>Bl,RedIntegerFormat:()=>$a,ReinhardToneMapping:()=>Gu,RenderObjectRefreshType:()=>Bg,RenderTarget:()=>Aa,RenderTarget3D:()=>au,RepeatWrapping:()=>_a,ReplaceStencilOp:()=>pg,ReverseSubtractEquation:()=>Md,RingGeometry:()=>sl,SIGNED_R11_EAC_Format:()=>Kl,SIGNED_RED_GREEN_RGTC2_Format:()=>xc,SIGNED_RED_RGTC1_Format:()=>gc,SIGNED_RG11_EAC_Format:()=>$l,SRGBColorSpace:()=>pn,SRGBTransfer:()=>Ye,Scene:()=>ms,ShaderChunk:()=>Ne,ShaderLib:()=>Hi,ShaderMaterial:()=>xn,ShadowMaterial:()=>cl,Shape:()=>Si,ShapeGeometry:()=>rl,ShapePath:()=>Ru,ShapeUtils:()=>Mi,ShortType:()=>Zu,Skeleton:()=>Vo,SkeletonHelper:()=>gu,SkinnedMesh:()=>ko,Source:()=>Rh,Sphere:()=>vn,SphereGeometry:()=>Ys,Spherical:()=>uu,SphericalHarmonics3:()=>qa,SplineCurve:()=>Ua,SpotLight:()=>yl,SpotLightHelper:()=>mu,Sprite:()=>wr,SpriteMaterial:()=>Gs,SrcAlphaFactor:()=>Ou,SrcAlphaSaturateFactor:()=>Ld,SrcColorFactor:()=>Ad,StaticCopyUsage:()=>Pg,StaticDrawUsage:()=>vc,StaticReadUsage:()=>Rg,StereoCamera:()=>tu,StreamCopyUsage:()=>Dg,StreamDrawUsage:()=>Eg,StreamReadUsage:()=>Ig,StringKeyframeTrack:()=>Qi,SubtractEquation:()=>yd,SubtractiveBlending:()=>Uu,TOUCH:()=>jm,TangentSpaceNormalMap:()=>ns,TetrahedronGeometry:()=>al,Texture:()=>fn,TextureLoader:()=>Kh,TextureSource:()=>fi,TextureUtils:()=>Pu,Timer:()=>Cl,TimestampQuery:()=>Ug,TorusGeometry:()=>Ir,TorusKnotGeometry:()=>ol,Triangle:()=>zs,TriangleFanDrawMode:()=>Xd,TriangleStripDrawMode:()=>Wd,TrianglesDrawMode:()=>Hd,TubeGeometry:()=>Ss,UVMapping:()=>Nl,Uint16BufferAttribute:()=>Sr,Uint32BufferAttribute:()=>br,Uint8BufferAttribute:()=>Lh,Uint8ClampedBufferAttribute:()=>Dh,Uniform:()=>ou,UniformsGroup:()=>lu,UniformsLib:()=>$t,UniformsUtils:()=>op,UnsignedByteType:()=>ei,UnsignedInt101111Type:()=>Ku,UnsignedInt248Type:()=>tr,UnsignedInt5999Type:()=>Ju,UnsignedIntType:()=>gi,UnsignedShort4444Type:()=>Ol,UnsignedShort5551Type:()=>zl,UnsignedShortType:()=>Hr,VSMShadowMap:()=>Br,Vector2:()=>dt,Vector3:()=>C,Vector4:()=>Ve,VectorKeyframeTrack:()=>Wa,VideoFrameTexture:()=>Bh,VideoTexture:()=>qo,WebGL3DRenderTarget:()=>Ih,WebGLArrayRenderTarget:()=>Ch,WebGLCoordinateSystem:()=>ri,WebGLCubeRenderTarget:()=>ro,WebGLRenderTarget:()=>Xn,WebGLRenderer:()=>wc,WebGLUtils:()=>N0,WebGPUCoordinateSystem:()=>Fs,WebXRController:()=>Mr,WireframeGeometry:()=>ll,WrapAroundEnding:()=>Ma,ZeroCurvatureEnding:()=>Ns,ZeroFactor:()=>wd,ZeroSlopeEnding:()=>Us,ZeroStencilOp:()=>dg,createCanvasElement:()=>tp,error:()=>fe,getConsoleFunction:()=>Hg,log:()=>Ta,setConsoleFunction:()=>Vg,warn:()=>Zt,warnOnce:()=>zn});var md="188",$m={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},jm={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gd=0,Du=1,xd=2,Qm=3,tg=0,$s=1,_d=2,Br=3,ki=0,Mn=1,Fn=2,js=0,Gr=1,Nu=2,Uu=3,Fu=4,vd=5,eg=6,Qs=100,yd=101,Md=102,Sd=103,bd=104,wd=200,Td=201,Ad=202,Ed=203,Ou=204,zu=205,Rd=206,Cd=207,Id=208,Pd=209,Ld=210,Dd=211,Nd=212,Ud=213,Fd=214,Co=0,Io=1,Po=2,gr=3,Lo=4,Do=5,No=6,Uo=7,Ja=0,Od=1,zd=2,mi=0,Bu=1,Gu=2,ku=3,Vu=4,Hu=5,Wu=6,Xu=7,Ah="attached",Bd="detached",Nl=300,wi=301,ts=302,kr=303,Vr=304,_a=1e3,$n=1001,va=1002,$e=1003,Ka=1004,ng=1004,Ul=1005,ig=1005,qe=1006,qu=1007,sg=1007,es=1008,rg=1008,ei=1009,Yu=1010,Zu=1011,Hr=1012,Fl=1013,gi=1014,Rn=1015,Ti=1016,Ol=1017,zl=1018,tr=1020,Ju=35902,Ku=35899,$u=1021,ju=1022,Cn=1023,zi=1026,Vi=1027,Bl=1028,$a=1029,As=1030,Gl=1031,ag=1032,kl=1033,ja=33776,Qa=33777,to=33778,eo=33779,Vl=35840,Hl=35841,Wl=35842,Xl=35843,ql=36196,Yl=37492,Zl=37496,Jl=37488,Kl=37489,no=37490,$l=37491,jl=37808,Ql=37809,tc=37810,ec=37811,nc=37812,ic=37813,sc=37814,rc=37815,ac=37816,oc=37817,lc=37818,cc=37819,hc=37820,uc=37821,fc=36492,dc=36494,pc=36495,mc=36283,gc=36284,io=36285,xc=36286,Gd=2200,kd=2201,Vd=2202,ya=2300,Fo=2301,wo=2302,Eh=2303,Ns=2400,Us=2401,Ma=2402,_c=2500,Qu=2501,Hd=0,Wd=1,Xd=2,qd=3200,og=3201,lg=3202,cg=3203,ns=0,Yd=1,is="",pn="srgb",Sa="srgb-linear",ba="linear",Ye="srgb",hg="",ug="rg",fg="ga",dg=0,To=7680,pg=7681,mg=7682,gg=7683,xg=34055,_g=34056,vg=5386,yg=512,Mg=513,Sg=514,bg=515,wg=516,Tg=517,Ag=518,Zd=519,Jd=512,Kd=513,$d=514,tf=515,jd=516,Qd=517,ef=518,nf=519,vc=35044,sf=35048,Eg=35040,Rg=35045,Cg=35049,Ig=35041,Pg=35046,Lg=35050,Dg=35042,Ng="100",rf="300 es",ri=2e3,Fs=2001,Ug={COMPUTE:"compute",RENDER:"render"},Fg={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Og={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},zg={TEXTURE_COMPARE:"depthTextureCompare"},Bg={NONE:0,SHARED:1,FULL:2};function sx(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Lp(s,t){let e=s.length;for(s.push(t);e>0;){let n=e-1>>1;if(s[n]<=t)break;s[e]=s[n],e=n}s[e]=t}function Dp(s){let t=s[0],e=s.pop(),n=s.length;if(n===0)return t;let i=0,r;for(;(r=2*i+1)<n&&(r+1<n&&s[r+1]<s[r]&&r++,!(s[r]>=e));)s[i]=s[r],i=r;return s[i]=e,t}var Gg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gg.Float16Array=Float16Array);function ma(s,t){return new Gg[s](t)}function kg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function wa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function tp(){let s=wa("canvas");return s.style.display="block",s}var Np={},Os=null;function Vg(s){Os=s}function Hg(){return Os}function Ta(...s){let t="THREE."+s.shift();Os?Os("log",t,...s):console.log(t,...s)}function Wg(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Zt(...s){s=Wg(s);let t="THREE."+s.shift();if(Os)Os("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function fe(...s){s=Wg(s);let t="THREE."+s.shift();if(Os)Os("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function zn(...s){let t=s.join(" ");t in Np||(Np[t]=!0,Zt(...s))}function Xg(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var qg={[Co]:Co,[Po]:No,[Lo]:Lo,[gr]:Do,[Io]:Io,[No]:Po,[Uo]:Uo,[Do]:gr},ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Up=1234567,mr=Math.PI/180,xr=180/Math.PI;function Ai(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[s&255]+Vn[s>>8&255]+Vn[s>>16&255]+Vn[s>>24&255]+"-"+Vn[t&255]+Vn[t>>8&255]+"-"+Vn[t>>16&15|64]+Vn[t>>24&255]+"-"+Vn[e&63|128]+Vn[e>>8&255]+"-"+Vn[e>>16&255]+Vn[e>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function we(s,t,e){return Math.max(t,Math.min(e,s))}function ep(s,t){return(s%t+t)%t}function rx(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function ax(s,t,e){return s!==t?(e-s)/(t-s):0}function Ao(s,t,e){return(1-e)*s+e*t}function ox(s,t,e,n){return Ao(s,t,1-Math.exp(-e*n))}function lx(s,t=1){return t-Math.abs(ep(s,t*2)-t)}function cx(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function hx(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function ux(s,t){return s+Math.floor(Math.random()*(t-s+1))}function fx(s,t){return s+Math.random()*(t-s)}function dx(s){return s*(.5-Math.random())}function px(s){s!==void 0&&(Up=s);let t=Up+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function mx(s){return s*mr}function gx(s){return s*xr}function xx(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function _x(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function yc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function vx(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),p=r((n-t)/2),d=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*d,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*d,o*c);break;case"ZYZ":s.set(l*d,l*p,o*h,o*c);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function af(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function np(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=af(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function ip(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=af(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var sp={DEG2RAD:mr,RAD2DEG:xr,generateUUID:Ai,clamp:we,euclideanModulo:ep,mapLinear:rx,inverseLerp:ax,lerp:Ao,damp:ox,pingpong:lx,smoothstep:cx,smootherstep:hx,randInt:ux,randFloat:fx,randFloatSpread:dx,seededRandom:px,degToRad:mx,radToDeg:gx,isPowerOfTwo:xx,ceilPowerOfTwo:_x,floorPowerOfTwo:yc,setQuaternionFromProperEuler:vx,normalize:ip,denormalize:np},up=class up{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};up.prototype.isVector2=!0;var dt=up,gn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],p=r[a+1],d=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==p||h!==d){let m=l*f+c*p+h*d+u*x;m<0&&(f=-f,p=-p,d=-d,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,l=l*g+f*o,c=c*g+p*o,h=h*g+d*o,u=u*g+x*o}else{l=l*g+f*o,c=c*g+p*o,h=h*g+d*o,u=u*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],p=r[a+2],d=r[a+3];return t[e]=o*d+h*u+l*p-c*f,t[e+1]=l*d+h*f+c*u-o*p,t[e+2]=c*d+h*p+o*f-l*u,t[e+3]=h*d-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),p=l(i/2),d=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fp=class fp{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vf.copy(this).projectOnVector(t),this.sub(vf)}reflect(t){return this.sub(vf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fp.prototype.isVector3=!0;var C=fp,vf=new C,Fp=new gn,dp=class dp{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],x=i[0],m=i[3],g=i[6],v=i[1],M=i[4],y=i[7],A=i[2],b=i[5],_=i[8];return r[0]=a*x+o*v+l*A,r[3]=a*m+o*M+l*b,r[6]=a*g+o*y+l*_,r[1]=c*x+h*v+u*A,r[4]=c*m+h*M+u*b,r[7]=c*g+h*y+u*_,r[2]=f*x+p*v+d*A,r[5]=f*m+p*M+d*b,r[8]=f*g+p*y+d*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,d=e*u+n*f+i*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yf.makeScale(t,e)),this}rotate(t){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yf.makeRotation(-t)),this}translate(t,e){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};dp.prototype.isMatrix3=!0;var Re=dp,yf=new Re,Op=new Re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zp=new Re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yx(){let s={enabled:!0,workingColorSpace:Sa,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ye&&(i.r=ps(i.r),i.g=ps(i.g),i.b=ps(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ye&&(i.r=xa(i.r),i.g=xa(i.g),i.b=xa(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===is?ba:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Sa]:{primaries:t,whitePoint:n,transfer:ba,toXYZ:Op,fromXYZ:zp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:n,transfer:Ye,toXYZ:Op,fromXYZ:zp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),s}var Be=yx();function ps(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function xa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Jr,Oo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Jr===void 0&&(Jr=wa("canvas")),Jr.width=t.width,Jr.height=t.height;let i=Jr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Jr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ps(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ps(e[n]/255)*255):e[n]=ps(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mx=0,fi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=Ai(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Mf(i[a].image)):r.push(Mf(i[a]))}else r=Mf(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Mf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Oo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var Rh=class extends fi{constructor(t=null){zn('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(t),this.isSource=!0}},Sx=0,Sf=new C,fn=class s extends ai{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=$n,i=$n,r=qe,a=es,o=Cn,l=ei,c=s.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=Ai(),this.name="",this.source=new fi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sf).x}get height(){return this.source.getSize(Sf).y}get depth(){return this.source.getSize(Sf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _a:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _a:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Nl;fn.DEFAULT_ANISOTROPY=1;var pp=class pp{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=we(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(p+1)/2,A=(g+1)/2,b=(h+f)/4,_=(u+x)/4,w=(d+m)/4;return M>y&&M>A?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=b/n,r=_/n):y>A?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=b/i,r=w/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=_/r,i=w/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-d)*(m-d)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-d)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pp.prototype.isVector4=!0;var Ve=pp,Aa=class extends ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new fi(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends Aa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},_r=class extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ch=class extends Xn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new _r(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},vr=class extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Ih=class extends Xn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new vr(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Lu=class Lu{constructor(t,e,n,i,r,a,o,l,c,h,u,f,p,d,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,p,d,x,m)}set(t,e,n,i,r,a,o,l,c,h,u,f,p,d,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=p,g[7]=d,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lu().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Kr.setFromMatrixColumn(t,0).length(),r=1/Kr.setFromMatrixColumn(t,1).length(),a=1/Kr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,d=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+d*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=d+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,d=c*h,x=c*u;e[0]=f+x*o,e[4]=d*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-d,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,d=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=d+p*o,e[1]=p+d*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*u,d=o*h,x=o*u;e[0]=l*h,e[4]=d*c-p,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=p*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,d=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=d*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+d,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,p=a*c,d=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=p*u-d,e[2]=d*u-p,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bx,t,wx)}lookAt(t,e,n){let i=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Cs.crossVectors(n,hi),Cs.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Cs.crossVectors(n,hi)),Cs.normalize(),Lc.crossVectors(hi,Cs),i[0]=Cs.x,i[4]=Lc.x,i[8]=hi.x,i[1]=Cs.y,i[5]=Lc.y,i[9]=hi.y,i[2]=Cs.z,i[6]=Lc.z,i[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],x=n[6],m=n[10],g=n[14],v=n[3],M=n[7],y=n[11],A=n[15],b=i[0],_=i[4],w=i[8],I=i[12],E=i[1],U=i[5],B=i[9],z=i[13],H=i[2],Z=i[6],tt=i[10],X=i[14],lt=i[3],j=i[7],ct=i[11],Ot=i[15];return r[0]=a*b+o*E+l*H+c*lt,r[4]=a*_+o*U+l*Z+c*j,r[8]=a*w+o*B+l*tt+c*ct,r[12]=a*I+o*z+l*X+c*Ot,r[1]=h*b+u*E+f*H+p*lt,r[5]=h*_+u*U+f*Z+p*j,r[9]=h*w+u*B+f*tt+p*ct,r[13]=h*I+u*z+f*X+p*Ot,r[2]=d*b+x*E+m*H+g*lt,r[6]=d*_+x*U+m*Z+g*j,r[10]=d*w+x*B+m*tt+g*ct,r[14]=d*I+x*z+m*X+g*Ot,r[3]=v*b+M*E+y*H+A*lt,r[7]=v*_+M*U+y*Z+A*j,r[11]=v*w+M*B+y*tt+A*ct,r[15]=v*I+M*z+y*X+A*Ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],d=t[3],x=t[7],m=t[11],g=t[15],v=l*p-c*f,M=o*p-c*u,y=o*f-l*u,A=a*p-c*h,b=a*f-l*h,_=a*u-o*h;return e*(x*v-m*M+g*y)-n*(d*v-m*A+g*b)+i*(d*M-x*A+g*_)-r*(d*y-x*b+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],d=t[12],x=t[13],m=t[14],g=t[15],v=e*o-n*a,M=e*l-i*a,y=e*c-r*a,A=n*l-i*o,b=n*c-r*o,_=i*c-r*l,w=h*x-u*d,I=h*m-f*d,E=h*g-p*d,U=u*m-f*x,B=u*g-p*x,z=f*g-p*m,H=v*z-M*B+y*U+A*E-b*I+_*w;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/H;return t[0]=(o*z-l*B+c*U)*Z,t[1]=(i*B-n*z-r*U)*Z,t[2]=(x*_-m*b+g*A)*Z,t[3]=(f*b-u*_-p*A)*Z,t[4]=(l*E-a*z-c*I)*Z,t[5]=(e*z-i*E+r*I)*Z,t[6]=(m*y-d*_-g*M)*Z,t[7]=(h*_-f*y+p*M)*Z,t[8]=(a*B-o*E+c*w)*Z,t[9]=(n*E-e*B-r*w)*Z,t[10]=(d*b-x*y+g*v)*Z,t[11]=(u*y-h*b-p*v)*Z,t[12]=(o*I-a*U-l*w)*Z,t[13]=(e*U-n*I+i*w)*Z,t[14]=(x*M-d*A-m*v)*Z,t[15]=(h*A-u*M+f*v)*Z,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,d=r*u,x=a*h,m=a*u,g=o*u,v=l*c,M=l*h,y=l*u,A=n.x,b=n.y,_=n.z;return i[0]=(1-(x+g))*A,i[1]=(p+y)*A,i[2]=(d-M)*A,i[3]=0,i[4]=(p-y)*b,i[5]=(1-(f+g))*b,i[6]=(m+v)*b,i[7]=0,i[8]=(d+M)*_,i[9]=(m-v)*_,i[10]=(1-(f+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Kr.set(i[0],i[1],i[2]).length(),o=Kr.set(i[4],i[5],i[6]).length(),l=Kr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Li.copy(this);let c=1/a,h=1/o,u=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=h,Li.elements[5]*=h,Li.elements[6]*=h,Li.elements[8]*=u,Li.elements[9]*=u,Li.elements[10]*=u,e.setFromRotationMatrix(Li),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=ri,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),p=(n+i)/(n-i),d,x;if(l)d=r/(a-r),x=a*r/(a-r);else if(o===ri)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Fs)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=ri,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),p=-(n+i)/(n-i),d,x;if(l)d=1/(a-r),x=a/(a-r);else if(o===ri)d=-2/(a-r),x=-(a+r)/(a-r);else if(o===Fs)d=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Lu.prototype.isMatrix4=!0;var Te=Lu,Kr=new C,Li=new Te,bx=new C(0,0,0),wx=new C(1,1,1),Cs=new C,Lc=new C,hi=new C,Bp=new Te,Gp=new gn,jn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gp.setFromEuler(this),this.setFromQuaternion(Gp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tx=0,kp=new C,$r=new gn,os=new Te,Dc=new C,ho=new C,Ax=new C,Ex=new gn,Vp=new C(1,0,0),Hp=new C(0,1,0),Wp=new C(0,0,1),Xp={type:"added"},Rx={type:"removed"},jr={type:"childadded",child:null},bf={type:"childremoved",child:null},wf=!0,Tf=!0,Je=class s extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new C,e=new jn,n=new gn,i=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Te},normalMatrix:{value:new Re}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=wf,this.matrixWorldAutoUpdate=Tf,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $r.setFromAxisAngle(t,e),this.quaternion.multiply($r),this}rotateOnWorldAxis(t,e){return $r.setFromAxisAngle(t,e),this.quaternion.premultiply($r),this}rotateX(t){return this.rotateOnAxis(Vp,t)}rotateY(t){return this.rotateOnAxis(Hp,t)}rotateZ(t){return this.rotateOnAxis(Wp,t)}translateOnAxis(t,e){return kp.copy(t).applyQuaternion(this.quaternion),this.position.add(kp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vp,t)}translateY(t){return this.translateOnAxis(Hp,t)}translateZ(t){return this.translateOnAxis(Wp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dc.copy(t):Dc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(ho,Dc,this.up):os.lookAt(Dc,ho,this.up),this.quaternion.setFromRotationMatrix(os),i&&(os.extractRotation(i.matrixWorld),$r.setFromRotationMatrix(os),this.quaternion.premultiply($r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xp),jr.child=t,this.dispatchEvent(jr),jr.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rx),bf.child=t,this.dispatchEvent(bf),bf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xp),jr.child=t,this.dispatchEvent(jr),jr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,t,Ax),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,Ex,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tf=t}};Je.DEFAULT_UP=new C(0,1,0);var mn=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cx={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cx)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Yg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},sr={h:0,s:0,l:0};function Af(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Mt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Be.workingColorSpace){return this.r=t,this.g=e,this.b=n,Be.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Be.workingColorSpace){if(t=ep(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Af(a,r,t+1/3),this.g=Af(a,r,t),this.b=Af(a,r,t-1/3)}return Be.colorSpaceToWorking(this,i),this}setStyle(t,e=pn){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){let n=Yg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}copyLinearToSRGB(t){return this.r=xa(t.r),this.g=xa(t.g),this.b=xa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return Be.workingToColorSpace(Hn.copy(this),t),Math.round(we(Hn.r*255,0,255))*65536+Math.round(we(Hn.g*255,0,255))*256+Math.round(we(Hn.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.workingToColorSpace(Hn.copy(this),e);let n=Hn.r,i=Hn.g,r=Hn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Be.workingColorSpace){return Be.workingToColorSpace(Hn.copy(this),e),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=pn){Be.workingToColorSpace(Hn.copy(this),t);let e=Hn.r,n=Hn.g,i=Hn.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(sr),Di.s===0&&(Di.h=sr.h),sr.s===0&&(sr.h=Di.h);let n=Ao(Di.h,sr.h,e),i=Ao(Di.s,sr.s,e),r=Ao(Di.l,sr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new Mt;Mt.NAMES=Yg;var zo=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Mt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Bo=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Mt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ms=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ni=new C,ls=new C,Ef=new C,cs=new C,Qr=new C,ta=new C,qp=new C,Rf=new C,Cf=new C,If=new C,Pf=new Ve,Lf=new Ve,Df=new Ve,zs=class s{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ni.subVectors(t,e),i.cross(Ni);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Ni.subVectors(i,e),ls.subVectors(n,e),Ef.subVectors(t,e);let a=Ni.dot(Ni),o=Ni.dot(ls),l=Ni.dot(Ef),c=ls.dot(ls),h=ls.dot(Ef),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,d=(a*h-o*l)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cs.x),l.addScaledVector(a,cs.y),l.addScaledVector(o,cs.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Pf.setScalar(0),Lf.setScalar(0),Df.setScalar(0),Pf.fromBufferAttribute(t,e),Lf.fromBufferAttribute(t,n),Df.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Pf,r.x),a.addScaledVector(Lf,r.y),a.addScaledVector(Df,r.z),a}static isFrontFacing(t,e,n,i){return Ni.subVectors(n,e),ls.subVectors(t,e),Ni.cross(ls).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Ni.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Qr.subVectors(i,n),ta.subVectors(r,n),Rf.subVectors(t,n);let l=Qr.dot(Rf),c=ta.dot(Rf);if(l<=0&&c<=0)return e.copy(n);Cf.subVectors(t,i);let h=Qr.dot(Cf),u=ta.dot(Cf);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Qr,a);If.subVectors(t,r);let p=Qr.dot(If),d=ta.dot(If);if(d>=0&&p<=d)return e.copy(r);let x=p*c-l*d;if(x<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(ta,o);let m=h*d-p*u;if(m<=0&&u-h>=0&&p-d>=0)return qp.subVectors(r,i),o=(u-h)/(u-h+(p-d)),e.copy(i).addScaledVector(qp,o);let g=1/(m+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(Qr,a).addScaledVector(ta,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},An=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ui):Ui.fromBufferAttribute(r,a),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nc.copy(n.boundingBox)),Nc.applyMatrix4(t.matrixWorld),this.union(Nc)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(uo),Uc.subVectors(this.max,uo),ea.subVectors(t.a,uo),na.subVectors(t.b,uo),ia.subVectors(t.c,uo),!Nf(Ix,ea,na,ia,Uc)))return!1;Is.subVectors(na,ea),Ps.subVectors(ia,na),rr.subVectors(ea,ia);let e=[0,-Is.z,Is.y,0,-Ps.z,Ps.y,0,-rr.z,rr.y,Is.z,0,-Is.x,Ps.z,0,-Ps.x,rr.z,0,-rr.x,-Is.y,Is.x,0,-Ps.y,Ps.x,0,-rr.y,rr.x,0];return Nf(e,ea,na,ia,Uc)?(Fc.crossVectors(Is,Ps),e=[Fc.x,Fc.y,Fc.z],Nf(e,ea,na,ia,Uc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hs=[new C,new C,new C,new C,new C,new C,new C,new C],Ui=new C,Nc=new An,ea=new C,na=new C,ia=new C,Is=new C,Ps=new C,rr=new C,uo=new C,Uc=new C,Fc=new C,ar=new C,Ix=[1,0,0,0,1,0,0,0,1];function Nf(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ar.fromArray(s,r);let o=i.x*Math.abs(ar.x)+i.y*Math.abs(ar.y)+i.z*Math.abs(ar.z),l=t.dot(ar),c=e.dot(ar),h=n.dot(ar);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var _n=new C,Oc=new dt,Px=0,Ie=class extends ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Px++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vc,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?af(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Oc.fromBufferAttribute(this,e),Oc.applyMatrix3(t),this.setXY(e,Oc.x,Oc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix3(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):np(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ip(t,this.array)}},Ph=class extends Ie{constructor(t,e,n){super(new Int8Array(t),e,n)}},Lh=class extends Ie{constructor(t,e,n){super(new Uint8Array(t),e,n)}},Dh=class extends Ie{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},Nh=class extends Ie{constructor(t,e,n){super(new Int16Array(t),e,n)}},Sr=class extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Uh=class extends Ie{constructor(t,e,n){super(new Int32Array(t),e,n)}},br=class extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Fh=class extends Ie{constructor(t,e,n){typeof Float16Array<"u"?super(new Float16Array(t),e,n):(zn("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(t),e,n)),this.isFloat16BufferAttribute=!0}},Wt=class extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},Lx=new An,fo=new C,Uf=new C,vn=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Lx.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fo.subVectors(t,this.center);let e=fo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(fo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fo.copy(t.center).add(Uf)),this.expandByPoint(fo.copy(t.center).sub(Uf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Dx=0,vi=new Te,Ff=new Je,sa=new C,ui=new An,po=new An,Xi=new C,zc=new C,Bc=new C,ye=class s extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sx(t)?br:Sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,n){return vi.makeTranslation(t,e,n),this.applyMatrix4(vi),this}scale(t,e,n){return vi.makeScale(t,e,n),this.applyMatrix4(vi),this}lookAt(t){return Ff.lookAt(t),Ff.updateMatrix(),this.applyMatrix4(Ff.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sa).negate(),this.translate(sa.x,sa.y,sa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(zc.addVectors(this.boundingBox.min,ui.min),Bc.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(zc),this.boundingBox.expandByPoint(Bc)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];po.setFromBufferAttribute(o),this.morphTargetsRelative?(zc.addVectors(ui.min,po.min),Bc.addVectors(ui.max,po.max),ui.expandByPoint(zc),ui.expandByPoint(Bc)):(ui.expandByPoint(po.min),ui.expandByPoint(po.max))}ui.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Xi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Xi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xi.fromBufferAttribute(o,c),l&&(sa.fromBufferAttribute(t,c),Xi.add(sa)),i=Math.max(i,n.distanceToSquared(Xi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ie(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new C,l[I]=new C;let h=new C,u=new C,f=new C,p=new dt,d=new dt,x=new dt,m=new C,g=new C;function v(I,E,U){c[I]=c[E]=c[U]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,U),p.fromBufferAttribute(r,I),d.fromBufferAttribute(r,E),x.fromBufferAttribute(r,U),u.sub(h),f.sub(h),d.sub(p),x.sub(p);let B=1/(d.x*x.y-x.x*d.y);isFinite(B)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(B),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(B),o[I].add(m),o[E].add(m),o[U].add(m),l[I].add(g),l[E].add(g),l[U].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,E=M.length;I<E;++I){let U=M[I],B=U.start,z=U.count;for(let H=B,Z=Math.min(t.count,B+z);H<Z;H+=3)v(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let y=new C,A=new C,b=new C,_=new C;function w(I){b.fromBufferAttribute(i,I),_.copy(b);let E=o[I];y.copy(E),y.sub(b.multiplyScalar(b.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),A.crossVectors(_,E);let B=A.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,B)}for(let I=0,E=n.count;I<E;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xi.fromBufferAttribute(t,e),Xi.normalize(),t.setXYZ(e,Xi.x,Xi.y,Xi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let g=0;g<h;g++)f[d++]=c[p++]}return new Ie(f,h,u)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vc,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Yp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Yp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Yp(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ai()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Kn=new C,gs=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?af(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Kn.fromBufferAttribute(this,e),Kn.applyMatrix4(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Kn.fromBufferAttribute(this,e),Kn.applyNormalMatrix(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Kn.fromBufferAttribute(this,e),Kn.transformDirection(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):np(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ip(t,this.data.array)}},Of=new C,Nx=new C,Ux=new Re,yi=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Of.subVectors(n,e).cross(Nx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Of),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ux.getNormalMatrix(t),i=this.coplanarPoint(Of).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fx=0,yn=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=Gr,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ou,this.blendDst=zu,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=To,this.stencilZFail=To,this.stencilZPass=To,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new yi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Gs=class extends yn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ra,mo=new C,aa=new C,oa=new C,la=new dt,go=new dt,Zg=new Te,Gc=new C,xo=new C,kc=new C,Zp=new dt,zf=new dt,Jp=new dt,wr=class extends Je{constructor(t=new Gs){if(super(),this.isSprite=!0,this.type="Sprite",ra===void 0){ra=new ye;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Bs(e,5);ra.setIndex([0,1,2,0,2,3]),ra.setAttribute("position",new gs(n,3,0,!1)),ra.setAttribute("uv",new gs(n,2,3,!1))}this.geometry=ra,this.material=t,this.center=new dt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),aa.setFromMatrixScale(this.matrixWorld),Zg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),oa.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&aa.multiplyScalar(-oa.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Vc(Gc.set(-.5,-.5,0),oa,a,aa,i,r),Vc(xo.set(.5,-.5,0),oa,a,aa,i,r),Vc(kc.set(.5,.5,0),oa,a,aa,i,r),Zp.set(0,0),zf.set(1,0),Jp.set(1,1);let o=t.ray.intersectTriangle(Gc,xo,kc,!1,mo);if(o===null&&(Vc(xo.set(-.5,.5,0),oa,a,aa,i,r),zf.set(0,1),o=t.ray.intersectTriangle(Gc,kc,xo,!1,mo),o===null))return;let l=t.ray.origin.distanceTo(mo);l<t.near||l>t.far||e.push({distance:l,point:mo.clone(),uv:zs.getInterpolation(mo,Gc,xo,kc,Zp,zf,Jp,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Vc(s,t,e,n,i,r){la.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(go.x=r*la.x-i*la.y,go.y=i*la.x+r*la.y):go.copy(la),s.copy(t),s.x+=go.x,s.y+=go.y,s.applyMatrix4(Zg)}var Hc=new C,Kp=new C,Go=class extends Je{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Hc.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(Hc);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Hc.setFromMatrixPosition(t.matrixWorld),Kp.setFromMatrixPosition(this.matrixWorld);let n=Hc.distanceTo(Kp)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let a=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(a-=a*e[i].hysteresis),n>=a)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<r&&e[i].hysteresis>0){let a=e[i].distance,o=a*(1-Math.min(e[i].hysteresis,1));n>o&&(e[i].object.visible=!0,this._transitionProgress=(n-o)/(a-o),i++)}for(;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},us=new C,Bf=new C,Wc=new C,Xc=new C,xs=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Bf.copy(t).add(e).multiplyScalar(.5),Wc.copy(e).sub(t).normalize(),Xc.copy(this.origin).sub(Bf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wc),o=Xc.dot(this.direction),l=-Xc.dot(Wc),c=Xc.lengthSq(),h=Math.abs(1-a*a),u,f,p,d;if(h>0)if(u=a*l-o,f=a*o-l,d=r*h,u>=0)if(f>=-d)if(f<=d){let x=1/h;u*=x,f*=x,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Bf).addScaledVector(Wc,f),p}intersectSphere(t,e){if(t.radius<0)return null;us.subVectors(t.center,this.origin);let n=us.dot(this.direction),i=us.dot(us)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,p=t.z-a.z,d=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,M=n.z-a.z,y=Math.abs(l),A=Math.abs(c),b=Math.abs(h),_,w,I,E,U,B,z,H,Z,tt,X,lt;if(y>=A&&y>=b?(I=l,B=u,Z=d,lt=g,l>=0?(_=c,w=h,E=f,U=p,z=x,H=m,tt=v,X=M):(_=h,w=c,E=p,U=f,z=m,H=x,tt=M,X=v)):A>=b?(I=c,B=f,Z=x,lt=v,c>=0?(_=h,w=l,E=p,U=u,z=m,H=d,tt=M,X=g):(_=l,w=h,E=u,U=p,z=d,H=m,tt=g,X=M)):(I=h,B=p,Z=m,lt=M,h>=0?(_=l,w=c,E=u,U=f,z=d,H=x,tt=g,X=v):(_=c,w=l,E=f,U=u,z=x,H=d,tt=v,X=g)),I===0)return null;let j=_/I,ct=w/I,Ot=1/I,jt=E-j*B,$=U-ct*B,et=z-j*Z,Vt=H-ct*Z,Xt=tt-j*lt,ie=X-ct*lt,Pt=Xt*Vt-ie*et,ae=jt*ie-$*Xt,Y=et*$-Vt*jt;if(i){if(Pt<0||ae<0||Y<0)return null}else if((Pt<0||ae<0||Y<0)&&(Pt>0||ae>0||Y>0))return null;let kt=Pt+ae+Y;if(kt===0)return null;let Et=Ot*(Pt*B+ae*Z+Y*lt);return(kt>0?Et<0:Et>0)?null:this.at(Et/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qn=class extends yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$p=new Te,or=new xs,qc=new vn,jp=new C,Yc=new C,Zc=new C,Jc=new C,Qp=new C,tm=new C,em=new C,Kc=new dt,$c=new dt,jc=new dt,Gf=new Ve,Qc=new Ve,nm=new C,th=new C,Le=class extends Je{constructor(t=new ye,e=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Qc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Gf.fromBufferAttribute(a[c],e),o?Qc.addScaledVector(Gf,u):Qc.addScaledVector(Gf.sub(n),u))}n.add(Qc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qc.copy(n.boundingSphere),qc.applyMatrix4(r),or.copy(t.ray).recast(t.near),!(qc.containsPoint(or.origin)===!1&&(or.intersectSphere(qc,jp)===null||or.origin.distanceToSquared(jp)>(t.far-t.near)**2))&&($p.copy(r).invert(),or.copy(t.ray).applyMatrix4($p),!(n.boundingBox!==null&&or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,or)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,x=f.length;d<x;d++){let m=f[d],g=a[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,A=M;y<A;y+=3){let b=o.getX(y),_=o.getX(y+1),w=o.getX(y+2);i=eh(this,g,t,n,c,h,u,b,_,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let d=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=d,g=x;m<g;m+=3){let v=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);i=eh(this,a,t,n,c,h,u,v,M,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,x=f.length;d<x;d++){let m=f[d],g=a[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,A=M;y<A;y+=3){let b=y,_=y+1,w=y+2;i=eh(this,g,t,n,c,h,u,b,_,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let d=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=d,g=x;m<g;m+=3){let v=m,M=m+1,y=m+2;i=eh(this,a,t,n,c,h,u,v,M,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Ox(s,t,e,n,i,r,a,o){let l;if(t.side===Mn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===ki,o),l===null)return null;th.copy(o),th.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(th);return c<e.near||c>e.far?null:{distance:c,point:th.clone(),object:s}}function eh(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Yc),s.getVertexAttribute("position",l,Zc),s.getVertexAttribute("position",c,Jc);let h=Ox(s,t,e,n,Yc,Zc,Jc,nm);if(h){let u=new C;zs.getBarycoord(nm,Yc,Zc,Jc,u),i&&(s.getVertexAttribute("uv",o,Kc),s.getVertexAttribute("uv",l,$c),s.getVertexAttribute("uv",c,jc),h.uv=new dt().addScaledVector(Kc,u.x).addScaledVector($c,u.y).addScaledVector(jc,u.z)),r&&(s.getVertexAttribute("uv1",o,Kc),s.getVertexAttribute("uv1",l,$c),s.getVertexAttribute("uv1",c,jc),h.uv1=new dt().addScaledVector(Kc,u.x).addScaledVector($c,u.y).addScaledVector(jc,u.z)),a&&(s.getVertexAttribute("normal",o,Qp),s.getVertexAttribute("normal",l,tm),s.getVertexAttribute("normal",c,em),h.normal=new C().addScaledVector(Qp,u.x).addScaledVector(tm,u.y).addScaledVector(em,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new C,materialIndex:0};zs.getNormal(Yc,Zc,Jc,f.normal),h.face=f,h.barycoord=u}return h}var _o=new Ve,im=new Ve,sm=new Ve,rm=new Ve,vo=new Ve,nh=new C,kf=new vn,am=new Te,Vf=new xs,ko=class extends Le{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ah,this.bindMatrix=new Te,this.bindMatrixInverse=new Te,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,nh),this.boundingBox.expandByPoint(nh)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,nh),this.boundingSphere.expandByPoint(nh)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kf.copy(this.boundingSphere),kf.applyMatrix4(i),t.ray.intersectsSphere(kf)!==!1&&(am.copy(i).invert(),Vf.copy(t.ray).applyMatrix4(am),!(this.boundingBox!==null&&Vf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Vf)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(vo.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,vo),n.x=vo.x,n.y=vo.y,n.z=vo.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ve,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Zt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;im.fromBufferAttribute(i.attributes.skinIndex,t),sm.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(_o.copy(e),e.set(0,0,0,0)):(_o.set(e.x,e.y,e.z,1),e.set(0,0,0)),_o.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=sm.getComponent(r);if(a!==0){let o=im.getComponent(r);rm.copy(_o).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(rm,a)}}return e.isVector4&&(e.w=_o.w),e.applyMatrix4(this.bindMatrixInverse)}},Ea=class extends Je{constructor(){super(),this.isBone=!0,this.type="Bone"}},En=class extends fn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=$e,h=$e,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},om=new Te,zx=new Te,Vo=class s{constructor(t=[],e=[]){this.uuid=Ai(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Zt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Te)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Te;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:zx;om.multiplyMatrices(o,e[r]),om.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new En(e,t,t,Cn,Rn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(Zt("Skeleton: No bone found with UUID:",r),a=new Ea),this.bones.push(a),this.boneInverses.push(new Te().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},di=class extends Ie{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ca=new Te,lm=new Te,ih=[],cm=new An,Bx=new Te,yo=new Le,Mo=new vn,Ho=class extends Le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Bx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new An),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ca),cm.copy(t.boundingBox).applyMatrix4(ca),this.boundingBox.union(cm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ca),Mo.copy(t.boundingSphere).applyMatrix4(ca),this.boundingSphere.union(Mo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(yo.geometry=this.geometry,yo.material=this.material,yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(n),t.ray.intersectsSphere(Mo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ca),lm.multiplyMatrices(n,ca),yo.matrixWorld=lm,yo.raycast(t,ih);for(let a=0,o=ih.length;a<o;a++){let l=ih[a];l.instanceId=r,l.object=this,e.push(l)}ih.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new En(new Float32Array(i*this.count),i,this.count,Bl,Rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},lr=new vn,Gx=new dt(.5,.5),sh=new C,Ji=class{constructor(t=new yi,e=new yi,n=new yi,i=new yi,r=new yi,a=new yi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],x=r[9],m=r[10],g=r[11],v=r[12],M=r[13],y=r[14],A=r[15];if(i[0].setComponents(c-a,p-h,g-d,A-v).normalize(),i[1].setComponents(c+a,p+h,g+d,A+v).normalize(),i[2].setComponents(c+o,p+u,g+x,A+M).normalize(),i[3].setComponents(c-o,p-u,g-x,A-M).normalize(),n)i[4].setComponents(l,f,m,y).normalize(),i[5].setComponents(c-l,p-f,g-m,A-y).normalize();else if(i[4].setComponents(c-l,p-f,g-m,A-y).normalize(),e===ri)i[5].setComponents(c+l,p+f,g+m,A+y).normalize();else if(e===Fs)i[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(t){lr.center.set(0,0,0);let e=Gx.distanceTo(t.center);return lr.radius=.7071067811865476+e,lr.applyMatrix4(t.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(sh.x=i.normal.x>0?t.max.x:t.min.x,sh.y=i.normal.y>0?t.max.y:t.min.y,sh.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(sh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hm=new Te,Ra=class s{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];hm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ji),n[i].setFromProjectionMatrix(hm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ji),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};function kx(s,t){return s-t}function Vx(s,t){return s.z-t.z}function Hx(s,t){return t.z-s.z}var id=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},si=new Te,Wx=new Mt(1,1,1),Xx=new Ji,qx=new Ra,rh=new An,qi=new vn,Hf=new C,um=new C,fm=new C,Yx=new C,Wf=new id,Wn=new Le,ah=[];function Zx(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,s.getComponent(r,a))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function Yi(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var Wo=class extends Le{constructor(t,e,n=e*2,i){super(new ye,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new En(e,t,t,$a,gi)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new En(e,t,t,Cn,Rn);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new En(e,t,t,Cn,Rn);n.colorSpace=Be.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new Ie(h,l,c);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new Ie(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,si),this.getBoundingBoxAt(r,rh).applyMatrix4(si),t.union(rh)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,si),this.getBoundingSphereAt(r,qi).applyMatrix4(si),t.union(qi)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(i=Dp(this._availableInstanceIds),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;si.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(Wx.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=Dp(this._availableGeometryIds),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(i&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let u=e.getAttribute(h),f=n.getAttribute(h);Zx(u,f,l);let p=u.itemSize;for(let d=u.count,x=c;d<x;d++){let m=l+d;for(let g=0;g<p;g++)f.setComponent(m,g,0)}f.needsUpdate=!0,f.addUpdateRange(l*p,c*p)}if(i){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let f=0;f<a.count;f++)r.setX(h+f,l+a.getX(f));for(let f=a.count,p=u;f<p;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,Lp(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,Lp(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,p=r.index,d=p.array,x=t-u;for(let m=h;m<h+f;m++)d[m]=d[m]+x;p.array.copyWithin(e,h,h+f),p.addUpdateRange(e,f),p.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(let p in f){let d=f[p],{array:x,itemSize:m}=d;x.copyWithin(t*m,h*m,(h+u)*m),d.addUpdateRange(t*m,u*m),d.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new An,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Hf.fromBufferAttribute(o,h))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new vn;this.getBoundingBoxAt(t,rh),rh.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;a&&(u=a.getX(u)),Hf.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(Hf))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(kx);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);Yi(this._multiDrawCounts,i),Yi(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let a=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t);Yi(this._mergedDrawCounts,a),Yi(this._mergedDrawStarts,o),Yi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),Yi(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),Yi(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),Yi(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new ye,this._initializeGeometry(r));let a=this.geometry;r.index&&Yi(r.index.array,a.index.array);for(let o in r.attributes)Yi(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),qi.copy(this.boundingSphere),qi.applyMatrix4(r),t.ray.intersectsSphere(qi)!==!1){Wn.material=this.material,Wn.geometry.index=a.index,Wn.geometry.attributes=a.attributes,Wn.geometry.boundingBox===null&&(Wn.geometry.boundingBox=new An),Wn.geometry.boundingSphere===null&&(Wn.geometry.boundingSphere=new vn);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=i[c];Wn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Wn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Wn.geometry.boundingBox),this.getBoundingSphereAt(c,Wn.geometry.boundingSphere),Wn.raycast(t,ah);for(let u=0,f=ah.length;u<f;u++){let p=ah[u];p.object=this,p.batchId=o,e.push(p)}ah.length=0}Wn.material=null,Wn.geometry.index=null,Wn.geometry.attributes={},Wn.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,i="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=e.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,u=this._multiDrawCounts,f=this._mergedDrawStarts,p=this._mergedDrawCounts,d=this._mergedDrawInstanceCounts,x=this._geometryInfo,m=this.perObjectFrustumCulled,g=r.image.data,v=t.isArrayCamera?qx:Xx;m&&(t.isArrayCamera?v.setFromArrayCamera(t):(si.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),v.setFromProjectionMatrix(si,t.coordinateSystem,t.reversedDepth)));let M=0,y=0;if(this.sortObjects){si.copy(this.matrixWorld).invert(),um.setFromMatrixPosition(t.matrixWorld).applyMatrix4(si),fm.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(si);for(let _=0,w=c.length;_<w;_++)if(c[_].visible&&c[_].active){let I=c[_].geometryIndex;this.getMatrixAt(_,si),this.getBoundingSphereAt(I,qi).applyMatrix4(si);let E=!1;if(m&&(E=!v.intersectsSphere(qi)),!E){let U=x[I],B=Yx.subVectors(qi.center,um).dot(fm);Wf.push(U.start,U.count,B,_)}}let A=Wf.list,b=this.customSort;b===null?A.sort(n.transparent?Hx:Vx):b.call(this,A,t);for(let _=0,w=A.length;_<w;_++){let I=A[_],E=I.start*o*l,U=I.count*l;i==="merged"?y>0&&f[y-1]===E&&p[y-1]===U?d[y-1]++:(f[y]=E,p[y]=U,d[y]=1,y++):(h[M]=E,u[M]=U),g[M]=I.index,M++}Wf.reset()}else for(let A=0,b=c.length;A<b;A++)if(c[A].visible&&c[A].active){let _=c[A].geometryIndex,w=!1;if(m&&(this.getMatrixAt(A,si),this.getBoundingSphereAt(_,qi).applyMatrix4(si),w=!v.intersectsSphere(qi)),!w){let I=x[_],E=I.start*o*l,U=I.count*l;i==="merged"?y>0&&f[y-1]===E&&p[y-1]===U?d[y-1]++:(f[y]=E,p[y]=U,d[y]=1,y++):(h[M]=E,u[M]=U),g[M]=A,M++}}r.needsUpdate=!0,this._multiDrawCount=M,this._mergedDrawCount=y,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,n,i,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(t,e,n,i,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,a)}},Nn=class extends yn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Oh=new C,zh=new C,dm=new Te,So=new xs,oh=new vn,Xf=new C,pm=new C,Bi=class extends Je{constructor(t=new ye,e=new Nn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Oh.fromBufferAttribute(e,i-1),zh.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Oh.distanceTo(zh);t.setAttribute("lineDistance",new Wt(n,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oh.copy(n.boundingSphere),oh.applyMatrix4(i),oh.radius+=r,t.ray.intersectsSphere(oh)===!1)return;dm.copy(i).invert(),So.copy(t.ray).applyMatrix4(dm);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let x=p,m=d-1;x<m;x+=c){let g=h.getX(x),v=h.getX(x+1),M=lh(this,t,So,l,g,v,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(d-1),m=h.getX(p),g=lh(this,t,So,l,x,m,d-1);g&&e.push(g)}}else{let p=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let x=p,m=d-1;x<m;x+=c){let g=lh(this,t,So,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=lh(this,t,So,l,d-1,p,d-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lh(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(Oh.fromBufferAttribute(o,i),zh.fromBufferAttribute(o,r),e.distanceSqToSegment(Oh,zh,Xf,pm)>n)return;Xf.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Xf);if(!(c<t.near||c>t.far))return{distance:c,point:pm.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var mm=new C,gm=new C,pi=class extends Bi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)mm.fromBufferAttribute(e,i),gm.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+mm.distanceTo(gm);t.setAttribute("lineDistance",new Wt(n,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xo=class extends Bi{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},ks=class extends yn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xm=new Te,sd=new xs,ch=new vn,hh=new C,_s=class extends Je{constructor(t=new ye,e=new ks){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ch.copy(n.boundingSphere),ch.applyMatrix4(i),ch.radius+=r,t.ray.intersectsSphere(ch)===!1)return;xm.copy(i).invert(),sd.copy(t.ray).applyMatrix4(xm);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let d=f,x=p;d<x;d++){let m=c.getX(d);hh.fromBufferAttribute(u,m),_m(hh,m,l,i,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let d=f,x=p;d<x;d++)hh.fromBufferAttribute(u,d),_m(hh,d,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _m(s,t,e,n,i,r,a){let o=sd.distanceSqToPoint(s);if(o<e){let l=new C;sd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var qo=class extends fn{constructor(t,e,n,i,r=qe,a=qe,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Bh=class extends qo{constructor(t,e,n,i,r,a,o,l){super({},t,e,n,i,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},Gh=class extends fn{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=$e,this.minFilter=$e,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new fi(Object.assign({},t.image)),this}},Tr=class extends fn{constructor(t=[],e,n,i,r,a,o,l,c,h,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},kh=class extends Tr{constructor(t,e,n,i,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=$n,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Vh=class extends Tr{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,wi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Vs=class extends fn{constructor(t=[],e=wi,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ki=class extends fn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hh=class extends fn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=t?t.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},$i=class extends fn{constructor(t,e,n=gi,i,r,a,o=$e,l=$e,c,h=zi,u=1){if(h!==zi&&h!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ca=class extends $i{constructor(t,e=gi,n=wi,i,r,a=$e,o=$e,l,c=zi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ia=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Hs=class s extends ye{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,i,a,2),d("x","z","y",1,-1,t,n,-e,i,a,3),d("x","y","z",1,-1,t,e,n,i,r,4),d("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function d(x,m,g,v,M,y,A,b,_,w,I){let E=y/_,U=A/w,B=y/2,z=A/2,H=b/2,Z=_+1,tt=w+1,X=0,lt=0,j=new C;for(let ct=0;ct<tt;ct++){let Ot=ct*U-z;for(let jt=0;jt<Z;jt++){let $=jt*E-B;j[x]=$*v,j[m]=Ot*M,j[g]=H,c.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[g]=b>0?1:-1,h.push(j.x,j.y,j.z),u.push(jt/_),u.push(1-ct/w),X+=1}}for(let ct=0;ct<w;ct++)for(let Ot=0;Ot<_;Ot++){let jt=f+Ot+Z*ct,$=f+Ot+Z*(ct+1),et=f+(Ot+1)+Z*(ct+1),Vt=f+(Ot+1)+Z*ct;l.push(jt,$,Vt),l.push($,et,Vt),lt+=6}o.addGroup(p,lt,I),p+=lt,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ar=class s extends ye{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,p=2*u+f,d=n*2+r,x=i+1,m=new C,g=new C;for(let v=0;v<=d;v++){let M=0,y=0,A=0,b=0;if(v<=n){let I=v/n,E=I*Math.PI/2;y=-h-t*Math.cos(E),A=t*Math.sin(E),b=-t*Math.cos(E),M=I*u}else if(v<=n+r){let I=(v-n)/r;y=-h+I*e,A=t,b=0,M=u+I*f}else{let I=(v-n-r)/n,E=I*Math.PI/2;y=h+t*Math.sin(E),A=t*Math.cos(E),b=t*Math.sin(E),M=u+f+I*u}let _=Math.max(0,Math.min(1,M/p)),w=0;v===0?w=-.5/i:v===d&&(w=.5/i);for(let I=0;I<=i;I++){let E=I/i,U=E*Math.PI*2,B=Math.sin(U),z=Math.cos(U);g.x=-A*z,g.y=y,g.z=A*B,o.push(g.x,g.y,g.z),m.set(-A*z,b,A*B),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+w,_)}if(v>0){let I=(v-1)*x;for(let E=0;E<i;E++){let U=I+E,B=I+E+1,z=v*x+E,H=v*x+E+1;a.push(U,B,z),a.push(B,H,z)}}}this.setIndex(a),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Yo=class s extends ye{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new C,h=new dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(o,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ws=class s extends ye{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,x=[],m=n/2,g=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(p,2));function v(){let y=new C,A=new C,b=0,_=(e-t)/n;for(let w=0;w<=r;w++){let I=[],E=w/r,U=E*(e-t)+t;for(let B=0;B<=i;B++){let z=B/i,H=z*l+o,Z=Math.sin(H),tt=Math.cos(H);A.x=U*Z,A.y=-E*n+m,A.z=U*tt,u.push(A.x,A.y,A.z),y.set(Z,_,tt).normalize(),f.push(y.x,y.y,y.z),p.push(z,1-E),I.push(d++)}x.push(I)}for(let w=0;w<i;w++)for(let I=0;I<r;I++){let E=x[I][w],U=x[I+1][w],B=x[I+1][w+1],z=x[I][w+1];(t>0||I!==0)&&(h.push(E,U,z),b+=3),(e>0||I!==r-1)&&(h.push(U,B,z),b+=3)}c.addGroup(g,b,0),g+=b}function M(y){let A=d,b=new dt,_=new C,w=0,I=y===!0?t:e,E=y===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,m*E,0),f.push(0,E,0),p.push(.5,.5),d++;let U=d;for(let B=0;B<=i;B++){let H=B/i*l+o,Z=Math.cos(H),tt=Math.sin(H);_.x=I*tt,_.y=m*E,_.z=I*Z,u.push(_.x,_.y,_.z),f.push(0,E,0),b.x=Z*.5+.5,b.y=tt*.5*E+.5,p.push(b.x,b.y),d++}for(let B=0;B<i;B++){let z=A+B,H=U+B;y===!0?h.push(H,H+1,z):h.push(H+1,H,z),w+=3}c.addGroup(g,w,y===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xs=class s extends Ws{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vs=class s extends ye{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new C,y=new C,A=new C;for(let b=0;b<e.length;b+=3)p(e[b+0],M),p(e[b+1],y),p(e[b+2],A),l(M,y,A,v)}function l(v,M,y,A){let b=A+1,_=[];for(let w=0;w<=b;w++){_[w]=[];let I=v.clone().lerp(y,w/b),E=M.clone().lerp(y,w/b),U=b-w;for(let B=0;B<=U;B++)B===0&&w===b?_[w][B]=I:_[w][B]=I.clone().lerp(E,B/U)}for(let w=0;w<b;w++)for(let I=0;I<2*(b-w)-1;I++){let E=Math.floor(I/2);I%2===0?(f(_[w][E+1]),f(_[w+1][E]),f(_[w][E])):(f(_[w][E+1]),f(_[w+1][E+1]),f(_[w+1][E]))}}function c(v){let M=new C;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let v=new C;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let y=m(v)/2/Math.PI+.5,A=g(v)/Math.PI+.5;a.push(y,1-A)}d(),u()}function u(){for(let v=0;v<a.length;v+=6){let M=a[v+0],y=a[v+2],A=a[v+4],b=Math.max(M,y,A),_=Math.min(M,y,A);b>.9&&_<.1&&(M<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function p(v,M){let y=v*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function d(){let v=new C,M=new C,y=new C,A=new C,b=new dt,_=new dt,w=new dt;for(let I=0,E=0;I<r.length;I+=9,E+=6){v.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),b.set(a[E+0],a[E+1]),_.set(a[E+2],a[E+3]),w.set(a[E+4],a[E+5]),A.copy(v).add(M).add(y).divideScalar(3);let U=m(A);x(b,E+0,v,U),x(_,E+2,M,U),x(w,E+4,y,U)}}function x(v,M,y,A){A<0&&v.x===1&&(a[M]=v.x-1),y.x===0&&y.z===0&&(a[M]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Zo=class s extends vs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},uh=new C,fh=new C,qf=new C,dh=new zs,Jo=class extends ye{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(mr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,p=[];for(let d=0;d<l;d+=3){a?(c[0]=a.getX(d),c[1]=a.getX(d+1),c[2]=a.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:x,b:m,c:g}=dh;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),dh.getNormal(qf),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let M=(v+1)%3,y=u[v],A=u[M],b=dh[h[v]],_=dh[h[M]],w=`${y}_${A}`,I=`${A}_${y}`,E=f.get(I);E?(qf.dot(E.normal)<=r&&(p.push(b.x,b.y,b.z),p.push(_.x,_.y,_.z)),f.set(I,null)):f.has(w)||f.set(w,{index0:c[v],index1:c[M],normal:qf.clone()})}}for(let d of f.values())if(d){let{index0:x,index1:m}=d;uh.fromBufferAttribute(o,x),fh.fromBufferAttribute(o,m),p.push(uh.x,uh.y,uh.z),p.push(fh.x,fh.y,fh.z)}this.setAttribute("position",new Wt(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,p=(a-h)/f;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new dt:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new C,i=[],r=[],a=[],o=new C,l=new Te;for(let p=0;p<=t;p++){let d=p/t;i[p]=this.getTangentAt(d,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(we(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,d))}a[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(we(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(i[d],p*d)),a[d].crossVectors(i[d],r[d])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Er=class extends oi{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new dt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ko=class extends Er{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function rp(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,i(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var vm=new C,ym=new C,Yf=new rp,Zf=new rp,Jf=new rp,ys=class extends oi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(ym.subVectors(i[0],i[1]).add(i[0]),c=ym);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(vm.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=vm),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),d<1e-4&&(d=x),m<1e-4&&(m=x),Yf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,d,x,m),Zf.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,d,x,m),Jf.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,d,x,m)}else this.curveType==="catmullrom"&&(Yf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Zf.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Jf.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Yf.calc(l),Zf.calc(l),Jf.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Mm(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Jx(s,t){let e=1-s;return e*e*t}function Kx(s,t){return 2*(1-s)*s*t}function $x(s,t){return s*s*t}function Eo(s,t,e,n){return Jx(s,t)+Kx(s,e)+$x(s,n)}function jx(s,t){let e=1-s;return e*e*e*t}function Qx(s,t){let e=1-s;return 3*e*e*s*t}function t_(s,t){return 3*(1-s)*s*s*t}function e_(s,t){return s*s*s*t}function Ro(s,t,e,n,i){return jx(s,t)+Qx(s,e)+t_(s,n)+e_(s,i)}var Pa=class extends oi{constructor(t=new dt,e=new dt,n=new dt,i=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new dt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ro(t,i.x,r.x,a.x,o.x),Ro(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$o=class extends oi{constructor(t=new C,e=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ro(t,i.x,r.x,a.x,o.x),Ro(t,i.y,r.y,a.y,o.y),Ro(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},La=class extends oi{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends oi{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends oi{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Eo(t,i.x,r.x,a.x),Eo(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends oi{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Eo(t,i.x,r.x,a.x),Eo(t,i.y,r.y,a.y),Eo(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Mm(o,l.x,c.x,h.x,u.x),Mm(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new dt().fromArray(i))}return this}},Wh=Object.freeze({__proto__:null,ArcCurve:Ko,CatmullRomCurve3:ys,CubicBezierCurve:Pa,CubicBezierCurve3:$o,EllipseCurve:Er,LineCurve:La,LineCurve3:jo,QuadraticBezierCurve:Da,QuadraticBezierCurve3:Na,SplineCurve:Ua}),Qo=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Wh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},qs=class extends Qo{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new La(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Da(this.currentPoint.clone(),new dt(t,e),new dt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Pa(this.currentPoint.clone(),new dt(t,e),new dt(n,i),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ua(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Er(t,e,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Si=class extends qs{constructor(t){super(t),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new qs().fromJSON(i))}return this}};function n_(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Jg(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=o_(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let f=e;f<i;f+=e){let p=s[f],d=s[f+1];p<o&&(o=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return tl(r,a,e,o,l,c,0),a}function Jg(s,t,e,n,i){let r;if(i===__(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Sm(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Sm(a/n|0,s[a],s[a+1],r);return r&&Fa(r,r.next)&&(nl(r),r=r.next),r}function Rr(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Fa(e,e.next)||ln(e.prev,e,e.next)===0)){if(nl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function tl(s,t,e,n,i,r,a){if(!s)return;!a&&r&&f_(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?s_(s,n,i,r):i_(s)){t.push(l.i,s.i,c.i),nl(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=r_(Rr(s),t),tl(s,t,e,n,i,r,2)):a===2&&a_(s,t,e,n,i,r):tl(Rr(s),t,e,n,i,r,1);break}}}function i_(s){let t=s.prev,e=s,n=s.next;if(ln(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),f=Math.max(i,r,a),p=Math.max(o,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&bo(i,o,r,l,a,c,d.x,d.y)&&ln(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function s_(s,t,e,n){let i=s.prev,r=s,a=s.next;if(ln(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,f=a.y,p=Math.min(o,l,c),d=Math.min(h,u,f),x=Math.max(o,l,c),m=Math.max(h,u,f),g=rd(p,d,t,e,n),v=rd(x,m,t,e,n),M=s.prevZ,y=s.nextZ;for(;M&&M.z>=g&&y&&y.z<=v;){if(M.x>=p&&M.x<=x&&M.y>=d&&M.y<=m&&M!==i&&M!==a&&bo(o,h,l,u,c,f,M.x,M.y)&&ln(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=p&&y.x<=x&&y.y>=d&&y.y<=m&&y!==i&&y!==a&&bo(o,h,l,u,c,f,y.x,y.y)&&ln(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=p&&M.x<=x&&M.y>=d&&M.y<=m&&M!==i&&M!==a&&bo(o,h,l,u,c,f,M.x,M.y)&&ln(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=d&&y.y<=m&&y!==i&&y!==a&&bo(o,h,l,u,c,f,y.x,y.y)&&ln(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function r_(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Fa(n,i)&&$g(n,e,e.next,i)&&el(n,i)&&el(i,n)&&(t.push(n.i,e.i,i.i),nl(e),nl(e.next),e=s=i),e=e.next}while(e!==s);return Rr(e)}function a_(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&m_(a,o)){let l=jg(a,o);a=Rr(a,a.next),l=Rr(l,l.next),tl(a,t,e,n,i,r,0),tl(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function o_(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Jg(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(p_(c))}i.sort(l_);for(let r=0;r<i.length;r++)e=c_(i[r],e);return e}function l_(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function c_(s,t){let e=h_(s,t);if(!e)return t;let n=jg(e,s);return Rr(n,n.next),Rr(e,e.next)}function h_(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Fa(s,e))return e;do{if(Fa(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Kg(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);el(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&u_(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function u_(s,t){return ln(s.prev,s,t.prev)<0&&ln(t.next,s,s.next)<0}function f_(s,t,e,n){let i=s;do i.z===0&&(i.z=rd(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,d_(i)}function d_(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function rd(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function p_(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Kg(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function bo(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Kg(s,t,e,n,i,r,a,o)}function m_(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!g_(s,t)&&(el(s,t)&&el(t,s)&&x_(s,t)&&(ln(s.prev,s,t.prev)||ln(s,t.prev,t))||Fa(s,t)&&ln(s.prev,s,s.next)>0&&ln(t.prev,t,t.next)>0)}function ln(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Fa(s,t){return s.x===t.x&&s.y===t.y}function $g(s,t,e,n){let i=mh(ln(s,t,e)),r=mh(ln(s,t,n)),a=mh(ln(e,n,s)),o=mh(ln(e,n,t));return!!(i!==r&&a!==o||i===0&&ph(s,e,t)||r===0&&ph(s,n,t)||a===0&&ph(e,s,n)||o===0&&ph(e,t,n))}function ph(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function mh(s){return s>0?1:s<0?-1:0}function g_(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&$g(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function el(s,t){return ln(s.prev,s,s.next)<0?ln(s,t,s.next)>=0&&ln(s,s.prev,t)>=0:ln(s,t,s.prev)<0||ln(s,s.next,t)<0}function x_(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function jg(s,t){let e=ad(s.i,s.x,s.y),n=ad(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Sm(s,t,e,n){let i=ad(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function nl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ad(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function __(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var od=class{static triangulate(t,e,n=2){return n_(t,e,n)}},Mi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];bm(t),wm(n,t);let a=t.length;e.forEach(bm);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,wm(n,e[l]);let o=od.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function bm(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function wm(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Ms=class s extends ye{constructor(t=new Si([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Wt(i,3)),this.setAttribute("uv",new Wt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:v_,M,y=!1,A,b,_,w;if(g){M=g.getSpacedPoints(h),y=!0,f=!1;let ut=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,ut),b=new C,_=new C,w=new C}f||(m=0,p=0,d=0,x=0);let I=o.extractPoints(c),E=I.shape,U=I.holes;!Mi.isClockWise(E)&&(E=E.reverse());for(let ut=0,Dt=U.length;ut<Dt;ut++){let vt=U[ut];Mi.isClockWise(vt)&&(U[ut]=vt.reverse())}function z(ut){let vt=10000000000000001e-36,O=ut[0];for(let q=1;q<=ut.length;q++){let ft=q%ut.length,at=ut[ft],Qt=at.x-O.x,yt=at.y-O.y,oe=Qt*Qt+yt*yt,D=Math.max(Math.abs(at.x),Math.abs(at.y),Math.abs(O.x),Math.abs(O.y)),St=vt*D*D;if(oe<=St){ut.splice(ft,1),q--;continue}O=at}}z(E),U.forEach(z);let H=U.length,Z=E;for(let ut=0;ut<H;ut++){let Dt=U[ut];E=E.concat(Dt)}function tt(ut,Dt,vt){return Dt||fe("ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(Dt,vt)}let X=E.length;function lt(ut,Dt,vt){let O,q,ft,at=ut.x-Dt.x,Qt=ut.y-Dt.y,yt=vt.x-ut.x,oe=vt.y-ut.y,D=at*at+Qt*Qt,St=at*oe-Qt*yt;if(Math.abs(St)>Number.EPSILON){let Jt=Math.sqrt(D),Bt=Math.sqrt(yt*yt+oe*oe),F=Dt.x-Qt/Jt,ge=Dt.y+at/Jt,It=vt.x-oe/Bt,Ut=vt.y+yt/Bt,R=((It-F)*oe-(Ut-ge)*yt)/(at*oe-Qt*yt);O=F+at*R-ut.x,q=ge+Qt*R-ut.y;let S=O*O+q*q;if(S<=2)return new dt(O,q);ft=Math.sqrt(S/2)}else{let Jt=!1;at>Number.EPSILON?yt>Number.EPSILON&&(Jt=!0):at<-Number.EPSILON?yt<-Number.EPSILON&&(Jt=!0):Math.sign(Qt)===Math.sign(oe)&&(Jt=!0),Jt?(O=-Qt,q=at,ft=Math.sqrt(D)):(O=at,q=Qt,ft=Math.sqrt(D/2))}return new dt(O/ft,q/ft)}let j=[];for(let ut=0,Dt=Z.length,vt=Dt-1,O=ut+1;ut<Dt;ut++,vt++,O++)vt===Dt&&(vt=0),O===Dt&&(O=0),j[ut]=lt(Z[ut],Z[vt],Z[O]);let ct=[],Ot,jt=j.concat();for(let ut=0,Dt=H;ut<Dt;ut++){let vt=U[ut];Ot=[];for(let O=0,q=vt.length,ft=q-1,at=O+1;O<q;O++,ft++,at++)ft===q&&(ft=0),at===q&&(at=0),Ot[O]=lt(vt[O],vt[ft],vt[at]);ct.push(Ot),jt=jt.concat(Ot)}let $;if(m===0)$=Mi.triangulateShape(Z,U);else{let ut=[],Dt=[];for(let vt=0;vt<m;vt++){let O=vt/m,q=p*Math.cos(O*Math.PI/2),ft=d*Math.sin(O*Math.PI/2)+x;for(let at=0,Qt=Z.length;at<Qt;at++){let yt=tt(Z[at],j[at],ft);ae(yt.x,yt.y,-q),O===0&&ut.push(yt)}for(let at=0,Qt=H;at<Qt;at++){let yt=U[at];Ot=ct[at];let oe=[];for(let D=0,St=yt.length;D<St;D++){let Jt=tt(yt[D],Ot[D],ft);ae(Jt.x,Jt.y,-q),O===0&&oe.push(Jt)}O===0&&Dt.push(oe)}}$=Mi.triangulateShape(ut,Dt)}let et=$.length,Vt=d+x;for(let ut=0;ut<X;ut++){let Dt=f?tt(E[ut],jt[ut],Vt):E[ut];y?(_.copy(A.normals[0]).multiplyScalar(Dt.x),b.copy(A.binormals[0]).multiplyScalar(Dt.y),w.copy(M[0]).add(_).add(b),ae(w.x,w.y,w.z)):ae(Dt.x,Dt.y,0)}for(let ut=1;ut<=h;ut++)for(let Dt=0;Dt<X;Dt++){let vt=f?tt(E[Dt],jt[Dt],Vt):E[Dt];y?(_.copy(A.normals[ut]).multiplyScalar(vt.x),b.copy(A.binormals[ut]).multiplyScalar(vt.y),w.copy(M[ut]).add(_).add(b),ae(w.x,w.y,w.z)):ae(vt.x,vt.y,u/h*ut)}for(let ut=m-1;ut>=0;ut--){let Dt=ut/m,vt=p*Math.cos(Dt*Math.PI/2),O=d*Math.sin(Dt*Math.PI/2)+x;for(let q=0,ft=Z.length;q<ft;q++){let at=tt(Z[q],j[q],O);ae(at.x,at.y,u+vt)}for(let q=0,ft=U.length;q<ft;q++){let at=U[q];Ot=ct[q];for(let Qt=0,yt=at.length;Qt<yt;Qt++){let oe=tt(at[Qt],Ot[Qt],O);y?ae(oe.x,oe.y+M[h-1].y,M[h-1].x+vt):ae(oe.x,oe.y,u+vt)}}}Xt(),ie();function Xt(){let ut=i.length/3;if(f){let Dt=0,vt=X*Dt;for(let O=0;O<et;O++){let q=$[O];Y(q[2]+vt,q[1]+vt,q[0]+vt)}Dt=h+m*2,vt=X*Dt;for(let O=0;O<et;O++){let q=$[O];Y(q[0]+vt,q[1]+vt,q[2]+vt)}}else{for(let Dt=0;Dt<et;Dt++){let vt=$[Dt];Y(vt[2],vt[1],vt[0])}for(let Dt=0;Dt<et;Dt++){let vt=$[Dt];Y(vt[0]+X*h,vt[1]+X*h,vt[2]+X*h)}}n.addGroup(ut,i.length/3-ut,0)}function ie(){let ut=i.length/3,Dt=0;Pt(Z,Dt),Dt+=Z.length;for(let vt=0,O=U.length;vt<O;vt++){let q=U[vt];Pt(q,Dt),Dt+=q.length}n.addGroup(ut,i.length/3-ut,1)}function Pt(ut,Dt){let vt=ut.length;for(;--vt>=0;){let O=vt,q=vt-1;q<0&&(q=ut.length-1);for(let ft=0,at=h+m*2;ft<at;ft++){let Qt=X*ft,yt=X*(ft+1),oe=Dt+O+Qt,D=Dt+q+Qt,St=Dt+q+yt,Jt=Dt+O+yt;kt(oe,D,St,Jt)}}}function ae(ut,Dt,vt){l.push(ut),l.push(Dt),l.push(vt)}function Y(ut,Dt,vt){Et(ut),Et(Dt),Et(vt);let O=i.length/3,q=v.generateTopUV(n,i,O-3,O-2,O-1);De(q[0]),De(q[1]),De(q[2])}function kt(ut,Dt,vt,O){Et(ut),Et(Dt),Et(O),Et(Dt),Et(vt),Et(O);let q=i.length/3,ft=v.generateSideWallUV(n,i,q-6,q-3,q-2,q-1);De(ft[0]),De(ft[1]),De(ft[3]),De(ft[1]),De(ft[2]),De(ft[3])}function Et(ut){i.push(l[ut*3+0]),i.push(l[ut*3+1]),i.push(l[ut*3+2])}function De(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return y_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Wh[i.type]().fromJSON(i)),new s(n,t.options)}},v_={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new dt(r,a),new dt(o,l),new dt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],p=t[i*3+1],d=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new dt(a,1-l),new dt(c,1-u),new dt(f,1-d),new dt(x,1-g)]:[new dt(o,1-l),new dt(h,1-u),new dt(p,1-d),new dt(m,1-g)]}};function y_(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Cr=class s extends vs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},il=class s extends ye{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=we(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new C,f=new dt,p=new C,d=new C,x=new C,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,p.x=g*1,p.y=-m,p.z=g*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(d)}for(let v=0;v<=e;v++){let M=n+v*h*i,y=Math.sin(M),A=Math.cos(M);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*y,u.y=t[b].y,u.z=t[b].x*A,a.push(u.x,u.y,u.z),f.x=v/e,f.y=b/(t.length-1),o.push(f.x,f.y);let _=l[3*b+0]*y,w=l[3*b+1],I=l[3*b+0]*A;c.push(_,w,I)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let y=M+v*t.length,A=y,b=y+t.length,_=y+t.length+1,w=y+1;r.push(A,b,w),r.push(_,w,b)}this.setIndex(r),this.setAttribute("position",new Wt(a,3)),this.setAttribute("uv",new Wt(o,2)),this.setAttribute("normal",new Wt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Oa=class s extends vs{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Un=class s extends ye{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,p=[],d=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*f-a;for(let M=0;M<c;M++){let y=M*u-r;d.push(y,-v,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let M=v+c*g,y=v+c*(g+1),A=v+1+c*(g+1),b=v+1+c*g;p.push(M,y,b),p.push(y,A,b)}this.setIndex(p),this.setAttribute("position",new Wt(d,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},sl=class s extends ye{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/i,p=new C,d=new dt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/e+1)/2,d.y=(p.y/e+1)/2,h.push(d.x,d.y)}u+=f}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let v=g+m,M=v,y=v+n+1,A=v+n+2,b=v+1;o.push(M,y,b),o.push(y,A,b)}}this.setIndex(o),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},rl=class s extends ye{constructor(t=new Si([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Wt(i,3)),this.setAttribute("normal",new Wt(r,3)),this.setAttribute("uv",new Wt(a,2));function c(h){let u=i.length/3,f=h.extractPoints(e),p=f.shape,d=f.holes;Mi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let v=d[m];Mi.isClockWise(v)===!0&&(d[m]=v.reverse())}let x=Mi.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let v=d[m];p=p.concat(v)}for(let m=0,g=p.length;m<g;m++){let v=p[m];i.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){let v=x[m],M=v[0]+u,y=v[1]+u,A=v[2]+u;n.push(M,y,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return M_(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function M_(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Ys=class s extends ye{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,f=new C,p=[],d=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],M=g/n,y=a+M*o,A=t*Math.cos(y),b=Math.sqrt(t*t-A*A),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let I=w/e,E=i+I*r;u.x=-b*Math.cos(E),u.y=A,u.z=b*Math.sin(E),d.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(I+_,1-M),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let M=h[g][v+1],y=h[g][v],A=h[g+1][v],b=h[g+1][v+1];(g!==0||a>0)&&p.push(M,y,b),(g!==n-1||l<Math.PI)&&p.push(y,A,b)}this.setIndex(p),this.setAttribute("position",new Wt(d,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},al=class s extends vs{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ir=class s extends ye{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],f=new C,p=new C,d=new C;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=i;g++){let v=g/i*r;p.x=(t+e*Math.cos(m))*Math.cos(v),p.y=(t+e*Math.cos(m))*Math.sin(v),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(g/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,v=(i+1)*(x-1)+m-1,M=(i+1)*(x-1)+m,y=(i+1)*x+m;l.push(g,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ol=class s extends ye{constructor(t=1,e=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new C,f=new C,p=new C,d=new C,x=new C,m=new C,g=new C;for(let M=0;M<=n;++M){let y=M/n*r*Math.PI*2;v(y,r,a,t,p),v(y+.01,r,a,t,d),m.subVectors(d,p),g.addVectors(d,p),x.crossVectors(m,g),g.crossVectors(x,m),x.normalize(),g.normalize();for(let A=0;A<=i;++A){let b=A/i*Math.PI*2,_=-e*Math.cos(b),w=e*Math.sin(b);u.x=p.x+(_*g.x+w*x.x),u.y=p.y+(_*g.y+w*x.y),u.z=p.z+(_*g.z+w*x.z),l.push(u.x,u.y,u.z),f.subVectors(u,p).normalize(),c.push(f.x,f.y,f.z),h.push(M/n),h.push(A/i)}}for(let M=1;M<=n;M++)for(let y=1;y<=i;y++){let A=(i+1)*(M-1)+(y-1),b=(i+1)*M+(y-1),_=(i+1)*M+y,w=(i+1)*(M-1)+y;o.push(A,b,w),o.push(b,_,w)}this.setIndex(o),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(h,2));function v(M,y,A,b,_){let w=Math.cos(M),I=Math.sin(M),E=A/y*M,U=Math.cos(E);_.x=b*(2+U)*.5*w,_.y=b*(2+U)*I*.5,_.z=b*Math.sin(E)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Ss=class s extends ye{constructor(t=new Na(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new dt,h=new C,u=[],f=[],p=[],d=[];x(),this.setIndex(d),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(p,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),v(),g()}function m(M){h=t.getPointAt(M/e,h);let y=a.normals[M],A=a.binormals[M];for(let b=0;b<=i;b++){let _=b/i*Math.PI*2,w=Math.sin(_),I=-Math.cos(_);l.x=I*y.x+w*A.x,l.y=I*y.y+w*A.y,l.z=I*y.z+w*A.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=e;M++)for(let y=1;y<=i;y++){let A=(i+1)*(M-1)+(y-1),b=(i+1)*M+(y-1),_=(i+1)*M+y,w=(i+1)*(M-1)+y;d.push(A,b,w),d.push(b,_,w)}}function v(){for(let M=0;M<=e;M++)for(let y=0;y<=i;y++)c.x=M/e,c.y=y/i,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Wh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},ll=class extends ye{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new C,r=new C;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,p=u.count;for(let d=f,x=Math.min(o.count,f+p);d<x;d+=3)for(let m=0;m<3;m++){let g=o.getX(d+m),v=o.getX(d+(m+1)%3);i.fromBufferAttribute(a,g),r.fromBufferAttribute(a,v),Tm(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),Tm(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Wt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Tm(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var Am=Object.freeze({__proto__:null,BoxGeometry:Hs,CapsuleGeometry:Ar,CircleGeometry:Yo,ConeGeometry:Xs,CylinderGeometry:Ws,DodecahedronGeometry:Zo,EdgesGeometry:Jo,ExtrudeGeometry:Ms,IcosahedronGeometry:Cr,LatheGeometry:il,OctahedronGeometry:Oa,PlaneGeometry:Un,PolyhedronGeometry:vs,RingGeometry:sl,ShapeGeometry:rl,SphereGeometry:Ys,TetrahedronGeometry:al,TorusGeometry:Ir,TorusKnotGeometry:ol,TubeGeometry:Ss,WireframeGeometry:ll}),cl=class extends yn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Mt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Wr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Em(i))i.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Em(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function qn(s){let t={};for(let e=0;e<s.length;e++){let n=Wr(s[e]);for(let i in n)t[i]=n[i]}return t}function Em(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function S_(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ap(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}var op={clone:Wr,merge:qn},b_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b_,this.fragmentShader=w_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wr(t.uniforms),this.uniformsGroups=S_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Mt().setHex(i.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new C().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ve().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Re().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Te().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},za=class extends xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ba=class extends yn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ns,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},hl=class extends Ba{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return we(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},ul=class extends yn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Mt(16777215),this.specular=new Mt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ns,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Ja,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pr=class extends yn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Mt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ns,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fl=class extends yn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ns,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},dl=class extends yn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ns,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Ja,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ga=class extends yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ka=class extends yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},pl=class extends yn{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Mt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ns,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}},ml=class extends Nn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Fi(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ga(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Qg(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function ld(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let l=0;l!==t;++l)i[a++]=s[o+l]}return i}function t0(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}function T_(s,t,e,n,i=30){let r=s.clone();r.name=t;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],f=[];for(let p=0;p<c.times.length;++p){let d=c.times[p]*i;if(!(d<e||d>=n)){u.push(c.times[p]);for(let x=0;x<h;++x)f.push(c.values[p*h+x])}}u.length!==0&&(c.times=Fi(u,c.times.constructor),c.values=Fi(f,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function A_(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let a=0;a<i;++a){let o=e.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,p=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=p/3);let d=o.times.length-1,x;if(r<=o.times[0]){let g=h,v=u-h;x=o.values.slice(g,v)}else if(r>=o.times[d]){let g=d*u+h,v=g+u-h;x=o.values.slice(g,v)}else{let g=o.createInterpolant();g.evaluate(r),x=g.resultBuffer.slice()}l==="quaternion"&&new gn().fromArray(x).normalize().conjugate().toArray(x);let m=c.times.length;for(let g=0;g<m;++g)if(l==="quaternion")for(let v=0;v<p;v+=4){let M=g*p+v;gn.multiplyQuaternionsFlat(c.values,M,x,0,c.values,M)}else{let v=g*p+f,M=p-f*2;for(let y=0;y<M;++y)c.values[v+y]-=x[y]}}return s.blendMode=Qu,s}var Xh=class{static convertArray(t,e){return Fi(t,e)}static isTypedArray(t){return kg(t)}static hasTangents(t){return ga(t)}static getKeyframeOrder(t){return Qg(t)}static sortedArray(t,e,n){return ld(t,e,n)}static flattenJSON(t,e,n,i){t0(t,e,n,i)}static subclip(t,e,n,i,r=30){return T_(t,e,n,i,r)}static makeClipAdditive(t,e=0,n=t,i=30){return A_(t,e,n,i)}},bs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gl=class extends bs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ns,endingEnd:Ns}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Us:r=t,o=2*e-n;break;case Ma:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Us:a=t,l=2*n-e;break;case Ma:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-e)/(i-e),x=d*d,m=x*d,g=-f*m+2*f*x-f*d,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*d+1,M=(-1-p)*m+(1.5+p)*x+.5*d,y=p*m-p*x;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+v*a[c+A]+M*a[l+A]+y*a[u+A];return r}},Va=class extends bs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},xl=class extends bs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},_l=class extends bs{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-e)/(i-e),x=1-d;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*d;return r}let f=o*2,p=t-1;for(let d=0;d!==o;++d){let x=a[c+d],m=a[l+d],g=p*f+d*2,v=u[g],M=u[g+1],y=t*f+d*2,A=h[y],b=h[y+1],_=R_(n,e,v,A,i);r[d]=e0(_,x,M,b,m)}return r}};function e0(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function E_(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function R_(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=e0(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=E_(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ti=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fi(e,this.TimeBufferType),this.values=Fi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fi(t.times,Array),values:Fi(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),ga(t.settings)&&(n.settings={inTangents:Fi(t.settings.inTangents,Array),outTangents:Fi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _l(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ya:e=this.InterpolantFactoryMethodDiscrete;break;case Fo:e=this.InterpolantFactoryMethodLinear;break;case wo:e=this.InterpolantFactoryMethodSmooth;break;case Eh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return Fo;case this.InterpolantFactoryMethodSmooth:return wo;case this.InterpolantFactoryMethodBezier:return Eh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;ga(this.settings)&&(Rm(this.settings.inTangents,t),Rm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;ga(this.settings)&&(Cm(this.settings.inTangents,t),Cm(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){fe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){fe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&kg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){fe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===wo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,f=u-n,p=u+n;for(let d=0;d!==n;++d){let x=e[u+d];if(x!==e[f+d]||x!==e[p+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,ga(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Rm(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Cm(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Fo;var ji=class extends ti{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=ya;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}};Ha.prototype.ValueTypeName="color";var Lr=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}};Lr.prototype.ValueTypeName="number";var vl=class extends bs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Dr=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends ti{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=ya;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}};Wa.prototype.ValueTypeName="vector";var Zs=class{constructor(t="",e=-1,n=[],i=_c){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Ai(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(I_(n[a]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(ti.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Qg(l);l=ld(l,1,h),c=ld(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Lr(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function C_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Lr;case"vector":case"vector2":case"vector3":case"vector4":return Wa;case"color":return Ha;case"quaternion":return Dr;case"bool":case"boolean":return ji;case"string":return Qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function I_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=C_(s.type);if(s.times===void 0){let n=[],i=[];t0(s.keys,n,i,"value"),s.times=n,s.values=i}let e;return t.parse!==void 0?e=t.parse(s):e=new t(s.name,s.times,s.values,s.interpolation),ga(s.settings)&&(e.settings={inTangents:Fi(s.settings.inTangents,Float32Array),outTangents:Fi(s.settings.outTangents,Float32Array)}),e}var Oi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Im(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Im(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Im(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Xa=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lp=new Xa,Bn=class{constructor(t){this.manager=t!==void 0?t:lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Bn.DEFAULT_MATERIAL_NAME="__DEFAULT";var fs={},cd=class extends Error{constructor(t,e){super(t),this.response=e}},bi=class extends Bn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Oi.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(fs[t]!==void 0){fs[t].push({onLoad:e,onProgress:n,onError:i});return}fs[t]=[],fs[t].push({onLoad:e,onProgress:n,onError:i});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Zt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=fs[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,d=p!==0,x=0,m=new ReadableStream({start(g){v();function v(){u.read().then(({done:M,value:y})=>{if(M)g.close();else{x+=y.byteLength;let A=new ProgressEvent("progress",{lengthComputable:d,loaded:x,total:p});for(let b=0,_=h.length;b<_;b++){let w=h[b];w.onProgress&&w.onProgress(A)}g.enqueue(y),v()}},M=>{g.error(M)})}}});return new Response(m)}else throw new cd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(d=>p.decode(d))}}}).then(c=>{Oi.add(`file:${t}`,c);let h=fs[t];delete fs[t];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=fs[t];if(h===void 0)throw this.manager.itemError(t),c;delete fs[t];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},qh=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new bi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):fe(l),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=Zs.parse(t[n]);e.push(i)}return e}},Yh=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=[],o=new Tr,l=new bi(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(t[u],function(f){let p=r.parse(f,!0);a[u]={width:p.width,height:p.height,format:p.format,mipmaps:p.mipmaps},c+=1,c===6&&(p.mipmapCount===1&&(o.minFilter=qe),o.image=a,o.format=p.format,o.needsUpdate=!0,e&&e(o))},n,i)}if(Array.isArray(t))for(let u=0,f=t.length;u<f;++u)h(u);else l.load(t,function(u){let f=r.parse(u,!0);if(f.isCubemap){let p=f.mipmaps.length/f.mipmapCount;for(let d=0;d<p;d++){a[d]={mipmaps:[]};for(let x=0;x<f.mipmapCount;x++)a[d].mipmaps.push(f.mipmaps[d*f.mipmapCount+x]),a[d].format=f.format,a[d].width=f.width,a[d].height=f.height}o.image=a}else o.image.width=f.width,o.image.height=f.height,o.mipmaps=f.mipmaps;f.mipmapCount===1&&(o.minFilter=qe),o.format=f.format,o.needsUpdate=!0,e&&e(o)},n,i);return o}},ha=new WeakMap,Js=class extends Bn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Oi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=ha.get(a);u===void 0&&(u=[],ha.set(a,u)),u.push({onLoad:e,onError:i})}return a}let o=wa("img");function l(){h(),e&&e(this);let u=ha.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}ha.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),Oi.remove(`image:${t}`);let f=ha.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(u)}ha.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Oi.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},Zh=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=new Vs;r.colorSpace=pn;let a=new Js(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(t[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}},Jh=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new En,o=new bi(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):fe(h);return}r._applyTexData(a,c),e&&e(a,c)},n,i),a}createDataTexture(t){let e=new En;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:$n,t.wrapT=e.wrapT!==void 0?e.wrapT:$n,t.magFilter=e.magFilter!==void 0?e.magFilter:qe,t.minFilter=e.minFilter!==void 0?e.minFilter:qe,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=es),e.mipmapCount===1&&(t.minFilter=qe),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Kh=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=new fn,a=new Js(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Gi=class extends Je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ws=class extends Gi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Kf=new Te,Pm=new C,Lm=new C,Nr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Pm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pm),Lm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Kf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Kf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Fs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Kf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},gh=new C,xh=new gn,Zi=new C,Ur=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(gh,xh,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gh,xh,Zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(gh,xh,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gh,xh,Zi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ls=new C,Dm=new dt,Nm=new dt,on=class extends Ur{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z)}getViewSize(t,e){return this.getViewBounds(t,Dm,Nm),e.subVectors(Nm,Dm)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hd=class extends Nr{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=xr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},yl=class extends Gi{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new hd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},ud=class extends Nr{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},Ml=class extends Gi{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ud}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Fr=class extends Ur{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fd=class extends Nr{constructor(){super(new Fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends Gi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new fd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Sl=class extends Gi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},bl=class extends Gi{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t,e){return super.copy(t,e),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},qa=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new C)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*i),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*n),e.addScaledVector(a[4],1.092548*(n*i)),e.addScaledVector(a[5],1.092548*(i*r)),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],1.092548*(n*r)),e.addScaledVector(a[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],2*.511664*i),e.addScaledVector(a[2],2*.511664*r),e.addScaledVector(a[3],2*.511664*n),e.addScaledVector(a[4],2*.429043*n*i),e.addScaledVector(a[5],2*.429043*i*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],2*.429043*n*r),e.addScaledVector(a[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},wl=class extends Gi{constructor(t=new qa,e=1){super(void 0,e),zn('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=t}copy(t,e){return super.copy(t,e),this.sh.copy(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},Um={},Tl=class s extends Bn{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,a=new bi(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):fe(l),r.manager.itemError(t)}},n,i)}parse(t){let e=this.createMaterialFromType(t.type);return e.fromJSON(t,this.textures),e}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let n={ShadowMaterial:cl,SpriteMaterial:Gs,RawShaderMaterial:za,ShaderMaterial:xn,PointsMaterial:ks,MeshPhysicalMaterial:hl,MeshStandardMaterial:Ba,MeshPhongMaterial:ul,MeshToonMaterial:Pr,MeshNormalMaterial:fl,MeshLambertMaterial:dl,MeshDepthMaterial:Ga,MeshDistanceMaterial:ka,MeshBasicMaterial:Qn,MeshMatcapMaterial:pl,LineDashedMaterial:ml,LineBasicMaterial:Nn,Material:yn,...Um}[t],i;return n===void 0?(zn(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),i=new yn):i=new n,i}static registerMaterial(t,e){Um[t]=e}},Ya=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Or=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Al=class extends Bs{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},El=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new bi(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):fe(l),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(p,d){if(e[d]!==void 0)return e[d];let m=p.interleavedBuffers[d],g=r(p,m.buffer),v=ma(m.type,g),M;return m.isInstancedInterleavedBuffer?M=new Al(v,m.stride,m.meshPerAttribute):M=new Bs(v,m.stride),M.uuid=m.uuid,m.usage!==void 0&&M.setUsage(m.usage),e[d]=M,M}function r(p,d){if(n[d]!==void 0)return n[d];let m=p.arrayBuffers[d],g=new Uint32Array(m).buffer;return n[d]=g,g}let a=t.isInstancedBufferGeometry?new Or:new ye;t.isInstancedBufferGeometry&&typeof t.instanceCount=="number"&&(a.instanceCount=t.instanceCount);let o=t.data.index;if(o!==void 0){let p=ma(o.type,o.array);a.setIndex(new Ie(p,1))}let l=t.data.attributes;for(let p in l){let d=l[p],x;if(d.isInterleavedBufferAttribute){let m=i(t.data,d.data);x=new gs(m,d.itemSize,d.offset,d.normalized)}else{let m=ma(d.type,d.array);d.isInstancedBufferAttribute?x=new di(m,d.itemSize,d.normalized,d.meshPerAttribute):x=new Ie(m,d.itemSize,d.normalized)}d.name!==void 0&&(x.name=d.name),d.usage!==void 0&&x.setUsage(d.usage),d.gpuType!==void 0&&(x.gpuType=d.gpuType),a.setAttribute(p,x)}let c=t.data.morphAttributes;if(c)for(let p in c){let d=c[p],x=[];for(let m=0,g=d.length;m<g;m++){let v=d[m],M;if(v.isInterleavedBufferAttribute){let y=i(t.data,v.data);M=new gs(y,v.itemSize,v.offset,v.normalized)}else{let y=ma(v.type,v.array);M=new Ie(y,v.itemSize,v.normalized)}v.name!==void 0&&(M.name=v.name),v.usage!==void 0&&M.setUsage(v.usage),v.gpuType!==void 0&&(M.gpuType=v.gpuType),x.push(M)}a.morphAttributes[p]=x}t.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let u=t.data.groups||t.data.drawcalls||t.data.offsets;if(u!==void 0)for(let p=0,d=u.length;p!==d;++p){let x=u[p],m=x.count===null?1/0:x.count;a.addGroup(x.start,m,x.materialIndex)}let f=t.data.boundingSphere;return f!==void 0&&(a.boundingSphere=new vn().fromJSON(f)),t.name&&(a.name=t.name),t.userData&&(a.userData=t.userData),a}},$f={},$h=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=this.path===""?Ya.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;let o=new bi(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),fe("ObjectLoader: Can't parse "+t+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),fe("ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?Ya.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new bi(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(t,e),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+t+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(o)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),a=this.parseImages(t.images,function(){e!==void 0&&e(c)}),o=this.parseTextures(t.textures,a),l=this.parseMaterials(t.materials,o),c=this.parseObject(t.object,r,l,o,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let u=!1;for(let f in a)if(a[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,i,o,a,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(t,e){$f[t]=e}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new Si().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=new Vo().fromJSON(t[r],i);n[o.uuid]=o}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new El;for(let r=0,a=t.length;r<a;r++){let o,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in Am?o=Am[l.type].fromJSON(l,e):l.type in $f?o=$f[l.type].fromJSON(l,e):Zt(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new Tl;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){let l=t[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=Zs.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:ma(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new Xa(e);r=new Js(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let u=t[c],f=u.url;if(Array.isArray(f)){let p=[];for(let d=0,x=f.length;d<x;d++){let m=f[d],g=o(m);g!==null&&(g instanceof HTMLImageElement?p.push(g):p.push(new En(g.data,g.width,g.height)))}i[u.uuid]=new fi(p)}else{let p=o(u.url);i[u.uuid]=new fi(p)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:ma(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){i=new Js(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){let l=t[a],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u],d=await r(p);d!==null&&(d instanceof HTMLImageElement?h.push(d):h.push(new En(d.data,d.width,d.height)))}n[l.uuid]=new fi(h)}else{let h=await r(l.url);n[l.uuid]=new fi(h)}}}return n}parseTextures(t,e){function n(r,a){return typeof r=="number"?r:(Zt("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=t[r];o.image===void 0&&Zt('ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&Zt("ObjectLoader: Undefined image",o.image);let l=e[o.image],c=l.data,h;Array.isArray(c)?(h=new Vs,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new En:h=new fn,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,P_)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],Fm),h.wrapT=n(o.wrap[1],Fm)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,Om)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,Om)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(t,e,n,i,r){let a;function o(f){return e[f]===void 0&&Zt("ObjectLoader: Undefined geometry",f),e[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){let p=[];for(let d=0,x=f.length;d<x;d++){let m=f[d];n[m]===void 0&&Zt("ObjectLoader: Undefined material",m),p.push(n[m])}return p}return n[f]===void 0&&Zt("ObjectLoader: Undefined material",f),n[f]}}function c(f){return i[f]===void 0&&Zt("ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(t.type){case"Scene":a=new ms,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new Mt(t.background):a.background=c(t.background)),t.environment!==void 0&&(a.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new Bo(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new zo(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(a.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&a.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":a=new on(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new Fr(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new Sl(t.color,t.intensity);break;case"DirectionalLight":a=new Ts(t.color,t.intensity),a.target=t.target||"";break;case"PointLight":a=new Ml(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new bl(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new yl(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),a.target=t.target||"",t.map!==void 0&&(a.map=c(t.map));break;case"HemisphereLight":a=new ws(t.color,t.groundColor,t.intensity);break;case"LightProbe":let f=new qa().fromArray(t.sh);a=new wl(f,t.intensity);break;case"SkinnedMesh":h=o(t.geometry),u=l(t.material),a=new ko(h,u),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":h=o(t.geometry),u=l(t.material),a=new Le(h,u);break;case"InstancedMesh":h=o(t.geometry),u=l(t.material);let p=t.count,d=t.instanceMatrix,x=t.instanceColor;a=new Ho(h,u,p),a.instanceMatrix=new di(new Float32Array(d.array),16),x!==void 0&&(a.instanceColor=new di(new Float32Array(x.array),x.itemSize)),t.morphTexture!==void 0&&(a.morphTexture=c(t.morphTexture.uuid));break;case"BatchedMesh":h=o(t.geometry),u=l(t.material),a=new Wo(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,u),a.geometry=h,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._geometryInfo=t.geometryInfo.map(m=>{let g=null,v=null;return m.boundingBox!==void 0&&(g=new An().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(v=new vn().fromJSON(m.boundingSphere)),{...m,boundingBox:g,boundingSphere:v}}),a._instanceInfo=t.instanceInfo,a._availableInstanceIds=t.availableInstanceIds.slice().sort((m,g)=>m-g),a._availableGeometryIds=t.availableGeometryIds.slice().sort((m,g)=>m-g),a._nextIndexStart=t.nextIndexStart,a._nextVertexStart=t.nextVertexStart,a._geometryCount=t.geometryCount,a._maxInstanceCount=t.maxInstanceCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._matricesTexture=c(t.matricesTexture.uuid),a._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(a._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(a.boundingSphere=new vn().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(a.boundingBox=new An().fromJSON(t.boundingBox));break;case"LOD":a=new Go;break;case"Line":a=new Bi(o(t.geometry),l(t.material));break;case"LineLoop":a=new Xo(o(t.geometry),l(t.material));break;case"LineSegments":a=new pi(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":a=new _s(o(t.geometry),l(t.material));break;case"Sprite":a=new wr(l(t.material)),t.center!==void 0&&a.center.fromArray(t.center);break;case"Group":a=new mn;break;case"Bone":a=new Ea;break;default:a=new Je}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.pivot!==void 0&&(a.pivot=new C().fromArray(t.pivot)),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate),t.up!==void 0&&a.up.fromArray(t.up),t.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),t.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=t.morphTargetInfluences.slice()),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(a.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=t.shadow.autoUpdate),t.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=t.shadow.blurSamples),t.shadow.focus!==void 0&&(a.shadow.focus=t.shadow.focus),t.shadow.aspect!==void 0&&(a.shadow.aspect=t.shadow.aspect),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.mapType!==void 0&&(a.shadow.mapType=t.shadow.mapType),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.static!==void 0&&(a.static=t.static),t.count!==void 0&&(a.count=t.count),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){let f=t.children;for(let p=0;p<f.length;p++)a.add(this.parseObject(f[p],e,n,i,r))}if(t.animations!==void 0){let f=t.animations;for(let p=0;p<f.length;p++){let d=f[p];a.animations.push(r[d])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate),t.transition!==void 0&&(a.transition=t.transition);let f=t.levels;for(let p=0;p<f.length;p++){let d=f[p],x=a.getObjectByProperty("uuid",d.object);x!==void 0&&a.addLevel(x,d.distance,d.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?Zt("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new Je}})}},P_={UVMapping:Nl,CubeReflectionMapping:wi,CubeRefractionMapping:ts,EquirectangularReflectionMapping:kr,EquirectangularRefractionMapping:Vr},Fm={RepeatWrapping:_a,ClampToEdgeWrapping:$n,MirroredRepeatWrapping:va},Om={NearestFilter:$e,NearestMipmapNearestFilter:Ka,NearestMipmapLinearFilter:Ul,LinearFilter:qe,LinearMipmapNearestFilter:qu,LinearMipmapLinearFilter:es},jf=new WeakMap,jh=class extends Bn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Zt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Zt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Oi.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{jf.has(a)===!0?(i&&i(jf.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Oi.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),jf.set(l,c),Oi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Oi.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},_h,Za=class{static getContext(){return _h===void 0&&(_h=new(window.AudioContext||window.webkitAudioContext)),_h}static setContext(t){_h=t}},Qh=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new bi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){try{let c=l.slice(0),h=Za.getContext(),u=t+"#decode";r.manager.itemStart(u),h.decodeAudioData(c,function(f){e(f),r.manager.itemEnd(u)}).catch(function(f){o(f),r.manager.itemEnd(u)})}catch(c){o(c)}},n,i);function o(l){i?i(l):fe(l),r.manager.itemError(t)}}},zm=new Te,Bm=new Te,cr=new Te,tu=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new on,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new on,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,cr.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,a=e.near*Math.tan(mr*e.fov*.5)/e.zoom,o,l;Bm.elements[12]=-i,zm.elements[12]=i,o=-a*e.aspect+r,l=a*e.aspect+r,cr.elements[0]=2*e.near/(l-o),cr.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(cr),o=-a*e.aspect-r,l=a*e.aspect-r,cr.elements[0]=2*e.near/(l-o),cr.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(cr)}this.cameraL.matrix.copy(t.matrixWorld).multiply(Bm),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(t.matrixWorld).multiply(zm),this.cameraR.matrixWorldNeedsUpdate=!0}},ua=-90,fa=1,zr=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new on(ua,fa,t,e);i.layers=this.layers,this.add(i);let r=new on(ua,fa,t,e);r.layers=this.layers,this.add(r);let a=new on(ua,fa,t,e);a.layers=this.layers,this.add(a);let o=new on(ua,fa,t,e);o.layers=this.layers,this.add(o);let l=new on(ua,fa,t,e);l.layers=this.layers,this.add(l);let c=new on(ua,fa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Rl=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Cl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=L_.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function L_(){this._document.hidden===!1&&this.reset()}var hr=new C,Qf=new gn,D_=new C,ur=new C,fr=new C,eu=class extends Je{constructor(){super(),this.type="AudioListener",this.context=Za.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Cl}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t),this._timer.update();let e=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(hr,Qf,D_),ur.set(0,0,-1).applyQuaternion(Qf),fr.set(0,1,0).applyQuaternion(Qf),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(hr.x,n),e.positionY.linearRampToValueAtTime(hr.y,n),e.positionZ.linearRampToValueAtTime(hr.z,n),e.forwardX.linearRampToValueAtTime(ur.x,n),e.forwardY.linearRampToValueAtTime(ur.y,n),e.forwardZ.linearRampToValueAtTime(ur.z,n),e.upX.linearRampToValueAtTime(fr.x,n),e.upY.linearRampToValueAtTime(fr.y,n),e.upZ.linearRampToValueAtTime(fr.z,n)}else e.setPosition(hr.x,hr.y,hr.z),e.setOrientation(ur.x,ur.y,ur.z,fr.x,fr.y,fr.z)}},Il=class extends Je{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){Zt("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Zt("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Zt("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){Zt("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){Zt("Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Zt("Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){Zt("Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(Zt("Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},dr=new C,Gm=new gn,N_=new C,pr=new C,nu=class extends Il{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(dr,Gm,N_),pr.set(0,0,1).applyQuaternion(Gm);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(dr.x,n),e.positionY.linearRampToValueAtTime(dr.y,n),e.positionZ.linearRampToValueAtTime(dr.z,n),e.orientationX.linearRampToValueAtTime(pr.x,n),e.orientationY.linearRampToValueAtTime(pr.y,n),e.orientationZ.linearRampToValueAtTime(pr.z,n)}else e.setPosition(dr.x,dr.y,dr.z),e.setOrientation(pr.x,pr.y,pr.z)}},iu=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},Pl=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,a;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,a=i;r!==a;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,i){gn.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let a=this._workIndex*r;gn.multiplyQuaternionsFlat(t,a,t,e,t,n),gn.slerpFlat(t,e,t,e,t,a,i)}_lerp(t,e,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[n+o]*i}}_lerpAdditive(t,e,n,i,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[n+a]*i}}},cp="\\[\\]\\.:\\/",U_=new RegExp("["+cp+"]","g"),hp="[^"+cp+"]",F_="[^"+cp.replace("\\.","")+"]",O_=/((?:WC+[\/:])*)/.source.replace("WC",hp),z_=/(WCOD+)?/.source.replace("WCOD",F_),B_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hp),G_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hp),k_=new RegExp("^"+O_+z_+B_+G_+"$"),V_=["material","materials","bones","map"],vh=["__proto__","constructor","prototype"],dd=class{constructor(t,e,n){let i=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(U_,"")}static parseTrackName(t){let e=k_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);V_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(vh.includes(n)||vh.includes(e.objectIndex)||vh.includes(i)||vh.includes(r)){fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=dd;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var su=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Ai(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,l=t.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],p=f.uuid,d=e[p];if(d===void 0){d=l++,e[p]=d,t.push(f);for(let x=0,m=a;x!==m;++x)r[x].push(new Ze(f,n[x],i[x]))}else if(d<c){o=t[d];let x=--c,m=t[x];e[m.uuid]=d,t[d]=m,e[p]=x,t[x]=f;for(let g=0,v=a;g!==v;++g){let M=r[g],y=M[x],A=M[d];M[d]=y,A===void 0&&(A=new Ze(f,n[g],i[g])),M[x]=A}}else t[d]!==o&&fe("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let u=r++,f=t[u];e[f.uuid]=h,t[h]=f,e[c]=u,t[u]=l;for(let p=0,d=i;p!==d;++p){let x=n[p],m=x[u],g=x[h];x[h]=m,x[u]=g}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=t.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,u=e[h];if(u!==void 0)if(delete e[h],u<r){let f=--r,p=t[f],d=--a,x=t[d];u!==f&&(e[p.uuid]=u),t[u]=p,f!==d&&(e[x.uuid]=f),t[f]=x,t.pop();for(let m=0,g=i;m!==g;++m){let v=n[m],M=v[f],y=v[d];v[u]=M,v[f]=y,v.pop()}}else{let f=--a,p=t[f];u!==f&&(e[p.uuid]=u),t[u]=p,t.pop();for(let d=0,x=i;d!==x;++d){let m=n[d];m[u]=m[f],m.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[t]=i,a.push(t),o.push(e),r.push(u);for(let f=h,p=l.length;f!==p;++f){let d=l[f];u[f]=new Ze(d,t,e)}return u}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=i[o];e[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},Ll=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:Ns,endingEnd:Ns};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=kd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,r=t._clip.duration,a=r/i,o=i/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Qu:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case _c:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,a=n===Vd;if(t===0)return r===-1?i:a&&(r&1)===1?e-i:i;if(n===Gd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=e||i<0){let o=Math.floor(i/e);i-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings,r=i.endingStart,a=i.endingEnd;if(n?(i.endingStart=Us,i.endingEnd=Us):(t?i.endingStart=this.zeroSlopeAtStart?Us:Ns:i.endingStart=Ma,e?i.endingEnd=this.zeroSlopeAtEnd?Us:Ns:i.endingEnd=Ma),i.endingStart!==r||i.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=n,this}},H_=new Float32Array(1),ru=class extends ai{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let f=i[u],p=f.name,d=h.get(p);if(d!==void 0)++d.referenceCount,a[u]=d;else{if(d=a[u],d!==void 0){d._cacheIndex===null&&(++d.referenceCount,this._addInactiveBinding(d,l,p));continue}let x=e&&e._propertyBindings[u].binding.parsedPath;d=new Pl(Ze.create(n,p,x),f.ValueTypeName,f.getValueSize()),++d.referenceCount,this._addInactiveBinding(d,l,p),a[u]=d}o[u].resultBuffer=d.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,a=r.get(e);if(a===void 0)a={knownActions:[t],actionByRoot:new Map},t._byClipCacheIndex=0,r.set(e,a);else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),a.actionByRoot.set(n,t)}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=o.actionByRoot,f=(t._localRoot||this._root).uuid;u.delete(f),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i.get(e);a===void 0&&(a=new Map,i.set(e,a)),a.set(n,t),t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(i),l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),o.delete(r),o.size===0&&a.delete(i)}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Va(new Float32Array(2),new Float32Array(2),1,H_),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,a=typeof t=="string"?Zs.findByName(i,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=_c),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Ll(this,a,e,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?Zs.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(i)||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(e);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let i=this._bindingsByRootAndName,r=i.get(e);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},au=class extends Aa{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new vr(null,t,e,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(i)}},ou=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},W_=0,lu=class extends ai{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:W_++}),this.name="",this.usage=vc,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=e[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},cu=class{constructor(t,e,n,i,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=a,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},km=new Te,Ks=class{constructor(t,e,n=0,i=1/0){this.ray=new xs(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):fe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return km.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(km),this}intersectObject(t,e=!0,n=[]){return pd(t,this,n,e),n.sort(Vm),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)pd(t[i],this,n,e);return n.sort(Vm),n}};function Vm(s,t){return s.distance-t.distance}function pd(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)pd(r[a],t,e,!0)}}var hu=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Zt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},uu=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=we(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(we(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},fu=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},mp=class mp{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};mp.prototype.isMatrix2=!0;var du=mp,Hm=new dt,Dl=class{constructor(t=new dt(1/0,1/0),e=new dt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hm.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hm).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Wm=new C,yh=new C,da=new C,pa=new C,td=new C,X_=new C,q_=new C,pu=class{constructor(t=new C,e=new C){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Wm.subVectors(t,this.start),yh.subVectors(this.end,this.start);let n=yh.dot(yh);if(n===0)return 0;let r=yh.dot(Wm)/n;return e&&(r=we(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=X_,n=q_){let i=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;da.subVectors(c,o),pa.subVectors(h,l),td.subVectors(o,l);let u=da.dot(da),f=pa.dot(pa),p=pa.dot(td);if(u<=i&&f<=i)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(u<=i)r=0,a=p/f,a=we(a,0,1);else{let d=da.dot(td);if(f<=i)a=0,r=we(-d/u,0,1);else{let x=da.dot(pa),m=u*f-x*x;m!==0?r=we((x*p-d*f)/m,0,1):r=0,a=(x*r+p)/f,a<0?(a=0,r=we(-d/u,0,1)):a>1&&(a=1,r=we((x-d)/u,0,1))}}return e.copy(o).addScaledVector(da,r),n.copy(l).addScaledVector(pa,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Xm=new C,mu=class extends Je{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new ye,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Wt(i,3));let r=new Nn({fog:!1,toneMapped:!1});this.cone=new pi(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),Xm.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Xm),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Ds=new C,Mh=new Te,ed=new Te,gu=class extends pi{constructor(t){let e=n0(t),n=new ye,i=[],r=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Wt(i,3)),n.setAttribute("color",new Wt(r,3));let a=new Nn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let o=new Mt(255),l=new Mt(65280);this.setColors(o,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");ed.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){let o=e[r];o.parent&&o.parent.isBone&&(Mh.multiplyMatrices(ed,o.matrixWorld),Ds.setFromMatrixPosition(Mh),i.setXYZ(a,Ds.x,Ds.y,Ds.z),Mh.multiplyMatrices(ed,o.parent.matrixWorld),Ds.setFromMatrixPosition(Mh),i.setXYZ(a+1,Ds.x,Ds.y,Ds.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,t.r,t.g,t.b),i.setXYZ(r+1,e.r,e.g,e.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function n0(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push(...n0(s.children[e]));return t}var xu=class extends Le{constructor(t,e,n){let i=new Ys(e,4,2),r=new Qn({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Y_=new C,qm=new Mt,Ym=new Mt,_u=class extends Je{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Oa(e);i.rotateY(Math.PI*.5),this.material=new Qn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new Ie(a,3)),this.add(new Le(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");qm.copy(this.light.color),Ym.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?qm:Ym;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),t.lookAt(Y_.setFromMatrixPosition(this.light.matrixWorld).negate())}},vu=class extends pi{constructor(t=10,e=10,n=4473924,i=8947848){n=new Mt(n),i=new Mt(i);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let f=0,p=0,d=-o;f<=e;f++,d+=a){l.push(-o,0,d,o,0,d),l.push(d,0,-o,d,0,o);let x=f===r?n:i;x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3}let h=new ye;h.setAttribute("position",new Wt(l,3)),h.setAttribute("color",new Wt(c,3));let u=new Nn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},yu=class extends pi{constructor(t=10,e=16,n=8,i=64,r=4473924,a=8947848){r=new Mt(r),a=new Mt(a);let o=[],l=[];if(e>1)for(let u=0;u<e;u++){let f=u/e*(Math.PI*2),p=Math.sin(f)*t,d=Math.cos(f)*t;o.push(0,0,0),o.push(p,0,d);let x=u&1?r:a;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let u=0;u<n;u++){let f=u&1?r:a,p=t-t/n*u;for(let d=0;d<i;d++){let x=d/i*(Math.PI*2),m=Math.sin(x)*p,g=Math.cos(x)*p;o.push(m,0,g),l.push(f.r,f.g,f.b),x=(d+1)/i*(Math.PI*2),m=Math.sin(x)*p,g=Math.cos(x)*p,o.push(m,0,g),l.push(f.r,f.g,f.b)}}let c=new ye;c.setAttribute("position",new Wt(o,3)),c.setAttribute("color",new Wt(l,3));let h=new Nn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Zm=new C,Sh=new C,Jm=new C,Mu=class extends Je{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new ye;i.setAttribute("position",new Wt([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new Nn({fog:!1,toneMapped:!1});this.lightPlane=new Bi(i,r),this.add(this.lightPlane),i=new ye,i.setAttribute("position",new Wt([0,0,0,0,0,1],3)),this.targetLine=new Bi(i,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Zm.setFromMatrixPosition(this.light.matrixWorld),Sh.setFromMatrixPosition(this.light.target.matrixWorld),Jm.subVectors(Sh,Zm),this.lightPlane.lookAt(Sh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Sh),this.targetLine.scale.z=Jm.length()}},bh=new C,un=new Ur,Su=class extends pi{constructor(t){let e=new ye,n=new Nn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(d,x){l(d),l(x)}function l(d){i.push(0,0,0),r.push(0,0,0),a[d]===void 0&&(a[d]=[]),a[d].push(i.length/3-1)}e.setAttribute("position",new Wt(i,3)),e.setAttribute("color",new Wt(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new Mt(16755200),h=new Mt(16711680),u=new Mt(43775),f=new Mt(16777215),p=new Mt(3355443);this.setColors(c,h,u,f,p)}setColors(t,e,n,i,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,i=1,r,a;if(un.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===ri)r=-1,a=1;else if(this.camera.coordinateSystem===Fs)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);dn("c",e,t,un,0,0,r),dn("t",e,t,un,0,0,a),dn("n1",e,t,un,-n,-i,r),dn("n2",e,t,un,n,-i,r),dn("n3",e,t,un,-n,i,r),dn("n4",e,t,un,n,i,r),dn("f1",e,t,un,-n,-i,a),dn("f2",e,t,un,n,-i,a),dn("f3",e,t,un,-n,i,a),dn("f4",e,t,un,n,i,a),dn("u1",e,t,un,n*.7,i*1.1,r),dn("u2",e,t,un,-n*.7,i*1.1,r),dn("u3",e,t,un,0,i*2,r),dn("cf1",e,t,un,-n,0,a),dn("cf2",e,t,un,n,0,a),dn("cf3",e,t,un,0,-i,a),dn("cf4",e,t,un,0,i,a),dn("cn1",e,t,un,-n,0,r),dn("cn2",e,t,un,n,0,r),dn("cn3",e,t,un,0,-i,r),dn("cn4",e,t,un,0,i,r),t.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function dn(s,t,e,n,i,r,a){bh.set(i,r,a).unproject(n);let o=t[s];if(o!==void 0){let l=e.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],bh.x,bh.y,bh.z)}}var wh=new An,bu=class extends pi{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new ye;r.setIndex(new Ie(n,1)),r.setAttribute("position",new Ie(i,3)),super(r,new Nn({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&wh.setFromObject(this.object),wh.isEmpty())return;let t=wh.min,e=wh.max,n=this.geometry.attributes.position,i=n.array;i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=t.x,i[4]=e.y,i[5]=e.z,i[6]=t.x,i[7]=t.y,i[8]=e.z,i[9]=e.x,i[10]=t.y,i[11]=e.z,i[12]=e.x,i[13]=e.y,i[14]=t.z,i[15]=t.x,i[16]=e.y,i[17]=t.z,i[18]=t.x,i[19]=t.y,i[20]=t.z,i[21]=e.x,i[22]=t.y,i[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},wu=class extends pi{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new ye;r.setIndex(new Ie(n,1)),r.setAttribute("position",new Wt(i,3)),super(r,new Nn({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Tu=class extends Bi{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new ye;a.setAttribute("position",new Wt(r,3)),a.computeBoundingSphere(),super(a,new Nn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new ye;l.setAttribute("position",new Wt(o,3)),l.computeBoundingSphere(),this.add(new Le(l,new Qn({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Km=new C,Th,nd,Au=class extends Je{constructor(t=new C(0,0,1),e=new C(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Th===void 0&&(Th=new ye,Th.setAttribute("position",new Wt([0,0,0,0,1,0],3)),nd=new Xs(.5,1,5,1),nd.translate(0,-.5,0)),this.position.copy(e),this.line=new Bi(Th,new Nn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Le(nd,new Qn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Km.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Km,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Eu=class extends pi{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new ye;i.setAttribute("position",new Wt(e,3)),i.setAttribute("color",new Wt(n,3));let r=new Nn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new Mt,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Ru=class{constructor(){this.type="ShapePath",this.color=new Mt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new qs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,a){return this.currentPath.bezierCurveTo(t,e,n,i,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,u=c.length;for(let f=0,p=u-1;f<u;p=f++){let d=c[f],x=c[p];d.y>l.y!=x.y>l.y&&l.x<(x.x-d.x)*(l.y-d.y)/(x.y-d.y)+d.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new dt);if(t(h,l))return h;let u=h.y,f=[],p=l.length;for(let d=0;d<p;d++){let x=l[d],m=l[(d+1)%p];if(x.y>u!=m.y>u){let g=x.x+(u-x.y)*(m.x-x.x)/(m.y-x.y);f.push(g)}}return f.length>1&&(f.sort((d,x)=>d-x),h.x=(f[0]+f[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Zt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Mi.area(c);if(h===0)continue;let u=new Dl;for(let f=0;f<c.length;f++)u.expandByPoint(c[f]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:e(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let f=r[u];if(f.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,f.points)){c.container=f.exclude?f.container:f,h=f.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Si;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new qs;h.curves=l.subPath.curves,c.holes.push(h)}return a}},Cu=class extends ai{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},ds=Z_();function Z_(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function J_(s){Math.abs(s)>65504&&Zt("DataUtils.toHalfFloat(): Value out of range."),s=we(s,-65504,65504),ds.floatView[0]=s;let t=ds.uint32View[0],e=t>>23&511;return ds.baseTable[e]+((t&8388607)>>ds.shiftTable[e])}function K_(s){let t=s>>10;return ds.uint32View[0]=ds.mantissaTable[ds.offsetTable[t]+(s&1023)]+ds.exponentTable[t],ds.floatView[0]}var Iu=class{static toHalfFloat(t){return J_(t)}static fromHalfFloat(t){return K_(t)}};function $_(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function j_(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function Q_(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function of(s,t,e,n){let i=tv(n);switch(e){case $u:return s*t;case Bl:return s*t/i.components*i.byteLength;case $a:return s*t/i.components*i.byteLength;case As:return s*t*2/i.components*i.byteLength;case Gl:return s*t*2/i.components*i.byteLength;case ju:return s*t*3/i.components*i.byteLength;case Cn:return s*t*4/i.components*i.byteLength;case kl:return s*t*4/i.components*i.byteLength;case ja:case Qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Hl:case Xl:return Math.max(s,16)*Math.max(t,8)/4;case Vl:case Wl:return Math.max(s,8)*Math.max(t,8)/2;case ql:case Yl:case Jl:case Kl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Zl:case no:case $l:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case jl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case tc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ec:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case nc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ic:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case sc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case rc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ac:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case oc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case lc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case cc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case hc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case uc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case fc:case dc:case pc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case mc:case gc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case io:case xc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tv(s){switch(s){case ei:case Yu:return{byteLength:1,components:1};case Hr:case Zu:case Ti:return{byteLength:2,components:1};case Ol:case zl:return{byteLength:2,components:4};case gi:case Fl:case Rn:return{byteLength:4,components:1};case Ju:case Ku:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Pu=class{static contain(t,e){return $_(t,e)}static cover(t,e){return j_(t,e)}static fill(t){return Q_(t)}static getByteLength(t,e,n,i){return of(t,e,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function w0(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ev(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,h,u),l.onUploadCallback();let d;if(h instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=s.HALF_FLOAT;else if(h instanceof Uint16Array)d=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=s.SHORT;else if(h instanceof Uint32Array)d=s.UNSIGNED_INT;else if(h instanceof Int32Array)d=s.INT;else if(h instanceof Int8Array)d=s.BYTE;else if(h instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,u);else{f.sort(i);let p=0;for(let d=1;d<f.length;d++){let x=f[p],m=f[d];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,f[p]=m)}f.length=p+1;for(let d=0,x=f.length;d<x;d++){let m=f[d];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var nv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,iv=`#ifdef USE_ALPHAHASH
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
#endif`,sv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,av=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ov=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lv=`#ifdef USE_AOMAP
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
#endif`,cv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hv=`#ifdef USE_BATCHING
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
#endif`,uv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mv=`#ifdef USE_IRIDESCENCE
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
#endif`,gv=`#ifdef USE_BUMPMAP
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
#endif`,xv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_v=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tv=`#define PI 3.141592653589793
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
} // validated`,Av=`vec3 transformedNormal = objectNormal;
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
#endif`,Ev=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Iv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Nv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Uv=`#ifdef USE_ENVMAP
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
#endif`,Fv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ov=`#ifdef USE_ENVMAP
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
#endif`,zv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vv=`#ifdef USE_GRADIENTMAP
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
}`,Hv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yv=`#ifdef USE_ANISOTROPY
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
#endif`,Zv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jv=`PhysicalMaterial material;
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
#endif`,Qv=`uniform sampler2D dfgLUT;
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
}`,ty=`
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
#endif`,ey=`#if defined( RE_IndirectDiffuse )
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
#endif`,ny=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ay=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ly=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uy=`#if defined( USE_POINTS_UV )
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
#endif`,fy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,py=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,my=`#if defined( USE_MORPHCOLORS )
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
#endif`,gy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xy=`#ifdef USE_MORPHTARGETS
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
#endif`,_y=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,My=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,by=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wy=`#ifdef USE_NORMALMAP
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
#endif`,Ty=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ay=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ey=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ry=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Iy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Py=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ly=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ny=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,By=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gy=`float getShadowMask() {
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
}`,ky=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vy=`#ifdef USE_SKINNING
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
#endif`,Hy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wy=`#ifdef USE_SKINNING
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
#endif`,Xy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jy=`#ifdef USE_TRANSMISSION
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
#endif`,Ky=`#ifdef USE_TRANSMISSION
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n1=`uniform sampler2D t2D;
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`uniform float backgroundBlurriness;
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`#include <common>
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
}`,l1=`#if DEPTH_PACKING == 3200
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
}`,c1=`#define DISTANCE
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
}`,h1=`#define DISTANCE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`uniform float scale;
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#include <common>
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
}`,g1=`uniform vec3 diffuse;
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
}`,x1=`#define LAMBERT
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
}`,_1=`#define LAMBERT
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
}`,v1=`#define MATCAP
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
}`,y1=`#define MATCAP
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
}`,M1=`#define NORMAL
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
}`,S1=`#define NORMAL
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
}`,b1=`#define PHONG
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
}`,w1=`#define PHONG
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
}`,T1=`#define STANDARD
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
}`,A1=`#define STANDARD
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
}`,E1=`#define TOON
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
}`,R1=`#define TOON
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
}`,C1=`uniform float size;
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
}`,I1=`uniform vec3 diffuse;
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
}`,P1=`#include <common>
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
}`,L1=`uniform vec3 color;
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
}`,D1=`uniform float rotation;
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
}`,N1=`uniform vec3 diffuse;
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
}`,Ne={alphahash_fragment:nv,alphahash_pars_fragment:iv,alphamap_fragment:sv,alphamap_pars_fragment:rv,alphatest_fragment:av,alphatest_pars_fragment:ov,aomap_fragment:lv,aomap_pars_fragment:cv,batching_pars_vertex:hv,batching_vertex:uv,begin_vertex:fv,beginnormal_vertex:dv,bsdfs:pv,iridescence_fragment:mv,bumpmap_pars_fragment:gv,clipping_planes_fragment:xv,clipping_planes_pars_fragment:_v,clipping_planes_pars_vertex:vv,clipping_planes_vertex:yv,color_fragment:Mv,color_pars_fragment:Sv,color_pars_vertex:bv,color_vertex:wv,common:Tv,defaultnormal_vertex:Av,displacementmap_pars_vertex:Ev,displacementmap_vertex:Rv,emissivemap_fragment:Cv,emissivemap_pars_fragment:Iv,colorspace_fragment:Pv,colorspace_pars_fragment:Lv,envmap_fragment:Dv,envmap_common_pars_fragment:Nv,envmap_pars_fragment:Uv,envmap_pars_vertex:Fv,envmap_physical_pars_fragment:Yv,envmap_vertex:Ov,fog_vertex:zv,fog_pars_vertex:Bv,fog_fragment:Gv,fog_pars_fragment:kv,gradientmap_pars_fragment:Vv,lightmap_pars_fragment:Hv,lights_lambert_fragment:Wv,lights_lambert_pars_fragment:Xv,lights_pars_begin:qv,lights_toon_fragment:Zv,lights_toon_pars_fragment:Jv,lights_phong_fragment:Kv,lights_phong_pars_fragment:$v,lights_physical_fragment:jv,lights_physical_pars_fragment:Qv,lights_fragment_begin:ty,lights_fragment_maps:ey,lights_fragment_end:ny,lightprobes_pars_fragment:iy,logdepthbuf_fragment:sy,logdepthbuf_pars_fragment:ry,logdepthbuf_pars_vertex:ay,logdepthbuf_vertex:oy,map_fragment:ly,map_pars_fragment:cy,map_particle_fragment:hy,map_particle_pars_fragment:uy,metalnessmap_fragment:fy,metalnessmap_pars_fragment:dy,morphinstance_vertex:py,morphcolor_vertex:my,morphnormal_vertex:gy,morphtarget_pars_vertex:xy,morphtarget_vertex:_y,normal_fragment_begin:vy,normal_fragment_maps:yy,normal_pars_fragment:My,normal_pars_vertex:Sy,normal_vertex:by,normalmap_pars_fragment:wy,clearcoat_normal_fragment_begin:Ty,clearcoat_normal_fragment_maps:Ay,clearcoat_pars_fragment:Ey,iridescence_pars_fragment:Ry,opaque_fragment:Cy,packing:Iy,premultiplied_alpha_fragment:Py,project_vertex:Ly,dithering_fragment:Dy,dithering_pars_fragment:Ny,roughnessmap_fragment:Uy,roughnessmap_pars_fragment:Fy,shadowmap_pars_fragment:Oy,shadowmap_pars_vertex:zy,shadowmap_vertex:By,shadowmask_pars_fragment:Gy,skinbase_vertex:ky,skinning_pars_vertex:Vy,skinning_vertex:Hy,skinnormal_vertex:Wy,specularmap_fragment:Xy,specularmap_pars_fragment:qy,tonemapping_fragment:Yy,tonemapping_pars_fragment:Zy,transmission_fragment:Jy,transmission_pars_fragment:Ky,uv_pars_fragment:$y,uv_pars_vertex:jy,uv_vertex:Qy,worldpos_vertex:t1,background_vert:e1,background_frag:n1,backgroundCube_vert:i1,backgroundCube_frag:s1,cube_vert:r1,cube_frag:a1,depth_vert:o1,depth_frag:l1,distance_vert:c1,distance_frag:h1,equirect_vert:u1,equirect_frag:f1,linedashed_vert:d1,linedashed_frag:p1,meshbasic_vert:m1,meshbasic_frag:g1,meshlambert_vert:x1,meshlambert_frag:_1,meshmatcap_vert:v1,meshmatcap_frag:y1,meshnormal_vert:M1,meshnormal_frag:S1,meshphong_vert:b1,meshphong_frag:w1,meshphysical_vert:T1,meshphysical_frag:A1,meshtoon_vert:E1,meshtoon_frag:R1,points_vert:C1,points_frag:I1,shadow_vert:P1,shadow_frag:L1,sprite_vert:D1,sprite_frag:N1},ro=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Vs(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Hs(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:Wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:js});r.uniforms.tEquirect.value=e;let a=new Le(i,r),o=e.minFilter;return e.minFilter===es&&(e.minFilter=qe),new zr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},hf=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new zr(1,10,null),this._boxMesh=new Le(new Hs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===wi||t.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=s0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=i0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=s0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=i0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function uf(s,t,e){return new ro(s,{minFilter:es,generateMipmaps:t,type:Ti,colorSpace:Sa,depthBuffer:e})}function ao(s,t,e){return new xn({name:s,uniforms:t,vertexShader:Ne.cube_vert,fragmentShader:e,side:Mn,blending:js,depthTest:!1,depthWrite:!1})}function i0(s){return ao(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function s0(s){return ao(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var U1=256,r0=256,F1=512,_p=class{constructor(t){this._cubeMapGenerator=new hf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(yc(6/r),16),U1),o=Math.min(2*a,r0),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=uf(a,!1,!1),n.texture.minFilter=qe);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=O1());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===wi||t.mapping===ts?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(yc(i),r0),F1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=uf(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function O1(){return ao("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var $t={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Re}},envmap:{envMap:{value:null},envMapRotation:{value:new Re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Re},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0},uvTransform:{value:new Re}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}}},Hi={basic:{uniforms:qn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:qn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:qn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:qn([$t.common,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.roughnessmap,$t.metalnessmap,$t.fog,$t.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:qn([$t.common,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.gradientmap,$t.fog,$t.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:qn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:qn([$t.points,$t.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:qn([$t.common,$t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:qn([$t.common,$t.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:qn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:qn([$t.sprite,$t.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Re}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distance:{uniforms:qn([$t.common,$t.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distance_vert,fragmentShader:Ne.distance_frag},shadow:{uniforms:qn([$t.lights,$t.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};Hi.physical={uniforms:qn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Re},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Re},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Re},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Re},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Re},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Re}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};var lf={r:0,b:0,g:0},z1=new Te,T0=new Re;T0.set(-1,0,0,0,1,0,0,0,1);function B1(s,t,e,n,i,r){let a=new Mt(0),o=i===!0?0:1,l,c,h=null,u=0,f=null,p=new WeakMap,d=null;function x(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let _=b.mapping;(_===wi||_===ts||_===kr||_===Vr)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(A):b=t.get(b)}return b}function m(A){let b=A.background,_=p.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(A,_));let w=A.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==w){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;d===null&&(d=new _p(s)),_.renderTarget=d.fromTexture(b,w,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function g(A){let b=!1,_=x(A);_===null?M(a,o):_&&_.isColor&&(M(_,1),b=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(A,b){let _=x(b);_&&_.isCubeTexture?(c===void 0&&(c=new Le(new Hs(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Wr(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,I,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(z1.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(T0),c.material.toneMapped=Be.getTransfer(_.colorSpace)!==Ye,(h!==_||u!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Le(new Un(2,2),new xn({name:"BackgroundMaterial",uniforms:Wr(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Be.getTransfer(_.colorSpace)!==Ye,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function M(A,b){A.getRGB(lf,ap(s)),e.buffers.color.setClear(lf.r,lf.g,lf.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,M(a,o)},render:g,addToRenderList:v,dispose:y}}function G1(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(U,B,z,H,Z){let tt=!1,X=u(U,H,z,B);r!==X&&(r=X,c(r.object)),tt=p(U,H,z,Z),tt&&d(U,H,z,Z),Z!==null&&t.update(Z,s.ELEMENT_ARRAY_BUFFER),(tt||a)&&(a=!1,y(U,B,z,H),Z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return s.createVertexArray()}function c(U){return s.bindVertexArray(U)}function h(U){return s.deleteVertexArray(U)}function u(U,B,z,H){let Z=H.wireframe===!0,tt=n[B.id];tt===void 0&&(tt={},n[B.id]=tt);let X=U.isInstancedMesh===!0?U.id:0,lt=tt[X];lt===void 0&&(lt={},tt[X]=lt);let j=lt[z.id];j===void 0&&(j={},lt[z.id]=j);let ct=j[Z];return ct===void 0&&(ct=f(l()),j[Z]=ct),ct}function f(U){let B=[],z=[],H=[];for(let Z=0;Z<e;Z++)B[Z]=0,z[Z]=0,H[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:z,attributeDivisors:H,object:U,attributes:{},index:null}}function p(U,B,z,H){let Z=r.attributes,tt=B.attributes,X=0,lt=z.getAttributes();for(let j in lt)if(lt[j].location>=0){let Ot=Z[j],jt=tt[j];if(jt===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(jt=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(jt=U.instanceColor)),Ot===void 0||Ot.attribute!==jt||jt&&Ot.data!==jt.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function d(U,B,z,H){let Z={},tt=B.attributes,X=0,lt=z.getAttributes();for(let j in lt)if(lt[j].location>=0){let Ot=tt[j];Ot===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(Ot=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(Ot=U.instanceColor));let jt={};jt.attribute=Ot,Ot&&Ot.data&&(jt.data=Ot.data),Z[j]=jt,X++}r.attributes=Z,r.attributesNum=X,r.index=H}function x(){let U=r.newAttributes;for(let B=0,z=U.length;B<z;B++)U[B]=0}function m(U){g(U,0)}function g(U,B){let z=r.newAttributes,H=r.enabledAttributes,Z=r.attributeDivisors;z[U]=1,H[U]===0&&(s.enableVertexAttribArray(U),H[U]=1),Z[U]!==B&&(s.vertexAttribDivisor(U,B),Z[U]=B)}function v(){let U=r.newAttributes,B=r.enabledAttributes;for(let z=0,H=B.length;z<H;z++)B[z]!==U[z]&&(s.disableVertexAttribArray(z),B[z]=0)}function M(U,B,z,H,Z,tt,X){X===!0?s.vertexAttribIPointer(U,B,z,Z,tt):s.vertexAttribPointer(U,B,z,H,Z,tt)}function y(U,B,z,H){x();let Z=H.attributes,tt=z.getAttributes(),X=B.defaultAttributeValues;for(let lt in tt){let j=tt[lt];if(j.location>=0){let ct=Z[lt];if(ct===void 0&&(lt==="instanceMatrix"&&U.instanceMatrix&&(ct=U.instanceMatrix),lt==="instanceColor"&&U.instanceColor&&(ct=U.instanceColor)),ct!==void 0){let Ot=ct.normalized,jt=ct.itemSize,$=t.get(ct);if($===void 0)continue;let et=$.buffer,Vt=$.type,Xt=$.bytesPerElement,ie=Vt===s.INT||Vt===s.UNSIGNED_INT||ct.gpuType===Fl;if(ct.isInterleavedBufferAttribute){let Pt=ct.data,ae=Pt.isInterleavedBuffer===!0?Pt.stride:Pt.itemSize,Y=ct.offset;if(Pt.isInstancedInterleavedBuffer||Pt.isInstancedBufferAttribute){for(let kt=0;kt<j.locationSize;kt++)g(j.location+kt,Pt.meshPerAttribute);U.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let kt=0;kt<j.locationSize;kt++)m(j.location+kt);s.bindBuffer(s.ARRAY_BUFFER,et);for(let kt=0;kt<j.locationSize;kt++)M(j.location+kt,jt/j.locationSize,Vt,Ot,ae*Xt,(Y+jt/j.locationSize*kt)*Xt,ie)}else{if(ct.isInstancedBufferAttribute){for(let Pt=0;Pt<j.locationSize;Pt++)g(j.location+Pt,ct.meshPerAttribute);U.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Pt=0;Pt<j.locationSize;Pt++)m(j.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,et);for(let Pt=0;Pt<j.locationSize;Pt++)M(j.location+Pt,jt/j.locationSize,Vt,Ot,jt*Xt,jt/j.locationSize*Pt*Xt,ie)}}else if(X!==void 0){let Ot=X[lt];if(Ot!==void 0)switch(Ot.length){case 2:s.vertexAttrib2fv(j.location,Ot);break;case 3:s.vertexAttrib3fv(j.location,Ot);break;case 4:s.vertexAttrib4fv(j.location,Ot);break;default:s.vertexAttrib1fv(j.location,Ot)}}}}v()}function A(){I();for(let U in n){let B=n[U];for(let z in B){let H=B[z];for(let Z in H){let tt=H[Z];for(let X in tt)h(tt[X].object),delete tt[X];delete H[Z]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let B=n[U.id];for(let z in B){let H=B[z];for(let Z in H){let tt=H[Z];for(let X in tt)h(tt[X].object),delete tt[X];delete H[Z]}}delete n[U.id]}function _(U){for(let B in n){let z=n[B];for(let H in z){let Z=z[H];if(Z[U.id]===void 0)continue;let tt=Z[U.id];for(let X in tt)h(tt[X].object),delete tt[X];delete Z[U.id]}}}function w(U){for(let B in n){let z=n[B],H=U.isInstancedMesh===!0?U.id:0,Z=z[H];if(Z!==void 0){for(let tt in Z){let X=Z[tt];for(let lt in X)h(X[lt].object),delete X[lt];delete Z[tt]}delete z[H],Object.keys(z).length===0&&delete n[B]}}}function I(){E(),a=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function k1(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function V1(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==Cn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===Ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ei&&_!==Rn&&!w&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:A,samples:b}}function H1(s){let t=this,e=null,n=0,i=!1,r=!1,a=new yi,o=new Re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||i;return i=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let d=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||d===null||d.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,M=v*4,y=g.clippingState||null;l.value=y,y=h(d,f,M,p);for(let A=0;A!==M;++A)y[A]=e[A];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,d){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,d!==!0||m===null){let g=p+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=p;M!==x;++M,y+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var a0=256,W1=3,X1=20,A0=256,E0=16,q1=3,Y1=new C,Z1=new Mt,bc=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=Y1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Z1));let m=new zr(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(a0,yc(t))}_fromTexture(t,e){t.mapping===wi||t.mapping===ts?this._setSize(t.image.length===0?a0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=uf(t,!1,!1),n=Math.log2(t)-W1;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uf(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=J1(),this._integrationMaterial=K1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/E0);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-q1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(A0*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$1());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function J1(){return ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${A0}u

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
	`)}function K1(){return ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:E0}},`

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
	`)}function $1(){return ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${X1}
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
	`)}function j1(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===kr||p===Vr)if(t.has(f)){let d=t.get(f).texture;return o(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let x=new ro(d.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===kr||p===Vr,x=p===wi||p===ts;if(d||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new bc(s)),m=d?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return d&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new bc(s)),m=d?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,p){return p===kr?f.mapping=wi:p===Vr&&(f.mapping=ts),f}function l(f){let p=0,d=6;for(let x=0;x<d;x++)f[x]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Q1(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&zn("WebGLRenderer: "+n+" extension not supported."),i}}}function tM(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(d=>delete i[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id],a.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(d){let x=d.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(d){let x=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,M=m.count>=65535?br:Sr,y=new M(Math.ceil(v/3)*6,1),A=y.array;if(x!==null){let _=x.array;g=x.version;for(let w=0,I=0;w<v;w+=3){let E=_[w+0],U=_[w+1],B=_[w+2];A[I++]=E,A[I++]=U,A[I++]=U,A[I++]=B,A[I++]=B,A[I++]=E}}else{g=m.version;for(let _=0,w=0;_<v;_+=3){let I=_+0,E=_+1,U=_+2;A[w++]=I,A[w++]=E,A[w++]=E,A[w++]=U,A[w++]=U,A[w++]=I}}y.version=g;let b=r.get(d);b&&t.remove(b),r.set(d,y)}function f(d){let x=r.get(d);if(x){let m=d.index;m!==null&&x.version<m.version&&u(d)}else u(d);return r.get(d)}function p(){for(let d in i){let x=i[d].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function eM(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,u*a,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let x=0;for(let m=0;m<p;m++)x+=f[m];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function nM(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:fe("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function iM(s,t,e){let n=new WeakMap,i=new Ve;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let I=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;p===!0&&(M=1),d===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*A*4*u),_=new _r(b,y,A,u);_.type=Rn,_.needsUpdate=!0;let w=M*4;for(let E=0;E<u;E++){let U=m[E],B=g[E],z=v[E],H=y*A*4*E;for(let Z=0;Z<U.count;Z++){let tt=Z*w;p===!0&&(i.fromBufferAttribute(U,Z),b[H+tt+0]=i.x,b[H+tt+1]=i.y,b[H+tt+2]=i.z,b[H+tt+3]=0),d===!0&&(i.fromBufferAttribute(B,Z),b[H+tt+4]=i.x,b[H+tt+5]=i.y,b[H+tt+6]=i.z,b[H+tt+7]=0),x===!0&&(i.fromBufferAttribute(z,Z),b[H+tt+8]=i.x,b[H+tt+9]=i.y,b[H+tt+10]=i.z,b[H+tt+11]=z.itemSize===4?i.w:1)}}f={count:u,texture:_,size:new dt(y,A)},n.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",d),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function sM(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var rM={[Bu]:"LINEAR_TONE_MAPPING",[Gu]:"REINHARD_TONE_MAPPING",[ku]:"CINEON_TONE_MAPPING",[Vu]:"ACES_FILMIC_TONE_MAPPING",[Wu]:"AGX_TONE_MAPPING",[Xu]:"NEUTRAL_TONE_MAPPING",[Hu]:"CUSTOM_TONE_MAPPING"};function aM(s,t,e,n,i,r){let a=new Xn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ye;h.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let u=new za({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Le(h,u),p=new Fr(-1,1,1,-1,0,1),d=null,x=null,m=!1,g,v=null,M=[],y=!1,A=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let w=0;w<M.length;w++){let I=M[w];I.setSize&&I.setSize(b,_)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let _=a.width,w=a.height;M.length>0&&o===null&&(o=new Xn(_,w,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),l=new Xn(_,w,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));let I=i===!0&&M.some(E=>E.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new $i(_,w),r===!0&&(c.format=Vi,c.type=tr)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let E=0;E<M.length;E++){let U=M[E];U.setSize&&U.setSize(_,w),I&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(b,_){if(m||b.toneMapping===mi&&M.length===0)return!1;if(v=_,_!==null){let w=_.width,I=_.height;(a.width!==w||a.height!==I)&&this.setSize(w,I)}return y===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=mi,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=g,m=!0;let _=performance.now(),w=(_-A)/1e3;A=_;let I=a,E=o;for(let U=0;U<M.length;U++){let B=M[U];B.enabled!==!1&&(B.render(b,E,I,w),B.needsSwap!==!1&&(I=E,E=E===o?l:o))}if(d!==b.outputColorSpace||x!==b.toneMapping){d=b.outputColorSpace,x=b.toneMapping,u.defines={},Be.getTransfer(d)===Ye&&(u.defines.SRGB_TRANSFER="");let U=rM[x];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(v),b.render(f,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var R0=new fn,C0=new $i(1,1),I0=new Ca(1),P0=new _r,L0=new vr,D0=new Vs,o0=[],l0=[],c0=new Float32Array(16),h0=new Float32Array(9),u0=new Float32Array(4);function oo(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=o0[i];if(r===void 0&&(r=new Float32Array(i),o0[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function In(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Pn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ff(s,t){let e=l0[t];e===void 0&&(e=new Int32Array(t),l0[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function oM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function lM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;s.uniform2fv(this.addr,t),Pn(e,t)}}function cM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(In(e,t))return;s.uniform3fv(this.addr,t),Pn(e,t)}}function hM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;s.uniform4fv(this.addr,t),Pn(e,t)}}function uM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Pn(e,t)}else{if(In(e,n))return;u0.set(n),s.uniformMatrix2fv(this.addr,!1,u0),Pn(e,n)}}function fM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Pn(e,t)}else{if(In(e,n))return;h0.set(n),s.uniformMatrix3fv(this.addr,!1,h0),Pn(e,n)}}function dM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Pn(e,t)}else{if(In(e,n))return;c0.set(n),s.uniformMatrix4fv(this.addr,!1,c0),Pn(e,n)}}function pM(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function mM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;s.uniform2iv(this.addr,t),Pn(e,t)}}function gM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;s.uniform3iv(this.addr,t),Pn(e,t)}}function xM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;s.uniform4iv(this.addr,t),Pn(e,t)}}function _M(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function vM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;s.uniform2uiv(this.addr,t),Pn(e,t)}}function yM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;s.uniform3uiv(this.addr,t),Pn(e,t)}}function MM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;s.uniform4uiv(this.addr,t),Pn(e,t)}}function df(s){return s.version===0&&(s.compareFunction=nf,s.needsUpdate=!0),s}function SM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=df(C0):r=R0,e.setTexture2D(t||r,i)}function bM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||L0,i)}function wM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=df(I0):r=D0,e.setTextureCube(t||r,i)}function TM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||P0,i)}function AM(s){switch(s){case 5126:return oM;case 35664:return lM;case 35665:return cM;case 35666:return hM;case 35674:return uM;case 35675:return fM;case 35676:return dM;case 5124:case 35670:return pM;case 35667:case 35671:return mM;case 35668:case 35672:return gM;case 35669:case 35673:return xM;case 5125:return _M;case 36294:return vM;case 36295:return yM;case 36296:return MM;case 35678:case 36198:case 36298:case 36306:case 35682:return SM;case 35679:case 36299:case 36307:return bM;case 35680:case 36300:case 36308:case 36293:return wM;case 36289:case 36303:case 36311:case 36292:return TM}}function EM(s,t){s.uniform1fv(this.addr,t)}function RM(s,t){let e=oo(t,this.size,2);s.uniform2fv(this.addr,e)}function CM(s,t){let e=oo(t,this.size,3);s.uniform3fv(this.addr,e)}function IM(s,t){let e=oo(t,this.size,4);s.uniform4fv(this.addr,e)}function PM(s,t){let e=oo(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function LM(s,t){let e=oo(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function DM(s,t){let e=oo(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function NM(s,t){s.uniform1iv(this.addr,t)}function UM(s,t){s.uniform2iv(this.addr,t)}function FM(s,t){s.uniform3iv(this.addr,t)}function OM(s,t){s.uniform4iv(this.addr,t)}function zM(s,t){s.uniform1uiv(this.addr,t)}function BM(s,t){s.uniform2uiv(this.addr,t)}function GM(s,t){s.uniform3uiv(this.addr,t)}function kM(s,t){s.uniform4uiv(this.addr,t)}function VM(s,t,e){let n=this.cache,i=t.length,r=ff(e,i);In(n,r)||(s.uniform1iv(this.addr,r),Pn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=df(C0):a=R0;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function HM(s,t,e){let n=this.cache,i=t.length,r=ff(e,i);In(n,r)||(s.uniform1iv(this.addr,r),Pn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||L0,r[a])}function WM(s,t,e){let n=this.cache,i=t.length,r=ff(e,i);In(n,r)||(s.uniform1iv(this.addr,r),Pn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=df(I0):a=D0;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function XM(s,t,e){let n=this.cache,i=t.length,r=ff(e,i);In(n,r)||(s.uniform1iv(this.addr,r),Pn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||P0,r[a])}function qM(s){switch(s){case 5126:return EM;case 35664:return RM;case 35665:return CM;case 35666:return IM;case 35674:return PM;case 35675:return LM;case 35676:return DM;case 5124:case 35670:return NM;case 35667:case 35671:return UM;case 35668:case 35672:return FM;case 35669:case 35673:return OM;case 5125:return zM;case 36294:return BM;case 36295:return GM;case 36296:return kM;case 35678:case 36198:case 36298:case 36306:case 35682:return VM;case 35679:case 36299:case 36307:return HM;case 35680:case 36300:case 36308:case 36293:return WM;case 36289:case 36303:case 36311:case 36292:return XM}}var vp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=AM(e.type)}},yp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qM(e.type)}},Mp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},gp=/(\w+)(\])?(\[|\.)?/g;function f0(s,t){s.seq.push(t),s.map[t.id]=t}function YM(s,t,e){let n=s.name,i=n.length;for(gp.lastIndex=0;;){let r=gp.exec(n),a=gp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){f0(e,c===void 0?new vp(o,s,t):new yp(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Mp(o),f0(e,u)),e=u}}}var so=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);YM(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function d0(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var ZM=37297,JM=0;function KM(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var p0=new Re;function $M(s){Be._getMatrix(p0,Be.workingColorSpace,s);let t=`mat3( ${p0.elements.map(e=>e.toFixed(4))} )`;switch(Be.getTransfer(s)){case ba:return[t,"LinearTransferOETF"];case Ye:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function m0(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+KM(s.getShaderSource(t),o)}else return r}function jM(s,t){let e=$M(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var QM={[Bu]:"Linear",[Gu]:"Reinhard",[ku]:"Cineon",[Vu]:"ACESFilmic",[Wu]:"AgX",[Xu]:"Neutral",[Hu]:"Custom"};function tS(s,t){let e=QM[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var cf=new C;function eS(){Be.getLuminanceCoefficients(cf);let s=cf.x.toFixed(4),t=cf.y.toFixed(4),e=cf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sc).join(`
`)}function iS(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sS(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Sc(s){return s!==""}function g0(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function x0(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sp(s){return s.replace(rS,aS)}function aS(s,t){let e=Ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sp(e)}var oS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _0(s){return s.replace(oS,lS)}function lS(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function v0(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var cS={[$s]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function hS(s){return cS[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uS={[ts]:"ENVMAP_MODE_REFRACTION"};function fS(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":uS[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dS={[Ja]:"ENVMAP_BLENDING_MULTIPLY",[Od]:"ENVMAP_BLENDING_MIX",[zd]:"ENVMAP_BLENDING_ADD"};function pS(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":dS[s.combine]||"ENVMAP_BLENDING_NONE"}function mS(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=hS(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fS(e),u=pS(e),f=nS(e),p=iS(r),d=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Sc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Sc).join(`
`),m.length>0&&(m+=`
`)):(x=[v0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sc).join(`
`),m=[v0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?Ne.tonemapping_pars_fragment:"",e.toneMapping!==mi?tS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,jM("linearToOutputTexel",e.outputColorSpace),eS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sc).join(`
`)),a=Sp(a),a=g0(a,e),a=x0(a,e),o=Sp(o),o=g0(o,e),o=x0(o,e),a=_0(a),o=_0(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,M=g+m+o,y=d0(i,i.VERTEX_SHADER,v),A=d0(i,i.FRAGMENT_SHADER,M);i.attachShader(d,y),i.attachShader(d,A),e.index0AttributeName!==void 0?i.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(d,0,"position"),i.linkProgram(d);function b(E){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(d)||"",B=i.getShaderInfoLog(y)||"",z=i.getShaderInfoLog(A)||"",H=U.trim(),Z=B.trim(),tt=z.trim(),X=!0,lt=!0;if(i.getProgramParameter(d,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,d,y,A);else{let j=m0(i,y,"vertex"),ct=m0(i,A,"fragment");fe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(d,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+H+`
`+j+`
`+ct)}else H!==""?Zt("WebGLProgram: Program Info Log:",H):(Z===""||tt==="")&&(lt=!1);lt&&(E.diagnostics={runnable:X,programLog:H,vertexShader:{log:Z,prefix:x},fragmentShader:{log:tt,prefix:m}})}i.deleteShader(y),i.deleteShader(A),_=new so(i,d),w=sS(i,d)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(d,ZM)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=JM++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=A,this}var gS=0,bp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wp(t),e.set(t,n)),n}},wp=class{constructor(t){this.id=gS++,this.code=t,this.usedTimes=0}};function xS(s){return s===As||s===no||s===io}function _S(s,t,e,n,i,r){let a=new yr,o=new bp,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function d(_,w,I,E,U,B){let z=E.fog,H=U.geometry,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,tt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=t.get(_.envMap||Z,tt),lt=f[_.type],j=n.precision;_.precision!==null&&(j=n.getMaxPrecision(_.precision),j!==_.precision&&Zt("WebGLProgram.getParameters:",_.precision,"not supported, using",j,"instead."));let ct=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ot=ct!==void 0?ct.length:0,jt=0;H.morphAttributes.position!==void 0&&(jt=1),H.morphAttributes.normal!==void 0&&(jt=2),H.morphAttributes.color!==void 0&&(jt=3);let $,et,Vt,Xt;if(lt){let qt=Hi[lt];$=qt.vertexShader,et=qt.fragmentShader}else{$=_.vertexShader,et=_.fragmentShader;let qt=o.getVertexShaderStage(_),Pe=o.getFragmentShaderStage(_);o.update(_,qt,Pe),Vt=qt.id,Xt=Pe.id}let ie=s.getRenderTarget(),Pt=s.state.buffers.depth.getReversed(),ae=U.isInstancedMesh===!0,Y=U.isBatchedMesh===!0,kt=!!_.map,Et=!!_.matcap,De=!!X,ut=De&&X.isPMREMTexture===!0,Dt=!!_.aoMap,vt=!!_.lightMap,O=!!_.bumpMap&&_.wireframe===!1,q=!!_.normalMap,ft=!!_.displacementMap,at=!!_.emissiveMap,Qt=!!_.metalnessMap,yt=!!_.roughnessMap,oe=_.anisotropy>0,D=_.clearcoat>0,St=_.diffuseRoughness>0,Jt=_.dispersion>0,Bt=_.retroreflectivity>0,F=_.iridescence>0,ge=_.sheen>0,It=_.transmission>0,Ut=oe&&!!_.anisotropyMap,R=D&&!!_.clearcoatMap,S=D&&!!_.clearcoatNormalMap,G=D&&!!_.clearcoatRoughnessMap,pt=St&&!!_.diffuseRoughnessMap,st=F&&!!_.iridescenceMap,_t=F&&!!_.iridescenceThicknessMap,Tt=ge&&!!_.sheenColorMap,nt=ge&&!!_.sheenRoughnessMap,it=!!_.specularMap,bt=!!_.specularColorMap,te=!!_.specularIntensityMap,L=It&&!!_.transmissionMap,Q=It&&!!_.thicknessMap,mt=!!_.gradientMap,At=!!_.alphaMap,Rt=_.alphaTest>0,Ht=!!_.alphaHash,_e=!!_.extensions,xt=mi;_.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(xt=s.toneMapping);let Se=ut?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,ue={shaderID:lt,shaderType:_.type,shaderName:_.name,vertexShader:$,fragmentShader:et,defines:_.defines,customVertexShaderID:Vt,customFragmentShaderID:Xt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:j,batching:Y,batchingColor:Y&&U._colorsTexture!==null,instancing:ae,instancingColor:ae&&U.instanceColor!==null,instancingMorph:ae&&U.morphTexture!==null,outputColorSpace:ie===null?s.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Be.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:kt,matcap:Et,envMap:De,envMapMode:De&&X.mapping,envMapPMREM:ut,envMapMaxLod:ut?Se.length-1:null,envMapSize:ut?Se[0].width:null,aoMap:Dt,lightMap:vt,bumpMap:O,normalMap:q,displacementMap:ft,emissiveMap:at,normalMapObjectSpace:q&&_.normalMapType===Yd,normalMapTangentSpace:q&&_.normalMapType===ns,packedNormalMap:q&&_.normalMapType===ns&&xS(_.normalMap.format),metalnessMap:Qt,roughnessMap:yt,anisotropy:oe,anisotropyMap:Ut,clearcoat:D,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:G,diffuseRoughness:St,diffuseRoughnessMap:pt,dispersion:Jt,retroreflection:Bt,iridescence:F,iridescenceMap:st,iridescenceThicknessMap:_t,sheen:ge,sheenColorMap:Tt,sheenRoughnessMap:nt,specularMap:it,specularColorMap:bt,specularIntensityMap:te,transmission:It,transmissionMap:L,thicknessMap:Q,gradientMap:mt,opaque:_.transparent===!1&&_.blending===Gr&&_.alphaToCoverage===!1,alphaMap:At,alphaTest:Rt,alphaHash:Ht,combine:_.combine,mapUv:kt&&p(_.map.channel),aoMapUv:Dt&&p(_.aoMap.channel),lightMapUv:vt&&p(_.lightMap.channel),bumpMapUv:O&&p(_.bumpMap.channel),normalMapUv:q&&p(_.normalMap.channel),displacementMapUv:ft&&p(_.displacementMap.channel),emissiveMapUv:at&&p(_.emissiveMap.channel),metalnessMapUv:Qt&&p(_.metalnessMap.channel),roughnessMapUv:yt&&p(_.roughnessMap.channel),anisotropyMapUv:Ut&&p(_.anisotropyMap.channel),clearcoatMapUv:R&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:st&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(_.sheenRoughnessMap.channel),specularMapUv:it&&p(_.specularMap.channel),specularColorMapUv:bt&&p(_.specularColorMap.channel),specularIntensityMapUv:te&&p(_.specularIntensityMap.channel),transmissionMapUv:L&&p(_.transmissionMap.channel),thicknessMapUv:Q&&p(_.thicknessMap.channel),alphaMapUv:At&&p(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(q||oe),vertexNormals:!!H.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!H.attributes.uv&&(kt||At),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||H.attributes.normal===void 0&&q===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Pt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Ot,morphTextureStride:jt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(qt=>qt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:xt,decodeVideoTexture:kt&&_.map.isVideoTexture===!0&&Be.getTransfer(_.map.colorSpace)===Ye,decodeVideoTextureEmissive:at&&_.emissiveMap.isVideoTexture===!0&&Be.getTransfer(_.emissiveMap.colorSpace)===Ye,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Fn,flipSided:_.side===Mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:_e&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&_.extensions.multiDraw===!0||Y)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)w.push(I),w.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(m(w,_),g(w,_)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let w=f[_.type],I;if(w){let E=Hi[w];I=op.clone(E.uniforms)}else I=_.uniforms;return I}function M(_,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new mS(s,w,_,i),c.push(I),h.set(w,I)),I}function y(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function b(){o.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:b}}function vS(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function yS(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function y0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function M0(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,d,x,m,g){let v=s[t];return v===void 0?(v={id:f.id,object:f,geometry:p,material:d,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},s[t]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=d,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=g),t++,v}function l(f,p,d,x,m,g,v){v.reversedDepth===!0&&(m=-m);let M=o(f,p,d,x,m,g);d.transmission>0?n.push(M):d.transparent===!0?i.push(M):e.push(M)}function c(f,p,d,x,m,g){let v=o(f,p,d,x,m,g);d.transmission>0?n.unshift(v):d.transparent===!0?i.unshift(v):e.unshift(v)}function h(f,p){e.length>1&&e.sort(f||yS),n.length>1&&n.sort(p||y0),i.length>1&&i.sort(p||y0)}function u(){for(let f=t,p=s.length;f<p;f++){let d=s[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function MS(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new M0,s.set(n,[a])):i>=r.length?(a=new M0,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function SS(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Mt};break;case"SpotLight":e={position:new C,direction:new C,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function bS(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var wS=0;function TS(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function AS(s){let t=new SS,e=bS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new C,r=new Te,a=new Te;function o(c){let h=0,u=0,f=0,p=0,d=0,x=0,m=0,g=0,v=0,M=0,y=0,A=0,b=0,_=0,w=0,I=0;c.sort(TS);for(let U=0,B=c.length;U<B;U++){let z=c[U],H=z.color,Z=z.intensity,tt=z.distance,X=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===As?X=z.shadow.map.texture:X=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=H.r*Z,u+=H.g*Z,f+=H.b*Z;else if(z.isSunLight){let lt=t.get(z);if(lt.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let j=z.shadow,ct=e.get(z);ct.shadowIntensity=j.intensity,ct.shadowBias=j.bias,ct.shadowNormalBias=j.normalBias,ct.shadowRadius=j.radius,ct.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[d]=ct,n.sunShadowMap[d]=X;let Ot=j.getViewportCount();for(let jt=0;jt<Ot;jt++)n.sunShadowMatrix[x+jt]=j.getMatrix(jt),n.sunShadowCascade[x+jt]=j._cascadeData[jt];x+=Ot,d++}n.sun[p]=lt,p++}else if(z.isDirectionalLight){let lt=t.get(z);if(lt.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let j=z.shadow,ct=e.get(z);ct.shadowIntensity=j.intensity,ct.shadowBias=j.bias,ct.shadowNormalBias=j.normalBias,ct.shadowRadius=j.radius,ct.shadowMapSize=j.mapSize,n.directionalShadow[m]=ct,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=z.shadow.matrix,A++}n.directional[m]=lt,m++}else if(z.isSpotLight){let lt=t.get(z);lt.position.setFromMatrixPosition(z.matrixWorld),lt.color.copy(H).multiplyScalar(Z),lt.distance=tt,lt.coneCos=Math.cos(z.angle),lt.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),lt.decay=z.decay,n.spot[v]=lt;let j=z.shadow;if(z.map&&(n.spotLightMap[w]=z.map,w++,j.updateMatrices(z),z.castShadow&&I++),n.spotLightMatrix[v]=j.matrix,z.castShadow){let ct=e.get(z);ct.shadowIntensity=j.intensity,ct.shadowBias=j.bias,ct.shadowNormalBias=j.normalBias,ct.shadowRadius=j.radius,ct.shadowMapSize=j.mapSize,n.spotShadow[v]=ct,n.spotShadowMap[v]=X,_++}v++}else if(z.isRectAreaLight){let lt=t.get(z);lt.color.copy(H).multiplyScalar(Z),lt.halfWidth.set(z.width*.5,0,0),lt.halfHeight.set(0,z.height*.5,0),n.rectArea[M]=lt,M++}else if(z.isPointLight){let lt=t.get(z);if(lt.color.copy(z.color).multiplyScalar(z.intensity),lt.distance=z.distance,lt.decay=z.decay,z.castShadow){let j=z.shadow,ct=e.get(z);ct.shadowIntensity=j.intensity,ct.shadowBias=j.bias,ct.shadowNormalBias=j.normalBias,ct.shadowRadius=j.radius,ct.shadowMapSize=j.mapSize,ct.shadowCameraNear=j.camera.near,ct.shadowCameraFar=j.camera.far,n.pointShadow[g]=ct,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=z.shadow.matrix,b++}n.point[g]=lt,g++}else if(z.isHemisphereLight){let lt=t.get(z);lt.skyColor.copy(z.color).multiplyScalar(Z),lt.groundColor.copy(z.groundColor).multiplyScalar(Z),n.hemi[y]=lt,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$t.LTC_FLOAT_1,n.rectAreaLTC2=$t.LTC_FLOAT_2):(n.rectAreaLTC1=$t.LTC_HALF_1,n.rectAreaLTC2=$t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let E=n.hash;(E.sunLength!==p||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==M||E.hemiLength!==y||E.numSunShadows!==d||E.numDirectionalShadows!==A||E.numPointShadows!==b||E.numSpotShadows!==_||E.numSpotMaps!==w)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,E.sunLength=p,E.directionalLength=m,E.pointLength=g,E.spotLength=v,E.rectAreaLength=M,E.hemiLength=y,E.numSunShadows=d,E.numDirectionalShadows=A,E.numPointShadows=b,E.numSpotShadows=_,E.numSpotMaps=w,n.version=wS++)}function l(c,h){let u=0,f=0,p=0,d=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),f++}else if(y.isSpotLight){let A=n.spot[d];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let A=n.point[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function S0(s){let t=new AS(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ES(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new S0(s),t.set(i,[o])):r>=a.length?(o=new S0(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var RS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CS=`uniform sampler2D shadow_pass;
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
}`,IS=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],PS=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],b0=new Te,Mc=new C,xp=new C;function LS(s,t,e){let n=new Ji,i=new dt,r=new dt,a=new Ve,o=new Ga,l=new ka,c={},h=e.maxTextureSize,u={[ki]:Mn,[Mn]:ki,[Fn]:Fn},f=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:RS,fragmentShader:CS}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new ye;d.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Le(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$s;let g=this.type;this.render=function(b,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===_d&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$s);let I=s.getRenderTarget(),E=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),B=s.state;B.setBlending(js),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let z=g!==this.type;z&&_.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(Z=>Z.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,Z=b.length;H<Z;H++){let tt=b[H],X=tt.shadow;if(X===void 0){Zt("WebGLShadowMap:",tt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let lt=X.getFrameExtents();i.multiply(lt),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/lt.x),i.x=r.x*lt.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/lt.y),i.y=r.y*lt.y,X.mapSize.y=r.y));let j=s.state.buffers.depth.getReversed();if(X.camera._reversedDepth=j,X.map===null||z===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Br){if(tt.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Xn(i.x,i.y,{format:As,type:Ti,minFilter:qe,magFilter:qe,generateMipmaps:!1}),X.map.texture.name=tt.name+".shadowMap",X.map.depthTexture=new $i(i.x,i.y,Rn),X.map.depthTexture.name=tt.name+".shadowMapDepth",X.map.depthTexture.format=zi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=$e,X.map.depthTexture.magFilter=$e}else tt.isPointLight?(X.map=new ro(i.x),X.map.depthTexture=new Ca(i.x,gi)):(X.map=new Xn(i.x,i.y),X.map.depthTexture=new $i(i.x,i.y,gi)),X.map.depthTexture.name=tt.name+".shadowMap",X.map.depthTexture.format=zi,this.type===$s?(X.map.depthTexture.compareFunction=j?ef:tf,X.map.depthTexture.minFilter=qe,X.map.depthTexture.magFilter=qe):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=$e,X.map.depthTexture.magFilter=$e);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==i.x||X.map.height!==i.y)&&X.map.setSize(i.x,i.y);let ct=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();tt.isPointLight!==!0&&X.updateMatrices(tt,w);let Ot=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:w.layers;for(let jt=0;jt<ct;jt++){let $=X.getCamera(jt);if(tt.isPointLight){let et=X.camera,Vt=X.matrix,Xt=tt.distance||et.far;Xt!==et.far&&(et.far=Xt,et.updateProjectionMatrix()),Mc.setFromMatrixPosition(tt.matrixWorld),et.position.copy(Mc),xp.copy(et.position),xp.add(IS[jt]),et.up.copy(PS[jt]),et.lookAt(xp),et.updateMatrixWorld(),Vt.makeTranslation(-Mc.x,-Mc.y,-Mc.z),b0.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),X._frustum.setFromProjectionMatrix(b0,et.coordinateSystem,et.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)s.setRenderTarget(X.map,jt),s.clear();else{jt===0&&(s.setRenderTarget(X.map),s.clear());let et=X.getViewport(jt);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),B.viewport(a)}n=X.getFrustum(jt),y(_,w,$,tt,Ot,this.type)}X.isPointLightShadow!==!0&&this.type===Br&&v(X,w),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(I,E,U)};function v(b,_){let w=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Xn(i.x,i.y,{format:As,type:Ti}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(_,null,w,f,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(_,null,w,p,x,null)}function M(b,_,w,I){let E=null,U=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)E=U;else if(E=w.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=E.uuid,z=_.uuid,H=c[B];H===void 0&&(H={},c[B]=H);let Z=H[z];Z===void 0&&(Z=E.clone(),H[z]=Z,_.addEventListener("dispose",A)),E=Z}if(E.visible=_.visible,E.wireframe=_.wireframe,I===Br?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:u[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let B=s.properties.get(E);B.light=w}return E}function y(b,_,w,I,E,U){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===Br)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let H=t.update(b),Z=b.material;if(Array.isArray(Z)){let tt=H.groups;for(let X=0,lt=tt.length;X<lt;X++){let j=tt[X],ct=Z[j.materialIndex];if(ct&&ct.visible){let Ot=M(b,ct,I,U);b.onBeforeShadow(s,b,_,w,H,Ot,j),s.renderBufferDirect(w,null,H,Ot,b,j),b.onAfterShadow(s,b,_,w,H,Ot,j)}}}else if(Z.visible){let tt=M(b,Z,I,U);b.onBeforeShadow(s,b,_,w,H,tt,null),s.renderBufferDirect(w,null,H,tt,b,null),b.onAfterShadow(s,b,_,w,H,tt,null)}}let z=b.children;for(let H=0,Z=z.length;H<Z;H++)y(z[H],_,w,I,E,U)}function A(b){b.target.removeEventListener("dispose",A);for(let w in c){let I=c[w],E=b.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}function DS(s,t){function e(){let L=!1,Q=new Ve,mt=null,At=new Ve(0,0,0,0);return{setMask:function(Rt){mt!==Rt&&!L&&(s.colorMask(Rt,Rt,Rt,Rt),mt=Rt)},setLocked:function(Rt){L=Rt},setClear:function(Rt,Ht,_e,xt,Se){Se===!0&&(Rt*=xt,Ht*=xt,_e*=xt),Q.set(Rt,Ht,_e,xt),At.equals(Q)===!1&&(s.clearColor(Rt,Ht,_e,xt),At.copy(Q))},reset:function(){L=!1,mt=null,At.set(-1,0,0,0)}}}function n(){let L=!1,Q=!1,mt=null,At=null,Rt=null;return{setReversed:function(Ht){if(Q!==Ht){let _e=t.get("EXT_clip_control");Ht?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),Q=Ht;let xt=Rt;Rt=null,this.setClear(xt)}},getReversed:function(){return Q},setTest:function(Ht){Ht?Pt(s.DEPTH_TEST):ae(s.DEPTH_TEST)},setMask:function(Ht){mt!==Ht&&!L&&(s.depthMask(Ht),mt=Ht)},setFunc:function(Ht){if(Q&&(Ht=qg[Ht]),At!==Ht){switch(Ht){case Co:s.depthFunc(s.NEVER);break;case Io:s.depthFunc(s.ALWAYS);break;case Po:s.depthFunc(s.LESS);break;case gr:s.depthFunc(s.LEQUAL);break;case Lo:s.depthFunc(s.EQUAL);break;case Do:s.depthFunc(s.GEQUAL);break;case No:s.depthFunc(s.GREATER);break;case Uo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}At=Ht}},setLocked:function(Ht){L=Ht},setClear:function(Ht){Rt!==Ht&&(Rt=Ht,Q&&(Ht=1-Ht),s.clearDepth(Ht))},reset:function(){L=!1,mt=null,At=null,Rt=null,Q=!1}}}function i(){let L=!1,Q=null,mt=null,At=null,Rt=null,Ht=null,_e=null,xt=null,Se=null;return{setTest:function(ue){L||(ue?Pt(s.STENCIL_TEST):ae(s.STENCIL_TEST))},setMask:function(ue){Q!==ue&&!L&&(s.stencilMask(ue),Q=ue)},setFunc:function(ue,qt,Pe){(mt!==ue||At!==qt||Rt!==Pe)&&(s.stencilFunc(ue,qt,Pe),mt=ue,At=qt,Rt=Pe)},setOp:function(ue,qt,Pe){(Ht!==ue||_e!==qt||xt!==Pe)&&(s.stencilOp(ue,qt,Pe),Ht=ue,_e=qt,xt=Pe)},setLocked:function(ue){L=ue},setClear:function(ue){Se!==ue&&(s.clearStencil(ue),Se=ue)},reset:function(){L=!1,Q=null,mt=null,At=null,Rt=null,Ht=null,_e=null,xt=null,Se=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,d=[],x=null,m=!1,g=null,v=null,M=null,y=null,A=null,b=null,_=null,w=new Mt(0,0,0),I=0,E=!1,U=null,B=null,z=null,H=null,Z=null,tt=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,lt=0,j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(j)[1]),X=lt>=1):j.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),X=lt>=2);let ct=null,Ot={},jt=s.getParameter(s.SCISSOR_BOX),$=s.getParameter(s.VIEWPORT),et=new Ve().fromArray(jt),Vt=new Ve().fromArray($);function Xt(L,Q,mt,At){let Rt=new Uint8Array(4),Ht=s.createTexture();s.bindTexture(L,Ht),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let _e=0;_e<mt;_e++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,At,0,s.RGBA,s.UNSIGNED_BYTE,Rt):s.texImage2D(Q+_e,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Rt);return Ht}let ie={};ie[s.TEXTURE_2D]=Xt(s.TEXTURE_2D,s.TEXTURE_2D,1),ie[s.TEXTURE_CUBE_MAP]=Xt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[s.TEXTURE_2D_ARRAY]=Xt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ie[s.TEXTURE_3D]=Xt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Pt(s.DEPTH_TEST),a.setFunc(gr),q(!1),ft(Du),Pt(s.CULL_FACE),vt(js);function Pt(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function ae(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function Y(L,Q){return L===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===Q&&f[s.READ_FRAMEBUFFER]===Q?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Q),f[s.DRAW_FRAMEBUFFER]=Q,f[s.READ_FRAMEBUFFER]=Q,!0):f[L]===Q?!1:(s.bindFramebuffer(L,Q),f[L]=Q,!0)}function kt(L){return L===s.FRAMEBUFFER&&(L=s.DRAW_FRAMEBUFFER),f[L]||null}function Et(L,Q){let mt=d,At=!1;if(L){mt=p.get(Q),mt===void 0&&(mt=[],p.set(Q,mt));let Rt=L.textures;if(mt.length!==Rt.length||mt[0]!==s.COLOR_ATTACHMENT0){for(let Ht=0,_e=Rt.length;Ht<_e;Ht++)mt[Ht]=s.COLOR_ATTACHMENT0+Ht;mt.length=Rt.length,At=!0}}else mt[0]!==s.BACK&&(mt[0]=s.BACK,At=!0);At&&s.drawBuffers(mt)}function De(L){return x!==L?(s.useProgram(L),x=L,!0):!1}let ut={[Qs]:s.FUNC_ADD,[yd]:s.FUNC_SUBTRACT,[Md]:s.FUNC_REVERSE_SUBTRACT};ut[Sd]=s.MIN,ut[bd]=s.MAX;let Dt={[wd]:s.ZERO,[Td]:s.ONE,[Ad]:s.SRC_COLOR,[Ou]:s.SRC_ALPHA,[Ld]:s.SRC_ALPHA_SATURATE,[Id]:s.DST_COLOR,[Rd]:s.DST_ALPHA,[Ed]:s.ONE_MINUS_SRC_COLOR,[zu]:s.ONE_MINUS_SRC_ALPHA,[Pd]:s.ONE_MINUS_DST_COLOR,[Cd]:s.ONE_MINUS_DST_ALPHA,[Dd]:s.CONSTANT_COLOR,[Nd]:s.ONE_MINUS_CONSTANT_COLOR,[Ud]:s.CONSTANT_ALPHA,[Fd]:s.ONE_MINUS_CONSTANT_ALPHA};function vt(L,Q,mt,At,Rt,Ht,_e,xt,Se,ue){if(L===js){m===!0&&(ae(s.BLEND),m=!1);return}if(m===!1&&(Pt(s.BLEND),m=!0),L!==vd){if(L!==g||ue!==E){if((v!==Qs||A!==Qs)&&(s.blendEquation(s.FUNC_ADD),v=Qs,A=Qs),ue)switch(L){case Gr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Nu:s.blendFunc(s.ONE,s.ONE);break;case Uu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Fu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:fe("WebGLState: Invalid blending: ",L);break}else switch(L){case Gr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Nu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Uu:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fu:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",L);break}M=null,y=null,b=null,_=null,w.set(0,0,0),I=0,g=L,E=ue}return}Rt=Rt||Q,Ht=Ht||mt,_e=_e||At,(Q!==v||Rt!==A)&&(s.blendEquationSeparate(ut[Q],ut[Rt]),v=Q,A=Rt),(mt!==M||At!==y||Ht!==b||_e!==_)&&(s.blendFuncSeparate(Dt[mt],Dt[At],Dt[Ht],Dt[_e]),M=mt,y=At,b=Ht,_=_e),(xt.equals(w)===!1||Se!==I)&&(s.blendColor(xt.r,xt.g,xt.b,Se),w.copy(xt),I=Se),g=L,E=!1}function O(L,Q){L.side===Fn?ae(s.CULL_FACE):Pt(s.CULL_FACE);let mt=L.side===Mn;Q&&(mt=!mt),q(mt),L.blending===Gr&&L.transparent===!1?vt(js):vt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let At=L.stencilWrite;o.setTest(At),At&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Qt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Pt(s.SAMPLE_ALPHA_TO_COVERAGE):ae(s.SAMPLE_ALPHA_TO_COVERAGE)}function q(L){U!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),U=L)}function ft(L){L!==gd?(Pt(s.CULL_FACE),L!==B&&(L===Du?s.cullFace(s.BACK):L===xd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ae(s.CULL_FACE),B=L}function at(L){L!==z&&(X&&s.lineWidth(L),z=L)}function Qt(L,Q,mt){L?(Pt(s.POLYGON_OFFSET_FILL),(H!==Q||Z!==mt)&&(H=Q,Z=mt,a.getReversed()&&(Q=-Q,mt=-mt),s.polygonOffset(Q,mt))):ae(s.POLYGON_OFFSET_FILL)}function yt(L){L?Pt(s.SCISSOR_TEST):ae(s.SCISSOR_TEST)}function oe(L){L===void 0&&(L=s.TEXTURE0+tt-1),ct!==L&&(s.activeTexture(L),ct=L)}function D(L,Q,mt){mt===void 0&&(ct===null?mt=s.TEXTURE0+tt-1:mt=ct);let At=Ot[mt];At===void 0&&(At={type:void 0,texture:void 0},Ot[mt]=At),(At.type!==L||At.texture!==Q)&&(ct!==mt&&(s.activeTexture(mt),ct=mt),s.bindTexture(L,Q||ie[L]),At.type=L,At.texture=Q)}function St(){let L=Ot[ct];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Jt(){try{s.compressedTexImage2D(...arguments)}catch(L){fe("WebGLState:",L)}}function Bt(){try{s.compressedTexImage3D(...arguments)}catch(L){fe("WebGLState:",L)}}function F(){try{s.texSubImage2D(...arguments)}catch(L){fe("WebGLState:",L)}}function ge(){try{s.texSubImage3D(...arguments)}catch(L){fe("WebGLState:",L)}}function It(){try{s.compressedTexSubImage2D(...arguments)}catch(L){fe("WebGLState:",L)}}function Ut(){try{s.compressedTexSubImage3D(...arguments)}catch(L){fe("WebGLState:",L)}}function R(){try{s.texStorage2D(...arguments)}catch(L){fe("WebGLState:",L)}}function S(){try{s.texStorage3D(...arguments)}catch(L){fe("WebGLState:",L)}}function G(){try{s.texImage2D(...arguments)}catch(L){fe("WebGLState:",L)}}function pt(){try{s.texImage3D(...arguments)}catch(L){fe("WebGLState:",L)}}function st(L){return u[L]!==void 0?u[L]:s.getParameter(L)}function _t(L,Q){u[L]!==Q&&(s.pixelStorei(L,Q),u[L]=Q)}function Tt(L){et.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),et.copy(L))}function nt(L){Vt.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),Vt.copy(L))}function it(L,Q){let mt=c.get(Q);mt===void 0&&(mt=new WeakMap,c.set(Q,mt));let At=mt.get(L);At===void 0&&(At=s.getUniformBlockIndex(Q,L.name),s.uniformBlockBinding(Q,At,At),mt.set(L,At))}function bt(L,Q,mt){let Rt=c.get(Q).get(L);l[Rt]!==mt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Rt,mt),l[Rt]=mt)}function te(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},ct=null,Ot={},f={},l={},p=new WeakMap,d=[],x=null,m=!1,g=null,v=null,M=null,y=null,A=null,b=null,_=null,w=new Mt(0,0,0),I=0,E=!1,U=null,B=null,z=null,H=null,Z=null,et.set(0,0,s.canvas.width,s.canvas.height),Vt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Pt,disable:ae,bindFramebuffer:Y,getBoundFramebuffer:kt,drawBuffers:Et,useProgram:De,setBlending:vt,setMaterial:O,setFlipSided:q,setCullFace:ft,setLineWidth:at,setPolygonOffset:Qt,setScissorTest:yt,activeTexture:oe,bindTexture:D,unbindTexture:St,compressedTexImage2D:Jt,compressedTexImage3D:Bt,texImage2D:G,texImage3D:pt,pixelStorei:_t,getParameter:st,updateUBOMapping:it,uniformBlockBinding:bt,texStorage2D:R,texStorage3D:S,texSubImage2D:F,texSubImage3D:ge,compressedTexSubImage2D:It,compressedTexSubImage3D:Ut,scissor:Tt,viewport:nt,reset:te}}function NS(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,x=new FinalizationRegistry(R=>d.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return m?new OffscreenCanvas(R,S):wa("canvas")}function v(R,S,G){let pt=1,st=Ut(R);if((st.width>G||st.height>G)&&(pt=G/Math.max(st.width,st.height)),pt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let _t=Math.floor(pt*st.width),Tt=Math.floor(pt*st.height);f===void 0&&(f=g(_t,Tt));let nt=S?g(_t,Tt):f;return nt.width=_t,nt.height=Tt,nt.getContext("2d").drawImage(R,0,0,_t,Tt),Zt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+_t+"x"+Tt+")."),nt}else return"data"in R&&Zt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),R;return R}function M(R){return R.type===Rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){s.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(R,S,G,pt,st,_t=!1){if(R!==null){if(s[R]!==void 0)return s[R];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Tt;pt&&(Tt=t.get("EXT_texture_norm16"),Tt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=S;if(S===s.RED&&(G===s.FLOAT&&(nt=s.R32F),G===s.HALF_FLOAT&&(nt=s.R16F),G===s.UNSIGNED_BYTE&&(nt=s.R8),G===s.UNSIGNED_SHORT&&Tt&&(nt=Tt.R16_EXT),G===s.SHORT&&Tt&&(nt=Tt.R16_SNORM_EXT)),S===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(nt=s.R8UI),G===s.UNSIGNED_SHORT&&(nt=s.R16UI),G===s.UNSIGNED_INT&&(nt=s.R32UI),G===s.BYTE&&(nt=s.R8I),G===s.SHORT&&(nt=s.R16I),G===s.INT&&(nt=s.R32I)),S===s.RG&&(G===s.FLOAT&&(nt=s.RG32F),G===s.HALF_FLOAT&&(nt=s.RG16F),G===s.UNSIGNED_BYTE&&(nt=s.RG8),G===s.UNSIGNED_SHORT&&Tt&&(nt=Tt.RG16_EXT),G===s.SHORT&&Tt&&(nt=Tt.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(nt=s.RG8UI),G===s.UNSIGNED_SHORT&&(nt=s.RG16UI),G===s.UNSIGNED_INT&&(nt=s.RG32UI),G===s.BYTE&&(nt=s.RG8I),G===s.SHORT&&(nt=s.RG16I),G===s.INT&&(nt=s.RG32I)),S===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(nt=s.RGB8UI),G===s.UNSIGNED_SHORT&&(nt=s.RGB16UI),G===s.UNSIGNED_INT&&(nt=s.RGB32UI),G===s.BYTE&&(nt=s.RGB8I),G===s.SHORT&&(nt=s.RGB16I),G===s.INT&&(nt=s.RGB32I)),S===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(nt=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(nt=s.RGBA16UI),G===s.UNSIGNED_INT&&(nt=s.RGBA32UI),G===s.BYTE&&(nt=s.RGBA8I),G===s.SHORT&&(nt=s.RGBA16I),G===s.INT&&(nt=s.RGBA32I)),S===s.RGB&&(G===s.UNSIGNED_SHORT&&Tt&&(nt=Tt.RGB16_EXT),G===s.SHORT&&Tt&&(nt=Tt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(nt=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(nt=s.R11F_G11F_B10F)),S===s.RGBA){let it=_t?ba:Be.getTransfer(st);G===s.FLOAT&&(nt=s.RGBA32F),G===s.HALF_FLOAT&&(nt=s.RGBA16F),G===s.UNSIGNED_BYTE&&(nt=it===Ye?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&Tt&&(nt=Tt.RGBA16_EXT),G===s.SHORT&&Tt&&(nt=Tt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(nt=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(nt=s.RGB5_A1)}return(nt===s.R16F||nt===s.R32F||nt===s.RG16F||nt===s.RG32F||nt===s.RGBA16F||nt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function _(R,S){let G;return R?S===null||S===gi||S===tr?G=s.DEPTH24_STENCIL8:S===Rn?G=s.DEPTH32F_STENCIL8:S===Hr&&(G=s.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===gi||S===tr?G=s.DEPTH_COMPONENT24:S===Rn?G=s.DEPTH_COMPONENT32F:S===Hr&&(G=s.DEPTH_COMPONENT16),G}function w(R,S){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==$e&&R.minFilter!==qe?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function I(R){let S=new WeakRef(R);n.get(R).__ref=S,d.add(S),x.register(R,S,S)}function E(R){let S=n.get(R).__ref;S!==void 0&&(d.delete(S),x.unregister(S))}function U(R){z(R.target)}function B(R){H(R.target)}function z(R){R.removeEventListener("dispose",U),E(R),tt(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function H(R){R.removeEventListener("dispose",B),E(R),lt(R)}function Z(){for(let R of d){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?H(S):z(S))}d.clear(),u.clear()}function tt(R){let S=n.get(R);if(S.__webglInit===void 0)return;let G=R.source,pt=p.get(G);if(pt){let st=pt[S.__cacheKey];st.usedTimes--,st.usedTimes===0&&X(R),Object.keys(pt).length===0&&p.delete(G)}n.remove(R)}function X(R){let S=n.get(R);s.deleteTexture(S.__webglTexture);let G=R.source,pt=p.get(G);delete pt[S.__cacheKey],a.memory.textures--}function lt(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&z(G),R.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(S.__webglFramebuffer[st]))for(let _t=0;_t<S.__webglFramebuffer[st].length;_t++)s.deleteFramebuffer(S.__webglFramebuffer[st][_t]);else s.deleteFramebuffer(S.__webglFramebuffer[st]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[st])}else{if(Array.isArray(S.__webglFramebuffer))for(let st=0;st<S.__webglFramebuffer.length;st++)s.deleteFramebuffer(S.__webglFramebuffer[st]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let st=0;st<S.__webglColorRenderbuffer.length;st++)S.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[st]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let pt=R.textures;for(let st=0,_t=pt.length;st<_t;st++){let Tt=n.get(pt[st]);Tt.__webglTexture&&(s.deleteTexture(Tt.__webglTexture),a.memory.textures--),n.remove(pt[st])}n.remove(R)}let j=0;function ct(){j=0}function Ot(){return j}function jt(R){j=R}function $(){let R=j;return R>=i.maxTextures&&Zt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),j+=1,R}function et(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function Vt(R,S){let G=n.get(R);if(R.isVideoTexture&&ge(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let pt=R.image;if(pt===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(G,R,S);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+S)}function Xt(R,S){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){vt(G,R,S);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+S)}function ie(R,S){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){vt(G,R,S);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+S)}function Pt(R,S){let G=n.get(R);if(R.version>0&&G.__version!==R.version){O(G,R,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+S)}let ae={[_a]:s.REPEAT,[$n]:s.CLAMP_TO_EDGE,[va]:s.MIRRORED_REPEAT},Y={[$e]:s.NEAREST,[Ka]:s.NEAREST_MIPMAP_NEAREST,[Ul]:s.NEAREST_MIPMAP_LINEAR,[qe]:s.LINEAR,[qu]:s.LINEAR_MIPMAP_NEAREST,[es]:s.LINEAR_MIPMAP_LINEAR},kt={[Jd]:s.NEVER,[nf]:s.ALWAYS,[Kd]:s.LESS,[tf]:s.LEQUAL,[$d]:s.EQUAL,[ef]:s.GEQUAL,[jd]:s.GREATER,[Qd]:s.NOTEQUAL};function Et(R,S){let G=S.magFilter,pt=S.minFilter;if(S.type===Rn&&S.format!==zi&&S.format!==Vi&&t.has("OES_texture_float_linear")===!1&&((G!==$e||pt!==$e&&pt!==Ka)&&zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=$e,pt=pt!==$e&&pt!==qe&&S.mipmaps.length>0?Ka:$e),s.texParameteri(R,s.TEXTURE_WRAP_S,ae[S.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,ae[S.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,ae[S.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Y[G]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Y[pt]),S.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,kt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===$e||S.minFilter!==Ul&&S.minFilter!==es||S.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function De(R,S){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",U),I(S));let pt=S.source,st=p.get(pt);st===void 0&&(st={},p.set(pt,st));let _t=et(S);if(_t!==R.__cacheKey){st[_t]===void 0&&(st[_t]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),st[_t].usedTimes++;let Tt=st[R.__cacheKey];Tt!==void 0&&(st[R.__cacheKey].usedTimes--,Tt.usedTimes===0&&X(S)),R.__cacheKey=_t,R.__webglTexture=st[_t].texture}return G}function ut(R,S,G){return Math.floor(Math.floor(R/G)/S)}function Dt(R,S,G,pt){let _t=R.updateRanges;if(_t.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,G,pt,S.data);else{_t.sort((te,L)=>te.start-L.start);let Tt=0;for(let te=1;te<_t.length;te++){let L=_t[Tt],Q=_t[te],mt=L.start+L.count,At=ut(Q.start,S.width,4),Rt=ut(L.start,S.width,4);Q.start<=mt+1&&At===Rt&&ut(Q.start+Q.count-1,S.width,4)===At?L.count=Math.max(L.count,Q.start+Q.count-L.start):(++Tt,_t[Tt]=Q)}_t.length=Tt+1;let nt=e.getParameter(s.UNPACK_ROW_LENGTH),it=e.getParameter(s.UNPACK_SKIP_PIXELS),bt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let te=0,L=_t.length;te<L;te++){let Q=_t[te],mt=Math.floor(Q.start/4),At=Math.ceil(Q.count/4),Rt=mt%S.width,Ht=Math.floor(mt/S.width),_e=At,xt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ht),e.texSubImage2D(s.TEXTURE_2D,0,Rt,Ht,_e,xt,G,pt,S.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,nt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,it),e.pixelStorei(s.UNPACK_SKIP_ROWS,bt)}}function vt(R,S,G){let pt=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(pt=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(pt=s.TEXTURE_3D);let st=De(R,S),_t=S.source;e.bindTexture(pt,R.__webglTexture,s.TEXTURE0+G);let Tt=n.get(_t);if(_t.version!==Tt.__version||st===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let xt=Be.getPrimaries(Be.workingColorSpace),Se=S.colorSpace===is?null:Be.getPrimaries(S.colorSpace),ue=S.colorSpace===is||xt===Se?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue)}e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let it=v(S.image,!1,i.maxTextureSize);it=It(S,it);let bt=r.convert(S.format,S.colorSpace),te=r.convert(S.type),L=b(S.internalFormat,bt,te,S.normalized,S.colorSpace,S.isVideoTexture);Et(pt,S);let Q,mt=S.mipmaps,At=S.isVideoTexture!==!0,Rt=Tt.__version===void 0||st===!0,Ht=_t.dataReady,_e=w(S,it);if(S.isDepthTexture)L=_(S.format===Vi,S.type),Rt&&(At?e.texStorage2D(s.TEXTURE_2D,1,L,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,L,it.width,it.height,0,bt,te,null));else if(S.isDataTexture)if(mt.length>0){At&&Rt&&e.texStorage2D(s.TEXTURE_2D,_e,L,mt[0].width,mt[0].height);for(let xt=0,Se=mt.length;xt<Se;xt++)Q=mt[xt],At?Ht&&e.texSubImage2D(s.TEXTURE_2D,xt,0,0,Q.width,Q.height,bt,te,Q.data):e.texImage2D(s.TEXTURE_2D,xt,L,Q.width,Q.height,0,bt,te,Q.data);S.generateMipmaps=!1}else At?(Rt&&e.texStorage2D(s.TEXTURE_2D,_e,L,it.width,it.height),Ht&&Dt(S,it,bt,te)):e.texImage2D(s.TEXTURE_2D,0,L,it.width,it.height,0,bt,te,it.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){At&&Rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,_e,L,mt[0].width,mt[0].height,it.depth);for(let xt=0,Se=mt.length;xt<Se;xt++)if(Q=mt[xt],S.format!==Cn)if(bt!==null)if(At){if(Ht)if(S.layerUpdates.size>0){let ue=of(Q.width,Q.height,S.format,S.type);for(let qt of S.layerUpdates){let Pe=Q.data.subarray(qt*ue/Q.data.BYTES_PER_ELEMENT,(qt+1)*ue/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xt,0,0,qt,Q.width,Q.height,1,bt,Pe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xt,0,0,0,Q.width,Q.height,it.depth,bt,Q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,xt,L,Q.width,Q.height,it.depth,0,Q.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Ht&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,xt,0,0,0,Q.width,Q.height,it.depth,bt,te,Q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,xt,L,Q.width,Q.height,it.depth,0,bt,te,Q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{At&&Rt&&e.texStorage2D(s.TEXTURE_2D,_e,L,mt[0].width,mt[0].height);for(let xt=0,Se=mt.length;xt<Se;xt++)Q=mt[xt],S.format!==Cn?bt!==null?At?Ht&&e.compressedTexSubImage2D(s.TEXTURE_2D,xt,0,0,Q.width,Q.height,bt,Q.data):e.compressedTexImage2D(s.TEXTURE_2D,xt,L,Q.width,Q.height,0,Q.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Ht&&e.texSubImage2D(s.TEXTURE_2D,xt,0,0,Q.width,Q.height,bt,te,Q.data):e.texImage2D(s.TEXTURE_2D,xt,L,Q.width,Q.height,0,bt,te,Q.data)}else if(S.isDataArrayTexture)if(At){if(Rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,_e,L,it.width,it.height,it.depth),Ht)if(S.layerUpdates.size>0){let xt=of(it.width,it.height,S.format,S.type);for(let Se of S.layerUpdates){let ue=it.data.subarray(Se*xt/it.data.BYTES_PER_ELEMENT,(Se+1)*xt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Se,it.width,it.height,1,bt,te,ue)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,bt,te,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,L,it.width,it.height,it.depth,0,bt,te,it.data);else if(S.isData3DTexture)At?(Rt&&e.texStorage3D(s.TEXTURE_3D,_e,L,it.width,it.height,it.depth),Ht&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,bt,te,it.data)):e.texImage3D(s.TEXTURE_3D,0,L,it.width,it.height,it.depth,0,bt,te,it.data);else if(S.isFramebufferTexture){if(Rt)if(At)e.texStorage2D(s.TEXTURE_2D,_e,L,it.width,it.height);else{let xt=it.width,Se=it.height;for(let ue=0;ue<_e;ue++)e.texImage2D(s.TEXTURE_2D,ue,L,xt,Se,0,bt,te,null),xt>>=1,Se>>=1}}else if(S.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let xt=s.canvas;if(xt.getAttribute("content")!=="drawable"&&xt.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==xt){xt.appendChild(it),u.add(S),xt.onpaint=Pe=>{let en=Pe.changedElements;for(let Ae of u)en.includes(Ae.image)&&(Ae.needsUpdate=!0)},xt.requestPaint();return}let Se;try{Se=xt.getElementImageDefaultSize(it)}catch(Pe){if(Pe.name!=="InvalidStateError")throw Pe;xt.requestPaint();return}let ue=Math.ceil(Se.width),qt=Math.ceil(Se.height);if(ue===0||qt===0)return;(Rt||R.__width!==ue||R.__height!==qt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,ue,qt,0,s.RGBA,s.UNSIGNED_BYTE,null),R.__width=ue,R.__height=qt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,it,{width:ue,height:qt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(mt.length>0){if(At&&Rt){let xt=Ut(mt[0]);e.texStorage2D(s.TEXTURE_2D,_e,L,xt.width,xt.height)}for(let xt=0,Se=mt.length;xt<Se;xt++)Q=mt[xt],At?Ht&&e.texSubImage2D(s.TEXTURE_2D,xt,0,0,bt,te,Q):e.texImage2D(s.TEXTURE_2D,xt,L,bt,te,Q);S.generateMipmaps=!1}else if(At){if(Rt){let xt=Ut(it);e.texStorage2D(s.TEXTURE_2D,_e,L,xt.width,xt.height)}Ht&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,bt,te,it)}else e.texImage2D(s.TEXTURE_2D,0,L,bt,te,it);M(S)&&S.mipmapsAutoUpdate===!0&&y(pt),Tt.__version=_t.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function O(R,S,G){if(S.image.length!==6)return;let pt=De(R,S),st=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+G);let _t=n.get(st);if(st.version!==_t.__version||pt===!0){e.activeTexture(s.TEXTURE0+G);let Tt=Be.getPrimaries(Be.workingColorSpace),nt=S.colorSpace===is?null:Be.getPrimaries(S.colorSpace),it=S.colorSpace===is||Tt===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let bt=S.isCompressedTexture||S.image[0].isCompressedTexture,te=S.image[0]&&S.image[0].isDataTexture,L=[];for(let qt=0;qt<6;qt++)!bt&&!te?L[qt]=v(S.image[qt],!0,i.maxCubemapSize):L[qt]=te?S.image[qt].image:S.image[qt],L[qt]=It(S,L[qt]);let Q=L[0],mt=r.convert(S.format,S.colorSpace),At=r.convert(S.type),Rt=b(S.internalFormat,mt,At,S.normalized,S.colorSpace),Ht=S.isVideoTexture!==!0,_e=_t.__version===void 0||pt===!0,xt=st.dataReady,Se=w(S,Q);Et(s.TEXTURE_CUBE_MAP,S);let ue;if(S.isDepthTexture){if(Rt=_(S.format===Vi,S.type),_e)if(Ht)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Rt,Q.width,Q.height);else for(let qt=0;qt<6;qt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Rt,Q.width,Q.height,0,mt,At,null)}else if(bt){Ht&&_e&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Se,Rt,Q.width,Q.height);for(let qt=0;qt<6;qt++){ue=L[qt].mipmaps;for(let Pe=0;Pe<ue.length;Pe++){let en=ue[Pe];S.format!==Cn?mt!==null?Ht?xt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Pe,0,0,en.width,en.height,mt,en.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Pe,Rt,en.width,en.height,0,en.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Pe,0,0,en.width,en.height,mt,At,en.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Pe,Rt,en.width,en.height,0,mt,At,en.data)}}}else{if(ue=S.mipmaps,Ht&&_e){ue.length>0&&Se++;let qt=Ut(L[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Se,Rt,qt.width,qt.height)}for(let qt=0;qt<6;qt++)if(te){Ht?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,L[qt].width,L[qt].height,mt,At,L[qt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Rt,L[qt].width,L[qt].height,0,mt,At,L[qt].data);for(let Pe=0;Pe<ue.length;Pe++){let Ae=ue[Pe].image[qt].image;Ht?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Pe+1,0,0,Ae.width,Ae.height,mt,At,Ae.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Pe+1,Rt,Ae.width,Ae.height,0,mt,At,Ae.data)}}else{Ht?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,mt,At,L[qt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Rt,mt,At,L[qt]);for(let Pe=0;Pe<ue.length;Pe++){let en=ue[Pe];Ht?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Pe+1,0,0,mt,At,en.image[qt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Pe+1,Rt,mt,At,en.image[qt])}}}M(S)&&S.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),_t.__version=st.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function q(R,S,G,pt,st,_t){let Tt=r.convert(G.format,G.colorSpace),nt=r.convert(G.type),it=b(G.internalFormat,Tt,nt,G.normalized,G.colorSpace),bt=n.get(S),te=n.get(G);if(te.__renderTarget=S,!bt.__hasExternalTextures){let L=Math.max(1,S.width>>_t),Q=Math.max(1,S.height>>_t);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,_t,it,L,Q,S.depth,0,Tt,nt,null):e.texImage2D(st,_t,it,L,Q,0,Tt,nt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),F(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,st,te.__webglTexture,0,Bt(S)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pt,st,te.__webglTexture,_t),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ft(R,S,G){if(s.bindRenderbuffer(s.RENDERBUFFER,R),S.depthBuffer){let pt=S.depthTexture,st=pt&&pt.isDepthTexture?pt.type:null,_t=_(S.stencilBuffer,st),Tt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;F(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Bt(S),_t,S.width,S.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Bt(S),_t,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,_t,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Tt,s.RENDERBUFFER,R)}else{let pt=S.textures;for(let st=0;st<pt.length;st++){let _t=pt[st],Tt=r.convert(_t.format,_t.colorSpace),nt=r.convert(_t.type),it=b(_t.internalFormat,Tt,nt,_t.normalized,_t.colorSpace);F(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Bt(S),it,S.width,S.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Bt(S),it,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,it,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function at(R,S,G){let pt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(S.depthTexture);st.__renderTarget=S;let _t=pt?S.depthTexture.image[0]:S.depthTexture.image;(!st.__webglTexture||_t.width!==S.width||_t.height!==S.height)&&(_t.width=S.width,_t.height=S.height,S.depthTexture.needsUpdate=!0),pt?Pt(S.depthTexture,0):Vt(S.depthTexture,0);let Tt=st.__webglTexture,nt=Bt(S),it=pt?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,bt=S.depthTexture.format===Vi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===zi)F(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,bt,it,Tt,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,bt,it,Tt,0);else if(S.depthTexture.format===Vi)F(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,bt,it,Tt,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,bt,it,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(R){let S=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let pt=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),pt){let st=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,pt.removeEventListener("dispose",st)};pt.addEventListener("dispose",st),S.__depthDisposeCallback=st}S.__boundDepthTexture=pt}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(G)for(let pt=0;pt<6;pt++)at(S.__webglFramebuffer[pt],R,pt);else R.texture.mipmaps.length>0?at(S.__webglFramebuffer[0],R,0):at(S.__webglFramebuffer,R,0);else if(G){S.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[pt]),S.__webglDepthbuffer[pt]===void 0)S.__webglDepthbuffer[pt]=s.createRenderbuffer(),ft(S.__webglDepthbuffer[pt],R,!1);else{let st=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=S.__webglDepthbuffer[pt];s.bindRenderbuffer(s.RENDERBUFFER,_t),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,_t)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),ft(S.__webglDepthbuffer,R,!1);else{let st=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_t),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,_t)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function yt(R,S,G){let pt=n.get(R);S!==void 0&&q(pt.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Qt(R)}function oe(R){let S=R.texture,G=n.get(R),pt=n.get(S);R.addEventListener("dispose",B),I(R);let st=R.textures,_t=R.isWebGLCubeRenderTarget===!0,Tt=st.length>1;if(Tt||(pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture()),pt.__version=S.version,a.memory.textures++),_t){G.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(S.mipmaps.length>0){G.__webglFramebuffer[nt]=[];for(let it=0;it<S.mipmaps.length;it++)G.__webglFramebuffer[nt][it]=s.createFramebuffer()}else G.__webglFramebuffer[nt]=s.createFramebuffer()}else{if(S.mipmaps.length>0){G.__webglFramebuffer=[];for(let nt=0;nt<S.mipmaps.length;nt++)G.__webglFramebuffer[nt]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Tt)for(let nt=0,it=st.length;nt<it;nt++){let bt=n.get(st[nt]);bt.__webglTexture===void 0&&(bt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&F(R)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let nt=0;nt<st.length;nt++){let it=st[nt];G.__webglColorRenderbuffer[nt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[nt]);let bt=r.convert(it.format,it.colorSpace),te=r.convert(it.type),L=b(it.internalFormat,bt,te,it.normalized,it.colorSpace,R.isXRRenderTarget===!0),Q=Bt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,L,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,G.__webglColorRenderbuffer[nt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),ft(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_t){e.bindTexture(s.TEXTURE_CUBE_MAP,pt.__webglTexture),Et(s.TEXTURE_CUBE_MAP,S);for(let nt=0;nt<6;nt++)if(S.mipmaps.length>0)for(let it=0;it<S.mipmaps.length;it++)q(G.__webglFramebuffer[nt][it],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else q(G.__webglFramebuffer[nt],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);M(S)?y(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let nt=0,it=st.length;nt<it;nt++){let bt=st[nt],te=n.get(bt),L=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(L,te.__webglTexture),Et(L,bt),q(G.__webglFramebuffer,R,bt,s.COLOR_ATTACHMENT0+nt,L,0),M(bt)&&y(L)}e.unbindTexture()}else{let nt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(nt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(nt,pt.__webglTexture),Et(nt,S),S.mipmaps.length>0)for(let it=0;it<S.mipmaps.length;it++)q(G.__webglFramebuffer[it],R,S,s.COLOR_ATTACHMENT0,nt,it);else q(G.__webglFramebuffer,R,S,s.COLOR_ATTACHMENT0,nt,0);M(S)?y(nt):S.mipmaps.length>0&&s.texParameteri(nt,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Qt(R)}function D(R){let S=R.textures;for(let G=0,pt=S.length;G<pt;G++){let st=S[G];if(M(st)&&st.mipmapsAutoUpdate===!0){let _t=A(R),Tt=n.get(st).__webglTexture;e.bindTexture(_t,Tt),y(_t),e.unbindTexture()}}}let St=[];function Jt(R){if(R.samples>0){if(F(R)===!1){let S=R.textures,G=R.width,pt=R.height,st=s.COLOR_BUFFER_BIT,_t=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=n.get(R),nt=S.length>1;if(nt)for(let bt=0;bt<S.length;bt++)e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let bt=0;bt<S.length;bt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),nt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let te=n.get(S[bt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,te,0)}s.blitFramebuffer(0,0,G,pt,0,0,G,pt,st,s.NEAREST),l===!0&&(St.length=0,St.push(s.COLOR_ATTACHMENT0+bt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&St.push(_t),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,St))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),nt)for(let bt=0;bt<S.length;bt++){e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let te=n.get(S[bt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,te,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Bt(R){return Math.min(i.maxSamples,R.samples)}function F(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ge(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function It(R,S){let G=R.colorSpace,pt=R.format,st=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Sa&&G!==is&&(Be.getTransfer(G)===Ye?(pt!==Cn||st!==ei)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",G)),S}function Ut(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=ct,this.getTextureUnits=Ot,this.setTextureUnits=jt,this.setTexture2D=Vt,this.setTexture2DArray=Xt,this.setTexture3D=ie,this.setTextureCube=Pt,this.rebindTextures=yt,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=q,this.useMultisampledRTT=F,this.dispose=Z}function N0(s,t){function e(n,i=is){let r,a=Be.getTransfer(i);if(n===ei)return s.UNSIGNED_BYTE;if(n===Ol)return s.UNSIGNED_SHORT_4_4_4_4;if(n===zl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ju)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yu)return s.BYTE;if(n===Zu)return s.SHORT;if(n===Hr)return s.UNSIGNED_SHORT;if(n===Fl)return s.INT;if(n===gi)return s.UNSIGNED_INT;if(n===Rn)return s.FLOAT;if(n===Ti)return s.HALF_FLOAT;if(n===$u)return s.ALPHA;if(n===ju)return s.RGB;if(n===Cn)return s.RGBA;if(n===zi)return s.DEPTH_COMPONENT;if(n===Vi)return s.DEPTH_STENCIL;if(n===Bl)return s.RED;if(n===$a)return s.RED_INTEGER;if(n===As)return s.RG;if(n===Gl)return s.RG_INTEGER;if(n===kl)return s.RGBA_INTEGER;if(n===ja||n===Qa||n===to||n===eo)if(a===Ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vl||n===Hl||n===Wl||n===Xl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ql||n===Yl||n===Zl||n===Jl||n===Kl||n===no||n===$l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ql||n===Yl)return a===Ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jl)return r.COMPRESSED_R11_EAC;if(n===Kl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===no)return r.COMPRESSED_RG11_EAC;if(n===$l)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ql)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tc)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ec)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nc)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ic)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sc)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rc)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ac)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oc)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lc)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cc)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hc)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uc)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fc||n===dc||n===pc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fc)return a===Ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mc||n===gc||n===io||n===xc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var US=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FS=`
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

}`,Tp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ia(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xn({vertexShader:US,fragmentShader:FS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new Un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ap=class extends ai{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,x=typeof XRWebGLBinding<"u",m=new Tp,g={},v=e.getContextAttributes(),M=null,y=null,A=[],b=[],_=new dt,w=null,I=null,E=new on;E.viewport=new Ve;let U=new on;U.viewport=new Ve;let B=[E,U],z=new Rl,H=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let Vt=A[et];return Vt===void 0&&(Vt=new Mr,A[et]=Vt),Vt.getTargetRaySpace()},this.getControllerGrip=function(et){let Vt=A[et];return Vt===void 0&&(Vt=new Mr,A[et]=Vt),Vt.getGripSpace()},this.getHand=function(et){let Vt=A[et];return Vt===void 0&&(Vt=new Mr,A[et]=Vt),Vt.getHandSpace()};function tt(et){let Vt=b.indexOf(et.inputSource);if(Vt===-1)return;let Xt=A[Vt];Xt!==void 0&&(Xt.update(et.inputSource,et.frame,c||a),Xt.dispatchEvent({type:et.type,data:et.inputSource}))}function X(){i.removeEventListener("select",tt),i.removeEventListener("selectstart",tt),i.removeEventListener("selectend",tt),i.removeEventListener("squeeze",tt),i.removeEventListener("squeezestart",tt),i.removeEventListener("squeezeend",tt),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",lt);for(let et=0;et<A.length;et++){let Vt=b[et];Vt!==null&&(b[et]=null,A[et].disconnect(Vt))}H=null,Z=null,m.reset();for(let et in g)delete g[et];if(t.setRenderTarget(M),p=null,f=null,u=null,i=null,y=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),I!==null){let et=I.camera;et.fov=I.fov,et.zoom=I.zoom,et.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(et){if(i=et,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",tt),i.addEventListener("selectstart",tt),i.addEventListener("selectend",tt),i.addEventListener("squeeze",tt),i.addEventListener("squeezestart",tt),i.addEventListener("squeezeend",tt),i.addEventListener("end",X),i.addEventListener("inputsourceschange",lt),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Xt=null,ie=null,Pt=null;v.depth&&(Pt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Xt=v.stencil?Vi:zi,ie=v.stencil?tr:gi);let ae={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ae),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Xn(f.textureWidth,f.textureHeight,{format:Cn,type:ei,depthTexture:new $i(f.textureWidth,f.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,Xt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Xt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,Xt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Xn(p.framebufferWidth,p.framebufferHeight,{format:Cn,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),$.setContext(i),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function lt(et){for(let Vt=0;Vt<et.removed.length;Vt++){let Xt=et.removed[Vt],ie=b.indexOf(Xt);ie>=0&&(b[ie]=null,A[ie].disconnect(Xt))}for(let Vt=0;Vt<et.added.length;Vt++){let Xt=et.added[Vt],ie=b.indexOf(Xt);if(ie===-1){for(let ae=0;ae<A.length;ae++)if(ae>=b.length){b.push(Xt),ie=ae;break}else if(b[ae]===null){b[ae]=Xt,ie=ae;break}if(ie===-1)break}let Pt=A[ie];Pt&&Pt.connect(Xt)}}function j(et,Vt){Vt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(Vt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(i===null)return;let Vt=et.near,Xt=et.far;m.texture!==null&&(m.depthNear>0&&(Vt=m.depthNear),m.depthFar>0&&(Xt=m.depthFar)),z.near=U.near=E.near=Vt,z.far=U.far=E.far=Xt,(H!==z.near||Z!==z.far)&&(i.updateRenderState({depthNear:z.near,depthFar:z.far}),H=z.near,Z=z.far),z.layers.mask=et.layers.mask|6,E.layers.mask=z.layers.mask&-5,U.layers.mask=z.layers.mask&-3;let ie=et.parent,Pt=z.cameras;j(z,ie);for(let ae=0;ae<Pt.length;ae++)j(Pt[ae],ie);z.projectionMatrix.copy(E.projectionMatrix),z.projectionMatrixInverse.copy(E.projectionMatrixInverse),I===null&&et.isPerspectiveCamera&&(I={camera:et,fov:et.fov,zoom:et.zoom}),ct(et,z,ie)};function ct(et,Vt,Xt){Xt===null?et.matrix.copy(Vt.matrixWorld):(et.matrix.copy(Xt.matrixWorld),et.matrix.invert(),et.matrix.multiply(Vt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(Vt.projectionMatrix),et.projectionMatrixInverse.copy(Vt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=xr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(et){l=et,f!==null&&(f.fixedFoveation=et),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(et){return g[et]};let Ot=null;function jt(et,Vt){if(h=Vt.getViewerPose(c||a),d=Vt,h!==null){let Xt=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let ie=!1;Xt.length!==z.cameras.length&&(z.cameras.length=0,ie=!0);for(let kt=0;kt<Xt.length;kt++){let Et=Xt[kt],De=null;if(p!==null)De=p.getViewport(Et);else{let Dt=u.getViewSubImage(f,Et);De=Dt.viewport,kt===0&&(t.setRenderTargetTextures(y,Dt.colorTexture,Dt.depthStencilTexture),t.setRenderTarget(y))}let ut=B[kt];ut===void 0&&(ut=new on,ut.layers.enable(kt),ut.viewport=new Ve,B[kt]=ut),ut.matrix.fromArray(Et.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(Et.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(De.x,De.y,De.width,De.height),kt===0&&(z.matrix.copy(ut.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ie===!0&&z.cameras.push(ut)}let Pt=i.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let kt=u.getDepthInformation(Xt[0]);kt&&kt.isValid&&kt.texture&&m.init(kt,i.renderState)}if(Pt&&Pt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let kt=0;kt<Xt.length;kt++){let Et=Xt[kt].camera;if(Et){let De=g[Et];De||(De=new Ia,g[Et]=De);let ut=u.getCameraImage(Et);De.sourceTexture=ut}}}}for(let Xt=0;Xt<A.length;Xt++){let ie=b[Xt],Pt=A[Xt];ie!==null&&Pt!==void 0&&Pt.update(ie,Vt,c||a)}Ot&&Ot(et,Vt),Vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Vt}),d=null}let $=new w0;$.setAnimationLoop(jt),this.setAnimationLoop=function(et){Ot=et},this.dispose=function(){}}},OS=new Te,U0=new Re;U0.set(-1,0,0,0,1,0,0,0,1);function zS(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,ap(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(OS.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(U0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function BS(s,t,e,n){let i={},r={};function a(v,M){let y=M.program;n.uniformBlockBinding(v,y,i[v.id])}function o(v,M){let y=i[v.id];y===void 0&&(d(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",m));let A=M.program;n.updateUBOMapping(v,A);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let M=s.createBuffer(),y=v.__size,A=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,y,A),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(v){let M=i[v.id],y=v.uniforms,A=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,_=y.length;b<_;b++){let w=y[b];if(Array.isArray(w))for(let I=0,E=w.length;I<E;I++)h(w[I],b,I,A);else h(w,b,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,M,y,A){if(f(v,M,y,A)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let I=0;I<_.length;I++){let E=_[I],U=x(E,!0);u(E,v.__data,w),w+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,v.__data)}}function u(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function f(v,M,y,A){let b=v.value,_=M+"_"+y;if(Array.isArray(b)){A[_]===void 0&&(A[_]=[]);let w=A[_],I=!1;for(let E=0;E<b.length;E++)p(b[E],w,E)===!0&&(I=!0);return I}return p(b,A,_)}function p(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let A=M[y];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function d(v){let M=v.uniforms,y=0,A=16;for(let _=0,w=M.length;_<w;_++){let I=Array.isArray(M[_])?M[_]:[M[_]];for(let E=0,U=I.length;E<U;E++){let B=I[E],z=Array.isArray(B.value)?B.value:[B.value],H=Array.isArray(M[_])||Array.isArray(B.value),Z=y;for(let X=0,lt=z.length;X<lt;X++){let j=z[X],ct=x(j,H),Ot=y%A,jt=Ot%ct.boundary,$=Ot+jt;y+=jt,$!==0&&A-$<ct.storage&&(y+=A-$),X===0&&(Z=y),y+=ct.storage}let tt=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new tt((y-Z)/Float32Array.BYTES_PER_ELEMENT),B.__offset=Z}}let b=y%A;return b>0&&(y+=A-b),v.__size=y,v.__cache={},this}function x(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let M=v.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:g}}var GS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ss=null;function kS(){return ss===null&&(ss=new En(GS,16,16,As,Ti),ss.name="DFG_LUT",ss.minFilter=qe,ss.magFilter=qe,ss.wrapS=$n,ss.wrapT=$n,ss.generateMipmaps=!1,ss.needsUpdate=!0),ss}var wc=class{constructor(t={}){let{canvas:e=tp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ei}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let x=p,m=new Set([kl,Gl,$a]),g=new Set([ei,gi,Hr,tr,Ol,zl]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,_=[],w=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,U=!1,B=null,z=null,H=null,Z=null;this._outputColorSpace=pn;let tt=0,X=0,lt=null,j=-1,ct=null,Ot=new Ve,jt=new Ve,$=null,et=new Mt(0),Vt=0,Xt=e.width,ie=e.height,Pt=1,ae=null,Y=null,kt=new Ve(0,0,Xt,ie),Et=new Ve(0,0,Xt,ie),De=!1,ut=new Ji,Dt=new Ra,vt=!1,O=!1,q=new Te,ft=new C,at=new Ve,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function oe(){return lt===null?Pt:1}let D=n;function St(T,N){return e.getContext(T,N)}let Jt,Bt,F,ge,It,Ut,R,S,G,pt,st,_t,Tt,nt,it,bt,te,L,Q,mt,At,Rt,Ht;try{let T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Se,!1),e.addEventListener("webglcontextrestored",ue,!1),e.addEventListener("webglcontextcreationerror",qt,!1),D===null){let N="webgl2";if(D=St(N,T),D===null)throw St(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(T){throw e.removeEventListener("webglcontextlost",Se,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),fe("WebGLRenderer: "+T.message),T}function _e(){Jt=new Q1(D),Jt.init(),At=new N0(D,Jt),Bt=new V1(D,Jt,t,At),F=new DS(D,Jt),Bt.reversedDepthBuffer&&f&&F.buffers.depth.setReversed(!0),z=D.createFramebuffer(),H=D.createFramebuffer(),Z=D.createFramebuffer(),ge=new nM(D),It=new vS,Ut=new NS(D,Jt,F,It,Bt,At,ge),R=new j1(E),S=new ev(D),Rt=new G1(D,S),G=new tM(D,S,ge,Rt),pt=new sM(D,G,S,Rt,ge),L=new iM(D,Bt,Ut),it=new H1(It),st=new _S(E,R,Jt,Bt,Rt,it),_t=new zS(E,It),Tt=new MS,nt=new ES(Jt),te=new B1(E,R,F,pt,d,l),bt=new LS(E,pt,Bt),Ht=new BS(D,ge,Bt,F),Q=new k1(D,Jt,ge),mt=new eM(D,Jt,ge),ge.programs=st.programs,E.capabilities=Bt,E.extensions=Jt,E.properties=It,E.renderLists=Tt,E.shadowMap=bt,E.state=F,E.info=ge}x!==ei&&(I=new aM(x,e.width,e.height,o,i,r));let xt=new Ap(E,D);this.xr=xt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=Jt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Jt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Pt},this.setPixelRatio=function(T){T===void 0||T===Pt||(Pt=T,this.setSize(Xt,ie,!1))},this.getSize=function(T){return T.set(Xt,ie)},this.setSize=function(T,N,V=!0){if(xt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Xt=T,ie=N,e.width=Math.floor(T*Pt),e.height=Math.floor(N*Pt),V===!0&&(e.style.width=T+"px",e.style.height=N+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(Xt*Pt,ie*Pt).floor()},this.setDrawingBufferSize=function(T,N,V){Xt=T,ie=N,Pt=V,e.width=Math.floor(T*V),e.height=Math.floor(N*V),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(x===ei){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Ot)},this.getViewport=function(T){return T.copy(kt)},this.setViewport=function(T,N,V,k){T.isVector4?kt.set(T.x,T.y,T.z,T.w):kt.set(T,N,V,k),F.viewport(Ot.copy(kt).multiplyScalar(oe()).round())},this.getScissor=function(T){return T.copy(Et)},this.setScissor=function(T,N,V,k){T.isVector4?Et.set(T.x,T.y,T.z,T.w):Et.set(T,N,V,k),F.scissor(jt.copy(Et).multiplyScalar(oe()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(T){F.setScissorTest(De=T)},this.setOpaqueSort=function(T){ae=T},this.setTransparentSort=function(T){Y=T},this.getClearColor=function(T){return T.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,V=!0){let k=0;if(T){let W=!1;if(lt!==null){let Ct=lt.texture.format;W=m.has(Ct)}if(W){let Ct=lt.texture.type,ee=g.has(Ct),zt=te.getClearColor(),Kt=te.getClearAlpha(),ve=zt.r,Ce=zt.g,Ge=zt.b;ee?(v[0]=ve,v[1]=Ce,v[2]=Ge,v[3]=Kt,D.clearBufferuiv(D.COLOR,0,v)):(M[0]=ve,M[1]=Ce,M[2]=Ge,M[3]=Kt,D.clearBufferiv(D.COLOR,0,M))}else k|=D.COLOR_BUFFER_BIT}N&&(k|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(k|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&D.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),B=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Se,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),I!==null&&I.dispose(),te.dispose(),Tt.dispose(),nt.dispose(),Ut.dispose(),It.dispose(),R.dispose(),pt.dispose(),G.dispose(),Rt.dispose(),Ht.dispose(),st.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",wt),xt.removeEventListener("sessionend",Yt),Ft.stop()};function Se(T){T.preventDefault(),Ta("WebGLRenderer: Context Lost."),U=!0}function ue(){Ta("WebGLRenderer: Context Restored."),U=!1;let T=ge.autoReset,N=bt.enabled,V=bt.autoUpdate,k=bt.needsUpdate,W=bt.type;_e(),ge.autoReset=T,bt.enabled=N,bt.autoUpdate=V,bt.needsUpdate=k,bt.type=W}function qt(T){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Pe(T){let N=T.target;N.removeEventListener("dispose",Pe),en(N)}function en(T){Ae(T),It.remove(T)}function Ae(T){let N=It.get(T).programs;N!==void 0&&(N.forEach(function(V){st.releaseProgram(V)}),(T.isShaderMaterial||T.isNodeMaterial)&&st.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,V,k,W,Ct){N===null&&(N=Qt);let ee=W.isMesh&&W.matrixWorld.determinantAffine()<0,zt=We(T,N,V,k,W);F.setMaterial(k,ee);let Kt=V.index,ve=1;if(k.wireframe===!0){if(Kt=G.getWireframeAttribute(V),Kt===void 0)return;ve=2}let Ce=V.drawRange,Ge=V.attributes.position,de=Ce.start*ve,ze=(Ce.start+Ce.count)*ve;Ct!==null&&(de=Math.max(de,Ct.start*ve),ze=Math.min(ze,(Ct.start+Ct.count)*ve)),Kt!==null?(de=Math.max(de,0),ze=Math.min(ze,Kt.count)):Ge!=null&&(de=Math.max(de,0),ze=Math.min(ze,Ge.count));let hn=ze-de;if(hn<0||hn===1/0)return;Rt.setup(W,k,zt,V,Kt);let nn,Qe=Q;if(Kt!==null&&(nn=S.get(Kt),Qe=mt,Qe.setIndex(nn)),W.isMesh)k.wireframe===!0?(F.setLineWidth(k.wireframeLinewidth*oe()),Qe.setMode(D.LINES)):Qe.setMode(D.TRIANGLES);else if(W.isLine){let Gn=k.linewidth;Gn===void 0&&(Gn=1),F.setLineWidth(Gn*oe()),W.isLineSegments?Qe.setMode(D.LINES):W.isLineLoop?Qe.setMode(D.LINE_LOOP):Qe.setMode(D.LINE_STRIP)}else W.isPoints?Qe.setMode(D.POINTS):W.isSprite&&Qe.setMode(D.TRIANGLES);if(W.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))Qe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Gn=W._multiDrawStarts,ce=W._multiDrawCounts,Jn=W._multiDrawCount,Xe=Kt?S.get(Kt).bytesPerElement:1,nr=It.get(k).currentProgram.getUniforms();for(let kn=0;kn<Jn;kn++)nr.setValue(D,"_gl_DrawID",kn),Qe.render(Gn[kn]/Xe,ce[kn])}else if(W.isInstancedMesh)Qe.renderInstances(de,hn,W.count);else if(V.isInstancedBufferGeometry){let Gn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ce=Math.min(V.instanceCount,Gn);Qe.renderInstances(de,hn,ce)}else Qe.render(de,hn)};function P(T,N,V,k){B!==null&&T.isNodeMaterial&&B.setObject(k,T),vt===!0&&it.setState(T,V,!1),T.transparent===!0&&T.side===Fn&&T.forceSinglePass===!1?(T.side=Mn,T.needsUpdate=!0,xe(T,N,k),T.side=ki,T.needsUpdate=!0,xe(T,N,k),T.side=Fn):xe(T,N,k)}this.compile=function(T,N,V=null){V===null&&(V=T),B!==null&&B.renderStart(T,N,V),b=nt.get(V),b.init(N),w.push(b),V.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),T!==V&&T.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),O=this.localClippingEnabled,vt=it.init(this.clippingPlanes,O),vt===!0&&it.setGlobalState(this.clippingPlanes,N),B!==null&&bt.render(b.state.shadowsArray,V,N);let k=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Ct=W.material;if(Ct)if(Array.isArray(Ct))for(let ee=0;ee<Ct.length;ee++){let zt=Ct[ee];P(zt,V,N,W),k.add(zt)}else P(Ct,V,N,W),k.add(Ct)}),b=w.pop(),B!==null&&B.renderEnd(),k},this.compileAsync=function(T,N,V=null){let k=this.compile(T,N,V);return new Promise(W=>{function Ct(){if(k.forEach(function(ee){let Kt=It.get(ee).currentProgram;(Kt===void 0||Kt.isReady())&&k.delete(ee)}),k.size===0){W(T);return}setTimeout(Ct,10)}Jt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let K=null;function gt(T){K&&K(T)}function wt(){Ft.stop()}function Yt(){Ft.start()}let Ft=new w0;Ft.setAnimationLoop(gt),typeof self<"u"&&Ft.setContext(self),this.setAnimationLoop=function(T){K=T,xt.setAnimationLoop(T),T===null?Ft.stop():Ft.start()},xt.addEventListener("sessionstart",wt),xt.addEventListener("sessionend",Yt),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(T,N);let V=xt.enabled===!0&&xt.isPresenting===!0,k=I!==null&&(lt===null||V)&&I.begin(E,lt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(N),N=xt.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,N,lt),b=nt.get(T,w.length),b.init(N),b.state.textureUnits=Ut.getTextureUnits(),w.push(b),q.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Dt.setFromArrayCamera(N):ut.setFromProjectionMatrix(q,ri,N.reversedDepth),O=this.localClippingEnabled,vt=it.init(this.clippingPlanes,O),A=Tt.get(T,_.length),A.init(),_.push(A),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let ee=E.xr.getDepthSensingMesh();ee!==null&&re(ee,N,-1/0,E.sortObjects)}re(T,N,0,E.sortObjects),A.finish(),B!==null&&B.updateLights(b.state.lightsArray),E.sortObjects===!0&&A.sort(ae,Y),yt=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,yt&&te.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),vt===!0&&it.beginShadows();let W=b.state.shadowsArray;if(bt.render(W,T,N),vt===!0&&it.endShadows(),(k&&I.hasRenderPass())===!1){let ee=A.opaque,zt=A.transmissive;if(b.setupLights(),N.isArrayCamera){let Kt=N.cameras;if(zt.length>0)for(let ve=0,Ce=Kt.length;ve<Ce;ve++){let Ge=Kt[ve];Ee(ee,zt,T,Ge)}yt&&te.render(T);for(let ve=0,Ce=Kt.length;ve<Ce;ve++){let Ge=Kt[ve];be(A,T,Ge,Ge.viewport)}}else zt.length>0&&Ee(ee,zt,T,N),yt&&te.render(T),be(A,T,N)}lt!==null&&X===0&&(Ut.updateMultisampleRenderTarget(lt),Ut.updateRenderTargetMipmap(lt)),k&&I.end(E),T.isScene===!0&&T.onAfterRender(E,T,N),Rt.resetDefaultState(),j=-1,ct=null,w.pop(),w.length>0?(b=w[w.length-1],Ut.setTextureUnits(b.state.textureUnits),vt===!0&&it.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,B!==null&&B.renderEnd()};function re(T,N,V,k){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let ee=N.isArrayCamera?Dt:ut;if(!T.frustumCulled||T.intersectsFrustum(ee)){k&&at.setFromMatrixPosition(T.matrixWorld).applyMatrix4(q);let zt=pt.update(T),Kt=T.material;Kt.visible&&A.push(T,zt,Kt,V,at.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let ee=N.isArrayCamera?Dt:ut;if(!T.frustumCulled||T.intersectsFrustum(ee)){let zt=pt.update(T),Kt=T.material;if(k&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),at.copy(T.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),at.copy(zt.boundingSphere.center)),at.applyMatrix4(T.matrixWorld).applyMatrix4(q)),Array.isArray(Kt)){let ve=zt.groups;for(let Ce=0,Ge=ve.length;Ce<Ge;Ce++){let de=ve[Ce],ze=Kt[de.materialIndex];ze&&ze.visible&&A.push(T,zt,ze,V,at.z,de,N)}}else Kt.visible&&A.push(T,zt,Kt,V,at.z,null,N)}}}let Ct=T.children;for(let ee=0,zt=Ct.length;ee<zt;ee++)re(Ct[ee],N,V,k)}function be(T,N,V,k){let{opaque:W,transmissive:Ct,transparent:ee}=T;b.setupLightsView(V),vt===!0&&it.setGlobalState(E.clippingPlanes,V),k&&F.viewport(Ot.copy(k)),W.length>0&&J(W,N,V),Ct.length>0&&J(Ct,N,V),ee.length>0&&J(ee,N,V),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Ee(T,N,V,k){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[k.id]===void 0){let de=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[k.id]=new Xn(1,1,{generateMipmaps:!0,type:de?Ti:ei,minFilter:es,samples:Math.max(4,Bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Be.workingColorSpace})}let Ct=b.state.transmissionRenderTarget[k.id],ee=k.viewport||Ot;Ct.setSize(ee.z*E.transmissionResolutionScale,ee.w*E.transmissionResolutionScale);let zt=E.getRenderTarget(),Kt=E.getActiveCubeFace(),ve=E.getActiveMipmapLevel();E.setRenderTarget(Ct),E.getClearColor(et),Vt=E.getClearAlpha(),Vt<1&&E.setClearColor(16777215,.5),E.clear(),yt&&te.render(V);let Ce=E.toneMapping;E.toneMapping=mi;let Ge=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),b.setupLightsView(k),vt===!0&&it.setGlobalState(E.clippingPlanes,k),J(T,V,k),Ut.updateMultisampleRenderTarget(Ct),Ut.updateRenderTargetMipmap(Ct),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let ze=0,hn=N.length;ze<hn;ze++){let nn=N[ze],{object:Qe,geometry:Gn,material:ce,group:Jn}=nn;if(ce.side===Fn&&Qe.layers.test(k.layers)){let Xe=ce.side;ce.side=Mn,ce.needsUpdate=!0,ot(Qe,V,k,Gn,ce,Jn),ce.side=Xe,ce.needsUpdate=!0,de=!0}}de===!0&&(Ut.updateMultisampleRenderTarget(Ct),Ut.updateRenderTargetMipmap(Ct))}E.setRenderTarget(zt,Kt,ve),E.setClearColor(et,Vt),Ge!==void 0&&(k.viewport=Ge),E.toneMapping=Ce}function J(T,N,V){let k=N.isScene===!0?N.overrideMaterial:null;for(let W=0,Ct=T.length;W<Ct;W++){let ee=T[W],{object:zt,geometry:Kt,group:ve}=ee,Ce=ee.material;Ce.allowOverride===!0&&k!==null&&(Ce=k),zt.layers.test(V.layers)&&ot(zt,N,V,Kt,Ce,ve)}}function ot(T,N,V,k,W,Ct){B!==null&&W.isNodeMaterial&&B.setObject(T,W),T.onBeforeRender(E,N,V,k,W,Ct),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(E,N,V,k,T,Ct),W.transparent===!0&&W.side===Fn&&W.forceSinglePass===!1?(W.side=Mn,W.needsUpdate=!0,E.renderBufferDirect(V,N,k,W,T,Ct),W.side=ki,W.needsUpdate=!0,E.renderBufferDirect(V,N,k,W,T,Ct),W.side=Fn):E.renderBufferDirect(V,N,k,W,T,Ct),T.onAfterRender(E,N,V,k,W,Ct)}function Lt(T){let N=0;for(let V of T)V.texture!==null&&N++;return N}function xe(T,N,V){N.isScene!==!0&&(N=Qt);let k=It.get(T),W=b.state.lights,Ct=b.state.shadowsArray,ee=W.state.version,zt=st.getParameters(T,W.state,Ct,N,V,b.state.lightProbeGridArray),Kt=st.getProgramCacheKey(zt),ve=k.programs;k.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,k.fog=N.fog;let Ce=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;k.envMap=R.get(T.envMap||k.environment,Ce),k.envMapRotation=k.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,ve===void 0&&(T.addEventListener("dispose",Pe),ve=new Map,k.programs=ve,k.programVariants=new Map);let Ge=ve.get(Kt);if(Ge!==void 0){if(k.currentProgram===Ge&&k.lightsStateVersion===ee)return an(T,zt),Ge}else zt.uniforms=st.getUniforms(T),B!==null&&T.isNodeMaterial&&B.build(T,V,zt),T.onBeforeCompile(zt,E),Ge=st.acquireProgram(zt,Kt),ve.set(Kt,Ge),k.uniforms=zt.uniforms;let de=k.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(de.clippingPlanes=it.uniform),an(T,zt),k.needsLights=Ii(T),k.lightsStateVersion=ee,k.needsLights&&(de.ambientLightColor.value=W.state.ambient,de.sunLights.value=W.state.sun,de.sunLightShadows.value=W.state.sunShadow,de.directionalLights.value=W.state.directional,de.directionalLightShadows.value=W.state.directionalShadow,de.spotLights.value=W.state.spot,de.spotLightShadows.value=W.state.spotShadow,de.rectAreaLights.value=W.state.rectArea,de.ltc_1.value=W.state.rectAreaLTC1,de.ltc_2.value=W.state.rectAreaLTC2,de.pointLights.value=W.state.point,de.pointLightShadows.value=W.state.pointShadow,de.hemisphereLights.value=W.state.hemi,de.sunShadowMatrix.value=W.state.sunShadowMatrix,de.sunShadowCascade.value=W.state.sunShadowCascade,de.directionalShadowMatrix.value=W.state.directionalShadowMatrix,de.spotLightMatrix.value=W.state.spotLightMatrix,de.spotLightMap.value=W.state.spotLightMap,de.pointShadowMatrix.value=W.state.pointShadowMatrix),k.numLightProbeGrids=Lt(b.state.lightProbeGridArray),k.currentProgram=Ge,k.uniformsList=null,Ge}function Me(T,N,V,k,W){let Ct=It.get(T),ee=Ct.currentProgram.id+","+k+","+W,zt=Ct.programVariants.get(ee);return zt===void 0?(zt=xe(T,N,V),Ct.programVariants.set(ee,zt)):(Ct.currentProgram=zt,Ct.uniformsList=null,Ct.outputColorSpace=k,Ct.toneMapping=W),zt}function Ke(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=so.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function an(T,N){let V=It.get(T);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function We(T,N,V,k,W){N.isScene!==!0&&(N=Qt),Ut.resetTextureUnits();let Ct=N.fog,ee=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?N.environment:null,zt=lt===null?E.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Be.workingColorSpace,Kt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,ve=R.get(k.envMap||ee,Kt),Ce=k.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ge=!!V.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),de=!!V.morphAttributes.position,ze=!!V.morphAttributes.normal,hn=!!V.morphAttributes.color,nn=mi;k.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(nn=E.toneMapping);let Qe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Gn=Qe!==void 0?Qe.length:0,ce=It.get(k),Jn=b.state.lights;if(vt===!0&&(O===!0||T!==ct)){let rn=T===ct&&k.id===j;it.setState(k,T,rn)}let Xe=!1,nr=!1;k.version===ce.__version?ce.needsLights&&ce.lightsStateVersion!==Jn.state.version||W.isBatchedMesh&&ce.batching===!1||!W.isBatchedMesh&&ce.batching===!0||W.isBatchedMesh&&ce.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&ce.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&ce.instancing===!1||!W.isInstancedMesh&&ce.instancing===!0||W.isSkinnedMesh&&ce.skinning===!1||!W.isSkinnedMesh&&ce.skinning===!0||W.isInstancedMesh&&ce.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ce.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ce.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ce.instancingMorph===!1&&W.morphTexture!==null||ce.envMap!==ve||k.fog===!0&&ce.fog!==Ct||ce.numClippingPlanes!==void 0&&(ce.numClippingPlanes!==it.numPlanes||ce.numIntersection!==it.numIntersection)||ce.vertexAlphas!==Ce||ce.vertexTangents!==Ge||ce.morphTargets!==de||ce.morphNormals!==ze||ce.morphColors!==hn||ce.morphTargetsCount!==Gn||ce.numLightProbeGrids!==Lt(b.state.lightProbeGridArray)?Xe=!0:(ce.outputColorSpace!==zt||ce.toneMapping!==nn)&&(nr=!0):(Xe=!0,ce.__version=k.version);let kn=ce.currentProgram;(Xe===!0||nr===!0)&&(kn=nr===!0?Me(k,N,W,zt,nn):xe(k,N,W),B&&k.isNodeMaterial&&B.onUpdateProgram(k,kn,ce));let Pc=!1,Rs=!1,ir=!1,He=kn.getUniforms(),Dn=ce.uniforms;if(F.useProgram(kn.program)&&(Pc=!0,Rs=!0,ir=!0),k.id!==j&&(j=k.id,Rs=!0),Pc||ct!==T){F.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),He.setValue(D,"projectionMatrix",T.projectionMatrix),He.setValue(D,"viewMatrix",T.matrixWorldInverse);let Tn=He.map.cameraPosition;Tn!==void 0&&Tn.setValue(D,ft.setFromMatrixPosition(T.matrixWorld)),Bt.logarithmicDepthBuffer&&He.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&He.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),ct!==T&&(ct=T,Rs=!0,ir=!0)}if(ce.needsLights&&(Jn.state.sunShadowMap.length>0&&He.setValue(D,"sunShadowMap",Jn.state.sunShadowMap,Ut),Jn.state.directionalShadowMap.length>0&&He.setValue(D,"directionalShadowMap",Jn.state.directionalShadowMap,Ut),Jn.state.spotShadowMap.length>0&&He.setValue(D,"spotShadowMap",Jn.state.spotShadowMap,Ut),Jn.state.pointShadowMap.length>0&&He.setValue(D,"pointShadowMap",Jn.state.pointShadowMap,Ut)),W.isSkinnedMesh){He.setOptional(D,W,"bindMatrix"),He.setOptional(D,W,"bindMatrixInverse");let rn=W.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),He.setValue(D,"boneTexture",rn.boneTexture,Ut))}W.isBatchedMesh&&(He.setOptional(D,W,"batchingTexture"),He.setValue(D,"batchingTexture",W._matricesTexture,Ut),He.setOptional(D,W,"batchingIdTexture"),He.setValue(D,"batchingIdTexture",W._indirectTexture,Ut),He.setOptional(D,W,"batchingColorTexture"),W._colorsTexture!==null&&He.setValue(D,"batchingColorTexture",W._colorsTexture,Ut));let Pi=V.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&L.update(W,V,kn),(Rs||ce.receiveShadow!==W.receiveShadow)&&(ce.receiveShadow=W.receiveShadow,He.setValue(D,"receiveShadow",W.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&N.environment!==null&&(Dn.envMapIntensity.value=N.environmentIntensity),Dn.dfgLUT!==void 0&&(Dn.dfgLUT.value=kS()),Rs){if(He.setValue(D,"toneMappingExposure",E.toneMappingExposure),ce.needsLights&&wn(Dn,ir),Ct&&k.fog===!0&&_t.refreshFogUniforms(Dn,Ct),_t.refreshMaterialUniforms(Dn,k,Pt,ie,b.state.transmissionRenderTarget[T.id]),ce.needsLights&&ce.numLightProbeGrids>0){let rn=y,Tn=0;for(let Wi of b.state.lightProbeGridArray)Wi.texture!==null&&(rn.textures[Tn]=Wi.texture,rn.min[Tn]=Wi.boundingBox.min,rn.max[Tn]=Wi.boundingBox.max,rn.resolution[Tn]=Wi.resolution,rn.intensity[Tn]=Wi.intensity,Tn++);for(let Wi in rn)rn[Wi].length=Tn;Dn.probesSH.value=rn.textures,Dn.probesMin.value=rn.min,Dn.probesMax.value=rn.max,Dn.probesResolution.value=rn.resolution,Dn.probesIntensity.value=rn.intensity}so.upload(D,Ke(ce),Dn,Ut)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(so.upload(D,Ke(ce),Dn,Ut),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&He.setValue(D,"center",W.center),He.setValue(D,"modelViewMatrix",W.modelViewMatrix),He.setValue(D,"normalMatrix",W.normalMatrix),He.setValue(D,"modelMatrix",W.matrixWorld),k.uniformsGroups!==void 0){let rn=k.uniformsGroups;for(let Tn=0,Wi=rn.length;Tn<Wi;Tn++){let Pp=rn[Tn];Ht.update(Pp,kn),Ht.bind(Pp,kn)}}return kn}function wn(T,N){T.ambientLightColor.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Ii(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return lt},this.setRenderTargetTextures=function(T,N,V){let k=It.get(T);k.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),It.get(T.texture).__webglTexture=N,It.get(T.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:V,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let V=It.get(T);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,V=0){lt=T,tt=N,X=V;let k=null,W=!1,Ct=!1;if(T){let zt=It.get(T);if(zt.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(D.FRAMEBUFFER,zt.__webglFramebuffer),Ot.copy(T.viewport),jt.copy(T.scissor),$=T.scissorTest,F.viewport(Ot),F.scissor(jt),F.setScissorTest($),j=-1;return}else if(zt.__webglFramebuffer===void 0)Ut.setupRenderTarget(T);else if(zt.__hasExternalTextures)Ut.rebindTextures(T,It.get(T.texture).__webglTexture,It.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ce=T.depthTexture;if(zt.__boundDepthTexture!==Ce){if(Ce!==null&&It.has(Ce)&&(T.width!==Ce.image.width||T.height!==Ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(T)}}let Kt=T.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Ct=!0);let ve=It.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ve[N])?k=ve[N][V]:k=ve[N],W=!0):T.samples>0&&Ut.useMultisampledRTT(T)===!1?k=It.get(T).__webglMultisampledFramebuffer:Array.isArray(ve)?k=ve[V]:k=ve,Ot.copy(T.viewport),jt.copy(T.scissor),$=T.scissorTest}else Ot.copy(kt).multiplyScalar(Pt).round(),jt.copy(Et).multiplyScalar(Pt).round(),$=De;if(V!==0&&(k=z),F.bindFramebuffer(D.FRAMEBUFFER,k)&&F.drawBuffers(T,k),F.viewport(Ot),F.scissor(jt),F.setScissorTest($),W){let zt=It.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,zt.__webglTexture,V)}else if(Ct){let zt=N;for(let Kt=0;Kt<T.textures.length;Kt++){let ve=It.get(T.textures[Kt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Kt,ve.__webglTexture,V,zt)}}else if(T!==null&&V!==0){let zt=It.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,zt.__webglTexture,V)}j=-1};function _i(T){let N=It.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=Bt.textureFormatReadable(T.format),N.__typeReadable=Bt.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,V,k,W,Ct,ee,zt=0){if(!(T&&T.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ee!==void 0&&(Kt=Kt[ee]),Array.isArray(Kt)&&(Kt=Kt[0]),Kt){let ve=F.getBoundFramebuffer(D.READ_FRAMEBUFFER);F.bindFramebuffer(D.READ_FRAMEBUFFER,Kt);try{let Ce=T.textures[zt],Ge=Ce.format,de=Ce.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+zt);let ze=_i(Ce);if(ze.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-k&&V>=0&&V<=T.height-W&&D.readPixels(N,V,k,W,At.convert(Ge),At.convert(de),Ct)}finally{F.bindFramebuffer(D.READ_FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(T,N,V,k,W,Ct,ee,zt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ee!==void 0&&(Kt=Kt[ee]),Array.isArray(Kt)&&(Kt=Kt[0]),Kt)if(N>=0&&N<=T.width-k&&V>=0&&V<=T.height-W){let ve=F.getBoundFramebuffer(D.READ_FRAMEBUFFER);F.bindFramebuffer(D.READ_FRAMEBUFFER,Kt);let Ce=T.textures[zt],Ge=Ce.format,de=Ce.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+zt);let ze=_i(Ce);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let hn=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,hn),D.bufferData(D.PIXEL_PACK_BUFFER,Ct.byteLength,D.STREAM_READ),D.readPixels(N,V,k,W,At.convert(Ge),At.convert(de),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(D.READ_FRAMEBUFFER,ve);let nn=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Xg(D,nn,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,hn),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Ct),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(hn),D.deleteSync(nn),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,V=0){let k=Math.pow(2,-V),W=Math.floor(T.image.width*k),Ct=Math.floor(T.image.height*k),ee=N!==null?N.x:0,zt=N!==null?N.y:0;Ut.setTexture2D(T,0),F.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,ee,zt,W,Ct),F.unbindTexture()},this.copyTextureToTexture=function(T,N,V=null,k=null,W=0,Ct=0){let ee,zt,Kt,ve,Ce,Ge,de,ze,hn,nn=T.isCompressedTexture?T.mipmaps[Ct]:T.image;if(V!==null)ee=V.max.x-V.min.x,zt=V.max.y-V.min.y,Kt=V.isBox3?V.max.z-V.min.z:1,ve=V.min.x,Ce=V.min.y,Ge=V.isBox3?V.min.z:0;else{let He=Math.pow(2,-W);ee=Math.floor(T.width*He),zt=Math.floor(T.height*He),T.isDataArrayTexture?Kt=nn.depth:T.isData3DTexture?Kt=Math.floor(nn.depth*He):Kt=1,ve=0,Ce=0,Ge=0}k!==null?(de=k.x,ze=k.y,hn=k.z):(de=0,ze=0,hn=0);let Qe=At.convert(N.format),Gn=At.convert(N.type),ce;N.isData3DTexture?(Ut.setTexture3D(N,0),ce=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ut.setTexture2DArray(N,0),ce=D.TEXTURE_2D_ARRAY):(Ut.setTexture2D(N,0),ce=D.TEXTURE_2D),F.activeTexture(D.TEXTURE0),F.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),F.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),F.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);let Jn=F.getParameter(D.UNPACK_ROW_LENGTH),Xe=F.getParameter(D.UNPACK_IMAGE_HEIGHT),nr=F.getParameter(D.UNPACK_SKIP_PIXELS),kn=F.getParameter(D.UNPACK_SKIP_ROWS),Pc=F.getParameter(D.UNPACK_SKIP_IMAGES);F.pixelStorei(D.UNPACK_ROW_LENGTH,nn.width),F.pixelStorei(D.UNPACK_IMAGE_HEIGHT,nn.height),F.pixelStorei(D.UNPACK_SKIP_PIXELS,ve),F.pixelStorei(D.UNPACK_SKIP_ROWS,Ce),F.pixelStorei(D.UNPACK_SKIP_IMAGES,Ge);let Rs=T.isDataArrayTexture||T.isData3DTexture,ir=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let He=It.get(T),Dn=It.get(N),Pi=It.get(He.__renderTarget),rn=It.get(Dn.__renderTarget);F.bindFramebuffer(D.READ_FRAMEBUFFER,Pi.__webglFramebuffer),F.bindFramebuffer(D.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let Tn=0;Tn<Kt;Tn++)Rs&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,It.get(T).__webglTexture,W,Ge+Tn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,It.get(N).__webglTexture,Ct,hn+Tn)),D.blitFramebuffer(ve,Ce,ve+ee,Ce+zt,de,ze,de+ee,ze+zt,D.DEPTH_BUFFER_BIT,D.NEAREST);F.bindFramebuffer(D.READ_FRAMEBUFFER,null),F.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||It.has(T)){let He=It.get(T),Dn=It.get(N);F.bindFramebuffer(D.READ_FRAMEBUFFER,H),F.bindFramebuffer(D.DRAW_FRAMEBUFFER,Z);for(let Pi=0;Pi<Kt;Pi++)Rs?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,He.__webglTexture,W,Ge+Pi):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,He.__webglTexture,W),ir?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Dn.__webglTexture,Ct,hn+Pi):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Dn.__webglTexture,Ct),W!==0?D.blitFramebuffer(ve,Ce,ve+ee,Ce+zt,de,ze,de+ee,ze+zt,D.COLOR_BUFFER_BIT,D.NEAREST):ir?D.copyTexSubImage3D(ce,Ct,de,ze,hn+Pi,ve,Ce,ee,zt):D.copyTexSubImage2D(ce,Ct,de,ze,ve,Ce,ee,zt);F.bindFramebuffer(D.READ_FRAMEBUFFER,null),F.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ir?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(ce,Ct,de,ze,hn,ee,zt,Kt,Qe,Gn,nn.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(ce,Ct,de,ze,hn,nn.width,nn.height,Kt,Qe,nn.data):D.texSubImage3D(ce,Ct,de,ze,hn,ee,zt,Kt,Qe,Gn,nn):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Ct,de,ze,ee,zt,Qe,Gn,nn.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Ct,de,ze,nn.width,nn.height,Qe,nn.data):D.texSubImage2D(D.TEXTURE_2D,Ct,de,ze,ee,zt,Qe,Gn,nn);F.pixelStorei(D.UNPACK_ROW_LENGTH,Jn),F.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Xe),F.pixelStorei(D.UNPACK_SKIP_PIXELS,nr),F.pixelStorei(D.UNPACK_SKIP_ROWS,kn),F.pixelStorei(D.UNPACK_SKIP_IMAGES,Pc),Ct===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&D.generateMipmap(ce),F.unbindTexture()},this.initRenderTarget=function(T){It.get(T).__webglFramebuffer===void 0&&Ut.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ut.setTextureCube(T,0):T.isData3DTexture?Ut.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ut.setTexture2DArray(T,0):Ut.setTexture2D(T,0),F.unbindTexture()},this.resetState=function(){tt=0,X=0,lt=null,F.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(t),e.unpackColorSpace=Be._getUnpackColorSpace()}};function O0(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ye;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==s[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<s.length;++f){let p=s[f].index;for(let d=0;d<p.count;++d)u.push(p.getX(d)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=F0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][f]);let d=F0(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function F0(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Rn:h.gpuType;if(i===-1&&(i=u),i!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ie(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let d=0;d<e;d++){let x=h.getComponent(f,d);o.setComponent(f+u,d,x)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}var VS=new Float64Array(1),ib=new Int32Array(VS.buffer);var pf=11,me=()=>(pf=pf*16807%2147483647,pf/2147483647),mf=s=>{pf=s},le=Math.PI,je=le*2,ht=Math.sin,ne=Math.cos,he=Math.hypot,Fe=(s,t,e)=>s<t?t:s>e?e:s,Ue=(s,t,e)=>s+(t-s)*e,Ei=(s,t,e)=>(e=Fe((e-s)/(t-s),0,1),e*e*(3-2*e)),lo=(s,t)=>{let e=(c,h)=>{let u=ht(c*127.1+h*311.7)*43758.5453;return u-Math.floor(u)},n=Math.floor(s),i=Math.floor(t),r=s-n,a=t-i,o=r*r*(3-2*r),l=a*a*(3-2*a);return Ue(Ue(e(n,i),e(n+1,i),o),Ue(e(n,i+1),e(n+1,i+1),o),l)},se=(s,t=1)=>new Cr(s,t),pe=(s,t,e,n=10)=>new Ws(s,t,e,n,1),sn=(s,t,e=10)=>new Xs(s,t,e,1),On=(s,t,e=18,n=6,i=je)=>new Ir(s,t,n,e,i),rs=(s,t)=>new Ar(s,t,3,9);function rt(s,t,e,n=.08,i=1){let r=s/2,a=t/2,o=e/2,l=[],c=(d,x,m)=>[d,x,m];n=Math.min(n,r*.7,a*.7,o*.7);let h=(d,x,m,g)=>{let v=x>0?i:1,M=d*r*v,y=x*a,A=m*o*v;return g==="x"?c(M,y-x*n,A-m*n):g==="y"?c(M-d*n,y,A-m*n):c(M-d*n,y-x*n,A)},u=d=>{let x=[0,0,0];d.forEach(g=>g.forEach((v,M)=>x[M]+=v/d.length)),new C().subVectors(new C(...d[1]),new C(...d[0])).cross(new C().subVectors(new C(...d[2]),new C(...d[0]))).dot(new C(...x))<0&&(d=d.slice().reverse());for(let g=1;g<d.length-1;g++)l.push(...d[0],...d[g],...d[g+1])},f=[-1,1];for(let d of f){u([h(d,-1,-1,"x"),h(d,1,-1,"x"),h(d,1,1,"x"),h(d,-1,1,"x")]),u([h(-1,d,-1,"y"),h(1,d,-1,"y"),h(1,d,1,"y"),h(-1,d,1,"y")]),u([h(-1,-1,d,"z"),h(1,-1,d,"z"),h(1,1,d,"z"),h(-1,1,d,"z")]);for(let x of f){u([h(d,x,-1,"x"),h(d,x,1,"x"),h(d,x,1,"y"),h(d,x,-1,"y")]),u([h(d,-1,x,"x"),h(d,1,x,"x"),h(d,1,x,"z"),h(d,-1,x,"z")]),u([h(-1,d,x,"y"),h(1,d,x,"y"),h(1,d,x,"z"),h(-1,d,x,"z")]);for(let m of f)u([h(d,x,m,"x"),h(d,x,m,"y"),h(d,x,m,"z")])}}let p=new ye;return p.setAttribute("position",new Wt(l,3)),p.computeVertexNormals(),p}function ke(s,t,e=1,n=0){let i=s.attributes.position;for(let r=0;r<i.count;r++){let a=i.getX(r),o=i.getY(r),l=i.getZ(r),c=(ht(a*3.1*e+n)*ht(o*2.7*e+n*2)*ne(l*2.9*e-n)+.5*ht(a*6.3*e-n)*ne(l*5.7*e+n))*t,h=he(a,o,l)||1;i.setXYZ(r,a+a/h*c,o+o/h*c,l+l/h*c)}return s.computeVertexNormals(),s}function xi(s,t,e=.04){let n=new Si;s.forEach((r,a)=>a?n.lineTo(r[0],r[1]):n.moveTo(r[0],r[1]));let i=new Ms(n,{depth:t,bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelSegments:1,curveSegments:6});return i.translate(0,0,-t/2),i}function li(s,t,e=24,n=7){return new Ss(new ys(s.map(i=>new C(...i))),e,t,n,!1)}var Tc=new Te,HS=new gn,z0=new jn,cn=class{constructor(t=0,e=0,n=0,i=0){this.d=[],this.o=new Te().compose(new C(t,e,n),new gn().setFromEuler(new jn(0,i,0)),new C(1,1,1))}z(t,e,n=0,i=0,r=0,a={}){t=t.index?t.toNonIndexed():t.clone(),t.deleteAttribute("uv");let o=a.s||1;z0.set(a.rx||0,a.ry||0,a.rz||0);let l=t.attributes.position,c=t.attributes.normal,h={},u=l.count,f=_=>Math.round(l.getX(_)*500)+","+Math.round(l.getY(_)*500)+","+Math.round(l.getZ(_)*500);for(let _=0;_<u;_++){let w=f(_),I=h[w]||(h[w]={v:[0,0,0],z:{}}),E=[c.getX(_),c.getY(_),c.getZ(_)],U=E.map(B=>Math.round(B*20)).join();I.z[U]||(I.z[U]=1,I.v[0]+=E[0],I.v[1]+=E[1],I.v[2]+=E[2])}let p=new Float32Array(u*3),d=new Float32Array(u*3),x=new Float32Array(u*3),m=new Mt(e),g=a.onder?new Mt(a.onder):null,v=new Mt;t.computeBoundingBox();let M=t.boundingBox.min.y,y=t.boundingBox.max.y-M||1;for(let _=0;_<u;_++){let w=h[f(_)].v,I=he(w[0],w[1],w[2])||1;a.zacht&&c.setXYZ(_,w[0]/I,w[1]/I,w[2]/I),p[_*3]=w[0]/I,p[_*3+1]=w[1]/I,p[_*3+2]=w[2]/I,d[_*3]=a.gloei||0,d[_*3+1]=(a.wieg||0)*(a.wiegTop?(l.getY(_)-M)/y:1),d[_*3+2]=a.lijn==null?1:a.lijn}for(let _=0;_<u;_+=3){let w=(me()-.5)*(a.v||0);for(let I=0;I<3;I++)v.copy(m),g&&v.lerp(g,1-Fe((l.getY(_+I)-M)/y,0,1)),v.offsetHSL(0,0,w),v.toArray(x,(_+I)*3)}t.setAttribute("color",new Ie(x,3)),t.setAttribute("ex",new Ie(d,3)),t.setAttribute("sn",new Ie(p,3)),Tc.compose(new C(n,i,r),HS.setFromEuler(z0),Array.isArray(o)?new C(...o):new C(o,o,o)),a.na&&Tc.premultiply(a.na),Tc.premultiply(this.o),t.applyMatrix4(Tc);let A=new Re().getNormalMatrix(Tc),b=new C;for(let _=0;_<u;_++)b.set(p[_*3],p[_*3+1],p[_*3+2]).applyMatrix3(A).normalize(),p[_*3]=b.x,p[_*3+1]=b.y,p[_*3+2]=b.z;return this.d.push(t),this}klaar(){if(!this.d.length)return null;let t=O0(this.d);return this.d=[],t.computeBoundingSphere(),t}};var tn={tijd:{value:0},held:{value:new C},zonk:{value:new Mt("#fff0cf")},rand:{value:new Mt("#ffe9b0")},inkt:{value:new Mt("#241536")},lijn:{value:.0032},mist:{value:new Mt("#9fd6ef")},mistv:{value:new dt(34,95)},nacht:{value:0},zicht:{value:new C(0,0,-8)}},B0=`float gz = dot(gp, normalize(uZi)), gl = length(uZi); if (gz < gl - 1.1) { float gd = length(gp - normalize(uZi) * gz), gr = mix(.55, 1.9, clamp(gz / gl, 0., 1.)); float gk = smoothstep(gr * 1.25, gr * .7, gd) * 1.02; if (gk > fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715))))) discard; }
`,G0=`float wg = ex.y * (sin(uT * 1.7 + position.x * .6 + position.z * .5) * .09 + sin(uT * 3.1 + position.z * 1.3) * .035); transformed.x += wg; transformed.z += wg * .6;
`,Xr=null;function WS(){if(Xr)return Xr;let s=new Uint8Array([96,96,96,255,176,176,176,255,255,255,255,255,255,255,255,255]);return Xr=new En(s,4,1,Cn),Xr.minFilter=Xr.magFilter=$e,Xr.needsUpdate=!0,Xr}function qr(s={}){let t=new Pr({vertexColors:!s.kaart,gradientMap:WS(),transparent:!!s.door,opacity:s.door||1,map:s.kaart||null,side:s.beide?Fn:ki});return t.onBeforeCompile=e=>{e.uniforms.uT=tn.tijd,e.uniforms.uRand=tn.rand,e.uniforms.uMist=tn.mist,e.uniforms.uMv=tn.mistv,e.uniforms.uZi=tn.zicht;let n=!s.grond&&!s.stil;e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 ex; uniform float uT; varying vec3 vEx; varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vEx = ex;
`+(s.stil?"":G0)).replace("#include <project_vertex>",`#include <project_vertex>
vWp = (modelMatrix * vec4(transformed, 1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uT; uniform vec3 uRand, uMist; uniform vec2 uMv; varying vec3 vEx; varying vec3 vWp; uniform vec3 uZi;`+(s.kop||"")),n&&(e.fragmentShader=e.fragmentShader.replace("#include <clipping_planes_fragment>","vec3 gp = -vViewPosition; "+B0+"#include <clipping_planes_fragment>")),s.grond&&(e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+s.grond)),e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
      float rd = pow(1. - clamp(dot(normalize(vViewPosition), normal), 0., 1.), 3.2); rd *= smoothstep(-.1, .7, normal.y + normal.x * -.4);
      outgoingLight += (uRand * .35 + diffuseColor.rgb * .8) * step(.36, rd) * ${s.grond?"0.":".34"};
      float fl = .82 + .18 * sin(uT * 7. + vWp.x * 3.) * sin(uT * 11.3 + vWp.z);
      outgoingLight = mix(outgoingLight, diffuseColor.rgb * (1.15 + .25 * fl), vEx.x);
      #include <opaque_fragment>
      float md = smoothstep(uMv.x, uMv.y, length(vViewPosition)); gl_FragColor.rgb = mix(gl_FragColor.rgb, uMist, md * md * .92 * (1. - vEx.x * .5));`);for(let i in s.un||{})e.uniforms[i]=s.un[i]},t.customProgramCacheKey=()=>"v"+(s.grond?1:0)+(s.stil?1:0)+(s.door?1:0)+(s.sleutel||""),t}function Ac(s={}){return new xn({side:Mn,uniforms:{uT:tn.tijd,uK:tn.inkt,uL:s.lijn?{value:s.lijn}:tn.lijn,uMist:tn.mist,uMv:tn.mistv,uZi:tn.zicht},vertexShader:`attribute vec3 ex, sn; uniform float uT, uL; varying float vD; varying vec3 vG; void main() { vec3 transformed = position; ${s.stil?"":G0} vec4 mv = modelViewMatrix * vec4(transformed, 1.); vec3 n = normalize(normalMatrix * sn); float d = -mv.z; vD = length(mv.xyz); vG = mv.xyz; mv.xyz += n * clamp(d * uL, .012, .075) * ex.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform vec3 uK, uMist; uniform vec2 uMv; uniform vec3 uZi; varying float vD; varying vec3 vG; void main() { ${s.stil?"":"vec3 gp = vG; "+B0.replace("gr * 1.25, gr * .7","gr * 1.9, gr * 1.35")} float md = smoothstep(uMv.x, uMv.y, vD); gl_FragColor = vec4(mix(uK, uMist, md * md * .95), 1.);
#include <colorspace_fragment>
 }`})}var Yn=140,ni=200,Gt={fort:[0,-5],plein:[0,7],slang:[-23,-2],woordslang:[-31,-9],meer:[26,4],zwemmen:[16.5,6.5],toren:[22,-22],klimbos:[18,-20],klimboom:[11.5,-15.5],wingsuit:[30,-30],tover:[-1,-33],labyrint:[-19,-23],memory:[-10.5,-14.5],bultenbaan:[-15,15],baan:[-27,19],trampoline:[-5,27],dorp:[5,31],speelplek:[17,33],draak:[28,22],legowoord:[7,3.5],verfletters:[-8,4.5],brievenbus:[3.4,11.5],omdebeurt:[-4.2,12.6],gekkezinnen:[12.5,15.5],voorleesboek:[-11,24]},Ln=Gt,XS=[[[0,40],[1,33],[0,24],[0,14],[0,7],[0,1.5]],[[0,7],[-7,6.6],[-14,2],Ln.slang],[Ln.slang,[-28,-5],Ln.woordslang],[[0,8],[8,7.6],[14.5,6.6]],[[0,7],[-6.6,-1],[-9,-9],Ln.memory,[-14,-19],[-19,-19.6]],[Ln.memory,[-7,-20],[-3,-24],[-1,-30]],[[0,7],[6.8,0],[9.6,-9],Ln.klimboom,[16,-17]],[[16,-17],[24,-24],Ln.wingsuit],[[0,14],[-8,14.6],Ln.bultenbaan,[-21,17],Ln.baan],[[0,14],[6,15.4],Ln.gekkezinnen,[20,18],[25,20.5]],[[0,27],[-5,27]],[[1,32],[9,32.6],[17,33]],[[-5,27],Ln.voorleesboek],[[0,11.5],Ln.brievenbus],[[0,12],Ln.omdebeurt],[[6.8,1],Ln.legowoord],[[-6.6,5],Ln.verfletters]],k0=[];XS.forEach(s=>{for(let t=0;t<s.length-1;t++)k0.push([s[t][0],s[t][1],s[t+1][0],s[t+1][1]])});function Yr(s,t){let e=99;for(let i of k0){let r=i[2]-i[0],a=i[3]-i[1],o=Fe(((s-i[0])*r+(t-i[1])*a)/(r*r+a*a||1),0,1);e=Math.min(e,he(s-i[0]-o*r,t-i[1]-o*a))}let n=[[0,7,3.4],[Ln.slang[0],Ln.slang[1],5.2],[0,31,4.6],[Ln.tover[0],Ln.tover[1],8.4]];for(let i of n)e=Math.min(e,Math.max(0,he(s-i[0],t-i[1])-i[2]));return e}var Es=(s,t)=>he((s-27)/1.15,(t-3.5)/.82)-9.4+1.3*ht(s*.5)*ne(t*.6),V0=(s,t)=>{let e=Math.atan2(t,s);return 47+3.2*ht(e*3+1)+2*ht(e*7)-he(s,t)},qS=[[-1,-35,11,4.2],[-27,-11,11,2.2],[30,-31,9.5,8.5],[20,-22,9,2.6],[-27,20,9.5,2.6],[29,23,8,3.4],[-19,-25,9,1.2],[5,31,11,.9]];function YS(s,t){let e=Yr(s,t),n=.5*(lo(s*.09+9,t*.09)-.4);for(let l of qS){let c=he(s-l[0],t-l[1])+1.6*(lo(s*.22+l[2],t*.22)-.5),h=Ue(8.5,1.3,Ei(1.6,3.4,e));n+=l[3]*(1-Ei(l[2]-h,l[2]+h*.35,c))}let i=V0(s,t),r=Ei(-4,-34,t+.35*Math.abs(s)),a=Ei(7,-3,i);n+=a*r*(9+9*lo(s*.13,t*.13))*Ei(1,4,e);let o=Es(s,t);return n=Ue(n,Math.min(n,-1.7),Ei(1.1,-1.4,o)),o<4&&(n=Ue(n,n*.35,Ei(4,0,o))),i<0&&(n=Ue(n,-4,Ei(0,5,-i)*(1-r))),n-=Ei(1.4,.2,e)*.1,n}var Ec=new Float32Array((ni+1)*(ni+1));for(let s=0;s<=ni;s++)for(let t=0;t<=ni;t++)Ec[s*(ni+1)+t]=YS((t/ni-.5)*Yn,(s/ni-.5)*Yn);function Nt(s,t){let e=Fe((s/Yn+.5)*ni,0,ni-.001),n=Fe((t/Yn+.5)*ni,0,ni-.001),i=e|0,r=n|0,a=e-i,o=n-r,l=r*(ni+1)+i;return Ue(Ue(Ec[l],Ec[l+1],a),Ue(Ec[l+ni+1],Ec[l+ni+2],a),o)}var gf={winter:{gras:"#7fb089",gras2:"#5f9a7c",blad:["#3f8f6b","#2f7a63","#57a37a"],sneeuw:1,mist:"#bfe0f2",lucht:["#3f86d6","#cfeaf8"]},lente:{gras:"#79c142",gras2:"#56a33a",blad:["#62b83c","#f08ab0","#4a9f3c"],sneeuw:0,mist:"#a8dff0",lucht:["#2f86e0","#bfeaf6"]},zomer:{gras:"#6fb536",gras2:"#4b9434",blad:["#4fa436","#3b8a35","#6ab83c"],sneeuw:0,mist:"#9fd6ef",lucht:["#1f78dc","#a8e2f5"]},herfst:{gras:"#a9a63a",gras2:"#8a8a34",blad:["#e0802a","#c9502a","#e8b03a"],sneeuw:0,mist:"#f0d9b0",lucht:["#4f88c8","#f6dcae"]}};function H0(s,t){let e=gf[t.seizoen],n=t.oud?192:320,i=new Uint8Array(n*n*4);for(let m=0;m<n;m++)for(let g=0;g<n;g++){let v=((g+.5)/n-.5)*Yn,M=((m+.5)/n-.5)*Yn,y=(m*n+g)*4;i[y]=Fe(Yr(v,M)/3,0,1)*255,i[y+1]=Fe((Es(v,M)+3)/6,0,1)*255,i[y+2]=Fe((V0(v,M)+3)/6,0,1)*255,i[y+3]=255}let r=new En(i,n,n,Cn);r.minFilter=r.magFilter=qe,r.needsUpdate=!0;let a={uK:{value:r},uG:{value:new Mt(e.gras)},uG2:{value:new Mt(e.gras2)},uS:{value:e.sneeuw}},o=`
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
  g = mix(g, vec3(.05, .3, .42), smoothstep(-.2, -1.5, vWp.y)); diffuseColor.rgb = g;`,c=qr({grond:l,kop:o,un:a,stil:1}),h=(t.oud,5),u=t.oud?80:ni,f=u/h,p=Yn/u;for(let m=0;m<h;m++)for(let g=0;g<h;g++){let v=[],M=[],y=[],A=[],b=f+1;for(let I=0;I<=f;I++)for(let E=0;E<=f;E++){let U=(g*f+E)*p-Yn/2,B=(m*f+I)*p-Yn/2,z=.35,H=Nt(U+z,B)-Nt(U-z,B),Z=Nt(U,B+z)-Nt(U,B-z),tt=he(H,2*z,Z);v.push(U,Nt(U,B),B),y.push(-H/tt,2*z/tt,-Z/tt),M.push(0,0,1-2*z/tt)}for(let I=0;I<f;I++)for(let E=0;E<f;E++){let U=I*b+E;A.push(U,U+b,U+1,U+1,U+b,U+b+1)}if(!v.some((I,E)=>E%3===1&&I>-3.9))continue;let _=new ye;_.setAttribute("position",new Wt(v,3)),_.setAttribute("normal",new Wt(y,3)),_.setAttribute("ex",new Wt(M,3)),_.setAttribute("color",new Wt(v.map(()=>1),3)),_.setIndex(A);let w=new Le(_,c);w.receiveShadow=!0,w.updateMatrix(),w.matrixAutoUpdate=!1,s.add(w)}let d=new xn({transparent:!0,uniforms:{uT:t.U.tijd,uK:a.uK,uMist:t.U.mist,uMv:t.U.mistv},vertexShader:"varying vec3 vP; varying float vD; void main() { vP = (modelMatrix * vec4(position, 1.)).xyz; vec4 mv = modelViewMatrix * vec4(position, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`varying vec3 vP; varying float vD; uniform float uT; uniform sampler2D uK; uniform vec3 uMist; uniform vec2 uMv; ${o.split(`
`).slice(2).join(`
`)}
    void main() { vec2 w = vP.xz; vec2 q = w / ${Yn}. + .5; float bin = step(abs(q.x - .5), .5) * step(abs(q.y - .5), .5); vec4 km = mix(vec4(1., 1., 0., 1.), texture2D(uK, clamp(q, 0., 1.)), bin); float d = -min(km.g, km.b) * 6. + 3.; float n = rs(w * .9 + vec2(uT * .25, uT * .1)), n2 = rs(w * 2.1 - vec2(uT * .3, -uT * .2));
      vec3 c = mix(vec3(.02, .42, .68), vec3(.05, .56, .8), step(.5, n)); c = mix(c, vec3(.16, .72, .86), step(d + n * .9, 1.5)); c = mix(c, vec3(.62, .93, 1.), step(.79, n * .6 + n2 * .45));
      float g = d + sin(uT * 1.3 + w.x * .4 + w.y * .3) * .22 + (n2 - .5) * .7; c = mix(c, vec3(1.), step(g, .55)); float g2 = d - .95 + sin(uT * 1.3 + 1.5 + w.x * .3) * .22 + (n2 - .5) * .6; c = mix(c, vec3(.9, .98, 1.), step(abs(g2), .1));
      float md = smoothstep(uMv.x, uMv.y * 1.3, vD); gl_FragColor = vec4(mix(c, uMist, md * .9), mix(.9, 1., step(g, .55)));
#include <colorspace_fragment>
 }`}),x=new Le(new Un(420,420),d);return x.rotation.x=-Math.PI/2,x.position.y=-.42,x.renderOrder=2,s.add(x),{S:e,un:a}}function W0(s,t,e,n){let i=new xn({side:Mn,depthWrite:!1,uniforms:{a:{value:new Mt(t.lucht[0])},b:{value:new Mt(t.lucht[1])},uT:e.tijd,uMist:e.mist,uN:e.nacht},vertexShader:"varying vec3 vP; void main() { vP = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }",fragmentShader:`varying vec3 vP; uniform vec3 a, b, uMist; uniform float uT, uN; float hs(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); } float rs(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hs(i), hs(i + vec2(1., 0.)), f.x), mix(hs(i + vec2(0., 1.)), hs(i + vec2(1., 1.)), f.x), f.y); }
    void main() { vec3 d = normalize(vP); float h = d.y; vec3 c = mix(uMist, b, smoothstep(-.02, .1, h)); c = mix(c, a, smoothstep(.06, .55, h)); vec3 z = normalize(vec3(-.45, .42, -.62)); float s = dot(d, z); c += vec3(1., .8, .45) * pow(max(s, 0.), 24.) * .5; c = mix(c, vec3(1., .97, .82), smoothstep(.9965, .997, s));
      vec2 q = d.xz / (h + .22) * 1.7 + uT * .006; float n = rs(q * 1.3) * .6 + rs(q * 3.1) * .28 + rs(q * 7.) * .12; float w = step(.57, n) * smoothstep(.03, .09, h); float l = rs(q * 1.3 + .12) * .6 + rs(q * 3.1 + .2) * .28 + rs(q * 7.) * .12; c = mix(c, mix(vec3(.72, .83, .95), vec3(1.), step(l, n + .01)), w * .95); if (uN > .5) { vec3 nk = mix(uMist, mix(vec3(.16, .15, .46), vec3(.05, .05, .22), smoothstep(.1, .7, h)), smoothstep(-.02, .14, h)); nk = mix(nk, nk + vec3(.1, .1, .2), w * .8); vec2 sg = d.xz / (h + .5) * 46.; vec2 si = floor(sg); float sr = hs(si); float sd = length(fract(sg) - .5 + (vec2(hs(si + 3.), hs(si + 7.)) - .5) * .5); nk += vec3(1., .96, .8) * step(.93, sr) * smoothstep(.16, .05, sd) * (.6 + .4 * sin(uT * 2. + sr * 90.)) * smoothstep(.06, .2, h) * (1. - w); nk = mix(nk, vec3(1., .97, .8), smoothstep(.995, .9958, s)); nk += vec3(.4, .4, .7) * pow(max(s, 0.), 60.) * .6; c = nk; } gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
 }`}),r=new Le(new Ys(180,32,20),i);return r.renderOrder=-5,r.frustumCulled=!1,s.add(r),r}var Zn="#8a5228",Sn="#b5733a",Oe="#5a3118",Ci="#8f889c",as="#b3abbb",ii="#625a72",bn="#ffc233",ci="#d92a2a",Ri="#2660d8";var Rc="#3d9a3a",X0=(s,t,e,n,i,r,a,o={})=>{let l=Math.max(1,Math.round(r/.42)),c=Math.max(1,Math.round(i/.7)),h=ne(o.ry||0),u=ht(o.ry||0);for(let f=0;f<l;f++){let p=-i/2,d=f%2?.5:0;for(let x=0;x<c+(d?1:0);x++){let m=x===0&&d||x===c&&d?i/c/2:i/c,g=p+m/2;p+=m,!(o.stuk&&f>l*.45&&me()<o.stuk*f/l)&&s.z(rt(m*.96,r/l*.95,a*(.9+me()*.16),.045),[Ci,as,ii,Ci][me()*4|0],t+g*h,e+(f+.5)*r/l,n-g*u,{ry:(o.ry||0)+(me()-.5)*.04,v:.03})}}},co=(s,t,e,n,i,r,a={})=>{s.z(pe(.05,.07,i,6),Oe,t,e+i/2,n),s.z(se(.1,1),bn,t,e+i+.05,n);let o=a.b||.8,l=a.l||1.2;s.z(xi([[0,0],[o,0],[o,-l],[o/2,-l*.74],[0,-l]],.03,.01),r,t+.06,e+i-.1,n,{wieg:.9,ry:a.ry||0}),s.z(xi([[o*.5,-l*.16],[o*.74,-l*.36],[o*.5,-l*.56],[o*.26,-l*.36]],.05,.01),bn,t+.06,e+i-.1,n,{wieg:.9,lijn:.4,ry:a.ry||0})},Zr=(s,t,e,n,i,r=1.5)=>{s.z(pe(.055,.08,r,6),Oe,e,n+r/2,i),s.z(rt(.26,.24,.26,.05,1.3),ii,e,n+r,i),t.push([e,n+r+.32,i])},xf=(s,t,e,n,i,r,a={})=>{s.z(xi([[-.5,.55],[0,.68],[.5,.55],[.46,-.1],[0,-.66],[-.46,-.1]],.12,.05),bn,t,e,n,Object.assign({s:i},a)),s.z(xi([[-.38,.44],[0,.55],[.38,.44],[.35,-.06],[0,-.5],[-.35,-.06]],.2,.02),r,t,e,n,Object.assign({s:i,lijn:.5},a))},q0=(s,t,e,n,i,r,a,o=8)=>{s.z(sn(i,r,o),a,t,e+r/2,n,{v:.05,ry:.2}),s.z(pe(i*1.04,i*1.1,.16,o),Oe,t,e,n,{ry:.2}),s.z(se(.14,1),bn,t,e+r,n),s.z(sn(.05,.5,5),bn,t,e+r+.3,n)},Cc=(s,t,e,n,i,r=1)=>{s.z(rt(.52*r,.7*r,.12,.04),Oe,t,e,n,{ry:i}),s.z(rt(.36*r,.52*r,.17,.03),"#ffd76a",t,e,n,{ry:i,gloei:1,lijn:0}),s.z(rt(.05*r,.54*r,.2,.01),Oe,t,e,n,{ry:i,lijn:0})},Ep=(s,t,e,n,i,r,a=4)=>{for(let o=0;o<a;o++){let l=o*2.3,c=(.9-o*.14)*i;s.z(pe(.02*i,.2*i,c,5),r,t+ne(l)*.2*i*(o?1:0),e+c*.42,n+ht(l)*.2*i*(o?1:0),{rz:-ne(l)*.4*(o?1:0),rx:ht(l)*.4*(o?1:0),gloei:.55})}},Y0=(s,t,e,n,i,r)=>s.z(ke(se(.6,1),.09,1.3,t),r||Ci,t,e,n,{s:Array.isArray(i)?i:[i,i*.8,i],v:.05,ry:t*3,onder:ii}),Rp={fort(s,t,e){let[n,i]=Gt.fort,r=Nt(n,i)-.2,a=e.S.blad;s.z(ke(pe(1.7,2.9,9,14),.16,.8),Zn,n,r+4.4,i,{onder:Oe,v:.03});for(let o=0;o<8;o++){let l=o/8*je+.2;Math.abs(l-1.57)<.4||s.z(li([[ne(l)*1.5,2.6,ht(l)*1.5],[ne(l)*2.9,1,ht(l)*2.9],[ne(l)*4.6,.05,ht(l)*4.6],[ne(l)*5.4,-.7,ht(l)*5.4]],.46-o%2*.1,9,7),Zn,n,r,i,{onder:Oe})}[[-2.2,7.6,.4,-5.2,10.4,.8],[2.3,7.8,.2,5.3,10.8,.4],[0,8.4,-1,-.6,12.6,-2.6]].forEach(o=>s.z(li([[o[0]*.3,o[1]-1,o[2]],[o[0],o[1],o[2]],[o[3],o[4],o[5]]],.5,8,7),Zn,n,r,i)),[[0,13.6,-1.6,4.1],[-4.6,11.7,0,3.2],[4.9,12,-.4,3.3],[-2.6,15.7,-1.8,2.9],[2.9,15.9,-2,2.8],[0,11.6,-4.6,3.4],[-6.6,10.5,-2,2.2],[7,10.8,-2,2.2],[0,17.4,-2.2,2.2]].forEach((o,l)=>{s.z(ke(se(o[3],3),.22,.9,l),a[1],n+o[0],r+o[1],i+o[2],{onder:"#1f5a30",wieg:.5,wiegTop:1,zacht:1});for(let c=0;c<4;c++){let h=c*1.9+l,u=o[3]*.62;s.z(ke(se(o[3]*.42,2),.1,1.4,c),a[c%2?0:2],n+o[0]+ne(h)*u,r+o[1]+o[3]*.5,i+o[2]+ht(h)*u,{wieg:.5,lijn:.75,zacht:1})}}),s.z(pe(4.3,3.9,.42,12),Sn,n,r+5,i,{v:.03}),s.z(pe(4.4,4.4,.14,12),Oe,n,r+4.78,i);for(let o=0;o<9;o++)s.z(rt(.16,1.9,.16,.03),Oe,n+ne(o*.698)*3.1,r+4,i+ht(o*.698)*3.1,{rz:ne(o*.698)*.55,rx:-ht(o*.698)*.55});for(let o=0;o<26;o++){let l=o/26*je;Math.abs(l-1.57)<.22||(s.z(pe(.13,.15,1.15,6),o%2?Zn:Sn,n+ne(l)*4.05,r+5.7,i+ht(l)*4.05),s.z(sn(.15,.3,6),o%2?Zn:Sn,n+ne(l)*4.05,r+6.42,i+ht(l)*4.05,{lijn:.6}))}s.z(rt(3.1,2.1,2.7,.1),"#c98a4a",n,r+6.25,i+.5,{v:.03});for(let o=-1;o<2;o+=2)for(let l=-1;l<2;l+=2)s.z(rt(.3,2.3,.3,.05),Oe,n+o*1.5,r+6.3,i+.5+l*1.3);s.z(rt(3.3,.2,2.9,.05),Oe,n,r+6.9,i+.5),s.z(rt(1.02,1.5,.16,.06),Oe,n,r+5.96,i+1.88),s.z(rt(.74,1.3,.3,.05),Ri,n,r+5.88,i+1.9),s.z(se(.07,1),bn,n+.25,r+5.9,i+2.02),Cc(s,n-1.02,r+6.2,i+1.87,0),Cc(s,n+1.02,r+6.2,i+1.87,0),s.z(xi([[-2.2,0],[0,1.9],[2.2,0]],3.5,.05),ci,n,r+7.35,i+.5,{v:.05}),s.z(rt(.3,.3,3.7,.06),bn,n,r+9.2,i+.5),xf(s,n,r+8.05,i+2.38,1,Ri),[[-5.1,2.1,7.4,Ri],[5.2,1.5,8.8,ci]].forEach((o,l)=>{let c=n+o[0],h=i+o[1],u=Nt(c,h)-.3;s.z(pe(1.12,1.5,o[2]*.62,10),Ci,c,u+o[2]*.31,h,{v:.05,onder:ii});for(let f=0;f<14;f++){let p=me()*je,d=.5+me()*o[2]*.5;s.z(rt(.5,.3,.2,.05),f%2?as:ii,c+ne(p)*(1.48-d*.075),u+d,h+ht(p)*(1.48-d*.075),{ry:-p+le/2,lijn:.6})}s.z(pe(1.5,1.2,.5,10),Sn,c,u+o[2]*.64,h),s.z(pe(1.28,1.28,1.5,10),"#c98a4a",c,u+o[2]*.74,h,{v:.04}),Cc(s,c,u+o[2]*.76,h+1.27,0,.9),Cc(s,c+(l?-1.27:1.27),u+o[2]*.76,h,le/2,.9),q0(s,c,u+o[2]*.85,h,1.95,2.7,o[3]),s.z(rt(.85,1.35,.2,.05),Oe,c,u+.95,h+1.42,{rx:-.06}),co(s,c+(l?.2:-.2),u+o[2]*.85+2.6,h,1.5,l?bn:ci,{b:.9,l:.6})});for(let o=0;o<12;o++)s.z(rt(1.5,.17,.46,.04),Sn,n,r+.55+o*.4,i+7.2-o*.29,{v:.05});[-.82,.82].forEach(o=>{s.z(li([[n+o,r+.4,i+7.4],[n+o,r+5.05,i+3.95]],.1,2,6),Oe);for(let l=0;l<5;l++)s.z(pe(.06,.07,1,6),Oe,n+o,r+1.2+l*1,i+7-l*.72);s.z(li([[n+o,r+1.6,i+7.05],[n+o,r+5.9,i+3.9]],.05,4,5),"#e8c98a",0,0,0,{lijn:.5})}),[[-2.7,7.3],[2.7,7.3]].forEach(o=>Zr(s,t,n+o[0],Nt(n+o[0],i+o[1]),i+o[1],1.9)),[[-3.4,2.6],[3.4,2.6]].forEach(o=>t.push([n+o[0],r+7,i+o[1]])),co(s,n-2.2,r+9,i+.2,2.6,Ri,{b:1.3,l:.9}),[[-2.1,9.1],[-3.3,8.2]].forEach(o=>{s.z(rt(.62,.62,.62,.06),Sn,n+o[0]-1.2,Nt(n+o[0]-1.2,i+o[1])+.3,i+o[1],{ry:o[0]})})},slang(s,t){let[e,n]=Gt.slang,i=Nt(e,n);s.z(pe(5.2,5.4,.3,24),as,e,i-.02,n,{v:.03}),s.z(pe(4.5,4.5,.34,24),"#c9b98a",e,i,n,{v:.02,lijn:0}),s.z(On(3.1,.1,30,5),"#7a9a5a",e,i+.17,n,{rx:le/2,lijn:0});for(let u=0;u<16;u++){let f=u/16*je;s.z(rt(.66,.1,.34,.03),u%2?"#4f8f6a":"#e0a040",e+ne(f)*3.85,i+.18,n+ht(f)*3.85,{ry:-f,lijn:.4})}let r="#5f9f78",a="#3d7560",o=e-4.4,l=n-4.2,c=new cn(o,i,l,.78);c.d=s.d;let h=(...u)=>c.z(...u);h(ke(se(2.2,2),.12,.7),r,0,3.1,0,{s:[1.12,.82,1.15],onder:a,v:.05}),h(rt(3.1,1,2.9,.3,.8),r,0,2.75,1.7,{v:.05}),h(rt(2.9,.62,2.7,.2),r,0,.42,1.7,{v:.05,onder:a}),h(rt(2.5,1.7,1.2,.2),"#3a1626",0,1.5,.7,{lijn:0}),h(rt(1.7,.16,2.5,.06),"#d8344a",0,.82,1.9,{lijn:.5}),[-1,1].forEach(u=>{h(rt(.35,.12,.9,.05),"#d8344a",u*.3,.84,3.4,{ry:u*.3,lijn:.6}),h(sn(.24,.95,6),"#fff6de",u*1.05,1.95,2.85,{rx:le+.1}),h(sn(.16,.5,6),"#fff6de",u*.95,.95,2.8),h(se(.42,2),"#ffcf3a",u*1.5,3.5,1.5,{gloei:1}),h(rt(.13,.62,.2,.04),"#1a0f22",u*1.58,3.5,1.86,{ry:u*.5,lijn:0}),h(rt(1,.3,.7,.1),a,u*1.42,4,1.45,{rz:-u*.35,rx:.15}),h(se(.12,1),"#1a3a30",u*.45,3.1,3.16,{lijn:0})});for(let u=0;u<7;u++)h(sn(.3,.8,5),"#e0a040",0,4.9-u*.16,.5-u*.5,{rx:-.5});[[-2.9,.9,-1.4,1.35],[-4.6,.6,.3,1.15],[-4.9,.3,2.6,.95],[3.4,.8,-1.2,1.2],[5.2,.4,.2,.95]].forEach(u=>h(ke(se(u[3],2),.08),r,u[0],u[1],u[2],{onder:a,v:.05})),[[4.3,2.8,2.4],[2.4,4.5,1.2],[-2.2,4.6,2.6],[4.9,-1.6,2.9]].forEach((u,f)=>{let p=e+u[0],d=n+u[1],x=Nt(p,d);s.z(pe(.52,.6,.3,8),ii,p,x+.15,d),s.z(pe(.38,.42,u[2],8),as,p,x+u[2]/2+.2,d,{v:.05}),f%2===0?s.z(rt(1,.28,1,.05),Ci,p,x+u[2]+.3,d,{ry:.2*f}):s.z(pe(.38,.4,1.1,8),as,p+.9,x+.38,d+.5,{rz:le/2,ry:f}),f%2===0&&t.push([p,x+u[2]+.75,d])})},woordslang(s,t){let[e,n]=Gt.woordslang,i=Nt(e,n);s.z(pe(1.9,2.1,.4,10),Ci,e,i,n,{v:.05}),X0(s,e,i+.1,n-1.5,3.6,2.9,.6,{stuk:.3}),s.z(rt(2.3,1.7,.2,.06),Oe,e,i+1.75,n-1.12),s.z(rt(2.06,1.46,.26,.05),"#e8d6a6",e,i+1.75,n-1.12,{lijn:.4}),s.z(li([[-.8,-.2,0],[-.45,.25,0],[-.05,-.15,0],[.35,.25,0],[.7,.05,0]],.13,18,7),Rc,e,i+1.78,n-.95,{lijn:.7}),s.z(se(.2,1),Rc,e+.76,i+1.86,n-.92),s.z(se(.05,1),"#ffffff",e+.82,i+1.93,n-.76,{lijn:.4}),[-1.6,1.6].forEach(r=>Zr(s,t,e+r,i,n-.2,1.4))},zwemmen(s,t){let[e,n]=Gt.zwemmen;for(let i=0;i<12;i++)s.z(rt(.52,.16,2,.04),i%3?Sn:Zn,e+i*.58,.28,n,{v:.05,ry:(me()-.5)*.05});for(let i=0;i<4;i++)[-1,1].forEach(r=>{s.z(pe(.15,.17,3.2,7),Oe,e+.2+i*2,-.5,n+r*.95),s.z(pe(.2,.2,.12,7),ii,e+.2+i*2,1.1,n+r*.95)});s.z(rt(2.9,.11,.72,.03),Ri,e+7.6,.6,n,{rz:.07}),s.z(rt(.4,.3,.8,.05),Oe,e+6.4,.42,n),s.z(On(.5,.17,18,8),ci,e+.2,1.15,n+1.12),[0,1.57,3.14,4.71].forEach(i=>s.z(rt(.22,.36,.38,.05),"#ffffff",e+.2+ne(i)*.5,1.15+ht(i)*.5,n+1.12,{rz:i,lijn:0})),co(s,e-.6,Nt(e-.6,n-1.5),n-1.5,3,"#18b0d0"),Zr(s,t,e-.6,Nt(e-.6,n+1.7),n+1.7,1.5)},waterval(s){[[-3.2,3,0,2.6],[3.4,3.2,.4,2.8],[0,4.6,-2.4,3.6],[-4.8,1.2,1.4,1.8],[5,1.2,1.8,1.7]].forEach(n=>s.z(ke(se(n[3],2),.3,.6,n[0]),Ci,33+n[0],n[1]-.6,-9.5+n[2],{onder:ii,v:.06,s:[1,1.15,.9]})),s.z(rt(3.6,.5,1.3,.2),as,33,5.6,-9.5+.2),[[22.6,9.5],[31.5,10],[29,-2.6]].forEach((n,i)=>{s.z(pe(.7,.74,.08,12),"#3f9a48",n[0],-.36,n[1],{lijn:.6}),i<2&&s.z(se(.2,1),"#ff9ac0",n[0]+.15,-.2,n[1])}),s.z(ke(se(1.2,2),.08),as,28.5,.1,3,{onder:"#4a7a72",s:[1,1.15,.95],rz:.22,v:.04}),[-.42,.42].forEach(n=>s.z(rt(.34,.2,.2,.04),ii,28.5+n,.5+n*.2,4.05,{rz:.22,lijn:.5})),s.z(rt(.3,.6,.3,.07),Ci,28.45,.15,4.15,{rz:.22}),s.z(rt(2.2,.5,2,.08),as,28.2,1.35,3,{rz:.22})},toren(s,t){let e=[[16,-22.5,3.4,Ri],[21.5,-25,5.2,ci],[25.5,-20,4,"#7a46c8"]];e.forEach(i=>{let[r,a,o,l]=i,c=Nt(r,a);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(h=>{s.z(pe(.16,.2,o+2.4,7),Zn,r+h[0],c+(o+2.4)/2,a+h[1])}),s.z(rt(2.7,.22,2.7,.05),Sn,r,c+o,a,{v:.04}),[[0,-1.2,2.5,.08],[-1.2,0,.08,2.5],[1.2,0,.08,2.5]].forEach(h=>s.z(rt(h[2],.1,h[3],.02),Oe,r+h[0],c+o+.7,a+h[1])),q0(s,r,c+o+2.2,a,2.1,1.9,l,4);for(let h=0;h<o/.42;h++)s.z(rt(.85,.1,.12,.02),Sn,r,c+.35+h*.42,a+1.12);s.z(rt(.1,o,.1,.02),Oe,r-.42,c+o/2,a+1.12),s.z(rt(.1,o,.1,.02),Oe,r+.42,c+o/2,a+1.12)});let n=(i,r)=>{let a=Nt(i[0],i[1])+i[2],o=Nt(r[0],r[1])+r[2],l=-Math.atan2(r[1]-i[1],r[0]-i[0]);for(let c=3;c<13;c++){let h=c/15;s.z(rt(.3,.1,1,.02),Sn,i[0]+(r[0]-i[0])*h,a+(o-a)*h-.7*ht(h*le),i[1]+(r[1]-i[1])*h,{ry:l,v:.05})}[-.5,.5].forEach(c=>{let h=ht(l)*c,u=ne(l)*c;s.z(li([[i[0]+h,a+.8,i[1]+u],[(i[0]+r[0])/2+h,(a+o)/2+.1,(i[1]+r[1])/2+u],[r[0]+h,o+.8,r[1]+u]],.045,12,5),"#e8c98a",0,0,0,{lijn:.5})})};n(e[0],e[1]),n(e[1],e[2]),s.z(li([[17.1,Nt(16,-22.5)+3.4,-21.5],[18.4,4.4,-19.6],[17.8,2.9,-18],[16.2,1.9,-17.2]],.42,18,8),"#ffb52e"),Zr(s,t,14.6,Nt(14.6,-18.6),-18.6,1.7),Zr(s,t,19.6,Nt(19.6,-17.6),-17.6,1.7)},klimboom(s){let[t,e]=Gt.klimboom,n=Nt(t,e-2.2),i=e-2.2;s.z(ke(pe(.55,.9,5.4,9),.08),Zn,t,n+2.6,i,{onder:Oe}),[[-1,1.5],[1,2.8],[-1,4.1]].forEach((r,a)=>{s.z(li([[0,r[1]-.2,.2],[r[0]*1.3,r[1],.5],[r[0]*2.1,r[1]+.1,.6]],.17,6,6),Zn,t,n,i),s.z(rt(.66,.66,.5,.09),["#e8483a","#2f7be8","#f4b62c"][a],t+r[0]*1.75,n+r[1]+.52,i+.62,{ry:r[0]*.2}),s.z(rt(.46,.46,.56,.05),"#fffaf0",t+r[0]*1.75,n+r[1]+.52,i+.62,{ry:r[0]*.2,lijn:0})}),[[0,6.4,0,1.9],[-1.4,5.5,.2,1.2],[1.5,5.7,0,1.3]].forEach((r,a)=>s.z(ke(se(r[3],2),.13,1,a),["#3b8a35","#4fa436","#6ab83c"][a],t+r[0],n+r[1],i+r[2],{onder:"#1f5a30",wieg:.4,wiegTop:1,zacht:1}))},wingsuit(s,t){let[e,n]=Gt.wingsuit,i=Nt(e,n);s.z(rt(2.6,.24,2.6,.05),Sn,e,i+.1,n,{v:.05});for(let r=0;r<6;r++)s.z(rt(.56,.14,1.3,.03),Sn,e+1.4+r*.55,i+.3+r*.05,n,{rz:.09,v:.05});s.z(pe(.12,.14,3.4,7),Oe,e-1,i+1.7,n-1),s.z(rt(1.6,.12,.12,.02),Oe,e-.4,i+3.2,n-1),s.z(xi([[0,.9],[1.15,.55],[.7,-.35],[.2,-.3],[.16,-1],[-.16,-1],[-.2,-.3],[-.7,-.35],[-1.15,.55]],.08,.03),ci,e+.15,i+2.2,n-.98,{wieg:1}),s.z(rt(.3,.9,.2,.06),Ri,e+.15,i+2.3,n-.93,{wieg:1}),co(s,e-1,i,n+1.2,3.6,bn),t.push([e+1.1,i+.7,n-1.2])},tover(s,t){let[e,n]=Gt.tover,i=Nt(e,n);s.z(pe(4.6,4.9,.3,20),Ci,e,i,n,{v:.04}),s.z(On(3.6,.12,40,5),"#9a5cff",e,i+.16,n,{rx:le/2,gloei:.9,lijn:0}),s.z(On(2,.08,30,5),"#58d8ff",e,i+.16,n,{rx:le/2,gloei:.9,lijn:0});for(let r=0;r<8;r++){let a=r/8*je+.39,o=2.9+r%3*.7;if(Math.abs(a-1.57)<.3)continue;let l=e+ne(a)*4.9,c=n+ht(a)*4.9,h=Nt(l,c);s.z(rt(1.15,o,.72,.14,.72),r%2?Ci:ii,l,h+o/2-.1,c,{ry:-a+le/2,rz:(me()-.5)*.14,v:.04,onder:ii}),[[0,.2,.1,.7],[.14,.3,.32,.1],[-.14,-.05,.32,.1]].forEach(u=>s.z(rt(u[2],u[3],.1,.02),r%2?"#58d8ff":"#b07cff",l-ne(a)*.36-ht(a)*u[0],h+o*.52+u[1],c-ht(a)*.36+ne(a)*u[0],{ry:-a+le/2,gloei:1,lijn:0}))}s.z(pe(1,1.3,.5,10),ii,e,i+.3,n),s.z(pe(1.15,.8,.75,10),Ci,e,i+.9,n,{v:.05}),s.z(pe(.95,.95,.1,14),"#8a3cff",e,i+1.27,n,{gloei:1,lijn:0}),[[-5.4,1],[5.4,.8],[-4,-3.4],[4.3,-3.2]].forEach((r,a)=>Ep(s,e+r[0],Nt(e+r[0],n+r[1]),n+r[1],1.3,a%2?"#58d8ff":"#a45cff"))},labyrint(s,t){let[e,n]=Gt.labyrint,i=n-4.5;["#########","#...#...#","#.#.#.#.#","#.#...#.#","#.#####.#","#...#...#","###...###"].forEach((o,l)=>[...o].forEach((c,h)=>{if(c!=="#")return;let u=e+(h-4)*1.02,f=i+(l-3)*1.02;s.z(rt(1.02,1.7,1.02,.16),(h+l)%2?"#2f7a3a":"#388a40",u,Nt(u,f)+.8,f,{v:.03,wieg:.12,wiegTop:1})}));let a=Nt(e,n-.9);[-1.7,1.7].forEach(o=>{X0(s,e+o,a,n-.9,1,3,1),t.push([e+o,a+3.5,n-.9])}),s.z(rt(4.6,.6,1.1,.08),as,e,a+3.25,n-.9,{v:.04}),xf(s,e,a+3.5,n-.25,.8,Rc)},memory(s,t){let[e,n]=Gt.memory;for(let i=0;i<6;i++){let r=le+i/5*le,a=e+ne(r)*2.7,o=n+ht(r)*2.1-.3,l=Nt(a,o),c=i%2;s.z(rt(1.05,1.5,.28,.1),c?Ri:"#f3e6c4",a,l+1.15,o,{ry:-r-le/2,rx:-.1}),s.z(rt(.66,1,.34,.05),c?"#7fb4ff":["#e8483a","#2f9a48","#f4b62c"][i>>1],a,l+1.15,o,{ry:-r-le/2,rx:-.1,lijn:.3,gloei:c?.5:0}),s.z(rt(1.3,.4,.7,.08),Ci,a,l+.2,o,{ry:-r-le/2,v:.05})}},bultenbaan(s){let[t,e]=Gt.bultenbaan;for(let n=0;n<46;n++){let i=n/45,r=t-5+i*10,a=e-3.4+.7*ht(i*5),o=.12+1.15*Math.max(0,ht(i*16));s.z(rt(.27,.15,1.9,.03),n%2?Sn:Zn,r,Nt(r,a)+o,a,{v:.04,rz:.24*ne(i*16)*(ht(i*16)>0?1:0)}),n%7===3&&[-.8,.8].forEach(l=>s.z(pe(.07,.08,o+.4,5),Oe,r,Nt(r,a)+o/2-.1,a+l))}[[-5.3,ci],[5.2,bn]].forEach(n=>co(s,t+n[0],Nt(t+n[0],e-4.4),e-4.4,3.2,n[1])),[[-2.9,"e8483a"],[0,"2f7be8"],[2.9,"f4b62c"]].forEach(n=>{s.z(pe(.07,.07,2.7,6),Oe,t+n[0],Nt(t,e-4.6)+1.3,e-4.6),s.z(rt(.8,.8,.3,.1),"#"+n[1],t+n[0],Nt(t,e-4.6)+2.9,e-4.6),s.z(rt(.56,.56,.36,.05),"#fffaf0",t+n[0],Nt(t,e-4.6)+2.9,e-4.6,{lijn:0})})},baan(s,t){let[e,n]=Gt.baan,i=Nt(e,n-3);for(let r=0;r<34;r++){let a=-le/2+r/33*je;s.z(rt(.46,.14,1.6,.03),r%2?"#e8642a":Sn,e+ne(a)*2.5,i+2.75+ht(a)*2.5,n-3.2+r*.035,{rz:a+le/2,v:.03})}[-2.9,2.9].forEach(r=>s.z(rt(.26,3.6,.3,.04),Oe,e+r,i+1.8,n-3,{rz:r*.05}));for(let r=0;r<9;r++)s.z(rt(.5,.14,1.9,.03),Sn,e-7+r*.5,Nt(e-7+r*.5,n-2.6)+.1+r*r*.025,n-2.6,{rz:r*.05,v:.05});xf(s,e,i+5.9,n-2.5,1.1,"#e8642a"),Zr(s,t,e-3.6,Nt(e-3.6,n-1),n-1,1.7),Zr(s,t,e+3.6,Nt(e+3.6,n-1),n-1,1.7)},trampoline(s){let[t,e]=Gt.trampoline,n=t-.6,i=e-2.4,r=Nt(n,i);s.z(On(2.1,.2,26,7),Ri,n,r+1,i,{rx:le/2}),s.z(pe(1.95,1.95,.07,22),"#1d2238",n,r+.98,i,{lijn:0}),s.z(On(1.2,.05,24,4),bn,n,r+1.03,i,{rx:le/2,gloei:.6,lijn:0});for(let a=0;a<6;a++){let o=a/6*je;s.z(pe(.08,.1,1,6),ii,n+ne(o)*2.1,r+.5,i+ht(o)*2.1)}[-2.5,2.5].forEach((a,o)=>co(s,n+a,r,i-.6,3.4,o?ci:bn))},speelplek(s){let[t,e]=Gt.speelplek,n=Nt(t,e-2);[-2,2].forEach(i=>{s.z(li([[i,0,-.9],[i,3.2,0],[i,0,.9]],.11,10,6),ci,t,n,e-2.4)}),s.z(pe(.1,.1,4.1,7),bn,t,n+2.95,e-2.4,{rz:le/2}),[-.9,.9].forEach(i=>{[-.25,.25].forEach(r=>s.z(pe(.025,.025,2.1,4),ii,t+i+r,n+1.85,e-2.4,{lijn:.5})),s.z(rt(.7,.1,.36,.03),Ri,t+i,n+.82,e-2.4)})},draak(s,t){let[e,n]=Gt.draak;[[-3.4,0,-2.4,2],[3.2,0,-2.6,2.3],[0,.6,-4.4,3],[-4.4,-.2,.6,1.2],[4.5,-.2,.4,1.4]].forEach(r=>{let a=e+r[0],o=n+r[2];s.z(ke(se(r[3],2),.32,.7,r[0]),ii,a,Nt(a,o)+r[1]+r[3]*.4,o,{onder:"#3a3048",v:.06,s:[1,1.25,1]})});let i=Nt(e,n);for(let r=0;r<22;r++){let a=r/22*je;s.z(li([[-.6,0,0],[0,.12,.06],[.6,-.02,0]],.11,5,5),r%2?Zn:Sn,e+ne(a)*1.9,i+.2+r%3*.13,n-.4+ht(a)*1.5,{ry:-a+le/2+.3,v:.06})}Ep(s,e-2.9,Nt(e-2.9,n+1.4),n+1.4,1.1,"#ff7a3a"),Ep(s,e+3.1,Nt(e+3.1,n+1.3),n+1.3,1,"#ffb02e"),t.push([e-1.9,i+3.3,n-3.9]),t.push([e+2,i+3.6,n-3.9])},legowoord(s){let[t,e]=Gt.legowoord,n=Nt(t,e-1.4),i=e-1.5;s.z(rt(3,.22,1.5,.05),Sn,t,n+1,i,{v:.05}),[[-1.3,-.5],[1.3,-.5],[-1.3,.5],[1.3,.5]].forEach(r=>s.z(rt(.2,1,.2,.03),Oe,t+r[0],n+.5,i+r[1])),["#e8483a","#2f7be8","#f4b62c"].forEach((r,a)=>{s.z(rt(.72,.72,.6,.09),r,t-.85+a*.85,n+1.5,i,{ry:.06*(a-1)}),s.z(rt(.52,.52,.66,.05),"#fffaf0",t-.85+a*.85,n+1.5,i,{ry:.06*(a-1),lijn:0}),s.z(rt(.3,.12,.3,.03),r,t-.85+a*.85,n+1.92,i)}),[-1.5,1.5].forEach(r=>s.z(pe(.08,.09,3.1,6),Oe,t+r,n+1.55,i-.8)),s.z(rt(3.7,.14,2,.04),Rc,t,n+3.1,i-.3,{rx:.22,v:.05})},verfletters(s){let[t,e]=Gt.verfletters,n=Nt(t,e-1.4),i=e-1.5;[[-.8,.14],[.8,-.14]].forEach(r=>s.z(rt(.16,3,.16,.03),Oe,t+r[0],n+1.45,i+.1,{rz:-r[1]})),s.z(rt(.16,2.9,.16,.03),Oe,t,n+1.4,i-.6,{rx:.25}),s.z(rt(2.1,1.9,.16,.05),Sn,t,n+1.95,i+.2,{rx:-.1}),s.z(rt(1.85,1.65,.2,.03),"#fffaf0",t,n+1.95,i+.22,{rx:-.1,lijn:.4}),s.z(li([[.42,.5,0],[-.3,.55,0],[-.42,.2,0],[.3,-.1,0],[.36,-.42,0],[-.4,-.5,0]],.12,26,7),"#e83a8a",t,n+1.98,i+.36,{rx:-.1,lijn:.5}),["#e8483a","#2f7be8","#f4b62c","#2f9a48"].forEach((r,a)=>{let o=t-1.6+a*1.05;s.z(pe(.24,.2,.42,9),as,o,Nt(o,i+1)+.2,i+1),s.z(pe(.2,.2,.06,9),r,o,Nt(o,i+1)+.42,i+1,{gloei:.3,lijn:0})})},brievenbus(s){let[t,e]=Gt.brievenbus,n=t+.5,i=e-1,r=Nt(n,i);s.z(pe(.16,.2,1.7,7),Zn,n,r+.8,i),s.z(rt(1.25,.95,.9,.16),ci,n,r+1.95,i),s.z(rt(1.35,.18,1,.06),"#a81d1d",n,r+2.42,i),s.z(rt(.74,.12,.1,.03),"#3a0f14",n,r+2.1,i+.44,{lijn:0}),s.z(rt(.5,.34,.05,.02),"#fff6de",n,r+1.78,i+.46),s.z(rt(.1,.66,.07,.02),bn,n+.7,r+2.35,i),s.z(ke(se(.34,2),.01),"#8a6a4a",n-.1,r+2.9,i,{s:[1,1.25,.95],onder:"#5a4230"}),[-1,1].forEach(a=>{s.z(se(.14,1),"#fff6de",n-.1+a*.14,r+3.05,i+.24,{lijn:.6}),s.z(se(.07,1),"#1a0f22",n-.1+a*.13,r+3.05,i+.35,{lijn:0}),s.z(sn(.07,.2,4),"#5a4230",n-.1+a*.22,r+3.32,i)}),s.z(sn(.06,.14,4),bn,n-.1,r+2.94,i+.36,{rx:2.4})},omdebeurt(s){let[t,e]=Gt.omdebeurt,n=t-.8,i=e-.8,r=Nt(n,i);s.z(pe(1.2,1.05,.22,10),Sn,n,r+.95,i,{v:.05}),s.z(ke(pe(.45,.62,.9,8),.04),Zn,n,r+.45,i),s.z(rt(.9,.05,.9,.02),"#f3e6c4",n,r+1.08,i,{ry:.4,lijn:.5});for(let a=0;a<9;a++)a%2&&s.z(rt(.28,.06,.28,.01),"#3a2a4a",n+(a%3-1)*.28*ne(.4)+((a/3|0)-1)*.28*ht(.4),r+1.09,i-(a%3-1)*.28*ht(.4)+((a/3|0)-1)*.28*ne(.4),{ry:.4,lijn:0});[[-1.9,.1],[1.8,.3]].forEach((a,o)=>s.z(ke(pe(.5,.6,.62,9),.03),o?Ri:ci,n+a[0],r+.3,i+a[1],{onder:Oe}))},gekkezinnen(s,t){let[e,n]=Gt.gekkezinnen,i=n-2.4,r=Nt(e,i);s.z(rt(5,.6,2.6,.06),Sn,e,r+.25,i,{v:.05}),[-2.3,2.3].forEach(a=>{s.z(rt(.34,3.8,.34,.05),Oe,e+a,r+2.2,i-.6),s.z(rt(.9,3.1,.34,.12),ci,e+a*.8,r+2.1,i-.4,{wieg:.4,v:.05})}),s.z(rt(5.4,.9,.5,.12),ci,e,r+4,i-.5,{v:.04});for(let a=0;a<5;a++)s.z(se(.15,1),bn,e-2+a,r+3.5,i-.2);xf(s,e,r+4.5,i-.2,1,"#7a46c8"),[[-.9,"#f4b62c",1],[.9,"#2f9ae8",-1]].forEach(a=>{s.z(ke(se(.6,2),.01),a[1],e+a[0],r+1.75,i-.2,{s:[.85,1.05,.5]}),[-.2,.2].forEach(o=>s.z(rt(.16,.2,.1,.03),"#1a0f22",e+a[0]+o,r+1.95,i+.09,{lijn:0})),s.z(On(.22,.05,12,5,le),"#1a0f22",e+a[0],r+(a[2]>0?1.65:1.4),i+.1,{rz:a[2]>0?le:0,lijn:0})}),t.push([e-2.6,r+1.1,i+1.2]),t.push([e+2.6,r+1.1,i+1.2])},voorleesboek(s){let[t,e]=Gt.voorleesboek,n=e-1.7,i=Nt(t,n);s.z(ke(pe(.7,.95,1,9),.06),Zn,t,i+.5,n),[-1,1].forEach(r=>{s.z(rt(1.5,.16,1.9,.05),"#7a2a8a",t+r*.74,i+1.32,n,{rz:r*.22,rx:.35}),s.z(rt(1.36,.16,1.72,.05),"#fff6de",t+r*.74,i+1.44,n,{rz:r*.22,rx:.35,lijn:.5});for(let a=0;a<4;a++)s.z(rt(.9,.03,.08,.01),"#8a7a9a",t+r*.74,i+1.72-a*.14,n-.55+a*.36,{rz:r*.22,rx:.35,lijn:0})})},dorp(s,t,e){e.dorp=[];let[n,i]=Gt.dorp,r=[ci,Ri,Rc,"#e8862a","#7a46c8","#18a0b8",bn];for(let o=0;o<7;o++){let l=-.35+o/6*3.85,c=8+o%2*1.2,h=n+ne(l)*c,u=i+ht(l)*c*.72+1.5;if(he(h,u)>44)continue;let f=Nt(h,u),p=Math.atan2(n-h,i+1-u),d=new cn(h,f,u,p);d.d=s.d;let x=(...m)=>d.z(...m);x(ke(pe(1.3,1.5,2,10),.04),"#c98a4a",0,.9,0,{v:.05,onder:Zn});for(let m=0;m<7;m++){let g=m/7*je+.45;x(pe(.16,.18,2.1,6),Oe,ne(g)*1.38,.95,ht(g)*1.38)}x(ke(sn(2.25,2.1,10),.05),r[o],0,2.9,0,{v:.06}),x(pe(2.1,2.3,.2,10),Oe,0,1.95,0),x(se(.2,1),bn,0,4,0),x(rt(.82,1.35,.24,.08),Oe,0,.72,1.42),x(rt(.62,1.18,.28,.06),r[(o+3)%7],0,.68,1.44,{lijn:.5}),Cc(d,.95,1.15,1.12,.7,.7),e.dorp.push({x:h,y:f,z:u,ry:p,i:o})}let a=Nt(n,i);for(let o=0;o<9;o++)Y0(s,n+ne(o*.7)*.95,Nt(n,i)+.1,i+1.6+ht(o*.7)*.95,.42);for(let o=0;o<3;o++)s.z(pe(.12,.14,1.3,6),Oe,n+ne(o*1.05)*.2,a+.25,i+1.6,{rz:le/2-.25,ry:o*1.05});t.push([n,a+.75,i+1.6,1.9])}};function Z0(s,t,e){mf(77);let n=t.S.blad,i=(f,p)=>{let d=Fe((f+Yn/2)/Yn*7|0,0,6),x=Fe((p+Yn/2)/Yn*7|0,0,6),m=d+","+x;return s[m]||(s[m]=new cn)},r=Object.values(Gt),a=[],o=(f,p,d)=>Yr(f,p)>d&&Es(f,p)>d+.6&&Nt(f,p)>-.1&&!r.some(x=>he(f-x[0],p-x[1])<d+4.2)&&he(f-5,p-33)>11+d&&he(f-Gt.fort[0],p-Gt.fort[1])>8.5&&he(f-21,p+22)>8&&he(f+19,p+27.5)>7,l=(f,p)=>Math.abs(Nt(f+.8,p)-Nt(f-.8,p))+Math.abs(Nt(f,p+.8)-Nt(f,p-.8))>1.1,c=(f,p,d,x,m)=>{f.z(pe(.16*m,.26*m,1.3*m,6),Oe,p,d+.5*m,x);for(let g=0;g<3;g++)f.z(sn((1.5-g*.38)*m,1.75*m,8),g%2?"#2c7a4a":"#246a44",p,d+(1.7+g*1.02)*m,x,{ry:g*.5+p,v:.05,wieg:.35,wiegTop:1}),t.S.sneeuw&&f.z(sn((1.1-g*.3)*m,.85*m,8),"#f4fafc",p,d+(2.2+g*1.02)*m,x,{ry:g*.5+p,lijn:0,wieg:.35})},h=(f,p,d,x,m,g)=>{f.z(ke(pe(.24*m,.46*m,2.3*m,8),.04),Zn,p,d+1*m,x,{onder:Oe}),[[0,3.1,0,1.45],[-.95,2.55,.25,.95],[.95,2.7,.1,1.05],[.1,2.6,.85,.85]].forEach((v,M)=>f.z(ke(se(v[3]*m,e?1:2),.12*m,1,g+M),n[(g+M)%3],p+v[0]*m,d+v[1]*m,x+v[2]*m,{onder:"#235a34",wieg:.45,wiegTop:1,zacht:1})),t.S.sneeuw&&f.z(ke(se(1.05*m,1),.1),"#f4fafc",p,d+3.95*m,x,{s:[1,.45,1],lijn:.5,wieg:.45})},u=0;for(let f=0;f<2600&&u<(e?95:165);f++){let p=(me()-.5)*98,d=(me()-.5)*98;if(he(p,d)>46||!o(p,d,1.7)||l(p,d)||a.some(M=>he(M[0]-p,M[1]-d)<2.5))continue;let x=d<-6+lo(p*.1,3)*14,m=.85+me()*.6,g=i(p,d),v=Nt(p,d)-.1;x?c(g,p,v,d,m*1.05):h(g,p,v,d,m,u),a.push([p,d,.55*m]),u++}for(let f=0,p=0;f<900&&p<(e?60:120);f++){let d=(me()-.5)*94,x=(me()-.5)*94;he(d,x)>46||!o(d,x,.7)||(Y0(i(d,x),d,Nt(d,x)+.05,x,.45+me()*.9),p++)}for(let f=0,p=0;f<5e3&&p<(e?260:900);f++){let d=(me()-.5)*92,x=(me()-.5)*92;if(he(d,x)>45||Yr(d,x)<1.25||Es(d,x)<.8||l(d,x))continue;let m=i(d,x),g=Nt(d,x),v=me()*9|0;if(p++,v<6)for(let M=0;M<3;M++)m.z(sn(.07,.5+me()*.25,3),M?t.S.gras:t.S.gras2,d+(M-1)*.11,g+.2,x+M%2*.08,{rz:(1-M)*.35,wieg:1,wiegTop:1,lijn:.55});else v<8&&!t.S.sneeuw?(m.z(pe(.03,.03,.42,4),"#3f8f30",d,g+.2,x,{wieg:1,wiegTop:1,lijn:0}),m.z(se(.14,0),["#ff5a8a","#ffd23f","#ffffff","#8a6cff","#ff8a2e"][me()*5|0],d,g+.46,x,{wieg:1,s:[1,.7,1],lijn:.7})):me()<.25&&(m.z(pe(.1,.14,.32,6),"#fff0dc",d,g+.14,x),m.z(se(.3,1),me()<.5?"#e0392f":"#a04ce0",d,g+.32,x,{s:[1,.7,1]}))}return a}function Ip(s,t,e,n){let i=new mn,r={wortel:i};for(let a in s){let o=s[a],l=new mn;if(l.position.set(o[1],o[2],o[3]),(r[o[0]]||i).add(l),r[a]=l,o[4]){let c=new cn;o[4](c);let h=c.klaar(),u=new Le(h,t);u.castShadow=n,l.add(u),l.add(new Le(h,e))}}return r}var ZS="#f6c79a",JS="#ffc82e",KS="#e39a14";function _f(s,t,e,n={}){let i=n.pak||"#2258d6",r=n.pakd||"#163a9a",a=n.goud||"#ffc233",o=n.cape||"#d92a2a",l=n.haar||JS,c=n.haard||KS,h=n.huid||ZS,u=n.gewoon,f=v=>{v.z(rs(.085,.2),i,0,-.15,0),v.z(rt(.25,.17,.25,.05),u?i:a,0,-.01,0)},p=v=>{v.z(rs(.075,.16),i,0,-.12,0),v.z(rt(.2,.17,.2,.04,1.15),u?h:o,0,-.2,0),v.z(se(.1,1),h,0,-.34,0)},d=v=>{v.z(rs(.11,.2),i,0,-.16,0)},x=v=>{v.z(rt(.22,.3,.22,.05,1.12),u?r:o,0,-.13,0),v.z(rt(.23,.14,.38,.05),u?"#5a3420":"#a81d1d",0,-.31,.06),u||v.z(rt(.16,.1,.06,.02),a,0,-.02,.12)},g=Ip({heup:[0,0,.86,0,v=>{v.z(rt(.42,.24,.3,.07),r,0,0,0),v.z(rt(.48,.1,.35,.03),a,0,.1,0),v.z(rt(.15,.14,.06,.02),"#fff0b0",0,.1,.18,{gloei:.5})}],romp:["heup",0,.14,0,v=>{v.z(rt(.5,.46,.34,.1,1.18),i,0,.24,0),u?v.z(rt(.3,.09,.36,.03,1),a,0,.2,0):(v.z(rt(.36,.3,.08,.05,1.1),r,0,.28,.17),v.z(xi([[-.1,.02],[0,-.11],[.1,.02],[.1,.11],[0,.06],[-.1,.11]],.03,.012),a,0,.27,.225,{gloei:.35})),v.z(pe(.1,.11,.1,8),h,0,.5,0)}],hoofd:["romp",0,.54,0,v=>{v.z(ke(se(.31,2),0),h,0,.28,0,{s:[1,1.02,.95]}),[-1,1].forEach(y=>{v.z(se(.07,1),h,y*.3,.26,0),v.z(se(.062,1),"#ffffff",y*.115,.3,.262,{s:[1,1.25,.5],lijn:.5}),v.z(se(.038,1),"#2b6bd0",y*.11,.295,.29,{s:[1,1.2,.5],lijn:0}),v.z(se(.021,1),"#1a0f22",y*.108,.295,.306,{lijn:0}),v.z(rt(.13,.035,.04,.01),c,y*.125,.405,.275,{rz:y*.22,lijn:0})}),v.z(se(.035,1),"#eda877",0,.22,.3,{lijn:0}),v.z(On(.075,.02,12,5,le),"#8c2f2a",0,.158,.272,{lijn:0,rz:le}),u||v.z(On(.318,.028,20,5),o,0,.43,-.005,{rx:le/2+.12});let M=n.kapsel||0;if(M===0)[[0,.52,.16,.2,.5,-.5,0],[-.15,.5,.12,.17,.44,-.45,.5],[.16,.5,.12,.17,.42,-.5,-.45],[-.25,.42,-.02,.16,.4,-.1,.95],[.26,.42,-.02,.16,.4,-.1,-.95],[0,.55,-.06,.22,.46,.2,.1],[-.13,.45,-.2,.18,.4,1,.4],[.14,.45,-.2,.18,.4,1,-.4],[0,.32,-.26,.2,.36,1.5,0]].forEach((y,A)=>v.z(sn(y[3],y[4],6),A%3===1?c:l,y[0],y[1]+.05,y[2],{rx:y[5],rz:y[6],lijn:.8})),v.z(se(.3,1),l,0,.38,-.06,{s:[1.04,.8,1]});else if(M===1)v.z(se(.325,1),l,0,.37,-.045,{s:[1.03,.88,1]}),v.z(rt(.5,.12,.2,.05),l,0,.47,.2,{rx:.3});else if(M===2)for(let y=0;y<13;y++){let A=y*2.4,b=1-y/13;v.z(se(.13,1),y%2?l:c,ne(A)*.27*(1.1-b*.7),.36+b*.22,ht(A)*.25*(1.1-b*.7)-.04,{lijn:.7})}else v.z(se(.32,1),l,0,.37,-.05,{s:[1.04,.85,1.02]}),v.z(rt(.56,.1,.16,.04),n.muts||o,0,.44,.2),v.z(se(.335,1),n.muts||o,0,.46,-.04,{s:[1,.72,1]})}],armL:["romp",-.34,.42,0,f],handL:["armL",0,-.29,0,p],armR:["romp",.34,.42,0,f],handR:["armR",0,-.29,0,p],beenL:["heup",-.13,-.08,0,d],voetL:["beenL",0,-.33,0,x],beenR:["heup",.13,-.08,0,d],voetR:["beenR",0,-.33,0,x]},s,t,e);if(g.fase=0,g.sn=0,!u){let M=new Un(.62,1.02,4,7).rotateY(le),y=new Mt(o),A=new Mt("#a01a20"),b=[],_=[],w=[];for(let U=0;U<M.attributes.position.count;U++){let B=M.attributes.position.getY(U);(B<-.4?new Mt(a):B>.2?y:A.clone().lerp(y,.6)).toArray(b,U*3),_.push(0,0,1),w.push(0,0,-1)}M.setAttribute("color",new Wt(b,3)),M.setAttribute("ex",new Wt(_,3)),M.setAttribute("sn",new Wt(w,3));let I=s.clone();I.onBeforeCompile=s.onBeforeCompile,I.customProgramCacheKey=()=>"cape",I.side=Fn;let E=new Le(M,I);E.castShadow=e,E.frustumCulled=!1,E.position.set(0,.44,-.19),g.romp.add(E),g.cape={g:M,n:7,v:0,w:0,t:0},[-1,1].forEach(U=>{let B=new cn;B.z(se(.07,1),a,U*.2,.44,-.1),g.romp.add(new Le(B.klaar(),s))})}return g}function Ic(s,t,e,n,i){s.sn=Ue(s.sn,n,Math.min(1,t*10));let r=s.sn;s.fase+=t*(4+9.5*r)*(r>.04?1:0);let a=s.fase,o=ht(a),l=ne(a),c=Cp(r),h=ht(e*2.1)*(1-c);if(s.heup.position.y=.86+Math.abs(o)*.07*c-.03*c+h*.008,s.heup.rotation.y=o*.18*c,s.romp.rotation.set(.24*c+h*.015,-o*.3*c,0),s.hoofd.rotation.set(-.16*c+h*.02,o*.1*c,0),s.beenL.rotation.x=-o*1.05*c,s.beenR.rotation.x=o*1.05*c,s.voetL.rotation.x=Fe(.25+l*.95,0,1.5)*c,s.voetR.rotation.x=Fe(.25-l*.95,0,1.5)*c,s.armL.rotation.set(o*1.1*c,0,-.16-.1*c+h*.03),s.armR.rotation.set(-o*1.1*c,0,.16+.1*c-h*.03),s.handL.rotation.x=-.35-.95*c,s.handR.rotation.x=-.35-.95*c,i==="spring"&&(s.beenL.rotation.x=-.9,s.voetL.rotation.x=1.2,s.beenR.rotation.x=.35,s.voetR.rotation.x=.5,s.armL.rotation.set(-.4,0,-1.9),s.armR.rotation.set(-.4,0,1.9),s.handL.rotation.x=s.handR.rotation.x=-.2),i==="juich"){let u=Math.abs(ht(e*7));s.heup.position.y=.86+u*.28,s.armL.rotation.set(0,0,-2.7+.2*ht(e*14)),s.armR.rotation.set(0,0,2.7-.2*ht(e*14)),s.handL.rotation.x=s.handR.rotation.x=0,s.beenL.rotation.x=-.3*u,s.beenR.rotation.x=.2*u,s.voetL.rotation.x=.6*u,s.voetR.rotation.x=.5*u,s.hoofd.rotation.x=-.2}if(i==="zwaai"?(s.armR.rotation.set(0,0,2.5),s.handR.rotation.set(0,0,.5*ht(e*9)),s.hoofd.rotation.z=.08*ht(e*3)):s.handR.rotation.z=0,s.cape){let u=s.cape,f=u.g.attributes.position,p=.2+r*1.15+(i==="spring"?.5:0);u.w=Ue(u.w,p,Math.min(1,t*5));for(let d=0;d<f.count;d++){let x=Math.floor(d/5),m=d%5,g=x/u.n,v=-(m/4-.5)*(.44+.34*g),M=ht(e*(3+6*r)-g*4+m*.5)*.07*g*(1+r);f.setXYZ(d,v,-g*1.02*ne(u.w*g*.9),-g*ht(u.w*(.55+.45*g))*1.02-M-.04+.07*Math.pow(Math.abs(m/4-.5)*2,2))}f.needsUpdate=!0,u.g.computeVertexNormals()}}var Cp=s=>(s=Fe(s,0,1),s*s*(3-2*s));function J0(s,t,e){let n="#f7f4f0",i="#dcd5dc",r=o=>{o.z(rs(.065,.13),n,0,-.1,0),o.z(se(.085,1),n,0,-.2,.03)},a=Ip({lijf:[0,0,.42,0,o=>{o.z(ke(rs(.2,.34),.01),n,0,0,0,{rx:le/2,onder:i}),o.z(On(.17,.035,14,5),"#d92a2a",0,.13,.27,{rx:.5}),o.z(se(.055,1),"#ffc233",0,0,.36,{gloei:.4})}],kop:["lijf",0,.25,.32,o=>{o.z(se(.235,2),n,0,.04,0,{s:[1.06,.92,.95]}),[-1,1].forEach(l=>{o.z(sn(.1,.2,4),n,l*.15,.26,-.02,{rz:-l*.22,ry:le/4}),o.z(sn(.055,.13,4),"#f2a0b4",l*.15,.25,.03,{rz:-l*.22,ry:le/4,lijn:0}),o.z(se(.05,1),"#38b6ff",l*.095,.07,.195,{s:[1,1.3,.5],lijn:.5,gloei:.35}),o.z(se(.022,1),"#1a0f22",l*.095,.07,.218,{s:[.7,1.7,.5],lijn:0})}),o.z(se(.07,1),n,0,-.03,.2,{s:[1.3,.8,.8],lijn:0}),o.z(se(.026,1),"#e88098",0,0,.255,{lijn:0})}],s1:["lijf",0,.06,-.34,o=>o.z(rs(.07,.16),n,0,.1,0)],s2:["s1",0,.22,0,o=>o.z(rs(.075,.16),n,0,.09,0)],s3:["s2",0,.2,0,o=>o.z(ke(se(.1,1),.01),i,0,.06,0,{s:[1,1.5,1]})],p1:["lijf",-.11,-.12,.2,r],p2:["lijf",.11,-.12,.2,r],p3:["lijf",-.11,-.12,-.2,r],p4:["lijf",.11,-.12,-.2,r]},s,t,e);return a.fase=0,a.sn=0,a}function K0(s,t,e,n){s.sn=Ue(s.sn,n,Math.min(1,t*9));let i=s.sn;s.fase+=t*15*i;let r=ht(s.fase);s.lijf.position.y=.42+Math.abs(r)*.07*i,s.lijf.rotation.x=r*.1*i,s.p1.rotation.x=s.p4.rotation.x=r*.9*i,s.p2.rotation.x=s.p3.rotation.x=-r*.9*i,s.s1.rotation.set(-.7-.3*i,0,.35*ht(e*2)),s.s2.rotation.set(.35,0,.4*ht(e*2-.8)),s.s3.rotation.set(.4,0,.5*ht(e*2-1.6)),s.kop.rotation.set(-.1*i,.25*ht(e*.7)*(1-i),.1*ht(e*1.1)*(1-i))}function $0(s,t,e){let n="#2fb58a",i="#1c7f74",r="#ffe09a",a="#ff7a2e",o=h=>{h.z(rt(.2,.26,.22,.06),n,0,-.1,0),h.z(rt(.26,.12,.34,.05),n,0,-.24,.05),[-1,0,1].forEach(u=>h.z(sn(.035,.09,5),"#fff4d8",u*.08,-.27,.24,{rx:le/2,lijn:.6}))},l=h=>u=>{u.z(xi([[0,0],[h*.55,.42],[h*.92,.28],[h*.74,.06],[h*.6,-.1],[h*.42,-.02],[h*.24,-.16]],.035,.012),a,0,0,0),u.z($S([[0,0],[h*.56,.44],[h*.94,.3]]),i,0,0,0)},c=Ip({lijf:[0,0,.56,0,h=>{h.z(ke(se(.42,2),.015),n,0,0,0,{s:[.95,1,1.15],onder:i}),h.z(se(.35,2),r,0,-.06,.15,{s:[.8,.95,1],lijn:.4}),[-.26,-.02,.2].forEach((u,f)=>h.z(sn(.08,.2,4),a,0,.41-Math.abs(u)*.25,u,{rx:-u*.9-.3}))}],nek:["lijf",0,.3,.28,h=>h.z(pe(.15,.22,.26,9),n,0,.08,.02,{rx:.35})],kop:["nek",0,.26,.12,h=>{h.z(ke(se(.31,2),.01),n,0,.1,0,{s:[1.05,.95,1]}),h.z(rt(.36,.22,.32,.09),n,0,0,.27),h.z(rt(.3,.05,.05,.02),"#8c2f2a",0,-.07,.42,{lijn:0}),[-1,1].forEach(u=>{h.z(se(.095,1),"#fff6d8",u*.17,.2,.2,{s:[1,1.25,.6],lijn:.7}),h.z(se(.05,1),"#1a0f22",u*.165,.2,.258,{s:[.7,1.5,.5],lijn:0}),h.z(se(.02,1),"#ffffff",u*.15,.24,.285,{lijn:0}),h.z(rt(.16,.045,.06,.02),i,u*.175,.32,.2,{rz:u*.25}),h.z(sn(.07,.3,6),r,u*.18,.42,-.1,{rx:-.5,rz:-u*.25}),h.z(se(.022,1),"#123f3a",u*.08,.07,.435,{lijn:0}),h.z(sn(.03,.07,5),"#ffffff",u*.1,-.1,.4,{rx:le,lijn:.5})})}],vlL:["lijf",-.3,.22,-.08,l(-1)],vlR:["lijf",.3,.22,-.08,l(1)],st1:["lijf",0,-.12,-.42,h=>h.z(pe(.1,.2,.42,8),n,0,0,-.18,{rx:-le/2})],st2:["st1",0,0,-.38,h=>{h.z(pe(.05,.1,.36,7),n,0,0,-.15,{rx:-le/2}),h.z(xi([[0,.2],[.15,0],[0,-.14],[-.15,0]],.05,.015),a,0,0,-.4,{rx:-le/2,gloei:.2})}],p1:["lijf",-.24,-.24,.2,o],p2:["lijf",.24,-.24,.2,o],p3:["lijf",-.24,-.24,-.22,o],p4:["lijf",.24,-.24,-.22,o]},s,t,e);return c.fase=0,c}var $S=s=>{let t=new ys(s.map(e=>new C(e[0],e[1],0)));return new Ss(t,8,.035,5,!1)};function j0(s,t,e,n){let i=ht(t*2),r=s.lijf,a=s.wortel;r.rotation.set(0,0,0),r.position.set(0,.56+i*.012,0),s.nek.rotation.set(0,.2*ht(t*.8),0),s.kop.rotation.set(.05*i,0,.07*ht(t*1.3)),s.vlL.rotation.set(0,-.3,.1+.07*i),s.vlR.rotation.set(0,.3,-.1-.07*i),s.st1.rotation.set(.15,.35*i,0),s.st2.rotation.set(.2,.4*ht(t*2-.8),0),["p1","p2","p3","p4"].forEach(l=>s[l].rotation.set(0,0,0));let o=(l,c)=>{s.vlL.rotation.z=l*ht(t*c)-.1,s.vlR.rotation.z=-l*ht(t*c)+.1};if(e==="zit"){let l=Math.min(1,n*4);r.rotation.x=-.5*l,r.position.y=.56-.1*l,s.p3.rotation.x=s.p4.rotation.x=.5*l,s.nek.rotation.x=.4*l}if(e==="rol"&&(r.rotation.z=Cp(n)*le*2,r.position.y=.56+ht(n*le)*.35,s.vlL.rotation.z=1.2,s.vlR.rotation.z=-1.2),e==="spring"){let l=n*3%1;r.position.y=.56+ht(l*le)*.95,o(.7,22),["p1","p2","p3","p4"].forEach(c=>s[c].rotation.x=ht(l*le)*.7)}if(e==="slaap"&&(r.position.y=.36,s.nek.rotation.x=.9,s.kop.rotation.set(.3,.3,.2),s.vlL.rotation.set(0,-1,-.6),s.vlR.rotation.set(0,1,.6)),e==="vuur"&&(s.nek.rotation.x=-.35+.5*Cp(n*3),s.kop.rotation.x=-.15,o(.3,8)),e==="dans"&&(r.rotation.y=ht(t*7)*.5,r.rotation.z=ht(t*7)*.18,r.position.y=.56+Math.abs(ht(t*7))*.14,o(.5,14)),e==="vlieg"&&(r.position.y=.56+ht(Math.min(1,n)*le)*2.6,o(.9,20),r.rotation.x=-.2),e==="eet"&&(s.nek.rotation.x=.75,s.kop.rotation.x=.25+.2*ht(t*14)),e==="loop"){let l=ht(t*10);s.p1.rotation.x=s.p4.rotation.x=l*.7,s.p2.rotation.x=s.p3.rotation.x=-l*.7,r.position.y=.56+Math.abs(l)*.06}}function Q0(s,t){let e=!!t.oud,n=!e;mf(11);let i=e?s.getContext("webgl",{antialias:!1,alpha:!1,powerPreference:"high-performance"}):void 0,r=new wc({canvas:s,context:i,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!t.foto});r.toneMapping=mi,r.shadowMap.enabled=n,r.shadowMap.type=$s,r.shadowMap.autoUpdate=!0;let a=new ms,o=new on(46,1,.3,260);tn.mist.value.set(gf[t.seizoen].mist);let l=new ws("#cfe4ff","#6a5a8a",e?1.9:1.45);a.add(l);let c=new Ts("#ffe7bd",2.7);a.add(c,c.target);let h=new C(-.5,.78,.42).normalize();n&&(c.castShadow=!0,c.shadow.mapSize.set(2048,2048),Object.assign(c.shadow.camera,{left:-17,right:17,top:19,bottom:-15,near:1,far:75}),c.shadow.bias=-6e-4,c.shadow.normalBias=.07,c.shadow.radius=2,c.shadow.intensity=.82);let u=H0(a,{seizoen:t.seizoen,oud:e,U:tn});W0(a,u.S,tn,e);let f=qr(),p=Ac(),d=qr({stil:1}),x=Ac({stil:1,lijn:.0036}),m=(P,K,gt,wt)=>{if(!P)return null;let Yt=new mn,Ft=new Le(P,K||f);Ft.castShadow=Ft.receiveShadow=n,Yt.add(Ft);let re=new Le(P,gt||p);return Yt.add(re),(wt||a).add(Yt),Yt},g=[],v={},M={waterval:"meer",toren:"klimbos"};for(let P in Rp){let K=new cn,gt=[];Rp[P](K,gt,u);let wt=m(K.klaar()),Yt=M[P]||P,Ft=Gt[P]||Gt[Yt];v[P]={id:P,g:wt,x:Ft[0],z:Ft[1],u:0,aan:0},gt.forEach(re=>g.push({p:re,plek:v[P],f:me()*6}))}let y={},A=Z0(y,u,e);for(let P in y){let K=y[P].klaar();K&&m(K).children.forEach(wt=>{wt.updateMatrix(),wt.matrixAutoUpdate=!1})}let b=A.slice(),_=(P,K,gt)=>b.push([P,K,gt]);_(Gt.fort[0],Gt.fort[1],3.1),_(-5.1,-2.9,1.7),_(5.2,-3.5,1.7),_(-27.4,-6.2,3.4),_(-24.2,-7.6,1.6),_(Gt.woordslang[0],Gt.woordslang[1]-1.5,1.7),_(Gt.klimboom[0],Gt.klimboom[1]-2.2,1),[[16,-22.5],[21.5,-25],[25.5,-20]].forEach(P=>_(P[0],P[1],1.6)),_(Gt.tover[0],Gt.tover[1],1.3);for(let P=0;P<8;P++){let K=P/8*je+.39;Math.abs(K-1.57)>=.3&&_(Gt.tover[0]+ne(K)*4.9,Gt.tover[1]+ht(K)*4.9,.75)}_(Gt.labyrint[0],Gt.labyrint[1]-5,4.4),[-1.7,1.7].forEach(P=>_(Gt.labyrint[0]+P,Gt.labyrint[1]-.9,.9)),_(Gt.trampoline[0]-.6,Gt.trampoline[1]-2.4,2.3),_(Gt.draak[0],Gt.draak[1]-3.6,3.4),_(Gt.legowoord[0],Gt.legowoord[1]-1.5,1.6),_(Gt.verfletters[0],Gt.verfletters[1]-1.5,1.2),_(Gt.brievenbus[0]+.5,Gt.brievenbus[1]-1,.8),_(Gt.omdebeurt[0]-.8,Gt.omdebeurt[1]-.8,1.3),_(Gt.gekkezinnen[0],Gt.gekkezinnen[1]-2.6,2.5),_(Gt.voorleesboek[0],Gt.voorleesboek[1]-1.7,1.5),_(Gt.speelplek[0],Gt.speelplek[1]-2.4,1.6),_(Gt.dorp[0],Gt.dorp[1]+1.6,1.2),u.dorp.forEach(P=>_(P.x,P.z,1.75)),[-4,-1,2,4].forEach(P=>_(Gt.bultenbaan[0]+P,Gt.bultenbaan[1]-3.6,1.1)),[-2.4,0,2.4].forEach(P=>_(Gt.baan[0]+P,Gt.baan[1]-3,1.1));{let P=new xn({transparent:!0,side:Fn,uniforms:{uT:tn.tijd,uMist:tn.mist,uMv:tn.mistv},vertexShader:"varying vec2 vU; varying float vD; void main() { vU = uv; vec4 m = modelViewMatrix * vec4(position, 1.); vD = length(m.xyz); gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 vU; varying float vD; uniform float uT; uniform vec3 uMist; uniform vec2 uMv; float h(vec2 p) { return fract(sin(dot(p, vec2(12.9, 78.2))) * 43758.5); } float r(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); } void main() { float n = r(vec2(vU.x * 9., vU.y * 3. + uT * 2.6)), k = smoothstep(0., .08, vU.x) * smoothstep(1., .92, vU.x); vec3 c = mix(vec3(.2, .68, .92), vec3(.5, .88, 1.), step(.45, n)); c = mix(c, vec3(1.), step(.64, n + (1. - vU.y) * .22)); float md = smoothstep(uMv.x, uMv.y, vD); gl_FragColor = vec4(mix(c, uMist, md * md * .9), step(.3, k + n * .3));
#include <colorspace_fragment>
 }`}),K=new Un(3.2,7,8,12),gt=K.attributes.position;for(let Yt=0;Yt<gt.count;Yt++){let Ft=.5-gt.getY(Yt)/7;gt.setZ(Yt,1.3*Math.pow(Ft,.6)+.2*(1-Math.pow(Math.abs(gt.getX(Yt))/1.6,2)))}let wt=new Le(K,P);wt.position.set(33,2.2,-8.9),a.add(wt)}let w=g.length,I=new Or,E=new Un(1,1.5);I.index=E.index,I.attributes.position=E.attributes.position,I.attributes.uv=E.attributes.uv;let U=new Float32Array(w*4),B=new Float32Array(w);g.forEach((P,K)=>{U.set([P.p[0],P.p[1],P.p[2],(P.p[3]||1)*.85],K*4)}),I.setAttribute("ip",new di(U,4));let z=new di(B,1);z.setUsage(sf),I.setAttribute("ia",z),I.instanceCount=w;let H=new xn({transparent:!0,depthWrite:!1,uniforms:{uT:tn.tijd},vertexShader:"attribute vec4 ip; attribute float ia; varying vec2 vU; varying float vF, vA; void main() { vU = uv; vA = ia; vF = ip.x * 7. + ip.z * 3.; vec4 m = modelViewMatrix * vec4(ip.xyz + vec3(0., .12 * ip.w, 0.), 1.); m.xy += position.xy * ip.w * (.25 + .75 * ia) * vec2(1.5, 1.3); gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 vU; varying float vF, vA; uniform float uT; void main() { vec2 p = (vU - vec2(.5, .3)) * vec2(2., 1.55); float t = uT * 6. + vF; p.x += sin(p.y * 5. - t) * .16 * max(p.y, 0.); float d = length(vec2(p.x * (1. + max(p.y, 0.) * 1.5), p.y * (p.y > 0. ? .8 : 1.7))); float g = (1. - smoothstep(.2, 1., length((vU - vec2(.5, .36)) * 2.))) * .34; vec3 c = vec3(1., .33, .05); float a = step(d, .5); c = mix(c, vec3(1., .68, .12), step(d, .36)); c = mix(c, vec3(1., .96, .68), step(d, .2)); if (a < .5) { c = vec3(1., .55, .15); a = g; } gl_FragColor = vec4(c, a * vA);
#include <colorspace_fragment>
 }`}),Z=new Le(I,H);Z.frustumCulled=!1,Z.renderOrder=6,a.add(Z);let tt=e?90:220,X=new ye,lt=new Float32Array(tt*3),j=new Float32Array(tt*4),ct=new Float32Array(tt),Ot=[];X.setAttribute("position",new Ie(lt,3)),X.setAttribute("kl",new Ie(j,4)),X.setAttribute("gr",new Ie(ct,1));for(let P=0;P<tt;P++)Ot.push({l:0});let jt=new xn({transparent:!0,depthWrite:!1,uniforms:{uS:{value:800}},vertexShader:"attribute vec4 kl; attribute float gr; uniform float uS; varying vec4 vK; void main() { vK = kl; vec4 m = modelViewMatrix * vec4(position, 1.); gl_PointSize = gr * uS / -m.z; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec4 vK; void main() { vec2 p = gl_PointCoord - .5; float d = length(p); if (d > .5) discard; gl_FragColor = vec4(vK.rgb * (d > .36 ? .8 : 1.), vK.a);
#include <colorspace_fragment>
 }`}),$=new _s(X,jt);$.frustumCulled=!1,$.renderOrder=7,a.add($);let et=0,Vt=new Mt,Xt=(P,K,gt,wt,Yt,Ft,re,be,Ee,J)=>{for(let ot=0;ot<Yt;ot++){let Lt=Ot[et=(et+1)%tt],xe=me()*je;Vt.set(Array.isArray(wt)?wt[me()*wt.length|0]:wt),Object.assign(Lt,{l:Ee*(.7+me()*.6),m:Ee,x:P,y:K,z:gt,vx:ne(xe)*Ft*me(),vz:ht(xe)*Ft*me(),vy:re*(.5+me()),zw:J??4,g:be*(.6+me()*.8),r:Vt.r,gg:Vt.g,b:Vt.b})}},ie=_f(d,x,n),Pt=J0(d,x,n),ae=$0(d,x,n);a.add(ie.wortel,Pt.wortel,ae.wortel),ie.wortel.scale.setScalar(.98),Pt.wortel.scale.setScalar(.95),ae.wortel.scale.setScalar(1.35);let Y={x:Gt.plein[0]-.7,z:10.4,y:0,ri:le,v:0,vy:0,lucht:0,doe:null,doeT:0},kt={x:1.2,z:13,ri:le,v:0},Et={x:Gt.draak[0],z:Gt.draak[1]-.2,ri:0,doe:"sta",t:0,duur:1,volg:0,er:0};ae.wortel.visible=!1;let De=new cn;De.z(ke(se(.62,2),.01),"#fff0cf",0,.75,0,{s:[1,1.28,1],onder:"#e8b87a"}),[[.3,1,.45],[-.35,.7,.42],[.1,.45,.55],[-.1,1.3,.3],[.5,.6,.1]].forEach(P=>De.z(se(.12,1),"#ff7a2e",P[0],P[1],P[2],{lijn:0,s:[1,1,.5]}));let ut=m(De.klaar(),d,x);ut.position.set(Et.x,Nt(Et.x,Et.z)+.15,Et.z);let Dt=[];(t.vrienden||[]).forEach((P,K)=>{let gt=u.dorp[K];if(!gt)return;let wt=["#e07020","#2f9a58","#8a46c8","#d83a5a","#1f8ab8","#c8a020","#4a5ad0"],Yt=_f(d,x,!1,{gewoon:1,pak:wt[K%7],pakd:"#3a3a5a",goud:"#f0e0c0",haar:["#5a3420","#2a1a16","#c98a3a","#3a241a","#e0b050","#a8502a","#1a1214"][K%7],haard:["#3f2415","#1a0f0c","#9a6420","#24140e","#b8862f","#7a341a","#0c080a"][K%7],huid:["#f6c79a","#c98a5a","#f2b98a","#a8683e","#f8d2aa","#f0bd8e","#d9a070"][K%7],kapsel:[1,2,3,1,3,2,1][K%7],muts:wt[(K+3)%7]}),Ft=gt.x+ht(gt.ry)*2.5+ne(gt.ry)*.9,re=gt.z+ne(gt.ry)*2.5-ht(gt.ry)*.9;Yt.wortel.position.set(Ft,Nt(Ft,re),re),Yt.wortel.scale.setScalar(.95),Yt.wortel.rotation.y=gt.ry,a.add(Yt.wortel),Dt.push({b:Yt,x:Ft,z:re,x0:Ft,z0:re,ry:gt.ry,i:K,naam:P}),_(Ft,re,.5);let be=yt(P,2.1,.62,"#8a5228","#fff6de");be.position.set(gt.x+ht(gt.ry)*2.25,gt.y+1.98,gt.z+ne(gt.ry)*2.25),be.rotation.y=gt.ry,a.add(be)});let vt=_f(d,x,n,{gewoon:1,pak:"#5fd0be",pakd:"#9a6030",goud:"#f0c060",haar:"#ffd56a",haard:"#e0a53a",huid:"#f8cfa6",kapsel:1});vt.wortel.scale.setScalar(.66),vt.wortel.visible=!1,a.add(vt.wortel);let O={x:0,z:0,ri:0,v:0,aan:0,doe:null,t:0},q=null,ft=1,at=1;function Qt(P,K,gt,wt,Yt,Ft){let re=document.createElement("canvas"),be=128;re.width=Math.round(K*be),re.height=Math.round(gt*be);let Ee=re.getContext("2d");Ee.fillStyle=Ft,Ee.fillRect(0,0,re.width,re.height);let J=Math.round(.07*be);Ee.fillStyle=wt,Ee.fillRect(J,J,re.width-2*J,re.height-2*J),Ee.fillStyle=Yt;let ot=re.height*.74;Ee.textAlign="center",Ee.textBaseline="middle";do Ee.font="700 "+ot+"px Andika, sans-serif",ot-=2;while(Ee.measureText(P).width>re.width-3.4*J&&ot>10);Ee.fillText(P,re.width/2,re.height*.5);let Lt=new Ki(re);return Lt.colorSpace=pn,e?(Lt.generateMipmaps=!1,Lt.minFilter=qe):Lt.anisotropy=4,Lt}function yt(P,K,gt,wt,Yt){let Ft=new mn,re=new cn;re.z(rt(K+.1,gt+.1,.12,.04),wt,0,0,0),m(re.klaar(),d,x,Ft);let be=new Le(new Un(K,gt),new Qn({map:Qt(P,K,gt,Yt,"#2a1838",wt),fog:!1}));return be.position.z=.075,Ft.add(be),Ft}let oe=new mn;a.add(oe);let D=[],St=(()=>{let P=new cn;return P.z(sn(.34,.62,6),bn,0,0,0,{rx:le,gloei:.6}),P.z(On(.52,.07,22,6),"#fff6de",0,.1,0,{rx:le/2,gloei:.8}),m(P.klaar(),d,x)})();St.visible=!1;let Jt=[],Bt=null,F=null,ge=null,It=0,Ut=0,R=0,S=null,G=0,pt=!0,st=null,_t=new C(Y.x,3,Y.z),Tt={x:0,y:0},nt=(P,K,gt)=>{let wt=Nt(P,K);return wt-gt<.62&&wt>-.38&&he(P,K)<48};function it(P,K,gt,wt){let Yt=P.x+K,Ft=P.z+gt;for(let J of b){let ot=Yt-J[0],Lt=Ft-J[1],xe=he(ot,Lt),Me=J[2]+wt;xe<Me&&xe>.001&&(Yt=J[0]+ot/xe*Me,Ft=J[1]+Lt/xe*Me)}let re=Nt(P.x,P.z),be=(J,ot)=>J>Gt.zwemmen[0]-.6&&J<Gt.zwemmen[0]+6.6&&Math.abs(ot-Gt.zwemmen[1])<1,Ee=(J,ot)=>be(J,ot)||nt(J,ot,be(P.x,P.z)?.4:re);return Ee(Yt,Ft)?(P.x=Yt,P.z=Ft,!0):Ee(Yt,P.z)?(P.x=Yt,!0):Ee(P.x,Ft)?(P.z=Ft,!0):!1}let bt=(P,K)=>P>Gt.zwemmen[0]-.5&&P<Gt.zwemmen[0]+6.8&&Math.abs(K-Gt.zwemmen[1])<1.05?Math.max(.36,Nt(P,K)):Nt(P,K),te=(P,K,gt)=>{let wt=(K-P)%je;return wt>le&&(wt-=je),wt<-le&&(wt+=je),P+wt*gt},L=124,Q=.8,mt=P=>(P-L/2)*Q,At=P=>Fe(Math.round(P/Q+L/2),0,L-1),Rt=new Float32Array(L*L*4).fill(NaN),Ht=new Int8Array(L*L),_e=new Float32Array(L*L),xt=(P,K)=>{let gt=K*L*2+P,wt=Rt[gt];return wt!==wt&&(wt=Rt[gt]=bt((P/2-L/2)*Q,(K/2-L/2)*Q)),wt},Se=(P,K)=>{if(P<0||K<0||P>=L||K>=L)return!1;let gt=K*L+P;if(!Ht[gt]){let wt=mt(P),Yt=mt(K);Ht[gt]=he(wt,Yt)<47&&xt(P*2,K*2)>-.3&&!b.some(Ft=>he(wt-Ft[0],Yt-Ft[1])<Ft[2]+.42)?1:-1,_e[gt]=1+Fe(Yr(wt,Yt),0,4)*.22}return Ht[gt]>0},ue=(P,K,gt,wt)=>{let Yt=xt(P*2,K*2),Ft=xt(P*2+gt,K*2+wt),re=xt((P+gt)*2,(K+wt)*2);return Ft-Yt<.5&&re-Ft<.5&&Ft>-.34},qt=(P,K,gt,wt)=>{let Yt=he(gt-P,wt-K),Ft=Math.ceil(Yt/.35),re=bt(P,K);for(let be=1;be<=Ft;be++){let Ee=Ue(P,gt,be/Ft),J=Ue(K,wt,be/Ft),ot=bt(Ee,J);if(ot-re>.3||ot<-.3||b.some(Lt=>he(Ee-Lt[0],J-Lt[1])<Lt[2]+.4))return!1;re=ot}return!0},Pe=(P,K)=>{let gt=At(P),wt=At(K);for(let Yt=0;Yt<9;Yt++){let Ft=null,re=1e9;for(let be=-Yt;be<=Yt;be++)for(let Ee=-Yt;Ee<=Yt;Ee++)if(Math.max(Math.abs(be),Math.abs(Ee))===Yt&&Se(gt+be,wt+Ee)){let J=he(mt(gt+be)-P,mt(wt+Ee)-K);J<re&&(re=J,Ft=[gt+be,wt+Ee])}if(Ft)return Ft}return[gt,wt]};function en(P,K,gt,wt){let Yt=Pe(P,K),Ft=Pe(gt,wt),re=Yt[1]*L+Yt[0],be=Ft[1]*L+Ft[0],Ee=new Float32Array(L*L).fill(1e9),J=new Int32Array(L*L).fill(-1),ot=new Uint8Array(L*L),Lt=[[0,re]],xe=re,Me=1e9;Ee[re]=0;let Ke=N=>{let V=Lt.push(N)-1;for(;V;){let k=V-1>>1;if(Lt[k][0]<=N[0])break;Lt[V]=Lt[k],V=k}Lt[V]=N},an=()=>{let N=Lt[0],V=Lt.pop();if(Lt.length){let k=0;for(;;){let W=k*2+1;if(W>=Lt.length||(W+1<Lt.length&&Lt[W+1][0]<Lt[W][0]&&W++,Lt[W][0]>=V[0]))break;Lt[k]=Lt[W],k=W}Lt[k]=V}return N};for(;Lt.length;){let N=an()[1];if(ot[N])continue;ot[N]=1;let V=N%L,k=(N-V)/L,W=he(V-Ft[0],k-Ft[1]);if(W<Me&&(Me=W,xe=N),N===be)break;for(let Ct=-1;Ct<2;Ct++)for(let ee=-1;ee<2;ee++){if(!Ct&&!ee||!Se(V+Ct,k+ee)||Ct&&ee&&!(Se(V+Ct,k)&&Se(V,k+ee))||!ue(V,k,Ct,ee))continue;let zt=(k+ee)*L+V+Ct,Kt=Ee[N]+(Ct&&ee?1.414:1)*_e[zt];Kt<Ee[zt]-1e-4&&(Ee[zt]=Kt,J[zt]=N,Ke([Kt+he(V+Ct-Ft[0],k+ee-Ft[1]),zt]))}}let We=[];for(let N=xe;N>=0&&N!==re;N=J[N]){let V=N%L;We.unshift([mt(V),mt((N-V)/L)])}xe===be&&We.push([gt,wt]);let wn=[],Ii=P,_i=K,T=0;for(;T<We.length;){let N=T;for(let V=Math.min(We.length-1,T+7);V>T;V--)if(qt(Ii,_i,We[V][0],We[V][1])){N=V;break}wn.push(We[N]),Ii=We[N][0],_i=We[N][1],T=N+1}return wn.length?wn:[[gt,wt]]}let Ae={PLEK:Gt,A:Y,D:Et,Nn:kt,Ki:O,plekken:v,vrienden:Dt,dingen:D,H:Nt,meerAf:Es,T:er,sc:a,cam:o,ren:r,S:u,maat(P,K,gt){r.setPixelRatio(gt),r.setSize(P,K,!1),o.aspect=P/K,o.fov=P<K?52:40,o.updateProjectionMatrix(),jt.uniforms.uS.value=K*gt*.9,Ae.smal=P<K},stuur(P,K){Tt.x=P,Tt.y=K,he(P,K)>.15&&(F=null,ge=null)},mag(P){pt=P,P||(Tt.x=Tt.y=0)},ga(P,K){F=he(P-Y.x,K-Y.z)<5&&qt(Y.x,Y.z,P,K)?[[P,K]]:en(Y.x,Y.z,P,K),Y.opnieuw=0,ge=[P,K],Xt(P,Nt(P,K)+.1,K,"#fff6c0",7,1.6,1.2,.1,.5)},staStil(){F=null},zoek:en,gaNaar(P){let K=Gt[P];K&&Ae.ga(K[0],K[1])},teleport(P,K,gt){Y.x=P,Y.z=K,Y.ri=gt??Y.ri,Y.y=bt(P,K),kt.x=P+1.3,kt.z=K+.8,Ut=Y.ri+le,F=null,_t.set(P,Y.y+1.5,K)},wijs(P){if(Bt=P,Jt.length=0,P){let K=typeof P=="string"?Gt[P]:P;Ae.spoorR=null,Ae.doel=K}else Ae.doel=null},spring(){Y.lucht||(Y.vy=7.2,Y.lucht=1)},doe(P,K){Y.doe=P,Y.doeT=K||1.5},draak(P,K){Et.doe=P,Et.t=0,Et.duur=K||1.6},draakEr(P,K){Et.er=P?1:0,Et.volg=K?1:0,ae.wortel.visible=!!P,ut.visible=!P},stof:Xt,schud(P){G=P},film(P){S=P},nacht(P){tn.nacht.value=P?1:0,tn.mist.value.set(P?"#39407e":gf[t.seizoen].mist),c.intensity=P?1.1:2.7,c.color.set(P?"#b4bcff":"#ffe7bd"),l.intensity=(e?1.9:1.45)*(P?.7:1)},raak(P,K){let gt=new Ks;gt.setFromCamera(new dt(P,K),o);let wt=gt.ray,Yt=new C;for(let Ft=1;Ft<70;Ft+=.25)if(Yt.copy(wt.origin).addScaledVector(wt.direction,Ft),Yt.y<Math.max(Nt(Yt.x,Yt.z),-.4))return[Yt.x,Yt.z];return null},plekBij(P,K,gt){let wt=null,Yt=gt||3.6;for(let Ft in Gt){if(Ft==="plein"||Ft==="toren"||Ft==="meer"||Ft==="dorp")continue;let re=he(Gt[Ft][0]-P,Gt[Ft][1]-K)-(Ft==="fort"?1.4:0);re<Yt&&(Yt=re,wt=Ft)}return wt},scherm(P,K,gt){let wt=new C(P,K,gt).project(o);return wt.z>1?null:[wt.x,wt.y]},afst(P){let K=Gt[P];return he(K[0]-Y.x,K[1]-Y.z)},yaw:()=>Ut,maakDing(P,K,gt,wt,Yt){let Ft=new cn;P(Ft);let re=m(Ft.klaar(),f,p,oe);re.position.set(K,gt,wt),re.scale.setScalar(.001);let be={g:re,s:Yt||1,t:0,x:K,y:gt,z:wt};return D.push(be),be},wegDing(P){oe.remove(P.g);let K=D.indexOf(P);K>=0&&D.splice(K,1),P.g.traverse(gt=>{gt.geometry&&gt.geometry.dispose()}),P.tex&&P.tex.dispose()},letterbord:yt,Bak:cn,vorm:{bol:se,blok:rt,keg:sn,cil:pe,ring:On,klei:ke,plat:xi,buis:li,caps:rs},plaatDing(P,K,gt,wt,Yt){let Ft=document.createElement("canvas"),re=e?128:256;Ft.width=Ft.height=re;let be=P.naturalWidth||P.width,Ee=P.naturalHeight||P.height,J=Math.min(re/be,re/Ee)*.98;Ft.getContext("2d").drawImage(P,(re-be*J)/2,(re-Ee*J)/2,be*J,Ee*J);let ot=new Ki(Ft);ot.colorSpace=pn,e&&(ot.generateMipmaps=!1,ot.minFilter=qe);let Lt=new mn,xe=new Le(new Un(1.9,1.9),new Qn({map:ot,alphaTest:.5,side:Fn,fog:!1}));xe.position.y=.95,n&&(xe.castShadow=!0),Lt.add(xe),oe.add(Lt),Lt.position.set(K,gt,wt),Lt.scale.setScalar(.001);let Me={g:Lt,s:Yt||1,t:0,x:K,y:gt,z:wt,plaat:1,tex:ot};return Me.stap=(Ke,an,We)=>{Lt.rotation.y=Math.atan2(o.position.x-Lt.position.x,o.position.z-Lt.position.z),xe.rotation.z=.05*ht(We*1.7+K)},D.push(Me),Me},hoek(P,K,gt){let wt=(gt==null?[]:[gt]).concat([.9,-.9,.4,-.4,1.5,-1.5,0,2.2,-2.2].map(re=>Math.atan2(P[0]-Gt.tover[0],P[1]-Gt.tover[1])+re)),Yt=wt[0],Ft=-9;for(let re of wt){let be=9;for(let Ee=.3;Ee<=1.01;Ee+=.1){let J=P[0]+ht(re)*K*Ee,ot=P[1]+ne(re)*K*Ee;for(let Lt of b)be=Math.min(be,he(J-Lt[0],ot-Lt[1])-Lt[2]);Nt(J,ot)>Nt(P[0],P[1])+2&&(be=-1)}be=Math.min(be,2.4)+(re===wt[0]?.3:0),be>Ft+.15&&(Ft=be,Yt=re)}return Yt},weer(P){Ae.neer=P},kiam(P){P&&!O.aan&&(O.x=Y.x-1.6,O.z=Y.z+1.2),O.aan=P?1:0,vt.wortel.visible=!!P},kiamDoe(P,K){O.doe=P,O.t=K||1.4},hoed(P,K){if(q&&(ie.hoofd.remove(q),q=null),P){let gt=new cn;P(gt),q=m(gt.klaar(),d,x,ie.hoofd),q.position.y=.56,q.scale.setScalar(K||1)}},groot(P){at=P},route:en,ruimte(P,K){if(!nt(P,K,Nt(P,K))||Nt(P,K)<-.1||Es(P,K)<.6)return-1;let gt=9;for(let wt of b)gt=Math.min(gt,he(P-wt[0],K-wt[1])-wt[2]*1.25-.3);return Math.abs(Nt(P,K)-Nt(5,31))>1.8?Math.min(gt,.2):gt},plat(P,K,gt){return Ae.ruimte(P,K)>gt},vrij(P,K,gt){let wt=Nt(P,K);return nt(P,K,wt)&&wt>-.1&&Es(P,K)>.6&&Math.abs(wt-Y.y)<1.6&&b.every(Yt=>he(P-Yt[0],K-Yt[1])>Yt[2]+(gt||.6))},loop(P,K,gt,wt){P.naar=[K,gt],P.sn=wt||5.6},loopWeg(P){P.naar=[P.x0,P.z0],P.sn=5},arena(){return Ae._ar||(Ae._ar=window.LS.Drie.maakArena(r,e))},stap(P){It+=P,tn.tijd.value=It;let K=0,gt=0,wt=0;if(Y.doeT>0?Y.doeT-=P:Y.doe&&(Y.doe=null),pt&&!S){let J=he(Tt.x,Tt.y);if(J>.12){let ot=Math.atan2(Tt.x,Tt.y)+Ut;K=ht(ot),gt=ne(ot),wt=Fe((J-.12)/.6,.25,1)}else if(F){let ot=F[0],Lt=ot[0]-Y.x,xe=ot[1]-Y.z,Me=he(Lt,xe);Me<(F.length>1?.8:.28)?(F.shift(),F.length||(F=null,Ae.opAan&&Ae.opAan())):(K=Lt/Me,gt=xe/Me,wt=F.length>1||Me>1.6?1:.6)}}if(Y.v=Ue(Y.v,wt,Math.min(1,P*(wt>Y.v?9:13))),wt){let J=Math.atan2(K,gt);Y.ri=te(Y.ri,J,Math.min(1,P*13));let ot=6.6*Y.v*P,Lt=Y.x,xe=Y.z;it(Y,K*ot,gt*ot,.38),he(Y.x-Lt,Y.z-xe)<ot*.15?(Y.vast=(Y.vast||0)+P,Y.vast>.45&&(Y.vast=0,F&&ge&&!Y.opnieuw?(Y.opnieuw=1,F=en(Y.x,Y.z,ge[0],ge[1])):F=null)):Y.vast=0}let Yt=bt(Y.x,Y.z);Y.lucht?(Y.vy-=21*P,Y.y+=Y.vy*P,Y.y<=Yt&&Y.vy<0&&(Y.y=Yt,Y.lucht=0,Xt(Y.x,Yt+.1,Y.z,"#e8d0a0",6,2,.8,.16,.4),Ae.opLand&&Ae.opLand())):Y.y=Ue(Y.y,Yt,Math.min(1,P*16)),ie.wortel.position.set(Y.x,Y.y,Y.z),ie.wortel.rotation.y=Y.ri,Ic(ie,P,It,Y.v,Y.lucht?"spring":Y.doe);let Ft=Math.floor(ie.fase/le);Ft!==ie.st&&Y.v>.5&&!Y.lucht&&(ie.st=Ft,Xt(Y.x,Y.y+.06,Y.z,u.S.sneeuw?"#ffffff":"#dcc08a",2,.8,.7,.12,.38),Ae.opStap&&Ae.opStap());{let J,ot,Lt=Ae.doel;if(Lt&&he(Lt[0]-Y.x,Lt[1]-Y.z)>4.5){(!Ae.spoorR||he(Y.x-Ae.spoorR.x,Y.z-Ae.spoorR.z)>2.5)&&(Ae.spoorR={x:Y.x,z:Y.z,r:en(Y.x,Y.z,Lt[0],Lt[1])});let We=Ae.spoorR.r,wn=4.2,Ii=Y.x,_i=Y.z;J=Lt[0],ot=Lt[1];for(let T of We){let N=he(T[0]-Ii,T[1]-_i);if(N>=wn){J=Ue(Ii,T[0],wn/N),ot=Ue(_i,T[1],wn/N);break}wn-=N,Ii=T[0],_i=T[1]}}else J=Y.x-ht(Y.ri)*1.3+ne(Y.ri)*1.1,ot=Y.z-ne(Y.ri)*1.3-ht(Y.ri)*1.1;let xe=J-kt.x,Me=ot-kt.z,Ke=he(xe,Me);Ke>22&&(kt.x=J,kt.z=ot);let an=Ke>.5?Fe(Ke/2.2,.3,1.35):0;if(kt.v=Ue(kt.v,an,Math.min(1,P*7)),an){kt.ri=te(kt.ri,Math.atan2(xe,Me),Math.min(1,P*10));let We=Math.min(7.4*kt.v*P,Ke);kt.x+=xe/Ke*We,kt.z+=Me/Ke*We}else Lt&&(kt.ri=te(kt.ri,Math.atan2(Y.x-kt.x,Y.z-kt.z),Math.min(1,P*5)));Pt.wortel.position.set(kt.x,bt(kt.x,kt.z),kt.z),Pt.wortel.rotation.y=kt.ri,K0(Pt,P,It,Fe(kt.v,0,1)),Lt&&kt.v>.4&&me()<P*16&&Xt(kt.x,bt(kt.x,kt.z)+.5,kt.z,["#ffe27a","#fff6c0","#ffc233"],1,.3,.6,.11,.9,.6)}if(Et.er){if(Et.t+=P,Et.t>Et.duur&&Et.doe!=="sta"&&(Et.doe="sta",Et.t=0),Et.volg&&Et.doe==="sta"||Et.doe==="loop"){let J=Y.x-ht(Y.ri)*2.2-ne(Y.ri)*1.5,ot=Y.z-ne(Y.ri)*2.2+ht(Y.ri)*1.5,Lt=J-Et.x,xe=ot-Et.z,Me=he(Lt,xe);if(Me>1){Et.ri=te(Et.ri,Math.atan2(Lt,xe),P*7);let Ke=Math.min(Me,Fe(Me,2,7)*P*1);Et.x+=Lt/Me*Ke,Et.z+=xe/Me*Ke,Me>26&&(Et.x=J,Et.z=ot),Et.doe="loop"}else Et.doe="sta"}ae.wortel.position.set(Et.x,bt(Et.x,Et.z),Et.z),ae.wortel.rotation.y=Et.ri,j0(ae,It,Et.doe,Fe(Et.t/Et.duur,0,1)),Et.doe==="vuur"&&Et.t>.35&&me()<P*60&&Xt(Et.x+ht(Et.ri)*1.5,Nt(Et.x,Et.z)+1.35,Et.z+ne(Et.ri)*1.5,["#ff5a1a","#ffb02e","#fff0a0"],3,1.2,.8,.3,.5,-1)}else ut.rotation.z=Math.abs(ht(It*1.1))>.97?.12*ht(It*40):0;if(at!==ft&&(ft=Math.abs(ft-at)<.01?at:Ue(ft,at,Math.min(1,P*4)),ie.wortel.scale.setScalar(.98*ft)),O.aan){O.t>0?O.t-=P:O.doe=null;let J=Y.x-ht(Y.ri)*1.5-ne(Y.ri)*1.3,ot=Y.z-ne(Y.ri)*1.5+ht(Y.ri)*1.3,Lt=J-O.x,xe=ot-O.z,Me=he(Lt,xe);Me>20&&(O.x=J,O.z=ot);let Ke=Me>.7?Fe(Me/2.4,.35,1.3):0;if(O.v=Ue(O.v,Ke,Math.min(1,P*7)),Ke){O.ri=te(O.ri,Math.atan2(Lt,xe),Math.min(1,P*9));let an=Math.min(6.9*O.v*P,Me);O.x+=Lt/Me*an,O.z+=xe/Me*an}vt.wortel.position.set(O.x,bt(O.x,O.z),O.z),vt.wortel.rotation.y=O.ri,Ic(vt,P*1.25,It+2,Fe(O.v,0,1),O.doe)}Dt.forEach(J=>{if(J.naar){let Lt=J.naar[0]-J.x,xe=J.naar[1]-J.z,Me=he(Lt,xe);if(Me>.25){let Ke=Math.min(Me,J.sn*P);J.x+=Lt/Me*Ke,J.z+=xe/Me*Ke,J.b.wortel.visible=!0,J.b.wortel.position.set(J.x,bt(J.x,J.z),J.z),J.b.wortel.rotation.y=te(J.b.wortel.rotation.y,Math.atan2(Lt,xe),Math.min(1,P*10)),Ic(J.b,P,It+J.i,1,null);return}J.b.wortel.position.set(J.x,bt(J.x,J.z),J.z),J.naar[0]===J.x0&&J.naar[1]===J.z0&&(J.naar=null)}let ot=he(J.x-Y.x,J.z-Y.z);if(ot>40){J.b.wortel.visible=!1;return}J.b.wortel.visible=!0,J.b.wortel.rotation.y=te(J.b.wortel.rotation.y,ot<9?Math.atan2(Y.x-J.x,Y.z-J.z):J.ry,Math.min(1,P*4)),Ic(J.b,P,It+J.i,0,J.juich>It?"juich":ot<9&&ot>3.4?"zwaai":null)});for(let J in v){let ot=v[J],Lt=he(ot.x-Y.x,ot.z-Y.z);Lt<(J==="fort"?99:17)&&!ot.aan&&(ot.aan=1,Ae.opOntdek&&J!=="fort"&&Ae.opOntdek(J)),Lt>34&&(ot.aan=0);let Me=J==="fort"||J==="dorp"||J==="waterval"||J==="toren"?1:ot.aan,Ke=ot.u;ot.u=Me?Math.min(1,ot.u+P*1.25):Math.max(0,ot.u-P*.6);let an=ot.u,We=an>=1?1:1+2.2*Math.pow(an-1,3)+1.2*Math.pow(an-1,2);if(ot.g&&Ke!==an||ot.ver!==1){let Ii=Ue(.34,1,We),_i=Nt(ot.x,ot.z);if(ot.g.scale.set(1,Ii,1),ot.g.position.y=_i*(1-Ii)-(1-We)*.8,ot.ver=1,an>0&&an<1&&me()<P*40){let T=me()*je,N=2+me()*2;Xt(ot.x+ne(T)*N,_i+.2,ot.z+ht(T)*N,"#d8c0a0",1,.8,1.4,.3,.7)}}}g.forEach((J,ot)=>{B[ot]=J.plek.u>.7?Math.min(1,(J.plek.u-.7)/.3):0}),z.needsUpdate=!0;for(let J=D.length-1;J>=0;J--){let ot=D[J];ot.t+=P;let Lt=Fe(ot.t/.7,0,1),xe=1+2.7*Math.pow(Lt-1,3)+1.7*Math.pow(Lt-1,2);ot.g.scale.setScalar(Math.max(.001,xe*ot.s)),ot.stap&&ot.stap(ot,P,It)}if(Ae.doel&&!S){let J=Ae.doel;St.visible=he(J[0]-Y.x,J[1]-Y.z)>2.2,St.position.set(J[0],Nt(J[0],J[1])+3.1+.22*ht(It*4),J[1]),St.rotation.y=It*1.6}else St.visible=!1;if(Ae.neer&&me()<P*(e?25:60)){let J=Y.x+(me()-.5)*20,ot=Y.z+(me()-.75)*20;Xt(J,Y.y+9,ot,Ae.neer==="sneeuw"?"#ffffff":Ae.neer==="blad"?["#e0802a","#c9502a","#e8b03a"]:Ae.neer==="bloesem"?["#ffb8d0","#ffe0ea"]:"#8fd0ff",1,.8,Ae.neer==="regen"?-11:-1.2,Ae.neer==="regen"?.07:.15,Ae.neer==="regen"?1:5,0)}for(let J=0;J<tt;J++){let ot=Ot[J];ot.l>0?(ot.l-=P,ot.vy-=ot.zw*P,ot.x+=ot.vx*P,ot.y+=ot.vy*P,ot.z+=ot.vz*P,lt[J*3]=ot.x,lt[J*3+1]=ot.y,lt[J*3+2]=ot.z,j[J*4]=ot.r,j[J*4+1]=ot.gg,j[J*4+2]=ot.b,j[J*4+3]=Fe(ot.l/ot.m*2.2,0,1),ct[J]=ot.g):ct[J]=0}if(["position","kl","gr"].forEach(J=>{X.attributes[J].needsUpdate=!0}),S){S.t=(S.t||0)+P;let J=S,ot=J.plek,Lt=J.hoek==null?0:J.hoek,xe=Ei(0,1,J.t/(J.in||.9)),Me=ot[0]+ht(Lt)*J.af,Ke=ot[1]+ne(Lt)*J.af,an=Math.max(Nt(ot[0],ot[1])+J.hg,Nt(Me,Ke)+.9);J.van||(J.van=o.position.clone(),J.vk=_t.clone()),o.position.lerpVectors(J.van,new C(Me,an,Ke),xe),_t.lerpVectors(J.vk,new C(ot[0],Nt(ot[0],ot[1])+(J.kh||1.2),ot[1]),xe),o.lookAt(_t)}else{if(wt>.2){let We=(Y.ri+le-Ut)%je;We>le&&(We-=je),We<-le&&(We+=je);let wn=Math.abs(We)>2.35;Ut+=(wn?0:Fe(We,-1.3,1.3))*P*(F?1.5:1.05)*Y.v}let J=Ae.smal?8.6:9.4,ot=Ae.smal?5:4.6;_t.x=Ue(_t.x,Y.x,Math.min(1,P*9)),_t.z=Ue(_t.z,Y.z,Math.min(1,P*9)),_t.y=Ue(_t.y,Y.y+1.5,Math.min(1,P*5));let Lt=J,xe,Me;for(let We=0;We<6&&(xe=_t.x+ht(Ut)*Lt,Me=_t.z+ne(Ut)*Lt,!(Nt(xe,Me)+.8<_t.y+ot*Lt/J&&!b.some(wn=>wn[2]>1.25&&wn[3]!==0&&he(xe-wn[0],Me-wn[1])<wn[2]+.25)));We++)Lt*=.84;let Ke=Math.max(_t.y+ot*Lt/J-.2,Nt(xe,Me)+1),an=Math.min(1,P*8);o.position.set(Ue(o.position.x,xe,an),Ue(o.position.y,Ke,an),Ue(o.position.z,Me,an)),he(o.position.x-xe,o.position.z-Me)>20&&o.position.set(xe,Ke,Me),o.lookAt(_t.x-ht(Ut)*2.4,_t.y+(Ae.smal?.75:.3),_t.z-ne(Ut)*2.4)}G>.001&&(o.position.x+=(me()-.5)*G,o.position.y+=(me()-.5)*G,G*=Math.pow(.02,P));let re=_t.x-ht(Ut)*3,be=_t.z-ne(Ut)*3,Ee=34/2048*8;c.target.position.set(Math.round(re/Ee)*Ee,Y.y,Math.round(be/Ee)*Ee),c.position.copy(c.target.position).addScaledVector(h,38),c.target.updateMatrixWorld()},tijd:()=>It,teken(){o.updateMatrixWorld(),tn.zicht.value.set(Y.x,Y.y+1,Y.z).applyMatrix4(o.matrixWorldInverse),S&&tn.zicht.value.set(0,0,-.5),r.render(a,o)},weg(){r.dispose()}};return Ae.teleport(Y.x,Y.z,le),Ae}var tx=[["#c9a86a","#b8935a","#7a5a3a","#8f7a5a","#6a5640","#ffe2b0","#ffb02e","#3a2a3a"],["#d6c79c","#c6b588","#5f8a5a","#5f8a6a","#3d6450","#fff6d8","#7cff9a","#16302e"],["#a9c4dc","#93b0cc","#4a6a9a","#6f93c0","#4a6a98","#e6f4ff","#6ad8ff","#16264a"],["#8a5a58","#744644","#3a1a24","#5a3038","#3a1c28","#ffd0a8","#ff6a2e","#2a0c16"],["#9a86c4","#8470b0","#4a3480","#6a52a4","#46327a","#f0e0ff","#c47aff","#1e1040"],["#e0bf5a","#cda645","#8a5a1e","#b8842e","#865a1c","#fff2c0","#ffe27a","#3a2410"]];function ex(s,t){let e=!t,n=qr({stil:1}),i=Ac({stil:1,lijn:.0034}),r=new on(36,1,.5,120),a=le/2,o=1.02,l,c,h,u=null,f={hx:4.3,hz:6},p=null,d=[],x=0;l=new ms,h=new ws("#ffffff","#5a4a7a",t?1.9:1.5),c=new Ts("#ffffff",2.4),c.position.set(-7,16,6),l.add(h,c,c.target),e&&(c.castShadow=!0,c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:1,far:40}),c.shadow.normalBias=.06,c.shadow.bias=-8e-4,c.shadow.radius=2,c.shadow.intensity=.8);let m=(O,q)=>{let ft=new mn,at=new Le(O,n);return at.castShadow=at.receiveShadow=e,ft.add(at,new Le(O,i)),(q||l).add(ft),ft},g=O=>{O&&(O.parent&&O.parent.remove(O),O.traverse(q=>{q.geometry&&q.geometry.dispose(),q.material&&q.material.map&&(q.material.map.dispose(),q.material.dispose())}))},v=new Gs({map:M(),transparent:!0,depthWrite:!1});function M(){let O=document.createElement("canvas");O.width=O.height=128;let q=O.getContext("2d"),ft=q.createRadialGradient(64,78,4,64,70,60);ft.addColorStop(0,"rgba(255,190,80,.6)"),ft.addColorStop(1,"rgba(255,120,30,0)"),q.fillStyle=ft,q.fillRect(0,0,128,128),[["#ff5a14",1],["#ffae28",.7],["#fff3b0",.38]].forEach(Qt=>{q.fillStyle=Qt[0];let yt=Qt[1];q.beginPath(),q.moveTo(64,84-66*yt),q.bezierCurveTo(64+14*yt,84-34*yt,64+30*yt,84-22*yt,64+23*yt,84),q.bezierCurveTo(64+18*yt,84+19*yt,64-18*yt,84+19*yt,64-23*yt,84),q.bezierCurveTo(64-30*yt,84-22*yt,64-10*yt,84-30*yt,64,84-66*yt),q.fill()});let at=new Ki(O);return at.colorSpace=pn,at}function y(O,q,ft){g(u),g(p),d.forEach(St=>l.remove(St.s)),d=[];let at=tx[O%tx.length],Qt=new cn;f={hx:q,hz:ft,stijl:O},l.background=new Mt(at[7]),tn.inkt.value.set("#241536");for(let St=-Math.ceil(q/1.1);St<=Math.ceil(q/1.1);St++)for(let Jt=-Math.ceil(ft/1.1);Jt<=Math.ceil(ft/1.1);Jt++){let Bt=St*1.1,F=Jt*1.1;if(Math.abs(Bt)>q+1.2||Math.abs(F)>ft+1.2)continue;let ge=me();Qt.z(rt(1.07,.3,1.07,.05),(St+Jt)%2?at[0]:at[1],Bt,-.17+(ge>.93?-.03:0),F,{v:.05,lijn:.35}),ge<.05&&Qt.z(rt(.5,.04,.1,.01),at[2],Bt+.1,0,F,{ry:ge*90,lijn:0})}Qt.z(On(Math.min(q,ft)*.62,.07,44,4),at[2],0,0,0,{rx:a,lijn:0});let yt=(St,Jt,Bt,F)=>{let ge=Math.round(Bt/1.05);for(let It=0;It<2;It++)for(let Ut=0;Ut<ge;Ut++){let R=(Ut+.5)/ge*Bt-Bt/2+0,S=.72;Qt.z(rt(Bt/ge*.97,S,.9+me()*.1,.09),[at[3],at[4],at[3]][me()*3|0],St+R*ne(F),.2+It*S,Jt-R*ht(F),{ry:F,v:.05})}};yt(0,ft+.85,2*q+2.6,0),yt(-q-.85,0,2*ft+.9,a),yt(q+.85,0,2*ft+.9,a);let oe=q-.55;yt(-q-.2+oe/2-.75,-ft-.85,oe+.9,0),yt(q+.2-oe/2+.75,-ft-.85,oe+.9,0),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(St=>{let Jt=St[0]*(q+.85),Bt=St[1]*(ft+.85);Qt.z(pe(.62,.74,2.2,8),at[3],Jt,.9,Bt,{v:.05,onder:at[4]}),Qt.z(rt(1.35,.3,1.35,.07),at[4],Jt,2.05,Bt),d.push({x:Jt,y:2.75,z:Bt})}),[-1.35,1.35].forEach(St=>{Qt.z(rt(.7,2.5,1,.12),"#3f8a68",St,1,-ft-.85,{v:.04,onder:"#245a48"}),Qt.z(se(.2,1),at[6],St,1.75,-ft-.32,{gloei:1})}),Qt.z(ke(se(.95,2),.05),"#4f9f78",0,2.5,-ft-.9,{s:[1.9,.75,1],onder:"#245a48"}),[-.62,.62].forEach(St=>{Qt.z(se(.24,1),"#ffcf3a",St,2.72,-ft-.16,{gloei:1}),Qt.z(rt(.07,.34,.08,.02),"#1a0f22",St,2.72,-ft+.07,{lijn:0}),Qt.z(sn(.13,.5,5),"#fff6de",St*.7,1.75,-ft-.18,{rx:le})});for(let St=0;St<14;St++){let Jt=me()*je,Bt=(me()-.5)*2*ft,F=me()<.5?-1:1;Qt.z(ke(se(.22+me()*.2,1),.05),at[4],F*(q+.22),.08,Bt,{v:.05})}u=m(Qt.klaar());let D=new cn;for(let St=-2;St<=2;St++)D.z(rt(.34,1.9,.24,.05),"#6a4226",St*.4,.85,0,{v:.05});[.35,1.4].forEach(St=>D.z(rt(2.1,.2,.34,.04),"#ffc233",0,St,.02)),p=m(D.klaar()),p.position.set(0,0,-ft-.85),p.open=0,d.forEach(St=>{St.s=new wr(v),St.s.scale.set(1.5,1.5,1),St.s.position.set(St.x,St.y,St.z),l.add(St.s)}),h.color.set(at[5]),c.color.set(at[5])}let A=52,b=10,_=new ye,w=new Float32Array(A*b*3),I=new Float32Array(A*b*3),E=new Float32Array(A*b*3),U=new Float32Array(A*b*3),B=[];for(let O=0;O<A-1;O++)for(let q=0;q<b;q++){let ft=O*b+q,at=O*b+(q+1)%b;B.push(ft,at,ft+b,at,at+b,ft+b)}_.setIndex(B),_.setAttribute("position",new Ie(w,3)),_.setAttribute("normal",new Ie(I,3)),_.setAttribute("sn",new Ie(I,3)),_.setAttribute("color",new Ie(E,3)),_.setAttribute("ex",new Ie(U,3));for(let O=0;O<A*b;O++)U[O*3+2]=1;let z=new Mt("#35b06a"),H=new Mt("#1d7a58"),Z=new Mt("#ffb52e"),tt=new Mt("#f4e6a0"),X=new Mt,lt=new Le(_,n),j=new Le(_,i);lt.castShadow=e,lt.frustumCulled=j.frustumCulled=!1,l.add(lt,j);let ct=new mn;{let O=new cn;O.z(ke(se(.56,2),.01),"#35b06a",0,.46,.08,{s:[1.05,.78,1.2],onder:"#1d7a58",zacht:1}),O.z(rt(.7,.32,.5,.13,.8),"#35b06a",0,.36,.6,{onder:"#1d7a58"}),[-1,1].forEach(q=>{O.z(se(.21,2),"#ffe27a",q*.3,.78,.3),O.z(se(.135,1),"#1a0f22",q*.31,.86,.36,{lijn:0}),O.z(se(.05,1),"#ffffff",q*.26,.97,.38,{lijn:0}),O.z(rt(.34,.1,.15,.03),"#14603c",q*.34,.93,.13,{rz:-q*.35,ry:q*.3}),O.z(se(.04,1),"#14503c",q*.12,.46,.85,{lijn:0})}),O.z(Ot(),"#ffb52e",0,.87,-.08,{rx:-a+.25}),O.z(On(.44,.12,18,6),"#d92a2a",0,.36,-.4,{rx:.2}),O.z(rt(.18,.1,.5,.03),"#d92a2a",.3,.4,-.72,{ry:-.5}),m(O.klaar(),ct)}function Ot(){let O=new Si;return O.moveTo(0,.34),O.lineTo(.2,0),O.lineTo(0,-.26),O.lineTo(-.2,0),new Ms(O,{depth:.05,bevelEnabled:!1})}let jt=(()=>{let O=new cn;return O.z(rt(.07,.04,.42,.01),"#e8344a",0,.32,1),[-1,1].forEach(q=>O.z(rt(.05,.04,.2,.01),"#e8344a",q*.06,.32,1.26,{ry:q*.5})),m(O.klaar(),ct)})();l.add(ct);let $={x:0,z:3,ri:le,v:0,len:4.6,spoor:[],bult:[],schud:0,doel:null,vast:0},et=[],Vt=[],Xt=new ye,ie=140,Pt=new Float32Array(ie*3),ae=new Float32Array(ie*3),Y=[];for(let O=0;O<ie;O++)Y.push({l:0}),Pt[O*3+1]=-99;Xt.setAttribute("position",new Ie(Pt,3)),Xt.setAttribute("color",new Ie(ae,3));let kt=new _s(Xt,new ks({size:.24,vertexColors:!0,transparent:!0}));kt.frustumCulled=!1,l.add(kt);let Et=0,De=(O,q,ft,at,Qt,yt)=>{for(let oe=0;oe<Qt;oe++){let D=Y[Et=(Et+1)%ie],St=me()*je,Jt=yt*(.4+me()*.7);X.set(Array.isArray(at)?at[me()*at.length|0]:at),Object.assign(D,{l:.45+me()*.4,x:O,y:q,z:ft,vx:ne(St)*Jt,vz:ht(St)*Jt,vy:2+me()*3.4}),ae[Et*3]=X.r,ae[Et*3+1]=X.g,ae[Et*3+2]=X.b}};function ut(){$.x=0,$.z=f.hz*.2,$.ri=le,$.v=0,$.doel=null,$.bult=[],$.spoor=[];for(let O=0;O<160;O++)$.spoor.push([$.x+ht(O*.09)*.25,$.z+O*.06])}function Dt(O){let q=O.breed||(O.beeld?1.9:O.tekst.length>1?Math.max(1.55,.62+O.tekst.length*.44):1.34),ft=O.beeld?1.9:1.34,at=new mn,Qt=new cn;Qt.z(rt(q,ft,.42,.13),O.kleur,0,0,0),m(Qt.klaar(),at);let yt=document.createElement("canvas"),oe=t?96:170;yt.width=Math.round(q*oe),yt.height=Math.round(ft*oe);let D=yt.getContext("2d");D.fillStyle=O.kleur,D.fillRect(0,0,yt.width,yt.height);let St=.1*oe,Jt=.17*oe,Bt=yt.width-2*St,F=yt.height-2*St;if(D.fillStyle="#fffaf0",D.beginPath(),D.moveTo(St+Jt,St),D.arcTo(St+Bt,St,St+Bt,St+F,Jt),D.arcTo(St+Bt,St+F,St,St+F,Jt),D.arcTo(St,St+F,St,St,Jt),D.arcTo(St,St,St+Bt,St,Jt),D.fill(),O.beeld){let Ut=Math.min(Bt,F)*.94,R=O.beeld.naturalWidth||O.beeld.width,S=O.beeld.naturalHeight||O.beeld.height,G=Math.min(Ut/R,Ut/S);D.drawImage(O.beeld,yt.width/2-R*G/2,yt.height/2-S*G/2,R*G,S*G)}else{D.fillStyle="#2a1838",D.textAlign="center",D.textBaseline="alphabetic";let Ut=F*(O.tekst.length>2?.6:.82);do D.font="700 "+Ut+"px Andika, sans-serif",Ut-=2;while(D.measureText(O.tekst).width>Bt*.9);D.fillText(O.tekst,yt.width/2,yt.height/2+Ut*.3)}let ge=new Ki(yt);ge.colorSpace=pn,t?(ge.generateMipmaps=!1,ge.minFilter=qe):ge.anisotropy=4;let It=new Le(new Un(q*.93,ft*.93),new Qn({map:ge}));return It.position.z=.222,at.add(It),at.rotation.x=-o,at.br=q,at}let vt={S:$,stenen:et,cam:r,bouw(O,q){q?y(O,6.6,3.9):y(O,4.1,5.5),ut(),vt.leeg()},begin:ut,leeg(){et.splice(0).forEach(O=>g(O.g))},vonk:De,A:()=>f,maat(O,q,ft,at){s.setPixelRatio(ft),s.setSize(O,q,!1),r.aspect=O/q,r.updateProjectionMatrix();let Qt=[],yt=new C,oe=new C;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(Jt=>Qt.push([Jt[0]*(f.hx+.75),Jt[1]*(f.hz+.55)]));let D=0,St=0;for(let Jt=8;Jt<60;Jt+=.3){for(let Bt=0;Bt<8;Bt++){oe.set(St,0,D),r.position.set(St,Jt*ht(o),D+Jt*ne(o)),r.lookAt(oe),r.updateMatrixWorld();let F=9,ge=-9,It=9,Ut=-9;Qt.forEach(st=>{yt.set(st[0],0,st[1]).project(r),F=Math.min(F,yt.x),ge=Math.max(ge,yt.x),It=Math.min(It,yt.y),Ut=Math.max(Ut,yt.y)});let R=at.x0+at.x1-1,S=1-(at.y0+at.y1),G=(F+ge)/2-R,pt=(It+Ut)/2-S;St+=G*Jt*.32*r.aspect,D-=pt*Jt*.36,vt.past=[ge-F,Ut-It]}if(vt.past[0]<=2*(at.x1-at.x0)&&vt.past[1]<=2*(at.y1-at.y0))break}},steen(O){let q=Dt(O);l.add(q);let ft=Object.assign({g:q,x:0,z:0,t:-(O.na||0),weg:0,wip:0,gloei:0},O);return q.position.set(ft.x,.6,ft.z),q.visible=!1,et.push(ft),ft},plek(O,q){let ft=null,at=-9,Qt=[];for(let yt=0,oe=0;yt<$.spoor.length&&oe<$.len;yt++)yt&&(oe+=he($.spoor[yt][0]-$.spoor[yt-1][0],$.spoor[yt][1]-$.spoor[yt-1][1])),yt%4===0&&Qt.push($.spoor[yt]);for(let yt=0;yt<90;yt++){let oe=(me()-.5)*2*(f.hx-O/2-.1),D=(me()-.5)*2*(f.hz-.95)+.1,St=Math.min(he(oe-$.x,D-$.z)-1.2,...et.filter(F=>!F.weg).map(F=>Math.max(Math.abs(F.x-oe)-(F.g.br+O)/2,Math.abs(F.z-D)*1.1-1.25)*1.6),3),Jt=he(oe-$.x-ht($.ri)*2,D-$.z-ne($.ri)*2),Bt=Math.min(St,Jt-.8,...Qt.map(F=>he(oe-F[0],D-F[1])-O/2-.75));Bt>at&&(at=Bt,ft=[oe,D])}return ft},grond(O,q){let ft=new Ks;ft.setFromCamera(new dt(O,q),r);let at=ft.ray,Qt=-(at.origin.y-.4)/at.direction.y;return[at.origin.x+at.direction.x*Qt,at.origin.z+at.direction.z*Qt]},scherm(O,q,ft){let at=new C(O,q,ft).project(r);return[at.x,at.y]},deur(O){p.wil=O?1:0},door:!1,uit(){vt.door=!0,$.doel=[0,-f.hz-3.4]},stap(O){if(x+=O,tn.tijd.value+=O,d.forEach((Bt,F)=>{let ge=1.5+.16*ht(x*9+F*2)+.08*ht(x*17+F);Bt.s.scale.set(ge*.92,ge*1.06,1)}),p&&(p.open=Ue(p.open,p.wil||0,Math.min(1,O*4)),p.position.y=-2.3*p.open),!$.stil){let F=5.1*($.doel?1:0);if($.doel){let Ut=$.doel[0]-$.x,R=$.doel[1]-$.z,S=he(Ut,R);if(S<.3)$.ri+=0,F=0,$.vinger||($.doel=null);else{let G=(Math.atan2(Ut,R)-$.ri)%je;G>le&&(G-=je),G<-le&&(G+=je);let pt=8.5*O;$.ri+=Fe(G,-pt,pt),F*=Fe(1.15-Math.abs(G)*.22,.55,1)*Fe(S/.9,.45,1)}}$.v=Ue($.v,F,Math.min(1,O*9));let ge=$.v*O;$.x+=ht($.ri)*ge,$.z+=ne($.ri)*ge,vt.door||($.x=Fe($.x,-f.hx+.1,f.hx-.1),$.z=Fe($.z,-f.hz+.15,f.hz-.1));let It=$.spoor[0];(!It||he(It[0]-$.x,It[1]-$.z)>.05)&&($.spoor.unshift([$.x,$.z]),$.spoor.length>420&&($.spoor.length=420))}$.schud>0&&($.schud-=O),ct.position.set($.x+($.schud>0?ht($.schud*40)*.1:0),.02+Math.abs(ht(x*7))*.03*$.v,$.z),ct.rotation.set(0,$.ri+($.schud>0?ht($.schud*30)*.35:ht(x*6)*.07*$.v/5),0);let q=x*.7%1;jt.scale.z=q<.16?1:.01,jt.visible=q<.16;let ft=$.spoor,at=0,Qt=0,yt=$.len/(A-1);$.bult=$.bult.filter(Bt=>(Bt.u+=O*7)<$.len+1);let oe=$.x-ht($.ri)*.2,D=$.z-ne($.ri)*.2,St=ht($.ri),Jt=ne($.ri);for(let Bt=0;Bt<A;Bt++){let F=.2+Bt*yt,ge=0,It=ft[ft.length-1][0],Ut=ft[ft.length-1][1],R=at,S=Qt;for(;R<ft.length-1;){let L=he(ft[R+1][0]-ft[R][0],ft[R+1][1]-ft[R][1]);if(S+L>=F){let Q=(F-S)/(L||1);It=Ue(ft[R][0],ft[R+1][0],Q),Ut=Ue(ft[R][1],ft[R+1][1],Q);break}S+=L,R++}at=R,Qt=S,R>=ft.length-1&&(It=oe-St*yt,Ut=D-Jt*yt);let G=oe-It,pt=D-Ut,st=he(G,pt)||1;Bt&&(St=G/st,Jt=pt/st),oe=It,D=Ut;let _t=Bt/(A-1),Tt=.42*Math.min(1,.82+_t*3)*Math.pow(1-_t,.42)+.015;$.bult.forEach(L=>{let Q=Math.abs(F-L.u);Q<.55&&(Tt+=.2*(1-Q/.55))});let nt=ht(x*7-Bt*.5)*.035*Math.min(1,$.v),it=It+-Jt*nt,bt=Ut+St*nt,te=Math.floor(Bt/3.2)%4===3;for(let L=0;L<b;L++){let Q=L/b*je,mt=ne(Q),At=ht(Q),Rt=(Bt*b+L)*3,Ht=-Jt*mt,_e=At,xt=St*mt;w[Rt]=it+Ht*Tt,w[Rt+1]=Tt*.92+_e*Tt,w[Rt+2]=bt+xt*Tt,I[Rt]=Ht,I[Rt+1]=_e,I[Rt+2]=xt;let Se=At<-.3?tt:te?Z:At<.25?H:z;E[Rt]=Se.r,E[Rt+1]=Se.g,E[Rt+2]=Se.b}}["position","normal","color","sn"].forEach(Bt=>{_.attributes[Bt].needsUpdate=!0});for(let Bt=et.length-1;Bt>=0;Bt--){let F=et[Bt];if(F.t+=O,F.t<0)continue;F.g.visible=!0;let ge=Fe(F.t/.4,0,1),Ut=1+2.7*Math.pow(ge-1,3)+1.7*Math.pow(ge-1,2),R=.6+.06*ht(x*2.3+F.x*2);if(F.weg){F.weg+=O;let S=Fe(F.weg/.22,0,1);if(Ut=1-S*.95,F.g.position.x=Ue(F.x,$.x+ht($.ri)*.5,S),F.g.position.z=Ue(F.z,$.z+ne($.ri)*.5,S),S>=1){g(F.g),et.splice(Bt,1);continue}}else F.vx&&(F.x=Fe(F.x+F.vx*O,-f.hx+F.g.br/2,f.hx-F.g.br/2),F.z=Fe(F.z+F.vz*O,-f.hz+.8,f.hz-.7),F.vx*=Math.pow(.01,O),F.vz*=Math.pow(.01,O),Math.abs(F.vx)+Math.abs(F.vz)<.1&&(F.vx=F.vz=0)),F.wip>0&&(F.wip-=O,R+=Math.abs(ht(F.wip*12))*.3*F.wip),F.gloei&&(Ut*=1.08+.09*ht(x*7),me()<O*12&&De(F.x+(me()-.5)*F.g.br,.9,F.z,["#ffe27a","#fff6c0"],1,.5)),F.g.position.set(F.x,R,F.z);if(F.g.scale.setScalar(Math.max(.001,Ut)),F.g.rotation.z=F.wip>0?ht(F.wip*26)*.16*F.wip:0,!F.weg&&ge>=1&&!$.stil&&!vt.door&&!(F.rust>x)){let S=Math.max(0,Math.abs(F.x-($.x+ht($.ri)*.42))-F.g.br/2+.12),G=Math.max(0,Math.abs(F.z-($.z+ne($.ri)*.42))-.42);if(he(S,G)<.36)if(vt.opHap?vt.opHap(F):!0)F.weg=.001,$.bult.push({u:0}),$.len=Math.min(9,$.len+.28),De(F.x,.9,F.z,[F.kleur,"#ffe27a","#ffffff"],16,2.4);else{F.wip=.7,F.rust=x+.9;let st=Math.atan2(F.x-$.x,F.z-$.z);F.vx=ht(st)*4.2,F.vz=ne(st)*4.2,$.schud=.45,$.doel=null,$.v=0,$.x-=ht($.ri)*.3,$.z-=ne($.ri)*.3}}}for(let Bt=0;Bt<ie;Bt++){let F=Y[Bt];F.l>0?(F.l-=O,F.vy-=12*O,F.x+=F.vx*O,F.y+=F.vy*O,F.z+=F.vz*O,F.y<.05&&(F.y=.05,F.vy*=-.4),Pt[Bt*3]=F.x,Pt[Bt*3+1]=F.y,Pt[Bt*3+2]=F.z):Pt[Bt*3+1]=-99}Xt.attributes.position.needsUpdate=!0,Xt.attributes.color.needsUpdate=!0},teken(){s.render(l,r)}};return vt}window.LS=window.LS||{};window.LS.Drie={maak:Q0,maakArena:ex,oud:!1};})();
