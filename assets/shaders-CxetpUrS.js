var ve=Object.defineProperty;var ge=(r,t,n)=>t in r?ve(r,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):r[t]=n;var h=(r,t,n)=>ge(r,typeof t!="symbol"?t+"":t,n);function _e(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var G={exports:{}},L={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var K;function xe(){if(K)return L;K=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(o,u,s){var a=null;if(s!==void 0&&(a=""+s),u.key!==void 0&&(a=""+u.key),"key"in u){s={};for(var l in u)l!=="key"&&(s[l]=u[l])}else s=u;return u=s.ref,{$$typeof:r,type:o,key:a,ref:u!==void 0?u:null,props:s}}return L.Fragment=t,L.jsx=n,L.jsxs=n,L}var ee;function Re(){return ee||(ee=1,G.exports=xe()),G.exports}var ue=Re(),Y={exports:{}},p={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var te;function Ee(){if(te)return p;te=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),s=Symbol.for("react.consumer"),a=Symbol.for("react.context"),l=Symbol.for("react.forward_ref"),_=Symbol.for("react.suspense"),x=Symbol.for("react.memo"),d=Symbol.for("react.lazy"),T=Symbol.for("react.activity"),b=Symbol.for("react.view_transition"),B=Symbol.iterator;function U(e){return e===null||typeof e!="object"?null:(e=B&&e[B]||e["@@iterator"],typeof e=="function"?e:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,w={};function P(e,i,c){this.props=e,this.context=i,this.refs=w,this.updater=c||C}P.prototype.isReactComponent={},P.prototype.setState=function(e,i){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,i,"setState")},P.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function H(){}H.prototype=P.prototype;function E(e,i,c){this.props=e,this.context=i,this.refs=w,this.updater=c||C}var z=E.prototype=new H;z.constructor=E,y(z,P.prototype),z.isPureReactComponent=!0;var j=Array.isArray;function I(){}var g={H:null,A:null,T:null,S:null},q=Object.prototype.hasOwnProperty;function D(e,i,c){var f=c.ref;return{$$typeof:r,type:e,key:i,ref:f!==void 0?f:null,props:c}}function ce(e,i){return D(e.type,i,e.props)}function $(e){return typeof e=="object"&&e!==null&&e.$$typeof===r}function fe(e){var i={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(c){return i[c]})}var k=/\/+/g;function N(e,i){return typeof e=="object"&&e!==null&&e.key!=null?fe(""+e.key):i.toString(36)}function he(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(I,I):(e.status="pending",e.then(function(i){e.status==="pending"&&(e.status="fulfilled",e.value=i)},function(i){e.status==="pending"&&(e.status="rejected",e.reason=i)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function V(e,i,c,f,m){var v=typeof e;(v==="undefined"||v==="boolean")&&(e=null);var R=!1;if(e===null)R=!0;else switch(v){case"bigint":case"string":case"number":R=!0;break;case"object":switch(e.$$typeof){case r:case t:R=!0;break;case d:return R=e._init,V(R(e._payload),i,c,f,m)}}if(R)return m=m(e),R=f===""?"."+N(e,0):f,j(m)?(c="",R!=null&&(c=R.replace(k,"$&/")+"/"),V(m,i,c,"",function(me){return me})):m!=null&&($(m)&&(m=ce(m,c+(m.key==null||e&&e.key===m.key?"":(""+m.key).replace(k,"$&/")+"/")+R)),i.push(m)),1;R=0;var M=f===""?".":f+":";if(j(e))for(var O=0;O<e.length;O++)f=e[O],v=M+N(f,O),R+=V(f,i,c,v,m);else if(O=U(e),typeof O=="function")for(e=O.call(e),O=0;!(f=e.next()).done;)f=f.value,v=M+N(f,O++),R+=V(f,i,c,v,m);else if(v==="object"){if(typeof e.then=="function")return V(he(e),i,c,f,m);throw i=String(e),Error("Objects are not valid as a React child (found: "+(i==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":i)+"). If you meant to render a collection of children, use an array instead.")}return R}function W(e,i,c){if(e==null)return e;var f=[],m=0;return V(e,f,"","",function(v){return i.call(c,v,m++)}),f}function pe(e){if(e._status===-1){var i=e._result,c=i();c.then(function(f){(e._status===0||e._status===-1)&&(e._status=1,e._result=f,c.status===void 0&&(c.status="fulfilled",c.value=f))},function(f){(e._status===0||e._status===-1)&&(e._status=2,e._result=f,c.status===void 0&&(c.status="rejected",c.reason=f))}),e._status===-1&&(e._status=0,e._result=c)}if(e._status===1)return e._result.default;throw e._result}var J=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Z(e){var i=g.T,c={};c.types=i!==null?i.types:null,g.T=c;try{var f=e(),m=g.S;m!==null&&m(c,f),typeof f=="object"&&f!==null&&typeof f.then=="function"&&f.then(I,J)}catch(v){J(v)}finally{i!==null&&c.types!==null&&(i.types=c.types),g.T=i}}function Q(e){var i=g.T;if(i!==null){var c=i.types;c===null?i.types=[e]:c.indexOf(e)===-1&&c.push(e)}else Z(Q.bind(null,e))}var de={map:W,forEach:function(e,i,c){W(e,function(){i.apply(this,arguments)},c)},count:function(e){var i=0;return W(e,function(){i++}),i},toArray:function(e){return W(e,function(i){return i})||[]},only:function(e){if(!$(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};return p.Activity=T,p.Children=de,p.Component=P,p.Fragment=n,p.Profiler=u,p.PureComponent=E,p.StrictMode=o,p.Suspense=_,p.ViewTransition=b,p.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=g,p.__COMPILER_RUNTIME={__proto__:null,c:function(e){return g.H.useMemoCache(e)}},p.addTransitionType=Q,p.cache=function(e){return function(){return e.apply(null,arguments)}},p.cacheSignal=function(){return null},p.cloneElement=function(e,i,c){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var f=y({},e.props),m=e.key;if(i!=null)for(v in i.key!==void 0&&(m=""+i.key),i)!q.call(i,v)||v==="key"||v==="__self"||v==="__source"||v==="ref"&&i.ref===void 0||(f[v]=i[v]);var v=arguments.length-2;if(v===1)f.children=c;else if(1<v){for(var R=Array(v),M=0;M<v;M++)R[M]=arguments[M+2];f.children=R}return D(e.type,m,f)},p.createContext=function(e){return e={$$typeof:a,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:s,_context:e},e},p.createElement=function(e,i,c){var f,m={},v=null;if(i!=null)for(f in i.key!==void 0&&(v=""+i.key),i)q.call(i,f)&&f!=="key"&&f!=="__self"&&f!=="__source"&&(m[f]=i[f]);var R=arguments.length-2;if(R===1)m.children=c;else if(1<R){for(var M=Array(R),O=0;O<R;O++)M[O]=arguments[O+2];m.children=M}if(e&&e.defaultProps)for(f in R=e.defaultProps,R)m[f]===void 0&&(m[f]=R[f]);return D(e,v,m)},p.createRef=function(){return{current:null}},p.forwardRef=function(e){return{$$typeof:l,render:e}},p.isValidElement=$,p.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:pe}},p.memo=function(e,i){return{$$typeof:x,type:e,compare:i===void 0?null:i}},p.startTransition=Z,p.unstable_useCacheRefresh=function(){return g.H.useCacheRefresh()},p.use=function(e){return g.H.use(e)},p.useActionState=function(e,i,c){return g.H.useActionState(e,i,c)},p.useCallback=function(e,i){return g.H.useCallback(e,i)},p.useContext=function(e){return g.H.useContext(e)},p.useDebugValue=function(){},p.useDeferredValue=function(e,i){return g.H.useDeferredValue(e,i)},p.useEffect=function(e,i){return g.H.useEffect(e,i)},p.useEffectEvent=function(e){return g.H.useEffectEvent(e)},p.useId=function(){return g.H.useId()},p.useImperativeHandle=function(e,i,c){return g.H.useImperativeHandle(e,i,c)},p.useInsertionEffect=function(e,i){return g.H.useInsertionEffect(e,i)},p.useLayoutEffect=function(e,i){return g.H.useLayoutEffect(e,i)},p.useMemo=function(e,i){return g.H.useMemo(e,i)},p.useOptimistic=function(e,i){return g.H.useOptimistic(e,i)},p.useReducer=function(e,i,c){return g.H.useReducer(e,i,c)},p.useRef=function(e){return g.H.useRef(e)},p.useState=function(e){return g.H.useState(e)},p.useSyncExternalStore=function(e,i,c){return g.H.useSyncExternalStore(e,i,c)},p.useTransition=function(){return g.H.useTransition()},p.version="19.3.1",p}var re;function ye(){return re||(re=1,Y.exports=Ee()),Y.exports}var A=ye();const Ge=_e(A),Se=`#version 300 es
precision mediump float;

layout(location = 0) in vec4 a_position;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_imageAspectRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;
uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

out vec2 v_objectUV;
out vec2 v_objectBoxSize;
out vec2 v_responsiveUV;
out vec2 v_responsiveBoxGivenSize;
out vec2 v_patternUV;
out vec2 v_patternBoxSize;
out vec2 v_imageUV;

vec3 getBoxSize(float boxRatio, vec2 givenBoxSize) {
  vec2 box = vec2(0.);
  // fit = none
  box.x = boxRatio * min(givenBoxSize.x / boxRatio, givenBoxSize.y);
  float noFitBoxWidth = box.x;
  if (u_fit == 1.) { // fit = contain
    box.x = boxRatio * min(u_resolution.x / boxRatio, u_resolution.y);
  } else if (u_fit == 2.) { // fit = cover
    box.x = boxRatio * max(u_resolution.x / boxRatio, u_resolution.y);
  }
  box.y = box.x / boxRatio;
  return vec3(box, noFitBoxWidth);
}

void main() {
  gl_Position = a_position;

  vec2 uv = gl_Position.xy * .5;
  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
  givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
  float r = u_rotation * 3.14159265358979323846 / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);


  // ===================================================

  float fixedRatio = 1.;
  vec2 fixedRatioBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );

  v_objectBoxSize = getBoxSize(fixedRatio, fixedRatioBoxGivenSize).xy;
  vec2 objectWorldScale = u_resolution.xy / v_objectBoxSize;

  v_objectUV = uv;
  v_objectUV *= objectWorldScale;
  v_objectUV += boxOrigin * (objectWorldScale - 1.);
  v_objectUV += graphicOffset;
  v_objectUV /= u_scale;
  v_objectUV = graphicRotation * v_objectUV;

  // ===================================================

  v_responsiveBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  float responsiveRatio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
  vec2 responsiveBoxSize = getBoxSize(responsiveRatio, v_responsiveBoxGivenSize).xy;
  vec2 responsiveBoxScale = u_resolution.xy / responsiveBoxSize;

  #ifdef ADD_HELPERS
  v_responsiveHelperBox = uv;
  v_responsiveHelperBox *= responsiveBoxScale;
  v_responsiveHelperBox += boxOrigin * (responsiveBoxScale - 1.);
  #endif

  v_responsiveUV = uv;
  v_responsiveUV *= responsiveBoxScale;
  v_responsiveUV += boxOrigin * (responsiveBoxScale - 1.);
  v_responsiveUV += graphicOffset;
  v_responsiveUV /= u_scale;
  v_responsiveUV.x *= responsiveRatio;
  v_responsiveUV = graphicRotation * v_responsiveUV;
  v_responsiveUV.x /= responsiveRatio;

  // ===================================================

  float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
  vec2 patternBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  patternBoxRatio = patternBoxGivenSize.x / patternBoxGivenSize.y;

  vec3 boxSizeData = getBoxSize(patternBoxRatio, patternBoxGivenSize);
  v_patternBoxSize = boxSizeData.xy;
  float patternBoxNoFitBoxWidth = boxSizeData.z;
  vec2 patternBoxScale = u_resolution.xy / v_patternBoxSize;

  v_patternUV = uv;
  v_patternUV += graphicOffset / patternBoxScale;
  v_patternUV += boxOrigin;
  v_patternUV -= boxOrigin / patternBoxScale;
  v_patternUV *= u_resolution.xy;
  v_patternUV /= u_pixelRatio;
  if (u_fit > 0.) {
    v_patternUV *= (patternBoxNoFitBoxWidth / v_patternBoxSize.x);
  }
  v_patternUV /= u_scale;
  v_patternUV = graphicRotation * v_patternUV;
  v_patternUV += boxOrigin / patternBoxScale;
  v_patternUV -= boxOrigin;
  // x100 is a default multiplier between vertex and fragmant shaders
  // we use it to avoid UV presision issues
  v_patternUV *= .01;

  // ===================================================

  vec2 imageBoxSize;
  if (u_fit == 1.) { // contain
    imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else if (u_fit == 2.) { // cover
    imageBoxSize.x = max(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else {
    imageBoxSize.x = min(10.0, 10.0 / u_imageAspectRatio * u_imageAspectRatio);
  }
  imageBoxSize.y = imageBoxSize.x / u_imageAspectRatio;
  vec2 imageBoxScale = u_resolution.xy / imageBoxSize;

  v_imageUV = uv;
  v_imageUV *= imageBoxScale;
  v_imageUV += boxOrigin * (imageBoxScale - 1.);
  v_imageUV += graphicOffset;
  v_imageUV /= u_scale;
  v_imageUV.x *= u_imageAspectRatio;
  v_imageUV = graphicRotation * v_imageUV;
  v_imageUV.x /= u_imageAspectRatio;

  v_imageUV += .5;
  v_imageUV.y = 1. - v_imageUV.y;
}`,ie=1920*1080*4;let Ae=class{constructor(t,n,o,u,s=0,a=0,l=2,_=ie,x=[]){h(this,"parentElement");h(this,"canvasElement");h(this,"gl");h(this,"program",null);h(this,"uniformLocations",{});h(this,"fragmentShader");h(this,"rafId",null);h(this,"lastRenderTime",0);h(this,"currentFrame",0);h(this,"speed",0);h(this,"currentSpeed",0);h(this,"providedUniforms");h(this,"mipmaps",[]);h(this,"hasBeenDisposed",!1);h(this,"resolutionChanged",!0);h(this,"textures",new Map);h(this,"minPixelRatio");h(this,"maxPixelCount");h(this,"isSafari",be());h(this,"uniformCache",{});h(this,"textureUnitMap",new Map);h(this,"initProgram",()=>{const t=Te(this.gl,Se,this.fragmentShader);t&&(this.program=t)});h(this,"setupPositionAttribute",()=>{const t=this.gl.getAttribLocation(this.program,"a_position"),n=this.gl.createBuffer();this.gl.bindBuffer(this.gl.ARRAY_BUFFER,n);const o=[-1,-1,1,-1,-1,1,-1,1,1,-1,1,1];this.gl.bufferData(this.gl.ARRAY_BUFFER,new Float32Array(o),this.gl.STATIC_DRAW),this.gl.enableVertexAttribArray(t),this.gl.vertexAttribPointer(t,2,this.gl.FLOAT,!1,0,0)});h(this,"setupUniforms",()=>{const t={u_time:this.gl.getUniformLocation(this.program,"u_time"),u_pixelRatio:this.gl.getUniformLocation(this.program,"u_pixelRatio"),u_resolution:this.gl.getUniformLocation(this.program,"u_resolution")};Object.entries(this.providedUniforms).forEach(([n,o])=>{if(t[n]=this.gl.getUniformLocation(this.program,n),o instanceof HTMLImageElement){const u=`${n}AspectRatio`;t[u]=this.gl.getUniformLocation(this.program,u)}}),this.uniformLocations=t});h(this,"renderScale",1);h(this,"parentWidth",0);h(this,"parentHeight",0);h(this,"parentDevicePixelWidth",0);h(this,"parentDevicePixelHeight",0);h(this,"devicePixelsSupported",!1);h(this,"resizeObserver",null);h(this,"setupResizeObserver",()=>{this.resizeObserver=new ResizeObserver(([t])=>{var n;if(t!=null&&t.borderBoxSize[0]){const o=(n=t.devicePixelContentBoxSize)==null?void 0:n[0];o!==void 0&&(this.devicePixelsSupported=!0,this.parentDevicePixelWidth=o.inlineSize,this.parentDevicePixelHeight=o.blockSize),this.parentWidth=t.borderBoxSize[0].inlineSize,this.parentHeight=t.borderBoxSize[0].blockSize}this.handleResize()}),this.resizeObserver.observe(this.parentElement)});h(this,"handleVisualViewportChange",()=>{var t;(t=this.resizeObserver)==null||t.disconnect(),this.setupResizeObserver()});h(this,"handleResize",()=>{let t=0,n=0;const o=Math.max(1,window.devicePixelRatio),u=(visualViewport==null?void 0:visualViewport.scale)??1;if(this.devicePixelsSupported){const d=Math.max(1,this.minPixelRatio/o);t=this.parentDevicePixelWidth*d*u,n=this.parentDevicePixelHeight*d*u}else{let d=Math.max(o,this.minPixelRatio)*u;if(this.isSafari){const T=we();d*=Math.max(1,T)}t=Math.round(this.parentWidth)*d,n=Math.round(this.parentHeight)*d}const s=Math.sqrt(this.maxPixelCount)/Math.sqrt(t*n),a=Math.min(1,s),l=Math.round(t*a),_=Math.round(n*a),x=l/Math.round(this.parentWidth);(this.canvasElement.width!==l||this.canvasElement.height!==_||this.renderScale!==x)&&(this.renderScale=x,this.canvasElement.width=l,this.canvasElement.height=_,this.resolutionChanged=!0,this.gl.viewport(0,0,this.gl.canvas.width,this.gl.canvas.height),this.render(performance.now()))});h(this,"render",t=>{if(this.hasBeenDisposed)return;if(this.program===null){console.warn("Tried to render before program or gl was initialized");return}const n=t-this.lastRenderTime;this.lastRenderTime=t,this.currentSpeed!==0&&(this.currentFrame+=n*this.currentSpeed),this.gl.clear(this.gl.COLOR_BUFFER_BIT),this.gl.useProgram(this.program),this.gl.uniform1f(this.uniformLocations.u_time,this.currentFrame*.001),this.resolutionChanged&&(this.gl.uniform2f(this.uniformLocations.u_resolution,this.gl.canvas.width,this.gl.canvas.height),this.gl.uniform1f(this.uniformLocations.u_pixelRatio,this.renderScale),this.resolutionChanged=!1),this.gl.drawArrays(this.gl.TRIANGLES,0,6),this.currentSpeed!==0?this.requestRender():this.rafId=null});h(this,"requestRender",()=>{this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=requestAnimationFrame(this.render)});h(this,"setTextureUniform",(t,n)=>{if(!n.complete||n.naturalWidth===0)throw new Error(`Paper Shaders: image for uniform ${t} must be fully loaded`);const o=this.textures.get(t);o&&this.gl.deleteTexture(o),this.textureUnitMap.has(t)||this.textureUnitMap.set(t,this.textureUnitMap.size);const u=this.textureUnitMap.get(t);this.gl.activeTexture(this.gl.TEXTURE0+u);const s=this.gl.createTexture();this.gl.bindTexture(this.gl.TEXTURE_2D,s),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,this.gl.RGBA,this.gl.UNSIGNED_BYTE,n),this.mipmaps.includes(t)&&(this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR));const a=this.gl.getError();if(a!==this.gl.NO_ERROR||s===null){console.error("Paper Shaders: WebGL error when uploading texture:",a);return}this.textures.set(t,s);const l=this.uniformLocations[t];if(l){this.gl.uniform1i(l,u);const _=`${t}AspectRatio`,x=this.uniformLocations[_];if(x){const d=n.naturalWidth/n.naturalHeight;this.gl.uniform1f(x,d)}}});h(this,"areUniformValuesEqual",(t,n)=>t===n?!0:Array.isArray(t)&&Array.isArray(n)&&t.length===n.length?t.every((o,u)=>this.areUniformValuesEqual(o,n[u])):!1);h(this,"setUniformValues",t=>{this.gl.useProgram(this.program),Object.entries(t).forEach(([n,o])=>{let u=o;if(o instanceof HTMLImageElement&&(u=`${o.src.slice(0,200)}|${o.naturalWidth}x${o.naturalHeight}`),this.areUniformValuesEqual(this.uniformCache[n],u))return;this.uniformCache[n]=u;const s=this.uniformLocations[n];if(!s){console.warn(`Uniform location for ${n} not found`);return}if(o instanceof HTMLImageElement)this.setTextureUniform(n,o);else if(Array.isArray(o)){let a=null,l=null;if(o[0]!==void 0&&Array.isArray(o[0])){const _=o[0].length;if(o.every(x=>x.length===_))a=o.flat(),l=_;else{console.warn(`All child arrays must be the same length for ${n}`);return}}else a=o,l=a.length;switch(l){case 2:this.gl.uniform2fv(s,a);break;case 3:this.gl.uniform3fv(s,a);break;case 4:this.gl.uniform4fv(s,a);break;case 9:this.gl.uniformMatrix3fv(s,!1,a);break;case 16:this.gl.uniformMatrix4fv(s,!1,a);break;default:console.warn(`Unsupported uniform array length: ${l}`)}}else typeof o=="number"?this.gl.uniform1f(s,o):typeof o=="boolean"?this.gl.uniform1i(s,o?1:0):console.warn(`Unsupported uniform type for ${n}: ${typeof o}`)})});h(this,"getCurrentFrame",()=>this.currentFrame);h(this,"setFrame",t=>{this.currentFrame=t,this.lastRenderTime=performance.now(),this.render(performance.now())});h(this,"setSpeed",(t=1)=>{this.speed=t,this.setCurrentSpeed(document.hidden?0:t)});h(this,"setCurrentSpeed",t=>{this.currentSpeed=t,this.rafId===null&&t!==0&&(this.lastRenderTime=performance.now(),this.rafId=requestAnimationFrame(this.render)),this.rafId!==null&&t===0&&(cancelAnimationFrame(this.rafId),this.rafId=null)});h(this,"setMaxPixelCount",(t=ie)=>{this.maxPixelCount=t,this.handleResize()});h(this,"setMinPixelRatio",(t=2)=>{this.minPixelRatio=t,this.handleResize()});h(this,"setUniforms",t=>{this.setUniformValues(t),this.providedUniforms={...this.providedUniforms,...t},this.render(performance.now())});h(this,"handleDocumentVisibilityChange",()=>{this.setCurrentSpeed(document.hidden?0:this.speed)});h(this,"dispose",()=>{this.hasBeenDisposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.gl&&this.program&&(this.textures.forEach(t=>{this.gl.deleteTexture(t)}),this.textures.clear(),this.gl.deleteProgram(this.program),this.program=null,this.gl.bindBuffer(this.gl.ARRAY_BUFFER,null),this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,null),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,null),this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,null),this.gl.getError()),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),visualViewport==null||visualViewport.removeEventListener("resize",this.handleVisualViewportChange),document.removeEventListener("visibilitychange",this.handleDocumentVisibilityChange),this.uniformLocations={},this.canvasElement.remove(),delete this.parentElement.paperShaderMount});if(t instanceof HTMLElement)this.parentElement=t;else throw new Error("Paper Shaders: parent element must be an HTMLElement");if(!document.querySelector("style[data-paper-shader]")){const b=document.createElement("style");b.innerHTML=Ue,b.setAttribute("data-paper-shader",""),document.head.prepend(b)}const d=document.createElement("canvas");this.canvasElement=d,this.parentElement.prepend(d),this.fragmentShader=n,this.providedUniforms=o,this.mipmaps=x,this.currentFrame=a,this.minPixelRatio=l,this.maxPixelCount=_;const T=d.getContext("webgl2",u);if(!T)throw new Error("Paper Shaders: WebGL is not supported in this browser");this.gl=T,this.initProgram(),this.setupPositionAttribute(),this.setupUniforms(),this.setUniformValues(this.providedUniforms),this.setupResizeObserver(),visualViewport==null||visualViewport.addEventListener("resize",this.handleVisualViewportChange),this.setSpeed(s),this.parentElement.setAttribute("data-paper-shader",""),this.parentElement.paperShaderMount=this,document.addEventListener("visibilitychange",this.handleDocumentVisibilityChange)}};function oe(r,t,n){const o=r.createShader(t);return o?(r.shaderSource(o,n),r.compileShader(o),r.getShaderParameter(o,r.COMPILE_STATUS)?o:(console.error("An error occurred compiling the shaders: "+r.getShaderInfoLog(o)),r.deleteShader(o),null)):null}function Te(r,t,n){const o=r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT),u=o?o.precision:null;u&&u<23&&(t=t.replace(/precision\s+(lowp|mediump)\s+float;/g,"precision highp float;"),n=n.replace(/precision\s+(lowp|mediump)\s+float/g,"precision highp float").replace(/\b(uniform|varying|attribute)\s+(lowp|mediump)\s+(\w+)/g,"$1 highp $3"));const s=oe(r,r.VERTEX_SHADER,t),a=oe(r,r.FRAGMENT_SHADER,n);if(!s||!a)return null;const l=r.createProgram();return l?(r.attachShader(l,s),r.attachShader(l,a),r.linkProgram(l),r.getProgramParameter(l,r.LINK_STATUS)?(r.detachShader(l,s),r.detachShader(l,a),r.deleteShader(s),r.deleteShader(a),l):(console.error("Unable to initialize the shader program: "+r.getProgramInfoLog(l)),r.deleteProgram(l),r.deleteShader(s),r.deleteShader(a),null)):null}const Ue=`@layer paper-shaders {
  :where([data-paper-shader]) {
    isolation: isolate;
    position: relative;

    & canvas {
      contain: strict;
      display: block;
      position: absolute;
      inset: 0;
      z-index: -1;
      width: 100%;
      height: 100%;
      border-radius: inherit;
      corner-shape: inherit;
    }
  }
}`;function be(){const r=navigator.userAgent.toLowerCase();return r.includes("safari")&&!r.includes("chrome")&&!r.includes("android")}function we(){const r=(visualViewport==null?void 0:visualViewport.scale)??1,t=(visualViewport==null?void 0:visualViewport.width)??window.innerWidth,n=window.innerWidth-document.documentElement.clientWidth,o=r*t+n,u=outerWidth/o,s=Math.round(100*u);return s%5===0?s/100:s===33?1/3:s===67?2/3:s===133?4/3:u}const Oe={fit:"contain",scale:1,rotation:0,offsetX:0,offsetY:0,originX:.5,originY:.5,worldWidth:0,worldHeight:0},Be={none:0,contain:1,cover:2},Ce=`
#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846
`,Pe=`
vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}
`,Me=`
  float hash21(vec2 p) {
    p = fract(p * vec2(0.3183099, 0.3678794)) + 0.1;
    p += dot(p, p + 19.19);
    return fract(p.x * p.y);
  }
`,ne={maxColorCount:10},ze=`#version 300 es
precision mediump float;

uniform float u_time;

uniform vec4 u_colors[${ne.maxColorCount}];
uniform float u_colorsCount;

uniform float u_distortion;
uniform float u_swirl;
uniform float u_grainMixer;
uniform float u_grainOverlay;

in vec2 v_objectUV;
out vec4 fragColor;

${Ce}
${Pe}
${Me}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float noise(vec2 n, vec2 seedOffset) {
  return valueNoise(n + seedOffset);
}

vec2 getPosition(int i, float t) {
  float a = float(i) * .37;
  float b = .6 + fract(float(i) / 3.) * .9;
  float c = .8 + fract(float(i + 1) / 4.);

  float x = sin(t * b + a);
  float y = cos(t * c + a * 1.5);

  return .5 + .5 * vec2(x, y);
}

void main() {
  vec2 uv = v_objectUV;
  uv += .5;
  vec2 grainUV = uv * 1000.;

  float grain = noise(grainUV, vec2(0.));
  float mixerGrain = .4 * u_grainMixer * (grain - .5);

  const float firstFrameOffset = 41.5;
  float t = .5 * (u_time + firstFrameOffset);

  float radius = smoothstep(0., 1., length(uv - .5));
  float center = 1. - radius;
  for (float i = 1.; i <= 2.; i++) {
    uv.x += u_distortion * center / i * sin(t + i * .4 * smoothstep(.0, 1., uv.y)) * cos(.2 * t + i * 2.4 * smoothstep(.0, 1., uv.y));
    uv.y += u_distortion * center / i * cos(t + i * 2. * smoothstep(.0, 1., uv.x));
  }

  vec2 uvRotated = uv;
  uvRotated -= vec2(.5);
  float angle = 3. * u_swirl * radius;
  uvRotated = rotate(uvRotated, -angle);
  uvRotated += vec2(.5);

  vec3 color = vec3(0.);
  float opacity = 0.;
  float totalWeight = 0.;

  for (int i = 0; i < ${ne.maxColorCount}; i++) {
    if (i >= int(u_colorsCount)) break;

    vec2 pos = getPosition(i, t) + mixerGrain;
    vec3 colorFraction = u_colors[i].rgb * u_colors[i].a;
    float opacityFraction = u_colors[i].a;

    float dist = length(uvRotated - pos);

    dist = pow(dist, 3.5);
    float weight = 1. / (dist + 1e-3);
    color += colorFraction * weight;
    opacity += opacityFraction * weight;
    totalWeight += weight;
  }

  color /= max(1e-4, totalWeight);
  opacity /= max(1e-4, totalWeight);

  float grainOverlay = valueNoise(rotate(grainUV, 1.) + vec2(3.));
  grainOverlay = mix(grainOverlay, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
  grainOverlay = pow(grainOverlay, 1.3);

  float grainOverlayV = grainOverlay * 2. - 1.;
  vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
  float grainOverlayStrength = u_grainOverlay * abs(grainOverlayV);
  grainOverlayStrength = pow(grainOverlayStrength, .8);
  color = mix(color, grainOverlayColor, .35 * grainOverlayStrength);

  opacity += .5 * grainOverlayStrength;
  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`;function Ie(r){if(Array.isArray(r))return r.length===4?r:r.length===3?[...r,1]:X;if(typeof r!="string")return X;let t,n,o,u=1;if(r.startsWith("#"))[t,n,o,u]=Ve(r);else if(r.startsWith("rgb"))[t,n,o,u]=Le(r);else if(r.startsWith("hsl"))[t,n,o,u]=je(He(r));else return console.error("Unsupported color format",r),X;return[F(t,0,1),F(n,0,1),F(o,0,1),F(u,0,1)]}function Ve(r){r=r.replace(/^#/,""),r.length===3&&(r=r.split("").map(s=>s+s).join("")),r.length===6&&(r=r+"ff");const t=parseInt(r.slice(0,2),16)/255,n=parseInt(r.slice(2,4),16)/255,o=parseInt(r.slice(4,6),16)/255,u=parseInt(r.slice(6,8),16)/255;return[t,n,o,u]}function Le(r){const t=r.match(/^rgba?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([0-9.]+))?\s*\)$/i);return t?[parseInt(t[1]??"0")/255,parseInt(t[2]??"0")/255,parseInt(t[3]??"0")/255,t[4]===void 0?1:parseFloat(t[4])]:[0,0,0,1]}function He(r){const t=r.match(/^hsla?\s*\(\s*(\d+)\s*,\s*(\d+)%\s*,\s*(\d+)%\s*(?:,\s*([0-9.]+))?\s*\)$/i);return t?[parseInt(t[1]??"0"),parseInt(t[2]??"0"),parseInt(t[3]??"0"),t[4]===void 0?1:parseFloat(t[4])]:[0,0,0,1]}function je(r){const[t,n,o,u]=r,s=t/360,a=n/100,l=o/100;let _,x,d;if(n===0)_=x=d=l;else{const T=(U,C,y)=>(y<0&&(y+=1),y>1&&(y-=1),y<.16666666666666666?U+(C-U)*6*y:y<.5?C:y<.6666666666666666?U+(C-U)*(.6666666666666666-y)*6:U),b=l<.5?l*(1+a):l+a-l*a,B=2*l-b;_=T(B,b,s+1/3),x=T(B,b,s),d=T(B,b,s-1/3)}return[_,x,d,u]}const F=(r,t,n)=>Math.min(Math.max(r,t),n),X=[0,0,0,1];function We(){if(typeof window>"u"){console.warn("Paper Shaders: can’t create an image on the server");return}const r=new Image;return r.src=Fe,r}const Fe="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";function De(r){const t=A.useRef(void 0),n=A.useCallback(o=>{const u=r.map(s=>{if(s!=null){if(typeof s=="function"){const a=s,l=a(o);return typeof l=="function"?l:()=>{a(null)}}return s.current=o,()=>{s.current=null}}});return()=>{u.forEach(s=>s==null?void 0:s())}},r);return A.useMemo(()=>r.every(o=>o==null)?null:o=>{t.current&&(t.current(),t.current=void 0),o!=null&&(t.current=n(o))},r)}function se(r){if(r.naturalWidth<1024&&r.naturalHeight<1024){if(r.naturalWidth<1||r.naturalHeight<1)return;const t=r.naturalWidth/r.naturalHeight;r.width=Math.round(t>1?1024*t:1024),r.height=Math.round(t>1?1024:1024/t)}}async function ae(r){const t={},n=[],o=s=>{try{return s.startsWith("/")||new URL(s),!0}catch{return!1}},u=s=>{try{return s.startsWith("/")?!1:new URL(s,window.location.origin).origin!==window.location.origin}catch{return!1}};return Object.entries(r).forEach(([s,a])=>{if(typeof a=="string"){if(!a){t[s]=We();return}if(!o(a)){console.warn(`Uniform "${s}" has invalid URL "${a}". Skipping image loading.`);return}const l=new Promise((_,x)=>{const d=new Image;u(a)&&(d.crossOrigin="anonymous"),d.onload=()=>{se(d),t[s]=d,_()},d.onerror=()=>{console.error(`Could not set uniforms. Failed to load image at ${a}`),x()},d.src=a});n.push(l)}else a instanceof HTMLImageElement&&se(a),t[s]=a}),await Promise.all(n),t}const le=A.forwardRef(function({fragmentShader:t,uniforms:n,webGlContextAttributes:o,speed:u=0,frame:s=0,width:a,height:l,minPixelRatio:_,maxPixelCount:x,mipmaps:d,style:T,...b},B){const[U,C]=A.useState(!1),y=A.useRef(null),w=A.useRef(null),P=A.useRef(o);A.useEffect(()=>((async()=>{const z=await ae(n);y.current&&!w.current&&(w.current=new Ae(y.current,t,z,P.current,u,s,_,x,d),C(!0))})(),()=>{var z;(z=w.current)==null||z.dispose(),w.current=null}),[t]),A.useEffect(()=>{let E=!1;return(async()=>{var I;const j=await ae(n);E||(I=w.current)==null||I.setUniforms(j)})(),()=>{E=!0}},[n,U]),A.useEffect(()=>{var E;(E=w.current)==null||E.setSpeed(u)},[u,U]),A.useEffect(()=>{var E;(E=w.current)==null||E.setMaxPixelCount(x)},[x,U]),A.useEffect(()=>{var E;(E=w.current)==null||E.setMinPixelRatio(_)},[_,U]),A.useEffect(()=>{var E;(E=w.current)==null||E.setFrame(s)},[s,U]);const H=De([y,B]);return ue.jsx("div",{ref:H,style:a!==void 0||l!==void 0?{width:typeof a=="string"&&isNaN(+a)===!1?+a:a,height:typeof l=="string"&&isNaN(+l)===!1?+l:l,...T}:T,...b})});le.displayName="ShaderMount";function $e(r,t){var n,o,u;for(const s in r){if(s==="colors"){const a=Array.isArray(r.colors),l=Array.isArray(t.colors);if(!a||!l){if(Object.is(r.colors,t.colors)===!1)return!1;continue}if(((n=r.colors)==null?void 0:n.length)!==((o=t.colors)==null?void 0:o.length)||!((u=r.colors)!=null&&u.every((_,x)=>{var d;return _===((d=t.colors)==null?void 0:d[x])})))return!1;continue}if(Object.is(r[s],t[s])===!1)return!1}return!0}const S={params:{...Oe,speed:1,frame:0,colors:["#e0eaff","#241d9a","#f75092","#9f50d3"],distortion:.8,swirl:.1,grainMixer:0,grainOverlay:0}},Xe=A.memo(function({speed:t=S.params.speed,frame:n=S.params.frame,colors:o=S.params.colors,distortion:u=S.params.distortion,swirl:s=S.params.swirl,grainMixer:a=S.params.grainMixer,grainOverlay:l=S.params.grainOverlay,fit:_=S.params.fit,rotation:x=S.params.rotation,scale:d=S.params.scale,originX:T=S.params.originX,originY:b=S.params.originY,offsetX:B=S.params.offsetX,offsetY:U=S.params.offsetY,worldWidth:C=S.params.worldWidth,worldHeight:y=S.params.worldHeight,...w}){const P={u_colors:o.map(Ie),u_colorsCount:o.length,u_distortion:u,u_swirl:s,u_grainMixer:a,u_grainOverlay:l,u_fit:Be[_],u_rotation:x,u_scale:d,u_offsetX:B,u_offsetY:U,u_originX:T,u_originY:b,u_worldWidth:C,u_worldHeight:y};return ue.jsx(le,{...w,speed:t,frame:n,fragmentShader:ze,uniforms:P})},$e);export{Xe as M,Ge as R,A as a,_e as g,ue as j,ye as r};
