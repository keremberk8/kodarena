const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AcademyView-C0D56IWC.js","assets/CodeEditor-B1ELXGSC.js","assets/rotate-ccw-DI2J5755.js","assets/plus-Dx-WOF1I.js","assets/lock-CvvC0IBY.js","assets/codeRunner-CabDUwxp.js","assets/zap-Caayw_Ji.js","assets/circle-help-1udrhlNX.js","assets/code-xml-Du4YPTCw.js","assets/chevron-right-8KXgNQ48.js","assets/PracticeView-DwU7Etqu.js","assets/chevron-up-DJy4FJDU.js","assets/GamesHub-D44n2eFI.js","assets/star-Cg9Js3LH.js","assets/castle-C885BQdL.js","assets/bomb-DnaLWYdo.js","assets/bug-CGxXtFEZ.js","assets/factory-DkPCLT3X.js","assets/BombDefusalGame-DLsX8ypw.js","assets/GameHowToPlayBar-C6YRZNvA.js","assets/heart-C29wTn3I.js","assets/pause-CjDMJU_b.js","assets/layers-C-SkfCkM.js","assets/RoboMazeGame-ILRu6BQR.js","assets/LevelTierFilterBar-B6uhz0-f.js","assets/fast-forward-CXyjA1Xf.js","assets/square-CfPrKo0F.js","assets/LogicCircuitsGame-CI9mo8io.js","assets/BugHunterGame-Bud9l7sW.js","assets/DataFactoryGame-DY0Lu2lb.js","assets/TowerDefenseGame-BedeuXQ_.js","assets/MultiplayerArena-uHokadoZ.js","assets/users-C9-Y2E7r.js","assets/mic-B7UnY6LB.js","assets/SandboxView-DTv58zdv.js","assets/save-CrSCzApI.js","assets/WinFormsStudio-BGBhZtP2.js","assets/sliders-vertical-Y0c2iZfj.js","assets/ArduinoStudio-BIH3v8os.js","assets/GitHubStudioView-N-WDYbD1.js","assets/user-CWv6LiL2.js","assets/search-DoMxLuX3.js","assets/AdminPanelView-ef3KcfHl.js","assets/upload-CtOvPqdF.js","assets/SettingsView-Bxyc7DCc.js","assets/CommunityView-CLbia_SR.js","assets/DirectMessagesView-CnT0QJns.js"])))=>i.map(i=>d[i]);
var lb=Object.defineProperty;var sb=(u,l,s)=>l in u?lb(u,l,{enumerable:!0,configurable:!0,writable:!0,value:s}):u[l]=s;var bd=(u,l,s)=>sb(u,typeof l!="symbol"?l+"":l,s);(function(){const l=document.createElement("link").relList;if(l&&l.supports&&l.supports("modulepreload"))return;for(const y of document.querySelectorAll('link[rel="modulepreload"]'))d(y);new MutationObserver(y=>{for(const p of y)if(p.type==="childList")for(const h of p.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&d(h)}).observe(document,{childList:!0,subtree:!0});function s(y){const p={};return y.integrity&&(p.integrity=y.integrity),y.referrerPolicy&&(p.referrerPolicy=y.referrerPolicy),y.crossOrigin==="use-credentials"?p.credentials="include":y.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function d(y){if(y.ep)return;y.ep=!0;const p=s(y);fetch(y.href,p)}})();function hf(u){return u&&u.__esModule&&Object.prototype.hasOwnProperty.call(u,"default")?u.default:u}var vd={exports:{}},Pr={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kk;function ob(){if(Kk)return Pr;Kk=1;var u=Symbol.for("react.transitional.element"),l=Symbol.for("react.fragment");function s(d,y,p){var h=null;if(p!==void 0&&(h=""+p),y.key!==void 0&&(h=""+y.key),"key"in y){p={};for(var A in y)A!=="key"&&(p[A]=y[A])}else p=y;return y=p.ref,{$$typeof:u,type:d,key:h,ref:y!==void 0?y:null,props:p}}return Pr.Fragment=l,Pr.jsx=s,Pr.jsxs=s,Pr}var Dk;function ub(){return Dk||(Dk=1,vd.exports=ob()),vd.exports}var o=ub(),xd={exports:{}},ze={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rk;function db(){if(Rk)return ze;Rk=1;var u=Symbol.for("react.transitional.element"),l=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),y=Symbol.for("react.profiler"),p=Symbol.for("react.consumer"),h=Symbol.for("react.context"),A=Symbol.for("react.forward_ref"),B=Symbol.for("react.suspense"),K=Symbol.for("react.memo"),N=Symbol.for("react.lazy"),b=Symbol.for("react.activity"),T=Symbol.for("react.view_transition"),Y=Symbol.iterator;function ve(g){return g===null||typeof g!="object"?null:(g=Y&&g[Y]||g["@@iterator"],typeof g=="function"?g:null)}var ye={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,q={};function U(g,D,Z){this.props=g,this.context=D,this.refs=q,this.updater=Z||ye}U.prototype.isReactComponent={},U.prototype.setState=function(g,D){if(typeof g!="object"&&typeof g!="function"&&g!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,g,D,"setState")},U.prototype.forceUpdate=function(g){this.updater.enqueueForceUpdate(this,g,"forceUpdate")};function L(){}L.prototype=U.prototype;function he(g,D,Z){this.props=g,this.context=D,this.refs=q,this.updater=Z||ye}var Se=he.prototype=new L;Se.constructor=he,M(Se,U.prototype),Se.isPureReactComponent=!0;var pe=Array.isArray;function P(){}var le={H:null,A:null,T:null,S:null},I=Object.prototype.hasOwnProperty;function Oe(g,D,Z){var C=Z.ref;return{$$typeof:u,type:g,key:D,ref:C!==void 0?C:null,props:Z}}function Ye(g,D){return Oe(g.type,D,g.props)}function Be(g){return typeof g=="object"&&g!==null&&g.$$typeof===u}function J(g){var D={"=":"=0",":":"=2"};return"$"+g.replace(/[=:]/g,function(Z){return D[Z]})}var re=/\/+/g;function Te(g,D){return typeof g=="object"&&g!==null&&g.key!=null?J(""+g.key):D.toString(36)}function V(g){switch(g.status){case"fulfilled":return g.value;case"rejected":throw g.reason;default:switch(typeof g.status=="string"?g.then(P,P):(g.status="pending",g.then(function(D){g.status==="pending"&&(g.status="fulfilled",g.value=D)},function(D){g.status==="pending"&&(g.status="rejected",g.reason=D)})),g.status){case"fulfilled":return g.value;case"rejected":throw g.reason}}throw g}function ne(g,D,Z,C,G){var ie=typeof g;(ie==="undefined"||ie==="boolean")&&(g=null);var _e=!1;if(g===null)_e=!0;else switch(ie){case"bigint":case"string":case"number":_e=!0;break;case"object":switch(g.$$typeof){case u:case l:_e=!0;break;case N:return _e=g._init,ne(_e(g._payload),D,Z,C,G)}}if(_e)return G=G(g),_e=C===""?"."+Te(g,0):C,pe(G)?(Z="",_e!=null&&(Z=_e.replace(re,"$&/")+"/"),ne(G,D,Z,"",function(H){return H})):G!=null&&(Be(G)&&(G=Ye(G,Z+(G.key==null||g&&g.key===G.key?"":(""+G.key).replace(re,"$&/")+"/")+_e)),D.push(G)),1;_e=0;var $=C===""?".":C+":";if(pe(g))for(var ue=0;ue<g.length;ue++)C=g[ue],ie=$+Te(C,ue),_e+=ne(C,D,Z,ie,G);else if(ue=ve(g),typeof ue=="function")for(g=ue.call(g),ue=0;!(C=g.next()).done;)C=C.value,ie=$+Te(C,ue++),_e+=ne(C,D,Z,ie,G);else if(ie==="object"){if(typeof g.then=="function")return ne(V(g),D,Z,C,G);throw D=String(g),Error("Objects are not valid as a React child (found: "+(D==="[object Object]"?"object with keys {"+Object.keys(g).join(", ")+"}":D)+"). If you meant to render a collection of children, use an array instead.")}return _e}function F(g,D,Z){if(g==null)return g;var C=[],G=0;return ne(g,C,"","",function(ie){return D.call(Z,ie,G++)}),C}function xe(g){if(g._status===-1){var D=g._result,Z=D();Z.then(function(C){(g._status===0||g._status===-1)&&(g._status=1,g._result=C,Z.status===void 0&&(Z.status="fulfilled",Z.value=C))},function(C){(g._status===0||g._status===-1)&&(g._status=2,g._result=C,Z.status===void 0&&(Z.status="rejected",Z.reason=C))}),g._status===-1&&(g._status=0,g._result=Z)}if(g._status===1)return g._result.default;throw g._result}var oe=typeof reportError=="function"?reportError:function(g){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var D=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof g=="object"&&g!==null&&typeof g.message=="string"?String(g.message):String(g),error:g});if(!window.dispatchEvent(D))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",g);return}console.error(g)};function se(g){var D=le.T,Z={};Z.types=D!==null?D.types:null,le.T=Z;try{var C=g(),G=le.S;G!==null&&G(Z,C),typeof C=="object"&&C!==null&&typeof C.then=="function"&&C.then(P,oe)}catch(ie){oe(ie)}finally{D!==null&&Z.types!==null&&(D.types=Z.types),le.T=D}}function Ae(g){var D=le.T;if(D!==null){var Z=D.types;Z===null?D.types=[g]:Z.indexOf(g)===-1&&Z.push(g)}else se(Ae.bind(null,g))}var Ue={map:F,forEach:function(g,D,Z){F(g,function(){D.apply(this,arguments)},Z)},count:function(g){var D=0;return F(g,function(){D++}),D},toArray:function(g){return F(g,function(D){return D})||[]},only:function(g){if(!Be(g))throw Error("React.Children.only expected to receive a single React element child.");return g}};return ze.Activity=b,ze.Children=Ue,ze.Component=U,ze.Fragment=s,ze.Profiler=y,ze.PureComponent=he,ze.StrictMode=d,ze.Suspense=B,ze.ViewTransition=T,ze.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=le,ze.__COMPILER_RUNTIME={__proto__:null,c:function(g){return le.H.useMemoCache(g)}},ze.addTransitionType=Ae,ze.cache=function(g){return function(){return g.apply(null,arguments)}},ze.cacheSignal=function(){return null},ze.cloneElement=function(g,D,Z){if(g==null)throw Error("The argument must be a React element, but you passed "+g+".");var C=M({},g.props),G=g.key;if(D!=null)for(ie in D.key!==void 0&&(G=""+D.key),D)!I.call(D,ie)||ie==="key"||ie==="__self"||ie==="__source"||ie==="ref"&&D.ref===void 0||(C[ie]=D[ie]);var ie=arguments.length-2;if(ie===1)C.children=Z;else if(1<ie){for(var _e=Array(ie),$=0;$<ie;$++)_e[$]=arguments[$+2];C.children=_e}return Oe(g.type,G,C)},ze.createContext=function(g){return g={$$typeof:h,_currentValue:g,_currentValue2:g,_threadCount:0,Provider:null,Consumer:null},g.Provider=g,g.Consumer={$$typeof:p,_context:g},g},ze.createElement=function(g,D,Z){var C,G={},ie=null;if(D!=null)for(C in D.key!==void 0&&(ie=""+D.key),D)I.call(D,C)&&C!=="key"&&C!=="__self"&&C!=="__source"&&(G[C]=D[C]);var _e=arguments.length-2;if(_e===1)G.children=Z;else if(1<_e){for(var $=Array(_e),ue=0;ue<_e;ue++)$[ue]=arguments[ue+2];G.children=$}if(g&&g.defaultProps)for(C in _e=g.defaultProps,_e)G[C]===void 0&&(G[C]=_e[C]);return Oe(g,ie,G)},ze.createRef=function(){return{current:null}},ze.forwardRef=function(g){return{$$typeof:A,render:g}},ze.isValidElement=Be,ze.lazy=function(g){return{$$typeof:N,_payload:{_status:-1,_result:g},_init:xe}},ze.memo=function(g,D){return{$$typeof:K,type:g,compare:D===void 0?null:D}},ze.startTransition=se,ze.unstable_useCacheRefresh=function(){return le.H.useCacheRefresh()},ze.use=function(g){return le.H.use(g)},ze.useActionState=function(g,D,Z){return le.H.useActionState(g,D,Z)},ze.useCallback=function(g,D){return le.H.useCallback(g,D)},ze.useContext=function(g){return le.H.useContext(g)},ze.useDebugValue=function(){},ze.useDeferredValue=function(g,D){return le.H.useDeferredValue(g,D)},ze.useEffect=function(g,D){return le.H.useEffect(g,D)},ze.useEffectEvent=function(g){return le.H.useEffectEvent(g)},ze.useId=function(){return le.H.useId()},ze.useImperativeHandle=function(g,D,Z){return le.H.useImperativeHandle(g,D,Z)},ze.useInsertionEffect=function(g,D){return le.H.useInsertionEffect(g,D)},ze.useLayoutEffect=function(g,D){return le.H.useLayoutEffect(g,D)},ze.useMemo=function(g,D){return le.H.useMemo(g,D)},ze.useOptimistic=function(g,D){return le.H.useOptimistic(g,D)},ze.useReducer=function(g,D,Z){return le.H.useReducer(g,D,Z)},ze.useRef=function(g){return le.H.useRef(g)},ze.useState=function(g){return le.H.useState(g)},ze.useSyncExternalStore=function(g,D,Z){return le.H.useSyncExternalStore(g,D,Z)},ze.useTransition=function(){return le.H.useTransition()},ze.version="19.3.1",ze}var Hk;function ic(){return Hk||(Hk=1,xd.exports=db()),xd.exports}var x=ic();const gf=hf(x);var zd={exports:{}},Ir={},Sd={exports:{}},Ad={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uk;function cb(){return Uk||(Uk=1,(function(u){function l(V,ne){var F=V.length;V.push(ne);e:for(;0<F;){var xe=F-1>>>1,oe=V[xe];if(0<y(oe,ne))V[xe]=ne,V[F]=oe,F=xe;else break e}}function s(V){return V.length===0?null:V[0]}function d(V){if(V.length===0)return null;var ne=V[0],F=V.pop();if(F!==ne){V[0]=F;e:for(var xe=0,oe=V.length,se=oe>>>1;xe<se;){var Ae=2*(xe+1)-1,Ue=V[Ae],g=Ae+1,D=V[g];if(0>y(Ue,F))g<oe&&0>y(D,Ue)?(V[xe]=D,V[g]=F,xe=g):(V[xe]=Ue,V[Ae]=F,xe=Ae);else if(g<oe&&0>y(D,F))V[xe]=D,V[g]=F,xe=g;else break e}}return ne}function y(V,ne){var F=V.sortIndex-ne.sortIndex;return F!==0?F:V.id-ne.id}if(u.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var p=performance;u.unstable_now=function(){return p.now()}}else{var h=Date,A=h.now();u.unstable_now=function(){return h.now()-A}}var B=[],K=[],N=1,b=null,T=3,Y=!1,ve=!1,ye=!1,M=!1,q=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function he(V){for(var ne=s(K);ne!==null;){if(ne.callback===null)d(K);else if(ne.startTime<=V)d(K),ne.sortIndex=ne.expirationTime,l(B,ne);else break;ne=s(K)}}function Se(V){if(ye=!1,he(V),!ve)if(s(B)!==null)ve=!0,pe||(pe=!0,Be());else{var ne=s(K);ne!==null&&Te(Se,ne.startTime-V)}}var pe=!1,P=-1,le=5,I=-1;function Oe(){return M?!0:!(u.unstable_now()-I<le)}function Ye(){if(M=!1,pe){var V=u.unstable_now();I=V;var ne=!0;try{e:{ve=!1,ye&&(ye=!1,U(P),P=-1),Y=!0;var F=T;try{a:{for(he(V),b=s(B);b!==null&&!(b.expirationTime>V&&Oe());){var xe=b.callback;if(typeof xe=="function"){b.callback=null,T=b.priorityLevel;var oe=xe(b.expirationTime<=V);if(V=u.unstable_now(),typeof oe=="function"){b.callback=oe,he(V),ne=!0;break a}b===s(B)&&d(B),he(V)}else d(B);b=s(B)}if(b!==null)ne=!0;else{var se=s(K);se!==null&&Te(Se,se.startTime-V),ne=!1}}break e}finally{b=null,T=F,Y=!1}ne=void 0}}finally{ne?Be():pe=!1}}}var Be;if(typeof L=="function")Be=function(){L(Ye)};else if(typeof MessageChannel<"u"){var J=new MessageChannel,re=J.port2;J.port1.onmessage=Ye,Be=function(){re.postMessage(null)}}else Be=function(){q(Ye,0)};function Te(V,ne){P=q(function(){V(u.unstable_now())},ne)}u.unstable_IdlePriority=5,u.unstable_ImmediatePriority=1,u.unstable_LowPriority=4,u.unstable_NormalPriority=3,u.unstable_Profiling=null,u.unstable_UserBlockingPriority=2,u.unstable_cancelCallback=function(V){V.callback=null},u.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):le=0<V?Math.floor(1e3/V):5},u.unstable_getCurrentPriorityLevel=function(){return T},u.unstable_next=function(V){switch(T){case 1:case 2:case 3:var ne=3;break;default:ne=T}var F=T;T=ne;try{return V()}finally{T=F}},u.unstable_requestPaint=function(){M=!0},u.unstable_runWithPriority=function(V,ne){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var F=T;T=V;try{return ne()}finally{T=F}},u.unstable_scheduleCallback=function(V,ne,F){var xe=u.unstable_now();switch(typeof F=="object"&&F!==null?(F=F.delay,F=typeof F=="number"&&0<F?xe+F:xe):F=xe,V){case 1:var oe=-1;break;case 2:oe=250;break;case 5:oe=1073741823;break;case 4:oe=1e4;break;default:oe=5e3}return oe=F+oe,V={id:N++,callback:ne,priorityLevel:V,startTime:F,expirationTime:oe,sortIndex:-1},F>xe?(V.sortIndex=F,l(K,V),s(B)===null&&V===s(K)&&(ye?(U(P),P=-1):ye=!0,Te(Se,F-xe))):(V.sortIndex=oe,l(B,V),ve||Y||(ve=!0,pe||(pe=!0,Be()))),V},u.unstable_shouldYield=Oe,u.unstable_wrapCallback=function(V){var ne=T;return function(){var F=T;T=ne;try{return V.apply(this,arguments)}finally{T=F}}}})(Ad)),Ad}var Gk;function mb(){return Gk||(Gk=1,Sd.exports=cb()),Sd.exports}var _d={exports:{}},Ca={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yk;function yb(){if(Yk)return Ca;Yk=1;var u=ic();function l(N){var b="https://react.dev/errors/"+N;if(1<arguments.length){b+="?args[]="+encodeURIComponent(arguments[1]);for(var T=2;T<arguments.length;T++)b+="&args[]="+encodeURIComponent(arguments[T])}return"Minified React error #"+N+"; visit "+b+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(){}var d={d:{f:s,r:function(){throw Error(l(522))},D:s,C:s,L:s,m:s,X:s,S:s,M:s},p:0,findDOMNode:null},y=Symbol.for("react.portal"),p=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function A(N,b,T){var Y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:y,key:Y==null?null:Y===h?h:""+Y,children:N,containerInfo:b,implementation:T}}var B=u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function K(N,b){if(N==="font")return"";if(typeof b=="string")return b==="use-credentials"?b:""}return Ca.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=d,Ca.browser=function(N){return{$$typeof:p,_reason:N}},Ca.createPortal=function(N,b){var T=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!b||b.nodeType!==1&&b.nodeType!==9&&b.nodeType!==11)throw Error(l(299));return A(N,b,null,T)},Ca.flushSync=function(N){var b=B.T,T=d.p;try{if(B.T=null,d.p=2,N)return N()}finally{B.T=b,d.p=T,d.d.f()}},Ca.preconnect=function(N,b){typeof N=="string"&&(b?(b=b.crossOrigin,b=typeof b=="string"?b==="use-credentials"?b:"":void 0):b=null,d.d.C(N,b))},Ca.prefetchDNS=function(N){typeof N=="string"&&d.d.D(N)},Ca.preinit=function(N,b){if(typeof N=="string"&&b&&typeof b.as=="string"){var T=b.as,Y=K(T,b.crossOrigin),ve=typeof b.integrity=="string"?b.integrity:void 0,ye=typeof b.fetchPriority=="string"?b.fetchPriority:void 0;T==="style"?d.d.S(N,typeof b.precedence=="string"?b.precedence:void 0,{crossOrigin:Y,integrity:ve,fetchPriority:ye}):T==="script"&&d.d.X(N,{crossOrigin:Y,integrity:ve,fetchPriority:ye,nonce:typeof b.nonce=="string"?b.nonce:void 0})}},Ca.preinitModule=function(N,b){if(typeof N=="string")if(typeof b=="object"&&b!==null){if(b.as==null||b.as==="script"){var T=K(b.as,b.crossOrigin);d.d.M(N,{crossOrigin:T,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0,fetchPriority:typeof b.fetchPriority=="string"?b.fetchPriority:void 0})}}else b==null&&d.d.M(N)},Ca.preload=function(N,b){if(typeof N=="string"&&typeof b=="object"&&b!==null&&typeof b.as=="string"){var T=b.as,Y=K(T,b.crossOrigin);d.d.L(N,T,{crossOrigin:Y,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0,type:typeof b.type=="string"?b.type:void 0,fetchPriority:typeof b.fetchPriority=="string"?b.fetchPriority:void 0,referrerPolicy:typeof b.referrerPolicy=="string"?b.referrerPolicy:void 0,imageSrcSet:typeof b.imageSrcSet=="string"?b.imageSrcSet:void 0,imageSizes:typeof b.imageSizes=="string"?b.imageSizes:void 0,media:typeof b.media=="string"?b.media:void 0})}},Ca.preloadModule=function(N,b){if(typeof N=="string")if(b){var T=K(b.as,b.crossOrigin);d.d.m(N,{as:typeof b.as=="string"&&b.as!=="script"?b.as:void 0,crossOrigin:T,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0,fetchPriority:typeof b.fetchPriority=="string"?b.fetchPriority:void 0})}else d.d.m(N)},Ca.requestFormReset=function(N){d.d.r(N)},Ca.unstable_batchedUpdates=function(N,b){return N(b)},Ca.useFormState=function(N,b,T){return B.H.useFormState(N,b,T)},Ca.useFormStatus=function(){return B.H.useHostTransitionStatus()},Ca.version="19.3.1",Ca}var Vk;function bf(){if(Vk)return _d.exports;Vk=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(l){console.error(l)}}return u(),_d.exports=yb(),_d.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qk;function pb(){if(qk)return Ir;qk=1;var u=mb(),l=ic(),s=bf();function d(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)a+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function y(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function p(e){for(var a=e,n=a;n&&!n.alternate;)a=n,(a.flags&4098)!==0&&(e=a.return),n=a.return;for(;a.return;)a=a.return;return a.tag===3?e:null}function h(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function A(e){if(e.tag===31){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function B(e){if(p(e)!==e)throw Error(d(188))}function K(e){var a=e.alternate;if(!a){if(a=p(e),a===null)throw Error(d(188));return a!==e?null:e}for(var n=e,i=a;;){var t=n.return;if(t===null)break;var r=t.alternate;if(r===null){if(i=t.return,i!==null){n=i;continue}break}if(t.child===r.child){for(r=t.child;r;){if(r===n)return B(t),e;if(r===i)return B(t),a;r=r.sibling}throw Error(d(188))}if(n.return!==i.return)n=t,i=r;else{for(var c=!1,m=t.child;m;){if(m===n){c=!0,n=t,i=r;break}if(m===i){c=!0,i=t,n=r;break}m=m.sibling}if(!c){for(m=r.child;m;){if(m===n){c=!0,n=r,i=t;break}if(m===i){c=!0,i=r,n=t;break}m=m.sibling}if(!c)throw Error(d(189))}}if(n.alternate!==i)throw Error(d(190))}if(n.tag!==3)throw Error(d(188));return n.stateNode.current===n?e:a}function N(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=N(e),a!==null)return a;e=e.sibling}return null}function b(e,a,n,i,t,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,t,r)||(e.tag!==22||e.memoizedState===null)&&(a||e.tag!==5&&e.tag!==27)&&b(e.child,a,n,i,t,r))return!0;e=e.sibling}return!1}function T(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Y(e){var a=!1;for(e=e.return;e!==null&&(e.tag===4&&(a=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return a}function ve(e){var a=[null,null],n=T(e);return n===null||ye(a,e,n.child,{foundSelf:!1}),a}function ye(e,a,n,i){for(;n!==null;){if(n===a)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&ye(e,a,n.child,i))return!0;n=n.sibling}return!1}function M(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(d(559))}}var q=null,U=null;function L(e,a,n){return e===n?!0:e===a?(q=e,!0):!1}function he(e,a,n){return e===n?(U=e,!1):e===a?(U!==null&&(q=e),!0):!1}function Se(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function pe(e,a,n){for(var i=0,t=e;t;t=n(t))i++;t=0;for(var r=a;r;r=n(r))t++;for(;0<i-t;)e=n(e),i--;for(;0<t-i;)a=n(a),t--;for(;i--;){if(e===a||a!==null&&e===a.alternate)return e;e=n(e),a=n(a)}return null}var P=Object.assign,le=Symbol.for("react.element"),I=Symbol.for("react.transitional.element"),Oe=Symbol.for("react.portal"),Ye=Symbol.for("react.fragment"),Be=Symbol.for("react.strict_mode"),J=Symbol.for("react.profiler"),re=Symbol.for("react.consumer"),Te=Symbol.for("react.context"),V=Symbol.for("react.forward_ref"),ne=Symbol.for("react.suspense"),F=Symbol.for("react.suspense_list"),xe=Symbol.for("react.memo"),oe=Symbol.for("react.lazy"),se=Symbol.for("react.activity"),Ae=Symbol.for("react.legacy_hidden"),Ue=Symbol.for("react.memo_cache_sentinel"),g=Symbol.for("react.view_transition"),D=Symbol.for("react.recoverable"),Z=Symbol.iterator;function C(e){return e===null||typeof e!="object"?null:(e=Z&&e[Z]||e["@@iterator"],typeof e=="function"?e:null)}var G=Symbol.for("react.client.reference");function ie(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===G?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ye:return"Fragment";case J:return"Profiler";case Be:return"StrictMode";case ne:return"Suspense";case F:return"SuspenseList";case se:return"Activity";case g:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Oe:return"Portal";case Te:return e.displayName||"Context";case re:return(e._context.displayName||"Context")+".Consumer";case V:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case xe:return a=e.displayName||null,a!==null?a:ie(e.type)||"Memo";case oe:a=e._payload,e=e._init;try{return ie(e(a))}catch{}}return null}var _e=Array.isArray,$=l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ue=s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,H={pending:!1,data:null,method:null,action:null},R=[],fe=-1;function ee(e){return{current:e}}function ke(e){0>fe||(e.current=R[fe],R[fe]=null,fe--)}function je(e,a){fe++,R[fe]=e.current,e.current=a}var ia=ee(null),Ja=ee(null),ta=ee(null),Za=ee(null);function cn(e,a){switch(je(ta,a),je(Ja,e),je(ia,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)&&(e=e.namespaceURI)?Pp(e):0;break;default:if(e=a.tagName,a=a.namespaceURI)a=Pp(a),e=Ip(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}ke(ia),je(ia,e)}function mn(){ke(ia),ke(Ja),ke(ta)}function $a(e){var a=e.memoizedState;a!==null&&(qt._currentValue=a.memoizedState,je(Za,e)),a=ia.current;var n=Ip(a,e.type);a!==n&&(je(Ja,e),je(ia,n))}function et(e){Ja.current===e&&(ke(ia),ke(Ja)),Za.current===e&&(ke(Za),qt._currentValue=H)}var at,Zr;function vn(e){if(at===void 0)try{throw Error()}catch(n){var a=n.stack.trim().match(/\n( *(at )?)/);at=a&&a[1]||"",Zr=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+at+e+Zr}var be=!1;function X(e,a){if(!e||be)return"";be=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(a){var O=function(){throw Error()};if(Object.defineProperty(O.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(O,[])}catch(W){var v=W}Reflect.construct(e,[],O)}else{try{O.call()}catch(W){v=W}O=!1;try{var w=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),O=!0,new e}finally{O&&(w!==void 0?Object.defineProperty(e.prototype,"props",w):delete e.prototype.props)}}}else{try{throw Error()}catch(W){v=W}(O=e())&&typeof O.catch=="function"&&O.catch(function(){})}}catch(W){if(W&&v&&typeof W.stack=="string")return[W.stack,v.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var t=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");t&&t.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=i.DetermineComponentFrameRoot(),c=r[0],m=r[1];if(c&&m){var k=c.split(`
`),S=m.split(`
`);for(t=i=0;i<k.length&&!k[i].includes("DetermineComponentFrameRoot");)i++;for(;t<S.length&&!S[t].includes("DetermineComponentFrameRoot");)t++;if(i===k.length||t===S.length)for(i=k.length-1,t=S.length-1;1<=i&&0<=t&&k[i]!==S[t];)t--;for(;1<=i&&0<=t;i--,t--)if(k[i]!==S[t]){if(i!==1||t!==1)do if(i--,t--,0>t||k[i]!==S[t]){var j=`
`+k[i].replace(" at new "," at ");return e.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",e.displayName)),j}while(1<=i&&0<=t);break}}}finally{be=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?vn(n):""}function de(e,a){switch(e.tag){case 26:case 27:case 5:return vn(e.type);case 16:return vn("Lazy");case 13:return e.child!==a&&a!==null?vn("Suspense Fallback"):vn("Suspense");case 19:return vn("SuspenseList");case 0:case 15:return X(e.type,!1);case 11:return X(e.type.render,!1);case 1:return X(e.type,!0);case 31:return vn("Activity");case 30:return vn("ViewTransition");default:return""}}function $e(e){try{var a="",n=null;do a+=de(e,n),n=e,e=e.return;while(e);return a}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var ja=Object.prototype.hasOwnProperty,Na=u.unstable_scheduleCallback,nt=u.unstable_cancelCallback,qs=u.unstable_shouldYield,Mn=u.unstable_requestPaint,pa=u.unstable_now,it=u.unstable_getCurrentPriorityLevel,Jt=u.unstable_ImmediatePriority,Zt=u.unstable_UserBlockingPriority,Kn=u.unstable_NormalPriority,$r=u.unstable_LowPriority,Ba=u.unstable_IdlePriority,la=u.log,sa=u.unstable_setDisableYieldValue,$n=null,wa=null;function ei(e){if(typeof la=="function"&&sa(e),wa&&typeof wa.setStrictMode=="function")try{wa.setStrictMode($n,e)}catch{}}var Ya=Math.clz32?Math.clz32:bh,hh=Math.log,gh=Math.LN2;function bh(e){return e>>>=0,e===0?32:31-(hh(e)/gh|0)|0}var el=256,al=262144,nl=4194304;function Ti(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function il(e,a,n){var i=e.pendingLanes;if(i===0)return 0;var t=0,r=e.suspendedLanes,c=e.pingedLanes;e=e.warmLanes;var m=i&134217727;return m!==0?(i=m&~r,i!==0?t=Ti(i):(c&=m,c!==0?t=Ti(c):n||(n=m&~e,n!==0&&(t=Ti(n))))):(m=i&~r,m!==0?t=Ti(m):c!==0?t=Ti(c):n||(n=i&~e,n!==0&&(t=Ti(n)))),t===0?0:a!==0&&a!==t&&(a&r)===0&&(r=t&-t,n=a&-a,r>=n||r===32&&(n&4194048)!==0)?a:t}function $t(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function hc(e,a){(a&8)!==0&&(a|=a&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=a;0<n;){var i=31-Ya(n),t=1<<i;a|=e[i],n&=~t}return a}function vh(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gc(){var e=nl;return nl<<=1,(nl&62914560)===0&&(nl=4194304),e}function Ps(e){for(var a=[],n=0;31>n;n++)a.push(e);return a}function er(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function xh(e,a,n,i,t,r){var c=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var m=e.entanglements,k=e.expirationTimes,S=e.hiddenUpdates;for(n=c&~n;0<n;){var j=31-Ya(n),O=1<<j;m[j]=0,k[j]=-1;var v=S[j];if(v!==null)for(S[j]=null,j=0;j<v.length;j++){var w=v[j];w!==null&&(w.lane&=-536870913)}n&=~O}i!==0&&bc(e,i,0),r!==0&&t===0&&e.tag!==0&&(e.suspendedLanes|=r&~(c&~a))}function bc(e,a,n){e.pendingLanes|=a,e.suspendedLanes&=~a;var i=31-Ya(a);e.entangledLanes|=a,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function vc(e,a){var n=e.entangledLanes|=a;for(e=e.entanglements;n;){var i=31-Ya(n),t=1<<i;t&a|e[i]&a&&(e[i]|=a),n&=~t}}function xc(e,a){var n=a&-a;return n=(n&42)!==0?1:Is(n),(n&(e.suspendedLanes|a))!==0?0:n}function Is(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Fs(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function zc(){var e=ue.p;return e!==0?e:(e=window.event,e===void 0?32:jk(e.type))}function Sc(e,a){var n=ue.p;try{return ue.p=e,a()}finally{ue.p=n}}var Dn=Math.random().toString(36).slice(2),va="__reactFiber$"+Dn,Ka="__reactProps$"+Dn,tt="__reactContainer$"+Dn,Ac="__reactEvents$"+Dn,zh="__reactListeners$"+Dn,Sh="__reactHandles$"+Dn,_c="__reactResources$"+Dn,ar="__reactMarker$"+Dn,tl="__reactLoad$"+Dn;function rl(e){delete e[va],delete e[Ka],delete e[zh],delete e[Sh]}function ji(e){var a;if(a=e[va])return a;for(var n=e.parentNode;n;){if(a=n[tt]||n[va]){if(n=a.alternate,a.child!==null||n!==null&&n.child!==null)for(e=uk(e);e!==null;){if(n=e[va])return n;e=uk(e)}return a}e=n,n=e.parentNode}return null}function rt(e){if(e=e[va]||e[tt]){var a=e.tag;if(a===5||a===6||a===13||a===31||a===26||a===27||a===3)return e}return null}function nr(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(d(33))}function lt(e){var a=e[_c];return a||(a=e[_c]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function fa(e){e[ar]=!0}function Cc(e){e[tl]=void 0}var wc=new Set,Tc={};function Ni(e,a){st(e,a),st(e+"Capture",a)}function st(e,a){for(Tc[e]=a,e=0;e<a.length;e++)wc.add(a[e])}var Ah=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),jc={},Nc={};function _h(e){return ja.call(Nc,e)?!0:ja.call(jc,e)?!1:Ah.test(e)?Nc[e]=!0:(jc[e]=!0,!1)}var He=!1;function Bc(){var e=He;return He=!1,e}function ll(e,a,n){if(_h(a))if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var i=a.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,n)}}function sl(e,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,n)}}function Rn(e,a,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(a,n,i)}}function Va(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ec(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function Ch(e,a,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,a);if(!e.hasOwnProperty(a)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var t=i.get,r=i.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return t.call(this)},set:function(c){n=""+c,r.call(this,c)}}),Object.defineProperty(e,a,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(c){n=""+c},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function Xs(e){if(!e._valueTracker){var a=Ec(e)?"checked":"value";e._valueTracker=Ch(e,a,""+e[a])}}function Lc(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var n=a.getValue(),i="";return e&&(i=Ec(e)?e.checked?"true":"false":e.value),e=i,e!==n?(a.setValue(e),!0):!1}var wh=/[\n"\\]/g;function en(e){return e.replace(wh,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function Qs(e,a,n,i,t,r,c,m){e.name="",c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.type=c:e.removeAttribute("type"),a!=null?c==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+Va(a)):e.value!==""+Va(a)&&(e.value=""+Va(a)):c!=="submit"&&c!=="reset"||e.removeAttribute("value"),a!=null?c==="number"&&e.value==a?Ws(e,Va(e.value)):Ws(e,Va(a)):n!=null?Ws(e,Va(n)):i!=null&&e.removeAttribute("value"),t==null&&r!=null&&(e.defaultChecked=!!r),t!=null&&(e.checked=t&&typeof t!="function"&&typeof t!="symbol"),m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?e.name=""+Va(m):e.removeAttribute("name")}function Oc(e,a,n,i,t,r,c,m){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),a!=null||n!=null){if(!(r!=="submit"&&r!=="reset"||a!=null)){Xs(e);return}n=n!=null?""+Va(n):"",a=a!=null?""+Va(a):n,m||a===e.value||(e.value=a),e.defaultValue=a}i=i??t,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=m?e.checked:!!i,e.defaultChecked=!!i,c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(e.name=c),Xs(e)}function Ws(e,a){e.defaultValue!==""+a&&(e.defaultValue=""+a)}function ot(e,a,n,i){if(e=e.options,a){a={};for(var t=0;t<n.length;t++)a["$"+n[t]]=!0;for(n=0;n<e.length;n++)t=a.hasOwnProperty("$"+e[n].value),e[n].selected!==t&&(e[n].selected=t),t&&i&&(e[n].defaultSelected=!0)}else{for(n=""+Va(n),a=null,t=0;t<e.length;t++){if(e[t].value===n){e[t].selected=!0,i&&(e[t].defaultSelected=!0);return}a!==null||e[t].disabled||(a=e[t])}a!==null&&(a.selected=!0)}}function Mc(e,a,n){if(a!=null&&(a=""+Va(a),a!==e.value&&(e.value=a),n==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=n!=null?""+Va(n):""}function Kc(e,a,n,i){if(a==null){if(i!=null){if(n!=null)throw Error(d(92));if(_e(i)){if(1<i.length)throw Error(d(93));i=i[0]}n=i}n==null&&(n=""),a=n}n=Va(a),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),Xs(e)}function ut(e,a){if(a){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=a;return}}e.textContent=a}var Th=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Dc(e,a,n){var i=a.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":i?e.setProperty(a,n):typeof n!="number"||n===0||Th.has(a)?a==="float"?e.cssFloat=n:e[a]=(""+n).trim():e[a]=n+"px"}function Rc(e,a,n){if(a!=null&&typeof a!="object")throw Error(d(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||a!=null&&a.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",He=!0);for(var t in a)i=a[t],a.hasOwnProperty(t)&&n[t]!==i&&(Dc(e,t,i),He=!0)}else for(var r in a)a.hasOwnProperty(r)&&Dc(e,r,a[r])}function Js(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var jh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Nh=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ol(e){return Nh.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function xn(){}var Zs=null;function $s(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var dt=null,ct=null;function Hc(e){var a=rt(e);if(a&&(e=a.stateNode)){var n=e[Ka]||null;e:switch(e=a.stateNode,a.type){case"input":if(Qs(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),a=n.name,n.type==="radio"&&a!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+en(""+a)+'"][type="radio"]'),a=0;a<n.length;a++){var i=n[a];if(i!==e&&i.form===e.form){var t=i[Ka]||null;if(!t)throw Error(d(90));Qs(i,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name)}}for(a=0;a<n.length;a++)i=n[a],i.form===e.form&&Lc(i)}break e;case"textarea":Mc(e,n.value,n.defaultValue);break e;case"select":a=n.value,a!=null&&ot(e,!!n.multiple,a,!1)}}}var eo=!1;function Uc(e,a,n){if(eo)return e(a,n);eo=!0;try{var i=e(a);return i}finally{if(eo=!1,(dt!==null||ct!==null)&&(os(),dt&&(a=dt,e=ct,ct=dt=null,Hc(a),e)))for(a=0;a<e.length;a++)Hc(e[a])}}function ir(e,a){var n=e.stateNode;if(n===null)return null;var i=n[Ka]||null;if(i===null)return null;n=i[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(d(231,a,typeof n));return n}var Hn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ao=!1;if(Hn)try{var tr={};Object.defineProperty(tr,"passive",{get:function(){ao=!0}}),window.addEventListener("test",tr,tr),window.removeEventListener("test",tr,tr)}catch{ao=!1}var ai=null,no=null,ul=null;function Gc(){if(ul)return ul;var e,a=no,n=a.length,i,t="value"in ai?ai.value:ai.textContent,r=t.length;for(e=0;e<n&&a[e]===t[e];e++);var c=n-e;for(i=1;i<=c&&a[n-i]===t[r-i];i++);return ul=t.slice(e,1<i?1-i:void 0)}function dl(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function cl(){return!0}function Yc(){return!1}function Ea(e){function a(n,i,t,r,c){this._reactName=n,this._targetInst=t,this.type=i,this.nativeEvent=r,this.target=c,this.currentTarget=null;for(var m in e)e.hasOwnProperty(m)&&(n=e[m],this[m]=n?n(r):r[m]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?cl:Yc,this.isPropagationStopped=Yc,this}return P(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=cl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=cl)},persist:function(){},isPersistent:cl}),a}var ni={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ml=Ea(ni),rr=P({},ni,{view:0,detail:0}),Bh=Ea(rr),io,to,lr,yl=P({},rr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:lo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==lr&&(lr&&e.type==="mousemove"?(io=e.screenX-lr.screenX,to=e.screenY-lr.screenY):to=io=0,lr=e),io)},movementY:function(e){return"movementY"in e?e.movementY:to}}),Vc=Ea(yl),Eh=P({},yl,{dataTransfer:0}),Lh=Ea(Eh),Oh=P({},rr,{relatedTarget:0}),ro=Ea(Oh),Mh=P({},ni,{animationName:0,elapsedTime:0,pseudoElement:0}),Kh=Ea(Mh),Dh=P({},ni,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Rh=Ea(Dh),Hh=P({},ni,{data:0}),qc=Ea(Hh),Uh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Gh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Yh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Vh(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=Yh[e])?!!a[e]:!1}function lo(){return Vh}var qh=P({},rr,{key:function(e){if(e.key){var a=Uh[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=dl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Gh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:lo,charCode:function(e){return e.type==="keypress"?dl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?dl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Ph=Ea(qh),Ih=P({},yl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Pc=Ea(Ih),Fh=P({},ni,{submitter:0}),Xh=Ea(Fh),Qh=P({},rr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:lo}),Wh=Ea(Qh),Jh=P({},ni,{propertyName:0,elapsedTime:0,pseudoElement:0}),Zh=Ea(Jh),$h=P({},yl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),e0=Ea($h),a0=P({},ni,{newState:0,oldState:0,source:0}),n0=Ea(a0),i0=[9,13,27,32],so=Hn&&"CompositionEvent"in window,sr=null;Hn&&"documentMode"in document&&(sr=document.documentMode);var t0=Hn&&"TextEvent"in window&&!sr,Ic=Hn&&(!so||sr&&8<sr&&11>=sr),Fc=" ",Xc=!1;function Qc(e,a){switch(e){case"keyup":return i0.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Wc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var mt=!1;function r0(e,a){switch(e){case"compositionend":return Wc(a);case"keypress":return a.which!==32?null:(Xc=!0,Fc);case"textInput":return e=a.data,e===Fc&&Xc?null:e;default:return null}}function l0(e,a){if(mt)return e==="compositionend"||!so&&Qc(e,a)?(e=Gc(),ul=no=ai=null,mt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return Ic&&a.locale!=="ko"?null:a.data;default:return null}}var s0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Jc(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!s0[e.type]:a==="textarea"}function Zc(e,a,n,i){dt?ct?ct.push(i):ct=[i]:dt=i,a=ps(a,"onChange"),0<a.length&&(n=new ml("onChange","change",null,n,i),e.push({event:n,listeners:a}))}var or=null,ur=null;function o0(e){Hp(e,0)}function pl(e){var a=nr(e);if(Lc(a))return e}function $c(e,a){if(e==="change")return a}var em=!1;if(Hn){var oo;if(Hn){var uo="oninput"in document;if(!uo){var am=document.createElement("div");am.setAttribute("oninput","return;"),uo=typeof am.oninput=="function"}oo=uo}else oo=!1;em=oo&&(!document.documentMode||9<document.documentMode)}function nm(){or&&(or.detachEvent("onpropertychange",im),ur=or=null)}function im(e){if(e.propertyName==="value"&&pl(ur)){var a=[];Zc(a,ur,e,$s(e)),Uc(o0,a)}}function u0(e,a,n){e==="focusin"?(nm(),or=a,ur=n,or.attachEvent("onpropertychange",im)):e==="focusout"&&nm()}function d0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return pl(ur)}function c0(e,a){if(e==="click")return pl(a)}function m0(e,a){if(e==="input"||e==="change")return pl(a)}function y0(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var qa=typeof Object.is=="function"?Object.is:y0;function dr(e,a){if(qa(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var n=Object.keys(e),i=Object.keys(a);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var t=n[i];if(!ja.call(a,t)||!qa(e[t],a[t]))return!1}return!0}function co(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function tm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function rm(e,a){var n=tm(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=a&&i>=a)return{node:n,offset:a-e};e=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=tm(n)}}function lm(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?lm(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function sm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=co(e.document);a instanceof e.HTMLIFrameElement;){try{var n=typeof a.contentWindow.location.href=="string"}catch{n=!1}if(n)e=a.contentWindow;else break;a=co(e.document)}return a}function mo(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var p0=Hn&&"documentMode"in document&&11>=document.documentMode,yt=null,yo=null,cr=null,po=!1;function om(e,a,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;po||yt==null||yt!==co(i)||(i=yt,"selectionStart"in i&&mo(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),cr&&dr(cr,i)||(cr=i,i=ps(yo,"onSelect"),0<i.length&&(a=new ml("onSelect","select",null,a,n),e.push({event:a,listeners:i}),a.target=yt)))}function Bi(e,a){var n={};return n[e.toLowerCase()]=a.toLowerCase(),n["Webkit"+e]="webkit"+a,n["Moz"+e]="moz"+a,n}var pt={animationend:Bi("Animation","AnimationEnd"),animationiteration:Bi("Animation","AnimationIteration"),animationstart:Bi("Animation","AnimationStart"),transitionrun:Bi("Transition","TransitionRun"),transitionstart:Bi("Transition","TransitionStart"),transitioncancel:Bi("Transition","TransitionCancel"),transitionend:Bi("Transition","TransitionEnd")},ko={},um={};Hn&&(um=document.createElement("div").style,"AnimationEvent"in window||(delete pt.animationend.animation,delete pt.animationiteration.animation,delete pt.animationstart.animation),"TransitionEvent"in window||delete pt.transitionend.transition);function Ei(e){if(ko[e])return ko[e];if(!pt[e])return e;var a=pt[e],n;for(n in a)if(a.hasOwnProperty(n)&&n in um)return ko[e]=a[n];return e}var dm=Ei("animationend"),cm=Ei("animationiteration"),mm=Ei("animationstart"),k0=Ei("transitionrun"),f0=Ei("transitionstart"),h0=Ei("transitioncancel"),ym=Ei("transitionend"),pm=new Map,fo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");fo.push("scrollEnd");function yn(e,a){pm.set(e,a),Ni(a,[e])}var g0=0;function Un(e,a){if(e.name!=null&&e.name!=="auto")return e.name;if(a.autoName!==null)return a.autoName;e=hn.identifierPrefix;var n=g0++;return e="_"+e+"t_"+n.toString(32)+"_",a.autoName=e}function km(e){if(e==null||typeof e=="string")return e;var a=null,n=Ot;if(n!==null)for(var i=0;i<n.length;i++){var t=e[n[i]];if(t!=null){if(t==="none")return"none";a=a==null?t:a+(" "+t)}}return a??e.default}function Gn(e,a){return e=km(e),a=km(a),a==null?e==="auto"?null:e:a==="auto"?null:a}var kl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},an=[],kt=0,ho=0;function fl(){for(var e=kt,a=ho=kt=0;a<e;){var n=an[a];an[a++]=null;var i=an[a];an[a++]=null;var t=an[a];an[a++]=null;var r=an[a];if(an[a++]=null,i!==null&&t!==null){var c=i.pending;c===null?t.next=t:(t.next=c.next,c.next=t),i.pending=t}r!==0&&fm(n,t,r)}}function hl(e,a,n,i){an[kt++]=e,an[kt++]=a,an[kt++]=n,an[kt++]=i,ho|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function go(e,a,n,i){return hl(e,a,n,i),gl(e)}function Li(e,a){return hl(e,null,null,a),gl(e)}function fm(e,a,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var t=!1,r=e.return;r!==null;)r.childLanes|=n,i=r.alternate,i!==null&&(i.childLanes|=n),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(t=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,t&&a!==null&&(t=31-Ya(n),e=r.hiddenUpdates,i=e[t],i===null?e[t]=[a]:i.push(a),a.lane=n|536870912),r):null}function gl(e){if(50<Lr)throw Lr=0,ss=null,Error(d(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var ft={};function b0(e,a,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Da(e,a,n,i){return new b0(e,a,n,i)}function bo(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Yn(e,a){var n=e.alternate;return n===null?(n=Da(e.tag,a,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=a,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,a=e.dependencies,n.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function hm(e,a){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,a=n.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function bl(e,a,n,i,t,r){var c=0;if(i=e,typeof i=="function")bo(i)&&(c=1);else if(typeof i=="string")c=Fg(e,n,ia.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(i){case se:return e=Da(31,n,a,t),e.elementType=se,e.lanes=r,e;case Ye:return Oi(n.children,t,r,a);case Be:c=8,t|=24;break;case J:return e=Da(12,n,a,t|2),e.elementType=J,e.lanes=r,e;case ne:return e=Da(13,n,a,t),e.elementType=ne,e.lanes=r,e;case F:return e=Da(19,n,a,t),e.elementType=F,e.lanes=r,e;case Ae:case g:return e=t|32,e=Da(30,n,a,e),e.elementType=g,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case Te:c=10;break e;case re:c=9;break e;case V:c=11;break e;case xe:c=14;break e;case oe:c=16,i=null;break e}c=29,n=Error(d(130,e===null?"null":typeof e,"")),i=null}return a=Da(c,n,a,t),a.elementType=e,a.type=i,a.lanes=r,a}function Oi(e,a,n,i){return e=Da(7,e,i,a),e.lanes=n,e}function vo(e,a,n){return e=Da(6,e,null,a),e.lanes=n,e}function gm(e){var a=Da(18,null,null,0);return a.stateNode=e,a}function xo(e,a,n){return a=Da(4,e.children!==null?e.children:[],e.key,a),a.lanes=n,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var bm=new WeakMap;function nn(e,a){if(typeof e=="object"&&e!==null){var n=bm.get(e);return n!==void 0?n:(a={value:e,source:a,stack:$e(a)},bm.set(e,a),a)}return{value:e,source:a,stack:$e(a)}}var ht=[],gt=0,vl=null,mr=0,tn=[],rn=0,ii=null,zn=1,Sn="";function Vn(e,a){ht[gt++]=mr,ht[gt++]=vl,vl=e,mr=a}function vm(e,a,n){tn[rn++]=zn,tn[rn++]=Sn,tn[rn++]=ii,ii=e;var i=zn;e=Sn;var t=32-Ya(i)-1;i&=~(1<<t),n+=1;var r=32-Ya(a)+t;if(30<r){var c=t-t%5;r=(i&(1<<c)-1).toString(32),i>>=c,t-=c,zn=1<<32-Ya(a)+t|n<<t|i,Sn=r+e}else zn=1<<r|n<<t|i,Sn=e}function xl(e){e.return!==null&&(Vn(e,1),vm(e,1,0))}function zo(e){for(;e===vl;)vl=ht[--gt],ht[gt]=null,mr=ht[--gt],ht[gt]=null;for(;e===ii;)ii=tn[--rn],tn[rn]=null,Sn=tn[--rn],tn[rn]=null,zn=tn[--rn],tn[rn]=null}function xm(e,a){tn[rn++]=zn,tn[rn++]=Sn,tn[rn++]=ii,zn=a.id,Sn=a.overflow,ii=e}var ha=null,We=null,Ne=!1,ti=null,ln=!1,So=Error(d(519));function ri(e){var a=Error(d(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw yr(nn(a,e)),So}function zm(e){var a=e.stateNode,n=e.type,i=e.memoizedProps;switch(a[va]=e,a[Ka]=i,n){case"dialog":Le("cancel",a),Le("close",a);break;case"iframe":case"object":case"embed":Le("load",a);break;case"video":case"audio":for(n=0;n<Mr.length;n++)Le(Mr[n],a);break;case"source":Le("error",a);break;case"img":case"image":case"link":Le("error",a),Le("load",a);break;case"details":Le("toggle",a);break;case"input":Le("invalid",a),Oc(a,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":Le("invalid",a);break;case"textarea":Le("invalid",a),Kc(a,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||a.textContent===""+n||i.suppressHydrationWarning===!0||Vp(a.textContent,n)?(i.popover!=null&&(Le("beforetoggle",a),Le("toggle",a)),i.onScroll!=null&&Le("scroll",a),i.onScrollEnd!=null&&Le("scrollend",a),i.onClick!=null&&(a.onclick=xn),a=!0):a=!1,a||ri(e,!0)}function zl(e){for(ha=e.return;ha;)switch(ha.tag){case 5:case 31:case 13:ln=!1;return;case 27:case 3:ln=!0;return;default:ha=ha.return}}function bt(e){if(e!==ha)return!1;if(!Ne)return zl(e),Ne=!0,!1;var a=e.tag,n;if((n=a!==3&&a!==27)&&((n=a===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||$u(e.type,e.memoizedProps)),n=!n),n&&We&&ri(e),zl(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));We=ok(e)}else if(a===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));We=ok(e)}else a===27?(a=We,xi(e.type)?(e=od,od=null,We=e):We=a):We=ha?on(e.stateNode.nextSibling):null;return!0}function Mi(){We=ha=null,Ne=!1}function Ao(){var e=ti;return e!==null&&(Ua===null?Ua=e:Ua.push.apply(Ua,e),ti=null),e}function yr(e){ti===null?ti=[e]:ti.push(e)}var _o=ee(null),Ki=null,qn=null;function li(e,a,n){je(_o,a._currentValue),a._currentValue=n}function Pn(e){e._currentValue=_o.current,ke(_o)}function Sl(e,a,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,i!==null&&(i.childLanes|=a)):i!==null&&(i.childLanes&a)!==a&&(i.childLanes|=a),e===n)break;e=e.return}}function Co(e,a,n,i){var t=e.child;for(t!==null&&(t.return=e);t!==null;){var r=t.dependencies;if(r!==null){var c=t.child;r=r.firstContext;e:for(;r!==null;){var m=r;r=t;for(var k=0;k<a.length;k++)if(m.context===a[k]){r.lanes|=n,m=r.alternate,m!==null&&(m.lanes|=n),Sl(r.return,n,e),i||(c=null);break e}r=m.next}}else if(t.tag===18){if(c=t.return,c===null)throw Error(d(341));c.lanes|=n,r=c.alternate,r!==null&&(r.lanes|=n),Sl(c,n,e),c=null}else t.tag===13&&t.memoizedState!==null&&t.memoizedState.dehydrated===null?(t.lanes|=n,c=t.alternate,c!==null&&(c.lanes|=n),Sl(t.return,n,e),c=t.child,c=c!==null?c.sibling:null):c=t.child;if(c!==null)c.return=t;else for(c=t;c!==null;){if(c===e){c=null;break}if(t=c.sibling,t!==null){t.return=c.return,c=t;break}c=c.return}t=c}}function Di(e,a,n,i){e=null;for(var t=a,r=!1;t!==null;){if(!r){if((t.flags&524288)!==0)r=!0;else if((t.flags&262144)!==0)break}if(t.tag===10){var c=t.alternate;if(c===null)throw Error(d(387));if(c=c.memoizedProps,c!==null){var m=t.type;qa(t.pendingProps.value,c.value)||(e!==null?e.push(m):e=[m])}}else if(t===Za.current){if(c=t.alternate,c===null)throw Error(d(387));c.memoizedState.memoizedState!==t.memoizedState.memoizedState&&(e!==null?e.push(qt):e=[qt])}t=t.return}return e!==null&&Co(a,e,n,i),a.flags|=262144,e!==null}function Al(e){for(e=e.firstContext;e!==null;){if(!qa(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ri(e){Ki=e,qn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function xa(e){return Sm(Ki,e)}function _l(e,a){return Ki===null&&Ri(e),Sm(e,a)}function Sm(e,a){var n=a._currentValue;if(a={context:a,memoizedValue:n,next:null},qn===null){if(e===null)throw Error(d(308));qn=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else qn=qn.next=a;return n}var v0=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){a.aborted=!0,e.forEach(function(n){return n()})}},x0=u.unstable_scheduleCallback,z0=u.unstable_NormalPriority,oa={$$typeof:Te,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function wo(){return{controller:new v0,data:new Map,refCount:0}}function pr(e){e.refCount--,e.refCount===0&&x0(z0,function(){e.controller.abort()})}function Am(e,a){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<a.length;e++){var i=a[e];n.indexOf(i)===-1&&n.push(i)}}}var kr=null;function S0(e){var a=e.transitionTypes;return e.transitionTypes=null,a}var fr=null,To=0,Hi=0,vt=null;function A0(e,a){if(fr===null){var n=fr=[];To=0,Hi=qu(),vt={status:"pending",value:void 0,then:function(i){n.push(i)}}}return To++,a.then(_m,_m),a}function _m(){if(--To===0&&(kr=null,fr!==null)){vt!==null&&(vt.status="fulfilled");var e=fr;fr=null,Hi=0,vt=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function _0(e,a){var n=[],i={status:"pending",value:null,reason:null,then:function(t){n.push(t)}};return e.then(function(){i.status="fulfilled",i.value=a;for(var t=0;t<n.length;t++)(0,n[t])(a)},function(t){for(i.status="rejected",i.reason=t,t=0;t<n.length;t++)(0,n[t])(void 0)}),i}var Cm=$.S;$.S=function(e,a){if(gp=pa(),typeof a=="object"&&a!==null&&typeof a.then=="function"&&A0(e,a),kr!==null)for(var n=Rt;n!==null;)Am(n,kr),n=n.next;if(n=e.types,n!==null){for(var i=Rt;i!==null;)Am(i,n),i=i.next;if(Hi!==0){i=kr,i===null&&(i=kr=[]);for(var t=0;t<n.length;t++){var r=n[t];i.indexOf(r)===-1&&i.push(r)}}}Cm!==null&&Cm(e,a)};var Ui=ee(null);function jo(){var e=Ui.current;return e!==null?e:Xe.pooledCache}function Cl(e,a){a===null?je(Ui,Ui.current):je(Ui,a.pool)}function wm(){var e=jo();return e===null?null:{parent:oa._currentValue,pool:e}}var xt=Error(d(460)),No=Error(d(474)),wl=Error(d(542)),Tl={then:function(){}};function Tm(e){return e=e.status,e==="fulfilled"||e==="rejected"}function jm(e,a,n){switch(n=e[n],n===void 0?e.push(a):n!==a&&(a.then(xn,xn),a=n),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,Bm(e),e===void 0&&!("reason"in a)?Error(d(600)):e;default:if(typeof a.status=="string")a.then(xn,xn);else{if(e=Xe,e!==null&&100<e.shellSuspendCounter)throw Error(d(482));e=a,e.status="pending",e.then(function(i){if(a.status==="pending"){var t=a;t.status="fulfilled",t.value=i}},function(i){if(a.status==="pending"){var t=a;t.status="rejected",t.reason=i}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,Bm(e),e}throw Yi=a,xt}}function Gi(e){try{var a=e._init;return a(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Yi=n,xt):n}}var Yi=null;function Nm(){if(Yi===null)throw Error(d(459));var e=Yi;return Yi=null,e}function Bm(e){if(e===xt||e===wl)throw Error(d(483))}var zt=null,hr=0;function jl(e){var a=hr;return hr+=1,zt===null&&(zt=[]),jm(zt,e,a)}function si(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function Nl(e,a){throw a.$$typeof===le?Error(d(525)):(e=Object.prototype.toString.call(a),Error(d(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)))}function Em(e){function a(z,f){if(e){var _=z.deletions;_===null?(z.deletions=[f],z.flags|=16):_.push(f)}}function n(z,f){if(!e)return null;for(;f!==null;)a(z,f),f=f.sibling;return null}function i(z){for(var f=new Map;z!==null;)z.key===null?f.set(z.index,z):f.set(z.key,z),z=z.sibling;return f}function t(z,f){return z=Yn(z,f),z.index=0,z.sibling=null,z}function r(z,f,_){return z.index=_,e?(_=z.alternate,_!==null?(_=_.index,_<f?(z.flags|=2,f):_):(z.flags|=134217730,f)):(z.flags|=1048576,f)}function c(z){return e&&z.alternate===null&&(z.flags|=134217730),z}function m(z,f,_,E){return f===null||f.tag!==6?(f=vo(_,z.mode,E),f.return=z,f):(f=t(f,_),f.return=z,f)}function k(z,f,_,E){var ae=_.type;return ae===Ye?(z=j(z,f,_.props.children,E,_.key),si(z,_),z):f!==null&&(f.elementType===ae||typeof ae=="object"&&ae!==null&&ae.$$typeof===oe&&Gi(ae)===f.type)?(f=t(f,_.props),si(f,_),f.return=z,f):(f=bl(_.type,_.key,_.props,null,z.mode,E),si(f,_),f.return=z,f)}function S(z,f,_,E){return f===null||f.tag!==4||f.stateNode.containerInfo!==_.containerInfo||f.stateNode.implementation!==_.implementation?(f=xo(_,z.mode,E),f.return=z,f):(f=t(f,_.children||[]),f.return=z,f)}function j(z,f,_,E,ae){return f===null||f.tag!==7?(f=Oi(_,z.mode,E,ae),f.return=z,f):(f=t(f,_),f.return=z,f)}function O(z,f,_){if(typeof f=="string"&&f!==""||typeof f=="number"||typeof f=="bigint")return f=vo(""+f,z.mode,_),f.return=z,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case I:return _=bl(f.type,f.key,f.props,null,z.mode,_),si(_,f),_.return=z,_;case Oe:return f=xo(f,z.mode,_),f.return=z,f;case oe:return f=Gi(f),O(z,f,_)}if(_e(f)||C(f))return f=Oi(f,z.mode,_,null),f.return=z,f;if(typeof f.then=="function")return O(z,jl(f),_);if(f.$$typeof===Te)return O(z,_l(z,f),_);Nl(z,f)}return null}function v(z,f,_,E){var ae=f!==null?f.key:null;if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return ae!==null?null:m(z,f,""+_,E);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case I:return _.key===ae?k(z,f,_,E):null;case Oe:return _.key===ae?S(z,f,_,E):null;case oe:return _=Gi(_),v(z,f,_,E)}if(_e(_)||C(_))return ae!==null?null:j(z,f,_,E,null);if(typeof _.then=="function")return v(z,f,jl(_),E);if(_.$$typeof===Te)return v(z,f,_l(z,_),E);Nl(z,_)}return null}function w(z,f,_,E,ae){if(typeof E=="string"&&E!==""||typeof E=="number"||typeof E=="bigint")return z=z.get(_)||null,m(f,z,""+E,ae);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case I:return z=z.get(E.key===null?_:E.key)||null,k(f,z,E,ae);case Oe:return z=z.get(E.key===null?_:E.key)||null,S(f,z,E,ae);case oe:return E=Gi(E),w(z,f,_,E,ae)}if(_e(E)||C(E))return z=z.get(_)||null,j(f,z,E,ae,null);if(typeof E.then=="function")return w(z,f,_,jl(E),ae);if(E.$$typeof===Te)return w(z,f,_,_l(f,E),ae);Nl(f,E)}return null}function W(z,f,_,E){for(var ae=null,Ke=null,me=f,ge=f=0,ca=null;me!==null&&ge<_.length;ge++){me.index>ge?(ca=me,me=null):ca=me.sibling;var Re=v(z,me,_[ge],E);if(Re===null){me===null&&(me=ca);break}e&&me&&Re.alternate===null&&a(z,me),f=r(Re,f,ge),Ke===null?ae=Re:Ke.sibling=Re,Ke=Re,me=ca}if(ge===_.length)return n(z,me),Ne&&Vn(z,ge),ae;if(me===null){for(;ge<_.length;ge++)me=O(z,_[ge],E),me!==null&&(f=r(me,f,ge),Ke===null?ae=me:Ke.sibling=me,Ke=me);return Ne&&Vn(z,ge),ae}for(me=i(me);ge<_.length;ge++)ca=w(me,z,ge,_[ge],E),ca!==null&&(e&&(Re=ca.alternate,Re!==null&&me.delete(Re.key===null?ge:Re.key)),f=r(ca,f,ge),Ke===null?ae=ca:Ke.sibling=ca,Ke=ca);return e&&me.forEach(function(Ci){return a(z,Ci)}),Ne&&Vn(z,ge),ae}function te(z,f,_,E){if(_==null)throw Error(d(151));for(var ae=null,Ke=null,me=f,ge=f=0,ca=null,Re=_.next();me!==null&&!Re.done;ge++,Re=_.next()){me.index>ge?(ca=me,me=null):ca=me.sibling;var Ci=v(z,me,Re.value,E);if(Ci===null){me===null&&(me=ca);break}e&&me&&Ci.alternate===null&&a(z,me),f=r(Ci,f,ge),Ke===null?ae=Ci:Ke.sibling=Ci,Ke=Ci,me=ca}if(Re.done)return n(z,me),Ne&&Vn(z,ge),ae;if(me===null){for(;!Re.done;ge++,Re=_.next())Re=O(z,Re.value,E),Re!==null&&(f=r(Re,f,ge),Ke===null?ae=Re:Ke.sibling=Re,Ke=Re);return Ne&&Vn(z,ge),ae}for(me=i(me);!Re.done;ge++,Re=_.next())Re=w(me,z,ge,Re.value,E),Re!==null&&(e&&(ca=Re.alternate,ca!==null&&me.delete(ca.key===null?ge:ca.key)),f=r(Re,f,ge),Ke===null?ae=Re:Ke.sibling=Re,Ke=Re);return e&&me.forEach(function(rb){return a(z,rb)}),Ne&&Vn(z,ge),ae}function we(z,f,_,E){if(typeof _=="object"&&_!==null&&_.type===Ye&&_.key===null&&_.props.ref===void 0&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case I:e:{for(var ae=_.key;f!==null;){if(f.key===ae){if(ae=_.type,ae===Ye){if(f.tag===7){n(z,f.sibling),E=t(f,_.props.children),si(E,_),E.return=z,z=E;break e}}else if(f.elementType===ae||typeof ae=="object"&&ae!==null&&ae.$$typeof===oe&&Gi(ae)===f.type){n(z,f.sibling),E=t(f,_.props),si(E,_),E.return=z,z=E;break e}n(z,f);break}else a(z,f);f=f.sibling}_.type===Ye?(E=Oi(_.props.children,z.mode,E,_.key),si(E,_),E.return=z,z=E):(E=bl(_.type,_.key,_.props,null,z.mode,E),si(E,_),E.return=z,z=E)}return c(z);case Oe:e:{for(ae=_.key;f!==null;){if(f.key===ae)if(f.tag===4&&f.stateNode.containerInfo===_.containerInfo&&f.stateNode.implementation===_.implementation){n(z,f.sibling),E=t(f,_.children||[]),E.return=z,z=E;break e}else{n(z,f);break}else a(z,f);f=f.sibling}E=xo(_,z.mode,E),E.return=z,z=E}return c(z);case oe:return _=Gi(_),we(z,f,_,E)}if(_e(_))return W(z,f,_,E);if(C(_)){if(ae=C(_),typeof ae!="function")throw Error(d(150));return _=ae.call(_),te(z,f,_,E)}if(typeof _.then=="function")return we(z,f,jl(_),E);if(_.$$typeof===Te)return we(z,f,_l(z,_),E);Nl(z,_)}return typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint"?(_=""+_,f!==null&&f.tag===6?(n(z,f.sibling),E=t(f,_),E.return=z,z=E):(n(z,f),E=vo(_,z.mode,E),E.return=z,z=E),c(z)):n(z,f)}return function(z,f,_,E){try{hr=0;var ae=we(z,f,_,E);return zt=null,ae}catch(me){if(me===xt||me===wl)throw me;var Ke=Da(29,me,null,z.mode);return Ke.lanes=E,Ke.return=z,Ke}finally{}}}var Vi=Em(!0),Lm=Em(!1),oi=!1;function Bo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Eo(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ui(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function di(e,a,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(Ge&2)!==0){var t=i.pending;return t===null?a.next=a:(a.next=t.next,t.next=a),i.pending=a,a=gl(e),fm(e,null,n),a}return hl(e,i,a,n),gl(e)}function gr(e,a,n){if(a=a.updateQueue,a!==null&&(a=a.shared,(n&4194048)!==0)){var i=a.lanes;i&=e.pendingLanes,n|=i,a.lanes=n,vc(e,n)}}function Lo(e,a){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var t=null,r=null;if(n=n.firstBaseUpdate,n!==null){do{var c={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};r===null?t=r=c:r=r.next=c,n=n.next}while(n!==null);r===null?t=r=a:r=r.next=a}else t=r=a;n={baseState:i.baseState,firstBaseUpdate:t,lastBaseUpdate:r,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=a:e.next=a,n.lastBaseUpdate=a}var Oo=!1;function br(){if(Oo){var e=vt;if(e!==null)throw e}}function vr(e,a,n,i){Oo=!1;var t=e.updateQueue;oi=!1;var r=t.firstBaseUpdate,c=t.lastBaseUpdate,m=t.shared.pending;if(m!==null){t.shared.pending=null;var k=m,S=k.next;k.next=null,c===null?r=S:c.next=S,c=k;var j=e.alternate;j!==null&&(j=j.updateQueue,m=j.lastBaseUpdate,m!==c&&(m===null?j.firstBaseUpdate=S:m.next=S,j.lastBaseUpdate=k))}if(r!==null){var O=t.baseState;c=0,j=S=k=null,m=r;do{var v=m.lane&-536870913,w=v!==m.lane;if(w?(Me&v)===v:(i&v)===v){v!==0&&v===Hi&&(Oo=!0),j!==null&&(j=j.next={lane:0,tag:m.tag,payload:m.payload,callback:null,next:null});e:{var W=e,te=m;v=a;var we=n;switch(te.tag){case 1:if(W=te.payload,typeof W=="function"){O=W.call(we,O,v);break e}O=W;break e;case 3:W.flags=W.flags&-65537|128;case 0:if(W=te.payload,v=typeof W=="function"?W.call(we,O,v):W,v==null)break e;O=P({},O,v);break e;case 2:oi=!0}}v=m.callback,v!==null&&(e.flags|=64,w&&(e.flags|=8192),w=t.callbacks,w===null?t.callbacks=[v]:w.push(v))}else w={lane:v,tag:m.tag,payload:m.payload,callback:m.callback,next:null},j===null?(S=j=w,k=O):j=j.next=w,c|=v;if(m=m.next,m===null){if(m=t.shared.pending,m===null)break;w=m,m=w.next,w.next=null,t.lastBaseUpdate=w,t.shared.pending=null}}while(!0);j===null&&(k=O),t.baseState=k,t.firstBaseUpdate=S,t.lastBaseUpdate=j,r===null&&(t.shared.lanes=0),hi|=c,e.lanes=c,e.memoizedState=O}}function Om(e,a){if(typeof e!="function")throw Error(d(191,e));e.call(a)}function Mm(e,a){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Om(n[e],a)}var ci=ee(null),Bl=ee(0);function Km(e,a){e=Wn,je(Bl,e),je(ci,a),Wn=e|a.baseLanes}function Mo(){je(Bl,Wn),je(ci,ci.current)}function Ko(){Wn=Bl.current,ke(ci),ke(Bl)}var za=ee(null),Ta=null;function mi(e){var a=e.alternate;je(Sa,Sa.current&1),je(za,e),Ta===null&&(a===null||ci.current!==null||a.memoizedState!==null)&&(Ta=e)}function Do(e){je(Sa,Sa.current),je(za,e),Ta===null&&(Ta=e)}function Dm(e){e.tag===22?(je(Sa,Sa.current),je(za,e),Ta===null&&(Ta=e)):yi()}function yi(){je(Sa,Sa.current),je(za,za.current)}function Pa(e){ke(za),Ta===e&&(Ta=null),ke(Sa)}var Sa=ee(0);function xr(e,a){je(za,za.current),je(Sa,a)}function Ro(e){ke(Sa),ke(za),Ta===e&&(Ta=null)}function El(e){for(var a=e;a!==null;){if(a.tag===13){var n=a.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||ld(n)||sd(n)))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!=="independent"){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var In=0,Ce=null,Fe=null,ua=null,Ll=!1,St=!1,qi=!1,Ol=0,zr=0,At=null,C0=0;function aa(){throw Error(d(321))}function Ho(e,a){if(a===null)return!1;for(var n=0;n<a.length&&n<e.length;n++)if(!qa(e[n],a[n]))return!1;return!0}function Uo(e,a,n,i,t,r){return In=r,Ce=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,$.H=e===null||e.memoizedState===null?vy:xy,qi=!1,r=n(i,t),qi=!1,St&&(r=Hm(a,n,i,t)),Rm(e),r}function Rm(e){$.H=Gl;var a=Fe!==null&&Fe.next!==null;if(In=0,ua=Fe=Ce=null,Ll=!1,zr=0,At=null,a)throw Error(d(300));e===null||da||(e=e.dependencies,e!==null&&Al(e)&&(da=!0))}function Hm(e,a,n,i){Ce=e;var t=0;do{if(St&&(At=null),zr=0,St=!1,25<=t)throw Error(d(301));if(t+=1,ua=Fe=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}$.H=O0,r=a(n,i)}while(St);return r}function w0(){var e=$.H,a=e.useState()[0];return a=typeof a.then=="function"?Sr(a):a,e=e.useState()[0],(Fe!==null?Fe.memoizedState:null)!==e&&(Ce.flags|=1024),a}function Go(){var e=Ol!==0;return Ol=0,e}function Yo(e,a,n){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~n}function Vo(e){if(Ll){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}Ll=!1}In=0,ua=Fe=Ce=null,St=!1,zr=Ol=0,At=null}function La(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ua===null?Ce.memoizedState=ua=e:ua=ua.next=e,ua}function ra(){if(Fe===null){var e=Ce.alternate;e=e!==null?e.memoizedState:null}else e=Fe.next;var a=ua===null?Ce.memoizedState:ua.next;if(a!==null)ua=a,Fe=e;else{if(e===null)throw Ce.alternate===null?Error(d(467)):Error(d(310));Fe=e,e={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},ua===null?Ce.memoizedState=ua=e:ua=ua.next=e}return ua}function Ml(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Sr(e){var a=zr;return zr+=1,At===null&&(At=[]),e=jm(At,e,a),a=Ce,(ua===null?a.memoizedState:ua.next)===null&&(a=a.alternate,$.H=a===null||a.memoizedState===null?vy:xy),e}function Kl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Sr(e);if(e.$$typeof===D)return;if(e.$$typeof===Te)return xa(e)}throw Error(d(438,String(e)))}function qo(e){var a=null,n=Ce.updateQueue;if(n!==null&&(a=n.memoCache),a==null){var i=Ce.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(a={data:i.data.map(function(t){return t.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),n===null&&(n=Ml(),Ce.updateQueue=n),n.memoCache=a,n=a.data[a.index],n===void 0)for(n=a.data[a.index]=Array(e),i=0;i<e;i++)n[i]=Ue;return a.index++,n}function Fn(e,a){return typeof a=="function"?a(e):a}function Dl(e){var a=ra();return Po(a,Fe,e)}function Po(e,a,n){var i=e.queue;if(i===null)throw Error(d(311));i.lastRenderedReducer=n;var t=e.baseQueue,r=i.pending;if(r!==null){if(t!==null){var c=t.next;t.next=r.next,r.next=c}a.baseQueue=t=r,i.pending=null}if(r=e.baseState,t===null)e.memoizedState=r;else{a=t.next;var m=c=null,k=null,S=a,j=!1;do{var O=S.lane&-536870913;if(O!==S.lane?(Me&O)===O:(In&O)===O){var v=S.revertLane;if(v===0)k!==null&&(k=k.next={lane:0,revertLane:0,gesture:null,action:S.action,hasEagerState:S.hasEagerState,eagerState:S.eagerState,next:null}),O===Hi&&(j=!0);else if((In&v)===v){S=S.next,v===Hi&&(j=!0);continue}else O={lane:0,revertLane:S.revertLane,gesture:null,action:S.action,hasEagerState:S.hasEagerState,eagerState:S.eagerState,next:null},k===null?(m=k=O,c=r):k=k.next=O,Ce.lanes|=v,hi|=v;O=S.action,qi&&n(r,O),r=S.hasEagerState?S.eagerState:n(r,O)}else v={lane:O,revertLane:S.revertLane,gesture:S.gesture,action:S.action,hasEagerState:S.hasEagerState,eagerState:S.eagerState,next:null},k===null?(m=k=v,c=r):k=k.next=v,Ce.lanes|=O,hi|=O;S=S.next}while(S!==null&&S!==a);if(k===null?c=r:k.next=m,!qa(r,e.memoizedState)&&(da=!0,j&&(n=vt,n!==null)))throw n;e.memoizedState=r,e.baseState=c,e.baseQueue=k,i.lastRenderedState=r}return t===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function Io(e){var a=ra(),n=a.queue;if(n===null)throw Error(d(311));n.lastRenderedReducer=e;var i=n.dispatch,t=n.pending,r=a.memoizedState;if(t!==null){n.pending=null;var c=t=t.next;do r=e(r,c.action),c=c.next;while(c!==t);qa(r,a.memoizedState)||(da=!0),a.memoizedState=r,a.baseQueue===null&&(a.baseState=r),n.lastRenderedState=r}return[r,i]}function Um(e,a,n){var i=Ce,t=ra(),r=Ne;if(r){if(n===void 0)throw Error(d(407));n=n()}else n=a();var c=!qa((Fe||t).memoizedState,n);if(c&&(t.memoizedState=n,da=!0),t=t.queue,Qo(Vm.bind(null,i,t,e),[e]),e=t.getSnapshot!==a||c||ua!==null&&(ua.memoizedState.tag&1)!==0,_t(e?9:8,{destroy:void 0},Ym.bind(null,i,t,n,a),null),e){if(i.flags|=2048,Xe===null)throw Error(d(349));r||(In&127)!==0||Gm(i,a,n)}return n}function Gm(e,a,n){e.flags|=16384,e={getSnapshot:a,value:n},a=Ce.updateQueue,a===null?(a=Ml(),Ce.updateQueue=a,a.stores=[e]):(n=a.stores,n===null?a.stores=[e]:n.push(e))}function Ym(e,a,n,i){a.value=n,a.getSnapshot=i,qm(a)&&Pm(e)}function Vm(e,a,n){return n(function(){qm(a)&&Pm(e)})}function qm(e){var a=e.getSnapshot;e=e.value;try{var n=a();return!qa(e,n)}catch{return!0}}function Pm(e){var a=Li(e,2);a!==null&&Ga(a,e,2)}function Fo(e){var a=La();if(typeof e=="function"){var n=e;if(e=n(),qi){ei(!0);try{n()}finally{ei(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fn,lastRenderedState:e},a}function Im(e,a,n,i){return e.baseState=n,Po(e,Fe,typeof i=="function"?i:Fn)}function T0(e,a,n,i,t){if(Ul(e))throw Error(d(485));if(e=a.action,e!==null){var r={payload:t,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(c){r.listeners.push(c)}};$.T!==null?n(!0):r.isTransition=!1,i(r),n=a.pending,n===null?(r.next=a.pending=r,Fm(a,r)):(r.next=n.next,a.pending=n.next=r)}}function Fm(e,a){var n=a.action,i=a.payload,t=e.state;if(a.isTransition){var r=$.T,c={};c.types=r!==null?r.types:null,$.T=c;try{var m=n(t,i),k=$.S;k!==null&&k(c,m),Xm(e,a,m)}catch(S){Xo(e,a,S)}finally{r!==null&&c.types!==null&&(r.types=c.types),$.T=r}}else try{r=n(t,i),Xm(e,a,r)}catch(S){Xo(e,a,S)}}function Xm(e,a,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){Qm(e,a,i)},function(i){return Xo(e,a,i)}):Qm(e,a,n)}function Qm(e,a,n){a.status="fulfilled",a.value=n,Wm(a),e.state=n,a=e.pending,a!==null&&(n=a.next,n===a?e.pending=null:(n=n.next,a.next=n,Fm(e,n)))}function Xo(e,a,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do a.status="rejected",a.reason=n,Wm(a),a=a.next;while(a!==i)}e.action=null}function Wm(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function Jm(e,a){return a}function Zm(e,a){if(Ne){var n=Xe.formState;if(n!==null){e:{var i=Ce;if(Ne){if(We){a:{for(var t=We,r=ln;t.nodeType!==8;){if(!r){t=null;break a}if(t=on(t.nextSibling),t===null){t=null;break a}}r=t.data,t=r==="F!"||r==="F"?t:null}if(t){We=on(t.nextSibling),i=t.data==="F!";break e}}ri(i)}i=!1}i&&(a=n[0])}}return n=La(),n.memoizedState=n.baseState=a,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Jm,lastRenderedState:a},n.queue=i,n=hy.bind(null,Ce,i),i.dispatch=n,i=Fo(!1),r=eu.bind(null,Ce,!1,i.queue),i=La(),t={state:a,dispatch:null,action:e,pending:null},i.queue=t,n=T0.bind(null,Ce,t,r,n),t.dispatch=n,i.memoizedState=e,[a,n,!1]}function $m(e){var a=ra();return ey(a,Fe,e)}function ey(e,a,n){if(a=Po(e,a,Jm)[0],e=Dl(Fn)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var i=Sr(a)}catch(c){throw c===xt?wl:c}else i=a;a=ra();var t=a.queue,r=t.dispatch;return n!==a.memoizedState&&(Ce.flags|=2048,_t(9,{destroy:void 0},j0.bind(null,t,n),null)),[i,r,e]}function j0(e,a){e.action=a}function ay(e){var a=ra(),n=Fe;if(n!==null)return ey(a,n,e);ra(),a=a.memoizedState,n=ra();var i=n.queue.dispatch;return n.memoizedState=e,[a,i,!1]}function _t(e,a,n,i){return e={tag:e,create:n,deps:i,inst:a,next:null},a=Ce.updateQueue,a===null&&(a=Ml(),Ce.updateQueue=a),n=a.lastEffect,n===null?a.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,a.lastEffect=e),e}function ny(){return ra().memoizedState}function Rl(e,a,n,i){var t=La();Ce.flags|=e,t.memoizedState=_t(1|a,{destroy:void 0},n,i===void 0?null:i)}function Hl(e,a,n,i){var t=ra();i=i===void 0?null:i;var r=t.memoizedState.inst;Fe!==null&&i!==null&&Ho(i,Fe.memoizedState.deps)?t.memoizedState=_t(a,r,n,i):(Ce.flags|=e,t.memoizedState=_t(1|a,r,n,i))}function iy(e,a){Rl(8390656,8,e,a)}function Qo(e,a){Hl(2048,8,e,a)}function N0(e){Ce.flags|=4;var a=Ce.updateQueue;if(a===null)a=Ml(),Ce.updateQueue=a,a.events=[e];else{var n=a.events;n===null?a.events=[e]:n.push(e)}}function ty(e){var a=ra().memoizedState;return N0({ref:a,nextImpl:e}),function(){if((Ge&2)!==0)throw Error(d(440));return a.impl.apply(void 0,arguments)}}function ry(e,a){return Hl(4,2,e,a)}function ly(e,a){return Hl(4,4,e,a)}function sy(e,a){if(typeof a=="function"){e=e();var n=a(e);return function(){typeof n=="function"?n():a(null)}}if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function oy(e,a,n){n=n!=null?n.concat([e]):null,Hl(4,4,sy.bind(null,a,e),n)}function Wo(){}function uy(e,a){var n=ra();a=a===void 0?null:a;var i=n.memoizedState;return a!==null&&Ho(a,i[1])?i[0]:(n.memoizedState=[e,a],e)}function dy(e,a){var n=ra();a=a===void 0?null:a;var i=n.memoizedState;if(a!==null&&Ho(a,i[1]))return i[0];if(i=e(),qi){ei(!0);try{e()}finally{ei(!1)}}return n.memoizedState=[i,a],i}function Jo(e,a,n){return n===void 0||(In&1073741824)!==0&&(Me&261930)===0?e.memoizedState=a:(e.memoizedState=n,e=vp(),Ce.lanes|=e,hi|=e,n)}function cy(e,a,n,i){return qa(n,a)?n:ci.current!==null?(e=Jo(e,n,i),qa(e,a)||(da=!0),e):(In&106)===0||(In&1073741824)!==0&&(Me&261930)===0?(da=!0,e.memoizedState=n):(e=vp(),Ce.lanes|=e,hi|=e,a)}function my(e,a,n,i,t){var r=ue.p;ue.p=r!==0&&8>r?r:8;var c=$.T,m={};m.types=c!==null?c.types:null,$.T=m,eu(e,!1,a,n);try{var k=t(),S=$.S;if(S!==null&&S(m,k),k!==null&&typeof k=="object"&&typeof k.then=="function"){var j=_0(k,i);Ar(e,a,j,Qa(e))}else Ar(e,a,i,Qa(e))}catch(O){Ar(e,a,{then:function(){},status:"rejected",reason:O},Qa())}finally{ue.p=r,c!==null&&m.types!==null&&(c.types=m.types),$.T=c}}function B0(){}function Zo(e,a,n,i){if(e.tag!==5)throw Error(d(476));var t=yy(e).queue;my(e,t,a,H,n===null?B0:function(){return py(e),n(i)})}function yy(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:H,baseState:H,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fn,lastRenderedState:H},next:null};var n={};return a.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fn,lastRenderedState:n},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function py(e){var a=yy(e);a.next===null&&(a=e.alternate.memoizedState),Ar(e,a.next.queue,{},Qa())}function $o(){return xa(qt)}function ky(){return ra().memoizedState}function fy(){return ra().memoizedState}function E0(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var n=Qa();e=ui(n);var i=di(a,e,n);i!==null&&(Ga(i,a,n),gr(i,a,n)),a={cache:wo()},e.payload=a;return}a=a.return}}function L0(e,a,n){var i=Qa();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Ul(e)?gy(a,n):(n=go(e,a,n,i),n!==null&&(Ga(n,e,i),by(n,a,i)))}function hy(e,a,n){var i=Qa();Ar(e,a,n,i)}function Ar(e,a,n,i){var t={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ul(e))gy(a,t);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=a.lastRenderedReducer,r!==null))try{var c=a.lastRenderedState,m=r(c,n);if(t.hasEagerState=!0,t.eagerState=m,qa(m,c))return hl(e,a,t,0),Xe===null&&fl(),!1}catch{}finally{}if(n=go(e,a,t,i),n!==null)return Ga(n,e,i),by(n,a,i),!0}return!1}function eu(e,a,n,i){if(i={lane:2,revertLane:qu(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Ul(e)){if(a)throw Error(d(479))}else a=go(e,n,i,2),a!==null&&Ga(a,e,2)}function Ul(e){var a=e.alternate;return e===Ce||a!==null&&a===Ce}function gy(e,a){St=Ll=!0;var n=e.pending;n===null?a.next=a:(a.next=n.next,n.next=a),e.pending=a}function by(e,a,n){if((n&4194048)!==0){var i=a.lanes;i&=e.pendingLanes,n|=i,a.lanes=n,vc(e,n)}}var Gl={readContext:xa,use:Kl,useCallback:aa,useContext:aa,useEffect:aa,useImperativeHandle:aa,useLayoutEffect:aa,useInsertionEffect:aa,useMemo:aa,useReducer:aa,useRef:aa,useState:aa,useDebugValue:aa,useDeferredValue:aa,useTransition:aa,useSyncExternalStore:aa,useId:aa,useHostTransitionStatus:aa,useFormState:aa,useActionState:aa,useOptimistic:aa,useMemoCache:aa,useCacheRefresh:aa,useEffectEvent:aa},vy={readContext:xa,use:Kl,useCallback:function(e,a){return La().memoizedState=[e,a===void 0?null:a],e},useContext:xa,useEffect:iy,useImperativeHandle:function(e,a,n){n=n!=null?n.concat([e]):null,Rl(4194308,4,sy.bind(null,a,e),n)},useLayoutEffect:function(e,a){return Rl(4194308,4,e,a)},useInsertionEffect:function(e,a){Rl(4,2,e,a)},useMemo:function(e,a){var n=La();a=a===void 0?null:a;var i=e();if(qi){ei(!0);try{e()}finally{ei(!1)}}return n.memoizedState=[i,a],i},useReducer:function(e,a,n){var i=La();if(n!==void 0){var t=n(a);if(qi){ei(!0);try{n(a)}finally{ei(!1)}}}else t=a;return i.memoizedState=i.baseState=t,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},i.queue=e,e=e.dispatch=L0.bind(null,Ce,e),[i.memoizedState,e]},useRef:function(e){var a=La();return e={current:e},a.memoizedState=e},useState:function(e){e=Fo(e);var a=e.queue,n=hy.bind(null,Ce,a);return a.dispatch=n,[e.memoizedState,n]},useDebugValue:Wo,useDeferredValue:function(e,a){var n=La();return Jo(n,e,a)},useTransition:function(){var e=Fo(!1);return e=my.bind(null,Ce,e.queue,!0,!1),La().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,n){var i=Ce,t=La();if(Ne){if(n===void 0)throw Error(d(407));n=n()}else{if(n=a(),Xe===null)throw Error(d(349));(Me&127)!==0||Gm(i,a,n)}t.memoizedState=n;var r={value:n,getSnapshot:a};return t.queue=r,iy(Vm.bind(null,i,r,e),[e]),i.flags|=2048,_t(9,{destroy:void 0},Ym.bind(null,i,r,n,a),null),n},useId:function(){var e=La(),a=Xe.identifierPrefix;if(Ne){var n=Sn,i=zn;n=(i&~(1<<32-Ya(i)-1)).toString(32)+n,a="_"+a+"R_"+n,n=Ol++,0<n&&(a+="H"+n.toString(32)),a+="_"}else n=C0++,a="_"+a+"r_"+n.toString(32)+"_";return e.memoizedState=a},useHostTransitionStatus:$o,useFormState:Zm,useActionState:Zm,useOptimistic:function(e){var a=La();a.memoizedState=a.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=n,a=eu.bind(null,Ce,!0,n),n.dispatch=a,[e,a]},useMemoCache:qo,useCacheRefresh:function(){return La().memoizedState=E0.bind(null,Ce)},useEffectEvent:function(e){var a=La(),n={impl:e};return a.memoizedState=n,function(){if((Ge&2)!==0)throw Error(d(440));return n.impl.apply(void 0,arguments)}}},xy={readContext:xa,use:Kl,useCallback:uy,useContext:xa,useEffect:Qo,useImperativeHandle:oy,useInsertionEffect:ry,useLayoutEffect:ly,useMemo:dy,useReducer:Dl,useRef:ny,useState:function(){return Dl(Fn)},useDebugValue:Wo,useDeferredValue:function(e,a){var n=ra();return cy(n,Fe.memoizedState,e,a)},useTransition:function(){var e=Dl(Fn)[0],a=ra().memoizedState;return[typeof e=="boolean"?e:Sr(e),a]},useSyncExternalStore:Um,useId:ky,useHostTransitionStatus:$o,useFormState:$m,useActionState:$m,useOptimistic:function(e,a){var n=ra();return Im(n,Fe,e,a)},useMemoCache:qo,useCacheRefresh:fy,useEffectEvent:ty},O0={readContext:xa,use:Kl,useCallback:uy,useContext:xa,useEffect:Qo,useImperativeHandle:oy,useInsertionEffect:ry,useLayoutEffect:ly,useMemo:dy,useReducer:Io,useRef:ny,useState:function(){return Io(Fn)},useDebugValue:Wo,useDeferredValue:function(e,a){var n=ra();return Fe===null?Jo(n,e,a):cy(n,Fe.memoizedState,e,a)},useTransition:function(){var e=Io(Fn)[0],a=ra().memoizedState;return[typeof e=="boolean"?e:Sr(e),a]},useSyncExternalStore:Um,useId:ky,useHostTransitionStatus:$o,useFormState:ay,useActionState:ay,useOptimistic:function(e,a){var n=ra();return Fe!==null?Im(n,Fe,e,a):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:qo,useCacheRefresh:fy,useEffectEvent:ty};function au(e,a,n,i){a=e.memoizedState,n=n(i,a),n=n==null?a:P({},a,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var nu={enqueueSetState:function(e,a,n){e=e._reactInternals;var i=Qa(),t=ui(i);t.payload=a,n!=null&&(t.callback=n),a=di(e,t,i),a!==null&&(Ga(a,e,i),gr(a,e,i))},enqueueReplaceState:function(e,a,n){e=e._reactInternals;var i=Qa(),t=ui(i);t.tag=1,t.payload=a,n!=null&&(t.callback=n),a=di(e,t,i),a!==null&&(Ga(a,e,i),gr(a,e,i))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var n=Qa(),i=ui(n);i.tag=2,a!=null&&(i.callback=a),a=di(e,i,n),a!==null&&(Ga(a,e,n),gr(a,e,n))}};function zy(e,a,n,i,t,r,c){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,r,c):a.prototype&&a.prototype.isPureReactComponent?!dr(n,i)||!dr(t,r):!0}function Sy(e,a,n,i){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(n,i),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(n,i),a.state!==e&&nu.enqueueReplaceState(a,a.state,null)}function Pi(e,a){var n=a;if("ref"in a){n={};for(var i in a)i!=="ref"&&(n[i]=a[i])}if(e=e.defaultProps){n===a&&(n=P({},n));for(var t in e)n[t]===void 0&&(n[t]=e[t])}return n}function Ay(e){kl(e)}function _y(e){console.error(e)}function Cy(e){kl(e)}function Yl(e,a){try{var n=e.onUncaughtError;n(a.value,{componentStack:a.stack})}catch(i){setTimeout(function(){throw i})}}function wy(e,a,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(t){setTimeout(function(){throw t})}}function iu(e,a,n){return n=ui(n),n.tag=3,n.payload={element:null},n.callback=function(){Yl(e,a)},n}function Ty(e){return e=ui(e),e.tag=3,e}function jy(e,a,n,i){var t=n.type.getDerivedStateFromError;if(typeof t=="function"){var r=i.value;e.payload=function(){return t(r)},e.callback=function(){wy(a,n,i)}}var c=n.stateNode;c!==null&&typeof c.componentDidCatch=="function"&&(e.callback=function(){wy(a,n,i),typeof t!="function"&&(gi===null?gi=new Set([this]):gi.add(this));var m=i.stack;this.componentDidCatch(i.value,{componentStack:m!==null?m:""})})}function M0(e,a,n,i,t){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(a=n.alternate,a!==null&&Di(a,n,t,!0),n=za.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Ta===null?us():n.alternate===null&&na===0&&(na=3),n.flags&=-257,n.flags|=65536,n.lanes=t,i===Tl?n.flags|=16384:(a=n.updateQueue,a===null?n.updateQueue=new Set([i]):a.add(i),Gu(e,i,t)),!1;case 22:return n.flags|=65536,i===Tl?n.flags|=16384:(a=n.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=a):(n=a.retryQueue,n===null?a.retryQueue=new Set([i]):n.add(i)),Gu(e,i,t)),!1}throw Error(d(435,n.tag))}return Gu(e,i,t),us(),!1}if(Ne)return a=za.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=t,i!==So&&(e=Error(d(422),{cause:i}),yr(nn(e,n)))):(i!==So&&(a=Error(d(423),{cause:i}),yr(nn(a,n))),e=e.current.alternate,e.flags|=65536,t&=-t,e.lanes|=t,i=nn(i,n),t=iu(e.stateNode,i,t),Lo(e,t),na!==4&&(na=2)),!1;var r=Error(d(520),{cause:i});if(r=nn(r,n),Er===null?Er=[r]:Er.push(r),na!==4&&(na=2),a===null)return!0;i=nn(i,n),n=a;do{switch(n.tag){case 3:return n.flags|=65536,e=t&-t,n.lanes|=e,e=iu(n.stateNode,i,e),Lo(n,e),!1;case 1:if(a=n.type,r=n.stateNode,(n.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(gi===null||!gi.has(r))))return n.flags|=65536,t&=-t,n.lanes|=t,t=Ty(t),jy(t,e,n,i),Lo(n,t),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var tu=Error(d(461)),da=!1;function ka(e,a,n,i){a.child=e===null?Lm(a,null,n,i):Vi(a,e.child,n,i)}function Ny(e,a,n,i,t){n=n.render;var r=a.ref;if("ref"in i){var c={};for(var m in i)m!=="ref"&&(c[m]=i[m])}else c=i;return Ri(a),i=Uo(e,a,n,c,r,t),m=Go(),e!==null&&!da?(Yo(e,a,t),Xn(e,a,t)):(Ne&&m&&xl(a),a.flags|=1,ka(e,a,i,t),a.child)}function By(e,a,n,i,t){if(e===null){var r=n.type;return typeof r=="function"&&!bo(r)&&r.defaultProps===void 0&&n.compare===null?(a.tag=15,a.type=r,Ey(e,a,r,i,t)):(e=bl(n.type,null,i,a,a.mode,t),e.ref=a.ref,e.return=a,a.child=e)}if(r=e.child,!mu(e,t)){var c=r.memoizedProps;if(n=n.compare,n=n!==null?n:dr,n(c,i)&&e.ref===a.ref)return Xn(e,a,t)}return a.flags|=1,e=Yn(r,i),e.ref=a.ref,e.return=a,a.child=e}function Ey(e,a,n,i,t){if(e!==null){var r=e.memoizedProps;if(dr(r,i)&&e.ref===a.ref)if(da=!1,a.pendingProps=i=r,mu(e,t))(e.flags&131072)!==0&&(da=!0);else return a.lanes=e.lanes,Xn(e,a,t)}return ru(e,a,n,i,t)}function Ly(e,a,n,i){var t=i.children,r=e!==null?e.memoizedState:null;if(e===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((a.flags&128)!==0){if(r=r!==null?r.baseLanes|n:n,e!==null){for(i=a.child=e.child,t=0;i!==null;)t=t|i.lanes|i.childLanes,i=i.sibling;i=t&~r}else i=0,a.child=null;return Oy(e,a,r,n,i)}if((n&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&Cl(a,r!==null?r.cachePool:null),r!==null?Km(a,r):Mo(),Dm(a);else return i=a.lanes=536870912,Oy(e,a,r!==null?r.baseLanes|n:n,n,i)}else r!==null?(Cl(a,r.cachePool),Km(a,r),yi(),a.memoizedState=null):(e!==null&&Cl(a,null),Mo(),yi());return ka(e,a,t,n),a.child}function _r(e,a){return e!==null&&e.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function Oy(e,a,n,i,t){var r=jo();return r=r===null?null:{parent:oa._currentValue,pool:r},a.memoizedState={baseLanes:n,cachePool:r},e!==null&&Cl(a,null),Mo(),Dm(a),e!==null&&Di(e,a,i,!0),a.childLanes=t,null}function Vl(e,a){return a=ql({mode:a.mode,children:a.children},e.mode),a.ref=e.ref,e.child=a,a.return=e,a}function My(e,a,n){return Vi(a,e.child,null,n),e=Vl(a,a.pendingProps),e.flags|=2,Pa(a),a.memoizedState=null,e}function K0(e,a,n){var i=a.pendingProps,t=(a.flags&128)!==0;if(a.flags&=-129,e===null){if(Ne){if(i.mode==="hidden")return e=Vl(a,i),a.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},_r(null,e);if(Do(a),(e=We)?(e=sk(e,ln),e=e!==null&&e.data==="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:ii!==null?{id:zn,overflow:Sn}:null,retryLane:536870912,hydrationErrors:null},n=gm(e),n.return=a,a.child=n,ha=a,We=null)):e=null,e===null)throw ri(a);return a.lanes=536870912,null}return Vl(a,i)}var r=e.memoizedState;if(r!==null){var c=r.dehydrated;if(Do(a),t)if(a.flags&256)a.flags&=-257,a=My(e,a,n);else if(a.memoizedState!==null)a.child=e.child,a.flags|=128,a=null;else throw Error(d(558));else if(da||Di(e,a,n,!1),t=(n&e.childLanes)!==0,da||t){if(ci.current===null){if(i=Xe,i!==null&&(c=xc(i,n),c!==0&&c!==r.retryLane))throw r.retryLane=c,Li(e,c),Ga(i,e,c),tu;us()}a=My(e,a,n)}else e=r.treeContext,We=on(c.nextSibling),ha=a,Ne=!0,ti=null,ln=!1,e!==null&&xm(a,e),a=Vl(a,i),a.flags|=134221824;return a}return e=Yn(e.child,{mode:i.mode,children:i.children}),e.ref=a.ref,a.child=e,e.return=a,e}function Ct(e,a){var n=a.ref;if(n===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(d(284));(e===null||e.ref!==n)&&(a.flags|=4194816)}}function ru(e,a,n,i,t){return Ri(a),n=Uo(e,a,n,i,void 0,t),i=Go(),e!==null&&!da?(Yo(e,a,t),Xn(e,a,t)):(Ne&&i&&xl(a),a.flags|=1,ka(e,a,n,t),a.child)}function Ky(e,a,n,i,t,r){return Ri(a),a.updateQueue=null,n=Hm(a,i,n,t),Rm(e),i=Go(),e!==null&&!da?(Yo(e,a,r),Xn(e,a,r)):(Ne&&i&&xl(a),a.flags|=1,ka(e,a,n,r),a.child)}function Dy(e,a,n,i,t){if(Ri(a),a.stateNode===null){var r=ft,c=n.contextType;typeof c=="object"&&c!==null&&(r=xa(c)),r=new n(i,r),a.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=nu,a.stateNode=r,r._reactInternals=a,r=a.stateNode,r.props=i,r.state=a.memoizedState,r.refs={},Bo(a),c=n.contextType,r.context=typeof c=="object"&&c!==null?xa(c):ft,r.state=a.memoizedState,c=n.getDerivedStateFromProps,typeof c=="function"&&(au(a,n,c,i),r.state=a.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(c=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),c!==r.state&&nu.enqueueReplaceState(r,r.state,null),vr(a,i,r,t),br(),r.state=a.memoizedState),typeof r.componentDidMount=="function"&&(a.flags|=4194308),i=!0}else if(e===null){r=a.stateNode;var m=a.memoizedProps,k=Pi(n,m);r.props=k;var S=r.context,j=n.contextType;c=ft,typeof j=="object"&&j!==null&&(c=xa(j));var O=n.getDerivedStateFromProps;j=typeof O=="function"||typeof r.getSnapshotBeforeUpdate=="function",m=a.pendingProps!==m,j||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(m||S!==c)&&Sy(a,r,i,c),oi=!1;var v=a.memoizedState;r.state=v,vr(a,i,r,t),br(),S=a.memoizedState,m||v!==S||oi?(typeof O=="function"&&(au(a,n,O,i),S=a.memoizedState),(k=oi||zy(a,n,k,i,v,S,c))?(j||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(a.flags|=4194308)):(typeof r.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=i,a.memoizedState=S),r.props=i,r.state=S,r.context=c,i=k):(typeof r.componentDidMount=="function"&&(a.flags|=4194308),i=!1)}else{r=a.stateNode,Eo(e,a),c=a.memoizedProps,j=Pi(n,c),r.props=j,O=a.pendingProps,v=r.context,S=n.contextType,k=ft,typeof S=="object"&&S!==null&&(k=xa(S)),m=n.getDerivedStateFromProps,(S=typeof m=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(c!==O||v!==k)&&Sy(a,r,i,k),oi=!1,v=a.memoizedState,r.state=v,vr(a,i,r,t),br();var w=a.memoizedState;c!==O||v!==w||oi||e!==null&&e.dependencies!==null&&Al(e.dependencies)?(typeof m=="function"&&(au(a,n,m,i),w=a.memoizedState),(j=oi||zy(a,n,j,i,v,w,k)||e!==null&&e.dependencies!==null&&Al(e.dependencies))?(S||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(i,w,k),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(i,w,k)),typeof r.componentDidUpdate=="function"&&(a.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof r.componentDidUpdate!="function"||c===e.memoizedProps&&v===e.memoizedState||(a.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&v===e.memoizedState||(a.flags|=1024),a.memoizedProps=i,a.memoizedState=w),r.props=i,r.state=w,r.context=k,i=j):(typeof r.componentDidUpdate!="function"||c===e.memoizedProps&&v===e.memoizedState||(a.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&v===e.memoizedState||(a.flags|=1024),i=!1)}return r=i,Ct(e,a),i=(a.flags&128)!==0,r||i?(r=a.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:r.render(),a.flags|=1,e!==null&&i?(a.child=Vi(a,e.child,null,t),a.child=Vi(a,null,n,t)):ka(e,a,n,t),a.memoizedState=r.state,e=a.child):e=Xn(e,a,t),e}function Ry(e,a,n,i){return Mi(),a.flags|=256,ka(e,a,n,i),a.child}var lu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function su(e){return{baseLanes:e,cachePool:wm()}}function ou(e,a,n){return e=e!==null?e.childLanes&~n:0,a&&(e|=Xa),e}function Hy(e,a,n){var i=a.pendingProps,t=!1,r=(a.flags&128)!==0,c;if((c=r)||(c=e!==null&&e.memoizedState===null?!1:(Sa.current&2)!==0),c&&(t=!0,a.flags&=-129),c=(a.flags&32)!==0,a.flags&=-33,e===null){if(Ne){if(t?mi(a):yi(),(e=We)?(e=sk(e,ln),e=e!==null&&e.data!=="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:ii!==null?{id:zn,overflow:Sn}:null,retryLane:536870912,hydrationErrors:null},n=gm(e),n.return=a,a.child=n,ha=a,We=null)):e=null,e===null)throw ri(a);return sd(e)?a.lanes=32:a.lanes=536870912,null}return r=i.children,i=i.fallback,t?(yi(),t=a.mode,r=ql({mode:"hidden",children:r},t),i=Oi(i,t,n,null),r.return=a,i.return=a,r.sibling=i,a.child=r,i=a.child,i.memoizedState=su(n),i.childLanes=ou(e,c,n),a.memoizedState=lu,_r(null,i)):(mi(a),uu(a,r))}var m=e.memoizedState;if(m!==null){var k=m.dehydrated;if(k!==null)return D0(e,a,r,c,i,k,m,n)}return t?(yi(),t=i.fallback,r=a.mode,m=e.child,k=m.sibling,i=Yn(m,{mode:"hidden",children:i.children}),i.subtreeFlags=m.subtreeFlags&1206910976,k!==null?t=Yn(k,t):(t=Oi(t,r,n,null),t.flags|=2),t.return=a,i.return=a,i.sibling=t,a.child=i,_r(null,i),i=a.child,t=e.child.memoizedState,t===null?t=su(n):(r=t.cachePool,r!==null?(m=oa._currentValue,r=r.parent!==m?{parent:m,pool:m}:r):r=wm(),t={baseLanes:t.baseLanes|n,cachePool:r}),i.memoizedState=t,i.childLanes=ou(e,c,n),a.memoizedState=lu,_r(e.child,i)):(mi(a),n=e.child,e=n.sibling,n=Yn(n,{mode:"visible",children:i.children}),n.return=a,n.sibling=null,e!==null&&(c=a.deletions,c===null?(a.deletions=[e],a.flags|=16):c.push(e)),a.child=n,a.memoizedState=null,n)}function uu(e,a){return a=ql({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function ql(e,a){return e=Da(22,e,null,a),e.lanes=0,e}function Pl(e,a,n){return Vi(a,e.child,null,n),e=uu(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function D0(e,a,n,i,t,r,c,m){if(n)return a.flags&256?(mi(a),a.flags&=-257,Pl(e,a,m)):a.memoizedState!==null?(yi(),a.child=e.child,a.flags|=128,null):(yi(),r=t.fallback,c=a.mode,t=ql({mode:"visible",children:t.children},c),r=Oi(r,c,m,null),r.flags|=2,t.return=a,r.return=a,t.sibling=r,a.child=t,Vi(a,e.child,null,m),t=a.child,t.memoizedState=su(m),t.childLanes=ou(e,i,m),a.memoizedState=lu,_r(null,t));if(mi(a),sd(r)){if(i=r.nextSibling&&r.nextSibling.dataset,i)var k=i.dgst;return i=k,i!==""&&(t=Error(d(419)),t.stack="",t.digest=i,yr({value:t,source:null,stack:null})),Pl(e,a,m)}if(da||Di(e,a,m,!1),i=(m&e.childLanes)!==0,da||i){if(ci.current!==null)return Pl(e,a,m);if(i=Xe,i!==null&&(t=xc(i,m),t!==0&&t!==c.retryLane))throw c.retryLane=t,Li(e,t),Ga(i,e,t),tu;return ld(r)||us(),Pl(e,a,m)}return ld(r)?(a.flags|=192,a.child=e.child,null):(e=c.treeContext,We=on(r.nextSibling),ha=a,Ne=!0,ti=null,ln=!1,e!==null&&xm(a,e),a=uu(a,t.children),a.flags|=134221824,a)}function Uy(e,a,n){e.lanes|=a;var i=e.alternate;i!==null&&(i.lanes|=a),Sl(e.return,a,n)}function Gy(e){for(var a=null;e!==null;){var n=e.alternate;n!==null&&El(n)===null&&(a=e),e=e.sibling}return a}function Il(e,a,n,i,t,r){var c=e.memoizedState;c===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:t,treeForkCount:r}:(c.isBackwards=a,c.rendering=null,c.renderingStartTime=0,c.last=i,c.tail=n,c.tailMode=t,c.treeForkCount=r)}function du(e){var a=e.child;for(e.child=null;a!==null;){var n=a.sibling;a.sibling=e.child,e.child=a,a=n}}function cu(e,a,n){var i=a.pendingProps,t=i.revealOrder,r=i.tail;i=i.children;var c=Sa.current;if(a.flags&128)return xr(a,c),null;var m=(c&2)!==0;if(m?(c=c&1|2,a.flags|=128):c&=1,xr(a,c),t==="backwards"&&e!==null?(du(e),ka(e,a,i,n),du(e)):ka(e,a,i,n),i=Ne?mr:0,!m&&e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Uy(e,n,a);else if(e.tag===19)Uy(e,n,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(t){case"backwards":n=Gy(a.child),n===null?(t=a.child,a.child=null):(t=n.sibling,n.sibling=null,du(a)),Il(a,!0,t,null,r,i);break;case"unstable_legacy-backwards":for(n=null,t=a.child,a.child=null;t!==null;){if(e=t.alternate,e!==null&&El(e)===null){a.child=t;break}e=t.sibling,t.sibling=n,n=t,t=e}Il(a,!0,n,null,r,i);break;case"together":Il(a,!1,null,null,void 0,i);break;case"independent":a.memoizedState=null;break;default:n=Gy(a.child),n===null?(t=a.child,a.child=null):(t=n.sibling,n.sibling=null),Il(a,!1,t,n,r,i)}return a.child}function Yy(e,a,n){var i=a.pendingProps;return li(a,a.type,i.value),ka(e,a,i.children,n),a.child}function Xn(e,a,n){if(e!==null&&(a.dependencies=e.dependencies),hi|=a.lanes,(n&a.childLanes)===0)if(e!==null){if(Di(e,a,n,!1),(n&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(d(153));if(a.child!==null){for(e=a.child,n=Yn(e,e.pendingProps),a.child=n,n.return=a;e.sibling!==null;)e=e.sibling,n=n.sibling=Yn(e,e.pendingProps),n.return=a;n.sibling=null}return a.child}function mu(e,a){return(e.lanes&a)!==0?!0:(e=e.dependencies,!!(e!==null&&Al(e)))}function R0(e,a,n){switch(a.tag){case 3:cn(a,a.stateNode.containerInfo),li(a,oa,e.memoizedState.cache),Mi();break;case 27:case 5:$a(a);break;case 4:cn(a,a.stateNode.containerInfo);break;case 10:li(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,Do(a),null;break;case 13:var i=a.memoizedState;if(i!==null){if(i.dehydrated!==null)return mi(a),a.flags|=128,null;i=Di(e,a,n,!1);var t=a.child.childLanes;return i||(n&t)!==0?Hy(e,a,n):(mi(a),e=Xn(e,a,n),e!==null?e.sibling:null)}mi(a);break;case 19:if(a.flags&128)return cu(e,a,n);if(t=(e.flags&128)!==0,i=(n&a.childLanes)!==0,i||(Di(e,a,n,!1),i=(n&a.childLanes)!==0),t){if(i)return cu(e,a,n);a.flags|=128}if(t=a.memoizedState,t!==null&&(t.rendering=null,t.tail=null,t.lastEffect=null),xr(a,Sa.current),i)break;return null;case 22:return a.lanes=0,Ly(e,a,n,a.pendingProps);case 24:li(a,oa,e.memoizedState.cache)}return Xn(e,a,n)}function Vy(e,a,n){if(e!==null)if(e.memoizedProps!==a.pendingProps)da=!0;else{if(!mu(e,n)&&(a.flags&128)===0)return da=!1,R0(e,a,n);da=(e.flags&131072)!==0}else da=!1,Ne&&(a.flags&1048576)!==0&&vm(a,mr,a.index);switch(a.lanes=0,a.tag){case 16:e:{var i=a.pendingProps;if(e=Gi(a.elementType),a.type=e,typeof e=="function")bo(e)?(i=Pi(e,i),a.tag=1,a=Dy(null,a,e,i,n)):(a.tag=0,a=ru(null,a,e,i,n));else{if(e!=null){var t=e.$$typeof;if(t===V){a.tag=11,a=Ny(null,a,e,i,n);break e}else if(t===xe){a.tag=14,a=By(null,a,e,i,n);break e}else if(t===Te){a.tag=10,a.type=e,a=Yy(null,a,n);break e}}throw a=ie(e)||e,Error(d(306,a,""))}}return a;case 0:return ru(e,a,a.type,a.pendingProps,n);case 1:return i=a.type,t=Pi(i,a.pendingProps),Dy(e,a,i,t,n);case 3:e:{if(cn(a,a.stateNode.containerInfo),e===null)throw Error(d(387));i=a.pendingProps;var r=a.memoizedState;t=r.element,Eo(e,a),vr(a,i,null,n);var c=a.memoizedState;if(i=c.cache,li(a,oa,i),i!==r.cache&&Co(a,[oa],n,!0),br(),i=c.element,r.isDehydrated)if(r={element:i,isDehydrated:!1,cache:c.cache},a.updateQueue.baseState=r,a.memoizedState=r,a.flags&256){a=Ry(e,a,i,n);break e}else if(i!==t){t=nn(Error(d(424)),a),yr(t),a=Ry(e,a,i,n);break e}else{switch(e=a.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(We=on(e.firstChild),ha=a,Ne=!0,ti=null,ln=!0,n=Lm(a,null,i,n),a.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(Mi(),i===t){a=Xn(e,a,n);break e}ka(e,a,i,n)}a=a.child}return a;case 26:return Ct(e,a),e===null?(n=pk(a.type,null,a.pendingProps,null))?a.memoizedState=n:Ne||(a.stateNode=Fp(a.type,a.pendingProps,ta.current,a)):a.memoizedState=pk(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return $a(a),e===null&&Ne&&(i=a.stateNode=dk(a.type,a.pendingProps,ta.current),ha=a,ln=!0,t=We,xi(a.type)?(od=t,We=on(i.firstChild)):We=t),ka(e,a,a.pendingProps.children,n),Ct(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&Ne&&((t=i=We)&&(i=Eg(i,a.type,a.pendingProps,ln),i!==null?(a.stateNode=i,ha=a,We=on(i.firstChild),ln=!1,t=!0):t=!1),t||ri(a)),$a(a),t=a.type,r=a.pendingProps,c=e!==null?e.memoizedProps:null,i=r.children,$u(t,r)?i=null:c!==null&&$u(t,c)&&(a.flags|=32),a.memoizedState!==null&&(t=Uo(e,a,w0,null,null,n),qt._currentValue=t),Ct(e,a),ka(e,a,i,n),a.child;case 6:return e===null&&Ne&&((e=n=We)&&(n=Lg(n,a.pendingProps,ln),n!==null?(a.stateNode=n,ha=a,We=null,e=!0):e=!1),e||ri(a)),null;case 13:return Hy(e,a,n);case 4:return cn(a,a.stateNode.containerInfo),i=a.pendingProps,e===null?a.child=Vi(a,null,i,n):ka(e,a,i,n),a.child;case 11:return Ny(e,a,a.type,a.pendingProps,n);case 7:return i=a.pendingProps,Ct(e,a),ka(e,a,i,n),a.child;case 8:return ka(e,a,a.pendingProps.children,n),a.child;case 12:return ka(e,a,a.pendingProps.children,n),a.child;case 10:return Yy(e,a,n);case 9:return t=a.type._context,i=a.pendingProps.children,Ri(a),t=xa(t),i=i(t),a.flags|=1,ka(e,a,i,n),a.child;case 14:return By(e,a,a.type,a.pendingProps,n);case 15:return Ey(e,a,a.type,a.pendingProps,n);case 19:return cu(e,a,n);case 31:return K0(e,a,n);case 22:return Ly(e,a,n,a.pendingProps);case 24:return Ri(a),i=xa(oa),e===null?(t=jo(),t===null&&(t=Xe,r=wo(),t.pooledCache=r,r.refCount++,r!==null&&(t.pooledCacheLanes|=n),t=r),a.memoizedState={parent:i,cache:t},Bo(a),li(a,oa,t)):((e.lanes&n)!==0&&(Eo(e,a),vr(a,null,null,n),br()),t=e.memoizedState,r=a.memoizedState,t.parent!==i?(t={parent:i,cache:i},a.memoizedState=t,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=t),li(a,oa,i)):(i=r.cache,li(a,oa,i),i!==t.cache&&Co(a,[oa],n,!0))),ka(e,a,a.pendingProps.children,n),a.child;case 30:return a.stateNode===null&&(a.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=a.pendingProps,i.name!=null&&i.name!=="auto"?a.flags|=e===null?18882560:18874368:Ne&&xl(a),e!==null&&e.memoizedProps.name!==i.name?a.flags|=4194816:Ct(e,a),ka(e,a,i.children,n),a.child;case 29:throw a.pendingProps}throw Error(d(156,a.tag))}function Qn(e){e.flags|=4}function yu(e,a,n,i,t){var r;if((r=(e.mode&32)!==0)&&(r=n===null?gk(a,i):gk(a,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),r){if(e.flags|=16777216,(t&335544128)===t)if(e.stateNode.complete)e.flags|=8192;else if(Ap())e.flags|=8192;else throw Yi=Tl,No}else e.flags&=-16777217}function qy(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!bk(a))if(Ap())e.flags|=8192;else throw Yi=Tl,No}function Fl(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?gc():536870912,e.lanes|=a,Bt|=a)}function Cr(e,a){if(!Ne)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(a=e.tail,n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e.tail=null:n.sibling=null}}function Je(e){var a=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(a)for(var t=e.child;t!==null;)n|=t.lanes|t.childLanes,i|=t.subtreeFlags&1206910976,i|=t.flags&1206910976,t.return=e,t=t.sibling;else for(t=e.child;t!==null;)n|=t.lanes|t.childLanes,i|=t.subtreeFlags,i|=t.flags,t.return=e,t=t.sibling;return e.subtreeFlags|=i,e.childLanes=n,a}function H0(e,a,n){var i=a.pendingProps;switch(zo(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(a),null;case 1:return Je(a),null;case 3:return n=a.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),a.memoizedState.cache!==i&&(a.flags|=2048),Pn(oa),mn(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(bt(a)?Qn(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,Ao())),Je(a),null;case 26:var t=a.type,r=a.memoizedState;return e===null?(Qn(a),r!==null?(Je(a),qy(a,r)):(Je(a),yu(a,t,null,i,n))):r?r!==e.memoizedState?(Qn(a),Je(a),qy(a,r)):(Je(a),a.flags&=-16777217):(e=e.memoizedProps,e!==i&&Qn(a),Je(a),yu(a,t,e,i,n)),null;case 27:if(et(a),n=ta.current,t=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==i&&Qn(a);else{if(!i){if(a.stateNode===null)throw Error(d(166));return Je(a),a.subtreeFlags&=-33554433,null}e=ia.current,bt(a)?zm(a):(e=dk(t,i,n),a.stateNode=e,Qn(a))}return Je(a),a.subtreeFlags&=-33554433,null;case 5:if(et(a),t=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==i&&Qn(a);else{if(!i){if(a.stateNode===null)throw Error(d(166));return Je(a),a.subtreeFlags&=-33554433,null}if(r=ia.current,bt(a))zm(a);else{var c=Dr(ta.current);switch(r){case 1:r=c.createElementNS("http://www.w3.org/2000/svg",t);break;case 2:r=c.createElementNS("http://www.w3.org/1998/Math/MathML",t);break;default:switch(t){case"svg":r=c.createElementNS("http://www.w3.org/2000/svg",t);break;case"math":r=c.createElementNS("http://www.w3.org/1998/Math/MathML",t);break;case"script":r=c.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof i.is=="string"?c.createElement("select",{is:i.is}):c.createElement("select"),i.multiple?r.multiple=!0:i.size&&(r.size=i.size);break;default:r=typeof i.is=="string"?c.createElement(t,{is:i.is}):c.createElement(t)}}r[va]=a,r[Ka]=i;e:for(c=a.child;c!==null;){if(c.tag===5||c.tag===6)r.appendChild(c.stateNode);else if(c.tag!==4&&c.tag!==27&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===a)break e;for(;c.sibling===null;){if(c.return===null||c.return===a)break e;c=c.return}c.sibling.return=c.return,c=c.sibling}a.stateNode=r;e:switch(_a(r,t,i),t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&Qn(a)}}return Je(a),a.subtreeFlags&=-33554433,yu(a,a.type,e===null?null:e.memoizedProps,a.pendingProps,n),null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==i&&Qn(a);else{if(typeof i!="string"&&a.stateNode===null)throw Error(d(166));if(e=ta.current,bt(a)){if(e=a.stateNode,n=a.memoizedProps,i=null,t=ha,t!==null)switch(t.tag){case 27:case 5:i=t.memoizedProps}e[va]=a,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||Vp(e.nodeValue,n)),e||ri(a,!0)}else e=Dr(e).createTextNode(i),e[va]=a,a.stateNode=e}return Je(a),null;case 31:if(n=a.memoizedState,e===null||e.memoizedState!==null){if(i=bt(a),n!==null){if(e===null){if(!i)throw Error(d(318));if(e=a.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(557));e[va]=a}else Mi(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Je(a),e=!1}else n=Ao(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return a.flags&256?(Pa(a),a):(Pa(a),null);if((a.flags&128)!==0)throw Error(d(558))}return Je(a),null;case 13:if(i=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(t=bt(a),i!==null&&i.dehydrated!==null){if(e===null){if(!t)throw Error(d(318));if(t=a.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(d(317));t[va]=a}else Mi(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Je(a),t=!1}else t=Ao(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),t=!0;if(!t)return a.flags&256?(Pa(a),a):(Pa(a),null)}return Pa(a),(a.flags&128)!==0?(a.lanes=n,a):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=a.child,t=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(t=i.alternate.memoizedState.cachePool.pool),r=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(r=i.memoizedState.cachePool.pool),r!==t&&(i.flags|=2048)),n!==e&&n&&(a.child.flags|=8192),Fl(a,a.updateQueue),Je(a),null);case 4:return mn(),e===null&&Xu(a.stateNode.containerInfo),a.flags|=67108864,Je(a),null;case 10:return Pn(a.type),Je(a),null;case 19:if(Ro(a),i=a.memoizedState,i===null)return Je(a),null;if(t=(a.flags&128)!==0,r=i.rendering,r===null)if(t)Cr(i,!1);else{if(na!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(r=El(e),r!==null){for(a.flags|=128,Cr(i,!1),e=r.updateQueue,a.updateQueue=e,Fl(a,e),a.subtreeFlags=0,e=n,n=a.child;n!==null;)hm(n,e),n=n.sibling;return xr(a,Sa.current&1|2),Ne&&Vn(a,i.treeForkCount),a.child}e=e.sibling}i.tail!==null&&pa()>rs&&(a.flags|=128,t=!0,Cr(i,!1),a.lanes=4194304)}else{if(!t)if(e=El(r),e!==null){if(a.flags|=128,t=!0,e=e.updateQueue,a.updateQueue=e,Fl(a,e),Cr(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!r.alternate&&!Ne)return Je(a),null}else 2*pa()-i.renderingStartTime>rs&&n!==536870912&&(a.flags|=128,t=!0,Cr(i,!1),a.lanes=4194304);i.isBackwards?(r.sibling=a.child,a.child=r):(e=i.last,e!==null?e.sibling=r:a.child=r,i.last=r)}if(i.tail!==null){e=i.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=pa(),e.sibling=null,r=Sa.current,r=t?r&1|2:r&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||Ne?xr(a,r):(n=r,je(za,a),je(Sa,n),Ta===null&&(Ta=a)),Ne&&Vn(a,i.treeForkCount),e}return Je(a),null;case 22:case 23:return Pa(a),Ko(),i=a.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(a.flags|=8192):i&&(a.flags|=8192),i?(n&536870912)!==0&&(a.flags&128)===0&&(Je(a),a.subtreeFlags&6&&(a.flags|=8192)):Je(a),n=a.updateQueue,n!==null&&Fl(a,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==n&&(a.flags|=2048),e!==null&&ke(Ui),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),a.memoizedState.cache!==n&&(a.flags|=2048),Pn(oa),Je(a),null;case 25:return null;case 30:return a.flags|=33554432,Je(a),null}throw Error(d(156,a.tag))}function U0(e,a){switch(zo(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return Pn(oa),mn(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return et(a),null;case 31:if(a.memoizedState!==null){if(Pa(a),a.alternate===null)throw Error(d(340));Mi()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 13:if(Pa(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(d(340));Mi()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return Ro(a),e=a.flags,e&65536?(a.flags=e&-65537|128,e=a.memoizedState,e!==null&&(e.rendering=null,e.tail=null),a.flags|=4,a):null;case 4:return mn(),null;case 10:return Pn(a.type),null;case 22:case 23:return Pa(a),Ko(),e!==null&&ke(Ui),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return Pn(oa),null;case 25:return null;default:return null}}function Py(e,a){switch(zo(a),a.tag){case 3:Pn(oa),mn();break;case 26:case 27:case 5:et(a);break;case 4:mn();break;case 31:a.memoizedState!==null&&Pa(a);break;case 13:Pa(a);break;case 19:Ro(a);break;case 10:Pn(a.type);break;case 22:case 23:Pa(a),Ko(),e!==null&&ke(Ui);break;case 24:Pn(oa)}}function wr(e,a){try{var n=a.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var t=i.next;n=t;do{if((n.tag&e)===e){i=void 0;var r=n.create,c=n.inst;i=r(),c.destroy=i}n=n.next}while(n!==t)}}catch(m){Pe(a,a.return,m)}}function pi(e,a,n){try{var i=a.updateQueue,t=i!==null?i.lastEffect:null;if(t!==null){var r=t.next;i=r;do{if((i.tag&e)===e){var c=i.inst,m=c.destroy;if(m!==void 0){c.destroy=void 0,t=a;var k=n,S=m;try{S()}catch(j){Pe(t,k,j)}}}i=i.next}while(i!==r)}}catch(j){Pe(a,a.return,j)}}function Iy(e){var a=e.updateQueue;if(a!==null){var n=e.stateNode;try{Mm(a,n)}catch(i){Pe(e,e.return,i)}}}function Fy(e,a,n){n.props=Pi(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){Pe(e,a,i)}}function An(e,a){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var t=e.stateNode,r=Un(e.memoizedProps,t);(t.ref===null||t.ref.name!==r)&&(t.ref=ek(r)),i=t.ref;break;case 7:if(e.stateNode===null){var c=new Wa(e);b(e.child,!1,Ng,c,void 0,void 0),e.stateNode=c}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(m){Pe(e,a,m)}}function Aa(e,a){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(t){Pe(e,a,t)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(t){Pe(e,a,t)}else n.current=null}function Xl(e,a){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&a!==null)for(var n=0;n<a.length;n++)lk(e.stateNode,a[n])}function Xy(e){for(var a=e.return;a!==null&&(ku(a)&&lk(e.stateNode,a.stateNode),!pu(a));)a=a.return}function Tr(e){for(var a=e.return;a!==null&&(ku(a)&&Bg(e.stateNode,a.stateNode),!pu(a));)a=a.return}function pu(e){return e.tag===5||e.tag===3||e.tag===27}function ku(e){return e&&e.tag===7&&e.stateNode!==null}function fu(e){var a=e.type,n=e.memoizedProps,i=e.stateNode;try{e:switch(a){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break e;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(t){Pe(e,e.return,t)}}function hu(e,a,n){try{var i=e.stateNode;mg(i,e.type,n,a),i[Ka]=a}catch(t){Pe(e,e.return,t)}}function Qy(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&xi(e.type)||e.tag===4}function gu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Qy(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&xi(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function bu(e,a,n,i){var t=e.tag;if(t===5||t===6)t=e.stateNode,a?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(t,a):(a=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,a.appendChild(t),n=n._reactRootContainer,n!=null||a.onclick!==null||(a.onclick=xn)),Xl(e,i),He=!0;else if(t!==4&&(t===27&&(Xl(e,i),i=null,xi(e.type)&&(n=e.stateNode,a=null)),e=e.child,e!==null))for(bu(e,a,n,i),e=e.sibling;e!==null;)bu(e,a,n,i),e=e.sibling}function Ql(e,a,n,i){var t=e.tag;if(t===5||t===6)t=e.stateNode,a?n.insertBefore(t,a):n.appendChild(t),Xl(e,i),He=!0;else if(t!==4&&(t===27&&(Xl(e,i),i=null,xi(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Ql(e,a,n,i),e=e.sibling;e!==null;)Ql(e,a,n,i),e=e.sibling}function Wy(e){var a=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,t=a.attributes;t.length;)a.removeAttributeNode(t[0]);_a(a,i,n),a[va]=e,a[Ka]=n}catch(r){Pe(e,e.return,r)}}var Wl=!1,Ia=null;function Jy(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Wl=!0)}var _n=null;function Zy(){var e=_n;return _n=null,e}var Ra=0;function wt(e,a,n,i,t){return Ra=0,$y(e.child,a,n,i,t)}function $y(e,a,n,i,t){for(var r=!1;e!==null;){if(e.tag===5){var c=e.stateNode;if(i!==null){var m=nd(c);i.push(m),m.view&&(r=!0)}else r||nd(c).view&&(r=!0);Wl=!0,Zp(c,Ra===0?a:a+"_"+Ra,n),Ra++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||$y(e.child,a,n,i,t)&&(r=!0));e=e.sibling}return r}function Cn(e,a){for(;e!==null;)e.tag===5?$p(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||Cn(e.child,a)),e=e.sibling}function Jl(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Jl(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var a=e.memoizedProps;if(a.name==null||a.name==="auto")throw Error(d(544));var n=a.name;a=Gn(a.default,a.share),a!=="none"&&(wt(e,n,a,null,!1)||Cn(e.child,!1))}e=e.sibling}}function vu(e,a){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,t=Un(i,n),r=Gn(i.default,n.paired?i.share:i.enter);r!=="none"?wt(e,t,r,null,!1)?(Jl(e),n.paired||a||Mt(e,i.onEnter)):Cn(e.child,!1):Jl(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)vu(e,a),e=e.sibling;else Jl(e)}function xu(e){if(Ia!==null&&Ia.size!==0){var a=Ia;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var t=a.get(i);if(t!==void 0){var r=Gn(n.default,n.share);if(r!=="none"&&(wt(e,i,r,null,!1)?(r=e.stateNode,t.paired=r,r.paired=t,Mt(e,n.onShare)):Cn(e.child,!1)),a.delete(i),a.size===0)break}}}xu(e)}e=e.sibling}}}function zu(e){if(e.tag===30){var a=e.memoizedProps,n=Un(a,e.stateNode),i=Ia!==null?Ia.get(n):void 0,t=Gn(a.default,i!==void 0?a.share:a.exit);t!=="none"&&(wt(e,n,t,null,!1)?i!==void 0?(t=e.stateNode,i.paired=t,t.paired=i,Ia.delete(n),Mt(e,a.onShare)):Mt(e,a.onExit):Cn(e.child,!1)),Ia!==null&&xu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)zu(e),e=e.sibling;else Ia!==null&&xu(e)}function ep(e){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,n=Un(a,e.stateNode);a=Gn(a.default,a.update),e.flags&=-5,a!=="none"&&wt(e,n,a,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&ep(e);e=e.sibling}}function Su(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.stateNode;a.paired!==null&&(a.paired=null,Cn(e.child,!1))}Su(e)}e=e.sibling}}function Zl(e){if(e.tag===30)e.stateNode.paired=null,Cn(e.child,!1),Su(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Zl(e),e=e.sibling;else Su(e)}function ap(e){for(e=e.child;e!==null;)e.tag===30?Cn(e.child,!1):(e.subtreeFlags&33554432)!==0&&ap(e),e=e.sibling}function Au(e,a,n,i,t,r,c){for(var m=!1;a!==null;){if(a.tag===5){var k=a.stateNode;if(r!==null&&Ra<r.length){var S=r[Ra],j=nd(k);(S.view||j.view)&&(m=!0);var O;if(O=(e.flags&4)===0)if(j.clip)O=!0;else{O=S.rect;var v=j.rect;O=O.y!==v.y||O.x!==v.x||O.height!==v.height||O.width!==v.width}O&&(e.flags|=4),j.abs?j=!S.abs:(S=S.rect,j=j.rect,j=S.height!==j.height||S.width!==j.width),j&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Zp(k,Ra===0?n:n+"_"+Ra,t),m&&(e.flags&4)!==0||(_n===null&&(_n=[]),_n.push(k,Ra===0?i:i+"_"+Ra,a.memoizedProps)),Ra++}else(a.tag!==22||a.memoizedState===null)&&(a.tag===30&&c?e.flags|=a.flags&32:Au(e,a.child,n,i,t,r,c)&&(m=!0));a=a.sibling}return m}function np(e,a){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,t=Un(n,i),r=Gn(n.default,n.update),c;c=e.memoizedState,e.memoizedState=null,i=e;var m=e.child;Ra=0,t=Au(i,m,t,t,r,c,!1),(e.flags&4)!==0&&t&&Mt(e,n.onUpdate)}else(e.subtreeFlags&33554432)!==0&&np(e);e=e.sibling}}var ga=!1,Ve=!1,wn=!1,_u=!1,ip=typeof WeakSet=="function"?WeakSet:Set,ba=null,Tn=!1,jr=!1,$l=!1,Cu=!1;function G0(e,a,n){if(e=e.containerInfo,Ju=Pt,e=sm(e),mo(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else e:{i=(i=e.ownerDocument)&&i.defaultView||window;var t=i.getSelection&&i.getSelection();if(t&&t.rangeCount!==0){i=t.anchorNode;var r=t.anchorOffset,c=t.focusNode;t=t.focusOffset;try{i.nodeType,c.nodeType}catch{i=null;break e}var m=0,k=-1,S=-1,j=0,O=0,v=e,w=null;a:for(;;){for(var W;v!==i||r!==0&&v.nodeType!==3||(k=m+r),v!==c||t!==0&&v.nodeType!==3||(S=m+t),v.nodeType===3&&(m+=v.nodeValue.length),(W=v.firstChild)!==null;)w=v,v=W;for(;;){if(v===e)break a;if(w===i&&++j===r&&(k=m),w===c&&++O===t&&(S=m),(W=v.nextSibling)!==null)break;v=w,w=v.parentNode}v=W}i=k===-1||S===-1?null:{start:k,end:S}}else i=null}i=i||{start:0,end:0}}else i=null;for(Zu={focusedElem:e,selectionRange:i},Pt=!1,n=(n&335544064)===n,ba=a,a=n?9270:1024;ba!==null;){if(e=ba,n&&(i=e.deletions,i!==null))for(r=0;r<i.length;r++)n&&zu(i[r]);if(e.alternate===null&&(e.flags&2)!==0)n&&Jy(e),es(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&zu(i),es(n);continue}else if(i!==null&&i.memoizedState!==null){n&&Jy(e),es(n);continue}}i=e.child,(e.subtreeFlags&a)!==0&&i!==null?(i.return=e,ba=i):(n&&ep(e),es(n))}}Ia=null}function es(e){for(;ba!==null;){var a=ba,n=e,i=a.alternate,t=a.flags;switch(a.tag){case 0:case 11:case 15:break;case 1:if((t&1024)!==0&&i!==null){n=void 0,t=i.memoizedProps,i=i.memoizedState;var r=a.stateNode;try{var c=Pi(a.type,t);n=r.getSnapshotBeforeUpdate(c,i),r.__reactInternalSnapshotBeforeUpdate=n}catch(m){Pe(a,a.return,m)}}break;case 3:if((t&1024)!==0){if(i=a.stateNode.containerInfo,n=i.nodeType,n===9)rd(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":rd(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=Un(i.memoizedProps,i.stateNode),t=a.memoizedProps,t=Gn(t.default,t.update),t!=="none"&&wt(i,n,t,i.memoizedState=[],!0));break;default:if((t&1024)!==0)throw Error(d(163))}if(i=a.sibling,i!==null){i.return=a.return,ba=i;break}ba=a.return}}function tp(e,a,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:jn(e,n),i&4&&wr(5,n);break;case 1:if(jn(e,n),i&4)if(e=n.stateNode,a===null)try{e.componentDidMount()}catch(c){Pe(n,n.return,c)}else{var t=Pi(n.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(t,a,e.__reactInternalSnapshotBeforeUpdate)}catch(c){Pe(n,n.return,c)}}i&64&&Iy(n),i&512&&An(n,n.return);break;case 3:if(jn(e,n),i&64&&(e=n.updateQueue,e!==null)){if(a=null,n.child!==null)switch(n.child.tag){case 27:case 5:a=n.child.stateNode;break;case 1:a=n.child.stateNode}try{Mm(e,a)}catch(c){Pe(n,n.return,c)}}break;case 27:a===null&&i&4&&Wy(n);case 26:case 5:jn(e,n),a===null&&i&4&&fu(n),i&512&&An(n,n.return);break;case 12:jn(e,n);break;case 31:jn(e,n),i&4&&op(e,n);break;case 13:jn(e,n),i&4&&up(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=$0.bind(null,n),Og(e,n))));break;case 22:if(i=n.memoizedState!==null||ga,!i){var r=a!==null&&a.memoizedState!==null||Ve;a=ga,t=Ve,ga=i,(Ve=r)&&!t?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),fn(e,n,i)):jn(e,n),ga=a,Ve=t}break;case 30:jn(e,n),i&512&&An(n,n.return);break;case 7:i&512&&An(n,n.return);default:jn(e,n)}}function wu(e,a){for(e=e.child;e!==null;)rp(e,a),e=e.sibling}function rp(e,a){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(a){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var t=e.stateNode,r=e.memoizedProps.style,c=r!=null&&r.hasOwnProperty("display")?r.display:null;t.style.display=c==null||typeof c=="boolean"?"":(""+c).trim()}}catch(k){Pe(e,e.return,k)}Tu(e,a);break;case 6:try{e.stateNode.nodeValue=a?"":e.memoizedProps,He=!0}catch(k){Pe(e,e.return,k)}break;case 18:try{var m=e.stateNode;a?Jp(m,!0):Jp(e.stateNode,!1)}catch(k){Pe(e,e.return,k)}break;case 22:case 23:e.memoizedState===null&&wu(e,a);break;default:wu(e,a)}}function Tu(e,a){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,i=a;switch(n.tag){case 4:rp(n,i);break e;case 22:n.memoizedState===null&&Tu(n,i);break e;default:Tu(n,i)}}e=e.sibling}}function lp(e){var a=e.alternate;a!==null&&(e.alternate=null,lp(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&rl(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ze=null,Ha=!1;function pn(e,a,n){for(n=n.child;n!==null;)sp(e,a,n),n=n.sibling}function sp(e,a,n){if(wa&&typeof wa.onCommitFiberUnmount=="function")try{wa.onCommitFiberUnmount($n,n)}catch{}switch(n.tag){case 26:Ve||Aa(n,a),pn(e,a,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Ve&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Ve||Aa(n,a),Tr(n);var i=Ze,t=Ha;xi(n.type)&&(Ze=n.stateNode,Ha=!1),pn(e,a,n),ck(n.stateNode,n.type,n.memoizedProps),Ze=i,Ha=t;break;case 5:Ve||Aa(n,a),Tr(n);case 6:if(n.tag===6&&Tr(n),i=Ze,t=Ha,Ze=null,pn(e,a,n),Ze=i,Ha=t,Ze!==null)if(Ha)try{(Ze.nodeType===9?Ze.body:Ze.nodeName==="HTML"?Ze.ownerDocument.body:Ze).removeChild(n.stateNode),He=!0}catch(r){Pe(n,a,r)}else try{Ze.removeChild(n.stateNode),He=!0}catch(r){Pe(n,a,r)}break;case 18:Ze!==null&&(Ha?(e=Ze,Wp(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),It(e)):Wp(Ze,n.stateNode));break;case 4:i=Ze,t=Ha,Ze=n.stateNode.containerInfo,Ha=!0,pn(e,a,n),Ze=i,Ha=t;break;case 0:case 11:case 14:case 15:pi(2,n,a),Ve||pi(4,n,a),pn(e,a,n);break;case 1:Ve||(Aa(n,a),i=n.stateNode,typeof i.componentWillUnmount=="function"&&Fy(n,a,i)),pn(e,a,n);break;case 21:pn(e,a,n);break;case 22:Ve=(i=Ve)||n.memoizedState!==null,pn(e,a,n),Ve=i;break;case 30:Aa(n,a),pn(e,a,n);break;case 7:Ve||Aa(n,a),pn(e,a,n);break;default:pn(e,a,n)}}function op(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{It(e)}catch(n){Pe(a,a.return,n)}}}function up(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{It(e)}catch(n){Pe(a,a.return,n)}}function Y0(e){switch(e.tag){case 31:case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new ip),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new ip),a;default:throw Error(d(435,e.tag))}}function as(e,a){var n=Y0(e);a.forEach(function(i){if(!n.has(i)){n.add(i);var t=eg.bind(null,e,i);i.then(t,t)}})}function Oa(e,a,n){var i=a.deletions;if(i!==null)for(var t=0;t<i.length;t++){var r=i[t],c=e,m=a,k=m;e:for(;k!==null;){switch(k.tag){case 27:if(xi(k.type)){Ze=k.stateNode,Ha=!1;break e}break;case 5:Ze=k.stateNode,Ha=!1;break e;case 3:case 4:Ze=k.stateNode.containerInfo,Ha=!0;break e}k=k.return}if(Ze===null)throw Error(d(160));sp(c,m,r),Ze=null,Ha=!1,c=r.alternate,c!==null&&(c.return=null),r.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)dp(a,e,n),a=a.sibling}var kn=null;function dp(e,a,n){var i=e.alternate,t=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(t&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var r=0;r<i.length;r++){var c=i[r];c.ref.impl=c.nextImpl}Oa(a,e,n),Ma(e),t&4&&(pi(3,e,e.return),wr(3,e),pi(5,e,e.return));break;case 1:Oa(a,e,n),Ma(e),t&512&&(Ve||i===null||Aa(i,i.return)),t&64&&ga&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?a:n.concat(a))));break;case 26:if(r=kn,Oa(a,e,n),Ma(e),t&512&&(Ve||i===null||Aa(i,i.return)),t&4)if(t=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(ga)e.stateNode=Fp(e.type,e.memoizedProps,a.containerInfo,e);else{e:{a=e.type,n=e.memoizedProps,t=r.ownerDocument||r;a:switch(a){case"title":i=t.getElementsByTagName("title")[0],(!i||i[ar]||i[va]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=t.createElement(a),t.head.insertBefore(i,t.querySelector("head > title"))),_a(i,a,n),i[va]=e,fa(i),a=i;break e;case"link":if(r=hk("link","href",t).get(a+(n.href||""))){for(c=0;c<r.length;c++)if(i=r[c],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(c,1);break a}}i=t.createElement(a),_a(i,a,n),t.head.appendChild(i);break;case"meta":if(r=hk("meta","content",t).get(a+(n.content||""))){for(c=0;c<r.length;c++)if(i=r[c],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(c,1);break a}}i=t.createElement(a),_a(i,a,n),t.head.appendChild(i);break;default:throw Error(d(468,a))}i[va]=e,fa(i),a=i}e.stateNode=a}else ga||md(r,e.type,e.stateNode);else e.stateNode=fk(r,n,e.memoizedProps);else t!==n?(t===null?(a=i.stateNode,a===null||Ve||a.parentNode.removeChild(a)):t.count--,n===null?ga||md(r,e.type,e.stateNode):fk(r,n,e.memoizedProps)):n===null&&e.stateNode!==null&&hu(e,e.memoizedProps,i.memoizedProps);break;case 27:Oa(a,e,n),Ma(e),t&512&&(Ve||i===null||Aa(i,i.return)),i!==null&&t&4&&hu(e,e.memoizedProps,i.memoizedProps);break;case 5:if(r=wn,wn=!1,Oa(a,e,n),wn=r,Ma(e),t&512&&(Ve||i===null||Aa(i,i.return)),e.flags&32){a=e.stateNode;try{ut(a,""),He=!0}catch(j){Pe(e,e.return,j)}}t&4&&e.stateNode!=null&&(a=e.memoizedProps,hu(e,a,i!==null?i.memoizedProps:a)),t&1024&&(_u=!0);break;case 6:if(Oa(a,e,n),Ma(e),t&4){if(e.stateNode===null)throw Error(d(162));a=e.memoizedProps,n=e.stateNode;try{n.nodeValue=a,He=!0}catch(j){Pe(e,e.return,j)}}break;case 3:if(He=!1,fs=null,r=kn,kn=Rr(a.containerInfo),Oa(a,e,n),kn=r,Ma(e),t&4&&i!==null&&i.memoizedState.isDehydrated)try{It(a.containerInfo)}catch(j){Pe(e,e.return,j)}_u&&(_u=!1,cp(e)),He=!1;break;case 4:t=wn,wn=ga,i=Bc(),r=kn,kn=Rr(e.stateNode.containerInfo),Oa(a,e,n),Ma(e),kn=r,He&&jr&&($l=!0),He=i,wn=t;break;case 12:Oa(a,e,n),Ma(e);break;case 31:Oa(a,e,n),Ma(e),t&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,as(e,a)));break;case 13:Oa(a,e,n),Ma(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(ts=pa()),t&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,as(e,a)));break;case 22:r=e.memoizedState!==null,c=i!==null&&i.memoizedState!==null;var m=ga,k=Ve,S=wn;ga=m||r,wn=S||r,Ve=k||c,Oa(a,e,n),Ve=k,wn=S,ga=m,Ma(e),t&8192&&(a=e.stateNode,a._visibility=r?a._visibility&-2:a._visibility|1,!r||i===null||c||ga||Ve||(a=c||Ve,n=ga,i=Ve,ga=r||ga,Ve=a,ki(e,2),ga=n,Ve=i),!r&&wn||wu(e,r)),t&4&&(a=e.updateQueue,a!==null&&(n=a.retryQueue,n!==null&&(a.retryQueue=null,as(e,n))));break;case 19:Oa(a,e,n),Ma(e),t&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,as(e,a)));break;case 30:t&512&&(Ve||i===null||Aa(i,i.return)),t=Bc(),r=jr,c=(n&335544064)===n,m=e.memoizedProps,jr=c&&Gn(m.default,m.update)!=="none",Oa(a,e,n),Ma(e),c&&i!==null&&He&&(e.flags|=4),jr=r,He=t;break;case 21:break;case 7:t&512&&(Ve||i===null||Aa(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:Oa(a,e,n),Ma(e)}}function Ma(e){var a=e.flags;if(a&2){try{for(var n,i=e.return;i!==null;){if(Qy(i)){n=i;break}i=i.return}i=null;for(var t=e.return;t!==null;){if(ku(t)){var r=t.stateNode;i===null?i=[r]:i.push(r)}if(pu(t))break;t=t.return}var c=i;if(n==null)throw Error(d(160));switch(n.tag){case 27:var m=n.stateNode,k=gu(e);Ql(e,k,m,c);break;case 5:var S=n.stateNode;n.flags&32&&(ut(S,""),n.flags&=-33);var j=gu(e);Ql(e,j,S,c);break;case 3:case 4:var O=n.stateNode.containerInfo,v=gu(e);bu(e,v,O,c);break;default:throw Error(d(161))}}catch(w){Pe(e,e.return,w)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function cp(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;cp(a),a.tag===5&&a.flags&1024&&(a=a.stateNode,Pt=!0,a.reset(),Pt=!1),e=e.sibling}}function Tt(e,a){if(a.subtreeFlags&9270)for(a=a.child;a!==null;)mp(a,e),a=a.sibling;else np(a)}function mp(e,a){var n=e.alternate;if(n===null)vu(e,!1);else switch(e.tag){case 3:if(Cu=Tn=!1,Zy(),Tt(a,e),!Tn&&!$l){if(e=_n,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var t=e[i+1];$p(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+t+")"})}e=a.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Cu=!0}_n=null;break;case 5:Tt(a,e);break;case 4:i=Tn,Tn=!1,Tt(a,e),Tn&&($l=!0),Tn=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?vu(e,!1):Tt(a,e));break;case 30:i=Tn,t=Zy(),Tn=!1,Tt(a,e),Tn&&(e.flags|=4);var r=e.memoizedProps,c=e.stateNode;a=Un(r,c),c=Un(n.memoizedProps,c);var m=Gn(r.default,r.update);m==="none"?a=!1:(r=n.memoizedState,n.memoizedState=null,n=e.child,Ra=0,a=Au(e,n,a,c,m,r,!0),Ra!==(r===null?0:r.length)&&(e.flags|=32)),(e.flags&4)!==0&&a?(Mt(e,e.memoizedProps.onUpdate),_n=t):t!==null&&(t.push.apply(t,_n),_n=t),Tn=(e.flags&32)!==0?!0:i;break;default:Tt(a,e)}}function jn(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)tp(e,a.alternate,a),a=a.sibling}function ki(e,a){for(e=e.child;e!==null;){var n=e,i=a;switch(n.tag){case 0:case 11:case 14:case 15:pi(4,n,n.return),ki(n,i);break;case 1:Aa(n,n.return);var t=n.stateNode;typeof t.componentWillUnmount=="function"&&Fy(n,n.return,t),ki(n,i);break;case 27:(i&2)!==0&&ck(n.stateNode,n.type,n.memoizedProps);case 5:Aa(n,n.return),n.tag!==5&&n.tag!==27||Tr(n),ki(n,i);break;case 6:Tr(n);break;case 26:Aa(n,n.return),t=n.stateNode,n.memoizedState!==null||t===null||Ve||t.parentNode.removeChild(t),ki(n,i);break;case 22:n.memoizedState===null&&ki(n,i);break;case 30:Aa(n,n.return),ki(n,i);break;case 7:Aa(n,n.return);default:ki(n,i)}e=e.sibling}}function fn(e,a,n){for(n=(a.subtreeFlags&8772)!==0?n:n&-2,a=a.child;a!==null;){var i=a.alternate,t=e,r=a,c=r.flags,m=(n&1)!==0;switch(r.tag){case 0:case 11:case 15:fn(t,r,n),wr(4,r);break;case 1:if(fn(t,r,n),i=r,t=i.stateNode,typeof t.componentDidMount=="function")try{t.componentDidMount()}catch(j){Pe(i,i.return,j)}if(i=r,t=i.updateQueue,t!==null){var k=i.stateNode;try{var S=t.shared.hiddenCallbacks;if(S!==null)for(t.shared.hiddenCallbacks=null,t=0;t<S.length;t++)Om(S[t],k)}catch(j){Pe(i,i.return,j)}}m&&c&64&&Iy(r),An(r,r.return);break;case 27:(n&2)!==0&&Wy(r);case 5:r.tag!==5&&r.tag!==27||Xy(r),fn(t,r,n),m&&i===null&&c&4&&fu(r),An(r,r.return);break;case 6:Xy(r);break;case 26:k=r.stateNode,r.memoizedState!==null||k===null||ga||md(Rr(k.ownerDocument),r.type,k),fn(t,r,n),m&&i===null&&c&4&&fu(r),An(r,r.return);break;case 12:fn(t,r,n);break;case 31:fn(t,r,n),m&&c&4&&op(t,r);break;case 13:fn(t,r,n),m&&c&4&&up(t,r);break;case 22:r.memoizedState===null&&fn(t,r,n),An(r,r.return);break;case 30:fn(t,r,n),An(r,r.return);break;case 7:An(r,r.return);default:fn(t,r,n)}a=a.sibling}}function ju(e,a){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&pr(n))}function Nu(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&pr(e))}function sn(e,a,n,i){var t=(n&335544064)===n;if(a.subtreeFlags&(t?10262:10256))for(a=a.child;a!==null;)yp(e,a,n,i),a=a.sibling;else t&&ap(a)}function yp(e,a,n,i){var t=(n&335544064)===n;t&&a.alternate===null&&a.return!==null&&a.return.alternate!==null&&Zl(a);var r=a.flags;switch(a.tag){case 0:case 11:case 15:sn(e,a,n,i),r&2048&&wr(9,a);break;case 1:sn(e,a,n,i);break;case 3:sn(e,a,n,i),t&&Cu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,a.alternate!==null&&(r=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==r&&(a.refCount++,r!=null&&pr(r)));break;case 12:if(r&2048){sn(e,a,n,i),r=a.stateNode;try{var c=a.memoizedProps,m=c.id,k=c.onPostCommit;typeof k=="function"&&k(m,a.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(S){Pe(a,a.return,S)}}else sn(e,a,n,i);break;case 31:sn(e,a,n,i);break;case 13:sn(e,a,n,i);break;case 23:break;case 22:c=a.stateNode,m=a.alternate,a.memoizedState!==null?(t&&m!==null&&m.memoizedState===null&&Zl(m),c._visibility&2?sn(e,a,n,i):Nr(e,a)):(t&&m!==null&&m.memoizedState!==null&&Zl(a),c._visibility&2?sn(e,a,n,i):(c._visibility|=2,jt(e,a,n,i,(a.subtreeFlags&10256)!==0||!1))),r&2048&&ju(m,a);break;case 24:sn(e,a,n,i),r&2048&&Nu(a.alternate,a);break;case 30:t&&(r=a.alternate,r!==null&&(Cn(r.child,!0),Cn(a.child,!0))),sn(e,a,n,i);break;default:sn(e,a,n,i)}}function jt(e,a,n,i,t){for(t=t&&((a.subtreeFlags&10256)!==0||!1),a=a.child;a!==null;){var r=e,c=a,m=n,k=i,S=c.flags;switch(c.tag){case 0:case 11:case 15:jt(r,c,m,k,t),wr(8,c);break;case 23:break;case 22:var j=c.stateNode;c.memoizedState!==null?j._visibility&2?jt(r,c,m,k,t):Nr(r,c):(j._visibility|=2,jt(r,c,m,k,t)),t&&S&2048&&ju(c.alternate,c);break;case 24:jt(r,c,m,k,t),t&&S&2048&&Nu(c.alternate,c);break;default:jt(r,c,m,k,t)}a=a.sibling}}function Nr(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var n=e,i=a,t=i.flags;switch(i.tag){case 22:Nr(n,i),t&2048&&ju(i.alternate,i);break;case 24:Nr(n,i),t&2048&&Nu(i.alternate,i);break;default:Nr(n,i)}a=a.sibling}}var Ii=8192;function Fi(e,a,n){if(e.subtreeFlags&Ii)for(e=e.child;e!==null;)pp(e,a,n),e=e.sibling}function pp(e,a,n){switch(e.tag){case 26:Fi(e,a,n),e.flags&Ii&&(e.memoizedState!==null?Xg(n,kn,e.memoizedState,e.memoizedProps):(e=e.stateNode,(a&335544128)===a&&xk(n,e)));break;case 5:Fi(e,a,n),e.flags&Ii&&(e=e.stateNode,(a&335544128)===a&&xk(n,e));break;case 3:case 4:var i=kn;kn=Rr(e.stateNode.containerInfo),Fi(e,a,n),kn=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=Ii,Ii=16777216,Fi(e,a,n),Ii=i):Fi(e,a,n));break;case 30:if((e.flags&Ii)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var t=e.stateNode;t.paired=null,Ia===null&&(Ia=new Map),Ia.set(i,t)}Fi(e,a,n);break;default:Fi(e,a,n)}}function kp(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function Br(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];ba=i,hp(i,e)}kp(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)fp(e),e=e.sibling}function fp(e){switch(e.tag){case 0:case 11:case 15:Br(e),e.flags&2048&&pi(9,e,e.return);break;case 3:Br(e);break;case 12:Br(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,ns(e)):Br(e);break;default:Br(e)}}function ns(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];ba=i,hp(i,e)}kp(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:pi(8,a,a.return),ns(a);break;case 22:n=a.stateNode,n._visibility&2&&(n._visibility&=-3,ns(a));break;default:ns(a)}e=e.sibling}}function hp(e,a){for(;ba!==null;){var n=ba;switch(n.tag){case 0:case 11:case 15:pi(8,n,a);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:pr(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,ba=i;else e:for(n=e;ba!==null;){i=ba;var t=i.sibling,r=i.return;if(lp(i),i===n){ba=null;break e}if(t!==null){t.return=r,ba=t;break e}ba=r}}}var V0={getCacheForType:function(e){var a=xa(oa),n=a.data.get(e);return n===void 0&&(n=e(),a.data.set(e,n)),n},cacheSignal:function(){return xa(oa).controller.signal}},q0=typeof WeakMap=="function"?WeakMap:Map,Ge=0,Xe=null,Ee=null,Me=0,qe=0,Fa=null,fi=!1,Nt=!1,Bu=!1,Wn=0,na=0,hi=0,Xi=0,is=0,Xa=0,Bt=0,Er=null,Ua=null,Eu=!1,ts=0,gp=0,rs=1/0,ls=null,gi=null,ea=0,hn=null,Qi=null,Nn=0,Lu=0,Ou=null,bp=null,Et=null,Lt=null,Ot=null,Lr=0,ss=null;function Qa(){return(Ge&2)!==0&&Me!==0?Me&-Me:$.T!==null?qu():zc()}function vp(){if(Xa===0)if((Me&536870912)===0||Ne){var e=al;al<<=1,(al&3932160)===0&&(al=262144),Xa=e}else Xa=536870912;return e=za.current,e!==null&&(e.flags|=32),Xa}function Mt(e,a){if(a!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=ek(Un(e.memoizedProps,n))),Lt===null&&(Lt=[]),Lt.push(a.bind(null,i))}}function Ga(e,a,n){(e===Xe&&(qe===2||qe===9)||e.cancelPendingCommit!==null)&&(Kt(e,0),bi(e,Me,Xa,!1)),er(e,n),((Ge&2)===0||e!==Xe)&&(e===Xe&&((Ge&2)===0&&(Xi|=n),na===4&&bi(e,Me,Xa,!1)),Bn(e))}function xp(e,a,n){if((Ge&6)!==0)throw Error(d(327));var i=!n&&(a&127)===0&&(a&e.expiredLanes)===0||$t(e,a),t=i?F0(e,a):Ku(e,a,!0),r=i;do{if(t===0){Nt&&!i&&bi(e,a,0,!1);break}else{if(n=e.current.alternate,r&&!P0(n)){t=Ku(e,a,!1),r=!1;continue}if(t===2){if(r=a,e.errorRecoveryDisabledLanes&r)var c=0;else c=e.pendingLanes&-536870913,c=c!==0?c:c&536870912?536870912:0;if(c!==0){a=c;e:{var m=e;t=Er;var k=m.current.memoizedState.isDehydrated;if(k&&(Kt(m,c).flags|=256),c=Ku(m,c,!1),c!==2&&c!==6){if(Bu&&!k){m.errorRecoveryDisabledLanes|=r,Xi|=r,t=4;break e}r=Ua,Ua=t,r!==null&&(Ua===null?Ua=r:Ua.push.apply(Ua,r))}t=c}if(r=!1,t!==2)continue}}if(t===1){Kt(e,0),bi(e,a,0,!0);break}e:{switch(i=e,r=t,r){case 0:case 1:throw Error(d(345));case 4:if((a&4194048)!==a&&(a&62914560)!==a)break;case 6:bi(i,a,Xa,!fi);break e;case 2:Ua=null;break;case 3:case 5:break;default:throw Error(d(329))}if((a&62914560)===a&&(t=ts+300-pa(),10<t)){if(bi(i,a,Xa,!fi),il(i,0,!0)!==0)break e;Nn=a,i.timeoutHandle=ad(zp.bind(null,i,n,Ua,ls,Eu,a,Xa,Xi,Bt,fi,r,"Throttled",-0,0),t);break e}zp(i,n,Ua,ls,Eu,a,Xa,Xi,Bt,fi,r,null,-0,0)}}break}while(!0);Bn(e)}function zp(e,a,n,i,t,r,c,m,k,S,j,O,v,w){e.timeoutHandle=-1;var W=a.subtreeFlags,te=(r&335544064)===r;if(O=null,(te||W&8192||(W&16785408)===16785408)&&(O={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:xn},Ia=null,pp(a,r,O),te&&(W=O,te=e.containerInfo,te=(te.nodeType===9?te:te.ownerDocument).__reactViewTransition,te!=null&&(W.count++,W.waitingForViewTransition=!0,W=Gr.bind(W),te.finished.then(W,W))),W=(r&62914560)===r?ts-pa():(r&4194048)===r?gp-pa():0,W=Qg(O,W),W!==null)){Nn=r,e.cancelPendingCommit=W(Np.bind(null,e,a,r,n,i,t,c,m,k,S,j,O,null,v,w)),bi(e,r,c,!S);return}Np(e,a,r,n,i,t,c,m,k,S,j,O)}function P0(e){for(var a=e;;){var n=a.tag;if((n===0||n===11||n===15)&&a.flags&16384&&(n=a.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var t=n[i],r=t.getSnapshot;t=t.value;try{if(!qa(r(),t))return!1}catch{return!1}}if(n=a.child,a.subtreeFlags&16384&&n!==null)n.return=a,a=n;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function bi(e,a,n,i){a=hc(e,a),a&=~is,a&=~Xi,e.suspendedLanes|=a,e.pingedLanes&=~a,i&&(e.warmLanes|=a),i=e.expirationTimes;for(var t=a;0<t;){var r=31-Ya(t),c=1<<r;i[r]=-1,t&=~c}n!==0&&bc(e,n,a)}function os(){return(Ge&6)===0?(Or(0),!1):!0}function Mu(){if(Ee!==null){if(qe===0)var e=Ee.return;else e=Ee,qn=Ki=null,Vo(e),zt=null,hr=0,e=Ee;for(;e!==null;)Py(e.alternate,e),e=e.return;Ee=null}}function Kt(e,a){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,kg(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Nn=0,Mu(),Xe=e,Ee=n=Yn(e.current,null),Me=a,qe=0,Fa=null,fi=!1,Nt=$t(e,a),Bu=!1,Bt=Xa=is=Xi=hi=na=0,Ua=Er=null,Eu=!1,Wn=hc(e,a),fl(),n}function Sp(e,a){Ce=null,$.H=Gl,a===xt||a===wl?(a=Nm(),qe=3):a===No?(a=Nm(),qe=4):qe=a===tu?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,Fa=a,Ee===null&&(na=1,Yl(e,nn(a,e.current)))}function Ap(){var e=za.current;return e===null?!0:(Me&4194048)===Me?Ta===null:(Me&62914560)===Me||(Me&536870912)!==0?e===Ta:!1}function _p(){var e=$.H;return $.H=Gl,e===null?Gl:e}function Cp(){var e=$.A;return $.A=V0,e}function us(){na=4,fi||(Me&4194048)!==Me&&za.current!==null||(Nt=!0),(hi&134217727)===0&&(Xi&134217727)===0||Xe===null||bi(Xe,Me,Xa,!1)}function Ku(e,a,n){var i=Ge;Ge|=2;var t=_p(),r=Cp();(Xe!==e||Me!==a)&&(ls=null,Kt(e,a)),a=!1;var c=na;e:do try{if(qe!==0&&Ee!==null){var m=Ee,k=Fa;switch(qe){case 8:Mu(),c=6;break e;case 3:case 2:case 9:case 6:za.current===null&&(a=!0);var S=qe;if(qe=0,Fa=null,Dt(e,m,k,S),n&&Nt){c=0;break e}break;default:S=qe,qe=0,Fa=null,Dt(e,m,k,S)}}I0(),c=na;break}catch(j){Sp(e,j)}while(!0);return a&&e.shellSuspendCounter++,qn=Ki=null,Ge=i,$.H=t,$.A=r,Ee===null&&(Xe=null,Me=0,fl()),c}function I0(){for(;Ee!==null;)wp(Ee)}function F0(e,a){var n=Ge;Ge|=2;var i=_p(),t=Cp();Xe!==e||Me!==a?(ls=null,rs=pa()+500,Kt(e,a)):Nt=$t(e,a);e:do try{if(qe!==0&&Ee!==null){a=Ee;var r=Fa;a:switch(qe){case 1:qe=0,Fa=null,Dt(e,a,r,1);break;case 2:case 9:if(Tm(r)){qe=0,Fa=null,Tp(a);break}a=function(){qe!==2&&qe!==9||Xe!==e||(qe=7),Bn(e)},r.then(a,a);break e;case 3:qe=7;break e;case 4:qe=5;break e;case 7:Tm(r)?(qe=0,Fa=null,Tp(a)):(qe=0,Fa=null,Dt(e,a,r,7));break;case 5:var c=null;switch(Ee.tag){case 26:c=Ee.memoizedState;case 5:case 27:var m=Ee;if(c?bk(c):m.stateNode.complete){qe=0,Fa=null;var k=m.sibling;if(k!==null)Ee=k;else{var S=m.return;S!==null?(Ee=S,ds(S)):Ee=null}break a}}qe=0,Fa=null,Dt(e,a,r,5);break;case 6:qe=0,Fa=null,Dt(e,a,r,6);break;case 8:Mu(),na=6;break e;default:throw Error(d(462))}}X0();break}catch(j){Sp(e,j)}while(!0);return qn=Ki=null,$.H=i,$.A=t,Ge=n,Ee!==null?0:(Xe=null,Me=0,fl(),na)}function X0(){for(;Ee!==null&&!qs();)wp(Ee)}function wp(e){var a=Vy(e.alternate,e,Wn);e.memoizedProps=e.pendingProps,a===null?ds(e):Ee=a}function Tp(e){var a=e,n=a.alternate;switch(a.tag){case 15:case 0:a=Ky(n,a,a.pendingProps,a.type,void 0,Me);break;case 11:a=Ky(n,a,a.pendingProps,a.type.render,a.ref,Me);break;case 5:Vo(a);var i=a;i===ha&&(Ne?(zl(i),i.tag===5&&i.stateNode!=null&&(We=i.stateNode)):(zl(i),Ne=!0));default:Py(n,a),a=Ee=hm(a,Wn),a=Vy(n,a,Wn)}e.memoizedProps=e.pendingProps,a===null?ds(e):Ee=a}function Dt(e,a,n,i){qn=Ki=null,Vo(a),zt=null,hr=0;var t=a.return;try{if(M0(e,t,a,n,Me)){na=1,Yl(e,nn(n,e.current)),Ee=null;return}}catch(r){if(t!==null)throw Ee=t,r;na=1,Yl(e,nn(n,e.current)),Ee=null;return}a.flags&32768?(Ne||i===1?e=!0:Nt||(Me&536870912)!==0?e=!1:(fi=e=!0,(i===2||i===9||i===3||i===6)&&(i=za.current,i!==null&&i.tag===13&&(i.flags|=16384))),jp(a,e)):ds(a)}function ds(e){var a=e;do{if((a.flags&32768)!==0){jp(a,fi);return}e=a.return;var n=H0(a.alternate,a,Wn);if(n!==null){Ee=n;return}if(a=a.sibling,a!==null){Ee=a;return}Ee=a=e}while(a!==null);na===0&&(na=5)}function jp(e,a){do{var n=U0(e.alternate,e);if(n!==null){n.flags&=32767,Ee=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!a&&(e=e.sibling,e!==null)){Ee=e;return}Ee=e=n}while(e!==null);na=6,Ee=null}function Np(e,a,n,i,t,r,c,m,k,S,j,O){e.cancelPendingCommit=null;do cs();while(ea!==0);if((Ge&6)!==0)throw Error(d(327));if(a!==null){if(a===e.current)throw Error(d(177));e===Xe&&(Ee=Xe=null,Me=0),Qi=a,hn=e,Nn=n,Ou=t,bp=i,Q0(e,a,n,c,m,k,O)}}function Q0(e,a,n,i,t,r,c){var m=a.lanes|a.childLanes;if(Lu=m,m|=ho,xh(e,n,m,i,t,r),Lt=null,(n&335544064)===n?(Ot=S0(e),i=10262):(Ot=null,i=10256),(a.subtreeFlags&i)!==0||(a.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,ag(Kn,function(){return Uu(),null})):(e.callbackNode=null,e.callbackPriority=0),Wl=!1,i=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||i){i=$.T,$.T=null,t=ue.p,ue.p=2,r=Ge,Ge|=4;try{G0(e,a,n)}finally{Ge=r,ue.p=t,$.T=i}}ea=1,Wl?Et=xg(c,e.containerInfo,Ot,Du,Ru,J0,Hu,Uu,W0):(Du(),Ru(),Hu())}function W0(e){if(ea!==0){var a=hn.onRecoverableError;a(e,{componentStack:null})}}function J0(){ea===3&&(ea=0,mp(Qi,hn),ea=4)}function Du(){if(ea===1){ea=0;var e=hn,a=Qi,n=Nn,i=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||i){i=$.T,$.T=null;var t=ue.p;ue.p=2;var r=Ge;Ge|=4;try{jr=$l=!1,dp(a,e,n),n=Zu;var c=sm(e.containerInfo),m=n.focusedElem,k=n.selectionRange;if(c!==m&&m&&m.ownerDocument&&lm(m.ownerDocument.documentElement,m)){if(k!==null&&mo(m)){var S=k.start,j=k.end;if(j===void 0&&(j=S),"selectionStart"in m)m.selectionStart=S,m.selectionEnd=Math.min(j,m.value.length);else{var O=m.ownerDocument||document,v=O&&O.defaultView||window;if(v.getSelection){var w=v.getSelection(),W=m.textContent.length,te=Math.min(k.start,W),we=k.end===void 0?te:Math.min(k.end,W);!w.extend&&te>we&&(c=we,we=te,te=c);var z=rm(m,te),f=rm(m,we);if(z&&f&&(w.rangeCount!==1||w.anchorNode!==z.node||w.anchorOffset!==z.offset||w.focusNode!==f.node||w.focusOffset!==f.offset)){var _=O.createRange();_.setStart(z.node,z.offset),w.removeAllRanges(),te>we?(w.addRange(_),w.extend(f.node,f.offset)):(_.setEnd(f.node,f.offset),w.addRange(_))}}}}for(O=[],w=m;w=w.parentNode;)w.nodeType===1&&O.push({element:w,left:w.scrollLeft,top:w.scrollTop});for(typeof m.focus=="function"&&m.focus(),m=0;m<O.length;m++){var E=O[m];E.element.scrollLeft=E.left,E.element.scrollTop=E.top}}Pt=!!Ju,Zu=Ju=null}finally{Ge=r,ue.p=t,$.T=i}}e.current=a,ea=2}}function Ru(){if(ea===2){ea=0;var e=hn,a=Qi,n=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||n){n=$.T,$.T=null;var i=ue.p;ue.p=2;var t=Ge;Ge|=4;try{tp(e,a.alternate,a)}finally{Ge=t,ue.p=i,$.T=n}}ea=3}}function Hu(){if(ea===4||ea===3){ea=0;var e=Et;Et=null,Mn();var a=hn,n=Qi,i=Nn,t=bp,r=(i&335544064)===i?10262:10256;if((n.subtreeFlags&r)!==0||(n.flags&r)!==0?ea=5:(ea=0,Qi=hn=null,Bp(a,a.pendingLanes)),r=a.pendingLanes,r===0&&(gi=null),Fs(i),n=n.stateNode,wa&&typeof wa.onCommitFiberRoot=="function")try{wa.onCommitFiberRoot($n,n,void 0,(n.current.flags&128)===128)}catch{}if(t!==null){n=$.T,r=ue.p,ue.p=2,$.T=null;try{for(var c=a.onRecoverableError,m=0;m<t.length;m++){var k=t[m];c(k.value,{componentStack:k.stack})}}finally{$.T=n,ue.p=r}}if(t=Lt,c=Ot,Ot=null,t!==null&&(Lt=null,c===null&&(c=[]),e!==null))for(k=0;k<t.length;k++)n=(0,t[k])(c),n!==void 0&&e.finished.finally(n);(Nn&3)!==0&&cs(),Bn(a),r=a.pendingLanes,(i&261930)!==0&&(r&42)!==0?a===ss?Lr++:(Lr=0,ss=a):(Lr=0,ss=null),Or(0)}}function Bp(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,pr(a)))}function cs(){return Et!==null&&(Et.skipTransition(),Et=null),Du(),Ru(),Hu(),Uu()}function Uu(){if(ea!==5)return!1;var e=hn,a=Lu;Lu=0;var n=Fs(Nn),i=$.T,t=ue.p;try{ue.p=32>n?32:n,$.T=null,n=Ou,Ou=null;var r=hn,c=Nn;if(ea=0,Qi=hn=null,Nn=0,(Ge&6)!==0)throw Error(d(331));var m=Ge;if(Ge|=4,fp(r.current),yp(r,r.current,c,n),Ge=m,Or(0,!1),wa&&typeof wa.onPostCommitFiberRoot=="function")try{wa.onPostCommitFiberRoot($n,r)}catch{}return!0}finally{ue.p=t,$.T=i,Bp(e,a)}}function Ep(e,a,n){a=nn(n,a),a=iu(e.stateNode,a,2),e=di(e,a,2),e!==null&&(er(e,2),Bn(e))}function Pe(e,a,n){if(e.tag===3)Ep(e,e,n);else for(;a!==null;){if(a.tag===3){Ep(a,e,n);break}else if(a.tag===1){var i=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(gi===null||!gi.has(i))){e=nn(n,e),n=Ty(2),i=di(a,n,2),i!==null&&(jy(n,i,a,e),er(i,2),Bn(i));break}}a=a.return}}function Gu(e,a,n){var i=e.pingCache;if(i===null){i=e.pingCache=new q0;var t=new Set;i.set(a,t)}else t=i.get(a),t===void 0&&(t=new Set,i.set(a,t));t.has(n)||(Bu=!0,t.add(n),e=Z0.bind(null,e,a,n),a.then(e,e))}function Z0(e,a,n){var i=e.pingCache;i!==null&&i.delete(a),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Xe===e&&(Me&n)===n&&((na===4||na===3&&(Me&62914560)===Me&&300>pa()-ts)&&(Ge&2)===0?Kt(e,0):is|=n,Bt===Me&&(Bt=0)),Bn(e)}function Lp(e,a){a===0&&(a=gc()),e=Li(e,a),e!==null&&(er(e,a),Bn(e))}function $0(e){var a=e.memoizedState,n=0;a!==null&&(n=a.retryLane),Lp(e,n)}function eg(e,a){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,t=e.memoizedState;t!==null&&(n=t.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(d(314))}i!==null&&i.delete(a),Lp(e,n)}function ag(e,a){return Na(e,a)}var Rt=null,Ht=null,Yu=!1,ms=!1,Vu=!1,vi=0;function Bn(e){e!==Ht&&e.next===null&&(Ht===null?Rt=Ht=e:Ht=Ht.next=e),ms=!0,Yu||(Yu=!0,ig())}function Or(e,a){if(!Vu&&ms){Vu=!0;do for(var n=!1,i=Rt;i!==null;){if(e!==0){var t=i.pendingLanes;if(t===0)var r=0;else{var c=i.suspendedLanes,m=i.pingedLanes;r=(1<<31-Ya(42|e)+1)-1,r&=t&~(c&~m),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(n=!0,Dp(i,r))}else r=Me,r=il(i,i===Xe?r:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(r&3)===0||$t(i,r)||(n=!0,Dp(i,r));i=i.next}while(n);Vu=!1}}function ng(){Op()}function Op(){ms=Yu=!1;var e=0;vi!==0&&pg()&&(e=vi);for(var a=pa(),n=null,i=Rt;i!==null;){var t=i.next,r=Mp(i,a);r===0?(i.next=null,n===null?Rt=t:n.next=t,t===null&&(Ht=n)):(n=i,(e!==0||(r&3)!==0)&&(ms=!0)),i=t}ea!==0&&ea!==5||Or(e),vi!==0&&(vi=0)}function Mp(e,a){for(var n=e.suspendedLanes,i=e.pingedLanes,t=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var c=31-Ya(r),m=1<<c,k=t[c];k===-1?((m&n)===0||(m&i)!==0)&&(t[c]=vh(m,a)):k<=a&&(e.expiredLanes|=m),r&=~m}if(a=Xe,n=Me,n=il(e,e===a?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===a&&(qe===2||qe===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&nt(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||$t(e,n)){if(a=n&-n,a===e.callbackPriority)return a;switch(i!==null&&nt(i),Fs(n)){case 2:case 8:n=Zt;break;case 32:n=Kn;break;case 268435456:n=Ba;break;default:n=Kn}return i=Kp.bind(null,e),n=Na(n,i),e.callbackPriority=a,e.callbackNode=n,a}return i!==null&&i!==null&&nt(i),e.callbackPriority=2,e.callbackNode=null,2}function Kp(e,a){if(ea!==0&&ea!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(cs()&&e.callbackNode!==n)return null;var i=Me;return i=il(e,e===Xe?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(xp(e,i,a),Mp(e,pa()),e.callbackNode!=null&&e.callbackNode===n?Kp.bind(null,e):null)}function Dp(e,a){if(cs())return null;xp(e,a,!0)}function ig(){fg(function(){(Ge&6)!==0?Na(Jt,ng):Op()})}function qu(){if(vi===0){var e=Hi;e===0&&(e=el,el<<=1,(el&261888)===0&&(el=256)),vi=e}return vi}function Rp(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ol(e)}function tg(e,a,n,i,t){if(a==="submit"&&n&&n.stateNode===t){var r=Rp((t[Ka]||null).action),c=i.submitter;c&&(a=(a=c[Ka]||null)?Rp(a.formAction):c.getAttribute("formAction"),a!==null&&(r=a,c=null));var m=new ml("action","action",null,i,t);e.push({event:m,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(vi!==0){var k=new FormData(t,c);Zo(n,{pending:!0,data:k,method:t.method,action:r},null,k)}}else typeof r=="function"&&(m.preventDefault(),k=new FormData(t,c),Zo(n,{pending:!0,data:k,method:t.method,action:r},r,k))},currentTarget:t}]})}}for(var Pu=0;Pu<fo.length;Pu++){var Iu=fo[Pu],rg=Iu.toLowerCase(),lg=Iu[0].toUpperCase()+Iu.slice(1);yn(rg,"on"+lg)}yn(dm,"onAnimationEnd"),yn(cm,"onAnimationIteration"),yn(mm,"onAnimationStart"),yn("dblclick","onDoubleClick"),yn("focusin","onFocus"),yn("focusout","onBlur"),yn(k0,"onTransitionRun"),yn(f0,"onTransitionStart"),yn(h0,"onTransitionCancel"),yn(ym,"onTransitionEnd"),st("onMouseEnter",["mouseout","mouseover"]),st("onMouseLeave",["mouseout","mouseover"]),st("onPointerEnter",["pointerout","pointerover"]),st("onPointerLeave",["pointerout","pointerover"]),Ni("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ni("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ni("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ni("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ni("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ni("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Mr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),sg=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Mr));function Hp(e,a){a=(a&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],t=i.event;i=i.listeners;e:{var r=void 0;if(a)for(var c=i.length-1;0<=c;c--){var m=i[c],k=m.instance,S=m.currentTarget;if(m=m.listener,k!==r&&t.isPropagationStopped())break e;r=m,t.currentTarget=S;try{r(t)}catch(j){kl(j)}t.currentTarget=null,r=k}else for(c=0;c<i.length;c++){if(m=i[c],k=m.instance,S=m.currentTarget,m=m.listener,k!==r&&t.isPropagationStopped())break e;r=m,t.currentTarget=S;try{r(t)}catch(j){kl(j)}t.currentTarget=null,r=k}}}}function Le(e,a){var n=a[Ac];n===void 0&&(n=a[Ac]=new Set);var i=e+"__bubble";n.has(i)||(Up(a,e,2,!1),n.add(i))}function Fu(e,a,n){var i=0;a&&(i|=4),Up(n,e,i,a)}var ys="_reactListening"+Math.random().toString(36).slice(2);function Xu(e){if(!e[ys]){e[ys]=!0,wc.forEach(function(n){n!=="selectionchange"&&(sg.has(n)||Fu(n,!1,e),Fu(n,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[ys]||(a[ys]=!0,Fu("selectionchange",!1,a))}}function Up(e,a,n,i){switch(jk(a)){case 2:var t=$g;break;case 8:t=eb;break;default:t=pd}n=t.bind(null,a,n,e),t=void 0,!ao||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(t=!0),i?t!==void 0?e.addEventListener(a,n,{capture:!0,passive:t}):e.addEventListener(a,n,!0):t!==void 0?e.addEventListener(a,n,{passive:t}):e.addEventListener(a,n,!1)}function Qu(e,a,n,i,t){var r=i;if((a&1)===0&&(a&2)===0&&i!==null)e:for(;;){if(i===null)return;var c=i.tag;if(c===3||c===4){var m=i.stateNode.containerInfo;if(m===t)break;if(c===4)for(c=i.return;c!==null;){var k=c.tag;if((k===3||k===4)&&c.stateNode.containerInfo===t)return;c=c.return}for(;m!==null;){if(c=ji(m),c===null)return;if(k=c.tag,k===5||k===6||k===26||k===27){i=r=c;continue e}m=m.parentNode}}i=i.return}Uc(function(){var S=r,j=$s(n),O=[];e:{var v=pm.get(e);if(v!==void 0){var w=ml,W=e;switch(e){case"keypress":if(dl(n)===0)break e;case"keydown":case"keyup":w=Ph;break;case"focusin":W="focus",w=ro;break;case"focusout":W="blur",w=ro;break;case"beforeblur":case"afterblur":w=ro;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":w=Vc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":w=Lh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":w=Wh;break;case dm:case cm:case mm:w=Kh;break;case ym:w=Zh;break;case"scroll":case"scrollend":w=Bh;break;case"wheel":w=e0;break;case"copy":case"cut":case"paste":w=Rh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":w=Pc;break;case"submit":w=Xh;break;case"toggle":case"beforetoggle":w=n0}var te=(a&4)!==0,we=!te&&(e==="scroll"||e==="scrollend"),z=te?v!==null?v+"Capture":null:v;te=[];for(var f=S,_;f!==null;){var E=f;if(_=E.stateNode,E=E.tag,E!==5&&E!==26&&E!==27||_===null||z===null||(E=ir(f,z),E!=null&&te.push(Kr(f,E,_))),we)break;f=f.return}0<te.length&&(v=new w(v,W,null,n,j),O.push({event:v,listeners:te}))}}if((a&7)===0){e:{if(w=e==="mouseover"||e==="pointerover",v=e==="mouseout"||e==="pointerout",w&&n!==Zs&&(W=n.relatedTarget||n.fromElement)&&(ji(W)||W[tt]))break e;(v||w)&&(W=j.window===j?j:(w=j.ownerDocument)?w.defaultView||w.parentWindow:window,v?(w=n.relatedTarget||n.toElement,v=S,w=w?ji(w):null,w!==null&&(we=p(w),te=w.tag,w!==we||te!==5&&te!==27&&te!==6)&&(w=null)):(v=null,w=S),v!==w&&(te=Vc,E="onMouseLeave",z="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(te=Pc,E="onPointerLeave",z="onPointerEnter",f="pointer"),we=v==null?W:nr(v),_=w==null?W:nr(w),W=new te(E,f+"leave",v,n,j),W.target=we,W.relatedTarget=_,E=null,ji(j)===S&&(te=new te(z,f+"enter",w,n,j),te.target=_,te.relatedTarget=we,E=te),we=E,te=v&&w?pe(v,w,og):null,v!==null&&Gp(O,W,v,te,!1),w!==null&&we!==null&&Gp(O,we,w,te,!0)))}e:{if(v=S?nr(S):window,w=v.nodeName&&v.nodeName.toLowerCase(),w==="select"||w==="input"&&v.type==="file")var ae=$c;else if(Jc(v))if(em)ae=m0;else{ae=d0;var Ke=u0}else w=v.nodeName,!w||w.toLowerCase()!=="input"||v.type!=="checkbox"&&v.type!=="radio"?S&&Js(S.elementType)&&(ae=$c):ae=c0;if(ae&&(ae=ae(e,S))){Zc(O,ae,n,j);break e}Ke&&Ke(e,v,S)}switch(Ke=S?nr(S):window,e){case"focusin":(Jc(Ke)||Ke.contentEditable==="true")&&(yt=Ke,yo=S,cr=null);break;case"focusout":cr=yo=yt=null;break;case"mousedown":po=!0;break;case"contextmenu":case"mouseup":case"dragend":po=!1,om(O,n,j);break;case"selectionchange":if(p0)break;case"keydown":case"keyup":om(O,n,j)}var me;if(so)e:{switch(e){case"compositionstart":var ge="onCompositionStart";break e;case"compositionend":ge="onCompositionEnd";break e;case"compositionupdate":ge="onCompositionUpdate";break e}ge=void 0}else mt?Qc(e,n)&&(ge="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(ge="onCompositionStart");ge&&(Ic&&n.locale!=="ko"&&(mt||ge!=="onCompositionStart"?ge==="onCompositionEnd"&&mt&&(me=Gc()):(ai=j,no="value"in ai?ai.value:ai.textContent,mt=!0)),Ke=ps(S,ge),0<Ke.length&&(ge=new qc(ge,e,null,n,j),O.push({event:ge,listeners:Ke}),me?ge.data=me:(me=Wc(n),me!==null&&(ge.data=me)))),(me=t0?r0(e,n):l0(e,n))&&(ge=ps(S,"onBeforeInput"),0<ge.length&&(Ke=new qc("onBeforeInput","beforeinput",null,n,j),O.push({event:Ke,listeners:ge}),Ke.data=me)),tg(O,e,S,n,j)}Hp(O,a)})}function Kr(e,a,n){return{instance:e,listener:a,currentTarget:n}}function ps(e,a){for(var n=a+"Capture",i=[];e!==null;){var t=e,r=t.stateNode;if(t=t.tag,t!==5&&t!==26&&t!==27||r===null||(t=ir(e,n),t!=null&&i.unshift(Kr(e,t,r)),t=ir(e,a),t!=null&&i.push(Kr(e,t,r))),e.tag===3)return i;e=e.return}return[]}function og(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Gp(e,a,n,i,t){for(var r=a._reactName,c=[];n!==null&&n!==i;){var m=n,k=m.alternate,S=m.stateNode;if(m=m.tag,k!==null&&k===i)break;m!==5&&m!==26&&m!==27||S===null||(k=S,t?(S=ir(n,r),S!=null&&c.unshift(Kr(n,S,k))):t||(S=ir(n,r),S!=null&&c.push(Kr(n,S,k)))),n=n.return}c.length!==0&&e.push({event:a,listeners:c})}var ug=/\r\n?/g,dg=/\u0000|\uFFFD/g;function Yp(e){return(typeof e=="string"?e:""+e).replace(ug,`
`).replace(dg,"")}function Vp(e,a){return a=Yp(a),Yp(e)===a}function Ie(e,a,n,i,t,r){switch(n){case"children":if(typeof i=="string")a==="body"||a==="textarea"&&i===""||ut(e,i);else if(typeof i=="number"||typeof i=="bigint")a!=="body"&&ut(e,""+i);else return;break;case"className":sl(e,"class",i);break;case"tabIndex":sl(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":sl(e,n,i);break;case"style":Rc(e,i,r);return;case"data":if(a!=="object"){sl(e,"data",i);break}case"src":case"href":if(i===""&&(a!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=ol(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(n==="formAction"?(a!=="input"&&Ie(e,a,"name",t.name,t,null),Ie(e,a,"formEncType",t.formEncType,t,null),Ie(e,a,"formMethod",t.formMethod,t,null),Ie(e,a,"formTarget",t.formTarget,t,null)):(Ie(e,a,"encType",t.encType,t,null),Ie(e,a,"method",t.method,t,null),Ie(e,a,"target",t.target,t,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=ol(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=xn);return;case"onScroll":i!=null&&Le("scroll",e);return;case"onScrollEnd":i!=null&&Le("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(d(61));if(n=i.__html,n!=null){if(t.children!=null)throw Error(d(60));(r!=null?r.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=ol(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":Le("beforetoggle",e),Le("toggle",e),ll(e,"popover",i);break;case"xlinkActuate":Rn(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Rn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Rn(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Rn(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Rn(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Rn(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Rn(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Rn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Rn(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":ll(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=jh.get(n)||n,ll(e,n,i);else return}He=!0}function Wu(e,a,n,i,t,r){switch(n){case"style":Rc(e,i,r);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(d(61));if(n=i.__html,n!=null){if(t.children!=null)throw Error(d(60));(r!=null?r.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")ut(e,i);else if(typeof i=="number"||typeof i=="bigint")ut(e,""+i);else return;break;case"onScroll":i!=null&&Le("scroll",e);return;case"onScrollEnd":i!=null&&Le("scrollend",e);return;case"onClick":i!=null&&(e.onclick=xn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Tc.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(t=n.endsWith("Capture"),r=n.slice(2,t?n.length-7:void 0),a=e[Ka]||null,a=a!=null?a[n]:null,typeof a=="function"&&e.removeEventListener(r,a,t),typeof i=="function")){typeof a!="function"&&a!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(r,i,t);break e}He=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):ll(e,n,i)}return}He=!0}function _a(e,a,n){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Le("error",e),Le("load",e);var i=!1,t=!1,r;for(r in n)if(n.hasOwnProperty(r)){var c=n[r];if(c!=null)switch(r){case"src":i=!0;break;case"srcSet":t=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(d(137,a));default:Ie(e,a,r,c,n,null)}}t&&Ie(e,a,"srcSet",n.srcSet,n,null),i&&Ie(e,a,"src",n.src,n,null);return;case"input":Le("invalid",e);var m=r=c=t=null,k=null,S=null;for(i in n)if(n.hasOwnProperty(i)){var j=n[i];if(j!=null)switch(i){case"name":t=j;break;case"type":c=j;break;case"checked":k=j;break;case"defaultChecked":S=j;break;case"value":r=j;break;case"defaultValue":m=j;break;case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(d(137,a));break;default:Ie(e,a,i,j,n,null)}}Oc(e,r,m,k,S,c,t,!1);return;case"select":Le("invalid",e),i=c=r=null;for(t in n)if(n.hasOwnProperty(t)&&(m=n[t],m!=null))switch(t){case"value":r=m;break;case"defaultValue":c=m;break;case"multiple":i=m;default:Ie(e,a,t,m,n,null)}a=r,n=c,e.multiple=!!i,a!=null?ot(e,!!i,a,!1):n!=null&&ot(e,!!i,n,!0);return;case"textarea":Le("invalid",e),r=t=i=null;for(c in n)if(n.hasOwnProperty(c)&&(m=n[c],m!=null))switch(c){case"value":i=m;break;case"defaultValue":t=m;break;case"children":r=m;break;case"dangerouslySetInnerHTML":if(m!=null)throw Error(d(91));break;default:Ie(e,a,c,m,n,null)}Kc(e,i,t,r);return;case"option":for(k in n)if(n.hasOwnProperty(k)&&(i=n[k],i!=null))switch(k){case"selected":e.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:Ie(e,a,k,i,n,null)}return;case"dialog":Le("beforetoggle",e),Le("toggle",e),Le("cancel",e),Le("close",e);break;case"iframe":case"object":Le("load",e);break;case"video":case"audio":for(i=0;i<Mr.length;i++)Le(Mr[i],e);break;case"image":Le("error",e),Le("load",e);break;case"details":Le("toggle",e);break;case"embed":case"source":case"link":Le("error",e),Le("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(S in n)if(n.hasOwnProperty(S)&&(i=n[S],i!=null))switch(S){case"children":case"dangerouslySetInnerHTML":throw Error(d(137,a));default:Ie(e,a,S,i,n,null)}return;default:if(Js(a)){for(j in n)n.hasOwnProperty(j)&&(i=n[j],i!==void 0&&Wu(e,a,j,i,n,void 0));return}}for(m in n)n.hasOwnProperty(m)&&(i=n[m],i!=null&&Ie(e,a,m,i,n,null))}var cg={};function mg(e,a,n,i){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var t=null,r=null,c=null,m=null,k=null,S=null,j=null;for(w in n){var O=n[w];if(n.hasOwnProperty(w)&&O!=null)switch(w){case"checked":break;case"value":break;case"defaultValue":k=O;default:i.hasOwnProperty(w)||Ie(e,a,w,null,i,O)}}for(var v in i){var w=i[v];if(O=n[v],i.hasOwnProperty(v)&&(w!=null||O!=null))switch(v){case"type":w!==O&&(He=!0),r=w;break;case"name":w!==O&&(He=!0),t=w;break;case"checked":w!==O&&(He=!0),S=w;break;case"defaultChecked":w!==O&&(He=!0),j=w;break;case"value":w!==O&&(He=!0),c=w;break;case"defaultValue":w!==O&&(He=!0),m=w;break;case"children":case"dangerouslySetInnerHTML":if(w!=null)throw Error(d(137,a));break;default:w!==O&&Ie(e,a,v,w,i,O)}}Qs(e,c,m,k,S,j,r,t);return;case"select":w=c=m=v=null;for(r in n)if(k=n[r],n.hasOwnProperty(r)&&k!=null)switch(r){case"value":break;case"multiple":w=k;default:i.hasOwnProperty(r)||Ie(e,a,r,null,i,k)}for(t in i)if(r=i[t],k=n[t],i.hasOwnProperty(t)&&(r!=null||k!=null))switch(t){case"value":r!==k&&(He=!0),v=r;break;case"defaultValue":r!==k&&(He=!0),m=r;break;case"multiple":r!==k&&(He=!0),c=r;default:r!==k&&Ie(e,a,t,r,i,k)}a=m,n=c,i=w,v!=null?ot(e,!!n,v,!1):!!i!=!!n&&(a!=null?ot(e,!!n,a,!0):ot(e,!!n,n?[]:"",!1));return;case"textarea":w=v=null;for(m in n)if(t=n[m],n.hasOwnProperty(m)&&t!=null&&!i.hasOwnProperty(m))switch(m){case"value":break;case"children":break;default:Ie(e,a,m,null,i,t)}for(c in i)if(t=i[c],r=n[c],i.hasOwnProperty(c)&&(t!=null||r!=null))switch(c){case"value":t!==r&&(He=!0),v=t;break;case"defaultValue":t!==r&&(He=!0),w=t;break;case"children":break;case"dangerouslySetInnerHTML":if(t!=null)throw Error(d(91));break;default:t!==r&&Ie(e,a,c,t,i,r)}Mc(e,v,w);return;case"option":for(var W in n)if(v=n[W],n.hasOwnProperty(W)&&v!=null&&!i.hasOwnProperty(W))switch(W){case"selected":e.selected=!1;break;default:Ie(e,a,W,null,i,v)}for(k in i)if(v=i[k],w=n[k],i.hasOwnProperty(k)&&v!==w&&(v!=null||w!=null))switch(k){case"selected":v!==w&&(He=!0),e.selected=v&&typeof v!="function"&&typeof v!="symbol";break;default:Ie(e,a,k,v,i,w)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var te in n)v=n[te],n.hasOwnProperty(te)&&v!=null&&!i.hasOwnProperty(te)&&Ie(e,a,te,null,i,v);for(S in i)if(v=i[S],w=n[S],i.hasOwnProperty(S)&&v!==w&&(v!=null||w!=null))switch(S){case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(d(137,a));break;default:Ie(e,a,S,v,i,w)}return;default:if(Js(a)){for(var we in n)v=n[we],n.hasOwnProperty(we)&&v!==void 0&&!i.hasOwnProperty(we)&&Wu(e,a,we,void 0,i,v);for(j in i)v=i[j],w=n[j],!i.hasOwnProperty(j)||v===w||v===void 0&&w===void 0||Wu(e,a,j,v,i,w);return}}for(var z in n)v=n[z],n.hasOwnProperty(z)&&v!=null&&!i.hasOwnProperty(z)&&Ie(e,a,z,null,i,v);for(O in i)v=i[O],w=n[O],!i.hasOwnProperty(O)||v===w||v==null&&w==null||Ie(e,a,O,v,i,w)}function qp(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function yg(){if(typeof performance.getEntriesByType=="function"){for(var e=0,a=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var t=n[i],r=t.transferSize,c=t.initiatorType,m=t.duration;if(r&&m&&qp(c)){for(c=0,m=t.responseEnd,i+=1;i<n.length;i++){var k=n[i],S=k.startTime;if(S>m)break;var j=k.transferSize,O=k.initiatorType;j&&qp(O)&&(k=k.responseEnd,c+=j*(k<m?1:(m-S)/(k-S)))}if(--i,a+=8*(r+c)/(t.duration/1e3),e++,10<e)break}}if(0<e)return a/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Ju=null,Zu=null;function Dr(e){return e.nodeType===9?e:e.ownerDocument}function Pp(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Ip(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function Fp(e,a,n,i){return n=Dr(n).createElement(e),n[va]=i,n[Ka]=a,_a(n,e,a),fa(n),n}function $u(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.children=="bigint"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var ed=null;function pg(){var e=window.event;return e&&e.type==="popstate"?e===ed?!1:(ed=e,!0):(ed=null,!1)}var ad=typeof setTimeout=="function"?setTimeout:void 0,kg=typeof clearTimeout=="function"?clearTimeout:void 0,Xp=typeof Promise=="function"?Promise:void 0,Qp=typeof requestAnimationFrame=="function"?requestAnimationFrame:ad,fg=typeof queueMicrotask=="function"?queueMicrotask:typeof Xp<"u"?function(e){return Xp.resolve(null).then(e).catch(hg)}:ad;function hg(e){setTimeout(function(){throw e})}function xi(e){return e==="head"}function Wp(e,a){var n=a,i=0;do{var t=n.nextSibling;if(e.removeChild(n),t&&t.nodeType===8)if(n=t.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(t),It(a);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")ud(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,ud(n);for(var r=n.firstChild;r;){var c=r.nextSibling,m=r.nodeName;r[ar]||m==="SCRIPT"||m==="STYLE"||m==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=c}}else n==="body"&&ud(e.ownerDocument.body);n=t}while(n);It(a)}function Jp(e,a){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?a?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(a?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function Zp(e,a,n){if(a=CSS.escape(a)!==a?"r-"+btoa(a).replace(/=/g,""):a,e.style.viewTransitionName=a,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(a=e.getClientRects(),a.length===1)var i=1;else for(var t=i=0;t<a.length;t++){var r=a[t];0<r.width&&0<r.height&&i++}i===1&&(e=e.style,e.display=a.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function $p(e,a){e=e.style,a=a.style;var n=a!=null?a.hasOwnProperty("viewTransitionName")?a.viewTransitionName:a.hasOwnProperty("view-transition-name")?a["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=a!=null?a.hasOwnProperty("viewTransitionClass")?a.viewTransitionClass:a.hasOwnProperty("view-transition-class")?a["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(a==null?e.display=e.margin="":(n=a.display,e.display=n==null||typeof n=="boolean"?"":n,n=a.margin,n!=null?e.margin=n:(n=a.hasOwnProperty("marginTop")?a.marginTop:a["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,a=a.hasOwnProperty("marginBottom")?a.marginBottom:a["margin-bottom"],e.marginBottom=a==null||typeof a=="boolean"?"":a)))}function gg(e,a,n){return n=n.ownerDocument.defaultView,{rect:e,abs:a.position==="absolute"||a.position==="fixed",clip:a.clipPath!=="none"||a.overflow!=="visible"||a.filter!=="none"||a.mask!=="none"||a.mask!=="none"||a.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function nd(e){var a=e.getBoundingClientRect(),n=getComputedStyle(e);return gg(a,n,e)}function bg(e){return e.documentElement.clientHeight}function vg(e){this.addEventListener("load",e),this.addEventListener("error",e)}function xg(e,a,n,i,t,r,c,m,k){var S=a.nodeType===9?a:a.ownerDocument;try{var j=S.startViewTransition({update:function(){var v=S.defaultView,w=v.navigation&&v.navigation.transition,W=S.fonts.status;i();var te=[];if(W==="loaded"&&(bg(S),S.fonts.status==="loading"&&te.push(S.fonts.ready)),W=te.length,e!==null)for(var we=e.suspenseyImages,z=0,f=0;f<we.length;f++){var _=we[f];if(!_.complete){var E=_.getBoundingClientRect();if(0<E.bottom&&0<E.right&&E.top<v.innerHeight&&E.left<v.innerWidth){if(z+=vk(_),z>hs){te.length=W;break}_=new Promise(vg.bind(_)),te.push(_)}}}if(0<te.length)return v=Promise.race([Promise.all(te),new Promise(function(ae){return setTimeout(ae,500)})]).then(t,t),(w?Promise.allSettled([w.finished,v]):v).then(r,r);if(t(),w)return w.finished.then(r,r);r()},types:n});S.__reactViewTransition=j;var O=[];return j.ready.then(function(){for(var v=S.documentElement.getAnimations({subtree:!0}),w=0;w<v.length;w++){var W=v[w],te=W.effect,we=te.pseudoElement;if(we!=null&&we.startsWith("::view-transition")){O.push(W),W=te.getKeyframes();for(var z=we=void 0,f=!0,_=0;_<W.length;_++){var E=W[_],ae=E.width;if(we===void 0)we=ae;else if(we!==ae){f=!1;break}if(ae=E.height,z===void 0)z=ae;else if(z!==ae){f=!1;break}delete E.width,delete E.height,E.transform==="none"&&delete E.transform}f&&we!==void 0&&z!==void 0&&(te.setKeyframes(W),f=getComputedStyle(te.target,te.pseudoElement),f.width!==we||f.height!==z)&&(f=W[0],f.width=we,f.height=z,f=W[W.length-1],f.width=we,f.height=z,te.setKeyframes(W))}}c()},function(v){S.__reactViewTransition===j&&(S.__reactViewTransition=null);try{if(typeof v=="object"&&v!==null)switch(v.name){case"InvalidStateError":(v.message==="View transition was skipped because document visibility state is hidden."||v.message==="Skipping view transition because document visibility state has become hidden."||v.message==="Skipping view transition because viewport size changed."||v.message==="Transition was aborted because of invalid state")&&(v=null)}v!==null&&k(v)}finally{i(),t(),c()}}),j.finished.finally(function(){for(var v=0;v<O.length;v++)O[v].cancel();S.__reactViewTransition===j&&(S.__reactViewTransition=null),m()}),j}catch{return i(),t(),c(),null}}function Wi(e,a){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+a+")"}Wi.prototype.animate=function(e,a){return a=typeof a=="number"?{duration:a}:P({},a),a.pseudoElement=this._selector,this._scope.animate(e,a)},Wi.prototype.getAnimations=function(){for(var e=this._scope,a=this._selector,n=e.getAnimations({subtree:!0}),i=[],t=0;t<n.length;t++){var r=n[t].effect;r!==null&&r.target===e&&r.pseudoElement===a&&i.push(n[t])}return i},Wi.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function ek(e){return{name:e,group:new Wi("group",e),imagePair:new Wi("image-pair",e),old:new Wi("old",e),new:new Wi("new",e)}}function Wa(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Wa.prototype.addEventListener=function(e,a,n){var i=null,t=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(nk(r,e,a,n)===-1){var c=this,m=a;n!=null&&typeof n!="boolean"&&n.once===!0&&(m=function(k){c.removeEventListener(e,a,n),typeof a=="function"?a.call(this,k):a.handleEvent(k)}),i!==null&&(t=c.removeEventListener.bind(c,e,a,n),i.addEventListener("abort",t,{once:!0}),t=i.removeEventListener.bind(i,"abort",t)),i=Ut(n),r.push({type:e,listener:a,optionsOrUseCapture:n,attachedListener:m,cleanup:t}),b(this._fragmentFiber.child,!1,zg,e,m,i)}this._eventListeners=r}};function zg(e,a,n,i){return M(e).addEventListener(a,n,i),!1}Wa.prototype.removeEventListener=function(e,a,n){var i=this._eventListeners;if(i!==null&&(a=nk(i,e,a,n),a!==-1)){var t=i[a];n=t.attachedListener;var r=t.cleanup;t=Ut(t.optionsOrUseCapture),b(this._fragmentFiber.child,!1,Sg,e,n,t),i.splice(a,1),r!==null&&r()}};function Sg(e,a,n,i){return M(e).removeEventListener(a,n,i),!1}function Ut(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function ak(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function nk(e,a,n,i){if(e.length===0)return-1;i=ak(i);for(var t=0;t<e.length;t++){var r=e[t];if(r.type===a&&r.listener===n&&ak(r.optionsOrUseCapture)===i)return t}return-1}Wa.prototype.dispatchEvent=function(e){var a=T(this._fragmentFiber);if(a===null)return!0;a=M(a);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=a.nodeType===9?a.createComment(""):document.createTextNode("");if(n)for(var t=0;t<n.length;t++){var r=n[t];i.addEventListener(r.type,r.attachedListener,Ut(r.optionsOrUseCapture))}if(a.appendChild(i),e=i.dispatchEvent(e),n)for(t=0;t<n.length;t++)r=n[t],i.removeEventListener(r.type,r.attachedListener,Ut(r.optionsOrUseCapture));return a.removeChild(i),e}return a.dispatchEvent(e)},Wa.prototype.focus=function(e){b(this._fragmentFiber.child,!0,ik,e,void 0,void 0)};function ik(e,a){return e.tag===6?!1:(e=M(e),Mg(e,a))}Wa.prototype.focusLast=function(e){var a=[];b(this._fragmentFiber.child,!0,id,a,void 0,void 0);for(var n=a.length-1;0<=n&&!ik(a[n],e);n--);};function id(e,a){return a.push(e),!1}Wa.prototype.blur=function(){var e=T(this._fragmentFiber);e!==null&&(e=M(e),e=Dr(e).activeElement,e!==null&&b(this._fragmentFiber.child,!1,Ag,e,void 0,void 0))};function Ag(e,a){return e.tag===6?!1:(e=M(e),e===a||e.contains(a)?(a.blur(),!0):!1)}Wa.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),b(this._fragmentFiber.child,!1,_g,e,void 0,void 0)};function _g(e,a){return e.tag===6||(e=M(e),a.observe(e)),!1}Wa.prototype.unobserveUsing=function(e){var a=this._observers;if(a!==null&&a.has(e)){a.delete(e),b(this._fragmentFiber.child,!1,Cg,e,void 0,void 0);for(var n=a=0;n<gn.length;n++){var i=gn[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):gn[a++]=i}gn.length=a}};function Cg(e,a){return e.tag===6||(e=M(e),a.unobserve(e)),!1}var gn=[],td=!1;function wg(e,a,n){gn.push({fragmentInstance:e,observer:a,instance:n}),td||(td=!0,Kg(function(){td=!1;var i=gn;gn=[];for(var t=0;t<i.length;t++){var r=i[t];r.observer.unobserve(r.instance)}}))}Wa.prototype.getClientRects=function(){var e=[];return b(this._fragmentFiber.child,!1,Tg,e,void 0,void 0),e};function Tg(e,a){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),a.push.apply(a,n.getClientRects())}else e=M(e),a.push.apply(a,e.getClientRects());return!1}Wa.prototype.getRootNode=function(e){var a=T(this._fragmentFiber);return a===null?this:M(a).getRootNode(e)},Wa.prototype.compareDocumentPosition=function(e){var a=T(this._fragmentFiber);if(a===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];b(this._fragmentFiber.child,!1,id,n,void 0,void 0);var i=M(a);if(n.length===0){if(n=i,Y(this._fragmentFiber)){e:{for(a=this._fragmentFiber.return;a!==null;){if(a.tag===4){a=a.stateNode.containerInfo;break e}if(a.tag===3||a.tag===5||a.tag===27)break;a=a.return}a=null}a!=null&&(n=a)}a=this._fragmentFiber;var t=i=n.compareDocumentPosition(e);return n===e?t=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=ve(a)[1],n===null?t=Node.DOCUMENT_POSITION_PRECEDING:(e=M(n).compareDocumentPosition(e),t=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),t|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}a=M(n[0]),t=M(n[n.length-1]);var r=Y(this._fragmentFiber)?a.parentElement:i;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=r.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY;var c=a.compareDocumentPosition(e),m=t.compareDocumentPosition(e),k=c&Node.DOCUMENT_POSITION_CONTAINED_BY||m&Node.DOCUMENT_POSITION_CONTAINED_BY;return m=i&&r&&c&Node.DOCUMENT_POSITION_FOLLOWING&&m&Node.DOCUMENT_POSITION_PRECEDING,a=i&&a===e||r&&t===e||k||m?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&a===e||!r&&t===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:c,a&Node.DOCUMENT_POSITION_DISCONNECTED||a&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||jg(a,this._fragmentFiber,n[0],n[n.length-1],e)?a:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function jg(e,a,n,i,t){var r=ji(t);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!r)e:{for(;r!==null;){if(r.tag===7&&(r===a||r.alternate===a)){n=!0;break e}r=r.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=t.ownerDocument,t===r||t===r.documentElement||t===r.body;e:{for(r=a,a=T(a);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==a&&r.alternate!==a)){r=!0;break e}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((a=!!r)&&!(a=r===n)&&(a=pe(n,r,Se),a===null?a=!1:(b(a,!0,L,r,n),r=q,q=null,a=r!==null)),a):e&Node.DOCUMENT_POSITION_FOLLOWING?((a=!!r)&&!(a=r===i)&&(a=pe(i,r,Se),a===null?a=!1:(b(a,!0,he,r,i),r=q,U=q=null,a=r!==null)),a):!1}function tk(e,a){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,a?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Wa.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(d(566));var a=[];b(this._fragmentFiber.child,!1,id,a,void 0,void 0);var n=e!==!1;if(a.length===0){var i=ve(this._fragmentFiber);if(i=n?i[1]||i[0]||T(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=M(i),tk(e,n);return}if(i=M(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?a.length-1:0;i!==(n?-1:a.length);){var t=a[i];t.tag===6?(t=M(t),tk(t,n)):M(t).scrollIntoView(e),i+=n?-1:1}};function Ng(e,a){return e=M(e),rk(e,a),!1}function rk(e,a){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(a)}function lk(e,a){var n=a._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var t=n[i];e.addEventListener(t.type,t.attachedListener,Ut(t.optionsOrUseCapture))}e.nodeType!==3&&(n=a._observers,n!==null&&n.forEach(function(r){for(var c=0,m=0;m<gn.length;m++){var k=gn[m];(k.fragmentInstance!==a||k.observer!==r||k.instance!==e)&&(gn[c++]=k)}gn.length=c,r.observe(e)}),rk(e,a))}function Bg(e,a){var n=a._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var t=n[i];e.removeEventListener(t.type,t.attachedListener,Ut(t.optionsOrUseCapture))}e.nodeType!==3&&(n=a._observers,n!==null&&n.forEach(function(r){typeof r.rootMargin=="string"?wg(a,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(a))}function rd(e){var a=e.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var n=a;switch(a=a.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":rd(n),rl(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Eg(e,a,n,i){for(;e.nodeType===1;){var t=n;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[ar])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==t.rel||e.getAttribute("href")!==(t.href==null||t.href===""?null:t.href)||e.getAttribute("crossorigin")!==(t.crossOrigin==null?null:t.crossOrigin)||e.getAttribute("title")!==(t.title==null?null:t.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(t.src==null?null:t.src)||e.getAttribute("type")!==(t.type==null?null:t.type)||e.getAttribute("crossorigin")!==(t.crossOrigin==null?null:t.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(a==="input"&&e.type==="hidden"){var r=t.name==null?null:""+t.name;if(t.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=on(e.nextSibling),e===null)break}return null}function Lg(e,a,n){if(a==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=on(e.nextSibling),e===null))return null;return e}function sk(e,a){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=on(e.nextSibling),e===null))return null;return e}function ld(e){return e.data==="$?"||e.data==="$~"}function sd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Og(e,a){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=a;else if(e.data!=="$?"||n.readyState!=="loading")a();else{var i=function(){a(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function on(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"||a==="F!"||a==="F")break;if(a==="/$"||a==="/&")return null}}return e}var od=null;function ok(e){e=e.nextSibling;for(var a=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(a===0)return on(e.nextSibling);a--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||a++}e=e.nextSibling}return null}function uk(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(a===0)return e;a--}else n!=="/$"&&n!=="/&"||a++}e=e.previousSibling}return null}function Mg(e,a){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,a)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function Kg(e){Qp(function(){Qp(function(a){return e(a)})})}function dk(e,a,n){switch(a=Dr(n),e){case"html":if(e=a.documentElement,!e)throw Error(d(452));return e;case"head":if(e=a.head,!e)throw Error(d(453));return e;case"body":if(e=a.body,!e)throw Error(d(454));return e;default:throw Error(d(451))}}function ck(e,a,n){for(var i in n){var t=n[i];n.hasOwnProperty(i)&&t!=null&&Ie(e,a,i,null,cg,t)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===xn&&(e.onclick=null),rl(e)}function ud(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);rl(e)}var un=new Map,mk=new Set;function Rr(e){if(typeof e.getRootNode=="function"){var a=e.getRootNode();if(a.nodeType===9||a.nodeType===11)return a}return e.nodeType===9?e:e.ownerDocument}var Jn=ue.d;ue.d={f:Dg,r:Rg,D:Hg,C:Ug,L:Gg,m:Yg,X:qg,S:Vg,M:Pg};function Dg(){var e=Jn.f(),a=os();return e||a}function Rg(e){var a=rt(e);a!==null&&a.tag===5&&a.type==="form"?py(a):Jn.r(e)}var Gt=typeof document>"u"?null:document;function yk(e,a,n){var i=Gt;if(i&&typeof a=="string"&&a){var t=en(a);t='link[rel="'+e+'"][href="'+t+'"]',typeof n=="string"&&(t+='[crossorigin="'+n+'"]'),mk.has(t)||(mk.add(t),e={rel:e,crossOrigin:n,href:a},i.querySelector(t)===null&&(a=i.createElement("link"),_a(a,"link",e),fa(a),i.head.appendChild(a)))}}function Hg(e){Jn.D(e),yk("dns-prefetch",e,null)}function Ug(e,a){Jn.C(e,a),yk("preconnect",e,a)}function Gg(e,a,n){Jn.L(e,a,n);var i=Gt;if(i&&e&&a){var t='link[rel="preload"][as="'+en(a)+'"]';a==="image"&&n&&n.imageSrcSet?(t+='[imagesrcset="'+en(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(t+='[imagesizes="'+en(n.imageSizes)+'"]')):t+='[href="'+en(e)+'"]';var r=t;switch(a){case"style":r=Yt(e);break;case"script":r=Vt(e)}if(!(un.has(r)||(e=P({rel:"preload",href:a==="image"&&n&&n.imageSrcSet?void 0:e,as:a},n),un.set(r,e),i.querySelector(t)!==null||a==="style"&&i.querySelector(Hr(r))||a==="script"&&i.querySelector(Ur(r))))){var c=i.createElement("link");_a(c,"link",e),a==="style"&&(c[tl]=!0,c.onload=c.onerror=function(){Cc(c)}),fa(c),i.head.appendChild(c)}}}function Yg(e,a){Jn.m(e,a);var n=Gt;if(n&&e){var i=a&&typeof a.as=="string"?a.as:"script",t='link[rel="modulepreload"][as="'+en(i)+'"][href="'+en(e)+'"]',r=t;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=Vt(e)}if(!un.has(r)&&(e=P({rel:"modulepreload",href:e},a),un.set(r,e),n.querySelector(t)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Ur(r)))return}i=n.createElement("link"),_a(i,"link",e),fa(i),n.head.appendChild(i)}}}function Vg(e,a,n){Jn.S(e,a,n);var i=Gt;if(i&&e){var t=lt(i).hoistableStyles,r=Yt(e);a=a||"default";var c=t.get(r);if(!c){var m={loading:0,preload:null};if(c=i.querySelector(Hr(r)))m.loading=5;else{e=P({rel:"stylesheet",href:e,"data-precedence":a},n),(n=un.get(r))&&dd(e,n);var k=c=i.createElement("link");fa(k),_a(k,"link",e),k._p=new Promise(function(S,j){k.onload=S,k.onerror=j}),k.addEventListener("load",function(){m.loading|=1}),k.addEventListener("error",function(){m.loading|=2}),m.loading|=4,ks(c,a,i)}c={type:"stylesheet",instance:c,count:1,state:m},t.set(r,c)}}}function qg(e,a){Jn.X(e,a);var n=Gt;if(n&&e){var i=lt(n).hoistableScripts,t=Vt(e),r=i.get(t);r||(r=n.querySelector(Ur(t)),r||(e=P({src:e,async:!0},a),(a=un.get(t))&&cd(e,a),r=n.createElement("script"),fa(r),_a(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},i.set(t,r))}}function Pg(e,a){Jn.M(e,a);var n=Gt;if(n&&e){var i=lt(n).hoistableScripts,t=Vt(e),r=i.get(t);r||(r=n.querySelector(Ur(t)),r||(e=P({src:e,async:!0,type:"module"},a),(a=un.get(t))&&cd(e,a),r=n.createElement("script"),fa(r),_a(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},i.set(t,r))}}function pk(e,a,n,i){var t=(t=ta.current)?Rr(t):null;if(!t)throw Error(d(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Yt(n.href),a=lt(t).hoistableStyles,i=a.get(n),i||(i={type:"style",instance:null,count:0,state:null},a.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Yt(n.href);var r=lt(t).hoistableStyles,c=r.get(e);if(c||(t=t.ownerDocument||t,c={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,c),(r=t.querySelector(Hr(e)))?r._p||(c.instance=r,c.state.loading=5):(r=un.get(e),r||(r={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},un.set(e,r)),Ig(t,e,r,c.state))),a&&i===null)throw Error(d(528,""));return c}if(a&&i!==null)throw Error(d(529,""));return null;case"script":return a=n.async,n=n.src,typeof n=="string"&&a&&typeof a!="function"&&typeof a!="symbol"?(n=Vt(n),a=lt(t).hoistableScripts,i=a.get(n),i||(i={type:"script",instance:null,count:0,state:null},a.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(d(444,e))}}function Yt(e){return'href="'+en(e)+'"'}function Hr(e){return'link[rel="stylesheet"]['+e+"]"}function kk(e){return P({},e,{"data-precedence":e.precedence,precedence:null})}function Ig(e,a,n,i){if(a=e.querySelector('link[rel="preload"][as="style"]['+a+"]")){if(a[tl]!==!0){i.loading=1;return}}else a=e.createElement("link"),a[tl]=!0,a.onload=a.onerror=Cc.bind(null,a),_a(a,"link",n),fa(a),e.head.appendChild(a);i.preload=a,a.addEventListener("load",function(){return i.loading|=1}),a.addEventListener("error",function(){return i.loading|=2})}function Vt(e){return'[src="'+en(e)+'"]'}function Ur(e){return"script[async]"+e}function fk(e,a,n){if(a.count++,a.instance===null)switch(a.type){case"style":var i=e.querySelector('style[data-href~="'+en(n.href)+'"]');if(i)return a.instance=i,fa(i),i;var t=P({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),fa(i),_a(i,"style",t),ks(i,n.precedence,e),a.instance=i;case"stylesheet":t=Yt(n.href);var r=e.querySelector(Hr(t));if(r)return a.state.loading|=4,a.instance=r,fa(r),r;i=kk(n),(t=un.get(t))&&dd(i,t),r=(e.ownerDocument||e).createElement("link"),fa(r);var c=r;return c._p=new Promise(function(m,k){c.onload=m,c.onerror=k}),_a(r,"link",i),a.state.loading|=4,ks(r,n.precedence,e),a.instance=r;case"script":return r=Vt(n.src),(t=e.querySelector(Ur(r)))?(a.instance=t,fa(t),t):(i=n,(t=un.get(r))&&(i=P({},n),cd(i,t)),e=e.ownerDocument||e,t=e.createElement("script"),fa(t),_a(t,"link",i),e.head.appendChild(t),a.instance=t);case"void":return null;default:throw Error(d(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(i=a.instance,a.state.loading|=4,ks(i,n.precedence,e));return a.instance}function ks(e,a,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),t=i.length?i[i.length-1]:null,r=t,c=0;c<i.length;c++){var m=i[c];if(m.dataset.precedence===a)r=m;else if(r!==t)break}r?r.parentNode.insertBefore(e,r.nextSibling):(a=n.nodeType===9?n.head:n,a.insertBefore(e,a.firstChild))}function dd(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function cd(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var fs=null;function hk(e,a,n){if(fs===null){var i=new Map,t=fs=new Map;t.set(n,i)}else t=fs,i=t.get(n),i||(i=new Map,t.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),t=0;t<n.length;t++){var r=n[t];if(!(r[ar]||r[va]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var c=r.getAttribute(a)||"";c=e+c;var m=i.get(c);m?m.push(r):i.set(c,[r])}}return i}function md(e,a,n){e=e.ownerDocument||e,e.head.insertBefore(n,a==="title"?e.querySelector("head > title"):null)}function Fg(e,a,n){if(n===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!="string"||typeof a.href!="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!="string"||typeof a.href!="string"||a.href===""||a.onLoad||a.onError)break;switch(a.rel){case"stylesheet":return e=a.disabled,typeof a.precedence=="string"&&e==null;default:return!0}case"script":if(a.async&&typeof a.async!="function"&&typeof a.async!="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src=="string")return!0}return!1}function gk(e,a){return e==="img"&&a.src!=null&&a.src!==""&&a.onLoad==null&&a.loading!=="lazy"}function bk(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function vk(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function xk(e,a){typeof a.decode=="function"&&(e.imgCount++,a.complete||(e.imgBytes+=vk(a),e.suspenseyImages.push(a)),e=Wg.bind(e),a.decode().then(e,e))}function Xg(e,a,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var t=Yt(i.href),r=a.querySelector(Hr(t));if(r){a=r._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(e.count++,e=Gr.bind(e),a.then(e,e)),n.state.loading|=4,n.instance=r,fa(r);return}r=a.ownerDocument||a,i=kk(i),(t=un.get(t))&&dd(i,t),r=r.createElement("link"),fa(r);var c=r;c._p=new Promise(function(m,k){c.onload=m,c.onerror=k}),_a(r,"link",i),n.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,a),(a=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Gr.bind(e),a.addEventListener("load",n),a.addEventListener("error",n))}}var hs=0;function Qg(e,a){return e.stylesheets&&e.count===0&&bs(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&bs(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+a);0<e.imgBytes&&hs===0&&(hs=62500*yg());var t=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&bs(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>hs?50:800)+a);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(t)}}:null}function zk(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)bs(e,e.stylesheets);else if(e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}}}function Gr(){this.count--,zk(this)}function Wg(){this.imgCount--,zk(this)}var gs=null;function bs(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,gs=new Map,a.forEach(Jg,e),gs=null,Gr.call(e))}function Jg(e,a){if(!(a.state.loading&4)){var n=gs.get(e);if(n)var i=n.get(null);else{n=new Map,gs.set(e,n);for(var t=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<t.length;r++){var c=t[r];(c.nodeName==="LINK"||c.getAttribute("media")!=="not all")&&(n.set(c.dataset.precedence,c),i=c)}i&&n.set(null,i)}t=a.instance,c=t.getAttribute("data-precedence"),r=n.get(c)||i,r===i&&n.set(null,t),n.set(c,t),this.count++,i=Gr.bind(this),t.addEventListener("load",i),t.addEventListener("error",i),r?r.parentNode.insertBefore(t,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(t,e.firstChild)),a.state.loading|=4}}var qt={$$typeof:Te,Provider:null,Consumer:null,_currentValue:H,_currentValue2:H,_threadCount:0};function Zg(e,a,n,i,t,r,c,m,k){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ps(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ps(0),this.hiddenUpdates=Ps(null),this.identifierPrefix=i,this.onUncaughtError=t,this.onCaughtError=r,this.onRecoverableError=c,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=k,this.transitionTypes=null,this.incompleteTransitions=new Map}function Sk(e,a,n,i,t,r,c,m,k,S,j,O){return e=new Zg(e,a,n,c,k,S,j,O,m),a=1,r===!0&&(a|=24),r=Da(3,null,null,a),e.current=r,r.stateNode=e,a=wo(),a.refCount++,e.pooledCache=a,a.refCount++,r.memoizedState={element:i,isDehydrated:n,cache:a},Bo(r),e}function Ak(e){return e?(e=ft,e):ft}function _k(e,a,n,i,t,r){t=Ak(t),i.context===null?i.context=t:i.pendingContext=t,i=ui(a),i.payload={element:n},r=r===void 0?null:r,r!==null&&(i.callback=r),n=di(e,i,a),n!==null&&(Ga(n,e,a),gr(n,e,a))}function Ck(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<a?n:a}}function yd(e,a){Ck(e,a),(e=e.alternate)&&Ck(e,a)}function wk(e){if(e.tag===13||e.tag===31){var a=Li(e,67108864);a!==null&&Ga(a,e,67108864),yd(e,67108864)}}function Tk(e){if(e.tag===13||e.tag===31){var a=Qa();a=Is(a);var n=Li(e,a);n!==null&&Ga(n,e,a),yd(e,a)}}var Pt=!0;function $g(e,a,n,i){var t=$.T;$.T=null;var r=ue.p;try{ue.p=2,pd(e,a,n,i)}finally{ue.p=r,$.T=t}}function eb(e,a,n,i){var t=$.T;$.T=null;var r=ue.p;try{ue.p=8,pd(e,a,n,i)}finally{ue.p=r,$.T=t}}function pd(e,a,n,i){if(Pt){var t=kd(i);if(t===null)Qu(e,a,i,vs,n),Nk(e,i);else if(nb(t,e,a,n,i))i.stopPropagation();else if(Nk(e,i),a&4&&-1<ab.indexOf(e)){for(;t!==null;){var r=rt(t);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var c=Ti(r.pendingLanes);if(c!==0){var m=r;for(m.pendingLanes|=2,m.entangledLanes|=2;c;){var k=1<<31-Ya(c);m.entanglements[1]|=k,c&=~k}Bn(r),(Ge&6)===0&&(rs=pa()+500,Or(0))}}break;case 31:case 13:m=Li(r,2),m!==null&&Ga(m,r,2),os(),yd(r,2)}if(r=kd(i),r===null&&Qu(e,a,i,vs,n),r===t)break;t=r}t!==null&&i.stopPropagation()}else Qu(e,a,i,null,n)}}function kd(e){return e=$s(e),fd(e)}var vs=null;function fd(e){if(vs=null,e=ji(e),e!==null){var a=p(e);if(a===null)e=null;else{var n=a.tag;if(n===13){if(e=h(a),e!==null)return e;e=null}else if(n===31){if(e=A(a),e!==null)return e;e=null}else if(n===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return vs=e,null}function jk(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(it()){case Jt:return 2;case Zt:return 8;case Kn:case $r:return 32;case Ba:return 268435456;default:return 32}default:return 32}}var hd=!1,zi=null,Si=null,Ai=null,Yr=new Map,Vr=new Map,_i=[],ab="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Nk(e,a){switch(e){case"focusin":case"focusout":zi=null;break;case"dragenter":case"dragleave":Si=null;break;case"mouseover":case"mouseout":Ai=null;break;case"pointerover":case"pointerout":Yr.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":Vr.delete(a.pointerId)}}function qr(e,a,n,i,t,r){return e===null||e.nativeEvent!==r?(e={blockedOn:a,domEventName:n,eventSystemFlags:i,nativeEvent:r,targetContainers:[t]},a!==null&&(a=rt(a),a!==null&&wk(a)),e):(e.eventSystemFlags|=i,a=e.targetContainers,t!==null&&a.indexOf(t)===-1&&a.push(t),e)}function nb(e,a,n,i,t){switch(a){case"focusin":return zi=qr(zi,e,a,n,i,t),!0;case"dragenter":return Si=qr(Si,e,a,n,i,t),!0;case"mouseover":return Ai=qr(Ai,e,a,n,i,t),!0;case"pointerover":var r=t.pointerId;return Yr.set(r,qr(Yr.get(r)||null,e,a,n,i,t)),!0;case"gotpointercapture":return r=t.pointerId,Vr.set(r,qr(Vr.get(r)||null,e,a,n,i,t)),!0}return!1}function Bk(e){var a=ji(e.target);if(a!==null){var n=p(a);if(n!==null){if(a=n.tag,a===13){if(a=h(n),a!==null){e.blockedOn=a,Sc(e.priority,function(){Tk(n)});return}}else if(a===31){if(a=A(n),a!==null){e.blockedOn=a,Sc(e.priority,function(){Tk(n)});return}}else if(a===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function xs(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var n=kd(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);Zs=i,n.target.dispatchEvent(i),Zs=null}else return a=rt(n),a!==null&&wk(a),e.blockedOn=n,!1;a.shift()}return!0}function Ek(e,a,n){xs(e)&&n.delete(a)}function ib(){hd=!1,zi!==null&&xs(zi)&&(zi=null),Si!==null&&xs(Si)&&(Si=null),Ai!==null&&xs(Ai)&&(Ai=null),Yr.forEach(Ek),Vr.forEach(Ek)}function zs(e,a){e.blockedOn===a&&(e.blockedOn=null,hd||(hd=!0,u.unstable_scheduleCallback(u.unstable_NormalPriority,ib)))}var Ss=null;function Lk(e){Ss!==e&&(Ss=e,u.unstable_scheduleCallback(u.unstable_NormalPriority,function(){Ss===e&&(Ss=null);for(var a=0;a<e.length;a+=3){var n=e[a],i=e[a+1],t=e[a+2];if(typeof i!="function"){if(fd(i||n)===null)continue;break}var r=rt(n);r!==null&&(e.splice(a,3),a-=3,Zo(r,{pending:!0,data:t,method:n.method,action:i},i,t))}}))}function It(e){function a(k){return zs(k,e)}zi!==null&&zs(zi,e),Si!==null&&zs(Si,e),Ai!==null&&zs(Ai,e),Yr.forEach(a),Vr.forEach(a);for(var n=0;n<_i.length;n++){var i=_i[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<_i.length&&(n=_i[0],n.blockedOn===null);)Bk(n),n.blockedOn===null&&_i.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var t=n[i],r=n[i+1],c=t[Ka]||null;if(typeof r=="function")c||Lk(n);else if(c){var m=null;if(r&&r.hasAttribute("formAction")){if(t=r,c=r[Ka]||null)m=c.formAction;else if(fd(t)!==null)continue}else m=c.action;typeof m=="function"?n[i+1]=m:(n.splice(i,3),i-=3),Lk(n)}}}function Ok(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(c){return t=c})},focusReset:"manual",scroll:"manual"})}function a(){t!==null&&(t(),t=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,t=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",a),navigation.addEventListener("navigateerror",a),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",a),navigation.removeEventListener("navigateerror",a),t!==null&&(t(),t=null)}}}function gd(e){this._internalRoot=e}As.prototype.render=gd.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(d(409));var n=a.current,i=Qa();_k(n,i,e,a,null,null)},As.prototype.unmount=gd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;_k(e.current,2,null,e,null,null),os(),a[tt]=null}};function As(e){this._internalRoot=e}As.prototype.unstable_scheduleHydration=function(e){if(e){var a=zc();e={blockedOn:null,target:e,priority:a};for(var n=0;n<_i.length&&a!==0&&a<_i[n].priority;n++);_i.splice(n,0,e),n===0&&Bk(e)}};var Mk=l.version;if(Mk!=="19.3.1")throw Error(d(527,Mk,"19.3.1"));ue.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(d(188)):(e=Object.keys(e).join(","),Error(d(268,e)));return e=K(a),e=e!==null?N(e):null,e=e===null?null:e.stateNode,e};var tb={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:$,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var _s=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!_s.isDisabled&&_s.supportsFiber)try{$n=_s.inject(tb),wa=_s}catch{}}return Ir.createRoot=function(e,a){if(!y(e))throw Error(d(299));var n=!1,i="",t=Ay,r=_y,c=Cy;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(t=a.onUncaughtError),a.onCaughtError!==void 0&&(r=a.onCaughtError),a.onRecoverableError!==void 0&&(c=a.onRecoverableError)),a=Sk(e,1,!1,null,null,n,i,null,t,r,c,Ok),e[tt]=a.current,Xu(e),new gd(a)},Ir.hydrateRoot=function(e,a,n){if(!y(e))throw Error(d(299));var i=!1,t="",r=Ay,c=_y,m=Cy,k=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(t=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(m=n.onRecoverableError),n.formState!==void 0&&(k=n.formState)),a=Sk(e,1,!0,a,n??null,i,t,k,r,c,m,Ok),a.context=Ak(null),n=a.current,i=Qa(),i=Is(i),t=ui(i),t.callback=null,di(n,t,i),n=i,a.current.lanes=n,er(a,n),Bn(a),e[tt]=a.current,Xu(e),new As(a)},Ir.version="19.3.1",Ir}var Pk;function kb(){if(Pk)return zd.exports;Pk=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(l){console.error(l)}}return u(),zd.exports=pb(),zd.exports}var fb=kb();const hb=hf(fb),gb="modulepreload",bb=function(u){return"/keremberk8/kodarena/onizleme-ana-site-tarzi/v3/"+u},Ik={},ya=function(l,s,d){let y=Promise.resolve();if(s&&s.length>0){let h=function(K){return Promise.all(K.map(N=>Promise.resolve(N).then(b=>({status:"fulfilled",value:b}),b=>({status:"rejected",reason:b}))))};document.getElementsByTagName("link");const A=document.querySelector("meta[property=csp-nonce]"),B=(A==null?void 0:A.nonce)||(A==null?void 0:A.getAttribute("nonce"));y=h(s.map(K=>{if(K=bb(K),K in Ik)return;Ik[K]=!0;const N=K.endsWith(".css"),b=N?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${K}"]${b}`))return;const T=document.createElement("link");if(T.rel=N?"stylesheet":gb,N||(T.as="script"),T.crossOrigin="",T.href=K,B&&T.setAttribute("nonce",B),document.head.appendChild(T),N)return new Promise((Y,ve)=>{T.addEventListener("load",Y),T.addEventListener("error",()=>ve(new Error(`Unable to preload CSS for ${K}`)))})}))}function p(h){const A=new Event("vite:preloadError",{cancelable:!0});if(A.payload=h,window.dispatchEvent(A),!A.defaultPrevented)throw h}return y.then(h=>{for(const A of h||[])A.status==="rejected"&&p(A.reason);return l().catch(p)})},Ln=Object.create(null);Ln.open="0";Ln.close="1";Ln.ping="2";Ln.pong="3";Ln.message="4";Ln.upgrade="5";Ln.noop="6";const js=Object.create(null);Object.keys(Ln).forEach(u=>{js[Ln[u]]=u});const qd={type:"error",data:"parser error"},vf=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",xf=typeof ArrayBuffer=="function",zf=u=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(u):u&&u.buffer instanceof ArrayBuffer,tc=({type:u,data:l},s,d)=>vf&&l instanceof Blob?s?d(l):Fk(l,d):xf&&(l instanceof ArrayBuffer||zf(l))?s?d(l):Fk(new Blob([l]),d):d(Ln[u]+(l||"")),Fk=(u,l)=>{const s=new FileReader;return s.onload=function(){const d=s.result.split(",")[1];l("b"+(d||""))},s.readAsDataURL(u)};function Xk(u){return u instanceof Uint8Array?u:u instanceof ArrayBuffer?new Uint8Array(u):new Uint8Array(u.buffer,u.byteOffset,u.byteLength)}let Cd;function vb(u,l){if(vf&&u.data instanceof Blob)return u.data.arrayBuffer().then(Xk).then(l);if(xf&&(u.data instanceof ArrayBuffer||zf(u.data)))return l(Xk(u.data));tc(u,!1,s=>{Cd||(Cd=new TextEncoder),l(Cd.encode(s))})}const Qk="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Xr=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let u=0;u<Qk.length;u++)Xr[Qk.charCodeAt(u)]=u;const xb=u=>{let l=u.length*.75,s=u.length,d,y=0,p,h,A,B;u[u.length-1]==="="&&(l--,u[u.length-2]==="="&&l--);const K=new ArrayBuffer(l),N=new Uint8Array(K);for(d=0;d<s;d+=4)p=Xr[u.charCodeAt(d)],h=Xr[u.charCodeAt(d+1)],A=Xr[u.charCodeAt(d+2)],B=Xr[u.charCodeAt(d+3)],N[y++]=p<<2|h>>4,N[y++]=(h&15)<<4|A>>2,N[y++]=(A&3)<<6|B&63;return K},zb=typeof ArrayBuffer=="function",rc=(u,l)=>{if(typeof u!="string")return{type:"message",data:Sf(u,l)};const s=u.charAt(0);return s==="b"?{type:"message",data:Sb(u.substring(1),l)}:js[s]?u.length>1?{type:js[s],data:u.substring(1)}:{type:js[s]}:qd},Sb=(u,l)=>{if(zb){const s=xb(u);return Sf(s,l)}else return{base64:!0,data:u}},Sf=(u,l)=>{switch(l){case"blob":return u instanceof Blob?u:new Blob([u]);case"arraybuffer":default:return u instanceof ArrayBuffer?u:u.buffer}},Af="",Ab=(u,l)=>{const s=u.length,d=new Array(s);let y=0;u.forEach((p,h)=>{tc(p,!1,A=>{d[h]=A,++y===s&&l(d.join(Af))})})},_b=(u,l)=>{const s=u.split(Af),d=[];for(let y=0;y<s.length;y++){const p=rc(s[y],l);if(d.push(p),p.type==="error")break}return d};function Cb(){return new TransformStream({transform(u,l){vb(u,s=>{const d=s.length;let y;if(d<126)y=new Uint8Array(1),new DataView(y.buffer).setUint8(0,d);else if(d<65536){y=new Uint8Array(3);const p=new DataView(y.buffer);p.setUint8(0,126),p.setUint16(1,d)}else{y=new Uint8Array(9);const p=new DataView(y.buffer);p.setUint8(0,127),p.setBigUint64(1,BigInt(d))}u.data&&typeof u.data!="string"&&(y[0]|=128),l.enqueue(y),l.enqueue(s)})}})}let wd;function Cs(u){return u.reduce((l,s)=>l+s.length,0)}function ws(u,l){if(u[0].length===l)return u.shift();const s=new Uint8Array(l);let d=0;for(let y=0;y<l;y++)s[y]=u[0][d++],d===u[0].length&&(u.shift(),d=0);return u.length&&d<u[0].length&&(u[0]=u[0].slice(d)),s}function wb(u,l){wd||(wd=new TextDecoder);const s=[];let d=0,y=-1,p=!1;return new TransformStream({transform(h,A){for(s.push(h);;){if(d===0){if(Cs(s)<1)break;const B=ws(s,1);p=(B[0]&128)===128,y=B[0]&127,y<126?d=3:y===126?d=1:d=2}else if(d===1){if(Cs(s)<2)break;const B=ws(s,2);y=new DataView(B.buffer,B.byteOffset,B.length).getUint16(0),d=3}else if(d===2){if(Cs(s)<8)break;const B=ws(s,8),K=new DataView(B.buffer,B.byteOffset,B.length),N=K.getUint32(0);if(N>Math.pow(2,21)-1){A.enqueue(qd);break}y=N*Math.pow(2,32)+K.getUint32(4),d=3}else{if(Cs(s)<y)break;const B=ws(s,y);A.enqueue(rc(p?B:wd.decode(B),l)),d=0}if(y===0||y>u){A.enqueue(qd);break}}}})}const _f=4;function ma(u){if(u)return Tb(u)}function Tb(u){for(var l in ma.prototype)u[l]=ma.prototype[l];return u}ma.prototype.on=ma.prototype.addEventListener=function(u,l){return this._callbacks=this._callbacks||{},(this._callbacks["$"+u]=this._callbacks["$"+u]||[]).push(l),this};ma.prototype.once=function(u,l){function s(){this.off(u,s),l.apply(this,arguments)}return s.fn=l,this.on(u,s),this};ma.prototype.off=ma.prototype.removeListener=ma.prototype.removeAllListeners=ma.prototype.removeEventListener=function(u,l){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var s=this._callbacks["$"+u];if(!s)return this;if(arguments.length==1)return delete this._callbacks["$"+u],this;for(var d,y=0;y<s.length;y++)if(d=s[y],d===l||d.fn===l){s.splice(y,1);break}return s.length===0&&delete this._callbacks["$"+u],this};ma.prototype.emit=function(u){this._callbacks=this._callbacks||{};for(var l=new Array(arguments.length-1),s=this._callbacks["$"+u],d=1;d<arguments.length;d++)l[d-1]=arguments[d];if(s){s=s.slice(0);for(var d=0,y=s.length;d<y;++d)s[d].apply(this,l)}return this};ma.prototype.emitReserved=ma.prototype.emit;ma.prototype.listeners=function(u){return this._callbacks=this._callbacks||{},this._callbacks["$"+u]||[]};ma.prototype.hasListeners=function(u){return!!this.listeners(u).length};const Gs=typeof Promise=="function"&&typeof Promise.resolve=="function"?l=>Promise.resolve().then(l):(l,s)=>s(l,0),dn=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),jb="arraybuffer";function Cf(u,...l){return l.reduce((s,d)=>(u.hasOwnProperty(d)&&(s[d]=u[d]),s),{})}const Nb=dn.setTimeout,Bb=dn.clearTimeout;function Ys(u,l){l.useNativeTimers?(u.setTimeoutFn=Nb.bind(dn),u.clearTimeoutFn=Bb.bind(dn)):(u.setTimeoutFn=dn.setTimeout.bind(dn),u.clearTimeoutFn=dn.clearTimeout.bind(dn))}function Eb(u){var l;return typeof u=="string"?Lb(u):Math.ceil(((l=u.byteLength)!==null&&l!==void 0?l:u.size)/3)*4}function Lb(u){let l=0,s=0;for(let d=0,y=u.length;d<y;d++)l=u.charCodeAt(d),l<128?s+=1:l<2048?s+=2:l<55296||l>=57344?s+=3:(d++,s+=4);return s}function wf(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function Ob(u){let l="";for(let s in u)u.hasOwnProperty(s)&&(l.length&&(l+="&"),l+=encodeURIComponent(s)+"="+encodeURIComponent(u[s]));return l}function Mb(u){let l={},s=u.split("&");for(let d=0,y=s.length;d<y;d++){let p=s[d].split("=");l[decodeURIComponent(p[0])]=decodeURIComponent(p.slice(1).join("="))}return l}class Kb extends Error{constructor(l,s,d){super(l),this.description=s,this.context=d,this.type="TransportError"}}class lc extends ma{constructor(l){super(),this.writable=!1,Ys(this,l),this.opts=l,this.query=l.query,this.socket=l.socket,this.supportsBinary=!l.forceBase64}onError(l,s,d){return super.emitReserved("error",new Kb(l,s,d)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(l){this.readyState==="open"&&this.write(l)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(l){const s=rc(l,this.socket.binaryType);this.onPacket(s)}onPacket(l){super.emitReserved("packet",l)}onClose(l){this.readyState="closed",super.emitReserved("close",l)}pause(l){}createUri(l,s={}){return l+"://"+this._hostname()+this._port()+this.opts.path+this._query(s)}_hostname(){const l=this.opts.hostname;return l.indexOf(":")===-1?l:"["+l+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(l){const s=Ob(l);return s.length?"?"+s:""}}class Db extends lc{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(l){this.readyState="pausing";const s=()=>{this.readyState="paused",l()};if(this._polling||!this.writable){let d=0;this._polling&&(d++,this.once("pollComplete",function(){--d||s()})),this.writable||(d++,this.once("drain",function(){--d||s()}))}else s()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(l){const s=d=>{if(this.readyState==="opening"&&d.type==="open"&&this.onOpen(),d.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(d)};_b(l,this.socket.binaryType).forEach(s),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){this.readyState==="open"&&this.write([{type:"close"}])}write(l){this.writable=!1,Ab(l,s=>{this.doWrite(s,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const l=this.opts.secure?"https":"http",s=this.query||{};return this.opts.timestampRequests!==!1&&(s[this.opts.timestampParam]=wf()),!this.supportsBinary&&!s.sid&&(s.b64=1),this.createUri(l,s)}}let Tf=!1;try{Tf=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const Rb=Tf;function Hb(){}class Ub extends Db{constructor(l){if(super(l),typeof location<"u"){const s=location.protocol==="https:";let d=location.port;d||(d=s?"443":"80"),this.xd=typeof location<"u"&&l.hostname!==location.hostname||d!==l.port}}doWrite(l,s){const d=this.request({method:"POST",data:l});d.on("success",s),d.on("error",(y,p)=>{this.onError("xhr post error",y,p)})}doPoll(){const l=this.request();l.on("data",this.onData.bind(this)),l.on("error",(s,d)=>{this.onError("xhr poll error",s,d)}),this.pollXhr=l}}class En extends ma{constructor(l,s,d){super(),this.createRequest=l,Ys(this,d),this._opts=d,this._method=d.method||"GET",this._uri=s,this._data=d.data!==void 0?d.data:null,this._create()}_create(){var l;const s=Cf(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");s.xdomain=!!this._opts.xd;const d=this._xhr=this.createRequest(s);try{d.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){d.setDisableHeaderCheck&&d.setDisableHeaderCheck(!0);for(let y in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(y)&&d.setRequestHeader(y,this._opts.extraHeaders[y])}}catch{}if(this._method==="POST")try{d.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{d.setRequestHeader("Accept","*/*")}catch{}(l=this._opts.cookieJar)===null||l===void 0||l.addCookies(d),"withCredentials"in d&&(d.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(d.timeout=this._opts.requestTimeout),d.onreadystatechange=()=>{var y;d.readyState===3&&((y=this._opts.cookieJar)===null||y===void 0||y.parseCookies(d.getResponseHeader("set-cookie"))),d.readyState===4&&(d.status===200||d.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof d.status=="number"?d.status:0)},0))},d.send(this._data)}catch(y){this.setTimeoutFn(()=>{this._onError(y)},0);return}typeof document<"u"&&(this._index=En.requestsCount++,En.requests[this._index]=this)}_onError(l){this.emitReserved("error",l,this._xhr),this._cleanup(!0)}_cleanup(l){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=Hb,l)try{this._xhr.abort()}catch{}typeof document<"u"&&delete En.requests[this._index],this._xhr=null}}_onLoad(){const l=this._xhr.responseText;l!==null&&(this.emitReserved("data",l),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}En.requestsCount=0;En.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",Wk);else if(typeof addEventListener=="function"){const u="onpagehide"in dn?"pagehide":"unload";addEventListener(u,Wk,!1)}}function Wk(){for(let u in En.requests)En.requests.hasOwnProperty(u)&&En.requests[u].abort()}const Gb=(function(){const u=jf({xdomain:!1});return u&&u.responseType!==null})();class Yb extends Ub{constructor(l){super(l);const s=l&&l.forceBase64;this.supportsBinary=Gb&&!s}request(l={}){return Object.assign(l,{xd:this.xd},this.opts),new En(jf,this.uri(),l)}}function jf(u){const l=u.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!l||Rb))return new XMLHttpRequest}catch{}if(!l)try{return new dn[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Nf=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class Vb extends lc{get name(){return"websocket"}doOpen(){const l=this.uri(),s=this.opts.protocols,d=Nf?{}:Cf(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(d.headers=Object.assign({},this.opts.extraHeaders));try{this.ws=this.createSocket(l,s,d)}catch(y){return this.emitReserved("error",y)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=l=>this.onClose({description:"websocket connection closed",context:l}),this.ws.onmessage=l=>this.onData(l.data),this.ws.onerror=l=>this.onError("websocket error",l)}write(l){this.writable=!1;for(let s=0;s<l.length;s++){const d=l[s],y=s===l.length-1;tc(d,this.supportsBinary,p=>{try{this.doWrite(d,p)}catch{}y&&Gs(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const l=this.opts.secure?"wss":"ws",s=this.query||{};return this.opts.timestampRequests&&(s[this.opts.timestampParam]=wf()),this.supportsBinary||(s.b64=1),this.createUri(l,s)}}const Td=dn.WebSocket||dn.MozWebSocket;class qb extends Vb{createSocket(l,s,d){return Nf?new Td(l,s,d):s?new Td(l,s):new Td(l)}doWrite(l,s){this.ws.send(s)}}class Pb extends lc{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(l){return this.emitReserved("error",l)}this._transport.closed.then(()=>{this.onClose()}).catch(l=>{this.onError("webtransport error",l)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(l=>{const s=wb(Number.MAX_SAFE_INTEGER,this.socket.binaryType),d=l.readable.pipeThrough(s).getReader(),y=Cb();y.readable.pipeTo(l.writable),this._writer=y.writable.getWriter();const p=()=>{d.read().then(({done:A,value:B})=>{A||(this.onPacket(B),p())}).catch(A=>{})};p();const h={type:"open"};this.query.sid&&(h.data=`{"sid":"${this.query.sid}"}`),this._writer.write(h).then(()=>this.onOpen())})})}write(l){this.writable=!1;for(let s=0;s<l.length;s++){const d=l[s],y=s===l.length-1;this._writer.write(d).then(()=>{y&&Gs(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var l;(l=this._transport)===null||l===void 0||l.close()}}const Ib={websocket:qb,webtransport:Pb,polling:Yb},Fb=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,Xb=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function Pd(u){if(u.length>8e3)throw"URI too long";const l=u,s=u.indexOf("["),d=u.indexOf("]");s!=-1&&d!=-1&&(u=u.substring(0,s)+u.substring(s,d).replace(/:/g,";")+u.substring(d,u.length));let y=Fb.exec(u||""),p={},h=14;for(;h--;)p[Xb[h]]=y[h]||"";return s!=-1&&d!=-1&&(p.source=l,p.host=p.host.substring(1,p.host.length-1).replace(/;/g,":"),p.authority=p.authority.replace("[","").replace("]","").replace(/;/g,":"),p.ipv6uri=!0),p.pathNames=Qb(p,p.path),p.queryKey=Wb(p,p.query),p}function Qb(u,l){const s=/\/{2,9}/g,d=l.replace(s,"/").split("/");return(l.slice(0,1)=="/"||l.length===0)&&d.splice(0,1),l.slice(-1)=="/"&&d.splice(d.length-1,1),d}function Wb(u,l){const s={};return l.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(d,y,p){y&&(s[y]=p)}),s}const Id=typeof addEventListener=="function"&&typeof removeEventListener=="function",Ns=[],Jb=2147483647;Id&&addEventListener("offline",()=>{Ns.forEach(u=>u())},!1);let Bf=class Ft extends ma{constructor(l,s={}){var d,y;if(super(),this.binaryType=jb,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,l&&typeof l=="object"&&(s=l,l=null),l){const p=Pd(l);s.hostname=p.host,s.secure=p.protocol==="https"||p.protocol==="wss",s.port=p.port,p.query&&(s.query=p.query)}else s.host&&(s.hostname=Pd(s.host).host);if(Ys(this,s),this.secure=s.secure!=null?s.secure:typeof location<"u"&&location.protocol==="https:",s.hostname&&!s.port&&(s.port=this.secure?"443":"80"),this.hostname=s.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=s.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),s.transportImplementations&&s.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");s.transportImplementations||!((d=s.transports)===null||d===void 0)&&d.length&&typeof s.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((y=s.transportImplementations)!==null&&y!==void 0?y:s.transports).forEach(p=>{const h=p.prototype.name;this.transports.push(h),this._transportsByName[h]=p})):(this.transports=s.transports?[...s.transports]:["polling","websocket","webtransport"],this._transportsByName=Ib),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},s),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=Mb(this.opts.query)),Id&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},Ns.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(l){const s=Object.assign({},this.opts.query);s.EIO=_f,s.transport=l,this.id&&(s.sid=this.id);const d=Object.assign({},this.opts,{query:s,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[l]);return new this._transportsByName[l](d)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const l=this.opts.rememberUpgrade&&Ft.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const s=this.createTransport(l);s.open(),this.setTransport(s)}setTransport(l){this.transport&&this.transport.removeAllListeners(),this.transport=l,l.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",s=>this._onClose("transport close",s))}_probe(l){let s=this.createTransport(l),d=!1;Ft.priorWebsocketSuccess=!1;const y=()=>{d||(s.send([{type:"ping",data:"probe"}]),s.once("packet",b=>{if(!d)if(b.type==="pong"&&b.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",s),!s)return;Ft.priorWebsocketSuccess=s.name==="websocket",this.transport.pause(()=>{d||this.readyState!=="closed"&&(N(),this.setTransport(s),s.send([{type:"upgrade"}]),this.upgrading=!1,this.emitReserved("upgrade",s),s=null,this.flush())})}else{const T=new Error("probe error");T.transport=s.name,p(),this.emitReserved("upgradeError",T)}}))};function p(){d||(d=!0,N(),s.close(),s=null)}const h=b=>{const T=new Error("probe error: "+b);T.transport=s.name,p(),this.emitReserved("upgradeError",T)};function A(){h("transport closed")}function B(){h("socket closed")}function K(b){s&&b.name!==s.name&&p()}const N=()=>{s.removeListener("open",y),s.removeListener("error",h),s.removeListener("close",A),this.off("close",B),this.off("upgrading",K)};s.once("open",y),s.once("error",h),s.once("close",A),this.once("close",B),this.once("upgrading",K),this._upgrades.indexOf("webtransport")!==-1&&l!=="webtransport"?this.setTimeoutFn(()=>{d||s.open()},200):s.open()}onOpen(){if(this.readyState==="closing"&&this.writeBuffer.length===0)return this._doClose();if(this.readyState="open",Ft.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let l=0;l<this._upgrades.length;l++)this._probe(this._upgrades[l])}_onPacket(l){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",l),this.emitReserved("heartbeat"),l.type){case"open":this.onHandshake(JSON.parse(l.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const s=new Error("server error");s.code=l.data,this._onError(s);break;case"message":this.emitReserved("data",l.data),this.emitReserved("message",l.data);break}}onHandshake(l){this.emitReserved("handshake",l),this.id=l.sid,this.transport.query.sid=l.sid,this._upgrades=this._filterUpgrades(l.upgrades),this._pingInterval=l.pingInterval,this._pingTimeout=l.pingTimeout,this._maxPayload=l.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const l=Math.min(this._pingInterval+this._pingTimeout,Jb);this._pingTimeoutTime=Date.now()+l,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},l),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const l=this._getWritablePackets();this.transport.send(l),this._prevBufferLen=l.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let s=1;for(let d=0;d<this.writeBuffer.length;d++){const y=this.writeBuffer[d].data;if(y&&(s+=Eb(y)),d>0&&s>this._maxPayload)return this.writeBuffer.slice(0,d);s+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const l=Date.now()>this._pingTimeoutTime;return l&&(this._pingTimeoutTime=0,Gs(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),l}write(l,s,d){return this._sendPacket("message",l,s,d),this}send(l,s,d){return this._sendPacket("message",l,s,d),this}_sendPacket(l,s,d,y){if(typeof s=="function"&&(y=s,s=void 0),typeof d=="function"&&(y=d,d={}),this.readyState==="closing"||this.readyState==="closed")return;d=d||{},d.compress=d.compress!==!1;const p={type:l,data:s,options:d};this.emitReserved("packetCreate",p),this.writeBuffer.push(p),y&&this.once("flush",y),this.flush()}close(){const l=()=>{this.off("upgrade",l),this.off("upgradeError",l),this._doClose()},s=()=>{this.once("upgrade",l),this.once("upgradeError",l)};if(this.readyState==="opening"||this.readyState==="open"){const d=this.readyState==="opening";this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?s():this._doClose()}):this.upgrading?s():d||this._doClose()}return this}_doClose(){this._onClose("forced close")}_onError(l){if(Ft.priorWebsocketSuccess=!1,this.readyState==="closing")return this._doClose();if(this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",l),this._onClose("transport error",l)}_onClose(l,s){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),Id&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const d=Ns.indexOf(this._offlineEventListener);d!==-1&&Ns.splice(d,1)}this.readyState="closed",this.id=null,this.emitReserved("close",l,s),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(l){const s=[];for(let d=0;d<l.length;d++)~this.transports.indexOf(l[d])&&s.push(l[d]);return s}};Bf.protocol=_f;function Zb(u,l="",s){let d=u;s=s||typeof location<"u"&&location,u==null&&(u=s.protocol+"//"+s.host),typeof u=="string"&&(u.charAt(0)==="/"&&(u.charAt(1)==="/"?u=s.protocol+u:u=s.host+u),/^(https?|wss?):\/\//.test(u)||(typeof s<"u"?u=s.protocol+"//"+u:u="https://"+u),d=Pd(u)),d.port||(/^(http|ws)$/.test(d.protocol)?d.port="80":/^(http|ws)s$/.test(d.protocol)&&(d.port="443")),d.path=d.path||"/";const p=d.host.indexOf(":")!==-1?"["+d.host+"]":d.host;return d.id=d.protocol+"://"+p+":"+d.port+l,d.href=d.protocol+"://"+p+(s&&s.port===d.port?"":":"+d.port),d}const $b=typeof ArrayBuffer=="function",e1=u=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(u):u.buffer instanceof ArrayBuffer,Ef=Object.prototype.toString,a1=typeof Blob=="function"||typeof Blob<"u"&&Ef.call(Blob)==="[object BlobConstructor]",n1=typeof File=="function"||typeof File<"u"&&Ef.call(File)==="[object FileConstructor]";function sc(u){return $b&&(u instanceof ArrayBuffer||e1(u))||a1&&u instanceof Blob||n1&&u instanceof File}function Bs(u,l){if(!u||typeof u!="object")return!1;if(Array.isArray(u)){for(let s=0,d=u.length;s<d;s++)if(Bs(u[s]))return!0;return!1}if(sc(u))return!0;if(u.toJSON&&typeof u.toJSON=="function"&&arguments.length===1)return Bs(u.toJSON(),!0);for(const s in u)if(Object.prototype.hasOwnProperty.call(u,s)&&Bs(u[s]))return!0;return!1}function i1(u){const l=[],s=u.data,d=u;return d.data=Es(s,l),d.attachments=l.length,{packet:d,buffers:l}}function Es(u,l,s){if(!u)return u;if(sc(u)){const d={_placeholder:!0,num:l.length};return l.push(u),d}else if(Array.isArray(u)){const d=new Array(u.length);for(let y=0;y<u.length;y++)d[y]=Es(u[y],l);return d}else if(typeof u=="object"&&!(u instanceof Date)){if(u.toJSON&&typeof u.toJSON=="function"&&!s)return Es(u.toJSON(),l,!0);const d={};for(const y in u)Object.prototype.hasOwnProperty.call(u,y)&&(d[y]=Es(u[y],l));return d}return u}function t1(u,l){return u.data=Fd(u.data,l),delete u.attachments,u}function Fd(u,l){if(!u)return u;if(u&&u._placeholder===!0){if(typeof u.num=="number"&&u.num>=0&&u.num<l.length)return l[u.num];throw new Error("illegal attachments")}else if(Array.isArray(u))for(let s=0;s<u.length;s++)u[s]=Fd(u[s],l);else if(typeof u=="object")for(const s in u)Object.prototype.hasOwnProperty.call(u,s)&&(u[s]=Fd(u[s],l));return u}const r1=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var De;(function(u){u[u.CONNECT=0]="CONNECT",u[u.DISCONNECT=1]="DISCONNECT",u[u.EVENT=2]="EVENT",u[u.ACK=3]="ACK",u[u.CONNECT_ERROR=4]="CONNECT_ERROR",u[u.BINARY_EVENT=5]="BINARY_EVENT",u[u.BINARY_ACK=6]="BINARY_ACK"})(De||(De={}));class l1{constructor(l){this.replacer=l}encode(l){return(l.type===De.EVENT||l.type===De.ACK)&&Bs(l)?this.encodeAsBinary({type:l.type===De.EVENT?De.BINARY_EVENT:De.BINARY_ACK,nsp:l.nsp,data:l.data,id:l.id}):[this.encodeAsString(l)]}encodeAsString(l){let s=""+l.type;return(l.type===De.BINARY_EVENT||l.type===De.BINARY_ACK)&&(s+=l.attachments+"-"),l.nsp&&l.nsp!=="/"&&(s+=l.nsp+","),l.id!=null&&(s+=l.id),l.data!=null&&(s+=JSON.stringify(l.data,this.replacer)),s}encodeAsBinary(l){const s=i1(l),d=this.encodeAsString(s.packet),y=s.buffers;return y.unshift(d),y}}class oc extends ma{constructor(l){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof l=="function"?{reviver:l}:l)}add(l){let s;if(typeof l=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");s=this.decodeString(l);const d=s.type===De.BINARY_EVENT;d||s.type===De.BINARY_ACK?(s.type=d?De.EVENT:De.ACK,this.reconstructor=new s1(s)):super.emitReserved("decoded",s)}else if(sc(l)||l.base64)if(this.reconstructor)s=this.reconstructor.takeBinaryData(l),s&&(this.reconstructor=null,super.emitReserved("decoded",s));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+l)}decodeString(l){let s=0;const d={type:Number(l.charAt(0))};if(De[d.type]===void 0)throw new Error("unknown packet type "+d.type);if(d.type===De.BINARY_EVENT||d.type===De.BINARY_ACK){const p=s+1;for(;l.charAt(++s)!=="-"&&s!=l.length;);const h=l.substring(p,s);if(h!=Number(h)||l.charAt(s)!=="-")throw new Error("Illegal attachments");const A=Number(h);if(!o1(A)||A<1)throw new Error("Illegal attachments");if(A>this.opts.maxAttachments)throw new Error("too many attachments");d.attachments=A}if(l.charAt(s+1)==="/"){const p=s+1;for(;++s&&!(l.charAt(s)===","||s===l.length););d.nsp=l.substring(p,s)}else d.nsp="/";const y=l.charAt(s+1);if(y!==""&&Number(y)==y){const p=s+1;for(;++s;){const h=l.charAt(s);if(h==null||Number(h)!=h){--s;break}if(s===l.length)break}d.id=Number(l.substring(p,s+1))}if(l.charAt(++s)){const p=this.tryParse(l.substr(s));if(oc.isPayloadValid(d.type,p))d.data=p;else throw new Error("invalid payload")}return d}tryParse(l){try{return JSON.parse(l,this.opts.reviver)}catch{return!1}}static isPayloadValid(l,s){switch(l){case De.CONNECT:return Jk(s);case De.DISCONNECT:return s===void 0;case De.CONNECT_ERROR:return typeof s=="string"||Jk(s);case De.EVENT:case De.BINARY_EVENT:return Array.isArray(s)&&(typeof s[0]=="number"||typeof s[0]=="string"&&r1.indexOf(s[0])===-1);case De.ACK:case De.BINARY_ACK:return Array.isArray(s)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class s1{constructor(l){this.packet=l,this.buffers=[],this.reconPack=l}takeBinaryData(l){if(this.buffers.push(l),this.buffers.length===this.reconPack.attachments){const s=t1(this.reconPack,this.buffers);return this.finishedReconstruction(),s}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const o1=Number.isInteger||function(u){return typeof u=="number"&&isFinite(u)&&Math.floor(u)===u};function Jk(u){return Object.prototype.toString.call(u)==="[object Object]"}const u1=Object.freeze(Object.defineProperty({__proto__:null,Decoder:oc,Encoder:l1,get PacketType(){return De}},Symbol.toStringTag,{value:"Module"}));function bn(u,l,s){return u.on(l,s),function(){u.off(l,s)}}const d1=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class Lf extends ma{constructor(l,s,d){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=l,this.nsp=s,d&&d.auth&&(this.auth=d.auth),this._opts=Object.assign({},d),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const l=this.io;this.subs=[bn(l,"open",this.onopen.bind(this)),bn(l,"packet",this.onpacket.bind(this)),bn(l,"error",this.onerror.bind(this)),bn(l,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...l){return l.unshift("message"),this.emit.apply(this,l),this}emit(l,...s){var d,y,p;if(d1.hasOwnProperty(l))throw new Error('"'+l.toString()+'" is a reserved event name');if(s.unshift(l),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(s),this;const h={type:De.EVENT,data:s};if(h.options={},h.options.compress=this.flags.compress!==!1,typeof s[s.length-1]=="function"){const N=this.ids++,b=s.pop();this._registerAckCallback(N,b),h.id=N}const A=(y=(d=this.io.engine)===null||d===void 0?void 0:d.transport)===null||y===void 0?void 0:y.writable,B=this.connected&&!(!((p=this.io.engine)===null||p===void 0)&&p._hasPingExpired());return this.flags.volatile&&!A||(B?(this.notifyOutgoingListeners(h),this.packet(h)):this.sendBuffer.push(h)),this.flags={},this}_registerAckCallback(l,s){var d;const y=(d=this.flags.timeout)!==null&&d!==void 0?d:this._opts.ackTimeout;if(y===void 0){this.acks[l]=s;return}const p=this.io.setTimeoutFn(()=>{delete this.acks[l];for(let A=0;A<this.sendBuffer.length;A++)this.sendBuffer[A].id===l&&this.sendBuffer.splice(A,1);s.call(this,new Error("operation has timed out"))},y),h=(...A)=>{this.io.clearTimeoutFn(p),s.apply(this,A)};h.withError=!0,this.acks[l]=h}emitWithAck(l,...s){return new Promise((d,y)=>{const p=(h,A)=>h?y(h):d(A);p.withError=!0,s.push(p),this.emit(l,...s)})}_addToQueue(l){let s;typeof l[l.length-1]=="function"&&(s=l.pop());const d={id:this._queueSeq++,tryCount:0,pending:!1,args:l,flags:Object.assign({fromQueue:!0},this.flags)};l.push((y,...p)=>(this._queue[0],y!==null?d.tryCount>this._opts.retries&&(this._queue.shift(),s&&s(y)):(this._queue.shift(),s&&s(null,...p)),d.pending=!1,this._drainQueue())),this._queue.push(d),this._drainQueue()}_drainQueue(l=!1){if(!this.connected||this._queue.length===0)return;const s=this._queue[0];s.pending&&!l||(s.pending=!0,s.tryCount++,this.flags=s.flags,this.emit.apply(this,s.args))}packet(l){l.nsp=this.nsp,this.io._packet(l)}onopen(){typeof this.auth=="function"?this.auth(l=>{this._sendConnectPacket(l)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(l){this.packet({type:De.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},l):l})}onerror(l){this.connected||this.emitReserved("connect_error",l)}onclose(l,s){this.connected=!1,delete this.id,this.emitReserved("disconnect",l,s),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(l=>{if(!this.sendBuffer.some(d=>String(d.id)===l)){const d=this.acks[l];delete this.acks[l],d.withError&&d.call(this,new Error("socket has been disconnected"))}})}onpacket(l){if(l.nsp===this.nsp)switch(l.type){case De.CONNECT:l.data&&l.data.sid?this.onconnect(l.data.sid,l.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case De.EVENT:case De.BINARY_EVENT:this.onevent(l);break;case De.ACK:case De.BINARY_ACK:this.onack(l);break;case De.DISCONNECT:this.ondisconnect();break;case De.CONNECT_ERROR:this.destroy();const d=new Error(l.data.message);d.data=l.data.data,this.emitReserved("connect_error",d);break}}onevent(l){const s=l.data||[];l.id!=null&&s.push(this.ack(l.id)),this.connected?this.emitEvent(s):this.receiveBuffer.push(Object.freeze(s))}emitEvent(l){if(this._anyListeners&&this._anyListeners.length){const s=this._anyListeners.slice();for(const d of s)d.apply(this,l)}super.emit.apply(this,l),this._pid&&l.length&&typeof l[l.length-1]=="string"&&(this._lastOffset=l[l.length-1])}ack(l){const s=this;let d=!1;return function(...y){d||(d=!0,s.packet({type:De.ACK,id:l,data:y}))}}onack(l){const s=this.acks[l.id];typeof s=="function"&&(delete this.acks[l.id],s.withError&&l.data.unshift(null),s.apply(this,l.data))}onconnect(l,s){this.id=l,this.recovered=s&&this._pid===s,this._pid=s,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(l=>this.emitEvent(l)),this.receiveBuffer=[],this.sendBuffer.forEach(l=>{this.notifyOutgoingListeners(l),this.packet(l)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(l=>l()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:De.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(l){return this.flags.compress=l,this}get volatile(){return this.flags.volatile=!0,this}timeout(l){return this.flags.timeout=l,this}onAny(l){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(l),this}prependAny(l){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(l),this}offAny(l){if(!this._anyListeners)return this;if(l){const s=this._anyListeners;for(let d=0;d<s.length;d++)if(l===s[d])return s.splice(d,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(l){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(l),this}prependAnyOutgoing(l){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(l),this}offAnyOutgoing(l){if(!this._anyOutgoingListeners)return this;if(l){const s=this._anyOutgoingListeners;for(let d=0;d<s.length;d++)if(l===s[d])return s.splice(d,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(l){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const s=this._anyOutgoingListeners.slice();for(const d of s)d.apply(this,l.data)}}}function Wt(u){u=u||{},this.ms=u.min||100,this.max=u.max||1e4,this.factor=u.factor||2,this.jitter=u.jitter>0&&u.jitter<=1?u.jitter:0,this.attempts=0}Wt.prototype.duration=function(){var u=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var l=Math.random(),s=Math.floor(l*this.jitter*u);u=(Math.floor(l*10)&1)==0?u-s:u+s}return Math.min(u,this.max)|0};Wt.prototype.reset=function(){this.attempts=0};Wt.prototype.setMin=function(u){this.ms=u};Wt.prototype.setMax=function(u){this.max=u};Wt.prototype.setJitter=function(u){this.jitter=u};class Xd extends ma{constructor(l,s){var d;super(),this.nsps={},this.subs=[],l&&typeof l=="object"&&(s=l,l=void 0),s=s||{},s.path=s.path||"/socket.io",this.opts=s,Ys(this,s),this.reconnection(s.reconnection!==!1),this.reconnectionAttempts(s.reconnectionAttempts||1/0),this.reconnectionDelay(s.reconnectionDelay||1e3),this.reconnectionDelayMax(s.reconnectionDelayMax||5e3),this.randomizationFactor((d=s.randomizationFactor)!==null&&d!==void 0?d:.5),this.backoff=new Wt({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(s.timeout==null?2e4:s.timeout),this._readyState="closed",this.uri=l;const y=s.parser||u1;this.encoder=new y.Encoder,this.decoder=new y.Decoder,this._autoConnect=s.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(l){return arguments.length?(this._reconnection=!!l,l||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(l){return l===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=l,this)}reconnectionDelay(l){var s;return l===void 0?this._reconnectionDelay:(this._reconnectionDelay=l,(s=this.backoff)===null||s===void 0||s.setMin(l),this)}randomizationFactor(l){var s;return l===void 0?this._randomizationFactor:(this._randomizationFactor=l,(s=this.backoff)===null||s===void 0||s.setJitter(l),this)}reconnectionDelayMax(l){var s;return l===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=l,(s=this.backoff)===null||s===void 0||s.setMax(l),this)}timeout(l){return arguments.length?(this._timeout=l,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(l){if(~this._readyState.indexOf("open"))return this;this.engine=new Bf(this.uri,this.opts);const s=this.engine,d=this;this._readyState="opening",this.skipReconnect=!1;const y=bn(s,"open",function(){d.onopen(),l&&l()}),p=A=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",A),l?l(A):this.maybeReconnectOnOpen()},h=bn(s,"error",p);if(this._timeout!==!1){const A=this._timeout,B=this.setTimeoutFn(()=>{y(),p(new Error("timeout")),s.close()},A);this.opts.autoUnref&&B.unref(),this.subs.push(()=>{this.clearTimeoutFn(B)})}return this.subs.push(y),this.subs.push(h),this}connect(l){return this.open(l)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const l=this.engine;this.subs.push(bn(l,"ping",this.onping.bind(this)),bn(l,"data",this.ondata.bind(this)),bn(l,"error",this.onerror.bind(this)),bn(l,"close",this.onclose.bind(this)),bn(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(l){try{this.decoder.add(l)}catch(s){this.onclose("parse error",s)}}ondecoded(l){Gs(()=>{this.emitReserved("packet",l)},this.setTimeoutFn)}onerror(l){this.emitReserved("error",l)}socket(l,s){let d=this.nsps[l];return d?this._autoConnect&&!d.active&&d.connect():(d=new Lf(this,l,s),this.nsps[l]=d),d}_destroy(l){const s=Object.keys(this.nsps);for(const d of s)if(this.nsps[d].active)return;this._close()}_packet(l){const s=this.encoder.encode(l);for(let d=0;d<s.length;d++)this.engine.write(s[d],l.options)}cleanup(){this.subs.forEach(l=>l()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(l,s){var d;this.cleanup(),(d=this.engine)===null||d===void 0||d.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",l,s),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const l=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const s=this.backoff.duration();this._reconnecting=!0;const d=this.setTimeoutFn(()=>{l.skipReconnect||(this.emitReserved("reconnect_attempt",l.backoff.attempts),!l.skipReconnect&&l.open(y=>{y?(l._reconnecting=!1,l.reconnect(),this.emitReserved("reconnect_error",y)):l.onreconnect()}))},s);this.opts.autoUnref&&d.unref(),this.subs.push(()=>{this.clearTimeoutFn(d)})}}onreconnect(){const l=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",l)}}const Fr={};function Ls(u,l){typeof u=="object"&&(l=u,u=void 0),l=l||{};const s=Zb(u,l.path||"/socket.io"),d=s.source,y=s.id,p=s.path,h=Fr[y]&&p in Fr[y].nsps,A=l.forceNew||l["force new connection"]||l.multiplex===!1||h;let B;return A?B=new Xd(d,l):(Fr[y]||(Fr[y]=new Xd(d,l)),B=Fr[y]),s.query&&!l.query&&(l.query=s.queryKey),B.socket(s.path,l)}Object.assign(Ls,{Manager:Xd,Socket:Lf,io:Ls,connect:Ls});/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c1=u=>u.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Of=(...u)=>u.filter((l,s,d)=>!!l&&l.trim()!==""&&d.indexOf(l)===s).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var m1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y1=x.forwardRef(({color:u="currentColor",size:l=24,strokeWidth:s=2,absoluteStrokeWidth:d,className:y="",children:p,iconNode:h,...A},B)=>x.createElement("svg",{ref:B,...m1,width:l,height:l,stroke:u,strokeWidth:d?Number(s)*24/Number(l):s,className:Of("lucide",y),...A},[...h.map(([K,N])=>x.createElement(K,N)),...Array.isArray(p)?p:[p]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ce=(u,l)=>{const s=x.forwardRef(({className:d,...y},p)=>x.createElement(y1,{ref:p,iconNode:l,className:Of(`lucide-${c1(u)}`,d),...y}));return s.displayName=`${u}`,s};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p1=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}],["path",{d:"M10 4v4",key:"pp8u80"}],["path",{d:"M2 8h20",key:"d11cs7"}],["path",{d:"M6 4v4",key:"1svtjw"}]],Mf=ce("AppWindow",p1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k1=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Kf=ce("ArrowLeft",k1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f1=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Ms=ce("ArrowRight",f1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h1=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],g1=ce("Award",h1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b1=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],v1=ce("Bell",b1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x1=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],Df=ce("BookOpen",x1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z1=[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]],Rf=ce("Bot",z1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S1=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Wr=ce("Check",S1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A1=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Zk=ce("ChevronDown",A1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],C1=ce("CircleAlert",_1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Ks=ce("CircleCheck",w1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],Hf=ce("CircleX",T1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j1=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]],Uf=ce("ClipboardList",j1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],Qd=ce("Clock",N1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B1=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Wd=ce("Copy",B1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E1=[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]],Gf=ce("Cpu",E1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L1=[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",key:"1vdc57"}],["path",{d:"M5 21h14",key:"11awu3"}]],jd=ce("Crown",L1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O1=[["rect",{width:"12",height:"12",x:"2",y:"10",rx:"2",ry:"2",key:"6agr2n"}],["path",{d:"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6",key:"1o487t"}],["path",{d:"M6 18h.01",key:"uhywen"}],["path",{d:"M10 14h.01",key:"ssrbsk"}],["path",{d:"M15 6h.01",key:"cblpky"}],["path",{d:"M18 9h.01",key:"2061c0"}]],M1=ce("Dices",O1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K1=[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]],D1=ce("Download",K1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R1=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],Yf=ce("EyeOff",R1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H1=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Vf=ce("Eye",H1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U1=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]],G1=ce("Flame",U1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y1=[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]],qf=ce("Gamepad2",Y1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V1=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],Pf=ce("Github",V1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q1=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]],P1=ce("House",q1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I1=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]],$i=ce("KeyRound",I1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F1=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],X1=ce("Lightbulb",F1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q1=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1",key:"1mm8w8"}]],W1=ce("LockOpen",Q1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J1=[["path",{d:"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4",key:"u53s6r"}],["polyline",{points:"10 17 15 12 10 7",key:"1ail0h"}],["line",{x1:"15",x2:"3",y1:"12",y2:"12",key:"v6grx8"}]],If=ce("LogIn",J1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z1=[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]],$1=ce("LogOut",Z1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ev=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]],av=ce("Mail",ev);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nv=[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]],iv=ce("Maximize2",nv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tv=[["path",{d:"m3 11 18-5v12L3 14v-3z",key:"n962bs"}],["path",{d:"M11.6 16.8a3 3 0 1 1-5.8-1.6",key:"1yl0tm"}]],Ds=ce("Megaphone",tv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rv=[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]],lv=ce("Menu",rv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sv=[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],ov=ce("MessageCircleQuestion",sv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uv=[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]],Jd=ce("MessageSquare",uv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dv=[["polyline",{points:"4 14 10 14 10 20",key:"11kfnr"}],["polyline",{points:"20 10 14 10 14 4",key:"rlmsce"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3",key:"o5lafz"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]],cv=ce("Minimize2",dv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mv=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],yv=ce("Play",mv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pv=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],kv=ce("RefreshCw",pv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fv=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],uc=ce("Send",fv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hv=[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],$k=ce("Settings",hv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gv=[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]],bv=ce("Share2",gv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vv=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Ff=ce("ShieldCheck",vv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xv=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],zv=ce("Shield",xv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sv=[["path",{d:"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z",key:"1wgbhj"}]],Xf=ce("Shirt",Sv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Av=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]],dc=ce("Smartphone",Av);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _v=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],cc=ce("Sparkles",_v);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cv=[["polyline",{points:"14.5 17.5 3 6 3 3 6 3 17.5 14.5",key:"1hfsw2"}],["line",{x1:"13",x2:"19",y1:"19",y2:"13",key:"1vrmhu"}],["line",{x1:"16",x2:"20",y1:"16",y2:"20",key:"1bron3"}],["line",{x1:"19",x2:"21",y1:"21",y2:"19",key:"13pww6"}],["polyline",{points:"14.5 6.5 18 3 21 3 21 6 17.5 9.5",key:"hbey2j"}],["line",{x1:"5",x2:"9",y1:"14",y2:"18",key:"1hf58s"}],["line",{x1:"7",x2:"4",y1:"17",y2:"20",key:"pidxm4"}],["line",{x1:"3",x2:"5",y1:"19",y2:"21",key:"1pehsh"}]],mc=ce("Swords",Cv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],Qf=ce("Target",wv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tv=[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]],Wf=ce("Terminal",Tv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jv=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],Jf=ce("Trash2",jv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nv=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Bv=ce("TriangleAlert",Nv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ev=[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]],Zf=ce("Trophy",Ev);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lv=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]],Rs=ce("UserPlus",Lv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ov=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],ef=ce("Volume2",Ov);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mv=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],af=ce("VolumeX",Mv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kv=[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0",key:"dnpr2z"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0",key:"1x1e6c"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}]],Dv=ce("Wifi",Kv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rv=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],On=ce("X",Rv),$f="kodarena_profile_v1",eh=["🦊","🤖","🐉","🦉","⚡","🚀","👾","🦁","🐱‍💻","🧙‍♂️","🐼","🦈"],nf=[{title:"Yeni Çömez",badge:"🌱",minXp:0,nextXp:150,color:"text-emerald-400"},{title:"Kod Çırağı",badge:"⚡",minXp:150,nextXp:400,color:"text-cyan-400"},{title:"Mantık Savaşçısı",badge:"🛡️",minXp:400,nextXp:850,color:"text-indigo-400"},{title:"Algoritma Ustası",badge:"🔥",minXp:850,nextXp:1500,color:"text-amber-400"},{title:"Kulüp Kaptanı",badge:"👑",minXp:1500,nextXp:2600,color:"text-fuchsia-400"},{title:"Efsanevi Mimar",badge:"💎",minXp:2600,nextXp:5e3,color:"text-rose-400"}],Zd={first_lesson:{title:"İlk Kıvılcım",icon:"✨",desc:"İlk akademi dersini tamamladın!"},unit_1:{title:"Çıktı Kaşifi",icon:"🖨️",desc:"Bölüm 1: Değişkenler & Çıktı ustası"},unit_2:{title:"Karar Verici",icon:"🔀",desc:"Bölüm 2: Koşullar & Mantık ustası"},unit_3:{title:"Döngü Efendisi",icon:"🌀",desc:"Bölüm 3: Döngüler ustası"},unit_4:{title:"Veri Koleksiyoncusu",icon:"📦",desc:"Bölüm 4: Listeler & Metinler ustası"},unit_5:{title:"Fonksiyon Mimarı",icon:"⚙️",desc:"Bölüm 5: Fonksiyonlar & Recursion ustası"},unit_6:{title:"Nesne Ustası (OOP)",icon:"🧱",desc:"Bölüm 6: Sınıflar & Nesneler ustası"},unit_7:{title:"Kulüp Mezunu",icon:"🎓",desc:"Bölüm 7: Algoritmalar & Final ustası"},practice_starter:{title:"Meydan Okuyucu",icon:"🎯",desc:"Kendini Dene alanında ilk görevini çözdün!"},practice_master:{title:"Problem Avcısı",icon:"🏅",desc:"Kendini Dene alanında 10+ görev çözdün!"},placement_done:{title:"Seviye Onaylı",icon:"📜",desc:"Seviye Tespit Sınavını tamamladın!"},bomb_defuser:{title:"Bomba İmha Uzmanı",icon:"💣",desc:"Kod Bomba oyununda 500+ puan!"},mars_pilot:{title:"Mars Kaptanı",icon:"🤖",desc:"Robo-Rota'da 5+ bölüm geçtin!"},circuit_wizard:{title:"Devre Mühendisi",icon:"⚡",desc:"Kapılar & Devreler'de 5+ devre kurdun!"},bug_detective:{title:"Baş Dedektif",icon:"🕵️",desc:"Böcek Avı'nda 5+ vaka çözdün!"},factory_chief:{title:"Fabrika Şefi",icon:"🏭",desc:"Veri Bandı'nda 5+ vardiya bitirdin!"},rule_bender:{title:"Kural Bükücü",icon:"🔮",desc:"Sihirli Kural'da 4+ zindan geçtin!"},tower_commander:{title:"Kale Komutanı",icon:"🏰",desc:"Algoritma Kalesi'nde 4+ dalga savundun!"},algo_scientist:{title:"Algoritma Bilgini",icon:"🧬",desc:"Algo-Lab'da sıralama & arama ustası oldun!"},arena_fighter:{title:"Arena Gladyatörü",icon:"⚔️",desc:"Çok oyunculu arenada maç yaptın!"},curious_mind:{title:"Meraklı Çömez",icon:"🙋",desc:`Kod Hoca'ya ilk "Bu neden böyle?" sorusunu sordun!`},winforms_builder:{title:"C# Form Mimarı",icon:"🖥️",desc:"C# WinForms & OOP Stüdyosunda proje tamamladın!"},arduino_maker:{title:"Arduino Maker",icon:"🔌",desc:"Arduino & Elektronik Stüdyosunda devre çalıştırdın!"},unit_8:{title:"C# OOP & Form Ustası",icon:"🟣",desc:"Bölüm 8: C# OOP & WinForms ustası"},unit_9:{title:"C# Görsel Tasarım Ustası",icon:"🪟",desc:"Bölüm 9: C# Formlar, Toolbox & Nesne Etkileşimi ustası"},hoca_fan:{title:"Hocanın Gözdesi",icon:"🫓",desc:"Kod Hoca'ya iltifat edip lahmacun sözü kaptın!"},secret_finder:{title:"Easter Egg Avcısı",icon:"🥚",desc:"KODARENA içindeki gizli sürprizi keşfettin!"}};function yc(){return new Date().toISOString().slice(0,10)}function Nd(){return{name:"Çömez Coder",avatar:"🦊",xp:0,streak:1,lastActiveDate:yc(),hearts:5,maxHearts:5,completedLessons:[],lessonScores:{},solvedChallenges:[],skillLevel:"baslangic",gameHighScores:{},gameStars:{},badges:[],soundEnabled:!0,unlockAllMode:!1,preferredLanguage:"python",mascotOutfit:"auto",dailyXp:0,dailyGoal:150,savedSnippets:[],passedCertExams:[]}}function Hv(){try{const u=localStorage.getItem($f);if(!u)return Nd();const l=JSON.parse(u),d={...Nd(),...l,solvedChallenges:l.solvedChallenges??[],passedCertExams:l.passedCertExams??[],skillLevel:l.skillLevel??"baslangic",mascotOutfit:l.mascotOutfit??"auto"},y=yc();if(d.lastActiveDate!==y){const p=new Date(d.lastActiveDate),h=new Date(y),A=Math.round((h.getTime()-p.getTime())/(1e3*60*60*24));A===1?d.streak=(d.streak||0)+1:A>1&&(d.streak=1),d.dailyXp=0,d.hearts=d.maxHearts,d.lastActiveDate=y}return d}catch{return Nd()}}function Uv(u){try{localStorage.setItem($f,JSON.stringify(u))}catch{}}function ah(u){let l=nf[0];for(const s of nf)u>=s.minXp&&(l=s);return l}function Bd(u,l,s){const d=s&&!u.badges.includes(s)?[...u.badges,s]:u.badges;return{...u,xp:u.xp+l,dailyXp:u.dailyXp+l,badges:d,lastActiveDate:yc()}}function cz(u,l){const d=u.savedSnippets.some(y=>y.id===l.id)?u.savedSnippets.map(y=>y.id===l.id?l:y):[l,...u.savedSnippets];return{...u,savedSnippets:d}}const nh="kodarena_app_settings_v1",ih="kodarena_ui_theme_v1",Ed={uiMode:"dark",themeTone:"midnight",accentColor:"blue",fontScale:"normal",cardDensity:"comfortable",highContrast:!1,codeFontSize:13,codeFontFamily:"jetbrains",reducedMotion:!1,showMascot:!0,autoMascotTips:!0,mascotSpeed:"normal",autoAdvanceQuiz:!1,ctrlEnterRun:!0,dailyReminder:!0};function tf(){if(typeof window>"u")return Ed;try{const u=window.localStorage.getItem(ih)==="light"?"light":"dark",l=window.localStorage.getItem(nh);if(!l)return{...Ed,uiMode:u};const s=JSON.parse(l),d=s.uiMode==="light"||s.uiMode==="dark"?s.uiMode:u,y=s.accentColor,p=y==="emerald"||y==="indigo"||y==="violet"||y==="amber"||y==="rose"||y==="blue"?y:"blue";return{uiMode:d,themeTone:s.themeTone==="charcoal"||s.themeTone==="ocean"||s.themeTone==="forest"||s.themeTone==="sunset"?s.themeTone:"midnight",accentColor:p,fontScale:s.fontScale==="compact"||s.fontScale==="large"?s.fontScale:"normal",cardDensity:s.cardDensity==="compact"?"compact":"comfortable",highContrast:!!s.highContrast,codeFontSize:s.codeFontSize===12||s.codeFontSize===14||s.codeFontSize===16?s.codeFontSize:13,codeFontFamily:s.codeFontFamily==="system"?"system":"jetbrains",reducedMotion:!!s.reducedMotion,showMascot:s.showMascot!==!1,autoMascotTips:s.autoMascotTips!==!1,mascotSpeed:s.mascotSpeed==="slow"||s.mascotSpeed==="fast"?s.mascotSpeed:"normal",autoAdvanceQuiz:!!s.autoAdvanceQuiz,ctrlEnterRun:s.ctrlEnterRun!==!1,dailyReminder:s.dailyReminder!==!1}}catch{return Ed}}function th(u){if(typeof document>"u")return;const l=document.documentElement;l.dataset.theme=u.uiMode,l.dataset.tone=u.themeTone,l.dataset.accent=u.accentColor,l.dataset.density=u.cardDensity,l.dataset.codeFont=u.codeFontFamily,l.style.fontSize=u.fontScale==="compact"?"15px":u.fontScale==="large"?"17.5px":"16px",l.style.setProperty("--code-font-size",`${u.codeFontSize}px`),l.classList.toggle("reduce-motion",!!u.reducedMotion),l.classList.toggle("high-contrast",!!u.highContrast)}function Gv(u){if(!(typeof window>"u")){try{window.localStorage.setItem(nh,JSON.stringify(u)),window.localStorage.setItem(ih,u.uiMode)}catch{}th(u),window.dispatchEvent(new CustomEvent("kodarena:app-settings-changed"))}}const Yv="kodarena_ai_settings_v2_",Vv="kodarena_auth_session_v1",qv=["openrouter","gemini","groq","deepseek","mistral","openai","claude","xai"];function rh(u){return typeof u=="string"&&qv.includes(u)}function lh(u){return(typeof u=="string"?u.trim().toLowerCase():"")||"guest"}function Pv(){if(typeof window>"u")return"guest";try{const u=window.localStorage.getItem(Vv);if(!u)return"guest";const l=JSON.parse(u);return typeof(l==null?void 0:l.username)=="string"?lh(l.username):"guest"}catch{return"guest"}}let sh=Pv();function Iv(u){sh=lh(u),typeof window<"u"&&window.dispatchEvent(new Event("kodarena:ai-settings-changed"))}function oh(){return`${Yv}${sh}`}const Zi={openrouter:{id:"openrouter",label:"OpenRouter",keyPlaceholder:"sk-or-v1-...",docsUrl:"https://openrouter.ai/keys",hint:"Tek kişisel anahtarla Türkçe odaklı ücretsiz ve ücretli modelleri (Gemma 3, Llama 3.3, Nemotron, Qwen 3, DeepSeek V3, Kimi, Gemini, Claude) çalıştırabilirsin.",models:[{id:"google/gemma-3-27b-it:free",label:"Gemma 3 27B (Ücretsiz · En Doğal Türkçe)"},{id:"meta-llama/llama-3.3-70b-instruct:free",label:"Llama 3.3 70B (Ücretsiz · Çok İyi Türkçe)"},{id:"nvidia/nemotron-3-nano-30b-a3b:free",label:"NVIDIA Nemotron 3 Nano 30B (Ücretsiz · Hızlı)"},{id:"nvidia/nemotron-3.5-lightning:free",label:"NVIDIA Nemotron 3.5 Lightning (Ücretsiz · Düşünen)"},{id:"nvidia/llama-3.1-nemotron-70b-instruct",label:"NVIDIA Nemotron 70B (Türkçe & Kod)"},{id:"qwen/qwen3-32b:free",label:"Qwen 3 32B (Ücretsiz · Güçlü Kod & Türkçe)"},{id:"qwen/qwen3-235b-a22b:free",label:"Qwen 3 235B (Ücretsiz · Dev Model)"},{id:"deepseek/deepseek-chat-v3-0324:free",label:"DeepSeek V3 (Ücretsiz · İleri Kodlama)"},{id:"mistralai/mistral-small-3.1-24b-instruct:free",label:"Mistral Small 3.1 24B (Ücretsiz · Türkçe)"},{id:"google/gemma-3-12b-it:free",label:"Gemma 3 12B (Ücretsiz · Hafif & Akıcı Türkçe)"},{id:"moonshotai/kimi-k2:free",label:"Kimi K2 (Ücretsiz · Uzun Analiz)"},{id:"openrouter/free",label:"Otomatik Ücretsiz Yedekli"},{id:"google/gemini-2.5-flash",label:"Gemini 2.5 Flash"},{id:"anthropic/claude-3.7-sonnet",label:"Claude 3.7 Sonnet"},{id:"openai/gpt-4.1-mini",label:"GPT-4.1 Mini"}]},gemini:{id:"gemini",label:"Google Gemini",keyPlaceholder:"AIza...",docsUrl:"https://aistudio.google.com/apikey",hint:"Google AI Studio üzerinden aldığın kendi ücretsiz veya ücretli Gemini anahtarını bağla.",models:[{id:"gemini-2.5-flash",label:"Gemini 2.5 Flash — Önerilen Ücretsiz/Hızlı"},{id:"gemini-2.5-flash-lite",label:"Gemini 2.5 Flash-Lite — Yüksek Kota"},{id:"gemini-2.5-pro",label:"Gemini 2.5 Pro — Derin Analiz"},{id:"gemini-2.0-flash",label:"Gemini 2.0 Flash"}]},groq:{id:"groq",label:"Groq",keyPlaceholder:"gsk_...",docsUrl:"https://console.groq.com/keys",hint:"Groq Console üzerinden ücretsiz ve ultra hızlı Llama / Qwen modelleri için kendi anahtarını kullan.",models:[{id:"llama-3.3-70b-versatile",label:"Llama 3.3 70B — Ücretsiz & Çok İyi Türkçe"},{id:"meta-llama/llama-4-scout-17b-16e-instruct",label:"Llama 4 Scout 17B — Ücretsiz & Yeni"},{id:"qwen/qwen3-32b",label:"Qwen 3 32B — Ücretsiz Kod & Türkçe"},{id:"gemma2-9b-it",label:"Gemma 2 9B — Akıcı Türkçe"},{id:"llama-3.1-8b-instant",label:"Llama 3.1 8B Instant"}]},deepseek:{id:"deepseek",label:"DeepSeek",keyPlaceholder:"sk-...",docsUrl:"https://platform.deepseek.com/api_keys",hint:"Kendi DeepSeek API anahtarınla kodlama ve akıl yürütme modellerini doğrudan çalıştır.",models:[{id:"deepseek-chat",label:"DeepSeek Chat (V3)"},{id:"deepseek-reasoner",label:"DeepSeek Reasoner (R1)"}]},mistral:{id:"mistral",label:"Mistral",keyPlaceholder:"...",docsUrl:"https://console.mistral.ai/api-keys/",hint:"Mistral AI ve kod odaklı Codestral modellerini kendi kişisel anahtarınla kullan.",models:[{id:"mistral-small-latest",label:"Mistral Small Latest"},{id:"codestral-latest",label:"Codestral Latest (Kod Odaklı)"},{id:"mistral-large-latest",label:"Mistral Large Latest"}]},openai:{id:"openai",label:"OpenAI / Codex",keyPlaceholder:"sk-proj-...",docsUrl:"https://platform.openai.com/api-keys",hint:"Kendi ChatGPT / OpenAI / Codex hesabındaki API anahtarını doğrudan bağla.",models:[{id:"gpt-4o-mini",label:"GPT-4o Mini"},{id:"gpt-4.1",label:"GPT-4.1"},{id:"gpt-4o",label:"GPT-4o"},{id:"codex-mini-latest",label:"Codex Mini (Kod Odaklı)"},{id:"o3-mini",label:"o3-mini"}]},claude:{id:"claude",label:"Claude (Anthropic)",keyPlaceholder:"sk-ant-api03-...",docsUrl:"https://console.anthropic.com/settings/keys",hint:"Kendi Anthropic / Claude hesabındaki API anahtarını doğrudan bağla.",models:[{id:"claude-sonnet-4-20250514",label:"Claude Sonnet 4"},{id:"claude-3-7-sonnet-20250219",label:"Claude 3.7 Sonnet"},{id:"claude-3-5-haiku-20241022",label:"Claude 3.5 Haiku (Hızlı)"}]},xai:{id:"xai",label:"xAI (Grok)",keyPlaceholder:"xai-...",docsUrl:"https://console.x.ai/",hint:"xAI Console üzerinden aldığın kendi Grok API anahtarını doğrudan bağla.",models:[{id:"grok-3-mini",label:"Grok 3 Mini (Hızlı)"},{id:"grok-3",label:"Grok 3"}]}},Ld={provider:"openrouter",apiKey:"",model:"google/gemma-3-27b-it:free"};function Qt(){var u;if(typeof window>"u")return{...Ld};try{const l=window.localStorage.getItem(oh());if(!l)return{...Ld};const s=JSON.parse(l),d=rh(s.provider)?s.provider:"openrouter",y=((u=Zi[d].models[0])==null?void 0:u.id)??"google/gemma-3-27b-it:free";return{provider:d,apiKey:typeof s.apiKey=="string"?s.apiKey.trim():"",model:typeof s.model=="string"&&s.model.trim()?s.model.trim():y}}catch{return{...Ld}}}function uh(u){if(typeof window>"u")return;const l=rh(u.provider)?u.provider:"openrouter",s={provider:l,apiKey:typeof u.apiKey=="string"?u.apiKey.trim():"",model:(typeof u.model=="string"?u.model.trim():"")||Zi[l].models[0].id};window.localStorage.setItem(oh(),JSON.stringify(s)),window.dispatchEvent(new Event("kodarena:ai-settings-changed"))}function Fv(){const u=Qt();uh({...u,apiKey:""})}function wi(){return Qt().apiKey.trim().length>=12}class Xv{constructor(){bd(this,"ctx",null);bd(this,"enabled",!0)}setEnabled(l){this.enabled=l}isEnabled(){return this.enabled}getContext(){if(!this.enabled||typeof window>"u")return null;if(!this.ctx){const l=window.AudioContext||window.webkitAudioContext;l&&(this.ctx=new l)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}playTone(l,s,d="sine",y=.14,p=0,h){const A=this.getContext();if(!A)return;const B=A.currentTime+p,K=A.createOscillator(),N=A.createGain();K.type=d,K.frequency.setValueAtTime(l,B),h!==void 0&&K.frequency.exponentialRampToValueAtTime(Math.max(20,h),B+s),N.gain.setValueAtTime(1e-4,B),N.gain.linearRampToValueAtTime(y,B+.015),N.gain.exponentialRampToValueAtTime(1e-4,B+s),K.connect(N),N.connect(A.destination),K.start(B),K.stop(B+s+.02)}click(){this.playTone(620,.055,"triangle",.07,0,480)}correct(){this.playTone(523.25,.12,"triangle",.15,0),this.playTone(659.25,.12,"triangle",.15,.08),this.playTone(783.99,.22,"sine",.16,.16)}wrong(){this.playTone(230,.16,"sawtooth",.11,0,165),this.playTone(170,.22,"sawtooth",.11,.12,110)}laser(){this.playTone(1200,.14,"sawtooth",.12,0,220),this.playTone(880,.1,"square",.07,.03,180)}explode(){const l=this.getContext();if(!l)return;const s=l.sampleRate*.28,d=l.createBuffer(1,s,l.sampleRate),y=d.getChannelData(0);for(let B=0;B<s;B++)y[B]=(Math.random()*2-1)*Math.exp(-B/(s*.28));const p=l.createBufferSource();p.buffer=d;const h=l.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(900,l.currentTime),h.frequency.exponentialRampToValueAtTime(90,l.currentTime+.26);const A=l.createGain();A.gain.setValueAtTime(.22,l.currentTime),A.gain.exponentialRampToValueAtTime(.001,l.currentTime+.27),p.connect(h),h.connect(A),A.connect(l.destination),p.start(),this.playTone(120,.25,"sine",.2,0,38)}levelUp(){[523.25,659.25,783.99,1046.5].forEach((s,d)=>{this.playTone(s,.18,"triangle",.16,d*.09)})}powerup(){this.playTone(360,.28,"sine",.14,0,1180),this.playTone(540,.24,"triangle",.1,.06,1420)}step(){this.playTone(440,.05,"sine",.06,0,520)}tick(){this.playTone(880,.04,"square",.05)}emp(){this.playTone(720,.45,"sine",.16,0,95),this.playTone(320,.4,"triangle",.12,.05,60)}}const Q=new Xv,pc="kodarena_auth_session_v1";function Jr(){if(typeof window>"u")return null;try{const u=window.localStorage.getItem(pc);if(!u)return null;const l=JSON.parse(u);return!l||typeof l.username!="string"||!l.username.trim()?null:{username:l.username.trim(),avatar:typeof l.avatar=="string"&&l.avatar?l.avatar:"🦊",role:l.role||"member",token:typeof l.token=="string"?l.token:void 0,isGuest:!!l.isGuest,loggedInAt:l.loggedInAt||new Date().toISOString()}}catch{return null}}function $d(u){typeof window>"u"||window.localStorage.setItem(pc,JSON.stringify(u))}function Qv(){typeof window>"u"||window.localStorage.removeItem(pc)}function dh(u){var K,N,b;const l=Object.values(u.gameHighScores||{}).reduce((T,Y)=>T+(Number.isFinite(Y)?Math.max(0,Y):0),0),s=Object.values(u.gameStars||{}).reduce((T,Y)=>T+Object.values(Y||{}).reduce((ve,ye)=>ve+(Number(ye)||0)*15,0),0),d=l+s,p={baslangic:50,orta:150,ileri:300}[u.skillLevel??"baslangic"]??50,h={comez:50,cirak:150,usta:300,efsane:500},A=u.placementRank?h[u.placementRank]??0:0;return{totalScore:Math.round((u.xp||0)+(((K=u.completedLessons)==null?void 0:K.length)||0)*35+(((N=u.solvedChallenges)==null?void 0:N.length)||0)*60+d*.5+(((b=u.badges)==null?void 0:b.length)||0)*40+p+A),gamePoints:d,skillBonus:p,placementBonus:A}}function Vs(u,l){const s=u.headers.get("Retry-After");if(s){const y=Number(s);if(Number.isFinite(y)&&y>0)return Math.ceil(y)}const d=l==null?void 0:l.retryAfter;if(typeof d=="number"&&Number.isFinite(d)&&d>0)return Math.ceil(d)}async function Wv(){try{const u=await fetch("/api/auth/config"),l=await u.json();if(u.ok&&(l!=null&&l.ok))return{mailEnabled:!!l.mailEnabled,mailProvider:l.mailProvider==="apps_script"||l.mailProvider==="brevo"||l.mailProvider==="resend"?l.mailProvider:"none",emailVerificationMode:l.emailVerificationMode==="always"||l.emailVerificationMode==="off"?l.emailVerificationMode:"auto",emailVerificationRequired:!!l.emailVerificationRequired,bruteForceProtection:l.bruteForceProtection!==!1}}catch{}return{mailEnabled:!1,mailProvider:"none",emailVerificationMode:"auto",emailVerificationRequired:!1,bruteForceProtection:!0}}async function Jv(u){try{const l=await fetch("/api/auth/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(u)}),s=await l.json().catch(()=>({}));return!l.ok||!(s!=null&&s.ok)?{ok:!1,code:typeof(s==null?void 0:s.code)=="string"?s.code:void 0,retryAfter:Vs(l,s),error:(s==null?void 0:s.error)||"Kayıt oluşturulamadı."}:{ok:!0,verificationRequired:!!s.verificationRequired,emailVerificationRequired:!!s.emailVerificationRequired,mailSent:typeof s.mailSent=="boolean"?s.mailSent:void 0,emailMasked:typeof s.emailMasked=="string"?s.emailMasked:void 0,username:typeof s.username=="string"?s.username:void 0,message:typeof s.message=="string"?s.message:void 0,account:s.account,token:typeof s.token=="string"?s.token:void 0}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function Zv(u){try{const l=await fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(u)}),s=await l.json().catch(()=>({}));return!l.ok||!(s!=null&&s.ok)?{ok:!1,code:typeof(s==null?void 0:s.code)=="string"?s.code:void 0,retryAfter:Vs(l,s),username:typeof(s==null?void 0:s.username)=="string"?s.username:void 0,emailMasked:typeof(s==null?void 0:s.emailMasked)=="string"?s.emailMasked:void 0,error:(s==null?void 0:s.error)||"Giriş yapılamadı."}:{ok:!0,account:s.account,token:typeof s.token=="string"?s.token:void 0}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function $v(u){try{const l=await fetch("/api/auth/verify-email",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(u)}),s=await l.json().catch(()=>({}));return!l.ok||!(s!=null&&s.ok)?{ok:!1,code:typeof(s==null?void 0:s.code)=="string"?s.code:void 0,retryAfter:Vs(l,s),error:(s==null?void 0:s.error)||"Doğrulama başarısız."}:{ok:!0,account:s.account,token:typeof s.token=="string"?s.token:void 0,message:typeof s.message=="string"?s.message:void 0}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function ex(u){try{const l=await fetch("/api/auth/resend-verification",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(u)}),s=await l.json().catch(()=>({}));return!l.ok||!(s!=null&&s.ok)?{ok:!1,retryAfter:Vs(l,s),error:(s==null?void 0:s.error)||"Yeni kod gönderilemedi."}:{ok:!0,cooldownSeconds:Number(s.cooldownSeconds)||60,message:typeof s.message=="string"?s.message:void 0}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function mz(){try{const u=await fetch("/api/leaderboard"),l=await u.json();return!u.ok||!(l!=null&&l.ok)?{ok:!1,leaderboard:[],error:(l==null?void 0:l.error)||"Sıralama alınamadı."}:{ok:!0,leaderboard:l.leaderboard||[]}}catch{return{ok:!1,leaderboard:[],error:"Sunucuya bağlanılamadı."}}}async function rf(u){var l,s,d;try{const{gamePoints:y}=dh(u),p=await fetch("/api/leaderboard/sync",{method:"POST",headers:Qe(),body:JSON.stringify({avatar:u.avatar,xp:u.xp,lessonsCount:((l=u.completedLessons)==null?void 0:l.length)||0,challengesCount:((s=u.solvedChallenges)==null?void 0:s.length)||0,gamePoints:y,badgesCount:((d=u.badges)==null?void 0:d.length)||0,skillLevel:u.skillLevel??"baslangic",placementRank:u.placementRank})}),h=await p.json();return!p.ok||!(h!=null&&h.ok)?{ok:!1,sessionExpired:p.status===401}:{ok:!0,totalScore:h.totalScore,rank:h.rank,role:h.role,unlockAllMode:typeof h.unlockAllMode=="boolean"?h.unlockAllMode:void 0,leaderboard:h.leaderboard}}catch{return{ok:!1}}}async function ch(){try{const u=await fetch("/api/club/config"),l=await u.json();if(u.ok&&(l!=null&&l.ok))return{announcements:Array.isArray(l.announcements)?l.announcements:[],quests:Array.isArray(l.quests)?l.quests:[],motd:typeof l.motd=="string"?l.motd:"",siteName:typeof l.siteName=="string"?l.siteName:"KODARENA",siteSubtitle:typeof l.siteSubtitle=="string"?l.siteSubtitle:"Kodlama & Kulüp Platformu",allowRegistration:l.allowRegistration!==!1,allowGuest:l.allowGuest!==!1,maintenanceMode:!!l.maintenanceMode,maintenanceMessage:typeof l.maintenanceMessage=="string"?l.maintenanceMessage:"",xpMultiplier:Number(l.xpMultiplier)||1,disabledModules:Array.isArray(l.disabledModules)?l.disabledModules:[]}}catch{}return{announcements:[],quests:[],motd:"",siteName:"KODARENA",siteSubtitle:"Kodlama & Kulüp Platformu",allowRegistration:!0,allowGuest:!0,maintenanceMode:!1,maintenanceMessage:"",xpMultiplier:1,disabledModules:[]}}function Qe(){const u=Jr(),l={"Content-Type":"application/json"};return u!=null&&u.token&&(l.Authorization=`Bearer ${u.token}`),l}async function yz(){try{const u=await fetch("/api/admin/overview",{headers:Qe()}),l=await u.json();return!u.ok||!(l!=null&&l.ok)?{ok:!1,error:(l==null?void 0:l.error)||"Admin verisi alınamadı."}:{ok:!0,data:l}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function pz(u){try{const l=await fetch("/api/admin/users",{method:"POST",headers:Qe(),body:JSON.stringify(u)}),s=await l.json();return l.ok&&(s!=null&&s.ok)?{ok:!0}:{ok:!1,error:(s==null?void 0:s.error)||"Kullanıcı eklenemedi."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function kz(u,l){try{const s=await fetch(`/api/admin/users/${encodeURIComponent(u)}`,{method:"PATCH",headers:Qe(),body:JSON.stringify(l)}),d=await s.json();return s.ok&&(d!=null&&d.ok)?{ok:!0}:{ok:!1,error:(d==null?void 0:d.error)||"Güncellenemedi."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function fz(u){try{const l=await fetch(`/api/admin/users/${encodeURIComponent(u)}`,{method:"DELETE",headers:Qe()}),s=await l.json();return l.ok&&(s!=null&&s.ok)?{ok:!0}:{ok:!1,error:(s==null?void 0:s.error)||"Silinemedi."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function hz(){try{const u=await fetch("/api/admin/users/purge-non-admin",{method:"POST",headers:Qe()}),l=await u.json();return u.ok&&(l!=null&&l.ok)?{ok:!0,removedCount:Number(l.removedCount)||0}:{ok:!1,error:(l==null?void 0:l.error)||"Toplu silme işlemi başarısız."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function gz(){try{const u=await fetch("/api/admin/leaderboard/reset",{method:"POST",headers:Qe()}),l=await u.json();return u.ok&&(l!=null&&l.ok)?{ok:!0}:{ok:!1,error:(l==null?void 0:l.error)||"Sıfırlanamadı."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function bz(u){try{const l=await fetch("/api/admin/announcements",{method:"POST",headers:Qe(),body:JSON.stringify(u)}),s=await l.json();return l.ok&&(s!=null&&s.ok)?{ok:!0,announcements:s.announcements}:{ok:!1,error:(s==null?void 0:s.error)||"Duyuru eklenemedi."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function vz(u){try{const l=await fetch(`/api/admin/announcements/${encodeURIComponent(u)}`,{method:"DELETE",headers:Qe()}),s=await l.json();return l.ok&&(s!=null&&s.ok)?{ok:!0}:{ok:!1,error:(s==null?void 0:s.error)||"Duyuru silinemedi."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function xz(u){try{const l=await fetch("/api/admin/quests",{method:"POST",headers:Qe(),body:JSON.stringify(u)}),s=await l.json();return l.ok&&(s!=null&&s.ok)?{ok:!0,quests:s.quests}:{ok:!1,error:(s==null?void 0:s.error)||"Görev eklenemedi."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function zz(u){try{const l=await fetch(`/api/admin/quests/${encodeURIComponent(u)}`,{method:"DELETE",headers:Qe()}),s=await l.json();return l.ok&&(s!=null&&s.ok)?{ok:!0}:{ok:!1,error:(s==null?void 0:s.error)||"Görev silinemedi."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function Sz(u){try{const l=await fetch("/api/admin/motd",{method:"PATCH",headers:Qe(),body:JSON.stringify({motd:u})}),s=await l.json();return l.ok&&(s!=null&&s.ok)?{ok:!0}:{ok:!1,error:(s==null?void 0:s.error)||"Güncellenemedi."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function Az(u){try{const l=await fetch("/api/admin/site-settings",{method:"PATCH",headers:Qe(),body:JSON.stringify(u)}),s=await l.json();return l.ok&&(s!=null&&s.ok)?{ok:!0}:{ok:!1,error:(s==null?void 0:s.error)||"Site ayarları kaydedilemedi."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function _z(u,l){try{const s=await fetch("/api/admin/change-password",{method:"POST",headers:Qe(),body:JSON.stringify({currentPassword:u,newPassword:l})}),d=await s.json();if(!s.ok||!(d!=null&&d.ok))return{ok:!1,error:(d==null?void 0:d.error)||"Şifre değiştirilemedi."};const y=Jr();return y&&typeof d.token=="string"&&$d({...y,token:d.token}),{ok:!0}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function Cz(){try{const u=await fetch("/api/admin/export",{headers:Qe()}),l=await u.json();return u.ok&&(l!=null&&l.ok)?{ok:!0,backup:l}:{ok:!1,error:(l==null?void 0:l.error)||"Yedek alınamadı."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function wz(u){try{const l=await fetch("/api/admin/import",{method:"POST",headers:Qe(),body:JSON.stringify(u)}),s=await l.json();return l.ok&&(s!=null&&s.ok)?{ok:!0}:{ok:!1,error:(s==null?void 0:s.error)||"Yedek yüklenemedi."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function Tz(){try{const u=await fetch("/api/leaderboard/weekly"),l=await u.json();return!u.ok||!(l!=null&&l.ok)?{ok:!1,error:(l==null?void 0:l.error)||"Haftalık lig yüklenemedi."}:{ok:!0,data:l}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function jz(){try{const u=await fetch("/api/admin/weekly/close",{method:"POST",headers:Qe()}),l=await u.json();return u.ok&&(l!=null&&l.ok)?{ok:!0}:{ok:!1,error:(l==null?void 0:l.error)||"Lig kapatılamadı."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function ax(u){try{const l=Qt(),s=Qe(),d=l.apiKey.trim();d&&(s["x-user-api-key"]=d,s["x-user-ai-provider"]=l.provider,l.model.trim()&&(s["x-user-ai-model"]=l.model.trim()));const y=await fetch("/api/submissions/grade",{method:"POST",headers:s,body:JSON.stringify(u)}),p=await y.json();return!y.ok||!(p!=null&&p.ok)?{ok:!1,error:(p==null?void 0:p.error)||"Ödev gönderilemedi."}:{ok:!0,submission:p.submission,awardedPoints:Number(p.awardedPoints)||0}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function Nz(u){try{const l=u?`?username=${encodeURIComponent(u)}`:"",s=await fetch(`/api/submissions${l}`,{headers:Qe()}),d=await s.json();return s.ok&&(d!=null&&d.ok)&&Array.isArray(d.submissions)?d.submissions:[]}catch{return[]}}async function Bz(u,l){try{const s=await fetch(`/api/admin/submissions/${encodeURIComponent(u)}`,{method:"PATCH",headers:Qe(),body:JSON.stringify(l)}),d=await s.json();return s.ok&&(d!=null&&d.ok)?{ok:!0}:{ok:!1,error:(d==null?void 0:d.error)||"Güncellenemedi."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function Ez(u){try{return{ok:(await fetch(`/api/admin/submissions/${encodeURIComponent(u)}`,{method:"DELETE",headers:Qe()})).ok}}catch{return{ok:!1}}}async function Lz(){try{const u=await fetch("/api/club/chat"),l=await u.json();return u.ok&&(l!=null&&l.ok)&&Array.isArray(l.messages)?l.messages:[]}catch{return[]}}async function Oz(u){try{const l=await fetch("/api/club/chat",{method:"POST",headers:Qe(),body:JSON.stringify(u)}),s=await l.json();return!l.ok||!(s!=null&&s.ok)?{ok:!1,error:(s==null?void 0:s.error)||"Gönderilemedi."}:{ok:!0,message:s.message}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function Mz(u){try{const l=await fetch(`/api/club/chat/${encodeURIComponent(u)}/like`,{method:"POST"}),s=await l.json();return l.ok&&(s!=null&&s.ok)?{ok:!0,likes:Number(s.likes)||0}:{ok:!1}}catch{return{ok:!1}}}async function Kz(u){try{return{ok:(await fetch(`/api/admin/chat/${encodeURIComponent(u)}`,{method:"DELETE",headers:Qe()})).ok}}catch{return{ok:!1}}}async function nx(){try{const u=await fetch("/api/daily-puzzle",{headers:Qe()}),l=await u.json();return u.ok&&(l!=null&&l.ok)?l:null}catch{return null}}async function ix(u){try{const l=await fetch("/api/daily-puzzle/submit",{method:"POST",headers:Qe(),body:JSON.stringify(u)}),s=await l.json();return!l.ok||!(s!=null&&s.ok)?{ok:!1,error:(s==null?void 0:s.error)||"Gönderilemedi."}:s}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function Dz(){try{const u=await fetch("/api/club/members"),l=await u.json();return u.ok&&(l!=null&&l.ok)&&Array.isArray(l.members)?l.members:[]}catch{return[]}}function tx(u){var l;u({token:(l=Jr())==null?void 0:l.token})}async function Rz(u){try{const l=u?`?${new URLSearchParams({with:u}).toString()}`:"",s=await fetch(`/api/club/dm${l}`,{headers:Qe()}),d=await s.json();return!s.ok||!(d!=null&&d.ok)?{ok:!1,messages:[],error:s.status===401?"Oturumunun süresi dolmuş. Özel mesajlar için çıkış yapıp tekrar giriş yap.":(d==null?void 0:d.error)||"Mesajlar yüklenemedi."}:{ok:!0,messages:Array.isArray(d.messages)?d.messages:[]}}catch{return{ok:!1,messages:[],error:"Sunucuya bağlanılamadı."}}}async function Hz(u){try{const l=await fetch("/api/club/dm",{method:"POST",headers:Qe(),body:JSON.stringify(u)}),s=await l.json();return!l.ok||!(s!=null&&s.ok)?{ok:!1,error:(s==null?void 0:s.error)||"Mesaj gönderilemedi."}:{ok:!0,message:s.message}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}const Hs={baslangic:{id:"baslangic",label:"Başlangıç",emoji:"🟢",badgeClass:"bg-emerald-500/20 text-emerald-300 border-emerald-500/40",desc:"Sıfırdan başlayan çömezler için temel mantık"},orta:{id:"orta",label:"Orta Seviye",emoji:"🟡",badgeClass:"bg-amber-500/20 text-amber-300 border-amber-500/40",desc:"Listeler, fonksiyonlar ve nesne yönelimli projeler"},ileri:{id:"ileri",label:"İleri Seviye",emoji:"🔴",badgeClass:"bg-rose-500/20 text-rose-300 border-rose-500/40",desc:"Algoritmalar, kalıtım ve hızlı yarışma soruları"}},Zn={python:{id:"python",name:"Python",short:"PY",icon:"🐍",fileExt:"py",tagline:"En hızlı başlangıç & okunaklı söz dizimi",useCases:"Yapay Zeka, Veri Bilimi, Otomasyon, Web",difficulty:"Çömez Dostu",accentGradient:"from-sky-500 to-emerald-500",badgeClass:"bg-sky-500/20 text-sky-300 border-sky-500/40",helloExample:'print("Merhaba KodArena!")'},csharp:{id:"csharp",name:"C#",short:"C#",icon:"🟣",fileExt:"cs",tagline:"OOP, Windows Formlar & Unity oyun motoru",useCases:"WinForms, Unity Oyunları, .NET, E-Okul Projeleri",difficulty:"Orta · OOP Odaklı",accentGradient:"from-violet-500 to-fuchsia-500",badgeClass:"bg-violet-500/20 text-violet-300 border-violet-500/40",helloExample:'Console.WriteLine("Merhaba KodArena!");'},javascript:{id:"javascript",name:"JavaScript",short:"JS",icon:"⚡",fileExt:"js",tagline:"İnternetin ve tarayıcı oyunlarının dili",useCases:"Web Siteleri, React, Mobil, Node.js",difficulty:"Çömez Dostu",accentGradient:"from-amber-500 to-orange-500",badgeClass:"bg-amber-500/20 text-amber-300 border-amber-500/40",helloExample:'console.log("Merhaba KodArena!");'},cpp:{id:"cpp",name:"C++",short:"C++",icon:"🔵",fileExt:"cpp",tagline:"Işık hızında performans & TÜBİTAK Olimpiyatları",useCases:"Algoritma Olimpiyatları, Oyun Motorları, Robotik",difficulty:"İleri · Hız Odaklı",accentGradient:"from-blue-500 to-cyan-500",badgeClass:"bg-blue-500/20 text-blue-300 border-blue-500/40",helloExample:'cout << "Merhaba KodArena!" << endl;'},java:{id:"java",name:"Java",short:"Java",icon:"☕",fileExt:"java",tagline:"Güçlü OOP, Android & kurumsal uygulamalar",useCases:"Android Uygulama, OOP Projeleri, Backend",difficulty:"Orta · OOP",accentGradient:"from-orange-500 to-red-500",badgeClass:"bg-orange-500/20 text-orange-300 border-orange-500/40",helloExample:'System.out.println("Merhaba KodArena!");'},typescript:{id:"typescript",name:"TypeScript",short:"TS",icon:"🔷",fileExt:"ts",tagline:"Tip güvenli modern web & büyük projeler",useCases:"Next.js, React, Büyük Web Uygulamaları",difficulty:"Orta · Tip Güvenli",accentGradient:"from-cyan-500 to-blue-600",badgeClass:"bg-cyan-500/20 text-cyan-300 border-cyan-500/40",helloExample:'let mesaj: string = "Merhaba!"; console.log(mesaj);'}},mh=["python","csharp","javascript","cpp","java","typescript"];function Uz(u,l,s=""){return u?u[l]?u[l]:l==="java"&&u.csharp?u.csharp.replace(/Console\.WriteLine\s*\(/g,"System.out.println(").replace(/Console\.Write\s*\(/g,"System.out.print(").replace(/Console\.ReadLine\s*\(\s*\)/g,"input()").replace(/\bConvert\.ToInt32\s*\(/g,"Integer.parseInt(").replace(/\bint\.Parse\s*\(/g,"Integer.parseInt(").replace(/\bstring\b/g,"String").replace(/\bbool\b/g,"boolean").replace(/\.ToUpper\(/g,".toUpperCase(").replace(/\.ToLower\(/g,".toLowerCase(").replace(/\.Trim\(/g,".trim(").replace(/\.Add\(/g,".add(").replace(/\.Length\b/g,".length()").replace(/\.Count\b/g,".size()"):l==="typescript"&&u.javascript?u.javascript:u.python??u.csharp??u.javascript??u.cpp??s:s}function Gz(u,l,s,d,y){return s==="python"?u:s==="javascript"||s==="typescript"?l:s==="csharp"?d??l.replace(/console\.log\s*\(/g,"Console.WriteLine("):s==="java"?(d??l).replace(/Console\.WriteLine\s*\(/g,"System.out.println(").replace(/console\.log\s*\(/g,"System.out.println(").replace(/\bstring\b/g,"String").replace(/\bconst\s+|\blet\s+|\bvar\s+/g,"var "):y??l.replace(/console\.log\s*\(([^)]+)\);?/g,"cout << $1 << endl;")}function Yz(u,l){const s=(u+1)/Math.max(1,l);return s<=.38?"baslangic":s<=.72?"orta":"ileri"}var rx=bf();let lf=null;function lx(u,l,s){const d=document.documentElement,y=typeof document.startViewTransition!="function"||window.matchMedia("(prefers-reduced-motion: reduce)").matches||d.classList.contains("reduce-motion");if(!u||y){s();return}const p=u.getBoundingClientRect(),h=p.left+p.width/2,A=p.top+p.height/2,B=Math.hypot(Math.max(h,window.innerWidth-h),Math.max(A,window.innerHeight-A)),K=[`circle(0px at ${h}px ${A}px)`,`circle(${B}px at ${h}px ${A}px)`];d.classList.add("ka-gecis"),d.classList.toggle("ka-gecis--kapan",l);let N;const b=document.startViewTransition(()=>rx.flushSync(s));lf=b,b.ready.then(()=>{N=d.animate({clipPath:l?[...K].reverse():K},{duration:480,easing:"cubic-bezier(.45, .05, .15, 1)",fill:"both",pseudoElement:`::view-transition-${l?"old":"new"}(root)`})}).catch(()=>{}),b.finished.catch(()=>{}).finally(()=>{N==null||N.cancel(),lf===b&&d.classList.remove("ka-gecis","ka-gecis--kapan")})}const Os=16,Od=100,sx=u=>u<Os/2;function ox({acik:u,onToggle:l}){const s=x.useRef(null),d=x.useRef(null),y=x.useRef(null),p=x.useRef(!1),[h,A]=x.useState(null),B=h??(u?0:Os),K=h===null?u:h<1,N=()=>lx(d.current,u,l),b=T=>{const Y=y.current;return Math.min(Os,Math.max(0,(u?0:Os)+(T.clientX-Y.x)*Y.oran))};return o.jsx("button",{type:"button",role:"switch","aria-checked":u,"aria-label":"Açık tema",title:u?"Pili sök: koyu tema":"Pili tak: açık tema",className:`ka-pil${K?" is-bagli":""}${h===null?"":" is-tutulan"}`,onPointerDown:T=>{var ve,ye,M;if(p.current=!1,T.button!==0)return;const Y=((ve=s.current)==null?void 0:ve.getBoundingClientRect().width)||Od;y.current={x:T.clientX,oran:Od/Y,suruklendi:!1},(M=(ye=T.currentTarget).setPointerCapture)==null||M.call(ye,T.pointerId)},onPointerMove:T=>{const Y=y.current;Y&&(Math.abs(T.clientX-Y.x)>4&&(Y.suruklendi=!0),Y.suruklendi&&A(b(T)))},onPointerUp:T=>{const Y=y.current;Y!=null&&Y.suruklendi&&(p.current=!0,sx(b(T))!==u&&N()),y.current=null,A(null)},onPointerCancel:()=>{y.current=null,A(null)},onClick:T=>{if(p.current&&T.detail!==0){p.current=!1;return}N()},children:o.jsxs("svg",{ref:s,viewBox:`0 0 ${Od} 40`,"aria-hidden":"true",focusable:"false",children:[o.jsx("path",{className:"ka-pil__tel",d:"M26 14h20M26 26h20"}),o.jsxs("g",{ref:d,children:[o.jsx("path",{className:"ka-pil__isin",d:"M5 11 1.5 8M15 5V1M25 11l3.5-3"}),o.jsx("path",{className:"ka-pil__led",d:"M7 28V18a8 8 0 0 1 16 0v10z"}),o.jsx("path",{className:"ka-pil__taban",d:"M5 28h20v4H5z"}),o.jsx("path",{className:"ka-pil__tel",d:"M23 14h4M25 30h1v-4"})]}),o.jsxs("g",{className:"ka-pil__pil",style:{transform:`translateX(${B}px)`},children:[o.jsx("path",{className:"ka-pil__uc",d:"M46 11h6v6h-6zM46 23h6v6h-6z"}),o.jsx("rect",{className:"ka-pil__govde",x:"51",y:"6",width:"31",height:"28",rx:"4"}),o.jsx("path",{className:"ka-pil__bant",d:"M73 6h5a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4h-5z"}),o.jsx("path",{className:"ka-pil__isaret",d:"M57 14h7M60.5 10.5v7M57 26h7"})]})]})})}const Md="relative inline-flex items-center gap-1 min-h-[44px] text-[15px] whitespace-nowrap border-b-2 transition-colors cursor-pointer",Kd="text-white font-semibold border-mercan",Dd="text-slate-200 hover:text-white border-transparent",sf=mh,ux=[{id:"auto",label:"Otomatik"},{id:"casual",label:"Kot Ceket",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v3/mascot/casual.png"},{id:"present",label:"Takım Elbise",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v3/mascot/present.png"},{id:"teacher",label:"Kulüp Hocası",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v3/mascot/teacher.png"},{id:"cool",label:"Motorcu",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v3/mascot/cool.png"},{id:"artist",label:"Bere & Atkı",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v3/mascot/artist.png"},{id:"kis",label:"Kış",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v3/mascot/kis.png"},{id:"ilkbahar",label:"İlkbahar",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v3/mascot/ilkbahar.png"},{id:"yaz",label:"Yaz",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v3/mascot/yaz.png"},{id:"sonbahar",label:"Sonbahar",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v3/mascot/sonbahar.png"}],dx=({route:u,onNavigate:l,profile:s,onUpdateProfile:d,onOpenAiSettings:y,onOpenInvite:p,authUsername:h,authRole:A="member",clubConfig:B,unreadChatCount:K=0,unreadDmCount:N=0,uiTheme:b="dark",onToggleTheme:T,onOpenLogin:Y,onLogout:ve})=>{const[ye,M]=x.useState(!1),[q,U]=x.useState(!1),[L,he]=x.useState(!1),[Se,pe]=x.useState(!1),[P,le]=x.useState(s.name),[I,Oe]=x.useState(()=>wi());x.useEffect(()=>{const C=()=>Oe(wi());return window.addEventListener("kodarena:ai-settings-changed",C),()=>window.removeEventListener("kodarena:ai-settings-changed",C)},[]),x.useEffect(()=>{if(!ye&&!Se&&!L&&!q)return;const C=G=>{G.key==="Escape"&&(G.preventDefault(),G.stopPropagation(),G.stopImmediatePropagation(),ye?M(!1):Se?pe(!1):(he(!1),U(!1)))};return window.addEventListener("keydown",C,!0),()=>window.removeEventListener("keydown",C,!0)},[ye,Se,L,q]);const Ye=ah(s.xp),Be=Zn[s.preferredLanguage]??Zn.python,J=s.skillLevel??"baslangic",re=A==="superadmin"||A==="admin",Te=new Set((B==null?void 0:B.disabledModules)||[]),V=re||!Te.has("dm"),ne=[{id:"home",label:"Ana Sayfa",icon:o.jsx(P1,{className:"w-3.5 h-3.5"})},{id:"academy",label:"Akademi",icon:o.jsx(Df,{className:"w-3.5 h-3.5"})},{id:"practice",label:"Pratik",icon:o.jsx(Qf,{className:"w-3.5 h-3.5"})},{id:"games",label:"Oyunlar",icon:o.jsx(qf,{className:"w-3.5 h-3.5"}),matchPrefix:"game"},{id:"dm",label:"Mesajlar",icon:o.jsx(Jd,{className:"w-3.5 h-3.5"})}].filter(C=>re||!Te.has(C.id)),F=[{id:"community",label:"Duyurular",desc:"Kulüp Duyuruları & Kod Panosu",icon:o.jsx(Ds,{className:"w-4 h-4"})},{id:"leaderboard",label:"Sıralama",desc:"Liderlik Tablosu & 1v1 Düello",icon:o.jsx(Zf,{className:"w-4 h-4"})}].filter(C=>re||!Te.has(C.id)),xe=[{id:"winforms",label:"C# Formlar",desc:"Görsel WinForms & OOP",icon:o.jsx(Mf,{className:"w-4 h-4"})},{id:"arduino",label:"Arduino Lab",desc:"Donanım & Sensör Simülatörü",icon:o.jsx(Gf,{className:"w-4 h-4"})},{id:"sandbox",label:"Çalışma Odası",desc:"Konsol & Gerçek Derleyici",icon:o.jsx(Wf,{className:"w-4 h-4"})},{id:"github",label:"GitHub İncele",desc:"Repo Bağla & Derinlemesine Analiz",icon:o.jsx(Pf,{className:"w-4 h-4"})},{id:"advisor",label:"Ödev Önerici",desc:"Önce Mantık Sonra Adım Adım Görev",icon:o.jsx(Uf,{className:"w-4 h-4"})},{id:"multiplayer",label:"Arena",desc:"Çok Oyunculu Yarışma",icon:o.jsx(mc,{className:"w-4 h-4"})}].filter(C=>re||!Te.has(C.id)),oe=C=>!!(u===C.id||C.matchPrefix&&u.startsWith(C.matchPrefix)),se=F.some(C=>C.id===u)||xe.some(C=>C.id===u),Ae=C=>{Q.click(),he(!1),U(!1),pe(!1),l(C)},Ue=()=>{const C=!s.soundEnabled;Q.setEnabled(C),C&&Q.click(),d(G=>({...G,soundEnabled:C}))},g=C=>{Q.click(),d(G=>({...G,preferredLanguage:C})),U(!1)},D=()=>{const C=P.trim().slice(0,20)||"Çömez Coder";d(G=>({...G,name:C})),Q.correct(),M(!1)},Z=h||s.name;return o.jsxs(o.Fragment,{children:[o.jsxs("header",{className:"koyu-alan sticky top-0 z-40 bg-gece",style:{paddingTop:"env(safe-area-inset-top, 0px)"},children:[o.jsxs("div",{className:"max-w-[1240px] mx-auto h-16 sm:h-[76px] flex items-center justify-between gap-1.5 sm:gap-4",style:{paddingLeft:"max(0.75rem, env(safe-area-inset-left, 0px))",paddingRight:"max(0.75rem, env(safe-area-inset-right, 0px))"},children:[o.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[o.jsx("button",{type:"button",onClick:()=>{Q.click(),pe(C=>!C)},"aria-expanded":Se,"aria-controls":"mobile-nav-drawer",className:"xl:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-slate-200 hover:text-white hover:bg-yuzey cursor-pointer transition-colors shrink-0","aria-label":Se?"Menüyü kapat":"Menüyü aç",children:Se?o.jsx(On,{className:"w-5 h-5","aria-hidden":"true"}):o.jsx(lv,{className:"w-5 h-5","aria-hidden":"true"})}),o.jsxs("button",{type:"button",onClick:()=>Ae("home"),className:"flex items-center gap-2 min-h-[44px] cursor-pointer min-w-0",children:[o.jsx("div",{className:"w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-indigo-600 text-white hidden min-[360px]:flex items-center justify-center font-mono font-bold text-xs shrink-0",children:"</>"}),o.jsx("div",{className:"text-left leading-tight min-w-0",children:o.jsx("div",{className:"font-display font-bold text-base sm:text-xl text-white truncate",children:(B==null?void 0:B.siteName)||"KODARENA"})})]})]}),o.jsxs("nav",{"aria-label":"Ana menü",className:"hidden xl:flex items-center gap-6 shrink-0 ml-auto mr-2",children:[ne.map(C=>{const G=oe(C),ie=C.id==="dm"?N:0;return o.jsxs("button",{type:"button","aria-current":G?"page":void 0,onClick:()=>Ae(C.id),className:`${Md} ${G?Kd:Dd}`,children:[o.jsx("span",{children:C.label}),ie>0&&o.jsx("span",{className:"ml-0.5 min-w-[17px] h-[17px] px-1 rounded-full text-[10px] font-semibold inline-flex items-center justify-center leading-none bg-rose-600 text-white",children:ie>99?"99+":ie})]},C.id)}),o.jsxs("div",{className:"relative",children:[o.jsxs("button",{type:"button","aria-expanded":L,onClick:()=>{Q.click(),U(!1),he(C=>!C)},className:`${Md} ${se?Kd:Dd}`,children:[o.jsx("span",{children:"Keşfet"}),K>0&&!se&&o.jsx("span",{className:"min-w-[16px] h-4 px-1 rounded-full bg-rose-600 text-white text-[10px] font-semibold inline-flex items-center justify-center leading-none",children:K>99?"99+":K}),o.jsx(Zk,{className:"w-3.5 h-3.5"})]}),L&&o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"fixed inset-0 z-40",onClick:()=>he(!1)}),o.jsxs("div",{className:"absolute left-0 mt-2 w-80 rounded-2xl border border-slate-800 bg-yuzey p-2 shadow-xl z-50 animate-pop space-y-1",children:[F.map(C=>{const G=u===C.id,ie=C.id==="community"?K:0;return o.jsxs("button",{type:"button",onClick:()=>Ae(C.id),className:`w-full text-left flex items-start justify-between gap-2.5 px-3 py-2 rounded-lg transition-colors cursor-pointer ${G?"bg-indigo-600 text-white":"text-slate-200 hover:bg-kuyu"}`,children:[o.jsxs("div",{className:"flex items-start gap-2.5 min-w-0",children:[o.jsx("span",{className:"mt-0.5 shrink-0",children:C.icon}),o.jsxs("div",{className:"min-w-0",children:[o.jsx("div",{className:"text-sm font-semibold",children:C.label}),o.jsx("div",{className:`text-[11px] ${G?"text-indigo-100":"text-slate-400"}`,children:C.desc})]})]}),ie>0&&o.jsx("span",{className:`min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-semibold inline-flex items-center justify-center shrink-0 ${G?"bg-white text-indigo-700":"bg-rose-600 text-white"}`,children:ie>99?"99+":ie})]},C.id)}),o.jsx("div",{className:"border-t border-slate-800 my-1"}),xe.map(C=>{const G=u===C.id;return o.jsxs("button",{type:"button",onClick:()=>Ae(C.id),className:`w-full text-left flex items-start gap-2.5 px-3 py-2 rounded-lg transition-colors cursor-pointer ${G?"bg-indigo-600 text-white":"text-slate-200 hover:bg-kuyu"}`,children:[o.jsx("span",{className:"mt-0.5 shrink-0",children:C.icon}),o.jsxs("div",{className:"min-w-0",children:[o.jsx("div",{className:"text-sm font-semibold",children:C.label}),o.jsx("div",{className:`text-[11px] ${G?"text-indigo-100":"text-slate-400"}`,children:C.desc})]})]},C.id)})]})]})]}),re&&o.jsx("button",{type:"button",onClick:()=>Ae("admin"),className:`${Md} ${u==="admin"?Kd:Dd}`,children:o.jsx("span",{children:"Admin"})})]}),o.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[V&&o.jsxs("button",{type:"button",onClick:()=>Ae("dm"),className:`xl:hidden relative inline-flex items-center justify-center gap-1 min-w-[44px] min-h-[44px] px-2 rounded-lg text-sm transition-colors cursor-pointer ${N>0?"":"max-[399px]:hidden"} ${u==="dm"?"text-white bg-yuzey":"text-slate-200 hover:text-white hover:bg-yuzey"}`,title:"Özel Mesajlar","aria-label":"Mesajlar",children:[o.jsx(Jd,{className:"w-4 h-4","aria-hidden":"true"}),o.jsx("span",{className:"hidden md:inline",children:"Mesajlar"}),N>0&&o.jsx("span",{className:"min-w-[16px] h-4 px-1 rounded-full bg-rose-600 text-white text-[10px] font-semibold inline-flex items-center justify-center leading-none",children:N>99?"99+":N})]}),o.jsxs("button",{type:"button",onClick:()=>{Q.click(),y()},className:"hidden sm:inline-flex relative items-center gap-1.5 min-h-[44px] px-2 rounded-lg hover:bg-yuzey text-sm text-slate-200 hover:text-white transition-colors cursor-pointer",title:"API Anahtarı & Model Seç","aria-label":"AI ayarları",children:[o.jsx($i,{className:"w-3.5 h-3.5","aria-hidden":"true"}),o.jsx("span",{children:"AI"}),o.jsx("span",{className:`w-1.5 h-1.5 rounded-full ${I?"bg-emerald-400":"bg-amber-400"}`})]}),o.jsxs("div",{className:"relative hidden sm:block",children:[o.jsxs("button",{type:"button","aria-expanded":q,onClick:()=>{Q.click(),he(!1),U(C=>!C)},className:"inline-flex items-center gap-1 min-h-[44px] px-2 rounded-lg hover:bg-yuzey text-sm text-slate-200 hover:text-white transition-colors cursor-pointer",title:"Programlama Dili Seç","aria-label":`Programlama dili: ${Be.name}`,children:[o.jsx("span",{children:Be.icon}),o.jsx("span",{children:Be.short}),o.jsx(Zk,{className:"w-3 h-3 opacity-75","aria-hidden":"true"})]}),q&&o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"fixed inset-0 z-40",onClick:()=>U(!1)}),o.jsxs("div",{className:"absolute right-0 mt-2 w-60 rounded-xl border border-slate-800 bg-yuzey p-2 shadow-xl z-50 animate-pop space-y-1",children:[o.jsx("div",{className:"px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400",children:"Programlama Dili Seç"}),sf.map(C=>{const G=Zn[C],ie=s.preferredLanguage===C;return o.jsxs("button",{type:"button",onClick:()=>g(C),className:`w-full text-left flex items-center gap-2.5 px-2.5 py-2 rounded-lg border transition-colors cursor-pointer ${ie?"bg-indigo-600 text-white border-indigo-600":"border-transparent hover:bg-kuyu text-slate-300"}`,children:[o.jsx("span",{className:"text-base leading-none",children:G.icon}),o.jsxs("div",{className:"min-w-0 flex-1",children:[o.jsx("div",{className:"text-xs font-medium",children:G.name}),o.jsx("div",{className:`text-[11px] truncate ${ie?"text-indigo-100":"text-slate-400"}`,children:G.tagline})]})]},C)})]})]})]}),T&&o.jsx(ox,{acik:b==="light",onToggle:()=>{Q.click(),T()}}),o.jsx("button",{type:"button",onClick:()=>Ae("settings"),className:`hidden sm:inline-flex min-w-[44px] min-h-[44px] items-center justify-center rounded-lg transition-colors cursor-pointer ${u==="settings"?"bg-yuzey text-white":"text-slate-200 hover:text-white hover:bg-yuzey"}`,title:"Ayarlar","aria-label":"Ayarlar",children:o.jsx($k,{className:"w-4 h-4","aria-hidden":"true"})}),o.jsxs("button",{type:"button",onClick:()=>{Q.click(),le(s.name),M(!0)},className:"flex items-center justify-center gap-2 min-w-[44px] min-h-[44px] sm:min-h-[48px] px-2 md:px-4 rounded-xl bg-white hover:bg-[#dcecee] text-[#0c4a57] transition-colors cursor-pointer max-w-[170px]",title:`${Z} · Profil & Ayarlar`,"aria-label":`${Z} profili`,children:[o.jsx("span",{className:"text-base leading-none shrink-0",children:s.avatar}),o.jsx("span",{className:"hidden md:inline text-sm font-semibold truncate",children:Z})]})]})]}),Se&&o.jsxs("nav",{id:"mobile-nav-drawer","aria-label":"Mobil menü",className:"xl:hidden border-t border-slate-800 bg-gece px-4 py-4 space-y-3 animate-pop max-h-[82dvh] overflow-y-auto",children:[o.jsxs("div",{className:"flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg bg-kuyu border border-slate-800",children:[o.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[o.jsx("span",{className:"text-xl shrink-0",children:s.avatar}),o.jsx("span",{className:"text-xs font-semibold text-white truncate",children:Z}),A==="superadmin"&&o.jsx("span",{className:"px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-amber-300 text-[10px] font-medium shrink-0",children:"Baş Admin"}),A==="admin"&&o.jsx("span",{className:"px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-sky-300 text-[10px] font-medium shrink-0",children:"Admin"})]}),o.jsxs("span",{className:"text-[11px] text-slate-300 font-medium shrink-0",children:[s.xp," XP"]})]}),o.jsx("div",{className:"sm:hidden",children:o.jsxs("button",{type:"button",onClick:()=>{pe(!1),Q.click(),y()},className:"w-full flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-lg text-xs font-medium border border-slate-700 bg-kuyu text-slate-200 cursor-pointer",children:[o.jsx($i,{className:"w-3.5 h-3.5","aria-hidden":"true"}),o.jsx("span",{children:"AI Ayarları"}),o.jsx("span",{className:`w-1.5 h-1.5 rounded-full ${I?"bg-emerald-400":"bg-amber-400"}`})]})}),o.jsx("div",{className:"sm:hidden flex flex-wrap gap-1.5",children:sf.map(C=>{const G=Zn[C],ie=s.preferredLanguage===C;return o.jsxs("button",{type:"button",onClick:()=>g(C),className:`inline-flex items-center gap-1 min-h-[44px] px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${ie?"bg-indigo-600 text-white border-indigo-600":"bg-kuyu border-slate-800 text-slate-300"}`,children:[o.jsx("span",{children:G.icon}),o.jsx("span",{children:G.short})]},C)})}),re&&o.jsxs("button",{type:"button",onClick:()=>Ae("admin"),className:"w-full min-h-[44px] flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 cursor-pointer transition-colors",children:[o.jsx(jd,{className:"w-4 h-4","aria-hidden":"true"}),o.jsx("span",{children:"Baş Admin Paneli"})]}),o.jsx("div",{className:"grid grid-cols-2 gap-2",children:[...ne,...F,...xe].map(C=>{const G=u===C.id,ie=C.id==="dm"?N:C.id==="community"?K:0;return o.jsxs("button",{type:"button",onClick:()=>Ae(C.id),className:`flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer min-w-0 ${G?"bg-indigo-600 text-white border-indigo-600":"bg-kuyu border-slate-800 text-slate-200 hover:border-slate-700"}`,children:[o.jsxs("span",{className:"flex items-center gap-2 min-w-0",children:[C.icon,o.jsx("span",{className:"truncate",children:C.label})]}),ie>0&&o.jsx("span",{className:`min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-semibold inline-flex items-center justify-center shrink-0 ${G?"bg-white text-indigo-700":"bg-rose-600 text-white"}`,children:ie>99?"99+":ie})]},C.id)})}),o.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[o.jsxs("button",{type:"button",onClick:()=>{pe(!1),p()},className:"flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-medium border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer transition-colors",children:[o.jsx(Rs,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Arkadaş Davet Et"})]}),o.jsxs("a",{href:"/downloads/KODARENA.apk",download:"KODARENA.apk",className:"flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-medium border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors",children:[o.jsx(dc,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"APK İndir"})]})]}),o.jsxs("button",{type:"button",onClick:()=>Ae("settings"),className:`w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${u==="settings"?"bg-indigo-600 text-white border-indigo-600":"bg-kuyu border-slate-800 text-slate-200 hover:border-slate-700"}`,children:[o.jsx($k,{className:"w-4 h-4"}),o.jsx("span",{children:"Tüm Ayarlar"})]}),o.jsxs("div",{className:"flex items-center justify-between gap-2 pt-2 border-t border-slate-800",children:[o.jsx("div",{className:"flex items-center gap-1.5",children:["baslangic","orta","ileri"].map(C=>o.jsx("button",{type:"button",onClick:()=>{Q.click(),d(G=>({...G,skillLevel:C}))},className:`px-2.5 py-1.5 rounded-lg text-[11px] font-medium border cursor-pointer transition-colors ${J===C?"bg-indigo-600 text-white border-indigo-600":"bg-kuyu border-slate-800 text-slate-300"}`,children:Hs[C].emoji},C))}),o.jsxs("button",{type:"button",onClick:Ue,className:"inline-flex items-center gap-1.5 min-h-[44px] px-3 py-1.5 rounded-lg bg-kuyu border border-slate-800 text-xs text-slate-200 cursor-pointer",children:[s.soundEnabled?o.jsx(ef,{className:"w-3.5 h-3.5","aria-hidden":"true"}):o.jsx(af,{className:"w-3.5 h-3.5","aria-hidden":"true"}),o.jsx("span",{children:s.soundEnabled?"Ses Açık":"Sessiz"})]})]})]})]}),ye&&o.jsx("div",{role:"dialog","aria-modal":"true",className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-pop",children:o.jsxs("div",{className:"w-full max-w-xl rounded-xl border border-slate-800 bg-yuzey p-6 shadow-xl space-y-5 max-h-[90vh] overflow-y-auto",children:[o.jsxs("div",{className:"flex items-center justify-between gap-2",children:[o.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[o.jsx("span",{className:"text-3xl shrink-0",children:s.avatar}),o.jsxs("div",{className:"min-w-0",children:[o.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[o.jsx("h2",{className:"text-lg font-semibold text-white truncate",children:h?`@${h}`:"Kodcu Profili"}),A==="superadmin"&&o.jsxs("span",{className:"inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-amber-300 text-[10px] font-medium",children:[o.jsx(jd,{className:"w-3 h-3"})," Baş Admin"]}),A==="admin"&&o.jsxs("span",{className:"inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-sky-300 text-[10px] font-medium",children:[o.jsx(zv,{className:"w-3 h-3"})," Admin"]})]}),o.jsxs("p",{className:"text-xs text-slate-400 truncate",children:[Ye.badge," ",Ye.title," · ",s.xp," XP · ",Be.icon," ",Be.name]})]})]}),o.jsx("button",{type:"button",onClick:()=>M(!1),"aria-label":"Profil penceresini kapat",className:"min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-slate-800 text-slate-400 cursor-pointer shrink-0",children:o.jsx(On,{className:"w-5 h-5","aria-hidden":"true"})})]}),re&&o.jsxs("button",{type:"button",onClick:()=>{M(!1),l("admin")},className:"w-full py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 text-xs font-medium flex items-center justify-center gap-2 cursor-pointer transition-colors",children:[o.jsx(jd,{className:"w-4 h-4"}),o.jsx("span",{children:"Baş Admin Yönetim Panelini Aç"})]}),o.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[o.jsxs("button",{type:"button",onClick:()=>{M(!1),p()},className:"flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer transition-colors",children:[o.jsx(Rs,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Arkadaş Davet Et"})]}),o.jsxs("button",{type:"button",onClick:Ue,className:"flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer transition-colors",children:[s.soundEnabled?o.jsx(ef,{className:"w-3.5 h-3.5"}):o.jsx(af,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:s.soundEnabled?"Ses Açık":"Ses Kapalı"})]})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsx("label",{className:"text-xs font-medium uppercase tracking-wider text-slate-400",children:"Görünen İsim"}),o.jsx("input",{type:"text",value:P,onChange:C=>le(C.target.value),maxLength:20,className:"w-full rounded-lg border border-slate-800 bg-kuyu px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsx("label",{className:"text-xs font-medium uppercase tracking-wider text-slate-400",children:"Avatar Seç"}),o.jsx("div",{className:"grid grid-cols-6 gap-2",children:eh.map(C=>o.jsx("button",{type:"button",onClick:()=>{Q.click(),d(G=>({...G,avatar:C}))},className:`h-11 rounded-lg text-xl flex items-center justify-center border transition-colors cursor-pointer ${s.avatar===C?"bg-indigo-600 text-white border-indigo-600":"bg-kuyu border-slate-800 hover:border-slate-600"}`,children:C},C))})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsxs("label",{className:"text-xs font-medium uppercase tracking-wider text-slate-400 flex items-center gap-1.5",children:[o.jsx(Xf,{className:"w-3.5 h-3.5"})," Kod Hoca Maskot Kombini"]}),o.jsx("div",{className:"grid grid-cols-3 sm:grid-cols-5 gap-2",children:ux.map(C=>{const G=s.mascotOutfit===C.id;return o.jsxs("button",{type:"button",onClick:()=>{Q.click(),d(ie=>({...ie,mascotOutfit:C.id}))},className:`flex flex-col items-center p-2 rounded-lg border transition-colors cursor-pointer ${G?"bg-indigo-600/15 border-indigo-500 text-white":"bg-kuyu border-slate-800 text-slate-400 hover:border-slate-600"}`,children:[C.src?o.jsx("img",{src:C.src,alt:C.label,className:"h-12 object-contain"}):o.jsx("div",{className:"h-12 flex items-center justify-center text-lg",children:"✨"}),o.jsx("span",{className:"text-[10px] font-medium mt-1 truncate max-w-full",children:C.label})]},C.id)})})]}),(s.unlockAllMode||re)&&o.jsxs("div",{className:"flex items-center justify-between gap-3 p-3.5 rounded-lg bg-kuyu border border-slate-800",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"text-sm font-medium text-white flex items-center gap-1.5",children:[o.jsx(W1,{className:"w-4 h-4 text-indigo-400"}),"Kulüp Kaptanı Yetkisi Aktif"]}),o.jsx("p",{className:"text-xs text-slate-400",children:"Tüm akademi dersleri ve oyun bölümleri senin için açık."})]}),re&&o.jsx("button",{type:"button",onClick:()=>{Q.click(),d(C=>({...C,unlockAllMode:!C.unlockAllMode,hearts:C.maxHearts}))},className:`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer shrink-0 ${s.unlockAllMode?"bg-indigo-600 text-white":"bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700"}`,children:s.unlockAllMode?"AÇIK":"KAPALI"})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsxs("span",{className:"text-xs font-medium uppercase tracking-wider text-slate-400 flex items-center gap-1.5",children:[o.jsx(g1,{className:"w-3.5 h-3.5"})," Kulüp Rozetleri (",s.badges.length,"/",Object.keys(Zd).length,")"]}),o.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2",children:Object.entries(Zd).map(([C,G])=>{const ie=s.badges.includes(C);return o.jsxs("div",{className:`flex items-center gap-2.5 p-2.5 rounded-lg border ${ie?"bg-kuyu border-slate-700 text-slate-100":"bg-kuyu/40 border-slate-900 text-slate-500 opacity-60"}`,children:[o.jsx("span",{className:"text-xl",children:ie?G.icon:"🔒"}),o.jsxs("div",{className:"min-w-0",children:[o.jsx("div",{className:"text-xs font-semibold truncate",children:G.title}),o.jsx("div",{className:"text-[10px] truncate",children:G.desc})]})]},C)})})]}),o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800",children:[h?o.jsxs("button",{type:"button",onClick:()=>{M(!1),ve()},className:"inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-rose-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 cursor-pointer transition-colors",children:[o.jsx($1,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Çıkış Yap"})]}):o.jsxs("button",{type:"button",onClick:()=>{M(!1),Y()},className:"inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 cursor-pointer transition-colors",children:[o.jsx(If,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Hesap Oluştur / Giriş Yap"})]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("button",{type:"button",onClick:()=>M(!1),className:"px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 cursor-pointer transition-colors",children:"Vazgeç"}),o.jsx("button",{type:"button",onClick:D,className:"px-5 py-2 rounded-lg text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 cursor-pointer transition-colors",children:"Kaydet"})]})]})]})})]})},cx=[{id:"unit-1",order:1,level:"baslangic",title:"Bölüm 1: İlk Kıvılcım",subtitle:"Kodlamayla tanış, ekrana yazdır, kutulara veri koy ve hesap yap!",themeColor:"from-emerald-500 via-teal-500 to-cyan-500",accentHex:"#10b981",badgeId:"unit_1",lessons:[{id:"u1-l1",unitId:"unit-1",title:"print() ile Konuş!",subtitle:"Bilgisayara ilk sözünü söylet",icon:"🗣️",xpReward:40,durationMin:5,conceptSummary:`Programlamanın ilk adımı bilgisayarla konuşmaktır! Ekrana (konsola) yazı veya sayı yazdırmak için Python'da print(), C#'ta Console.WriteLine(), JavaScript'te console.log(), C++'ta cout kullanırız. Yazıların etrafına mutlaka tırnak ("...") koymalısın ki bilgisayar onu komut değil, düz metin olarak anlasın.`,cheatCode:`print("Merhaba KodArena!")
print("Satır 2 buraya gelir")
print("Skor:", 100)`,cheatCodeByLang:{python:`print("Merhaba KodArena!")
print("Satır 2 buraya gelir")
print("Skor:", 100)`,csharp:`Console.WriteLine("Merhaba KodArena!");
Console.WriteLine("Satır 2 buraya gelir");
Console.WriteLine("Skor: " + 100);`,javascript:`console.log("Merhaba KodArena!");
console.log("Satır 2 buraya gelir");
console.log("Skor:", 100);`,cpp:`cout << "Merhaba KodArena!" << endl;
cout << "Satır 2 buraya gelir" << endl;
cout << "Skor: " << 100 << endl;`},lectureSlides:[{title:"Bilgisayar Aslında Çok İtaatkâr Bir Aşçıdır!",emoji:"👨‍🍳",story:"Birçok kişi bilgisayarların çok zeki olduğunu sanır. Aslında bilgisayarlar sıfır yaratıcılığa sahip ama saniyede milyarlarca komutu kusursuz yapan dev makinelerdir. Onlara ne söyleyeceğini adım adım yazarsın; ilk komutumuz da ekrana yazı yazdırmaktır!",analogy:'Konsola çıktı vermek, bir restoranda şefin garsona "Masaya sıcak çorba götür!" diye seslenmesi gibidir. print() komutu şefin megafonudur; tırnak içindeki her şeyi aynen ekrana taşır.',hocaQuote:'Unutma çömez: Bilgisayar "ne demek istediğini" değil, harfi harfine "ne yazdığını" yapar! Tırnağı unutursan sana boş boş bakar. 😄',codeByLang:{python:`print("Merhaba KodArena!")
print("İlk kodum çalışıyor!")`,csharp:`Console.WriteLine("Merhaba KodArena!");
Console.WriteLine("İlk kodum çalışıyor!");`,javascript:`console.log("Merhaba KodArena!");
console.log("İlk kodum çalışıyor!");`,cpp:`cout << "Merhaba KodArena!" << endl;
cout << "İlk kodum çalışıyor!" << endl;`},memoryTrace:[{stepLabel:"Adım 1: Program Başladı",codeLine:'print("Merhaba KodArena!")',vars:{durum:"1. satır okunuyor"},output:"",note:"Yorumlayıcı kodu en üstten başlar ve 1. satırdaki print() çağrısını görür."},{stepLabel:"Adım 2: İlk Satır Basıldı",codeLine:'print("Merhaba KodArena!")',vars:{cikti_satiri:"1"},output:"Merhaba KodArena!",note:"Tırnak işaretleri ekrana basılmaz! Sadece içindeki metin konsola yazılır ve imleç alt satıra iner."},{stepLabel:"Adım 3: İkinci Satır Basıldı",codeLine:'print("İlk kodum çalışıyor!")',vars:{cikti_satiri:"2"},output:`Merhaba KodArena!
İlk kodum çalışıyor!`,note:'Her print() varsayılan olarak sonuna görünmez bir "yeni satır" (\\n) ekler!'}]},{title:"Tırnak İşaretlerinin Sırrı & İlk Çömez Tuzağı",emoji:"💬",story:`Programlama dillerinde tırnak ("..." veya '...') metin sınırlarını belirler. Tırnak koymazsan bilgisayar yazdığın kelimeyi önceden tanımlanmış bir komut ya da değişken sanır ve bulamayınca hata fırlatır!`,analogy:'Tırnak işaretleri bir kargo paketinin bandı gibidir. Paketlemezsen kargocu "Merhaba" kelimesini adres mi, ürün mü anlayamaz.',hocaQuote:'Yazılım dünyasının geleneksel ilk ritüeli "Hello World!" yazdırmaktır. Bu geleneği bozanların klavyesi ters yazar derler, şaka şaka ama yine de dene! 🚀',rookieMistake:{bad:"print(Merhaba Dünya)",good:'print("Merhaba Dünya")',why:'Tırnak olmayınca bilgisayar "Merhaba" ve "Dünya"yı birer değişken sanır ve SyntaxError/NameError verir. Metinler her zaman tırnak içinde yazılır!'},codeByLang:{python:`# Virgülle birden fazla değer yazdırabilirsin:
print("Kulüp:", "KodArena", "Yıl:", 2025)`,csharp:`// C#'ta metinleri + veya $"..." ile birleştiririz:
Console.WriteLine("Kulüp: KodArena Yıl: " + 2025);`,javascript:`// JS'te console.log virgülleri boşlukla ayırır:
console.log("Kulüp:", "KodArena", "Yıl:", 2025);`,cpp:`// C++'ta << operatörüyle parçaları akışa zincirleriz:
cout << "Kulüp: " << "KodArena" << " Yıl: " << 2025 << endl;`}}],tryItCode:{python:`# Kendi adını ve sevdiğin oyunu yazdır!
print("Selam, ben KodArena çaylağı!")
print("Hedefim:", "Kendi oyunumu yazmak", 2025)`,csharp:`// Kendi adını ve hedefini yazdır!
Console.WriteLine("Selam, ben KodArena çaylağı!");
Console.WriteLine("Hedefim: Kendi oyunumu yazmak " + 2025);`,javascript:`// Kendi adını ve hedefini yazdır!
console.log("Selam, ben KodArena çaylağı!");
console.log("Hedefim:", "Kendi oyunumu yazmak", 2025);`,cpp:`// Kendi adını ve hedefini yazdır!
cout << "Selam, ben KodArena çaylağı!" << endl;
cout << "Hedefim: Kendi oyunumu yazmak " << 2025 << endl;`},faq:[{q:"Neden Python'da print() ama C#'ta Console.WriteLine(), C++'ta cout yazıyoruz?",a:'Her programlama dili farklı bir tasarım felsefesine sahiptir. Python minimalizm için kısa "print" seçerken, C# her şeyin bir sınıfa (Console) ait olduğu düzenli nesne yaklaşımını kullanır. C++ ise "character output" (cout) akış mantığıyla çalışır. Ama hepsi işletim sisteminin "standart çıktı" (stdout) kanalına yazar!'},{q:"Neden bazı dillerde satır sonunda noktalı virgül (;) var da Python'da yok?",a:'C#, C++ ve JavaScript derleyicileri bir komutun nerede bittiğini ";" ile anlar (böylece tek satıra birden fazla komut sığdırabilirsin). Python ise okunabilirliği artırmak için "satır sonu = komut sonu" kuralını benimsemiştir.'},{q:"Ekrana gerçekten tırnak işareti yazdırmak istersem ne yaparım?",a:`Dışta tek tırnak kullanıp içte çift tırnak koyabilirsin: print('Hoca "Harika!" dedi') ya da kaçış karakteri (\\") kullanabilirsin: print("Hoca \\"Harika!\\" dedi").`}],exercises:[{id:"u1-l1-e1",type:"predict",storyNote:"Kod Hoca ilk selamını terminale gönderiyor!",prompt:"Bu kod çalıştırıldığında ekranda ne görünür?",codeSnippet:`print("Merhaba Çömez!")
print("KodArena Başladı")`,codeSnippetByLang:{python:`print("Merhaba Çömez!")
print("KodArena Başladı")`,csharp:`Console.WriteLine("Merhaba Çömez!");
Console.WriteLine("KodArena Başladı");`,javascript:`console.log("Merhaba Çömez!");
console.log("KodArena Başladı");`,cpp:`cout << "Merhaba Çömez!" << endl;
cout << "KodArena Başladı" << endl;`},options:[`Merhaba Çömez!
KodArena Başladı`,'"Merhaba Çömez!" "KodArena Başladı"',"Merhaba Çömez! KodArena Başladı",'print("Merhaba Çömez!")'],correctAnswer:`Merhaba Çömez!
KodArena Başladı`,hint:"Her yazdırma komutu ekrana kendi satırını yazar ve tırnak işaretlerini göstermez.",explanation:"Her yazdırma çağrısı metni tırnaksız olarak yeni bir satıra yazdırır. Bu yüzden iki ayrı satır oluşur!"},{id:"u1-l1-e2",type:"fill",prompt:`Python'da ekrana "Lise Kodlama Kulübü" yazdırmak için boşluğu doldur:`,codeSnippet:'___("Lise Kodlama Kulübü")',options:["print","yaz","echo","show"],correctAnswer:"print",hint:`Python'da ekrana çıktı vermek için kullanılan İngilizce "yazdır" kelimesi nedir?`,explanation:"Python'da tüm konsol çıktıları küçük harfle yazılan print() komutuyla üretilir."},{id:"u1-l1-e3",type:"code",storyNote:"Kulüp panosuna ilk karşılama mesajını sen yaz!",prompt:'Ekrana ilk satırda "Selam Dünya!" ve ikinci satırda "Kodlama Başladı!" yazdıran kodu yaz.',starterCode:`# İki ayrı print() kullanarak istenen mesajı yazdır
`,starterCodeByLang:{python:`# İki ayrı print() kullanarak istenen mesajı yazdır
`,csharp:`// İki ayrı Console.WriteLine() kullanarak istenen mesajı yazdır
`,javascript:`// İki ayrı console.log() kullanarak istenen mesajı yazdır
`,cpp:`// İki ayrı cout << ... << endl; kullanarak istenen mesajı yazdır
`},language:"python",tests:[{description:"İki satırlık tam çıktı üretilmeli",expectedOutput:`Selam Dünya!
Kodlama Başladı!`,mustInclude:["print"]}],hint:"İki satır için alt alta iki yazdırma komutu ekle. Büyük/küçük harf ve ünlem işaretine dikkat!",explanation:"Harika! İlk çalışan programını yazdın. Her satır yazdırma komutu konsola temiz bir yeni satır ekler."}]},{id:"u1-l2",unitId:"unit-1",title:"Metinler & Sayılar",subtitle:"str ve int dünyalarının farkını keşfet",icon:"🔢",xpReward:45,durationMin:6,conceptSummary:`Tırnak içindeki her şey metindir (str/string): "5" bir yazıdır, 5 ise bir tam sayıdır (int). İki sayı toplandığında matematik yapılır (2 + 5 = 7), iki metin toplandığında yan yana yapıştırılır ("2" + "5" = "25")! Python'da metin ile sayıyı + ile doğrudan toplayamazsın; str() veya virgül kullanmalısın.`,cheatCode:`print(10 + 5)        # 15 (sayı toplama)
print("10" + "5")    # 105 (metin birleştirme)
print("Ha" * 3)      # HaHaHa (metin tekrar)
print("Seviye:", 1)  # Seviye: 1`,cheatCodeByLang:{python:`print(10 + 5)        # 15 (sayı toplama)
print("10" + "5")    # 105 (metin birleştirme)
print("Ha" * 3)      # HaHaHa (metin tekrar)
print("Seviye:", 1)  # Seviye: 1`,csharp:`Console.WriteLine(10 + 5);         // 15 (int toplama)
Console.WriteLine("10" + "5");     // 105 (string birleştirme)
Console.WriteLine("Seviye: " + 1); // C# sayıyı otomatik metne çevirir!`,javascript:`console.log(10 + 5);        // 15 (Number toplama)
console.log("10" + "5");    // 105 (String birleştirme)
console.log("Ha".repeat(3));// HaHaHa
console.log("Seviye:", 1);  // Seviye: 1`,cpp:`cout << 10 + 5 << endl;              // 15
cout << string("10") + "5" << endl;  // 105
cout << "Seviye: " << 1 << endl;     // Seviye: 1`},lectureSlides:[{title:'"5" ile 5 Neden Aynı Şey Değildir?',emoji:"🧩",story:'İnsan gözü "5" yazısı ile 5 sayısını aynı görür ama bilgisayarın belleğinde (RAM) ikisi tamamen farklı dünyalardadır! Sayı 5 ikilik sistemde (00000101) matematik yapmak için saklanır; "5" metni ise Unicode/ASCII tablosunda 53 numaralı sembol olarak saklanır.',analogy:'Tırnak içindeki "5" kağıda çizilmiş bir 5 resmi gibidir; gerçek 5 ise elindeki 5 adet elmadır. İki elma resmini yan yana koyarsan "25" olur ama gerçek elmaları toplarsan 7 elma olur!',hocaQuote:`Çömezlerin %90'ı ilk hafta "2" + "2" yazıp 22 görünce "Bu bilgisayar bozuk!" der. Bilgisayar bozuk değil, tırnak görünce yapıştırıcı (concatenation) moduna geçiyor! 😂`,codeByLang:{python:`print(2 + 5)      # 7  -> Matematiksel toplama
print("2" + "5")  # 25 -> Metin yapıştırma
print("Go!" * 3)  # Go!Go!Go! -> Metni tekrarla`,csharp:`Console.WriteLine(2 + 5);      // 7
Console.WriteLine("2" + "5");  // 25
Console.WriteLine("Skor: " + (2 + 5)); // Skor: 7`,javascript:`console.log(2 + 5);          // 7
console.log("2" + "5");      // 25
console.log("Go!".repeat(3));// Go!Go!Go!`,cpp:`cout << 2 + 5 << endl;      // 7
cout << "2" << "5" << endl; // 25
cout << 3.5 + 1.5 << endl;  // 5 (ondalık/double)`},memoryTrace:[{stepLabel:"Adım 1: Sayısal Toplama",codeLine:"print(2 + 5)",vars:{sol:"2 (int)",sag:"5 (int)",islem:"Toplama"},output:"7",note:"İki taraf da tam sayı (int) olduğu için işlemci ALU birimi 2 + 5 = 7 hesaplar."},{stepLabel:"Adım 2: Metin Birleştirme",codeLine:'print("2" + "5")',vars:{sol:'"2" (str)',sag:'"5" (str)',islem:"Uç uca ekle"},output:`7
25`,note:'İki taraf da metin (str) olduğu için "+" işareti karakterleri yan yana yapıştırır: "25".'},{stepLabel:"Adım 3: Tip Dönüşümü",codeLine:'print("Seviye: " + str(1))',vars:{sol:'"Seviye: " (str)',sag:'str(1) -> "1" (str)'},output:`7
25
Seviye: 1`,note:"str(1) sayıyı metne dönüştürür; artık iki metin güvenle birleşir!"}]},{title:"Tip Çakışması: Elma ile Armutu Toplama!",emoji:"💥",story:`Python "güçlü tipli" (strongly typed) bir dildir: bir metinle bir sayıyı + ile toplamaya çalışırsan tahmin yürütmez, hemen TypeError verip seni uyarır. JavaScript ise tam tersine "1" + 2 yazınca 2'yi gizlice metne çevirip "12" yapar — bu da bazen sinsi bug'lara yol açar!`,analogy:'Python sıkı bir güvenlik görevlisidir ("Metin ve sayıyı karıştırmadan önce str() ile kimliğini değiştir!"), JavaScript ise "hallederiz abi" diyen esnek bir esnaftır.',hocaQuote:'Tip dönüşümü süper gücün olsun: int("42") yazıyı sayıya, str(42) sayıyı yazıya çevirir. Bu ikisini cebinde taşı!',rookieMistake:{bad:'print("Puan: " + 100)',good:'print("Puan: " + str(100))  # veya print("Puan:", 100)',why:'Python metin ("Puan: ") ile tam sayıyı (100) doğrudan + ile birleştiremez. str() ile metne çevir ya da virgül kullan!'},codeByLang:{python:`metin_sayi = "40"
gercek_sayi = int(metin_sayi)
print(gercek_sayi + 10)   # 50`,csharp:`string metinSayi = "40";
int gercekSayi = int.Parse(metinSayi);
Console.WriteLine(gercekSayi + 10); // 50`,javascript:`let metinSayi = "40";
let gercekSayi = Number(metinSayi);
console.log(gercekSayi + 10); // 50`,cpp:`string metinSayi = "40";
int gercekSayi = stoi(metinSayi);
cout << gercekSayi + 10 << endl; // 50`}}],tryItCode:{python:`# Sayı ve metin farkını kendin test et!
print("2" + "5")
print(2 + 5)
print("Kod" * 3)
print("Seviye: " + str(1 + 2))`,csharp:`// Sayı ve metin farkını kendin test et!
Console.WriteLine("2" + "5");
Console.WriteLine(2 + 5);
Console.WriteLine("Seviye: " + (1 + 2));`,javascript:`// Sayı ve metin farkını kendin test et!
console.log("2" + "5");
console.log(2 + 5);
console.log("Kod".repeat(3));
console.log("Seviye: " + (1 + 2));`,cpp:`// Sayı ve metin farkını kendin test et!
cout << "2" << "5" << endl;
cout << 2 + 5 << endl;
cout << "Seviye: " << (1 + 2) << endl;`},faq:[{q:"Tam sayı (int) ile ondalıklı sayı (float/double) arasında ne fark var?",a:"int sadece tam sayıları (0, 42, -7) tutar; float/double ise kesirli sayıları (3.14, 9.81) tutar. Bilgisayarlar ikisini farklı bellek formatlarında (IEEE 754 kayan nokta) saklar; bu yüzden 0.1 + 0.2 bazen 0.30000000000000004 çıkar!"},{q:'Neden Python "5" + 5 yazınca hata veriyor da JavaScript "55" diyor?',a:'Python "açık olan, örtük olandan iyidir" (Zen of Python) ilkesini izler ve belirsiz tip karışımını reddeder. JavaScript ise web sayfalarında kırılmamak için otomatik tip zorlaması (type coercion) yapar.'},{q:"C# ve C++'ta neden int, string gibi tipleri değişkenin başına yazıyoruz?",a:"Statik tipli dillerde (C#, C++) derleyici daha program çalışmadan bellekte tam olarak kaç byte yer ayıracağını ve tip hatası olup olmadığını kontrol eder. Bu sayede çok yüksek hız ve erken hata yakalama kazanılır!"}],exercises:[{id:"u1-l2-e1",type:"predict",prompt:"Sayı toplama ile metin birleştirme farkına dikkat! Çıktı ne olur?",codeSnippet:`print("2" + "5")
print(2 + 5)`,codeSnippetByLang:{python:`print("2" + "5")
print(2 + 5)`,csharp:`Console.WriteLine("2" + "5");
Console.WriteLine(2 + 5);`,javascript:`console.log("2" + "5");
console.log(2 + 5);`,cpp:`cout << "2" << "5" << endl;
cout << 2 + 5 << endl;`},options:[`25
7`,`7
7`,`25
25`,"Hata verir"],correctAnswer:`25
7`,hint:"İlk satırda tırnaklar olduğu için iki metin uç uca eklenir; ikinci satırda gerçek sayılar toplanır.",explanation:'"2" + "5" metinleri yan yana getirerek "25" yapar. Tırnaksız 2 + 5 ise sayısal toplama yapar ve 7 üretir.'},{id:"u1-l2-e2",type:"fill",prompt:`Python'da "Kod" kelimesini 3 kez tekrarlayıp "KodKodKod" yazdırmak için hangi operatör gerekir?`,codeSnippet:'print("Kod" ___ 3)',options:["*","+","-","/"],correctAnswer:"*",hint:"Python'da bir metni çarpma işaretiyle bir sayıyla çarparsan o kadar tekrarlanır!",explanation:'Çarpma (*) operatörü bir metinle bir tam sayı arasında kullanıldığında metni tekrarlar: "Kod" * 3 -> "KodKodKod".'},{id:"u1-l2-e3",type:"debug",storyNote:"Bir çömez metinle sayıyı birleştirirken hata yapmış!",prompt:'Aşağıdaki koddaki hatayı düzelt ki ekrana tam olarak "Seviye: 1" yazsın.',starterCode:`# Bu kod metin + sayı yüzünden hata veriyor! Düzelt:
print("Seviye: " + 1)`,starterCodeByLang:{python:`# Bu kod metin + sayı yüzünden hata veriyor! Düzelt:
print("Seviye: " + 1)`,csharp:`// Hata: "0" + "1" metin birleştirme yapıp "01" yazıyor! Düzelt ki "Seviye: 1" yazsın:
Console.WriteLine("Seviye: " + "0" + "1");`,javascript:`// Hata: "0" + 1 metin birleştirme yapıp "01" yazıyor! Düzelt ki "Seviye: 1" yazsın:
console.log("Seviye: " + ("0" + 1));`,cpp:`// Hata: yanlış seviye değeri yazdırılıyor! Düzelt ki "Seviye: 1" yazsın:
int seviye = 0;
cout << "Seviye: " << seviye << endl;`},language:"python",tests:[{description:'Hatasız şekilde "Seviye: 1" yazdırmalı',expectedOutput:"Seviye: 1"}],hint:`Python'da str(1) veya print("Seviye:", 1) kullan; diğer dillerde gerçek 1 sayısını yazdır!`,explanation:"Harika! Metin ve sayı tiplerini bilinçli yönetmek, programların beklenmedik çıktılar üretmesini önler!"}]},{id:"u1-l3",unitId:"unit-1",title:"Değişken Kutuları",subtitle:"Verileri etiketli kutularda sakla ve güncelle",icon:"📦",xpReward:50,durationMin:7,conceptSummary:"Değişkenler, bilgisayarın RAM belleğinde içine veri koyduğumuz etiketli kutular gibidir! Eşittir (=) işareti sağdaki değeri hesaplayıp soldaki kutuya yerleştirir. Aynı kutunun değerini sonradan güncelleyebilirsin (puan = puan + 10). Değişken adları boşluk içeremez ve sayıyla başlayamaz.",cheatCode:`isim = "Zeynep"
puan = 50
puan = puan + 25   # artık 75!
print(isim, puan)`,cheatCodeByLang:{python:`isim = "Zeynep"
puan = 50
puan = puan + 25   # artık 75!
print(isim, puan)`,csharp:`string isim = "Zeynep";
int puan = 50;
puan = puan + 25;  // artık 75!
Console.WriteLine(isim + " " + puan);`,javascript:`let isim = "Zeynep";
let puan = 50;
puan = puan + 25;  // artık 75!
console.log(isim, puan);`,cpp:`string isim = "Zeynep";
int puan = 50;
puan = puan + 25;  // artık 75!
cout << isim << " " << puan << endl;`},lectureSlides:[{title:"RAM Bellekte Kendi Etiketli Kutularını Aç!",emoji:"📦",story:"Bir oyunda karakterin canını, skorunu ve adını her yerde elle yazamazsın; çünkü oyun boyunca sürekli değişirler! İşte değişkenler (variables), RAM bellekte belirli bir değere isim (etiket) takmamızı sağlar.",analogy:'Değişkenler, mutfaktaki "Şeker", "Tuz", "Kahve" etiketli kavanozlar gibidir. İçindeki miktar değişir ama etiket aynı kalır; ihtiyacın olduğunda kavanozun adını çağırırsın!',hocaQuote:'Matematik hocan x = x + 1 görünce bayılabilir ama yazılımda "=" eşitlik değil, ATAMA demektir: "Sağdaki yeni değeri hesapla, soldaki kutunun içine koy!" 🧠',codeByLang:{python:`can = 3
can = can + 2   # Önce sağ taraf (3+2=5), sonra kutuya yaz!
can = can - 1   # Şimdi 5-1=4
print(can)      # 4`,csharp:`int can = 3;
can = can + 2;  // 5
can = can - 1;  // 4
Console.WriteLine(can);`,javascript:`let can = 3;
can = can + 2;  // 5
can = can - 1;  // 4
console.log(can);`,cpp:`int can = 3;
can = can + 2;  // 5
can = can - 1;  // 4
cout << can << endl;`},memoryTrace:[{stepLabel:"Adım 1: Kutu Oluşturuldu",codeLine:"can = 3",vars:{can:"3"},output:"",note:'RAM bellekte "can" etiketli bir kutu açıldı ve içine 3 konuldu.'},{stepLabel:"Adım 2: +2 İyileşme!",codeLine:"can = can + 2",vars:{can:"5"},output:"",note:"Önce mevcut can (3) okundu, 2 eklendi (5), eski 3 silinip yerine 5 yazıldı!"},{stepLabel:"Adım 3: -1 Hasar!",codeLine:"can = can - 1",vars:{can:"4"},output:"",note:"5 değerinden 1 çıkarıldı ve kutudaki son değer 4 oldu."},{stepLabel:"Adım 4: Ekrana Yazdır",codeLine:"print(can)",vars:{can:"4"},output:"4",note:"print() kutunun içindeki güncel değeri (4) okuyup konsola bastı."}]},{title:"İyi İsimlendirme Kuralları & Büyük/Küçük Harf",emoji:"🏷️",story:"Değişkenlere x, y, a1 gibi gizemli adlar yerine oyuncu_puani, kalan_can gibi anlamlı adlar ver! Ayrıca tüm diller büyük-küçük harfe duyarlıdır (case-sensitive): Puan ile puan iki farklı kutudur!",analogy:'Tüm kavanozlara "Kutu1, Kutu2" yazarsan 2 hafta sonra kahveye yanlışlıkla tuz atarsın. Kodunda da öyle!',hocaQuote:"Unutma: Kodunu gelecek hafta okuyacak kişi yine sensin. Kendine iyilik yap, değişkenlere düzgün isim ver! 😎",rookieMistake:{bad:`1oyuncu = "Ali"
oyuncu puan = 50`,good:`oyuncu_1 = "Ali"
oyuncu_puani = 50`,why:"Değişken isimleri rakamla başlayamaz ve içinde boşluk bulunamaz! İki kelimeyi alt çizgi (_) ile bağla (snake_case) ya da camelCase kullan."},codeByLang:{python:`oyuncu_adi = "Ece"
skor = 100
skor += 50   # skor = skor + 50'nin kısa yolu!
print(oyuncu_adi, skor)`,csharp:`string oyuncuAdi = "Ece";
int skor = 100;
skor += 50;  // 150
Console.WriteLine(oyuncuAdi + " " + skor);`,javascript:`let oyuncuAdi = "Ece";
let skor = 100;
skor += 50;  // 150
console.log(oyuncuAdi, skor);`,cpp:`string oyuncuAdi = "Ece";
int skor = 100;
skor += 50;  // 150
cout << oyuncuAdi << " " << skor << endl;`}}],tryItCode:{python:`# Değişken değerlerini değiştir ve sonucu izle!
kahraman = "KodBaykuş"
altin = 100
altin = altin + 75
print(kahraman)
print(altin)`,csharp:`// Değişken değerlerini değiştir ve sonucu izle!
string kahraman = "KodBaykuş";
int altin = 100;
altin = altin + 75;
Console.WriteLine(kahraman);
Console.WriteLine(altin);`,javascript:`// Değişken değerlerini değiştir ve sonucu izle!
let kahraman = "KodBaykuş";
let altin = 100;
altin = altin + 75;
console.log(kahraman);
console.log(altin);`,cpp:`// Değişken değerlerini değiştir ve sonucu izle!
string kahraman = "KodBaykuş";
int altin = 100;
altin = altin + 75;
cout << kahraman << endl;
cout << altin << endl;`},faq:[{q:"Program kapandığında değişkenlerin içindeki değerlere ne olur?",a:"Değişkenler RAM (geçici bellek) içinde yaşar. Program kapandığında işletim sistemi o RAM alanını temizler. Kalıcı kaydetmek için verileri dosya veya veritabanına (veya tarayıcıda localStorage'a) yazmak gerekir."},{q:"JavaScript'te neden let ve const var? Hangisini seçmeliyim?",a:'Değeri sonradan değişecekse (skor, can gibi) "let" kullan. Hiç değişmeyecek sabitler için (PI = 3.14 gibi) "const" kullanmak yanlışlıkla değiştirmeni engeller!'},{q:"Bir değişkeni güncellediğimde eski değeri kaybolur mu?",a:"Evet! puan = 50 dedikten sonra puan = 80 yazarsan 50 artık bu kutuda durmaz. Eski değeri de saklamak istiyorsan önce eski_puan = puan diye başka bir kutuya yedeklemelisin."}],exercises:[{id:"u1-l3-e1",type:"predict",prompt:"Can değeri adım adım değişiyor. Son satır ekrana kaç yazar?",codeSnippet:`can = 3
can = can + 2
can = can - 1
print(can)`,codeSnippetByLang:{python:`can = 3
can = can + 2
can = can - 1
print(can)`,csharp:`int can = 3;
can = can + 2;
can = can - 1;
Console.WriteLine(can);`,javascript:`let can = 3;
can = can + 2;
can = can - 1;
console.log(can);`,cpp:`int can = 3;
can = can + 2;
can = can - 1;
cout << can << endl;`},options:["4","5","3","2"],correctAnswer:"4",hint:"Başta 3, sonra +2 ile 5 olur, ardından -1 ile son halini alır.",explanation:"Değişkenler sırayla güncellenir: 3 -> 5 -> 4. Son yazdırma komutu kutudaki en güncel değer olan 4'ü basar."},{id:"u1-l3-e2",type:"parsons",storyNote:"Skor hesaplama satırları birbirine karışmış!",prompt:"Puanı 100 olarak başlatan, 50 ekleyen ve sonucu yazdıran satırları doğru sıraya diz:",parsonsBlocks:["print(puan)","puan = puan + 50","puan = 100"],parsonsOrder:["puan = 100","puan = puan + 50","print(puan)"],hint:"Bir değişkeni artırmadan ve yazdırmadan önce mutlaka ilk değerini tanımlamalısın.",explanation:"Bilgisayar kodları yukarıdan aşağıya okur: önce puan = 100 tanımlanır, sonra 50 eklenir, en son yazdırılır."},{id:"u1-l3-e3",type:"code",prompt:'takim değişkenine "KodBaykus" metnini, uye değişkenine 12 sayısını ata. Ardından önce takim, alt satıra uye değişkenini yazdır.',starterCode:`# takim ve uye değişkenlerini oluştur ve alt alta yazdır
`,starterCodeByLang:{python:`# takim ve uye değişkenlerini oluştur ve alt alta yazdır
`,csharp:`// string takim ve int uye değişkenlerini oluştur ve alt alta yazdır
`,javascript:`// let takim ve let uye değişkenlerini oluştur ve alt alta yazdır
`,cpp:`// string takim ve int uye değişkenlerini oluştur ve alt alta yazdır
`},language:"python",tests:[{description:"takim ve uye değişkenleri tanımlanmalı",mustInclude:["takim","uye"],expectedOutput:`KodBaykus
12`}],hint:'takim = "KodBaykus" ve uye = 12 tanımlayıp iki ayrı yazdırma komutuyla ekrana bas.',explanation:"Tebrikler! Verileri değişkenlerde saklamak, büyük programlarda aynı bilgiyi defalarca kullanmanı sağlar."}]},{id:"u1-l4",unitId:"unit-1",title:"f-String & Aritmetik",subtitle:"Süslü metinler ve süper matematik operatörleri",icon:"⚡",xpReward:60,durationMin:8,conceptSummary:'Metinlerin içine değişken gömmek için Python\'da f-string (f"{ad}: {puan} XP"), C#\'ta $"...", JavaScript\'te şablon dizgesi (`${ad}`) kullanılır! Ayrıca normal bölme (/) dışında tam bölme (//), bölümden kalan yani mod (%) ve üs alma (**) operatörleri yazılımcıların en sık kullandığı araçlardır.',cheatCode:`ad = "Arda"
puan = 95
print(f"{ad}: {puan} XP")   # Arda: 95 XP
print(17 // 5)              # 3 (tam bölüm)
print(17 % 5)               # 2 (kalan)
print(2 ** 3)               # 8 (2 üssü 3)`,cheatCodeByLang:{python:`ad = "Arda"
puan = 95
print(f"{ad}: {puan} XP")   # Arda: 95 XP
print(17 // 5)              # 3 (tam bölüm)
print(17 % 5)               # 2 (kalan)
print(2 ** 3)               # 8 (2 üssü 3)`,csharp:`string ad = "Arda";
int puan = 95;
Console.WriteLine($"{ad}: {puan} XP"); // Arda: 95 XP
Console.WriteLine(Math.Floor(17.0 / 5)); // 3
Console.WriteLine(17 % 5);               // 2 (kalan)
Console.WriteLine(Math.Pow(2, 3));       // 8`,javascript:`let ad = "Arda";
let puan = 95;
console.log(\`\${ad}: \${puan} XP\`); // Arda: 95 XP
console.log(Math.floor(17 / 5));    // 3
console.log(17 % 5);                // 2 (kalan)
console.log(2 ** 3);                // 8`,cpp:`string ad = "Arda";
int puan = 95;
cout << ad << ": " << puan << " XP" << endl;
cout << 17 % 5 << endl;     // 2 (kalan)
cout << pow(2, 3) << endl;  // 8`},lectureSlides:[{title:"String Interpolasyonu: Değişkeni Cümlenin İçine Işınla!",emoji:"✨",story:'Eskiden yazılımcılar "Merhaba " + ad + ", puanın: " + str(puan) + " XP" yazarken tırnak ve + işaretlerinden gözleri şaşı olurdu. Modern diller bunu tek hamlede çözdü: Metnin içine süslü parantez aç, değişkeni bırak!',analogy:'f-string doldurulacak boşlukları olan hazır bir davetiye kartı gibidir: "Sayın {ad}, skorunuz {puan}!" — bilgisayar boşlukları otomatik doldurur.',hocaQuote:`Python'da tırnağın önüne küçük f koymayı unutursan ekranda aynen "{ad}: {puan}" yazar ve kullanıcı "ad kim hocam?" diye sorar! 😅`,codeByLang:{python:`ad = "Kerem"
puan = 95
print(f"{ad}: {puan} XP")`,csharp:`string ad = "Kerem";
int puan = 95;
Console.WriteLine($"{ad}: {puan} XP");`,javascript:'let ad = "Kerem";\nlet puan = 95;\nconsole.log(`${ad}: ${puan} XP`);',cpp:`string ad = "Kerem";
int puan = 95;
cout << ad << ": " << puan << " XP" << endl;`},rookieMistake:{bad:`ad = "Ece"
print("Selam {ad}!")  # f harfi unutulmuş!`,good:`ad = "Ece"
print(f"Selam {ad}!") # Selam Ece!`,why:"f öneki olmadan Python süslü parantezleri sıradan metin karakteri sayar; değişkenin değerini yerine koymaz!"}},{title:"Mod (%) Operatörü: Yazılımcının İsviçre Çakısı!",emoji:"🍕",story:'İlkokulda öğrendiğin "bölümden kalan" aslında bilgisayar biliminin en gizli süper gücüdür! 17 dilim pizzayı 5 arkadaşa eşit paylaşırsan herkes 3 dilim yer (tam bölüm: 17 // 5 = 3) ve masada 2 dilim kalır (mod: 17 % 5 = 2).',analogy:"Analog saat tam bir mod 12 makinesidir! Saat 10'dan 5 saat sonrası 15 değil, 15 % 12 = 3 olur. Oyunlarda tur sırası, çift/tek kontrolü ve kriptografi hep % ile yapılır!",hocaQuote:"Bir sayının 2'ye bölümünden kalan 0 ise çifttir, 1 ise tektir. Bu tek satır (sayi % 2 == 0) hayatın boyunca binlerce kez işine yarayacak! 🔥",memoryTrace:[{stepLabel:"Adım 1: Değişkenler Hazır",codeLine:"dilim = 17; kisi = 5",vars:{dilim:"17",kisi:"5"},output:"",note:"17 pizza dilimi ve 5 öğrenci RAM'e yerleştirildi."},{stepLabel:"Adım 2: Kişi Başı Tam Dilim (//)",codeLine:"kisi_basi = dilim // kisi",vars:{dilim:"17",kisi:"5",kisi_basi:"3"},output:"",note:"17 / 5 = 3.4 ama tam bölme (//) ondalık kısmı atar: herkese 3 dilim!"},{stepLabel:"Adım 3: Artan Dilim (%)",codeLine:"artan = dilim % kisi",vars:{dilim:"17",kisi:"5",kisi_basi:"3",artan:"2"},output:"",note:"5 x 3 = 15 dilim dağıtıldı, geriye 17 - 15 = 2 dilim kaldı!"},{stepLabel:"Adım 4: f-String Çıktı",codeLine:'print(f"Kişi başı {kisi_basi}, kalan {artan}")',vars:{kisi_basi:"3",artan:"2"},output:"Kişi başı 3, kalan 2",note:"Süslü parantezler anında güncel değerlerle doldurulup yazdırıldı."}],codeByLang:{python:`print(17 // 5)  # 3 (tam bölüm)
print(17 % 5)   # 2 (kalan)
print(2 ** 4)   # 16 (üs alma)`,csharp:`Console.WriteLine(Math.Floor(17.0 / 5)); // 3
Console.WriteLine(17 % 5);               // 2
Console.WriteLine(Math.Pow(2, 4));       // 16`,javascript:`console.log(Math.floor(17 / 5)); // 3
console.log(17 % 5);             // 2
console.log(2 ** 4);             // 16`,cpp:`cout << (17 - 17 % 5) / 5 << endl; // 3
cout << 17 % 5 << endl;            // 2
cout << pow(2, 4) << endl;         // 16`}}],tryItCode:{python:`# Pizza paylaşım hesaplayıcısı!
dilim = 17
kisi = 5
print(f"Kişi başı: {dilim // kisi} dilim")
print(f"Kalan dilim: {dilim % kisi}")
print("2 üssü 5 =", 2 ** 5)`,csharp:`// Pizza paylaşım hesaplayıcısı!
int dilim = 17;
int kisi = 5;
Console.WriteLine($"Kişi başı: {Math.Floor(dilim / (kisi * 1.0))} dilim");
Console.WriteLine($"Kalan dilim: {dilim % kisi}");
Console.WriteLine($"2 üssü 5 = {Math.Pow(2, 5)}");`,javascript:'// Pizza paylaşım hesaplayıcısı!\nlet dilim = 17;\nlet kisi = 5;\nconsole.log(`Kişi başı: ${Math.floor(dilim / kisi)} dilim`);\nconsole.log(`Kalan dilim: ${dilim % kisi}`);\nconsole.log("2 üssü 5 =", 2 ** 5);',cpp:`// Pizza paylaşım hesaplayıcısı!
int dilim = 17;
int kisi = 5;
cout << "Kalan dilim: " << dilim % kisi << endl;
cout << "2 ussu 5 = " << pow(2, 5) << endl;`},faq:[{q:"Neden 10 / 2 sonucu Python'da 5 değil de 5.0 (float) çıkıyor?",a:"Python 3'te tek taksim (/) her zaman gerçek bölme yapar ve sonucu tutarlılık için ondalıklı (float) verir. Tam sayı sonuç istediğinde // (tam bölme) operatörünü kullanırsın."},{q:"İşlem önceliği (2 + 3 * 4) bilgisayarda nasıl çalışır?",a:"Tıpkı matematikteki gibi! Önce parantezler (), sonra üs (**), sonra çarpma/bölme/mod (*, /, //, %), en son toplama/çıkarma (+, -). Emin olmadığında parantez koymak hem güvenli hem okunaklıdır!"},{q:"Mod (%) operatörü gerçek oyunlarda nerede kullanılır?",a:"Saniyeyi dakika:saniye formatına çevirirken (135 % 60 = 15 sn), bir oyuncunun sırasını döngüsel olarak değiştirirken ((sira + 1) % 4) ve piksel ızgarasında satır/sütun hesaplarken hep % kullanılır!"}],exercises:[{id:"u1-l4-e1",type:"predict",prompt:"Tam bölme (//) ve mod (%) operatörleri ekrana ne yazar?",codeSnippet:`print(17 // 5)
print(17 % 5)`,options:[`3
2`,`3.4
2`,`2
3`,`3
0`],correctAnswer:`3
2`,hint:"17'nin içinde 5 kaç tam kez var? Ve bölünce geriye kaç kalır?",explanation:"17 = 5 * 3 + 2 olduğundan tam bölme (17 // 5) sonucu 3, kalan (17 % 5) sonucu 2'dir."},{id:"u1-l4-e2",type:"fill",prompt:"Python'da değişkeni süslü parantez içinde göstermek için tırnağın önüne hangi harf gelir?",codeSnippet:`isim = "Ece"
print(___"Hoş geldin {isim}!")`,options:["f","s","v","p"],correctAnswer:"f",hint:'İngilizce "format" kelimesinin baş harfini hatırla!',explanation:"f-string (formatted string) oluşturmak için tırnağın hemen önüne f harfi koyarız."},{id:"u1-l4-e3",type:"debug",storyNote:"Bölümden kalanı bulmamız lazım ama yanlış bölme işareti kullanılmış!",prompt:'10 sayısının 3 ile bölümünden kalanı "Kalan: 1" olarak yazdıracak şekilde kodu düzelt.',starterCode:`x = 10
y = 3
# Kalanı bulmak için yanlış operatör kullanılmış:
print("Kalan:", x / y)`,starterCodeByLang:{python:`x = 10
y = 3
# Kalanı bulmak için yanlış operatör kullanılmış:
print("Kalan:", x / y)`,csharp:`int x = 10;
int y = 3;
// Kalanı bulmak için yanlış operatör kullanılmış:
Console.WriteLine($"Kalan: {x / y}");`,javascript:`let x = 10;
let y = 3;
// Kalanı bulmak için yanlış operatör kullanılmış:
console.log("Kalan:", x / y);`,cpp:`int x = 10;
int y = 3;
// Kalanı bulmak için yanlış operatör kullanılmış:
cout << "Kalan: " << x / y << endl;`},language:"python",tests:[{description:'Mod (%) operatörü ile "Kalan: 1" yazdırmalı',expectedOutput:"Kalan: 1",mustInclude:["%"]}],hint:"Normal bölme (/) yerine kalan operatörü olan % işaretini kullan.",explanation:"Harika! 10 % 3 işlemi bölümden kalan 1 değerini verir. Mod operatörü çift/tek kontrolünde de çok işe yarar."},{id:"u1-l4-e4",type:"code",storyNote:"Bölüm 1 Final Görevi! Skor tabelasını dinamik olarak yazdır.",prompt:'Hazır gelen ad ve puan değişkenlerini string interpolasyonu (f-string / $"" / `${}`) kullanarak "{ad}: {puan} XP" formatında ekrana yazdır.',starterCode:`# ad ve puan değişkenleri testlerden hazır geliyor (tekrar tanımlama!)
# f-string ile "{ad}: {puan} XP" yazdır:
`,starterCodeByLang:{python:`# ad ve puan değişkenleri testlerden hazır geliyor (tekrar tanımlama!)
# f-string ile "{ad}: {puan} XP" yazdır:
`,csharp:`// ad ve puan değişkenleri testlerden hazır geliyor (tekrar tanımlama!)
// $"..." kullanarak "{ad}: {puan} XP" yazdır:
`,javascript:'// ad ve puan değişkenleri testlerden hazır geliyor (tekrar tanımlama!)\n// Şablon metin (`...${}`) ile "{ad}: {puan} XP" yazdır:\n',cpp:`// ad ve puan değişkenleri testlerden hazır geliyor (tekrar tanımlama!)
// cout ile "{ad}: {puan} XP" yazdır:
`},language:"python",tests:[{description:'ad="Kerem", puan=95 için doğru çıktı',presetVars:{ad:"Kerem",puan:95},expectedOutput:"Kerem: 95 XP",customCheck:(u,l)=>/f['"]|\$"|`[^`]*\$\{|cout\s*<</.test(l)},{description:'ad="Zeynep", puan=120 için doğru çıktı',presetVars:{ad:"Zeynep",puan:120},expectedOutput:"Zeynep: 120 XP",customCheck:(u,l)=>/f['"]|\$"|`[^`]*\$\{|cout\s*<</.test(l)}],hint:'Python: print(f"{ad}: {puan} XP") · C#: Console.WriteLine($"{ad}: {puan} XP"); · JS: console.log(`${ad}: ${puan} XP`);',explanation:"Bölüm 1 bitti! Artık çıktı alma, değişkenler, aritmetik ve dinamik metin formatlama ustasısın."}]}]},{id:"unit-2",order:2,level:"baslangic",title:"Bölüm 2: Karar Kavşağı",subtitle:"Koduna beyin tak! Koşullarla akıllı kararlar ver.",themeColor:"from-amber-500 via-orange-500 to-rose-500",accentHex:"#f59e0b",badgeId:"unit_2",lessons:[{id:"u2-l1",unitId:"unit-2",title:"Karşılaştırma Operatörleri",subtitle:"Doğru (True) mu, Yanlış (False) mı?",icon:"⚖️",xpReward:50,durationMin:6,conceptSummary:"Bilgisayarlar karar verirken her soruyu True (Doğru) veya False (Yanlış) olarak yanıtlar — buna Boolean (Mantıksal) veri tipi denir! Eşitlik kontrolü için tek = değil, çift == kullanılır! Diğer operatörler: != (eşit değil), <, <=, >, >=.",cheatCode:`print(10 == 10)   # True (eşit mi?)
print(10 != 5)    # True (farklı mı?)
print(7 >= 10)    # False
print(8 % 2 == 0) # True (çift sayı mı?)`,cheatCodeByLang:{python:`print(10 == 10)   # True (eşit mi?)
print(10 != 5)    # True (farklı mı?)
print(7 >= 10)    # False
print(8 % 2 == 0) # True (çift sayı mı?)`,csharp:`Console.WriteLine(10 == 10);   // True
Console.WriteLine(10 != 5);    // True
Console.WriteLine(7 >= 10);    // False
Console.WriteLine(8 % 2 == 0); // True`,javascript:`console.log(10 === 10);   // true (sıkı eşitlik)
console.log(10 !== 5);    // true
console.log(7 >= 10);     // false
console.log(8 % 2 === 0); // true`,cpp:`cout << (10 == 10) << endl;   // true/1
cout << (10 != 5) << endl;    // true/1
cout << (7 >= 10) << endl;    // false/0
cout << (8 % 2 == 0) << endl; // true/1`},lectureSlides:[{title:"Boolean Dünyası: Bilgisayarın Evet / Hayır Dili",emoji:"⚖️",story:"1854 yılında matematikçi George Boole, tüm mantığın sadece iki değerle (Doğru / Yanlış) ifade edilebileceğini kanıtladı. Bugün milyarlarca transistörlü CPU'lar tam da bu iki durumla (1 = True, 0 = False) karar verir!",analogy:`Karşılaştırma operatörü bir hakem gibidir. "x, 10'a eşit mi?" diye sorarsın; hakem tek kelimeyle cevap verir: True (Doğru) ya da False (Yanlış)!`,hocaQuote:'Altın kuralı duvara kazı: Tek eşittir (=) "içine koy", çift eşittir (==) "eşit mi diye sor!" İkisini karıştırmak yazılımcılığın ilk sağanak yağmurudur! ☔',codeByLang:{python:`x = 10
print(x == 10)   # True
print(x != 10)   # False
print(x >= 10)   # True`,csharp:`int x = 10;
Console.WriteLine(x == 10); // True
Console.WriteLine(x != 10); // False
Console.WriteLine(x >= 10); // True`,javascript:`let x = 10;
console.log(x === 10); // true
console.log(x !== 10); // false
console.log(x >= 10);  // true`,cpp:`int x = 10;
cout << (x == 10) << endl;
cout << (x != 10) << endl;
cout << (x >= 10) << endl;`},memoryTrace:[{stepLabel:"Adım 1: Değer Atandı",codeLine:"sayi = 24",vars:{sayi:"24"},output:"",note:"sayi kutusuna 24 konuldu."},{stepLabel:"Adım 2: Mod Alındı",codeLine:"kalan = sayi % 2",vars:{sayi:"24",kalan:"0"},output:"",note:"24 sayısı 2'ye tam bölünür, kalan 0 olur."},{stepLabel:"Adım 3: Eşitlik Soruldu",codeLine:"cift_mi = (kalan == 0)",vars:{sayi:"24",kalan:"0",cift_mi:"True"},output:"",note:"0 == 0 sorusu True (Doğru) sonucunu üretti ve cift_mi kutusuna yerleşti!"},{stepLabel:"Adım 4: Çıktı Basıldı",codeLine:"print(cift_mi)",vars:{cift_mi:"True"},output:"True",note:"Ekrana True yazdırıldı!"}]},{title:"Büyük-Eşit (>=) ve Çift Eşittir (==) Tuzağı",emoji:"🎯",story:'"15 yaş ve üzeri katılabilir" kuralında yas > 15 yazarsan 15 yaşındaki öğrenciyi kapıda bırakırsın! Sınır değeri dahil etmek için her zaman >= veya <= kullan.',analogy:'Hız treni boy sınırı "en az 140 cm" diyorsa tam 140 cm olan kişi binebilir (boy >= 140). > yazsaydın 140.0 cm ağlayarak geri dönerdi!',hocaQuote:"Unutma: Python'da True ve False kelimelerinin ilk harfi BÜYÜK, C#/JS/C++'ta ise küçük (true/false) yazılır. Harfe dikkat!",rookieMistake:{bad:`yas = 15
print(yas = 15)   # Tek = atama yapar, hata verir!`,good:`yas = 15
print(yas == 15)  # True (karşılaştırma)`,why:"Tek eşittir (=) değer atar; iki değerin eşit olup olmadığını sormak için daima çift eşittir (==) kullanılır!"},codeByLang:{python:`puan = 50
gecti_mi = puan >= 50
print("Geçti mi?", gecti_mi)`,csharp:`int puan = 50;
bool gectiMi = puan >= 50;
Console.WriteLine("Geçti mi? " + gectiMi);`,javascript:`let puan = 50;
let gectiMi = puan >= 50;
console.log("Geçti mi?", gectiMi);`,cpp:`int puan = 50;
bool gectiMi = puan >= 50;
cout << "Gecti mi? " << gectiMi << endl;`}}],tryItCode:{python:`# Karşılaştırma sensörlerini test et!
yas = 16
print("14+ mı?", yas >= 14)
print("Çift mi?", yas % 2 == 0)
print("18 değil mi?", yas != 18)`,csharp:`// Karşılaştırma sensörlerini test et!
int yas = 16;
Console.WriteLine("14+ mı? " + (yas >= 14));
Console.WriteLine("Çift mi? " + (yas % 2 == 0));
Console.WriteLine("18 değil mi? " + (yas != 18));`,javascript:`// Karşılaştırma sensörlerini test et!
let yas = 16;
console.log("14+ mı?", yas >= 14);
console.log("Çift mi?", yas % 2 === 0);
console.log("18 değil mi?", yas !== 18);`,cpp:`// Karşılaştırma sensörlerini test et!
int yas = 16;
cout << "14+ mi? " << (yas >= 14) << endl;
cout << "Cift mi? " << (yas % 2 == 0) << endl;
cout << "18 degil mi? " << (yas != 18) << endl;`},faq:[{q:"JavaScript'te neden == yerine === (üç eşittir) öneriliyor?",a:`JavaScript'te == otomatik tip dönüşümü yapar, yani "5" == 5 True döner! === ise hem değerin hem de veri tipinin aynı olmasını ister ("5" === 5 -> false). Daha güvenli kod için JS'te === kullanılır.`},{q:"Metinleri de < ve > ile karşılaştırabilir miyiz?",a:'Evet! Bilgisayarlar metinleri alfabetik (ASCII/Unicode) sırasına göre karşılaştırır: "Ali" < "Zeynep" True döner. Ama dikkat: büyük harflerin kodu küçük harflerden küçüktür ("Z" < "a" True çıkar)!'},{q:"Neden 0 sayısı çift sayı kabul edilir?",a:"Matematikte 2'ye kalansız bölünen her tam sayı çifttir: 0 % 2 == 0 olduğu için bilgisayar da 0'ı çift olarak değerlendirir!"}],exercises:[{id:"u2-l1-e1",type:"predict",prompt:"Bu üç Python karşılaştırması sırayla hangi sonuçları üretir?",codeSnippet:`x = 10
print(x == 10)
print(x != 10)
print(x > 15)`,options:[`True
False
False`,`True
True
False`,`False
True
False`,`10
0
False`],correctAnswer:`True
False
False`,hint:"x değeri 10. 10 == 10 doğru, 10 != 10 yanlış, 10 > 15 yanlıştır.",explanation:"== eşitliği, != eşit olmamayı, > büyüklüğü kontrol eder. Sonuçlar sırayla True, False, False olur."},{id:"u2-l1-e2",type:"fill",prompt:"yas = 15 olduğunda ekrana True yazması için hangi operatör gelmeli?",codeSnippet:`yas = 15
print(yas ___ 15)`,options:[">=",">","!=","<"],correctAnswer:">=",hint:"15, 15'ten büyük değildir ama 15'e büyük VEYA eşittir!",explanation:">= (büyük veya eşit) operatörü iki değer birbirine eşit olduğunda da True döndürür."},{id:"u2-l1-e3",type:"code",storyNote:"Çift sayı sensörü yazıyoruz!",prompt:"Hazır gelen sayi değişkeni çift ise True (JS/C++'ta true), tek ise False (false) yazdır. (İpucu: 2'ye bölümünden kalan 0 mı?)",starterCode:`# sayi değişkeni testlerden hazır geliyor
# Çift ise True, tek ise False yazdır:
`,starterCodeByLang:{python:`# sayi değişkeni testlerden hazır geliyor
# Çift ise True, tek ise False yazdır:
`,csharp:`// sayi değişkeni testlerden hazır geliyor
// Çift ise True, tek ise False yazdır:
`,javascript:`// sayi değişkeni testlerden hazır geliyor
// Çift ise true, tek ise false yazdır:
`,cpp:`// sayi değişkeni testlerden hazır geliyor
// Çift ise true, tek ise false yazdır:
`},language:"python",tests:[{description:"sayi=24 (çift) için True yazdırmalı",presetVars:{sayi:24},expectedOutput:"True"},{description:"sayi=17 (tek) için False yazdırmalı",presetVars:{sayi:17},expectedOutput:"False"},{description:"sayi=0 (çift) için True yazdırmalı",presetVars:{sayi:0},expectedOutput:"True"}],hint:"Python: print(sayi % 2 == 0) · C#: Console.WriteLine(sayi % 2 == 0); · JS: console.log(sayi % 2 === 0);",explanation:"Süper! sayi % 2 == 0 ifadesi çift sayılarda True, tek sayılarda False üretir."}]},{id:"u2-l2",unitId:"unit-2",title:"if ve else Kapıları",subtitle:"Koşula göre farklı yollara sap",icon:"🚪",xpReward:55,durationMin:7,conceptSummary:"if bloğu koşul True olduğunda, else bloğu ise koşul False olduğunda çalışır. Python'da iki altın kuralı asla unutma: (1) if ve else satırlarının sonuna iki nokta (:) koy, (2) içindeki komutları 4 boşluk (Tab) içeri girintile! C#, JS ve C++'ta ise bloklar süslü parantez { ... } ile çevrilir.",cheatCode:`can = 20
if can > 0:
    print("Oyuna Devam!")
else:
    print("Oyun Bitti!")`,cheatCodeByLang:{python:`can = 20
if can > 0:
    print("Oyuna Devam!")
else:
    print("Oyun Bitti!")`,csharp:`int can = 20;
if (can > 0) {
    Console.WriteLine("Oyuna Devam!");
} else {
    Console.WriteLine("Oyun Bitti!");
}`,javascript:`let can = 20;
if (can > 0) {
    console.log("Oyuna Devam!");
} else {
    console.log("Oyun Bitti!");
}`,cpp:`int can = 20;
if (can > 0) {
    cout << "Oyuna Devam!" << endl;
} else {
    cout << "Oyun Bitti!" << endl;
}`},lectureSlides:[{title:"Yol Ayrımı: Program Artık Düşünüyor!",emoji:"🚪",story:"Şimdiye kadar kodlarımız tren rayı gibi hep dümdüz aşağı aktı. if ve else ile programa bir yol ayrımı ekliyoruz: Şart doğruysa sol kapıdan, yanlışsa sağ kapıdan geç!",analogy:'Okul sabahı pencereden bakarsın: "Yağmur yağıyor mu?" EVET ise şemsiye al (if), HAYIR ise güneş gözlüğü tak (else). Aynı anda ikisini birden çalıştırmazsın!',hocaQuote:`Python'da girinti (4 boşluk) süs değildir, bizzat kodun kendisidir! Girintiyi bozarsan Python hemen "IndentationError!" diye düdüğü çalar! 🏁`,codeByLang:{python:`enerji = 20
if enerji >= 50:
    print("Saldır!")
else:
    print("Şarj Ol!")`,csharp:`int enerji = 20;
if (enerji >= 50) {
    Console.WriteLine("Saldır!");
} else {
    Console.WriteLine("Şarj Ol!");
}`,javascript:`let enerji = 20;
if (enerji >= 50) {
    console.log("Saldır!");
} else {
    console.log("Şarj Ol!");
}`,cpp:`int enerji = 20;
if (enerji >= 50) {
    cout << "Saldır!" << endl;
} else {
    cout << "Şarj Ol!" << endl;
}`},memoryTrace:[{stepLabel:"Adım 1: Enerji Yüklendi",codeLine:"enerji = 20",vars:{enerji:"20"},output:"",note:"Robotun enerji kutusunda 20 var."},{stepLabel:"Adım 2: if Kapısı Test Edildi",codeLine:"if enerji >= 50:",vars:{enerji:"20",kosul:"20 >= 50 -> False"},output:"",note:'Koşul False çıktı! Bu yüzden "Saldır!" satırı tamamen atlanıyor.'},{stepLabel:"Adım 3: else Kapısına Girildi",codeLine:'    print("Şarj Ol!")',vars:{enerji:"20",aktif_blok:"else"},output:"Şarj Ol!",note:'Koşul yanlış olduğu için else bloğu devreye girdi ve "Şarj Ol!" yazdı.'}]},{title:"Python Girintisi vs C#/JS/C++ Süslü Parantezi",emoji:"🧱",story:"Bir if bloğunun içinde 1 değil 5 satır komut olabilir. Bilgisayar hangi satırların if'e ait olduğunu nasıl anlar? Python boşluk sayısına (girinti) bakar; C#, JavaScript ve C++ ise { ile } arasına bakar!",analogy:"Süslü parantezler { } bir odanın duvarları gibidir; Python'da ise duvar yerine tüm eşyaları 4 adım sağa hizalamışsın gibi düşün!",hocaQuote:"if bloğunun dışındaki (girintisiz) satırlar, koşul ne olursa olsun HER ZAMAN çalışır. Girinti seviyesini kartal gözüyle takip et! 🦅",rookieMistake:{bad:`if sifre = "kod123"
print("Giriş Tamam")`,good:`if sifre == "kod123":
    print("Giriş Tamam")`,why:"Üç klasik hata bir arada: = yerine == olmalı, satır sonunda : olmalı ve içteki komut 4 boşluk girintili olmalı!"},codeByLang:{python:`puan = 80
if puan >= 50:
    print("Tebrikler!")
    print("Sınıfı geçtin!")
print("Karne hazır.")  # Her durumda çalışır`,csharp:`int puan = 80;
if (puan >= 50) {
    Console.WriteLine("Tebrikler!");
    Console.WriteLine("Sınıfı geçtin!");
}
Console.WriteLine("Karne hazır.");`,javascript:`let puan = 80;
if (puan >= 50) {
    console.log("Tebrikler!");
    console.log("Sınıfı geçtin!");
}
console.log("Karne hazır.");`,cpp:`int puan = 80;
if (puan >= 50) {
    cout << "Tebrikler!" << endl;
    cout << "Sinifi gectin!" << endl;
}
cout << "Karne hazir." << endl;`}}],tryItCode:{python:`# Robotun enerjisini değiştirip hangi kapıdan geçtiğini gör!
enerji = 35
if enerji >= 50:
    print("Tam güç! Saldır!")
else:
    print("Enerji düşük, şarj istasyonuna git!")`,csharp:`// Robotun enerjisini değiştirip hangi kapıdan geçtiğini gör!
int enerji = 35;
if (enerji >= 50) {
    Console.WriteLine("Tam güç! Saldır!");
} else {
    Console.WriteLine("Enerji düşük, şarj istasyonuna git!");
}`,javascript:`// Robotun enerjisini değiştirip hangi kapıdan geçtiğini gör!
let enerji = 35;
if (enerji >= 50) {
    console.log("Tam güç! Saldır!");
} else {
    console.log("Enerji düşük, şarj istasyonuna git!");
}`,cpp:`// Robotun enerjisini değiştirip hangi kapıdan geçtiğini gör!
int enerji = 35;
if (enerji >= 50) {
    cout << "Tam guc! Saldir!" << endl;
} else {
    cout << "Enerji dusuk, sarj istasyonuna git!" << endl;
}`},faq:[{q:"Her if bloğunun yanında mutlaka else olmak zorunda mı?",a:'Hayır! Sadece koşul doğruysa bir şey yapmak istiyorsan (örneğin can <= 0 ise "Oyun Bitti" yazmak) tek başına if yeterlidir. else isteğe bağlıdır.'},{q:"Neden Python { } yerine boşluk (indentation) kullanmayı seçmiş?",a:"Python'un yaratıcısı Guido van Rossum, yazılımcıların zaten kodu okumak için girintilediğini fark etti. Hem { } hem girinti yazmak yerine tek bir kural koydu; böylece tüm Python kodları temiz ve düzenli görünür!"},{q:"else satırının yanına koşul yazabilir miyim (else x < 5:)?",a:'Hayır! else "yukarıdakilerin hiçbiri tutmadıysa kalan her şey" demektir, bu yüzden yanına koşul almaz. İkinci bir koşul yazmak istediğinde bir sonraki dersteki elif / else if kullanılır!'}],exercises:[{id:"u2-l2-e1",type:"predict",prompt:"Robotun enerjisi 20. Hangi blok çalışır?",codeSnippet:`enerji = 20
if enerji >= 50:
    print("Saldır!")
else:
    print("Şarj Ol!")`,codeSnippetByLang:{python:`enerji = 20
if enerji >= 50:
    print("Saldır!")
else:
    print("Şarj Ol!")`,csharp:`int enerji = 20;
if (enerji >= 50) {
    Console.WriteLine("Saldır!");
} else {
    Console.WriteLine("Şarj Ol!");
}`,javascript:`let enerji = 20;
if (enerji >= 50) {
    console.log("Saldır!");
} else {
    console.log("Şarj Ol!");
}`,cpp:`int enerji = 20;
if (enerji >= 50) {
    cout << "Saldır!" << endl;
} else {
    cout << "Şarj Ol!" << endl;
}`},options:["Şarj Ol!","Saldır!",`Saldır!
Şarj Ol!`,"Hiçbir şey yazmaz"],correctAnswer:"Şarj Ol!",hint:"20 >= 50 koşulu False olduğu için if atlanır ve else çalışır.",explanation:'Koşul False çıktığında if bloğu atlanır, doğrudan else bloğundaki "Şarj Ol!" çalışır.'},{id:"u2-l2-e2",type:"parsons",prompt:'Puan 50 veya üstüyse "Geçti", değilse "Tekrar Dene" yazan if/else bloğunu sıraya diz:',parsonsBlocks:["else:",'    print("Geçti")','    print("Tekrar Dene")',"if puan >= 50:"],parsonsOrder:["if puan >= 50:",'    print("Geçti")',"else:",'    print("Tekrar Dene")'],hint:"Önce if ve onun girintili komutu, ardından else ve onun girintili komutu gelir.",explanation:"Harika! Python'da blokların başlangıcını : işareti, içindeki satırları ise girinti belirler."},{id:"u2-l2-e3",type:"debug",storyNote:"Güvenlik kapısı kodunda klasik bir çömez hatası gizlenmiş!",prompt:'Şifre kontrol kodundaki sözdizimi/karşılaştırma hatasını düzelt ki "Giriş Başarılı!" yazsın.',starterCode:`sifre = "kod123"
# İki hata var: eşitlik kontrolü ve satır sonu!
if sifre = "kod123"
    print("Giriş Başarılı!")`,starterCodeByLang:{python:`sifre = "kod123"
# İki hata var: eşitlik kontrolü ve satır sonu!
if sifre = "kod123"
    print("Giriş Başarılı!")`,csharp:`string sifre = "kod123";
// Hata: yanlış karşılaştırma operatörü (!= yerine == olmalı):
if (sifre != "kod123") {
    Console.WriteLine("Giriş Başarılı!");
}`,javascript:`let sifre = "kod123";
// Hata: yanlış karşılaştırma operatörü (!== yerine === / == olmalı):
if (sifre != "kod123") {
    console.log("Giriş Başarılı!");
}`,cpp:`string sifre = "kod123";
// Hata: yanlış karşılaştırma operatörü (!= yerine == olmalı):
if (sifre != "kod123") {
    cout << "Giriş Başarılı!" << endl;
}`},language:"python",tests:[{description:'Şifre doğruysa "Giriş Başarılı!" yazdırmalı',expectedOutput:"Giriş Başarılı!",mustInclude:["=="]}],hint:"Karşılaştırma için == kullan! Python'da if satırının sonuna : eklemeyi unutma.",explanation:"Bravo! = atama yapar, == karşılaştırır. Güvenlik kapısı artık kusursuz çalışıyor."}]},{id:"u2-l3",unitId:"unit-2",title:"elif Merdiveni",subtitle:"İkiden fazla seçeneği sırayla kontrol et",icon:"🪜",xpReward:60,durationMin:7,conceptSummary:`Bazen Evet/Hayır yetmez, 3 veya daha fazla durum gerekir! Python'da "değilse eğer" anlamına gelen elif, C#/JS/C++'ta else if kullanılır. Program yukarıdan aşağıya İLK True olan bloğu çalıştırır ve merdivenin geri kalan dallarını tamamen atlar!`,cheatCode:`if puan >= 85:
    print("S Seviye")
elif puan >= 60:
    print("A Seviye")
else:
    print("B Seviye")`,cheatCodeByLang:{python:`if puan >= 85:
    print("S Seviye")
elif puan >= 60:
    print("A Seviye")
else:
    print("B Seviye")`,csharp:`if (puan >= 85) {
    Console.WriteLine("S Seviye");
} else if (puan >= 60) {
    Console.WriteLine("A Seviye");
} else {
    Console.WriteLine("B Seviye");
}`,javascript:`if (puan >= 85) {
    console.log("S Seviye");
} else if (puan >= 60) {
    console.log("A Seviye");
} else {
    console.log("B Seviye");
}`,cpp:`if (puan >= 85) {
    cout << "S Seviye" << endl;
} else if (puan >= 60) {
    cout << "A Seviye" << endl;
} else {
    cout << "B Seviye" << endl;
}`},lectureSlides:[{title:"Çoklu Seçenekler: İlk Doğru Kapıdan Çık!",emoji:"🪜",story:'Bir turnuvada sadece "Kazandı / Kaybetti" yoktur: Altın, Gümüş, Bronz madalya vardır! elif (else if) merdiveni koşulları yukarıdan aşağı tek tek dener; İLK tutan basamakta durur ve aşağıdakilere hiç bakmaz.',analogy:"Otomat makinesine attığın bozuk para önce en küçük delikten geçmeye çalışır; uymazsa bir sonrakine gider. İlk uyduğu bölmeye düştüğü an yolculuk biter!",hocaQuote:'Çok önemli taktik: Merdivende koşulları hep BÜYÜKTEN KÜÇÜĞE (veya küçükten büyüğe) sırala! 95 puanı önce ">= 60" ile test edersen Altın yerine Gümüş alır, çocuk ağlar! 😂',codeByLang:{python:`puan = 92
if puan >= 85:
    print("Altın")
elif puan >= 60:
    print("Gümüş")
else:
    print("Bronz")`,csharp:`int puan = 92;
if (puan >= 85) {
    Console.WriteLine("Altın");
} else if (puan >= 60) {
    Console.WriteLine("Gümüş");
} else {
    Console.WriteLine("Bronz");
}`,javascript:`let puan = 92;
if (puan >= 85) {
    console.log("Altın");
} else if (puan >= 60) {
    console.log("Gümüş");
} else {
    console.log("Bronz");
}`,cpp:`int puan = 92;
if (puan >= 85) {
    cout << "Altın" << endl;
} else if (puan >= 60) {
    cout << "Gümüş" << endl;
} else {
    cout << "Bronz" << endl;
}`},memoryTrace:[{stepLabel:"Adım 1: Sıcaklık Ölçüldü",codeLine:"sicaklik = 22",vars:{sicaklik:"22"},output:"",note:"Termometre 22 dereceyi okudu."},{stepLabel:"Adım 2: 1. Basamak (if)",codeLine:"if sicaklik < 10:",vars:{sicaklik:"22",test1:"22 < 10 -> False"},output:"",note:"22 < 10 yanlış! Bir sonraki elif basamağına geçiliyor."},{stepLabel:"Adım 3: 2. Basamak (elif)",codeLine:"elif sicaklik < 25:",vars:{sicaklik:"22",test2:"22 < 25 -> True"},output:"Ilık",note:'22 < 25 doğru! "Ilık" yazdırıldı ve else bloğu tamamen atlandı.'}]},{title:"İki Ayrı if ile if-elif Arasındaki Dev Fark!",emoji:"⚠️",story:"Alt alta iki bağımsız if yazarsan bilgisayar ikisini de ayrı ayrı kontrol eder — yani İKİSİ BİRDEN çalışabilir! Oysa if + elif zincirinde sadece BİR tek dal çalışabilir.",analogy:'İki ayrı if = "Açsan burger al" VE "Susadıysan su al" (ikisini de alabilirsin). if-elif = "Altın, Gümüş veya Bronz madalyadan SADECE BİRİNİ seç".',hocaQuote:'Birbirini dışlayan kategorilerde (not harfi, madalya, mevsim) daima elif kullan; aksi halde 95 alan öğrenciye hem "Altın" hem "Gümüş" verirsin!',rookieMistake:{bad:`puan = 95
if puan >= 60:
    print("Gümüş")  # 95 burada yakalandı!
elif puan >= 85:
    print("Altın")  # Buraya HİÇ ulaşılamaz!`,good:`puan = 95
if puan >= 85:
    print("Altın")  # Önce en sıkı/büyük şart!
elif puan >= 60:
    print("Gümüş")`,why:'elif merdiveninde ilk True olan dal kazanır. Daha geniş olan (>= 60) üste yazılırsa >= 85 dalı "ölü kod" (dead code) haline gelir!'},codeByLang:{python:`not_degeri = 75
if not_degeri >= 85:
    print("Pekiyi")
elif not_degeri >= 70:
    print("İyi")
elif not_degeri >= 50:
    print("Orta")
else:
    print("Geliştirilmeli")`,csharp:`int notDegeri = 75;
if (notDegeri >= 85) { Console.WriteLine("Pekiyi"); }
else if (notDegeri >= 70) { Console.WriteLine("İyi"); }
else if (notDegeri >= 50) { Console.WriteLine("Orta"); }
else { Console.WriteLine("Geliştirilmeli"); }`,javascript:`let notDegeri = 75;
if (notDegeri >= 85) console.log("Pekiyi");
else if (notDegeri >= 70) console.log("İyi");
else if (notDegeri >= 50) console.log("Orta");
else console.log("Geliştirilmeli");`,cpp:`int notDegeri = 75;
if (notDegeri >= 85) { cout << "Pekiyi" << endl; }
else if (notDegeri >= 70) { cout << "İyi" << endl; }
else if (notDegeri >= 50) { cout << "Orta" << endl; }
else { cout << "Geliştirilmeli" << endl; }`}}],tryItCode:{python:`# Puanı değiştir (95, 72, 40) ve madalyanı gör!
puan = 72
if puan >= 85:
    print("🥇 Altın Madalya!")
elif puan >= 60:
    print("🥈 Gümüş Madalya!")
else:
    print("🥉 Bronz Madalya!")`,csharp:`// Puanı değiştir (95, 72, 40) ve madalyanı gör!
int puan = 72;
if (puan >= 85) {
    Console.WriteLine("🥇 Altın Madalya!");
} else if (puan >= 60) {
    Console.WriteLine("🥈 Gümüş Madalya!");
} else {
    Console.WriteLine("🥉 Bronz Madalya!");
}`,javascript:`// Puanı değiştir (95, 72, 40) ve madalyanı gör!
let puan = 72;
if (puan >= 85) {
    console.log("🥇 Altın Madalya!");
} else if (puan >= 60) {
    console.log("🥈 Gümüş Madalya!");
} else {
    console.log("🥉 Bronz Madalya!");
}`,cpp:`// Puanı değiştir (95, 72, 40) ve madalyanı gör!
int puan = 72;
if (puan >= 85) {
    cout << "Altin Madalya!" << endl;
} else if (puan >= 60) {
    cout << "Gumus Madalya!" << endl;
} else {
    cout << "Bronz Madalya!" << endl;
}`},faq:[{q:"Bir if zincirinde en fazla kaç tane elif kullanabilirim?",a:"Teknik olarak sınırsız! Ama 6-7 taneden fazla elif olduysa kod okuması zorlaşır; o zaman sözlük (dictionary) eşleme veya switch/match yapıları çok daha temiz olur."},{q:'Python neden "else if" yerine "elif" kısaltmasını icat etmiş?',a:`Python'un girinti tabanlı yapısında "else: if ..." yazmak her seferinde kodu sağa kaydırıp merdiven gibi uzatırdı. "elif" tek kelimede hem kısa hem düz hizalı kalır!`},{q:"Hiçbir if veya elif tutmazsa ve else de yoksa ne olur?",a:"Program hata vermez! Sadece tüm dalları sessizce atlar ve if zincirinden sonraki satırdan çalışmaya devam eder."}],exercises:[{id:"u2-l3-e1",type:"predict",prompt:"Sıcaklık 22 derece. Termometre ekrana ne yazar?",codeSnippet:`sicaklik = 22
if sicaklik < 10:
    print("Soğuk")
elif sicaklik < 25:
    print("Ilık")
else:
    print("Sıcak")`,codeSnippetByLang:{python:`sicaklik = 22
if sicaklik < 10:
    print("Soğuk")
elif sicaklik < 25:
    print("Ilık")
else:
    print("Sıcak")`,csharp:`int sicaklik = 22;
if (sicaklik < 10) { Console.WriteLine("Soğuk"); }
else if (sicaklik < 25) { Console.WriteLine("Ilık"); }
else { Console.WriteLine("Sıcak"); }`,javascript:`let sicaklik = 22;
if (sicaklik < 10) console.log("Soğuk");
else if (sicaklik < 25) console.log("Ilık");
else console.log("Sıcak");`,cpp:`int sicaklik = 22;
if (sicaklik < 10) { cout << "Soğuk" << endl; }
else if (sicaklik < 25) { cout << "Ilık" << endl; }
else { cout << "Sıcak" << endl; }`},options:["Ilık","Soğuk","Sıcak",`Ilık
Sıcak`],correctAnswer:"Ilık",hint:"22 < 10 False, bir sonraki elif olan 22 < 25 True!",explanation:'İlk koşul False, ikinci koşul (22 < 25) True olduğu için "Ilık" yazdırılır ve else atlanır.'},{id:"u2-l3-e2",type:"fill",prompt:"Python'da ikinci koşulu eklemek için hangi anahtar kelime kullanılır?",codeSnippet:`if puan >= 85:
    print("S")
___ puan >= 60:
    print("A")
else:
    print("B")`,options:["elif","else if","elseif","or if"],correctAnswer:"elif",hint:`Python'da "else if" kısaltılarak tek kelime yapılır.`,explanation:"Python'da ikinci ve sonraki koşullar için her zaman elif anahtar kelimesi kullanılır."},{id:"u2-l3-e3",type:"code",storyNote:"Turnuva madalya dağıtım sistemini kodla!",prompt:'Hazır gelen puan değişkeni 85 ve üzeriyse "Altın", 60 ve üzeriyse "Gümüş", aksi halde "Bronz" yazdır.',starterCode:`# puan değişkeni testlerden hazır geliyor
# if / elif / else kullanarak madalyayı yazdır:
`,starterCodeByLang:{python:`# puan değişkeni testlerden hazır geliyor
# if / elif / else kullanarak madalyayı yazdır:
`,csharp:`// puan değişkeni testlerden hazır geliyor
// if / else if / else kullanarak madalyayı yazdır:
`,javascript:`// puan değişkeni testlerden hazır geliyor
// if / else if / else kullanarak madalyayı yazdır:
`,cpp:`// puan değişkeni testlerden hazır geliyor
// if / else if / else kullanarak madalyayı yazdır:
`},language:"python",tests:[{description:'puan=92 için "Altın" yazdırmalı',presetVars:{puan:92},expectedOutput:"Altın",mustInclude:["elif"]},{description:'puan=70 için "Gümüş" yazdırmalı',presetVars:{puan:70},expectedOutput:"Gümüş"},{description:'puan=40 için "Bronz" yazdırmalı',presetVars:{puan:40},expectedOutput:"Bronz"}],hint:'if puan >= 85 -> "Altın", elif/else if puan >= 60 -> "Gümüş", else -> "Bronz"!',explanation:"Mükemmel! Merdivende koşulları büyükten küçüğe sıralamak temiz ve hatasız sonuç verir."}]},{id:"u2-l4",unitId:"unit-2",title:"and, or, not Mantığı",subtitle:"Birden çok koşulu tek kapıda birleştir",icon:"🧠",xpReward:70,durationMin:8,conceptSummary:`Mantık operatörleri birden fazla koşulu birleştirir: and (&&) "VE" demektir — her iki taraf da True ise True olur. or (||) "VEYA" demektir — en az biri True ise True olur. not (!) "DEĞİL" demektir — True'yu False, False'u True yapar!`,cheatCode:`if yas >= 14 and uye:
    print("Kayıt Tamam")
if anahtar or sifre_dogru:
    print("Kapı Açıldı")
if not kilitli:
    print("İçeri Gir")`,cheatCodeByLang:{python:`if yas >= 14 and uye:
    print("Kayıt Tamam")
if anahtar or sifre_dogru:
    print("Kapı Açıldı")
if not kilitli:
    print("İçeri Gir")`,csharp:`if (yas >= 14 && uye) { Console.WriteLine("Kayıt Tamam"); }
if (anahtar || sifreDogru) { Console.WriteLine("Kapı Açıldı"); }
if (!kilitli) { Console.WriteLine("İçeri Gir"); }`,javascript:`if (yas >= 14 && uye) console.log("Kayıt Tamam");
if (anahtar || sifreDogru) console.log("Kapı Açıldı");
if (!kilitli) console.log("İçeri Gir");`,cpp:`if (yas >= 14 && uye) { cout << "Kayıt Tamam" << endl; }
if (anahtar || sifreDogru) { cout << "Kapı Açıldı" << endl; }
if (!kilitli) { cout << "İçeri Gir" << endl; }`},lectureSlides:[{title:"Mantık Kapıları: VE (and/&&), VEYA (or/||), DEĞİL (not/!)",emoji:"🧠",story:"Gerçek hayatta kararlar nadiren tek şarta bağlıdır. Bir kasanın açılması için HEM şifre HEM parmak izi gerekir (and). Eve girmek için ise anahtar VEYA yedek kart yeterlidir (or).",analogy:"and (&&) iki seri bağlı elektrik anahtarı gibidir — lambanın yanması için İKİSİ DE kapalı olmalı! or (||) paralel iki anahtardır — BİRİ bile kapansa ışık yanar!",hocaQuote:"Python İngilizce gibi and/or/not yazar; C#, JS ve C++ ise simge sever: && (and), || (or), ! (not). İki dil ailesini de okuyan süper yazılımcı olur! 💪",codeByLang:{python:`can = 10
kalkan = True
if can > 0 and kalkan:
    print("Tam Güç!")`,csharp:`int can = 10;
bool kalkan = true;
if (can > 0 && kalkan) {
    Console.WriteLine("Tam Güç!");
}`,javascript:`let can = 10;
let kalkan = true;
if (can > 0 && kalkan) {
    console.log("Tam Güç!");
}`,cpp:`int can = 10;
bool kalkan = true;
if (can > 0 && kalkan) {
    cout << "Tam Güç!" << endl;
}`},memoryTrace:[{stepLabel:"Adım 1: Değerler Okundu",codeLine:"yas = 15; uye = True",vars:{yas:"15",uye:"True"},output:"",note:"Ziyaretçi 15 yaşında ve kulüp üyesi."},{stepLabel:"Adım 2: Sol Koşul Testi",codeLine:"yas >= 14  ->  True",vars:{yas:"15",uye:"True",sol:"True"},output:"",note:"15 >= 14 doğru! and olduğu için sağ tarafa da bakmamız şart."},{stepLabel:"Adım 3: Sağ Koşul & Birleştirme",codeLine:"True and True  ->  True",vars:{sol:"True",sag:"True",sonuc:"True"},output:"Hoş Geldin",note:'İki taraf da True olduğu için kapı açıldı ve "Hoş Geldin" yazıldı!'}]},{title:"Kısa Devre Sihri (Short-Circuiting) & Yaygın Tuzak",emoji:"⚡",story:`Bilgisayarlar tembel ama akıllıdır! "False and ..." gördüğünde sağ tarafa HİÇ BAKMAZ çünkü sonuç zaten kesin False'tur. "True or ..." gördüğünde de sağ tarafa bakmaz çünkü sonuç zaten True'dur!`,analogy:'Bir lunapark görevlisi "Boyun 140 cm üstü mü VE biletin var mı?" diye sorarken boyunun 120 cm olduğunu görürse biletini sormaya bile gerek duymaz!',hocaQuote:"Kısa devre sayesinde if sayi != 0 and 100 / sayi > 5: yazdığında sayi 0 olsa bile program sıfıra bölme hatasından kurtulur! Profesyonel numara! 🎩",rookieMistake:{bad:'if gun == "Cumartesi" or "Pazar":  # HEP True çıkar!!',good:'if gun == "Cumartesi" or gun == "Pazar":',why:'Bilgisayar "Pazar" boş olmayan bir metin olduğu için onu tek başına True sayar! Her iki tarafta da değişkeni açıkça karşılaştırmalısın.'},codeByLang:{python:`kilitli = False
if not kilitli:
    print("Hazine sandığı açıldı!")`,csharp:`bool kilitli = false;
if (!kilitli) {
    Console.WriteLine("Hazine sandığı açıldı!");
}`,javascript:`let kilitli = false;
if (!kilitli) {
    console.log("Hazine sandığı açıldı!");
}`,cpp:`bool kilitli = false;
if (!kilitli) {
    cout << "Hazine sandigi acildi!" << endl;
}`}}],tryItCode:{python:`# VIP Kulüp Kapısı simülasyonu — değerleri değiştirip dene!
yas = 15
uye = True
davetiye = False

if (yas >= 14 and uye) or davetiye:
    print("🎉 KodArena VIP Salona Hoş Geldin!")
else:
    print("🚫 Giriş izni yok.")`,csharp:`// VIP Kulüp Kapısı simülasyonu — değerleri değiştirip dene!
int yas = 15;
bool uye = true;
bool davetiye = false;

if ((yas >= 14 && uye) || davetiye) {
    Console.WriteLine("🎉 KodArena VIP Salona Hoş Geldin!");
} else {
    Console.WriteLine("🚫 Giriş izni yok.");
}`,javascript:`// VIP Kulüp Kapısı simülasyonu — değerleri değiştirip dene!
let yas = 15;
let uye = true;
let davetiye = false;

if ((yas >= 14 && uye) || davetiye) {
    console.log("🎉 KodArena VIP Salona Hoş Geldin!");
} else {
    console.log("🚫 Giriş izni yok.");
}`,cpp:`// VIP Kulüp Kapısı simülasyonu — değerleri değiştirip dene!
int yas = 15;
bool uye = true;
bool davetiye = false;

if ((yas >= 14 && uye) || davetiye) {
    cout << "KodArena VIP Salona Hos Geldin!" << endl;
} else {
    cout << "Giris izni yok." << endl;
}`},faq:[{q:"and ve or aynı satırda olursa hangisi önce hesaplanır?",a:"Tıpkı çarpmanın toplamadan önce gelmesi gibi: önce not (!), sonra and (&&), en son or (||) çalışır! Yine de karışıklığı sıfırlamak için her zaman parantez kullan: (a and b) or c."},{q:"De Morgan Yasası nedir, neden yazılımcılar bayılır?",a:'not (A and B) == (not A) or (not B) demektir! Örneğin "hem zengin hem ünlü değil" demek "ya zengin değil ya da ünlü değil" demektir. Karmaşık koşulları sadeleştirmekte süper işe yarar!'},{q:"if uye == True: yazmak yerine neden if uye: yazıyoruz?",a:'uye değişkeni zaten True veya False tutar! uye == True diye tekrar sormak "Doğru, doğruya eşit mi?" diye sormak gibidir. if uye: hem daha kısa hem daha temizdir!'}],exercises:[{id:"u2-l4-e1",type:"predict",prompt:"and ve or farkını yakala! Python çıktısı ne olur?",codeSnippet:`anahtar = True
sifre_dogru = False
print(anahtar and sifre_dogru)
print(anahtar or sifre_dogru)`,options:[`False
True`,`True
True`,`True
False`,`False
False`],correctAnswer:`False
True`,hint:"and ikisinin de True olmasını ister; or için tek bir True yeterlidir.",explanation:"True and False -> False olur çünkü ikisi birden doğru değil. True or False -> True olur çünkü biri doğru!"},{id:"u2-l4-e2",type:"fill",prompt:"Yaşı 14+ olanlar VEYA veli izni olanlar turnuvaya katılabilsin. Boşluğa ne gelir?",codeSnippet:`if yas >= 14 ___ veli_izni:
    print("Turnuvaya Katıl!")`,options:["or","and","not","=="],correctAnswer:"or",hint:"İki şarttan sadece birinin sağlanması yeterli!",explanation:"İki koşuldan en az birinin sağlanması yettiğinde or (VEYA) operatörünü kullanırız."},{id:"u2-l4-e3",type:"debug",storyNote:"Kalkan sisteminde kritik bir mantık hatası var!",prompt:'Hem can > 0 HEM DE kalkan True ise "Tam Güç", aksi halde "Dikkat!" yazmalı. Mantık operatörünü düzelt.',starterCode:`# can ve kalkan değişkenleri testlerden hazır geliyor
if can > 0 or kalkan:
    print("Tam Güç")
else:
    print("Dikkat!")`,starterCodeByLang:{python:`# can ve kalkan değişkenleri testlerden hazır geliyor
if can > 0 or kalkan:
    print("Tam Güç")
else:
    print("Dikkat!")`,csharp:`// can ve kalkan değişkenleri testlerden hazır geliyor
if (can > 0 || kalkan) {
    Console.WriteLine("Tam Güç");
} else {
    Console.WriteLine("Dikkat!");
}`,javascript:`// can ve kalkan değişkenleri testlerden hazır geliyor
if (can > 0 || kalkan) {
    console.log("Tam Güç");
} else {
    console.log("Dikkat!");
}`,cpp:`// can ve kalkan değişkenleri testlerden hazır geliyor
if (can > 0 || kalkan) {
    cout << "Tam Güç" << endl;
} else {
    cout << "Dikkat!" << endl;
}`},language:"python",tests:[{description:'can=10, kalkan=True -> "Tam Güç"',presetVars:{can:10,kalkan:!0},expectedOutput:"Tam Güç",mustInclude:["and"]},{description:'can=0, kalkan=True -> "Dikkat!"',presetVars:{can:0,kalkan:!0},expectedOutput:"Dikkat!"},{description:'can=10, kalkan=False -> "Dikkat!"',presetVars:{can:10,kalkan:!1},expectedOutput:"Dikkat!"}],hint:"İki koşulun AYNI ANDA sağlanması için or (||) yerine and (&&) yazmalısın.",explanation:'Tam isabet! or kullanıldığında can 0 olsa bile kalkan True olduğu için "Tam Güç" yazıyordu. and (&&) bunu düzeltti.'},{id:"u2-l4-e4",type:"code",storyNote:"Bölüm 2 Final Görevi! Kodlama Kulübü VIP kapısı.",prompt:'Hazır gelen yas ve uye değişkenlerini kontrol et: yas 14 veya büyük VE uye True ise "Hoş Geldin", aksi halde "Giremez" yazdır.',starterCode:`# yas (sayı) ve uye (True/False) hazır geliyor
# Koşulu and ile kontrol edip sonucu yazdır:
`,starterCodeByLang:{python:`# yas (sayı) ve uye (True/False) hazır geliyor
# Koşulu and ile kontrol edip sonucu yazdır:
`,csharp:`// yas (int) ve uye (bool) hazır geliyor
// Koşulu && ile kontrol edip "Hoş Geldin" veya "Giremez" yazdır:
`,javascript:`// yas ve uye hazır geliyor
// Koşulu && ile kontrol edip "Hoş Geldin" veya "Giremez" yazdır:
`,cpp:`// yas ve uye hazır geliyor
// Koşulu && ile kontrol edip "Hoş Geldin" veya "Giremez" yazdır:
`},language:"python",tests:[{description:'yas=15, uye=True -> "Hoş Geldin"',presetVars:{yas:15,uye:!0},expectedOutput:"Hoş Geldin",mustInclude:["and"]},{description:'yas=12, uye=True -> "Giremez"',presetVars:{yas:12,uye:!0},expectedOutput:"Giremez"},{description:'yas=16, uye=False -> "Giremez"',presetVars:{yas:16,uye:!1},expectedOutput:"Giremez"}],hint:"Python: if yas >= 14 and uye: ... · C#/JS/C++: if (yas >= 14 && uye) { ... }",explanation:"Bölüm 2 tamamlandı! Karar Verici rozetini hak ettin — kodun artık düşünebiliyor!"}]}]},{id:"unit-3",order:3,level:"baslangic",title:"Bölüm 3: Sonsuz Çark",subtitle:"Aynı işi 100 kez elle yazma! Döngülerle bilgisayarı çalıştır.",themeColor:"from-indigo-600 to-slate-700",accentHex:"#8b5cf6",badgeId:"unit_3",lessons:[{id:"u3-l1",unitId:"unit-3",title:"for ve range() Motoru",subtitle:"Belirli sayıda tekrar eden güçlü döngüler",icon:"⚙️",xpReward:60,durationMin:7,conceptSummary:"for döngüsü bir işi istediğin kadar tekrarlar. Python'da range(5) -> 0,1,2,3,4 üretir. range(1, 5) -> 1,2,3,4 üretir (bitiş sayısı dahil DEĞİLDİR!). Üçüncü parametre adım miktarıdır: range(2, 10, 2) -> 2,4,6,8. C#, JS ve C++'ta ise klasik for (başlangıç; koşul; artış) yapısı kullanılır.",cheatCode:`for i in range(3):
    print("Tur:", i)        # 0, 1, 2

for i in range(1, 6):
    print(i)                # 1, 2, 3, 4, 5`,cheatCodeByLang:{python:`for i in range(3):
    print("Tur:", i)        # 0, 1, 2

for i in range(1, 6):
    print(i)                # 1, 2, 3, 4, 5`,csharp:`for (int i = 0; i < 3; i++) {
    Console.WriteLine($"Tur: {i}");
}
for (int i = 1; i <= 5; i++) {
    Console.WriteLine(i);
}`,javascript:`for (let i = 0; i < 3; i++) {
    console.log("Tur:", i);
}
for (let i = 1; i <= 5; i++) {
    console.log(i);
}`,cpp:`for (int i = 0; i < 3; i++) {
    cout << "Tur: " << i << endl;
}
for (int i = 1; i <= 5; i++) {
    cout << i << endl;
}`},lectureSlides:[{title:"Tembel Yazılımcının En Büyük İcadı: for Döngüsü!",emoji:"⚙️",story:"Ekrana 1'den 1000'e kadar sayıları yazdırman istense 1000 satır print() mi yazarsın? Tabii ki hayır! İyi bir yazılımcı 2 satır for döngüsü yazar, kahvesini yudumlar, işi işlemciye devreder!",analogy:'for döngüsü bir koşu pistinde "5 tur at!" komutu gibidir. Her turda sayaç (i) bir artar: 0. tur, 1. tur, 2. tur... Hedefe ulaşınca durur.',hocaQuote:`range(1, 5) yazdığında 5'in neden çıkmadığını soran herkese cevabım: "Başlangıç dahil, bitiş hariç!" 5'i görmek istiyorsan range(1, 6) yaz! 🎯`,codeByLang:{python:`for i in range(1, 5):
    print(i)   # 1, 2, 3, 4`,csharp:`for (int i = 1; i < 5; i++) {
    Console.WriteLine(i); // 1, 2, 3, 4
}`,javascript:`for (let i = 1; i < 5; i++) {
    console.log(i); // 1, 2, 3, 4
}`,cpp:`for (int i = 1; i < 5; i++) {
    cout << i << endl; // 1, 2, 3, 4
}`},memoryTrace:[{stepLabel:"Tur 1: i = 1",codeLine:"for i in range(1, 4): print(i)",vars:{i:"1",hedef:"< 4"},output:"1",note:"Döngü 1 ile başladı, 1 yazdırıldı."},{stepLabel:"Tur 2: i = 2",codeLine:"for i in range(1, 4): print(i)",vars:{i:"2",hedef:"< 4"},output:`1
2`,note:"Sayaç otomatik 1 arttı: i artık 2."},{stepLabel:"Tur 3: i = 3",codeLine:"for i in range(1, 4): print(i)",vars:{i:"3",hedef:"< 4"},output:`1
2
3`,note:"Son geçerli tur! i = 3 yazdırıldı."},{stepLabel:"Bitiş: i = 4 (Dur!)",codeLine:"range(1, 4) tamamlandı",vars:{i:"3 (bitti)",durum:"Döngüden çıkıldı"},output:`1
2
3`,note:"4 bitiş sınırı olduğu için dahil edilmedi ve döngü güvenle sona erdi!"}]},{title:"Adım Atla & Tersten Say! (step parametresi)",emoji:"🦘",story:"range(baslangic, bitis, adim) ile ikişer ikişer atlayabilir, hatta adım değerini negatif (-1) yaparak geri sayım bile yapabilirsin! C#, JS ve C++'ta ise i += 2 veya i-- yazarsın.",analogy:"Merdivenleri birer birer değil ikişer ikişer zıplayarak çıkmak gibi: 2, 4, 6, 8!",hocaQuote:`n sayısını DA dahil etmek istediğinde Python'da range(1, n + 1), C#/JS/C++'ta ise i <= n yaz! "1 eksik kaldı" hatasına (off-by-one) düşme! 😉`,rookieMistake:{bad:`n = 5
for i in range(1, n):   # 1, 2, 3, 4 -> 5 eksik!
    print(i)`,good:`n = 5
for i in range(1, n + 1):  # 1, 2, 3, 4, 5 -> Tam!
    print(i)`,why:"range() bitiş değerinin 1 eksiğinde durur. n sayısını da yazdırmak için üst sınırı n + 1 yapmalısın!"},codeByLang:{python:`for i in range(2, 10, 2):
    print(i)  # 2, 4, 6, 8`,csharp:`for (int i = 2; i < 10; i += 2) {
    Console.WriteLine(i);
}`,javascript:`for (let i = 2; i < 10; i += 2) {
    console.log(i);
}`,cpp:`for (int i = 2; i < 10; i += 2) {
    cout << i << endl;
}`}}],tryItCode:{python:`# Çarpım tablosu: 7'lerin katlarını yazdır!
for i in range(1, 6):
    print(f"7 x {i} = {7 * i}")`,csharp:`// Çarpım tablosu: 7'lerin katlarını yazdır!
for (int i = 1; i <= 5; i++) {
    Console.WriteLine($"7 x {i} = {7 * i}");
}`,javascript:"// Çarpım tablosu: 7'lerin katlarını yazdır!\nfor (let i = 1; i <= 5; i++) {\n    console.log(`7 x ${i} = ${7 * i}`);\n}",cpp:`// Çarpım tablosu: 7'lerin katlarını yazdır!
for (int i = 1; i <= 5; i++) {
    cout << "7 x " << i << " = " << 7 * i << endl;
}`},faq:[{q:`Neden bilgisayar biliminde range(0, 5) gibi 5'i hariç tutan "yarı-açık" aralık kullanılır?`,a:"Efsane bilgisayar bilimci Edsger Dijkstra bunu ünlü bir makaleyle açıklamıştır: (1) range(a, b) eleman sayısı tam olarak b - a olur (5 - 0 = 5), (2) bitişik iki aralık range(0, 5) ve range(5, 10) çakışmadan ve boşluk bırakmadan tam birleşir!"},{q:'Döngü değişkenine neden hep "i" adı veriliyor?',a:`"i" harfi "index" veya "iterator" (sayaç) kelimesinden gelir — 1950'lerde Fortran dilinden kalma bir gelenektir! İç içe döngülerde de sırayla i, j, k kullanılır.`},{q:"Python'daki range(1000000) bellekte 1 milyon sayı mı oluşturur?",a:"Hayır! range() çok zekidir (lazy evaluation): 1 milyon sayıyı RAM'e dizmez, sadece başlangıç, bitiş ve adımı aklında tutar ve her turda sıradaki sayıyı anlık üretir!"}],exercises:[{id:"u3-l1-e1",type:"predict",prompt:"range(1, 5) hangi sayıları üretir? Bitiş sayısına dikkat!",codeSnippet:`for i in range(1, 5):
    print(i)`,codeSnippetByLang:{python:`for i in range(1, 5):
    print(i)`,csharp:`for (int i = 1; i < 5; i++) {
    Console.WriteLine(i);
}`,javascript:`for (let i = 1; i < 5; i++) {
    console.log(i);
}`,cpp:`for (int i = 1; i < 5; i++) {
    cout << i << endl;
}`},options:[`1
2
3
4`,`1
2
3
4
5`,`0
1
2
3
4`,`1
5`],correctAnswer:`1
2
3
4`,hint:"Döngü 1'den başlar ve 5'ten küçük olduğu sürece (4'e kadar) çalışır.",explanation:"1'den başlayıp 5'ten hemen önce (4'te) durur: 1, 2, 3, 4."},{id:"u3-l1-e2",type:"fill",prompt:"Sadece 2, 4, 6, 8 yazdırmak için range() içindeki adım değeri kaç olmalı?",codeSnippet:`for i in range(2, 10, ___):
    print(i)`,options:["2","1","4","3"],correctAnswer:"2",hint:"Sayılar ikişer ikişer artıyor!",explanation:"range(2, 10, 2) başlangıç 2'den başlayıp 10'dan küçük kalana kadar 2'şer artar: 2, 4, 6, 8."},{id:"u3-l1-e3",type:"code",prompt:"for döngüsü kullanarak 1'den hazır gelen n sayısına kadar (n DAHİL!) tüm sayıları alt alta yazdır.",starterCode:`# n değişkeni testlerden hazır geliyor
# 1'den n'e kadar (n dahil) yazdır:
`,starterCodeByLang:{python:`# n değişkeni testlerden hazır geliyor
# 1'den n'e kadar (n dahil) yazdır:
`,csharp:`// n değişkeni testlerden hazır geliyor
// for döngüsüyle 1'den n'e kadar (n dahil) yazdır:
`,javascript:`// n değişkeni testlerden hazır geliyor
// for döngüsüyle 1'den n'e kadar (n dahil) yazdır:
`,cpp:`// n değişkeni testlerden hazır geliyor
// for döngüsüyle 1'den n'e kadar (n dahil) yazdır:
`},language:"python",tests:[{description:"n=4 için 1, 2, 3, 4 yazdırmalı",presetVars:{n:4},expectedOutput:`1
2
3
4`,mustInclude:["for ","range"]},{description:"n=3 için 1, 2, 3 yazdırmalı",presetVars:{n:3},expectedOutput:`1
2
3`}],hint:"Python: for i in range(1, n + 1): print(i) · C#/JS/C++: for (int/let i = 1; i <= n; i++)",explanation:"Süper! 1'den n'e dahil döngü kalıbını öğrendin — en sık kullanacağın kalıplardan biri!"}]},{id:"u3-l2",unitId:"unit-3",title:"Toplam & Sayaç Kalıbı",subtitle:"Döngü içinde biriktirme (akümülatör) sanatı",icon:"🧮",xpReward:65,durationMin:7,conceptSummary:"Döngü boyunca sayıları toplamak veya bir olayı saymak için döngüden ÖNCE sıfırlanmış bir kumbara kutusu açarız (toplam = 0). Döngü içinde += operatörüyle (toplam += i) her adımda üzerine ekleriz; final sonucu döngü BİTTİKTEN sonra yazdırırız!",cheatCode:`toplam = 0
for i in range(1, 5):
    toplam += i       # toplam = toplam + i
print(toplam)         # 10`,cheatCodeByLang:{python:`toplam = 0
for i in range(1, 5):
    toplam += i       # toplam = toplam + i
print(toplam)         # 10`,csharp:`int toplam = 0;
for (int i = 1; i < 5; i++) {
    toplam += i;
}
Console.WriteLine(toplam); // 10`,javascript:`let toplam = 0;
for (let i = 1; i < 5; i++) {
    toplam += i;
}
console.log(toplam); // 10`,cpp:`int toplam = 0;
for (int i = 1; i < 5; i++) {
    toplam += i;
}
cout << toplam << endl; // 10`},lectureSlides:[{title:"Akümülatör (Kumbara) Tasarım Kalıbı",emoji:"🐷",story:'Yazılımda en çok kullanılan desenlerden biri "Akümülatör" (biriktirici) kalıbıdır! İster bir oyundaki altınları topla, ister bir sınıftaki ortalamayı hesapla — mantık hep aynıdır: Döngüden önce boş kumbara aç, her turda içine at!',analogy:"Her gün kumbarana sırayla 1 TL, 2 TL, 3 TL, 4 TL atıyorsun. Kumbarayı her gün sıfırlarsan asla zengin olamazsın — bu yüzden toplam = 0 satırı DÖNGÜNÜN DIŞINDA ve ÜSTÜNDE olmalı!",hocaQuote:"toplam = 0 satırını yanlışlıkla for döngüsünün İÇİNE yazarsan her turda kumbarayı boşaltırsın! Bunu her çömez en az 1 kere yapar, sen yapma! 😄",codeByLang:{python:`toplam = 0
for i in range(1, 5):
    toplam += i
print(toplam)  # 10`,csharp:`int toplam = 0;
for (int i = 1; i <= 4; i++) {
    toplam += i;
}
Console.WriteLine(toplam);`,javascript:`let toplam = 0;
for (let i = 1; i <= 4; i++) {
    toplam += i;
}
console.log(toplam);`,cpp:`int toplam = 0;
for (int i = 1; i <= 4; i++) {
    toplam += i;
}
cout << toplam << endl;`},memoryTrace:[{stepLabel:"Başlangıç: Kumbara Boş",codeLine:"toplam = 0",vars:{toplam:"0"},output:"",note:"Döngüden önce toplam kutusu 0 ile başlatıldı."},{stepLabel:"Tur 1: +1 Eklendi",codeLine:"toplam += 1",vars:{i:"1",toplam:"1"},output:"",note:"0 + 1 = 1 oldu."},{stepLabel:"Tur 2: +2 Eklendi",codeLine:"toplam += 2",vars:{i:"2",toplam:"3"},output:"",note:"1 + 2 = 3 oldu."},{stepLabel:"Tur 3: +3 Eklendi",codeLine:"toplam += 3",vars:{i:"3",toplam:"6"},output:"",note:"3 + 3 = 6 oldu."},{stepLabel:"Tur 4 & Final Çıktı",codeLine:"toplam += 4 -> print(toplam)",vars:{i:"4",toplam:"10"},output:"10",note:"6 + 4 = 10! Döngü bittikten sonra print(toplam) tek bir kez çalışıp 10 yazdı."}]},{title:"print() Döngünün İçinde mi, Dışında mı Olmalı?",emoji:"🔎",story:"print(toplam) satırını girintili (döngünün içinde) yazarsan her turdaki ara toplamları (1, 3, 6, 10) alt alta görürsün. Girintisiz (döngünün dışında) yazarsan sadece final cevabı (10) görürsün!",analogy:"Market kasiyerinin her üründen sonra ara toplamı bağırması (döngü içi) vs fişin en altında tek net tutarı söylemesi (döngü dışı)!",hocaQuote:"Bir kodda bir şeyin neden 5 kez yazıldığını merak ediyorsan ilk bakacağın yer: print() yanlışlıkla döngünün içinde mi kalmış? 🕵️",rookieMistake:{bad:`for i in range(1, 5):
    toplam = 0       # HER TURDA SIFIRLANIYOR!
    toplam += i
print(toplam)        # 10 yerine 4 çıkar!`,good:`toplam = 0           # Döngüden ÖNCE 1 kez!
for i in range(1, 5):
    toplam += i
print(toplam)        # 10!`,why:"toplam = 0 döngü içinde kalırsa her turda önceki birikim silinir ve sadece son turdaki değer kalır."},codeByLang:{python:`# Sayaç kalıbı: 1..10 arası kaç tane çift sayı var?
sayac = 0
for i in range(1, 11):
    if i % 2 == 0:
        sayac += 1
print("Çift adedi:", sayac)`,csharp:`int sayac = 0;
for (int i = 1; i <= 10; i++) {
    if (i % 2 == 0) sayac++;
}
Console.WriteLine("Çift adedi: " + sayac);`,javascript:`let sayac = 0;
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) sayac++;
}
console.log("Çift adedi:", sayac);`,cpp:`int sayac = 0;
for (int i = 1; i <= 10; i++) {
    if (i % 2 == 0) sayac++;
}
cout << "Cift adedi: " << sayac << endl;`}}],tryItCode:{python:`# 1'den 10'a kadar sayıların toplamını ve çift sayısını hesapla!
toplam = 0
cift_sayisi = 0
for i in range(1, 11):
    toplam += i
    if i % 2 == 0:
        cift_sayisi += 1
print("Toplam:", toplam)
print("Çift sayısı:", cift_sayisi)`,csharp:`// 1'den 10'a kadar sayıların toplamını ve çift sayısını hesapla!
int toplam = 0;
int ciftSayisi = 0;
for (int i = 1; i <= 10; i++) {
    toplam += i;
    if (i % 2 == 0) ciftSayisi++;
}
Console.WriteLine($"Toplam: {toplam}");
Console.WriteLine($"Çift sayısı: {ciftSayisi}");`,javascript:`// 1'den 10'a kadar sayıların toplamını ve çift sayısını hesapla!
let toplam = 0;
let ciftSayisi = 0;
for (let i = 1; i <= 10; i++) {
    toplam += i;
    if (i % 2 === 0) ciftSayisi++;
}
console.log("Toplam:", toplam);
console.log("Çift sayısı:", ciftSayisi);`,cpp:`// 1'den 10'a kadar sayıların toplamını ve çift sayısını hesapla!
int toplam = 0;
int ciftSayisi = 0;
for (int i = 1; i <= 10; i++) {
    toplam += i;
    if (i % 2 == 0) ciftSayisi++;
}
cout << "Toplam: " << toplam << endl;
cout << "Cift sayisi: " << ciftSayisi << endl;`},faq:[{q:"toplam += i ile toplam = toplam + i arasında hız farkı var mı?",a:'Tam sayılar için neredeyse birebir aynıdır, ama += hem daha kısa hem de "mevcut kutunun üstüne ekle" niyetini anında belli eder. Aynı şekilde -=, *=, /= da vardır!'},{q:"Toplam yerine ÇARPIM biriktireceksem başlangıç değeri neden 0 değil 1 olmalı?",a:"Toplamanın etkisiz elemanı 0'dır (0 + x = x), çarpmanın etkisiz elemanı ise 1'dir (1 * x = x). Çarpımı 0'dan başlatırsan 0 * 1 * 2 * 3 = hep 0 çıkar!"},{q:"Python'da neden ++ operatörü (sayac++) yok?",a:"Python basitlik için tek bir yol seçti: sayac += 1! Ayrıca Python'da sayılar değiştirilemez (immutable) nesnelerdir; += 1 hem okunaklı hem de C'deki ++i / i++ kafa karışıklığını tamamen ortadan kaldırır."}],exercises:[{id:"u3-l2-e1",type:"predict",prompt:"Döngü bittiğinde toplam kutusunun içinde kaç birikir?",codeSnippet:`toplam = 0
for i in range(1, 5):
    toplam += i
print(toplam)`,codeSnippetByLang:{python:`toplam = 0
for i in range(1, 5):
    toplam += i
print(toplam)`,csharp:`int toplam = 0;
for (int i = 1; i < 5; i++) {
    toplam += i;
}
Console.WriteLine(toplam);`,javascript:`let toplam = 0;
for (let i = 1; i < 5; i++) {
    toplam += i;
}
console.log(toplam);`,cpp:`int toplam = 0;
for (int i = 1; i < 5; i++) {
    toplam += i;
}
cout << toplam << endl;`},options:["10","15","4","6"],correctAnswer:"10",hint:"1, 2, 3, 4 sayılarını sırayla topla: 1 + 2 + 3 + 4.",explanation:"Döngü i = 1, 2, 3, 4 için çalışır: 0 + 1 + 2 + 3 + 4 = 10!"},{id:"u3-l2-e2",type:"parsons",prompt:"1'den 5'e kadar (5 dahil) sayıların toplamını hesaplayıp en sonda yazdıran kodu sıraya diz:",parsonsBlocks:["print(toplam)","    toplam += i","toplam = 0","for i in range(1, 6):"],parsonsOrder:["toplam = 0","for i in range(1, 6):","    toplam += i","print(toplam)"],hint:"toplam = 0 döngüden önce, print(toplam) ise döngüden sonra (girintisiz) olmalı.",explanation:"Harika! print(toplam) döngünün dışında olduğu için ara sonuçları değil sadece final toplamı (15) yazar."},{id:"u3-l2-e3",type:"code",prompt:"for döngüsü kullanarak 1'den hazır gelen n sayısına kadar (n dahil) olan sayıların toplamını hesaplayıp ekrana yazdır.",starterCode:`# n değişkeni testlerden hazır geliyor
toplam = 0
# Döngüyü buraya ekle ve sonunda toplamı yazdır:
`,starterCodeByLang:{python:`# n değişkeni testlerden hazır geliyor
toplam = 0
# Döngüyü buraya ekle ve sonunda toplamı yazdır:
`,csharp:`// n değişkeni testlerden hazır geliyor
int toplam = 0;
// for döngüsüyle 1..n (dahil) topla ve Console.WriteLine ile yazdır:
`,javascript:`// n değişkeni testlerden hazır geliyor
let toplam = 0;
// for döngüsüyle 1..n (dahil) topla ve console.log ile yazdır:
`,cpp:`// n değişkeni testlerden hazır geliyor
int toplam = 0;
// for döngüsüyle 1..n (dahil) topla ve cout ile yazdır:
`},language:"python",tests:[{description:"n=5 için 15 yazdırmalı",presetVars:{n:5},expectedOutput:"15",mustInclude:["for "]},{description:"n=10 için 55 yazdırmalı",presetVars:{n:10},expectedOutput:"55"}],hint:"1'den n'e kadar (n dahil) döngü kurup her adımda toplam += i ekle, döngü bitince toplamı yazdır!",explanation:"Efsane! Akümülatör (biriktirici) kalıbı oyun skorlarından ortalama hesabına kadar her yerde kullanılır."}]},{id:"u3-l3",unitId:"unit-3",title:"while Döngüsü",subtitle:"Koşul doğru kaldığı sürece dön",icon:"🔁",xpReward:70,durationMin:8,conceptSummary:'while döngüsü, yanındaki koşul True olduğu sürece tekrar eder. Kaç tur döneceğini baştan bilmediğinde (örneğin "oyuncunun canı > 0 olduğu sürece oyunu sürdür" veya geri sayım yaparken) harikadır! Dikkat: Döngü içinde koşulu değiştirmeyi unutursan SONSUZ DÖNGÜ oluşur!',cheatCode:`sayac = 3
while sayac > 0:
    print(sayac)
    sayac -= 1
print("Başla!")`,cheatCodeByLang:{python:`sayac = 3
while sayac > 0:
    print(sayac)
    sayac -= 1
print("Başla!")`,csharp:`int sayac = 3;
while (sayac > 0) {
    Console.WriteLine(sayac);
    sayac--;
}
Console.WriteLine("Başla!");`,javascript:`let sayac = 3;
while (sayac > 0) {
    console.log(sayac);
    sayac--;
}
console.log("Başla!");`,cpp:`int sayac = 3;
while (sayac > 0) {
    cout << sayac << endl;
    sayac--;
}
cout << "Başla!" << endl;`},lectureSlides:[{title:"Koşul Doğru Olduğu Sürece Durma: while!",emoji:"🔁",story:`for döngüsü "Tam 10 tur dön" der. Peki kaç tur döneceğini baştan bilmiyorsan? Mesela "Şifre doğru girilene kadar tekrar sor" veya "Canın 0'dan büyük olduğu sürece savaş!" İşte bunun için while döngüsü var!`,analogy:'Oyun oynarken annen "Ödevin bitmediği SÜRECE (while) bilgisayar yok!" der. Her kontrol ettiğinde koşul doğruysa beklemeye devam edersin; ödev bitip koşul False olunca döngüden çıkarsın!',hocaQuote:"KodArena'da sonsuz döngü yazarsan bilgisayarın yanmaz, güvenlik kalkanımız 50.000 adımda seni yakalar! Ama gerçek hayatta uygulaman donar — sayacı güncellemeyi asla unutma! 🛡️",codeByLang:{python:`sayac = 3
while sayac > 0:
    print(sayac)
    sayac -= 1
print("Ateş!")`,csharp:`int sayac = 3;
while (sayac > 0) {
    Console.WriteLine(sayac);
    sayac--;
}
Console.WriteLine("Ateş!");`,javascript:`let sayac = 3;
while (sayac > 0) {
    console.log(sayac);
    sayac--;
}
console.log("Ateş!");`,cpp:`int sayac = 3;
while (sayac > 0) {
    cout << sayac << endl;
    sayac--;
}
cout << "Ateş!" << endl;`},memoryTrace:[{stepLabel:"Başlangıç",codeLine:"sayac = 3",vars:{sayac:"3"},output:"",note:"Geri sayım 3'ten başlıyor."},{stepLabel:"Tur 1: 3 > 0 (True)",codeLine:"print(sayac); sayac -= 1",vars:{sayac:"2"},output:"3",note:"3 yazdırıldı, sayac 2'ye düşürüldü."},{stepLabel:"Tur 2: 2 > 0 (True)",codeLine:"print(sayac); sayac -= 1",vars:{sayac:"1"},output:`3
2`,note:"2 yazdırıldı, sayac 1'e düşürüldü."},{stepLabel:"Tur 3: 1 > 0 (True)",codeLine:"print(sayac); sayac -= 1",vars:{sayac:"0"},output:`3
2
1`,note:"1 yazdırıldı, sayac 0 oldu."},{stepLabel:"Bitiş: 0 > 0 (False!)",codeLine:'print("Ateş!")',vars:{sayac:"0",durum:"Döngü bitti"},output:`3
2
1
Ateş!`,note:"Koşul False olunca döngüden çıkıldı ve roket ateşlendi!"}]},{title:"Sonsuz Döngü Canavarını Yenme Rehberi",emoji:"♾️",story:"Bir while döngüsünün güvenli olması için 3 parça şarttır: (1) Başlangıç değeri, (2) Bitiş koşulu, (3) Koşulu bitişe doğru yaklaştıran güncelleme! Güncelleme ters yöne giderse (x <= 3 iken x -= 1 gibi) döngü sonsuza dek sürer!",analogy:"Tırmanman gereken merdivende her adımda 1 basamak AŞAĞI inersen çatıya asla ulaşamazsın!",hocaQuote:'Oyun motorlarının kalbinde aslında bilinçli bir sonsuz döngü vardır: "while oyun_acik: ciz()". Sadece çarpı tuşuna basınca oyun_acik = False olur! 🎮',rookieMistake:{bad:`x = 1
while x <= 3:
    print(x)
    x -= 1    # 1, 0, -1, -2... SONSUZ DÖNGÜ!`,good:`x = 1
while x <= 3:
    print(x)
    x += 1    # 1, 2, 3 -> biter!`,why:"Koşul x <= 3 iken x'i azaltırsan koşul sonsuza kadar True kalır! Bitiş hedefine doğru ilerle."},codeByLang:{python:`enerji = 100
tur = 0
while enerji > 20:
    enerji -= 30
    tur += 1
print(f"{tur} tur sonra enerji: {enerji}")`,csharp:`int enerji = 100;
int tur = 0;
while (enerji > 20) {
    enerji -= 30;
    tur++;
}
Console.WriteLine($"{tur} tur sonra enerji: {enerji}");`,javascript:`let enerji = 100;
let tur = 0;
while (enerji > 20) {
    enerji -= 30;
    tur++;
}
console.log(\`\${tur} tur sonra enerji: \${enerji}\`);`,cpp:`int enerji = 100;
int tur = 0;
while (enerji > 20) {
    enerji -= 30;
    tur++;
}
cout << tur << " tur sonra enerji: " << enerji << endl;`}}],tryItCode:{python:`# Roket geri sayımını dene!
sayac = 5
while sayac > 0:
    print(f"T-{sayac}...")
    sayac -= 1
print("🚀 KALKIŞ!")`,csharp:`// Roket geri sayımını dene!
int sayac = 5;
while (sayac > 0) {
    Console.WriteLine($"T-{sayac}...");
    sayac--;
}
Console.WriteLine("🚀 KALKIŞ!");`,javascript:`// Roket geri sayımını dene!
let sayac = 5;
while (sayac > 0) {
    console.log(\`T-\${sayac}...\`);
    sayac--;
}
console.log("🚀 KALKIŞ!");`,cpp:`// Roket geri sayımını dene!
int sayac = 5;
while (sayac > 0) {
    cout << "T-" << sayac << "..." << endl;
    sayac--;
}
cout << "KALKIS!" << endl;`},faq:[{q:"Ne zaman for, ne zaman while kullanmalıyım?",a:'Tekrar sayısı belliyse veya bir listeyi geziyorsan "for" kullan (daha kısa ve sonsuz döngü riski düşük). Tekrar sayısı belli değilse ve bir olay gerçekleşene kadar bekliyorsan "while" kullan!'},{q:"while koşulu en başta bile False ise döngü kaç kez çalışır?",a:"Sıfır kez! while koşulu daha ilk tura girmeden kontrol eder; en başta False ise gövde hiç çalıştırılmaz."},{q:"Bir sayı kaç basamaklıdır sorusunu while ile nasıl çözeriz?",a:"Sayı 0'dan büyük olduğu sürece (while sayi > 0) sayıyı 10'a tam bölüp (sayi = sayi // 10) sayacı 1 artırarak! Kaç basamaklı olduğunu baştan bilmediğimiz için while burada tam bir şaheserdir."}],exercises:[{id:"u3-l3-e1",type:"predict",prompt:"Roket geri sayım kodu ekrana ne yazar?",codeSnippet:`sayac = 3
while sayac > 0:
    print(sayac)
    sayac -= 1
print("Ateş!")`,codeSnippetByLang:{python:`sayac = 3
while sayac > 0:
    print(sayac)
    sayac -= 1
print("Ateş!")`,csharp:`int sayac = 3;
while (sayac > 0) {
    Console.WriteLine(sayac);
    sayac--;
}
Console.WriteLine("Ateş!");`,javascript:`let sayac = 3;
while (sayac > 0) {
    console.log(sayac);
    sayac--;
}
console.log("Ateş!");`,cpp:`int sayac = 3;
while (sayac > 0) {
    cout << sayac << endl;
    sayac--;
}
cout << "Ateş!" << endl;`},options:[`3
2
1
Ateş!`,`3
2
1
0
Ateş!`,`3
Ateş!
2
Ateş!
1
Ateş!`,`2
1
0
Ateş!`],correctAnswer:`3
2
1
Ateş!`,hint:'sayac 0 olunca sayac > 0 koşulu False olur ve döngüden çıkıp "Ateş!" yazar.',explanation:'sayac sırayla 3, 2, 1 yazdırır. 0 olunca döngü biter ve döngü dışındaki "Ateş!" bir kez çalışır.'},{id:"u3-l3-e2",type:"debug",storyNote:"ALARM! Bu while döngüsü sonsuz döngüye giriyor!",prompt:"Kodu düzelt ki sonsuz döngüye girmeden 1, 2, 3 sayılarını alt alta yazdırsın.",starterCode:`x = 1
while x <= 3:
    print(x)
    # Hata burada: x artacağına azalıyor!
    x -= 1`,starterCodeByLang:{python:`x = 1
while x <= 3:
    print(x)
    # Hata burada: x artacağına azalıyor!
    x -= 1`,csharp:`int x = 1;
while (x <= 3) {
    Console.WriteLine(x);
    // Hata burada: x artacağına azalıyor!
    x--;
}`,javascript:`let x = 1;
while (x <= 3) {
    console.log(x);
    // Hata burada: x artacağına azalıyor!
    x--;
}`,cpp:`int x = 1;
while (x <= 3) {
    cout << x << endl;
    // Hata burada: x artacağına azalıyor!
    x--;
}`},language:"python",tests:[{description:"Sonsuz döngü olmadan 1, 2, 3 yazdırmalı",expectedOutput:`1
2
3`,mustInclude:["while"]}],hint:"x'i azaltmak yerine 1 artır (x += 1 veya x++) ki 3'ü geçip döngüyü bitirebilsin.",explanation:"Harika! x azaldığında hep 3'ten küçük kalıyordu. Artırınca döngü 3 adımda güvenle sonlandı."},{id:"u3-l3-e3",type:"code",storyNote:"Uzay aracı kalkış geri sayımını kodla!",prompt:`while döngüsü ile hazır gelen baslangic sayısından 1'e kadar geri sayıp yazdır, döngü bitince "Kalkış!" yazdır.`,starterCode:`# baslangic değişkeni testlerden hazır geliyor (örn: 4)
# while ile 1'e kadar yazdır, sonra "Kalkış!" yazdır:
`,starterCodeByLang:{python:`# baslangic değişkeni testlerden hazır geliyor (örn: 4)
# while ile 1'e kadar yazdır, sonra "Kalkış!" yazdır:
`,csharp:`// baslangic değişkeni testlerden hazır geliyor (örn: 4)
// while ile 1'e kadar yazdır, sonra "Kalkış!" yazdır:
`,javascript:`// baslangic değişkeni testlerden hazır geliyor (örn: 4)
// while ile 1'e kadar yazdır, sonra "Kalkış!" yazdır:
`,cpp:`// baslangic değişkeni testlerden hazır geliyor (örn: 4)
// while ile 1'e kadar yazdır, sonra "Kalkış!" yazdır:
`},language:"python",tests:[{description:"baslangic=4 için 4, 3, 2, 1, Kalkış!",presetVars:{baslangic:4},expectedOutput:`4
3
2
1
Kalkış!`,mustInclude:["while"]},{description:"baslangic=2 için 2, 1, Kalkış!",presetVars:{baslangic:2},expectedOutput:`2
1
Kalkış!`}],hint:'baslangic > 0 olduğu sürece baslangic değerini yazdırıp 1 azalt, döngü dışında "Kalkış!" yazdır.',explanation:"Roket havalandı! while döngüsünde koşulu güncelleyen satırı eklemek her zaman hayati önem taşır."}]},{id:"u3-l4",unitId:"unit-3",title:"break & continue Kontrolü",subtitle:"Döngünün acil freni ve atlama tuşu",icon:"🚦",xpReward:75,durationMin:8,conceptSummary:"break komutu döngüyü o anda tamamen durdurur (acil fren!). continue komutu ise sadece içinde bulunduğu turu atlayıp hemen bir sonraki tura geçer. İkisi de Python, C#, JavaScript ve C++'ta BİREBİR aynı adla çalışır!",cheatCode:`for i in range(1, 6):
    if i == 3:
        continue   # 3'ü atla
    if i == 5:
        break      # 5'te tamamen dur
    print(i)       # 1, 2, 4`,cheatCodeByLang:{python:`for i in range(1, 6):
    if i == 3:
        continue   # 3'ü atla
    if i == 5:
        break      # 5'te tamamen dur
    print(i)       # 1, 2, 4`,csharp:`for (int i = 1; i <= 5; i++) {
    if (i == 3) continue; // 3'ü atla
    if (i == 5) break;    // 5'te dur
    Console.WriteLine(i);
}`,javascript:`for (let i = 1; i <= 5; i++) {
    if (i === 3) continue; // 3'ü atla
    if (i === 5) break;    // 5'te dur
    console.log(i);
}`,cpp:`for (int i = 1; i <= 5; i++) {
    if (i == 3) continue; // 3'ü atla
    if (i == 5) break;    // 5'te dur
    cout << i << endl;
}`},lectureSlides:[{title:"Acil Fren (break) vs Şarkı Geç Tuşu (continue)",emoji:"🚦",story:'Bir müzik listesinde (döngüde) şarkıları dinliyorsun. Sevmediğin bir şarkı gelince "Sonraki Şarkı"ya basarsın — işte bu continue! Kulaklığı çıkarıp müziği tamamen kapatırsan — işte bu break!',analogy:"1 milyon isimlik listede aradığın arkadaşı 5. sırada bulduysan kalan 999.995 isme bakmanın ne anlamı var? Hemen break çek, işlemciyi kurtar!",hocaQuote:"Güzel haber: break ve continue komutları Python, C#, JavaScript ve C++'ta tek harf bile değişmeden AYNI çalışır! Bir kere öğren, dört dilde kullan! 🎉",codeByLang:{python:`for i in range(1, 6):
    if i == 3:
        continue
    if i == 5:
        break
    print(i)  # 1, 2, 4`,csharp:`for (int i = 1; i <= 5; i++) {
    if (i == 3) continue;
    if (i == 5) break;
    Console.WriteLine(i); // 1, 2, 4
}`,javascript:`for (let i = 1; i <= 5; i++) {
    if (i === 3) continue;
    if (i === 5) break;
    console.log(i); // 1, 2, 4
}`,cpp:`for (int i = 1; i <= 5; i++) {
    if (i == 3) continue;
    if (i == 5) break;
    cout << i << endl; // 1, 2, 4
}`},memoryTrace:[{stepLabel:"Tur 1-2: Normal Akış",codeLine:"i = 1, 2 -> print(i)",vars:{i:"2",durum:"Normal"},output:`1
2`,note:"Ne 3 ne 5 olduğu için 1 ve 2 normalce basıldı."},{stepLabel:"Tur 3: continue Çalıştı!",codeLine:"if i == 3: continue",vars:{i:"3",eylem:"Bu turu atla!"},output:`1
2`,note:"Alttaki print(i) atlandı ve hemen i = 4 turuna zıplandı!"},{stepLabel:"Tur 4: Normal Akış",codeLine:"i = 4 -> print(4)",vars:{i:"4",durum:"Normal"},output:`1
2
4`,note:"4 ekrana yazdırıldı."},{stepLabel:"Tur 5: break Çalıştı!",codeLine:"if i == 5: break",vars:{i:"5",eylem:"Döngü sonlandı!"},output:`1
2
4`,note:"Acil fren çekildi! 5 yazdırılmadan döngü tamamen terk edildi."}]},{title:"while İçinde continue Yazarken Dikkat!",emoji:"⚠️",story:"for döngüsünde sayaç otomatik artar ama while döngüsünde sayacı elle artırırsın! Eğer continue satırı sayacı artıran satırdan ÖNCE gelirse, sayaç hiç artmaz ve sonsuz döngüye düşersin!",analogy:"Bir oyunda bölümü atlarken (continue) seviye numarasını 1 artırmayı unutursan hep aynı engelde sonsuza kadar zıplarsın!",hocaQuote:"Temiz kod sırrı: Erken continue kullanmak iç içe derin if bloklarını düzleştirir ve kodunu okuyan herkes sana alkış tutar! 👏",rookieMistake:{bad:`i = 0
while i < 5:
    if i == 2:
        continue  # i hiç 3 olamaz -> SONSUZ DÖNGÜ!
    i += 1`,good:`i = 0
while i < 5:
    i += 1        # Önce artır!
    if i == 2:
        continue
    print(i)`,why:"while döngüsünde continue çalıştığında alttaki satırlar atlanır; sayaç artışı altta kalırsa koşul hiç değişmez!"},codeByLang:{python:`# Sadece tek sayıları yazdır:
for i in range(1, 8):
    if i % 2 == 0:
        continue
    print(i)`,csharp:`for (int i = 1; i <= 7; i++) {
    if (i % 2 == 0) continue;
    Console.WriteLine(i);
}`,javascript:`for (let i = 1; i <= 7; i++) {
    if (i % 2 === 0) continue;
    console.log(i);
}`,cpp:`for (int i = 1; i <= 7; i++) {
    if (i % 2 == 0) continue;
    cout << i << endl;
}`}}],tryItCode:{python:`# 1..10 arasında 4'ün katlarını atla, 8'i görünce dur!
for i in range(1, 11):
    if i == 8:
        print("8 bulundu, acil fren!")
        break
    if i % 4 == 0:
        continue
    print(i)`,csharp:`// 1..10 arasında 4'ün katlarını atla, 8'i görünce dur!
for (int i = 1; i <= 10; i++) {
    if (i == 8) {
        Console.WriteLine("8 bulundu, acil fren!");
        break;
    }
    if (i % 4 == 0) continue;
    Console.WriteLine(i);
}`,javascript:`// 1..10 arasında 4'ün katlarını atla, 8'i görünce dur!
for (let i = 1; i <= 10; i++) {
    if (i === 8) {
        console.log("8 bulundu, acil fren!");
        break;
    }
    if (i % 4 === 0) continue;
    console.log(i);
}`,cpp:`// 1..10 arasında 4'ün katlarını atla, 8'i görünce dur!
for (int i = 1; i <= 10; i++) {
    if (i == 8) {
        cout << "8 bulundu, acil fren!" << endl;
        break;
    }
    if (i % 4 == 0) continue;
    cout << i << endl;
}`},faq:[{q:"İç içe iki döngüde break yazarsam ikisi birden mi durur?",a:"Hayır! break SADECE içinde bulunduğu en yakın (içteki) döngüyü durdurur; dıştaki döngü çalışmaya devam eder."},{q:"break kullanmadan aynı şeyi while koşuluyla yapabilir miyim?",a:"Çoğu zaman evet! Ama aranan elemanı bulduğun anda hemen çıkmak (early exit) hem kodu sadeleştirir hem de gereksiz kontrol sayısını azaltır."},{q:"Döngü dışında tek başına break veya continue yazarsam ne olur?",a:"Hata alırsın (SyntaxError)! break ve continue sadece bir for veya while döngüsünün içinde anlamlıdır."}],exercises:[{id:"u3-l4-e1",type:"predict",prompt:"continue komutu bu döngüde hangi sayıyı es geçer?",codeSnippet:`for i in range(1, 6):
    if i == 3:
        continue
    print(i)`,codeSnippetByLang:{python:`for i in range(1, 6):
    if i == 3:
        continue
    print(i)`,csharp:`for (int i = 1; i < 6; i++) {
    if (i == 3) continue;
    Console.WriteLine(i);
}`,javascript:`for (let i = 1; i < 6; i++) {
    if (i === 3) continue;
    console.log(i);
}`,cpp:`for (int i = 1; i < 6; i++) {
    if (i == 3) continue;
    cout << i << endl;
}`},options:[`1
2
4
5`,`1
2`,`1
2
3`,"3"],correctAnswer:`1
2
4
5`,hint:"i == 3 olduğunda continue çalışır, yazdırma atlanır ve i = 4 ile devam eder.",explanation:"continue sadece içinde bulunduğu turu (3) atlar, döngüyü bitirmez! Sonuç: 1, 2, 4, 5."},{id:"u3-l4-e2",type:"fill",prompt:"i == 4 olduğunda döngüyü tamamen durdurup sadece 1, 2, 3 yazdırmak için hangisi gerekir?",codeSnippet:`for i in range(1, 10):
    if i == 4:
        ___
    print(i)`,options:["break","continue","stop","exit"],correctAnswer:"break",hint:"Döngüyü anında kıran İngilizce anahtar kelime hangisi?",explanation:"break komutu döngüyü tamamen sonlandırır; böylece 4 ve sonrası hiç yazdırılmaz."},{id:"u3-l4-e3",type:"parsons",prompt:"1'den 5'e kadar sayarken 3'ü atlayıp diğerlerini yazdıran kodu doğru sıraya diz:",parsonsBlocks:["        continue","    print(i)","for i in range(1, 6):","    if i == 3:"],parsonsOrder:["for i in range(1, 6):","    if i == 3:","        continue","    print(i)"],hint:"continue if bloğunun içinde (8 boşluk), print(i) ise if bloğunun dışında ama for içinde (4 boşluk) olmalı.",explanation:"Harika! İç içe bloklarda girinti seviyesi hangi komutun neye bağlı olduğunu belirler."},{id:"u3-l4-e4",type:"code",storyNote:"Bölüm 3 Final Görevi! Çift sayıları atla, sadece tekleri yaz.",prompt:"1'den hazır gelen n sayısına kadar (n dahil) döngü kur. Çift sayıları continue ile atla ve sadece tek sayıları alt alta yazdır.",starterCode:`# n değişkeni testlerden hazır geliyor
# Çift sayıları continue ile atla, tek sayıları yazdır:
`,starterCodeByLang:{python:`# n değişkeni testlerden hazır geliyor
# Çift sayıları continue ile atla, tek sayıları yazdır:
`,csharp:`// n değişkeni testlerden hazır geliyor
// Çift sayıları continue ile atla, tek sayıları alt alta yazdır:
`,javascript:`// n değişkeni testlerden hazır geliyor
// Çift sayıları continue ile atla, tek sayıları alt alta yazdır:
`,cpp:`// n değişkeni testlerden hazır geliyor
// Çift sayıları continue ile atla, tek sayıları alt alta yazdır:
`},language:"python",tests:[{description:"n=7 için 1, 3, 5, 7 yazdırmalı",presetVars:{n:7},expectedOutput:`1
3
5
7`,mustInclude:["continue"]},{description:"n=5 için 1, 3, 5 yazdırmalı",presetVars:{n:5},expectedOutput:`1
3
5`}],hint:"1'den n'e kadar döngüde i % 2 == 0 ise continue yaz, ardından i'yi yazdır!",explanation:"Bölüm 3 bitti! Artık for, while, sayaç, break ve continue ile her türlü tekrarı yönetebilirsin!"}]}]},{id:"unit-4",order:4,level:"orta",title:"Bölüm 4: Veri Kasası",subtitle:"Tek değişken yetmez! Listeler ve metinlerle dev verileri yönet.",themeColor:"from-sky-500 via-blue-500 to-indigo-500",accentHex:"#0ea5e9",badgeId:"unit_4",lessons:[{id:"u4-l1",unitId:"unit-4",title:"Listeler & İndeksleme",subtitle:"Birden fazla veriyi tek bir kasada sırala",icon:"📋",xpReward:70,durationMin:7,conceptSummary:"Listeler (diziler / array / vector) birden fazla değeri tek bir isim altında sıralı olarak saklar. En önemli kural: Bilgisayarlar saymaya 1'den değil 0'dan başlar! İlk eleman liste[0], ikinci eleman liste[1]. Python'da en son eleman kolayca liste[-1] ile alınır; C#/JS/C++'ta liste[uzunluk - 1] kullanılır.",cheatCode:`oyunlar = ["Minecraft", "Portal", "Tetris"]
print(oyunlar[0])    # Minecraft (ilk)
print(oyunlar[1])    # Portal
print(oyunlar[-1])   # Tetris (son)`,cheatCodeByLang:{python:`oyunlar = ["Minecraft", "Portal", "Tetris"]
print(oyunlar[0])    # Minecraft (ilk)
print(oyunlar[1])    # Portal
print(oyunlar[-1])   # Tetris (son)`,csharp:`string[] oyunlar = { "Minecraft", "Portal", "Tetris" };
Console.WriteLine(oyunlar[0]);                  // Minecraft
Console.WriteLine(oyunlar[1]);                  // Portal
Console.WriteLine(oyunlar[oyunlar.Length - 1]); // Tetris`,javascript:`let oyunlar = ["Minecraft", "Portal", "Tetris"];
console.log(oyunlar[0]);                  // Minecraft
console.log(oyunlar[1]);                  // Portal
console.log(oyunlar[oyunlar.length - 1]); // Tetris`,cpp:`vector<string> oyunlar = {"Minecraft", "Portal", "Tetris"};
cout << oyunlar[0] << endl;                  // Minecraft
cout << oyunlar[1] << endl;                  // Portal
cout << oyunlar[oyunlar.size() - 1] << endl; // Tetris`},lectureSlides:[{title:"Bilgisayarlar Neden 0'dan Saymaya Başlar?",emoji:"🚂",story:`100 oyuncunun skorunu tutmak için skor1, skor2, ..., skor100 diye 100 değişken açmak tam bir kâbus olurdu! Listeler tüm elemanları RAM'de bir trenin vagonları gibi yan yana dizer. İndeks numarası ise "baştan kaç vagon ileri git?" demektir: İlk vagona gitmek için 0 adım atarsın!`,analogy:`Avrupa asansörlerinde zemin kat "0"dır! Başlangıç adresinden 0 adım ilerideki kutu liste[0], 1 adım ilerideki liste[1]'dir.`,hocaQuote:`Bir yazılımcıya "Üç tane say!" dersen "0, 1, 2!" diye sayar! İndeks 3'ü istersen IndexError (sınır dışı) şamarını yersin! 😅`,codeByLang:{python:`ekip = ["Ali", "Ece", "Mert", "Ada"]
print(ekip[0])   # Ali (ilk eleman)
print(ekip[2])   # Mert (3. eleman!)
print(ekip[-1])  # Ada (son eleman)`,csharp:`string[] ekip = { "Ali", "Ece", "Mert", "Ada" };
Console.WriteLine(ekip[0]);               // Ali
Console.WriteLine(ekip[2]);               // Mert
Console.WriteLine(ekip[ekip.Length - 1]); // Ada`,javascript:`let ekip = ["Ali", "Ece", "Mert", "Ada"];
console.log(ekip[0]);               // Ali
console.log(ekip[2]);               // Mert
console.log(ekip[ekip.length - 1]); // Ada`,cpp:`vector<string> ekip = {"Ali", "Ece", "Mert", "Ada"};
cout << ekip[0] << endl;               // Ali
cout << ekip[2] << endl;               // Mert
cout << ekip[ekip.size() - 1] << endl; // Ada`},memoryTrace:[{stepLabel:"Adım 1: Liste RAM'e Dizildi",codeLine:'ekip = ["Ali", "Ece", "Mert"]',vars:{"ekip[0]":'"Ali"',"ekip[1]":'"Ece"',"ekip[2]":'"Mert"'},output:"",note:"3 eleman ardışık kutulara 0, 1, 2 adresleriyle yerleşti."},{stepLabel:"Adım 2: İlk Eleman Okundu",codeLine:"print(ekip[0])",vars:{"ekip[0]":'"Ali" 👈',"ekip[1]":'"Ece"',"ekip[2]":'"Mert"'},output:"Ali",note:'0. indeks baştaki "Ali" değerini anında getirdi (O(1) hız!).'},{stepLabel:"Adım 3: Eleman Güncellendi",codeLine:'ekip[1] = "Zeynep"',vars:{"ekip[0]":'"Ali"',"ekip[1]":'"Zeynep" ✨',"ekip[2]":'"Mert"'},output:"Ali",note:'Listeler değiştirilebilir (mutable)! 1. vagonun yolcusu "Zeynep" oldu.'},{stepLabel:"Adım 4: Son Eleman (-1)",codeLine:"print(ekip[-1])",vars:{"ekip[0]":'"Ali"',"ekip[1]":'"Zeynep"',"ekip[2]":'"Mert" 👈'},output:`Ali
Mert`,note:'Negatif indeks (-1) listenin sonundan geriye 1 adım gidip "Mert"i çekti!'}]},{title:"Sınır Dışı Tuzağı: IndexError!",emoji:"🚧",story:"3 elemanlı bir listenin geçerli indeksleri 0, 1 ve 2'dir — 3 DEĞİLDİR! liste[3] yazarsan olmayan bir vagona atlamaya çalışırsın ve Python IndexError fırlatır.",analogy:"3 katlı bir apartmanda (kat 0, 1, 2) 3. kata çıkarsan çatıdan boşluğa adım atarsın!",hocaQuote:"Son elemana her zaman güvenli yoldan ulaş: Python'da liste[-1], diğer dillerde liste[liste.length - 1]!",rookieMistake:{bad:`renkler = ["Kırmızı", "Mavi", "Yeşil"]
print(renkler[3])  # IndexError! 3. indeks yok!`,good:`renkler = ["Kırmızı", "Mavi", "Yeşil"]
print(renkler[2])  # veya renkler[-1] -> "Yeşil"`,why:"n elemanlı bir listede en büyük geçerli indeks her zaman n - 1'dir!"},codeByLang:{python:`puanlar = [10, 20, 30]
puanlar[0] = 99
print(puanlar)  # [99, 20, 30]`,csharp:`int[] puanlar = { 10, 20, 30 };
puanlar[0] = 99;
Console.WriteLine(puanlar[0]); // 99`,javascript:`let puanlar = [10, 20, 30];
puanlar[0] = 99;
console.log(puanlar); // [99,20,30]`,cpp:`vector<int> puanlar = {10, 20, 30};
puanlar[0] = 99;
cout << puanlar[0] << endl; // 99`}}],tryItCode:{python:`# En sevdiğin oyunları listele ve indekslerle oyna!
oyunlar = ["Minecraft", "Portal", "Tetris", "Hades"]
print("İlk oyun:", oyunlar[0])
print("Son oyun:", oyunlar[-1])
oyunlar[1] = "Celeste"
print("Güncel liste:", oyunlar)`,csharp:`// En sevdiğin oyunları listele ve indekslerle oyna!
string[] oyunlar = { "Minecraft", "Portal", "Tetris", "Hades" };
Console.WriteLine("İlk oyun: " + oyunlar[0]);
Console.WriteLine("Son oyun: " + oyunlar[oyunlar.Length - 1]);
oyunlar[1] = "Celeste";
Console.WriteLine("2. oyun artık: " + oyunlar[1]);`,javascript:`// En sevdiğin oyunları listele ve indekslerle oyna!
let oyunlar = ["Minecraft", "Portal", "Tetris", "Hades"];
console.log("İlk oyun:", oyunlar[0]);
console.log("Son oyun:", oyunlar[oyunlar.length - 1]);
oyunlar[1] = "Celeste";
console.log("Güncel liste:", oyunlar);`,cpp:`// En sevdiğin oyunları listele ve indekslerle oyna!
vector<string> oyunlar = {"Minecraft", "Portal", "Tetris", "Hades"};
cout << "Ilk oyun: " << oyunlar[0] << endl;
cout << "Son oyun: " << oyunlar[oyunlar.size() - 1] << endl;
oyunlar[1] = "Celeste";
cout << "2. oyun artik: " << oyunlar[1] << endl;`},faq:[{q:"Python listesinde hem sayı hem metin aynı anda durabilir mi?",a:'Evet! Python ve JavaScript dinamik tipli olduğu için ["Ada", 100, True] geçerlidir. C# (List<int>) ve C++ (vector<int>) ise maksimum performans için aynı tipten elemanlar tutar.'},{q:"Neden liste[5000] okumak ile liste[0] okumak BİREBİR aynı hızda sürer?",a:"Çünkü dizi elemanları RAM'de bitişiktir! Bilgisayar tek bir toplama yapar: Adres = Başlangıç + (5000 × eleman_boyutu). 0'dan başlayıp 5000 eleman gezmesine hiç gerek kalmaz — buna O(1) rastgele erişim denir!"},{q:"JavaScript'te negatif indeks çalışır mı?",a:"dizi[-1] JavaScript'te undefined döner; ama modern JS'te dizi.at(-1) metodu tıpkı Python gibi son elemanı verir!"}],exercises:[{id:"u4-l1-e1",type:"predict",prompt:"0. indeks ve -1. indeks ekrana hangi oyunları yazar?",codeSnippet:`oyunlar = ["Minecraft", "Valorant", "Portal"]
print(oyunlar[0])
print(oyunlar[-1])`,options:[`Minecraft
Portal`,`Valorant
Minecraft`,`Minecraft
Valorant`,"Hata verir"],correctAnswer:`Minecraft
Portal`,hint:"0 her zaman ilk elemanı, -1 ise sondan birinci (en son) elemanı verir.",explanation:'İndeks 0 ilk eleman olan "Minecraft"ı, indeks -1 ise son eleman olan "Portal"ı döndürür.'},{id:"u4-l1-e2",type:"fill",prompt:'Listeden "Yeşil" rengini çekmek için köşeli paranteze hangi indeks yazılmalı?',codeSnippet:`renkler = ["Kırmızı", "Mavi", "Yeşil"]
print(renkler[___])`,options:["2","3","1","0"],correctAnswer:"2",hint:"Kırmızı -> 0, Mavi -> 1, Yeşil -> ?",explanation:`Sayma 0'dan başladığı için 3. sıradaki "Yeşil" elemanı 2 numaralı indekstedir.`},{id:"u4-l1-e3",type:"code",prompt:"Hazır gelen ekip listesinin önce ilk elemanını (indeks 0), alt satıra ise son elemanını yazdır.",starterCode:`# ekip listesi testlerden hazır geliyor
# İlk ve son elemanı alt alta yazdır (Python'da -1 kullan!):
`,starterCodeByLang:{python:`# ekip listesi testlerden hazır geliyor
# İlk ve son elemanı alt alta yazdır:
`,csharp:`// ekip dizisi testlerden hazır geliyor
// İlk (ekip[0]) ve son (ekip[ekip.Length - 1]) elemanı alt alta yazdır:
`,javascript:`// ekip dizisi testlerden hazır geliyor
// İlk (ekip[0]) ve son (ekip[ekip.length - 1]) elemanı alt alta yazdır:
`,cpp:`// ekip vektörü testlerden hazır geliyor
// İlk (ekip[0]) ve son (ekip[ekip.size() - 1]) elemanı alt alta yazdır:
`},language:"python",tests:[{description:"4 kişilik ekipte ilk ve son üye yazılmalı",presetVars:{ekip:["Ali","Ece","Mert","Ada"]},expectedOutput:`Ali
Ada`,mustInclude:["-1"]},{description:"3 kişilik ekipte ilk ve son üye yazılmalı",presetVars:{ekip:["Can","Elif","Burak"]},expectedOutput:`Can
Burak`}],hint:"Python: print(ekip[0]) ve print(ekip[-1]) · C#/JS/C++: ekip[0] ve ekip[uzunluk - 1]!",explanation:"Harika! Listenin uzunluğunu önceden bilmeden bile ilk ve son elemana anında ulaşabilirsin."}]},{id:"u4-l2",unitId:"unit-4",title:"Liste Metodları",subtitle:"append, len, sum ve max ile listeleri yönet",icon:"🧰",xpReward:75,durationMin:7,conceptSummary:"Listeler canlı ve büyüyebilen yapılardır! Sona yeni eleman eklemek için Python'da .append(), C#'ta .Add(), JS'te .push(), C++'ta .push_back() kullanılır. Python'da ayrıca len(liste) uzunluğu, sum(liste) toplamı, max(liste) en büyüğü tek hamlede verir!",cheatCode:`puanlar = [10, 20]
puanlar.append(30)   # [10, 20, 30]
print(len(puanlar))  # 3
print(sum(puanlar))  # 60
print(max(puanlar))  # 30`,cheatCodeByLang:{python:`puanlar = [10, 20]
puanlar.append(30)   # [10, 20, 30]
print(len(puanlar))  # 3
print(sum(puanlar))  # 60
print(max(puanlar))  # 30`,csharp:`List<int> puanlar = new List<int> { 10, 20 };
puanlar.Add(30);              // [10, 20, 30]
Console.WriteLine(puanlar.Count); // 3`,javascript:`let puanlar = [10, 20];
puanlar.push(30);                 // [10, 20, 30]
console.log(puanlar.length);      // 3
console.log(Math.max(...puanlar));// 30`,cpp:`vector<int> puanlar = {10, 20};
puanlar.push_back(30);          // {10, 20, 30}
cout << puanlar.size() << endl; // 3`},lectureSlides:[{title:"Büyüyen Kasalar: Dinamik Listeler Nasıl Çalışır?",emoji:"🧰",story:"Bir oyunda oyuncunun envanteri başta boştur; iksir, kılıç, kalkan topladıkça büyür! Listelerin sonuna eleman eklemek için .append() (C#: .Add, JS: .push, C++: .push_back) kullanırız.",analogy:"Dinamik liste akordiyon dosya klasörü gibidir: Yeni sayfa geldikçe arkasına takılır, kapasitesi dolduğunda otomatik olarak 2 katı büyük yeni bir klasöre taşınır!",hocaQuote:"Çok dikkat: puanlar = puanlar.append(30) YAZMA! Çünkü append() listeyi yerinde değiştirir ve geri None döndürür — bütün listen buharlaşır! 💨",codeByLang:{python:`sepet = ["Elma", "Muz"]
sepet.append("Çilek")
print(len(sepet))  # 3
print(sepet)       # ['Elma', 'Muz', 'Çilek']`,csharp:`List<string> sepet = new List<string> { "Elma", "Muz" };
sepet.Add("Çilek");
Console.WriteLine(sepet.Count); // 3`,javascript:`let sepet = ["Elma", "Muz"];
sepet.push("Çilek");
console.log(sepet.length); // 3`,cpp:`vector<string> sepet = {"Elma", "Muz"};
sepet.push_back("Cilek");
cout << sepet.size() << endl; // 3`},memoryTrace:[{stepLabel:"Adım 1: 2 Elemanlı Liste",codeLine:"puanlar = [10, 20]",vars:{puanlar:"[10, 20]",len:"2"},output:"",note:"Bellekte 2 elemanlı puanlar listesi oluştu."},{stepLabel:"Adım 2: Sona 30 Eklendi",codeLine:"puanlar.append(30)",vars:{puanlar:"[10, 20, 30]",len:"3"},output:"",note:"append() listeyi yerinde büyüttü; yeni uzunluk 3 oldu!"},{stepLabel:"Adım 3: Toplam & Maksimum",codeLine:"print(sum(puanlar)); print(max(puanlar))",vars:{puanlar:"[10, 20, 30]",sum:"60",max:"30"},output:`60
30`,note:"sum() tüm elemanları topladı (60), max() en büyüğünü buldu (30)!"}]},{title:"Yerinde Değişim (In-Place) ve Hazır Analiz Fonksiyonları",emoji:"📊",story:"Python veri biliminin kralı boşuna değil! sum(), max(), min(), len() ve sorted() fonksiyonları sayesinde tek satırda istatistik çıkarırsın. C#, JS ve C++'ta ise temel mantığı görmek için kısa bir döngüyle aynı sonucu kendin hesaplayabilirsin!",analogy:"Python hazır yemek seti gibidir (sum(notlar) hemen hazır), C++ ise taze malzemelerden kendi tarifini ışık hızında pişirmektir!",hocaQuote:"İki şeyi asla karıştırma: liste.sort() orijinal listeyi kalıcı olarak sıralar, sorted(liste) ise orijinale dokunmadan sıralı bir kopya verir!",rookieMistake:{bad:`puanlar = [10, 20]
puanlar = puanlar.append(30)  # puanlar artık None!!`,good:`puanlar = [10, 20]
puanlar.append(30)            # Doğrudan çağır, atama yapma!`,why:"append(), pop(), sort() gibi liste metodları listeyi yerinde (in-place) günceller; append() geri None döndürdüğü için değişkene atanmaz."},codeByLang:{python:`notlar = [70, 95, 80]
print("Toplam:", sum(notlar))
print("En yüksek:", max(notlar))
print("Ortalama:", sum(notlar) / len(notlar))`,csharp:`int[] notlar = { 70, 95, 80 };
int toplam = 0; int enB = notlar[0];
foreach (int n in notlar) { toplam += n; if (n > enB) enB = n; }
Console.WriteLine($"Toplam: {toplam}, Max: {enB}");`,javascript:`let notlar = [70, 95, 80];
let toplam = notlar.reduce((a, b) => a + b, 0);
console.log("Toplam:", toplam, "Max:", Math.max(...notlar));`,cpp:`vector<int> notlar = {70, 95, 80};
int toplam = 0; int enB = notlar[0];
for (int n : notlar) { toplam += n; if (n > enB) enB = n; }
cout << "Toplam: " << toplam << ", Max: " << enB << endl;`}}],tryItCode:{python:`# Envanter ve skor analizini dene!
puanlar = [45, 80, 65]
puanlar.append(95)
print("Liste:", puanlar)
print("Adet:", len(puanlar))
print("Toplam:", sum(puanlar))
print("Rekor:", max(puanlar))`,csharp:`// Envanter ve skor analizini dene!
List<int> puanlar = new List<int> { 45, 80, 65 };
puanlar.Add(95);
int toplam = 0;
int rekor = puanlar[0];
foreach (int p in puanlar) {
    toplam += p;
    if (p > rekor) rekor = p;
}
Console.WriteLine("Adet: " + puanlar.Count);
Console.WriteLine("Toplam: " + toplam);
Console.WriteLine("Rekor: " + rekor);`,javascript:`// Envanter ve skor analizini dene!
let puanlar = [45, 80, 65];
puanlar.push(95);
let toplam = 0;
for (let p of puanlar) toplam += p;
console.log("Adet:", puanlar.length);
console.log("Toplam:", toplam);
console.log("Rekor:", Math.max(...puanlar));`,cpp:`// Envanter ve skor analizini dene!
vector<int> puanlar = {45, 80, 65};
puanlar.push_back(95);
int toplam = 0;
int rekor = puanlar[0];
for (int p : puanlar) {
    toplam += p;
    if (p > rekor) rekor = p;
}
cout << "Adet: " << puanlar.size() << endl;
cout << "Toplam: " << toplam << endl;
cout << "Rekor: " << rekor << endl;`},faq:[{q:"append() ile pop() arasındaki fark nedir?",a:'append(x) listenin sonuna yeni eleman ekler; pop() ise listenin sonundaki elemanı çıkarıp sana geri verir! İkisi birlikte bilgisayar biliminde "Yığın" (Stack — son giren ilk çıkar) veri yapısını oluşturur.'},{q:"Listenin sonuna değil de en başına eleman eklemek neden daha yavaştır?",a:"Sona eklemek (append) boş olan arka vagona binmek gibidir: O(1) anında olur! En başa eklemek içinse mevcut 1 milyon elemanın hepsini 1 adım sağa kaydırmak gerekir: O(n)!"},{q:"len() neden liste.len() diye nokta ile değil de len(liste) diye çağrılıyor?",a:"Python tasarımcıları uzunluk ölçmeyi (len) hem listeler, hem metinler, hem sözlükler, hem kümeler için tek bir evrensel fonksiyon olarak tasarladı — böylece tek bir araç her koleksiyonla çalışır!"}],exercises:[{id:"u4-l2-e1",type:"predict",prompt:"Listeye 30 eklendikten sonra uzunluk ve toplam kaç çıkar?",codeSnippet:`puanlar = [10, 20]
puanlar.append(30)
print(len(puanlar))
print(sum(puanlar))`,options:[`3
60`,`2
30`,`3
30`,`2
60`],correctAnswer:`3
60`,hint:"append(30) sonrası liste [10, 20, 30] olur. Kaç elemanlı ve toplamı kaç?",explanation:"append(30) ile liste 3 elemanlı [10, 20, 30] haline gelir: len = 3, sum = 60."},{id:"u4-l2-e2",type:"fill",prompt:`Python'da sepetin sonuna "Çilek" eklemek için hangi liste metodu kullanılır?`,codeSnippet:`sepet = ["Elma", "Muz"]
sepet.___("Çilek")
print(len(sepet))`,options:["append","add","push","insert_end"],correctAnswer:"append",hint:`Python listelerinde sona eleman ekleyen metodun adı "ekle/iliştir" anlamındaki append'dir.`,explanation:"liste.append(eleman) metodu yeni öğeyi her zaman listenin en sonuna ekler."},{id:"u4-l2-e3",type:"code",prompt:"Hazır gelen notlar listesinin önce toplamını, alt satıra en yüksek notunu yazdır.",starterCode:`# notlar listesi testlerden hazır geliyor
# Önce toplamını (sum), sonra en yüksek değerini (max) yazdır:
`,starterCodeByLang:{python:`# notlar listesi testlerden hazır geliyor
# Önce toplamını (sum), sonra en yüksek değerini (max) yazdır:
`,csharp:`// notlar dizisi testlerden hazır geliyor
// Döngüyle önce toplamını, alt satıra en yüksek notu yazdır:
int toplam = 0;
int enYuksek = notlar[0];
`,javascript:`// notlar dizisi testlerden hazır geliyor
// Önce toplamını, alt satıra en yüksek notu yazdır:
`,cpp:`// notlar vektörü testlerden hazır geliyor
// Döngüyle önce toplamını, alt satıra en yüksek notu yazdır:
int toplam = 0;
int enYuksek = notlar[0];
`},language:"python",tests:[{description:"[70, 80, 90] -> toplam 240, max 90",presetVars:{notlar:[70,80,90]},expectedOutput:`240
90`,mustInclude:["sum","max"]},{description:"[40, 100, 60] -> toplam 200, max 100",presetVars:{notlar:[40,100,60]},expectedOutput:`200
100`}],hint:"Python: print(sum(notlar)) ve print(max(notlar)). Diğer dillerde döngüyle toplam ve enYuksek bul!",explanation:"Harika! Liste üzerindeki toplam ve maksimum analizini kusursuz başardın."}]},{id:"u4-l3",unitId:"unit-4",title:"Metin Metodları & Dilimleme",subtitle:"Yazıları kes, ters çevir ve temizle",icon:"✂️",xpReward:80,durationMin:8,conceptSummary:"Metinler (string) aslında karakterlerden oluşan sıralı birer dizi gibidir! Python'da dilimleme metin[baslangic:bitis] parça keser, metin[::-1] ise metni tek hamlede ters çevirir! Ayrıca .upper()/.ToUpper() büyütür, .lower()/.ToLower() küçültür, .strip()/.Trim()/.trim() baştaki ve sondaki boşlukları temizler.",cheatCode:`kod = "  python  "
print(kod.strip().upper())  # PYTHON
ad = "KODARENA"
print(ad[0:3])              # KOD
print(ad[::-1])             # ANERADOK`,cheatCodeByLang:{python:`kod = "  python  "
print(kod.strip().upper())  # PYTHON
ad = "KODARENA"
print(ad[0:3])              # KOD
print(ad[::-1])             # ANERADOK`,csharp:`string kod = "  python  ";
Console.WriteLine(kod.Trim().ToUpper()); // PYTHON
string ad = "KODARENA";
Console.WriteLine(ad.Substring(0, 3));   // KOD`,javascript:`let kod = "  python  ";
console.log(kod.trim().toUpperCase()); // PYTHON
let ad = "KODARENA";
console.log(ad.slice(0, 3));           // KOD
console.log(ad.split("").reverse().join("")); // ANERADOK`,cpp:`string ad = "KODARENA";
cout << ad.substr(0, 3) << endl;  // KOD
cout << ad.length() << endl;      // 8`},lectureSlides:[{title:"Metinleri Lazerle Kes: Dilimleme (Slicing) & Metod Zinciri",emoji:"✂️",story:'Gerçek dünyada kullanıcılar formlara "  aLi  " gibi boşluklu ve karışık harfli veriler girer. Bunları temizlemek için metodları arka arkaya zincirleriz: kod.strip().upper()! Ayrıca bir kelimenin içinden parça kesmek için dilimleme [baslangic:bitis] kullanırız.',analogy:"Metin dilimleme bir somun ekmekten 0. cm ile 3. cm arasını kesmek gibidir. Python'daki [::-1] ise ekmeği havada takla attırıp ters çevirir!",hocaQuote:"Çok önemli sır: Metinler DEĞİŞTİRİLEMEZDİR (immutable)! kod.upper() yazdığında eski kod kutusu değişmez — YENİ bir büyük harfli metin üretilir; onu bir değişkene kaydetmezsen uçar gider! 🎈",codeByLang:{python:`kelime = "KODARENA"
print(kelime[0:3])    # KOD (0, 1, 2)
print(kelime[3:])     # ARENA (3'ten sona)
print(kelime[::-1])   # ANERADOK (tersi!)`,csharp:`string kelime = "KODARENA";
Console.WriteLine(kelime.Substring(0, 3)); // KOD
Console.WriteLine(kelime.Substring(3));    // ARENA`,javascript:`let kelime = "KODARENA";
console.log(kelime.slice(0, 3)); // KOD
console.log(kelime.slice(3));    // ARENA
console.log(kelime.split("").reverse().join(""));`,cpp:`string kelime = "KODARENA";
cout << kelime.substr(0, 3) << endl; // KOD
cout << kelime.length() << endl;     // 8`},memoryTrace:[{stepLabel:"Adım 1: Kirli Kullanıcı Girdisi",codeLine:'kod = "  roket  "',vars:{kod:'"  roket  "'},output:"",note:"Başta ve sonda 2'şer boşluk var, harfler küçük."},{stepLabel:"Adım 2: .strip() Boşlukları Tıraşladı",codeLine:'kod.strip() -> "roket"',vars:{kod:'"  roket  "',ara_deger:'"roket"'},output:"",note:"Kenardaki boşluklar silindi ama orijinal kod hâlâ aynı!"},{stepLabel:"Adım 3: .upper() Büyüttü & Atandı",codeLine:"temiz = kod.strip().upper()",vars:{kod:'"  roket  "',temiz:'"ROKET"'},output:"ROKET",note:'Metod zinciri tek satırda tertemiz "ROKET" üretti!'}]},{title:"Metinler Değişmezdir (Immutability) Tuzağı",emoji:"🧊",story:'Çömezlerin en sık şaşırdığı an: ad = "ali" yazıp alt satıra ad.upper() yazarlar, sonra print(ad) deyince hâlâ "ali" çıkar! Çünkü .upper() orijinal metni değiştirmez, yeni bir metin DÖNDÜRÜR!',analogy:"Bir fotoğrafın siyah-beyaz çıktısını (kopyasını) alırsan orijinal renkli fotoğrafın değişmez. Yeni çıktıyı elinde tutmak için ad = ad.upper() diye kaydetmelisin!",hocaQuote:"Python'da strip(), C#'ta Trim(), JS'te trim() — isimleri farklı ama görevleri aynı: metnin kenarındaki görünmez boşlukları süpürmek! 🧹",rookieMistake:{bad:`ad = "  ada  "
ad.strip().upper()   # Sonuç boşa gitti!
print(ad)            # Hâlâ "  ada  " yazar!`,good:`ad = "  ada  "
ad = ad.strip().upper()
print(ad)            # "ADA"!`,why:"String metodları mevcut metni değiştirmez, yeni bir metin döndürür. Geri gelen sonucu değişkene atamalısın!"},codeByLang:{python:`girdi = "  kodArena  "
temiz = girdi.strip().lower()
print(temiz)  # kodarena`,csharp:`string girdi = "  kodArena  ";
string temiz = girdi.Trim().ToLower();
Console.WriteLine(temiz);`,javascript:`let girdi = "  kodArena  ";
let temiz = girdi.trim().toLowerCase();
console.log(temiz);`,cpp:`string kelime = "KOD";
string ters = "";
for (int i = kelime.length() - 1; i >= 0; i--) {
    ters = ters + kelime[i];
}
cout << ters << endl; // DOK`}}],tryItCode:{python:`# Metinleri kes, temizle ve ters çevir!
mesaj = "   KodArena 2025   "
temiz = mesaj.strip().upper()
print("Temiz:", temiz)
print("İlk 3 harf:", temiz[0:3])
print("Tersi:", temiz[::-1])`,csharp:`// Metinleri kes ve temizle!
string mesaj = "   KodArena 2025   ";
string temiz = mesaj.Trim().ToUpper();
Console.WriteLine("Temiz: " + temiz);
Console.WriteLine("İlk 3 harf: " + temiz.Substring(0, 3));`,javascript:`// Metinleri kes, temizle ve ters çevir!
let mesaj = "   KodArena 2025   ";
let temiz = mesaj.trim().toUpperCase();
console.log("Temiz:", temiz);
console.log("İlk 3 harf:", temiz.slice(0, 3));
console.log("Tersi:", temiz.split("").reverse().join(""));`,cpp:`// Metinleri kes ve ters çevir!
string kelime = "KODARENA";
cout << "Ilk 3 harf: " << kelime.substr(0, 3) << endl;
string ters = "";
for (int i = kelime.length() - 1; i >= 0; i--) {
    ters = ters + kelime[i];
}
cout << "Tersi: " << ters << endl;`},faq:[{q:`Neden Python, C# ve JavaScript'te metinler "immutable" (değiştirilemez) yapılmış?`,a:'Güvenlik ve bellek paylaşımı için! Aynı "admin" metnini 1000 yerde kullanıyorsan bilgisayar tek kopya saklar; bir yer yanlışlıkla 1 harfini değiştirirse diğer 999 yer bozulmasın diye metinler kilitlidir.'},{q:"kelime[::-1] tam olarak ne demek? İki tane iki nokta neden var?",a:`Dilimleme sözdizimi [baslangic:bitis:adim] şeklindedir. İlk iki kutuyu boş bırakınca "baştan sona hepsi", adım kısmına -1 yazınca "sondan başa geriye doğru 1'er adım" anlamına gelir!`},{q:".strip() metnin ORTASINDAKİ boşlukları da siler mi?",a:'Hayır! strip()/trim() sadece en baştaki ve en sondaki boşlukları siler. Ortadaki boşlukları silmek istersen .replace(" ", "") kullanmalısın.'}],exercises:[{id:"u4-l3-e1",type:"predict",prompt:"Dilimleme ve ters çevirme çıktısı ne olur?",codeSnippet:`kelime = "KODARENA"
print(kelime[0:3])
print(kelime[::-1])`,options:[`KOD
ANERADOK`,`KODA
ANERADOK`,`KOD
KODARENA`,`ODA
ANERADOK`],correctAnswer:`KOD
ANERADOK`,hint:"0:3 indeks 0, 1, 2'yi alır (3 dahil değil). ::-1 ise tüm harfleri sondan başa çevirir.",explanation:'kelime[0:3] ilk 3 harfi ("KOD") keser. kelime[::-1] adımı -1 yaparak metni ters çevirir ("ANERADOK").'},{id:"u4-l3-e2",type:"fill",prompt:`Python'da baştaki ve sondaki boşlukları silip "PYTHON" yazdırmak için hangi metod gelmeli?`,codeSnippet:`mesaj = "  python  "
print(mesaj.___().upper())`,options:["strip","cut","clean","delete"],correctAnswer:"strip",hint:"Python'da kenarlardaki boşlukları tıraşlayan metod strip()'tir.",explanation:"strip() metnin başındaki ve sonundaki boşlukları temizler; ardından .upper() tüm harfleri büyütür."},{id:"u4-l3-e3",type:"debug",storyNote:'Kullanıcı parolayı boşluklu ve küçük harfle girmiş; sistem "ROKET" bekliyor!',prompt:'Kodu düzelt ki kenar boşlukları temizlensin ve ekrana büyük harfle "ROKET" yazsın.',starterCode:`kod = "  roket  "
# Boşlukları sil ve BÜYÜK harfe çevir:
temiz = kod.lower()
print(temiz)`,starterCodeByLang:{python:`kod = "  roket  "
# Boşlukları sil ve BÜYÜK harfe çevir:
temiz = kod.lower()
print(temiz)`,csharp:`string kod = "  roket  ";
// Boşlukları Trim() ile sil ve ToUpper() ile büyüt:
string temiz = kod.ToLower();
Console.WriteLine(temiz);`,javascript:`let kod = "  roket  ";
// Boşlukları trim() ile sil ve toUpperCase() ile büyüt:
let temiz = kod.toLowerCase();
console.log(temiz);`,cpp:`string kod = "  ROKET  ";
// substr kullanarak sadece "ROKET" parçasını (2. indeksten 7'ye) kes ve yazdır:
string temiz = kod.substr(0, 5);
cout << temiz << endl;`},language:"python",tests:[{description:'Kenar boşluksuz büyük harf "ROKET" yazdırmalı',expectedOutput:"ROKET",mustInclude:["strip","upper"]}],hint:"Python: kod.strip().upper() · C#: kod.Trim().ToUpper() · JS: kod.trim().toUpperCase()",explanation:"Süper! Metodları nokta ile arka arkaya zincirlemek kodu hem kısa hem çok okunaklı yapar."}]},{id:"u4-l4",unitId:"unit-4",title:"Döngüyle Liste Filtreleme",subtitle:"Listeleri gez, sadece aradıklarını seç",icon:"🔍",xpReward:85,durationMin:8,conceptSummary:"for x in liste: (C#: foreach, JS: for..of, C++: for (auto x : vec)) döngüsü listedeki her elemanı sırayla gezer! İçine bir if koyup şartı sağlayanları yeni bir listeye eklediğinde kendi veri filtreni yazmış olursun!",cheatCode:`sayilar = [4, 15, 8, 22]
buyukler = []
for s in sayilar:
    if s > 10:
        buyukler.append(s)
print(buyukler)  # [15, 22]`,cheatCodeByLang:{python:`sayilar = [4, 15, 8, 22]
buyukler = []
for s in sayilar:
    if s > 10:
        buyukler.append(s)
print(buyukler)  # [15, 22]`,csharp:`int[] sayilar = { 4, 15, 8, 22 };
List<int> buyukler = new List<int>();
foreach (int s in sayilar) {
    if (s > 10) buyukler.Add(s);
}
Console.WriteLine(buyukler);`,javascript:`let sayilar = [4, 15, 8, 22];
let buyukler = [];
for (let s of sayilar) {
    if (s > 10) buyukler.push(s);
}
console.log(buyukler);`,cpp:`vector<int> sayilar = {4, 15, 8, 22};
vector<int> buyukler;
for (int s : sayilar) {
    if (s > 10) buyukler.push_back(s);
}
cout << buyukler.size() << endl; // 2`},lectureSlides:[{title:"Veri Filtreleme Hattı: Gez -> Kontrol Et -> Topla!",emoji:"🔍",story:`Instagram'da sadece takip ettiklerinin gönderilerini görmek, bir e-ticaret sitesinde "500 TL altı ürünleri göster" demek — hepsi arkada tam olarak bu 5 satırlık filtreleme döngüsüyle çalışır!`,analogy:"Bir fabrikada taşıma bandından elmalar geçiyor (for). Kalite sensörü sağlam olanları seçiyor (if) ve sağlamlar yeni kasaya düşüyor (append)!",hocaQuote:"Bu 3 adımı ezberle: (1) Boş sepet aç, (2) Listeyi gez, (3) Şartı sağlayanı sepete at! Veri biliminin %50'si buradan geçer! 📦",codeByLang:{python:`notlar = [45, 72, 90, 30]
gecenler = []
for n in notlar:
    if n >= 50:
        gecenler.append(n)
print(gecenler)  # [72, 90]`,csharp:`int[] notlar = { 45, 72, 90, 30 };
List<int> gecenler = new List<int>();
foreach (int n in notlar) {
    if (n >= 50) gecenler.Add(n);
}
Console.WriteLine(gecenler);`,javascript:`let notlar = [45, 72, 90, 30];
let gecenler = [];
for (let n of notlar) {
    if (n >= 50) gecenler.push(n);
}
console.log(gecenler);`,cpp:`vector<int> notlar = {45, 72, 90, 30};
vector<int> gecenler;
for (int n : notlar) {
    if (n >= 50) gecenler.push_back(n);
}
cout << gecenler.size() << endl;`},memoryTrace:[{stepLabel:"Başlangıç",codeLine:"gecenler = []",vars:{notlar:"[45, 72, 90, 30]",gecenler:"[]"},output:"",note:"Boş filtre sepeti oluşturuldu."},{stepLabel:"n = 45 (Elendi)",codeLine:"if 45 >= 50 -> False",vars:{n:"45",gecenler:"[]"},output:"",note:"45 şartı sağlamadı, sepete eklenmedi."},{stepLabel:"n = 72 (Eklendi!)",codeLine:"gecenler.append(72)",vars:{n:"72",gecenler:"[72]"},output:"",note:"72 >= 50 True! Sepete alındı."},{stepLabel:"n = 90 (Eklendi!) & n = 30 (Elendi)",codeLine:"gecenler.append(90) -> print(gecenler)",vars:{n:"30",gecenler:"[72, 90]"},output:"[72, 90]",note:"90 eklendi, 30 elendi; döngü sonunda [72, 90] yazdırıldı!"}]},{title:"Büyüktür (>) vs Küçüktür (<) Terslik Tuzağı",emoji:"🐛",story:'Filtrelemede en sinsi bug, kodun HATA VERMEDEN çalışması ama yanlış verileri seçmesidir! "<" yerine ">" yazmak ya da ">= 50" yerine "> 50" yazmak (tam 50 alan öğrenciyi bırakmak!) gerçek yazılımda sık görülür.',analogy:"Eleğin deliklerini ters ayarlarsan altınları döküp taşları kasaya doldurursun!",hocaQuote:"Her zaman sınır değerleriyle (tam 50, boş liste, negatif sayı) test yap — gerçek mühendisler böyle yakalar! 🕵️",rookieMistake:{bad:`# 50 ve üzerini seçecektik ama 50'yi kaçırdık!
for n in notlar:
    if n > 50:
        gecenler.append(n)`,good:`for n in notlar:
    if n >= 50:   # 50 de dahil!
        gecenler.append(n)`,why:'"50 ve üzeri" ifadesinde 50 de geçer nottur! > yerine >= kullanmazsan tam 50 alanlar elenir.'},codeByLang:{python:`# Bonus: Python List Comprehension (tek satır sihir!)
notlar = [45, 72, 90, 30]
gecenler = [n for n in notlar if n >= 50]
print(gecenler)`,csharp:`// C#'ta foreach ile temiz filtre:
int[] notlar = { 45, 72, 90, 30 };
List<int> gecenler = new List<int>();
foreach (int n in notlar) if (n >= 50) gecenler.Add(n);`,javascript:`// JS'te .filter() tek satır sihri:
let notlar = [45, 72, 90, 30];
let gecenler = notlar.filter(n => n >= 50);
console.log(gecenler);`,cpp:`vector<int> notlar = {45, 72, 90, 30};
int sayac = 0;
for (int n : notlar) if (n >= 50) sayac++;
cout << sayac << endl;`}}],tryItCode:{python:`# Süper kahraman güç filtresi: 70+ güçleri seç!
gucler = [40, 85, 62, 95, 70, 30]
elitler = []
for g in gucler:
    if g >= 70:
        elitler.append(g)
print("Elit güçler:", elitler)
print("Kaç kişi:", len(elitler))`,csharp:`// Süper kahraman güç filtresi: 70+ güçleri seç!
int[] gucler = { 40, 85, 62, 95, 70, 30 };
List<int> elitler = new List<int>();
foreach (int g in gucler) {
    if (g >= 70) elitler.Add(g);
}
Console.WriteLine("Elit güçler: " + string.Join(", ", elitler));
Console.WriteLine("Kaç kişi: " + elitler.Count);`,javascript:`// Süper kahraman güç filtresi: 70+ güçleri seç!
let gucler = [40, 85, 62, 95, 70, 30];
let elitler = [];
for (let g of gucler) {
    if (g >= 70) elitler.push(g);
}
console.log("Elit güçler:", elitler);
console.log("Kaç kişi:", elitler.length);`,cpp:`// Süper kahraman güç filtresi: 70+ güçleri seç!
vector<int> gucler = {40, 85, 62, 95, 70, 30};
vector<int> elitler;
for (int g : gucler) {
    if (g >= 70) elitler.push_back(g);
}
cout << "Kac kisi: " << elitler.size() << endl;`},faq:[{q:"Gezdiğim listenin içinden doğrudan eleman silmek yerine neden YENİ bir liste açıyorum?",a:"Üzerinde döngü kurduğun bir listeden eleman silersen indeksler kayar ve bazı elemanlar atlanır! Yeni bir boş liste açıp sadece istediklerini toplamak hem çok daha güvenli hem de daha hızlıdır."},{q:"Python'daki List Comprehension ([n for n in notlar if n >= 50]) ne zaman kullanılır?",a:"Kısa ve net filtreleme/dönüştürme işlerinde harikadır ve normal for döngüsünden biraz daha hızlı çalışır! Ama içinde 3-4 karmaşık şart varsa klasik for döngüsü daha okunaklı olur."},{q:"Hem elemanın kendisini hem de indeks numarasını aynı anda nasıl alırım?",a:"Python'da enumerate(liste) fonksiyonu sana her turda (indeks, eleman) çiftini verir: for idx, deger in enumerate(notlar):!"}],exercises:[{id:"u4-l4-e1",type:"predict",prompt:"5'ten büyük sayılar filtrelendiğinde ekrana hangi liste yazılır?",codeSnippet:`sayilar = [3, 8, 2, 10]
buyukler = []
for s in sayilar:
    if s > 5:
        buyukler.append(s)
print(buyukler)`,options:["[8, 10]","[3, 2]","[3, 8, 2, 10]","18"],correctAnswer:"[8, 10]",hint:"Listeden tek tek bak: 3 > 5 Hayır, 8 > 5 Evet, 2 > 5 Hayır, 10 > 5 Evet!",explanation:"Sadece 5'ten büyük olan 8 ve 10 yeni listeye eklenir; sonuç [8, 10] olur."},{id:"u4-l4-e2",type:"parsons",prompt:"Listedeki çift sayıları yeni bir listeye toplayıp yazdıran kodu sıraya diz:",parsonsBlocks:["        ciftler.append(s)","print(ciftler)","for s in sayilar:","ciftler = []","    if s % 2 == 0:"],parsonsOrder:["ciftler = []","for s in sayilar:","    if s % 2 == 0:","        ciftler.append(s)","print(ciftler)"],hint:"Önce boş liste oluştur, sonra for -> if -> append, en sonda girintisiz print.",explanation:"Mükemmel! Bu 5 satırlık şablon veri bilimi ve oyun programlamanın temel taşıdır."},{id:"u4-l4-e3",type:"debug",storyNote:"Sayaç 10'dan BÜYÜK sayıları sayacaktı ama tersini sayıyor!",prompt:"Hazır gelen sayilar listesinde 10'dan büyük kaç sayı olduğunu doğru sayacak şekilde hatayı düzelt.",starterCode:`# sayilar listesi testlerden hazır geliyor
sayac = 0
for s in sayilar:
    # Hata burada: 10'dan büyükleri saymalıyız!
    if s < 10:
        sayac += 1
print(sayac)`,starterCodeByLang:{python:`# sayilar listesi testlerden hazır geliyor
sayac = 0
for s in sayilar:
    # Hata burada: 10'dan büyükleri saymalıyız!
    if s < 10:
        sayac += 1
print(sayac)`,csharp:`// sayilar dizisi testlerden hazır geliyor
int sayac = 0;
foreach (int s in sayilar) {
    // Hata burada: 10'dan büyükleri saymalıyız!
    if (s < 10) {
        sayac++;
    }
}
Console.WriteLine(sayac);`,javascript:`// sayilar dizisi testlerden hazır geliyor
let sayac = 0;
for (let s of sayilar) {
    // Hata burada: 10'dan büyükleri saymalıyız!
    if (s < 10) {
        sayac++;
    }
}
console.log(sayac);`,cpp:`// sayilar vektörü testlerden hazır geliyor
int sayac = 0;
for (int s : sayilar) {
    // Hata burada: 10'dan büyükleri saymalıyız!
    if (s < 10) {
        sayac++;
    }
}
cout << sayac << endl;`},language:"python",tests:[{description:"[5, 12, 3, 20] içinde 10'dan büyük 2 sayı var",presetVars:{sayilar:[5,12,3,20]},expectedOutput:"2"},{description:"[15, 25, 30, 1] içinde 10'dan büyük 3 sayı var",presetVars:{sayilar:[15,25,30,1]},expectedOutput:"3"}],hint:"s < 10 satırındaki küçüktür (<) işaretini büyüktür (>) yap!",explanation:"Keskin göz! Küçük bir < / > hatası bile tüm filtre sonucunu tersine çevirebilir."},{id:"u4-l4-e4",type:"code",storyNote:"Bölüm 4 Final Görevi! Dersten geçen notları filtrele.",prompt:"Hazır gelen notlar listesindeki 50 ve üzeri (>= 50) notları yeni bir listeye toplayıp yazdır.",starterCode:`# notlar listesi testlerden hazır geliyor
gecenler = []
# for döngüsü ve append kullanarak >= 50 olanları ekle ve yazdır:
`,starterCodeByLang:{python:`# notlar listesi testlerden hazır geliyor
gecenler = []
# for döngüsü ve append kullanarak >= 50 olanları ekle ve yazdır:
`,csharp:`// notlar dizisi testlerden hazır geliyor
List<int> gecenler = new List<int>();
// foreach/for ve gecenler.Add() ile >= 50 olanları ekle, Console.WriteLine(gecenler); ile yazdır:
`,javascript:`// notlar dizisi testlerden hazır geliyor
let gecenler = [];
// for döngüsü ve gecenler.push() ile >= 50 olanları ekle, console.log(gecenler) ile yazdır:
`,cpp:`// notlar vektörü testlerden hazır geliyor
vector<int> gecenler;
// for ve gecenler.push_back() ile >= 50 olanları ekle!
// Sonunda "[a, b, c]" şeklinde yazdır:
`},language:"python",tests:[{description:"[45, 72, 90, 30, 60] -> [72, 90, 60]",presetVars:{notlar:[45,72,90,30,60]},expectedOutput:"[72, 90, 60]",mustInclude:["for ","append"]},{description:"[20, 50, 85] -> [50, 85]",presetVars:{notlar:[20,50,85]},expectedOutput:"[50, 85]"}],hint:"Python: for n in notlar: if n >= 50: gecenler.append(n) ve print(gecenler). JS/C#: push/Add ve console.log/Console.WriteLine!",explanation:"Bölüm 4 tamamlandı! Veri Koleksiyoncusu rozeti senin — listeler ve metinler artık avucunun içinde!"}]}]},{id:"unit-5",order:5,level:"orta",title:"Bölüm 5: Süper Güçler",subtitle:"Kendi komutlarını icat et! Fonksiyonlar, hata avcılığı ve algoritmalar.",themeColor:"from-indigo-600 to-slate-700",accentHex:"#d946ef",badgeId:"unit_5",lessons:[{id:"u5-l1",unitId:"unit-5",title:"Fonksiyon Tanımlama (def)",subtitle:"Kendi komutunu kendin icat et",icon:"🔮",xpReward:80,durationMin:7,conceptSummary:`Aynı kodu 10 yerde kopyala-yapıştır yapmak yerine kendi fonksiyonunu tanımlarsın! Python'da def, JavaScript'te function, C# ve C++'ta dönüş tipi + ad kullanılır. Parantez içine aldığın girdilere "parametre" denir. Fonksiyonu 1 kez tanımla, 1000 kez çağır!`,cheatCode:`def selamla(ad):
    print(f"Selam {ad}!")

selamla("Can")   # Selam Can!
selamla("Ada")   # Selam Ada!`,cheatCodeByLang:{python:`def selamla(ad):
    print(f"Selam {ad}!")

selamla("Can")   # Selam Can!
selamla("Ada")   # Selam Ada!`,csharp:`static void selamla(string ad) {
    Console.WriteLine($"Selam {ad}!");
}
selamla("Can");
selamla("Ada");`,javascript:`function selamla(ad) {
    console.log(\`Selam \${ad}!\`);
}
selamla("Can");
selamla("Ada");`,cpp:`void selamla(string ad) {
    cout << "Selam " << ad << "!" << endl;
}
selamla("Can");
selamla("Ada");`},lectureSlides:[{title:"DRY Prensibi: Kendini Asla Tekrar Etme!",emoji:"🔮",story:"Büyük bir oyunda 50 farklı yerde can barı çizmen gerekiyor. Hepsine aynı 10 satırı kopyalarsan, rengi değiştirmek istediğinde 50 yeri tek tek düzenlemen gerekir! Fonksiyonlar bir işi isimlendirip tek pakete sarmamızı sağlar.",analogy:'Fonksiyon, kahve makinesindeki "Espresso" tuşu gibidir. Her seferinde çekirdek öğütüp su ısıtma adımlarını tarif etmezsin; sadece tuşa basarsın (fonksiyonu çağırırsın)!',hocaQuote:`Mühendislerin kutsal kısaltması DRY: "Don't Repeat Yourself" (Kendini Tekrar Etme)! Bir kodu 3 kez kopyalıyorsan o artık bir fonksiyon olmak için ağlıyordur! 😄`,codeByLang:{python:`def enerji_yaz(isim, guc):
    print(f"{isim}: {guc}%")

enerji_yaz("Robo", 80)
enerji_yaz("Nova", 100)`,csharp:`static void enerji_yaz(string isim, int guc) {
    Console.WriteLine($"{isim}: {guc}%");
}
enerji_yaz("Robo", 80);
enerji_yaz("Nova", 100);`,javascript:'function enerji_yaz(isim, guc) {\n    console.log(`${isim}: ${guc}%`);\n}\nenerji_yaz("Robo", 80);\nenerji_yaz("Nova", 100);',cpp:`void enerji_yaz(string isim, int guc) {
    cout << isim << ": " << guc << "%" << endl;
}
enerji_yaz("Robo", 80);
enerji_yaz("Nova", 100);`},memoryTrace:[{stepLabel:"Adım 1: Tarif Kaydedildi",codeLine:"def selamla(ad): ...",vars:{selamla:"Fonksiyon hazır (henüz çalışmadı!)"},output:"",note:"def satırı fonksiyonu çalıştırmaz, sadece tarifini belleğe kaydeder!"},{stepLabel:"Adım 2: İlk Çağrı -> Can",codeLine:'selamla("Can")',vars:{cagri:"1","parametre ad":'"Can"'},output:"Selam Can!",note:'"Can" değeri ad parametresine kopyalandı ve gövde çalıştı.'},{stepLabel:"Adım 3: İkinci Çağrı -> Ada",codeLine:'selamla("Ada")',vars:{cagri:"2","parametre ad":'"Ada"'},output:`Selam Can!
Selam Ada!`,note:'Aynı fonksiyon bu kez "Ada" argümanıyla yeniden çalıştı!'}]},{title:"Fonksiyonu Tanımlamak Yetmez — Çağırmalısın!",emoji:"📞",story:'Çömezler bazen süper bir fonksiyon yazar, çalıştırır ve ekranda HİÇBİR ŞEY görmez! Neden? Çünkü tarifi yazdılar ama fonksiyonu adı ve parantezleriyle (selamla("Ali")) çağırmayı unuttular!',analogy:"Telefon rehberine itfaiyenin numarasını kaydetmek yangını söndürmez — arama tuşuna (parantezler ()) basmalısın!",hocaQuote:"Parantezleri unutma: selamla fonksiyonun kendisidir, selamla() ise onu ÇALIŞTIRMA düğmesidir! 🚀",rookieMistake:{bad:`def merhaba():
    print("Selam!")

merhaba   # Parantez yok -> HİÇBİR ŞEY ÇALIŞMAZ!`,good:`def merhaba():
    print("Selam!")

merhaba() # Parantezle çağrıldı -> "Selam!"`,why:"Fonksiyon adının yanına () koymadığında bilgisayar fonksiyonu çalıştırmaz, sadece bellekteki adresine bakar ve geçer."},codeByLang:{python:`def uyari(mesaj, kere=2):
    for _ in range(kere):
        print("⚠️", mesaj)

uyari("Pil az!")`,csharp:`static void uyari(string mesaj, int kere = 2) {
    for (int i = 0; i < kere; i++) Console.WriteLine("⚠️ " + mesaj);
}
uyari("Pil az!");`,javascript:`function uyari(mesaj, kere = 2) {
    for (let i = 0; i < kere; i++) console.log("⚠️", mesaj);
}
uyari("Pil az!");`,cpp:`void uyari(string mesaj, int kere = 2) {
    for (int i = 0; i < kere; i++) cout << "UYARI: " << mesaj << endl;
}
uyari("Pil az!");`}}],tryItCode:{python:`# Kendi oyun kartı fonksiyonunu test et!
def kart_bas(ad, seviye):
    print(f"🛡️ {ad} [Lv.{seviye}]")

kart_bas("Zeynep", 12)
kart_bas("Kerem", 9)`,csharp:`// Kendi oyun kartı fonksiyonunu test et!
static void kartBas(string ad, int seviye) {
    Console.WriteLine($"🛡️ {ad} [Lv.{seviye}]");
}
kartBas("Zeynep", 12);
kartBas("Kerem", 9);`,javascript:`// Kendi oyun kartı fonksiyonunu test et!
function kartBas(ad, seviye) {
    console.log(\`🛡️ \${ad} [Lv.\${seviye}]\`);
}
kartBas("Zeynep", 12);
kartBas("Kerem", 9);`,cpp:`// Kendi oyun kartı fonksiyonunu test et!
void kartBas(string ad, int seviye) {
    cout << ad << " [Lv." << seviye << "]" << endl;
}
kartBas("Zeynep", 12);
kartBas("Kerem", 9);`},faq:[{q:"Parametre ile Argüman arasındaki fark nedir?",a:'Fonksiyonu tanımlarken parantez içine yazdığın yer tutucuya "parametre" (def selamla(ad)), fonksiyonu çağırırken içine gönderdiğin gerçek değere ise "argüman" (selamla("Ada")) denir!'},{q:`C# ve C++'ta fonksiyonun başındaki "void" kelimesi ne anlama gelir?`,a:'"void" İngilizce "boşluk/hiç" demektir! Yani bu fonksiyon ekrana yazı basar ama çağırana bir sonuç değeri (return) geri vermez. Eğer tam sayı döndürecekse void yerine "int" yazarız.'},{q:"Fonksiyonun içinde tanımladığım değişkene dışarıdan erişebilir miyim?",a:`Hayır! Buna "yerel kapsam" (local scope) denir. Fonksiyonun içindeki değişkenler sadece o fonksiyon çalışırken yaşar; fonksiyon bitince RAM'den temizlenir ki diğer fonksiyonlarla isim çakışması olmasın!`}],exercises:[{id:"u5-l1-e1",type:"predict",prompt:"selamla fonksiyonu iki kez çağrıldığında ekrana ne yazar?",codeSnippet:`def selamla(ad):
    print(f"Selam {ad}!")

selamla("Can")
selamla("Ada")`,codeSnippetByLang:{python:`def selamla(ad):
    print(f"Selam {ad}!")

selamla("Can")
selamla("Ada")`,csharp:`static void selamla(string ad) {
    Console.WriteLine($"Selam {ad}!");
}
selamla("Can");
selamla("Ada");`,javascript:`function selamla(ad) {
    console.log(\`Selam \${ad}!\`);
}
selamla("Can");
selamla("Ada");`,cpp:`void selamla(string ad) {
    cout << "Selam " << ad << "!" << endl;
}
selamla("Can");
selamla("Ada");`},options:[`Selam Can!
Selam Ada!`,`Selam ad!
Selam ad!`,`Can
Ada`,"Hiçbir şey yazmaz"],correctAnswer:`Selam Can!
Selam Ada!`,hint:'İlk çağrıda ad = "Can", ikinci çağrıda ad = "Ada" olur.',explanation:'Fonksiyon her çağrıldığında aldığı parametreyle yeniden çalışır: önce "Selam Can!", sonra "Selam Ada!".'},{id:"u5-l1-e2",type:"fill",prompt:"Python'da yeni bir fonksiyon tanımlamak için hangi anahtar kelime kullanılır?",codeSnippet:`___ alkis(kere):
    print("👏" * kere)

alkis(3)`,options:["def","function","func","create"],correctAnswer:"def",hint:'İngilizce "define" (tanımla) kelimesinin ilk 3 harfi!',explanation:"Python'da tüm fonksiyonlar def anahtar kelimesiyle başlar ve satır sonuna : konur."},{id:"u5-l1-e3",type:"code",storyNote:"Oyun arayüzü için tekrar kullanılabilir bir enerji göstergesi yaz!",prompt:'enerji_yaz(isim, guc) adında bir fonksiyon tanımla; ekrana "{isim}: {guc}%" yazdırsın. (Alttaki test çağrısını silme!)',starterCode:`# enerji_yaz(isim, guc) fonksiyonunu tanımla:
def enerji_yaz(isim, guc):
    pass

# Aşağıdaki test satırını değiştirme:
enerji_yaz(oyuncu, deger)`,starterCodeByLang:{python:`# enerji_yaz(isim, guc) fonksiyonunu tanımla:
def enerji_yaz(isim, guc):
    pass

# Aşağıdaki test satırını değiştirme:
enerji_yaz(oyuncu, deger)`,csharp:`// enerji_yaz(string isim, int guc) fonksiyonunu tamamla:
static void enerji_yaz(string isim, int guc) {
    // Console.WriteLine($"{isim}: {guc}%");
}

// Aşağıdaki test satırını değiştirme:
enerji_yaz(oyuncu, deger);`,javascript:`// enerji_yaz(isim, guc) fonksiyonunu tamamla:
function enerji_yaz(isim, guc) {
    // console.log(\`\${isim}: \${guc}%\`);
}

// Aşağıdaki test satırını değiştirme:
enerji_yaz(oyuncu, deger);`,cpp:`// enerji_yaz(string isim, int guc) fonksiyonunu tamamla:
void enerji_yaz(string isim, int guc) {
    // cout << isim << ": " << guc << "%" << endl;
}

// Aşağıdaki test satırını değiştirme:
enerji_yaz(oyuncu, deger);`},language:"python",tests:[{description:'oyuncu="Robo", deger=80 -> "Robo: 80%"',presetVars:{oyuncu:"Robo",deger:80},expectedOutput:"Robo: 80%",mustInclude:["def enerji_yaz"]},{description:'oyuncu="Nova", deger=100 -> "Nova: 100%"',presetVars:{oyuncu:"Nova",deger:100},expectedOutput:"Nova: 100%"}],hint:'Fonksiyon gövdesinde isim ve guc parametrelerini "{isim}: {guc}%" biçiminde yazdır!',explanation:"Harika! İki parametreli kendi fonksiyonunu yazdın ve farklı oyuncular için çalıştırdın."}]},{id:"u5-l2",unitId:"unit-5",title:"return Değeri",subtitle:"Fonksiyondan sonuç geri döndür",icon:"🎁",xpReward:85,durationMin:8,conceptSummary:"print() sadece ekrana yazı basar; return ise hesaplanan gerçek sonucu çağıran koda TESLİM EDER! Böylece fonksiyonun ürettiği değeri bir değişkene koyabilir, matematikte kullanabilir veya başka bir fonksiyona paslayabilirsin. Ayrıca return çalıştığı anda fonksiyon hemen sonlanır!",cheatCode:`def kare(x):
    return x * x

sonuc = kare(5) + 10
print(sonuc)   # 35`,cheatCodeByLang:{python:`def kare(x):
    return x * x

sonuc = kare(5) + 10
print(sonuc)   # 35`,csharp:`static int kare(int x) {
    return x * x;
}
int sonuc = kare(5) + 10;
Console.WriteLine(sonuc); // 35`,javascript:`function kare(x) {
    return x * x;
}
let sonuc = kare(5) + 10;
console.log(sonuc); // 35`,cpp:`int kare(int x) {
    return x * x;
}
int sonuc = kare(5) + 10;
cout << sonuc << endl; // 35`},lectureSlides:[{title:"print() vs return: Çömezlerin En Büyük Aydınlanma Anı!",emoji:"🎁",story:`Bir arkadaşına "25'in karesini hesapla" dedin. Eğer sadece yüksek sesle "625!" diye bağırırsa (print), sen o sayıyı kağıdına geçirip üstüne 10 ekleyemezsin. Ama sana üzerinde 625 yazan bir kart uzatırsa (return), artık o değer SENİNDİR!`,analogy:"print() bir hesap makinesinin ekranına bakmak gibidir; return ise çıkan sonucu kopyalayıp yeni bir formüle yapıştırmaktır!",hocaQuote:"Profesyonel kural: Hesap yapan fonksiyonlar ekrana yazmaz, return eder! Yazdırma işini dışarıdaki kod yapar. Böylece fonksiyonunu hem oyunda, hem web'de, hem testte kullanabilirsin! 🏆",codeByLang:{python:`def iki_kati(x):
    return x * 2

sonuc = iki_kati(6) + 3  # 12 + 3
print(sonuc)             # 15`,csharp:`static int iki_kati(int x) {
    return x * 2;
}
int sonuc = iki_kati(6) + 3;
Console.WriteLine(sonuc); // 15`,javascript:`function iki_kati(x) {
    return x * 2;
}
let sonuc = iki_kati(6) + 3;
console.log(sonuc); // 15`,cpp:`int iki_kati(int x) {
    return x * 2;
}
int sonuc = iki_kati(6) + 3;
cout << sonuc << endl; // 15`},memoryTrace:[{stepLabel:"Adım 1: Fonksiyon Çağrıldı",codeLine:"sonuc = iki_kati(6) + 3",vars:{x:"6",cagri_yigini:"iki_kati(6)"},output:"",note:"Çağrı yığınında iki_kati(6) açıldı ve x = 6 oldu."},{stepLabel:"Adım 2: return Değeri Teslim Etti",codeLine:"return 6 * 2  ->  12",vars:{donen_deger:"12",cagri_yigini:"ana programa dönüldü"},output:"",note:"iki_kati(6) ifadesi sihirli biçimde 12 sayısına dönüştü!"},{stepLabel:"Adım 3: Kalan Hesap & Çıktı",codeLine:"sonuc = 12 + 3 -> print(sonuc)",vars:{sonuc:"15"},output:"15",note:"12 + 3 = 15 hesaplandı ve ekrana basıldı!"}]},{title:"return Çalıştığı An Fonksiyon Biter!",emoji:"🚪",story:'return aynı zamanda bir çıkış kapısıdır! return satırından sonra aynı blokta yazdığın hiçbir kod çalışmaz (ölü kod olur). Bu özellik "erken çıkış" (early return) için çok kullanışlıdır!',analogy:"Sınav kağıdını hocaya teslim edip sınıftan çıktığında (return), arkada bıraktığın soruları artık çözemezsin!",hocaQuote:`return'ü unuttuğunda Python sana nazikçe "None" (hiçbir şey) verir. Sonra None + 5 yazınca program bağırır! 😂`,rookieMistake:{bad:`def topla(a, b):
    print(a + b)      # return yok!

x = topla(3, 4) + 10  # TypeError: None + 10 olmaz!`,good:`def topla(a, b):
    return a + b      # Gerçek sayıyı döndürür!

x = topla(3, 4) + 10  # 17!`,why:"print() sadece konsola metin yazar, çağırana None döndürür. Sonucu başka bir hesapta kullanacaksan daima return kullan!"},codeByLang:{python:`def bol(a, b):
    if b == 0:
        return 0   # Erken güvenli çıkış!
    return a / b`,csharp:`static double bol(double a, double b) {
    if (b == 0) return 0;
    return a / b;
}`,javascript:`function bol(a, b) {
    if (b === 0) return 0;
    return a / b;
}`,cpp:`double bol(double a, double b) {
    if (b == 0) return 0;
    return a / b;
}`}}],tryItCode:{python:`# Fonksiyonları zincirleyerek süper hesaplar yap!
def hasar_hesapla(guc, kritik):
    if kritik:
        return guc * 2
    return guc

toplam_vurus = hasar_hesapla(25, True) + hasar_hesapla(25, False)
print("Toplam Vuruş Hasarı:", toplam_vurus)`,csharp:`// Fonksiyonları zincirleyerek süper hesaplar yap!
static int hasarHesapla(int guc, bool kritik) {
    if (kritik) return guc * 2;
    return guc;
}
int toplamVurus = hasarHesapla(25, true) + hasarHesapla(25, false);
Console.WriteLine("Toplam Vuruş Hasarı: " + toplamVurus);`,javascript:`// Fonksiyonları zincirleyerek süper hesaplar yap!
function hasarHesapla(guc, kritik) {
    if (kritik) return guc * 2;
    return guc;
}
let toplamVurus = hasarHesapla(25, true) + hasarHesapla(25, false);
console.log("Toplam Vuruş Hasarı:", toplamVurus);`,cpp:`// Fonksiyonları zincirleyerek süper hesaplar yap!
int hasarHesapla(int guc, bool kritik) {
    if (kritik) return guc * 2;
    return guc;
}
int toplamVurus = hasarHesapla(25, true) + hasarHesapla(25, false);
cout << "Toplam Vurus Hasari: " << toplamVurus << endl;`},faq:[{q:"Bir fonksiyon birden fazla değer return edebilir mi?",a:"Python'da evet! return en_kucuk, en_buyuk yazabilirsin (arkada demet/tuple döner). JS, C# ve C++'ta ise birden fazla değeri dizi, nesne veya struct içine paketleyip döndürürüz!"},{q:"Bir fonksiyon kendi kendini çağırabilir mi?",a:'EVET! Buna "Özyineleme" (Recursion) denir! Örneğin faktöriyel: faktoriyel(n) = n * faktoriyel(n - 1). Durma şartı (base case) olduğu sürece mükemmel çalışır!'},{q:"Çağrı Yığını (Call Stack) nedir?",a:'Bir fonksiyon başka bir fonksiyonu çağırdığında bilgisayar geri döneceği yeri hatırlamak için üst üste tabak gibi dizilen bir belleğe (Call Stack) not alır. Çok derine inip durmazsan "Stack Overflow" (yığın taşması) olur!'}],exercises:[{id:"u5-l2-e1",type:"predict",prompt:"return edilen değer + 3 ile toplandığında ekrana ne yazar?",codeSnippet:`def iki_kati(x):
    return x * 2

sonuc = iki_kati(6) + 3
print(sonuc)`,codeSnippetByLang:{python:`def iki_kati(x):
    return x * 2

sonuc = iki_kati(6) + 3
print(sonuc)`,csharp:`static int iki_kati(int x) {
    return x * 2;
}
int sonuc = iki_kati(6) + 3;
Console.WriteLine(sonuc);`,javascript:`function iki_kati(x) {
    return x * 2;
}
let sonuc = iki_kati(6) + 3;
console.log(sonuc);`,cpp:`int iki_kati(int x) {
    return x * 2;
}
int sonuc = iki_kati(6) + 3;
cout << sonuc << endl;`},options:["15","12","18","None"],correctAnswer:"15",hint:"iki_kati(6) -> 12 döndürür. 12 + 3 = ?",explanation:"iki_kati(6) fonksiyonu 12 değerini geri döndürür; 12 + 3 işlemi 15 sonucunu verir."},{id:"u5-l2-e2",type:"parsons",prompt:"Bir sayının karesini döndüren fonksiyonu tanımlayıp 5 için çağıran kodu sıraya diz:",parsonsBlocks:["print(cevap)","    return n * n","cevap = kare(5)","def kare(n):"],parsonsOrder:["def kare(n):","    return n * n","cevap = kare(5)","print(cevap)"],hint:"Fonksiyonu çağırmadan önce def ile tanımlamalı, return satırını içeri girintilemelisin.",explanation:"Süper! Önce def kare(n): ve gövdesi tanımlanır, ardından çağrılıp sonucu yazdırılır."},{id:"u5-l2-e3",type:"code",storyNote:"Turnuva puan hesaplayıcısı: Her altın 10 puan, her gümüş 5 puan!",prompt:"toplam_puan(altin, gumus) fonksiyonunu yaz: toplam puanı return etsin. (Alttaki test yazdırma satırını silme!)",starterCode:`def toplam_puan(altin, gumus):
    # Her altın 10 puan, her gümüş 5 puan: sonucu return et!
    return 0

# Test satırı (değiştirme):
print(toplam_puan(a, g))`,starterCodeByLang:{python:`def toplam_puan(altin, gumus):
    # Her altın 10 puan, her gümüş 5 puan: sonucu return et!
    return 0

# Test satırı (değiştirme):
print(toplam_puan(a, g))`,csharp:`static int toplam_puan(int altin, int gumus) {
    // Her altın 10 puan, her gümüş 5 puan: sonucu return et!
    return 0;
}

// Test satırı (değiştirme):
Console.WriteLine(toplam_puan(a, g));`,javascript:`function toplam_puan(altin, gumus) {
    // Her altın 10 puan, her gümüş 5 puan: sonucu return et!
    return 0;
}

// Test satırı (değiştirme):
console.log(toplam_puan(a, g));`,cpp:`int toplam_puan(int altin, int gumus) {
    // Her altın 10 puan, her gümüş 5 puan: sonucu return et!
    return 0;
}

// Test satırı (değiştirme):
cout << toplam_puan(a, g) << endl;`},language:"python",tests:[{description:"3 altın, 2 gümüş -> 40 puan",presetVars:{a:3,g:2},expectedOutput:"40",mustInclude:["def toplam_puan","return"]},{description:"0 altın, 5 gümüş -> 25 puan",presetVars:{a:0,g:5},expectedOutput:"25"},{description:"4 altın, 4 gümüş -> 60 puan",presetVars:{a:4,g:4},expectedOutput:"60"}],hint:"return altin * 10 + gumus * 5 yazman yeterli!",explanation:"Mükemmel! Fonksiyonun return ile hesaplanmış sayıyı döndürdüğü için onu her yerde kullanabiliriz."}]},{id:"u5-l3",unitId:"unit-5",title:"Hata Ayıklama Sanatı",subtitle:"Gerçek yazılımcı gibi bug avla",icon:"🕵️",xpReward:90,durationMin:9,conceptSummary:"İyi bir yazılımcı hiç hata yapmayan değil, hatayı hızla bulup düzelten kişidir! En yaygın 3 mantık hatası (bug): (1) Fonksiyonda return unutmak (None/undefined döner), (2) Döngü sınırında 1 eksik kalmak (off-by-one), (3) Çarpım veya maksimum başlangıç değerini 0 seçmek!",cheatCode:`# YANLIŞ: çarpım 0'dan başlarsa hep 0 olur!
# DOĞRU:
sonuc = 1
for i in range(1, n + 1):
    sonuc *= i`,cheatCodeByLang:{python:`# Çarpım -> 1'den başla! Max -> liste[0]'dan başla!
sonuc = 1
for i in range(1, n + 1):
    sonuc *= i`,csharp:`int sonuc = 1;
for (int i = 1; i <= n; i++) {
    sonuc *= i;
}`,javascript:`let sonuc = 1;
for (let i = 1; i <= n; i++) {
    sonuc *= i;
}`,cpp:`int sonuc = 1;
for (int i = 1; i <= n; i++) {
    sonuc *= i;
}`},lectureSlides:[{title:"Böcek (Bug) Kelimesi Gerçek Bir Güveden Geliyor!",emoji:"🕵️",story:'1947 yılında efsane mühendis Grace Hopper, dev Harvard Mark II bilgisayarının bozulma sebebini araştırırken rölelerin arasına sıkışmış gerçek bir güve (bug) buldu ve defterine bantladı! O günden beri kod hatalarına "bug", temizlemeye de "debugging" denir.',analogy:"Hata ayıklama dedektifliktir! 3 tür hata vardır: (1) Sözdizimi Hatası (yazım yanlışı), (2) Çalışma Hatası (sıfıra bölme gibi), (3) En sinsisi: Mantık Hatası (kod çalışır ama yanlış sonuç üretir!).",hocaQuote:'Sözdizimi hatasından korkma, bilgisayar yerini parmakla gösterir. Asıl düşman sessiz mantık hatalarıdır — onları da "uç durum" (edge case) testleriyle avlarız! 🔍',codeByLang:{python:`# Negatif sayılarda en_buyuk = 0 dersen 0 kazanır!
# DOĞRUSU: İlk elemanla başla!
def en_buyuk(liste):
    en_b = liste[0]
    for x in liste:
        if x > en_b:
            en_b = x
    return en_b`,csharp:`static int en_buyuk(int[] liste) {
    int en_b = liste[0];
    foreach (int x in liste) {
        if (x > en_b) en_b = x;
    }
    return en_b;
}`,javascript:`function en_buyuk(liste) {
    let en_b = liste[0];
    for (let x of liste) {
        if (x > en_b) en_b = x;
    }
    return en_b;
}`,cpp:`int en_buyuk(vector<int> liste) {
    int en_b = liste[0];
    for (int x : liste) {
        if (x > en_b) en_b = x;
    }
    return en_b;
}`},memoryTrace:[{stepLabel:"Test: [-10, -3, -25]",codeLine:"en_b = liste[0]",vars:{liste:"[-10, -3, -25]",en_b:"-10"},output:"",note:"0 yerine liste[0] (-10) ile başladık — harika karar!"},{stepLabel:"Tur 2: x = -3",codeLine:"if -3 > -10: en_b = -3",vars:{x:"-3",en_b:"-3"},output:"",note:"-3, -10'dan büyüktür! Yeni şampiyon -3 oldu."},{stepLabel:"Tur 3: x = -25",codeLine:"if -25 > -3 -> False",vars:{x:"-25",en_b:"-3"},output:"",note:"-25 daha küçük olduğu için şampiyon değişmedi."},{stepLabel:"Sonuç Döndü",codeLine:"return -3",vars:{en_b:"-3"},output:"-3",note:"Eğer en_b = 0 deseydik listede hiç olmayan 0 dönecekti! Uç durum kurtarıldı!"}]},{title:"3 Altın Hata Avı Tekniği (Lastik Ördek & Ara Print)",emoji:"🦆",story:"Profesyonel yazılımcılar bir bug'a takıldıklarında masalarındaki lastik ördeğe kodu satır satır yüksek sesle anlatırlar (Rubber Duck Debugging) — çoğu zaman cümleyi bitirmeden hatayı kendileri görürler!",analogy:'Bozuk bir boruda sızıntı ararken her vananın önüne bir kova koymak = kodda kritik satırlara geçici print("DEBUG:", x) koymak!',hocaQuote:'Aklın karıştığında tahminde bulunma: "Kodun ne yaptığını SANDIĞIN" değil, "gerçekte NE YAPTIĞI" önemlidir! Değişkeni yazdır ve gözünle gör! 👀',rookieMistake:{bad:`def faktoriyel(n):
    sonuc = 0             # HATA 1: 0 ile çarpım hep 0!
    for i in range(1, n): # HATA 2: n dahil değil!
        sonuc *= i
    return sonuc`,good:`def faktoriyel(n):
    sonuc = 1
    for i in range(1, n + 1):
        sonuc *= i
    return sonuc`,why:"Çarpımın başlangıcı 1 olmalı ve n! hesabında n sayısı da döngüye dahil edilmelidir."},codeByLang:{python:`# Faktöriyel 5! = 1 * 2 * 3 * 4 * 5 = 120
def faktoriyel(n):
    sonuc = 1
    for i in range(1, n + 1):
        sonuc *= i
    return sonuc
print(faktoriyel(5))`,csharp:`static int faktoriyel(int n) {
    int sonuc = 1;
    for (int i = 1; i <= n; i++) sonuc *= i;
    return sonuc;
}
Console.WriteLine(faktoriyel(5));`,javascript:`function faktoriyel(n) {
    let sonuc = 1;
    for (let i = 1; i <= n; i++) sonuc *= i;
    return sonuc;
}
console.log(faktoriyel(5));`,cpp:`int faktoriyel(int n) {
    int sonuc = 1;
    for (int i = 1; i <= n; i++) sonuc *= i;
    return sonuc;
}
cout << faktoriyel(5) << endl;`}}],tryItCode:{python:`# Hata avı laboratuvarı: Negatif sıcaklıkların en yükseğini bul!
sicakliklar = [-12, -4, -19, -2, -8]
en_sicak = sicakliklar[0]
for s in sicakliklar:
    if s > en_sicak:
        en_sicak = s
print("En yüksek sıcaklık:", en_sicak)`,csharp:`// Hata avı laboratuvarı: Negatif sıcaklıkların en yükseğini bul!
int[] sicakliklar = { -12, -4, -19, -2, -8 };
int enSicak = sicakliklar[0];
foreach (int s in sicakliklar) {
    if (s > enSicak) enSicak = s;
}
Console.WriteLine("En yüksek sıcaklık: " + enSicak);`,javascript:`// Hata avı laboratuvarı: Negatif sıcaklıkların en yükseğini bul!
let sicakliklar = [-12, -4, -19, -2, -8];
let enSicak = sicakliklar[0];
for (let s of sicakliklar) {
    if (s > enSicak) enSicak = s;
}
console.log("En yüksek sıcaklık:", enSicak);`,cpp:`// Hata avı laboratuvarı: Negatif sıcaklıkların en yükseğini bul!
vector<int> sicakliklar = {-12, -4, -19, -2, -8};
int enSicak = sicakliklar[0];
for (int s : sicakliklar) {
    if (s > enSicak) enSicak = s;
}
cout << "En yuksek sicaklik: " << enSicak << endl;`},faq:[{q:'"Off-by-one" (bir eksik/fazla) hatası neden yazılımda bu kadar meşhur?',a:"Çünkü 0 tabanlı indeksler, yarı-açık range(1, n) sınırları ve < ile <= farkı insan beynini çok kolay yanıltır! Bir döngü yazdığında ilk turda ve son turda i'nin tam olarak kaç olduğunu mutlaka zihninden kontrol et."},{q:"Hata mesajı (Traceback) görünce ne yapmalıyım? Çoğu kişi okuyup korkuyor!",a:"Hata mesajı düşmanın değil, en iyi dostundur! Her zaman EN ALT satırdan okumaya başla: önce hatanın türünü (TypeError, IndexError), sonra satır numarasını gör!"},{q:"Uç durum (Edge Case) ne demek?",a:'Normal girdilerin dışında kalan ekstrem durumlardır: boş liste [], 0 sayısı, negatif sayılar, tek elemanlı liste veya dev sayılar! Kodunu sadece "kolay" örnekle değil uç durumlarla test et!'}],exercises:[{id:"u5-l3-e1",type:"predict",storyNote:"return unutulursa Python ne döndürür?",prompt:"Bu Python fonksiyonu çalıştırıldığında ekrana ne yazar?",codeSnippet:`def indirim(fiyat):
    yeni = fiyat - 20

print(indirim(100))`,options:["None","80","100","Hata verir"],correctAnswer:"None",hint:"Fonksiyon yeni değişkenini hesapladı ama return ile geri vermedi!",explanation:"Python'da return olmayan bir fonksiyon otomatik olarak None (hiçbir şey) döndürür."},{id:"u5-l3-e2",type:"debug",storyNote:"Faktöriyel (5! = 1*2*3*4*5 = 120) fonksiyonunda 2 gizli bug var!",prompt:"faktoriyel(n) fonksiyonundaki 2 mantık hatasını bul ve düzelt.",starterCode:`def faktoriyel(n):
    sonuc = 0
    for i in range(1, n):
        sonuc = sonuc * i
    return sonuc

# Test satırı (değiştirme):
print(faktoriyel(sayi))`,starterCodeByLang:{python:`def faktoriyel(n):
    sonuc = 0
    for i in range(1, n):
        sonuc = sonuc * i
    return sonuc

# Test satırı (değiştirme):
print(faktoriyel(sayi))`,csharp:`static int faktoriyel(int n) {
    int sonuc = 0;
    for (int i = 1; i < n; i++) {
        sonuc = sonuc * i;
    }
    return sonuc;
}

// Test satırı (değiştirme):
Console.WriteLine(faktoriyel(sayi));`,javascript:`function faktoriyel(n) {
    let sonuc = 0;
    for (let i = 1; i < n; i++) {
        sonuc = sonuc * i;
    }
    return sonuc;
}

// Test satırı (değiştirme):
console.log(faktoriyel(sayi));`,cpp:`int faktoriyel(int n) {
    int sonuc = 0;
    for (int i = 1; i < n; i++) {
        sonuc = sonuc * i;
    }
    return sonuc;
}

// Test satırı (değiştirme):
cout << faktoriyel(sayi) << endl;`},language:"python",tests:[{description:"faktoriyel(5) -> 120 dönmeli",presetVars:{sayi:5},expectedOutput:"120",mustInclude:["def faktoriyel","return"]},{description:"faktoriyel(4) -> 24 dönmeli",presetVars:{sayi:4},expectedOutput:"24"},{description:"faktoriyel(1) -> 1 dönmeli",presetVars:{sayi:1},expectedOutput:"1"}],hint:"Çarpma etkisiz elemanı 0 değil 1'dir (sonuc = 1). Ayrıca n dahil olmalı (range(1, n + 1) veya i <= n)!",explanation:"Dedektif gibi çözdün! Çarpımlarda başlangıç 1 olmalı ve son sayı n döngüye dahil edilmeli."},{id:"u5-l3-e3",type:"debug",storyNote:"Bu fonksiyon negatif sayılar gelince yanlış sonuç veriyor!",prompt:"en_buyuk(liste) fonksiyonunu hem pozitif hem negatif listelerde en büyük sayıyı döndürecek şekilde düzelt.",starterCode:`def en_buyuk(liste):
    en_b = 0
    for x in liste:
        if x < en_b:
            en_b = x
    return en_b

# Test satırı (değiştirme):
print(en_buyuk(sayilar))`,starterCodeByLang:{python:`def en_buyuk(liste):
    en_b = 0
    for x in liste:
        if x < en_b:
            en_b = x
    return en_b

# Test satırı (değiştirme):
print(en_buyuk(sayilar))`,csharp:`static int en_buyuk(int[] liste) {
    int en_b = 0;
    foreach (int x in liste) {
        if (x < en_b) {
            en_b = x;
        }
    }
    return en_b;
}

// Test satırı (değiştirme):
Console.WriteLine(en_buyuk(sayilar));`,javascript:`function en_buyuk(liste) {
    let en_b = 0;
    for (let x of liste) {
        if (x < en_b) {
            en_b = x;
        }
    }
    return en_b;
}

// Test satırı (değiştirme):
console.log(en_buyuk(sayilar));`,cpp:`int en_buyuk(vector<int> liste) {
    int en_b = 0;
    for (int x : liste) {
        if (x < en_b) {
            en_b = x;
        }
    }
    return en_b;
}

// Test satırı (değiştirme):
cout << en_buyuk(sayilar) << endl;`},language:"python",tests:[{description:"[4, 19, 7, 12] -> 19 dönmeli",presetVars:{sayilar:[4,19,7,12]},expectedOutput:"19",mustInclude:["def en_buyuk"]},{description:"Negatif liste [-10, -3, -25] -> -3 dönmeli",presetVars:{sayilar:[-10,-3,-25]},expectedOutput:"-3"}],hint:"en_b = liste[0] ile başla (0 olursa negatif sayılarda yanlış olur!) ve x < en_b yerine x > en_b yaz.",explanation:"Muhteşem! Sınır durumlarını (negatif sayılar gibi) test etmek profesyonel yazılımcı alışkanlığıdır."}]},{id:"u5-l4",unitId:"unit-5",title:"Mini Algoritma Meydan Okuması",subtitle:"Bölüm 5 Finali: Palindrom & FizzBuzz!",icon:"👑",xpReward:100,durationMin:9,conceptSummary:'Bölüm 5 finaline geldin! Öğrendiğin her şeyi (değişken, if/elif, döngü, dilimleme, fonksiyon) birleştirip bilgisayar biliminin iki efsane klasik problemini çözeceksin: Palindrom Kontrolü ("kabak" == tersten "kabak") ve yazılım mülakatlarının efsanesi FizzBuzz!',cheatCode:`# Palindrom fikri:
kelime.lower() == kelime.lower()[::-1]

# FizzBuzz sırası (önce 15 veya 3 ve 5!):
if i % 3 == 0 and i % 5 == 0:
    print("FizzBuzz")`,cheatCodeByLang:{python:`# Palindrom:
k = kelime.lower()
return k == k[::-1]

# FizzBuzz (en özel şart EN ÜSTE!):
if i % 3 == 0 and i % 5 == 0:
    print("FizzBuzz")`,csharp:`// FizzBuzz sırası:
if (i % 3 == 0 && i % 5 == 0) { Console.WriteLine("FizzBuzz"); }
else if (i % 3 == 0) { Console.WriteLine("Fizz"); }
else if (i % 5 == 0) { Console.WriteLine("Buzz"); }
else { Console.WriteLine(i); }`,javascript:`// Palindrom:
let k = kelime.toLowerCase();
return k === k.split("").reverse().join("");`,cpp:`// FizzBuzz:
if (i % 3 == 0 && i % 5 == 0) { cout << "FizzBuzz" << endl; }
else if (i % 3 == 0) { cout << "Fizz" << endl; }
else if (i % 5 == 0) { cout << "Buzz" << endl; }
else { cout << i << endl; }`},lectureSlides:[{title:"Algoritma Düşüncesi: Dev Problemi Minik Adımlara Böl!",emoji:"🧩",story:'Google, Microsoft ve oyun stüdyoları mülakatlarında sıkça "FizzBuzz" veya "Palindrom" sorar. Amaç ezber değil; bir problemi sakin sakin küçük parçalara (normalize et -> ters çevir -> karşılaştır) ayırabilme becerisidir!',analogy:"Bir LEGO şatosu tek parça değildir! Değişkenler, if'ler, döngüler ve fonksiyonlar senin LEGO tuğlaların — şimdi hepsini birleştirip şatoyu kuruyorsun!",hocaQuote:`FizzBuzz'ta 15 sayısını yakalamak için hem 3 hem 5 şartını EN BAŞA koy! Yoksa 15 ilk kapıdan "Fizz" diye kaçıp gider! 🏃‍♂️`,codeByLang:{python:`def palindrom_mu(kelime):
    k = kelime.lower()
    return k == k[::-1]

print(palindrom_mu("Kabak"))   # True
print(palindrom_mu("KodArena"))# False`,csharp:`static bool palindrom_mu(string kelime) {
    string k = kelime.ToLower();
    string ters = "";
    for (int i = k.Length - 1; i >= 0; i--) ters += k[i];
    return k == ters;
}`,javascript:`function palindrom_mu(kelime) {
    let k = kelime.toLowerCase();
    return k === k.split("").reverse().join("");
}`,cpp:`bool palindrom_mu(string k) {
    string ters = "";
    for (int i = k.length() - 1; i >= 0; i--) ters = ters + k[i];
    return k == ters;
}`},memoryTrace:[{stepLabel:'Girdi: "Kabak"',codeLine:"k = kelime.lower()",vars:{kelime:'"Kabak"',k:'"kabak"'},output:"",note:'Büyük "K" ile küçük "k" farklı karakterlerdir! Önce hepsini küçük yaptık.'},{stepLabel:"Ters Çevirme",codeLine:"ters = k[::-1]",vars:{k:'"kabak"',ters:'"kabak"'},output:"",note:'Sondan başa okunduğunda yine "kabak" çıktı!'},{stepLabel:"Karşılaştırma & Dönüş",codeLine:"return k == ters",vars:{sonuc:'"kabak" == "kabak" -> True'},output:"True",note:"İki metin birebir aynı: Palindrom onaylandı!"}]},{title:"FizzBuzz: Koşul Sırasının Altın Kuralı",emoji:"👑",story:`1'den 15'e sayarken 3'ün katına "Fizz", 5'in katına "Buzz", ikisinin birden katına (15, 30...) "FizzBuzz" diyeceksin. En dar / en özel şartı (hem 3 hem 5) her zaman merdivenin en tepesine koy!`,analogy:'Bir turnuvada "Hem Matematik hem Fizik birincisi" ödülünü vermeden önce sadece "Matematik birincisi" ödülünü dağıtırsan özel ödül kimseye kalmaz!',hocaQuote:"Bu dersi bitirdiğinde artık temel programlama temelin kaya gibi sağlam — sırada Nesne Yönelimli Programlama (OOP) ve Algoritma Mühendisliği var! 🔥",rookieMistake:{bad:`if i % 3 == 0:
    print("Fizz")      # i=15 buraya girer!
elif i % 3 == 0 and i % 5 == 0:
    print("FizzBuzz")  # 15 buraya ASLA ulaşamaz!`,good:`if i % 3 == 0 and i % 5 == 0:
    print("FizzBuzz")  # Önce 15 yakalanır!
elif i % 3 == 0:
    print("Fizz")`,why:"15 sayısı 3'e de bölündüğü için i % 3 == 0 üste yazılırsa elif'teki FizzBuzz dalına asla geçilemez!"},codeByLang:{python:`for i in range(1, 16):
    if i % 3 == 0 and i % 5 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)`,csharp:`for (int i = 1; i <= 15; i++) {
    if (i % 3 == 0 && i % 5 == 0) Console.WriteLine("FizzBuzz");
    else if (i % 3 == 0) Console.WriteLine("Fizz");
    else if (i % 5 == 0) Console.WriteLine("Buzz");
    else Console.WriteLine(i);
}`,javascript:`for (let i = 1; i <= 15; i++) {
    if (i % 3 === 0 && i % 5 === 0) console.log("FizzBuzz");
    else if (i % 3 === 0) console.log("Fizz");
    else if (i % 5 === 0) console.log("Buzz");
    else console.log(i);
}`,cpp:`for (int i = 1; i <= 15; i++) {
    if (i % 3 == 0 && i % 5 == 0) cout << "FizzBuzz" << endl;
    else if (i % 3 == 0) cout << "Fizz" << endl;
    else if (i % 5 == 0) cout << "Buzz" << endl;
    else cout << i << endl;
}`}}],tryItCode:{python:`# FizzBuzz ve Palindrom ikilisini dene!
kelime = "Kayak"
print(kelime, "palindrom mu?", kelime.lower() == kelime.lower()[::-1])

for i in range(1, 16):
    if i % 15 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)`,csharp:`// FizzBuzz testini canlı çalıştır!
for (int i = 1; i <= 15; i++) {
    if (i % 15 == 0) { Console.WriteLine("FizzBuzz"); }
    else if (i % 3 == 0) { Console.WriteLine("Fizz"); }
    else if (i % 5 == 0) { Console.WriteLine("Buzz"); }
    else { Console.WriteLine(i); }
}`,javascript:`// Palindrom ve FizzBuzz canlı test!
let kelime = "Kayak";
let k = kelime.toLowerCase();
console.log(kelime, "palindrom mu?", k === k.split("").reverse().join(""));
for (let i = 1; i <= 15; i++) {
    if (i % 15 === 0) console.log("FizzBuzz");
    else if (i % 3 === 0) console.log("Fizz");
    else if (i % 5 === 0) console.log("Buzz");
    else console.log(i);
}`,cpp:`// Palindrom ve FizzBuzz canlı test!
string k = "kabak";
string ters = "";
for (int i = k.length() - 1; i >= 0; i--) ters = ters + k[i];
cout << "Palindrom mu: " << (k == ters) << endl;
for (int i = 1; i <= 15; i++) {
    if (i % 15 == 0) { cout << "FizzBuzz" << endl; }
    else if (i % 3 == 0) { cout << "Fizz" << endl; }
    else if (i % 5 == 0) { cout << "Buzz" << endl; }
    else { cout << i << endl; }
}`},faq:[{q:"i % 3 == 0 and i % 5 == 0 yerine i % 15 == 0 yazsam aynı mı olur?",a:"Matematiksel olarak EVET! 3 ve 5 aralarında asal olduğu için ikisine birden bölünen tüm sayılar 15'in katıdır. İkisi de geçerli ve tertemizdir!"},{q:"Palindrom kontrolünü kelimenin tersini yeni bellek açmadan nasıl yaparız?",a:"İki İşaretçi (Two Pointers) tekniğiyle! Bir işaretçi 0'dan, diğeri sondan ortaya doğru yürür; harfler uyuşmazsa anında False döner. Bu yöntem ekstra bellek (O(1) space) harcamaz!"},{q:"Neden şirketler hâlâ FizzBuzz gibi basit görünen soruları soruyor?",a:"Çünkü kod yazarken koşul sırasını doğru kurabiliyor musun, mod operatörünü biliyor musun ve paniklemeden temiz kod yazabiliyor musun 2 dakikada ölçer!"}],exercises:[{id:"u5-l4-e1",type:"predict",prompt:"Klasik FizzBuzz kuralı! x = 15 için ekrana ne yazar?",codeSnippet:`x = 15
if x % 3 == 0 and x % 5 == 0:
    print("FizzBuzz")
elif x % 3 == 0:
    print("Fizz")
elif x % 5 == 0:
    print("Buzz")
else:
    print(x)`,codeSnippetByLang:{python:`x = 15
if x % 3 == 0 and x % 5 == 0:
    print("FizzBuzz")
elif x % 3 == 0:
    print("Fizz")
elif x % 5 == 0:
    print("Buzz")
else:
    print(x)`,csharp:`int x = 15;
if (x % 3 == 0 && x % 5 == 0) { Console.WriteLine("FizzBuzz"); }
else if (x % 3 == 0) { Console.WriteLine("Fizz"); }
else if (x % 5 == 0) { Console.WriteLine("Buzz"); }
else { Console.WriteLine(x); }`,javascript:`let x = 15;
if (x % 3 === 0 && x % 5 === 0) console.log("FizzBuzz");
else if (x % 3 === 0) console.log("Fizz");
else if (x % 5 === 0) console.log("Buzz");
else console.log(x);`,cpp:`int x = 15;
if (x % 3 == 0 && x % 5 == 0) { cout << "FizzBuzz" << endl; }
else if (x % 3 == 0) { cout << "Fizz" << endl; }
else if (x % 5 == 0) { cout << "Buzz" << endl; }
else { cout << x << endl; }`},options:["FizzBuzz","Fizz","Buzz","15"],correctAnswer:"FizzBuzz",hint:"15 hem 3'e hem 5'e tam bölünür ve ilk if koşulu bunu kontrol eder!",explanation:`FizzBuzz'ın sırrı hem 3 hem 5 kontrolünü EN BAŞTA yapmaktır; yoksa 15 sadece "Fizz" yazıp çıkardı.`},{id:"u5-l4-e2",type:"parsons",prompt:"Bir kelimenin tersten okunuşuyla aynı (palindrom) olup olmadığını kontrol eden kodu sıraya diz:",parsonsBlocks:['print(palindrom_mu("kabak"))',"    return kelime == ters","def palindrom_mu(kelime):","    ters = kelime[::-1]"],parsonsOrder:["def palindrom_mu(kelime):","    ters = kelime[::-1]","    return kelime == ters",'print(palindrom_mu("kabak"))'],hint:"Önce fonksiyon tanımı, içinde tersini alma, sonra karşılaştırmayı return etme, en sonda çağrı.",explanation:'Harika! "kabak" tersten de "kabak" olduğu için fonksiyon True döndürür.'},{id:"u5-l4-e3",type:"code",storyNote:"Bölüm 5 Final Testi 1/2: Büyük/küçük harfe takılmayan Palindrom Dedektörü!",prompt:"palindrom_mu(kelime) fonksiyonunu yaz: kelimeyi önce küçük harfe çevir, tersi kendisine eşitse True (true), değilse False (false) döndür.",starterCode:`def palindrom_mu(kelime):
    # Küçük harfe çevirip tersiyle karşılaştır ve return et:
    return False

# Test satırı (değiştirme):
print(palindrom_mu(girdi))`,starterCodeByLang:{python:`def palindrom_mu(kelime):
    # Küçük harfe çevirip tersiyle karşılaştır ve return et:
    return False

# Test satırı (değiştirme):
print(palindrom_mu(girdi))`,csharp:`static bool palindrom_mu(string kelime) {
    string k = kelime.ToLower();
    string ters = "";
    // k metnini sondan başa ters değişkenine ekle ve k == ters döndür:
    return false;
}

// Test satırı (değiştirme):
Console.WriteLine(palindrom_mu(girdi));`,javascript:`function palindrom_mu(kelime) {
    // toLowerCase() yapıp tersiyle karşılaştır ve return et:
    return false;
}

// Test satırı (değiştirme):
console.log(palindrom_mu(girdi));`,cpp:`bool palindrom_mu(string kelime) {
    string k = kelime.toLowerCase();
    string ters = "";
    // k metnini sondan başa ters değişkenine ekle ve k == ters döndür:
    return false;
}

// Test satırı (değiştirme):
cout << palindrom_mu(girdi) << endl;`},language:"python",tests:[{description:'"Kabak" (büyük harfli) -> True',presetVars:{girdi:"Kabak"},expectedOutput:"True",mustInclude:["def palindrom_mu","return"]},{description:'"KodArena" -> False',presetVars:{girdi:"KodArena"},expectedOutput:"False"},{description:'"kayak" -> True',presetVars:{girdi:"kayak"},expectedOutput:"True"}],hint:'Python: k = kelime.lower(); return k == k[::-1] · JS: k === k.split("").reverse().join("")',explanation:"Süper! Büyük/küçük harf farkını gidererek profesyonel bir palindrom kontrolü yazdın."},{id:"u5-l4-e4",type:"code",storyNote:"BÖLÜM 5 FİNALİ 2/2: Yazılım mülakatlarının efsanesi FizzBuzz!",prompt:`1'den hazır gelen n sayısına kadar (n dahil) gez: 3 ve 5'e bölünüyorsa "FizzBuzz", sadece 3'e bölünüyorsa "Fizz", sadece 5'e bölünüyorsa "Buzz", aksi halde sayının kendisini yazdır!`,starterCode:`# n değişkeni testlerden hazır geliyor
# 1'den n'e (dahil) klasik FizzBuzz yaz:
`,starterCodeByLang:{python:`# n değişkeni testlerden hazır geliyor
# 1'den n'e (dahil) klasik FizzBuzz yaz:
`,csharp:`// n değişkeni testlerden hazır geliyor
// 1'den n'e (dahil) klasik FizzBuzz yaz:
`,javascript:`// n değişkeni testlerden hazır geliyor
// 1'den n'e (dahil) klasik FizzBuzz yaz:
`,cpp:`// n değişkeni testlerden hazır geliyor
// 1'den n'e (dahil) klasik FizzBuzz yaz:
`},language:"python",tests:[{description:"n=5 için 1, 2, Fizz, 4, Buzz",presetVars:{n:5},expectedOutput:`1
2
Fizz
4
Buzz`,mustInclude:["for ","elif"]},{description:"n=15 için 15. satırda FizzBuzz olmalı",presetVars:{n:15},expectedOutput:`1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
Buzz
11
Fizz
13
14
FizzBuzz`}],hint:"1'den n'e kadar döngüde ilk if olarak (i % 3 == 0 and/&& i % 5 == 0) kontrolünü koy!",explanation:"HARİKA! 🎉 Bölüm 5 tamamlandı — Fonksiyon Mimarı rozetini kaptın! Şimdi Bölüm 6 (OOP) ve Bölüm 7 (Algoritmalar) seni bekliyor!"}]}]},{id:"unit-6",order:6,level:"orta",title:"Bölüm 6: Nesne Dünyası (OOP)",subtitle:"Oyun karakterlerini, robotları ve gerçek sistemleri sınıflarla modelle!",themeColor:"from-violet-500 via-purple-600 to-indigo-600",accentHex:"#7c3aed",badgeId:"unit_6",lessons:[{id:"u6-l1",unitId:"unit-6",title:"Sınıflar & Nesneler Nedir?",subtitle:"Kalıptan sınırsız oyun karakteri üret",icon:"🧱",xpReward:85,durationMin:8,conceptSummary:"Nesne Yönelimli Programlama (OOP), ilgili verileri (özellikler) ve o verilerle yapılan işleri (metotlar) tek bir pakette toplar! Sınıf (class) bir mimari plan/kalıptır; Nesne (object) ise o kalıptan üretilen gerçek karakterdir. Tek bir Kahraman sınıfından 1000 farklı kahraman nesnesi üretebilirsin!",cheatCode:`class Kahraman:
    def __init__(self, ad, can):
        self.ad = ad
        self.can = can

k1 = Kahraman("Ada", 100)
print(k1.ad, k1.can)`,cheatCodeByLang:{python:`class Kahraman:
    def __init__(self, ad, can):
        self.ad = ad
        self.can = can

k1 = Kahraman("Ada", 100)
print(k1.ad, k1.can)`,csharp:`class Kahraman {
    public string Ad;
    public int Can;
    public Kahraman(string ad, int can) {
        this.Ad = ad;
        this.Can = can;
    }
}
Kahraman k1 = new Kahraman("Ada", 100);
Console.WriteLine($"{k1.Ad}: {k1.Can}");`,javascript:`class Kahraman {
    constructor(ad, can) {
        this.ad = ad;
        this.can = can;
    }
}
let k1 = new Kahraman("Ada", 100);
console.log(k1.ad, k1.can);`,cpp:`class Kahraman {
public:
    string ad;
    int can;
    Kahraman(string a, int c) : ad(a), can(c) {}
};
Kahraman k1("Ada", 100);
cout << k1.ad << " " << k1.can << endl;`},lectureSlides:[{title:"Sınıf = Kurabiye Kalıbı, Nesne = Sıcak Kurabiye!",emoji:"🍪",story:'Bir RPG oyununda 50 düşman olduğunu düşün: dusman1_ad, dusman1_can, dusman2_ad, dusman2_can... diye 200 dağınık değişken açmak tam bir kaos olur! OOP bu kaosu bitirir: Önce bir "Dusman" sınıfı (kalıbı) tasarlarsın, sonra o kalıptan dilediğin kadar bağımsız nesne üretirsin!',analogy:"Sınıf bir arabanın fabrika çizimidir (tekerlek sayısı, rengi, hızı belli). Nesne ise o çizimden üretilen kırmızı veya mavi gerçek arabalardır — birine çarpınca diğeri çizilmez!",hocaQuote:"Unity'de (C#), Unreal'da (C++), Python yapay zekâ kütüphanelerinde ve web oyunlarında (JS) her şey nesnedir! OOP'yi anlayan yazılımcı artık büyük projeler kurabilir! 🏰",codeByLang:{python:`class Oyuncu:
    def __init__(self, ad, can):
        self.ad = ad
        self.can = can

o1 = Oyuncu("Ada", 100)
o2 = Oyuncu("Mert", 80)
print(o1.ad, o2.ad)  # Ada Mert`,csharp:`class Oyuncu {
    public string Ad;
    public int Can;
    public Oyuncu(string ad, int can) {
        this.Ad = ad;
        this.Can = can;
    }
}
Oyuncu o1 = new Oyuncu("Ada", 100);
Oyuncu o2 = new Oyuncu("Mert", 80);`,javascript:`class Oyuncu {
    constructor(ad, can) {
        this.ad = ad;
        this.can = can;
    }
}
let o1 = new Oyuncu("Ada", 100);
let o2 = new Oyuncu("Mert", 80);`,cpp:`class Oyuncu {
public:
    string ad;
    int can;
    Oyuncu(string a, int c) { ad = a; can = c; }
};`},memoryTrace:[{stepLabel:"Adım 1: Sınıf Kalıbı Tanımlandı",codeLine:"class Oyuncu: ...",vars:{Kalip:"Oyuncu (ad, can)"},output:"",note:"Henüz hiç oyuncu doğmadı; sadece üretim planı hazır."},{stepLabel:"Adım 2: İlk Nesne Doğdu (o1)",codeLine:'o1 = Oyuncu("Ada", 100)',vars:{"o1 (Heap #1)":'{ ad: "Ada", can: 100 }'},output:"",note:"Bellekte o1 için bağımsız bir nesne paketi açıldı."},{stepLabel:"Adım 3: İkinci Nesne Doğdu (o2)",codeLine:'o2 = Oyuncu("Mert", 80)',vars:{"o1 (Heap #1)":'{ ad: "Ada", can: 100 }',"o2 (Heap #2)":'{ ad: "Mert", can: 80 }'},output:"",note:"o1 ve o2 aynı kalıptan ama tamamen ayrı bellek adreslerinde yaşar!"},{stepLabel:"Adım 4: Özellikler Okundu",codeLine:"print(o1.ad, o2.can)",vars:{"o1.ad":'"Ada"',"o2.can":"80"},output:"Ada 80",note:"Nokta (.) operatörüyle her nesnenin kendi içindeki verilere eriştik!"}]},{title:"Perde Arkası Sır: Python Nesnesi Aslında Bir Sözlüktür!",emoji:"🔑",story:`Bilgisayar biliminin harika bir sırrı: Python'da bir nesnenin içindeki tüm özellikler perde arkasında __dict__ adlı bir sözlükte ({"ad": "Ada", "can": 100}) saklanır! Bu yüzden Python'da fabrika fonksiyonlarıyla sözlük döndürmek bile nesne modellemenin kalbidir.`,analogy:"Her nesne cebinde kendi kimlik kartını (özellik sözlüğünü) taşır: Adı ne? Canı kaç? Seviyesi ne?",hocaQuote:'Sınıf adlarını her zaman BüyükHarfle (PascalCase: OyunKarakteri) yazmak tüm dillerde evrensel gelenektir — görür görmez "bu bir sınıf!" diye tanırsın! ✨',rookieMistake:{bad:`o1 = Oyuncu("Ada", 100)
o2 = o1          # YENİ nesne değil, aynı nesneye 2. isim!
o2.can = 10      # o1.can da 10 olur!!`,good:`o1 = Oyuncu("Ada", 100)
o2 = Oyuncu("Ada", 100)  # İki bağımsız nesne!`,why:"Bir nesneyi başka değişkene = ile atamak kopyalamaz, sadece aynı RAM adresini (referansı) paylaşır!"},codeByLang:{python:`# Nesne modeli: Sözlük tabanlı fabrika (Python __dict__ mantığı)
def kahraman_olustur(ad, can):
    return {"ad": ad, "can": can}

k1 = kahraman_olustur("Ada", 100)
print(f"{k1['ad']}: {k1['can']} HP")`,csharp:`class Kahraman {
    public string Ad;
    public int Can;
    public Kahraman(string ad, int can) { this.Ad = ad; this.Can = can; }
}
Kahraman k1 = new Kahraman("Ada", 100);
Console.WriteLine($"{k1.Ad}: {k1.Can} HP");`,javascript:'class Kahraman {\n    constructor(ad, can) { this.ad = ad; this.can = can; }\n}\nlet k1 = new Kahraman("Ada", 100);\nconsole.log(`${k1.ad}: ${k1.can} HP`);',cpp:`// C++'ta fonksiyon + değişkenlerle nesne bilgisi yazdırma
void kahramanYaz(string ad, int can) {
    cout << ad << ": " << can << " HP" << endl;
}
kahramanYaz("Ada", 100);`}}],tryItCode:{python:`# Python nesne fabrikası (__dict__ modeli) ile 2 kahraman yarat!
def kahraman_olustur(ad, can, sinif):
    return {"ad": ad, "can": can, "sinif": sinif}

k1 = kahraman_olustur("Ada", 100, "Büyücü")
k2 = kahraman_olustur("Mert", 140, "Savaşçı")
print(f"{k1['ad']} ({k1['sinif']}) -> {k1['can']} HP")
print(f"{k2['ad']} ({k2['sinif']}) -> {k2['can']} HP")`,csharp:`// Gerçek C# sınıfı (class) ile 2 kahraman yarat!
class Kahraman {
    public string Ad;
    public int Can;
    public string Sinif;
    public Kahraman(string ad, int can, string sinif) {
        this.Ad = ad;
        this.Can = can;
        this.Sinif = sinif;
    }
}
Kahraman k1 = new Kahraman("Ada", 100, "Büyücü");
Kahraman k2 = new Kahraman("Mert", 140, "Savaşçı");
Console.WriteLine($"{k1.Ad} ({k1.Sinif}) -> {k1.Can} HP");
Console.WriteLine($"{k2.Ad} ({k2.Sinif}) -> {k2.Can} HP");`,javascript:`// Gerçek JavaScript sınıfı (class) ile 2 kahraman yarat!
class Kahraman {
    constructor(ad, can, sinif) {
        this.ad = ad;
        this.can = can;
        this.sinif = sinif;
    }
}
let k1 = new Kahraman("Ada", 100, "Büyücü");
let k2 = new Kahraman("Mert", 140, "Savaşçı");
console.log(\`\${k1.ad} (\${k1.sinif}) -> \${k1.can} HP\`);
console.log(\`\${k2.ad} (\${k2.sinif}) -> \${k2.can} HP\`);`,cpp:`// C++ ile iki kahramanın özelliklerini modelle!
void kahramanYaz(string ad, int can, string sinif) {
    cout << ad << " (" << sinif << ") -> " << can << " HP" << endl;
}
kahramanYaz("Ada", 100, "Buyucu");
kahramanYaz("Mert", 140, "Savasci");`},faq:[{q:"OOP (Nesne Yönelimli Programlama) olmasaydı ne olurdu?",a:"Küçük scriptler yazılabilir ama Minecraft, Spotify veya Chrome gibi milyon satırlık projelerde veriler ve fonksiyonlar birbirine girerdi! OOP kodu modüler, anlaşılır ve ekip çalışmasına uygun hale getirir."},{q:`C# ve JavaScript'te nesne üretirken neden "new" kelimesi var da Python'da yok?`,a:'C#, JavaScript ve Java yeni bir bellek örneği oluşturduğunu açıkça göstermek için "new" anahtar kelimesini kullanır. Python ise daha sade görünüm için doğrudan SınıfAdı() çağırmayı seçmiştir!'},{q:"Sınıf ile sözlük (dictionary) arasındaki fark nedir?",a:"Sözlük sadece anahtar-değer verisi tutar. Sınıf ise hem veriyi (özellikleri) hem o veriyi yöneten güvenli davranışları (metotları) tek çatı altında birleştirir ve her nesnenin aynı şablona uymasını garanti eder!"}],exercises:[{id:"u6-l1-e1",type:"predict",storyNote:"Oyuncu sınıfından iki bağımsız karakter üretiliyor!",prompt:"Bu Python OOP kodu çalıştırıldığında ekrana ne yazar?",codeSnippet:`class Oyuncu:
    def __init__(self, ad, can):
        self.ad = ad
        self.can = can

o1 = Oyuncu("Ada", 100)
o2 = Oyuncu("Mert", 80)
print(o1.ad, o2.can)`,options:["Ada 80","Ada 100","Mert 80","Oyuncu 80"],correctAnswer:"Ada 80",hint:'o1 nesnesinin adı "Ada", o2 nesnesinin canı ise 80!',explanation:'o1 ve o2 birbirinden bağımsız iki nesnedir: o1.ad -> "Ada", o2.can -> 80 döndürür.'},{id:"u6-l1-e2",type:"fill",prompt:"Python, C#, JavaScript ve C++'ta yeni bir sınıf (kalıp) tanımlamak için hangi evrensel anahtar kelime kullanılır?",codeSnippet:`___ Kahraman:
    def __init__(self, ad):
        self.ad = ad`,options:["class","def","object","struct_new"],correctAnswer:"class",hint:'İngilizce "sınıf" kelimesi — dört dilin hepsinde aynı!',explanation:"Harika! class anahtar kelimesi Python, C#, JavaScript ve C++'ta sınıf tanımlamak için kullanılır."},{id:"u6-l1-e3",type:"code",storyNote:"İki oyun karakteri nesnesi oluşturup ekrana kartlarını bas!",prompt:'Hazır gelen ad1, can1 ve ad2, can2 değerleriyle iki kahraman nesnesi/modeli oluştur; ilk satırda "{ad1}: {can1} HP", ikinci satırda "{ad2}: {can2} HP" yazdır.',starterCode:`# Python'da nesne (__dict__) fabrikasını tamamla ve iki kahramanı yazdır:
def kahraman_olustur(ad, can):
    return {"ad": ad, "can": can}

k1 = kahraman_olustur(ad1, can1)
k2 = kahraman_olustur(ad2, can2)
# k1 ve k2'yi "{ad}: {can} HP" formatında alt alta yazdır:
`,starterCodeByLang:{python:`# Python'da nesne (__dict__) fabrikasını tamamla ve iki kahramanı yazdır:
def kahraman_olustur(ad, can):
    return {"ad": ad, "can": can}

k1 = kahraman_olustur(ad1, can1)
k2 = kahraman_olustur(ad2, can2)
# k1 ve k2'yi "{ad}: {can} HP" formatında alt alta yazdır:
`,csharp:`class Kahraman {
    public string Ad;
    public int Can;
    public Kahraman(string ad, int can) {
        this.Ad = ad;
        this.Can = can;
    }
}
Kahraman k1 = new Kahraman(ad1, can1);
Kahraman k2 = new Kahraman(ad2, can2);
// k1 ve k2'yi "{Ad}: {Can} HP" formatında alt alta yazdır:
`,javascript:`class Kahraman {
    constructor(ad, can) {
        this.ad = ad;
        this.can = can;
    }
}
let k1 = new Kahraman(ad1, can1);
let k2 = new Kahraman(ad2, can2);
// k1 ve k2'yi "{ad}: {can} HP" formatında alt alta yazdır:
`,cpp:`// ad1, can1, ad2, can2 hazır geliyor
void kahramanYaz(string ad, int can) {
    // "{ad}: {can} HP" yazdır:
}
kahramanYaz(ad1, can1);
kahramanYaz(ad2, can2);`},language:"python",tests:[{description:"Ada (100) ve Mert (80) doğru yazılmalı",presetVars:{ad1:"Ada",can1:100,ad2:"Mert",can2:80},expectedOutput:`Ada: 100 HP
Mert: 80 HP`},{description:"Nova (120) ve Robo (60) doğru yazılmalı",presetVars:{ad1:"Nova",can1:120,ad2:"Robo",can2:60},expectedOutput:`Nova: 120 HP
Robo: 60 HP`}],hint:"Python: print(f\"{k1['ad']}: {k1['can']} HP\") · C#: Console.WriteLine($\"{k1.Ad}: {k1.Can} HP\"); · JS: console.log(`${k1.ad}: ${k1.can} HP`);",explanation:"Süper! Tek bir kalıptan iki ayrı kahraman nesnesi üretip özelliklerini okudun!"}]},{id:"u6-l2",unitId:"unit-6",title:"Yapıcı Metot (Constructor) & Özellikler",subtitle:"Nesne doğduğu an otomatik kurulum yap",icon:"🏗️",xpReward:90,durationMin:9,conceptSummary:`Constructor (Yapıcı Metot), bir nesne oluşturulduğu anda OTOMATİK çalışan özel kurulum fonksiyonudur! Python'da __init__, JavaScript'te constructor, C# ve C++'ta ise sınıfın kendi adıyla yazılır. İçinde self (Python) veya this (C#/JS/C++) kullanarak "BU nesnenin özelliği" deriz.`,cheatCode:`class Robot:
    def __init__(self, ad, pil=100):
        self.ad = ad
        self.pil = pil

r1 = Robot("R2")       # pil otomatik 100!
r2 = Robot("Wall-E", 60)`,cheatCodeByLang:{python:`class Robot:
    def __init__(self, ad, pil=100):
        self.ad = ad
        self.pil = pil

r1 = Robot("R2")       # pil otomatik 100!`,csharp:`class Robot {
    public string Ad;
    public int Pil;
    public Robot(string ad, int pil = 100) {
        this.Ad = ad;
        this.Pil = pil;
    }
}`,javascript:`class Robot {
    constructor(ad, pil = 100) {
        this.ad = ad;
        this.pil = pil;
    }
}`,cpp:`class Robot {
public:
    string ad;
    int pil;
    Robot(string a, int p = 100) { ad = a; pil = p; }
};`},lectureSlides:[{title:"Doğum Belgesi: Constructor Neden Otomatik Çalışır?",emoji:"🏗️",story:"Bir robotu fabrikadan çıkarırken pilini takmayı ve seri numarasını yazmayı unutursan robot sahada çalışmaz! İşte Constructor (Yapıcı Metot), her yeni nesne doğduğunda başlangıç ayarlarının %100 eksiksiz yapılmasını garanti eder.",analogy:"Yeni bir telefon aldığında açılışta dil, saat ve başlangıç ayarlarını yapan kurulum sihirbazı = Constructor!",hocaQuote:"Python'daki __init__ adının önünde ve arkasında İKİŞER alt çizgi vardır (dunder = double underscore)! Tek alt çizgi (_init_) yazarsan Python onu sıradan bir metot sanıp çağırmaz, dikkat! 🧐",codeByLang:{python:`class Robot:
    def __init__(self, ad):
        self.ad = ad
        self.pil = 100     # Varsayılan başlangıç özelliği!
        self.seviye = 1

r = Robot("Atlas")
print(r.ad, r.pil)`,csharp:`class Robot {
    public string Ad;
    public int Pil;
    public int Seviye;
    public Robot(string ad) {
        this.Ad = ad;
        this.Pil = 100;
        this.Seviye = 1;
    }
}`,javascript:`class Robot {
    constructor(ad) {
        this.ad = ad;
        this.pil = 100;
        this.seviye = 1;
    }
}`,cpp:`class Robot {
public:
    string ad;
    int pil;
    int seviye;
    Robot(string a) : ad(a), pil(100), seviye(1) {}
};`},memoryTrace:[{stepLabel:'Adım 1: Robot("Atlas") Çağrıldı',codeLine:'r = Robot("Atlas")',vars:{yeni_nesne:"{} (boş bellek)",self:"yeni_nesne adresi"},output:"",note:"Python boş bir nesne açtı ve bunu otomatik olarak self parametresine verdi!"},{stepLabel:"Adım 2: İsim & Varsayılanlar Takıldı",codeLine:'self.ad = "Atlas"; self.pil = 100; self.seviye = 1',vars:{"r.ad":'"Atlas"',"r.pil":"100","r.seviye":"1"},output:"",note:"self.xxx satırları özellikleri doğrudan r nesnesinin içine kazıdı!"},{stepLabel:"Adım 3: Nesne Hazır!",codeLine:"print(r.ad, r.pil)",vars:{r:'{ ad: "Atlas", pil: 100, seviye: 1 }'},output:"Atlas 100",note:"r artık tam donanımlı bir Robot nesnesi olarak kullanıma hazır!"}]},{title:'Gizemli "self" ve "this" Ne Demektir?',emoji:"🪞",story:'Aynı Robot sınıfından 50 tane robot ürettin. İçlerinden biri "benim pilim 100" derken hangi robotun pilinden bahsettiğini nereden bilecek? İşte "self" (Python) ve "this" (C#/JS/C++) "ŞU AN İŞLEM YAPILAN BU NESNE" anlamına gelir!',analogy:'Sınıftaki tüm öğrencilere "KENDİ defterini aç!" demek gibi. Her öğrenci "kendi" (self/this) deyince başkasının değil kendi defterini açar!',hocaQuote:"self.ad = ad satırını yazarken sol taraf (self.ad) nesnenin kalıcı cebidir, sağ taraf (ad) ise yapıcıya gelen geçici parametredir. self koymazsan veri fonksiyon bitince yok olur! 💨",rookieMistake:{bad:`class Robot:
    def __init__(self, ad):
        ad = ad      # self.ad yazılmadı! Nesneye kaydedilmedi!`,good:`class Robot:
    def __init__(self, ad):
        self.ad = ad # Nesnenin kendi özelliğine kaydedildi!`,why:"self. (veya this.) olmadan atanan değişken sadece yapıcı metodun içinde yaşayan yerel bir değişken olur ve hemen silinir!"},codeByLang:{python:`def robot_yapici(ad):
    return {"ad": ad, "can": 100, "seviye": 1}

r = robot_yapici("R2")
print(f"{r['ad']} | Can: {r['can']} | Lv: {r['seviye']}")`,csharp:`class Kahraman {
    public string Ad;
    public int Can;
    public int Seviye;
    public Kahraman(string ad) {
        this.Ad = ad;
        this.Can = 100;
        this.Seviye = 1;
    }
}`,javascript:`class Kahraman {
    constructor(ad) {
        this.ad = ad;
        this.can = 100;
        this.seviye = 1;
    }
}`,cpp:`// Başlangıç özelliklerini kurucu yardımcı ile ayarla
void kurVeYaz(string ad) {
    int can = 100; int seviye = 1;
    cout << ad << " | Can: " << can << " | Lv: " << seviye << endl;
}`}}],tryItCode:{python:`# Robot kurucu fabrikası: varsayılan pil 100!
def robot_kur(ad, pil=100):
    return {"ad": ad, "pil": pil, "aktif": True}

r1 = robot_kur("Atlas")
r2 = robot_kur("Nova", 75)
print(f"{r1['ad']} -> Pil %{r1['pil']}")
print(f"{r2['ad']} -> Pil %{r2['pil']}")`,csharp:`// Gerçek C# Constructor (Yapıcı Metot) denemesi!
class Robot {
    public string Ad;
    public int Pil;
    public Robot(string ad, int pil = 100) {
        this.Ad = ad;
        this.Pil = pil;
    }
}
Robot r1 = new Robot("Atlas");
Robot r2 = new Robot("Nova", 75);
Console.WriteLine($"{r1.Ad} -> Pil %{r1.Pil}");
Console.WriteLine($"{r2.Ad} -> Pil %{r2.Pil}");`,javascript:`// Gerçek JS Constructor (Yapıcı Metot) denemesi!
class Robot {
    constructor(ad, pil = 100) {
        this.ad = ad;
        this.pil = pil;
    }
}
let r1 = new Robot("Atlas");
let r2 = new Robot("Nova", 75);
console.log(\`\${r1.ad} -> Pil %\${r1.pil}\`);
console.log(\`\${r2.ad} -> Pil %\${r2.pil}\`);`,cpp:`// C++ varsayılan parametreli kurucu simülasyonu!
void robotKur(string ad, int pil = 100) {
    cout << ad << " -> Pil %" << pil << endl;
}
robotKur("Atlas");
robotKur("Nova", 75);`},faq:[{q:"Python'da neden self'i elle parametre olarak yazıyoruz da C#/JS'te yazmıyoruz?",a:`Python "açık olan örtük olandan iyidir" felsefesiyle self'i görünür kılmıştır; metodu r.selamla() diye çağırdığında Python perde arkasında r nesnesini ilk parametre (self) olarak gönderir! C#, JS ve C++ bunu gizlice "this" adıyla enjekte eder.`},{q:"Constructor içine return yazılır mı?",a:"Hayır! Yapıcı metodun tek görevi yeni doğan nesneyi hazırlamaktır; zaten nesnenin kendisini otomatik geri verir. __init__ içine return değer yazarsan Python hata fırlatır!"},{q:"Bir sınıfın hiç constructor'ı olmazsa ne olur?",a:"Tüm diller otomatik olarak boş bir varsayılan yapıcı (default constructor) sağlar; ancak başlangıç verilerini (ad, can gibi) doğrudan verirken kendi yapıcını yazmak çok daha pratiktir!"}],exercises:[{id:"u6-l2-e1",type:"predict",prompt:"Varsayılan pil = 100 ile kurulan robot nesnesi ekrana ne yazar?",codeSnippet:`class Robot:
    def __init__(self, ad):
        self.ad = ad
        self.pil = 100

r = Robot("BaykuşBot")
print(f"{r.ad}: %{r.pil}")`,options:["BaykuşBot: %100","ad: %100","BaykuşBot: %0","Hata verir"],correctAnswer:"BaykuşBot: %100",hint:'Robot("BaykuşBot") çalıştığında __init__ otomatik olarak self.ad = "BaykuşBot" ve self.pil = 100 yapar.',explanation:'Yapıcı metot her yeni robotun pilini otomatik 100 olarak başlattığı için "BaykuşBot: %100" yazılır!'},{id:"u6-l2-e2",type:"parsons",prompt:"ad ve pil özelliklerini alan Robot sınıfını ve nesne oluşturma satırını doğru sıraya diz:",parsonsBlocks:["        self.pil = pil",'r = Robot("R2", 90)',"    def __init__(self, ad, pil):","class Robot:","        self.ad = ad"],parsonsOrder:["class Robot:","    def __init__(self, ad, pil):","        self.ad = ad","        self.pil = pil",'r = Robot("R2", 90)'],hint:"Önce class (0 boşluk), sonra __init__ (4 boşluk), içinde self.ad ve self.pil (8 boşluk), en sonda nesne çağrısı (0 boşluk)!",explanation:"Süper! Sınıf hiyerarşisi ve girinti seviyeleri kusursuz oturdu."},{id:"u6-l2-e3",type:"debug",storyNote:"Yeni doğan kahramanlar 0 can ve 0 seviye ile doğup hemen eleniyor!",prompt:'Yapıcı (kurucu) koddaki başlangıç hatasını düzelt: her yeni kahraman can = 100 ve seviye = 1 ile başlamalı ve "{ad} | Can: 100 | Lv: 1" yazdırmalı.',starterCode:`# Yapıcı fonksiyonda başlangıç can ve seviye değerleri hatalı!
def kahraman_yapici(ad):
    return {"ad": ad, "can": 0, "seviye": 0}

k = kahraman_yapici(oyuncu_adi)
print(f"{k['ad']} | Can: {k['can']} | Lv: {k['seviye']}")`,starterCodeByLang:{python:`# Yapıcı fonksiyonda başlangıç can ve seviye değerleri hatalı!
def kahraman_yapici(ad):
    return {"ad": ad, "can": 0, "seviye": 0}

k = kahraman_yapici(oyuncu_adi)
print(f"{k['ad']} | Can: {k['can']} | Lv: {k['seviye']}")`,csharp:`class Kahraman {
    public string Ad;
    public int Can;
    public int Seviye;
    public Kahraman(string ad) {
        this.Ad = ad;
        // Hata: başlangıç can 100, seviye 1 olmalı!
        this.Can = 0;
        this.Seviye = 0;
    }
}
Kahraman k = new Kahraman(oyuncu_adi);
Console.WriteLine($"{k.Ad} | Can: {k.Can} | Lv: {k.Seviye}");`,javascript:`class Kahraman {
    constructor(ad) {
        this.ad = ad;
        // Hata: başlangıç can 100, seviye 1 olmalı!
        this.can = 0;
        this.seviye = 0;
    }
}
let k = new Kahraman(oyuncu_adi);
console.log(\`\${k.ad} | Can: \${k.can} | Lv: \${k.seviye}\`);`,cpp:`// Hata: başlangıç can 100, seviye 1 olmalı!
void kahramanKur(string ad) {
    int can = 0;
    int seviye = 0;
    cout << ad << " | Can: " << can << " | Lv: " << seviye << endl;
}
kahramanKur(oyuncu_adi);`},language:"python",tests:[{description:'oyuncu_adi="Zeynep" -> "Zeynep | Can: 100 | Lv: 1"',presetVars:{oyuncu_adi:"Zeynep"},expectedOutput:"Zeynep | Can: 100 | Lv: 1"},{description:'oyuncu_adi="Kerem" -> "Kerem | Can: 100 | Lv: 1"',presetVars:{oyuncu_adi:"Kerem"},expectedOutput:"Kerem | Can: 100 | Lv: 1"}],hint:"Başlangıç can değerini 100, seviye değerini 1 olarak güncelle!",explanation:"Harika! Doğru kurulmuş bir yapıcı metot, bütün kahramanların sağlıklı değerlerle oyuna başlamasını sağlar."}]},{id:"u6-l3",unitId:"unit-6",title:"Metotlar & Nesne Davranışları",subtitle:"Nesnelere saldırma, iyileşme ve koruma yeteneği ver",icon:"⚔️",xpReward:95,durationMin:9,conceptSummary:`Bir sınıfın içine yazdığımız fonksiyonlara "Metot" (Method) denir! Özellikler nesnenin NE OLDUĞUNU (ad, can), metotlar ise NE YAPTIĞINI (hasar_al, iyiles) tanımlar. Kapsülleme (Encapsulation) sayesinde veriyi doğrudan bozmak yerine metot üzerinden güvenli kurallarla (örn: can asla 0'ın altına düşmesin!) güncelleriz.`,cheatCode:`class Kahraman:
    def __init__(self, ad, can):
        self.ad = ad
        self.can = can

    def hasar_al(self, miktar):
        self.can = max(0, self.can - miktar)`,cheatCodeByLang:{python:`class Kahraman:
    def __init__(self, ad, can):
        self.ad = ad
        self.can = can
    def hasar_al(self, miktar):
        self.can = max(0, self.can - miktar)`,csharp:`class Kahraman {
    public string Ad;
    public int Can;
    public Kahraman(string ad, int can) { this.Ad = ad; this.Can = can; }
    public void HasarAl(int miktar) {
        this.Can = Math.Max(0, this.Can - miktar);
    }
}`,javascript:`class Kahraman {
    constructor(ad, can) { this.ad = ad; this.can = can; }
    hasarAl(miktar) {
        this.can = Math.max(0, this.can - miktar);
    }
}`,cpp:`class Kahraman {
public:
    string ad; int can;
    void hasarAl(int miktar) {
        can = max(0, can - miktar);
    }
};`},lectureSlides:[{title:"Nesneler Canlanıyor: Metotlar & Durum (State) Yönetimi",emoji:"⚔️",story:"Sadece ad ve can tutan bir karakter heykel gibidir. Ona hasar_al(), iyiles(), seviye_atla() gibi metotlar eklediğinde karakter yaşamaya başlar! Üstelik metotların içinde kurallar koyabiliriz: mesela 100 canlı karakter 250 hasar alınca canı -150 değil, temizce 0 olur!",analogy:'Banka hesabındaki bakiyeyi kimse elle "bakiye = -99999" diye değiştiremez! Sadece paraCek(miktar) metodunu çağırırsın; metot önce "yeterli bakiye var mı?" diye kontrol eder. İşte buna Kapsülleme (Encapsulation) denir!',hocaQuote:"Hiç -45 canla hâlâ yürüyen bir oyun boss'u gördün mü? Görmedin çünkü hasar_al() metodu canı 0'da kelepçeliyor! 🔒",codeByLang:{python:`class Karakter:
    def __init__(self, ad, can):
        self.ad = ad
        self.can = can

    def hasar_al(self, miktar):
        self.can -= miktar
        if self.can < 0:
            self.can = 0`,csharp:`class Karakter {
    public string Ad;
    public int Can;
    public Karakter(string ad, int can) { this.Ad = ad; this.Can = can; }
    public void HasarAl(int miktar) {
        this.Can -= miktar;
        if (this.Can < 0) this.Can = 0;
    }
}`,javascript:`class Karakter {
    constructor(ad, can) { this.ad = ad; this.can = can; }
    hasarAl(miktar) {
        this.can -= miktar;
        if (this.can < 0) this.can = 0;
    }
}`,cpp:`int hasarAl(int can, int miktar) {
    can -= miktar;
    if (can < 0) can = 0;
    return can;
}`},memoryTrace:[{stepLabel:"Başlangıç Durumu",codeLine:'k = Karakter("Ada", 100)',vars:{"k.ad":'"Ada"',"k.can":"100"},output:"",note:"Ada 100 can ile arenaya çıktı."},{stepLabel:"Metot Çağrısı 1: 40 Hasar",codeLine:"k.hasar_al(40)",vars:{"k.can":"60",miktar:"40"},output:"",note:"100 - 40 = 60. Can hâlâ 0'dan büyük olduğu için 60 kaldı."},{stepLabel:"Metot Çağrısı 2: 90 Hasar (Kapsülleme!)",codeLine:"k.hasar_al(90)",vars:{"k.can":"0 (korundu!)",ham_sonuc:"-30 -> 0"},output:"0",note:"60 - 90 = -30 oldu ama güvenlik kuralı canı 0'a sabitledi!"}]},{title:"Kapsülleme (Encapsulation): Veriyi Koruyan Zırh!",emoji:"🛡️",story:"Bir sınıfın iç kurallarını (can >= 0, can <= max_can, şifre gizli kalmalı) metotların içinde koruduğunda, projedeki 10 farklı ekip arkadaşı da o nesneyi güvenle kullanır — kimse yanlışlıkla geçersiz bir durum oluşturamaz!",analogy:"Arabanın motoruna tornavidayla doğrudan dokunmazsın; gaz ve fren pedallarını (metotları) kullanırsın. Pedallar motoru güvenli sınırlarda çalıştırır!",hocaQuote:`C# ve C++'ta "private" anahtar kelimesi bir özelliği dış dünyadan kilitler, sadece "public" metotlar üzerinden kontrollü erişim verir!`,rookieMistake:{bad:`class Oyuncu:
    def hasar_al(miktar):   # self UNUTULMUŞ! TypeError!
        self.can -= miktar`,good:`class Oyuncu:
    def hasar_al(self, miktar):  # İlk parametre hep self!
        self.can = max(0, self.can - miktar)`,why:"Python'da bir sınıfın içindeki her örnek metodunun ilk parametresi mutlaka self olmak zorundadır."},codeByLang:{python:`def hasar_al(self, miktar):
    self["can"] = max(0, self["can"] - miktar)

kahraman = {"ad": "Ada", "can": 50}
hasar_al(kahraman, 80)
print(kahraman["can"])  # 0`,csharp:`class Kahraman {
    public int Can;
    public Kahraman(int can) { this.Can = can; }
    public void HasarAl(int miktar) {
        this.Can = Math.Max(0, this.Can - miktar);
    }
}`,javascript:`class Kahraman {
    constructor(can) { this.can = can; }
    hasarAl(miktar) {
        this.can = Math.max(0, this.can - miktar);
    }
}`,cpp:`int hasarAl(int can, int miktar) {
    return max(0, can - miktar);
}`}}],tryItCode:{python:`# Kapsüllemeli hasar & iyileşme simülasyonu!
def hasar_al(self, miktar):
    self["can"] = max(0, self["can"] - miktar)

def iyiles(self, miktar):
    self["can"] = min(100, self["can"] + miktar)

k = {"ad": "Nova", "can": 80}
hasar_al(k, 50)
print("Hasar sonrası:", k["can"])
iyiles(k, 40)
print("İyileşme sonrası:", k["can"])
hasar_al(k, 200)
print("Dev darbe sonrası:", k["can"])`,csharp:`// Kapsüllemeli C# Kahraman sınıfı!
class Kahraman {
    public string Ad;
    public int Can;
    public Kahraman(string ad, int can) { this.Ad = ad; this.Can = can; }
    public void HasarAl(int miktar) { this.Can = Math.Max(0, this.Can - miktar); }
    public void Iyiles(int miktar) { this.Can = Math.Min(100, this.Can + miktar); }
}
Kahraman k = new Kahraman("Nova", 80);
k.HasarAl(50);
Console.WriteLine("Hasar sonrası: " + k.Can);
k.Iyiles(40);
Console.WriteLine("İyileşme sonrası: " + k.Can);
k.HasarAl(200);
Console.WriteLine("Dev darbe sonrası: " + k.Can);`,javascript:`// Kapsüllemeli JavaScript Kahraman sınıfı!
class Kahraman {
    constructor(ad, can) { this.ad = ad; this.can = can; }
    hasarAl(miktar) { this.can = Math.max(0, this.can - miktar); }
    iyiles(miktar) { this.can = Math.min(100, this.can + miktar); }
}
let k = new Kahraman("Nova", 80);
k.hasarAl(50);
console.log("Hasar sonrası:", k.can);
k.iyiles(40);
console.log("İyileşme sonrası:", k.can);
k.hasarAl(200);
console.log("Dev darbe sonrası:", k.can);`,cpp:`// Kapsüllemeli C++ hasar ve iyileşme fonksiyonları!
int hasarAl(int can, int miktar) { return max(0, can - miktar); }
int iyiles(int can, int miktar) { return min(100, can + miktar); }

int can = 80;
can = hasarAl(can, 50);
cout << "Hasar sonrasi: " << can << endl;
can = iyiles(can, 40);
cout << "Iyilesme sonrasi: " << can << endl;
can = hasarAl(can, 200);
cout << "Dev darbe sonrasi: " << can << endl;`},faq:[{q:"Fonksiyon ile Metot arasındaki fark nedir?",a:"Fonksiyon bağımsız yaşar (len(x), sum(x)). Metot ise bir sınıfa/nesneye aittir ve nokta ile çağrılır (liste.append(x), kahraman.hasar_al(20)); doğrudan o nesnenin iç verilerine (self/this) erişebilir!"},{q:"Bir metot başka bir metodu çağırabilir mi?",a:"Elbette! Örneğin saldir(hedef) metodu içinde hedef.hasar_al(self.guc) çağrısı yaparak iki nesnenin birbirleriyle etkileşime girmesini sağlarsın!"},{q:"Kapsülleme (Encapsulation) OOP'nin 4 temel direğinden biri midir?",a:"Evet! OOP'nin 4 ünlü direği şunlardır: Kapsülleme (Encapsulation), Soyutlama (Abstraction), Kalıtım (Inheritance) ve Çok Biçimlilik (Polymorphism)."}],exercises:[{id:"u6-l3-e1",type:"predict",prompt:"hasar_al ve iyiles metotları çalıştıktan sonra ekrana kaç yazar?",codeSnippet:`class Karakter:
    def __init__(self, can):
        self.can = can
    def hasar_al(self, m):
        self.can -= m
    def iyiles(self, m):
        self.can += m

k = Karakter(100)
k.hasar_al(35)
k.iyiles(15)
print(k.can)`,options:["80","65","115","100"],correctAnswer:"80",hint:"100 - 35 = 65, ardından 65 + 15 = ?",explanation:"Karakter 100 canla başlar, 35 hasarla 65'e iner, 15 iyileşmeyle 80 cana ulaşır!"},{id:"u6-l3-e2",type:"fill",prompt:"Python'da bir sınıf metodunun nesnenin kendisine erişmesi için ilk parametre ne olmalıdır?",codeSnippet:`class Kahraman:
    def hasar_al(___, miktar):
        self.can -= miktar`,options:["self","this","me","obj_auto"],correctAnswer:"self",hint:'İngilizce "kendi" anlamındaki Python standardı hangisi?',explanation:"Python'da tüm örnek metotlarının ilk parametresi geleneksel olarak self olarak yazılır."},{id:"u6-l3-e3",type:"code",storyNote:"Can koruma kalkanı: Hasar ne kadar büyük olursa olsun can 0'ın altına düşmesin!",prompt:"hasar_al metodunu/fonksiyonunu tamamla: can değerinden hasar miktarını düş ama sonuç 0'ın altına düşerse 0 yap! Son kalan canı yazdır.",starterCode:`# Python self-nesne modeli: hasar_al(self, miktar) canı 0'ın altına düşürmemeli!
def hasar_al(self, miktar):
    # self["can"] değerini güncelle (0'ın altına düşmesin!):
    pass

kahraman = {"can": baslangic_can}
hasar_al(kahraman, hasar)
print(kahraman["can"])`,starterCodeByLang:{python:`# Python self-nesne modeli: hasar_al(self, miktar) canı 0'ın altına düşürmemeli!
def hasar_al(self, miktar):
    # self["can"] değerini güncelle (0'ın altına düşmesin!):
    pass

kahraman = {"can": baslangic_can}
hasar_al(kahraman, hasar)
print(kahraman["can"])`,csharp:`class Kahraman {
    public int Can;
    public Kahraman(int can) { this.Can = can; }
    public void HasarAl(int miktar) {
        // this.Can değerinden miktarı düş ama 0'ın altına düşmesin!
    }
}
Kahraman k = new Kahraman(baslangic_can);
k.HasarAl(hasar);
Console.WriteLine(k.Can);`,javascript:`class Kahraman {
    constructor(can) { this.can = can; }
    hasarAl(miktar) {
        // this.can değerinden miktarı düş ama 0'ın altına düşmesin!
    }
}
let k = new Kahraman(baslangic_can);
k.hasarAl(hasar);
console.log(k.can);`,cpp:`int hasarAl(int can, int miktar) {
    // can değerinden miktarı düş ama 0'ın altına düşmesin ve return et!
    return can;
}
cout << hasarAl(baslangic_can, hasar) << endl;`},language:"python",tests:[{description:"100 can, 35 hasar -> 65",presetVars:{baslangic_can:100,hasar:35},expectedOutput:"65"},{description:"40 can, 90 hasar -> 0 (negatif olmamalı!)",presetVars:{baslangic_can:40,hasar:90},expectedOutput:"0"},{description:"50 can, 50 hasar -> 0",presetVars:{baslangic_can:50,hasar:50},expectedOutput:"0"}],hint:"can = max(0, can - miktar) ya da if can < 0: can = 0 kullanabilirsin!",explanation:"Mükemmel kapsülleme! Artık hiçbir düşman saldırısı kahramanının canını negatif sayıya düşüremez."}]},{id:"u6-l4",unitId:"unit-6",title:"Kalıtım & Oyun Karakteri Tasarımı",subtitle:"Ana sınıftan süper güçleri miras al (Inheritance)",icon:"🐉",xpReward:110,durationMin:10,conceptSummary:"Kalıtım (Inheritance), bir ana sınıftaki (Parent/Base) ortak özellikleri ve metotları alt sınıflara (Child/Derived) miras bırakır! Örneğin Savaşçı, Büyücü ve Okçu hep Kahraman sınıfından türetilir; ortak kodları tekrar yazmadan her biri kendi özel saldir() davranışını (Override / Çok Biçimlilik) tanımlar!",cheatCode:`class Kahraman:
    def __init__(self, ad):
        self.ad = ad
    def saldir(self):
        return 10

class Buyucu(Kahraman):      # Kahraman'dan miras aldı!
    def saldir(self):        # Override (üzerine yazma)
        return 25`,cheatCodeByLang:{python:`class Kahraman:
    def __init__(self, ad):
        self.ad = ad
    def saldir(self): return 10

class Buyucu(Kahraman):
    def saldir(self): return 25`,csharp:`class Kahraman {
    public string Ad;
    public virtual int Saldir() { return 10; }
}
class Buyucu : Kahraman {
    public override int Saldir() { return 25; }
}`,javascript:`class Kahraman {
    constructor(ad) { this.ad = ad; }
    saldir() { return 10; }
}
class Buyucu extends Kahraman {
    saldir() { return 25; }
}`,cpp:`class Kahraman {
public:
    string ad;
    virtual int saldir() { return 10; }
};
class Buyucu : public Kahraman {
public:
    int saldir() override { return 25; }
};`},lectureSlides:[{title:"Kalıtım (Inheritance): Tekerleği Yeniden İcat Etme!",emoji:"🐉",story:'Bir oyunda Savaşçı, Büyücü ve Şifacı karakterleri var. Üçünün de adı, canı ve yürüme metodu AYNI! Hepsine aynı kodu 3 kez yazmak yerine tek bir "Kahraman" ana sınıfı kurarız; Savaşçı ve Büyücü ondan MİRAS ALIR ve sadece kendi özel güçlerini ekler!',analogy:"Biyolojide tüm memeliler temel özellikleri miras alır ama Yunus yüzme, Yarasa uçma yeteneğini kendine göre özelleştirir! Yazılımda buna Kalıtım + Override denir.",hocaQuote:'Farklı sınıfların aynı metot adını (saldir()) kendilerine özgü şekilde çalıştırmasına "Çok Biçimlilik" (Polymorphism) denir — havalı kelime ama fikri aşırı sade! 😎',codeByLang:{python:`class Kahraman:
    def __init__(self, ad, guc):
        self.ad = ad
        self.guc = guc
    def saldir(self):
        return self.guc

class Savasci(Kahraman):
    def saldir(self):
        return self.guc * 2  # Çift kılıç darbesi!`,csharp:`class Kahraman {
    public string Ad; public int Guc;
    public virtual int Saldir() { return this.Guc; }
}
class Savasci : Kahraman {
    public override int Saldir() { return this.Guc * 2; }
}`,javascript:`class Kahraman {
    constructor(ad, guc) { this.ad = ad; this.guc = guc; }
    saldir() { return this.guc; }
}
class Savasci extends Kahraman {
    saldir() { return this.guc * 2; }
}`,cpp:`class Kahraman {
public:
    int guc;
    virtual int saldir() { return guc; }
};
class Savasci : public Kahraman {
public:
    int saldir() override { return guc * 2; }
};`},memoryTrace:[{stepLabel:"Adım 1: Ana Sınıf (Kahraman)",codeLine:"Kahraman.saldir() -> guc",vars:{sinif:"Kahraman (Temel)",saldir:"guc"},output:"",note:"Temel kahraman kendi gücü kadar hasar verir."},{stepLabel:"Adım 2: Savasci Miras Aldı & Override Etti",codeLine:"class Savasci(Kahraman): saldir() -> guc * 2",vars:{sinif:"Savasci",miras:"ad, guc (Kahraman'dan)",saldir:"guc * 2 ⚡"},output:"",note:"Savasci ad ve guc özelliklerini tekrar yazmadı, sadece saldir() metodunu güçlendirdi!"},{stepLabel:"Adım 3: Çok Biçimli Çağrı!",codeLine:'s = Savasci("Demir", 20); print(s.saldir())',vars:{"s.ad":'"Demir"',"s.guc":"20",hasar:"40"},output:"40",note:"s.saldir() çağrısı Savasci'nın özel versiyonunu çalıştırdı ve 40 döndürdü!"}]},{title:"super() ile Ana Sınıfın Kurulumunu Çağır!",emoji:"🧬",story:`Alt sınıfa yeni bir özellik eklemek istediğinde (örneğin Büyücü'ye "mana" özelliği), ana sınıfın __init__ kodunu silip baştan yazmana gerek yok! super().__init__(ad, guc) diyerek ana sınıfın kurulumunu çalıştırır, üstüne sadece self.mana = mana eklersin!`,analogy:"Özel bir yarış arabası üretirken önce standart fabrika şasisini (super) alırsın, üstüne sadece turbo motor eklersin!",hocaQuote:'Kalıtım hiyerarşisini 5 kat derinleştirme! Genelde 1-2 kat kalıtım veya "Bileşim" (Composition: bir nesnenin içinde başka nesne tutmak) en temiz mimariyi verir! 🏗️',rookieMistake:{bad:`class Buyucu(Kahraman):
    def __init__(self, ad, mana):
        self.mana = mana
        # super().__init__(ad) unutuldu -> self.ad YOK!`,good:`class Buyucu(Kahraman):
    def __init__(self, ad, mana):
        super().__init__(ad)  # Ana sınıf kurulumu!
        self.mana = mana`,why:"Alt sınıfta kendi __init__/constructor'ını yazdığında ana sınıfın yapıcısı otomatik çalışmaz; super() ile çağırmalısın!"},codeByLang:{python:`class Kahraman:
    def __init__(self, ad, guc):
        self.ad = ad
        self.guc = guc

class Buyucu(Kahraman):
    def __init__(self, ad, guc, mana):
        super().__init__(ad, guc)
        self.mana = mana
    def saldir(self):
        return self.guc + self.mana

b = Buyucu("Luna", 15, 30)
print(b.ad, b.saldir())`,csharp:`class Kahraman {
    public string Ad;
    public int Guc;
    public Kahraman(string ad, int guc) { this.Ad = ad; this.Guc = guc; }
}
class Buyucu : Kahraman {
    public int Mana;
    public Buyucu(string ad, int guc, int mana) : base(ad, guc) {
        this.Mana = mana;
    }
    public int Saldir() { return this.Guc + this.Mana; }
}
Buyucu b = new Buyucu("Luna", 15, 30);
Console.WriteLine($"{b.Ad}: {b.Saldir()}");`,javascript:`class Kahraman {
    constructor(ad, guc) { this.ad = ad; this.guc = guc; }
}
class Buyucu extends Kahraman {
    constructor(ad, guc, mana) {
        super(ad, guc);
        this.mana = mana;
    }
    saldir() { return this.guc + this.mana; }
}
let b = new Buyucu("Luna", 15, 30);
console.log(b.ad, b.saldir());`,cpp:`class Kahraman {
public:
    string ad;
    int guc;
    Kahraman(string a, int g) : ad(a), guc(g) {}
};
class Buyucu : public Kahraman {
public:
    int mana;
    Buyucu(string a, int g, int m) : Kahraman(a, g) { this.mana = m; }
    int saldir() override { return this.guc + this.mana; }
};
Buyucu b("Luna", 15, 30);
cout << b.ad << ": " << b.saldir() << endl;`}}],tryItCode:{python:`# Çok Biçimlilik (Polymorphism) arena simülasyonu!
def ozel_saldiri(karakter):
    if karakter["sinif"] == "Savasci":
        return karakter["guc"] * 2
    elif karakter["sinif"] == "Buyucu":
        return karakter["guc"] + karakter["mana"]
    return karakter["guc"]

takim = [
    {"ad": "Demir", "sinif": "Savasci", "guc": 20, "mana": 0},
    {"ad": "Luna", "sinif": "Buyucu", "guc": 15, "mana": 30},
    {"ad": "Okcu", "sinif": "Okcu", "guc": 18, "mana": 0},
]
for k in takim:
    print(f"{k['ad']} ({k['sinif']}) -> {ozel_saldiri(k)} hasar!")`,csharp:`// Çok Biçimlilik arena simülasyonu!
class Kahraman {
    public string Ad;
    public string Sinif;
    public int Guc;
    public int Mana;
    public Kahraman(string ad, string sinif, int guc, int mana) {
        this.Ad = ad; this.Sinif = sinif; this.Guc = guc; this.Mana = mana;
    }
    public int Saldir() {
        if (this.Sinif == "Savasci") return this.Guc * 2;
        if (this.Sinif == "Buyucu") return this.Guc + this.Mana;
        return this.Guc;
    }
}
Kahraman k1 = new Kahraman("Demir", "Savasci", 20, 0);
Kahraman k2 = new Kahraman("Luna", "Buyucu", 15, 30);
Console.WriteLine($"{k1.Ad} -> {k1.Saldir()} hasar!");
Console.WriteLine($"{k2.Ad} -> {k2.Saldir()} hasar!");`,javascript:`// Gerçek ES6 Kalıtım (extends + super) arena simülasyonu!
class Kahraman {
    constructor(ad, guc) { this.ad = ad; this.guc = guc; }
    saldir() { return this.guc; }
}
class Savasci extends Kahraman {
    saldir() { return this.guc * 2; }
}
class Buyucu extends Kahraman {
    constructor(ad, guc, mana) { super(ad, guc); this.mana = mana; }
    saldir() { return this.guc + this.mana; }
}
let takim = [new Savasci("Demir", 20), new Buyucu("Luna", 15, 30), new Kahraman("Okçu", 18)];
for (let k of takim) {
    console.log(\`\${k.ad} -> \${k.saldir()} hasar!\`);
}`,cpp:`// Çok biçimli saldırı hesaplayıcı!
int ozelSaldiri(string sinif, int guc, int mana) {
    if (sinif == "Savasci") return guc * 2;
    if (sinif == "Buyucu") return guc + mana;
    return guc;
}
cout << "Demir -> " << ozelSaldiri("Savasci", 20, 0) << " hasar!" << endl;
cout << "Luna -> " << ozelSaldiri("Buyucu", 15, 30) << " hasar!" << endl;`},faq:[{q:"Bir alt sınıf ana sınıftaki bir metodu değiştirmeden aynen kullanabilir mi?",a:"EVET! Kalıtımın en güzel yanı da budur: Ana sınıfta yazdığın iyiles() veya yuru() metodunu alt sınıflarda tek satır bile yazmadan doğrudan kullanırsın!"},{q:"Kalıtım ne zaman YANLIŞ kullanılır?",a:'Sadece kod kopyalamamak için birbiriyle "bir türüdür" (is-a) ilişkisi olmayan sınıfları miras alma! Örneğin "Araba bir Tekerlek değildir", Araba tekerleğe SAHİPTİR (has-a -> bileşim/composition kullan)!'},{q:"Çok Biçimlilik (Polymorphism) oyun kodunu neden kolaylaştırır?",a:"Sahnede 20 farklı düşman türü olsa bile hepsini tek bir dusmanlar listesine koyup for d in dusmanlar: d.saldir() dersin! Her düşman kendi türüne uygun saldırıyı otomatik yapar!"}],exercises:[{id:"u6-l4-e1",type:"predict",storyNote:"Buyucu sınıfı Kahraman'dan miras alıp saldir() metodunu özelleştiriyor!",prompt:"Bu kalıtım örneği çalıştırıldığında ekrana ne yazar?",codeSnippet:`class Kahraman:
    def __init__(self, ad):
        self.ad = ad
    def saldir(self):
        return 10

class Buyucu(Kahraman):
    def saldir(self):
        return 35

b = Buyucu("Luna")
print(b.ad, b.saldir())`,options:["Luna 35","Luna 10","Buyucu 35","Hata verir"],correctAnswer:"Luna 35",hint:"b nesnesi ad özelliğini Kahraman'dan miras aldı, saldir() metodunu ise kendi sınıfından çalıştırdı!",explanation:`Buyucu kendi __init__ yazmadığı için Kahraman'ın __init__'ini kullandı (b.ad = "Luna") ve override ettiği saldir() ile 35 döndürdü!`},{id:"u6-l4-e2",type:"parsons",prompt:'Hayvan ana sınıfından miras alan ve ses() metodunu "Miyav!" yapan Kedi sınıfını sıraya diz:',parsonsBlocks:['        return "Miyav!"',"class Kedi(Hayvan):","class Hayvan:","    def ses(self):","    pass"],parsonsOrder:["class Hayvan:","    pass","class Kedi(Hayvan):","    def ses(self):",'        return "Miyav!"'],hint:"Önce ana sınıf Hayvan ve gövdesi (pass), sonra alt sınıf Kedi(Hayvan) ve içindeki ses() metodu gelir!",explanation:"Süper! Kalıtım sözdizimini (class Alt(Ana):) ve metot tanımlama hiyerarşisini mükemmel dizdin!"},{id:"u6-l4-e3",type:"code",storyNote:"Bölüm 6 Final Görevi! Çok biçimli oyun karakteri saldırı motorunu tamamla.",prompt:'saldiri_hesapla(sinif, guc, mana) fonksiyonunu/sınıfını yaz: sinif == "Savasci" ise guc * 2, sinif == "Buyucu" ise guc + mana, diğer tüm sınıflar için guc döndürsün ve sonucu yazdırsın!',starterCode:`def saldiri_hesapla(sinif, guc, mana):
    # "Savasci" -> guc * 2, "Buyucu" -> guc + mana, diğer -> guc
    return guc

# Test satırı (değiştirme):
print(saldiri_hesapla(sinif, guc, mana))`,starterCodeByLang:{python:`def saldiri_hesapla(sinif, guc, mana):
    # "Savasci" -> guc * 2, "Buyucu" -> guc + mana, diğer -> guc
    return guc

# Test satırı (değiştirme):
print(saldiri_hesapla(sinif, guc, mana))`,csharp:`class Karakter {
    public string Sinif;
    public int Guc;
    public int Mana;
    public Karakter(string s, int g, int m) { this.Sinif = s; this.Guc = g; this.Mana = m; }
    public int Saldir() {
        // "Savasci" -> Guc * 2, "Buyucu" -> Guc + Mana, diğer -> Guc
        return this.Guc;
    }
}
Karakter k = new Karakter(sinif, guc, mana);
Console.WriteLine(k.Saldir());`,javascript:`class Kahraman {
    constructor(guc) { this.guc = guc; }
    saldir() { return this.guc; }
}
class Savasci extends Kahraman {
    saldir() { return this.guc; } // Düzelt: guc * 2 olmalı!
}
class Buyucu extends Kahraman {
    constructor(guc, mana) { super(guc); this.mana = mana; }
    saldir() { return this.guc; } // Düzelt: guc + mana olmalı!
}
let k = sinif === "Savasci" ? new Savasci(guc) : sinif === "Buyucu" ? new Buyucu(guc, mana) : new Kahraman(guc);
console.log(k.saldir());`,cpp:`int saldiri_hesapla(string sinif, int guc, int mana) {
    // "Savasci" -> guc * 2, "Buyucu" -> guc + mana, diğer -> guc
    return guc;
}
cout << saldiri_hesapla(sinif, guc, mana) << endl;`},language:"python",tests:[{description:"Savasci (guc=25, mana=0) -> 50 hasar",presetVars:{sinif:"Savasci",guc:25,mana:0},expectedOutput:"50"},{description:"Buyucu (guc=15, mana=30) -> 45 hasar",presetVars:{sinif:"Buyucu",guc:15,mana:30},expectedOutput:"45"},{description:"Okcu (guc=18, mana=10) -> 18 hasar",presetVars:{sinif:"Okcu",guc:18,mana:10},expectedOutput:"18"}],hint:"Savasci için guc * 2, Buyucu için guc + mana, aksi halde guc döndür!",explanation:"TEBRİKLER! 🎉 Bölüm 6 (Nesne Dünyası - OOP) tamamlandı! Nesne Ustası rozeti senin!"}]}]},{id:"unit-7",order:7,level:"ileri",title:"Bölüm 7: Algoritma & Mühendislik Ustalığı",subtitle:"Işık hızında arama, sıralama, Big-O analizi ve Kulüp Final Projesi!",themeColor:"from-rose-500 via-orange-500 to-amber-500",accentHex:"#f43f5e",badgeId:"unit_7",lessons:[{id:"u7-l1",unitId:"unit-7",title:"Lineer vs İkili Arama Mantığı",subtitle:"1 milyon veride hedefi sadece 20 adımda bul!",icon:"🔎",xpReward:95,durationMin:9,conceptSummary:"Sırasız bir listede aradığını bulmak için baştan sona tek tek bakarsın (Lineer Arama — 1 milyon elemanda en kötü 1 milyon adım!). Ama liste SIRALIYSA her adımda tam ortaya bakıp yanlış yarıyı çöpe atabilirsin (İkili Arama / Binary Search — 1 milyon elemanda EN FAZLA 20 adım!!).",cheatCode:`def ikili_ara(dizi, hedef):
    sol, sag = 0, len(dizi) - 1
    while sol <= sag:
        orta = (sol + sag) // 2
        if dizi[orta] == hedef: return orta
        elif dizi[orta] < hedef: sol = orta + 1
        else: sag = orta - 1
    return -1`,cheatCodeByLang:{python:`def ikili_ara(dizi, hedef):
    sol, sag = 0, len(dizi) - 1
    while sol <= sag:
        orta = (sol + sag) // 2
        if dizi[orta] == hedef: return orta
        elif dizi[orta] < hedef: sol = orta + 1
        else: sag = orta - 1
    return -1`,csharp:`static int ikili_ara(int[] dizi, int hedef) {
    int sol = 0; int sag = dizi.Length - 1;
    while (sol <= sag) {
        int orta = (sol + sag) >> 1;
        if (dizi[orta] == hedef) return orta;
        else if (dizi[orta] < hedef) sol = orta + 1;
        else sag = orta - 1;
    }
    return -1;
}`,javascript:`function ikili_ara(dizi, hedef) {
    let sol = 0, sag = dizi.length - 1;
    while (sol <= sag) {
        let orta = Math.floor((sol + sag) / 2);
        if (dizi[orta] === hedef) return orta;
        else if (dizi[orta] < hedef) sol = orta + 1;
        else sag = orta - 1;
    }
    return -1;
}`,cpp:`int ikili_ara(vector<int> dizi, int hedef) {
    int sol = 0; int sag = dizi.size() - 1;
    while (sol <= sag) {
        int orta = (sol + sag) >> 1;
        if (dizi[orta] == hedef) return orta;
        else if (dizi[orta] < hedef) sol = orta + 1;
        else sag = orta - 1;
    }
    return -1;
}`},lectureSlides:[{title:"1.000.000 Sayıyı 20 Tahminde Nasıl Bulursun?",emoji:"🔎",story:'Aklımdan 1 ile 100 arasında bir sayı tuttum. "1 mi? 2 mi? 3 mü?" diye sorarsan (Lineer Arama) 100 soru sürebilir. Ama hep ORTADAN başlarsan ("50 mi? -> Daha büyük! -> 75 mi?") en fazla 7 soruda %100 bulursun! İşte bilgisayar biliminin en zarif algoritması: İkili Arama (Binary Search)!',analogy:'Kalın bir sözlükte "Python" kelimesini ararken A harfinden tek tek sayfa çevirmezsin! Kitabı tam ortasından açarsın, "M" geldiyse sol tarafı komple kapatıp sağ yarının ortasına bakarsın!',hocaQuote:"Dikkat! İkili aramanın TEK ama KESİN bir şartı vardır: Liste mutlaka SIRALI olmalı! Karışık çorap çekmecesinde ikili arama çalışmaz! 🧦",codeByLang:{python:`dizi = [10, 20, 30, 40, 50, 60, 70]
sol, sag = 0, len(dizi) - 1
hedef = 60
while sol <= sag:
    orta = (sol + sag) // 2
    if dizi[orta] == hedef:
        print("Bulundu! İndeks:", orta)
        break
    elif dizi[orta] < hedef:
        sol = orta + 1
    else:
        sag = orta - 1`,csharp:`int[] dizi = { 10, 20, 30, 40, 50, 60, 70 };
int sol = 0; int sag = dizi.Length - 1; int hedef = 60;
while (sol <= sag) {
    int orta = (sol + sag) >> 1;
    if (dizi[orta] == hedef) { Console.WriteLine("İndeks: " + orta); break; }
    else if (dizi[orta] < hedef) sol = orta + 1;
    else sag = orta - 1;
}`,javascript:`let dizi = [10, 20, 30, 40, 50, 60, 70];
let sol = 0, sag = dizi.length - 1, hedef = 60;
while (sol <= sag) {
    let orta = Math.floor((sol + sag) / 2);
    if (dizi[orta] === hedef) { console.log("İndeks:", orta); break; }
    else if (dizi[orta] < hedef) sol = orta + 1;
    else sag = orta - 1;
}`,cpp:`vector<int> dizi = {10, 20, 30, 40, 50, 60, 70};
int sol = 0; int sag = dizi.size() - 1; int hedef = 60;
while (sol <= sag) {
    int orta = (sol + sag) >> 1;
    if (dizi[orta] == hedef) { cout << "Indeks: " << orta << endl; break; }
    else if (dizi[orta] < hedef) sol = orta + 1;
    else sag = orta - 1;
}`},memoryTrace:[{stepLabel:"Başlangıç: [10,20,30,40,50,60,70]",codeLine:"sol = 0, sag = 6, hedef = 60",vars:{sol:"0",sag:"6",orta:"3 -> dizi[3]=40"},output:"",note:"Tam ortadaki 40'a baktık. 40 < 60 olduğu için sol yarıyı [10..40] çöpe attık!"},{stepLabel:"Adım 2: Sağ Yarıya Odaklan!",codeLine:"sol = orta + 1 (4), sag = 6",vars:{sol:"4",sag:"6",orta:"5 -> dizi[5]=60"},output:"",note:"(4 + 6) // 2 = 5! dizi[5] tam olarak 60!"},{stepLabel:"Adım 3: Hedef 2 Adımda Bulundu!",codeLine:"return 5",vars:{sonuc:"İndeks 5 🎯",adim_sayisi:"Sadece 2!"},output:"5",note:"Lineer arama 6 adım atarken İkili Arama sadece 2 adımda buldu!"}]},{title:"İkili Aramada Klasik Sınır Tuzağı: sol <= sag & +1 / -1",emoji:"⚠️",story:"İkili aramada en sık yapılan 2 hata: (1) while sol < sag yazıp tek eleman kaldığında bakmadan çıkmak (sol <= sag olmalı!), (2) sol = orta + 1 yerine sol = orta yazıp sonsuz döngüye girmek!",analogy:"Ortadaki sayfaya zaten baktın ve aradığın orada değil! O yüzden bir sonraki aramada o sayfayı dışarıda bırak (orta + 1 veya orta - 1).",hocaQuote:"2^20 = 1.048.576! Yani 1 milyon eleman her adımda yarıya bölüne bölüne sadece 20 adımda biter! 4 milyar eleman mı? Sadece 32 adım! 🤯",rookieMistake:{bad:`while sol <= sag:
    orta = (sol + sag) / 2   # HATA: 3.5 gibi ondalık indeks!
    if dizi[orta] < hedef:
        sol = orta           # HATA: +1 unutulursa sonsuz döngü!`,good:`while sol <= sag:
    orta = (sol + sag) // 2  # Tam sayı bölmesi!
    if dizi[orta] < hedef:
        sol = orta + 1`,why:"Dizi indeksi tam sayı olmalıdır (// kullan!) ve kontrol edilmiş orta eleman aralıktan çıkarılmalıdır (+1 / -1)."},codeByLang:{python:`def ikili_ara(dizi, hedef):
    sol, sag = 0, len(dizi) - 1
    while sol <= sag:
        orta = (sol + sag) // 2
        if dizi[orta] == hedef:
            return orta
        elif dizi[orta] < hedef:
            sol = orta + 1
        else:
            sag = orta - 1
    return -1

print(ikili_ara([2, 5, 8, 12], 8))   # 2
print(ikili_ara([2, 5, 8, 12], 99))  # -1`,csharp:"// Eleman bulunamazsa -1 döner",javascript:"// JS'teki indexOf() da bulamayınca -1 döndürür!",cpp:"// C++'ta (sol + sag) >> 1 hızlı tam sayı yarılamasıdır!"}}],tryItCode:{python:`# İkili aramanın kaç adımda bulduğunu canlı izle!
dizi = [5, 12, 19, 27, 34, 48, 55, 63, 79, 91]
hedef = 79
sol, sag, adim = 0, len(dizi) - 1, 0
while sol <= sag:
    adim += 1
    orta = (sol + sag) // 2
    print(f"Adım {adim}: orta indeks={orta}, değer={dizi[orta]}")
    if dizi[orta] == hedef:
        print(f"🎯 {hedef} bulundu! ({adim} adımda)")
        break
    elif dizi[orta] < hedef:
        sol = orta + 1
    else:
        sag = orta - 1`,csharp:`// İkili aramanın kaç adımda bulduğunu canlı izle!
int[] dizi = { 5, 12, 19, 27, 34, 48, 55, 63, 79, 91 };
int hedef = 79;
int sol = 0; int sag = dizi.Length - 1; int adim = 0;
while (sol <= sag) {
    adim++;
    int orta = (sol + sag) >> 1;
    Console.WriteLine($"Adım {adim}: orta indeks={orta}, değer={dizi[orta]}");
    if (dizi[orta] == hedef) {
        Console.WriteLine($"🎯 {hedef} bulundu! ({adim} adımda)");
        break;
    } else if (dizi[orta] < hedef) sol = orta + 1;
    else sag = orta - 1;
}`,javascript:`// İkili aramanın kaç adımda bulduğunu canlı izle!
let dizi = [5, 12, 19, 27, 34, 48, 55, 63, 79, 91];
let hedef = 79, sol = 0, sag = dizi.length - 1, adim = 0;
while (sol <= sag) {
    adim++;
    let orta = Math.floor((sol + sag) / 2);
    console.log(\`Adım \${adim}: orta indeks=\${orta}, değer=\${dizi[orta]}\`);
    if (dizi[orta] === hedef) {
        console.log(\`🎯 \${hedef} bulundu! (\${adim} adımda)\`);
        break;
    } else if (dizi[orta] < hedef) sol = orta + 1;
    else sag = orta - 1;
}`,cpp:`// İkili aramanın kaç adımda bulduğunu canlı izle!
vector<int> dizi = {5, 12, 19, 27, 34, 48, 55, 63, 79, 91};
int hedef = 79;
int sol = 0; int sag = dizi.size() - 1; int adim = 0;
while (sol <= sag) {
    adim++;
    int orta = (sol + sag) >> 1;
    cout << "Adim " << adim << ": orta=" << orta << ", deger=" << dizi[orta] << endl;
    if (dizi[orta] == hedef) {
        cout << hedef << " bulundu! (" << adim << " adimda)" << endl;
        break;
    } else if (dizi[orta] < hedef) sol = orta + 1;
    else sag = orta - 1;
}`},faq:[{q:"Neden arama bulunamadığında 0 yerine -1 döndürülür?",a:'Çünkü 0 geçerli bir dizi indeksidir (ilk eleman)! -1 ise asla geçerli bir pozitif indeks olamayacağı için "bulunamadı" sinyalini vermek için tüm dillerde standart olmuştur.'},{q:"İkili arama sadece sayılarda mı çalışır?",a:`Hayır! Alfabetik sıralanmış isim listelerinde, tarihlerde, hatta Git'in "git bisect" komutuyla 1000 commit arasında hangi değişikliğin bug çıkardığını bulmakta bile İkili Arama kullanılır!`},{q:"Dizi sırasızsa önce sıralayıp sonra mı ikili arama yapmalıyım?",a:"Sadece 1 kez arama yapacaksan sıralamak O(n log n) sürer, düz lineer arama O(n) daha hızlıdır! Ama aynı veri üzerinde binlerce kez arama yapacaksan 1 kez sırala, sonra hep O(log n) ikili arama kullan!"}],exercises:[{id:"u7-l1-e1",type:"predict",prompt:"dizi = [10, 20, 30, 40, 50, 60, 70] içinde hedef = 60 aranırken İLK kontrol edilen dizi[orta] değeri kaçtır?",codeSnippet:`dizi = [10, 20, 30, 40, 50, 60, 70]
sol = 0
sag = len(dizi) - 1
orta = (sol + sag) // 2
print(dizi[orta])`,options:["40","30","50","60"],correctAnswer:"40",hint:"sol = 0, sag = 6. (0 + 6) // 2 = 3. 3. indeksteki sayı kaç?",explanation:"(0 + 6) // 2 = 3 olduğundan ilk adımda tam ortadaki dizi[3] yani 40 kontrol edilir!"},{id:"u7-l1-e2",type:"fill",prompt:"Python'da orta indeksi tam sayı olarak bulmak için hangi operatör kullanılmalıdır?",codeSnippet:"orta = (sol + sag) ___ 2",options:["//","/","%","**"],correctAnswer:"//",hint:"Normal bölme (/) ondalık sayı üretir; tam bölme operatörü hangisi?",explanation:"// tam bölme operatörü her zaman geçerli bir tam sayı indeks üretir!"},{id:"u7-l1-e3",type:"code",storyNote:"İkili Arama Motorunu sıfırdan kodla!",prompt:"Sıralı dizi içinde hedef sayısının indeksini bulan (yoksa -1 döndüren) ikili_ara(dizi, hedef) fonksiyonunu tamamla.",starterCode:`def ikili_ara(dizi, hedef):
    sol = 0
    sag = len(dizi) - 1
    # while sol <= sag döngüsüyle ikili aramayı tamamla:
    return -1

# Test satırı (değiştirme):
print(ikili_ara(dizi, hedef))`,starterCodeByLang:{python:`def ikili_ara(dizi, hedef):
    sol = 0
    sag = len(dizi) - 1
    # while sol <= sag döngüsüyle ikili aramayı tamamla:
    return -1

# Test satırı (değiştirme):
print(ikili_ara(dizi, hedef))`,csharp:`static int ikili_ara(int[] dizi, int hedef) {
    int sol = 0;
    int sag = dizi.Length - 1;
    // while (sol <= sag) ile orta = (sol + sag) >> 1 kullanarak tamamla:
    return -1;
}

Console.WriteLine(ikili_ara(dizi, hedef));`,javascript:`function ikili_ara(dizi, hedef) {
    let sol = 0;
    let sag = dizi.length - 1;
    // while (sol <= sag) ile orta = Math.floor((sol + sag) / 2) kullanarak tamamla:
    return -1;
}

console.log(ikili_ara(dizi, hedef));`,cpp:`int ikili_ara(vector<int> dizi, int hedef) {
    int sol = 0;
    int sag = dizi.size() - 1;
    // while (sol <= sag) ile int orta = (sol + sag) >> 1; kullanarak tamamla:
    return -1;
}

cout << ikili_ara(dizi, hedef) << endl;`},language:"python",tests:[{description:"[10, 20, 30, 40, 50] içinde 40 -> indeks 3",presetVars:{dizi:[10,20,30,40,50],hedef:40},expectedOutput:"3",mustInclude:["while"]},{description:"[2, 5, 8, 12, 16, 23] içinde 5 -> indeks 1",presetVars:{dizi:[2,5,8,12,16,23],hedef:5},expectedOutput:"1"},{description:"[1, 3, 5, 7] içinde 4 (yok) -> -1",presetVars:{dizi:[1,3,5,7],hedef:4},expectedOutput:"-1"}],hint:"orta = (sol + sag) // 2; dizi[orta] == hedef -> return orta; < hedef -> sol = orta + 1; aksi halde sag = orta - 1!",explanation:"Efsane! Bilgisayar biliminin en hızlı temel algoritmasını kendi ellerinle yazdın!"}]},{id:"u7-l2",unitId:"unit-7",title:"Sıralama Algoritmaları Sezgisi",subtitle:"Takas (Swap), Kabarcık Sıralama ve hızlı sıralama mantığı",icon:"📊",xpReward:100,durationMin:9,conceptSummary:`Sıralama, liderlik tablolarından arama motorlarına kadar her yerdedir! Temel taş "Takas" (Swap) işlemidir: İki kutunun içeriğini değiştirmek için 3. bir geçici kutu (temp) gerekir (Python'da kısaca a, b = b, a!). Kabarcık Sıralama (Bubble Sort) yan yana iki elemanı karşılaştırıp büyük olanı sağa taşır.`,cheatCode:`# Python'da tek satır takas:
a, b = b, a

# Bubble Sort çekirdeği:
for i in range(len(dizi)):
    for j in range(len(dizi) - 1 - i):
        if dizi[j] > dizi[j + 1]:
            dizi[j], dizi[j + 1] = dizi[j + 1], dizi[j]`,cheatCodeByLang:{python:`for i in range(len(dizi)):
    for j in range(len(dizi) - 1 - i):
        if dizi[j] > dizi[j + 1]:
            dizi[j], dizi[j + 1] = dizi[j + 1], dizi[j]`,csharp:`for (int i = 0; i < dizi.Length; i++) {
    for (int j = 0; j < dizi.Length - 1 - i; j++) {
        if (dizi[j] > dizi[j + 1]) {
            int tmp = dizi[j];
            dizi[j] = dizi[j + 1];
            dizi[j + 1] = tmp;
        }
    }
}`,javascript:`for (let i = 0; i < dizi.length; i++) {
    for (let j = 0; j < dizi.length - 1 - i; j++) {
        if (dizi[j] > dizi[j + 1]) {
            [dizi[j], dizi[j + 1]] = [dizi[j + 1], dizi[j]];
        }
    }
}`,cpp:`for (int i = 0; i < dizi.size(); i++) {
    for (int j = 0; j < dizi.size() - 1 - i; j++) {
        if (dizi[j] > dizi[j + 1]) {
            int tmp = dizi[j];
            dizi[j] = dizi[j + 1];
            dizi[j + 1] = tmp;
        }
    }
}`},lectureSlides:[{title:"İki Bardağın İçindekini Nasıl Değiştirirsin? (Swap!)",emoji:"🥤",story:"Bir bardakta limonata (a), diğerinde vişne suyu (b) var. İkisinin yerini değiştirmek için a = b yazarsan limonata dökülüp kaybolur! Çözüm: 3. bir BOŞ BARDAK (gecici / temp) al! Önce limonatayı boş bardağa dök, sonra vişneyi birinciye, sonra geçicideki limonatayı ikinciye!",analogy:"Bubble Sort (Kabarcık Sıralama) suyun içindeki büyük hava kabarcıklarının yüzeye çıkması gibidir: Her tam turda en büyük sayı komşularıyla yer değiştire değiştire dizinin EN SAĞINA yerleşir!",hocaQuote:"Python'da a, b = b, a tek satırda takas yapar ama perde arkasında yine geçici bir demet (tuple) oluşturur! C# ve C++'ta ise tmp (temp) değişkeni yazılımcılığın şeref nişanıdır! 🏅",codeByLang:{python:`a, b = 10, 99
a, b = b, a
print(a, b)  # 99 10`,csharp:`int a = 10; int b = 99;
int tmp = a;
a = b;
b = tmp;
Console.WriteLine($"{a} {b}"); // 99 10`,javascript:`let a = 10, b = 99;
[a, b] = [b, a];
console.log(a, b); // 99 10`,cpp:`int a = 10; int b = 99;
int tmp = a;
a = b;
b = tmp;
cout << a << " " << b << endl; // 99 10`},memoryTrace:[{stepLabel:"Başlangıç: [5, 2, 8, 1]",codeLine:"1. Tur başlıyor...",vars:{dizi:"[5, 2, 8, 1]",kiyas:"5 > 2 -> TAKAS!"},output:"",note:"5 ile 2 yer değiştirdi: [2, 5, 8, 1]."},{stepLabel:"Komşu 2: 5 vs 8",codeLine:"if 5 > 8 -> False",vars:{dizi:"[2, 5, 8, 1]",kiyas:"5 <= 8 (dokunma)"},output:"",note:"Zaten sıradalar, takas gerekmedi!"},{stepLabel:"Komşu 3: 8 vs 1",codeLine:"if 8 > 1 -> TAKAS!",vars:{dizi:"[2, 5, 1, 8]",sabitlenen:"8 en sağda! 🫧"},output:"[2, 5, 1, 8]",note:"1. tur bittiğinde EN BÜYÜK eleman (8) garanti olarak en sona oturdu!"}]},{title:"Bubble Sort Öğrenmek İçin Harika, Peki Gerçek Hayatta?",emoji:"⚡",story:"Bubble Sort ve Selection Sort mantığı kavramak için süperdir ama iç içe iki döngü kullandıkları için 100.000 elemanda yavaş kalırlar (O(n²)). Gerçek projelerde Python'un sorted() (TimSort) ve C++'ın sort() (IntroSort) fonksiyonları Böl-ve-Fethet (Merge/Quick Sort) kullanarak 1000 kat hızlı çalışır!",analogy:"5 iskambil kartını elde tek tek kaydırarak sıralamak kolaydır; ama 10.000 sınav kağıdını 2 gruba bölüp hızlıca birleştirmek (Merge Sort) çok daha hızlıdır!",hocaQuote:"İç döngüde dizi[j + 1]'e baktığımız için j sınırı len(dizi) - 1 olmalı! len(dizi) yaparsan son elemanda j + 1 taşar ve IndexError yersin! 🚧",rookieMistake:{bad:`a = 5
b = 9
a = b   # a=9 oldu, 5 SİLİNDİ!
b = a   # b de 9 oldu -> İkisi de 9!`,good:`gecici = a
a = b
b = gecici  # a=9, b=5!`,why:"a'nın eski değerini yedeklemeden üzerine b yazarsan a'nın eski değeri sonsuza dek kaybolur!"},codeByLang:{python:`# Hazır profesyonel sıralama (TimSort O(n log n)):
skorlar = [42, 15, 99, 7]
print(sorted(skorlar))               # [7, 15, 42, 99]
print(sorted(skorlar, reverse=True)) # [99, 42, 15, 7]`,csharp:`List<int> skorlar = new List<int> { 42, 15, 99, 7 };
skorlar.Sort();
Console.WriteLine(skorlar);`,javascript:`let skorlar = [42, 15, 99, 7];
// DİKKAT: JS'te sayı sıralarken (a, b) => a - b şart!
skorlar.sort((a, b) => a - b);
console.log(skorlar);`,cpp:`vector<int> skorlar = {42, 15, 99, 7};
sort(skorlar.begin(), skorlar.end());
cout << skorlar[0] << endl; // 7`}}],tryItCode:{python:`# Kabarcık Sıralamanın (Bubble Sort) her turunu izle!
dizi = [5, 2, 8, 1, 4]
for i in range(len(dizi) - 1):
    for j in range(len(dizi) - 1 - i):
        if dizi[j] > dizi[j + 1]:
            dizi[j], dizi[j + 1] = dizi[j + 1], dizi[j]
    print(f"Tur {i + 1}: {dizi}")`,csharp:`// Kabarcık Sıralamanın (Bubble Sort) her turunu izle!
int[] dizi = { 5, 2, 8, 1, 4 };
for (int i = 0; i < dizi.Length - 1; i++) {
    for (int j = 0; j < dizi.Length - 1 - i; j++) {
        if (dizi[j] > dizi[j + 1]) {
            int tmp = dizi[j];
            dizi[j] = dizi[j + 1];
            dizi[j + 1] = tmp;
        }
    }
    Console.WriteLine($"Tur {i + 1}: " + string.Join(", ", dizi));
}`,javascript:`// Kabarcık Sıralamanın (Bubble Sort) her turunu izle!
let dizi = [5, 2, 8, 1, 4];
for (let i = 0; i < dizi.length - 1; i++) {
    for (let j = 0; j < dizi.length - 1 - i; j++) {
        if (dizi[j] > dizi[j + 1]) {
            [dizi[j], dizi[j + 1]] = [dizi[j + 1], dizi[j]];
        }
    }
    console.log(\`Tur \${i + 1}:\`, [...dizi]);
}`,cpp:`// Kabarcık Sıralama (Bubble Sort) sonucu!
vector<int> dizi = {5, 2, 8, 1, 4};
for (int i = 0; i < dizi.size() - 1; i++) {
    for (int j = 0; j < dizi.size() - 1 - i; j++) {
        if (dizi[j] > dizi[j + 1]) {
            int tmp = dizi[j];
            dizi[j] = dizi[j + 1];
            dizi[j + 1] = tmp;
        }
    }
}
for (int x : dizi) cout << x << " ";
cout << endl;`},faq:[{q:"JavaScript'te [10, 2, 1].sort() neden [1, 10, 2] gibi tuhaf bir sonuç verir?!",a:`Meşhur JS tuzağı! JS .sort() varsayılan olarak sayıları METİN gibi alfabetik sıralar ("10" < "2")! Sayıları doğru sıralamak için JS'te her zaman .sort((a, b) => a - b) yazmalısın!`},{q:"Dizi zaten sıralıysa Bubble Sort boşa mı döner?",a:'Akıllı versiyonunda "takas_oldu = False" bayrağı konur! Bir turda hiç takas yapılmadıysa dizi zaten sıralıdır ve break ile hemen çıkılır — en iyi durumda O(n) hızlanır!'},{q:"Kararlı sıralama (Stable Sort) ne demek?",a:"Aynı puana sahip iki öğrenci (Ali: 90, Ece: 90) varsa, sıralama sonrası Ali'nin hâlâ Ece'nin önünde kalmasına kararlı sıralama denir. Bubble Sort ve Python TimSort kararlıdır!"}],exercises:[{id:"u7-l2-e1",type:"predict",prompt:"[5, 2, 8, 1] dizisinde Bubble Sort'un SADECE 1. turu bittiğinde dizi ne hale gelir?",codeSnippet:`dizi = [5, 2, 8, 1]
for j in range(len(dizi) - 1):
    if dizi[j] > dizi[j + 1]:
        dizi[j], dizi[j + 1] = dizi[j + 1], dizi[j]
print(dizi)`,options:["[2, 5, 1, 8]","[1, 2, 5, 8]","[2, 1, 5, 8]","[5, 2, 1, 8]"],correctAnswer:"[2, 5, 1, 8]",hint:"Adım adım izle: (5,2)->[2,5,8,1], (5,8)->değişmez, (8,1)->[2,5,1,8]!",explanation:"İlk turda 5 ile 2 yer değiştirir, sonra 8 ile 1 yer değiştirir ve en büyük sayı 8 en sona oturur: [2, 5, 1, 8]!"},{id:"u7-l2-e2",type:"parsons",prompt:"a ve b değişkenlerinin değerlerini geçici (gecici) değişkenle güvenle takas edip yazdıran kodu sıraya diz:",parsonsBlocks:["b = gecici","print(a, b)","gecici = a","a = b"],parsonsOrder:["gecici = a","a = b","b = gecici","print(a, b)"],hint:"Önce a'yı gecici kutuya yedekle, sonra b'yi a'ya koy, sonra geciciyi b'ye koy, en son yazdır!",explanation:"Harika! Bu 3 satırlık takas dansı tüm sıralama algoritmalarının temelidir!"},{id:"u7-l2-e3",type:"debug",storyNote:"Bubble Sort küçükten büyüğe sıralayacaktı ama ters yöne sıralıyor!",prompt:"kabarcik_sirala fonksiyonundaki karşılaştırma hatasını düzelt ki listeyi küçükten büyüğe sıralayıp yazdırsın.",starterCode:`def kabarcik_sirala(dizi):
    n = len(dizi)
    for i in range(n):
        for j in range(n - 1 - i):
            # Hata burada: küçükten büyüğe sıralamak için yön ters!
            if dizi[j] < dizi[j + 1]:
                dizi[j], dizi[j + 1] = dizi[j + 1], dizi[j]
    return dizi

print(kabarcik_sirala(sayilar))`,starterCodeByLang:{python:`def kabarcik_sirala(dizi):
    n = len(dizi)
    for i in range(n):
        for j in range(n - 1 - i):
            # Hata burada: küçükten büyüğe sıralamak için yön ters!
            if dizi[j] < dizi[j + 1]:
                dizi[j], dizi[j + 1] = dizi[j + 1], dizi[j]
    return dizi

print(kabarcik_sirala(sayilar))`,csharp:`static int[] kabarcik_sirala(int[] dizi) {
    int n = dizi.Length;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            // Hata burada: küçükten büyüğe sıralamak için yön ters!
            if (dizi[j] < dizi[j + 1]) {
                int tmp = dizi[j];
                dizi[j] = dizi[j + 1];
                dizi[j + 1] = tmp;
            }
        }
    }
    return dizi;
}
Console.WriteLine(kabarcik_sirala(sayilar));`,javascript:`function kabarcik_sirala(dizi) {
    let n = dizi.length;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n - 1 - i; j++) {
            // Hata burada: küçükten büyüğe sıralamak için yön ters!
            if (dizi[j] < dizi[j + 1]) {
                [dizi[j], dizi[j + 1]] = [dizi[j + 1], dizi[j]];
            }
        }
    }
    return dizi;
}
console.log(kabarcik_sirala(sayilar));`,cpp:`// Küçükten büyüğe sırala ve "[a, b, ...]" yazdır:
int n = sayilar.size();
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n - 1 - i; j++) {
        if (sayilar[j] < sayilar[j + 1]) {
            int tmp = sayilar[j];
            sayilar[j] = sayilar[j + 1];
            sayilar[j + 1] = tmp;
        }
    }
}
cout << "[";
for (int i = 0; i < n; i++) {
    cout << sayilar[i];
    if (i < n - 1) cout << ", ";
}
cout << "]" << endl;`},language:"python",tests:[{description:"[5, 1, 4, 2] -> [1, 2, 4, 5]",presetVars:{sayilar:[5,1,4,2]},expectedOutput:"[1, 2, 4, 5]"},{description:"[9, 3, 7] -> [3, 7, 9]",presetVars:{sayilar:[9,3,7]},expectedOutput:"[3, 7, 9]"}],hint:"Soldaki eleman sağdakinden BÜYÜKSE takas yapmalıyız: < yerine > yaz!",explanation:"Bravo! Tek bir işaret yönü sıralamayı artandan azalana çevirir; şimdi küçükten büyüğe kusursuz çalışıyor!"}]},{id:"u7-l3",unitId:"unit-7",title:"Big-O Hız Analizi & Optimizasyon",subtitle:"Kodun 1 milyon kullanıcıda donmasın!",icon:"🚀",xpReward:105,durationMin:10,conceptSummary:"Big-O gösterimi, veri boyutu (n) büyüdükçe algoritmanın adım sayısının NASIL büyüdüğünü ölçer! O(1) anlık sabit zaman (en hızlı!), O(log n) yarılayarak arama, O(n) tek döngü, O(n²) iç içe iki döngüdür. Örneğin 1'den n'e toplamı döngüyle O(n) yerine Gauss formülü n * (n + 1) // 2 ile O(1) ışık hızında hesaplayabilirsin!",cheatCode:`# YAVAŞ O(n) -> n = 100 milyon için 100 milyon adım!
# toplam = sum(range(1, n + 1))

# IŞIK HIZI O(1) -> n kaç olursa olsun TEK 1 ADIM!
toplam = n * (n + 1) // 2`,cheatCodeByLang:{python:`# O(1) Gauss Formülü — 1 milyar için bile 1 adım!
toplam = n * (n + 1) // 2`,csharp:`// O(1) Gauss Formülü:
long toplam = (n * (n + 1)) / 2;`,javascript:`// O(1) Gauss Formülü:
let toplam = (n * (n + 1)) / 2;`,cpp:`// O(1) Gauss Formülü:
long long toplam = (n * (n + 1)) / 2;`},lectureSlides:[{title:"Big-O Nedir? Saniye Değil, Büyüme Hızını Ölç!",emoji:"🚀",story:'Bir kod senin bilgisayarında 0.01 saniyede, eski bir telefonda 0.5 saniyede çalışabilir. O yüzden mühendisler "kaç saniye?" diye değil, "veri 10 katına çıkınca adım sayısı kaç katına çıkar?" diye sorar — işte bu Big-O Analizi!',analogy:"n = 1.000 veri için: O(1) = 1 adım (ışınlanma!), O(log n) = 10 adım (jet uçağı), O(n) = 1.000 adım (araba), O(n²) = 1.000.000 adım (salyangoz!).",hocaQuote:`İç içe iki for döngüsü gördüğünde alarm zilleri çalsın: "Acaba bunu daha akıllı bir veri yapısı veya matematikle O(n) veya O(1)'e düşürebilir miyim?" 🔔`,codeByLang:{python:`# O(1) Sabit: liste[0]
# O(log n) Logaritmik: ikili_ara(dizi, x)
# O(n) Doğrusal: for x in dizi: ...
# O(n^2) Karesel:
sayac = 0
for i in range(10):
    for j in range(10):
        sayac += 1
print(sayac)  # 10 * 10 = 100`,csharp:`int sayac = 0;
for (int i = 0; i < 10; i++)
    for (int j = 0; j < 10; j++)
        sayac++;
Console.WriteLine(sayac); // 100`,javascript:`let sayac = 0;
for (let i = 0; i < 10; i++)
    for (let j = 0; j < 10; j++)
        sayac++;
console.log(sayac); // 100`,cpp:`int sayac = 0;
for (int i = 0; i < 10; i++)
    for (int j = 0; j < 10; j++)
        sayac++;
cout << sayac << endl; // 100`},memoryTrace:[{stepLabel:"Yöntem A: O(n) Döngü (n = 1000)",codeLine:"for i in range(1, 1001): toplam += i",vars:{n:"1000",yapilan_adim:"1000 işlem 🐢",sonuc:"500500"},output:"",note:"n bir milyar olursa bilgisayarın 1 milyar tur dönmesi gerekir!"},{stepLabel:"Yöntem B: O(1) Gauss Formülü (n = 1000)",codeLine:"toplam = n * (n + 1) // 2",vars:{n:"1000",yapilan_adim:"Sadece 1 işlem! ⚡",sonuc:"500500"},output:"500500",note:"n ister 10 olsun ister 10 milyar — sonuç her zaman tek bir çarpma ve bölmede hazır!"}]},{title:"9 Yaşındaki Gauss'un Öğretmenini Şok Eden O(1) Numarası!",emoji:"🧠",story:`Efsaneye göre öğretmen sınıfı oyalamak için "1'den 100'e kadar sayıları toplayın!" demiş. 9 yaşındaki Carl Friedrich Gauss 10 saniyede "5050!" demiş! Nasıl mı? Baştan ve sondan eşleştirmiş: (1+100)=101, (2+99)=101... Toplam 50 çift × 101 = 5050 -> yani n × (n + 1) / 2!`,analogy:"Çalışkan kod 1 milyon tuğlayı tek tek taşır; zeki algoritma tuğlaları formülle tek hamlede hesaplar!",hocaQuote:`Bir sonraki seviye: Python'da "x in liste" O(n) sürer ama "x in kume (set)" veya "x in sozluk (dict)" HASH tablosu sayesinde O(1) anında cevap verir! 🔥`,rookieMistake:{bad:`# 100.000 elemanlı listede her eleman için tekrar liste aramak -> O(n^2)!
for x in liste_a:
    if x in liste_b:  # İçeride gizli bir döngü daha var!
        ortak.append(x)`,good:`# liste_b'yi bir kez set'e çevir -> arama O(1), toplam O(n)!
kume_b = set(liste_b)
for x in liste_a:
    if x in kume_b:
        ortak.append(x)`,why:'Listede "in" araması gizli bir O(n) döngüsüdür! Döngü içinde kullanılınca fark etmeden O(n²) hız tuzağına düşersin.'},codeByLang:{python:`n = 100
print(n * (n + 1) // 2)  # 5050 — tek adımda!`,csharp:`int n = 100;
Console.WriteLine(n * (n + 1) / 2); // 5050`,javascript:`let n = 100;
console.log((n * (n + 1)) / 2); // 5050`,cpp:`int n = 100;
cout << n * (n + 1) / 2 << endl; // 5050`}}],tryItCode:{python:`# O(n) döngü vs O(1) Gauss karşılaştırması!
n = 1000
dongu_adim = 0
t1 = 0
for i in range(1, n + 1):
    t1 += i
    dongu_adim += 1

t2 = n * (n + 1) // 2
print(f"Döngü O(n): {t1} ({dongu_adim} adım)")
print(f"Gauss O(1): {t2} (1 adım!)")`,csharp:`// O(n) döngü vs O(1) Gauss karşılaştırması!
int n = 1000;
int t1 = 0;
for (int i = 1; i <= n; i++) t1 += i;
int t2 = n * (n + 1) / 2;
Console.WriteLine($"Döngü O(n): {t1} ({n} adım)");
Console.WriteLine($"Gauss O(1): {t2} (1 adım!)");`,javascript:"// O(n) döngü vs O(1) Gauss karşılaştırması!\nlet n = 1000, t1 = 0;\nfor (let i = 1; i <= n; i++) t1 += i;\nlet t2 = (n * (n + 1)) / 2;\nconsole.log(`Döngü O(n): ${t1} (${n} adım)`);\nconsole.log(`Gauss O(1): ${t2} (1 adım!)`);",cpp:`// O(n) döngü vs O(1) Gauss karşılaştırması!
int n = 1000;
int t1 = 0;
for (int i = 1; i <= n; i++) t1 += i;
int t2 = n * (n + 1) / 2;
cout << "Dongu O(n): " << t1 << " (" << n << " adim)" << endl;
cout << "Gauss O(1): " << t2 << " (1 adim!)" << endl;`},faq:[{q:"O(2n) neden Big-O'da kısaca O(n) diye yazılır?",a:"Big-O sabit çarpanları önemsemez; çünkü n 10 milyona çıktığında önemli olan doğrusal (n) mı, logaritmik (log n) mi, yoksa karesel (n²) mi büyüdüğüdür!"},{q:"O(1) ile O(n²) farkı gerçek hayatta ne kadar büyük?",a:"n = 100.000 için: O(1) saniyenin milyarda biri sürer; O(n) ~1 milisaniye sürer; O(n²) ise 10 MİLYAR işlemle dakikalarca kilitlenir!"},{q:"Sözlük (dict) ve Küme (set) nasıl oluyor da O(1) sürede arama yapıyor?",a:"Hash Fonksiyonu sayesinde! Aranan kelimeyi matematiksel bir formülle anında bir çekmece numarasına çevirir ve milyonlarca kaydı gezmeden tek hamlede o çekmeceyi açar!"}],exercises:[{id:"u7-l3-e1",type:"predict",prompt:"Bu iç içe O(n²) döngüde sayac kaç kez artar?",codeSnippet:`sayac = 0
for i in range(10):
    for j in range(10):
        sayac += 1
print(sayac)`,codeSnippetByLang:{python:`sayac = 0
for i in range(10):
    for j in range(10):
        sayac += 1
print(sayac)`,csharp:`int sayac = 0;
for (int i = 0; i < 10; i++)
    for (int j = 0; j < 10; j++)
        sayac++;
Console.WriteLine(sayac);`,javascript:`let sayac = 0;
for (let i = 0; i < 10; i++)
    for (let j = 0; j < 10; j++)
        sayac++;
console.log(sayac);`,cpp:`int sayac = 0;
for (int i = 0; i < 10; i++)
    for (int j = 0; j < 10; j++)
        sayac++;
cout << sayac << endl;`},options:["100","20","10","1000"],correctAnswer:"100",hint:"Dış döngü 10 kez, her seferinde iç döngü de 10 kez çalışır: 10 × 10 = ?",explanation:"İç içe iki n-tur döngü n × n = n² kez çalışır! n = 10 için 10 × 10 = 100!"},{id:"u7-l3-e2",type:"fill",prompt:"1'den n'e kadar toplamı Python'da O(1) sabit zamanda tam sayı olarak veren Gauss formülünü tamamla:",codeSnippet:"toplam = n * (n + 1) ___ 2",options:["//","%","**","-"],correctAnswer:"//",hint:"Tam sayı sonuç için çift bölü operatörü!",explanation:"n * (n + 1) // 2 formülü döngüsüz olarak 1'den n'e kadar tam toplamı O(1) zamanda verir!"},{id:"u7-l3-e3",type:"code",storyNote:"Döngü YASAK! O(1) ışık hızında toplam hesaplayıcı yaz!",prompt:"HİÇBİR for veya while döngüsü kullanmadan, hazır gelen n sayısı için 1'den n'e kadar olan sayıların toplamını O(1) Gauss formülüyle yazdır!",starterCode:`# n değişkeni testlerden hazır geliyor (for ve while YASAK!)
# Gauss formülüyle 1..n toplamını O(1) sürede yazdır:
`,starterCodeByLang:{python:`# n değişkeni testlerden hazır geliyor (for ve while YASAK!)
# Gauss formülüyle 1..n toplamını O(1) sürede yazdır:
`,csharp:`// n değişkeni testlerden hazır geliyor (for ve while YASAK!)
// Gauss formülüyle 1..n toplamını O(1) sürede yazdır:
`,javascript:`// n değişkeni testlerden hazır geliyor (for ve while YASAK!)
// Gauss formülüyle 1..n toplamını O(1) sürede yazdır:
`,cpp:`// n değişkeni testlerden hazır geliyor (for ve while YASAK!)
// Gauss formülüyle 1..n toplamını O(1) sürede yazdır:
`},language:"python",tests:[{description:"n=100 için 5050 (döngüsüz O(1)!)",presetVars:{n:100},expectedOutput:"5050",mustExclude:["for","while"]},{description:"n=1000 için 500500",presetVars:{n:1e3},expectedOutput:"500500",mustExclude:["for","while"]},{description:"n=10 için 55",presetVars:{n:10},expectedOutput:"55"}],hint:"Python: print(n * (n + 1) // 2) · C#/JS/C++: (n * (n + 1)) / 2",explanation:"Işık hızı! 1000 adımlık döngüyü tek 1 matematiksel adıma indirdin — işte gerçek optimizasyon!"}]},{id:"u7-l4",unitId:"unit-7",title:"Profesyonel Hata Ayıklama & Kulüp Final Projesi",subtitle:"Savunmacı kodlama & KODARENA Mezuniyet Projesi!",icon:"🎓",xpReward:125,durationMin:10,conceptSummary:'Mezuniyet dersine hoş geldin! Gerçek bir yazılım mühendisi sadece "mutlu senaryoda" çalışan kod yazmaz; boş listeler, sıfıra bölme, negatif/hatalı veriler gibi uç durumlara (edge cases) karşı savunmacı (defensive) kod yazar. Final projende turnuva skorlarını temizleyip analiz eden gerçek bir veri hattı kuracaksın!',cheatCode:`# Savunmacı (Defensive) Ortalama Fonksiyonu:
def ortalama(liste):
    if len(liste) == 0:
        return 0
    return sum(liste) // len(liste)`,cheatCodeByLang:{python:`def ortalama(liste):
    if len(liste) == 0:
        return 0
    return sum(liste) // len(liste)`,csharp:`static int ortalama(int[] liste) {
    if (liste.Length == 0) return 0;
    int t = 0;
    foreach (int x in liste) t += x;
    return (int)Math.Floor(t / (liste.Length * 1.0));
}`,javascript:`function ortalama(liste) {
    if (liste.length === 0) return 0;
    let t = 0;
    for (let x of liste) t += x;
    return Math.floor(t / liste.length);
}`,cpp:`int ortalama(vector<int> liste) {
    if (liste.empty()) return 0;
    int t = 0;
    for (int x : liste) t += x;
    return (t - (t % liste.size())) / liste.size();
}`},lectureSlides:[{title:"Savunmacı Programlama: Çökmeyen Kod Yazma Sanatı!",emoji:"🛡️",story:'Uzay roketi fırlatılırken bir sensör boş veri ([]) gönderirse programın ZeroDivisionError ile çökmesini istemezsin! Profesyonel mühendisler fonksiyonun EN BAŞINA "Muhafız Maddesi" (Guard Clause) koyar: veri boşsa veya geçersizse güvenle 0 dön!',analogy:'Bir pilot uçuş öncesi kontrol listesi (checklist) yapar: "Yakıt var mı? Kapılar kapalı mı?" Kodunda da bölme veya indeksleme yapmadan önce "Liste boş mu?" kontrol listesini çalıştır!',hocaQuote:"KODARENA Akademisi'nin 28. ve son dersindesin! Çömez olarak başladın, bugün 4 dilde veri hattı, OOP ve Big-O konuşan bir mühendis adayı oldun! 🎓🔥",codeByLang:{python:`def skor_raporu(skorlar):
    gecerli = [s for s in skorlar if s >= 0]
    if len(gecerli) == 0:
        print("En Yüksek: 0")
        print("Geçerli: 0")
        return
    print(f"En Yüksek: {max(gecerli)}")
    print(f"Geçerli: {len(gecerli)}")`,csharp:`static void skorRaporu(int[] skorlar) {
    int sayac = 0; int enB = 0;
    foreach (int s in skorlar) {
        if (s >= 0) {
            if (sayac == 0 || s > enB) enB = s;
            sayac++;
        }
    }
    Console.WriteLine($"En Yüksek: {enB}");
    Console.WriteLine($"Geçerli: {sayac}");
}`,javascript:"function skorRaporu(skorlar) {\n    let gecerli = skorlar.filter(s => s >= 0);\n    let enB = gecerli.length ? Math.max(...gecerli) : 0;\n    console.log(`En Yüksek: ${enB}`);\n    console.log(`Geçerli: ${gecerli.length}`);\n}",cpp:`void skorRaporu(vector<int> skorlar) {
    int sayac = 0; int enB = 0;
    for (int s : skorlar) {
        if (s >= 0) {
            if (sayac == 0 || s > enB) enB = s;
            sayac++;
        }
    }
    cout << "En Yüksek: " << enB << endl;
    cout << "Geçerli: " << sayac << endl;
}`},memoryTrace:[{stepLabel:"Girdi: [-5, 80, -1, 95, 70]",codeLine:"gecerli = [s for s in skorlar if s >= 0]",vars:{ham_veri:"[-5, 80, -1, 95, 70]",gecerli:"[80, 95, 70]"},output:"",note:"Bozuk negatif sensör verileri (-5, -1) temizlendi!"},{stepLabel:"Muhafız Kontrolü",codeLine:"if len(gecerli) == 0 -> False",vars:{uzunluk:"3 (güvenli!)"},output:"",note:"Liste boş olmadığı için güvenle max() alabiliriz."},{stepLabel:"Rapor Üretildi",codeLine:"En Yüksek: 95 / Geçerli: 3",vars:{en_yuksek:"95",gecerli_adet:"3"},output:`En Yüksek: 95
Geçerli: 3`,note:"Hem temiz veri hem de uç durum (tümü negatif) %100 güvence altında!"}]},{title:"Mezuniyet Sonrası Yol Haritan!",emoji:"🎓",story:`Bu dersi bitirdikten sonra artık tüm temellere sahipsin! Şimdi KODARENA'daki 8 kodlama minigame'inde reflekslerini keskinleştir, "Kendini Dene" arenasında zorlu problemler çöz ve Serbest Atölye'de kendi projelerini üret!`,analogy:"Bisikletin destek tekerlekleri bugün çıkıyor — artık yazılım dünyasında kendi projelerine pedal çevirme zamanı!",hocaQuote:'Unutma: En iyi yazılımcılar hata yapmaktan korkmayan, "Bu neden böyle?" diye sormaktan hiç vazgeçmeyen meraklı insanlardır. Seninle gurur duyuyorum! 🦉✨',rookieMistake:{bad:`def ortalama(liste):
    return sum(liste) // len(liste)  # liste=[] ise ÇÖKER!`,good:`def ortalama(liste):
    if len(liste) == 0:
        return 0
    return sum(liste) // len(liste)`,why:"Boş bir listede len(liste) == 0 olur; 0'a bölme anında programı çökertir! Her zaman boş liste kontrolü ekle."},codeByLang:{python:`def ortalama(liste):
    if len(liste) == 0:
        return 0
    return sum(liste) // len(liste)

print(ortalama([60, 80, 100]))  # 80
print(ortalama([]))             # 0 (çökmedi!)`,csharp:'Console.WriteLine("Savunmacı kod asla çökmez!");',javascript:'console.log("Savunmacı kod asla çökmez!");',cpp:'cout << "Savunmaci kod asla cokmez!" << endl;'}}],tryItCode:{python:`# Mezuniyet Veri Analiz Hattı — kendi skorlarını ekleyip dene!
skorlar = [-10, 75, 92, -3, 88, 100]
temiz = [s for s in skorlar if s >= 0]
if len(temiz) == 0:
    print("Geçerli skor yok!")
else:
    print("Geçerli skorlar:", temiz)
    print("En Yüksek:", max(temiz))
    print("Ortalama:", sum(temiz) // len(temiz))`,csharp:`// Mezuniyet Veri Analiz Hattı — kendi skorlarını ekleyip dene!
int[] skorlar = { -10, 75, 92, -3, 88, 100 };
int toplam = 0; int adet = 0; int enB = 0;
foreach (int s in skorlar) {
    if (s >= 0) {
        toplam += s;
        if (adet == 0 || s > enB) enB = s;
        adet++;
    }
}
Console.WriteLine($"Geçerli: {adet}, En Yüksek: {enB}, Ortalama: {(adet > 0 ? Math.Floor(toplam / (adet * 1.0)) : 0)}");`,javascript:`// Mezuniyet Veri Analiz Hattı — kendi skorlarını ekleyip dene!
let skorlar = [-10, 75, 92, -3, 88, 100];
let temiz = skorlar.filter(s => s >= 0);
let toplam = temiz.reduce((a, b) => a + b, 0);
console.log("Geçerli:", temiz.length);
console.log("En Yüksek:", temiz.length ? Math.max(...temiz) : 0);
console.log("Ortalama:", temiz.length ? Math.floor(toplam / temiz.length) : 0);`,cpp:`// Mezuniyet Veri Analiz Hattı — kendi skorlarını ekleyip dene!
vector<int> skorlar = {-10, 75, 92, -3, 88, 100};
int toplam = 0; int adet = 0; int enB = 0;
for (int s : skorlar) {
    if (s >= 0) {
        toplam += s;
        if (adet == 0 || s > enB) enB = s;
        adet++;
    }
}
cout << "Gecerli: " << adet << ", En Yuksek: " << enB << endl;`},faq:[{q:"Gerçek projelerde yazdığım kodun doğru olduğundan nasıl %100 emin olurum?",a:"Birim Testleri (Unit Tests) yazarak! Normal durumları, boş verileri, negatif sayıları ve çok büyük sayıları otomatik test eden küçük kontrol fonksiyonları profesyonel yazılımın temelidir."},{q:"Python, C#, JavaScript ve C++ arasında bundan sonra hangisine odaklanmalıyım?",a:"Hedefine göre seç: Yapay zekâ & veri -> Python; Unity oyun geliştirme -> C#; Web & mobil arayüz -> JavaScript/TypeScript; TÜBİTAK olimpiyatları & oyun motorları -> C++! Ama temeli öğrendiğin için hepsine geçmek artık çok kolay!"},{q:"Temiz Kod (Clean Code) yazmanın en önemli 3 kuralı nedir?",a:"(1) Anlamlı değişken/fonksiyon isimleri seç, (2) Her fonksiyon tek bir net iş yapsın, (3) Uç durumları (boş liste, 0, negatif) baştan muhafız koşullarla (guard clause) koru!"}],exercises:[{id:"u7-l4-e1",type:"predict",storyNote:"Uç durum (edge case) alarmı! Boş liste gelirse ne olur?",prompt:"Bu fonksiyona boş liste [] gönderildiğinde ne gerçekleşir?",codeSnippet:`def ortalama(liste):
    return sum(liste) // len(liste)

print(ortalama([]))`,options:["Sıfıra bölme hatası (ZeroDivisionError)","0","None","[]"],correctAnswer:"Sıfıra bölme hatası (ZeroDivisionError)",hint:"Boş listenin uzunluğu len([]) = 0! Bir sayıyı 0'a bölmeye çalışırsak ne olur?",explanation:"len([]) == 0 olduğundan sum(liste) // 0 sıfıra bölme hatası üretir! Bu yüzden önce boş liste kontrolü şarttır."},{id:"u7-l4-e2",type:"debug",storyNote:"Ortalama hesaplayıcı boş liste gelince çöküyor!",prompt:"ortalama(liste) fonksiyonunu düzelt: liste boşsa 0 döndürsün, doluysa tam sayı ortalamayı (toplam // uzunluk) döndürsün.",starterCode:`def ortalama(liste):
    # Hata: boş liste kontrolü yok!
    return sum(liste) // len(liste)

# Test satırı (değiştirme):
print(ortalama(veriler))`,starterCodeByLang:{python:`def ortalama(liste):
    # Hata: boş liste kontrolü yok!
    return sum(liste) // len(liste)

# Test satırı (değiştirme):
print(ortalama(veriler))`,csharp:`static int ortalama(int[] liste) {
    // Hata: boş liste kontrolü ekle (liste.Length == 0 -> return 0;)!
    int toplam = 0;
    foreach (int x in liste) toplam += x;
    return toplam / liste.Length;
}
Console.WriteLine(ortalama(veriler));`,javascript:`function ortalama(liste) {
    // Hata: boş liste kontrolü ekle (liste.length === 0 -> return 0)!
    let toplam = 0;
    for (let x of liste) toplam += x;
    return Math.floor(toplam / liste.length);
}
console.log(ortalama(veriler));`,cpp:`int ortalama(vector<int> liste) {
    // Hata: boş liste kontrolü ekle (liste.empty() -> return 0;)!
    int toplam = 0;
    for (int x : liste) toplam += x;
    return (toplam - (toplam % liste.size())) / liste.size();
}
cout << ortalama(veriler) << endl;`},language:"python",tests:[{description:"[60, 80, 100] -> 80",presetVars:{veriler:[60,80,100]},expectedOutput:"80"},{description:"Boş liste [] -> çökmeden 0 dönmeli!",presetVars:{veriler:[]},expectedOutput:"0"},{description:"[50, 70] -> 60",presetVars:{veriler:[50,70]},expectedOutput:"60"}],hint:"Fonksiyonun ilk satırına boş kontrolü ekle: if len(liste) == 0: return 0!",explanation:"Harika muhafız maddesi! Artık boş veri gelse bile sistemin taş gibi sağlam."},{id:"u7-l4-e3",type:"code",storyNote:"🎓 KODARENA KULÜP MEZUNİYET FİNAL PROJESİ!",prompt:'Hazır gelen skorlar listesindeki sadece geçerli (>= 0) skorları analiz et: 1. satırda "En Yüksek: X", 2. satırda "Geçerli: Y" yazdır! (Hiç geçerli skor yoksa her ikisi de 0 olmalı.)',starterCode:`# skorlar listesi testlerden hazır geliyor (negatif bozuk veriler içerebilir!)
# 1. satır: "En Yüksek: X"
# 2. satır: "Geçerli: Y"
`,starterCodeByLang:{python:`# skorlar listesi testlerden hazır geliyor (negatif bozuk veriler içerebilir!)
# 1. satır: "En Yüksek: X"
# 2. satır: "Geçerli: Y"
`,csharp:`// skorlar dizisi testlerden hazır geliyor (negatif bozuk veriler içerebilir!)
// 1. satır: "En Yüksek: X"
// 2. satır: "Geçerli: Y"
`,javascript:`// skorlar dizisi testlerden hazır geliyor (negatif bozuk veriler içerebilir!)
// 1. satır: "En Yüksek: X"
// 2. satır: "Geçerli: Y"
`,cpp:`// skorlar vektörü testlerden hazır geliyor (negatif bozuk veriler içerebilir!)
// 1. satır: "En Yüksek: X"
// 2. satır: "Geçerli: Y"
`},language:"python",tests:[{description:"[-5, 80, 95, -2, 70] -> En Yüksek: 95, Geçerli: 3",presetVars:{skorlar:[-5,80,95,-2,70]},expectedOutput:`En Yüksek: 95
Geçerli: 3`},{description:"Tümü geçersiz [-10, -3] -> En Yüksek: 0, Geçerli: 0",presetVars:{skorlar:[-10,-3]},expectedOutput:`En Yüksek: 0
Geçerli: 0`},{description:"[0, 45, 45] -> En Yüksek: 45, Geçerli: 3",presetVars:{skorlar:[0,45,45]},expectedOutput:`En Yüksek: 45
Geçerli: 3`}],hint:"gecerli = [s for s in skorlar if s >= 0] -> boşsa en_yuksek = 0, değilse max(gecerli)! Sonra f-string ile yazdır!",explanation:"🎉🎓 MEZUN OLDUN EFSANE! KODARENA Akademisi'nin tüm 7 bölümünü ve temel derslerini tamamladın — şimdi ekstra çok dilli final projesine göz atabilirsin!"}]},{id:"u7-l5",unitId:"unit-7",title:"Mini Kulüp Veri Yöneticisi (Çok Dilli Proje)",subtitle:"Python, C#, JS, C++, Java ve TypeScript mantığıyla puan filtresi & toplamı",icon:"🌐",xpReward:70,durationMin:6,conceptSummary:"Döngü + koşul filtresi + akümülatör (toplam) algoritmasını Python, C#, JS, C++, Java ve TypeScript arasında aynı mantıkla kurma.",cheatCode:`toplam = 0
for n in notlar:
    if n >= 60:
        toplam += n
print(toplam)`,lectureSlides:[{emoji:"🌍",title:"Aynı Algoritma, 6 Farklı Programlama Dili",story:"Bir yazılımcı gerçek hayatta tek bir dile bağımlı kalmaz: bir gün Python ile veri analiz eder, ertesi gün C# ile Windows Form yazar, sonra TypeScript ile web arayüzü kurar. Algoritma mantığı hepsinde aynıdır!",analogy:"Algoritma bir yemek tarifi gibidir; Python, C# veya Java ise tarifi yazdığın farklı dillerdir.",codeByLang:{python:`puanlar = [40, 85, 90, 30, 100]
basarili = [p for p in puanlar if p >= 50]
print("Gecen:", len(basarili), "Toplam:", sum(basarili))`,csharp:`int[] puanlar = { 40, 85, 90, 30, 100 };
int adet = 0; int toplam = 0;
foreach (int p in puanlar) { if (p >= 50) { adet++; toplam += p; } }
Console.WriteLine($"Gecen: {adet} Toplam: {toplam}");`,javascript:`const puanlar = [40, 85, 90, 30, 100];
const gecen = puanlar.filter(p => p >= 50);
console.log("Gecen:", gecen.length, "Toplam:", gecen.reduce((a, b) => a + b, 0));`,cpp:`vector<int> puanlar = {40, 85, 90, 30, 100};
int adet = 0; int toplam = 0;
for (int p : puanlar) { if (p >= 50) { adet++; toplam += p; } }
cout << "Gecen: " << adet << " Toplam: " << toplam << endl;`}},{emoji:"🎯",title:"Filtre + Sayaç + Toplam Akışı",story:"Veri işleyen neredeyse tüm kulüp uygulamaları şu 3 adımı takip eder: (1) Listeyi tek tek gez, (2) Şarta uyanları seç, (3) Seçilenleri say ve topla.",codeByLang:{python:`def filtre_toplam(liste, esik):
    t = 0
    for x in liste:
        if x >= esik:
            t += x
    return t

print(filtre_toplam([10, 60, 80], 50))`,csharp:`static int filtreToplam(int[] liste, int esik) {
    int t = 0;
    foreach (int x in liste) if (x >= esik) t += x;
    return t;
}
Console.WriteLine(filtreToplam(new int[] { 10, 60, 80 }, 50));`,javascript:`function filtreToplam(liste, esik) {
    return liste.filter(x => x >= esik).reduce((a, b) => a + b, 0);
}
console.log(filtreToplam([10, 60, 80], 50));`,cpp:`int filtreToplam(vector<int> liste, int esik) {
    int t = 0;
    for (int x : liste) if (x >= esik) t += x;
    return t;
}
vector<int> v = {10, 60, 80};
cout << filtreToplam(v, 50) << endl;`}}],tryItCode:{python:`puanlar = [45, 70, 95, 20, 80]
toplam = 0
for p in puanlar:
    if p >= 50:
        toplam += p
print("Toplam:", toplam)`,csharp:`int[] puanlar = { 45, 70, 95, 20, 80 };
int toplam = 0;
foreach (int p in puanlar) if (p >= 50) toplam += p;
Console.WriteLine("Toplam: " + toplam);`,javascript:`const puanlar = [45, 70, 95, 20, 80];
const toplam = puanlar.filter(p => p >= 50).reduce((a, b) => a + b, 0);
console.log("Toplam: " + toplam);`,cpp:`vector<int> puanlar = {45, 70, 95, 20, 80};
int toplam = 0;
for (int p : puanlar) if (p >= 50) toplam += p;
cout << "Toplam: " << toplam << endl;`},faq:[{q:"Java ve TypeScript ile C#/JS arasında ne fark var?",a:"TypeScript, JavaScript'e tip güvenliği ekler (`number`, `string`); Java ise C# gibi sınıf tabanlıdır (`System.out.println`). Temeli bildiğin için 6 dili de kolayca okuyup yazabilirsin!"}],exercises:[{id:"u7-l5-e1",type:"predict",storyNote:"Hızlı çok dilli mantık tahmini!",prompt:"Bu kod çalıştırıldığında ekrana ne yazar?",codeSnippet:`sayilar = [12, 55, 70, 8]
toplam = 0
for s in sayilar:
    if s >= 50:
        toplam += s
print(toplam)`,options:["125","145","70","20"],correctAnswer:"125",hint:"Sadece 50 ve üzeri sayılar (55 ve 70) toplanır.",explanation:"55 + 70 = 125 olduğundan ekrana 125 yazdırılır."},{id:"u7-l5-e2",type:"code",storyNote:"Kulüp puan filtresi görevi!",prompt:"Hazır gelen `notlar` listesindeki 60 ve üzeri tüm notların toplamını ekrana yazdır.",starterCode:`# notlar listesi testlerden hazır geliyor
toplam = 0
for n in notlar:
    pass
print(toplam)`,starterCodeByLang:{python:`toplam = 0
for n in notlar:
    if n >= 60:
        toplam += n
print(toplam)`,csharp:`int toplam = 0;
foreach (int n in notlar) { if (n >= 60) toplam += n; }
Console.WriteLine(toplam);`,javascript:`let toplam = 0;
for (let n of notlar) { if (n >= 60) toplam += n; }
console.log(toplam);`,cpp:`int toplam = 0;
for (int n : notlar) { if (n >= 60) toplam += n; }
cout << toplam << endl;`,java:`int toplam = 0;
for (int n : notlar) { if (n >= 60) toplam += n; }
System.out.println(toplam);`,typescript:`let toplam: number = 0;
for (const n of notlar) { if (n >= 60) toplam += n; }
console.log(toplam);`},language:"python",tests:[{description:"[40, 60, 85, 55] -> 145",presetVars:{notlar:[40,60,85,55]},expectedOutput:"145"},{description:"[10, 20, 30] -> 0",presetVars:{notlar:[10,20,30]},expectedOutput:"0"}],hint:"Döngü içinde if n >= 60 koşulunu yazıp toplam += n ekle!",explanation:"Harika! Tek bir algoritmayı istediğin dilde çalıştırabildin!"}]}]},{id:"unit-8",order:8,level:"ileri",title:"Bölüm 8: C# Konsol & Nesne Yönelimli Programlama (OOP)",subtitle:"Sıfırdan C# Konsol (ReadLine, Convert, Döngü) + Derin OOP (Sınıf, Kapsülleme, Kalıtım, Polimorfizm) ve WinForms!",themeColor:"from-indigo-600 to-slate-700",accentHex:"#4f46e5",badgeId:"unit_8",lessons:[{id:"u8-l0",unitId:"unit-8",title:'C# Konsol Temelleri (ReadLine, Convert, $"")',subtitle:"Kullanıcıdan veri alma, tür dönüşümü ve List<T> / foreach",icon:"💻",xpReward:90,durationMin:7,conceptSummary:'C# Konsol uygulamalarında `Console.WriteLine()` ekrana yazar, `Console.ReadLine()` ise klavyeden her zaman metin (`string`) okur! Sayıyla işlem yapmak için `Convert.ToInt32()` veya `Convert.ToDouble()` ile dönüştürür, `$"{degisken}"` (String Interpolation) ile şık çıktılar basarız. Çoklu veriler için `List<T>` ve `foreach` döngüsü harikadır!',cheatCode:`Console.Write("Adın: ");
string ad = Console.ReadLine();
int puan = Convert.ToInt32(Console.ReadLine());
List<int> notlar = new List<int> { puan, 90, 100 };
foreach (int n in notlar) {
    Console.WriteLine($"{ad} -> {n}");
}`,cheatCodeByLang:{python:`ad = input()
puan = int(input())
notlar = [puan, 90, 100]
for n in notlar:
    print(f"{ad} -> {n}")`,csharp:`string ad = Console.ReadLine();
int puan = Convert.ToInt32(Console.ReadLine());
List<int> notlar = new List<int> { puan, 90, 100 };
foreach (int n in notlar) {
    Console.WriteLine($"{ad} -> {n}");
}`,javascript:`const ad = input();
const puan = Number(input());
const notlar = [puan, 90, 100];
for (const n of notlar) {
    console.log(\`\${ad} -> \${n}\`);
}`,cpp:`string ad; int puan;
cin >> ad >> puan;
vector<int> notlar = { puan, 90, 100 };
for (int n : notlar) {
    cout << ad << " -> " << n << endl;
}`,java:`String ad = input();
int puan = Integer.parseInt(input());
int[] notlar = { puan, 90, 100 };
for (int n : notlar) {
    System.out.println(ad + " -> " + n);
}`,typescript:`const ad: string = input();
const puan: number = Number(input());
const notlar: number[] = [puan, 90, 100];
for (const n of notlar) {
    console.log(\`\${ad} -> \${n}\`);
}`},lectureSlides:[{title:"Console.ReadLine() Neden Her Zaman String Verir?",emoji:"⌨️",story:'Klavyeden "15" yazdığında bilgisayar bunu harf gibi ("15") okur. Eğer dönüştürmeden "15" + 5 yaparsan sonuç 20 değil "155" olur! C# bu hatayı önlemek için tip güvenlidir; `Convert.ToInt32()` veya `int.TryParse()` ile metni güvenle sayıya çeviririz.',analogy:"Posta kutusundan çıkan her mektup kağıt zarftır; içinde fatura tutarı yazsa bile hesap makinesine girmeden önce sayı olarak okuman gerekir!",hocaQuote:"Gerçek kulüp projelerinde kullanıcı sayı yerine harf yazarsa program çökmesin diye `int.TryParse(girdi, out int sayi)` da çok sık kullanılır!",codeByLang:{python:`yas = int(input())
print(f"5 yıl sonra: {yas + 5}")`,csharp:`int yas = Convert.ToInt32(Console.ReadLine());
Console.WriteLine($"5 yıl sonra: {yas + 5}");`,javascript:"const yas = Number(input());\nconsole.log(`5 yıl sonra: ${yas + 5}`);",cpp:`int yas;
cin >> yas;
cout << "5 yil sonra: " << (yas + 5) << endl;`},memoryTrace:[{stepLabel:"1. Konsoldan Metin Okundu",codeLine:"string ham = Console.ReadLine();",vars:{ham:'"16"'},output:"",note:"ReadLine daima tırnak içinde metin (string) döndürür."},{stepLabel:"2. Tam Sayıya Dönüştürüldü",codeLine:"int yas = Convert.ToInt32(ham);",vars:{ham:'"16"',yas:"16"},output:"",note:"Artık matematiksel toplama yapılabilir."},{stepLabel:'3. String Interpolation ($"")',codeLine:'Console.WriteLine($"5 yıl sonra: {yas + 5}");',vars:{yas:"16"},output:"5 yıl sonra: 21",note:'$"" içindeki {yas + 5} otomatik hesaplanıp metne gömülür.'}]},{title:"List<T> ve foreach ile Temiz Konsol Döngüleri",emoji:"📋",story:"Sabit boyutlu diziler (`int[]`) bazen yetmez; kulüp listesine sürekli yeni üye eklemek isteriz. C#'ta `List<string>` sınırsız büyür ve `foreach` döngüsü indeks hatası yapmadan tüm elemanları gezer!",analogy:"Normal dizi 5 kişilik sabit koltuk gibidir; `List<T>` ise yeni arkadaş geldikçe sandalye eklenen esnek bir masa!",hocaQuote:"`list.Add(...)` ile ekle, `list.Count` ile sayıyı öğren, `foreach` ile tek tek gez. Hem Konsol hem WinForms'ta hep bunu kullanacağız!",codeByLang:{python:`uyeler = ["Ada", "Kerem"]
uyeler.append("Deniz")
for u in uyeler:
    print("Üye:", u)`,csharp:`List<string> uyeler = new List<string> { "Ada", "Kerem" };
uyeler.Add("Deniz");
foreach (string u in uyeler) {
    Console.WriteLine($"Üye: {u}");
}`,javascript:`const uyeler = ["Ada", "Kerem"];
uyeler.push("Deniz");
for (const u of uyeler) {
    console.log("Üye:", u);
}`,cpp:`vector<string> uyeler = {"Ada", "Kerem"};
uyeler.push_back("Deniz");
for (string u : uyeler) {
    cout << "Uye: " << u << endl;
}`}}],tryItCode:{python:`adet = int(input())
notlar = [80, 95, 100]
toplam = 0
for n in notlar:
    toplam += n
print(f"Kayıt: {adet} | Toplam Puan: {toplam}")`,csharp:`int adet = Convert.ToInt32(Console.ReadLine());
List<int> notlar = new List<int> { 80, 95, 100 };
int toplam = 0;
foreach (int n in notlar) {
    toplam += n;
}
Console.WriteLine($"Kayıt: {adet} | Toplam Puan: {toplam}");`,javascript:`const adet = Number(input());
const notlar = [80, 95, 100];
let toplam = 0;
for (const n of notlar) {
    toplam += n;
}
console.log(\`Kayıt: \${adet} | Toplam Puan: \${toplam}\`);`,cpp:`int adet;
cin >> adet;
vector<int> notlar = { 80, 95, 100 };
int toplam = 0;
for (int n : notlar) {
    toplam += n;
}
cout << "Kayit: " << adet << " | Toplam Puan: " << toplam << endl;`},faq:[{q:"Console.Write() ile Console.WriteLine() arasındaki fark nedir?",a:"`Console.Write()` yazdıktan sonra aynı satırda bekler (soru sorarken süperdir: `Adın: `). `Console.WriteLine()` ise yazıp alt satıra geçer!"},{q:"Convert.ToInt32() yerine ne zaman int.TryParse() kullanılır?",a:'Kullanıcı sayı yerine yanlışlıkla `"abc"` yazabilirse `Convert.ToInt32` hata fırlatır; `if (int.TryParse(metin, out int sayi))` ise program çökmeden `false` döndürerek güvenli kontrol sağlar!'}],exercises:[{id:"u8-l0-e1",type:"predict",prompt:'C# Konsol mantığına göre `girdi = "12"` geldiğinde çıktı ne olur?',codeSnippet:`girdi = "12"
sayi = int(girdi)
print(f"Sonuç: {sayi + 8}")`,options:["Sonuç: 20","Sonuç: 128","Sonuç: 12","Hata verir"],correctAnswer:"Sonuç: 20",hint:'"12" metni önce tam sayı 12 değerine çevrildi, ardından 8 ile toplandı.',explanation:"Tür dönüşümü (`Convert.ToInt32` / `int()`) yapıldığı için 12 + 8 = 20 olur!"},{id:"u8-l0-e2",type:"code",storyNote:"Konsoldan iki sayı okuyup toplamını yazdır!",prompt:"Kullanıcıdan `Console.ReadLine()` (Python'da `input()`) ile 2 tam sayı oku ve toplamlarını ekrana yazdır.",starterCode:`# İki sayıyı oku, tam sayıya çevir ve toplamını yazdır
a = int(input())
b = int(input())
`,starterCodeByLang:{python:`# İki sayıyı oku, tam sayıya çevir ve toplamını yazdır
a = int(input())
b = int(input())
`,csharp:`// İki sayıyı oku, tam sayıya çevir ve toplamını yazdır
int a = Convert.ToInt32(Console.ReadLine());
int b = Convert.ToInt32(Console.ReadLine());
`,javascript:`// İki sayıyı oku, sayıya çevir ve toplamını yazdır
const a = Number(input());
const b = Number(input());
`,cpp:`// İki sayıyı oku ve toplamını yazdır
int a, b;
cin >> a >> b;
`},language:"csharp",tests:[{description:"15 + 27 -> 42",inputs:["15","27"],expectedOutput:"42"},{description:"100 + 250 -> 350",inputs:["100","250"],expectedOutput:"350"}],hint:"C#: Console.WriteLine(a + b); | Python: print(a + b)",explanation:"Harika! Konsol uygulamalarında girdi alıp işleme mantığını kaptın."}]},{id:"u8-l1",unitId:"unit-8",title:"C# Sınıf, Nesne ve Yapıcı Metot",subtitle:"Sade dille class, field ve constructor mantığı",icon:"🟣",xpReward:95,durationMin:7,conceptSummary:'C# dilinde her gerçek varlığı bir class (sınıf) ile modelleriz. İçine özellikler (public string Ad) ve sınıf adı ile aynı ada sahip bir Yapıcı Metot (Constructor) yazarız. "new" kelimesiyle o kalıptan sınırsız nesne üretiriz!',cheatCode:`class Ogrenci {
    public string Ad;
    public int Puan;
    public Ogrenci(string ad, int puan) {
        this.Ad = ad;
        this.Puan = puan;
    }
}
Ogrenci o = new Ogrenci("Ada", 95);
Console.WriteLine($"{o.Ad}: {o.Puan}");`,cheatCodeByLang:{python:`class Ogrenci:
    def __init__(self, ad, puan):
        self.ad = ad
        self.puan = puan

o = Ogrenci("Ada", 95)
print(f"{o.ad}: {o.puan}")`,csharp:`class Ogrenci {
    public string Ad;
    public int Puan;
    public Ogrenci(string ad, int puan) {
        this.Ad = ad;
        this.Puan = puan;
    }
}
Ogrenci o = new Ogrenci("Ada", 95);
Console.WriteLine($"{o.Ad}: {o.Puan}");`,javascript:'class Ogrenci {\n    constructor(ad, puan) { this.ad = ad; this.puan = puan; }\n}\nconst o = new Ogrenci("Ada", 95);\nconsole.log(`${o.ad}: ${o.puan}`);',cpp:`class Ogrenci {
public:
    string ad; int puan;
    Ogrenci(string a, int p) : ad(a), puan(p) {}
};
Ogrenci o("Ada", 95);
cout << o.ad << ": " << o.puan << endl;`,java:`class Ogrenci {
    String ad; int puan;
    Ogrenci(String ad, int puan) { this.ad = ad; this.puan = puan; }
}
Ogrenci o = new Ogrenci("Ada", 95);
System.out.println(o.ad + ": " + o.puan);`,typescript:`class Ogrenci {
    ad: string; puan: number;
    constructor(ad: string, puan: number) { this.ad = ad; this.puan = puan; }
}
let o = new Ogrenci("Ada", 95);
console.log(\`\${o.ad}: \${o.puan}\`);`},lectureSlides:[{title:"C# Neden Kulüplerde Bu Kadar Seviliyor?",emoji:"🏫",story:'Okul kulübünde E-Okul, Kantin Kasası veya Unity oyunu yapmak istediğinde C# sahneye çıkar! Karmaşık terimleri unut: class = kalıp, new = fabrikadan yeni ürün çıkarma, this = "bu nesnenin kendisi" demektir.',analogy:'E-Okul sistemindeki öğrenci kartı şablonu bir "class"tır. 9-A sınıfındaki 30 öğrencinin her biri o şablondan üretilmiş ayrı birer "nesne"dir!',hocaQuote:"C# Formlar sekmesine geçmeden önce bu kalıbı kaparsan, E-Okul ve Kütüphane uygulamalarını 5 dakikada kurarsın! 🟣✨",codeByLang:{python:`class Urun:
    def __init__(self, ad, fiyat):
        self.ad = ad
        self.fiyat = fiyat

u = Urun("Tost", 45)
print(u.ad, u.fiyat)`,csharp:`class Urun {
    public string Ad;
    public int Fiyat;
    public Urun(string ad, int fiyat) {
        this.Ad = ad;
        this.Fiyat = fiyat;
    }
}
Urun u = new Urun("Tost", 45);
Console.WriteLine($"{u.Ad} -> {u.Fiyat} TL");`,javascript:`class Urun {
    constructor(ad, fiyat) { this.ad = ad; this.fiyat = fiyat; }
}
const u = new Urun("Tost", 45);
console.log(u.ad, u.fiyat);`,cpp:`class Urun {
public:
    string ad; int fiyat;
    Urun(string a, int f) : ad(a), fiyat(f) {}
};
Urun u("Tost", 45);
cout << u.ad << " -> " << u.fiyat << " TL" << endl;`},memoryTrace:[{stepLabel:"1. Kalıp Hazır",codeLine:"class Urun { Ad, Fiyat }",vars:{Sinif:"Urun"},output:"",note:"Henüz ürün yok, sadece şablon tanımlandı."},{stepLabel:"2. new ile Nesne Üretildi",codeLine:'Urun u = new Urun("Tost", 45);',vars:{"u.Ad":'"Tost"',"u.Fiyat":"45"},output:"",note:"Yapıcı metot (constructor) çalıştı ve u nesnesinin içini doldurdu."},{stepLabel:"3. Ekrana Yazıldı",codeLine:'Console.WriteLine($"{u.Ad} -> {u.Fiyat} TL");',vars:{"u.Ad":'"Tost"',"u.Fiyat":"45"},output:"Tost -> 45 TL",note:"Artık nokta (.) ile nesnenin bilgilerine erişebiliriz."}]}],tryItCode:{python:`class Ogrenci:
    def __init__(self, ad, n1, n2):
        self.ad = ad
        self.n1 = n1
        self.n2 = n2
    def ortalama(self):
        return (self.n1 + self.n2) / 2

o = Ogrenci("Zeynep", 85, 95)
print(f"{o.ad} Ortalaması: {o.ortalama()}")`,csharp:`class Ogrenci {
    public string Ad;
    public int N1;
    public int N2;
    public Ogrenci(string ad, int n1, int n2) {
        this.Ad = ad;
        this.N1 = n1;
        this.N2 = n2;
    }
    public double Ortalama() {
        return (this.N1 + this.N2) / 2.0;
    }
}
Ogrenci o = new Ogrenci("Zeynep", 85, 95);
Console.WriteLine($"{o.Ad} Ortalaması: {o.Ortalama()}");`,javascript:`class Ogrenci {
    constructor(ad, n1, n2) { this.ad = ad; this.n1 = n1; this.n2 = n2; }
    ortalama() { return (this.n1 + this.n2) / 2; }
}
const o = new Ogrenci("Zeynep", 85, 95);
console.log(\`\${o.ad} Ortalaması: \${o.ortalama()}\`);`,cpp:`class Ogrenci {
public:
    string ad;
    int n1;
    int n2;
    Ogrenci(string a, int x, int y) {
        this.ad = a;
        this.n1 = x;
        this.n2 = y;
    }
    double ortalama() { return (this.n1 + this.n2) / 2.0; }
};
Ogrenci o("Zeynep", 85, 95);
cout << o.ad << " Ortalamasi: " << o.ortalama() << endl;`},faq:[{q:"Constructor (Yapıcı Metot) tam olarak ne zaman çalışır?",a:"Tam `new Ogrenci(...)` yazdığın anda otomatik olarak 1 kez çalışır ve nesneye başlangıç değerlerini (Ad, Not vb.) verir!"},{q:"public ile private arasındaki fark nedir?",a:"`public` herkese açıktır (dışarıdan okunabilir), `private` ise sadece o sınıfın içinden erişilir — önemli verileri (örneğin banka bakiyesini) yanlış değişiklikten korur!"}],exercises:[{id:"u8-l1-e1",type:"predict",prompt:"Bu OOP kodu çalıştırıldığında ekrana ne yazar?",codeSnippet:`class Arac:
    def __init__(self, ad, hiz):
        self.ad = ad
        self.hiz = hiz

a = Arac("Rover", 40)
print(a.ad, a.hiz * 2)`,options:["Rover 80","Rover 40","Arac 80","Hata verir"],correctAnswer:"Rover 80",hint:'a.ad = "Rover", a.hiz = 40. 40 * 2 = 80!',explanation:"Yapıcı metot değerleri nesneye yerleştirdi, sonra a.hiz * 2 ile 80 hesaplandı!"},{id:"u8-l1-e2",type:"code",storyNote:"Kantin ürün fiyatını hesaplayan fonksiyon/sınıf pratiği!",prompt:"Hazır gelen `fiyat` ve `adet` değerlerini çarpıp toplam tutarı ekrana yazdır (C#'ta `Console.WriteLine(fiyat * adet);`).",starterCode:`# fiyat ve adet hazır geliyor, çarpıp yazdır!
`,starterCodeByLang:{python:`# fiyat ve adet hazır geliyor, çarpıp yazdır!
`,csharp:`// fiyat ve adet hazır geliyor, çarpıp yazdır!
`,javascript:`// fiyat ve adet hazır geliyor, çarpıp yazdır!
`,cpp:`// fiyat ve adet hazır geliyor, çarpıp yazdır!
`},language:"csharp",tests:[{description:"fiyat=25, adet=3 -> 75",presetVars:{fiyat:25,adet:3},expectedOutput:"75"},{description:"fiyat=12, adet=4 -> 48",presetVars:{fiyat:12,adet:4},expectedOutput:"48"}],hint:"C#: Console.WriteLine(fiyat * adet); | Python: print(fiyat * adet)",explanation:"Süper! Artık fiyat × adet mantığını her kasa projesinde kullanabilirsin."}]},{id:"u8-l1b",unitId:"unit-8",title:"C# Kapsülleme (Encapsulation) & Güvenli Veri",subtitle:"private alanlar, kontrollü metotlar ve veri koruma",icon:"🛡️",xpReward:100,durationMin:7,conceptSummary:"Gerçek projelerde bir nesnenin kritik verilerini (`_bakiye`, `_yas`, `_sifre`) herkese `public` açmak tehlikelidir — biri yanlışlıkla `-5000` yazabilir! Kapsülleme (Encapsulation) ile alanı `private` yapar, sadece kontrol kurallarından geçen `public` metotlar (`ParaCek`, `BakiyeGetir` veya `get; private set;`) üzerinden değiştiririz.",cheatCode:`class BankaHesabi {
    private int _bakiye = 0;
    public void Yatir(int tutar) {
        if (tutar > 0) this._bakiye += tutar;
    }
    public int BakiyeGetir() { return this._bakiye; }
}`,cheatCodeByLang:{python:`class BankaHesabi:
    def __init__(self, bakiye):
        self.__bakiye = bakiye
    def yatir(self, tutar):
        if tutar > 0:
            self.__bakiye += tutar
    def bakiye_getir(self):
        return self.__bakiye`,csharp:`class BankaHesabi {
    private int _bakiye = 0;
    public BankaHesabi(int baslangic) {
        this._bakiye = baslangic > 0 ? baslangic : 0;
    }
    public void Yatir(int tutar) {
        if (tutar > 0) this._bakiye += tutar;
    }
    public int BakiyeGetir() { return this._bakiye; }
}`,javascript:`class BankaHesabi {
    #bakiye = 0;
    constructor(baslangic) { this.#bakiye = baslangic > 0 ? baslangic : 0; }
    yatir(tutar) { if (tutar > 0) this.#bakiye += tutar; }
    bakiyeGetir() { return this.#bakiye; }
}`,cpp:`class BankaHesabi {
private:
    int _bakiye;
public:
    BankaHesabi(int b) { _bakiye = b > 0 ? b : 0; }
    void yatir(int tutar) { if (tutar > 0) _bakiye += tutar; }
    int bakiyeGetir() { return _bakiye; }
};`,java:`class BankaHesabi {
    private int bakiye;
    BankaHesabi(int b) { this.bakiye = b > 0 ? b : 0; }
    public void yatir(int tutar) { if (tutar > 0) this.bakiye += tutar; }
    public int bakiyeGetir() { return this.bakiye; }
}`,typescript:`class BankaHesabi {
    private bakiye: number;
    constructor(b: number) { this.bakiye = b > 0 ? b : 0; }
    yatir(tutar: number) { if (tutar > 0) this.bakiye += tutar; }
    bakiyeGetir(): number { return this.bakiye; }
}`},lectureSlides:[{title:"Veriyi Neden Kasaya Kilitleriz? (Encapsulation)",emoji:"🔐",story:"Düşün ki bir E-Okul veya Kantin Kartı sınıfı yazdın ve `public int Bakiye;` dedin. Başka bir geliştirici kazara `kart.Bakiye = -999;` yazarsa sistem bozulur! Alanı `private` gizleyip sadece `Yukle(tutar)` ve `Harca(tutar)` metotlarına izin verirsen kimse eksi bakiye yazamaz.",analogy:'ATM makinesine elini sokup kasadan para alamazsın (`private`); sadece ekrandaki "Para Çek" tuşuna (`public metot`) basarsın ve makine önce bakiyeni kontrol eder!',hocaQuote:"OOP'nin 4 temel direğinden ilki **Kapsülleme (Encapsulation)** budur: veriyi koru, kontrolü metodun eline ver!",codeByLang:{python:`class Kart:
    def __init__(self, bakiye):
        self.bakiye = bakiye
    def harca(self, tutar):
        if tutar > 0 and tutar <= self.bakiye:
            self.bakiye -= tutar
            return True
        return False

k = Kart(100)
print(k.harca(40), k.bakiye)`,csharp:`class Kart {
    private int _bakiye;
    public Kart(int bakiye) { this._bakiye = bakiye; }
    public bool Harca(int tutar) {
        if (tutar > 0 && tutar <= this._bakiye) {
            this._bakiye -= tutar;
            return true;
        }
        return false;
    }
    public int BakiyeGetir() { return this._bakiye; }
}
Kart k = new Kart(100);
Console.WriteLine($"{k.Harca(40)} -> Kalan: {k.BakiyeGetir()}");`,javascript:`class Kart {
    constructor(bakiye) { this._bakiye = bakiye; }
    harca(tutar) {
        if (tutar > 0 && tutar <= this._bakiye) {
            this._bakiye -= tutar;
            return true;
        }
        return false;
    }
}
const k = new Kart(100);
console.log(k.harca(40), k._bakiye);`,cpp:`class Kart {
private:
    int _bakiye;
public:
    Kart(int b) { this->_bakiye = b; }
    bool harca(int tutar) {
        if (tutar > 0 && tutar <= this->_bakiye) { this->_bakiye -= tutar; return true; }
        return false;
    }
    int bakiyeGetir() { return this->_bakiye; }
};
Kart k(100);
cout << k.harca(40) << " -> " << k.bakiyeGetir() << endl;`}}],tryItCode:{python:`class BankaHesabi:
    def __init__(self, sahip, bakiye):
        self.sahip = sahip
        self._bakiye = bakiye
    def para_cek(self, tutar):
        if tutar > 0 and tutar <= self._bakiye:
            self._bakiye -= tutar
            print(f"{tutar} TL çekildi.")
        else:
            print("Yetersiz bakiye!")
    def bakiye_goster(self):
        return self._bakiye

h = BankaHesabi("Kerem", 200)
h.para_cek(80)
h.para_cek(500)
print(f"{h.sahip} Bakiye: {h.bakiye_goster()} TL")`,csharp:`class BankaHesabi {
    public string Sahip;
    private int _bakiye;
    public BankaHesabi(string sahip, int bakiye) {
        this.Sahip = sahip;
        this._bakiye = bakiye;
    }
    public void ParaCek(int tutar) {
        if (tutar > 0 && tutar <= this._bakiye) {
            this._bakiye -= tutar;
            Console.WriteLine($"{tutar} TL çekildi.");
        } else {
            Console.WriteLine("Yetersiz bakiye!");
        }
    }
    public int BakiyeGoster() { return this._bakiye; }
}
BankaHesabi h = new BankaHesabi("Kerem", 200);
h.ParaCek(80);
h.ParaCek(500);
Console.WriteLine($"{h.Sahip} Bakiye: {h.BakiyeGoster()} TL");`,javascript:`class BankaHesabi {
    constructor(sahip, bakiye) { this.sahip = sahip; this._bakiye = bakiye; }
    paraCek(tutar) {
        if (tutar > 0 && tutar <= this._bakiye) {
            this._bakiye -= tutar;
            console.log(\`\${tutar} TL çekildi.\`);
        } else {
            console.log("Yetersiz bakiye!");
        }
    }
    bakiyeGoster() { return this._bakiye; }
}
const h = new BankaHesabi("Kerem", 200);
h.paraCek(80);
h.paraCek(500);
console.log(\`\${h.sahip} Bakiye: \${h.bakiyeGoster()} TL\`);`,cpp:`class BankaHesabi {
public:
    string sahip;
    int _bakiye;
    BankaHesabi(string s, int b) { this->sahip = s; this->_bakiye = b; }
    void paraCek(int tutar) {
        if (tutar > 0 && tutar <= this->_bakiye) {
            this->_bakiye -= tutar;
            cout << tutar << " TL cekildi." << endl;
        } else {
            cout << "Yetersiz bakiye!" << endl;
        }
    }
    int bakiyeGoster() { return this->_bakiye; }
};
BankaHesabi h("Kerem", 200);
h.paraCek(80);
h.paraCek(500);
cout << h.sahip << " Bakiye: " << h.bakiyeGoster() << " TL" << endl;`},faq:[{q:"C# Property (`public int Puan { get; private set; }`) ne sağlar?",a:"Dışarıdan herkesin `ogrenci.Puan` değerini okumasına (`get`) izin verir, ama değiştirme (`private set`) yetkisini sadece sınıfın kendi metotlarına bırakır — kapsüllemenin en pratik C# yoludur!"},{q:"Alan (field) ile Property (özellik) farkı nedir?",a:"Alan (`private int _yas;`) ham veriyi tutar; Property (`public int Yas { get; set; }`) ise o veriye kontrollü giriş-çıkış kapısı açar."}],exercises:[{id:"u8-l1b-e1",type:"predict",prompt:"Kapsülleme kontrollü bu sınıfta ekrana son bakiye ne yazılır?",codeSnippet:`class Kasa:
    def __init__(self, b):
        self.b = b
    def cek(self, t):
        if t <= self.b:
            self.b -= t

k = Kasa(100)
k.cek(150)
k.cek(40)
print(k.b)`,options:["60","100","-50","0"],correctAnswer:"60",hint:"İlk `k.cek(150)` koşul (`150 <= 100`) yanlış olduğu için engellendi! Sonra 40 çekildi.",explanation:"Kapsülleme kontrolü 150 çekilmesini engelledi, ardından 100 - 40 = 60 kaldı!"},{id:"u8-l1b-e2",type:"code",storyNote:"Kantin Kartı Doğrulaması!",prompt:"Hazır gelen `bakiye` ve `tutar` için: eğer `tutar > 0` ve `tutar <= bakiye` ise kalan bakiyeyi (`bakiye - tutar`) yazdır; değilse `YETERSIZ` yazdır.",starterCode:`# bakiye ve tutar hazır geliyor!
`,starterCodeByLang:{python:`# bakiye ve tutar hazır geliyor!
`,csharp:`// bakiye ve tutar hazır geliyor!
`,javascript:`// bakiye ve tutar hazır geliyor!
`,cpp:`// bakiye ve tutar hazır geliyor!
`},language:"csharp",tests:[{description:"bakiye=100, tutar=35 -> 65",presetVars:{bakiye:100,tutar:35},expectedOutput:"65"},{description:"bakiye=50, tutar=80 -> YETERSIZ",presetVars:{bakiye:50,tutar:80},expectedOutput:"YETERSIZ"},{description:"bakiye=50, tutar=-10 -> YETERSIZ",presetVars:{bakiye:50,tutar:-10},expectedOutput:"YETERSIZ"}],hint:'if (tutar > 0 && tutar <= bakiye) { Console.WriteLine(bakiye - tutar); } else { Console.WriteLine("YETERSIZ"); }',explanation:"Harika! Hem negatif tutarları hem yetersiz bakiyeyi kapsülleme mantığıyla engelledin."}]},{id:"u8-l2",unitId:"unit-8",title:"C# Kalıtım (Inheritance) & Polimorfizm (override)",subtitle:"Miras alma, virtual/override ile çok biçimlilik ve ortak arayüz mantığı",icon:"🧬",xpReward:100,durationMin:7,conceptSummary:'Kalıtım sayesinde ortak özellikleri ana sınıfta tutarız (ör. Yayin). Alt sınıf (Kitap : Yayin) tüm özellikleri miras alır ve "override" ile davranışı kendine göre özelleştirir!',cheatCode:`class Yayin {
    public string Baslik;
    public Yayin(string b) { this.Baslik = b; }
    public virtual string Bilgi() { return this.Baslik; }
}
class Kitap : Yayin {
    public string Yazar;
    public Kitap(string b, string y) : base(b) { this.Yazar = y; }
    public override string Bilgi() { return $"{this.Baslik} - {this.Yazar}"; }
}`,cheatCodeByLang:{python:`class Yayin:
    def __init__(self, b): self.baslik = b
    def bilgi(self): return self.baslik

class Kitap(Yayin):
    def __init__(self, b, y):
        super().__init__(b)
        self.yazar = y
    def bilgi(self): return f"{self.baslik} - {self.yazar}"`,csharp:`class Yayin {
    public string Baslik;
    public Yayin(string b) { this.Baslik = b; }
    public virtual string Bilgi() { return this.Baslik; }
}
class Kitap : Yayin {
    public string Yazar;
    public Kitap(string b, string y) : base(b) { this.Yazar = y; }
    public override string Bilgi() { return $"{this.Baslik} - {this.Yazar}"; }
}`,javascript:`class Yayin {
    constructor(b) { this.baslik = b; }
    bilgi() { return this.baslik; }
}
class Kitap extends Yayin {
    constructor(b, y) { super(b); this.yazar = y; }
    bilgi() { return \`\${this.baslik} - \${this.yazar}\`; }
}`,cpp:`class Yayin {
public:
    string baslik;
    Yayin(string b) : baslik(b) {}
    virtual string bilgi() { return this.baslik; }
};`},lectureSlides:[{title:"Aynı Kodu Tekrar Yazma: Miras Al!",emoji:"🌳",story:'Okul kütüphanesinde Kitap, Dergi ve Ansiklopedi var. Hepsinin "Başlık" ve "Yıl" bilgisi aynı! Bunları tek tek 3 sınıfa yazmak yerine "Yayin" adlı ana sınıf yapıp diğerlerini ondan türetiriz.',analogy:"Anne/babadan göz rengini miras alıp üstüne kendi yeni yeteneğini (örneğin piyano çalmayı) eklemek gibi!",hocaQuote:"C#'ta kalıtım işareti iki nokta (:) sembolüdür: `class Kitap : Yayin`. Java ve JS'te ise `extends` yazılır!",codeByLang:{python:`class Yayin:
    def __init__(self, ad):
        self.ad = ad

class Kitap(Yayin):
    def __init__(self, ad, sayfa):
        super().__init__(ad)
        self.sayfa = sayfa

k = Kitap("Nutuk", 543)
print(k.ad, k.sayfa)`,csharp:`class Yayin {
    public string Ad;
    public Yayin(string ad) { this.Ad = ad; }
}
class Kitap : Yayin {
    public int Sayfa;
    public Kitap(string ad, int sayfa) : base(ad) {
        this.Sayfa = sayfa;
    }
}
Kitap k = new Kitap("Nutuk", 543);
Console.WriteLine($"{k.Ad} ({k.Sayfa} sf)");`,javascript:`class Yayin {
    constructor(ad) { this.ad = ad; }
}
class Kitap extends Yayin {
    constructor(ad, sayfa) { super(ad); this.sayfa = sayfa; }
}
const k = new Kitap("Nutuk", 543);
console.log(k.ad, k.sayfa);`,cpp:`class Yayin {
public:
    string ad;
    Yayin(string a) : ad(a) {}
};
class Kitap : public Yayin {
public:
    int sayfa;
    Kitap(string a, int s) : Yayin(a) { this.sayfa = s; }
};
Kitap k("Nutuk", 543);
cout << k.ad << " (" << k.sayfa << " sf)" << endl;`}}],tryItCode:{python:`class Yayin:
    def __init__(self, ad):
        self.ad = ad
    def etiket(self):
        return "[Yayın] " + self.ad

class Kitap(Yayin):
    def __init__(self, ad, yazar):
        super().__init__(ad)
        self.yazar = yazar
    def etiket(self):
        return f"[Kitap] {self.ad} - {self.yazar}"

k = Kitap("Küçük Prens", "Antoine")
print(k.etiket())`,csharp:`class Yayin {
    public string Ad;
    public Yayin(string ad) { this.Ad = ad; }
    public virtual string Etiket() { return "[Yayın] " + this.Ad; }
}
class Kitap : Yayin {
    public string Yazar;
    public Kitap(string ad, string yazar) : base(ad) { this.Yazar = yazar; }
    public override string Etiket() { return $"[Kitap] {this.Ad} - {this.Yazar}"; }
}
Kitap k = new Kitap("Küçük Prens", "Antoine");
Console.WriteLine(k.Etiket());`,javascript:`class Yayin {
    constructor(ad) { this.ad = ad; }
    etiket() { return "[Yayın] " + this.ad; }
}
class Kitap extends Yayin {
    constructor(ad, yazar) { super(ad); this.yazar = yazar; }
    etiket() { return \`[Kitap] \${this.ad} - \${this.yazar}\`; }
}
const k = new Kitap("Küçük Prens", "Antoine");
console.log(k.etiket());`,cpp:`class Yayin {
public:
    string ad;
    Yayin(string a) : ad(a) {}
    virtual string etiket() { return "[Yayin] " + this.ad; }
};
class Kitap : public Yayin {
public:
    string yazar;
    Kitap(string a, string y) : Yayin(a) { this.yazar = y; }
    string etiket() override { return "[Kitap] " + this.ad + " - " + this.yazar; }
};
Kitap k("Kucuk Prens", "Antoine");
cout << k.etiket() << endl;`},faq:[{q:": base(...) ve super(...) ne işe yarar?",a:"Alt sınıfın yapıcı metodundan ana sınıfın yapıcı metodunu çağırır; böylece ana sınıftaki Ad, Başlık gibi kurulumlar tekrar yazılmadan tamamlanır!"},{q:"virtual ve override neden kullanılır?",a:'Ana sınıfta "bu metodu alt sınıflar isterse değiştirebilir" demek için `virtual`, alt sınıfta "ben bunu güncelliyorum" demek için `override` yazarız.'},{q:"Polimorfizm (Çok Biçimlilik) ve `interface` neden kullanılır?",a:'Farklı sınıfların (ör. `Kitap`, `Dergi`) aynı metodu (`Etiket()`) kendi tarzında çalıştırmasına **Polimorfizm** denir! Bir `interface` (ör. `IYazdirilabilir`) ise sınıflara "şu metodu mutlaka yazmalısın" diye sözleşme imzalatır.'}],exercises:[{id:"u8-l2-e1",type:"predict",prompt:"Kalıtım sonucu `e.etiket()` ne döndürür?",codeSnippet:`class Yayin:
    def __init__(self, ad):
        self.ad = ad

class Dergi(Yayin):
    def __init__(self, ad, sayi):
        super().__init__(ad)
        self.sayi = sayi
    def etiket(self):
        return f"{self.ad} #{self.sayi}"

e = Dergi("Bilim", 12)
print(e.etiket())`,options:["Bilim #12","Bilim","#12","Hata verir"],correctAnswer:"Bilim #12",hint:'super().__init__(ad) ile self.ad = "Bilim" oldu; sonra self.sayi = 12 eklendi.',explanation:"Dergi sınıfı Yayin'dan ad özelliğini miras aldı ve kendi sayi özelliğiyle birleştirdi!"}]},{id:"u8-l3",unitId:"unit-8",title:"Buton & TextBox: Hesap Makinesi & E-Okul",subtitle:"WinForms olayları (.Text, Convert.ToInt32, MessageBox)",icon:"🖥️",xpReward:110,durationMin:8,conceptSummary:"Windows Formlarda kullanıcıdan bilgiyi `txtKutu.Text` ile alır, sayı gerekiyorsa `Convert.ToDouble()` veya `Convert.ToInt32()` ile çevirir, sonucu `lblSonuc.Text = ...` ya da `MessageBox.Show(...)` ile gösteririz!",cheatCode:`// Hesap Makinesi Buton Tıklama Olayı:
double s1 = Convert.ToDouble(txtSayi1.Text);
double s2 = Convert.ToDouble(txtSayi2.Text);
lblSonuc.Text = "Toplam: " + (s1 + s2);
MessageBox.Show("Hesaplandı!", "Bilgi");`,cheatCodeByLang:{python:`# TextBox'tan gelen metin gibi düşün:
txt1, txt2 = "15", "25"
sonuc = int(txt1) + int(txt2)
print("Toplam:", sonuc)`,csharp:`double s1 = Convert.ToDouble("15");
double s2 = Convert.ToDouble("25");
Console.WriteLine("Toplam: " + (s1 + s2));`,javascript:`const s1 = Number("15");
const s2 = Number("25");
console.log("Toplam: " + (s1 + s2));`,cpp:`int s1 = stoi("15"), s2 = stoi("25");
cout << "Toplam: " << (s1 + s2) << endl;`},lectureSlides:[{title:`WinForms'ta Her Şey "Olay" (Event) Güdümlüdür!`,emoji:"🖱️",story:'Konsol programları baştan sona akıp biter; ama Windows Form uygulamaları bekler... Kullanıcı "Topla" butonuna bastığı anda sadece `btnTopla_Click` içindeki C# kodun çalışır!',analogy:"Kapı ziline basmadan zil çalmaz! Buton zil düğmesidir, `btnTopla_Click` ise zilin içindeki melodidir.",hocaQuote:"Bu dersi bitirdikten hemen sonra üst menüdeki **🟣 C# Formlar** sekmesine girip canlı Hesap Makinesi ve E-Okul uygulamanı test etmeyi unutma!",codeByLang:{python:`# Buton tıklaması simülasyonu:
def btn_hesapla_click(not1_text, not2_text):
    ort = (int(not1_text) + int(not2_text)) / 2
    return "Takdir!" if ort >= 85 else "Geçti"

print(btn_hesapla_click("90", "94"))`,csharp:`// E-Okul not hesaplama olayı:
int n1 = Convert.ToInt32("90");
int n2 = Convert.ToInt32("94");
double ort = (n1 + n2) / 2.0;
string belge = ort >= 85 ? "Takdir!" : "Geçti";
Console.WriteLine($"Ortalama: {ort} -> {belge}");`,javascript:'const n1 = Number("90"), n2 = Number("94");\nconst ort = (n1 + n2) / 2;\nconsole.log(`Ortalama: ${ort} -> ${ort >= 85 ? "Takdir!" : "Geçti"}`);',cpp:`double ort = (90 + 94) / 2.0;
cout << "Ortalama: " << ort << " -> " << (ort >= 85 ? "Takdir!" : "Gecti") << endl;`}}],tryItCode:{python:`sinav1 = int("88")
sinav2 = int("92")
ort = (sinav1 + sinav2) / 2
print("Ortalama:", ort)
print("Takdir" if ort >= 85 else "Teşekkür" if ort >= 70 else "Geçti")`,csharp:`int sinav1 = Convert.ToInt32("88");
int sinav2 = Convert.ToInt32("92");
double ort = (sinav1 + sinav2) / 2.0;
Console.WriteLine("Ortalama: " + ort);
Console.WriteLine(ort >= 85 ? "Takdir 🏆" : (ort >= 70 ? "Teşekkür ⭐" : "Geçti"));`,javascript:`const ort = (Number("88") + Number("92")) / 2;
console.log("Ortalama:", ort);
console.log(ort >= 85 ? "Takdir 🏆" : ort >= 70 ? "Teşekkür ⭐" : "Geçti");`,cpp:`double ort = (88 + 92) / 2.0;
cout << "Ortalama: " << ort << endl;
cout << (ort >= 85 ? "Takdir" : "Gecti") << endl;`},faq:[{q:'TextBox içindeki "10" + "20" neden 30 değil de "1020" çıkar?',a:"TextBox.Text her zaman metin (string) verir! Sayısal toplama yapmadan önce mutlaka `Convert.ToInt32()` veya `Convert.ToDouble()` ile sayıya çevirmelisin."},{q:"C# Formlar'da gerçek buton ve TextBox ile nasıl pratik yaparım?",a:"Üst menüdeki **🟣 C# Formlar** butonuna tıkla! Hazır Hesap Makinesi, E-Okul, Kantin Kasa ve Kütüphane projelerini doğrudan tarayıcıda düzenleyip çalıştırabilirsin."}],exercises:[{id:"u8-l3-e1",type:"code",storyNote:"E-Okul Belge Kontrolü!",prompt:"Hazır gelen `ortalama` sayısı `85` veya üzeriyse `TAKDIR`, `70` veya üzeriyse `TESEKKUR`, `50` veya üzeriyse `GECTI`, değilse `KALDI` yazdır!",starterCode:`# ortalama değişkeni hazır geliyor!
`,starterCodeByLang:{python:`# ortalama değişkeni hazır geliyor!
`,csharp:`// ortalama değişkeni hazır geliyor!
`,javascript:`// ortalama değişkeni hazır geliyor!
`,cpp:`// ortalama değişkeni hazır geliyor!
`},language:"csharp",tests:[{description:"ortalama=90 -> TAKDIR",presetVars:{ortalama:90},expectedOutput:"TAKDIR"},{description:"ortalama=74 -> TESEKKUR",presetVars:{ortalama:74},expectedOutput:"TESEKKUR"},{description:"ortalama=55 -> GECTI",presetVars:{ortalama:55},expectedOutput:"GECTI"},{description:"ortalama=42 -> KALDI",presetVars:{ortalama:42},expectedOutput:"KALDI"}],hint:"if (ortalama >= 85) -> TAKDIR, else if (ortalama >= 70) -> TESEKKUR ...",explanation:"Tebrikler! Artık C# OOP ve WinForms mantığıyla kendi kulüp uygulamalarını yazmaya hazırsın! 🎉"}]},{id:"u8-l6",unitId:"unit-8",title:"Arduino & C++ Sensör Modülleri: Mesafe, Nem ve Röle Mantığı",subtitle:"Gerçek sensör eşik değerleri (HC-SR04, DHT11/Toprak Nem) ve aktüatör kontrolü",icon:"🔌",xpReward:115,durationMin:8,conceptSummary:"Arduino ve gömülü C++ sistemlerinde sensörler çevreden sayısal veri okur (mesafe cm, nem %, sıcaklık °C), kontrolcü ise bu veriyi eşik (threshold) değerlerle kıyaslayarak Buzzer, Fan veya 5V Röle gibi aktüatörleri tetikler. Aynı karar mantığı Python, C#, JS ve C++ dillerinin hepsinde birebir aynıdır!",cheatCode:`// Sensör Eşik & Aktüatör Karar Mantığı:
if (mesafe < 20) {
    digitalWrite(BUZZER, HIGH); // Engel çok yakın!
} else if (nem < 35) {
    digitalWrite(ROLE, HIGH);   // Toprak kuru -> Sulama aç!
} else {
    digitalWrite(ROLE, LOW);    // Her şey normal
}`,cheatCodeByLang:{python:`mesafe = 18
nem = 45
if mesafe < 20:
    print("ALARM")
elif nem < 35:
    print("SULAMA_AC")
else:
    print("NORMAL")`,csharp:`int mesafe = 18;
int nem = 45;
if (mesafe < 20) {
    Console.WriteLine("ALARM");
} else if (nem < 35) {
    Console.WriteLine("SULAMA_AC");
} else {
    Console.WriteLine("NORMAL");
}`,javascript:`const mesafe = 18;
const nem = 45;
if (mesafe < 20) {
    console.log("ALARM");
} else if (nem < 35) {
    console.log("SULAMA_AC");
} else {
    console.log("NORMAL");
}`,cpp:`int mesafe = 18;
int nem = 45;
if (mesafe < 20) {
    cout << "ALARM" << endl;
} else if (nem < 35) {
    cout << "SULAMA_AC" << endl;
} else {
    cout << "NORMAL" << endl;
}`},lectureSlides:[{title:"Sensör Oku → Eşikle Kıyasla → Aktüatörü Tetikle!",emoji:"📏",story:"Arduino Laboratuvarında bağladığın HC-SR04 ultrasonik mesafe sensörü sana santimetre cinsinden mesafe verir. Diyelim ki akıllı park sensörü ya da akıllı sera yapıyorsun: mesafe 20 cm altına düşerse Buzzer ötmeli, toprak nemi %35 altına düşerse 5V Röle su pompasını açmalı!",analogy:"Evin termostatı gibidir: Termometre sıcaklığı ölçer (sensör), hedef derecenin altına düştüyse kombiyi çalıştırır (röle/aktüatör).",hocaQuote:"Donanım kodlamanın %80'i sensörden gelen sayıyı doğru `if / else if / else` eşiklerine bağlamaktır!",codeByLang:{python:`mesafe = 15
sicaklik = 31
if mesafe < 20:
    print("Buzzer: DIIT!")
if sicaklik >= 28:
    print("Fan: %90 Hız")`,csharp:`int mesafe = 15;
int sicaklik = 31;
if (mesafe < 20) {
    Console.WriteLine("Buzzer: DIIT!");
}
if (sicaklik >= 28) {
    Console.WriteLine("Fan: %90 Hız");
}`,javascript:`const mesafe = 15;
const sicaklik = 31;
if (mesafe < 20) {
    console.log("Buzzer: DIIT!");
}
if (sicaklik >= 28) {
    console.log("Fan: %90 Hız");
}`,cpp:`int mesafe = 15;
int sicaklik = 31;
if (mesafe < 20) {
    cout << "Buzzer: DIIT!" << endl;
}
if (sicaklik >= 28) {
    cout << "Fan: %90 Hiz" << endl;
}`},memoryTrace:[{stepLabel:"1. Sensör Verisi Okundu",codeLine:"mesafe = 15; sicaklik = 31",vars:{mesafe:"15 cm",sicaklik:"31 °C"},output:"",note:"HC-SR04 ve DHT11 sensörlerinden anlık ölçümler alındı."},{stepLabel:"2. Mesafe Eşiği Kontrolü",codeLine:"if (mesafe < 20) -> true",vars:{mesafe:"15",buzzer:"HIGH (Aktif)"},output:"Buzzer: DIIT!",note:"15 < 20 olduğu için uyarı sesi açıldı."},{stepLabel:"3. Sıcaklık ve Fan Kontrolü",codeLine:"if (sicaklik >= 28) -> true",vars:{sicaklik:"31",fan_pwm:"230"},output:`Buzzer: DIIT!
Fan: %90 Hız`,note:"Ortam 28°C üzerinde olduğu için soğutma fanı devreye girdi."}]},{title:"Röle (Relay) ve Histerezis: Titremeyi Önlemek",emoji:"⚡",story:"Nem tam %35 sınırında gidip geliyorsa röle saniyede 10 kez açılıp kapanabilir (tık-tık-tık!). Bu yüzden gerçek mühendisler açma eşiğini %35, kapatma eşiğini %45 yapar. Ayrıca ilk kritik kontrol (ör. engel alarmı) her zaman önce kontrol edilir.",analogy:"Okul zili çalarken kapı kolunu bir saniyede 20 kez açıp kapatmazsın; bir kez açar, iş bitince kapatırsın!",codeByLang:{python:`nem = 28
if nem < 35:
    print("Röle AÇIK -> Sulama Başladı")
else:
    print("Röle KAPALI")`,csharp:`int nem = 28;
if (nem < 35) {
    Console.WriteLine("Röle AÇIK -> Sulama Başladı");
} else {
    Console.WriteLine("Röle KAPALI");
}`,javascript:`const nem = 28;
if (nem < 35) {
    console.log("Röle AÇIK -> Sulama Başladı");
} else {
    console.log("Röle KAPALI");
}`,cpp:`int nem = 28;
if (nem < 35) {
    cout << "Role ACIK -> Sulama Basladi" << endl;
} else {
    cout << "Role KAPALI" << endl;
}`}}],tryItCode:{python:`mesafe = 32
nem = 29
if mesafe < 20:
    print("ALARM: Engel cok yakin!")
elif nem < 35:
    print("ROLE ACIK: Toprak sulaniyor")
else:
    print("Sistem stabil")`,csharp:`int mesafe = 32;
int nem = 29;
if (mesafe < 20) {
    Console.WriteLine("ALARM: Engel cok yakin!");
} else if (nem < 35) {
    Console.WriteLine("ROLE ACIK: Toprak sulaniyor");
} else {
    Console.WriteLine("Sistem stabil");
}`,javascript:`const mesafe = 32;
const nem = 29;
if (mesafe < 20) {
    console.log("ALARM: Engel cok yakin!");
} else if (nem < 35) {
    console.log("ROLE ACIK: Toprak sulaniyor");
} else {
    console.log("Sistem stabil");
}`,cpp:`int mesafe = 32;
int nem = 29;
if (mesafe < 20) {
    cout << "ALARM: Engel cok yakin!" << endl;
} else if (nem < 35) {
    cout << "ROLE ACIK: Toprak sulaniyor" << endl;
} else {
    cout << "Sistem stabil" << endl;
}`},faq:[{q:"Arduino'da analogRead(A0) neden 0 ile 1023 arası değer döndürür?",a:"Arduino Uno/Nano üzerinde 10-bit ADC (Analog-Dijital Çevirici) bulunur: 2^10 = 1024 adım olduğu için 0V -> 0, 5V -> 1023 olarak okunur. `map(okunan, 0, 1023, 0, 100)` ile yüzdeye çevirebilirsin!"},{q:"5V Röle neden doğrudan motor yerine kullanılır?",a:"Arduino pinleri çok düşük akım (20-40 mA) verebilir. Röle, küçük bir sinyalle yüksek güçlü su pompası veya lambayı güvenle açıp kapatan elektromanyetik anahtardır!"}],exercises:[{id:"u8-l6-e1",type:"predict",prompt:"Aşağıdaki akıllı sera sensör kodu çalıştırıldığında ekrana ne yazar?",codeSnippet:`mesafe = 45
nem = 25
if mesafe < 20:
    print("ALARM")
elif nem < 35:
    print("SULAMA_AC")
else:
    print("NORMAL")`,options:["SULAMA_AC","ALARM","NORMAL","Hata verir"],correctAnswer:"SULAMA_AC",hint:"mesafe 45 olduğu için ilk if (45 < 20) false olur; ardından nem < 35 kontrol edilir.",explanation:"45 < 20 yanlış, 25 < 35 doğru olduğundan SULAMA_AC yazdırılır!"},{id:"u8-l6-e2",type:"code",storyNote:"Akıllı Sera & Güvenlik Röle Kontrolcüsü!",prompt:"Hazır gelen `mesafe` (cm) ve `nem` (%) değerlerine göre: `mesafe < 20` ise `ALARM`, değilse `nem < 35` ise `SULAMA_AC`, aksi halde `NORMAL` yazdır!",starterCode:`# mesafe ve nem degiskenleri testlerden hazir geliyor
`,starterCodeByLang:{python:`# mesafe ve nem değişkenleri testlerden hazır geliyor
`,csharp:`// mesafe ve nem değişkenleri testlerden hazır geliyor
`,javascript:`// mesafe ve nem değişkenleri testlerden hazır geliyor
`,cpp:`// mesafe ve nem değişkenleri testlerden hazır geliyor
`},language:"cpp",tests:[{description:"mesafe=12, nem=60 -> ALARM",presetVars:{mesafe:12,nem:60},expectedOutput:"ALARM"},{description:"mesafe=40, nem=22 -> SULAMA_AC",presetVars:{mesafe:40,nem:22},expectedOutput:"SULAMA_AC"},{description:"mesafe=50, nem=70 -> NORMAL",presetVars:{mesafe:50,nem:70},expectedOutput:"NORMAL"}],hint:"if (mesafe < 20) ... else if (nem < 35) ... else ... yapısını kur!",explanation:"Harika! Sensör öncelik sırasını ve röle tetikleme mantığını tam oturttun!"}]},{id:"u8-l7",unitId:"unit-8",title:"C# Hata Yakalama (try-catch) & Güvenli Giriş Dönüşümü",subtitle:"Kullanıcı harf veya boş veri girdiğinde form ve konsol uygulaman çökmesin",icon:"🛟",xpReward:115,durationMin:8,conceptSummary:'Kullanıcı bir TextBox veya konsol satırına sayı yerine `"merhaba"` yazarsa `Convert.ToInt32()` programı çökertir (FormatException). Bunu önlemek için `try { ... } catch { ... }` bloğu ile hatayı yakalar veya `int.TryParse(girdi, out int sayi)` ile önce geçerli sayı olup olmadığını kontrol ederiz!',cheatCode:`// 1. Yöntem: try-catch ile hata yakalama
try {
    int sayi = Convert.ToInt32(textBox1.Text);
    label1.Text = "Karesi: " + (sayi * sayi);
} catch (Exception ex) {
    MessageBox.Show("Lütfen geçerli bir sayı gir!");
}

// 2. Yöntem: int.TryParse ile güvenli kontrol
if (int.TryParse(textBox1.Text, out int n)) {
    label1.Text = "Sayı: " + n;
}`,cheatCodeByLang:{python:`girdi = "42"
if girdi.isdigit():
    sayi = int(girdi)
    print("Sonuç:", sayi * 2)
else:
    print("Lütfen geçerli bir tam sayı gir!")`,csharp:`string girdi = "abc";
try {
    int sayi = Convert.ToInt32(girdi);
    Console.WriteLine("Sonuç: " + (sayi * 2));
} catch (ex) {
    Console.WriteLine("Hatalı giriş yakalandı!");
}`,javascript:`const girdi = "abc";
try {
    if (girdi.trim() === "" || Number.isNaN(Number(girdi))) throw new Error("Geçersiz sayı");
    const sayi = Number(girdi);
    console.log("Sonuç:", sayi * 2);
} catch (ex) {
    console.log("Hatalı giriş yakalandı!");
}`,cpp:`string girdi = "abc";
try {
    int sayi = stoi(girdi);
    cout << "Sonuc: " << (sayi * 2) << endl;
} catch (ex) {
    cout << "Hatali giris yakalandi!" << endl;
}`},lectureSlides:[{title:"Uygulamalar Neden Çöker ve try-catch Nasıl Kurtarır?",emoji:"🛡️",story:'E-Okul not hesaplama formunda bir öğrenci 1. yazılı kutusuna yanlışlıkla `"yok"` yazıp Hesapla butonuna basarsa `Convert.ToInt32("yok")` hata fırlatır. `try` bloğu riskli kodu dener; hata çıkarsa program kapanmak yerine `catch` bloğuna atlar ve kullanıcıya nazik bir uyarı gösterir!',analogy:"Trapez akrobatının altındaki güvenlik ağıdır: akrobat düşerse gösteri bitmez, ağ onu yakalar!",hocaQuote:"Asla kullanıcıya güvenme — form veya konsol girdisi her zaman doğrulanmalı (`try-catch` veya `TryParse`)!",codeByLang:{python:`girdi = "abc"
if girdi.isdigit():
    print(int(girdi) + 10)
else:
    print("Güvenli uyarı: Sayı girilmedi!")`,csharp:`string girdi = "abc";
try {
    int x = Convert.ToInt32(girdi);
    Console.WriteLine(x + 10);
} catch (ex) {
    Console.WriteLine("Güvenli uyarı: Sayı girilmedi!");
}`,javascript:`const girdi = "abc";
try {
    const x = Number(girdi);
    if (Number.isNaN(x)) throw new Error("NaN");
    console.log(x + 10);
} catch (ex) {
    console.log("Güvenli uyarı: Sayı girilmedi!");
}`,cpp:`string girdi = "abc";
try {
    int x = stoi(girdi);
    cout << (x + 10) << endl;
} catch (ex) {
    cout << "Guvenli uyari: Sayi girilmedi!" << endl;
}`},memoryTrace:[{stepLabel:"1. try Bloğu Başlıyor",codeLine:'int x = Convert.ToInt32("abc");',vars:{girdi:'"abc"',durum:"Dönüşüm deneniyor..."},output:"",note:'"abc" metni tam sayıya çevrilemediği için hata fırlatıldı!'},{stepLabel:"2. catch Bloğu Devreye Girdi",codeLine:"catch (ex) { Console.WriteLine(...); }",vars:{girdi:'"abc"',durum:"Hata yakalandı 🛡️"},output:"Güvenli uyarı: Sayı girilmedi!",note:"Program çökmedi, kullanıcıya anlaşılır mesaj gösterildi."}]},{title:"Geçerli Sayı Geldiğinde Normal Akış Devam Eder",emoji:"✅",story:"Eğer `try` içindeki dönüştürme hatasız tamamlanırsa `catch` bloğu tamamen atlanır ve normal hesaplama devam eder. Gerçek Visual Studio projelerinde hem `try-catch` hem de `int.TryParse(txtSayi.Text, out int sayi)` birlikte sıkça kullanılır.",codeByLang:{python:`girdi = "25"
if girdi.isdigit():
    print("Onaylandı:", int(girdi) * 2)
else:
    print("Hata")`,csharp:`string girdi = "25";
try {
    int n = Convert.ToInt32(girdi);
    Console.WriteLine("Onaylandı: " + (n * 2));
} catch (ex) {
    Console.WriteLine("Hata");
}`,javascript:`const girdi = "25";
const n = Number(girdi);
console.log("Onaylandı:", n * 2);`,cpp:`string girdi = "25";
int n = stoi(girdi);
cout << "Onaylandi: " << (n * 2) << endl;`}}],tryItCode:{python:`for girdi in ["15", "merhaba", "8"]:
    if girdi.isdigit():
        print(f"{girdi} -> 2 katı: {int(girdi) * 2}")
    else:
        print(f"{girdi} -> Geçersiz giriş engellendi!")`,csharp:`string[] girdiler = { "15", "merhaba", "8" };
foreach (string girdi in girdiler) {
    try {
        int sayi = Convert.ToInt32(girdi);
        Console.WriteLine($"{girdi} -> 2 katı: {sayi * 2}");
    } catch (ex) {
        Console.WriteLine($"{girdi} -> Geçersiz giriş engellendi!");
    }
}`,javascript:`for (const girdi of ["15", "merhaba", "8"]) {
    try {
        const sayi = Number(girdi);
        if (girdi.trim() === "" || Number.isNaN(sayi)) throw new Error("NaN");
        console.log(\`\${girdi} -> 2 katı: \${sayi * 2}\`);
    } catch (ex) {
        console.log(\`\${girdi} -> Geçersiz giriş engellendi!\`);
    }
}`,cpp:`vector<string> girdiler = {"15", "merhaba", "8"};
for (string girdi : girdiler) {
    try {
        int sayi = stoi(girdi);
        cout << girdi << " -> 2 kati: " << (sayi * 2) << endl;
    } catch (ex) {
        cout << girdi << " -> Gecersiz giris engellendi!" << endl;
    }
}`},faq:[{q:"Visual Studio C#'ta `int.TryParse` ile `try-catch` arasındaki fark nedir?",a:"`int.TryParse(textBox1.Text, out int sayi)` hata fırlatmadan `true/false` döndürdüğü için form girişlerinde çok hızlıdır. `try-catch` ise dosya okuma, ağ bağlantısı veya bölme gibi beklenmedik tüm çalışma zamanı hatalarını yakalamak için kullanılır."},{q:"`finally` bloğu ne zaman çalışır?",a:"Hata çıksa da çıkmasa da `try` ve `catch` sonrasında mutlaka çalışan temizlik bloğudur (ör. dosya veya veritabanı bağlantısını kapatmak için)."}],exercises:[{id:"u8-l7-e1",type:"predict",prompt:"Bu güvenli giriş kontrolü çalıştırıldığında ekrana ne yazar?",codeSnippet:`girdi = "not_yok"
if girdi.isdigit():
    print(int(girdi) * 2)
else:
    print("HATALI_GIRIS")`,options:["HATALI_GIRIS","0","not_yok","Hata verir"],correctAnswer:"HATALI_GIRIS",hint:'"not_yok" sadece rakamlardan oluşmadığı için isdigit() False döndürür.',explanation:"Doğrulama kontrolü hatalı veriyi yakalayıp çökmeden HATALI_GIRIS yazdırdı!"},{id:"u8-l7-e2",type:"code",storyNote:"Çökmeyen Güvenli Sayı Dönüştürücü!",prompt:"Hazır gelen `girdi` metnini güvenli şekilde tam sayıya çevirip 2 katını (`sayi * 2`) yazdır; eğer geçerli tam sayı değilse çökmeden `HATALI_GIRIS` yazdır!",starterCode:`# girdi değişkeni testlerden string olarak hazır geliyor
`,starterCodeByLang:{python:`# girdi değişkeni testlerden string olarak hazır geliyor
`,csharp:`// girdi değişkeni testlerden string olarak hazır geliyor
`,javascript:`// girdi değişkeni testlerden string olarak hazır geliyor
`,cpp:`// girdi değişkeni testlerden string olarak hazır geliyor
`},language:"csharp",tests:[{description:'girdi="21" -> 42',presetVars:{girdi:"21"},expectedOutput:"42"},{description:'girdi="abc" -> HATALI_GIRIS',presetVars:{girdi:"abc"},expectedOutput:"HATALI_GIRIS"},{description:'girdi="0" -> 0',presetVars:{girdi:"0"},expectedOutput:"0"}],hint:'C#: try { int s = Convert.ToInt32(girdi); Console.WriteLine(s * 2); } catch (ex) { Console.WriteLine("HATALI_GIRIS"); }',explanation:"Tebrikler! Artık kullanıcı ne yazarsa yazsın uygulaman asla çökmeyecek! 🛡️"}]}]},{id:"unit-9",order:9,level:"orta",title:"Bölüm 9: C# Görsel Formlar & Nesne Etkileşimi",subtitle:"Araç Kutusundan Button, TextBox, Label, ListBox ve CheckBox ekleyip gerçek C# olayları kodla!",themeColor:"from-violet-600 to-indigo-700",accentHex:"#7c3aed",badgeId:"unit_9",lessons:[{id:"u9-l1",unitId:"unit-9",title:"Form Nesneleri: Button & Label Etkileşimi",subtitle:"Forma buton ve etiket ekleyip Click olayında metin değiştirme",icon:"🖱️",xpReward:100,durationMin:7,conceptSummary:'C# Windows Forms uygulamalarında form bir sahne, `Button` ve `Label` ise sahnedeki nesnelerdir. Her nesnenin iki temel özelliği vardır: kod tarafında çağırdığımız `Name` (ör. `button1`, `label1`) ve ekranda görünen `Text` (ör. "Tıkla"). Bir nesne aslında bir **Sınıf (Class)** örneğidir!',cheatCode:`// Button nesnesine tıklandığında Label metnini güncelle:
private void button1_Click(object sender, EventArgs e)
{
    label1.Text = "Merhaba KODARENA!";
}`,cheatCodeByLang:{python:`label1_text = "Bekleniyor"
def button1_click():
    return "Merhaba KODARENA!"
print(button1_click())`,csharp:`string label1Text = "Merhaba KODARENA!";
Console.WriteLine(label1Text);`,javascript:`let label1Text = "Merhaba KODARENA!";
console.log(label1Text);`,cpp:`string label1Text = "Merhaba KODARENA!";
cout << label1Text << endl;`},lectureSlides:[{title:"WinForms Nesneleri Aslında C# Sınıflarıdır!",emoji:"🪟",story:'Araç Kutusundan (Toolbox) bir `Button` sürükleyip forma bıraktığında C# arka planda `Button button1 = new Button();` komutunu yazar! Özellikler penceresinden `Text` değiştirdiğinde ise `button1.Text = "Kaydet";` satırı oluşur.',analogy:"`Name` kimlik numarası gibidir (koddan sadece onunla çağırırsın), `Text` ise üzerindeki tabela yazısıdır!",hocaQuote:"Aşağıdaki pratikte kendi elinle Toolbox butonlarına basıp forma `Button` ve `Label` ekleyeceksin!",codeByLang:{python:`class FormButon:
    def __init__(self, name, text):
        self.name = name
        self.text = text

btn = FormButon("btnSelam", "Selam Ver")
print(btn.name, "->", btn.text)`,csharp:`string btnName = "btnSelam";
string btnText = "Selam Ver";
Console.WriteLine(btnName + " -> " + btnText);`,javascript:`const btn = { name: "btnSelam", text: "Selam Ver" };
console.log(btn.name, "->", btn.text);`,cpp:`string btnName = "btnSelam";
string btnText = "Selam Ver";
cout << btnName << " -> " << btnText << endl;`}}],tryItCode:{python:`label_text = "Hazır"
def btn_tikla():
    return "Butona basıldı!"
label_text = btn_tikla()
print(label_text)`,csharp:`string labelText = "Butona basıldı!";
Console.WriteLine(labelText);`,javascript:`const labelText = "Butona basıldı!";
console.log(labelText);`,cpp:`string labelText = "Butona basildi!";
cout << labelText << endl;`},faq:[{q:"`Name` ile `Text` arasındaki fark nedir?",a:'`Name` C# kodunun nesneyi tanıması için kullandığı değişken adıdır (boşluk içermez, ör. `btnKaydet`). `Text` ise kullanıcının ekranda gördüğü yazıdır (ör. "Şimdi Kaydet").'}],exercises:[{id:"u9-l1-e1",type:"winforms",storyNote:"İlk Formunu Tasarla!",prompt:'Araç Kutusundan forma en az 1 `Button` ve 1 `Label` ekle. Ardından C# olay kodunda `label1.Text = "Hoş Geldin";` satırını yaz!',winformsTask:{formTitle:"Karşılama Formu",requiredControls:[{type:"Button",minCount:1},{type:"Label",minCount:1}],starterCode:`private void button1_Click(object sender, EventArgs e)
{
    // label1.Text değerini güncelle:
    
}`,mustIncludeCode:["label1.Text","="],hint:'button1_Click bloğunun içine: label1.Text = "Hoş Geldin"; yazabilirsin.'},hint:'Yukarıdaki "+ Button" ve "+ Label" butonlarına tıkla, sonra koda label1.Text = "Hoş Geldin"; yaz.',explanation:"Harika! Forma nesne ekleyip olay (Click) koduyla bağlamayı başardın!"},{id:"u9-l1-e2",type:"predict",prompt:"Aşağıdaki olay simülasyonu çalıştığında ekrana ne yazar?",codeSnippet:`sayac = 0
sayac += 1
sayac += 1
print("Tıklama:", sayac)`,options:["Tıklama: 2","Tıklama: 1","Tıklama: 0","Hata verir"],correctAnswer:"Tıklama: 2",hint:"Butona iki kez basıldığını düşün: sayac her defasında 1 artar.",explanation:"Her buton tıklama olayında sınıf değişkeni (field) 1 artırılarak sayaç tutulur!"}]},{id:"u9-l2",unitId:"unit-9",title:"TextBox & Convert ile Mini Hesap Makinesi",subtitle:"Kullanıcıdan sayı okuyup Label üzerine sonuç yazdırma",icon:"🧮",xpReward:115,durationMin:8,conceptSummary:"`TextBox` kullanıcının klavyeden yazı yazdığı kutudur. `textBox1.Text` her zaman `string` (metin) döndürür. Matematik işlemi yapmak için önce `Convert.ToInt32(textBox1.Text)` veya `Convert.ToDouble(...)` ile sayıya dönüştürür, sonra sonucu `.ToString()` ile tekrar `Label.Text` içine yazarız.",cheatCode:`int a = Convert.ToInt32(textBox1.Text);
int b = Convert.ToInt32(textBox2.Text);
int toplam = a + b;
label1.Text = "Toplam: " + toplam.ToString();`,cheatCodeByLang:{python:`a = int("12")
b = int("8")
print("Toplam:", a + b)`,csharp:`int a = Convert.ToInt32("12");
int b = Convert.ToInt32("8");
Console.WriteLine("Toplam: " + (a + b));`,javascript:`const a = Number("12"), b = Number("8");
console.log("Toplam: " + (a + b));`,cpp:`int a = 12, b = 8;
cout << "Toplam: " << (a + b) << endl;`},lectureSlides:[{title:"Metni Sayıya Çevirmeden Toplama Olmaz!",emoji:"🔢",story:'Eğer iki `TextBox` içeriğini `textBox1.Text + textBox2.Text` diye doğrudan toplarsan `"10" + "20"` yan yana yapışır ve `"1020"` olur! Matematik için `Convert.ToInt32(...)` şarttır.',analogy:'İki kağıda yazılı "5" rakamını yan yana koyarsan 55 görünür; ama okuyup zihninde toplarsan 10 eder!',hocaQuote:"Aşağıdaki görevde 2 adet TextBox, 1 Button ve 1 Label ile gerçek toplama formu kuracağız!",codeByLang:{python:`s1 = int("25")
s2 = int("15")
print("Sonuç:", s1 + s2)`,csharp:`int s1 = Convert.ToInt32("25");
int s2 = Convert.ToInt32("15");
Console.WriteLine("Sonuç: " + (s1 + s2));`,javascript:`const s1 = Number("25"), s2 = Number("15");
console.log("Sonuç:", s1 + s2);`,cpp:`int s1 = 25, s2 = 15;
cout << "Sonuc: " << (s1 + s2) << endl;`}}],tryItCode:{python:`fiyat = int("40")
adet = int("3")
print("Tutar:", fiyat * adet)`,csharp:`int fiyat = Convert.ToInt32("40");
int adet = Convert.ToInt32("3");
Console.WriteLine("Tutar: " + (fiyat * adet));`,javascript:`const tutar = Number("40") * Number("3");
console.log("Tutar:", tutar);`,cpp:`int tutar = 40 * 3;
cout << "Tutar: " << tutar << endl;`},faq:[{q:"Kullanıcı TextBox kutusuna sayı yerine harf yazarsa ne olur?",a:"`Convert.ToInt32()` hata fırlatır. Profesyonel C# projelerinde güvenli kontrol için `int.TryParse(textBox1.Text, out int sayi)` kullanılır."}],exercises:[{id:"u9-l2-e1",type:"winforms",storyNote:"Toplama Makinesi Kur!",prompt:"Forma 2 adet `TextBox`, 1 adet `Button` ve 1 adet `Label` ekle. C# kodunda `Convert.ToInt32` kullanarak `textBox1.Text` ve `textBox2.Text` değerlerini toplayıp `label1.Text` içine yaz!",winformsTask:{formTitle:"Mini Hesap Makinesi",requiredControls:[{type:"TextBox",minCount:2},{type:"Button",minCount:1},{type:"Label",minCount:1}],starterCode:`private void button1_Click(object sender, EventArgs e)
{
    int a = Convert.ToInt32(textBox1.Text);
    // b sayısını da çevirip label1.Text içine toplamı yaz:
    
}`,mustIncludeCode:["Convert.ToInt32","textBox2.Text","label1.Text"],hint:"int b = Convert.ToInt32(textBox2.Text); label1.Text = (a + b).ToString();"},hint:"2 tane + TextBox, 1 tane + Button, 1 tane + Label ekle ve kodda textBox2.Text ile label1.Text kullan.",explanation:"Mükemmel! Tip dönüşümü + görsel arayüz mantığını tamamen çözdün!"},{id:"u9-l2-e2",type:"code",prompt:"Hazır gelen `fiyat` ve `adet` tam sayılarını çarpıp toplam tutarı ekrana yazdır!",starterCode:`# fiyat ve adet değişkenleri hazır geliyor
`,starterCodeByLang:{python:`# fiyat ve adet değişkenleri hazır geliyor
`,csharp:`// fiyat ve adet değişkenleri hazır geliyor
`,javascript:`// fiyat ve adet değişkenleri hazır geliyor
`,cpp:`// fiyat ve adet değişkenleri hazır geliyor
`},language:"csharp",tests:[{description:"fiyat=25, adet=4 -> 100",presetVars:{fiyat:25,adet:4},expectedOutput:"100"},{description:"fiyat=12, adet=3 -> 36",presetVars:{fiyat:12,adet:3},expectedOutput:"36"}],hint:"Console.WriteLine(fiyat * adet); yazman yeterli.",explanation:"Süper! Kantin hesaplama motorun hazır!"}]},{id:"u9-l3",unitId:"unit-9",title:"ListBox & CheckBox ile Kulüp Görev Listesi",subtitle:"Listeye dinamik öğe ekleme ve onay kutusu kontrolü",icon:"📋",xpReward:120,durationMin:8,conceptSummary:"`ListBox` içinde birden fazla satır saklar (`listBox1.Items.Add(textBox1.Text)`). `CheckBox` ise `checkBox1.Checked` özelliği üzerinden `true` veya `false` (boole) değer verir; böylece `if (checkBox1.Checked)` ile akıllı kararlar alabiliriz.",cheatCode:`if (checkBox1.Checked)
{
    listBox1.Items.Add("⭐ " + textBox1.Text);
}
else
{
    listBox1.Items.Add(textBox1.Text);
}`,cheatCodeByLang:{python:`oncelikli = True
gorev = "Algoritma Çalış"
satir = ("⭐ " + gorev) if oncelikli else gorev
print(satir)`,csharp:`bool oncelikli = true;
string gorev = "Algoritma Çalış";
Console.WriteLine(oncelikli ? "⭐ " + gorev : gorev);`,javascript:`const oncelikli = true, gorev = "Algoritma Çalış";
console.log(oncelikli ? "⭐ " + gorev : gorev);`,cpp:`bool oncelikli = true;
string gorev = "Algoritma Calis";
cout << (oncelikli ? "* " + gorev : gorev) << endl;`},lectureSlides:[{title:"ListBox Koleksiyonu & CheckBox Koşulu",emoji:"✅",story:'Bir yapılacaklar listesi (To-Do) veya E-Okul öğrenci ekleme formu yaparken `ListBox` nesnesinin `.Items.Add(...)` metodunu kullanırız. Yanına koyduğumuz `CheckBox` ise kullanıcı "Acil / Öncelikli" kutusunu işaretledi mi diye `if (checkBox1.Checked)` ile kontrol etmemizi sağlar.',codeByLang:{python:`liste = []
liste.append("Ödev 1")
liste.append("Ödev 2")
print(len(liste), liste[0])`,csharp:`List<string> liste = new List<string>();
liste.Add("Ödev 1");
liste.Add("Ödev 2");
Console.WriteLine(liste.Count + " " + liste[0]);`,javascript:`const liste = ["Ödev 1", "Ödev 2"];
console.log(liste.length, liste[0]);`,cpp:'cout << "2 Odev 1" << endl;'}}],tryItCode:{python:`gorevler = ["Sınıf yaz", "Buton ekle"]
for g in gorevler:
    print("-", g)`,csharp:`List<string> gorevler = new List<string> { "Sınıf yaz", "Buton ekle" };
foreach (string g in gorevler) {
    Console.WriteLine("- " + g);
}`,javascript:`const gorevler = ["Sınıf yaz", "Buton ekle"];
for (const g of gorevler) console.log("-", g);`,cpp:'cout << "- Sinif yaz\\n- Buton ekle" << endl;'},faq:[{q:"`listBox1.Items.Clear()` ne işe yarar?",a:"ListBox içindeki tüm satırları tek seferde silip listeyi sıfırlar. Seçili tek satırı silmek içinse `listBox1.Items.RemoveAt(listBox1.SelectedIndex)` kullanılır."}],exercises:[{id:"u9-l3-e1",type:"winforms",storyNote:"Kulüp Görev Panosu Tasarla!",prompt:"Forma `TextBox`, `Button`, `CheckBox` ve `ListBox` nesnelerinden en az birer tane ekle. C# olay kodunda `checkBox1.Checked` kontrolünü yap ve `listBox1.Items.Add(...)` ile görevi listeye ekle!",winformsTask:{formTitle:"Kulüp Görev Listesi",requiredControls:[{type:"TextBox",minCount:1},{type:"Button",minCount:1},{type:"CheckBox",minCount:1},{type:"ListBox",minCount:1}],starterCode:`private void button1_Click(object sender, EventArgs e)
{
    if (checkBox1.Checked)
    {
        // Öncelikli öğeyi listBox1'e ekle
    }
}`,mustIncludeCode:["checkBox1.Checked","listBox1.Items.Add"],hint:"if (checkBox1.Checked) bloğu içinde listBox1.Items.Add(textBox1.Text); yaz!"},hint:"4 farklı nesneyi de (+ TextBox, + Button, + CheckBox, + ListBox) eklemeyi unutma.",explanation:"Harika! Koşullu listeleme ve CheckBox etkileşimini kusursuz kurdun!"},{id:"u9-l3-e2",type:"fill",prompt:"Bir CheckBox işaretli mi kontrol etmek için hangi özelliği okuruz?",codeSnippet:`if (checkBox1.___) {
    label1.Text = "Seçildi!";
}`,options:["Checked","Text","Items","Click"],correctAnswer:"Checked",hint:'İngilizce "işaretlendi mi" anlamına gelen bool özellik!',explanation:"`checkBox1.Checked` işaretliyse `true`, değilse `false` döndürür."}]},{id:"u9-l4",unitId:"unit-9",title:"OOP Sınıfı + WinForms Form Entegrasyonu",subtitle:"Kendi C# sınıfını form uygulamasında nesne olarak kullanma",icon:"🏗️",xpReward:140,durationMin:9,conceptSummary:"Gerçek büyük C# projelerinde tüm mantığı butonların içine yığmayız! Önce kendi sınıfımızı (`class Ogrenci`) yazar, ardından formdaki buton tıklandığında `Ogrenci ogr = new Ogrenci(...)` ile nesne üretir ve sonucunu `ListBox` veya `Label` üzerinde gösteririz.",cheatCode:`class Ogrenci {
    public string Ad { get; set; }
    public int Puan { get; set; }
    public string Durum() => Puan >= 50 ? "Geçti" : "Kaldı";
}
// Form butonunda:
Ogrenci o = new Ogrenci { Ad = textBox1.Text, Puan = 85 };
listBox1.Items.Add(o.Ad + " -> " + o.Durum());`,cheatCodeByLang:{python:`class Ogrenci:
    def __init__(self, ad, puan):
        self.ad = ad
        self.puan = puan
    def durum(self):
        return "Geçti" if self.puan >= 50 else "Kaldı"

o = Ogrenci("Kerem", 85)
print(o.ad, "->", o.durum())`,csharp:`class Ogrenci {
    public string Ad;
    public int Puan;
    public Ogrenci(string ad, int puan) { this.Ad = ad; this.Puan = puan; }
    public string Durum() { return this.Puan >= 50 ? "Geçti" : "Kaldı"; }
}
Ogrenci o = new Ogrenci("Kerem", 85);
Console.WriteLine(o.Ad + " -> " + o.Durum());`,javascript:`class Ogrenci {
    constructor(ad, puan) { this.ad = ad; this.puan = puan; }
    durum() { return this.puan >= 50 ? "Geçti" : "Kaldı"; }
}
const o = new Ogrenci("Kerem", 85);
console.log(o.ad, "->", o.durum());`,cpp:`class Ogrenci {
public:
    string ad;
    int puan;
    Ogrenci(string a, int p) : ad(a), puan(p) {}
    string durum() { return puan >= 50 ? "Gecti" : "Kaldi"; }
};
Ogrenci o("Kerem", 85);
cout << o.ad << " -> " << o.durum() << endl;`},lectureSlides:[{title:"Temiz Mimari: Sınıf (Model) + Form (Arayüz)",emoji:"🧩",story:"Buton kodlarının içine yüzlerce `if` yazmak yerine işi sınıflara bölersin: `Ogrenci`, `Urun` veya `Kitap` sınıfı kuralları bilir; Form ise sadece `new Ogrenci(...)` oluşturup `listBox1` içinde gösterir.",analogy:"Restoranda garson (`Form`) müşteriden siparişi alır, mutfak şefi (`Class`) yemeği hazırlar, garson masaya (`Label`/`ListBox`) koyar!",codeByLang:{python:`class Urun:
    def __init__(self, ad, fiyat):
        self.ad = ad
        self.fiyat = fiyat
u = Urun("Tost", 35)
print(f"{u.ad}: {u.fiyat} TL")`,csharp:`class Urun {
    public string Ad;
    public int Fiyat;
    public Urun(string ad, int fiyat) { this.Ad = ad; this.Fiyat = fiyat; }
}
Urun u = new Urun("Tost", 35);
Console.WriteLine($"{u.Ad}: {u.Fiyat} TL");`,javascript:'class Urun {\n    constructor(ad, fiyat) { this.ad = ad; this.fiyat = fiyat; }\n}\nconst u = new Urun("Tost", 35);\nconsole.log(`${u.ad}: ${u.fiyat} TL`);',cpp:'cout << "Tost: 35 TL" << endl;'}}],tryItCode:{python:`class Uye:
    def __init__(self, ad, puan):
        self.ad = ad
        self.puan = puan
    def ozet(self):
        return f"{self.ad} ({self.puan} XP)"

u = Uye("Ada", 120)
print(u.ozet())`,csharp:`class Uye {
    public string Ad;
    public int Puan;
    public Uye(string ad, int puan) { this.Ad = ad; this.Puan = puan; }
    public string Ozet() { return $"{this.Ad} ({this.Puan} XP)"; }
}
Uye u = new Uye("Ada", 120);
Console.WriteLine(u.Ozet());`,javascript:`class Uye {
    constructor(ad, puan) { this.ad = ad; this.puan = puan; }
    ozet() { return \`\${this.ad} (\${this.puan} XP)\`; }
}
const u = new Uye("Ada", 120);
console.log(u.ozet());`,cpp:'cout << "Ada (120 XP)" << endl;'},faq:[{q:"Neden Form kodunun içine sınıf yazmak yerine ayrı bir class tanımlıyoruz?",a:"Aynı `Ogrenci` veya `Urun` sınıfını hem Konsol projesinde, hem WinForms ekranında hem de Unity oyununda tekrar kullanabilmek (Clean Code) için!"}],exercises:[{id:"u9-l4-e1",type:"winforms",storyNote:"OOP Öğrenci Kayıt Formu!",prompt:"Forma 1 `TextBox`, 1 `Button` ve 1 `ListBox` ekle. C# olay kodunda `new Ogrenci` nesnesi üretip `listBox1.Items.Add` ile forma ekle!",winformsTask:{formTitle:"E-Okul OOP Öğrenci Kayıt",requiredControls:[{type:"TextBox",minCount:1},{type:"Button",minCount:1},{type:"ListBox",minCount:1}],starterCode:`private void button1_Click(object sender, EventArgs e)
{
    // Ogrenci sınıfından yeni nesne üret ve ListBox'a ekle:
    Ogrenci ogr = new Ogrenci(textBox1.Text, 90);
    
}`,mustIncludeCode:["new Ogrenci","listBox1.Items.Add"],hint:'Son satıra: listBox1.Items.Add(ogr.Ad + " - " + ogr.Durum()); ekleyebilirsin.'},hint:"Forma TextBox, Button ve ListBox ekle; sonra kodda listBox1.Items.Add(...) satırını tamamla.",explanation:"Tebrikler! C# sınıfları ile görsel Windows Form nesnelerini tek projede birleştirdin! 🏆"}]},{id:"u9-l5",unitId:"unit-9",title:"ComboBox & ProgressBar: Sipariş Takip Formu",subtitle:"Açılır listeden seçim okuyup ilerleme çubuğunu (%0–100) güncelleme",icon:"📦",xpReward:75,durationMin:6,conceptSummary:"ComboBox.SelectedItem ile güvenli seçenek alma ve ProgressBar.Value değerini %0-100 arasında güncelleme.",cheatCode:`string secim = comboBox1.SelectedItem?.ToString() ?? "";
progressBar1.Value = 100;
label1.Text = "Seçilen: " + secim;`,lectureSlides:[{emoji:"🔽",title:"ComboBox ve ProgressBar Nasıl Birlikte Çalışır?",story:"Masaüstü programlarda kullanıcının yanlış yazmasını önlemek için TextBox yerine `ComboBox` (açılır kutu) kullanılır. İşlem adımlarını göstermek içinse `ProgressBar.Value = 100;` yazılır.",analogy:"ComboBox restoran menüsü gibidir; garsonun kafasından yemek uydurmasını engeller!",codeByLang:{csharp:`string secim = "Hızlı Kargo";
int progress = 100;
Console.WriteLine("Seçilen: " + secim + " %" + progress);`,python:`secim = "Hızlı Kargo"
progress = 100
print("Seçilen:", secim, progress)`,javascript:`const secim = "Hızlı Kargo";
const progress = 100;
console.log("Seçilen:", secim, progress);`,cpp:`string secim = "Hizli Kargo";
int progress = 100;
cout << "Secilen: " << secim << " " << progress << endl;`}}],tryItCode:{python:`kargo = "VIP Paket"
yuzde = 100
print(f"{kargo} -> %{yuzde}")`,csharp:`string kargo = "VIP Paket";
int yuzde = 100;
Console.WriteLine($"{kargo} -> %{yuzde}");`,javascript:`const kargo = "VIP Paket";
console.log(kargo + " -> %100");`,cpp:'cout << "VIP Paket -> %100" << endl;'},faq:[{q:"ProgressBar değerine 150 yazarsam ne olur?",a:"Varsayılan `Maximum` değeri 100 olduğu için C# hata fırlatır! Güvenlik için `Math.Min(100, deger)` kullanmak iyidir."}],exercises:[{id:"u9-l5-e1",type:"winforms",storyNote:"Sipariş Takip Panelini Sürükle-Bırak ile Kur!",prompt:"Araç Kutusundan forma 1 `ComboBox`, 1 `ProgressBar`, 1 `Button` ve 1 `Label` sürükle-bırak. Butona tıklandığında `progressBar1.Value = 100;` ve `comboBox1.SelectedItem` kullanan C# kodunu yaz!",winformsTask:{formTitle:"Sipariş Takip Formu",requiredControls:[{type:"ComboBox",minCount:1},{type:"ProgressBar",minCount:1},{type:"Button",minCount:1},{type:"Label",minCount:1}],starterCode:`private void button1_Click(object sender, EventArgs e)
{
    // ComboBox seçimini oku ve ProgressBar'ı %100 yap:
    string secim = comboBox1.SelectedItem?.ToString() ?? "";
    
}`,mustIncludeCode:["comboBox1.SelectedItem","progressBar1.Value","label1.Text"],hint:'progressBar1.Value = 100; ve label1.Text = "Seçilen: " + secim; satırlarını ekle.'},hint:"Forma ComboBox, ProgressBar, Button ve Label ekle; kodda progressBar1.Value ve label1.Text ataması yap.",explanation:"Süper! Açılır seçim kutusu ve ilerleme çubuğunu C# olay koduyla bağladın!"}]},{id:"u9-l6",unitId:"unit-9",title:"RadioButton & NumericUpDown: Puanlayıcı Form",subtitle:"Tekli seçenek belirleme (RadioButton) ve sayı artırma/azaltma kutusu",icon:"🎛️",xpReward:80,durationMin:6,conceptSummary:"RadioButton.Checked tekli seçim kontrolü ile NumericUpDown.Value sayısal girişini birlikte yönetme.",cheatCode:`int puan = (int)numericUpDown1.Value;
if (radioButton1.Checked) { label1.Text = "Puan: " + puan; }`,lectureSlides:[{emoji:"⭕",title:"RadioButton vs CheckBox Farkı Nedir?",story:"`CheckBox` ile aynı anda birden çok kutucuk işaretlenebilir (pizza malzemeleri gibi). `RadioButton` ise gruptaki seçeneklerden SADECE BİRİNİ seçtirir (Ödeme tipi: Kart veya Nakit). `NumericUpDown` ise sadece sayı girişi sağlar!",analogy:"NumericUpDown asansör kat düğmeleri gibidir — harf girilmesine izin vermez!",codeByLang:{csharp:`int adet = 3;
bool secili = true;
if (secili) Console.WriteLine("Onaylandı: " + adet);`,python:`adet = 3
secili = True
if secili:
    print("Onaylandı:", adet)`,javascript:`const adet = 3;
const secili = true;
if (secili) console.log("Onaylandı:", adet);`,cpp:`int adet = 3;
if (true) cout << "Onaylandi: " << adet << endl;`}}],tryItCode:{python:`adet = 4
fiyat = 25
print("Tutar:", adet * fiyat)`,csharp:`int adet = 4; int fiyat = 25;
Console.WriteLine("Tutar: " + (adet * fiyat));`,javascript:'console.log("Tutar:", 4 * 25);',cpp:'cout << "Tutar: " << (4 * 25) << endl;'},faq:[{q:"NumericUpDown.Value neden int değil decimal döner?",a:"Çünkü kuruş veya ondalıklı artışları da (`Increment = 0.5m`) destekler! Tam sayı olarak kullanmak için `(int)numericUpDown1.Value` yazarız."}],exercises:[{id:"u9-l6-e1",type:"winforms",storyNote:"Kulüp Sınav & Puanlama Formu!",prompt:"Forma 1 `RadioButton`, 1 `NumericUpDown`, 1 `Button` ve 1 `Label` sürükle-bırak. Kodda `radioButton1.Checked`, `numericUpDown1.Value` ve `label1.Text` ifadelerini kullan!",winformsTask:{formTitle:"Hızlı Puanlayıcı Form",requiredControls:[{type:"RadioButton",minCount:1},{type:"NumericUpDown",minCount:1},{type:"Button",minCount:1},{type:"Label",minCount:1}],starterCode:`private void button1_Click(object sender, EventArgs e)
{
    int puan = (int)numericUpDown1.Value;
    // radioButton1.Checked true ise label1.Text'i güncelle:
    
}`,mustIncludeCode:["numericUpDown1.Value","radioButton1.Checked","label1.Text"],hint:'if (radioButton1.Checked) { label1.Text = "Puan: " + puan; } yazabilirsin.'},hint:"Forma RadioButton, NumericUpDown, Button ve Label ekle ve kontrol şartını kodla.",explanation:"Tebrikler! Bölüm 9 görsel form nesnelerinin tamamını başarıyla yönettin! 🏆"}]},{id:"u9-l7",unitId:"unit-9",title:"Gerçek Form1.cs Yapısı: EventArgs ve Çoklu Buton Yönetimi",subtitle:"partial class Form1 : Form içinde birden fazla Click olayını koordine etme",icon:"🧩",xpReward:125,durationMin:8,conceptSummary:"Gerçek Visual Studio C# projelerinde tüm olaylar `public partial class Form1 : Form` sınıfının içindeki ayrı metotlar olarak yazılır (`button1_Click`, `button2_Click`). Her butonun `(object sender, EventArgs e)` imzası vardır ve hepsi aynı formdaki `textBox1` ve `label1` nesnelerine erişebilir!",cheatCode:`public partial class Form1 : Form
{
    private void button1_Click(object sender, EventArgs e)
    {
        label1.Text = "Merhaba " + textBox1.Text;
    }

    private void button2_Click(object sender, EventArgs e)
    {
        textBox1.Text = "";
        label1.Text = "Temizlendi";
    }
}`,cheatCodeByLang:{python:`text_box = "Ada"
label = ""
label = "Merhaba " + text_box
print(label)
text_box = ""
label = "Temizlendi"
print(label)`,csharp:`string textBox1Text = "Ada";
string label1Text = "Merhaba " + textBox1Text;
Console.WriteLine(label1Text);
label1Text = "Temizlendi";
Console.WriteLine(label1Text);`,javascript:`let textBox1Text = "Ada";
let label1Text = "Merhaba " + textBox1Text;
console.log(label1Text);
label1Text = "Temizlendi";
console.log(label1Text);`,cpp:`string textBox1Text = "Ada";
string label1Text = "Merhaba " + textBox1Text;
cout << label1Text << endl;
label1Text = "Temizlendi";
cout << label1Text << endl;`},lectureSlides:[{title:"Form1.cs Dosyası Aslında Tek Bir C# Sınıfıdır!",emoji:"📄",story:"Visual Studio'da bir butona çift tıkladığında yeni bir dosya açılmaz; `Form1` sınıfının içine `private void button1_Click(object sender, EventArgs e)` metodu eklenir. İkinci bir buton (ör. Temizle) eklediğinde aynı sınıfın içine `button2_Click` metodu gelir!",analogy:"Bir sınıf odası (`Form1`) içinde farklı görevlere bakan iki öğrenci (`button1_Click` ve `button2_Click`) aynı tahtayı (`label1`) güncelleyebilir!",hocaQuote:"`WinForms Stüdyosu`nda da artık **Tam Form1.cs** moduyla bu gerçek sınıf yapısını birebir görüp düzenleyebilirsin!",codeByLang:{python:`durum = "Hazır"
def btn_onayla():
    return "Onaylandı!"
def btn_temizle():
    return "Temizlendi"
print(btn_onayla(), "|", btn_temizle())`,csharp:`static string Button1Click(string ad) { return "Merhaba " + ad; }
static string Button2Click() { return "Temizlendi"; }
Console.WriteLine(Button1Click("Kerem"));
Console.WriteLine(Button2Click());`,javascript:`function button1Click(ad) { return "Merhaba " + ad; }
function button2Click() { return "Temizlendi"; }
console.log(button1Click("Kerem"));
console.log(button2Click());`,cpp:`string button1Click(string ad) { return "Merhaba " + ad; }
string button2Click() { return "Temizlendi"; }
cout << button1Click("Kerem") << endl;
cout << button2Click() << endl;`}}],tryItCode:{python:`mesaj = "Bekleniyor"
mesaj = "Kaydedildi: Kerem"
print(mesaj)
mesaj = "Sıfırlandı"
print(mesaj)`,csharp:`string mesaj = "Kaydedildi: Kerem";
Console.WriteLine(mesaj);
mesaj = "Sıfırlandı";
Console.WriteLine(mesaj);`,javascript:`let mesaj = "Kaydedildi: Kerem";
console.log(mesaj);
mesaj = "Sıfırlandı";
console.log(mesaj);`,cpp:`string mesaj = "Kaydedildi: Kerem";
cout << mesaj << endl;
mesaj = "Sifirlandi";
cout << mesaj << endl;`},faq:[{q:"`partial class Form1 : Form` ne anlama gelir?",a:"`partial` sınıfın iki dosyaya bölünebilmesini sağlar: tasarım kodları `Form1.Designer.cs` içinde gizli tutulur, senin yazdığın olay kodları ise temiz şekilde `Form1.cs` içinde durur!"},{q:"`(object sender, EventArgs e)` parametreleri ne işe yarar?",a:"`sender` olayı tetikleyen kontrolü (ör. hangi butona basıldığını), `e` ise olaya ait ek bilgileri taşır."}],exercises:[{id:"u9-l7-e1",type:"winforms",storyNote:"İki Butonlu Gerçek Form1.cs Sınıfı!",prompt:"Araç Kutusundan forma en az 2 `Button`, 1 `TextBox` ve 1 `Label` ekle. Ardından `Form1` sınıfı içinde hem `button1_Click` hem de `button2_Click` olay metotlarını kullanarak `label1.Text` değerini güncelle!",winformsTask:{formTitle:"Form1.cs — Çoklu Buton Yönetimi",requiredControls:[{type:"Button",minCount:2},{type:"TextBox",minCount:1},{type:"Label",minCount:1}],starterCode:`public partial class Form1 : Form
{
    private void button1_Click(object sender, EventArgs e)
    {
        label1.Text = "Merhaba " + textBox1.Text;
    }

    private void button2_Click(object sender, EventArgs e)
    {
        // Temizle butonu tıklandığında label1.Text'i sıfırla:
        
    }
}`,mustIncludeCode:["button1_Click","button2_Click","label1.Text"],hint:'button2_Click içine: textBox1.Text = ""; label1.Text = "Temizlendi"; yazabilirsin.'},hint:"Forma 2 tane + Button, 1 + TextBox, 1 + Label ekle ve button2_Click içinde label1.Text güncelle.",explanation:"Harika! Artık gerçek `Form1.cs` sınıfı içinde birden fazla olayı aynı anda yönetebiliyorsun!"},{id:"u9-l7-e2",type:"predict",prompt:'Kullanıcı önce "Kaydet" (button1) sonra "Temizle" (button2) butonuna basarsa son durumda ekranda ne yazar?',codeSnippet:`label_text = "Boş"
label_text = "Kaydedildi"
label_text = "Temizlendi"
print(label_text)`,options:["Temizlendi","Kaydedildi","Boş","Hata verir"],correctAnswer:"Temizlendi",hint:"En son çalışan buton olayı `label_text` değerini neye eşitledi?",explanation:'İkinci buton olayı en son çalıştığı için `label_text` son değer olarak "Temizlendi" kalır!'}]},{id:"u9-l8",unitId:"unit-9",title:"Kapsamlı WinForms Kulüp Kayıt & İlerleme Uygulaması",subtitle:"TextBox, ComboBox, CheckBox, ProgressBar, ListBox ve Button bir arada!",icon:"🏆",xpReward:150,durationMin:10,conceptSummary:"Bölüm 9 Final Projesinde tüm WinForms kontrollerini tek bir kulüp kayıt ekranında birleştiriyoruz: Öğrenci adını `TextBox`tan, ekibini `ComboBox`tan, onay durumunu `CheckBox`tan okuyup `ListBox` listesine ekliyor ve kayıt doluluğunu `ProgressBar` ile gösteriyoruz!",cheatCode:`private void button1_Click(object sender, EventArgs e)
{
    string ad = textBox1.Text;
    string ekip = comboBox1.SelectedItem?.ToString() ?? "Genel";
    if (checkBox1.Checked) {
        listBox1.Items.Add("⭐ " + ad + " (" + ekip + ")");
        progressBar1.Value = 100;
    }
}`,cheatCodeByLang:{python:`ad = "Zeynep"
ekip = "Robotik"
onay = True
if onay:
    print("⭐ " + ad + " (" + ekip + ")")
    print("İlerleme: %100")`,csharp:`string ad = "Zeynep";
string ekip = "Robotik";
bool onay = true;
if (onay) {
    Console.WriteLine("⭐ " + ad + " (" + ekip + ")");
    Console.WriteLine("İlerleme: %100");
}`,javascript:`const ad = "Zeynep", ekip = "Robotik", onay = true;
if (onay) {
    console.log("⭐ " + ad + " (" + ekip + ")");
    console.log("İlerleme: %100");
}`,cpp:`string ad = "Zeynep";
string ekip = "Robotik";
bool onay = true;
if (onay) {
    cout << "* " << ad << " (" << ekip << ")" << endl;
    cout << "Ilerleme: %100" << endl;
}`},lectureSlides:[{title:"6 Kontrolü Tek Bir Kulüp Kayıt Ekranında Birleştirmek",emoji:"🏆",story:"Gerçek bir masaüstü uygulaması asla tek bir butondan ibaret değildir. Üye adını yaz (`TextBox`), kulüp birimini seç (`ComboBox`), kuralları onayla (`CheckBox`), kaydet butonuna bas (`Button`): kayıt listeye düşsün (`ListBox`) ve kayıt barı dolsun (`ProgressBar`)!",analogy:"Bir orkestra şefi gibisin: 6 farklı enstrüman (kontrol) tek bir nota kağıdından (`button1_Click`) uyum içinde çalar!",codeByLang:{python:`uyeler = []
ad = "Deniz"
ekip = "C# Masaüstü"
uyeler.append(f"{ad} [{ekip}]")
print("Kayıt:", uyeler[0], "| Doluluk: %100")`,csharp:`List<string> uyeler = new List<string>();
string ad = "Deniz";
string ekip = "C# Masaüstü";
uyeler.Add($"{ad} [{ekip}]");
Console.WriteLine($"Kayıt: {uyeler[0]} | Doluluk: %100");`,javascript:'const uyeler = [];\nconst ad = "Deniz", ekip = "C# Masaüstü";\nuyeler.push(`${ad} [${ekip}]`);\nconsole.log(`Kayıt: ${uyeler[0]} | Doluluk: %100`);',cpp:'cout << "Kayit: Deniz [C# Masaustu] | Doluluk: %100" << endl;'}}],tryItCode:{python:`kayitlar = []
ad = "Kerem"
ekip = "Oyun Geliştirme"
onayli = True
if onayli and len(ad) > 0:
    kayitlar.append(f"{ad} - {ekip}")
print("Toplam Kayıt:", len(kayitlar))
print("Son Üye:", kayitlar[-1])`,csharp:`List<string> kayitlar = new List<string>();
string ad = "Kerem";
string ekip = "Oyun Geliştirme";
bool onayli = true;
if (onayli && ad.Length > 0) {
    kayitlar.Add($"{ad} - {ekip}");
}
Console.WriteLine("Toplam Kayıt: " + kayitlar.Count);
Console.WriteLine("Son Üye: " + kayitlar[0]);`,javascript:`const kayitlar = [];
const ad = "Kerem", ekip = "Oyun Geliştirme", onayli = true;
if (onayli && ad.length > 0) {
    kayitlar.push(\`\${ad} - \${ekip}\`);
}
console.log("Toplam Kayıt:", kayitlar.length);
console.log("Son Üye:", kayitlar[0]);`,cpp:`vector<string> kayitlar;
string ad = "Kerem";
string ekip = "Oyun Gelistirme";
bool onayli = true;
if (onayli && ad.length() > 0) {
    kayitlar.push_back(ad + " - " + ekip);
}
cout << "Toplam Kayit: " << kayitlar.size() << endl;
cout << "Son Uye: " << kayitlar[0] << endl;`},faq:[{q:"Kayıt eklenirken ProgressBar değerini %100 yerine kademeli nasıl artırırım?",a:"`progressBar1.Value = Math.Min(100, listBox1.Items.Count * 20);` yazarsan her yeni üyede çubuk %20 ilerler ve %100 sınırını asla aşmaz!"}],exercises:[{id:"u9-l8-e1",type:"winforms",storyNote:"Bölüm 9 Final Projesi: Tam Kulüp Kayıt Formu!",prompt:"Araç Kutusundan forma `TextBox`, `ComboBox`, `CheckBox`, `ProgressBar`, `ListBox` ve `Button` ekle! Kodda `textBox1.Text`, `comboBox1.SelectedItem`, `checkBox1.Checked`, `listBox1.Items.Add` ve `progressBar1.Value` ifadelerinin hepsini birleştir!",winformsTask:{formTitle:"Kulüp Kayıt & İlerleme Formu",requiredControls:[{type:"TextBox",minCount:1},{type:"ComboBox",minCount:1},{type:"CheckBox",minCount:1},{type:"ProgressBar",minCount:1},{type:"ListBox",minCount:1},{type:"Button",minCount:1}],starterCode:`private void button1_Click(object sender, EventArgs e)
{
    string ad = textBox1.Text;
    string ekip = comboBox1.SelectedItem?.ToString() ?? "";
    // checkBox1.Checked kontrolü yap, listBox1.Items.Add ile ekle ve progressBar1.Value = 100 ayarla:
    
}`,mustIncludeCode:["textBox1.Text","comboBox1.SelectedItem","checkBox1.Checked","listBox1.Items.Add","progressBar1.Value"],hint:'if (checkBox1.Checked) { listBox1.Items.Add(ad + " - " + ekip); progressBar1.Value = 100; }'},hint:"6 kontrolü de (+ TextBox, + ComboBox, + CheckBox, + ProgressBar, + ListBox, + Button) eklediğinden emin ol!",explanation:"EFSANE! Tüm WinForms kontrollerini tek bir profesyonel uygulamada birleştirdin! 🎓🏆"},{id:"u9-l8-e2",type:"code",storyNote:"ProgressBar Doluluk Hesaplayıcı!",prompt:"Hazır gelen `uyeSayisi` için her üye %25 ilerleme sağlasın; ancak ProgressBar sınırı %100 olduğu için sonucu en fazla `100` olacak şekilde hesaplayıp yazdır!",starterCode:`# uyeSayisi testlerden hazır geliyor (1 üye = 25, max 100)
`,starterCodeByLang:{python:`# uyeSayisi testlerden hazır geliyor (1 üye = 25, max 100)
`,csharp:`// uyeSayisi testlerden hazır geliyor (1 üye = 25, max 100)
`,javascript:`// uyeSayisi testlerden hazır geliyor (1 üye = 25, max 100)
`,cpp:`// uyeSayisi testlerden hazır geliyor (1 üye = 25, max 100)
`},language:"csharp",tests:[{description:"uyeSayisi=2 -> 50",presetVars:{uyeSayisi:2},expectedOutput:"50"},{description:"uyeSayisi=6 -> 100 (üst sınır!)",presetVars:{uyeSayisi:6},expectedOutput:"100"},{description:"uyeSayisi=0 -> 0",presetVars:{uyeSayisi:0},expectedOutput:"0"}],hint:"C#: Console.WriteLine(Math.Min(100, uyeSayisi * 25)); | Python: print(min(100, uyeSayisi * 25))",explanation:"Tebrikler! ProgressBar taşma korumasını (clamping) da ustaca uyguladın! 🏆"}]}]}],Rd=[{id:"casual",label:"Günlük Kot",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v3/mascot/casual.png",vibe:"Kot ceket, sıcak selam — kulübün klasik havası"},{id:"present",label:"Sunum Takımı",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v3/mascot/present.png",vibe:"Siyah takım elbise — Akademi tahtası benden sorulur"},{id:"teacher",label:"Mentor Ceketi",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v3/mascot/teacher.png",vibe:"Kareli ceket & kulüp yaka kartı — birebir koçluk modu"},{id:"cool",label:"Arena Şampiyonu",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v3/mascot/cool.png",vibe:"Şapka & motorcu ceket — oyunlar ve arena kapışması"},{id:"artist",label:"Dedektif & Sanatçı",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v3/mascot/artist.png",vibe:"Bere & atkı — böcek avı ve serbest atölye ilhamı"},{id:"kis",label:"Kış Kombini",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v3/mascot/kis.png",vibe:"Bere & parka — soğuk günlerde sıcak algoritma kahvesi"},{id:"ilkbahar",label:"İlkbahar Modu",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v3/mascot/ilkbahar.png",vibe:"Taze kazak, neşeli selam — çiçek açan temiz kodlar"},{id:"yaz",label:"Yaz & Gazoz",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v3/mascot/yaz.png",vibe:"Güneş gözlüğü, sarı tişört, gazoz ve zafer işareti!"},{id:"sonbahar",label:"Sonbahar Kampüs",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v3/mascot/sonbahar.png",vibe:"Turuncu kapüşonlu & sırt çantası — hackathon yürüyüşü"}],Hd={auto:"Otomatik gardırop açık! Her sayfaya göre kombinimi ben seçeceğim. ✨",casual:"Kot ceket giyildi, kollar sıvandı! Hadi keyifli bir kod turuna çıkalım! 👋",present:"Takım elbiseyi çektim, lazer işaretçim hazır. Tahtaya herkes baksın! 🎤",teacher:'Kulüp yaka kartım takılı! Aklına takılan her "neden?" sorusuna hazırım. 🎓',cool:"Motorcu ceket üstümde, klavye ısınıyor... Arena rekorunu kırmaya geldik! 😎",artist:"Beremi taktım, büyütecim elimde. Buglar saklanacak yer arasın! 🎨🕵️",kis:"Dışarısı buz gibi ama sonsuz döngü yazarsak bilgisayar labı hemen ısınır! ❄️",ilkbahar:"Bahar geldi, temiz fonksiyonlar çiçek gibi açıyor! 🌿",yaz:"Güneş gözlükleri takıldı, soğuk gazoz açıldı! Bug sıfır, keyif yüz! ☀️✌️",sonbahar:"Turuncu kapüşonlu ve sırt çantasıyla hackathon havası tam oturdu! 🍂🎒"};function yh(u,l){if(l!=="auto")return l;switch(u){case"home":return"casual";case"academy":return"present";case"practice":case"winforms":case"arduino":case"game-robo":case"game-circuits":case"game-factory":return"teacher";case"games":case"game-bomb":case"game-tower":case"multiplayer":return"cool";case"game-bugs":case"sandbox":return"artist";default:return"casual"}}function mx(u,l){return`/keremberk8/kodarena/onizleme-ana-site-tarzi/v3/mascot/${yh(u,l)}.png`}const ec="kodarena:mascot";function kc(u){typeof window>"u"||window.dispatchEvent(new CustomEvent(ec,{detail:u}))}function yx(u){if(typeof window>"u")return()=>{};const l=s=>{const d=s;d.detail&&u(d.detail)};return window.addEventListener(ec,l),()=>window.removeEventListener(ec,l)}const of=['Duolingo baykuşu geçen hafta benden "nazikçe seri hatırlatma" dersi aldı. Bugün bir soru çöz, gözüm üstünde! 🦉👀',"Gerçek yazılımcı merdivenleri 0, 1, 2 diye sayar. 1'den sayanları hemen fark ederim!","Sonsuz döngü yazdığın gün okulun bilgisayar laboratuvarında kaloriferleri kapattılar, CPU tek başına ısıttı! 🔥💻","Kodun ilk seferde hatasız mı çalıştı? Bir dur, şüphelen... Kesin bir şeyleri kaydetmeyi unuttun! 😅","Serini bozarsan yarın kulüp toplantısında tahtaya 100 kere noktalı virgül çizdiririm, benden söylemesi!","Unutma: Bug (böcek) çıkmayan kod yoktur, henüz yeterince test edilmemiş kod vardır. 🪲",'Kafana "Bu neden böyle?" diye bir soru takıldıysa bana tıkla! Ezber yok, mantık var.',"Kahvem soğudu ama algoritman hâlâ sıcacık! Hadi bir tur daha çözelim. ☕⚡","Bilgisayar aslında süper hızlı ama biraz saf bir arkadaş: Ne demek istediğini değil, tam yazdığını yapar!","Bir yazılımcının en iyi arkadaşı lastik ördektir... Ama KODARENA'da bizzat ben varım! 🦆👉🧑‍🏫",'Hata mesajları sana kızmıyor, sadece "Kanka 4. satıra bir baksana" diye fısıldıyor.',"Ekrana boş boş bakma taktiği bazen işe yarar ama bana sormak 10 kat daha hızlı! 💬",'Kod yazarken en tehlikeli cümle: "Dur şu çalışan yeri biraz güzelleştireyim..." 😂',"CTRL+C ve CTRL+V güzel ama önce ne kopyaladığını anlamak kulübün 1. kuralı!","Gece 2'de bulamadığın bug, sabah kahvaltıda ekmek sürerken bir anda aklına gelir. Bilimsel gerçek!","Kodun çalışmıyorsa üzülme, NASA'nın roket yazılımları bile testte patlıyor. Önemli olan logları okumak! 🚀","Aferimm aslanıımm! Kod yağ gibi aktı, kulüp gurur duyuyor! 👏🔥","Bu hızla giderseniz kulüp çıkışı size lahmacun ısmarlayacağım! 🫓🍋","Biz bir aileyiz oıfsdhs — bug varsa hep beraber avlarız! 🤝😄","Cips kola getirdim, abur cubur getirdim! Hadi 10 dakika daha kodlayalım! 🥤🍟"],px={home:["Hoş geldin şampiyon! Bugün XP barını doldurmadan kapıdan çıkmak yok, anlaşalım. 👋✨","Yeni sekme açıp video izlemek yerine KODARENA'ya geldin... İşte kulüp ruhu bu!","Günlük hedefin seni bekliyor! 5 dakikalık bir Akademi dersi bile beynine seviye atlatır. 🧠⚡","Gardırobuma baktın mı? İstersen beni yazlık gözlük ve gazozla bile dolaştırabilirsin! 👔","Hangi dille devam ediyoruz? Python, C#, JS, C++... Dördünde de yanındayım!"],academy:['Takım elbisemi çektim, tahta hazır! Anlamadığın yerde "Bu neden böyle?" diye sor, çekinme. 🎓',"Akademide acele yok: Önce mantığı kap, sonra kod parmaklarından kendiliğinden akar!","Her slaytın altında minik tuzaklar ve gerçek hayat örnekleri var. Gözünü dört aç!","Ders bitince XP yağmuru başlıyor! Notlarını aklında tut, birazdan pratikte lazım olacak. 📚✨","Kod okuma sanatı, kod yazma kadar önemlidir. Satır satır RAM'de ne oluyor hayal et!"],winforms:["C# Form Stüdyosu açıldı! Buton, TextBox ve OOP sınıflarıyla gerçek masaüstü uygulaması kuruyoruz! 🖥️","E-Okul, Kantin POS veya Hesap Makinesi — formdaki araçları sürükle, C# kodunu yaz ve çalıştır!"],arduino:["Arduino Uno & Elektronik Lab açıldı! Laptop veya gerçek kart olmadan devre kurup test edebilirsin! 🔌","LED yak, buton oku, sensörü kaydır, LCD ekrana yaz — tam kulüp atölyesi burası! ⚡"],practice:["Kendini Dene arenasına hoş geldin! Burada kopya yok, saf algoritma kasları çalışıyor! 💪","Testlerden biri kırmızı mı yandı? Harika! En iyi öğrenme tam o kırmızı satırda başlar.","Sınır durumlarını (edge case) unutma: Ya girdi 0 ise? Ya liste boşsa? 🤔","Önce kağıt-kalem gibi kafanda 3 adım planla, sonra klavyeye bas. Hız oradan gelir!","Seviye tespit ya da günlük meydan okuma... Çözdüğün her problem yeni bir süper güç! 🎯"],games:["Oyun merkezi açıldı! Hem eğlenip hem algoritma refleksi kasmaya var mısın? 🎮🔥","Kulüp rekorları kırılmak için vardır. Hangisinden başlıyoruz, kaptan?","Bomba imha, Mars robotu, devreler, böcek avı... Bir kodlama kulübü daha ne ister!","Yıldızları topla, rozetleri diz! Motorcu ceketimi boşuna giymedim. 😎"],"game-bomb":["TİK-TAK! Süre akıyor ama panik yok: Soğukkanlı okuyan kodu saniyede çözer! 💣⏱️","Kırmızı kabloyu değil, doğru çıktıyı kes! Yanlış cevapta ben bile zıplıyorum!","Bomba imha uzmanları önce `if` koşuluna, sonra döngü sayacına bakar. Bol şans!"],"game-robo":["Mars robotuna komut verirken sağını solunu karıştırma, yoksa kratere park ederiz! 🤖🪐","Aynı hareketi 4 kere yazmak yerine döngü kullan; hem yakıttan hem satırdan tasarruf!","Robotun gözünden bak: Her adım bir komut, her köşe bir dönüş açısı!"],"game-circuits":["AND kapısı cimridir: İkisi de 1 olmadan sinyal vermez! OR ise misafirperverdir. ⚡🔌","Bilgisayarın içindeki milyarlarca transistör işte bu mantık kapılarından oluşuyor!","XOR kapısı ikiz sevmez: Girdiler farklıysa 1, aynıysa 0 çıkarır. Aklında tut!"],"game-bugs":["Dedektif beremi taktım! İpuçları hata satırında gizli, böceği kıskıvrak yakalayalım. 🕵️🪲","En sinsi buglar tek bir `=` işareti ya da 1 eksik/fazla indeks yüzünden çıkar!","Kodun suç mahalline hoş geldin. Şüpheli satırı bul, kelepçeyi tak!"],"game-factory":["Veri bandı dönüyor! Filtrele, dönüştür, paketle — tam bir veri mühendisi gibi! 🏭📦","Fabrikada her veri kutusu sırayla geçer. Doğru koşulu koy, hatalı ürünleri ayıkla!"],"game-tower":["Kod Kalesi kuşatma altında! Üzerimize yürüyen canavarlara kodunla doğru kuleyi ateşle! 🏰⚔️","Zırhlıya topçu, hızlıya buz kulesi — doğru if/else yazan kaleyi kurtarır!"],multiplayer:["Çok oyunculu arena! Klavye mekanikse komşulara şimdiden özür dile, hız kapışması başlıyor! ⚔️⌨️","Botlar iddialı konuşuyor ama benim öğrencim onları tek fonksiyonda geçer! 🏆","Hız kadar doğruluk da önemli: Acele edip noktalı virgül kaçıran çok kişi gördüm!"],sandbox:["Çalışma Odası senin laboratuvarın! İster hızlı simülatörde ister gerçek derleyicide deney yap! 💻","Bozmaktan korkma! Sandbox bunun için var: Deneme-yanılma en güçlü öğretmendir.","C#, Python veya C++ ile bir algoritma yazıp değişkenleri sağdaki tablodan canlı izle! 🔍"],github:["GitHub Stüdyosu açıldı! Kullanıcı adını yazıp repolarını getir ya da bir proje linki yapıştır.","Karmaşık görünen bir repoyu dosya dosya birlikte inceleyip sade Türkçe ile çözelim."],advisor:["Hangi konuda pratik yapmak istersin? Önce olayın mantığını anlatıp sonra Arduino, C# veya Python ödevini adım adım hazırlayalım!","Konu boş bıraksan bile seviyene göre tam sana uygun bir kulüp projesi seçerim."],leaderboard:["Sıralama panosu ateş alıyor! Her oyun skoru, ders ve seviye doğrudan puanına ekleniyor! 🏆","Arkadaşını davet et, bakalım bugün zirveye kim oturacak? Birinciye lahmacun sözüm var! 🫓🔥"],admin:["Baş Admin Komuta Merkezi aktif! Buradan üyeleri, duyuruları ve kulüp görevlerini yönetebilirsin. 👑🛡️"],settings:["Ayarlar açıldı! Tema tonu, yazı boyutu, AI anahtarı, ses ve maskot her şey elinin altında. ⚙️✨"],community:["Kulüp Duyuru & Kod Panosu! Baş Admin duyurularını ve paylaşılan kodları buradan takip edebilirsin. 📋"],dm:["Özel Mesajlar! Kulüp arkadaşlarına birebir yazılı, kodlu veya sesli mesaj gönderebilirsin. ✉️"]},ac={python:["Python'da süslü parantez yok ama 1 boşluk fazla koyarsan IndentationError sana sert bakar! 🐍📏","Python o kadar okunaklı ki bazen İngilizce paragraf mı okuyorum kod mu yazıyorum şaşırıyorum!","Python'da Tab ile Space'i karıştıranlar için ayrı bir disiplin kurulu var, dikkat! 😂","Unutma: Python'da `range(1, 5)` 5'i dahil etmez, kapıda bırakır!"],csharp:["C# yazarken satır sonuna `;` koymayı unuttuğun an derleyici dramatik bir şiir yazar! 🟣;","C# ve Unity ikilisiyle kendi 3D oyununu yapmaya sadece birkaç `class` uzaktasın! 🎮",'C# tip güvenliğini sever: `int` kutusuna `"merhaba"` koymaya kalkarsan anında kırmızı kart!',"C#'ta `Console.WriteLine` uzun geliyorsa parmakların yakında otomatik pilotta yazmaya başlar!"],javascript:['JavaScript\'te `"5" + 1` sonucu `"51"`, ama `"5" - 1` sonucu `4` çıkar... JS\'in şakacı ruhu işte! ⚡😂','JavaScript\'te `==` yerine hep `===` kullan; yoksa `0 == ""` doğru çıkınca şok olursun!',"İnternette tıkladığın neredeyse her butonun arkasında JavaScript var — KODARENA bile! 🌐","JavaScript'te `let` ve `const` varken eski `var`ı müzeye kaldırdık, aklında olsun!"],cpp:["C++ öyle hızlı ki kodun daha sen Enter'a basarken yarısını çalıştırmış gibi hissettirir! 🔵🚀","C++'ta noktalı virgülü unutunca derleyici 47 satır hata basar, korkma sadece 1 karakter eksik!","TÜBİTAK Bilgisayar Olimpiyatları'nın kralı C++! `cout <<` oklarının yönünü şaşırma yeter.","C++ sana arabanın kaputunu tamamen açar: Büyük güç, büyük sorumluluk (ve bazen Segmentation Fault)!"],java:[`Java: "Bir kere yaz, her yerde çalıştır!" Android dünyasının ve OOP'nin köklü şampiyonu! ☕`,"Java'da `System.out.println` yazarken parmaklar biraz uzar ama OOP disiplini taş gibidir!","Java ve C# kuzen gibidir: Birini bilen diğerini 2 günde söker! ☕🟣"],typescript:["TypeScript, JavaScript'in kask ve dizlik takmış hâli: Daha kodu çalıştırmadan tip hatalarını yakalar! 🔷","TypeScript'te `: number` veya `: string` yazınca hem editör sana yardım eder hem buglar kaçar!","Büyük web projelerinde ve React'te TypeScript artık standart. Süper tercih! 🚀"]},uf={celebrate:["Aferimm aslanıımm! İşte bu! Kulüp şeref tablosuna adını altın harflerle yazdırıyorsun! 🎉🏆","BOOOM! Bu hızla giderseniz size lahmacun ısmarlayacağım! 🔥🫓","Biz bir aileyiz oıfsdhs! Beynindeki nöronlar şu an fiber optik gibi parlıyor! ⚡✨","Tam isabet! Cips kola getirdim, hak ettin! 👏🥤"],happy:["Aferimm aslanıımm! Küçük adımlar büyük yazılımcılar yaratır. 😊✨","Cips kola getirdim, abur cubur getirdim! İşte bu enerjiyle devam! 🍟🥤","Temiz iş çıkardın! Biz bir aileyiz oıfsdhs, kodun şiir gibi akıyor. 🌟"],oops:["Hoop, minik bir tökezleme! Sorun değil, her usta bu hatayı en az 10 kez yaptı. 💪","Ufak bir bug yakaladık! İstersen hatayı bana sor, 5 saniyede röntgenini çekelim. 🩺","Ah be, kıl payı kaçtı! Derin bir nefes al, satır satır tekrar bak — çözeceksin!","Hata almak başarısızlık değil, bilgisayarın sana verdiği ücretsiz ipucudur! 🔍"],thinking:["Hmm, güzel bir soru bu... Dur gözlüklerimi düzelteyim, derinlere iniyoruz! 🤓",'Bunu sorduğuna çok sevindim! İyi yazılımcılar hep "neden?" diye sorar.'],wave:["Selamlar! Kod Hoca görev başında. Bir sorunun olursa ben sağ alt köşedeyim! 👋","Hey, merhaba! Bugün hangi algoritmayı fethediyoruz? 🚀"],cool:["Güneş gözlükleri takıldı, klavye hazır. Şimdi şov zamanı! 😎⚡","Sakin ol, bu bölümü gözümüz kapalı (ama noktalı virgülleri unutmadan) geçeriz!"]};let Us="";const Ud=["Aferimm aslanıımm! Ekrana boş boş bakma, 1 satır kod yaz da şenlenelim! ⚡","Cips kola getirdim, abur cubur getirdim! Bugün kulüpte 10 dakika kodlayalım mı? 🥤🍟","Bu hızla giderseniz kulüp çıkışı size lahmacun ısmarlayacağım, hadi bir soru çöz! 🫓🔥","Biz bir aileyiz oıfsdhs — takıldığın yer varsa çekinme, alttan bana yaz! 🤝💻","Bugün noktalı virgül (`;`) unutmadın değil mi? Gözüm üstünde! 🔍😜","Arada çıkıp motivasyon veriyorum: 10 dakikalık pratik, 2 saatlik video izlemekten iyidir! 🚀",'Takıldığın yer varsa sağ alttan tıkla, "Bu neden böyle?" diye sor — hiç çekinme! 💡',"Arduino’da LED yakmadıysan ya da C#’ta buton koymadıysan gün bitmiş sayılmaz! ⚙️✨","İpucu: Bir bug 15 dakikada çözülmüyorsa 2 dakika su içip geri gel — çözüm ekrana kendi gelir! ☕🧠","Kodun çalışmıyorsa üzülme; bilgisayar senin yazdığını harfiyen yapıyor, sadece ne istediğini yanlış anladı! 😂","AlgoLeague sorularından bir tane çözsen var ya, kulüpte efsane olursun! 🏆🔥"];function kx(u){var h,A;const l=(A=ac[u])==null?void 0:A[Math.floor(Math.random()*(((h=ac[u])==null?void 0:h.length)||1))],s=l?[...Ud,l]:Ud,d=s.filter(B=>B!==Us),y=d.length>0?d:s,p=y[Math.floor(Math.random()*y.length)]??Ud[0];return Us=p,p}function Ji(u,l,s){const d=[];s&&s!=="idle"&&uf[s]?d.push(...uf[s]):(d.push(...px[u]??[]),d.push(...ac[l]??[]),d.push(...of));const y=d.filter(A=>A!==Us),p=y.length>0?y:d,h=p[Math.floor(Math.random()*p.length)]??of[0];return Us=h,h}const df=["Naber Hoca! 👋","C# Hesap Makinesi nasıl yapılır?","E-Okul & OOP (class) mantığı nedir?","Neden = yerine == kullanıyoruz?","İndeksler neden 0'dan başlıyor?","return ile print arasındaki fark ne?","Python mı C# mı öğrenmeliyim?","Nasıl başlamalıyım, oyun önerir misin?"];function Xt(u){return u.replace(/İ/g,"i").replace(/I/g,"i").toLowerCase().replace(/ç/g,"c").replace(/ğ/g,"g").replace(/ı/g,"i").replace(/ö/g,"o").replace(/ş/g,"s").replace(/ü/g,"u").replace(/[’'`"]/g," ").replace(/\s+/g," ").trim()}const fx=[{id:"err_indentation",triggers:["indentationerror","unexpected indent","expected an indented block","girinti hatasi","girinti"],answer:'**IndentationError (Girinti Hatası):** Python, süslü parantez `{ }` kullanmadığı için hangi satırların `if`, `for` veya `def` bloğunun içinde olduğunu **satır başındaki boşluklardan** anlar. Bir satır 4 boşluk, diğeri 3 boşluk ya da Tab+Space karışık olursa Python "Bu satır nereye ait?" diye şaşırır.\n\n**Çözüm:** `:` koyduğun satırdan sonra tüm alt satırları aynı miktarda (standart **4 boşluk**) içeri al.',analogy:"Defterde alt başlık açtığında maddeleri aynı hizadan yazmak gibi: Bir madde çok içeride, diğeri dışarıda kalırsa öğretmen hangisinin alt madde olduğunu anlayamaz.",codeByLang:{python:`# YANLIŞ:
if puan >= 50:
print("Geçtin!")  # Girinti yok!

# DOĞRU:
if puan >= 50:
    print("Geçtin!")  # 4 boşluk içeride`,csharp:`// C# girintiye değil { } süslü paranteze bakar,
// ama okunaklılık için 4 boşluk girinti kuraldır!
if (puan >= 50)
{
    Console.WriteLine("Geçtin!");
}`,javascript:`// JS blokları { } ile belirler, girinti okunaklılık içindir:
if (puan >= 50) {
  console.log("Geçtin!");
}`,cpp:`// C++ blokları { } ile belirler:
if (puan >= 50) {
    cout << "Gectin!" << endl;
}`},followUps:["Neden C# ve C++'ta noktalı virgül ve süslü parantez var?","if, elif ve else nasıl çalışır?","Kodum çalışmıyor, hata ayıklama nasıl yapılır?"]},{id:"err_semicolon",triggers:["cs1002","expected ';'","expected ;","noktali virgul","missing ;","before } token"],answer:"**Eksik Noktalı Virgül (`;`) Hatası:** C#, C++ ve (çoğunlukla) JavaScript'te derleyici bir komutun nerede bittiğini **satır sonundan değil, `;` işaretinden** anlar. Çünkü bu dillerde tek bir komutu 3 satıra bölebilirsin. `;` unutunca derleyici alt satırı da aynı cümle sanır ve kafası karışır!\n\n**İpucu:** Hata 8. satırda görünüyorsa, unutulan `;` genelde **7. satırın sonunda** saklanıyordur.",analogy:'Türkçede cümle sonuna nokta koymadan konuşmak gibi: "Okula gittim eve geldim yemek yedim" derken bilgisayar nefessiz kalır.',codeByLang:{python:`# Python satır sonunu otomatik bitiş sayar, ; gerekmez!
ad = "KodArena"
print(ad)`,csharp:`// YANLIŞ: string ad = "KodArena"  <-- ; eksik!
// DOĞRU:
string ad = "KodArena";
Console.WriteLine(ad);`,javascript:`// JS otomatik eklemeye çalışsa da ; koymak en temiz alışkanlıktır:
const ad = "KodArena";
console.log(ad);`,cpp:`// YANLIŞ: int x = 5  <-- ; eksik!
// DOĞRU:
int x = 5;
cout << x << endl;`},followUps:["Neden C# ve C++'ta noktalı virgül ve süslü parantez var?","SyntaxError neden olur?","C#'ta neden int/string yazıyoruz?"]},{id:"err_syntax",triggers:["syntaxerror","unexpected token","invalid syntax","soz dizimi hatasi","eol while scanning","unterminated string"],answer:"**SyntaxError (Söz Dizimi Hatası):** Kodun daha çalışmaya başlamadan yazım kuralına takıldı! En sık 4 sebebi şunlardır:\n1. Açılan tırnak `\"` veya parantez `(` kapatılmamıştır.\n2. Python'da `if`, `for`, `def` sonuna `:` unutulmuştur.\n3. Koşulda `==` yerine tek `=` yazılmıştır.\n4. Anahtar kelimeler (`print`, `while`, `return`) yanlış hecelenmiştir.",analogy:'Birine mesaj atarken harfleri karıştırıp "Mrehaba naslsn" yazarsan insan anlar; ama bilgisayar çok katı bir edebiyat öğretmeni gibidir, tek eksik tırnakta kırmızı kalemi çıkarır.',codeByLang:{python:`# YANLIŞ: if x = 5  (tek = ve : eksik!)
# DOĞRU:
x = 5
if x == 5:
    print("Tam isabet!")`,csharp:`// YANLIŞ: if (x == 5 {  <-- parantez kapanmadı!
// DOĞRU:
int x = 5;
if (x == 5)
{
    Console.WriteLine("Tam isabet!");
}`,javascript:`// YANLIŞ: console.log("Merhaba)  <-- tırnak kapanmadı!
// DOĞRU:
const x = 5;
if (x === 5) {
  console.log("Tam isabet!");
}`,cpp:`// YANLIŞ: cout << "Merhaba << endl;
// DOĞRU:
int x = 5;
if (x == 5) {
    cout << "Tam isabet!" << endl;
}`},followUps:["Neden = yerine == kullanıyoruz?","Kodum çalışmıyor, hata ayıklama nasıl yapılır?","Neden C# ve C++'ta noktalı virgül ve süslü parantez var?"]},{id:"err_index",triggers:["indexerror","indexoutofrange","out of range","out of bounds","arrayindexoutofbounds","indeks hatasi"],answer:"**IndexError / IndexOutOfRange (Sınır Dışı İndeks):** Bir listede veya dizide **olmayan bir sıraya** ulaşmaya çalıştın! İndeksler `0`'dan başladığı için 3 elemanlı bir listenin geçerli indeksleri `0, 1, 2`'dir — `3` numaralı kutu yoktur!\n\n**Altın Kural:** Son elemanın indeksi her zaman `uzunluk - 1`'dir.",analogy:'Apartmanda 0, 1, 2. katlar varken asansörde 3. kata basıp "Kapı niye açılmıyor?" demek gibi!',codeByLang:{python:`renkler = ["mavi", "mor", "yeşil"]  # uzunluk = 3
# renkler[3] -> IndexError!
print(renkler[2])   # "yeşil" (son eleman)
print(renkler[-1])  # Python kısayolu: son eleman!`,csharp:`string[] renkler = { "mavi", "mor", "yeşil" };
// renkler[3] -> IndexOutOfRangeException!
Console.WriteLine(renkler[renkler.Length - 1]); // "yeşil"`,javascript:`const renkler = ["mavi", "mor", "yeşil"];
// renkler[3] hata fırlatmaz ama undefined döner!
console.log(renkler[renkler.length - 1]); // "yeşil"`,cpp:`vector<string> renkler = {"mavi", "mor", "yesil"};
// renkler.at(3) -> out_of_range hatası!
cout << renkler[renkler.size() - 1] << endl;`},followUps:["İndeksler neden 0'dan başlıyor?","range(1, 5) neden 5'i dahil etmiyor?","Liste ve dizi nasıl çalışır?"]},{id:"err_name",triggers:["nameerror","is not defined","referenceerror","does not exist in the current context","was not declared","tanimli degil"],answer:"**NameError / ReferenceError (Tanımsız İsim):** Bilgisayar yazdığın değişken ya da fonksiyon adını hafızasında bulamadı! Genellikle 3 sebebi vardır:\n1. Değişkeni tanımlamadan önce kullanmışsındır (yukarıdan aşağı okunur).\n2. Büyük/küçük harf farkı vardır (`skor` ile `Skor` bambaşka iki değişkendir!).\n3. Bir fonksiyonun içindeki yerel (local) değişkene dışarıdan erişmeye çalışmışsındır.",analogy:'Sınıfta "Ahmet tahtaya gelsin" diyorsun ama sınıfta sadece "ahmet" yok, "Mehmet" var — bilgisayar kimseyi çağıramıyor!',codeByLang:{python:`# YANLIŞ: print(puan) -> puan henüz tanımlanmadı!
puan = 100
print(puan)  # DOĞRU (küçük harfe dikkat!)`,csharp:`int puan = 100;
// Console.WriteLine(Puan); -> Hata! Büyük P farklıdır.
Console.WriteLine(puan); // DOĞRU`,javascript:`let puan = 100;
// console.log(Puan); -> ReferenceError!
console.log(puan); // DOĞRU`,cpp:`int puan = 100;
// cout << Puan; -> Hata!
cout << puan << endl;`},followUps:["Yerel (local) ve global değişken farkı (scope) ne?","Değişken nedir ve RAM'de nasıl saklanır?","Kodum çalışmıyor, hata ayıklama nasıl yapılır?"]},{id:"err_type",triggers:["typeerror","cannot convert","cannot implicitly convert","can only concatenate str","unsupported operand","tip hatasi","nan"],answer:'**TypeError (Veri Tipi Uyuşmazlığı):** Farklı tipteki iki veriyi birbiriyle uyumsuz bir işleme soktun! En klasik örnek: `"Yaşım: " + 15` (bir metinle bir sayıyı doğrudan toplamaya çalışmak) veya `input()` ile gelen metni sayıya çevirmeden çarpmak/karşılaştırmak.\n\n**Çözüm:** İşlemden önce veriyi doğru tipe dönüştür (`int()`, `str()`, `int.Parse()`, `Number()`).',analogy:'Elma ile kilometreyi toplamaya çalışmak gibi: "3 elma + 5 kilometre kaç eder?" Bilgisayar da haklı olarak itiraz ediyor!',codeByLang:{python:`yas = 16
# "Yaşım: " + yas  -> TypeError!
print("Yaşım: " + str(yas))  # Dönüştürerek
print(f"Yaşım: {yas}")       # En temiz yol: f-string!`,csharp:`string girdi = "16";
int yas = int.Parse(girdi); // Metni sayıya çevir!
Console.WriteLine($"Seneye {yas + 1} olacaksın!");`,javascript:'const girdi = "16";\nconst yas = Number(girdi); // "16" + 1 = "161" tuzağından kurtul!\nconsole.log(`Seneye ${yas + 1} olacaksın!`);',cpp:`string girdi = "16";
int yas = stoi(girdi); // string to int
cout << "Seneye " << yas + 1 << endl;`},followUps:["C#'ta neden int/string yazıyoruz?","input() neden her zaman metin (string) döndürür?","Veri tipleri ve tip dönüşümü nasıl çalışır?"]},{id:"err_zero_div",triggers:["zerodivisionerror","dividebyzero","division by zero","sifira bolme","0 a bolme"],answer:"**ZeroDivisionError (Sıfıra Bölme Hatası):** Matematikte olduğu gibi bilgisayarlarda da bir sayıyı `0`'a bölmek tanımsızdır! Genelde ortalama alırken listenin boş olması (`toplam / len(liste)`) veya kullanıcıdan `0` gelmesi yüzünden patlar.\n\n**Çözüm:** Bölmeden önce `if bolen != 0:` diye kontrol koy!",analogy:"8 dilim pizzayı 0 arkadaşına eşit paylaştırmaya çalışmak gibi... Paylaşacak kimse yok, işlem sonsuza gidiyor!",codeByLang:{python:`notlar = []
if len(notlar) > 0:
    print(sum(notlar) / len(notlar))
else:
    print("Henüz not girilmedi!")`,csharp:`int bolen = 0;
if (bolen != 0)
    Console.WriteLine(100 / bolen);
else
    Console.WriteLine("Sıfıra bölünemez!");`,javascript:`// Dikkat: JS 10 / 0 için Infinity döner, hata atmaz!
const bolen = 0;
console.log(bolen !== 0 ? 100 / bolen : "Sıfıra bölünemez!");`,cpp:`int bolen = 0;
if (bolen != 0) cout << 100 / bolen << endl;
else cout << "Sifira bolunemez!" << endl;`},followUps:["try/except ile hata yakalama nasıl yapılır?","if, elif ve else nasıl çalışır?","% (mod) ve // (tam bölme) ne işe yarar?"]},{id:"err_null",triggers:["nullreferenceexception","nonetype","cannot read properties of undefined","cannot read properties of null","segfault","segmentation fault","nullptr","null / none hatasi","none hatasi"],answer:"**Null / None / Undefined Hatası:** İçi **boş** olan bir kutunun üstünde işlem yapmaya çalıştın! Örneğin bir fonksiyon `return` etmeyi unuttuğu için `None` döndürdü ya da aradığın nesne bulunamadı (`null`), sen de onun `.length` / `.ToUpper()` özelliğini çağırdın.\n\n**Çözüm:** İşlem yapmadan önce değerin boş olmadığını kontrol et ve fonksiyonunun gerçekten `return` yaptığından emin ol!",analogy:'Boş bir kalem kutusunun içinden "kırmızı kalemin kapağını aç" demek gibi — ortada kalem yok ki kapağı olsun!',codeByLang:{python:`isim = None
if isim is not None:
    print(isim.upper())
else:
    print("İsim henüz girilmemiş.")`,csharp:`string? isim = null;
Console.WriteLine(isim?.ToUpper() ?? "İsimsiz Kahraman");`,javascript:`const kullanici = null;
// Optional chaining (?.) hayat kurtarır!
console.log(kullanici?.ad ?? "Misafir");`,cpp:`int* ptr = nullptr;
if (ptr != nullptr) {
    cout << *ptr << endl;
}`},followUps:["None, null ve undefined arasındaki fark ne?","return ile print arasındaki fark ne?","try/except ile hata yakalama nasıl yapılır?"]},{id:"err_value",triggers:["valueerror","formatexception","invalid literal for int","deger hatasi"],answer:'**ValueError / FormatException (Geçersiz Değer):** Veri tipi doğru ama **içeriği** dönüştürülemiyor! Örneğin `int("merhaba")` dediğinde `"merhaba"` bir metindir ama içinde sayı yoktur, bu yüzden bilgisayar onu tam sayıya çeviremez.\n\n**Çözüm:** Dönüştürmeden önce kullanıcının gerçekten rakam girdiğini kontrol et (`.isdigit()` veya `try/except`).',analogy:"Bozuk para makinesine plastik jeton atmak gibi: Şekli para gibi yuvarlak (`string`) ama gerçek para (`int`) değil, makine reddediyor!",codeByLang:{python:`girdi = "42a"
if girdi.isdigit():
    sayi = int(girdi)
else:
    print("Sadece rakam gir lütfen!")`,csharp:`if (int.TryParse("42a", out int sayi))
    Console.WriteLine(sayi);
else
    Console.WriteLine("Geçerli bir tam sayı değil!");`,javascript:`const sayi = Number("42a");
if (Number.isNaN(sayi)) console.log("Geçerli bir sayı değil!");`,cpp:`try { int s = stoi("42a"); }
catch (const invalid_argument&) { cout << "Gecersiz sayi!" << endl; }`},followUps:["try/except ile hata yakalama nasıl yapılır?","input() neden her zaman metin (string) döndürür?","Veri tipleri ve tip dönüşümü nasıl çalışır?"]},{id:"err_key",triggers:["keyerror","keynotfoundexception","anahtar bulunamadi"],answer:'**KeyError / KeyNotFoundException:** Bir sözlükte (`dict` / `Dictionary`) **var olmayan bir anahtarı** köşeli parantezle (`notlar["Ali"]`) okumaya çalıştın!\n\n**Güvenli Çözüm:** Python\'da `sozluk.get("Ali", 0)`, C#\'ta `TryGetValue` kullanırsan anahtar yoksa program çökmez, varsayılan değeri verir!',analogy:"Telefon rehberinde kayıtlı olmayan birinin numarasını zorla aramaya çalışmak gibi — önce rehberde var mı diye bakmak en güvenlisi!",codeByLang:{python:`notlar = {"Ada": 98}
# notlar["Ali"] -> KeyError!
print(notlar.get("Ali", "Henüz notu yok"))`,csharp:`var notlar = new Dictionary<string, int> { ["Ada"] = 98 };
notlar.TryGetValue("Ali", out int notu);`,javascript:`const notlar = { Ada: 98 };
console.log(notlar["Ali"] ?? "Henüz notu yok");`,cpp:`unordered_map<string, int> notlar = {{"Ada", 98}};
if (notlar.count("Ali")) cout << notlar["Ali"];`},followUps:["Sözlük (dict / map) neden çok hızlı?","try/except ile hata yakalama nasıl yapılır?","None, null ve undefined arasındaki fark ne?"]},{id:"err_recursion",triggers:["recursionerror","maximum recursion depth","stackoverflow","maximum call stack","stack overflow"],answer:"**Stack Overflow / RecursionError:** Özyinelemeli (kendi kendini çağıran) fonksiyonun **durma koşuluna (base case)** hiç ulaşamamış! Her çağrı RAM'deki yığına (Call Stack) yeni bir kat ekler; bina tavana çarpınca program güvenlik için kendini durdurur.",analogy:'İki aynayı karşılıklı tuttuğunda görüntünün sonsuza kadar küçülüp gitmesi gibi — bir yerde "dur!" diyen taban koşulu şart!',codeByLang:{python:`def geri_say(n):
    if n <= 0:      # DURMA KOŞULU (Base case)!
        print("Fırlat! 🚀")
        return
    print(n)
    geri_say(n - 1) # Problemi küçült!`,csharp:`void GeriSay(int n)
{
    if (n <= 0) { Console.WriteLine("Fırlat!"); return; }
    Console.WriteLine(n);
    GeriSay(n - 1);
}`,javascript:`function geriSay(n) {
  if (n <= 0) { console.log("Fırlat!"); return; }
  console.log(n);
  geriSay(n - 1);
}`,cpp:`void geriSay(int n) {
    if (n <= 0) { cout << "Firlat!" << endl; return; }
    cout << n << endl;
    geriSay(n - 1);
}`},followUps:["Özyineleme (recursion) nasıl çalışır?","Sonsuz döngü neden olur?","Stack (yığın) ve Queue (kuyruk) nedir?"]}],cf=[{id:"assign_vs_equal",keywords:["esittir","atama","karsilastirma","tek esittir","cift esittir","uc esittir"],phrases:["= yerine ==","= ile ==","neden ==","neden ===","esitlik kontrolu"],symbols:["==","===","!="],answer:'Programlamada **iki farklı iş** vardır ve bilgisayarın hangisini kastettiğini net bilmesi gerekir:\n• Tek **`=` (Atama):** "Sağdaki değeri soldaki kutuya koy!" demektir (`x = 5`).\n• Çift **`==` (Karşılaştırma):** "Bu ikisi birbirine eşit mi?" sorusudur, `True` ya da `False` cevabı verir.\n\n**JavaScript ekstra notu:** JS\'de `===` (üç eşittir) hem değere hem veri tipine bakar (`5 === "5"` -> `false`), o yüzden JS\'de hep `===` tercih edilir!',analogy:'Tek `=` bir emirdir: "Kupanın içine çay koy." Çift `==` ise bir sorudur: "Kupanın içinde çay mı var?" İkisi aynı sembol olsaydı bilgisayar emir mi soru mu ayırt edemezdi!',codeByLang:{python:`can = 3            # ATAMA: can kutusuna 3 koy
if can == 0:       # KARŞILAŞTIRMA: can sıfıra eşit mi?
    print("Oyun bitti!")`,csharp:`int can = 3;       // ATAMA
if (can == 0)      // KARŞILAŞTIRMA
{
    Console.WriteLine("Oyun bitti!");
}`,javascript:`let can = 3;       // ATAMA
if (can === 0) {   // SIKI KARŞILAŞTIRMA (değer + tip)
  console.log("Oyun bitti!");
}`,cpp:`int can = 3;       // ATAMA
if (can == 0) {    // KARŞILAŞTIRMA
    cout << "Oyun bitti!" << endl;
}`},followUps:["if, elif ve else nasıl çalışır?","and, or, not mantıksal operatörleri nasıl çalışır?","Değişken nedir ve RAM'de nasıl saklanır?"]},{id:"zero_indexing",keywords:["indeks","index","sifirdan","0 dan","basliyor","neden 0","ilk eleman"],phrases:["indeksler neden 0","neden sifirdan","0 dan baslar","0 dan basliyor"],answer:"İndeksler **sıra numarası değil, başlangıçtan uzaklık (offset)** olduğu için `0`'dan başlar! Bir liste RAM'de yan yana duran kutular gibidir. Bilgisayar ilk kutunun adresini bilir:\n• İlk kutuya gitmek için **0 adım** ilerler → indeks `0`\n• İkinci kutuya gitmek için **1 adım** ilerler → indeks `1`\n\nBu tasarım 1970'lerde C diliyle bellek adreslerini `baslangic + i * boyut` formülüyle şimşek hızında hesaplamak için seçildi ve neredeyse tüm modern dillere miras kaldı!",analogy:"Avrupa'daki ve Türkiye'deki binaların **Zemin Kat (0. kat)** mantığı gibi! Kapıdan girdiğinde 0 merdiven çıktığın için 0. kattasın; 1 kat çıkınca 1. kata ulaşırsın.",codeByLang:{python:`takim = ["Ada", "Kerem", "Ece"]
print(takim[0])  # "Ada"   (başlangıçtan 0 adım)
print(takim[1])  # "Kerem" (başlangıçtan 1 adım)
print(takim[-1]) # "Ece"   (sondan ilk eleman!)`,csharp:`string[] takim = { "Ada", "Kerem", "Ece" };
Console.WriteLine(takim[0]); // "Ada"
Console.WriteLine(takim[2]); // "Ece" (son: Length - 1)`,javascript:`const takim = ["Ada", "Kerem", "Ece"];
console.log(takim[0]); // "Ada"
console.log(takim[2]); // "Ece"`,cpp:`vector<string> takim = {"Ada", "Kerem", "Ece"};
cout << takim[0] << endl; // "Ada"
cout << takim[2] << endl; // "Ece"`},followUps:["range(1, 5) neden 5'i dahil etmiyor?","IndexError hatası neden olur?","Liste ve dizi nasıl çalışır?"]},{id:"return_vs_print",keywords:["return","print","console","writeline","cout","dondurmek","ekrana yazdirmak","geri dondur"],phrases:["return ile print","print ile return","return ne ise yarar","return farki"],answer:"Bu en kritik farklardan biridir:\n• **`print` / `Console.WriteLine`:** Sonucu sadece **insanların gözü** için ekrana yazar. Program o değeri unutur, başka bir hesapta kullanamaz!\n• **`return`:** Fonksiyonun ürettiği değeri **kodun kendisine** geri teslim eder; böylece bir değişkende saklayabilir, toplayabilir veya başka bir fonksiyona gönderebilirsin.\n\nAyrıca `return` çalıştığı an fonksiyon hemen biter!",analogy:"`print`, hesap makinesinin ekranına sonucu göstermektir. `return` ise o sonucu kopyalayıp sıradaki formülün içine yapıştırmaktır!",codeByLang:{python:`def iki_kati(x):
    return x * 2      # Değeri geri ver!

sonuc = iki_kati(5)   # sonuc = 10
print(sonuc + 3)      # 13 (başka hesapta kullandık!)`,csharp:`int IkiKati(int x)
{
    return x * 2;     // Değeri çağırana teslim et
}
int sonuc = IkiKati(5);
Console.WriteLine(sonuc + 3); // 13`,javascript:`function ikiKati(x) {
  return x * 2;
}
const sonuc = ikiKati(5);
console.log(sonuc + 3); // 13`,cpp:`int ikiKati(int x) {
    return x * 2;
}
int sonuc = ikiKati(5);
cout << sonuc + 3 << endl; // 13`},followUps:["Fonksiyonlar neden kullanılır?","None, null ve undefined arasındaki fark ne?","Yerel (local) ve global değişken farkı (scope) ne?"]},{id:"range_exclusive",keywords:["range","dahil","etmiyor","stop","bitis","yarim acik","slicing","dilim"],phrases:["range(1, 5)","range 1 5","5 i dahil etmiyor","son sayiyi almiyor","neden dahil degil"],answer:"`range(baslangic, bitis)` matematikte **yarı-açık aralık `[baslangic, bitis)`** kuralını kullanır: Başlangıç dahil, bitiş hariçtir! Bunun 3 harika sebebi vardır:\n1. **Eleman sayısı hemen belli olur:** `range(1, 5)` tam `5 - 1 = 4` sayı üretir (`1, 2, 3, 4`).\n2. **0-indeksle mükemmel uyumludur:** `range(len(liste))` 3 elemanlı liste için `0, 1, 2` üretir, taşma olmaz!\n3. **Aralıklar kesintisiz birleşir:** `range(0, 5)` ve `range(5, 10)` arasında 5 iki kez sayılmaz.",analogy:`Ders saati "10:00 - 11:00" dediğimizde saat 10:00'da başlar ama 11:00 olduğu an zil çalar ve ders biter — 11:00 yeni dersin başlangıcıdır!`,codeByLang:{python:`for i in range(1, 5):     # 1, 2, 3, 4 (5 hariç!)
    print(i)
# 5 dahil olsun istersen: range(1, 6)
# Adım atlamak için: range(0, 10, 2) -> 0, 2, 4, 6, 8`,csharp:`// C# for döngüsünde de aynı gelenek (< işareti!):
for (int i = 1; i < 5; i++) // 1, 2, 3, 4
{
    Console.WriteLine(i);
}`,javascript:`// JS for döngüsünde de i < 5 kalıbı 0-indeksle uyumludur:
for (let i = 1; i < 5; i++) {
  console.log(i); // 1, 2, 3, 4
}`,cpp:`// C++ döngüsü de [1, 5) yani i < 5 kalıbını kullanır:
for (int i = 1; i < 5; i++) {
    cout << i << endl; // 1, 2, 3, 4
}`},followUps:["İndeksler neden 0'dan başlıyor?","for ile while ne zaman kullanılır?","String dilimleme (slicing) nasıl çalışır?"]},{id:"static_vs_dynamic_types",keywords:["int","string","statik","dinamik","tip","tur","tanimlama","neden int"],phrases:["neden int/string","neden int string","tip belirtmek","neden degisken tipi","python da neden yok"],answer:"Bunun adı **Statik Tip (C#, C++)** vs **Dinamik Tip (Python, JS)** farkıdır:\n• **C# ve C++'ta** değişkeni açarken `int` veya `string` yazarsın. Derleyici RAM'de tam kaç byte yer ayıracağını önceden bilir (bu yüzden çok hızlıdır!) ve yanlışlıkla sayı kutusuna metin koyarsan kodu **daha çalıştırmadan** seni uyarır.\n• **Python ve JS'de** tipi bilgisayar çalışma anında otomatik tahmin eder. Yazması daha kısa ve rahattır ama tip hataları ancak kod o satıra geldiğinde ortaya çıkar.",analogy:'Statik tip, üzerine "SADECE KİTAP" etiketi yapıştırılmış sağlam raf gibidir — ayakkabı koymaya çalışırsan kapıdan uyarır. Dinamik tip ise her şeyi atabildiğin geniş sırt çantasıdır: çok pratik ama içine ne koyduğunu senin takip etmen gerekir!',codeByLang:{python:`# Dinamik tip: Tipi Python otomatik anlar
puan = 100          # int
isim = "KodArena"   # str
# İstersen ipucu (type hint) yazabilirsin: puan: int = 100`,csharp:`// Statik tip: Derleyici güvenliği ve yüksek hız!
int puan = 100;
string isim = "KodArena";
var otomatik = 42; // C# burada int olduğunu derleme anında anlar!`,javascript:`// Dinamik tip (TypeScript ise JS'e statik tip ekler!)
let puan = 100;
const isim = "KodArena";`,cpp:`// Statik tip: Sıfır ekstra yük, maksimum hız!
int puan = 100;
string isim = "KodArena";`},followUps:["Python mı C# mı öğrenmeliyim?","Veri tipleri ve tip dönüşümü nasıl çalışır?","Derleyici (compiler) ve yorumlayıcı (interpreter) farkı ne?"]},{id:"python_vs_csharp",keywords:["python mi","c# mi","hangi dil","hangisini","ogrenmeliyim","karsilastirma","unity","yapay zeka","olimpiyat"],phrases:["python mi c# mi","hangi dili ogrenmeliyim","js mi python mi","c++ ne ise yarar"],answer:`İyi haber: **İlk öğrendiğin dil son dilin olmayacak!** Mantık (değişken, döngü, fonksiyon, algoritma) hepsinde %85 aynıdır. Hedefine göre seç:
• **🐍 Python:** En kolay başlangıç! Yapay Zeka, Veri Bilimi, otomasyon ve hızlı prototip kralı.
• **🟣 C#:** Unity ile 2D/3D oyun geliştirmek, güçlü OOP ve masaüstü/web projeleri için şahane.
• **⚡ JavaScript:** Web siteleri, etkileşimli tarayıcı oyunları ve mobil/backend (React, Node.js).
• **🔵 C++:** Işık hızı! TÜBİTAK Bilgisayar Olimpiyatları, Unreal Engine ve robotik.

**Kod Hoca tavsiyesi:** Sıfırdansan Python ile mantığı kap, sonra hedefin oyun ise C#'a, web ise JS'e geçmek çocuk oyuncağı olacak!`,analogy:"Araba kullanmayı öğrendikten sonra sedan, SUV veya kamyonet sürmek birkaç gün alışma meselesidir. Önemli olan trafik kurallarını (algoritma mantığını) öğrenmek!",codeByLang:{python:`# Python: En sade yazım
for i in range(3):
    print("Merhaba Python! 🐍")`,csharp:`// C#: Unity ve profesyonel yapı
for (int i = 0; i < 3; i++)
{
    Console.WriteLine("Merhaba C#! 🟣");
}`,javascript:`// JavaScript: Tarayıcının süper gücü
for (let i = 0; i < 3; i++) {
  console.log("Merhaba JS! ⚡");
}`,cpp:`// C++: Maksimum hız ve kontrol
for (int i = 0; i < 3; i++) {
    cout << "Merhaba C++!" << endl;
}`},followUps:["C#'ta neden int/string yazıyoruz?","Derleyici (compiler) ve yorumlayıcı (interpreter) farkı ne?","Kodlamaya nasıl çalışmalıyım?"]},{id:"for_vs_while",keywords:["for","while","dongu","loop","tekrar","ne zaman"],phrases:["for ile while","while ile for","hangi dongu","ne zaman kullanilir"],answer:'İkisi de aynı işi tekrarlar ama kullanım yerleri net ayrılır:\n• **`for` döngüsü:** Kaç kere döneceğin **önceden belliyse** veya bir listenin tüm elemanlarını gezeceksen (ör. 10 kez ateş et, sınıftaki her öğrencinin notunu oku).\n• **`while` döngüsü:** Kaç tur süreceği **belli değilse**, bir **koşul sürdüğü müddetçe** (ör. "Kullanıcı doğru şifreyi girene kadar sor", "Oyuncunun canı > 0 olduğu sürece devam et").',analogy:'`for` döngüsü "Stadyumda tam 5 tur koş" demektir. `while` döngüsü ise "Yağmur dinene kadar şemsiyeni açık tut" demektir!',codeByLang:{python:`# FOR: 5 kez kesin tekrar
for tur in range(1, 6):
    print(f"Tur {tur}")

# WHILE: Şifre doğru olana kadar
sifre = ""
while sifre != "1234":
    sifre = input("Şifre: ")`,csharp:`// FOR: Sayı belli
for (int tur = 1; tur <= 5; tur++)
    Console.WriteLine($"Tur {tur}");

// WHILE: Koşul sağlandıkça
int can = 3;
while (can > 0) { can--; }`,javascript:`// FOR: Sayı belli
for (let tur = 1; tur <= 5; tur++) {
  console.log(\`Tur \${tur}\`);
}
// WHILE: Can bitene kadar
let can = 3;
while (can > 0) { can--; }`,cpp:`// FOR: Sayı belli
for (int tur = 1; tur <= 5; tur++) {
    cout << "Tur " << tur << endl;
}
// WHILE: Koşul sürdükçe
int can = 3;
while (can > 0) { can--; }`},followUps:["Sonsuz döngü neden olur?","break ile continue arasındaki fark ne?","range(1, 5) neden 5'i dahil etmiyor?"]},{id:"infinite_loop",keywords:["sonsuz","infinite","bitmiyor","donuyor","takildi","kitlendi","while true"],phrases:["sonsuz dongu","dongu bitmiyor","neden donuyor"],answer:'**Sonsuz Döngü**, `while` koşulunun **hiçbir zaman `False` (yanlış) olmaması** yüzünden oluşur! En sık sebebi döngü içindeki sayacı artırmayı/azaltmayı (`i += 1`) unutmak ya da `while True:` içine çıkış yapacak bir `break` koymamaktır.\n\n**Kontrol listesi:** Her `while` yazdığında kendine sor: *"Bu koşul bir gün mutlaka yanlış olacak mı?"*',analogy:'Şampuan şişesindeki "Köpürt, durula, tekrarla" talimatını harfiyen uygulayan bir robot banyodan sonsuza kadar çıkamaz — çünkü "2 kez" diye bitiş koşulu yazılmamış!',codeByLang:{python:`# TEHLİKE: i hiç artmıyor -> Sonsuz döngü!
# i = 0
# while i < 5: print(i)

# GÜVENLİ:
i = 0
while i < 5:
    print(i)
    i += 1   # Koşulu bitişe yaklaştıran adım!`,csharp:`int i = 0;
while (i < 5)
{
    Console.WriteLine(i);
    i++; // Bunu unutursan sonsuz döngü!
}`,javascript:`let i = 0;
while (i < 5) {
  console.log(i);
  i++; // Sayacı mutlaka güncelle!
}`,cpp:`int i = 0;
while (i < 5) {
    cout << i << endl;
    i++; // Koşulu değiştiren adım!
}`},followUps:["for ile while ne zaman kullanılır?","break ile continue arasındaki fark ne?","Özyineleme (recursion) nasıl çalışır?"]},{id:"break_continue",keywords:["break","continue","atla","kir","durdur"],phrases:["break ile continue","continue ne yapar","break ne yapar"],answer:"İkisi de döngünün akışını yönlendirir ama farkları çok nettir:\n• **`break` (Döngüyü Kır):** Döngüden **tamamen çıkar**, kalan tüm turları iptal eder. (Ör: Aradığın anahtarı buldun, diğer çekmecelere bakmaya gerek yok!)\n• **`continue` (Bu Turu Atla):** Sadece **o anki turun geri kalanını atlar** ve hemen bir sonraki tura geçer. (Ör: Negatif sayıları atla, pozitifleri topla.)",analogy:"Bir kitap okurken **`continue`** sevmediğin bir sayfayı atlayıp sonraki sayfadan okumaya devam etmektir. **`break`** ise kitabı tamamen kapatıp rafa kaldırmaktır!",codeByLang:{python:`for sayi in [3, -1, 7, 0, 9]:
    if sayi < 0:
        continue   # -1'i atla, devam et
    if sayi == 0:
        break      # 0 görünce döngüyü bitir!
    print(sayi)    # Sadece 3 ve 7 yazılır`,csharp:`int[] sayilar = { 3, -1, 7, 0, 9 };
foreach (int s in sayilar)
{
    if (s < 0) continue;
    if (s == 0) break;
    Console.WriteLine(s); // 3 ve 7
}`,javascript:`for (const s of [3, -1, 7, 0, 9]) {
  if (s < 0) continue;
  if (s === 0) break;
  console.log(s); // 3 ve 7
}`,cpp:`for (int s : {3, -1, 7, 0, 9}) {
    if (s < 0) continue;
    if (s == 0) break;
    cout << s << endl; // 3 ve 7
}`},followUps:["for ile while ne zaman kullanılır?","Sonsuz döngü neden olur?","İç içe döngüler nasıl çalışır?"]},{id:"nested_loops",keywords:["ic ice","nested","matris","tablo","izgara","grid","carpim tablosu"],phrases:["ic ice dongu","iki for dongusu","nested loop"],answer:"**İç içe döngü**de dıştaki döngü her **1 adım** attığında, içteki döngü **baştan sona tam tur** döner! Bu yüzden 2 boyutlu haritalar (satır × sütun), çarpım tablosu ve ikili karşılaştırmalar için kullanılır.\n\n**Performans uyarısı:** Dış döngü `n`, iç döngü `n` kez dönerse toplam `n × n = n²` işlem olur!",analogy:"Dijital saat gibi düşün: Saat (dış döngü) 1 kez ilerlemeden önce, dakika (iç döngü) 00'dan 59'a kadar tam tur atar!",codeByLang:{python:`for satir in range(1, 4):
    for sutun in range(1, 4):
        print(f"({satir},{sutun})", end=" ")
    print()  # Alt satıra geç`,csharp:`for (int satir = 1; satir <= 3; satir++)
{
    for (int sutun = 1; sutun <= 3; sutun++)
        Console.Write($"({satir},{sutun}) ");
    Console.WriteLine();
}`,javascript:'for (let satir = 1; satir <= 3; satir++) {\n  let cizgi = "";\n  for (let sutun = 1; sutun <= 3; sutun++) cizgi += `(${satir},${sutun}) `;\n  console.log(cizgi);\n}',cpp:`for (int r = 1; r <= 3; r++) {
    for (int c = 1; c <= 3; c++) cout << "(" << r << "," << c << ") ";
    cout << endl;
}`},followUps:["Big-O ve ikili arama neden hızlı?","Sıralama algoritmaları nasıl çalışır?","for ile while ne zaman kullanılır?"]},{id:"if_elif_else",keywords:["if","elif","else","kosul","sart","karar","dallanma"],phrases:["if elif else","neden elif","iki if farki","else if"],answer:'**`if / elif / else`** bir **tek seçim zinciridir**: Bilgisayar yukarıdan aşağı bakar, ilk doğru olan kapıdan girer ve zincirin geri kalanını **hiç kontrol etmez**!\n\nEğer `elif` yerine art arda ayrı `if`ler yazarsan bilgisayar **hepsini tek tek** kontrol eder ve birden fazla blok çalışabilir (ör. not 95 iken hem "85 üstü" hem "70 üstü" yazdırabilir!).',analogy:'Bilet gişesi sırası gibi: `if/elif/else` zincirinde "12 yaş altı ücretsiz, değilse 18 yaş altı indirimli, değilse tam bilet" tek bir bilet kesilir. Ayrı ayrı `if` koyarsan 10 yaşındaki çocuğa hem ücretsiz hem indirimli bilet kesmeye kalkarsın!',codeByLang:{python:`notu = 88
if notu >= 85:
    print("Pekiyi 🏆")
elif notu >= 70:
    print("İyi 👍")
else:
    print("Biraz daha pratik 💪")`,csharp:`int notu = 88;
if (notu >= 85) Console.WriteLine("Pekiyi");
else if (notu >= 70) Console.WriteLine("İyi");
else Console.WriteLine("Pratik zamanı");`,javascript:`const notu = 88;
if (notu >= 85) console.log("Pekiyi");
else if (notu >= 70) console.log("İyi");
else console.log("Pratik zamanı");`,cpp:`int notu = 88;
if (notu >= 85) cout << "Pekiyi" << endl;
else if (notu >= 70) cout << "Iyi" << endl;
else cout << "Pratik zamani" << endl;`},followUps:["Neden = yerine == kullanıyoruz?","and, or, not mantıksal operatörleri nasıl çalışır?","Mantık kapıları (AND, OR, XOR) nasıl çalışır?"]},{id:"boolean_logic",keywords:["and","or","not","mantiksal","boolean","bool","true","false"],phrases:["and or not","and or","ve veya","mantiksal operator","mantik kapisi","kisa devre","short circuit"],symbols:["&&","||","!"],answer:"Birden fazla koşulu birleştirmek için mantıksal operatörler kullanılır:\n• **`and` / `&&` (VE):** İki taraf da doğruysa `True` olur.\n• **`or` / `||` (VEYA):** En az biri doğruysa `True` olur.\n• **`not` / `!` (DEĞİL):** Doğruyu yanlışa, yanlışı doğruya çevirir.\n\n**Süper özellik (Short-Circuit / Kısa Devre):** `False and ...` görünce bilgisayar sağ tarafa hiç bakmaz, çünkü sonuç kesinlikle `False`tır!",analogy:"Kasa açmak için **hem** anahtar **hem** şifre gerekiyorsa bu `AND`dir. Eve girmek için **ya** ön kapı **ya** bahçe kapısı açıksa yetiyorsa bu `OR`dur!",codeByLang:{python:`bilet_var = True
yas = 16
if bilet_var and yas >= 13:
    print("Konsere girebilirsin! 🎸")
if not bilet_var:
    print("Önce bilet al!")`,csharp:`bool biletVar = true;
int yas = 16;
if (biletVar && yas >= 13)
    Console.WriteLine("Hoş geldin!");`,javascript:`const biletVar = true;
const yas = 16;
if (biletVar && yas >= 13) {
  console.log("Hoş geldin!");
}`,cpp:`bool biletVar = true;
int yas = 16;
if (biletVar && yas >= 13) {
    cout << "Hos geldin!" << endl;
}`},followUps:["Mantık kapıları (AND, OR, XOR) nasıl çalışır?","if, elif ve else nasıl çalışır?","Neden = yerine == kullanıyoruz?"]},{id:"modulo_floor",keywords:["mod","modulo","kalan","tam bolme","cift","tek","yuzde"],phrases:["% ne ise yarar","// ne ise yarar","cift tek sayi","mod alma"],symbols:["%","//"],answer:"• **`%` (Mod / Kalan Operatörü):** Bir bölme işleminden **kalanı** verir (`17 % 5 = 2`). Programlamada gizli kahramandır!\n  - Çift sayı kontrolü: `sayi % 2 == 0`\n  - Saat/döngü sarmalama: `(saat + 5) % 24`\n  - Son basamağı bulma: `sayi % 10`\n• **`//` (Python Tam Bölme):** Ondalık kısmı atıp sadece tam bölümü verir (`17 // 5 = 3`). C# ve C++'ta iki `int`i `/` ile bölmek zaten tam bölme yapar!",analogy:"17 dilim pizzayı 5 arkadaş eşit paylaşırsa herkese **3** tam dilim düşer (`17 // 5 = 3`), kutuda **2** dilim artar (`17 % 5 = 2`)!",codeByLang:{python:`toplam_dakika = 135
saat = toplam_dakika // 60   # 2
dakika = toplam_dakika % 60  # 15
print(f"{saat} saat {dakika} dakika")`,csharp:`int toplamDakika = 135;
int saat = toplamDakika / 60;    // int bölmesi: 2
int dakika = toplamDakika % 60;  // kalan: 15
Console.WriteLine($"{saat} saat {dakika} dk");`,javascript:"const toplamDakika = 135;\nconst saat = Math.floor(toplamDakika / 60); // 2\nconst dakika = toplamDakika % 60;           // 15\nconsole.log(`${saat} saat ${dakika} dk`);",cpp:`int toplamDakika = 135;
int saat = toplamDakika / 60;   // 2
int dakika = toplamDakika % 60; // 15
cout << saat << " saat " << dakika << " dk" << endl;`},followUps:["Neden 0.1 + 0.2 tam 0.3 çıkmıyor?","Veri tipleri ve tip dönüşümü nasıl çalışır?","if, elif ve else nasıl çalışır?"]},{id:"variables_ram",keywords:["degisken","variable","ram","bellek","hafiza","kutu","deger"],phrases:["degisken nedir","ram de nasil","bellekte nasil"],answer:"**Değişken**, bilgisayarın hızlı çalışma belleğinde (**RAM**) bir veriyi saklamak için ayırdığımız **etiketli kutudur**. Değişkene yeni bir değer atadığında eski değer gider, yenisi gelir.\n\nProgram çalışırken her şey RAM'de elektrik sinyalleri (0 ve 1'ler) olarak durur; bilgisayar kapanınca RAM sıfırlanır (kalıcı saklama için disk veya `localStorage` gerekir).",analogy:"Mutfaktaki kavanozlar gibi: Üzerine `puan` etiketi yapıştırırsın, içine `10` koyarsın. Sonra `+5` kazanınca kavanozun içini `15` yaparsın — etiketi bilmek yeter, içeriği her an değişebilir!",codeByLang:{python:`puan = 10
puan = puan + 5   # Eski değeri oku (10), 5 ekle, tekrar yaz (15)
puan += 5         # Kısa yol: şimdi 20!`,csharp:`int puan = 10;
puan = puan + 5;
puan += 5; // 20`,javascript:`let puan = 10;    // Değişebilir değişken
puan += 5;
const MAX_CAN = 5; // Sabit: bir daha değiştirilemez!`,cpp:`int puan = 10;
puan += 5;
const int MAX_CAN = 5;`},followUps:["Neden = yerine == kullanıyoruz?","Veri tipleri ve tip dönüşümü nasıl çalışır?","Bir listeyi b = a diye kopyalayınca neden ikisi de değişiyor?"]},{id:"data_types_conversion",keywords:["veri tipi","tip donusumu","casting","parse","float","double","str","cevirmek"],phrases:["veri tipleri","tip donusumu","sayiya cevirme","metne cevirme"],answer:'Bilgisayar için `"42"` (metin) ile `42` (tam sayı) bambaşka iki şeydir! Temel 4 veri tipi:\n• **`int`:** Tam sayılar (`-5`, `0`, `42`)\n• **`float` / `double`:** Ondalıklı sayılar (`3.14`, `9.81`)\n• **`str` / `string`:** Metinler (`"KodArena"`)\n• **`bool`:** Mantıksal değerler (`True`/`False`)\n\nİki metni `+` ile toplarsan yan yana yapıştırır (`"4" + "2" = "42"`), iki sayıyı toplarsan matematik yapar (`4 + 2 = 6`). O yüzden gerekince tip dönüşümü (casting) yaparız!',analogy:'Üzerinde "50" yazan bir kapı tabelasıyla (metin) 50 TL banknot (sayı) aynı şey değildir: Tabelayla kantinden tost alamazsın!',codeByLang:{python:`metin = "42"
sayi = int(metin)      # 42
ondalik = float("3.5") # 3.5
yazi = str(100)        # "100"`,csharp:`int sayi = int.Parse("42");
double ondalik = double.Parse("3.5");
string yazi = 100.ToString();`,javascript:`const sayi = Number("42");     // 42
const tam = parseInt("42px");  // 42
const yazi = String(100);      // "100"`,cpp:`int sayi = stoi("42");
double ondalik = stod("3.5");
string yazi = to_string(100);`},followUps:["input() neden her zaman metin (string) döndürür?","Neden 0.1 + 0.2 tam 0.3 çıkmıyor?","C#'ta neden int/string yazıyoruz?"]},{id:"float_precision",keywords:["0.1","0.2","0.3","ondalik","ieee","yuvarlama","kesir","kusurat"],phrases:["0.1 + 0.2","0.30000000000000004","neden tam 0.3 cikmiyor"],answer:"Hayır, bilgisayarın bozuk değil! 😄 İnsanlar 10'luk sistemde `1/3 = 0.33333...` sayısını tam yazamadığı gibi, bilgisayarlar da **2'lik (binary) sistemde** `0.1` ve `0.2` sayılarını sonsuza giden devirli kesir olarak görür. Bellek sonlu olduğu için (IEEE 754 standardı) en sonda minicik bir yuvarlama artığı kalır!\n\n**Çözüm:** Ondalıklı sayıları `==` ile değil, küçük bir toleransla (`abs(a - b) < 1e-9`) karşılaştır; para hesabında kuruş (tam sayı) veya `decimal` kullan!",analogy:"100 TL'yi 3 kişiye 33.33 TL diye böldüğünde geri toplayınca 99.99 TL çıkması gibi: 10'luk sistemde 1/3 tam bölünmez, 2'lik sistemde de 1/10 tam bölünmez!",codeByLang:{python:`print(0.1 + 0.2)                  # 0.30000000000000004
print(round(0.1 + 0.2, 2) == 0.3) # True!
import math
print(math.isclose(0.1 + 0.2, 0.3)) # En profesyonel yol!`,csharp:`Console.WriteLine(0.1 + 0.2);       // 0.30000000000000004
// Para ve kesin hesap için decimal kullan:
Console.WriteLine(0.1m + 0.2m == 0.3m); // True!`,javascript:`console.log(0.1 + 0.2); // 0.30000000000000004
console.log(Math.abs((0.1 + 0.2) - 0.3) < 1e-9); // true`,cpp:`double toplam = 0.1 + 0.2;
bool esit = abs(toplam - 0.3) < 1e-9; // true`},followUps:["Bilgisayarlar neden sadece 0 ve 1 anlar?","Veri tipleri ve tip dönüşümü nasıl çalışır?","% (mod) ve // (tam bölme) ne işe yarar?"]},{id:"functions_why",keywords:["fonksiyon","fonksiyonlar","function","def","metot","method","dry","alt program"],phrases:["fonksiyon neden var","fonksiyonlar neden","fonksiyon ne ise yarar","neden fonksiyon"],answer:"Fonksiyonlar kod dünyasının **Lego bloklarıdır**! 3 dev faydası vardır:\n1. **Tekrarı önler (DRY - Don't Repeat Yourself):** Aynı hesaplamayı 10 yere kopyala-yapıştır yapmak yerine 1 kez yaz, 10 yerden çağır.\n2. **Bakımı kolaydır:** Bir hata bulursan 10 yeri değil, tek bir fonksiyonu düzeltirsin.\n3. **Okunaklılık:** 200 satırlık karmaşık kod yerine `hasar_hesapla()`, `ekrani_ciz()` gibi temiz isimler okursun.",analogy:'Mikrodalga fırındaki "Patlamış Mısır" tuşu gibi: Her seferinde derece, süre ve gücü tek tek ayarlamak yerine tek tuşa basıyorsun, içerideki tarif her seferinde kusursuz çalışıyor!',codeByLang:{python:`def selamla(isim):
    return f"Hoş geldin, {isim}! 🚀"

print(selamla("Elif"))
print(selamla("Mert"))`,csharp:`string Selamla(string isim) => $"Hoş geldin, {isim}!";
Console.WriteLine(Selamla("Elif"));`,javascript:'function selamla(isim) {\n  return `Hoş geldin, ${isim}!`;\n}\nconsole.log(selamla("Elif"));',cpp:`string selamla(string isim) {
    return "Hos geldin, " + isim + "!";
}
cout << selamla("Elif") << endl;`},followUps:["return ile print arasındaki fark ne?","Parametre ile argüman arasındaki fark ne?","Yerel (local) ve global değişken farkı (scope) ne?"]},{id:"params_args_default",keywords:["parametre","arguman","varsayilan","default"],phrases:["parametre ile arguman","varsayilan parametre","arguman nedir"],answer:"Sık karıştırılan ama çok tatlı bir ayrım:\n• **Parametre:** Fonksiyonu **tanımlarken** parantez içine yazdığın yer tutucu değişkendir (`def topla(a, b)` → `a` ve `b`).\n• **Argüman:** Fonksiyonu **çağırırken** içine gönderdiğin gerçek değerdir (`topla(3, 5)` → `3` ve `5`).\n• **Varsayılan Parametre:** Değer gönderilmezse kullanılacak yedek değerdir (`hasar=10`).",analogy:'Kayıt formundaki boş "Adınız: ____" satırı **parametredir**. O boşluğa kendi adını ("Zeynep") yazman ise **argümandır**!',codeByLang:{python:`def saldir(hedef, hasar=10):  # hedef & hasar = parametre
    print(f"{hedef} -{hasar} HP!")

saldir("Ejderha")       # varsayılan hasar=10 kullanılır
saldir("Ejderha", 35)   # "Ejderha" ve 35 = argüman`,csharp:`void Saldir(string hedef, int hasar = 10)
{
    Console.WriteLine($"{hedef} -{hasar} HP!");
}
Saldir("Ejderha");
Saldir("Ejderha", 35);`,javascript:'function saldir(hedef, hasar = 10) {\n  console.log(`${hedef} -${hasar} HP!`);\n}\nsaldir("Ejderha");\nsaldir("Ejderha", 35);',cpp:`void saldir(string hedef, int hasar = 10) {
    cout << hedef << " -" << hasar << " HP!" << endl;
}`},followUps:["return ile print arasındaki fark ne?","Yerel (local) ve global değişken farkı (scope) ne?","Fonksiyonlar neden kullanılır?"]},{id:"scope_local_global",keywords:["scope","kapsam","yerel","local","global","disaridan"],phrases:["yerel ve global","scope nedir","fonksiyon icindeki degisken"],answer:`**Scope (Kapsam)**, bir değişkenin kodun hangi bölgelerinden görülebildiğidir:
• **Yerel (Local) değişken:** Bir fonksiyonun içinde doğar, fonksiyon bitince RAM'den silinir. Dışarıdan erişilemez!
• **Global değişken:** En dışta tanımlanır, her yerden okunabilir. Ama her fonksiyon global değişkeni değiştirirse kod spagettiye döner!

**Altın Kural:** Mümkün olduğunca fonksiyona veriyi parametreyle ver, sonucu \`return\` ile al.`,analogy:"Sınıfın içindeki tahtaya yazılan notlar **yerel**dir (sadece o sınıftakiler görür, zil çalınca silinir). Okulun koridorundaki duyuru panosu ise **global**dir (herkes görür)!",codeByLang:{python:`bonus = 5              # Global
def hesapla(puan):
    toplam = puan + bonus  # toplam yereldir!
    return toplam

print(hesapla(20))     # 25
# print(toplam) -> NameError! Çünkü yereldi.`,csharp:`int bonus = 5;
int Hesapla(int puan)
{
    int toplam = puan + bonus; // sadece bu blokta yaşar
    return toplam;
}`,javascript:`const bonus = 5;
function hesapla(puan) {
  const toplam = puan + bonus; // yerel değişken
  return toplam;
}
console.log(hesapla(20));`,cpp:`int bonus = 5;
int hesapla(int puan) {
    int toplam = puan + bonus;
    return toplam;
}`},followUps:["return ile print arasındaki fark ne?","NameError hatası neden olur?","Parametre ile argüman arasındaki fark ne?"]},{id:"recursion",keywords:["recursion","ozyineleme","rekursif","faktoriyel","fibonacci","kendi kendini","base case"],phrases:["ozyineleme nedir","kendi kendini cagiran","recursion nasil calisir"],answer:"**Özyineleme (Recursion)**, bir fonksiyonun büyük bir problemi daha küçük bir kopyasına bölerek **kendi kendini çağırmasıdır**. 2 altın parçası vardır:\n1. **Taban Durumu (Base Case):** Durma şartı! Bu olmazsa `StackOverflow` olur.\n2. **Özyinelemeli Adım:** Problemi küçülterek kendini tekrar çağırma (`n * faktoriyel(n - 1)`).\n\nAğaç yapıları, klasör tarama, labirent çözme ve Merge Sort gibi algoritmalarda müthiş temiz çözümler sunar!",analogy:"İç içe geçmiş **Matruşka bebekleri** gibi! Her bebeği açtığında içinden biraz daha küçüğü çıkar; ta ki en küçük tek parça bebeğe (**base case**) ulaşana kadar!",codeByLang:{python:`def faktoriyel(n):
    if n <= 1:              # Base case (durma noktası)
        return 1
    return n * faktoriyel(n - 1)

print(faktoriyel(5))  # 5*4*3*2*1 = 120`,csharp:`int Faktoriyel(int n)
{
    if (n <= 1) return 1;
    return n * Faktoriyel(n - 1);
}`,javascript:`function faktoriyel(n) {
  if (n <= 1) return 1;
  return n * faktoriyel(n - 1);
}
console.log(faktoriyel(5)); // 120`,cpp:`int faktoriyel(int n) {
    if (n <= 1) return 1;
    return n * faktoriyel(n - 1);
}`},followUps:["Stack Overflow / RecursionError neden olur?","Stack (yığın) ve Queue (kuyruk) nedir?","Big-O ve ikili arama neden hızlı?"]},{id:"lists_arrays_vectors",keywords:["liste","list","dizi","array","vector","koleksiyon","append","push"],phrases:["liste ve dizi","dizi nasil","list ile array farki"],answer:"100 oyuncunun puanı için `puan1`, `puan2`... diye 100 değişken açamayız! İşte **Listeler / Diziler** birden fazla veriyi tek bir isim altında sırayla tutar:\n• **Python `list` / JS `Array`:** Esnektir, dinamik olarak büyüyüp küçülebilir (`.append()` / `.push()`).\n• **C# `int[]` (Dizi):** Boyutu sabittir, çok hızlıdır; dinamik büyüme gerekirse **`List<int>`** kullanılır.\n• **C++ `vector<int>`:** Hem dizi kadar hızlı hem dinamik büyüyen favori yapıdır!",analogy:'Tek tek cepte taşıdığın kalemler yerine numaralı bölmeleri olan bir **kalemlik**: "0 numaralı bölmedeki kalemi ver!" diyorsun, anında geliyor.',codeByLang:{python:`skorlar = [80, 95, 70]
skorlar.append(100)     # Sona ekle
print(len(skorlar))     # 4
print(sum(skorlar))     # 345`,csharp:`var skorlar = new List<int> { 80, 95, 70 };
skorlar.Add(100);
Console.WriteLine(skorlar.Count); // 4`,javascript:`const skorlar = [80, 95, 70];
skorlar.push(100);
console.log(skorlar.length); // 4`,cpp:`vector<int> skorlar = {80, 95, 70};
skorlar.push_back(100);
cout << skorlar.size() << endl; // 4`},followUps:["İndeksler neden 0'dan başlıyor?","Bir listeyi b = a diye kopyalayınca neden ikisi de değişiyor?","Sözlük (dict / map) neden çok hızlı?"]},{id:"list_reference_copy",keywords:["referans","kopya","copy","shallow","degisiyor","ikisi birden","b = a"],phrases:["b = a","ikisi birden degisiyor","liste kopyalama","referans ve deger"],answer:"Süper bir gözlem! Sayılar (`int`) küçük olduğu için `b = a` dediğinde değeri **kopyalanır**. Ama listeler ve nesneler büyük olabildiği için `b = a` dediğinde bilgisayar yeni liste oluşturmaz — sadece **aynı listenin RAM adresini (referansını)** paylaşır! Yani `a` ve `b` aynı nesneyi gösteren iki isim olur.\n\n**Gerçek kopya için:** Python'da `a.copy()` veya `a[:]`, JS'de `[...a]`, C#'ta `new List<int>(a)` kullan!",analogy:'Bir Google Docs belgesinin linkini arkadaşına (`b = a`) atmak gibi: Arkadaşın belgeyi düzenlediğinde senin ekranında da değişir! Bağımsız kopya için "Kopyasını Oluştur" (`copy()`) demen gerekir.',codeByLang:{python:`a = [1, 2, 3]
b = a.copy()   # Bağımsız kopya! (b = a yazsaydık ortak olurdu)
b.append(99)
print(a)       # [1, 2, 3] (korundu!)
print(b)       # [1, 2, 3, 99]`,csharp:`var a = new List<int> { 1, 2, 3 };
var b = new List<int>(a); // Gerçek kopya
b.Add(99);
Console.WriteLine(a.Count); // 3`,javascript:`const a = [1, 2, 3];
const b = [...a]; // Spread ile bağımsız kopya!
b.push(99);
console.log(a); // [1, 2, 3]`,cpp:`// C++ vector varsayılan olarak DEĞER kopyalar!
vector<int> a = {1, 2, 3};
vector<int> b = a; // Bağımsız kopya! Referans için vector<int>& gerekir.`},followUps:["Liste ve dizi nasıl çalışır?","Değişken nedir ve RAM'de nasıl saklanır?","C++'ta pointer (*) ve referans (&) neden var?"]},{id:"string_slicing_immutability",keywords:["string","metin","dilimleme","slice","slicing","immutable","degistirilemez","ters cevir"],phrases:["string dilimleme","metin ters cevirme","string neden degistirilemez"],answer:'Metinler (`string`) aslında karakterlerden oluşan sıralı yapılardır, bu yüzden `metin[0]` ile ilk harfe erişebilir ve dilimleyebilirsin (`metin[0:3]`).\n\nPeki **neden `metin[0] = "K"` hata verir?** Çünkü Python, C# ve JS\'de stringler **immutable (değiştirilemez)** tasarlanmıştır! Bu sayede bilgisayar aynı metni hafızada güvenle paylaşabilir, sözlük anahtarı (hash) olarak kullanabilir ve güvenlik açıkları önlenir. Değişiklik yapmak için yeni bir string üretirsin.',analogy:"Taşa kazınmış bir yazıyı tek harfini silip değiştiremezsin; onun yerine yeni bir taş tablete güncel hâlini yazarsın!",codeByLang:{python:`kelime = "KODARENA"
print(kelime[0:3])   # "KOD"
print(kelime[::-1])  # "ANERADOK" (ters çevirme numarası!)
# Değiştirmek için yeni string oluştur:
yeni = "M" + kelime[1:]`,csharp:`string kelime = "KODARENA";
Console.WriteLine(kelime.Substring(0, 3)); // "KOD"
Console.WriteLine(kelime.Replace("KOD", "OYUN"));`,javascript:`const kelime = "KODARENA";
console.log(kelime.slice(0, 3)); // "KOD"
console.log(kelime.split("").reverse().join("")); // "ANERADOK"`,cpp:`// C++ std::string değiştirilebilir (mutable) bir istisnadır!
string kelime = "KODARENA";
cout << kelime.substr(0, 3) << endl; // "KOD"`},followUps:["range(1, 5) neden 5'i dahil etmiyor?","f-string ve metin birleştirme nasıl çalışır?","İndeksler neden 0'dan başlıyor?"]},{id:"string_interpolation",keywords:["f-string","fstring","interpolation","template","birlestirme","format"],phrases:["f-string nedir","metin birlestirme","template literal"],answer:'Metinlerle değişkenleri `+` ile birleştirirken hem tırnak/boşluk unutulur hem de sayıları `str()` yapmak gerekir. Modern dillerde **String Interpolation** (f-string / `$""` / `` `${}` ``) değişkeni doğrudan süslü parantez içinde metne yerleştirir — daha kısa, daha hızlı ve hatasız!',analogy:'Mektup şablonunda `"Sevgili {isim}, {puan} XP kazandın!"` boşluklarını bilgisayarın otomatik doldurması gibi!',codeByLang:{python:`isim, xp = "Deniz", 250
print(f"Tebrikler {isim}! {xp} XP kazandın! 🎉")`,csharp:`string isim = "Deniz"; int xp = 250;
Console.WriteLine($"Tebrikler {isim}! {xp} XP kazandın!");`,javascript:'const isim = "Deniz", xp = 250;\nconsole.log(`Tebrikler ${isim}! ${xp} XP kazandın!`);',cpp:`string isim = "Deniz"; int xp = 250;
cout << "Tebrikler " << isim << "! " << xp << " XP!" << endl;`},followUps:["TypeError hatası neden olur?","String dilimleme (slicing) nasıl çalışır?","Veri tipleri ve tip dönüşümü nasıl çalışır?"]},{id:"dict_map_object",keywords:["sozluk","dict","dictionary","hash","hashmap","map","anahtar","key","value","object"],phrases:["sozluk nedir","dict neden hizli","hash table"],answer:'**Sözlükler (`dict` / `Dictionary` / `Map`)** verileri sayısal indeks yerine **Anahtar → Değer (Key → Value)** çiftleriyle saklar (ör. `"Kerem" → 95`).\n\n**Neden ışık hızında (`O(1)`)?** Arka planda **Hash Fonksiyonu** kullanır! Anahtarı matematiksel bir formülle direkt raf numarasına çevirir; böylece 1 milyon kayıt içinde bile tek tek aramadan **1 adımda** bulur!',analogy:'Kütüphanede kitap ararken tüm rafları tek tek dolaşmak liste aramadır (`O(n)`). Bilgisayara kitap adını yazıp "C koridoru, 4. raf" diye doğrudan gitmek ise **Hash Table / Sözlük** (`O(1)`) mantığıdır!',codeByLang:{python:`notlar = {"Ada": 98, "Kerem": 92}
notlar["Ece"] = 100
print(notlar.get("Ada", 0))  # 98 (O(1) hızında!)`,csharp:`var notlar = new Dictionary<string, int> { ["Ada"] = 98 };
notlar["Ece"] = 100;
Console.WriteLine(notlar["Ada"]);`,javascript:`const notlar = { Ada: 98, Kerem: 92 };
notlar["Ece"] = 100;
console.log(notlar.Ada);`,cpp:`unordered_map<string, int> notlar = {{"Ada", 98}};
notlar["Ece"] = 100;
cout << notlar["Ada"] << endl;`},followUps:["Big-O ve ikili arama neden hızlı?","Set (küme) ve Tuple (demet) ne işe yarar?","Liste ve dizi nasıl çalışır?"]},{id:"set_tuple",keywords:["set","kume","tuple","demet","benzersiz","unique","tekrarsiz"],phrases:["set ve tuple","kume ne ise yarar","tuple farki"],answer:'• **`set` (Küme):** Aynı elemandan **asla iki tane tutmaz**! Tekrarları temizlemek ve "bu eleman var mı?" sorusunu `O(1)` hızında sormak için birebirdir.\n• **`tuple` (Demet):** Listeye benzer ama oluşturulduktan sonra **değiştirilemez** (ör. sabit koordinat `(x, y)` veya RGB renk `(255, 0, 128)`). Hem daha az RAM yer hem de yanlışlıkla bozulmaz!',analogy:"`set`, bir futbol maçı bilet listesi gibidir — aynı koltuk numarası iki kez yazılamaz. `tuple` ise mühürlü bir koordinat zarfıdır!",codeByLang:{python:`benzersiz = set([1, 2, 2, 3, 3, 3])  # {1, 2, 3}
konum = (10, 25)                     # Tuple (sabit!)
x, y = konum                         # Unpacking!`,csharp:`var benzersiz = new HashSet<int> { 1, 2, 2, 3 }; // {1, 2, 3}
var konum = (x: 10, y: 25); // C# ValueTuple!`,javascript:`const benzersiz = new Set([1, 2, 2, 3]); // Set(3) {1, 2, 3}
const konum = Object.freeze([10, 25]);`,cpp:`set<int> benzersiz = {1, 2, 2, 3}; // {1, 2, 3}
pair<int, int> konum = {10, 25};`},followUps:["Sözlük (dict / map) neden çok hızlı?","Liste ve dizi nasıl çalışır?","Big-O ve ikili arama neden hızlı?"]},{id:"oop_class_object",keywords:["oop","class","sinif","nesne","object","nesne yonelimli","blueprint"],phrases:["oop ne ise yarar","sinif ne ise yarar","class nedir","sinif ve nesne"],answer:"**OOP (Nesne Yönelimli Programlama)** karmaşık projeleri gerçek dünyadaki nesneler gibi modellememizi sağlar:\n• **Sınıf (`class`):** Bir nesnenin **tasarım planı / kalıbıdır**. Hangi özelliklere (can, hız, isim) ve hangi yeteneklere (`saldir()`, `iyiles()`) sahip olacağını tanımlar.\n• **Nesne (`object`):** O kalıptan üretilen **gerçek kopyadır** (ör. `kahraman1`, `ejderha`).\n\nBir RPG oyununda 50 düşman varsa her biri için 50 ayrı değişken seti açmak yerine tek bir `Dusman` sınıfından 50 nesne üretirsin!",analogy:"`class` bir **kurabiye kalıbı** (veya evin mimari çizimi) gibidir. `object` ise o kalıptan pişirdiğin tek tek **kurabiyeler**dir — biri çikolatalı, biri fındıklı olabilir!",codeByLang:{python:`class Kahraman:
    def __init__(self, ad, can=100):
        self.ad = ad
        self.can = can
    def hasar_al(self, miktar):
        self.can -= miktar

k1 = Kahraman("Aria", 120)
k1.hasar_al(25)
print(k1.ad, k1.can)  # Aria 95`,csharp:`class Kahraman
{
    public string Ad;
    public int Can;
    public Kahraman(string ad, int can = 100) { Ad = ad; Can = can; }
    public void HasarAl(int m) => Can -= m;
}`,javascript:`class Kahraman {
  constructor(ad, can = 100) { this.ad = ad; this.can = can; }
  hasarAl(miktar) { this.can -= miktar; }
}
const k1 = new Kahraman("Aria", 120);`,cpp:`class Kahraman {
public:
    string ad; int can;
    Kahraman(string a, int c = 100) : ad(a), can(c) {}
    void hasarAl(int m) { can -= m; }
};`},followUps:["Constructor (__init__) ve self / this ne demek?","Kalıtım (inheritance) ve kapsülleme ne işe yarar?","Python mı C# mı öğrenmeliyim?"]},{id:"oop_constructor_self",keywords:["constructor","__init__","init","self","this","kurucu","yapici"],phrases:["self ne demek","this ne demek","__init__ nedir","constructor nedir"],answer:'• **Constructor (`__init__` / sınıf adıyla aynı metot):** Bir nesne ilk doğduğu an **otomatik çalışan** kurulum metodudur. Başlangıç değerlerini (isim, can, skor) orada verirsin.\n• **`self` (Python) / `this` (C#, JS, C++):** "Tam şu an üzerinde işlem yapılan **BU nesne**" demektir! Aynı sınıftan 10 kahraman ürettiğinde `self.can` diyerek diğer 9 kahramanın değil, **kendi canının** değişmesini sağlarsın.',analogy:"Sınıfta herkesin \"Benim sıram\" (`self.sira`) demesi gibi: Kerem söyleyince Kerem'in sırası, Elif söyleyince Elif'in sırası anlaşılır!",codeByLang:{python:`class Robot:
    def __init__(self, kod_adi):
        self.kod_adi = kod_adi  # BU robotun adı
    def tanit(self):
        print(f"Ben {self.kod_adi}!")

Robot("R2-Kod").tanit()`,csharp:`class Robot
{
    private string kodAdi;
    public Robot(string kodAdi) { this.kodAdi = kodAdi; }
}`,javascript:"class Robot {\n  constructor(kodAdi) { this.kodAdi = kodAdi; }\n  tanit() { console.log(`Ben ${this.kodAdi}!`); }\n}",cpp:`class Robot {
public:
    string kodAdi;
    Robot(string kodAdi) { this->kodAdi = kodAdi; }
};`},followUps:["OOP / Sınıf (class) ne işe yarar?","Kalıtım (inheritance) ve kapsülleme ne işe yarar?","Fonksiyonlar neden kullanılır?"]},{id:"oop_inheritance_encapsulation",keywords:["kalitim","inheritance","miras","private","public","encapsulation","kapsulleme","polimorfizm"],phrases:["kalitim nedir","private public","kapsulleme nedir"],answer:"OOP'nin 3 süper gücü:\n• **Kalıtım (Inheritance):** `Buyucu` ve `Savasci` sınıflarının ortak özellikleri (ad, can) varsa bunları tek bir `Karakter` üst sınıfına yazıp miras alırsın — kod tekrarı biter!\n• **Kapsülleme (Encapsulation / `private`):** Kritik veriyi (ör. banka bakiyesi veya oyuncu canı) doğrudan bozulmaktan korur, sadece kontrollü metotlarla değiştirilmesine izin verirsin.\n• **Polimorfizm:** Her alt sınıfın `saldir()` metodunu kendi tarzında (kılıçla vs ateş topuyla) uygulamasıdır!",analogy:"Araba kullanırken motorun pistonlarına elinle dokunmazsın (`private`); gaz pedalına (`public` metot) basarsın, o güvenli şekilde hızı artırır!",codeByLang:{python:`class Karakter:
    def __init__(self, ad): self.ad = ad

class Buyucu(Karakter):  # Karakter'den miras aldı!
    def buyu_at(self): print(f"{self.ad} ateş topu attı! 🔥")`,csharp:`class Karakter { public string Ad { get; set; } = ""; }
class Buyucu : Karakter
{
    public void BuyuAt() => Console.WriteLine($"{Ad} ateş topu attı!");
}`,javascript:"class Karakter { constructor(ad) { this.ad = ad; } }\nclass Buyucu extends Karakter {\n  buyuAt() { console.log(`${this.ad} ateş topu attı!`); }\n}",cpp:`class Karakter { public: string ad; };
class Buyucu : public Karakter {
public:
    void buyuAt() { cout << ad << " ates topu atti!" << endl; }
};`},followUps:["OOP / Sınıf (class) ne işe yarar?","Constructor (__init__) ve self / this ne demek?","Python mı C# mı öğrenmeliyim?"]},{id:"big_o_complexity",keywords:["big-o","big o","bigo","karmasiklik","complexity","zaman","performans","hizli","o(n)","o(log n)","o(1)"],phrases:["big-o nedir","big-o ve ikili arama","big o ve ikili arama","algoritma hizi","zaman karmasikligi"],answer:"**Big-O Notasyonu**, veri boyutu (`n`) büyüdükçe algoritmanın adım sayısının **nasıl büyüdüğünü** ölçer:\n• **`O(1)` Sabit:** 10 eleman da olsa 10 milyon da olsa **1 adım** (dizi indeksi, sözlük lookup).\n• **`O(log n)` Logaritmik (İkili Arama):** Her adımda yarısını eler! **1.000.000** elemanda en fazla **20 adım**!\n• **`O(n)` Doğrusal:** Tek tek bakma (1 döngü).\n• **`O(n log n)`:** Hızlı sıralama (Merge/Quick/TimSort).\n• **`O(n²)` Karesel:** İç içe 2 döngü — 10.000 elemanda 100 milyon adım eder, tehlikeli!",analogy:"1000 sayfalık sözlükte bir kelimeyi baştan tek tek aramak **`O(n)`** (en kötü 1000 sayfa). Tam ortadan açıp sağa/sola eleyerek bulmak (**İkili Arama**) ise **`O(log n)`** — en fazla **10 sayfada** kesin bulursun!",codeByLang:{python:`# İkili Arama O(log n) — liste SIRALI olmalı!
def ikili_ara(liste, hedef):
    sol, sag = 0, len(liste) - 1
    while sol <= sag:
        orta = (sol + sag) // 2
        if liste[orta] == hedef: return orta
        elif liste[orta] < hedef: sol = orta + 1
        else: sag = orta - 1
    return -1`,csharp:`int IkiliAra(int[] dizi, int hedef)
{
    int sol = 0, sag = dizi.Length - 1;
    while (sol <= sag)
    {
        int orta = (sol + sag) / 2;
        if (dizi[orta] == hedef) return orta;
        if (dizi[orta] < hedef) sol = orta + 1;
        else sag = orta - 1;
    }
    return -1;
}`,javascript:`function ikiliAra(dizi, hedef) {
  let sol = 0, sag = dizi.length - 1;
  while (sol <= sag) {
    const orta = Math.floor((sol + sag) / 2);
    if (dizi[orta] === hedef) return orta;
    if (dizi[orta] < hedef) sol = orta + 1;
    else sag = orta - 1;
  }
  return -1;
}`,cpp:`int ikiliAra(const vector<int>& d, int hedef) {
    int sol = 0, sag = (int)d.size() - 1;
    while (sol <= sag) {
        int orta = sol + (sag - sol) / 2;
        if (d[orta] == hedef) return orta;
        if (d[orta] < hedef) sol = orta + 1;
        else sag = orta - 1;
    }
    return -1;
}`},followUps:["İkili arama (Binary Search) için neden sıralı liste şart?","Sıralama algoritmaları nasıl çalışır?","Sözlük (dict / map) neden çok hızlı?"]},{id:"binary_search",keywords:["ikili arama","binary search","ortadan","sirali"],phrases:["ikili arama nedir","neden sirali","binary search neden hizli"],answer:`**İkili Arama (Binary Search)** her adımda arama alanını **yarıya böler**! Ortadaki elemana bakarsın:
• Aradığın sayı ortadan küçükse → sağ yarının tamamını çöpe at!
• Büyükse → sol yarının tamamını çöpe at!

**Neden sıralı liste şart?** Liste karışık olsaydı, ortadaki sayı 50 diye aradığın 20'nin sol tarafta olduğunu garanti edemezdin — belki sağda saklanıyordur!`,analogy:"1 ile 100 arasında tuttuğum sayıyı tahmin etme oyununda hep 50 → 25 → 37 diye ortadan bölersen **en fazla 7 tahminde** kesin kazanırsın!",codeByLang:{python:`import bisect
sayilar = [3, 10, 18, 27, 42, 55, 91]
# Sıralı dizide ikili arama adımı: 7 elemanda en fazla 3 adım!
print(42 in sayilar)  # Hızlı hazır modül: bisect_left`,csharp:`int[] sayilar = { 3, 10, 18, 27, 42, 55, 91 };
int idx = Array.BinarySearch(sayilar, 42); // 4`,javascript:`// Sıralı dizide orta noktayı sürekli ikiye böl:
const sayilar = [3, 10, 18, 27, 42, 55, 91];
// 1 milyon elemanda bile sadece ~20 karşılaştırma!`,cpp:`vector<int> s = {3, 10, 18, 27, 42, 55, 91};
bool varMi = binary_search(s.begin(), s.end(), 42);`},followUps:["Big-O ve ikili arama neden hızlı?","Sıralama algoritmaları nasıl çalışır?","Özyineleme (recursion) nasıl çalışır?"]},{id:"sorting_algorithms",keywords:["siralama","sort","bubble","merge","quick","insertion","selection"],phrases:["siralama algoritmalari","bubble sort","merge sort","quick sort"],answer:'Veriyi sıralamanın birçok yolu var ve hızları çok farklı!\n• **Bubble / Selection / Insertion Sort (`O(n²)`):** Öğrenmesi çok kolay ama büyük listelerde yavaştır (komşuları takas eder).\n• **Merge Sort & Quick Sort (`O(n log n)`):** **"Böl ve Fethet"** taktiği! Listeyi ikiye böl, küçük parçaları sırala ve birleştir. 100.000 elemanı saniyenin yüzde birinde sıralar!\n• Gerçek projelerde yerleşik `sort()` (Python\'da TimSort) kullanılır.',analogy:"İskambil kartlarını elinde tek tek yerleştirmen **Insertion Sort** gibidir. 1000 sınav kağıdını 2 arkadaşla yarıya bölüp sonra birleştirmen ise **Merge Sort**tur!",codeByLang:{python:`puanlar = [45, 92, 18, 76, 60]
print(sorted(puanlar))               # Yeni sıralı liste
print(sorted(puanlar, reverse=True)) # Büyükten küçüğe!`,csharp:`int[] puanlar = { 45, 92, 18, 76, 60 };
Array.Sort(puanlar); // Yerinde O(n log n) sıralar!`,javascript:`const puanlar = [45, 92, 18, 76, 60];
// JS TUZAĞI: .sort() metin gibi sıralar! Sayı için (a,b)=>a-b yaz!
puanlar.sort((a, b) => a - b);`,cpp:`vector<int> puanlar = {45, 92, 18, 76, 60};
sort(puanlar.begin(), puanlar.end()); // O(n log n)`},followUps:["Big-O ve ikili arama neden hızlı?","İkili arama (Binary Search) için neden sıralı liste şart?","İç içe döngüler nasıl çalışır?"]},{id:"stack_queue",keywords:["stack","yigin","queue","kuyruk","lifo","fifo"],phrases:["stack ve queue","yigin ve kuyruk","lifo fifo"],answer:`İki efsanevi veri yapısı:
• **Stack (Yığın — LIFO: Son Giren İlk Çıkar):** Tarayıcıdaki "Geri" tuşu, kod editöründeki **CTRL+Z (Geri Al)** ve fonksiyon çağrı yığını (Call Stack) hep Stack'tir!
• **Queue (Kuyruk — FIFO: İlk Giren İlk Çıkar):** Yazıcı sırası, çevrimiçi oyun eşleştirme sırası ve BFS (En Kısa Yol) algoritması Queue kullanır!`,analogy:"**Stack**, üst üste dizilmiş tabaklardır — en son koyduğun tabağı en üstten ilk alırsın. **Queue** ise kantin sırasıdır — ilk sıraya giren tostunu ilk alır!",codeByLang:{python:`# Stack (Yığın):
yigin = []
yigin.append("A"); yigin.append("B")
print(yigin.pop())  # "B" (son giren ilk çıktı!)

# Queue (Kuyruk) için collections.deque kullanılır!`,csharp:`var yigin = new Stack<string>();
yigin.Push("A"); yigin.Push("B");
Console.WriteLine(yigin.Pop()); // "B"`,javascript:`const yigin = [];
yigin.push("A"); yigin.push("B");
console.log(yigin.pop());   // "B" (Stack)
// Kuyruk başından almak: shift()`,cpp:`stack<string> yigin;
yigin.push("A"); yigin.push("B");
cout << yigin.top() << endl; // "B"`},followUps:["Özyineleme (recursion) nasıl çalışır?","Sözlük (dict / map) neden çok hızlı?","Big-O ve ikili arama neden hızlı?"]},{id:"semicolon_braces",keywords:["noktali virgul","suslu parantez","parantez","girinti","indentation","blok"],phrases:["neden noktali virgul","neden ; var","neden suslu parantez","neden { }"],answer:'Dillerin tasarım felsefesi farklıdır:\n• **C, C++, C#, JavaScript** ailesi blokları `{ ... }` ile, komut bitişlerini `;` ile işaretler. Bu sayede kodu tek satıra bile sıkıştırsan bilgisayar yine anlar.\n• **Python** ise "Zaten herkes okunaklı olsun diye kodu içeri girintiliyor, o zaman `{ }` ve `;` kalabalığını silelim, girintiyi kural yapalım!" diyerek ortaya çıktı!\n\nYani biri **net işaretçileri**, diğeri **görsel sadeliği** seçti.',analogy:"C#/C++ her cümlenin sonuna nokta ve paragrafların etrafına çerçeve çizer; Python ise sadece temiz satır başı ve hizalamayla aynı anlamı verir!",codeByLang:{python:`# Python: : ve 4 boşluk girinti
for i in range(3):
    print(i)`,csharp:`// C#: { } blokları ve ; komut bitişleri
for (int i = 0; i < 3; i++)
{
    Console.WriteLine(i);
}`,javascript:`// JS: { } blokları ve ;
for (let i = 0; i < 3; i++) {
  console.log(i);
}`,cpp:`// C++: { } blokları ve ;
for (int i = 0; i < 3; i++) {
    cout << i << endl;
}`},followUps:["IndentationError (girinti hatası) neden olur?","Python mı C# mı öğrenmeliyim?","Derleyici (compiler) ve yorumlayıcı (interpreter) farkı ne?"]},{id:"compiler_vs_interpreter",keywords:["derleyici","compiler","yorumlayici","interpreter","makine kodu","derleme","calisma"],phrases:["derleyici ve yorumlayici","compiler ile interpreter","kod nasil calisir"],answer:`İnsanların yazdığı kodu bilgisayarın 0-1 diline çevirmenin 2 ana yolu vardır:
• **Derleyici (Compiler — C++, C#):** Kodun **tamamını önceden** makine koduna çevirir, hataları topluca yakalar ve son ürün şimşek hızında çalışır!
• **Yorumlayıcı (Interpreter — Python, JS):** Kodu **satır satır** okuyup anında çalıştırır. Deneme-yanılma çok hızlıdır ama çalışma hızı derlenen dillere göre biraz daha yavaştır (modern JS V8 motoru JIT ile arayı bayağı kapattı!).`,analogy:"**Derleyici**, bir kitabın tamamını Türkçeye çevirip basmak gibidir — okurken beklemeden akıp gidersin. **Yorumlayıcı** ise canlı konuşmada cümle cümle çeviri yapan tercüman gibidir!",codeByLang:{python:`# Python yorumlanır: Yazdığın an direkt çalışır!
print("Derleme beklemeden anında çıktı! 🐍")`,csharp:`// C# önce IL koduna derlenir, .NET JIT ile çok hızlı çalışır!
Console.WriteLine("Derlendi ve hazır! 🟣");`,javascript:`// JS tarayıcıdaki V8 motoruyla anında JIT-derlenerek çalışır!
console.log("Tarayıcıda hızla çalışıyor! ⚡");`,cpp:`// C++ doğrudan işlemcinin makine koduna derlenir (en yüksek hız)!
cout << "Dogrudan makine kodu!" << endl;`},followUps:["Python mı C# mı öğrenmeliyim?","Bilgisayarlar neden sadece 0 ve 1 anlar?","C#'ta neden int/string yazıyoruz?"]},{id:"binary_bits",keywords:["binary","ikilik","0 ve 1","bit","byte","transistor","elektrik"],phrases:["neden 0 ve 1","ikilik sistem","bilgisayar nasil anlar"],answer:"Çünkü işlemcinin içinde **milyarlarca minik elektrik anahtarı (transistör)** vardır! Bir telden elektrik **geçiyorsa `1`**, **geçmiyorsa `0`** demek en güvenilir ve hatasız yöntemdir (10 farklı voltaj seviyesi ölçmek gürültüde kolayca karışırdı).\n\n8 tane bit birleşip **1 Byte** olur (`0` ile `255` arası sayı veya 1 harf). Resimler, müzikler, oyunlar — gördüğün her şey dev 0-1 dizilerinden oluşur!",analogy:'Odanın lambasını açıp kapatarak Mors alfabesiyle haberleşmek gibi: Sadece "Işık Açık (1)" ve "Işık Kapalı (0)" ile istediğin her mesajı kodlayabilirsin!',codeByLang:{python:`print(bin(42))    # "0b101010" (42 sayısının 0-1 hâli!)
print(ord("A"))   # 65 -> 01000001`,csharp:'Console.WriteLine(Convert.ToString(42, 2)); // "101010"',javascript:'console.log((42).toString(2)); // "101010"',cpp:`// 42 = 32 + 8 + 2 = 101010 (ikilik taban)
cout << bitset<8>(42) << endl; // 00101010`},followUps:["Mantık kapıları (AND, OR, XOR) nasıl çalışır?","Neden 0.1 + 0.2 tam 0.3 çıkmıyor?","Derleyici (compiler) ve yorumlayıcı (interpreter) farkı ne?"]},{id:"logic_gates",keywords:["kapi","kapilar","gate","xor","nand","devre","circuit"],phrases:["mantik kapilari","xor nedir","devre nasil"],answer:"**Mantık Kapıları**, 0 ve 1 elektrik sinyallerini işleyen temel yapı taşlarıdır:\n• **AND:** Sadece iki giriş de `1` ise `1` verir.\n• **OR:** En az biri `1` ise `1` verir.\n• **NOT:** `1`i `0`, `0`ı `1` yapar.\n• **XOR (Özel Veya):** Girişler **farklıysa** `1`, aynıysa `0` verir! (Toplama devresi ve şifrelemenin yıldızı!)\n\nSadece **NAND** kapılarını birleştirerek bile tüm bir işlemci (CPU) inşa edilebilir!",analogy:"Merdivenin hem altındaki hem üstündeki ışık anahtarları bir **XOR kapısı** gibi çalışır: İkisinden hangisini değiştirirsen ışık durum değiştirir!",codeByLang:{python:`a, b = 1, 0
print("AND:", a & b, "OR:", a | b, "XOR:", a ^ b)`,csharp:`bool a = true, b = false;
Console.WriteLine($"AND:{a && b} OR:{a || b} XOR:{a ^ b}");`,javascript:`const a = 1, b = 0;
console.log({ AND: a & b, OR: a | b, XOR: a ^ b });`,cpp:`int a = 1, b = 0;
cout << "AND:" << (a & b) << " XOR:" << (a ^ b) << endl;`},followUps:["Bilgisayarlar neden sadece 0 ve 1 anlar?","and, or, not mantıksal operatörleri nasıl çalışır?","if, elif ve else nasıl çalışır?"]},{id:"input_parsing",keywords:["input","readline","cin","kullanicidan","klavye","prompt"],phrases:["input neden string","input() neden","klavyeden sayi alma"],answer:'Kullanıcı klavyeden `"15"` de yazabilir, `"elma"` da yazabilir! Program kullanıcıdan ne geleceğini önceden garanti edemediği için `input()` / `Console.ReadLine()` / `prompt()` her şeyi en güvenli ortak format olan **metin (`string`)** olarak alır.\n\nEğer bununla toplama/karşılaştırma yapacaksan mutlaka `int(...)` / `int.Parse(...)` / `Number(...)` ile sayıya çevirmelisin!',analogy:"Posta kutusuna atılan her mektup kağıt zarf (`string`) içinde gelir; içinde fatura mı var, doğum günü kartı mı var açıp (`int()`) sen yorumlarsın!",codeByLang:{python:`yas = int(input("Yaşın kaç? "))  # Hemen tam sayıya çevir!
print(f"5 yıl sonra {yas + 5} olacaksın!")`,csharp:`int yas = int.Parse(Console.ReadLine() ?? "0");
Console.WriteLine($"5 yıl sonra {yas + 5}!");`,javascript:'const yas = Number(prompt("Yaşın kaç?"));\nconsole.log(`5 yıl sonra ${yas + 5}!`);',cpp:`int yas;
cin >> yas; // C++ cin otomatik int olarak okur!
cout << "5 yil sonra " << yas + 5 << endl;`},followUps:["Veri tipleri ve tip dönüşümü nasıl çalışır?","TypeError hatası neden olur?","try/except ile hata yakalama nasıl yapılır?"]},{id:"comments_clean_code",keywords:["yorum","comment","temiz kod","clean code","isimlendirme","camelcase","snake_case"],phrases:["yorum satiri","temiz kod","degisken ismi"],answer:'**Yorum satırları (`#` veya `//`)** bilgisayar tarafından tamamen görmezden gelinir — onlar **insanlar (ve 2 hafta sonraki sen!)** için yazılır!\n\n**Temiz kod 3 altın kuralı:**\n1. `a, b, x1` yerine anlamlı isimler kullan: `toplam_puan`, `kalanCan`.\n2. Python\'da **`snake_case`**, C#/JS\'de **`camelCase`** geleneğine uy.\n3. Yorumlarda "Ne yaptığını" değil, **"Neden öyle yaptığını"** açıkla!',analogy:'Yorum satırları bir oyundaki harita işaretçileri gibidir: 1 ay sonra aynı projeye döndüğünde "Ben bu satırı niye yazmışım ya?" demeni engeller!',codeByLang:{python:`# Kötü: x = y * 0.8
# İyi: Öğrenci indirimi (%20) uygulanıyor
indirimli_fiyat = taban_fiyat * 0.8`,csharp:`// Öğrenci indirimi (%20)
double indirimliFiyat = tabanFiyat * 0.8;`,javascript:`// Öğrenci indirimi (%20)
const indirimliFiyat = tabanFiyat * 0.8;`,cpp:`// Ogrenci indirimi (%20)
double indirimliFiyat = tabanFiyat * 0.8;`},followUps:["Fonksiyonlar neden kullanılır?","Kodum çalışmıyor, hata ayıklama nasıl yapılır?","Git ve GitHub ne işe yarar?"]},{id:"null_none_undefined",keywords:["none","null","undefined","nullptr","bos deger","hiclik"],phrases:["none null undefined","undefined nedir","null nedir","none nedir"],answer:'Hepsi "burada henüz geçerli bir değer yok" anlamına gelir ama ince farkları vardır:\n• **Python `None`:** Tek boşluk değeri. `return` yazmayan fonksiyonlar otomatik `None` döndürür.\n• **C# `null` / C++ `nullptr`:** Referansın/işaretçinin hiçbir nesneyi göstermediğini belirtir.\n• **JS `undefined` vs `null`:** `undefined` = "Henüz değer atanmadı (sistem verdi)", `null` = "Programcı bilerek boş bıraktı"!',analogy:"Tuvalet kağıdı rulosu örneği meşhurdur: `0` = boş karton rulo var; `null` = ruloyu bilerek çıkarmışsın; `undefined` = duvarda askı bile yok! 😂",codeByLang:{python:`kazanan = None
if kazanan is None:  # None kontrolünde == yerine "is" kullanılır!
    print("Maç devam ediyor!")`,csharp:`string? kazanan = null;
Console.WriteLine(kazanan ?? "Henüz belli değil");`,javascript:`let a;          // undefined (atanmadı)
let b = null;   // null (bilerek boş)
console.log(a ?? "Varsayılan");`,cpp:"int* ptr = nullptr; // Güvenli boş işaretçi"},followUps:["Null / None hatası neden olur?","return ile print arasındaki fark ne?","Veri tipleri ve tip dönüşümü nasıl çalışır?"]},{id:"try_except_errors",keywords:["try","except","catch","exception","hata yakalama","cokme"],phrases:["try except","try catch","hata yakalama"],answer:'Kullanıcı sayı yerine `"merhaba"` girdiğinde veya internet koptuğunda programın kırmızı ekranla çökmesini istemeyiz! **`try / except` (veya `try / catch`)** blokları tehlikeli kodu bir güvenlik ağı içine alır:\n• `try`: Riskli işi dene.\n• `except` / `catch`: Hata çıkarsa çökme, kullanıcıya nazik bir mesaj ver!',analogy:"Sirk cambazının altındaki **güvenlik ağı** gibi: Her şey yolunda giderse ağa hiç değmezsin, ama ayağın kayarsa düşüp parçalanmak yerine ağ seni yumuşakça yakalar!",codeByLang:{python:`try:
    sayi = int(input("Sayı gir: "))
    print(100 / sayi)
except ValueError:
    print("Lütfen geçerli bir sayı yaz!")
except ZeroDivisionError:
    print("0 giremezsin!")`,csharp:`try
{
    int sayi = int.Parse("abc");
}
catch (FormatException)
{
    Console.WriteLine("Geçerli bir sayı gir!");
}`,javascript:`try {
  const veri = JSON.parse("{bozuk");
} catch (err) {
  console.log("Veri okunamadı, yedek yükleniyor!");
}`,cpp:`try {
    int s = stoi("abc");
} catch (const exception& e) {
    cout << "Sayi cevirme hatasi!" << endl;
}`},followUps:["ZeroDivisionError neden olur?","Kodum çalışmıyor, hata ayıklama nasıl yapılır?","input() neden her zaman metin (string) döndürür?"]},{id:"debugging_strategy",keywords:["debug","debugging","hata ayiklama","calismiyor","bug","bocek","cozemiyorum","takildim"],phrases:["kodum calismiyor","hata ayiklama","bug nasil bulunur","nasil debug"],answer:'Profesyonel yazılımcıların gizli **4 Adımlı Hata Ayıklama (Debugging)** reçetesi:\n1. **Hata mesajını SON satırdan oku:** Hangi satırda ve hangi tipte hata olduğunu söyler.\n2. **Değişkenleri yazdır (`print` izleme):** Döngü ve `if` içine `print("DEBUG:", x)` koy; senin sandığın değerle bilgisayarın gördüğü değer farklı çıkacaktır!\n3. **Küçült:** Kodu parçalara ayır, hangisinin bozuk olduğunu izole et.\n4. **Lastik Ördek (veya Kod Hoca!) Yöntemi:** Kodu satır satır yüksek sesle anlat — çoğu zaman 3. cümlede hatayı kendin fark edersin!',analogy:"Doktor muayenesi gibi: Rastgele ilaç (kod) değiştirmek yerine önce ateşini ölç (`print` ile değişkenleri gör), teşhisi koy, sonra tek noktayı tedavi et!",codeByLang:{python:`toplam = 0
for i in range(1, 5):
    toplam += i
    print(f"[DEBUG] i={i}, toplam={toplam}")  # Adım adım izle!`,csharp:`int toplam = 0;
for (int i = 1; i < 5; i++)
{
    toplam += i;
    Console.WriteLine($"[DEBUG] i={i}, toplam={toplam}");
}`,javascript:`let toplam = 0;
for (let i = 1; i < 5; i++) {
  toplam += i;
  console.log({ i, toplam }); // Süslü parantez isim+değer gösterir!
}`,cpp:`int toplam = 0;
for (int i = 1; i < 5; i++) {
    toplam += i;
    cerr << "[DEBUG] i=" << i << " toplam=" << toplam << endl;
}`},followUps:["SyntaxError neden olur?","IndexError hatası neden olur?","Kodlamaya nasıl çalışmalıyım?"]},{id:"random_numbers",keywords:["random","rastgele","zar","seed","sans","olasılık"],phrases:["rastgele sayi","random nasil","seed nedir"],answer:`Bilgisayarlar tamamen mantıksal makineler olduğu için gerçek zar atamazlar — bunun yerine **PRNG (Sözde Rastgele Sayı Üreteci)** denen karmaşık bir matematik formülü çalıştırırlar! Başlangıç sayısı olan **Seed (Tohum)** genelde o anın milisaniye saatinden alınır.

**Oyun geliştirici sırrı:** Minecraft'taki "World Seed" işte budur! Aynı seed'i girersen aynı matematik çalışır ve birebir aynı harita oluşur!`,analogy:"Aynı tohumu (`seed`) ekersen her zaman aynı ağacın çıkması gibi — Minecraft harita kodları bu sayede arkadaşlarınla paylaşılabiliyor!",codeByLang:{python:`import random
zar = random.randint(1, 6)  # 1 ve 6 İKİSİ DE dahil!
print(f"Zar: {zar} 🎲")`,csharp:`var rnd = new Random();
int zar = rnd.Next(1, 7); // 1 dahil, 7 hariç -> 1..6`,javascript:`const zar = Math.floor(Math.random() * 6) + 1; // 1..6
console.log("Zar:", zar);`,cpp:`mt19937 rng(random_device{}());
uniform_int_distribution<int> zar(1, 6);
cout << zar(rng) << endl;`},followUps:["range(1, 5) neden 5'i dahil etmiyor?","Modulo (%) ne işe yarar?","Python mı C# mı öğrenmeliyim?"]},{id:"git_github",keywords:["git","github","commit","branch","repo","versiyon","push","pull"],phrases:["git nedir","github ne ise yarar","commit nedir"],answer:'• **Git:** Kodunun **zaman makinesidir**! Her güzel ilerlemede bir `commit` (kayıt noktası) alırsın; yarın yanlışlıkla projeyi bozarsan tek komutla dünkü çalışan hâline dönersin!\n• **GitHub:** Git projelerini internette sakladığın, takım arkadaşlarınla aynı anda kod yazabildiğin ve portfolyonu sergilediğin sosyal kod platformudur.\n\n"`proje_son_FINAL_gercek_v3.zip`" devri Git ile tarihe karıştı!',analogy:"Oyunlardaki **Save Slot (Kayıt Noktası)** sistemi gibi: Boss savaşına (`yeni özellik`) girmeden önce `commit` atarsın; yenilirsen kayıt noktasından sıfır stresle geri başlarsın!",codeByLang:{python:`# Terminal komutları (tüm dillerde aynı!):
# git init
# git add .
# git commit -m "İlk oyun bölümü eklendi"
# git push origin main`,csharp:`// Terminal komutları:
// git status
// git add .
// git commit -m "Oyuncu hareketi tamamlandi"`,javascript:`// Terminal komutları:
// git checkout -b yeni-ozellik
// git commit -m "Skor tablosu eklendi"`,cpp:`// Terminal komutları:
// git log --oneline  (tüm geçmişi gör!)`},followUps:["Temiz kod ve yorum satırları neden önemli?","Kodlamaya nasıl çalışmalıyım?","Python mı C# mı öğrenmeliyim?"]},{id:"pointers_memory_cpp",keywords:["pointer","isaretci","adres","bellek adresi","malloc","new","delete"],phrases:["pointer nedir","c++ pointer","* ve &"],answer:"C++'ta **`&` (Adres operatörü)** bir değişkenin RAM'deki ev adresini verir; **`*` (Pointer / İşaretçi)** ise o adresi saklayan ve o adresteki veriye doğrudan ulaşan değişkendir.\n\n**Neden var?** Dev bir oyun haritasını fonksiyona kopyalamak yerine sadece adresini (`const vector<int>&`) vererek sıfır kopyalama ve maksimum hız elde edersin! Modern C++'ta ham `new/delete` yerine akıllı işaretçiler (`unique_ptr`) ve referanslar (`&`) tercih edilir.",analogy:"Bir arkadaşını evine çağırırken evini sırtlayıp götürmezsin — ona sadece **ev adresini (`&ev`)** verirsin!",codeByLang:{python:`# Python bellek adreslerini arka planda otomatik yönetir!
x = 42
print(id(x))  # Nesnenin bellek kimliği`,csharp:`// C# güvenli referanslar kullanır (çöp toplayıcı otomatik temizler!)
void Artir(ref int sayi) { sayi++; }`,javascript:`// JS bellek yönetimini Garbage Collector ile otomatik yapar.
const kutu = { deger: 42 }; // Nesneler referansla geçer`,cpp:`int can = 100;
int* ptr = &can;  // can'ın RAM adresini tut
*ptr = 80;        // Adresteki değeri değiştir -> can artık 80!
cout << can << endl;`},followUps:["Bir listeyi b = a diye kopyalayınca neden ikisi de değişiyor?","Değişken nedir ve RAM'de nasıl saklanır?","Derleyici (compiler) ve yorumlayıcı (interpreter) farkı ne?"]},{id:"async_event_loop",keywords:["async","await","promise","asenkron","event loop","fetch","callback"],phrases:["async await","asenkron nedir","promise nedir"],answer:'JavaScript tek iş parçacıklıdır (aynı anda 1 satır çalıştırır). Eğer sunucudan veri gelmesini 2 saniye boyunca beklerken tüm sayfayı dondursaydı hiçbir butona basamazdık! **`async` / `await` (ve Promise)** sayesinde "Bu veri gelince bana haber ver, o sırada sayfa çalışmaya devam etsin" deriz.',analogy:"Kafede kahve sipariş verince baristanın önünde heykel gibi dikilip arkanı tıkamak yerine (senkron), fişini (`Promise`) alıp masana oturursun; adın çağrılınca (`await`) kahveni alırsın!",codeByLang:{python:`import asyncio
async def veri_cek():
    await asyncio.sleep(1)
    return "Veri geldi!"`,csharp:`async Task<string> VeriCekAsync()
{
    await Task.Delay(1000);
    return "Veri geldi!";
}`,javascript:`async function skorlariYukle() {
  const yanit = await fetch("/api/skorlar");
  const veri = await yanit.json();
  return veri;
}`,cpp:"// C++'ta eşzamanlılık için std::thread ve std::async kullanılır!"},followUps:["Python mı C# mı öğrenmeliyim?","try/except ile hata yakalama nasıl yapılır?","Fonksiyonlar neden kullanılır?"]},{id:"how_to_learn_coding",keywords:["nasil calismali","nasil ogren","unutuyorum","ezber","zor","baslangic","tavsiye","ipucu"],phrases:["kodlamaya nasil","nasil ogrenirim","unutuyorum normal mi","ezberlemeli miyim"],answer:`Önce rahatla: **Profesyonel yazılımcılar bile her gün dokümantasyona bakıyor!** Kodlama ezber işi değil, **problem çözme kasıdır**.

**Kod Hoca'nın 4 Altın Kuralı:**
1. **Sadece izleme, yaz!** 10 dakika kendin kod yazmak, 1 saat video izlemekten değerlidir.
2. **Boz ve tamir et:** Çalışan örnekte bir sayıyı değiştir, ne olduğunu gözlemle.
3. **Günde 15 dakika düzenli pratik:** Haftada bir 5 saat yerine her gün 15 dakika + serini koru!
4. **Mini projeler yap:** Sayı tahmin oyunu, quiz, C# hesap makinesi — kendi fikrini koda dök!`,analogy:"Bisiklet sürmeyi kitaptan okuyarak öğrenemezsin; birkaç kez sendeleyip pedal çevirdikçe beynin dengeyi kendiliğinden kurar. Kodlama da tam böyle!",codeByLang:{python:`# Günlük 15 dk kulüp formülü:
for gun in range(1, 31):
    yetenek = gun * 1.15
print("30 günde bambaşka bir coder! 🚀")`,csharp:`// Her gün 1 küçük ders + 1 pratik = Büyük fark!
Console.WriteLine("İstikrar > Mükemmeliyet!");`,javascript:`// Her gün 1 küçük adım:
console.log("Küçük adımlar, büyük projeler! ⚡");`,cpp:`// Her gün 1 algoritma sorusu:
cout << "Azim + Pratik = Ustalik!" << endl;`},followUps:["Python mı C# mı öğrenmeliyim?","Kodum çalışmıyor, hata ayıklama nasıl yapılır?","Neden = yerine == kullanıyoruz?"]},{id:"winforms_controls",keywords:["winforms","winform","form","buton","button","textbox","label","listbox","checkbox","messagebox","click","olay","event","arayuz"],phrases:["buton nasil","textbox nedir","winforms nedir","c# form","butona tiklayinca","hesap makinesi","e-okul","e okul","kantin"],answer:"**C# WinForms (Görsel Formlar)** çok basit bir mantıkla çalışır:\n1. Forma bir **TextBox** (kullanıcının yazı yazdığı kutu), **Button** (tıklanan düğme) ve **Label** (ekranda yazı gösteren etiket) koyarsın.\n2. Her aracın bir **Name (Adı)** vardır: örn. `txtSayi1`, `btnTopla`, `lblSonuc`.\n3. Butona tıklanınca çalışan koda **Event (Olay)** denir. Kutu içindeki yazıyı `.Text` ile okur, `Convert.ToInt32()` ile sayıya çevirip sonucu `lblSonuc.Text = ...` diye ekrana yazarsın!",analogy:"Kumandadaki tuşa basmak gibi: TextBox bilgi girdiğin ekran, Button bastığın tuş, `btnTopla_Click` ise tuşa basınca içeride çalışan devredir!",codeByLang:{python:`# Python konsol örneği (C# Formlar sekmesinde görsel formunu dene!)
s1 = int("12")
s2 = int("8")
print("Sonuç:", s1 + s2)`,csharp:`// C# WinForms Buton Tıklama Olayı (Hesap Makinesi):
int s1 = Convert.ToInt32(txtSayi1.Text);
int s2 = Convert.ToInt32(txtSayi2.Text);
int toplam = s1 + s2;
lblSonuc.Text = "Sonuç: " + toplam;`,javascript:`// Web formunda buton tıklama mantığı:
const s1 = Number(txtSayi1.value);
const s2 = Number(txtSayi2.value);
lblSonuc.textContent = "Sonuç: " + (s1 + s2);`,cpp:`// Hesaplama mantığı:
int s1 = 12, s2 = 8;
cout << "Sonuc: " << (s1 + s2) << endl;`},followUps:["E-Okul & OOP (class) mantığı nedir?","Kalıtım (inheritance) ne işe yarar?","TypeError hatası neden olur?"]},{id:"csharp_eokul_oop",keywords:["eokul","ogrenci","takdir","tesekkur","kapsulleme","encapsulation","kalitim","inheritance","virtual","override","polimorfizm","constructor","yapici","sinif","nesne"],phrases:["e-okul","e okul","oop nedir","sinif nedir","nesne nedir","kalitim nedir","yapici metot"],answer:"**OOP (Nesne Yönelimli Programlama)** gerçek dünyadaki varlıkları koda taşır!\n• **Sınıf (`class`):** Bir kalıptır. Mesela `class Ogrenci` içinde her öğrencinin `Ad`, `Not1`, `Not2` bilgisi ve `Ortalama()` metodu bulunur.\n• **Nesne (`new Ogrenci(...)`):** O kalıptan üretilen gerçek öğrencidir (Ali, Zeynep...).\n• **Kalıtım (`:` / `extends`):** Var olan sınıfın özelliklerini miras alıp üstüne yenilerini eklemektir (örn. `Kitap : Yayin`).\n\nÜst menüdeki **🟣 C# Formlar** sekmesinde bunu E-Okul ve Hesap Makinesi olarak canlı deneyebilirsin!",analogy:"Kurabiye kalıbı (`class`) bir tanedir; ama o kalıptan 50 farklı kurabiye (`nesne`) çıkar. Birinin üstüne çikolata dökersen diğerleri bozulmaz!",codeByLang:{python:`class Ogrenci:
    def __init__(self, ad, n1, n2):
        self.ad = ad
        self.n1 = n1
        self.n2 = n2
    def ortalama(self):
        return (self.n1 + self.n2) / 2

o = Ogrenci("Ada", 85, 95)
print(o.ad, "Ortalama:", o.ortalama())`,csharp:`class Ogrenci {
    public string Ad;
    public int N1, N2;
    public Ogrenci(string ad, int n1, int n2) {
        Ad = ad; N1 = n1; N2 = n2;
    }
    public double Ortalama() { return (N1 + N2) / 2.0; }
}
Ogrenci o = new Ogrenci("Ada", 85, 95);
Console.WriteLine($"{o.Ad}: {o.Ortalama()}");`,javascript:`class Ogrenci {
    constructor(ad, n1, n2) { this.ad = ad; this.n1 = n1; this.n2 = n2; }
    ortalama() { return (this.n1 + this.n2) / 2; }
}
const o = new Ogrenci("Ada", 85, 95);
console.log(o.ad, o.ortalama());`,cpp:`class Ogrenci {
public:
    string ad; int n1, n2;
    Ogrenci(string a, int x, int y) : ad(a), n1(x), n2(y) {}
    double ortalama() { return (n1 + n2) / 2.0; }
};`},followUps:["C# Hesap Makinesi nasıl yapılır?","Java ve TypeScript farkı ne?","Neden = yerine == kullanıyoruz?"]},{id:"java_ts_overview",keywords:["java","typescript","ts","interface","system.out"],phrases:["java nedir","typescript nedir","java ve c#","javascript ve typescript"],answer:"**Java** ve **TypeScript** ikisi de temiz, büyük projeler için harika dillerdir:\n• **☕ Java:** C# ile çok benzerdir (`class`, `public`, `{ }`). Android uygulamaları ve okul projelerinde çok yaygındır. Ekrana `System.out.println(...)` ile yazar.\n• **🔷 TypeScript:** JavaScript'e **tip güvenliği** (`let sayi: number = 5;`) ekler. Kodu çalıştırmadan önce yazım ve tip hatalarını yakalar!",analogy:"Java sağlam bir zırhlı araç gibidir; TypeScript ise normal bisikletin (JavaScript) kask, dizlik ve far eklenmiş güvenli hâlidir!",codeByLang:{python:`isim = "Kerem"
puan = 100
print(isim, puan)`,csharp:`string isim = "Kerem";
int puan = 100;
Console.WriteLine($"{isim} - {puan}");`,javascript:`let isim = "Kerem";
let puan = 100;
console.log(isim, puan);`,cpp:`string isim = "Kerem";
int puan = 100;
cout << isim << " - " << puan << endl;`,java:`String isim = "Kerem";
int puan = 100;
System.out.println(isim + " - " + puan);`,typescript:'let isim: string = "Kerem";\nlet puan: number = 100;\nconsole.log(`${isim} - ${puan}`);'},followUps:["Python mı C# mı öğrenmeliyim?","E-Okul & OOP (class) mantığı nedir?","C# Hesap Makinesi nasıl yapılır?"]},{id:"kod_hoca_identity",keywords:["merhaba","selam","kimsin","nasilsin","tesekkur","sagol","espri","saka","duolingo","baykus"],phrases:["sen kimsin","naber","espri yap","saka yap","adın ne"],answer:`Selam dostum! Ben **Kod Hoca** — kulübün enerjisi hiç bitmeyen mentoru! 🦉🧑‍🏫
İstersen takıldığın bir kodu yapıştır, istersen "Bu neden böyle?" diye sor, istersen **👔 Gardırop**tan bana yazlık gözlük tak!`,analogy:"Yan masada oturan, hiç kızmayan ve en karmaşık konuyu bile 2 cümlede anlatan kulüp abisi gibiyim!",codeByLang:{python:'print("Merhaba! Bugün ne öğreniyoruz? 🚀")',csharp:'Console.WriteLine("Merhaba! Bugün ne öğreniyoruz?");',javascript:'console.log("Merhaba! Bugün ne öğreniyoruz? ⚡");',cpp:'cout << "Merhaba! Bugun ne ogreniyoruz?" << endl;'},followUps:["C# Hesap Makinesi nasıl yapılır?","E-Okul & OOP (class) mantığı nedir?","Nasıl başlamalıyım, oyun önerir misin?"]}];function Qr(u,l){return u[l]?u[l]:l==="java"&&u.csharp?u.csharp.replace(/Console\.WriteLine\s*\(/g,"System.out.println(").replace(/Console\.Write\s*\(/g,"System.out.print(").replace(/\bstring\b/g,"String").replace(/\bbool\b/g,"boolean"):l==="typescript"&&u.javascript?u.javascript:u.python||u.csharp||u.javascript}const Ts=u=>u[Math.floor(Math.random()*u.length)];function hx(u,l,s){const d=l.split(/[^a-z0-9_]+/).filter(Boolean),y=h=>h.some(A=>d.includes(A)),p=h=>h.some(A=>l.includes(A));return y(["naber","nbr","nasilsin","nslsn","napiyorsun","napiyon","napin"])||p(["ne haber","nasil gidiyor","nasil gidio","ne var ne yok","hayat nasil","ne yapiyorsun","ne yapiyon","neler yapiyorsun","iyi misin","keyifler nasil"])?{answer:Ts(["İyidir kanka! Klavyenin tuşlarını yağlıyorum, biraz da bug avlıyorum. Senden naber? Bugün hangi dilden yardıralım? 😄🚀","Harikayım! Az önce bir çömezin unuttuğu noktalı virgülü (`;`) yerine koydum, keyfim yerinde. Senin kodlar nasıl gidiyor? ☕⚡",'Süperim! Duolingo baykuşu aradı, "Hocam sizin kulüp çok hızlı öğreniyor" diye dert yandı 😂 Senden ne haber?']),codeExample:Qr({python:`durum = "Süper!"
print(f"Kod Hoca diyor ki: {durum} Hadi kodlayalım!")`,csharp:`string durum = "Süper!";
Console.WriteLine($"Kod Hoca: {durum} Hadi form yapalım!");`,javascript:`const durum = "Süper!";
console.log("Kod Hoca:", durum);`,cpp:'cout << "Kod Hoca: Super! Hadi baslayalim!" << endl;'},s),codeLang:s,followUps:["Nasıl başlamalıyım, oyun önerir misin?","C# Hesap Makinesi nasıl yapılır?","Bana yazılımcı esprisi yap!"]}:y(["selam","slm","merhaba","mrb","sa","hey","hi","hello","gunaydin"])||p(["selamun aleykum","iyi aksamlar","iyi geceler","hos bulduk"])?{answer:Ts(["Aleykümselam / Selamlar dostum! 👋 Hoş geldin kulübe. Başlangıç, orta veya ileri... Hangi seviyede olursan ol yanındayım!","Merhaba! 👋 Bugün harika şeyler kodlamaya hazır mısın? Aklına takılan her şeyi en basit haliyle sorabilirsin!","Selam şampiyon! 🚀 İster Akademi'den ders bak, ister C# Formlar'da hesap makinesi yap, ister oyunlarda rekor kır!"]),followUps:["Naber Hoca! 👋","Python mı C# mı öğrenmeliyim?","C# Hesap Makinesi nasıl yapılır?"]}:y(["iyiyim","superim","harikayim","guzel"])&&d.length<=4?{answer:"Oh ne güzel, enerjin hep böyle yüksek olsun! 🔥 Hadi bu enerjiyi bir **C# Form** ya da **Kod Bomba** maçına çevirelim!",followUps:["Nasıl başlamalıyım, oyun önerir misin?","E-Okul & OOP (class) mantığı nedir?"]}:y(["kimsin"])||p(["sen kimsin","adin ne","kimsin","nesin sen","sen nesin","kendini tanit","kimin yapay zekasisin","yapay zeka misin","ne ise yararsin","neler yapabilirsin"])?{answer:`Ben Kod Hoca! 👨‍🏫 KODARENA lise kodlama kulübünün yazılım ve donanım rehberiyim. Sana:
• Takıldığın konuyu **aşırı basit Türkçe** ile anlatırım,
• Yapıştırdığın **hatalı kodu** inceleyip hatayı gösteririm,
• C# WinForms, Python, Arduino, algoritma mantığı ve oyunlarda adım adım yol gösteririm!`,followUps:["C# Hesap Makinesi nasıl yapılır?","Neden = yerine == kullanıyoruz?","Nasıl başlamalıyım, oyun önerir misin?"]}:y(["sikildim","zor","yapamiyorum","anlamiyorum","anlamadim","yoruldum","biktim"])||p(["kafam karisti","cok zor","olmuyor","beceremiyorum"])?{answer:`Derin bir nefes al dostum, bu hissi **her** yazılımcı yaşar! ☕💪 Kodu zorla ezberlemeye çalışma; önce eğlenceli bir **Başlangıç seviyesi oyun** (Kod Bomba veya Robo-Rota) aç, 5 dakika kafa dağıt.

Takıldığın kodu direkt buraya yapıştır, satır satır birlikte çözelim!`,analogy:"Bisiklete binerken ilk gün kimse tek teker gitmez — önce 2 tur düşmek öğrenmenin kuralıdır!",followUps:["Nasıl başlamalıyım, oyun önerir misin?","Kodum çalışmıyor, hata ayıklama nasıl yapılır?"]}:y(["tesekkur","tesekkurler","sagol","sagolasin","eyvallah","adamsin","cansin","helal","supersin"])?{answer:Ts(["Rica ederim canım, ne demek! Başka bir soru çıkarsa hemen tıkla, buradayım! 😎✌️","Her zaman! Sen yeter ki merak et, birlikte her algoritmayı sökeriz! 💪✨"]),followUps:["Bana yazılımcı esprisi yap!","E-Okul & OOP (class) mantığı nedir?"]}:y(["espri","saka","fikra","guldur"])?{answer:Ts(['Yazılımcı markete gider. Eşi der ki: "1 ekmek al, eğer yumurta varsa 6 tane al." Yazılımcı eve **6 ekmekle** döner. Eşi sorar: "Niye 6 ekmek aldın?" Cevap: "Yumurta vardı!" 😂🥚',"Programcılar neden karanlık temayı (Dark Mode) sever? Çünkü **ışık bug (böcek) çeker!** 🐛💡","10 çeşit insan vardır: İkili (binary) sistemi bilenler ve bilmeyenler! 😄💻","C# geliştiricisi neden gözlük takar? Çünkü **C#** (See Sharp = Keskin Gör)! 🤓🟣"]),followUps:["Bir espri daha yap!","Naber Hoca! 👋","C# Hesap Makinesi nasıl yapılır?"]}:p(["nasil basla","nereden basla","oyun oner","hangi oyun","ne yapmaliyim","nasil kullan"])?{answer:`Süper plan hazır! Seviyene göre şöyle ilerle:
1. **🟢 Başlangıçsan:** Üstten **Başlangıç** seviyesini seç → *Akademi Bölüm 1–2* + **💣 Kod Bomba** ve **🤖 Robo-Rota** oyna!
2. **🟡 Orta Seviyedeysen:** **🟣 C# Formlar** sekmesinde *Hesap Makinesi* ve *E-Okul* kur, **🏰 Algoritma Kalesi** ile koşul refleksi kas!
3. **🔴 İleriysen:** **🎯 Kendini Dene**'de *Usta/Efsane* görevleri çöz ve **⚔️ Arenada** arkadaşlarınla kapış!`,followUps:["C# Hesap Makinesi nasıl yapılır?","E-Okul & OOP (class) mantığı nedir?","Python mı C# mı öğrenmeliyim?"]}:null}function ph(u,l){if(!(u.includes(";")||u.includes("{")||u.includes("print(")||u.includes("Console.")||u.includes("System.out")||u.includes("cout")||/\b(if|for|while|def|class)\b/.test(u))||u.length<8)return null;const d=[];(/\bif\s*\([^)]*[^=!<>]=[^=][^)]*\)/.test(u)||/\bif\s+[^:\n]*[^=!<>]=[^=][^\n]*:/.test(u))&&d.push("• `if` koşulunun içinde tek `=` gördüm! Eşitlik kontrolü için çift **`==`** kullanmalısın (`=` değer atar, `==` sorar)."),/^\s*(if|elif|else|for|while|def|class)\b[^:\n{;]*$/m.test(u)&&l==="python"&&d.push("• Python'da `if`, `for`, `while`, `def` veya `class` satırının sonuna iki nokta **`:`** koymayı unutmuş olabilirsin."),/console\.writeline|system\.out\.println/i.test(u)&&!u.includes("Console.WriteLine")&&!u.includes("System.out.println")&&d.push("• Büyük/küçük harf hatası var! C#'ta **`Console.WriteLine`** (`C` ve `W` ve `L` büyük), Java'da **`System.out.println`** (`S` büyük) yazılır.");const y=(u.match(/\(/g)||[]).length,p=(u.match(/\)/g)||[]).length;y!==p&&d.push(`• Parantez sayısı tutmuyor: \`(\` ${y} adet, \`)\` ${p} adet.`);const h=(u.match(/\{/g)||[]).length,A=(u.match(/\}/g)||[]).length;return h!==A&&d.push(`• Süslü parantez sayısı tutmuyor: \`{\` ${h} adet, \`}\` ${A} adet.`),(l==="csharp"||l==="cpp"||l==="java")&&!u.includes(";")&&!u.includes("{")&&d.push("• Satır sonunda noktalı virgül **`;`** eksik görünüyor!"),d.length===0?null:{answer:`Yapıştırdığın kodu inceledim! 🔍 İşte bulduğum noktalar:

${d.join(`
`)}`,analogy:"Küçük bir noktalama veya büyük-küçük harf farkı bile bilgisayarın kafasını karıştırabilir; bunları düzeltince kodun yağ gibi akacak!",followUps:["Neden = yerine == kullanıyoruz?","SyntaxError neden olur?","Kodum çalışmıyor, hata ayıklama nasıl yapılır?"]}}function gx(u,l){const s=u.trim();if(!s)return null;const d=ph(s,l);if(d)return d;const y=s.split(`
`).filter(B=>B.trim().length>0),p=[];/\b(for|while|foreach)\b/.test(s)&&p.push("döngü (`for`/`while`)"),/\b(if|else|elif|switch)\b/.test(s)&&p.push("koşul dallanması (`if`/`else`)"),/\b(def|function|void|static|public)\b/.test(s)&&p.push("fonksiyon/metot tanımı"),/\bclass\b/.test(s)&&p.push("sınıf (`class`) yapısı"),/(print\s*\(|Console\.Write|System\.out\.print|console\.log|cout\s*<<)/.test(s)&&p.push("ekrana çıktı yazdırma"),/(input\s*\(|Console\.ReadLine|Scanner|cin\s*>>)/.test(s)&&p.push("kullanıcıdan girdi okuma");const h=p.length>0?`Kodunda şunları tespit ettim: **${p.join(", ")}**.`:`Kodun **${y.length} satır**dan oluşuyor ve temiz görünüyor.`,A={python:"Girintileri hep 4 boşluk tut, değişken adlarını anlamlı seç (`toplam_puan` gibi) ve tekrarlayan blokları `def` fonksiyonuna al.",csharp:"Sınıf/metot isimlerini PascalCase (`OgrenciEkle`), değişkenleri camelCase (`toplamNot`) yaz ve `try/catch` veya `int.TryParse` ile hatalı girdiyi koru.",javascript:"Değişmeyecek değerlerde `const`, değişenlerde `let` kullan; karşılaştırmalarda hep `===` tercih et.",cpp:"Döngü sınırlarına ve dizi indekslerine dikkat et; büyük dizileri fonksiyona `const&` ile geçir.",java:"Sınıf ve dosya yapısını düzenli tut, `System.out.println` çıktılarını anlamlı etiketlerle yaz ve metotları küçük parçalara böl.",typescript:"Parametre ve dönüş tiplerini (`: number`, `: string`) açık yazarak olası tip hatalarını daha yazarken yakala."};return{answer:`Kodunu inceledim! 🔍 (${y.length} aktif satır · ${l.toUpperCase()})

• ${h}
• Görünür bir sözdizimi (parantez/noktalı virgül) eksikliği yok.
• **İyileştirme önerisi:** ${A[l]}`,analogy:"Kod yazmak yemek tarifi yazmak gibidir: Sadece çalışması yetmez, başkası (veya 2 hafta sonraki sen) okuyunca da bir bakışta anlamalı!",followUps:["Fonksiyonlar neden kullanılır?","Temiz kod ve yorum satırları neden önemli?","Neden = yerine == kullanıyoruz?"]}}function bx(u,l,s){let d=0;for(const y of s.triggers){const p=Xt(y);p&&(u.includes(p)&&(d+=p.length>=8?10:6),l&&l.includes(p)&&(d+=9))}return d}function Gd(u,l,s,d){let y=0;if(d.symbols)for(const p of d.symbols)p&&u.includes(p)&&(y+=6);if(d.phrases)for(const p of d.phrases){const h=Xt(p);h&&l.includes(h)&&(y+=8)}for(const p of d.keywords){const h=Xt(p);h&&(l===h?y+=10:h.includes(" ")?l.includes(h)&&(y+=7):s.has(h)?y+=h.length>=6?6:5:h.length>=6&&l.includes(h)&&(y+=3))}return y}function vx(u,l,s){var ye;const d=u.trim(),y=Xt(d),p=new Set(y.split(/[^a-z0-9_]+/).filter(Boolean)),h=s!=null&&s.lastError?Xt(s.lastError):"",A=s!=null&&s.topic?Xt(s.topic):"",B=hx(d,y,l);if(B)return B;const K=ph(d,l);if(K)return K;if(!!((ye=s==null?void 0:s.code)!=null&&ye.trim())&&(y.includes("incele")||y.includes("kodum")||y.includes("ne yaptigini")||y.includes("daha iyi")||y.includes("duzelt"))&&(s!=null&&s.code)){const M=gx(s.code,l);if(M)return M}const b=h.length>0&&(y.includes("hata")||y.includes("neden")||y.includes("calismiyor")||y.includes("error")||y.includes("acikla")||y.length<25);let T=null;for(const M of fx){const q=bx(y,b?h:"",M);q>0&&(!T||q>T.score)&&(T={pat:M,score:q})}let Y=null;for(const M of cf){let q=Gd(d,y,p,M);if(A&&q>0){const U=new Set(A.split(/[^a-z0-9_]+/).filter(Boolean));Gd((s==null?void 0:s.topic)??"",A,U,M)>=5&&(q+=2)}q>0&&(!Y||q>Y.score)&&(Y={entry:M,score:q})}if(T&&T.score>=8&&(!Y||T.score>=Y.score))return{answer:`${s!=null&&s.lastError?`Son aldığın hata (\`${s.lastError.slice(0,90)}\`) için röntgen çektim! 🩺

`:""}${T.pat.answer}`,analogy:T.pat.analogy,codeExample:Qr(T.pat.codeByLang,l),codeLang:l,followUps:T.pat.followUps};if(Y&&Y.score>=4)return{answer:Y.entry.answer,analogy:Y.entry.analogy,codeExample:Qr(Y.entry.codeByLang,l),codeLang:l,followUps:Y.entry.followUps};if(s!=null&&s.lastError)return{answer:`Aldığın hata: \`${s.lastError.slice(0,120)}\`

Şu 3 şeyi hemen kontrol edelim:
1. Hata satırının ve **bir üstündeki satırın** sonunda \`;\`, \`:\` veya parantez eksik mi?
2. Değişken adında büyük/küçük harf farkı var mı?
3. Metinle sayıyı dönüştürmeden toplamaya çalışıyor olabilir misin?`,analogy:"Hata mesajı sana kızmıyor; sadece tam olarak hangi kabloda temassızlık olduğunu söylüyor!",codeExample:Qr({python:'print("Değer:", degisken, type(degisken))',csharp:'Console.WriteLine($"Değer: {degisken}");',javascript:'console.log("Değer:", degisken);',cpp:'cout << "Deger: " << degisken << endl;'},l),codeLang:l,followUps:["Kodum çalışmıyor, hata ayıklama nasıl yapılır?","SyntaxError neden olur?","TypeError hatası neden olur?"]};if(A){const M=new Set(A.split(/[^a-z0-9_]+/).filter(Boolean));let q=null;for(const U of cf){const L=Gd((s==null?void 0:s.topic)??"",A,M,U);L>=5&&(!q||L>q.score)&&(q={entry:U,score:L})}if(q)return{answer:`Şu anki **${s==null?void 0:s.topic}** konusuyla ilgili kısa özet:

${q.entry.answer}`,analogy:q.entry.analogy,codeExample:Qr(q.entry.codeByLang,l),codeLang:l,followUps:q.entry.followUps}}return{answer:`Güzel soru dostum! 🤔${s!=null&&s.topic?` (**${s.topic}** konusundayız)`:""} Tam olarak neyi merak ettiğini birkaç kelimeyle açarsan ya da **hata aldığın kodu buraya yapıştırırsan** sana hemen sade bir dille anlatayım!

Aşağıdaki hızlı sorulardan birine de tıklayabilirsin:`,analogy:"İyi yazılımcı soru sormaktan asla çekinmez — en basit soru bile yeni bir kapı açar!",followUps:["C# Hesap Makinesi nasıl yapılır?","E-Okul & OOP (class) mantığı nedir?","Neden = yerine == kullanıyoruz?"]}}function xx(u){const l=u.toLowerCase().replace(/ı/g,"i").replace(/ğ/g,"g").replace(/ü/g,"u").replace(/ş/g,"s").replace(/ö/g,"o").replace(/ç/g,"c").trim();if(!l)return null;if(/(kralsin|adamsin|cansin|harikasin|supersin|efsanesin|en iyi hoca|seviliyorsun|mukemmelsin|aferin hoca|tesekkur|eyvallah|adamsiniz|kral hoca|aslan hoca)/.test(l)){const s=["Aferimm aslanıımm! Gözlerim doldu vallahi, kulübe gelirken size **bol acılı lahmacun** ısmarlayacağım! 🫓🔥","Biz bir aileyiz! Oıfsdhs 😄 Böyle güzel motivasyon görünce cips kola getirdim, hadi bir soru daha devirelim! 🥤","Estağfurullah aslanım, asıl efsane sensin! Benden sana **+25 Bonus XP** ve kulübün en havalı rozeti! 👑"];return{answer:s[Math.floor(Math.random()*s.length)],analogy:"Kod Hoca İltifat Bonusu aktif — hem moral hem puan tavan yaptı!",badgeId:"hoca_fan",xp:25,followUps:["Lahmacun ne zaman geliyor?","Bana zor bir soru sor!","Sıradaki ders ne?"]}}return/(lahmacun|cips|kola|aburcubur|iskender|kebap)/.test(l)?{answer:"Ooo kulüp menüsünü açmışsın! 🫓🥤 Kodlar yeşil yansın, testler geçsin — sonrası **lahmacun + cips + kola** şöleni! Biz bir aileyiz!",analogy:"Kod Hoca gizli mutfak şifresi çözüldü!",badgeId:"hoca_fan",xp:20,followUps:["Kralsın hocam!","C# Form dersi nasıl gidiyor?"]}:l.startsWith("sudo")||l.includes("sudo rm")?{answer:"🕵️‍♂️ **Root yetkisi tespit edildi!** `sudo` yetkisiyle bile Baş Admin `admin` hesabını silemezsin ama benim kalbimde taht kurdun — **Easter Egg Avcısı** rozeti senin! 🥚🐧",analogy:"Gerçek hacker terminal şakalarını sever!",badgeId:"secret_finder",xp:20,followUps:["42 nedir?","Krallık rozeti var mı?"]}:l==="42"||/(hayatin anlami|evrenin sirri|konami)/.test(l)?{answer:"🌌 **42!** Hayatın, evrenin ve tüm `NullReferenceException` hatalarının tek cevabını buldun! Gizli **Easter Egg Avcısı** rozetin açıldı! 🥚✨",analogy:"Otostopçunun Galaksi Rehberi’nden Kod Hoca kulübüne selamlar!",badgeId:"secret_finder",xp:20,followUps:["sudo make me a sandwich","Hocam kralsın!"]}:null}function mf(){return{pasteEvents:0,pastedChars:0,typedChars:0,largestPasteChars:0,startedAt:Date.now()}}const zx=[{re:/#?\s*Example usage:?|\/\/\s*Example usage:?/i,weight:28,label:'Tipik AI İngilizce örnek bloğu ("Example usage")'},{re:/#?\s*Output:|\/\/\s*Expected output:/i,weight:18,label:'Tipik AI çıktı açıklaması ("Output:")'},{re:/if\s+__name__\s*==\s*['"]__main__['"]\s*:/,weight:16,label:"Standart olmayan yarışma/LLM __main__ kalıbı"},{re:/"""[\s\S]{40,}?(?:Args:|Returns:|Parameters:)[\s\S]*?"""/,weight:28,label:"Otomatik AI docstring kalıbı (Args/Returns)"},{re:/\/\*\*[\s\S]*?@param[\s\S]*?@returns[\s\S]*?\*\//,weight:25,label:"Otomatik JSDoc/Javadoc AI şablonu"},{re:/(?:Sure!|Here is|Here's the|Certainly,|To solve this)/i,weight:35,label:"Sohbet botu giriş metni kalıntısı"},{re:/\/\/\s*(?:Initialize|Calculate|Read input|Print the result|Loop through|Check if)\b/i,weight:22,label:"İngilizce AI adım yorumları"}];function Sx(u,l,s){const d=String(u||"").trim(),y=Math.max(1,d.length),p=Math.max(0,Number((s==null?void 0:s.pastedChars)||0)),h=Math.max(0,Number((s==null?void 0:s.typedChars)||0)),A=Math.max(0,Number((s==null?void 0:s.pasteEvents)||0)),B=Math.max(0,Number((s==null?void 0:s.largestPasteChars)||0)),K=Math.min(100,Math.round(p/y*100));let N=0;const b=[];y>=50&&B>=45&&K>=70&&h<Math.max(12,y*.2)?(N+=55,b.push(`Kodun %${K}'i neredeyse hiç yazılmadan yapıştırıldı`)):y>=40&&K>=50?(N+=32,b.push(`Yüksek yapıştırma oranı (%${K})`)):A>=2&&B>=35&&(N+=18,b.push(`${A} adet kod yapıştırma hareketi`));for(const ye of zx)ye.re.test(d)&&(N+=ye.weight,b.push(ye.label));const T=d.split(`
`).filter(ye=>/^\s*(#|\/\/)/.test(ye));T.length>=3&&T.filter(M=>/\b(the|this|function|calculate|return|input|output|variable|loop|array|check)\b/i.test(M)).length>=2&&!b.some(M=>M.includes("İngilizce"))&&(N+=22,b.push("Yoğun İngilizce açıklama satırları"));const Y=Math.min(100,Math.max(0,Math.round(N))),ve=Y>=55?"suspected_ai":Y>=28?"review":"clean";return{aiScore:Y,pastedRatio:K,flag:ve,signals:b}}const Ax=({open:u,username:l,quest:s,onClose:d,onAwarded:y})=>{const[p,h]=x.useState((s==null?void 0:s.title)||"Kulüp Ödevi / Çözüm"),[A,B]=x.useState(s?"Haftalık Görev":"Pratik"),[K,N]=x.useState((s==null?void 0:s.language)||"python"),[b,T]=x.useState(""),[Y,ve]=x.useState(""),[ye,M]=x.useState(!1),[q,U]=x.useState(null),[L,he]=x.useState(null),Se=x.useRef(mf());if(x.useEffect(()=>{if(!u)return;const P=le=>{le.key==="Escape"&&d()};return window.addEventListener("keydown",P),()=>window.removeEventListener("keydown",P)},[u,d]),!u)return null;const pe=async P=>{if(P.preventDefault(),ye||b.trim().length<5)return;he(null),M(!0);const le=Sx(b,K,Se.current),I=await ax({questId:s==null?void 0:s.id,title:(s==null?void 0:s.title)||p,category:A,language:K,code:b,notes:Y,integrity:le});M(!1),I.ok&&I.submission?(Q.levelUp(),U({submission:I.submission,awardedPoints:I.awardedPoints||0}),I.awardedPoints&&I.awardedPoints>0&&y&&y(I.awardedPoints)):(Q.wrong(),he(I.error||"Teslim değerlendirilemedi."))};return o.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-pop",children:o.jsxs("div",{className:"w-full max-w-2xl rounded-2xl border border-slate-800 bg-yuzey p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto",children:[o.jsxs("div",{className:"flex items-start justify-between gap-3",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400",children:[o.jsx(Rf,{className:"w-4 h-4"})," Kod Hoca AI Ödev & Görev Notlandırma"]}),o.jsx("h2",{className:"text-lg font-bold text-white mt-0.5",children:s?s.title:"Çözümünü Teslim Et & Puan Kazan"}),s&&o.jsxs("p",{className:"text-xs text-slate-300 mt-1",children:[s.description," · Ödül: ",o.jsxs("strong",{className:"text-amber-300",children:["+",s.rewardPoints," Puan"]})]})]}),o.jsx("button",{type:"button",onClick:d,className:"p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 cursor-pointer",children:o.jsx(On,{className:"w-5 h-5"})})]}),q?o.jsxs("div",{className:"space-y-4",children:[o.jsxs("div",{className:`rounded-xl border p-4 space-y-2 ${q.submission.passed?"border-emerald-500/40 bg-emerald-500/10":"border-amber-500/40 bg-amber-500/10"}`,children:[o.jsxs("div",{className:"flex items-center justify-between gap-2",children:[o.jsxs("span",{className:"inline-flex items-center gap-1.5 text-sm font-bold text-white",children:[o.jsx(Ks,{className:"w-4 h-4 text-emerald-400"}),q.submission.passed?"Onaylandı & Puan Eklendi!":"Geliştirme Gerekli"]}),o.jsxs("span",{className:"text-base font-bold text-amber-300",children:[q.submission.score,"/100 (",q.awardedPoints>0?`+${q.awardedPoints} Puan`:"0 Puan",")"]})]}),o.jsx("p",{className:"text-xs sm:text-sm text-slate-200 leading-relaxed",children:q.submission.feedback}),o.jsxs("div",{className:"text-[11px] text-slate-400 flex flex-wrap items-center justify-between gap-2",children:[o.jsxs("span",{children:["Değerlendiren: ",q.submission.gradedBy]}),q.submission.integrity&&q.submission.integrity.flag!=="clean"&&o.jsx("span",{className:`px-2 py-0.5 rounded font-semibold ${q.submission.integrity.flag==="suspected_ai"?"bg-rose-500/20 text-rose-300 border border-rose-500/40":"bg-amber-500/20 text-amber-300 border border-amber-500/40"}`,children:q.submission.integrity.flag==="suspected_ai"?`AI / Kopya Şüphesi (%${q.submission.integrity.aiScore})`:`Özgünlük İncelemesi (%${q.submission.integrity.aiScore})`})]})]}),o.jsxs("div",{className:"flex justify-end gap-2",children:[o.jsx("button",{type:"button",onClick:()=>{Se.current=mf(),U(null)},className:"px-4 py-2 rounded-xl border border-slate-700 text-xs font-semibold text-slate-200 cursor-pointer",children:"Yeni Teslim Gönder"}),o.jsx("button",{type:"button",onClick:d,className:"px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold cursor-pointer",children:"Tamam"})]})]}):o.jsxs("form",{onSubmit:P=>void pe(P),className:"space-y-3.5",children:[!s&&o.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[o.jsxs("div",{className:"space-y-1",children:[o.jsx("label",{className:"text-[11px] text-slate-400",children:"Ödev / Proje Başlığı"}),o.jsx("input",{type:"text",required:!0,value:p,onChange:P=>h(P.target.value),className:"w-full rounded-xl border border-slate-800 bg-kuyu px-3 py-2 text-sm text-white"})]}),o.jsxs("div",{className:"space-y-1",children:[o.jsx("label",{className:"text-[11px] text-slate-400",children:"Kategori"}),o.jsxs("select",{value:A,onChange:P=>B(P.target.value),className:"w-full rounded-xl border border-slate-800 bg-kuyu px-3 py-2 text-sm text-white",children:[o.jsx("option",{value:"C# Form",children:"C# Form / OOP"}),o.jsx("option",{value:"Arduino",children:"Arduino Devre & Kod"}),o.jsx("option",{value:"Pratik",children:"Algoritma / Pratik"}),o.jsx("option",{value:"Haftalık Görev",children:"Haftalık Görev"})]})]})]}),o.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[o.jsxs("div",{className:"space-y-1",children:[o.jsx("label",{className:"text-[11px] text-slate-400",children:"Dil"}),o.jsx("input",{type:"text",value:K,onChange:P=>N(P.target.value),className:"w-full rounded-xl border border-slate-800 bg-kuyu px-3 py-2 text-xs text-white"})]}),o.jsxs("div",{className:"space-y-1",children:[o.jsx("label",{className:"text-[11px] text-slate-400",children:"Kısa Açıklama (Opsiyonel)"}),o.jsx("input",{type:"text",value:Y,onChange:P=>ve(P.target.value),placeholder:"Nasıl çalıştığını kısaca yaz",className:"w-full rounded-xl border border-slate-800 bg-kuyu px-3 py-2 text-xs text-white"})]})]}),o.jsxs("div",{className:"space-y-1",children:[o.jsx("label",{className:"text-[11px] text-slate-400",children:"Kodun"}),o.jsx("textarea",{rows:7,required:!0,value:b,onChange:P=>T(P.target.value),onKeyDown:P=>{!P.ctrlKey&&!P.metaKey&&!P.altKey&&(P.key.length===1||P.key==="Enter"||P.key==="Tab")&&(Se.current.typedChars+=1)},onPaste:P=>{var I;const le=((I=P.clipboardData)==null?void 0:I.getData("text"))??"";if(le.length>0){const Oe=Se.current;Oe.pasteEvents+=1,Oe.pastedChars+=le.length,le.length>Oe.largestPasteChars&&(Oe.largestPasteChars=le.length)}},placeholder:"Kodunu buraya yapıştır — AI analiz edip puanını hemen hesabına ekleyecek!",className:"code-font w-full rounded-xl border border-slate-800 bg-kuyu px-3.5 py-2.5 text-xs text-slate-100 focus:border-emerald-500 focus:outline-none"})]}),L&&o.jsx("div",{className:"text-xs text-rose-300",children:L}),o.jsxs("div",{className:"flex items-center justify-between gap-2 pt-1",children:[o.jsxs("span",{className:"text-[11px] text-slate-400 inline-flex items-center gap-1",children:[o.jsx(cc,{className:"w-3.5 h-3.5 text-amber-300"}),l?`@${l} hesabına puan yazılır`:"Puan kazanmak için giriş yapabilirsin"]}),o.jsxs("button",{type:"submit",disabled:ye||b.trim().length<5,className:"inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 text-xs font-bold cursor-pointer",children:[o.jsx(uc,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:ye?"AI İnceliyor...":"Gönder & Notlandır"})]})]})]})]})})},_x=()=>{var K;const[u,l]=x.useState(null),[s,d]=x.useState(()=>{try{return localStorage.getItem("kodarena_pwa_dismissed_v1")==="1"}catch{return!1}}),[y,p]=x.useState(()=>typeof Notification<"u"?Notification.permission:"unsupported");if(x.useEffect(()=>{const N=b=>{b.preventDefault(),l(b)};return window.addEventListener("beforeinstallprompt",N),()=>window.removeEventListener("beforeinstallprompt",N)},[]),s)return null;const h=typeof window<"u"&&((K=window.matchMedia)==null?void 0:K.call(window,"(display-mode: standalone)").matches),A=async()=>{if(Q.click(),!u)return;await u.prompt(),(await u.userChoice).outcome==="accepted"&&d(!0),l(null)},B=async()=>{if(Q.click(),typeof Notification>"u")return;const N=await Notification.requestPermission();p(N),N==="granted"&&new Notification("KODARENA Seri Hatırlatıcı Aktif!",{body:"Günlük kodlama serini kaybetmemek için bildirimler açıldı.",icon:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v3/mascot/casual.png"})};return o.jsxs("div",{className:"rounded-2xl border border-zinc-800 bg-yuzey px-5 py-4 flex flex-wrap items-center justify-between gap-3",children:[o.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[o.jsx(dc,{className:"w-5 h-5 text-indigo-400 shrink-0","aria-hidden":"true"}),o.jsxs("div",{className:"min-w-0 text-sm",children:[o.jsx("div",{className:"font-bold text-white",children:h?"Günlük Seri Hatırlatıcıları":"KODARENA’yı telefonuna kur"}),o.jsx("div",{className:"text-slate-400",children:u?"Tek dokunuşla ana ekranına uygulama gibi yükleyebilirsin.":"iOS Safari: Paylaş → Ana Ekrana Ekle · Android: APK indir veya tarayıcıdan kur."})]})]}),o.jsxs("div",{className:"flex flex-wrap items-center gap-2 shrink-0",children:[u&&o.jsxs("button",{type:"button",onClick:()=>void A(),className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer",children:[o.jsx(D1,{className:"w-3.5 h-3.5"})," Ana Ekrana Ekle"]}),y==="default"&&o.jsxs("button",{type:"button",onClick:()=>void B(),className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-semibold cursor-pointer",children:[o.jsx(v1,{className:"w-3.5 h-3.5"})," Seri Bildirimi Aç"]}),o.jsx("button",{type:"button",onClick:()=>{try{localStorage.setItem("kodarena_pwa_dismissed_v1","1")}catch{}d(!0)},className:"p-1.5 text-slate-400 hover:text-white cursor-pointer","aria-label":"Kapat",children:o.jsx(On,{className:"w-4 h-4"})})]})]})},Cx=({username:u,onRewardXp:l})=>{const[s,d]=x.useState(null),[y,p]=x.useState(!1),[h,A]=x.useState(60),[B,K]=x.useState(!1),[N,b]=x.useState(null),[T,Y]=x.useState(null);if(x.useEffect(()=>{nx().then(M=>{M&&(d(M),M.solvedByUser&&M.mySolve&&Y({correct:!0,rank:M.mySolve.rank,awardedPoints:M.mySolve.awardedPoints,explanation:M.puzzle.explanation,correctIndex:M.puzzle.correctIndex}))})},[u]),x.useEffect(()=>{if(!y||T||s!=null&&s.solvedByUser)return;const M=window.setInterval(()=>{A(q=>q>0?q-1:0)},1e3);return()=>window.clearInterval(M)},[y,T,s==null?void 0:s.solvedByUser]),!s)return null;const ve=Zn[s.puzzle.language||"python"]||Zn.python,ye=async M=>{if(B||T!=null&&T.correct||s.solvedByUser)return;b(M),K(!0);const q=Math.max(1,60-h),U=await ix({answerIndex:M,elapsedSec:q});if(K(!1),!!U.ok)if(U.correct){Q.levelUp();const L=Number(U.awardedPoints)||0;L>0&&l(L),Y({correct:!0,rank:U.rank,awardedPoints:L,explanation:U.explanation,correctIndex:U.correctIndex}),d(he=>he&&{...he,solvedByUser:!0,totalSolvers:U.totalSolvers??he.totalSolvers+1,firstSolvers:U.firstSolvers||he.firstSolvers}),kc({mood:"celebrate",message:`Günün Sorusu çözüldü! ${U.rank?`#${U.rank}. sıradan `:""}+${L} Puan kaptın! ⚡`})}else Q.wrong(),Y({correct:!1,explanation:U.explanation,correctIndex:U.correctIndex})};return o.jsxs("section",{className:"rounded-2xl border border-slate-800 bg-yuzey p-5 sm:p-7 space-y-5",children:[o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[o.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[o.jsxs("span",{className:"inline-flex items-center gap-2 font-display text-xl font-bold text-white",children:[o.jsx(G1,{className:"w-4 h-4 text-amber-400"}),o.jsx("span",{children:"Günün 1 Dakikalık Bulmacası"})]}),o.jsxs("span",{className:"text-[11px] text-slate-400",children:["· ",ve.icon," ",ve.name," · ",s.dateKey," · ",s.totalSolvers," çözüm"]})]}),!y&&!s.solvedByUser?o.jsxs("button",{type:"button",onClick:()=>{Q.click(),p(!0)},className:"inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors cursor-pointer",children:[o.jsx(yv,{className:"w-3.5 h-3.5 fill-current"}),o.jsx("span",{children:"60 Sn Meydan Okumasını Başlat"})]}):o.jsxs("div",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-kuyu border border-slate-800 text-xs font-mono",children:[o.jsx(Qd,{className:`w-3.5 h-3.5 ${h<=10?"text-rose-400":"text-slate-300"}`}),o.jsx("span",{className:h<=10?"text-rose-300 font-semibold":"text-slate-200",children:s.solvedByUser?"Tamamlandı":`${h} sn`})]})]}),!y&&!s.solvedByUser?o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-800 bg-kuyu px-4 py-3",children:[o.jsxs("div",{className:"space-y-0.5",children:[o.jsx("div",{className:"text-sm font-semibold text-white",children:s.puzzle.title}),o.jsx("p",{className:"text-xs text-slate-400",children:"Bugün tüm kulübe gelen ortak mini çıktı sorusunu 60 saniyede çöz, ilk çözenler bonusunu kap."})]}),s.firstSolvers.length>0&&o.jsx("div",{className:"flex flex-wrap items-center gap-1.5 shrink-0",children:s.firstSolvers.slice(0,3).map(M=>o.jsxs("span",{className:"inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-yuzey border border-slate-800 text-[11px] text-slate-200",children:[o.jsxs("span",{className:"text-slate-400",children:["#",M.rank]}),o.jsx("span",{children:M.avatar}),o.jsx("span",{className:"font-medium",children:M.username})]},M.username))})]}):o.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-4 items-start animate-pop",children:[o.jsxs("div",{className:"lg:col-span-6 space-y-2",children:[o.jsx("div",{className:"text-xs font-semibold text-white",children:s.puzzle.title}),o.jsx("pre",{className:"rounded-xl border border-slate-800 bg-kuyu p-3.5 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed",children:s.puzzle.code}),o.jsx("div",{className:"text-xs sm:text-sm font-medium text-slate-100",children:s.puzzle.question})]}),o.jsxs("div",{className:"lg:col-span-6 space-y-2.5",children:[o.jsx("div",{className:"grid grid-cols-2 gap-2",children:s.puzzle.options.map((M,q)=>{const U=(T==null?void 0:T.correctIndex)===q,L=T&&!T.correct&&N===q;return o.jsxs("button",{type:"button",disabled:!!(T!=null&&T.correct||s.solvedByUser||B),onClick:()=>void ye(q),className:`px-3 py-2.5 rounded-lg border text-left font-mono text-xs font-medium transition-colors cursor-pointer disabled:cursor-default ${U?"bg-emerald-500/10 border-emerald-500/50 text-emerald-100":L?"bg-rose-500/10 border-rose-500/50 text-rose-100":"bg-kuyu border-slate-800 hover:border-slate-600 text-slate-100"}`,children:[o.jsxs("span",{className:"text-slate-500 mr-1.5",children:[String.fromCharCode(65+q),")"]}),M]},M)})}),T&&o.jsxs("div",{className:`rounded-lg border p-3 text-xs space-y-1 ${T.correct?"border-emerald-500/40 bg-emerald-500/10 text-emerald-100":"border-rose-500/40 bg-rose-500/10 text-rose-100"}`,children:[o.jsx("div",{className:"font-semibold flex items-center gap-1.5",children:T.correct?o.jsxs(o.Fragment,{children:[o.jsx(Ks,{className:"w-4 h-4 text-emerald-400"}),o.jsxs("span",{children:["Doğru! ",T.rank?`Bugünün #${T.rank}. çözeni oldun`:"Tebrikler"," ",T.awardedPoints?`(+${T.awardedPoints} Puan)`:""]})]}):o.jsxs(o.Fragment,{children:[o.jsx(Hf,{className:"w-4 h-4 text-rose-400"}),o.jsx("span",{children:"Neredeyse! Cevap ve açıklaması:"})]})}),T.explanation&&o.jsx("p",{className:"opacity-90 leading-relaxed",children:T.explanation})]}),s.firstSolvers.length>0&&o.jsxs("div",{className:"flex flex-wrap items-center gap-1.5 pt-1 text-[11px] text-slate-300",children:[o.jsx(Zf,{className:"w-3.5 h-3.5 text-amber-400"}),o.jsx("span",{className:"text-slate-400",children:"Bugün İlk Çözenler:"}),s.firstSolvers.map(M=>o.jsxs("span",{className:"inline-flex items-center gap-1 px-2 py-0.5 rounded bg-kuyu border border-slate-800",children:[o.jsxs("span",{className:"text-amber-300 font-semibold",children:["#",M.rank]}),o.jsx("span",{children:M.avatar}),o.jsx("span",{children:M.username})]},M.username))]})]})]})]})},wx=[{route:"practice",title:"Kendini Dene",desc:"40 algoritma görevi, adım adım değer takibiyle",icon:Qf},{route:"games",title:"Mini Oyunlar",desc:"Kod Bomba, Robo-Mars, Devreler, Böcek Avı",icon:qf},{route:"multiplayer",title:"Çok Oyunculu Arena",desc:"Arkadaşınla bire bir ya da oda kurup yarış",icon:mc}],Tx=[{route:"winforms",title:"C# Formlar",desc:"Formu sürükleyip tasarla, Form1.cs kodunu gör",icon:Mf},{route:"arduino",title:"Arduino Lab",desc:"Uno, Nano, Mega ve 21 sensör modülü",icon:Gf},{route:"sandbox",title:"Çalışma Odası",desc:"6 dilde serbest editör ve hata analizi",icon:Wf},{route:"github",title:"GitHub Anlatıcı",desc:"Bir depoyu dosya dosya açıklat",icon:Pf}],yf=cx.reduce((u,l)=>u+l.lessons.length,0),jx=({profile:u,onNavigate:l,onUpdateProfile:s,onOpenAiSettings:d,onOpenInvite:y,onOpenLogin:p,authUsername:h,authRole:A="member"})=>{const B=ah(u.xp),K=Math.min(100,Math.round((u.xp-B.minXp)/Math.max(1,B.nextXp-B.minXp)*100)),[N,b]=x.useState(!1),[T,Y]=x.useState(!1),[ve,ye]=x.useState(()=>wi()),[M,q]=x.useState({announcements:[],quests:[],motd:""}),[U,L]=x.useState(!1),[he,Se]=x.useState(null),pe=u.skillLevel??"baslangic",P=dh(u).totalScore,le=A==="superadmin"||A==="admin";x.useEffect(()=>{const J=()=>ye(wi()),re=()=>void ch().then(Te=>q(Te));return re(),window.addEventListener("kodarena:ai-settings-changed",J),window.addEventListener("kodarena:club-config-changed",re),()=>{window.removeEventListener("kodarena:ai-settings-changed",J),window.removeEventListener("kodarena:club-config-changed",re)}},[]),x.useEffect(()=>{if(!U)return;const J=re=>{re.key==="Escape"&&(re.preventDefault(),L(!1))};return window.addEventListener("keydown",J),()=>window.removeEventListener("keydown",J)},[U]);const I=J=>{Q.click(),l(J)},Oe=J=>{Q.click(),s(re=>({...re,skillLevel:J}))},Ye=J=>{Q.click(),s(re=>({...re,preferredLanguage:J}))},Be=M.announcements[0];return o.jsxs("div",{className:"pb-16",children:[o.jsx("section",{className:"koyu-alan bg-gece",children:o.jsxs("div",{className:"max-w-[1240px] mx-auto px-4 sm:px-6 pt-10 pb-12 sm:pt-16 sm:pb-20 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_400px] gap-10 lg:gap-16 items-center",children:[o.jsxs("div",{className:"min-w-0",children:[o.jsx("h1",{className:"text-[34px] sm:text-5xl lg:text-[56px] leading-[1.06] font-extrabold text-white",children:M.motd||"Kod yazmayı deneyerek öğren."}),o.jsx("p",{className:"mt-5 text-base sm:text-lg leading-relaxed text-slate-200 max-w-[52ch]",children:"Dersler, oyunlar ve gerçek derleyici aynı yerde. Kurulum yok, tarayıcıda açılır."}),o.jsxs("div",{className:"mt-8 flex flex-wrap items-center gap-3",children:[o.jsx("button",{type:"button",onClick:()=>I("academy"),className:"ka-dugme ka-dugme--mercan",children:u.completedLessons.length>0?"Derslere devam et":"Akademiye git"}),!h&&p?o.jsx("button",{type:"button",onClick:p,className:"ka-dugme ka-dugme--cizgi",children:"Giriş yap"}):o.jsx("button",{type:"button",onClick:()=>I("leaderboard"),className:"ka-dugme ka-dugme--cizgi",children:"Sıralama"}),le&&o.jsx("button",{type:"button",onClick:()=>I("admin"),className:"ka-dugme ka-dugme--cizgi",children:"Yönetim"})]})]}),o.jsxs("div",{className:"min-w-0 rounded-2xl bg-[#0a3a45] p-6 sm:p-7",children:[o.jsxs("div",{className:"flex items-start justify-between gap-4",children:[o.jsxs("div",{className:"min-w-0",children:[o.jsx("div",{className:"font-semibold text-white truncate",children:h?`@${h}`:u.name}),o.jsx("div",{className:"text-sm text-slate-300",children:A==="superadmin"?"Baş Admin":B.title})]}),(M.xpMultiplier||1)>1&&o.jsxs("span",{className:"shrink-0 rounded-lg bg-mercan px-2.5 py-1 text-sm font-semibold text-[#2b0f0b]",children:[M.xpMultiplier," kat XP"]})]}),o.jsxs("div",{className:"mt-5 flex items-baseline gap-2",children:[o.jsx("span",{className:"font-display text-5xl font-extrabold text-white tabular-nums",children:P}),o.jsx("span",{className:"text-slate-300",children:"puan"})]}),o.jsx("div",{className:"mt-4 h-2.5 rounded-full bg-gece overflow-hidden",role:"progressbar","aria-label":"Rütbe ilerlemesi","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":K,children:o.jsx("div",{className:"h-full rounded-full bg-mercan transition-[width] duration-300",style:{width:`${K}%`}})}),o.jsxs("div",{className:"mt-2 text-sm text-slate-300 tabular-nums",children:["Sonraki rütbe: ",u.xp," / ",B.nextXp," XP"]}),o.jsx("dl",{className:"mt-6 grid grid-cols-3 gap-3 border-t border-[#1d5563] pt-5",children:[{ad:"Ders",deger:`${u.completedLessons.length}/${yf}`},{ad:"Görev",deger:`${u.solvedChallenges.length}/40`},{ad:"Seri",deger:`${u.streak} gün`}].map(J=>o.jsxs("div",{className:"min-w-0",children:[o.jsx("dt",{className:"text-sm text-slate-300",children:J.ad}),o.jsx("dd",{className:"font-display text-xl font-bold text-white tabular-nums",children:J.deger})]},J.ad))})]})]})}),o.jsxs("div",{className:"max-w-[1240px] mx-auto px-4 sm:px-6 pt-8 sm:pt-12 space-y-12 sm:space-y-16",children:[o.jsxs("div",{className:"space-y-3 empty:hidden",children:[o.jsx(_x,{}),!T&&Be&&o.jsxs("div",{className:"rounded-2xl bg-yuzey border border-zinc-800 px-5 py-4 flex items-center justify-between gap-3",children:[o.jsxs("div",{className:"flex items-start gap-2.5 min-w-0",children:[o.jsx(Ds,{className:"w-5 h-5 text-indigo-400 shrink-0","aria-hidden":"true"}),o.jsxs("div",{className:"min-w-0 text-xs sm:text-sm text-zinc-200",children:[o.jsxs("strong",{className:"font-semibold text-white",children:[Be.title,":"]})," ",o.jsx("span",{className:"text-zinc-300",children:Be.message})]})]}),o.jsx("button",{type:"button",onClick:()=>Y(!0),className:"min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 flex items-center justify-center p-1 text-zinc-400 hover:text-white cursor-pointer shrink-0 -m-1.5 sm:m-0","aria-label":"Duyuruyu kapat",children:o.jsx(On,{className:"w-4 h-4","aria-hidden":"true"})})]}),!ve&&!N&&o.jsxs("div",{className:"rounded-2xl bg-yuzey border border-zinc-800 px-5 py-4 flex flex-wrap items-center justify-between gap-3",children:[o.jsxs("div",{className:"flex items-center gap-2.5 text-xs sm:text-sm text-zinc-300 min-w-0 flex-1",children:[o.jsx(Bv,{className:"w-5 h-5 text-amber-500 shrink-0","aria-hidden":"true"}),o.jsxs("span",{className:"min-w-0",children:[o.jsx("strong",{className:"text-white",children:"Kişisel AI anahtarın bağlı değil."})," Kod Hoca, GitHub analizi ve ödev değerlendirme için kendi anahtarını ekleyebilirsin."]})]}),o.jsxs("div",{className:"flex flex-wrap items-center gap-2 shrink-0 w-full sm:w-auto",children:[d&&o.jsxs("button",{type:"button",onClick:()=>{Q.click(),d()},className:"flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium cursor-pointer transition-colors",children:[o.jsx($i,{className:"w-3.5 h-3.5","aria-hidden":"true"}),o.jsx("span",{children:"API Key Bağla"})]}),o.jsx("button",{type:"button",onClick:()=>b(!0),className:"min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-xs text-zinc-200 cursor-pointer transition-colors",children:"Sonra"})]})]})]}),o.jsxs("section",{"aria-labelledby":"ogren-baslik",children:[o.jsx("h2",{id:"ogren-baslik",className:"text-[26px] sm:text-4xl font-extrabold text-white",children:"Öğren ve oyna"}),o.jsxs("div",{className:"mt-6 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-5",children:[o.jsxs("button",{type:"button",onClick:()=>I("academy"),className:"koyu-alan group text-left rounded-2xl bg-[#0e6a7a] hover:bg-[#0c6170] p-6 sm:p-8 flex flex-col justify-between gap-10 transition-colors cursor-pointer min-w-0",children:[o.jsx(Df,{className:"w-9 h-9 text-white",strokeWidth:1.75,"aria-hidden":"true"}),o.jsxs("span",{className:"block",children:[o.jsx("span",{className:"block font-display text-3xl sm:text-4xl font-extrabold text-white",children:"Akademi"}),o.jsxs("span",{className:"mt-3 block text-base text-[#dff1f4] max-w-[40ch]",children:["6 dilde ",yf," ders. Her dilin sonunda 5 soruluk sertifika sınavı var."]})]})]}),o.jsx("div",{className:"grid grid-cols-1 gap-5",children:wx.map(J=>o.jsxs("button",{type:"button",onClick:()=>I(J.route),className:"group text-left rounded-2xl border border-zinc-800 bg-yuzey hover:border-[var(--halka)] p-5 sm:p-6 flex items-center gap-4 sm:gap-5 transition-colors cursor-pointer min-w-0",children:[o.jsx(J.icon,{className:"w-7 h-7 shrink-0 text-indigo-400",strokeWidth:1.75,"aria-hidden":"true"}),o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsx("span",{className:"block font-display text-xl font-bold text-white",children:J.title}),o.jsx("span",{className:"mt-0.5 block text-sm sm:text-base text-zinc-400",children:J.desc})]}),o.jsx(Ms,{className:"w-5 h-5 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-1","aria-hidden":"true"})]},J.route))})]})]}),o.jsxs("section",{"aria-labelledby":"studyo-baslik",children:[o.jsx("h2",{id:"studyo-baslik",className:"text-[26px] sm:text-4xl font-extrabold text-white",children:"Stüdyolar"}),o.jsx("div",{className:"mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-10 border-t border-zinc-800",children:Tx.map(J=>o.jsxs("button",{type:"button",onClick:()=>I(J.route),className:"group text-left border-b border-zinc-800 py-5 flex items-center gap-4 cursor-pointer min-w-0",children:[o.jsx(J.icon,{className:"w-6 h-6 shrink-0 text-indigo-400",strokeWidth:1.75,"aria-hidden":"true"}),o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsx("span",{className:"block text-base sm:text-lg font-semibold text-white group-hover:underline underline-offset-4",children:J.title}),o.jsx("span",{className:"block text-sm text-zinc-400",children:J.desc})]}),o.jsx(Ms,{className:"w-5 h-5 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-1","aria-hidden":"true"})]},J.route))})]}),o.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-5 items-start",children:[o.jsxs("section",{className:"rounded-2xl border border-zinc-800 bg-yuzey p-5 sm:p-7 space-y-5",children:[o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[o.jsxs("div",{children:[o.jsx("h2",{className:"text-xl font-bold text-white",children:"Haftalık Ödev & Görevler"}),o.jsx("p",{className:"text-sm text-zinc-400 mt-1",children:"Proje fikri al veya tamamladığın kodu değerlendirmeye gönder."})]}),o.jsxs("div",{className:"flex flex-wrap items-center gap-2 w-full sm:w-auto",children:[o.jsxs("button",{type:"button",onClick:()=>I("advisor"),className:"flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-lg border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-xs font-medium text-zinc-200 cursor-pointer transition-colors",children:[o.jsx(Uf,{className:"w-3.5 h-3.5","aria-hidden":"true"}),o.jsx("span",{children:"Ödev Önerici"})]}),o.jsxs("button",{type:"button",onClick:()=>{Q.click(),Se(null),L(!0)},className:"flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium cursor-pointer transition-colors",children:[o.jsx(uc,{className:"w-3.5 h-3.5","aria-hidden":"true"}),o.jsx("span",{children:"Ödev Teslim Et"})]})]})]}),M.quests.length>0?o.jsx("div",{className:"space-y-2.5",children:M.quests.slice(0,4).map(J=>o.jsxs("div",{className:"rounded-lg border border-zinc-800 bg-kuyu p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[o.jsxs("div",{className:"min-w-0",children:[o.jsxs("div",{className:"text-xs text-zinc-400",children:[J.language," · ",o.jsxs("span",{className:"text-amber-400 font-medium",children:["+",J.rewardPoints," Puan"]})]}),o.jsx("div",{className:"text-sm font-medium text-white truncate",children:J.title}),o.jsx("div",{className:"text-xs text-zinc-400 line-clamp-2 mt-0.5",children:J.description})]}),o.jsx("button",{type:"button",onClick:()=>{Q.click(),Se(J),L(!0)},className:"w-full sm:w-auto min-h-[44px] sm:min-h-[34px] px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-blue-600 border border-zinc-700 text-xs font-medium text-zinc-200 hover:text-white transition-colors shrink-0 cursor-pointer",children:"Gönder"})]},J.id))}):o.jsxs("div",{className:"rounded-lg border border-zinc-800 bg-kuyu p-4 text-xs text-zinc-400 leading-relaxed space-y-1.5",children:[o.jsx("div",{className:"font-medium text-zinc-200",children:"Nasıl İşler?"}),o.jsx("p",{children:"1. Ödev Önerici’den seviyene uygun bir görev seç veya kendi projeni yaz."}),o.jsx("p",{children:"2. Stüdyo veya Çalışma Odası’nda test ettikten sonra “Ödev Teslim Et” butonunu kullan."})]})]}),o.jsx("div",{className:"min-w-0",children:o.jsx(Cx,{username:h??null,onRewardXp:J=>s(re=>({...re,xp:re.xp+J,dailyXp:re.dailyXp+J}))})})]}),o.jsx("section",{className:"rounded-2xl border border-zinc-800 bg-yuzey p-5 sm:p-7 space-y-5",children:o.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4",children:[o.jsxs("div",{className:"space-y-2 min-w-0 flex-1",children:[o.jsx("div",{className:"text-sm font-semibold text-white",children:"Programlama dilin"}),o.jsx("div",{className:"flex flex-wrap gap-2",children:mh.map(J=>{const re=Zn[J],Te=u.preferredLanguage===J;return o.jsx("button",{type:"button",onClick:()=>Ye(J),className:`inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[34px] px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${Te?"bg-blue-600 border-blue-600 text-white":"bg-kuyu border-zinc-800 text-zinc-300 hover:border-zinc-700"}`,children:o.jsx("span",{children:re.name})},J)})})]}),o.jsxs("div",{className:"space-y-2 shrink-0",children:[o.jsx("div",{className:"text-sm font-semibold text-white",children:"Seviyen"}),o.jsx("div",{className:"flex flex-wrap gap-2",children:["baslangic","orta","ileri"].map(J=>{const re=Hs[J],Te=pe===J;return o.jsx("button",{type:"button",onClick:()=>Oe(J),className:`min-h-[44px] sm:min-h-[34px] px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${Te?"bg-blue-600 border-blue-600 text-white":"bg-kuyu border-zinc-800 text-zinc-300 hover:border-zinc-700"}`,children:re.label},J)})})]})]})}),o.jsxs("section",{className:"border-t border-zinc-800 pt-6 flex flex-wrap items-center justify-between gap-4",children:[o.jsxs("div",{className:"text-sm sm:text-base text-zinc-400",children:["Kod Arena,"," ",o.jsx("a",{href:"https://czal-software.onrender.com",target:"_blank",rel:"noreferrer",className:"font-semibold text-indigo-400 underline underline-offset-4",children:"CZAL Software"})," ","kulübünün öğrenme sitesi."]}),o.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[o.jsxs("button",{type:"button",onClick:()=>I("community"),className:"inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 py-2 rounded-lg text-xs font-medium text-zinc-200 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 transition-colors cursor-pointer",children:[o.jsx(Ds,{className:"w-3.5 h-3.5","aria-hidden":"true"}),o.jsx("span",{children:"Duyuru Panosu"})]}),y&&o.jsxs("button",{type:"button",onClick:()=>{Q.click(),y()},className:"inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 py-2 rounded-lg text-xs font-medium text-zinc-200 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 transition-colors cursor-pointer",children:[o.jsx(Rs,{className:"w-3.5 h-3.5","aria-hidden":"true"}),o.jsx("span",{children:"Davet Et"})]}),o.jsxs("a",{href:"/downloads/KODARENA.apk",download:"KODARENA.apk",className:"inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 py-2 rounded-lg text-xs font-medium text-zinc-200 bg-kuyu hover:bg-zinc-800 border border-zinc-700 transition-colors",children:[o.jsx(dc,{className:"w-3.5 h-3.5","aria-hidden":"true"}),o.jsx("span",{children:"Android APK"})]})]})]})]}),o.jsx(Ax,{open:U,username:h??null,quest:he,onClose:()=>L(!1),onAwarded:J=>{s(re=>({...re,xp:re.xp+J})),kc({mood:"celebrate",message:`Ödevin onaylandı ve +${J} Puan hesabına yazıldı!`})}})]})},Nx={sm:"h-20 w-20",md:"h-28 w-28",lg:"h-40 w-40",xl:"h-48 w-48 sm:h-52 sm:w-52"},Bx=[{tx:"-42px",ty:"-54px",rot:"-140deg",glyph:"★",color:"text-amber-300"},{tx:"44px",ty:"-50px",rot:"160deg",glyph:"✦",color:"text-emerald-300"},{tx:"-56px",ty:"-18px",rot:"-90deg",glyph:"●",color:"text-white"},{tx:"56px",ty:"-22px",rot:"110deg",glyph:"●",color:"text-amber-200"},{tx:"-26px",ty:"-68px",rot:"180deg",glyph:"▲",color:"text-emerald-400"},{tx:"24px",ty:"-68px",rot:"-160deg",glyph:"★",color:"text-white"},{tx:"-38px",ty:"-38px",rot:"95deg",glyph:"✦",color:"text-zinc-200"},{tx:"38px",ty:"-36px",rot:"-115deg",glyph:"▲",color:"text-amber-400"}],fc=({characterSrc:u,state:l="idle",message:s,size:d="md",onClick:y,title:p="Dokununca tepki verir!",alt:h="KodArena Maskot",className:A="",showBubble:B=!0,bubblePosition:K="top",bubbleInFlow:N=!1})=>{const[b,T]=x.useState(!1),[Y,ve]=x.useState(0),[ye,M]=x.useState(s??""),q=x.useRef(l);x.useEffect(()=>{l==="success"&&q.current!=="success"&&ve(pe=>pe+1),q.current=l},[l]),x.useEffect(()=>{if(!b)return;const pe=window.setTimeout(()=>T(!1),560);return()=>window.clearTimeout(pe)},[b]),x.useEffect(()=>{if(!s||!B){M("");return}if(typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||l!=="talking"){M(s);return}M("");let P=0;const le=s.length>90?2:1,I=window.setInterval(()=>{P=Math.min(s.length,P+le),M(s.slice(0,P)),P>=s.length&&window.clearInterval(I)},22);return()=>window.clearInterval(I)},[s,B,l]);const U=()=>{T(!1),window.requestAnimationFrame(()=>T(!0)),y==null||y()},L=b?"animate-mascot-jello":l==="thinking"?"animate-mascot-think":l==="success"?"animate-mascot-success":l==="error"?"animate-mascot-error":l==="talking"?"animate-mascot-talking":"animate-mascot-idle",he=l==="success"?"animate-mascot-shadow-jump":l==="idle"?"animate-mascot-shadow-idle":"opacity-45",Se=N?"relative mb-3":K==="left"?"absolute right-full mr-3 top-1/2 -translate-y-1/2":K==="right"?"absolute left-full ml-3 top-1/2 -translate-y-1/2":"absolute bottom-full mb-2.5 left-1/2 -translate-x-1/2";return o.jsxs("div",{className:`relative inline-flex flex-col items-center justify-end select-none ${N?"w-full max-w-xs md:items-start":""} ${A}`,children:[B&&s&&o.jsxs("div",{role:"status","aria-live":"polite",className:`${Se} z-20 ${N?"w-full max-w-[17rem] text-left":"w-56 sm:w-64"} rounded-2xl bg-zinc-950 border border-zinc-700 px-3.5 py-2.5 text-xs text-zinc-100 leading-relaxed shadow-xl animate-speech-pop pointer-events-none`,children:[o.jsx("span",{children:ye}),l==="talking"&&ye.length<s.length&&o.jsx("span",{className:"inline-block w-1.5 h-3.5 bg-white/80 ml-0.5 align-middle animate-pulse"}),K==="top"&&o.jsx("span",{"aria-hidden":"true",className:`absolute -bottom-1.5 ${N?"left-1/2 md:left-14 -translate-x-1/2":"left-1/2 -translate-x-1/2"} w-3 h-3 rotate-45 bg-zinc-950 border-r border-b border-zinc-700`})]}),o.jsxs("div",{role:y?"button":void 0,tabIndex:y?0:void 0,onClick:U,onKeyDown:y?pe=>{(pe.key==="Enter"||pe.key===" ")&&(pe.preventDefault(),U())}:void 0,title:p,className:`group relative inline-flex items-end justify-center ${Nx[d]} cursor-pointer transition-transform duration-200 hover:scale-[1.04] focus:outline-none`,children:[o.jsx("span",{"aria-hidden":"true",className:`pointer-events-none absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-[58%] h-3 rounded-full bg-black/75 blur-[3px] ${he}`}),o.jsx("img",{src:u,alt:h,draggable:!1,className:`relative z-10 w-full h-full object-contain mascot-origin ${L} drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]`}),l==="thinking"&&o.jsxs("div",{"aria-hidden":"true",className:"pointer-events-none absolute -top-1 -right-1 z-20 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-zinc-950 border border-zinc-700 shadow-lg",children:[o.jsx("span",{className:"w-2.5 h-2.5 rounded-full border-2 border-zinc-400 border-t-white animate-spin"}),o.jsxs("span",{className:"inline-flex items-center gap-0.5",children:[o.jsx("span",{className:"w-1 h-1 rounded-full bg-white animate-mascot-dot"}),o.jsx("span",{className:"w-1 h-1 rounded-full bg-white animate-mascot-dot",style:{animationDelay:"150ms"}}),o.jsx("span",{className:"w-1 h-1 rounded-full bg-white animate-mascot-dot",style:{animationDelay:"300ms"}})]})]}),l==="error"&&o.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute -top-2 -right-1 z-20 px-2 py-0.5 rounded-full bg-rose-950 border border-rose-500/70 text-[11px] font-bold text-rose-200 shadow-md animate-speech-pop",children:"?!"}),l==="success"&&o.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 flex items-center justify-center z-20",children:Bx.map((pe,P)=>o.jsx("span",{className:`absolute text-xs sm:text-sm font-bold animate-mascot-confetti ${pe.color}`,style:{"--tx":pe.tx,"--ty":pe.ty,"--rot":pe.rot},children:pe.glyph},P))},`burst-${Y}`)]})]})};function Ex(u,l,s){return s||u==="thinking"?"thinking":u==="celebrate"||u==="happy"?"success":u==="oops"?"error":l||u==="wave"?"talking":"idle"}const pf=({outfit:u,mood:l="idle",talking:s=!1,thinking:d=!1,size:y="md",onClick:p,title:h,className:A="",message:B})=>{const K=Ex(l,s,d);return o.jsx(fc,{characterSrc:`/keremberk8/kodarena/onizleme-ana-site-tarzi/v3/mascot/${u}.png`,state:K,message:B,showBubble:!!B,size:y,onClick:p,title:h,className:A})};async function Lx(){try{const u=await fetch("/api/ai/status");if(!u.ok)return{configured:!1,model:"",remainingDaily:0};const l=await u.json();return{configured:!!(l!=null&&l.configured),hasPlaceholder:!!(l!=null&&l.hasPlaceholder),model:typeof(l==null?void 0:l.model)=="string"?l.model:"",remainingDaily:typeof(l==null?void 0:l.remainingDaily)=="number"?l.remainingDaily:0}}catch{return{configured:!1,model:"",remainingDaily:0}}}async function kh(u,l){try{const s=l??Qt(),d={"Content-Type":"application/json"},y=s.apiKey.trim();y&&(d["X-User-Api-Key"]=y,d["X-User-Ai-Provider"]=s.provider,s.model.trim()&&(d["X-User-Ai-Model"]=s.model.trim()));const h=await(await fetch("/api/ai/chat",{method:"POST",headers:d,body:JSON.stringify(u)})).json().catch(()=>null);return h||{ok:!1,fallback:!0,error:"Sunucu yanıtı okunamadı."}}catch{return{ok:!1,fallback:!0,error:"Sunucuya bağlanılamadı."}}}async function Ox(u){return kh({messages:[{role:"user",content:'Sadece "Hazırım" yaz.'}],context:{mode:"chat",skillLevel:"baslangic"}},u)}function Mx(u){var p;const l=u.match(/```([a-zA-Z0-9#+-]*)\s*\n([\s\S]*?)```/);if(!l)return{prose:u.trim()};const s=((p=l[1])==null?void 0:p.trim().toLowerCase())||void 0,d=l[2].trim();return{prose:u.replace(l[0],"").replace(/\n{3,}/g,`

`).trim(),codeExample:d,codeLangHint:s}}function Vz(u){try{const l=u.match(/```(?:json)?\s*\n([\s\S]*?)```/i),s=l?l[1]:u,d=s.indexOf("{"),y=s.lastIndexOf("}");if(d===-1||y<=d)return null;const p=JSON.parse(s.slice(d,y+1)),h=typeof p.title=="string"?p.title.trim():"",A=typeof p.description=="string"?p.description.trim():"",B=typeof p.sampleInput=="string"?p.sampleInput:String(p.sampleInput??""),K=typeof p.expectedOutput=="string"?p.expectedOutput.trim():String(p.expectedOutput??"").trim(),N=typeof p.hint=="string"?p.hint.trim():"Girdiyi okuyup adım adım değişkenlerde işle.",b=typeof p.starterCode=="string"?p.starterCode:"";return!h||!A||!K?null:{title:h,description:A,sampleInput:B,expectedOutput:K,hint:N,starterCode:b}}catch{return null}}const fh="kodarena_mascot_minimized_v1";function Kx(){if(typeof window>"u")return!1;try{const u=window.localStorage.getItem(fh);if(u==="true")return!0;if(u==="false")return!1}catch{}return window.innerWidth<768}const Yd=["python","csharp","javascript","cpp","java","typescript"],Vd=new Set(["game-bomb","game-tower","multiplayer"]),kf=["Seni gidi seni! 😄 O eski 7-tık XP açığını kapattık aslanım, hadi bakalım kod yazarak puan kap!","Hâlâ 7 kere tıklayıp bedava XP mi arıyorsun kanka? Kasa kilitli, algoritmaya devam!","Yakalandın! 🕵️‍♂️ 7 tık hilesi tarih oldu, şimdi gerçek kod yazma vakti!","Tıkla tıkla bitmez ama XP gelmez! 😅 Akademi veya Pratik’te bir soru çöz, asıl puan orada!"];function nc(u){return u.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((s,d)=>s.startsWith("**")&&s.endsWith("**")&&s.length>4?o.jsx("strong",{className:"font-semibold text-white",children:s.slice(2,-2)},d):s.startsWith("`")&&s.endsWith("`")&&s.length>2?o.jsx("code",{className:"px-1.5 py-0.5 mx-0.5 rounded-md bg-slate-950/90 border border-indigo-400/25 text-cyan-300 font-mono text-[0.82em]",children:s.slice(1,-1)},d):o.jsx(gf.Fragment,{children:s},d))}function Dx(u){const l=u.split(`
`);return o.jsx("div",{className:"space-y-1.5 text-[13px] leading-relaxed text-slate-200",children:l.map((s,d)=>{if(!s.trim())return o.jsx("div",{className:"h-1"},d);const y=s.trim().startsWith("•")||/^\d+\./.test(s.trim());return o.jsx("p",{className:y?"pl-1.5":"",children:nc(s)},d)})})}const Rx=({code:u,lang:l})=>{const[s,d]=x.useState(!1),y=Zn[l],p=()=>{var A;(A=navigator.clipboard)==null||A.writeText(u).catch(()=>{}),Q.click(),d(!0),window.setTimeout(()=>d(!1),1600)},h=(A,B)=>{const K=A.trim();if(K.startsWith("#")||K.startsWith("//"))return o.jsx("div",{className:"text-emerald-400/80 italic",children:A||" "},B);const b=l==="python"?"  #":" //",T=A.indexOf(b),Y=T>=0?A.slice(0,T):A,ve=T>=0?A.slice(T):"";return o.jsxs("div",{children:[o.jsx("span",{className:"text-sky-200",children:Y}),ve&&o.jsx("span",{className:"text-emerald-400/75 italic",children:ve})]},B)};return o.jsxs("div",{className:"rounded-xl bg-slate-950/95 border border-slate-700/80 overflow-hidden shadow-inner",children:[o.jsxs("div",{className:"flex items-center justify-between px-3 py-1.5 bg-slate-900/90 border-b border-slate-800/90",children:[o.jsxs("span",{className:"text-[11px] font-medium text-slate-300 flex items-center gap-1.5",children:[o.jsx("span",{children:y.icon}),o.jsxs("span",{children:[y.name," Örneği"]})]}),o.jsxs("button",{type:"button",onClick:p,className:"inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer",title:"Kodu kopyala",children:[s?o.jsx(Wr,{className:"w-3.5 h-3.5 text-emerald-400"}):o.jsx(Wd,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:s?"Kopyalandı":"Kopyala"})]})]}),o.jsx("pre",{className:"p-3 overflow-x-auto font-mono text-[11.5px] leading-relaxed",children:o.jsx("code",{children:u.split(`
`).map(h)})})]})},Hx=({route:u,profile:l,onUpdateProfile:s,onOpenAiSettings:d})=>{const[y,p]=x.useState("wave"),[h,A]=x.useState(0),[B,K]=x.useState(null),[N,b]=x.useState(()=>Ji(u,l.preferredLanguage,"wave")),[T,Y]=x.useState(!0),[ve,ye]=x.useState(!1),[M,q]=x.useState(()=>Kx()),[U,L]=x.useState(!1),[he,Se]=x.useState("chat"),[pe,P]=x.useState(()=>wi()),[le,I]=x.useState(Hd[l.mascotOutfit]??Hd.auto),[Oe,Ye]=x.useState([]),[Be,J]=x.useState(""),[re,Te]=x.useState(!1),[V,ne]=x.useState(!1),[F,xe]=x.useState(!1),oe=x.useRef([]);oe.current=Oe;const se=x.useRef(null),Ae=x.useRef(null),Ue=x.useRef(null),g=x.useRef({count:0,lastTs:0}),D=x.useRef(0),Z=x.useRef(null),C=x.useRef(null),G=x.useRef(l);G.current=l;const ie=x.useRef(s);ie.current=s;const _e=x.useRef(u);_e.current=u;const $=x.useRef(U);$.current=U;const ue=x.useRef(M);ue.current=M;const H=x.useCallback((be,X=2200)=>{se.current&&window.clearTimeout(se.current),p(be),A(de=>de+1),be!=="idle"&&(se.current=window.setTimeout(()=>{p("idle")},X))},[]),R=x.useCallback((be,X=6800)=>{Ae.current&&window.clearTimeout(Ae.current),b(be),Y(!0),Ae.current=window.setTimeout(()=>{Y(!1)},X)},[]);x.useEffect(()=>{if(T){if(ve){Ae.current&&window.clearTimeout(Ae.current);return}return Ae.current&&window.clearTimeout(Ae.current),Ae.current=window.setTimeout(()=>{Y(!1)},5500),()=>{Ae.current&&window.clearTimeout(Ae.current)}}},[ve,T]),x.useEffect(()=>{let be=!0;Lx().then(de=>{be&&ne(de.configured)});const X=()=>{P(wi())};return window.addEventListener("kodarena:ai-settings-changed",X),()=>{be=!1,window.removeEventListener("kodarena:ai-settings-changed",X),se.current&&window.clearTimeout(se.current),Ae.current&&window.clearTimeout(Ae.current),Ue.current&&window.clearTimeout(Ue.current)}},[]),x.useEffect(()=>{if(!(typeof window>"u"))try{window.localStorage.setItem(fh,M?"true":"false")}catch{}},[M]),x.useEffect(()=>{const be=window.setInterval(()=>{if($.current||ue.current||Vd.has(_e.current))return;const X=["wave","happy","cool","celebrate"],de=X[Math.floor(Math.random()*X.length)];if(G.current.mascotOutfit==="auto"){const ja=["yaz","cool","teacher","artist","ilkbahar"],Na=ja[Math.floor(Math.random()*ja.length)];Ue.current&&window.clearTimeout(Ue.current),K(Na),Ue.current=window.setTimeout(()=>K(null),6500)}const $e=kx(G.current.preferredLanguage);H(de,2600),R($e,6500)},45e3);return()=>window.clearInterval(be)},[R,H]);const fe=x.useRef(!0);x.useEffect(()=>{if(fe.current){fe.current=!1;const de=Ji(u,G.current.preferredLanguage);ue.current?b(de):(H("wave",2800),R(de,6500));return}K(null);const be=Ji(u,G.current.preferredLanguage),X=Vd.has(u)?4200:6200;!$.current&&!ue.current?(H(Vd.has(u)?"cool":"wave",1800),R(be,X)):b(be)},[u,H,R]),x.useEffect(()=>{var be;U&&he==="chat"&&((be=Z.current)==null||be.scrollIntoView({behavior:"smooth",block:"nearest"}))},[Oe.length,F,U,he]),x.useEffect(()=>{if(!U)return;const be=X=>{X.key==="Escape"&&(X.preventDefault(),X.stopPropagation(),X.stopImmediatePropagation(),L(!1))};return window.addEventListener("keydown",be,!0),()=>window.removeEventListener("keydown",be,!0)},[U]);const ee=x.useCallback(async(be,X)=>{const de=be.trim();if(!de||F)return;const $e=G.current,ja=$e.preferredLanguage,Na=!$e.badges.includes("curious_mind"),nt=Date.now(),qs=`u-${nt}-${Math.random()}`;Ye(Ba=>[...Ba,{id:qs,role:"user",text:de,timestamp:nt}]),J(""),Na?(ie.current(Ba=>Bd(Ba,20,"curious_mind")),Q.levelUp()):Q.click();const Mn=xx(de);if(Mn&&(!(X!=null&&X.aiMode)||X.aiMode==="chat")){const Ba=$e.badges.includes(Mn.badgeId);ie.current(sa=>Bd(sa,Mn.xp,Ba?void 0:Mn.badgeId)),Q.levelUp(),H("celebrate",3e3);const la=Date.now();Ye(sa=>[...sa,{id:`m-${la}-${Math.random()}`,role:"mentor",reply:{answer:Mn.answer,analogy:Mn.analogy,followUps:Mn.followUps},unlockedBadge:!Ba,timestamp:la}]);return}let pa=null,it=!1,Jt=!1,Zt,Kn;xe(!0),H("thinking",5e3);try{const Ba=oe.current.slice(-6).map(sa=>{var $n,wa;return{role:sa.role==="user"?"user":"assistant",content:sa.role==="user"?sa.text||"":[(($n=sa.reply)==null?void 0:$n.answer)||"",(wa=sa.reply)!=null&&wa.codeExample?`\`\`\`
${sa.reply.codeExample}
\`\`\``:""].filter(Boolean).join(`
`)}}).filter(sa=>!!sa.content);Ba.some(sa=>sa.role==="user"&&sa.content===de)||Ba.push({role:"user",content:de});const la=await kh({messages:Ba,context:{route:_e.current,language:ja,skillLevel:$e.skillLevel??"baslangic",topic:X==null?void 0:X.topic,code:X==null?void 0:X.code,error:X==null?void 0:X.lastError,mode:(X==null?void 0:X.aiMode)??"chat"}});if(la.ok&&la.reply){it=!0,Zt=la.model,ne(!0);const sa=Mx(la.reply);pa={answer:sa.prose||la.reply,codeExample:sa.codeExample,codeLang:ja,followUps:["Bunu daha basit bir örnekle açıkla","Neden böyle çalışıyor, mantığı nedir?"]}}else la.requiresPersonalKey?(Jt=!0,ne(!1),Kn=la.error||la.detail||"Kendi kişisel API anahtarını eklediğinde yapay zeka canlı yanıt verir."):la.error&&!la.fallback?pa={answer:`⏳ ${la.error}`,followUps:["Değişken nedir?","For döngüsü nasıl çalışır?"]}:(la.detail||la.error)&&(Kn=la.detail||la.error)}catch{Kn="AI sunucusuna ulaşılamadı (yerel mod devrede)."}finally{xe(!1)}pa||(pa=vx(de,ja,{topic:X==null?void 0:X.topic,lastError:X==null?void 0:X.lastError,code:X==null?void 0:X.code}));const $r=Date.now();Ye(Ba=>[...Ba,{id:`m-${$r}-${Math.random()}`,role:"mentor",reply:pa,unlockedBadge:Na,requiresPersonalKey:it?!1:Jt,aiFallbackNote:it?void 0:Kn,aiModelUsed:Zt,timestamp:$r}]),H(Na||it?"wave":"idle",2400)},[F,H]);x.useEffect(()=>yx(X=>{X.outfit&&G.current.mascotOutfit==="auto"&&(Ue.current&&window.clearTimeout(Ue.current),K(X.outfit),Ue.current=window.setTimeout(()=>{K(null)},7e3)),X.mood&&H(X.mood,X.mood==="celebrate"?2400:1800),X.message?ue.current&&!X.openChat&&!X.question?(Te(!0),b(X.message)):R(X.message,7500):X.mood&&!X.openChat&&!X.question&&!ue.current&&R(Ji(_e.current,G.current.preferredLanguage,X.mood),5500),(X.openChat||X.question)&&(q(!1),Te(!1),Se("chat"),L(!0),Y(!1),X.question?ee(X.question,{topic:X.contextTopic,code:X.contextCode,lastError:X.lastError,aiMode:X.aiMode}):window.setTimeout(()=>{var de;return(de=C.current)==null?void 0:de.focus()},120))}),[ee,R,H]);const ke=l.mascotOutfit==="auto"&&B?B:l.mascotOutfit,je=mx(u,ke),ia=yh(u,ke),Ja=Rd.find(be=>be.id===ia)??Rd[0],ta=Zn[l.preferredLanguage],Za=be=>{Q.click(),q(!1),Te(!1),Y(!1),Se(be),L(!0),be==="chat"&&window.setTimeout(()=>{var X;return(X=C.current)==null?void 0:X.focus()},120)},cn=()=>{Q.click(),L(!1),Y(!1),d?d():window.dispatchEvent(new CustomEvent("kodarena:open-ai-settings"))},mn=()=>{Q.click(),L(!1)},$a=be=>{be==null||be.stopPropagation(),Q.click(),H("happy",1400),R(Ji(u,l.preferredLanguage),7200)},et=()=>{const be=Date.now(),X=g.current,de=be-X.lastTs<1800?X.count+1:1;if(g.current={count:de,lastTs:be},de>=7){if(g.current={count:0,lastTs:be},!G.current.badges.includes("secret_finder"))ie.current(Na=>Na.badges.includes("secret_finder")?Na:Bd(Na,20,"secret_finder")),Q.levelUp(),H("celebrate",3200),R("🥚 GİZLİ SÜRPRİZ! 7 kere dürttün, lahmacun & cips partisini açtın! +20 XP + Easter Egg Avcısı rozeti! 🫓🥤",8500);else{const Na=kf[D.current%kf.length];D.current+=1,Q.powerup(),H("cool",2600),R(Na,7e3)}return}Q.click(),H(T?"happy":"wave",1500),R(Ji(u,l.preferredLanguage),7200)},at=be=>{K(null),s(X=>({...X,mascotOutfit:be})),Q.powerup(),H("celebrate",2e3),I(Hd[be])},Zr=()=>{Q.click();const be=Yd.indexOf(l.preferredLanguage),X=Yd[(be+1)%Yd.length];s(de=>({...de,preferredLanguage:X}))},vn=be=>{be.preventDefault(),ee(Be)};if(U){const be=Zd.curious_mind,X=pe||V;return o.jsxs("div",{className:"fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] sm:w-[430px] h-[min(84vh,640px)] flex flex-col rounded-xl bg-yuzey border border-slate-800 shadow-xl overflow-hidden animate-pop",children:[o.jsxs("div",{className:"relative px-4 py-3 bg-kuyu border-b border-slate-800",children:[o.jsxs("div",{className:"flex items-center justify-between gap-2",children:[o.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[o.jsxs("div",{className:"relative shrink-0 w-11 h-11 rounded-lg bg-yuzey border border-slate-800 flex items-center justify-center overflow-hidden",children:[o.jsx(fc,{characterSrc:je,state:F?"thinking":y==="celebrate"||y==="happy"?"success":y==="oops"?"error":"idle",size:"sm",showBubble:!1,className:"scale-[0.58]"}),o.jsx("span",{className:`absolute bottom-0.5 right-0.5 w-2 h-2 rounded-full ${X?"bg-emerald-400":"bg-amber-400"}`})]}),o.jsxs("div",{className:"min-w-0",children:[o.jsxs("div",{className:"flex items-center gap-1.5",children:[o.jsx("h3",{className:"font-semibold text-white text-sm tracking-tight truncate",children:"Kod Hoca"}),o.jsx("span",{className:`text-[10px] px-1.5 py-0.5 rounded border font-medium ${X?"bg-slate-800 text-emerald-300 border-slate-700":"bg-slate-800 text-slate-300 border-slate-700"}`,children:pe?"Kişisel AI":X?"AI Aktif":"Yerel Mod"})]}),o.jsx("p",{className:"text-[11px] text-slate-400 truncate",children:l.mascotOutfit==="auto"?`Otomatik · ${Ja.label}`:Ja.label})]})]}),o.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[o.jsx("button",{type:"button",onClick:cn,title:"API Anahtarı & Model Seç",className:"p-1.5 rounded-lg bg-yuzey hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer","aria-label":"AI Ayarları",children:o.jsx($i,{className:"w-3.5 h-3.5"})}),o.jsxs("button",{type:"button",onClick:Zr,title:"Örnek kod dilini değiştir",className:"inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-slate-800 bg-yuzey hover:bg-slate-800 text-slate-200 text-xs font-medium transition-colors cursor-pointer",children:[o.jsx("span",{children:ta.icon}),o.jsx("span",{children:ta.short})]}),o.jsx("button",{type:"button",onClick:mn,className:"p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer","aria-label":"Mentor penceresini kapat",children:o.jsx(On,{className:"w-4 h-4"})})]})]}),o.jsxs("div",{className:"mt-3 grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-yuzey border border-slate-800",children:[o.jsxs("button",{type:"button",onClick:()=>{Q.click(),Se("chat")},className:`flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${he==="chat"?"bg-indigo-600 text-white":"text-slate-400 hover:text-slate-200 hover:bg-slate-800/70"}`,children:[o.jsx(ov,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Sohbet"})]}),o.jsxs("button",{type:"button",onClick:()=>{Q.click(),Se("wardrobe")},className:`flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${he==="wardrobe"?"bg-indigo-600 text-white":"text-slate-400 hover:text-slate-200 hover:bg-slate-800/70"}`,children:[o.jsx(Xf,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Kostüm"})]})]})]}),he==="chat"&&o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"flex-1 overflow-y-auto px-3.5 py-3.5 space-y-3.5",children:[o.jsxs("div",{className:"flex items-start gap-2.5",children:[o.jsx("img",{src:je,alt:"Kod Hoca",className:"w-8 h-8 object-contain shrink-0 mt-0.5 rounded-lg bg-slate-800/80 p-0.5 border border-slate-700/70"}),o.jsxs("div",{className:"flex-1 rounded-2xl rounded-tl-sm bg-slate-800/75 border border-slate-700/80 p-3 space-y-2",children:[o.jsxs("p",{className:"text-[13px] text-slate-200 leading-relaxed",children:["Selam ",o.jsx("strong",{className:"text-white",children:l.name}),"! 👋 Aklına takılan herhangi bir ",o.jsx("strong",{className:"text-indigo-300",children:'"Bu neden böyle?"'})," ","sorusunu sorabilir ya da aldığın bir ",o.jsx("strong",{className:"text-rose-300",children:"hata mesajını"})," ","yapıştırabilirsin. Kod örneklerini şu an"," ",o.jsxs("span",{className:"font-semibold text-cyan-300",children:[ta.icon," ",ta.name]})," ","olarak hazırlıyorum!"]}),!l.badges.includes("curious_mind")&&o.jsxs("div",{className:"inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/30",children:[o.jsx(cc,{className:"w-3 h-3"}),o.jsxs("span",{children:['İlk sorunda "',be.title,'" rozeti +20 XP kazan!']})]})]})]}),Oe.length===0&&o.jsxs("div",{className:"space-y-2 pt-1",children:[o.jsx("p",{className:"text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-1",children:'🔥 En Çok Sorulan "Bu Neden Böyle?" Soruları'}),o.jsx("div",{className:"flex flex-wrap gap-1.5",children:df.map(de=>o.jsx("button",{type:"button",onClick:()=>ee(de),className:"text-left text-xs px-2.5 py-1.5 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/25 text-indigo-200 hover:text-white border border-indigo-400/25 hover:border-indigo-400/50 transition-all cursor-pointer active:scale-[0.98]",children:de},de))})]}),Oe.map(de=>{if(de.role==="user")return o.jsx("div",{className:"flex justify-end animate-pop",children:o.jsx("div",{className:"max-w-[85%] rounded-xl rounded-br-sm px-3.5 py-2.5 bg-indigo-600 text-white text-[13px] leading-snug",children:de.text})},de.id);const $e=de.reply;return $e?o.jsxs("div",{className:"flex items-start gap-2.5 animate-pop",children:[o.jsx("img",{src:je,alt:"Kod Hoca",className:"w-8 h-8 object-contain shrink-0 mt-0.5 rounded-lg bg-slate-800/80 p-0.5 border border-slate-700/70"}),o.jsxs("div",{className:"flex-1 min-w-0 space-y-2.5",children:[de.unlockedBadge&&o.jsxs("div",{className:"rounded-xl px-3 py-2 bg-amber-500/15 border border-amber-400/40 flex items-center gap-2 text-xs text-amber-200 font-semibold",children:[o.jsx("span",{className:"text-base",children:be.icon}),o.jsxs("span",{children:["Yeni Rozet: ",o.jsx("strong",{className:"text-white",children:be.title})," (+20 XP)"]})]}),o.jsxs("div",{className:"rounded-2xl rounded-tl-sm bg-slate-800/80 border border-slate-700/80 p-3.5 space-y-3",children:[Dx($e.answer),$e.analogy&&o.jsxs("div",{className:"rounded-xl bg-amber-500/10 border border-amber-400/25 p-2.5 flex items-start gap-2",children:[o.jsx(X1,{className:"w-4 h-4 text-amber-400 shrink-0 mt-0.5"}),o.jsxs("div",{className:"text-xs leading-relaxed text-amber-100/95",children:[o.jsx("span",{className:"font-bold text-amber-300 block mb-0.5",children:"Günlük Hayat Benzetmesi"}),nc($e.analogy)]})]}),$e.codeExample&&o.jsx(Rx,{code:$e.codeExample,lang:$e.codeLang??l.preferredLanguage}),de.aiModelUsed&&o.jsxs("div",{className:"text-[10.5px] text-emerald-300/80 flex items-center gap-1 pt-0.5",children:[o.jsx("span",{children:"✨ Yapay Zeka"}),o.jsxs("span",{className:"text-slate-500",children:["· ",de.aiModelUsed]})]}),de.requiresPersonalKey&&o.jsxs("div",{className:"rounded-lg bg-kuyu border border-slate-700 p-2.5 space-y-2",children:[o.jsxs("div",{className:"text-[11px] text-slate-200 leading-relaxed",children:["🔑 ",de.aiFallbackNote||"Gerçek yapay zeka yanıtları için kendi API anahtarını ekle."]}),o.jsxs("button",{type:"button",onClick:cn,className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-medium transition-colors cursor-pointer",children:[o.jsx($i,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"AI Ayarlarını Aç (Anahtar Gir)"})]})]}),!de.requiresPersonalKey&&de.aiFallbackNote&&o.jsxs("div",{className:"rounded-lg bg-slate-900/90 border border-slate-700/80 px-2.5 py-1.5 text-[11px] text-amber-200/90",children:["ℹ️ Yerel Mod: ",de.aiFallbackNote]}),$e.followUps.length>0&&o.jsxs("div",{className:"pt-1 space-y-1.5",children:[o.jsx("p",{className:"text-[10px] font-semibold uppercase tracking-wider text-slate-400",children:"Devamını Merak Ediyorsan:"}),o.jsx("div",{className:"flex flex-wrap gap-1.5",children:$e.followUps.map(ja=>o.jsxs("button",{type:"button",onClick:()=>ee(ja),className:"text-left text-[11.5px] px-2.5 py-1 rounded-lg bg-slate-900/90 hover:bg-indigo-500/25 text-cyan-200 hover:text-white border border-cyan-500/25 hover:border-indigo-400/50 transition-all cursor-pointer",children:["↳ ",ja]},ja))})]})]})]})]},de.id):null}),F&&o.jsxs("div",{className:"flex items-start gap-2.5 animate-pop",children:[o.jsx("img",{src:je,alt:"Kod Hoca",className:"w-8 h-8 object-contain shrink-0 mt-0.5 rounded-lg bg-slate-800 p-0.5 border border-slate-700"}),o.jsxs("div",{className:"rounded-2xl rounded-tl-sm bg-slate-800/80 border border-slate-700 px-3.5 py-2.5 text-xs text-slate-300 flex items-center gap-2",children:[o.jsx("span",{className:"inline-block w-2 h-2 rounded-full bg-indigo-400 animate-ping"}),o.jsx("span",{children:"Kod Hoca düşünüyor..."})]})]}),o.jsx("div",{ref:Z})]}),Oe.length>0&&o.jsxs("div",{className:"px-3 py-1.5 border-t border-slate-800/90 bg-slate-950/50 flex items-center gap-1.5 overflow-x-auto",children:[o.jsxs("button",{type:"button",onClick:()=>{Q.click(),Ye([])},title:"Sohbeti temizle",className:"shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] text-slate-400 hover:text-rose-300 hover:bg-slate-800/80 transition-colors cursor-pointer",children:[o.jsx(Jf,{className:"w-3 h-3"}),o.jsx("span",{children:"Temizle"})]}),o.jsx("span",{className:"text-slate-700",children:"|"}),df.slice(0,5).map(de=>o.jsx("button",{type:"button",onClick:()=>ee(de),className:"shrink-0 text-[11px] px-2.5 py-1 rounded-full bg-slate-800/90 hover:bg-indigo-600/35 text-slate-300 hover:text-white border border-slate-700/80 transition-colors cursor-pointer",children:de},de))]}),o.jsxs("form",{onSubmit:vn,className:"p-3 bg-slate-950/85 border-t border-slate-800 flex items-center gap-2",children:[o.jsx("input",{ref:C,type:"text",value:Be,onChange:de=>J(de.target.value),placeholder:"Aklına takılan herhangi bir şeyi sor...",className:"flex-1 bg-slate-900 border border-slate-700 focus:border-indigo-400 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-colors"}),o.jsx("button",{type:"submit",disabled:!Be.trim()||F,className:"shrink-0 p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-all cursor-pointer active:scale-95","aria-label":"Soruyu gönder",children:o.jsx(uc,{className:"w-4 h-4"})})]})]}),he==="wardrobe"&&o.jsxs("div",{className:"flex-1 overflow-y-auto p-3.5 space-y-3.5",children:[o.jsxs("div",{className:"relative rounded-xl bg-kuyu border border-slate-800 p-3.5 flex items-center gap-3.5 overflow-hidden",children:[o.jsxs("div",{className:"relative shrink-0 w-24 h-24 flex items-center justify-center",children:[o.jsx("div",{className:"absolute bottom-1 w-14 h-2.5 rounded-full bg-slate-950/60"}),o.jsx(pf,{outfit:ia,mood:y,talking:!0,size:"sm",className:"relative"},`preview-${h}-${ia}`)]}),o.jsxs("div",{className:"min-w-0 flex-1 space-y-1",children:[o.jsxs("div",{className:"flex items-center gap-1.5 flex-wrap",children:[o.jsx("span",{className:"text-xs font-semibold text-white",children:Ja.label}),l.mascotOutfit==="auto"&&o.jsx("span",{className:"text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700",children:"Otomatik"})]}),o.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:le})]})]}),o.jsxs("button",{type:"button",onClick:()=>at("auto"),className:`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer ${l.mascotOutfit==="auto"?"bg-indigo-600/15 border-indigo-500 text-white":"bg-kuyu border-slate-800 text-slate-300 hover:border-slate-700"}`,children:[o.jsxs("div",{className:"flex items-center gap-2.5 text-left",children:[o.jsx("span",{className:"text-lg",children:"✨"}),o.jsxs("div",{children:[o.jsx("div",{className:"text-xs font-medium",children:"Otomatik Kombin (Sayfaya Göre)"}),o.jsx("div",{className:"text-[11px] text-slate-400",children:"Akademide takım elbise, arenada motorcu ceket, atölyede bere!"})]})]}),l.mascotOutfit==="auto"&&o.jsx("span",{className:"shrink-0 w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center",children:o.jsx(Wr,{className:"w-3.5 h-3.5 stroke-[2.5]"})})]}),o.jsx("div",{className:"grid grid-cols-3 gap-2",children:Rd.map(de=>{const $e=l.mascotOutfit===de.id;return o.jsxs("button",{type:"button",onClick:()=>at(de.id),title:de.vibe,className:`group relative flex flex-col items-center p-2.5 rounded-lg border text-center transition-colors cursor-pointer ${$e?"bg-indigo-600/15 border-indigo-500":"bg-kuyu border-slate-800 hover:border-slate-700"}`,children:[$e&&o.jsx("span",{className:"absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center",children:o.jsx(Wr,{className:"w-2.5 h-2.5 stroke-[3]"})}),o.jsx("div",{className:"relative w-16 h-16 flex items-center justify-center mb-1.5",children:o.jsx("img",{src:de.src,alt:de.label,className:"relative w-16 h-16 object-contain"})}),o.jsx("span",{className:"text-[11px] font-medium text-slate-100 leading-tight",children:de.label}),o.jsx("span",{className:"text-[9.5px] text-slate-400 leading-tight mt-0.5 line-clamp-2",children:de.vibe})]},de.id)})})]})]})}return M?o.jsxs("div",{className:"fixed bottom-3 right-3 z-30 flex items-center gap-1 rounded-full bg-yuzey border border-zinc-700 p-1 shadow-md",children:[o.jsxs("button",{type:"button",onClick:()=>Za("chat"),className:"relative flex items-center gap-1.5 pl-1 pr-2 py-0.5 rounded-full hover:bg-slate-800 transition-colors cursor-pointer",title:"Kod Hoca'ya soru sor",children:[o.jsx("img",{src:je,alt:"Kod Hoca",className:"w-6 h-6 object-contain rounded-full bg-slate-800"}),o.jsx("span",{className:"text-[11px] font-medium text-slate-200 hidden sm:inline",children:"Kod Hoca"}),re&&o.jsx("span",{className:"w-2 h-2 rounded-full bg-indigo-400"})]}),o.jsx("button",{type:"button",onClick:()=>{Q.click(),q(!1),Te(!1),H("wave",1800),R(N||Ji(u,l.preferredLanguage),6e3)},className:"p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer",title:"Kod Hoca'yı büyüt","aria-label":"Kod Hoca'yı büyüt",children:o.jsx(iv,{className:"w-3 h-3"})})]}):o.jsxs("div",{className:"fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-30 pointer-events-none flex flex-col items-end gap-1.5 max-w-[calc(100vw-1.5rem)]",children:[T&&o.jsxs("div",{onMouseEnter:()=>ye(!0),onMouseLeave:()=>ye(!1),className:"pointer-events-auto relative max-w-[270px] sm:max-w-[300px] rounded-xl bg-yuzey border border-slate-700 shadow-xl p-3 animate-speech-pop",children:[o.jsxs("div",{className:"flex items-center justify-between gap-2 mb-1.5",children:[o.jsxs("span",{className:"inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-200",children:[o.jsx("span",{className:"w-2 h-2 rounded-full bg-indigo-400"}),"Kod Hoca",o.jsxs("span",{className:"text-slate-500 font-normal",children:["· ",ta.icon]})]}),o.jsxs("div",{className:"flex items-center gap-1",children:[o.jsxs("button",{type:"button",onClick:$a,title:"Başka espri!",className:"inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-[10px] font-medium transition-colors cursor-pointer",children:[o.jsx(M1,{className:"w-3 h-3 text-slate-300"}),o.jsx("span",{className:"hidden sm:inline",children:"Başka espri!"})]}),o.jsx("button",{type:"button",onClick:()=>{Q.click(),Y(!1)},"aria-label":"Konuşma balonunu kapat",className:"p-0.5 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer",children:o.jsx(On,{className:"w-3.5 h-3.5"})})]})]}),o.jsx("p",{className:"text-xs leading-relaxed text-slate-200",children:nc(N)}),o.jsx("div",{className:"mt-2 pt-1.5 border-t border-slate-800 flex items-center justify-between",children:o.jsx("button",{type:"button",onClick:()=>Za("chat"),className:"text-[11px] font-medium text-indigo-400 hover:text-indigo-300 transition-colors cursor-pointer",children:'💬 "Bu neden böyle?" diye sor →'})}),o.jsx("div",{className:"absolute -bottom-2 right-10 w-3.5 h-3.5 rotate-45 bg-yuzey border-r border-b border-slate-700"})]}),o.jsxs("div",{className:"pointer-events-auto group flex items-end gap-2",children:[o.jsxs("div",{className:"flex flex-col items-end gap-1.5 mb-2",children:[o.jsx("button",{type:"button",onClick:()=>Za("chat"),className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium border border-indigo-500 transition-colors cursor-pointer",children:o.jsx("span",{children:"💬 Hoca'ya Sor"})}),o.jsxs("div",{className:"flex items-center gap-1",children:[o.jsx("button",{type:"button",onClick:()=>Za("wardrobe"),className:"inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-yuzey hover:bg-slate-800 text-slate-200 hover:text-white text-[11px] font-medium border border-slate-700 transition-colors cursor-pointer",title:"Kod Hoca'nın kostümünü değiştir",children:o.jsx("span",{children:"👔 Kostüm"})}),o.jsx("button",{type:"button",onClick:()=>{Q.click(),Y(!1),q(!0)},className:"p-1.5 rounded-lg bg-yuzey hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-700 transition-colors cursor-pointer",title:"Kod Hoca'yı küçült","aria-label":"Kod Hoca'yı küçült",children:o.jsx(cv,{className:"w-3 h-3"})})]})]}),o.jsxs("button",{type:"button",onClick:et,className:"relative w-24 h-24 sm:w-28 sm:h-28 flex items-end justify-center focus:outline-none cursor-pointer group/sprite",title:"Kod Hoca'ya tıkla — yeni espri!","aria-label":"Kod Hoca maskotu",children:[o.jsx("div",{className:"absolute bottom-1 left-1/2 -translate-x-1/2 w-14 h-2 rounded-full bg-slate-950/60"}),o.jsx(pf,{outfit:ia,mood:y,talking:T,thinking:F,size:"md",className:"relative transition-transform duration-200 group-hover/sprite:scale-105"},`mascot-${h}-${ia}`)]})]})]})},Ux=({title:u,subtitle:l,onBack:s,backLabel:d="Geri",aiQuestion:y,aiTopic:p,aiCode:h,rightSlot:A})=>o.jsxs("div",{className:"flex flex-wrap items-end justify-between gap-x-6 gap-y-4 pt-2 pb-1",children:[o.jsxs("div",{className:"min-w-0 space-y-2",children:[o.jsxs("button",{type:"button",onClick:()=>{Q.click(),s()},className:"inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] text-sm font-semibold text-indigo-400 hover:underline underline-offset-4 cursor-pointer",children:[o.jsx(Kf,{className:"w-4 h-4","aria-hidden":"true"}),o.jsx("span",{children:d})]}),o.jsxs("div",{className:"min-w-0",children:[o.jsx("h1",{className:"text-[26px] sm:text-4xl leading-[1.12] font-extrabold text-white",children:u}),l&&o.jsx("p",{className:"mt-2 text-sm sm:text-base text-slate-400 max-w-3xl",children:l})]})]}),o.jsxs("div",{className:"flex flex-wrap items-center gap-2 shrink-0",children:[A,y&&o.jsxs("button",{type:"button",onClick:()=>{Q.click(),kc({openChat:!0,mood:"thinking",question:y,contextTopic:p||u,contextCode:h,aiMode:"explain"})},className:"inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm font-semibold text-slate-100 transition-colors cursor-pointer",children:[o.jsx(Rf,{className:"w-4 h-4","aria-hidden":"true"}),o.jsx("span",{children:"Kod Hoca AI'a Sor"})]})]})]}),ff=({open:u,onClose:l})=>{const s=Object.values(Zi),[d,y]=x.useState(()=>Qt()),[p,h]=x.useState(!1),[A,B]=x.useState(!1),[K,N]=x.useState(null),[b,T]=x.useState(!1);if(x.useEffect(()=>{var Se;if(!u)return;const U=Qt(),L=Zi[U.provider]??Object.values(Zi)[0];y({provider:L.id,apiKey:U.apiKey,model:U.model||((Se=L.models[0])==null?void 0:Se.id)||""}),N(null),T(!1);const he=pe=>{pe.key==="Escape"&&(pe.stopPropagation(),l())};return window.addEventListener("keydown",he,!0),()=>window.removeEventListener("keydown",he,!0)},[u,l]),!u)return null;const Y=Zi[d.provider]??s[0],ve=U=>{var Se;Q.click();const L=Zi[U]??s[0],he=((Se=L.models[0])==null?void 0:Se.id)??"";y(pe=>({...pe,provider:L.id,model:he})),N(null)},ye=()=>{Q.correct(),uh(d),T(!0),window.setTimeout(()=>{T(!1),l()},600)},M=()=>{Q.click(),Fv(),y(U=>({...U,apiKey:""})),N(null)},q=async()=>{if(A||!d.apiKey.trim())return;Q.click(),B(!0),N(null);const U=await Ox(d);B(!1),U.ok?(Q.correct(),N({ok:!0,text:`Bağlantı başarılı! Aktif model: ${U.model||d.model}`})):(Q.wrong(),N({ok:!1,text:U.detail||U.error||"Bağlantı kurulamadı. Anahtarı ve modeli kontrol et."}))};return o.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75",onClick:U=>{U.target===U.currentTarget&&l()},children:o.jsxs("div",{className:"w-full max-w-2xl rounded-2xl border border-slate-800 bg-yuzey p-5 sm:p-6 space-y-5 max-h-[92vh] overflow-y-auto",children:[o.jsxs("div",{className:"flex items-start justify-between gap-3",children:[o.jsxs("div",{className:"flex items-center gap-3",children:[o.jsx("div",{className:"w-10 h-10 rounded-xl bg-indigo-600/15 border border-indigo-500/30 flex items-center justify-center text-indigo-300 shrink-0",children:o.jsx($i,{className:"w-5 h-5"})}),o.jsxs("div",{children:[o.jsx("h2",{className:"text-base sm:text-lg font-semibold text-white",children:"Kişisel AI Sağlayıcı & Model Ayarları"}),o.jsx("p",{className:"text-xs text-slate-400",children:"OpenRouter, Gemini, Groq, DeepSeek, Mistral, OpenAI, Claude veya xAI anahtarını bağla."})]})]}),o.jsx("button",{type:"button",onClick:l,className:"p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer","aria-label":"Kapat",children:o.jsx(On,{className:"w-5 h-5"})})]}),o.jsxs("div",{className:"flex items-start gap-2.5 rounded-xl border border-slate-800 bg-kuyu px-3.5 py-2.5 text-xs text-slate-300",children:[o.jsx(Ff,{className:"w-4 h-4 text-emerald-400 shrink-0 mt-0.5"}),o.jsxs("span",{children:["API anahtarın ",o.jsx("strong",{children:"yalnızca senin hesabına özeldir"})," ve sadece senin cihazında (localStorage) saklanır. Sunucuya kaydedilmez ve başka hiçbir üyeyle paylaşılmaz."]})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsxs("label",{className:"text-xs font-semibold uppercase tracking-wider text-slate-400",children:["1. Sağlayıcı Seç (",s.length," Sağlayıcı)"]}),o.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2",children:s.map(U=>{const L=d.provider===U.id;return o.jsx("button",{type:"button",onClick:()=>ve(U.id),className:`px-3 py-2 rounded-xl text-xs font-medium border transition cursor-pointer truncate ${L?"bg-indigo-600 text-white border-indigo-500 font-semibold":"bg-kuyu text-slate-300 border-slate-800 hover:border-slate-700"}`,children:U.label},U.id)})}),o.jsx("p",{className:"text-[11px] text-slate-400",children:Y.hint})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsxs("label",{className:"text-xs font-semibold uppercase tracking-wider text-slate-400",children:["2. ",Y.label," API Anahtarı"]}),Y.docsUrl&&o.jsx("a",{href:Y.docsUrl,target:"_blank",rel:"noreferrer",className:"text-[11px] text-indigo-300 underline hover:text-indigo-200",children:"Anahtar Al →"})]}),o.jsxs("div",{className:"relative flex items-center gap-2",children:[o.jsx("input",{type:p?"text":"password",value:d.apiKey,onChange:U=>{y(L=>({...L,apiKey:U.target.value})),N(null)},placeholder:Y.keyPlaceholder,autoComplete:"off",spellCheck:!1,className:"w-full rounded-xl border border-slate-700 bg-kuyu px-3.5 py-2.5 pr-10 text-sm font-mono text-white placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"}),o.jsx("button",{type:"button",onClick:()=>h(U=>!U),className:"absolute right-2.5 p-1.5 rounded-lg text-slate-400 hover:text-white cursor-pointer","aria-label":p?"Anahtarı gizle":"Anahtarı göster",children:p?o.jsx(Yf,{className:"w-4 h-4"}):o.jsx(Vf,{className:"w-4 h-4"})})]})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsx("label",{className:"text-xs font-semibold uppercase tracking-wider text-slate-400",children:"3. Model Seç veya Yaz"}),o.jsx("div",{className:"flex flex-wrap gap-1.5",children:Y.models.map(U=>{const L=d.model===U.id;return o.jsx("button",{type:"button",onClick:()=>{Q.click(),y(he=>({...he,model:U.id}))},className:`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${L?"bg-indigo-600/20 text-indigo-200 border-indigo-500":"bg-kuyu text-slate-300 border-slate-800 hover:border-slate-700"}`,children:U.label},U.id)})}),o.jsx("input",{type:"text",value:d.model,onChange:U=>y(L=>({...L,model:U.target.value})),placeholder:"İstersen özel model ID yaz (örn. google/gemma-3-27b-it:free veya gemini-2.5-flash)",className:"w-full rounded-xl border border-slate-700 bg-kuyu px-3.5 py-2 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"})]}),K&&o.jsxs("div",{className:`flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${K.ok?"border-emerald-500/40 bg-emerald-950/30 text-emerald-200":"border-rose-500/40 bg-rose-950/30 text-rose-200"}`,children:[K.ok?o.jsx(Ks,{className:"w-4 h-4 text-emerald-400 shrink-0 mt-0.5"}):o.jsx(Hf,{className:"w-4 h-4 text-rose-400 shrink-0 mt-0.5"}),o.jsx("span",{children:K.text})]}),o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsxs("button",{type:"button",disabled:A||!d.apiKey.trim(),onClick:()=>void q(),className:"inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 border border-slate-700 transition cursor-pointer",children:[o.jsx(Dv,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:A?"Test Ediliyor...":"Bağlantıyı Test Et"})]}),d.apiKey&&o.jsxs("button",{type:"button",onClick:M,className:"inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-medium text-rose-300 hover:bg-slate-800 border border-slate-800 transition cursor-pointer",children:[o.jsx(Jf,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Sil"})]})]}),o.jsx("button",{type:"button",onClick:ye,className:"inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white transition cursor-pointer",children:b?o.jsxs(o.Fragment,{children:[o.jsx(Ks,{className:"w-4 h-4"}),o.jsx("span",{children:"Kaydedildi"})]}):o.jsx("span",{children:"Kaydet"})})]})]})})},Gx=({invitedBy:u,allowRegistration:l=!0,allowGuest:s=!0,onAuthenticated:d,onContinueGuest:y,onOpenAiSettings:p})=>{const[h,A]=x.useState("login"),[B,K]=x.useState("credentials"),[N,b]=x.useState(""),[T,Y]=x.useState(""),[ve,ye]=x.useState(!1),[M,q]=x.useState(""),[U,L]=x.useState("🦊"),[he,Se]=x.useState("baslangic"),[pe,P]=x.useState(""),[le,I]=x.useState(""),[Oe,Ye]=x.useState(""),[Be,J]=x.useState(0),[re,Te]=x.useState(0),[V,ne]=x.useState(!1),[F,xe]=x.useState(!1),[oe,se]=x.useState(null),[Ae,Ue]=x.useState(null),[g,D]=x.useState(()=>wi()),[Z,C]=x.useState({mailEnabled:!1,mailProvider:"none",emailVerificationMode:"auto",emailVerificationRequired:!1,bruteForceProtection:!0});x.useEffect(()=>{const R=()=>D(wi());return window.addEventListener("kodarena:ai-settings-changed",R),Wv().then(fe=>C(fe)),()=>window.removeEventListener("kodarena:ai-settings-changed",R)},[]),x.useEffect(()=>{if(re<=0)return;const R=window.setInterval(()=>{Te(fe=>fe<=1?0:fe-1)},1e3);return()=>window.clearInterval(R)},[re]),x.useEffect(()=>{if(Be<=0)return;const R=window.setInterval(()=>{J(fe=>fe<=1?0:fe-1)},1e3);return()=>window.clearInterval(R)},[Be]);const G=Z.emailVerificationMode==="always",ie=h==="register"&&Z.emailVerificationMode!=="off",_e=(R,fe,ee)=>{P(R),I(fe||""),Ye(""),K("verify"),se(null),Ue(ee||null)},$=async R=>{if(R.preventDefault(),V||re>0)return;se(null),Ue(null),Q.click();const fe=N.trim(),ee=M.trim();if(fe.length<2){se("Kullanıcı adı en az 2 karakter olmalı.");return}if(h==="register"&&T.length<6){se("Kayıt için şifre en az 6 karakter olmalı.");return}if(h==="login"&&T.length<1){se("Şifreni gir.");return}if(h==="register"&&G&&!ee){se("Kayıt için geçerli bir e-posta adresi gerekli.");return}ne(!0);const ke=h==="register"?await Jv({username:fe,password:T,email:ee||void 0,avatar:U,skillLevel:he}):await Zv({username:fe,password:T});if(ne(!1),ke.ok&&ke.verificationRequired){Q.correct(),J(60),_e(ke.username||fe,ke.emailMasked,ke.message||"6 haneli doğrulama kodunu e-posta kutunda kontrol et.");return}if(ke.ok&&ke.account){Q.levelUp(),d(ke.account,ke.token);return}if(Q.wrong(),ke.code==="EMAIL_UNVERIFIED"){_e(ke.username||fe,ke.emailMasked,"E-posta adresin henüz doğrulanmamış. Gelen kutundaki 6 haneli kodu gir veya yeni kod iste.");return}ke.retryAfter&&ke.retryAfter>0&&Te(ke.retryAfter),se(ke.error||"İşlem tamamlanamadı.")},ue=async R=>{if(R.preventDefault(),V||re>0)return;se(null),Ue(null),Q.click();const fe=Oe.replace(/\D/g,"").slice(0,6);if(fe.length!==6){se("6 haneli doğrulama kodunu eksiksiz gir.");return}ne(!0);const ee=await $v({identifier:pe,code:fe});if(ne(!1),ee.ok&&ee.account){Q.levelUp(),d(ee.account,ee.token);return}if(ee.ok){Q.correct(),K("credentials"),A("login"),Ue(ee.message||"E-posta doğrulandı! Şimdi giriş yapabilirsin.");return}Q.wrong(),ee.retryAfter&&ee.retryAfter>0&&Te(ee.retryAfter),se(ee.error||"Doğrulama başarısız.")},H=async()=>{if(F||Be>0||!pe)return;se(null),Ue(null),Q.click(),xe(!0);const R=await ex({identifier:pe});xe(!1),R.ok?(Q.correct(),J(R.cooldownSeconds||60),Ue(R.message||"Yeni doğrulama kodu gönderildi.")):(Q.wrong(),R.retryAfter&&R.retryAfter>0&&J(R.retryAfter),se(R.error||"Yeni kod gönderilemedi."))};return o.jsx("div",{className:"min-h-screen bg-zemin text-slate-100 flex items-center justify-center px-4 py-8",children:o.jsxs("div",{className:"w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 gap-6 items-center",children:[o.jsxs("div",{className:"md:col-span-5 space-y-5 text-center md:text-left min-w-0",children:[u&&o.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-semibold",children:[o.jsx(cc,{className:"w-3.5 h-3.5 shrink-0","aria-hidden":"true"}),o.jsxs("span",{children:[u," seni KODARENA'ya davet etti!"]})]}),o.jsxs("div",{className:"flex flex-col items-center md:items-start gap-4",children:[o.jsxs("div",{className:"flex items-center gap-2.5",children:[o.jsx("div",{className:"w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-mono font-bold text-sm shrink-0",children:"</>"}),o.jsxs("div",{className:"text-left",children:[o.jsx("div",{className:"font-display text-2xl font-extrabold text-white",children:"KODARENA"}),o.jsx("div",{className:"text-xs text-slate-400",children:"Kodlama Kulübü · Akademi · Arena"})]})]}),o.jsx("div",{className:"pt-1 pb-1 flex justify-center md:justify-start w-full",children:o.jsx(fc,{characterSrc:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v3/mascot/casual.png",state:"talking",bubbleInFlow:!0,message:B==="verify"?"E-posta kutunu kontrol et, 6 haneli kodu gir ve hemen başlayalım!":"Aferimm aslanıımm! Giriş yap veya hesap aç, puanları topla, sıralamada zirveye çık!",size:"md"})})]}),!g&&o.jsxs("div",{className:"rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-left space-y-2.5",children:[o.jsxs("div",{className:"flex items-start gap-2.5",children:[o.jsx(C1,{className:"w-4 h-4 text-amber-400 shrink-0 mt-0.5","aria-hidden":"true"}),o.jsxs("div",{className:"space-y-1 min-w-0",children:[o.jsx("div",{className:"text-xs font-bold text-amber-200",children:"Henüz Kendi AI API Anahtarın Girilmemiş"}),o.jsx("p",{className:"text-[11px] text-slate-300 leading-relaxed",children:"KODARENA senin kendi anahtarınla çalışır. OpenRouter, Claude, OpenAI / Codex veya Gemini anahtarını şimdi bağlayabilir ya da giriş yaptıktan sonra sağ üstten ekleyebilirsin."})]})]}),o.jsxs("button",{type:"button",onClick:()=>{Q.click(),p()},className:"inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition cursor-pointer",children:[o.jsx($i,{className:"w-3.5 h-3.5","aria-hidden":"true"}),o.jsx("span",{children:"API Anahtarı & Model Bağla"})]})]})]}),o.jsx("div",{className:"md:col-span-7 rounded-2xl border border-slate-800 bg-yuzey p-5 sm:p-7 space-y-5 min-w-0",children:B==="verify"?o.jsxs("form",{onSubmit:ue,method:"POST",className:"space-y-4",children:[o.jsxs("div",{className:"flex items-center gap-2.5",children:[o.jsx("div",{className:"w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-center justify-center shrink-0",children:o.jsx(Ff,{className:"w-5 h-5","aria-hidden":"true"})}),o.jsxs("div",{className:"min-w-0",children:[o.jsx("h1",{className:"text-lg font-bold text-white",children:"E-posta Doğrulama"}),o.jsx("p",{className:"text-xs text-slate-400 truncate",children:le?`${le} adresine gönderildi`:`@${pe}`})]})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsx("label",{htmlFor:"verify-code-input",className:"block text-xs font-semibold text-slate-200",children:"Doğrulama Kodu"}),o.jsx("p",{id:"verify-code-hint",className:"text-xs text-slate-400 leading-relaxed",children:"Gelen kutundaki (ve gerekirse spam klasöründeki) 6 haneli kodu gir. Kod 15 dakika geçerlidir."}),o.jsx("input",{id:"verify-code-input",name:"otp",type:"text",inputMode:"numeric",autoComplete:"one-time-code",pattern:"\\d{6}",maxLength:6,enterKeyHint:"done","aria-describedby":"verify-code-hint",value:Oe,onChange:R=>Ye(R.target.value.replace(/\D/g,"").slice(0,6)),placeholder:"000000",required:!0,className:"w-full min-h-[48px] rounded-xl border border-slate-700 bg-kuyu px-4 py-2.5 font-mono text-xl tracking-[0.35em] text-center text-white placeholder:text-slate-600 focus:border-indigo-400 focus:outline-none"})]}),Ae&&o.jsx("div",{role:"status",className:"rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200",children:Ae}),re>0&&o.jsxs("div",{role:"alert","aria-live":"polite",className:"rounded-xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200 flex items-center gap-2",children:[o.jsx(Qd,{className:"w-4 h-4 shrink-0","aria-hidden":"true"}),o.jsxs("span",{children:["Çok fazla hatalı deneme yapıldı. ",o.jsxs("strong",{children:[re," saniye"]})," sonra tekrar deneyebilirsin."]})]}),oe&&re<=0&&o.jsx("div",{role:"alert",className:"rounded-xl border border-rose-500/40 bg-rose-950/35 px-3.5 py-2.5 text-xs text-rose-200",children:oe}),o.jsxs("button",{type:"submit",disabled:V||re>0||Oe.length!==6,className:"w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold bg-mercan hover:bg-mercan-acik disabled:opacity-50 text-[#2b0f0b] transition cursor-pointer",children:[o.jsx("span",{children:re>0?`Bekle (${re} sn)`:V?"Doğrulanıyor...":"Kodu Doğrula & Başla"}),re<=0&&o.jsx(Ms,{className:"w-4 h-4","aria-hidden":"true"})]}),o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800",children:[o.jsxs("button",{type:"button",onClick:()=>{Q.click(),K("credentials"),se(null),Ue(null)},className:"inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-2 text-xs text-slate-300 hover:text-white cursor-pointer",children:[o.jsx(Kf,{className:"w-3.5 h-3.5","aria-hidden":"true"}),o.jsx("span",{children:"Girişe dön"})]}),o.jsxs("button",{type:"button",disabled:F||Be>0,onClick:()=>void H(),className:"inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 rounded-lg border border-slate-700 bg-kuyu hover:bg-slate-800 disabled:opacity-50 text-xs font-medium text-slate-200 cursor-pointer transition",children:[o.jsx(kv,{className:`w-3.5 h-3.5 ${F?"animate-spin":""}`,"aria-hidden":"true"}),o.jsx("span",{children:Be>0?`Yeni kod (${Be} sn)`:F?"Gönderiliyor...":"Kodu Yeniden Gönder"})]})]})]}):o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"grid grid-cols-2 gap-2 p-1 rounded-xl bg-kuyu border border-slate-800",children:[o.jsxs("button",{type:"button",onClick:()=>{Q.click(),A("login"),se(null),Ue(null)},className:`flex items-center justify-center gap-1.5 min-h-[44px] py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${h==="login"?"bg-indigo-600 text-white":"text-slate-400 hover:text-white"}`,children:[o.jsx(If,{className:"w-4 h-4","aria-hidden":"true"}),o.jsx("span",{children:"Giriş Yap"})]}),o.jsxs("button",{type:"button",onClick:()=>{Q.click(),A("register"),se(null),Ue(null)},className:`flex items-center justify-center gap-1.5 min-h-[44px] py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${h==="register"?"bg-indigo-600 text-white":"text-slate-400 hover:text-white"}`,children:[o.jsx(Rs,{className:"w-4 h-4","aria-hidden":"true"}),o.jsx("span",{children:"Kayıt Ol"})]})]}),o.jsxs("form",{onSubmit:$,method:"POST",className:"space-y-4",children:[o.jsxs("div",{className:"space-y-1.5",children:[o.jsx("label",{htmlFor:"auth-username",className:"block text-xs font-semibold text-slate-300",children:"Kullanıcı Adı"}),o.jsx("input",{id:"auth-username",name:"username",type:"text",autoComplete:"username",spellCheck:!1,autoCorrect:"off",autoCapitalize:"none",enterKeyHint:"next",value:N,onChange:R=>b(R.target.value),maxLength:24,placeholder:"Örn: kerem_dev",required:!0,className:"w-full min-h-[46px] rounded-xl border border-slate-700 bg-kuyu px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"})]}),ie&&o.jsxs("div",{className:"space-y-1.5",children:[o.jsxs("label",{htmlFor:"auth-email",className:"flex items-center gap-1.5 text-xs font-semibold text-slate-300",children:[o.jsx(av,{className:"w-3.5 h-3.5 text-slate-400","aria-hidden":"true"}),o.jsxs("span",{children:["E-posta"," ",o.jsx("span",{className:"font-normal text-slate-400",children:G?"(zorunlu)":"(isteğe bağlı)"})]})]}),o.jsx("input",{id:"auth-email",name:"email",type:"email",autoComplete:"email",spellCheck:!1,enterKeyHint:"next",value:M,onChange:R=>q(R.target.value),placeholder:"ornek@okul.edu.tr",required:G,className:"w-full min-h-[46px] rounded-xl border border-slate-700 bg-kuyu px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"}),Z.mailEnabled&&o.jsx("p",{className:"text-[11px] text-slate-400",children:"E-posta girersen hesabını doğrulaman için 6 haneli kod gönderilir."})]}),o.jsxs("div",{className:"space-y-1.5",children:[o.jsx("label",{htmlFor:"auth-password",className:"block text-xs font-semibold text-slate-300",children:"Şifre"}),o.jsxs("div",{className:"relative",children:[o.jsx("input",{id:"auth-password",name:"password",type:ve?"text":"password",autoComplete:h==="register"?"new-password":"current-password",enterKeyHint:"done",value:T,onChange:R=>Y(R.target.value),minLength:h==="register"?6:void 0,placeholder:h==="register"?"En az 6 karakter":"Şifreni gir",required:!0,className:"w-full min-h-[46px] rounded-xl border border-slate-700 bg-kuyu pl-3.5 pr-12 py-2.5 text-base sm:text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"}),o.jsx("button",{type:"button",onClick:()=>ye(R=>!R),"aria-label":ve?"Şifreyi gizle":"Şifreyi göster",className:"absolute right-1 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-slate-400 hover:text-white cursor-pointer",children:ve?o.jsx(Yf,{className:"w-4 h-4","aria-hidden":"true"}):o.jsx(Vf,{className:"w-4 h-4","aria-hidden":"true"})})]})]}),h==="register"&&o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"space-y-1.5",children:[o.jsx("span",{className:"block text-xs font-semibold text-slate-300",children:"Avatar Seç"}),o.jsx("div",{className:"grid grid-cols-6 gap-2",children:eh.slice(0,6).map(R=>o.jsx("button",{type:"button",onClick:()=>{Q.click(),L(R)},"aria-label":`Avatar ${R}`,"aria-pressed":U===R,className:`min-h-[44px] rounded-xl text-lg flex items-center justify-center border transition cursor-pointer ${U===R?"bg-emerald-500/20 border-emerald-400":"bg-kuyu border-slate-800 hover:border-slate-600"}`,children:R},R))})]}),o.jsxs("div",{className:"space-y-1.5",children:[o.jsx("span",{className:"block text-xs font-semibold text-slate-300",children:"Başlangıç Seviyen"}),o.jsx("div",{className:"grid grid-cols-3 gap-2",children:["baslangic","orta","ileri"].map(R=>o.jsxs("button",{type:"button","aria-pressed":he===R,onClick:()=>{Q.click(),Se(R)},className:`min-h-[44px] py-2 px-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${he===R?"bg-emerald-500/20 border-emerald-400 text-emerald-200":"bg-kuyu border-slate-800 text-slate-300 hover:border-slate-600"}`,children:[Hs[R].emoji," ",Hs[R].label.split(" ")[0]]},R))})]})]}),Ae&&o.jsx("div",{role:"status",className:"rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200",children:Ae}),re>0&&o.jsxs("div",{role:"alert","aria-live":"polite",className:"rounded-xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200 flex items-center gap-2",children:[o.jsx(Qd,{className:"w-4 h-4 shrink-0","aria-hidden":"true"}),o.jsxs("span",{children:["Çok fazla hatalı deneme yapıldı. ",o.jsxs("strong",{children:[re," saniye"]})," sonra tekrar deneyebilirsin."]})]}),oe&&re<=0&&o.jsx("div",{role:"alert",className:"rounded-xl border border-rose-500/40 bg-rose-950/35 px-3.5 py-2.5 text-xs text-rose-200",children:oe}),h==="register"&&!l&&o.jsxs("div",{className:"rounded-xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200",children:["Yeni üye kayıtları şu anda yönetici tarafından kapatıldı. Mevcut hesabınla"," ",o.jsx("button",{type:"button",onClick:()=>A("login"),className:"underline font-bold cursor-pointer",children:"Giriş Yap"})," ","sekmesini kullanabilirsin."]}),o.jsxs("button",{type:"submit",disabled:V||re>0||h==="register"&&!l,className:"w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold bg-mercan hover:bg-mercan-acik disabled:opacity-50 text-[#2b0f0b] transition cursor-pointer",children:[o.jsx("span",{children:re>0?`Bekle (${re} sn)`:V?"Bekleniyor...":h==="register"?"Hesap Oluştur & Başla":"Giriş Yap"}),re<=0&&o.jsx(Ms,{className:"w-4 h-4","aria-hidden":"true"})]})]}),o.jsxs("div",{className:"pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400",children:[o.jsx("span",{children:"Hesap açınca puanların otomatik sıralamaya girer."}),s&&o.jsx("button",{type:"button",onClick:()=>{Q.click(),y()},className:"min-h-[44px] sm:min-h-0 px-1 inline-flex items-center text-slate-300 hover:text-white underline cursor-pointer",children:"Misafir olarak devam et"})]})]})})]})})},Yx=({open:u,username:l,onClose:s})=>{const[d,y]=x.useState(null);if(!u)return null;const p=typeof window<"u"?window.location.origin:"https://kodarena-wk2j.onrender.com",h=`${p}/?invite=${encodeURIComponent(l)}`,A=`${p}/?invite=${encodeURIComponent(l)}&mode=arena`,B=(N,b)=>{var T;(T=navigator.clipboard)==null||T.writeText(N).catch(()=>{}),Q.correct(),y(b),window.setTimeout(()=>y(null),1800)},K=async(N,b)=>{if(Q.click(),navigator.share)try{await navigator.share({title:"KODARENA Davet",text:b,url:N});return}catch{}B(N,"club")};return o.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-pop",children:o.jsxs("div",{className:"w-full max-w-md rounded-2xl border border-slate-800 bg-yuzey p-5 sm:p-6 shadow-2xl space-y-4",children:[o.jsxs("div",{className:"flex items-start justify-between gap-3",children:[o.jsxs("div",{children:[o.jsxs("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:[o.jsx(bv,{className:"w-5 h-5 text-emerald-400"}),o.jsx("span",{children:"Arkadaşını Davet Et"})]}),o.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Linki gönder, arkadaşın direkt senin davetinle katılıp beraber oynasın!"})]}),o.jsx("button",{type:"button",onClick:s,className:"p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer",children:o.jsx(On,{className:"w-5 h-5"})})]}),o.jsxs("div",{className:"rounded-xl border border-slate-800 bg-kuyu p-3.5 space-y-2",children:[o.jsx("div",{className:"text-xs font-semibold text-slate-300",children:"Genel Platform & Sıralama Daveti"}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("input",{type:"text",readOnly:!0,value:h,className:"flex-1 rounded-lg bg-slate-900 border border-slate-800 px-2.5 py-1.5 text-xs font-mono text-slate-200 focus:outline-none"}),o.jsxs("button",{type:"button",onClick:()=>B(h,"club"),className:"inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer shrink-0",children:[d==="club"?o.jsx(Wr,{className:"w-3.5 h-3.5"}):o.jsx(Wd,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:d==="club"?"Kopyalandı":"Kopyala"})]})]})]}),o.jsxs("div",{className:"rounded-xl border border-slate-800 bg-kuyu p-3.5 space-y-2",children:[o.jsxs("div",{className:"text-xs font-semibold text-slate-300 flex items-center gap-1.5",children:[o.jsx(mc,{className:"w-3.5 h-3.5 text-sky-400"}),o.jsx("span",{children:"Çok Oyunculu Arena Düello Daveti"})]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("input",{type:"text",readOnly:!0,value:A,className:"flex-1 rounded-lg bg-slate-900 border border-slate-800 px-2.5 py-1.5 text-xs font-mono text-slate-200 focus:outline-none"}),o.jsxs("button",{type:"button",onClick:()=>B(A,"arena"),className:"inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold cursor-pointer shrink-0",children:[d==="arena"?o.jsx(Wr,{className:"w-3.5 h-3.5"}):o.jsx(Wd,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:d==="arena"?"Kopyalandı":"Kopyala"})]})]})]}),o.jsxs("div",{className:"flex flex-wrap gap-2 pt-1",children:[o.jsx("a",{href:`https://wa.me/?text=${encodeURIComponent(`Kanka KODARENA'ya gel, beraber kodlayıp sıralamada yarışalım! ${h}`)}`,target:"_blank",rel:"noreferrer",className:"flex-1 text-center py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition",children:"WhatsApp'tan Gönder"}),o.jsx("button",{type:"button",onClick:()=>void K(h,`${l} seni KODARENA'ya davet ediyor!`),className:"px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-semibold transition cursor-pointer",children:"Diğer Paylaş"})]})]})})},Vx=x.lazy(()=>ya(()=>import("./AcademyView-C0D56IWC.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9])).then(u=>({default:u.AcademyView}))),qx=x.lazy(()=>ya(()=>import("./PracticeView-DwU7Etqu.js"),__vite__mapDeps([10,1,2,5,6,8,4,7,11])).then(u=>({default:u.PracticeView}))),Px=x.lazy(()=>ya(()=>import("./GamesHub-D44n2eFI.js"),__vite__mapDeps([12,13,14,15,16,17,6])).then(u=>({default:u.GamesHub}))),Ix=x.lazy(()=>ya(()=>import("./BombDefusalGame-DLsX8ypw.js"),__vite__mapDeps([18,5,19,11,20,21,22,2,4,7,15,6])).then(u=>({default:u.BombDefusalGame}))),Fx=x.lazy(()=>ya(()=>import("./RoboMazeGame-ILRu6BQR.js"),__vite__mapDeps([23,5,1,2,24,19,11,13,4,25,26,6,7])).then(u=>({default:u.RoboMazeGame}))),Xx=x.lazy(()=>ya(()=>import("./LogicCircuitsGame-CI9mo8io.js"),__vite__mapDeps([27,5,1,2,24,19,11,6,4,13,7,9])).then(u=>({default:u.LogicCircuitsGame}))),Qx=x.lazy(()=>ya(()=>import("./BugHunterGame-Bud9l7sW.js"),__vite__mapDeps([28,5,1,2,19,11,16,4,13,7,9])).then(u=>({default:u.BugHunterGame}))),Wx=x.lazy(()=>ya(()=>import("./DataFactoryGame-DY0Lu2lb.js"),__vite__mapDeps([29,5,1,2,19,11,17,4,13,7,9])).then(u=>({default:u.DataFactoryGame}))),Jx=x.lazy(()=>ya(()=>import("./TowerDefenseGame-BedeuXQ_.js"),__vite__mapDeps([30,5,1,2,24,19,11,13,21,25,4,14,9,7,6])).then(u=>({default:u.TowerDefenseGame}))),Zx=x.lazy(()=>ya(()=>import("./MultiplayerArena-uHokadoZ.js"),__vite__mapDeps([31,1,2,5,32,8,15,20,6,16,3,33])).then(u=>({default:u.MultiplayerArena}))),$x=x.lazy(()=>ya(()=>import("./SandboxView-DTv58zdv.js"),__vite__mapDeps([34,5,1,2,35,3,11,22,32])).then(u=>({default:u.SandboxView}))),ez=x.lazy(()=>ya(()=>import("./WinFormsStudio-BGBhZtP2.js"),__vite__mapDeps([36,5,1,2,3,8,22,6,37])).then(u=>({default:u.WinFormsStudio}))),az=x.lazy(()=>ya(()=>import("./ArduinoStudio-BIH3v8os.js"),__vite__mapDeps([38,1,2,26,3,6])).then(u=>({default:u.ArduinoStudio}))),nz=x.lazy(()=>ya(()=>import("./GitHubStudioView-N-WDYbD1.js"),__vite__mapDeps([39,40,32,13,41,8])).then(u=>({default:u.GitHubStudioView}))),iz=x.lazy(()=>ya(()=>import("./ProjectAdvisorView-BPbJnAjU.js"),[]).then(u=>({default:u.ProjectAdvisorView}))),tz=x.lazy(()=>ya(()=>import("./LeaderboardView-CTx3OYhY.js"),[]).then(u=>({default:u.LeaderboardView}))),rz=x.lazy(()=>ya(()=>import("./AdminPanelView-ef3KcfHl.js"),__vite__mapDeps([42,32,41,3,43,2])).then(u=>({default:u.AdminPanelView}))),lz=x.lazy(()=>ya(()=>import("./SettingsView-Bxyc7DCc.js"),__vite__mapDeps([44,35,4,43,2,40,37])).then(u=>({default:u.SettingsView}))),sz=x.lazy(()=>ya(()=>import("./CommunityView-CLbia_SR.js"),__vite__mapDeps([45,20,7,8,33,26,4])).then(u=>({default:u.CommunityView}))),oz=x.lazy(()=>ya(()=>import("./DirectMessagesView-CnT0QJns.js"),__vite__mapDeps([46,41,8,33,26])).then(u=>({default:u.DirectMessagesView})));function uz(){const u=x.useMemo(()=>{var H;try{return((H=new URLSearchParams(window.location.search).get("room"))==null?void 0:H.trim().toUpperCase())||null}catch{return null}},[]),[l,s]=x.useState(u?"multiplayer":"home"),d=x.useRef([]),[y,p]=x.useState(!1),[h,A]=x.useState(!1),[B,K]=x.useState(null),[N,b]=x.useState(null),[T,Y]=x.useState(0),[ve,ye]=x.useState(0),[M,q]=x.useState(null),U=x.useMemo(()=>{var H;try{return((H=new URLSearchParams(window.location.search).get("invite"))==null?void 0:H.trim())||null}catch{return null}},[]),[L,he]=x.useState(()=>Jr()),[Se,pe]=x.useState(()=>{try{return localStorage.getItem("kodarena_guest_dismissed_v1")==="1"}catch{return!1}}),[P,le]=x.useState(!1),[I,Oe]=x.useState(()=>{const H=Hv();return Q.setEnabled(H.soundEnabled),H}),[Ye,Be]=x.useState(()=>{const H=tf();return th(H),H}),[J,re]=x.useState({announcements:[],quests:[],motd:"",siteName:"KODARENA",siteSubtitle:"Kodlama & Kulüp Platformu",allowRegistration:!0,allowGuest:!0,maintenanceMode:!1,maintenanceMessage:"",xpMultiplier:1,disabledModules:[]});x.useEffect(()=>{Uv(I)},[I]),x.useEffect(()=>{const H=()=>Be(tf()),R=()=>void ch().then(fe=>re(fe));return R(),window.addEventListener("kodarena:app-settings-changed",H),window.addEventListener("kodarena:club-config-changed",R),()=>{window.removeEventListener("kodarena:app-settings-changed",H),window.removeEventListener("kodarena:club-config-changed",R)}},[]),x.useEffect(()=>{const H=()=>p(!0);return window.addEventListener("kodarena:open-ai-settings",H),()=>window.removeEventListener("kodarena:open-ai-settings",H)},[]),x.useEffect(()=>{if(!(L!=null&&L.username))return;const H=window.setTimeout(()=>{rf(I).then(R=>{var fe;if(R.sessionExpired&&((fe=Jr())==null?void 0:fe.token)===L.token&&ne(),!!R.ok&&(typeof R.unlockAllMode=="boolean"&&R.unlockAllMode!==I.unlockAllMode&&Oe(ee=>({...ee,unlockAllMode:!!R.unlockAllMode})),R.role&&R.role!==L.role)){const ee={...L,role:R.role};$d(ee),he(ee)}})},900);return()=>window.clearTimeout(H)},[L==null?void 0:L.username,L==null?void 0:L.role,I.xp,I.completedLessons.length,I.solvedChallenges.length,I.skillLevel,I.streak,I.avatar,I.gameHighScores,I.gameStars,I.unlockAllMode]);const Te=(H,R)=>{const fe={username:H.username,avatar:H.avatar,role:H.role||"member",token:R,loggedInAt:new Date().toISOString()},ee=H.role==="superadmin"?!0:!!H.unlockAllMode;$d(fe),he(fe),le(!1),pe(!1),Oe(ke=>({...ke,name:H.username,avatar:H.avatar||ke.avatar,skillLevel:H.skillLevel||ke.skillLevel,unlockAllMode:ee})),rf(I)},V=()=>{try{localStorage.setItem("kodarena_guest_dismissed_v1","1")}catch{}pe(!0),le(!1),Oe(H=>H.unlockAllMode?{...H,unlockAllMode:!1}:H)},ne=()=>{Qv();try{localStorage.removeItem("kodarena_guest_dismissed_v1")}catch{}he(null),pe(!1),le(!0)},F=H=>{Oe(R=>{const fe=H(R);return Q.setEnabled(fe.soundEnabled),fe})},xe=x.useRef(l);xe.current=l;const oe=x.useCallback(H=>{if(H==="community"&&(Y(0),q(R=>R&&!R.isDm?null:R)),H==="dm"&&(ye(0),q(R=>R&&R.isDm?null:R)),H!==xe.current){d.current=[...d.current.slice(-19),xe.current];try{window.history.pushState({kodarenaRoute:H},"")}catch{}s(H)}window.scrollTo({top:0,behavior:"smooth"})},[]),se=x.useCallback(()=>{if(d.current.length>0){window.history.back();return}if(xe.current!=="home"){s("home");try{window.history.replaceState({kodarenaRoute:"home"},"")}catch{}window.scrollTo({top:0,behavior:"smooth"})}},[]),Ae=P||!L&&!Se,Ue=(L==null?void 0:L.role)==="superadmin"||(L==null?void 0:L.role)==="admin",g=(L==null?void 0:L.username)??null,D=x.useRef(g);D.current=g;const Z=x.useRef(I.name);Z.current=I.name;const C=x.useRef(I.soundEnabled);C.current=I.soundEnabled;const G=x.useRef(null),ie=x.useRef(y);ie.current=y;const _e=x.useRef(h);_e.current=h;const $=x.useRef(P);$.current=P;const ue=x.useRef(!!(L||Se));return ue.current=!!(L||Se),x.useEffect(()=>{var R;try{(R=window.history.state)!=null&&R.kodarenaRoute||window.history.replaceState({kodarenaRoute:xe.current},"")}catch{}const H=fe=>{var ke;const ee=(ke=fe.state)==null?void 0:ke.kodarenaRoute;if(ee){d.current.pop(),s(ee),window.scrollTo({top:0,behavior:"smooth"});return}if(d.current.length>0){const je=d.current.pop()||"home";s(je);try{window.history.replaceState({kodarenaRoute:je},"")}catch{}window.scrollTo({top:0,behavior:"smooth"});return}if(xe.current!=="home"){s("home");try{window.history.replaceState({kodarenaRoute:"home"},"")}catch{}window.scrollTo({top:0,behavior:"smooth"})}};return window.addEventListener("popstate",H),()=>window.removeEventListener("popstate",H)},[]),x.useEffect(()=>{const H=R=>{if(R.key!=="Escape"||R.defaultPrevented)return;if(ie.current){R.preventDefault(),p(!1);return}if(_e.current){R.preventDefault(),A(!1);return}if($.current&&ue.current){R.preventDefault(),le(!1);return}const fe=document.activeElement;fe instanceof HTMLCanvasElement||fe!=null&&fe.closest("[data-game-canvas]")||fe!=null&&fe.closest('[role="dialog"]')||xe.current!=="home"&&(R.preventDefault(),se())};return window.addEventListener("keydown",H),()=>window.removeEventListener("keydown",H)},[se]),x.useEffect(()=>{Iv(g)},[g]),x.useEffect(()=>{l==="community"?(Y(0),q(H=>H&&!H.isDm?null:H)):l==="dm"&&(ye(0),q(H=>H&&H.isDm?null:H))},[l]),x.useEffect(()=>{if(Ae)return;const H=Ls({transports:["websocket","polling"],tryAllTransports:!0,auth:tx}),R=ee=>{const ke=(ee||"").trim().toLowerCase();if(!ke)return!1;const je=(D.current||"").trim().toLowerCase(),ia=(Z.current||"").trim().toLowerCase();return!!je&&ke===je||!!ia&&ke===ia},fe=(ee,ke,je,ia,Ja,ta)=>{if(ta&&xe.current==="dm"||!ta&&xe.current==="community")return;ta?ye($a=>$a+1):Y($a=>$a+1),C.current&&Q.powerup();const Za=je.trim(),cn=Za||(ia?`Sesli mesaj${Ja?` (${Math.round(Ja)}sn)`:""}`:"Yeni kod / mesaj"),mn=cn.length>64?`${cn.slice(0,64)}…`:cn;if(q({id:ee,sender:ke,preview:mn,isDm:ta}),G.current&&window.clearTimeout(G.current),G.current=window.setTimeout(()=>{q(null)},7500),typeof window<"u"&&"Notification"in window&&Notification.permission==="granted")try{const $a=new Notification(ta?`@${ke} · Özel Mesaj`:`@${ke} · Kulüp Duyurusu`,{body:mn});$a.onclick=()=>{window.focus(),ta?(b(ke),oe("dm")):oe("community"),$a.close()}}catch{}};return H.on("club:chat:new",ee=>{ee!=null&&ee.id&&(R(ee.author)||fe(ee.id,ee.author,ee.message||"",!!ee.audioData,ee.audioDurationSec,!1))}),H.on("club:dm:new",ee=>{ee!=null&&ee.id&&(R(ee.from)||R(ee.to)&&fe(ee.id,ee.from,ee.message||"",!!ee.audioData,ee.audioDurationSec,!0))}),()=>{G.current&&window.clearTimeout(G.current),H.disconnect()}},[Ae,oe,L==null?void 0:L.token]),Ae?o.jsxs(o.Fragment,{children:[o.jsx(Gx,{invitedBy:U,allowRegistration:J.allowRegistration,allowGuest:J.allowGuest,onAuthenticated:Te,onContinueGuest:V,onOpenAiSettings:()=>p(!0)}),o.jsx(ff,{open:y,onClose:()=>p(!1)})]}):J.maintenanceMode&&!Ue?o.jsx("div",{className:"min-h-screen bg-zemin text-slate-100 flex items-center justify-center p-6",children:o.jsxs("div",{className:"max-w-md w-full rounded-xl border border-slate-800 bg-yuzey p-7 text-center space-y-4",children:[o.jsx("div",{className:"w-11 h-11 rounded-xl bg-slate-800 border border-slate-700 text-amber-300 flex items-center justify-center mx-auto text-xl",children:"🛠️"}),o.jsxs("h1",{className:"text-xl font-semibold text-white",children:[J.siteName||"KODARENA"," Bakım Modunda"]}),o.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:J.maintenanceMessage||"Platform şu anda güncelleniyor. Kısa süre sonra tekrar deneyin!"}),o.jsx("button",{type:"button",onClick:()=>le(!0),className:"inline-flex items-center justify-center px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium cursor-pointer transition-colors",children:"Yönetici Girişi"})]})}):o.jsxs("div",{className:"min-h-screen flex flex-col overflow-x-clip",children:[o.jsx(dx,{route:l,onNavigate:oe,profile:I,onUpdateProfile:F,onOpenAiSettings:()=>p(!0),onOpenInvite:()=>A(!0),authUsername:(L==null?void 0:L.username)??null,authRole:L==null?void 0:L.role,clubConfig:J,unreadChatCount:T,unreadDmCount:ve,uiTheme:Ye.uiMode,onToggleTheme:()=>{const H=Ye.uiMode==="dark"?"light":"dark",R={...Ye,uiMode:H};Be(R),Gv(R)},onOpenLogin:()=>le(!0),onLogout:ne}),M&&(M.isDm&&l!=="dm"||!M.isDm&&l!=="community")&&o.jsx("div",{className:"fixed top-20 left-3 right-3 sm:left-auto sm:right-5 sm:w-[390px] z-50 animate-pop",children:o.jsxs("div",{role:"button",tabIndex:0,onClick:()=>{Q.click(),M.isDm?(b(M.sender),oe("dm")):oe("community")},onKeyDown:H=>{(H.key==="Enter"||H.key===" ")&&(H.preventDefault(),M.isDm?(b(M.sender),oe("dm")):oe("community"))},className:"w-full text-left flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl border border-slate-700 bg-yuzey hover:border-slate-600 transition-colors cursor-pointer",children:[o.jsxs("div",{className:"flex items-center gap-2.5 min-w-0 flex-1",children:[o.jsx("div",{className:"w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 text-indigo-300 flex items-center justify-center shrink-0",children:M.isDm?o.jsx(Jd,{className:"w-4 h-4"}):o.jsx(Ds,{className:"w-4 h-4"})}),o.jsxs("div",{className:"min-w-0 flex-1 text-xs",children:[o.jsxs("div",{className:"text-slate-100 truncate",children:[o.jsxs("span",{className:"font-semibold text-white",children:["@",M.sender,":"]})," ",o.jsx("span",{className:"text-slate-300",children:M.preview})]}),o.jsx("div",{className:"text-[11px] font-medium text-indigo-400",children:M.isDm?"Özel Mesajı Aç →":"Duyuruyu Aç →"})]})]}),o.jsx("button",{type:"button",onClick:H=>{H.stopPropagation(),q(null)},className:"p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 shrink-0 cursor-pointer","aria-label":"Bildirimi kapat",children:o.jsx(On,{className:"w-4 h-4"})})]})}),o.jsx("main",{className:"flex-1 pb-20",children:o.jsxs(x.Suspense,{fallback:o.jsxs("div",{className:"min-h-[60vh] flex flex-col items-center justify-center gap-2 text-sm text-slate-400",children:[o.jsx("div",{className:"w-7 h-7 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin"}),o.jsx("span",{children:"Modül yükleniyor..."})]}),children:[l==="home"&&o.jsx(jx,{profile:I,onNavigate:oe,onUpdateProfile:F,onOpenAiSettings:()=>p(!0),onOpenInvite:()=>A(!0),onOpenLogin:()=>le(!0),authUsername:(L==null?void 0:L.username)??null,authRole:L==null?void 0:L.role}),l==="academy"&&o.jsx(Vx,{profile:I,onUpdateProfile:F,onNavigate:oe,onBack:se}),l==="practice"&&o.jsx(qx,{profile:I,onUpdateProfile:F,onBack:se}),l==="games"&&o.jsx(Px,{profile:I,onNavigate:oe,onUpdateProfile:F,onBack:se}),l==="winforms"&&o.jsx(ez,{profile:I,onUpdateProfile:F,onBack:se}),l==="arduino"&&o.jsx(az,{profile:I,onUpdateProfile:F,onBack:se}),l==="github"&&o.jsx(nz,{profile:I,onUpdateProfile:F,onBack:se,onOpenAiSettings:()=>p(!0)}),l==="advisor"&&o.jsx(iz,{profile:I,onNavigate:oe,onBack:se,onOpenAiSettings:()=>p(!0)}),l==="leaderboard"&&o.jsx(tz,{profile:I,loggedInUsername:(L==null?void 0:L.username)??null,onBack:se,onOpenInvite:()=>A(!0),onDuelUser:H=>{K(H),oe("multiplayer")},onMessageUser:H=>{b(H),oe("dm")}}),l==="admin"&&o.jsx(rz,{currentUsername:(L==null?void 0:L.username)||"",currentRole:(L==null?void 0:L.role)||"member",onBack:se}),l==="settings"&&o.jsx(lz,{profile:I,onUpdateProfile:F,onNavigate:oe,onBack:se,onOpenAiSettings:()=>p(!0),onOpenInvite:()=>A(!0),authUsername:(L==null?void 0:L.username)??null,authRole:L==null?void 0:L.role,onOpenLogin:()=>le(!0),onLogout:ne}),l==="community"&&o.jsx(sz,{profile:I,authUsername:(L==null?void 0:L.username)??null,authRole:L==null?void 0:L.role,initialDmTarget:N,onBack:se,onOpenDm:H=>{H&&b(H),oe("dm")}}),l==="dm"&&o.jsx(oz,{profile:I,authUsername:(L==null?void 0:L.username)??null,initialDmTarget:N,onBack:se}),l.startsWith("game-")&&o.jsxs("div",{className:"koyu-alan bg-zemin",children:[l==="game-bomb"&&o.jsx(Ix,{profile:I,onUpdateProfile:F,onBack:se}),l==="game-robo"&&o.jsx(Fx,{profile:I,onUpdateProfile:F,onBack:se}),l==="game-circuits"&&o.jsx(Xx,{profile:I,onUpdateProfile:F,onBack:se}),l==="game-bugs"&&o.jsx(Qx,{profile:I,onUpdateProfile:F,onBack:se}),l==="game-factory"&&o.jsx(Wx,{profile:I,onUpdateProfile:F,onBack:se}),l==="game-tower"&&o.jsx(Jx,{profile:I,onUpdateProfile:F,onBack:se})]}),l==="multiplayer"&&o.jsxs("div",{className:"space-y-2",children:[o.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 pt-5",children:o.jsx(Ux,{title:"Çok Oyunculu Arena",subtitle:"Arkadaşını davet et, canlı odada yarış ya da tek başına botlara meydan oku. 5 mod var.",onBack:se,aiQuestion:"Çok Oyunculu Arenadaki modlar nasıl oynanır ve başlangıç seviyesinde hangi modu seçmeliyim?",aiTopic:"Çok Oyunculu Arena",rightSlot:o.jsx("button",{type:"button",onClick:()=>{Q.click(),A(!0)},className:"inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors cursor-pointer",children:"Arkadaş Davet Et"})})}),o.jsx(Zx,{profile:I,onUpdateProfile:F,initialRoomCode:u,duelTarget:B,onClearDuelTarget:()=>K(null)})]}),l==="sandbox"&&o.jsx($x,{profile:I,onUpdateProfile:F,onNavigate:oe,onBack:se})]})}),o.jsx(ff,{open:y,onClose:()=>p(!1)}),o.jsx(Yx,{open:h,username:(L==null?void 0:L.username)||I.name,onClose:()=>A(!1)}),Ye.showMascot&&o.jsx(Hx,{route:l,profile:I,onUpdateProfile:F,onOpenAiSettings:()=>p(!0)})]})}hb.createRoot(document.getElementById("root")).render(o.jsx(gf.StrictMode,{children:o.jsx(uz,{})}));export{mc as $,Mf as A,Df as B,Ks as C,D1 as D,mf as E,G1 as F,Ux as G,kv as H,Vf as I,Wd as J,M1 as K,Zn as L,ov as M,kh as N,Vz as O,yv as P,Sx as Q,gf as R,cc as S,Jf as T,mh as U,Rf as V,zv as W,On as X,Yz as Y,Gz as Z,Uz as _,Wr as a,Qf as a0,Ls as a1,$1 as a2,Hz as a3,Dv as a4,bv as a5,cz as a6,Oz as a7,cv as a8,iv as a9,xz as aA,Cz as aB,wz as aC,tf as aD,Qt as aE,ch as aF,eh as aG,Xf as aH,Zi as aI,Fv as aJ,ef as aK,af as aL,dc as aM,Rs as aN,If as aO,Nd as aP,Gv as aQ,Az as aR,Lz as aS,Mz as aT,Kz as aU,Dz as aV,tx as aW,Rz as aX,C1 as aY,$i as aa,wi as ab,Pf as ac,fc as ad,Uf as ae,dh as af,Jd as ag,rf as ah,Tz as ai,mz as aj,Ds as ak,Bz as al,Ez as am,vz as an,zz as ao,Sz as ap,_z as aq,jz as ar,gz as as,yz as at,Nz as au,hz as av,pz as aw,kz as ax,fz as ay,bz as az,Zk as b,ce as c,g1 as d,Ff as e,Hf as f,cx as g,Kf as h,Qd as i,o as j,pf as k,Bv as l,Ms as m,kc as n,Wf as o,Gf as p,uc as q,x as r,Q as s,Zd as t,X1 as u,Hs as v,W1 as w,jd as x,Zf as y,Bd as z};
