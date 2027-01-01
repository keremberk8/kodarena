const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AcademyView-DFFjzMvs.js","assets/CodeEditor-DBnfUnTX.js","assets/rotate-ccw-B5uQ7f0N.js","assets/plus-B3KXxZxn.js","assets/lock-Dg56aS7A.js","assets/codeRunner-CabDUwxp.js","assets/zap-vkGf3haE.js","assets/circle-help-BKwdHEeH.js","assets/code-xml-CW02G0B6.js","assets/chevron-right-CIZ13mYF.js","assets/PracticeView-UX5HGdz6.js","assets/chevron-up-BV_SXQvC.js","assets/GamesHub-D_DjKMxh.js","assets/star-C8OGS9pz.js","assets/castle-Bfa2aelS.js","assets/bomb-Cni2Y6CP.js","assets/bug-CZrNnc35.js","assets/factory-Dg1G7eo0.js","assets/BombDefusalGame-CIHdH_jx.js","assets/GameHowToPlayBar-Cs-WdRSi.js","assets/heart-CrLzpfcT.js","assets/pause-DjFOpz2C.js","assets/layers-Fp4kDpqn.js","assets/RoboMazeGame-CtonaxKy.js","assets/LevelTierFilterBar-DqqcwuG1.js","assets/fast-forward-DsvC1lxh.js","assets/square-CGJJzyF5.js","assets/LogicCircuitsGame-BEoLT9tQ.js","assets/BugHunterGame-D_I7cTfC.js","assets/DataFactoryGame-B9d3eF6M.js","assets/TowerDefenseGame-B0XYS0P8.js","assets/MultiplayerArena-C4XcRhWR.js","assets/users-hdajlPAn.js","assets/mic-Btp0mHPF.js","assets/SandboxView-B5l_0nml.js","assets/save-DWZLb8HO.js","assets/WinFormsStudio-BeCJ3Gns.js","assets/sliders-vertical-DNQk_7aW.js","assets/ArduinoStudio-B-ozoToZ.js","assets/GitHubStudioView-CmRf7266.js","assets/user-BwM3oHVU.js","assets/search-D2he2pzK.js","assets/AdminPanelView-D7U6DkA5.js","assets/upload-CQuGb0ac.js","assets/SettingsView-VgwmXZ_p.js","assets/CommunityView-BEgvP7n3.js","assets/DirectMessagesView-BC99hh3F.js"])))=>i.map(i=>d[i]);
var ub=Object.defineProperty;var db=(u,l,s)=>l in u?ub(u,l,{enumerable:!0,configurable:!0,writable:!0,value:s}):u[l]=s;var bd=(u,l,s)=>db(u,typeof l!="symbol"?l+"":l,s);(function(){const l=document.createElement("link").relList;if(l&&l.supports&&l.supports("modulepreload"))return;for(const y of document.querySelectorAll('link[rel="modulepreload"]'))d(y);new MutationObserver(y=>{for(const p of y)if(p.type==="childList")for(const f of p.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&d(f)}).observe(document,{childList:!0,subtree:!0});function s(y){const p={};return y.integrity&&(p.integrity=y.integrity),y.referrerPolicy&&(p.referrerPolicy=y.referrerPolicy),y.crossOrigin==="use-credentials"?p.credentials="include":y.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function d(y){if(y.ep)return;y.ep=!0;const p=s(y);fetch(y.href,p)}})();function vf(u){return u&&u.__esModule&&Object.prototype.hasOwnProperty.call(u,"default")?u.default:u}var vd={exports:{}},Ir={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hk;function cb(){if(Hk)return Ir;Hk=1;var u=Symbol.for("react.transitional.element"),l=Symbol.for("react.fragment");function s(d,y,p){var f=null;if(p!==void 0&&(f=""+p),y.key!==void 0&&(f=""+y.key),"key"in y){p={};for(var A in y)A!=="key"&&(p[A]=y[A])}else p=y;return y=p.ref,{$$typeof:u,type:d,key:f,ref:y!==void 0?y:null,props:p}}return Ir.Fragment=l,Ir.jsx=s,Ir.jsxs=s,Ir}var Uk;function mb(){return Uk||(Uk=1,vd.exports=cb()),vd.exports}var o=mb(),xd={exports:{}},Se={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gk;function yb(){if(Gk)return Se;Gk=1;var u=Symbol.for("react.transitional.element"),l=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),y=Symbol.for("react.profiler"),p=Symbol.for("react.consumer"),f=Symbol.for("react.context"),A=Symbol.for("react.forward_ref"),B=Symbol.for("react.suspense"),M=Symbol.for("react.memo"),N=Symbol.for("react.lazy"),h=Symbol.for("react.activity"),j=Symbol.for("react.view_transition"),G=Symbol.iterator;function fe(b){return b===null||typeof b!="object"?null:(b=G&&b[G]||b["@@iterator"],typeof b=="function"?b:null)}var ue={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,q={};function U(b,D,$){this.props=b,this.context=D,this.refs=q,this.updater=$||ue}U.prototype.isReactComponent={},U.prototype.setState=function(b,D){if(typeof b!="object"&&typeof b!="function"&&b!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,b,D,"setState")},U.prototype.forceUpdate=function(b){this.updater.enqueueForceUpdate(this,b,"forceUpdate")};function L(){}L.prototype=U.prototype;function he(b,D,$){this.props=b,this.context=D,this.refs=q,this.updater=$||ue}var Z=he.prototype=new L;Z.constructor=he,E(Z,U.prototype),Z.isPureReactComponent=!0;var pe=Array.isArray;function I(){}var se={H:null,A:null,T:null,S:null},F=Object.prototype.hasOwnProperty;function Oe(b,D,$){var C=$.ref;return{$$typeof:u,type:b,key:D,ref:C!==void 0?C:null,props:$}}function Ye(b,D){return Oe(b.type,D,b.props)}function Be(b){return typeof b=="object"&&b!==null&&b.$$typeof===u}function J(b){var D={"=":"=0",":":"=2"};return"$"+b.replace(/[=:]/g,function($){return D[$]})}var le=/\/+/g;function je(b,D){return typeof b=="object"&&b!==null&&b.key!=null?J(""+b.key):D.toString(36)}function P(b){switch(b.status){case"fulfilled":return b.value;case"rejected":throw b.reason;default:switch(typeof b.status=="string"?b.then(I,I):(b.status="pending",b.then(function(D){b.status==="pending"&&(b.status="fulfilled",b.value=D)},function(D){b.status==="pending"&&(b.status="rejected",b.reason=D)})),b.status){case"fulfilled":return b.value;case"rejected":throw b.reason}}throw b}function te(b,D,$,C,Y){var ie=typeof b;(ie==="undefined"||ie==="boolean")&&(b=null);var _e=!1;if(b===null)_e=!0;else switch(ie){case"bigint":case"string":case"number":_e=!0;break;case"object":switch(b.$$typeof){case u:case l:_e=!0;break;case N:return _e=b._init,te(_e(b._payload),D,$,C,Y)}}if(_e)return Y=Y(b),_e=C===""?"."+je(b,0):C,pe(Y)?($="",_e!=null&&($=_e.replace(le,"$&/")+"/"),te(Y,D,$,"",function(H){return H})):Y!=null&&(Be(Y)&&(Y=Ye(Y,$+(Y.key==null||b&&b.key===Y.key?"":(""+Y.key).replace(le,"$&/")+"/")+_e)),D.push(Y)),1;_e=0;var ee=C===""?".":C+":";if(pe(b))for(var ce=0;ce<b.length;ce++)C=b[ce],ie=ee+je(C,ce),_e+=te(C,D,$,ie,Y);else if(ce=fe(b),typeof ce=="function")for(b=ce.call(b),ce=0;!(C=b.next()).done;)C=C.value,ie=ee+je(C,ce++),_e+=te(C,D,$,ie,Y);else if(ie==="object"){if(typeof b.then=="function")return te(P(b),D,$,C,Y);throw D=String(b),Error("Objects are not valid as a React child (found: "+(D==="[object Object]"?"object with keys {"+Object.keys(b).join(", ")+"}":D)+"). If you meant to render a collection of children, use an array instead.")}return _e}function X(b,D,$){if(b==null)return b;var C=[],Y=0;return te(b,C,"","",function(ie){return D.call($,ie,Y++)}),C}function ze(b){if(b._status===-1){var D=b._result,$=D();$.then(function(C){(b._status===0||b._status===-1)&&(b._status=1,b._result=C,$.status===void 0&&($.status="fulfilled",$.value=C))},function(C){(b._status===0||b._status===-1)&&(b._status=2,b._result=C,$.status===void 0&&($.status="rejected",$.reason=C))}),b._status===-1&&(b._status=0,b._result=$)}if(b._status===1)return b._result.default;throw b._result}var de=typeof reportError=="function"?reportError:function(b){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var D=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof b=="object"&&b!==null&&typeof b.message=="string"?String(b.message):String(b),error:b});if(!window.dispatchEvent(D))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",b);return}console.error(b)};function oe(b){var D=se.T,$={};$.types=D!==null?D.types:null,se.T=$;try{var C=b(),Y=se.S;Y!==null&&Y($,C),typeof C=="object"&&C!==null&&typeof C.then=="function"&&C.then(I,de)}catch(ie){de(ie)}finally{D!==null&&$.types!==null&&(D.types=$.types),se.T=D}}function Ae(b){var D=se.T;if(D!==null){var $=D.types;$===null?D.types=[b]:$.indexOf(b)===-1&&$.push(b)}else oe(Ae.bind(null,b))}var He={map:X,forEach:function(b,D,$){X(b,function(){D.apply(this,arguments)},$)},count:function(b){var D=0;return X(b,function(){D++}),D},toArray:function(b){return X(b,function(D){return D})||[]},only:function(b){if(!Be(b))throw Error("React.Children.only expected to receive a single React element child.");return b}};return Se.Activity=h,Se.Children=He,Se.Component=U,Se.Fragment=s,Se.Profiler=y,Se.PureComponent=he,Se.StrictMode=d,Se.Suspense=B,Se.ViewTransition=j,Se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=se,Se.__COMPILER_RUNTIME={__proto__:null,c:function(b){return se.H.useMemoCache(b)}},Se.addTransitionType=Ae,Se.cache=function(b){return function(){return b.apply(null,arguments)}},Se.cacheSignal=function(){return null},Se.cloneElement=function(b,D,$){if(b==null)throw Error("The argument must be a React element, but you passed "+b+".");var C=E({},b.props),Y=b.key;if(D!=null)for(ie in D.key!==void 0&&(Y=""+D.key),D)!F.call(D,ie)||ie==="key"||ie==="__self"||ie==="__source"||ie==="ref"&&D.ref===void 0||(C[ie]=D[ie]);var ie=arguments.length-2;if(ie===1)C.children=$;else if(1<ie){for(var _e=Array(ie),ee=0;ee<ie;ee++)_e[ee]=arguments[ee+2];C.children=_e}return Oe(b.type,Y,C)},Se.createContext=function(b){return b={$$typeof:f,_currentValue:b,_currentValue2:b,_threadCount:0,Provider:null,Consumer:null},b.Provider=b,b.Consumer={$$typeof:p,_context:b},b},Se.createElement=function(b,D,$){var C,Y={},ie=null;if(D!=null)for(C in D.key!==void 0&&(ie=""+D.key),D)F.call(D,C)&&C!=="key"&&C!=="__self"&&C!=="__source"&&(Y[C]=D[C]);var _e=arguments.length-2;if(_e===1)Y.children=$;else if(1<_e){for(var ee=Array(_e),ce=0;ce<_e;ce++)ee[ce]=arguments[ce+2];Y.children=ee}if(b&&b.defaultProps)for(C in _e=b.defaultProps,_e)Y[C]===void 0&&(Y[C]=_e[C]);return Oe(b,ie,Y)},Se.createRef=function(){return{current:null}},Se.forwardRef=function(b){return{$$typeof:A,render:b}},Se.isValidElement=Be,Se.lazy=function(b){return{$$typeof:N,_payload:{_status:-1,_result:b},_init:ze}},Se.memo=function(b,D){return{$$typeof:M,type:b,compare:D===void 0?null:D}},Se.startTransition=oe,Se.unstable_useCacheRefresh=function(){return se.H.useCacheRefresh()},Se.use=function(b){return se.H.use(b)},Se.useActionState=function(b,D,$){return se.H.useActionState(b,D,$)},Se.useCallback=function(b,D){return se.H.useCallback(b,D)},Se.useContext=function(b){return se.H.useContext(b)},Se.useDebugValue=function(){},Se.useDeferredValue=function(b,D){return se.H.useDeferredValue(b,D)},Se.useEffect=function(b,D){return se.H.useEffect(b,D)},Se.useEffectEvent=function(b){return se.H.useEffectEvent(b)},Se.useId=function(){return se.H.useId()},Se.useImperativeHandle=function(b,D,$){return se.H.useImperativeHandle(b,D,$)},Se.useInsertionEffect=function(b,D){return se.H.useInsertionEffect(b,D)},Se.useLayoutEffect=function(b,D){return se.H.useLayoutEffect(b,D)},Se.useMemo=function(b,D){return se.H.useMemo(b,D)},Se.useOptimistic=function(b,D){return se.H.useOptimistic(b,D)},Se.useReducer=function(b,D,$){return se.H.useReducer(b,D,$)},Se.useRef=function(b){return se.H.useRef(b)},Se.useState=function(b){return se.H.useState(b)},Se.useSyncExternalStore=function(b,D,$){return se.H.useSyncExternalStore(b,D,$)},Se.useTransition=function(){return se.H.useTransition()},Se.version="19.3.1",Se}var Yk;function rc(){return Yk||(Yk=1,xd.exports=yb()),xd.exports}var v=rc();const xf=vf(v);var zd={exports:{}},Fr={},Sd={exports:{}},Ad={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vk;function pb(){return Vk||(Vk=1,(function(u){function l(P,te){var X=P.length;P.push(te);e:for(;0<X;){var ze=X-1>>>1,de=P[ze];if(0<y(de,te))P[ze]=te,P[X]=de,X=ze;else break e}}function s(P){return P.length===0?null:P[0]}function d(P){if(P.length===0)return null;var te=P[0],X=P.pop();if(X!==te){P[0]=X;e:for(var ze=0,de=P.length,oe=de>>>1;ze<oe;){var Ae=2*(ze+1)-1,He=P[Ae],b=Ae+1,D=P[b];if(0>y(He,X))b<de&&0>y(D,He)?(P[ze]=D,P[b]=X,ze=b):(P[ze]=He,P[Ae]=X,ze=Ae);else if(b<de&&0>y(D,X))P[ze]=D,P[b]=X,ze=b;else break e}}return te}function y(P,te){var X=P.sortIndex-te.sortIndex;return X!==0?X:P.id-te.id}if(u.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var p=performance;u.unstable_now=function(){return p.now()}}else{var f=Date,A=f.now();u.unstable_now=function(){return f.now()-A}}var B=[],M=[],N=1,h=null,j=3,G=!1,fe=!1,ue=!1,E=!1,q=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function he(P){for(var te=s(M);te!==null;){if(te.callback===null)d(M);else if(te.startTime<=P)d(M),te.sortIndex=te.expirationTime,l(B,te);else break;te=s(M)}}function Z(P){if(ue=!1,he(P),!fe)if(s(B)!==null)fe=!0,pe||(pe=!0,Be());else{var te=s(M);te!==null&&je(Z,te.startTime-P)}}var pe=!1,I=-1,se=5,F=-1;function Oe(){return E?!0:!(u.unstable_now()-F<se)}function Ye(){if(E=!1,pe){var P=u.unstable_now();F=P;var te=!0;try{e:{fe=!1,ue&&(ue=!1,U(I),I=-1),G=!0;var X=j;try{a:{for(he(P),h=s(B);h!==null&&!(h.expirationTime>P&&Oe());){var ze=h.callback;if(typeof ze=="function"){h.callback=null,j=h.priorityLevel;var de=ze(h.expirationTime<=P);if(P=u.unstable_now(),typeof de=="function"){h.callback=de,he(P),te=!0;break a}h===s(B)&&d(B),he(P)}else d(B);h=s(B)}if(h!==null)te=!0;else{var oe=s(M);oe!==null&&je(Z,oe.startTime-P),te=!1}}break e}finally{h=null,j=X,G=!1}te=void 0}}finally{te?Be():pe=!1}}}var Be;if(typeof L=="function")Be=function(){L(Ye)};else if(typeof MessageChannel<"u"){var J=new MessageChannel,le=J.port2;J.port1.onmessage=Ye,Be=function(){le.postMessage(null)}}else Be=function(){q(Ye,0)};function je(P,te){I=q(function(){P(u.unstable_now())},te)}u.unstable_IdlePriority=5,u.unstable_ImmediatePriority=1,u.unstable_LowPriority=4,u.unstable_NormalPriority=3,u.unstable_Profiling=null,u.unstable_UserBlockingPriority=2,u.unstable_cancelCallback=function(P){P.callback=null},u.unstable_forceFrameRate=function(P){0>P||125<P?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):se=0<P?Math.floor(1e3/P):5},u.unstable_getCurrentPriorityLevel=function(){return j},u.unstable_next=function(P){switch(j){case 1:case 2:case 3:var te=3;break;default:te=j}var X=j;j=te;try{return P()}finally{j=X}},u.unstable_requestPaint=function(){E=!0},u.unstable_runWithPriority=function(P,te){switch(P){case 1:case 2:case 3:case 4:case 5:break;default:P=3}var X=j;j=P;try{return te()}finally{j=X}},u.unstable_scheduleCallback=function(P,te,X){var ze=u.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?ze+X:ze):X=ze,P){case 1:var de=-1;break;case 2:de=250;break;case 5:de=1073741823;break;case 4:de=1e4;break;default:de=5e3}return de=X+de,P={id:N++,callback:te,priorityLevel:P,startTime:X,expirationTime:de,sortIndex:-1},X>ze?(P.sortIndex=X,l(M,P),s(B)===null&&P===s(M)&&(ue?(U(I),I=-1):ue=!0,je(Z,X-ze))):(P.sortIndex=de,l(B,P),fe||G||(fe=!0,pe||(pe=!0,Be()))),P},u.unstable_shouldYield=Oe,u.unstable_wrapCallback=function(P){var te=j;return function(){var X=j;j=te;try{return P.apply(this,arguments)}finally{j=X}}}})(Ad)),Ad}var qk;function kb(){return qk||(qk=1,Sd.exports=pb()),Sd.exports}var _d={exports:{}},Ca={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pk;function fb(){if(Pk)return Ca;Pk=1;var u=rc();function l(N){var h="https://react.dev/errors/"+N;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var j=2;j<arguments.length;j++)h+="&args[]="+encodeURIComponent(arguments[j])}return"Minified React error #"+N+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(){}var d={d:{f:s,r:function(){throw Error(l(522))},D:s,C:s,L:s,m:s,X:s,S:s,M:s},p:0,findDOMNode:null},y=Symbol.for("react.portal"),p=Symbol.for("react.recoverable"),f=Symbol.for("react.optimistic_key");function A(N,h,j){var G=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:y,key:G==null?null:G===f?f:""+G,children:N,containerInfo:h,implementation:j}}var B=u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function M(N,h){if(N==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return Ca.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=d,Ca.browser=function(N){return{$$typeof:p,_reason:N}},Ca.createPortal=function(N,h){var j=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(l(299));return A(N,h,null,j)},Ca.flushSync=function(N){var h=B.T,j=d.p;try{if(B.T=null,d.p=2,N)return N()}finally{B.T=h,d.p=j,d.d.f()}},Ca.preconnect=function(N,h){typeof N=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,d.d.C(N,h))},Ca.prefetchDNS=function(N){typeof N=="string"&&d.d.D(N)},Ca.preinit=function(N,h){if(typeof N=="string"&&h&&typeof h.as=="string"){var j=h.as,G=M(j,h.crossOrigin),fe=typeof h.integrity=="string"?h.integrity:void 0,ue=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;j==="style"?d.d.S(N,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:G,integrity:fe,fetchPriority:ue}):j==="script"&&d.d.X(N,{crossOrigin:G,integrity:fe,fetchPriority:ue,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},Ca.preinitModule=function(N,h){if(typeof N=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var j=M(h.as,h.crossOrigin);d.d.M(N,{crossOrigin:j,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0})}}else h==null&&d.d.M(N)},Ca.preload=function(N,h){if(typeof N=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var j=h.as,G=M(j,h.crossOrigin);d.d.L(N,j,{crossOrigin:G,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},Ca.preloadModule=function(N,h){if(typeof N=="string")if(h){var j=M(h.as,h.crossOrigin);d.d.m(N,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:j,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0})}else d.d.m(N)},Ca.requestFormReset=function(N){d.d.r(N)},Ca.unstable_batchedUpdates=function(N,h){return N(h)},Ca.useFormState=function(N,h,j){return B.H.useFormState(N,h,j)},Ca.useFormStatus=function(){return B.H.useHostTransitionStatus()},Ca.version="19.3.1",Ca}var Ik;function zf(){if(Ik)return _d.exports;Ik=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(l){console.error(l)}}return u(),_d.exports=fb(),_d.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fk;function hb(){if(Fk)return Fr;Fk=1;var u=kb(),l=rc(),s=zf();function d(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)a+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function y(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function p(e){for(var a=e,n=a;n&&!n.alternate;)a=n,(a.flags&4098)!==0&&(e=a.return),n=a.return;for(;a.return;)a=a.return;return a.tag===3?e:null}function f(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function A(e){if(e.tag===31){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function B(e){if(p(e)!==e)throw Error(d(188))}function M(e){var a=e.alternate;if(!a){if(a=p(e),a===null)throw Error(d(188));return a!==e?null:e}for(var n=e,t=a;;){var i=n.return;if(i===null)break;var r=i.alternate;if(r===null){if(t=i.return,t!==null){n=t;continue}break}if(i.child===r.child){for(r=i.child;r;){if(r===n)return B(i),e;if(r===t)return B(i),a;r=r.sibling}throw Error(d(188))}if(n.return!==t.return)n=i,t=r;else{for(var c=!1,m=i.child;m;){if(m===n){c=!0,n=i,t=r;break}if(m===t){c=!0,t=i,n=r;break}m=m.sibling}if(!c){for(m=r.child;m;){if(m===n){c=!0,n=r,t=i;break}if(m===t){c=!0,t=r,n=i;break}m=m.sibling}if(!c)throw Error(d(189))}}if(n.alternate!==t)throw Error(d(190))}if(n.tag!==3)throw Error(d(188));return n.stateNode.current===n?e:a}function N(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=N(e),a!==null)return a;e=e.sibling}return null}function h(e,a,n,t,i,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,t,i,r)||(e.tag!==22||e.memoizedState===null)&&(a||e.tag!==5&&e.tag!==27)&&h(e.child,a,n,t,i,r))return!0;e=e.sibling}return!1}function j(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function G(e){var a=!1;for(e=e.return;e!==null&&(e.tag===4&&(a=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return a}function fe(e){var a=[null,null],n=j(e);return n===null||ue(a,e,n.child,{foundSelf:!1}),a}function ue(e,a,n,t){for(;n!==null;){if(n===a)t.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(t.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&ue(e,a,n.child,t))return!0;n=n.sibling}return!1}function E(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(d(559))}}var q=null,U=null;function L(e,a,n){return e===n?!0:e===a?(q=e,!0):!1}function he(e,a,n){return e===n?(U=e,!1):e===a?(U!==null&&(q=e),!0):!1}function Z(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function pe(e,a,n){for(var t=0,i=e;i;i=n(i))t++;i=0;for(var r=a;r;r=n(r))i++;for(;0<t-i;)e=n(e),t--;for(;0<i-t;)a=n(a),i--;for(;t--;){if(e===a||a!==null&&e===a.alternate)return e;e=n(e),a=n(a)}return null}var I=Object.assign,se=Symbol.for("react.element"),F=Symbol.for("react.transitional.element"),Oe=Symbol.for("react.portal"),Ye=Symbol.for("react.fragment"),Be=Symbol.for("react.strict_mode"),J=Symbol.for("react.profiler"),le=Symbol.for("react.consumer"),je=Symbol.for("react.context"),P=Symbol.for("react.forward_ref"),te=Symbol.for("react.suspense"),X=Symbol.for("react.suspense_list"),ze=Symbol.for("react.memo"),de=Symbol.for("react.lazy"),oe=Symbol.for("react.activity"),Ae=Symbol.for("react.legacy_hidden"),He=Symbol.for("react.memo_cache_sentinel"),b=Symbol.for("react.view_transition"),D=Symbol.for("react.recoverable"),$=Symbol.iterator;function C(e){return e===null||typeof e!="object"?null:(e=$&&e[$]||e["@@iterator"],typeof e=="function"?e:null)}var Y=Symbol.for("react.client.reference");function ie(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Y?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ye:return"Fragment";case J:return"Profiler";case Be:return"StrictMode";case te:return"Suspense";case X:return"SuspenseList";case oe:return"Activity";case b:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Oe:return"Portal";case je:return e.displayName||"Context";case le:return(e._context.displayName||"Context")+".Consumer";case P:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ze:return a=e.displayName||null,a!==null?a:ie(e.type)||"Memo";case de:a=e._payload,e=e._init;try{return ie(e(a))}catch{}}return null}var _e=Array.isArray,ee=l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ce=s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,H={pending:!1,data:null,method:null,action:null},R=[],be=-1;function ae(e){return{current:e}}function ge(e){0>be||(e.current=R[be],R[be]=null,be--)}function Te(e,a){be++,R[be]=e.current,e.current=a}var ta=ae(null),Ja=ae(null),ia=ae(null),$a=ae(null);function cn(e,a){switch(Te(ia,a),Te(Ja,e),Te(ta,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)&&(e=e.namespaceURI)?Xp(e):0;break;default:if(e=a.tagName,a=a.namespaceURI)a=Xp(a),e=Qp(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}ge(ta),Te(ta,e)}function mn(){ge(ta),ge(Ja),ge(ia)}function Za(e){var a=e.memoizedState;a!==null&&(qi._currentValue=a.memoizedState,Te($a,e)),a=ta.current;var n=Qp(a,e.type);a!==n&&(Te(Ja,e),Te(ta,n))}function ei(e){Ja.current===e&&(ge(ta),ge(Ja)),$a.current===e&&(ge($a),qi._currentValue=H)}var ai,el;function vn(e){if(ai===void 0)try{throw Error()}catch(n){var a=n.stack.trim().match(/\n( *(at )?)/);ai=a&&a[1]||"",el=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ai+e+el}var xe=!1;function Q(e,a){if(!e||xe)return"";xe=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var t={DetermineComponentFrameRoot:function(){try{if(a){var K=function(){throw Error()};if(Object.defineProperty(K.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(K,[])}catch(W){var x=W}Reflect.construct(e,[],K)}else{try{K.call()}catch(W){x=W}K=!1;try{var w=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),K=!0,new e}finally{K&&(w!==void 0?Object.defineProperty(e.prototype,"props",w):delete e.prototype.props)}}}else{try{throw Error()}catch(W){x=W}(K=e())&&typeof K.catch=="function"&&K.catch(function(){})}}catch(W){if(W&&x&&typeof W.stack=="string")return[W.stack,x.stack]}return[null,null]}};t.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(t.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(t.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=t.DetermineComponentFrameRoot(),c=r[0],m=r[1];if(c&&m){var k=c.split(`
`),S=m.split(`
`);for(i=t=0;t<k.length&&!k[t].includes("DetermineComponentFrameRoot");)t++;for(;i<S.length&&!S[i].includes("DetermineComponentFrameRoot");)i++;if(t===k.length||i===S.length)for(t=k.length-1,i=S.length-1;1<=t&&0<=i&&k[t]!==S[i];)i--;for(;1<=t&&0<=i;t--,i--)if(k[t]!==S[i]){if(t!==1||i!==1)do if(t--,i--,0>i||k[t]!==S[i]){var T=`
`+k[t].replace(" at new "," at ");return e.displayName&&T.includes("<anonymous>")&&(T=T.replace("<anonymous>",e.displayName)),T}while(1<=t&&0<=i);break}}}finally{xe=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?vn(n):""}function me(e,a){switch(e.tag){case 26:case 27:case 5:return vn(e.type);case 16:return vn("Lazy");case 13:return e.child!==a&&a!==null?vn("Suspense Fallback"):vn("Suspense");case 19:return vn("SuspenseList");case 0:case 15:return Q(e.type,!1);case 11:return Q(e.type.render,!1);case 1:return Q(e.type,!0);case 31:return vn("Activity");case 30:return vn("ViewTransition");default:return""}}function Ze(e){try{var a="",n=null;do a+=me(e,n),n=e,e=e.return;while(e);return a}catch(t){return`
Error generating stack: `+t.message+`
`+t.stack}}var Ta=Object.prototype.hasOwnProperty,Na=u.unstable_scheduleCallback,ni=u.unstable_cancelCallback,qs=u.unstable_shouldYield,Kn=u.unstable_requestPaint,pa=u.unstable_now,ti=u.unstable_getCurrentPriorityLevel,$i=u.unstable_ImmediatePriority,Zi=u.unstable_UserBlockingPriority,Mn=u.unstable_NormalPriority,al=u.unstable_LowPriority,Ba=u.unstable_IdlePriority,la=u.log,sa=u.unstable_setDisableYieldValue,Zn=null,wa=null;function et(e){if(typeof la=="function"&&sa(e),wa&&typeof wa.setStrictMode=="function")try{wa.setStrictMode(Zn,e)}catch{}}var Ya=Math.clz32?Math.clz32:zh,vh=Math.log,xh=Math.LN2;function zh(e){return e>>>=0,e===0?32:31-(vh(e)/xh|0)|0}var nl=256,tl=262144,il=4194304;function Tt(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function rl(e,a,n){var t=e.pendingLanes;if(t===0)return 0;var i=0,r=e.suspendedLanes,c=e.pingedLanes;e=e.warmLanes;var m=t&134217727;return m!==0?(t=m&~r,t!==0?i=Tt(t):(c&=m,c!==0?i=Tt(c):n||(n=m&~e,n!==0&&(i=Tt(n))))):(m=t&~r,m!==0?i=Tt(m):c!==0?i=Tt(c):n||(n=t&~e,n!==0&&(i=Tt(n)))),i===0?0:a!==0&&a!==i&&(a&r)===0&&(r=i&-i,n=a&-a,r>=n||r===32&&(n&4194048)!==0)?a:i}function er(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function vc(e,a){(a&8)!==0&&(a|=a&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=a;0<n;){var t=31-Ya(n),i=1<<t;a|=e[t],n&=~i}return a}function Sh(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xc(){var e=il;return il<<=1,(il&62914560)===0&&(il=4194304),e}function Ps(e){for(var a=[],n=0;31>n;n++)a.push(e);return a}function ar(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Ah(e,a,n,t,i,r){var c=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var m=e.entanglements,k=e.expirationTimes,S=e.hiddenUpdates;for(n=c&~n;0<n;){var T=31-Ya(n),K=1<<T;m[T]=0,k[T]=-1;var x=S[T];if(x!==null)for(S[T]=null,T=0;T<x.length;T++){var w=x[T];w!==null&&(w.lane&=-536870913)}n&=~K}t!==0&&zc(e,t,0),r!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=r&~(c&~a))}function zc(e,a,n){e.pendingLanes|=a,e.suspendedLanes&=~a;var t=31-Ya(a);e.entangledLanes|=a,e.entanglements[t]=e.entanglements[t]|1073741824|n&261930}function Sc(e,a){var n=e.entangledLanes|=a;for(e=e.entanglements;n;){var t=31-Ya(n),i=1<<t;i&a|e[t]&a&&(e[t]|=a),n&=~i}}function Ac(e,a){var n=a&-a;return n=(n&42)!==0?1:Is(n),(n&(e.suspendedLanes|a))!==0?0:n}function Is(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Fs(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function _c(){var e=ce.p;return e!==0?e:(e=window.event,e===void 0?32:Ek(e.type))}function Cc(e,a){var n=ce.p;try{return ce.p=e,a()}finally{ce.p=n}}var Dn=Math.random().toString(36).slice(2),va="__reactFiber$"+Dn,Ma="__reactProps$"+Dn,ii="__reactContainer$"+Dn,wc="__reactEvents$"+Dn,_h="__reactListeners$"+Dn,Ch="__reactHandles$"+Dn,jc="__reactResources$"+Dn,nr="__reactMarker$"+Dn,ll="__reactLoad$"+Dn;function sl(e){delete e[va],delete e[Ma],delete e[_h],delete e[Ch]}function Nt(e){var a;if(a=e[va])return a;for(var n=e.parentNode;n;){if(a=n[ii]||n[va]){if(n=a.alternate,a.child!==null||n!==null&&n.child!==null)for(e=mk(e);e!==null;){if(n=e[va])return n;e=mk(e)}return a}e=n,n=e.parentNode}return null}function ri(e){if(e=e[va]||e[ii]){var a=e.tag;if(a===5||a===6||a===13||a===31||a===26||a===27||a===3)return e}return null}function tr(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(d(33))}function li(e){var a=e[jc];return a||(a=e[jc]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function fa(e){e[nr]=!0}function Tc(e){e[ll]=void 0}var Nc=new Set,Bc={};function Bt(e,a){si(e,a),si(e+"Capture",a)}function si(e,a){for(Bc[e]=a,e=0;e<a.length;e++)Nc.add(a[e])}var wh=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ec={},Lc={};function jh(e){return Ta.call(Lc,e)?!0:Ta.call(Ec,e)?!1:wh.test(e)?Lc[e]=!0:(Ec[e]=!0,!1)}var Ue=!1;function Oc(){var e=Ue;return Ue=!1,e}function ol(e,a,n){if(jh(a))if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var t=a.toLowerCase().slice(0,5);if(t!=="data-"&&t!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,n)}}function ul(e,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,n)}}function Rn(e,a,n,t){if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(a,n,t)}}function Va(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Kc(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function Th(e,a,n){var t=Object.getOwnPropertyDescriptor(e.constructor.prototype,a);if(!e.hasOwnProperty(a)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var i=t.get,r=t.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return i.call(this)},set:function(c){n=""+c,r.call(this,c)}}),Object.defineProperty(e,a,{enumerable:t.enumerable}),{getValue:function(){return n},setValue:function(c){n=""+c},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function Xs(e){if(!e._valueTracker){var a=Kc(e)?"checked":"value";e._valueTracker=Th(e,a,""+e[a])}}function Mc(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var n=a.getValue(),t="";return e&&(t=Kc(e)?e.checked?"true":"false":e.value),e=t,e!==n?(a.setValue(e),!0):!1}var Nh=/[\n"\\]/g;function en(e){return e.replace(Nh,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function Qs(e,a,n,t,i,r,c,m){e.name="",c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.type=c:e.removeAttribute("type"),a!=null?c==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+Va(a)):e.value!==""+Va(a)&&(e.value=""+Va(a)):c!=="submit"&&c!=="reset"||e.removeAttribute("value"),a!=null?c==="number"&&e.value==a?Ws(e,Va(e.value)):Ws(e,Va(a)):n!=null?Ws(e,Va(n)):t!=null&&e.removeAttribute("value"),i==null&&r!=null&&(e.defaultChecked=!!r),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?e.name=""+Va(m):e.removeAttribute("name")}function Dc(e,a,n,t,i,r,c,m){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),a!=null||n!=null){if(!(r!=="submit"&&r!=="reset"||a!=null)){Xs(e);return}n=n!=null?""+Va(n):"",a=a!=null?""+Va(a):n,m||a===e.value||(e.value=a),e.defaultValue=a}t=t??i,t=typeof t!="function"&&typeof t!="symbol"&&!!t,e.checked=m?e.checked:!!t,e.defaultChecked=!!t,c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(e.name=c),Xs(e)}function Ws(e,a){e.defaultValue!==""+a&&(e.defaultValue=""+a)}function oi(e,a,n,t){if(e=e.options,a){a={};for(var i=0;i<n.length;i++)a["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=a.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&t&&(e[n].defaultSelected=!0)}else{for(n=""+Va(n),a=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,t&&(e[i].defaultSelected=!0);return}a!==null||e[i].disabled||(a=e[i])}a!==null&&(a.selected=!0)}}function Rc(e,a,n){if(a!=null&&(a=""+Va(a),a!==e.value&&(e.value=a),n==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=n!=null?""+Va(n):""}function Hc(e,a,n,t){if(a==null){if(t!=null){if(n!=null)throw Error(d(92));if(_e(t)){if(1<t.length)throw Error(d(93));t=t[0]}n=t}n==null&&(n=""),a=n}n=Va(a),e.defaultValue=n,t=e.textContent,t===n&&t!==""&&t!==null&&(e.value=t),Xs(e)}function ui(e,a){if(a){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=a;return}}e.textContent=a}var Bh=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Uc(e,a,n){var t=a.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?t?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":t?e.setProperty(a,n):typeof n!="number"||n===0||Bh.has(a)?a==="float"?e.cssFloat=n:e[a]=(""+n).trim():e[a]=n+"px"}function Gc(e,a,n){if(a!=null&&typeof a!="object")throw Error(d(62));if(e=e.style,n!=null){for(var t in n)!n.hasOwnProperty(t)||a!=null&&a.hasOwnProperty(t)||(t.indexOf("--")===0?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="",Ue=!0);for(var i in a)t=a[i],a.hasOwnProperty(i)&&n[i]!==t&&(Uc(e,i,t),Ue=!0)}else for(var r in a)a.hasOwnProperty(r)&&Uc(e,r,a[r])}function Js(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Eh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Lh=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function dl(e){return Lh.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function xn(){}var $s=null;function Zs(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var di=null,ci=null;function Yc(e){var a=ri(e);if(a&&(e=a.stateNode)){var n=e[Ma]||null;e:switch(e=a.stateNode,a.type){case"input":if(Qs(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),a=n.name,n.type==="radio"&&a!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+en(""+a)+'"][type="radio"]'),a=0;a<n.length;a++){var t=n[a];if(t!==e&&t.form===e.form){var i=t[Ma]||null;if(!i)throw Error(d(90));Qs(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(a=0;a<n.length;a++)t=n[a],t.form===e.form&&Mc(t)}break e;case"textarea":Rc(e,n.value,n.defaultValue);break e;case"select":a=n.value,a!=null&&oi(e,!!n.multiple,a,!1)}}}var eo=!1;function Vc(e,a,n){if(eo)return e(a,n);eo=!0;try{var t=e(a);return t}finally{if(eo=!1,(di!==null||ci!==null)&&(ds(),di&&(a=di,e=ci,ci=di=null,Yc(a),e)))for(a=0;a<e.length;a++)Yc(e[a])}}function ir(e,a){var n=e.stateNode;if(n===null)return null;var t=n[Ma]||null;if(t===null)return null;n=t[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(t=!t.disabled)||(e=e.type,t=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!t;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(d(231,a,typeof n));return n}var Hn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ao=!1;if(Hn)try{var rr={};Object.defineProperty(rr,"passive",{get:function(){ao=!0}}),window.addEventListener("test",rr,rr),window.removeEventListener("test",rr,rr)}catch{ao=!1}var at=null,no=null,cl=null;function qc(){if(cl)return cl;var e,a=no,n=a.length,t,i="value"in at?at.value:at.textContent,r=i.length;for(e=0;e<n&&a[e]===i[e];e++);var c=n-e;for(t=1;t<=c&&a[n-t]===i[r-t];t++);return cl=i.slice(e,1<t?1-t:void 0)}function ml(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function yl(){return!0}function Pc(){return!1}function Ea(e){function a(n,t,i,r,c){this._reactName=n,this._targetInst=i,this.type=t,this.nativeEvent=r,this.target=c,this.currentTarget=null;for(var m in e)e.hasOwnProperty(m)&&(n=e[m],this[m]=n?n(r):r[m]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?yl:Pc,this.isPropagationStopped=Pc,this}return I(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=yl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=yl)},persist:function(){},isPersistent:yl}),a}var nt={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},pl=Ea(nt),lr=I({},nt,{view:0,detail:0}),Oh=Ea(lr),to,io,sr,kl=I({},lr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:lo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==sr&&(sr&&e.type==="mousemove"?(to=e.screenX-sr.screenX,io=e.screenY-sr.screenY):io=to=0,sr=e),to)},movementY:function(e){return"movementY"in e?e.movementY:io}}),Ic=Ea(kl),Kh=I({},kl,{dataTransfer:0}),Mh=Ea(Kh),Dh=I({},lr,{relatedTarget:0}),ro=Ea(Dh),Rh=I({},nt,{animationName:0,elapsedTime:0,pseudoElement:0}),Hh=Ea(Rh),Uh=I({},nt,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Gh=Ea(Uh),Yh=I({},nt,{data:0}),Fc=Ea(Yh),Vh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},qh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ph={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ih(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=Ph[e])?!!a[e]:!1}function lo(){return Ih}var Fh=I({},lr,{key:function(e){if(e.key){var a=Vh[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=ml(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?qh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:lo,charCode:function(e){return e.type==="keypress"?ml(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ml(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Xh=Ea(Fh),Qh=I({},kl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xc=Ea(Qh),Wh=I({},nt,{submitter:0}),Jh=Ea(Wh),$h=I({},lr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:lo}),Zh=Ea($h),e0=I({},nt,{propertyName:0,elapsedTime:0,pseudoElement:0}),a0=Ea(e0),n0=I({},kl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),t0=Ea(n0),i0=I({},nt,{newState:0,oldState:0,source:0}),r0=Ea(i0),l0=[9,13,27,32],so=Hn&&"CompositionEvent"in window,or=null;Hn&&"documentMode"in document&&(or=document.documentMode);var s0=Hn&&"TextEvent"in window&&!or,Qc=Hn&&(!so||or&&8<or&&11>=or),Wc=" ",Jc=!1;function $c(e,a){switch(e){case"keyup":return l0.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Zc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var mi=!1;function o0(e,a){switch(e){case"compositionend":return Zc(a);case"keypress":return a.which!==32?null:(Jc=!0,Wc);case"textInput":return e=a.data,e===Wc&&Jc?null:e;default:return null}}function u0(e,a){if(mi)return e==="compositionend"||!so&&$c(e,a)?(e=qc(),cl=no=at=null,mi=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return Qc&&a.locale!=="ko"?null:a.data;default:return null}}var d0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function em(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!d0[e.type]:a==="textarea"}function am(e,a,n,t){di?ci?ci.push(t):ci=[t]:di=t,a=fs(a,"onChange"),0<a.length&&(n=new pl("onChange","change",null,n,t),e.push({event:n,listeners:a}))}var ur=null,dr=null;function c0(e){Yp(e,0)}function fl(e){var a=tr(e);if(Mc(a))return e}function nm(e,a){if(e==="change")return a}var tm=!1;if(Hn){var oo;if(Hn){var uo="oninput"in document;if(!uo){var im=document.createElement("div");im.setAttribute("oninput","return;"),uo=typeof im.oninput=="function"}oo=uo}else oo=!1;tm=oo&&(!document.documentMode||9<document.documentMode)}function rm(){ur&&(ur.detachEvent("onpropertychange",lm),dr=ur=null)}function lm(e){if(e.propertyName==="value"&&fl(dr)){var a=[];am(a,dr,e,Zs(e)),Vc(c0,a)}}function m0(e,a,n){e==="focusin"?(rm(),ur=a,dr=n,ur.attachEvent("onpropertychange",lm)):e==="focusout"&&rm()}function y0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return fl(dr)}function p0(e,a){if(e==="click")return fl(a)}function k0(e,a){if(e==="input"||e==="change")return fl(a)}function f0(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var qa=typeof Object.is=="function"?Object.is:f0;function cr(e,a){if(qa(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var n=Object.keys(e),t=Object.keys(a);if(n.length!==t.length)return!1;for(t=0;t<n.length;t++){var i=n[t];if(!Ta.call(a,i)||!qa(e[i],a[i]))return!1}return!0}function co(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function sm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function om(e,a){var n=sm(e);e=0;for(var t;n;){if(n.nodeType===3){if(t=e+n.textContent.length,e<=a&&t>=a)return{node:n,offset:a-e};e=t}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=sm(n)}}function um(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?um(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function dm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=co(e.document);a instanceof e.HTMLIFrameElement;){try{var n=typeof a.contentWindow.location.href=="string"}catch{n=!1}if(n)e=a.contentWindow;else break;a=co(e.document)}return a}function mo(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var h0=Hn&&"documentMode"in document&&11>=document.documentMode,yi=null,yo=null,mr=null,po=!1;function cm(e,a,n){var t=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;po||yi==null||yi!==co(t)||(t=yi,"selectionStart"in t&&mo(t)?t={start:t.selectionStart,end:t.selectionEnd}:(t=(t.ownerDocument&&t.ownerDocument.defaultView||window).getSelection(),t={anchorNode:t.anchorNode,anchorOffset:t.anchorOffset,focusNode:t.focusNode,focusOffset:t.focusOffset}),mr&&cr(mr,t)||(mr=t,t=fs(yo,"onSelect"),0<t.length&&(a=new pl("onSelect","select",null,a,n),e.push({event:a,listeners:t}),a.target=yi)))}function Et(e,a){var n={};return n[e.toLowerCase()]=a.toLowerCase(),n["Webkit"+e]="webkit"+a,n["Moz"+e]="moz"+a,n}var pi={animationend:Et("Animation","AnimationEnd"),animationiteration:Et("Animation","AnimationIteration"),animationstart:Et("Animation","AnimationStart"),transitionrun:Et("Transition","TransitionRun"),transitionstart:Et("Transition","TransitionStart"),transitioncancel:Et("Transition","TransitionCancel"),transitionend:Et("Transition","TransitionEnd")},ko={},mm={};Hn&&(mm=document.createElement("div").style,"AnimationEvent"in window||(delete pi.animationend.animation,delete pi.animationiteration.animation,delete pi.animationstart.animation),"TransitionEvent"in window||delete pi.transitionend.transition);function Lt(e){if(ko[e])return ko[e];if(!pi[e])return e;var a=pi[e],n;for(n in a)if(a.hasOwnProperty(n)&&n in mm)return ko[e]=a[n];return e}var ym=Lt("animationend"),pm=Lt("animationiteration"),km=Lt("animationstart"),g0=Lt("transitionrun"),b0=Lt("transitionstart"),v0=Lt("transitioncancel"),fm=Lt("transitionend"),hm=new Map,fo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");fo.push("scrollEnd");function yn(e,a){hm.set(e,a),Bt(a,[e])}var x0=0;function Un(e,a){if(e.name!=null&&e.name!=="auto")return e.name;if(a.autoName!==null)return a.autoName;e=hn.identifierPrefix;var n=x0++;return e="_"+e+"t_"+n.toString(32)+"_",a.autoName=e}function gm(e){if(e==null||typeof e=="string")return e;var a=null,n=Oi;if(n!==null)for(var t=0;t<n.length;t++){var i=e[n[t]];if(i!=null){if(i==="none")return"none";a=a==null?i:a+(" "+i)}}return a??e.default}function Gn(e,a){return e=gm(e),a=gm(a),a==null?e==="auto"?null:e:a==="auto"?null:a}var hl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},an=[],ki=0,ho=0;function gl(){for(var e=ki,a=ho=ki=0;a<e;){var n=an[a];an[a++]=null;var t=an[a];an[a++]=null;var i=an[a];an[a++]=null;var r=an[a];if(an[a++]=null,t!==null&&i!==null){var c=t.pending;c===null?i.next=i:(i.next=c.next,c.next=i),t.pending=i}r!==0&&bm(n,i,r)}}function bl(e,a,n,t){an[ki++]=e,an[ki++]=a,an[ki++]=n,an[ki++]=t,ho|=t,e.lanes|=t,e=e.alternate,e!==null&&(e.lanes|=t)}function go(e,a,n,t){return bl(e,a,n,t),vl(e)}function Ot(e,a){return bl(e,null,null,a),vl(e)}function bm(e,a,n){e.lanes|=n;var t=e.alternate;t!==null&&(t.lanes|=n);for(var i=!1,r=e.return;r!==null;)r.childLanes|=n,t=r.alternate,t!==null&&(t.childLanes|=n),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(i=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,i&&a!==null&&(i=31-Ya(n),e=r.hiddenUpdates,t=e[i],t===null?e[i]=[a]:t.push(a),a.lane=n|536870912),r):null}function vl(e){if(50<Or)throw Or=0,us=null,Error(d(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var fi={};function z0(e,a,n,t){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=t,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Da(e,a,n,t){return new z0(e,a,n,t)}function bo(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Yn(e,a){var n=e.alternate;return n===null?(n=Da(e.tag,a,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=a,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,a=e.dependencies,n.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function vm(e,a){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,a=n.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function xl(e,a,n,t,i,r){var c=0;if(t=e,typeof t=="function")bo(t)&&(c=1);else if(typeof t=="string")c=Wg(e,n,ta.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(t){case oe:return e=Da(31,n,a,i),e.elementType=oe,e.lanes=r,e;case Ye:return Kt(n.children,i,r,a);case Be:c=8,i|=24;break;case J:return e=Da(12,n,a,i|2),e.elementType=J,e.lanes=r,e;case te:return e=Da(13,n,a,i),e.elementType=te,e.lanes=r,e;case X:return e=Da(19,n,a,i),e.elementType=X,e.lanes=r,e;case Ae:case b:return e=i|32,e=Da(30,n,a,e),e.elementType=b,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case je:c=10;break e;case le:c=9;break e;case P:c=11;break e;case ze:c=14;break e;case de:c=16,t=null;break e}c=29,n=Error(d(130,e===null?"null":typeof e,"")),t=null}return a=Da(c,n,a,i),a.elementType=e,a.type=t,a.lanes=r,a}function Kt(e,a,n,t){return e=Da(7,e,t,a),e.lanes=n,e}function vo(e,a,n){return e=Da(6,e,null,a),e.lanes=n,e}function xm(e){var a=Da(18,null,null,0);return a.stateNode=e,a}function xo(e,a,n){return a=Da(4,e.children!==null?e.children:[],e.key,a),a.lanes=n,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var zm=new WeakMap;function nn(e,a){if(typeof e=="object"&&e!==null){var n=zm.get(e);return n!==void 0?n:(a={value:e,source:a,stack:Ze(a)},zm.set(e,a),a)}return{value:e,source:a,stack:Ze(a)}}var hi=[],gi=0,zl=null,yr=0,tn=[],rn=0,tt=null,zn=1,Sn="";function Vn(e,a){hi[gi++]=yr,hi[gi++]=zl,zl=e,yr=a}function Sm(e,a,n){tn[rn++]=zn,tn[rn++]=Sn,tn[rn++]=tt,tt=e;var t=zn;e=Sn;var i=32-Ya(t)-1;t&=~(1<<i),n+=1;var r=32-Ya(a)+i;if(30<r){var c=i-i%5;r=(t&(1<<c)-1).toString(32),t>>=c,i-=c,zn=1<<32-Ya(a)+i|n<<i|t,Sn=r+e}else zn=1<<r|n<<i|t,Sn=e}function Sl(e){e.return!==null&&(Vn(e,1),Sm(e,1,0))}function zo(e){for(;e===zl;)zl=hi[--gi],hi[gi]=null,yr=hi[--gi],hi[gi]=null;for(;e===tt;)tt=tn[--rn],tn[rn]=null,Sn=tn[--rn],tn[rn]=null,zn=tn[--rn],tn[rn]=null}function Am(e,a){tn[rn++]=zn,tn[rn++]=Sn,tn[rn++]=tt,zn=a.id,Sn=a.overflow,tt=e}var ha=null,We=null,Ne=!1,it=null,ln=!1,So=Error(d(519));function rt(e){var a=Error(d(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw pr(nn(a,e)),So}function _m(e){var a=e.stateNode,n=e.type,t=e.memoizedProps;switch(a[va]=e,a[Ma]=t,n){case"dialog":Le("cancel",a),Le("close",a);break;case"iframe":case"object":case"embed":Le("load",a);break;case"video":case"audio":for(n=0;n<Mr.length;n++)Le(Mr[n],a);break;case"source":Le("error",a);break;case"img":case"image":case"link":Le("error",a),Le("load",a);break;case"details":Le("toggle",a);break;case"input":Le("invalid",a),Dc(a,t.value,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name,!0);break;case"select":Le("invalid",a);break;case"textarea":Le("invalid",a),Hc(a,t.value,t.defaultValue,t.children)}n=t.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||a.textContent===""+n||t.suppressHydrationWarning===!0||Ip(a.textContent,n)?(t.popover!=null&&(Le("beforetoggle",a),Le("toggle",a)),t.onScroll!=null&&Le("scroll",a),t.onScrollEnd!=null&&Le("scrollend",a),t.onClick!=null&&(a.onclick=xn),a=!0):a=!1,a||rt(e,!0)}function Al(e){for(ha=e.return;ha;)switch(ha.tag){case 5:case 31:case 13:ln=!1;return;case 27:case 3:ln=!0;return;default:ha=ha.return}}function bi(e){if(e!==ha)return!1;if(!Ne)return Al(e),Ne=!0,!1;var a=e.tag,n;if((n=a!==3&&a!==27)&&((n=a===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Zu(e.type,e.memoizedProps)),n=!n),n&&We&&rt(e),Al(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));We=ck(e)}else if(a===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));We=ck(e)}else a===27?(a=We,xt(e.type)?(e=od,od=null,We=e):We=a):We=ha?on(e.stateNode.nextSibling):null;return!0}function Mt(){We=ha=null,Ne=!1}function Ao(){var e=it;return e!==null&&(Ua===null?Ua=e:Ua.push.apply(Ua,e),it=null),e}function pr(e){it===null?it=[e]:it.push(e)}var _o=ae(null),Dt=null,qn=null;function lt(e,a,n){Te(_o,a._currentValue),a._currentValue=n}function Pn(e){e._currentValue=_o.current,ge(_o)}function _l(e,a,n){for(;e!==null;){var t=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,t!==null&&(t.childLanes|=a)):t!==null&&(t.childLanes&a)!==a&&(t.childLanes|=a),e===n)break;e=e.return}}function Co(e,a,n,t){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var r=i.dependencies;if(r!==null){var c=i.child;r=r.firstContext;e:for(;r!==null;){var m=r;r=i;for(var k=0;k<a.length;k++)if(m.context===a[k]){r.lanes|=n,m=r.alternate,m!==null&&(m.lanes|=n),_l(r.return,n,e),t||(c=null);break e}r=m.next}}else if(i.tag===18){if(c=i.return,c===null)throw Error(d(341));c.lanes|=n,r=c.alternate,r!==null&&(r.lanes|=n),_l(c,n,e),c=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,c=i.alternate,c!==null&&(c.lanes|=n),_l(i.return,n,e),c=i.child,c=c!==null?c.sibling:null):c=i.child;if(c!==null)c.return=i;else for(c=i;c!==null;){if(c===e){c=null;break}if(i=c.sibling,i!==null){i.return=c.return,c=i;break}c=c.return}i=c}}function Rt(e,a,n,t){e=null;for(var i=a,r=!1;i!==null;){if(!r){if((i.flags&524288)!==0)r=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var c=i.alternate;if(c===null)throw Error(d(387));if(c=c.memoizedProps,c!==null){var m=i.type;qa(i.pendingProps.value,c.value)||(e!==null?e.push(m):e=[m])}}else if(i===$a.current){if(c=i.alternate,c===null)throw Error(d(387));c.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(qi):e=[qi])}i=i.return}return e!==null&&Co(a,e,n,t),a.flags|=262144,e!==null}function Cl(e){for(e=e.firstContext;e!==null;){if(!qa(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ht(e){Dt=e,qn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function xa(e){return Cm(Dt,e)}function wl(e,a){return Dt===null&&Ht(e),Cm(e,a)}function Cm(e,a){var n=a._currentValue;if(a={context:a,memoizedValue:n,next:null},qn===null){if(e===null)throw Error(d(308));qn=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else qn=qn.next=a;return n}var S0=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(n,t){e.push(t)}};this.abort=function(){a.aborted=!0,e.forEach(function(n){return n()})}},A0=u.unstable_scheduleCallback,_0=u.unstable_NormalPriority,oa={$$typeof:je,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function wo(){return{controller:new S0,data:new Map,refCount:0}}function kr(e){e.refCount--,e.refCount===0&&A0(_0,function(){e.controller.abort()})}function wm(e,a){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<a.length;e++){var t=a[e];n.indexOf(t)===-1&&n.push(t)}}}var fr=null;function C0(e){var a=e.transitionTypes;return e.transitionTypes=null,a}var hr=null,jo=0,Ut=0,vi=null;function w0(e,a){if(hr===null){var n=hr=[];jo=0,Ut=qu(),vi={status:"pending",value:void 0,then:function(t){n.push(t)}}}return jo++,a.then(jm,jm),a}function jm(){if(--jo===0&&(fr=null,hr!==null)){vi!==null&&(vi.status="fulfilled");var e=hr;hr=null,Ut=0,vi=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function j0(e,a){var n=[],t={status:"pending",value:null,reason:null,then:function(i){n.push(i)}};return e.then(function(){t.status="fulfilled",t.value=a;for(var i=0;i<n.length;i++)(0,n[i])(a)},function(i){for(t.status="rejected",t.reason=i,i=0;i<n.length;i++)(0,n[i])(void 0)}),t}var Tm=ee.S;ee.S=function(e,a){if(xp=pa(),typeof a=="object"&&a!==null&&typeof a.then=="function"&&w0(e,a),fr!==null)for(var n=Ri;n!==null;)wm(n,fr),n=n.next;if(n=e.types,n!==null){for(var t=Ri;t!==null;)wm(t,n),t=t.next;if(Ut!==0){t=fr,t===null&&(t=fr=[]);for(var i=0;i<n.length;i++){var r=n[i];t.indexOf(r)===-1&&t.push(r)}}}Tm!==null&&Tm(e,a)};var Gt=ae(null);function To(){var e=Gt.current;return e!==null?e:Xe.pooledCache}function jl(e,a){a===null?Te(Gt,Gt.current):Te(Gt,a.pool)}function Nm(){var e=To();return e===null?null:{parent:oa._currentValue,pool:e}}var xi=Error(d(460)),No=Error(d(474)),Tl=Error(d(542)),Nl={then:function(){}};function Bm(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Em(e,a,n){switch(n=e[n],n===void 0?e.push(a):n!==a&&(a.then(xn,xn),a=n),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,Om(e),e===void 0&&!("reason"in a)?Error(d(600)):e;default:if(typeof a.status=="string")a.then(xn,xn);else{if(e=Xe,e!==null&&100<e.shellSuspendCounter)throw Error(d(482));e=a,e.status="pending",e.then(function(t){if(a.status==="pending"){var i=a;i.status="fulfilled",i.value=t}},function(t){if(a.status==="pending"){var i=a;i.status="rejected",i.reason=t}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,Om(e),e}throw Vt=a,xi}}function Yt(e){try{var a=e._init;return a(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Vt=n,xi):n}}var Vt=null;function Lm(){if(Vt===null)throw Error(d(459));var e=Vt;return Vt=null,e}function Om(e){if(e===xi||e===Tl)throw Error(d(483))}var zi=null,gr=0;function Bl(e){var a=gr;return gr+=1,zi===null&&(zi=[]),Em(zi,e,a)}function st(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function El(e,a){throw a.$$typeof===se?Error(d(525)):(e=Object.prototype.toString.call(a),Error(d(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)))}function Km(e){function a(z,g){if(e){var _=z.deletions;_===null?(z.deletions=[g],z.flags|=16):_.push(g)}}function n(z,g){if(!e)return null;for(;g!==null;)a(z,g),g=g.sibling;return null}function t(z){for(var g=new Map;z!==null;)z.key===null?g.set(z.index,z):g.set(z.key,z),z=z.sibling;return g}function i(z,g){return z=Yn(z,g),z.index=0,z.sibling=null,z}function r(z,g,_){return z.index=_,e?(_=z.alternate,_!==null?(_=_.index,_<g?(z.flags|=2,g):_):(z.flags|=134217730,g)):(z.flags|=1048576,g)}function c(z){return e&&z.alternate===null&&(z.flags|=134217730),z}function m(z,g,_,O){return g===null||g.tag!==6?(g=vo(_,z.mode,O),g.return=z,g):(g=i(g,_),g.return=z,g)}function k(z,g,_,O){var ne=_.type;return ne===Ye?(z=T(z,g,_.props.children,O,_.key),st(z,_),z):g!==null&&(g.elementType===ne||typeof ne=="object"&&ne!==null&&ne.$$typeof===de&&Yt(ne)===g.type)?(g=i(g,_.props),st(g,_),g.return=z,g):(g=xl(_.type,_.key,_.props,null,z.mode,O),st(g,_),g.return=z,g)}function S(z,g,_,O){return g===null||g.tag!==4||g.stateNode.containerInfo!==_.containerInfo||g.stateNode.implementation!==_.implementation?(g=xo(_,z.mode,O),g.return=z,g):(g=i(g,_.children||[]),g.return=z,g)}function T(z,g,_,O,ne){return g===null||g.tag!==7?(g=Kt(_,z.mode,O,ne),g.return=z,g):(g=i(g,_),g.return=z,g)}function K(z,g,_){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=vo(""+g,z.mode,_),g.return=z,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case F:return _=xl(g.type,g.key,g.props,null,z.mode,_),st(_,g),_.return=z,_;case Oe:return g=xo(g,z.mode,_),g.return=z,g;case de:return g=Yt(g),K(z,g,_)}if(_e(g)||C(g))return g=Kt(g,z.mode,_,null),g.return=z,g;if(typeof g.then=="function")return K(z,Bl(g),_);if(g.$$typeof===je)return K(z,wl(z,g),_);El(z,g)}return null}function x(z,g,_,O){var ne=g!==null?g.key:null;if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return ne!==null?null:m(z,g,""+_,O);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case F:return _.key===ne?k(z,g,_,O):null;case Oe:return _.key===ne?S(z,g,_,O):null;case de:return _=Yt(_),x(z,g,_,O)}if(_e(_)||C(_))return ne!==null?null:T(z,g,_,O,null);if(typeof _.then=="function")return x(z,g,Bl(_),O);if(_.$$typeof===je)return x(z,g,wl(z,_),O);El(z,_)}return null}function w(z,g,_,O,ne){if(typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint")return z=z.get(_)||null,m(g,z,""+O,ne);if(typeof O=="object"&&O!==null){switch(O.$$typeof){case F:return z=z.get(O.key===null?_:O.key)||null,k(g,z,O,ne);case Oe:return z=z.get(O.key===null?_:O.key)||null,S(g,z,O,ne);case de:return O=Yt(O),w(z,g,_,O,ne)}if(_e(O)||C(O))return z=z.get(_)||null,T(g,z,O,ne,null);if(typeof O.then=="function")return w(z,g,_,Bl(O),ne);if(O.$$typeof===je)return w(z,g,_,wl(g,O),ne);El(g,O)}return null}function W(z,g,_,O){for(var ne=null,Me=null,ke=g,ve=g=0,ca=null;ke!==null&&ve<_.length;ve++){ke.index>ve?(ca=ke,ke=null):ca=ke.sibling;var Re=x(z,ke,_[ve],O);if(Re===null){ke===null&&(ke=ca);break}e&&ke&&Re.alternate===null&&a(z,ke),g=r(Re,g,ve),Me===null?ne=Re:Me.sibling=Re,Me=Re,ke=ca}if(ve===_.length)return n(z,ke),Ne&&Vn(z,ve),ne;if(ke===null){for(;ve<_.length;ve++)ke=K(z,_[ve],O),ke!==null&&(g=r(ke,g,ve),Me===null?ne=ke:Me.sibling=ke,Me=ke);return Ne&&Vn(z,ve),ne}for(ke=t(ke);ve<_.length;ve++)ca=w(ke,z,ve,_[ve],O),ca!==null&&(e&&(Re=ca.alternate,Re!==null&&ke.delete(Re.key===null?ve:Re.key)),g=r(ca,g,ve),Me===null?ne=ca:Me.sibling=ca,Me=ca);return e&&ke.forEach(function(Ct){return a(z,Ct)}),Ne&&Vn(z,ve),ne}function re(z,g,_,O){if(_==null)throw Error(d(151));for(var ne=null,Me=null,ke=g,ve=g=0,ca=null,Re=_.next();ke!==null&&!Re.done;ve++,Re=_.next()){ke.index>ve?(ca=ke,ke=null):ca=ke.sibling;var Ct=x(z,ke,Re.value,O);if(Ct===null){ke===null&&(ke=ca);break}e&&ke&&Ct.alternate===null&&a(z,ke),g=r(Ct,g,ve),Me===null?ne=Ct:Me.sibling=Ct,Me=Ct,ke=ca}if(Re.done)return n(z,ke),Ne&&Vn(z,ve),ne;if(ke===null){for(;!Re.done;ve++,Re=_.next())Re=K(z,Re.value,O),Re!==null&&(g=r(Re,g,ve),Me===null?ne=Re:Me.sibling=Re,Me=Re);return Ne&&Vn(z,ve),ne}for(ke=t(ke);!Re.done;ve++,Re=_.next())Re=w(ke,z,ve,Re.value,O),Re!==null&&(e&&(ca=Re.alternate,ca!==null&&ke.delete(ca.key===null?ve:ca.key)),g=r(Re,g,ve),Me===null?ne=Re:Me.sibling=Re,Me=Re);return e&&ke.forEach(function(ob){return a(z,ob)}),Ne&&Vn(z,ve),ne}function we(z,g,_,O){if(typeof _=="object"&&_!==null&&_.type===Ye&&_.key===null&&_.props.ref===void 0&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case F:e:{for(var ne=_.key;g!==null;){if(g.key===ne){if(ne=_.type,ne===Ye){if(g.tag===7){n(z,g.sibling),O=i(g,_.props.children),st(O,_),O.return=z,z=O;break e}}else if(g.elementType===ne||typeof ne=="object"&&ne!==null&&ne.$$typeof===de&&Yt(ne)===g.type){n(z,g.sibling),O=i(g,_.props),st(O,_),O.return=z,z=O;break e}n(z,g);break}else a(z,g);g=g.sibling}_.type===Ye?(O=Kt(_.props.children,z.mode,O,_.key),st(O,_),O.return=z,z=O):(O=xl(_.type,_.key,_.props,null,z.mode,O),st(O,_),O.return=z,z=O)}return c(z);case Oe:e:{for(ne=_.key;g!==null;){if(g.key===ne)if(g.tag===4&&g.stateNode.containerInfo===_.containerInfo&&g.stateNode.implementation===_.implementation){n(z,g.sibling),O=i(g,_.children||[]),O.return=z,z=O;break e}else{n(z,g);break}else a(z,g);g=g.sibling}O=xo(_,z.mode,O),O.return=z,z=O}return c(z);case de:return _=Yt(_),we(z,g,_,O)}if(_e(_))return W(z,g,_,O);if(C(_)){if(ne=C(_),typeof ne!="function")throw Error(d(150));return _=ne.call(_),re(z,g,_,O)}if(typeof _.then=="function")return we(z,g,Bl(_),O);if(_.$$typeof===je)return we(z,g,wl(z,_),O);El(z,_)}return typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint"?(_=""+_,g!==null&&g.tag===6?(n(z,g.sibling),O=i(g,_),O.return=z,z=O):(n(z,g),O=vo(_,z.mode,O),O.return=z,z=O),c(z)):n(z,g)}return function(z,g,_,O){try{gr=0;var ne=we(z,g,_,O);return zi=null,ne}catch(ke){if(ke===xi||ke===Tl)throw ke;var Me=Da(29,ke,null,z.mode);return Me.lanes=O,Me.return=z,Me}finally{}}}var qt=Km(!0),Mm=Km(!1),ot=!1;function Bo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Eo(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ut(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function dt(e,a,n){var t=e.updateQueue;if(t===null)return null;if(t=t.shared,(Ge&2)!==0){var i=t.pending;return i===null?a.next=a:(a.next=i.next,i.next=a),t.pending=a,a=vl(e),bm(e,null,n),a}return bl(e,t,a,n),vl(e)}function br(e,a,n){if(a=a.updateQueue,a!==null&&(a=a.shared,(n&4194048)!==0)){var t=a.lanes;t&=e.pendingLanes,n|=t,a.lanes=n,Sc(e,n)}}function Lo(e,a){var n=e.updateQueue,t=e.alternate;if(t!==null&&(t=t.updateQueue,n===t)){var i=null,r=null;if(n=n.firstBaseUpdate,n!==null){do{var c={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};r===null?i=r=c:r=r.next=c,n=n.next}while(n!==null);r===null?i=r=a:r=r.next=a}else i=r=a;n={baseState:t.baseState,firstBaseUpdate:i,lastBaseUpdate:r,shared:t.shared,callbacks:t.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=a:e.next=a,n.lastBaseUpdate=a}var Oo=!1;function vr(){if(Oo){var e=vi;if(e!==null)throw e}}function xr(e,a,n,t){Oo=!1;var i=e.updateQueue;ot=!1;var r=i.firstBaseUpdate,c=i.lastBaseUpdate,m=i.shared.pending;if(m!==null){i.shared.pending=null;var k=m,S=k.next;k.next=null,c===null?r=S:c.next=S,c=k;var T=e.alternate;T!==null&&(T=T.updateQueue,m=T.lastBaseUpdate,m!==c&&(m===null?T.firstBaseUpdate=S:m.next=S,T.lastBaseUpdate=k))}if(r!==null){var K=i.baseState;c=0,T=S=k=null,m=r;do{var x=m.lane&-536870913,w=x!==m.lane;if(w?(Ke&x)===x:(t&x)===x){x!==0&&x===Ut&&(Oo=!0),T!==null&&(T=T.next={lane:0,tag:m.tag,payload:m.payload,callback:null,next:null});e:{var W=e,re=m;x=a;var we=n;switch(re.tag){case 1:if(W=re.payload,typeof W=="function"){K=W.call(we,K,x);break e}K=W;break e;case 3:W.flags=W.flags&-65537|128;case 0:if(W=re.payload,x=typeof W=="function"?W.call(we,K,x):W,x==null)break e;K=I({},K,x);break e;case 2:ot=!0}}x=m.callback,x!==null&&(e.flags|=64,w&&(e.flags|=8192),w=i.callbacks,w===null?i.callbacks=[x]:w.push(x))}else w={lane:x,tag:m.tag,payload:m.payload,callback:m.callback,next:null},T===null?(S=T=w,k=K):T=T.next=w,c|=x;if(m=m.next,m===null){if(m=i.shared.pending,m===null)break;w=m,m=w.next,w.next=null,i.lastBaseUpdate=w,i.shared.pending=null}}while(!0);T===null&&(k=K),i.baseState=k,i.firstBaseUpdate=S,i.lastBaseUpdate=T,r===null&&(i.shared.lanes=0),ht|=c,e.lanes=c,e.memoizedState=K}}function Dm(e,a){if(typeof e!="function")throw Error(d(191,e));e.call(a)}function Rm(e,a){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Dm(n[e],a)}var ct=ae(null),Ll=ae(0);function Hm(e,a){e=Wn,Te(Ll,e),Te(ct,a),Wn=e|a.baseLanes}function Ko(){Te(Ll,Wn),Te(ct,ct.current)}function Mo(){Wn=Ll.current,ge(ct),ge(Ll)}var za=ae(null),ja=null;function mt(e){var a=e.alternate;Te(Sa,Sa.current&1),Te(za,e),ja===null&&(a===null||ct.current!==null||a.memoizedState!==null)&&(ja=e)}function Do(e){Te(Sa,Sa.current),Te(za,e),ja===null&&(ja=e)}function Um(e){e.tag===22?(Te(Sa,Sa.current),Te(za,e),ja===null&&(ja=e)):yt()}function yt(){Te(Sa,Sa.current),Te(za,za.current)}function Pa(e){ge(za),ja===e&&(ja=null),ge(Sa)}var Sa=ae(0);function zr(e,a){Te(za,za.current),Te(Sa,a)}function Ro(e){ge(Sa),ge(za),ja===e&&(ja=null)}function Ol(e){for(var a=e;a!==null;){if(a.tag===13){var n=a.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||ld(n)||sd(n)))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!=="independent"){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var In=0,Ce=null,Fe=null,ua=null,Kl=!1,Si=!1,Pt=!1,Ml=0,Sr=0,Ai=null,T0=0;function aa(){throw Error(d(321))}function Ho(e,a){if(a===null)return!1;for(var n=0;n<a.length&&n<e.length;n++)if(!qa(e[n],a[n]))return!1;return!0}function Uo(e,a,n,t,i,r){return In=r,Ce=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,ee.H=e===null||e.memoizedState===null?Sy:Ay,Pt=!1,r=n(t,i),Pt=!1,Si&&(r=Ym(a,n,t,i)),Gm(e),r}function Gm(e){ee.H=Vl;var a=Fe!==null&&Fe.next!==null;if(In=0,ua=Fe=Ce=null,Kl=!1,Sr=0,Ai=null,a)throw Error(d(300));e===null||da||(e=e.dependencies,e!==null&&Cl(e)&&(da=!0))}function Ym(e,a,n,t){Ce=e;var i=0;do{if(Si&&(Ai=null),Sr=0,Si=!1,25<=i)throw Error(d(301));if(i+=1,ua=Fe=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}ee.H=D0,r=a(n,t)}while(Si);return r}function N0(){var e=ee.H,a=e.useState()[0];return a=typeof a.then=="function"?Ar(a):a,e=e.useState()[0],(Fe!==null?Fe.memoizedState:null)!==e&&(Ce.flags|=1024),a}function Go(){var e=Ml!==0;return Ml=0,e}function Yo(e,a,n){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~n}function Vo(e){if(Kl){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}Kl=!1}In=0,ua=Fe=Ce=null,Si=!1,Sr=Ml=0,Ai=null}function La(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ua===null?Ce.memoizedState=ua=e:ua=ua.next=e,ua}function ra(){if(Fe===null){var e=Ce.alternate;e=e!==null?e.memoizedState:null}else e=Fe.next;var a=ua===null?Ce.memoizedState:ua.next;if(a!==null)ua=a,Fe=e;else{if(e===null)throw Ce.alternate===null?Error(d(467)):Error(d(310));Fe=e,e={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},ua===null?Ce.memoizedState=ua=e:ua=ua.next=e}return ua}function Dl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ar(e){var a=Sr;return Sr+=1,Ai===null&&(Ai=[]),e=Em(Ai,e,a),a=Ce,(ua===null?a.memoizedState:ua.next)===null&&(a=a.alternate,ee.H=a===null||a.memoizedState===null?Sy:Ay),e}function Rl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ar(e);if(e.$$typeof===D)return;if(e.$$typeof===je)return xa(e)}throw Error(d(438,String(e)))}function qo(e){var a=null,n=Ce.updateQueue;if(n!==null&&(a=n.memoCache),a==null){var t=Ce.alternate;t!==null&&(t=t.updateQueue,t!==null&&(t=t.memoCache,t!=null&&(a={data:t.data.map(function(i){return i.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),n===null&&(n=Dl(),Ce.updateQueue=n),n.memoCache=a,n=a.data[a.index],n===void 0)for(n=a.data[a.index]=Array(e),t=0;t<e;t++)n[t]=He;return a.index++,n}function Fn(e,a){return typeof a=="function"?a(e):a}function Hl(e){var a=ra();return Po(a,Fe,e)}function Po(e,a,n){var t=e.queue;if(t===null)throw Error(d(311));t.lastRenderedReducer=n;var i=e.baseQueue,r=t.pending;if(r!==null){if(i!==null){var c=i.next;i.next=r.next,r.next=c}a.baseQueue=i=r,t.pending=null}if(r=e.baseState,i===null)e.memoizedState=r;else{a=i.next;var m=c=null,k=null,S=a,T=!1;do{var K=S.lane&-536870913;if(K!==S.lane?(Ke&K)===K:(In&K)===K){var x=S.revertLane;if(x===0)k!==null&&(k=k.next={lane:0,revertLane:0,gesture:null,action:S.action,hasEagerState:S.hasEagerState,eagerState:S.eagerState,next:null}),K===Ut&&(T=!0);else if((In&x)===x){S=S.next,x===Ut&&(T=!0);continue}else K={lane:0,revertLane:S.revertLane,gesture:null,action:S.action,hasEagerState:S.hasEagerState,eagerState:S.eagerState,next:null},k===null?(m=k=K,c=r):k=k.next=K,Ce.lanes|=x,ht|=x;K=S.action,Pt&&n(r,K),r=S.hasEagerState?S.eagerState:n(r,K)}else x={lane:K,revertLane:S.revertLane,gesture:S.gesture,action:S.action,hasEagerState:S.hasEagerState,eagerState:S.eagerState,next:null},k===null?(m=k=x,c=r):k=k.next=x,Ce.lanes|=K,ht|=K;S=S.next}while(S!==null&&S!==a);if(k===null?c=r:k.next=m,!qa(r,e.memoizedState)&&(da=!0,T&&(n=vi,n!==null)))throw n;e.memoizedState=r,e.baseState=c,e.baseQueue=k,t.lastRenderedState=r}return i===null&&(t.lanes=0),[e.memoizedState,t.dispatch]}function Io(e){var a=ra(),n=a.queue;if(n===null)throw Error(d(311));n.lastRenderedReducer=e;var t=n.dispatch,i=n.pending,r=a.memoizedState;if(i!==null){n.pending=null;var c=i=i.next;do r=e(r,c.action),c=c.next;while(c!==i);qa(r,a.memoizedState)||(da=!0),a.memoizedState=r,a.baseQueue===null&&(a.baseState=r),n.lastRenderedState=r}return[r,t]}function Vm(e,a,n){var t=Ce,i=ra(),r=Ne;if(r){if(n===void 0)throw Error(d(407));n=n()}else n=a();var c=!qa((Fe||i).memoizedState,n);if(c&&(i.memoizedState=n,da=!0),i=i.queue,Qo(Im.bind(null,t,i,e),[e]),e=i.getSnapshot!==a||c||ua!==null&&(ua.memoizedState.tag&1)!==0,_i(e?9:8,{destroy:void 0},Pm.bind(null,t,i,n,a),null),e){if(t.flags|=2048,Xe===null)throw Error(d(349));r||(In&127)!==0||qm(t,a,n)}return n}function qm(e,a,n){e.flags|=16384,e={getSnapshot:a,value:n},a=Ce.updateQueue,a===null?(a=Dl(),Ce.updateQueue=a,a.stores=[e]):(n=a.stores,n===null?a.stores=[e]:n.push(e))}function Pm(e,a,n,t){a.value=n,a.getSnapshot=t,Fm(a)&&Xm(e)}function Im(e,a,n){return n(function(){Fm(a)&&Xm(e)})}function Fm(e){var a=e.getSnapshot;e=e.value;try{var n=a();return!qa(e,n)}catch{return!0}}function Xm(e){var a=Ot(e,2);a!==null&&Ga(a,e,2)}function Fo(e){var a=La();if(typeof e=="function"){var n=e;if(e=n(),Pt){et(!0);try{n()}finally{et(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fn,lastRenderedState:e},a}function Qm(e,a,n,t){return e.baseState=n,Po(e,Fe,typeof t=="function"?t:Fn)}function B0(e,a,n,t,i){if(Yl(e))throw Error(d(485));if(e=a.action,e!==null){var r={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(c){r.listeners.push(c)}};ee.T!==null?n(!0):r.isTransition=!1,t(r),n=a.pending,n===null?(r.next=a.pending=r,Wm(a,r)):(r.next=n.next,a.pending=n.next=r)}}function Wm(e,a){var n=a.action,t=a.payload,i=e.state;if(a.isTransition){var r=ee.T,c={};c.types=r!==null?r.types:null,ee.T=c;try{var m=n(i,t),k=ee.S;k!==null&&k(c,m),Jm(e,a,m)}catch(S){Xo(e,a,S)}finally{r!==null&&c.types!==null&&(r.types=c.types),ee.T=r}}else try{r=n(i,t),Jm(e,a,r)}catch(S){Xo(e,a,S)}}function Jm(e,a,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(t){$m(e,a,t)},function(t){return Xo(e,a,t)}):$m(e,a,n)}function $m(e,a,n){a.status="fulfilled",a.value=n,Zm(a),e.state=n,a=e.pending,a!==null&&(n=a.next,n===a?e.pending=null:(n=n.next,a.next=n,Wm(e,n)))}function Xo(e,a,n){var t=e.pending;if(e.pending=null,t!==null){t=t.next;do a.status="rejected",a.reason=n,Zm(a),a=a.next;while(a!==t)}e.action=null}function Zm(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function ey(e,a){return a}function ay(e,a){if(Ne){var n=Xe.formState;if(n!==null){e:{var t=Ce;if(Ne){if(We){a:{for(var i=We,r=ln;i.nodeType!==8;){if(!r){i=null;break a}if(i=on(i.nextSibling),i===null){i=null;break a}}r=i.data,i=r==="F!"||r==="F"?i:null}if(i){We=on(i.nextSibling),t=i.data==="F!";break e}}rt(t)}t=!1}t&&(a=n[0])}}return n=La(),n.memoizedState=n.baseState=a,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ey,lastRenderedState:a},n.queue=t,n=vy.bind(null,Ce,t),t.dispatch=n,t=Fo(!1),r=eu.bind(null,Ce,!1,t.queue),t=La(),i={state:a,dispatch:null,action:e,pending:null},t.queue=i,n=B0.bind(null,Ce,i,r,n),i.dispatch=n,t.memoizedState=e,[a,n,!1]}function ny(e){var a=ra();return ty(a,Fe,e)}function ty(e,a,n){if(a=Po(e,a,ey)[0],e=Hl(Fn)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var t=Ar(a)}catch(c){throw c===xi?Tl:c}else t=a;a=ra();var i=a.queue,r=i.dispatch;return n!==a.memoizedState&&(Ce.flags|=2048,_i(9,{destroy:void 0},E0.bind(null,i,n),null)),[t,r,e]}function E0(e,a){e.action=a}function iy(e){var a=ra(),n=Fe;if(n!==null)return ty(a,n,e);ra(),a=a.memoizedState,n=ra();var t=n.queue.dispatch;return n.memoizedState=e,[a,t,!1]}function _i(e,a,n,t){return e={tag:e,create:n,deps:t,inst:a,next:null},a=Ce.updateQueue,a===null&&(a=Dl(),Ce.updateQueue=a),n=a.lastEffect,n===null?a.lastEffect=e.next=e:(t=n.next,n.next=e,e.next=t,a.lastEffect=e),e}function ry(){return ra().memoizedState}function Ul(e,a,n,t){var i=La();Ce.flags|=e,i.memoizedState=_i(1|a,{destroy:void 0},n,t===void 0?null:t)}function Gl(e,a,n,t){var i=ra();t=t===void 0?null:t;var r=i.memoizedState.inst;Fe!==null&&t!==null&&Ho(t,Fe.memoizedState.deps)?i.memoizedState=_i(a,r,n,t):(Ce.flags|=e,i.memoizedState=_i(1|a,r,n,t))}function ly(e,a){Ul(8390656,8,e,a)}function Qo(e,a){Gl(2048,8,e,a)}function L0(e){Ce.flags|=4;var a=Ce.updateQueue;if(a===null)a=Dl(),Ce.updateQueue=a,a.events=[e];else{var n=a.events;n===null?a.events=[e]:n.push(e)}}function sy(e){var a=ra().memoizedState;return L0({ref:a,nextImpl:e}),function(){if((Ge&2)!==0)throw Error(d(440));return a.impl.apply(void 0,arguments)}}function oy(e,a){return Gl(4,2,e,a)}function uy(e,a){return Gl(4,4,e,a)}function dy(e,a){if(typeof a=="function"){e=e();var n=a(e);return function(){typeof n=="function"?n():a(null)}}if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function cy(e,a,n){n=n!=null?n.concat([e]):null,Gl(4,4,dy.bind(null,a,e),n)}function Wo(){}function my(e,a){var n=ra();a=a===void 0?null:a;var t=n.memoizedState;return a!==null&&Ho(a,t[1])?t[0]:(n.memoizedState=[e,a],e)}function yy(e,a){var n=ra();a=a===void 0?null:a;var t=n.memoizedState;if(a!==null&&Ho(a,t[1]))return t[0];if(t=e(),Pt){et(!0);try{e()}finally{et(!1)}}return n.memoizedState=[t,a],t}function Jo(e,a,n){return n===void 0||(In&1073741824)!==0&&(Ke&261930)===0?e.memoizedState=a:(e.memoizedState=n,e=Sp(),Ce.lanes|=e,ht|=e,n)}function py(e,a,n,t){return qa(n,a)?n:ct.current!==null?(e=Jo(e,n,t),qa(e,a)||(da=!0),e):(In&106)===0||(In&1073741824)!==0&&(Ke&261930)===0?(da=!0,e.memoizedState=n):(e=Sp(),Ce.lanes|=e,ht|=e,a)}function ky(e,a,n,t,i){var r=ce.p;ce.p=r!==0&&8>r?r:8;var c=ee.T,m={};m.types=c!==null?c.types:null,ee.T=m,eu(e,!1,a,n);try{var k=i(),S=ee.S;if(S!==null&&S(m,k),k!==null&&typeof k=="object"&&typeof k.then=="function"){var T=j0(k,t);_r(e,a,T,Qa(e))}else _r(e,a,t,Qa(e))}catch(K){_r(e,a,{then:function(){},status:"rejected",reason:K},Qa())}finally{ce.p=r,c!==null&&m.types!==null&&(c.types=m.types),ee.T=c}}function O0(){}function $o(e,a,n,t){if(e.tag!==5)throw Error(d(476));var i=fy(e).queue;ky(e,i,a,H,n===null?O0:function(){return hy(e),n(t)})}function fy(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:H,baseState:H,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fn,lastRenderedState:H},next:null};var n={};return a.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fn,lastRenderedState:n},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function hy(e){var a=fy(e);a.next===null&&(a=e.alternate.memoizedState),_r(e,a.next.queue,{},Qa())}function Zo(){return xa(qi)}function gy(){return ra().memoizedState}function by(){return ra().memoizedState}function K0(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var n=Qa();e=ut(n);var t=dt(a,e,n);t!==null&&(Ga(t,a,n),br(t,a,n)),a={cache:wo()},e.payload=a;return}a=a.return}}function M0(e,a,n){var t=Qa();n={lane:t,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Yl(e)?xy(a,n):(n=go(e,a,n,t),n!==null&&(Ga(n,e,t),zy(n,a,t)))}function vy(e,a,n){var t=Qa();_r(e,a,n,t)}function _r(e,a,n,t){var i={lane:t,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Yl(e))xy(a,i);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=a.lastRenderedReducer,r!==null))try{var c=a.lastRenderedState,m=r(c,n);if(i.hasEagerState=!0,i.eagerState=m,qa(m,c))return bl(e,a,i,0),Xe===null&&gl(),!1}catch{}finally{}if(n=go(e,a,i,t),n!==null)return Ga(n,e,t),zy(n,a,t),!0}return!1}function eu(e,a,n,t){if(t={lane:2,revertLane:qu(),gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},Yl(e)){if(a)throw Error(d(479))}else a=go(e,n,t,2),a!==null&&Ga(a,e,2)}function Yl(e){var a=e.alternate;return e===Ce||a!==null&&a===Ce}function xy(e,a){Si=Kl=!0;var n=e.pending;n===null?a.next=a:(a.next=n.next,n.next=a),e.pending=a}function zy(e,a,n){if((n&4194048)!==0){var t=a.lanes;t&=e.pendingLanes,n|=t,a.lanes=n,Sc(e,n)}}var Vl={readContext:xa,use:Rl,useCallback:aa,useContext:aa,useEffect:aa,useImperativeHandle:aa,useLayoutEffect:aa,useInsertionEffect:aa,useMemo:aa,useReducer:aa,useRef:aa,useState:aa,useDebugValue:aa,useDeferredValue:aa,useTransition:aa,useSyncExternalStore:aa,useId:aa,useHostTransitionStatus:aa,useFormState:aa,useActionState:aa,useOptimistic:aa,useMemoCache:aa,useCacheRefresh:aa,useEffectEvent:aa},Sy={readContext:xa,use:Rl,useCallback:function(e,a){return La().memoizedState=[e,a===void 0?null:a],e},useContext:xa,useEffect:ly,useImperativeHandle:function(e,a,n){n=n!=null?n.concat([e]):null,Ul(4194308,4,dy.bind(null,a,e),n)},useLayoutEffect:function(e,a){return Ul(4194308,4,e,a)},useInsertionEffect:function(e,a){Ul(4,2,e,a)},useMemo:function(e,a){var n=La();a=a===void 0?null:a;var t=e();if(Pt){et(!0);try{e()}finally{et(!1)}}return n.memoizedState=[t,a],t},useReducer:function(e,a,n){var t=La();if(n!==void 0){var i=n(a);if(Pt){et(!0);try{n(a)}finally{et(!1)}}}else i=a;return t.memoizedState=t.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},t.queue=e,e=e.dispatch=M0.bind(null,Ce,e),[t.memoizedState,e]},useRef:function(e){var a=La();return e={current:e},a.memoizedState=e},useState:function(e){e=Fo(e);var a=e.queue,n=vy.bind(null,Ce,a);return a.dispatch=n,[e.memoizedState,n]},useDebugValue:Wo,useDeferredValue:function(e,a){var n=La();return Jo(n,e,a)},useTransition:function(){var e=Fo(!1);return e=ky.bind(null,Ce,e.queue,!0,!1),La().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,n){var t=Ce,i=La();if(Ne){if(n===void 0)throw Error(d(407));n=n()}else{if(n=a(),Xe===null)throw Error(d(349));(Ke&127)!==0||qm(t,a,n)}i.memoizedState=n;var r={value:n,getSnapshot:a};return i.queue=r,ly(Im.bind(null,t,r,e),[e]),t.flags|=2048,_i(9,{destroy:void 0},Pm.bind(null,t,r,n,a),null),n},useId:function(){var e=La(),a=Xe.identifierPrefix;if(Ne){var n=Sn,t=zn;n=(t&~(1<<32-Ya(t)-1)).toString(32)+n,a="_"+a+"R_"+n,n=Ml++,0<n&&(a+="H"+n.toString(32)),a+="_"}else n=T0++,a="_"+a+"r_"+n.toString(32)+"_";return e.memoizedState=a},useHostTransitionStatus:Zo,useFormState:ay,useActionState:ay,useOptimistic:function(e){var a=La();a.memoizedState=a.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=n,a=eu.bind(null,Ce,!0,n),n.dispatch=a,[e,a]},useMemoCache:qo,useCacheRefresh:function(){return La().memoizedState=K0.bind(null,Ce)},useEffectEvent:function(e){var a=La(),n={impl:e};return a.memoizedState=n,function(){if((Ge&2)!==0)throw Error(d(440));return n.impl.apply(void 0,arguments)}}},Ay={readContext:xa,use:Rl,useCallback:my,useContext:xa,useEffect:Qo,useImperativeHandle:cy,useInsertionEffect:oy,useLayoutEffect:uy,useMemo:yy,useReducer:Hl,useRef:ry,useState:function(){return Hl(Fn)},useDebugValue:Wo,useDeferredValue:function(e,a){var n=ra();return py(n,Fe.memoizedState,e,a)},useTransition:function(){var e=Hl(Fn)[0],a=ra().memoizedState;return[typeof e=="boolean"?e:Ar(e),a]},useSyncExternalStore:Vm,useId:gy,useHostTransitionStatus:Zo,useFormState:ny,useActionState:ny,useOptimistic:function(e,a){var n=ra();return Qm(n,Fe,e,a)},useMemoCache:qo,useCacheRefresh:by,useEffectEvent:sy},D0={readContext:xa,use:Rl,useCallback:my,useContext:xa,useEffect:Qo,useImperativeHandle:cy,useInsertionEffect:oy,useLayoutEffect:uy,useMemo:yy,useReducer:Io,useRef:ry,useState:function(){return Io(Fn)},useDebugValue:Wo,useDeferredValue:function(e,a){var n=ra();return Fe===null?Jo(n,e,a):py(n,Fe.memoizedState,e,a)},useTransition:function(){var e=Io(Fn)[0],a=ra().memoizedState;return[typeof e=="boolean"?e:Ar(e),a]},useSyncExternalStore:Vm,useId:gy,useHostTransitionStatus:Zo,useFormState:iy,useActionState:iy,useOptimistic:function(e,a){var n=ra();return Fe!==null?Qm(n,Fe,e,a):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:qo,useCacheRefresh:by,useEffectEvent:sy};function au(e,a,n,t){a=e.memoizedState,n=n(t,a),n=n==null?a:I({},a,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var nu={enqueueSetState:function(e,a,n){e=e._reactInternals;var t=Qa(),i=ut(t);i.payload=a,n!=null&&(i.callback=n),a=dt(e,i,t),a!==null&&(Ga(a,e,t),br(a,e,t))},enqueueReplaceState:function(e,a,n){e=e._reactInternals;var t=Qa(),i=ut(t);i.tag=1,i.payload=a,n!=null&&(i.callback=n),a=dt(e,i,t),a!==null&&(Ga(a,e,t),br(a,e,t))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var n=Qa(),t=ut(n);t.tag=2,a!=null&&(t.callback=a),a=dt(e,t,n),a!==null&&(Ga(a,e,n),br(a,e,n))}};function _y(e,a,n,t,i,r,c){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(t,r,c):a.prototype&&a.prototype.isPureReactComponent?!cr(n,t)||!cr(i,r):!0}function Cy(e,a,n,t){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(n,t),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(n,t),a.state!==e&&nu.enqueueReplaceState(a,a.state,null)}function It(e,a){var n=a;if("ref"in a){n={};for(var t in a)t!=="ref"&&(n[t]=a[t])}if(e=e.defaultProps){n===a&&(n=I({},n));for(var i in e)n[i]===void 0&&(n[i]=e[i])}return n}function wy(e){hl(e)}function jy(e){console.error(e)}function Ty(e){hl(e)}function ql(e,a){try{var n=e.onUncaughtError;n(a.value,{componentStack:a.stack})}catch(t){setTimeout(function(){throw t})}}function Ny(e,a,n){try{var t=e.onCaughtError;t(n.value,{componentStack:n.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function tu(e,a,n){return n=ut(n),n.tag=3,n.payload={element:null},n.callback=function(){ql(e,a)},n}function By(e){return e=ut(e),e.tag=3,e}function Ey(e,a,n,t){var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=t.value;e.payload=function(){return i(r)},e.callback=function(){Ny(a,n,t)}}var c=n.stateNode;c!==null&&typeof c.componentDidCatch=="function"&&(e.callback=function(){Ny(a,n,t),typeof i!="function"&&(gt===null?gt=new Set([this]):gt.add(this));var m=t.stack;this.componentDidCatch(t.value,{componentStack:m!==null?m:""})})}function R0(e,a,n,t,i){if(n.flags|=32768,t!==null&&typeof t=="object"&&typeof t.then=="function"){if(a=n.alternate,a!==null&&Rt(a,n,i,!0),n=za.current,n!==null){switch(n.tag){case 31:case 13:case 19:return ja===null?cs():n.alternate===null&&na===0&&(na=3),n.flags&=-257,n.flags|=65536,n.lanes=i,t===Nl?n.flags|=16384:(a=n.updateQueue,a===null?n.updateQueue=new Set([t]):a.add(t),Gu(e,t,i)),!1;case 22:return n.flags|=65536,t===Nl?n.flags|=16384:(a=n.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([t])},n.updateQueue=a):(n=a.retryQueue,n===null?a.retryQueue=new Set([t]):n.add(t)),Gu(e,t,i)),!1}throw Error(d(435,n.tag))}return Gu(e,t,i),cs(),!1}if(Ne)return a=za.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=i,t!==So&&(e=Error(d(422),{cause:t}),pr(nn(e,n)))):(t!==So&&(a=Error(d(423),{cause:t}),pr(nn(a,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,t=nn(t,n),i=tu(e.stateNode,t,i),Lo(e,i),na!==4&&(na=2)),!1;var r=Error(d(520),{cause:t});if(r=nn(r,n),Lr===null?Lr=[r]:Lr.push(r),na!==4&&(na=2),a===null)return!0;t=nn(t,n),n=a;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=tu(n.stateNode,t,e),Lo(n,e),!1;case 1:if(a=n.type,r=n.stateNode,(n.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(gt===null||!gt.has(r))))return n.flags|=65536,i&=-i,n.lanes|=i,i=By(i),Ey(i,e,n,t),Lo(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var iu=Error(d(461)),da=!1;function ka(e,a,n,t){a.child=e===null?Mm(a,null,n,t):qt(a,e.child,n,t)}function Ly(e,a,n,t,i){n=n.render;var r=a.ref;if("ref"in t){var c={};for(var m in t)m!=="ref"&&(c[m]=t[m])}else c=t;return Ht(a),t=Uo(e,a,n,c,r,i),m=Go(),e!==null&&!da?(Yo(e,a,i),Xn(e,a,i)):(Ne&&m&&Sl(a),a.flags|=1,ka(e,a,t,i),a.child)}function Oy(e,a,n,t,i){if(e===null){var r=n.type;return typeof r=="function"&&!bo(r)&&r.defaultProps===void 0&&n.compare===null?(a.tag=15,a.type=r,Ky(e,a,r,t,i)):(e=xl(n.type,null,t,a,a.mode,i),e.ref=a.ref,e.return=a,a.child=e)}if(r=e.child,!mu(e,i)){var c=r.memoizedProps;if(n=n.compare,n=n!==null?n:cr,n(c,t)&&e.ref===a.ref)return Xn(e,a,i)}return a.flags|=1,e=Yn(r,t),e.ref=a.ref,e.return=a,a.child=e}function Ky(e,a,n,t,i){if(e!==null){var r=e.memoizedProps;if(cr(r,t)&&e.ref===a.ref)if(da=!1,a.pendingProps=t=r,mu(e,i))(e.flags&131072)!==0&&(da=!0);else return a.lanes=e.lanes,Xn(e,a,i)}return ru(e,a,n,t,i)}function My(e,a,n,t){var i=t.children,r=e!==null?e.memoizedState:null;if(e===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.mode==="hidden"){if((a.flags&128)!==0){if(r=r!==null?r.baseLanes|n:n,e!==null){for(t=a.child=e.child,i=0;t!==null;)i=i|t.lanes|t.childLanes,t=t.sibling;t=i&~r}else t=0,a.child=null;return Dy(e,a,r,n,t)}if((n&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&jl(a,r!==null?r.cachePool:null),r!==null?Hm(a,r):Ko(),Um(a);else return t=a.lanes=536870912,Dy(e,a,r!==null?r.baseLanes|n:n,n,t)}else r!==null?(jl(a,r.cachePool),Hm(a,r),yt(),a.memoizedState=null):(e!==null&&jl(a,null),Ko(),yt());return ka(e,a,i,n),a.child}function Cr(e,a){return e!==null&&e.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function Dy(e,a,n,t,i){var r=To();return r=r===null?null:{parent:oa._currentValue,pool:r},a.memoizedState={baseLanes:n,cachePool:r},e!==null&&jl(a,null),Ko(),Um(a),e!==null&&Rt(e,a,t,!0),a.childLanes=i,null}function Pl(e,a){return a=Il({mode:a.mode,children:a.children},e.mode),a.ref=e.ref,e.child=a,a.return=e,a}function Ry(e,a,n){return qt(a,e.child,null,n),e=Pl(a,a.pendingProps),e.flags|=2,Pa(a),a.memoizedState=null,e}function H0(e,a,n){var t=a.pendingProps,i=(a.flags&128)!==0;if(a.flags&=-129,e===null){if(Ne){if(t.mode==="hidden")return e=Pl(a,t),a.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Cr(null,e);if(Do(a),(e=We)?(e=dk(e,ln),e=e!==null&&e.data==="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:tt!==null?{id:zn,overflow:Sn}:null,retryLane:536870912,hydrationErrors:null},n=xm(e),n.return=a,a.child=n,ha=a,We=null)):e=null,e===null)throw rt(a);return a.lanes=536870912,null}return Pl(a,t)}var r=e.memoizedState;if(r!==null){var c=r.dehydrated;if(Do(a),i)if(a.flags&256)a.flags&=-257,a=Ry(e,a,n);else if(a.memoizedState!==null)a.child=e.child,a.flags|=128,a=null;else throw Error(d(558));else if(da||Rt(e,a,n,!1),i=(n&e.childLanes)!==0,da||i){if(ct.current===null){if(t=Xe,t!==null&&(c=Ac(t,n),c!==0&&c!==r.retryLane))throw r.retryLane=c,Ot(e,c),Ga(t,e,c),iu;cs()}a=Ry(e,a,n)}else e=r.treeContext,We=on(c.nextSibling),ha=a,Ne=!0,it=null,ln=!1,e!==null&&Am(a,e),a=Pl(a,t),a.flags|=134221824;return a}return e=Yn(e.child,{mode:t.mode,children:t.children}),e.ref=a.ref,a.child=e,e.return=a,e}function Ci(e,a){var n=a.ref;if(n===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(d(284));(e===null||e.ref!==n)&&(a.flags|=4194816)}}function ru(e,a,n,t,i){return Ht(a),n=Uo(e,a,n,t,void 0,i),t=Go(),e!==null&&!da?(Yo(e,a,i),Xn(e,a,i)):(Ne&&t&&Sl(a),a.flags|=1,ka(e,a,n,i),a.child)}function Hy(e,a,n,t,i,r){return Ht(a),a.updateQueue=null,n=Ym(a,t,n,i),Gm(e),t=Go(),e!==null&&!da?(Yo(e,a,r),Xn(e,a,r)):(Ne&&t&&Sl(a),a.flags|=1,ka(e,a,n,r),a.child)}function Uy(e,a,n,t,i){if(Ht(a),a.stateNode===null){var r=fi,c=n.contextType;typeof c=="object"&&c!==null&&(r=xa(c)),r=new n(t,r),a.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=nu,a.stateNode=r,r._reactInternals=a,r=a.stateNode,r.props=t,r.state=a.memoizedState,r.refs={},Bo(a),c=n.contextType,r.context=typeof c=="object"&&c!==null?xa(c):fi,r.state=a.memoizedState,c=n.getDerivedStateFromProps,typeof c=="function"&&(au(a,n,c,t),r.state=a.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(c=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),c!==r.state&&nu.enqueueReplaceState(r,r.state,null),xr(a,t,r,i),vr(),r.state=a.memoizedState),typeof r.componentDidMount=="function"&&(a.flags|=4194308),t=!0}else if(e===null){r=a.stateNode;var m=a.memoizedProps,k=It(n,m);r.props=k;var S=r.context,T=n.contextType;c=fi,typeof T=="object"&&T!==null&&(c=xa(T));var K=n.getDerivedStateFromProps;T=typeof K=="function"||typeof r.getSnapshotBeforeUpdate=="function",m=a.pendingProps!==m,T||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(m||S!==c)&&Cy(a,r,t,c),ot=!1;var x=a.memoizedState;r.state=x,xr(a,t,r,i),vr(),S=a.memoizedState,m||x!==S||ot?(typeof K=="function"&&(au(a,n,K,t),S=a.memoizedState),(k=ot||_y(a,n,k,t,x,S,c))?(T||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(a.flags|=4194308)):(typeof r.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=t,a.memoizedState=S),r.props=t,r.state=S,r.context=c,t=k):(typeof r.componentDidMount=="function"&&(a.flags|=4194308),t=!1)}else{r=a.stateNode,Eo(e,a),c=a.memoizedProps,T=It(n,c),r.props=T,K=a.pendingProps,x=r.context,S=n.contextType,k=fi,typeof S=="object"&&S!==null&&(k=xa(S)),m=n.getDerivedStateFromProps,(S=typeof m=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(c!==K||x!==k)&&Cy(a,r,t,k),ot=!1,x=a.memoizedState,r.state=x,xr(a,t,r,i),vr();var w=a.memoizedState;c!==K||x!==w||ot||e!==null&&e.dependencies!==null&&Cl(e.dependencies)?(typeof m=="function"&&(au(a,n,m,t),w=a.memoizedState),(T=ot||_y(a,n,T,t,x,w,k)||e!==null&&e.dependencies!==null&&Cl(e.dependencies))?(S||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(t,w,k),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(t,w,k)),typeof r.componentDidUpdate=="function"&&(a.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof r.componentDidUpdate!="function"||c===e.memoizedProps&&x===e.memoizedState||(a.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&x===e.memoizedState||(a.flags|=1024),a.memoizedProps=t,a.memoizedState=w),r.props=t,r.state=w,r.context=k,t=T):(typeof r.componentDidUpdate!="function"||c===e.memoizedProps&&x===e.memoizedState||(a.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&x===e.memoizedState||(a.flags|=1024),t=!1)}return r=t,Ci(e,a),t=(a.flags&128)!==0,r||t?(r=a.stateNode,n=t&&typeof n.getDerivedStateFromError!="function"?null:r.render(),a.flags|=1,e!==null&&t?(a.child=qt(a,e.child,null,i),a.child=qt(a,null,n,i)):ka(e,a,n,i),a.memoizedState=r.state,e=a.child):e=Xn(e,a,i),e}function Gy(e,a,n,t){return Mt(),a.flags|=256,ka(e,a,n,t),a.child}var lu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function su(e){return{baseLanes:e,cachePool:Nm()}}function ou(e,a,n){return e=e!==null?e.childLanes&~n:0,a&&(e|=Xa),e}function Yy(e,a,n){var t=a.pendingProps,i=!1,r=(a.flags&128)!==0,c;if((c=r)||(c=e!==null&&e.memoizedState===null?!1:(Sa.current&2)!==0),c&&(i=!0,a.flags&=-129),c=(a.flags&32)!==0,a.flags&=-33,e===null){if(Ne){if(i?mt(a):yt(),(e=We)?(e=dk(e,ln),e=e!==null&&e.data!=="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:tt!==null?{id:zn,overflow:Sn}:null,retryLane:536870912,hydrationErrors:null},n=xm(e),n.return=a,a.child=n,ha=a,We=null)):e=null,e===null)throw rt(a);return sd(e)?a.lanes=32:a.lanes=536870912,null}return r=t.children,t=t.fallback,i?(yt(),i=a.mode,r=Il({mode:"hidden",children:r},i),t=Kt(t,i,n,null),r.return=a,t.return=a,r.sibling=t,a.child=r,t=a.child,t.memoizedState=su(n),t.childLanes=ou(e,c,n),a.memoizedState=lu,Cr(null,t)):(mt(a),uu(a,r))}var m=e.memoizedState;if(m!==null){var k=m.dehydrated;if(k!==null)return U0(e,a,r,c,t,k,m,n)}return i?(yt(),i=t.fallback,r=a.mode,m=e.child,k=m.sibling,t=Yn(m,{mode:"hidden",children:t.children}),t.subtreeFlags=m.subtreeFlags&1206910976,k!==null?i=Yn(k,i):(i=Kt(i,r,n,null),i.flags|=2),i.return=a,t.return=a,t.sibling=i,a.child=t,Cr(null,t),t=a.child,i=e.child.memoizedState,i===null?i=su(n):(r=i.cachePool,r!==null?(m=oa._currentValue,r=r.parent!==m?{parent:m,pool:m}:r):r=Nm(),i={baseLanes:i.baseLanes|n,cachePool:r}),t.memoizedState=i,t.childLanes=ou(e,c,n),a.memoizedState=lu,Cr(e.child,t)):(mt(a),n=e.child,e=n.sibling,n=Yn(n,{mode:"visible",children:t.children}),n.return=a,n.sibling=null,e!==null&&(c=a.deletions,c===null?(a.deletions=[e],a.flags|=16):c.push(e)),a.child=n,a.memoizedState=null,n)}function uu(e,a){return a=Il({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function Il(e,a){return e=Da(22,e,null,a),e.lanes=0,e}function Fl(e,a,n){return qt(a,e.child,null,n),e=uu(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function U0(e,a,n,t,i,r,c,m){if(n)return a.flags&256?(mt(a),a.flags&=-257,Fl(e,a,m)):a.memoizedState!==null?(yt(),a.child=e.child,a.flags|=128,null):(yt(),r=i.fallback,c=a.mode,i=Il({mode:"visible",children:i.children},c),r=Kt(r,c,m,null),r.flags|=2,i.return=a,r.return=a,i.sibling=r,a.child=i,qt(a,e.child,null,m),i=a.child,i.memoizedState=su(m),i.childLanes=ou(e,t,m),a.memoizedState=lu,Cr(null,i));if(mt(a),sd(r)){if(t=r.nextSibling&&r.nextSibling.dataset,t)var k=t.dgst;return t=k,t!==""&&(i=Error(d(419)),i.stack="",i.digest=t,pr({value:i,source:null,stack:null})),Fl(e,a,m)}if(da||Rt(e,a,m,!1),t=(m&e.childLanes)!==0,da||t){if(ct.current!==null)return Fl(e,a,m);if(t=Xe,t!==null&&(i=Ac(t,m),i!==0&&i!==c.retryLane))throw c.retryLane=i,Ot(e,i),Ga(t,e,i),iu;return ld(r)||cs(),Fl(e,a,m)}return ld(r)?(a.flags|=192,a.child=e.child,null):(e=c.treeContext,We=on(r.nextSibling),ha=a,Ne=!0,it=null,ln=!1,e!==null&&Am(a,e),a=uu(a,i.children),a.flags|=134221824,a)}function Vy(e,a,n){e.lanes|=a;var t=e.alternate;t!==null&&(t.lanes|=a),_l(e.return,a,n)}function qy(e){for(var a=null;e!==null;){var n=e.alternate;n!==null&&Ol(n)===null&&(a=e),e=e.sibling}return a}function Xl(e,a,n,t,i,r){var c=e.memoizedState;c===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:t,tail:n,tailMode:i,treeForkCount:r}:(c.isBackwards=a,c.rendering=null,c.renderingStartTime=0,c.last=t,c.tail=n,c.tailMode=i,c.treeForkCount=r)}function du(e){var a=e.child;for(e.child=null;a!==null;){var n=a.sibling;a.sibling=e.child,e.child=a,a=n}}function cu(e,a,n){var t=a.pendingProps,i=t.revealOrder,r=t.tail;t=t.children;var c=Sa.current;if(a.flags&128)return zr(a,c),null;var m=(c&2)!==0;if(m?(c=c&1|2,a.flags|=128):c&=1,zr(a,c),i==="backwards"&&e!==null?(du(e),ka(e,a,t,n),du(e)):ka(e,a,t,n),t=Ne?yr:0,!m&&e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Vy(e,n,a);else if(e.tag===19)Vy(e,n,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"backwards":n=qy(a.child),n===null?(i=a.child,a.child=null):(i=n.sibling,n.sibling=null,du(a)),Xl(a,!0,i,null,r,t);break;case"unstable_legacy-backwards":for(n=null,i=a.child,a.child=null;i!==null;){if(e=i.alternate,e!==null&&Ol(e)===null){a.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Xl(a,!0,n,null,r,t);break;case"together":Xl(a,!1,null,null,void 0,t);break;case"independent":a.memoizedState=null;break;default:n=qy(a.child),n===null?(i=a.child,a.child=null):(i=n.sibling,n.sibling=null),Xl(a,!1,i,n,r,t)}return a.child}function Py(e,a,n){var t=a.pendingProps;return lt(a,a.type,t.value),ka(e,a,t.children,n),a.child}function Xn(e,a,n){if(e!==null&&(a.dependencies=e.dependencies),ht|=a.lanes,(n&a.childLanes)===0)if(e!==null){if(Rt(e,a,n,!1),(n&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(d(153));if(a.child!==null){for(e=a.child,n=Yn(e,e.pendingProps),a.child=n,n.return=a;e.sibling!==null;)e=e.sibling,n=n.sibling=Yn(e,e.pendingProps),n.return=a;n.sibling=null}return a.child}function mu(e,a){return(e.lanes&a)!==0?!0:(e=e.dependencies,!!(e!==null&&Cl(e)))}function G0(e,a,n){switch(a.tag){case 3:cn(a,a.stateNode.containerInfo),lt(a,oa,e.memoizedState.cache),Mt();break;case 27:case 5:Za(a);break;case 4:cn(a,a.stateNode.containerInfo);break;case 10:lt(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,Do(a),null;break;case 13:var t=a.memoizedState;if(t!==null){if(t.dehydrated!==null)return mt(a),a.flags|=128,null;t=Rt(e,a,n,!1);var i=a.child.childLanes;return t||(n&i)!==0?Yy(e,a,n):(mt(a),e=Xn(e,a,n),e!==null?e.sibling:null)}mt(a);break;case 19:if(a.flags&128)return cu(e,a,n);if(i=(e.flags&128)!==0,t=(n&a.childLanes)!==0,t||(Rt(e,a,n,!1),t=(n&a.childLanes)!==0),i){if(t)return cu(e,a,n);a.flags|=128}if(i=a.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),zr(a,Sa.current),t)break;return null;case 22:return a.lanes=0,My(e,a,n,a.pendingProps);case 24:lt(a,oa,e.memoizedState.cache)}return Xn(e,a,n)}function Iy(e,a,n){if(e!==null)if(e.memoizedProps!==a.pendingProps)da=!0;else{if(!mu(e,n)&&(a.flags&128)===0)return da=!1,G0(e,a,n);da=(e.flags&131072)!==0}else da=!1,Ne&&(a.flags&1048576)!==0&&Sm(a,yr,a.index);switch(a.lanes=0,a.tag){case 16:e:{var t=a.pendingProps;if(e=Yt(a.elementType),a.type=e,typeof e=="function")bo(e)?(t=It(e,t),a.tag=1,a=Uy(null,a,e,t,n)):(a.tag=0,a=ru(null,a,e,t,n));else{if(e!=null){var i=e.$$typeof;if(i===P){a.tag=11,a=Ly(null,a,e,t,n);break e}else if(i===ze){a.tag=14,a=Oy(null,a,e,t,n);break e}else if(i===je){a.tag=10,a.type=e,a=Py(null,a,n);break e}}throw a=ie(e)||e,Error(d(306,a,""))}}return a;case 0:return ru(e,a,a.type,a.pendingProps,n);case 1:return t=a.type,i=It(t,a.pendingProps),Uy(e,a,t,i,n);case 3:e:{if(cn(a,a.stateNode.containerInfo),e===null)throw Error(d(387));t=a.pendingProps;var r=a.memoizedState;i=r.element,Eo(e,a),xr(a,t,null,n);var c=a.memoizedState;if(t=c.cache,lt(a,oa,t),t!==r.cache&&Co(a,[oa],n,!0),vr(),t=c.element,r.isDehydrated)if(r={element:t,isDehydrated:!1,cache:c.cache},a.updateQueue.baseState=r,a.memoizedState=r,a.flags&256){a=Gy(e,a,t,n);break e}else if(t!==i){i=nn(Error(d(424)),a),pr(i),a=Gy(e,a,t,n);break e}else{switch(e=a.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(We=on(e.firstChild),ha=a,Ne=!0,it=null,ln=!0,n=Mm(a,null,t,n),a.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(Mt(),t===i){a=Xn(e,a,n);break e}ka(e,a,t,n)}a=a.child}return a;case 26:return Ci(e,a),e===null?(n=hk(a.type,null,a.pendingProps,null))?a.memoizedState=n:Ne||(a.stateNode=Wp(a.type,a.pendingProps,ia.current,a)):a.memoizedState=hk(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return Za(a),e===null&&Ne&&(t=a.stateNode=yk(a.type,a.pendingProps,ia.current),ha=a,ln=!0,i=We,xt(a.type)?(od=i,We=on(t.firstChild)):We=i),ka(e,a,a.pendingProps.children,n),Ci(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&Ne&&((i=t=We)&&(t=Kg(t,a.type,a.pendingProps,ln),t!==null?(a.stateNode=t,ha=a,We=on(t.firstChild),ln=!1,i=!0):i=!1),i||rt(a)),Za(a),i=a.type,r=a.pendingProps,c=e!==null?e.memoizedProps:null,t=r.children,Zu(i,r)?t=null:c!==null&&Zu(i,c)&&(a.flags|=32),a.memoizedState!==null&&(i=Uo(e,a,N0,null,null,n),qi._currentValue=i),Ci(e,a),ka(e,a,t,n),a.child;case 6:return e===null&&Ne&&((e=n=We)&&(n=Mg(n,a.pendingProps,ln),n!==null?(a.stateNode=n,ha=a,We=null,e=!0):e=!1),e||rt(a)),null;case 13:return Yy(e,a,n);case 4:return cn(a,a.stateNode.containerInfo),t=a.pendingProps,e===null?a.child=qt(a,null,t,n):ka(e,a,t,n),a.child;case 11:return Ly(e,a,a.type,a.pendingProps,n);case 7:return t=a.pendingProps,Ci(e,a),ka(e,a,t,n),a.child;case 8:return ka(e,a,a.pendingProps.children,n),a.child;case 12:return ka(e,a,a.pendingProps.children,n),a.child;case 10:return Py(e,a,n);case 9:return i=a.type._context,t=a.pendingProps.children,Ht(a),i=xa(i),t=t(i),a.flags|=1,ka(e,a,t,n),a.child;case 14:return Oy(e,a,a.type,a.pendingProps,n);case 15:return Ky(e,a,a.type,a.pendingProps,n);case 19:return cu(e,a,n);case 31:return H0(e,a,n);case 22:return My(e,a,n,a.pendingProps);case 24:return Ht(a),t=xa(oa),e===null?(i=To(),i===null&&(i=Xe,r=wo(),i.pooledCache=r,r.refCount++,r!==null&&(i.pooledCacheLanes|=n),i=r),a.memoizedState={parent:t,cache:i},Bo(a),lt(a,oa,i)):((e.lanes&n)!==0&&(Eo(e,a),xr(a,null,null,n),vr()),i=e.memoizedState,r=a.memoizedState,i.parent!==t?(i={parent:t,cache:t},a.memoizedState=i,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=i),lt(a,oa,t)):(t=r.cache,lt(a,oa,t),t!==i.cache&&Co(a,[oa],n,!0))),ka(e,a,a.pendingProps.children,n),a.child;case 30:return a.stateNode===null&&(a.stateNode={autoName:null,paired:null,clones:null,ref:null}),t=a.pendingProps,t.name!=null&&t.name!=="auto"?a.flags|=e===null?18882560:18874368:Ne&&Sl(a),e!==null&&e.memoizedProps.name!==t.name?a.flags|=4194816:Ci(e,a),ka(e,a,t.children,n),a.child;case 29:throw a.pendingProps}throw Error(d(156,a.tag))}function Qn(e){e.flags|=4}function yu(e,a,n,t,i){var r;if((r=(e.mode&32)!==0)&&(r=n===null?xk(a,t):xk(a,t)&&(t.src!==n.src||t.srcSet!==n.srcSet)),r){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(wp())e.flags|=8192;else throw Vt=Nl,No}else e.flags&=-16777217}function Fy(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!zk(a))if(wp())e.flags|=8192;else throw Vt=Nl,No}function Ql(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?xc():536870912,e.lanes|=a,Bi|=a)}function wr(e,a){if(!Ne)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:t.sibling=null;break;default:for(a=e.tail,n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e.tail=null:n.sibling=null}}function Je(e){var a=e.alternate!==null&&e.alternate.child===e.child,n=0,t=0;if(a)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,t|=i.subtreeFlags&1206910976,t|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,t|=i.subtreeFlags,t|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=t,e.childLanes=n,a}function Y0(e,a,n){var t=a.pendingProps;switch(zo(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(a),null;case 1:return Je(a),null;case 3:return n=a.stateNode,t=null,e!==null&&(t=e.memoizedState.cache),a.memoizedState.cache!==t&&(a.flags|=2048),Pn(oa),mn(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(bi(a)?Qn(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,Ao())),Je(a),null;case 26:var i=a.type,r=a.memoizedState;return e===null?(Qn(a),r!==null?(Je(a),Fy(a,r)):(Je(a),yu(a,i,null,t,n))):r?r!==e.memoizedState?(Qn(a),Je(a),Fy(a,r)):(Je(a),a.flags&=-16777217):(e=e.memoizedProps,e!==t&&Qn(a),Je(a),yu(a,i,e,t,n)),null;case 27:if(ei(a),n=ia.current,i=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==t&&Qn(a);else{if(!t){if(a.stateNode===null)throw Error(d(166));return Je(a),a.subtreeFlags&=-33554433,null}e=ta.current,bi(a)?_m(a):(e=yk(i,t,n),a.stateNode=e,Qn(a))}return Je(a),a.subtreeFlags&=-33554433,null;case 5:if(ei(a),i=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==t&&Qn(a);else{if(!t){if(a.stateNode===null)throw Error(d(166));return Je(a),a.subtreeFlags&=-33554433,null}if(r=ta.current,bi(a))_m(a);else{var c=Rr(ia.current);switch(r){case 1:r=c.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:r=c.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":r=c.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":r=c.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":r=c.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof t.is=="string"?c.createElement("select",{is:t.is}):c.createElement("select"),t.multiple?r.multiple=!0:t.size&&(r.size=t.size);break;default:r=typeof t.is=="string"?c.createElement(i,{is:t.is}):c.createElement(i)}}r[va]=a,r[Ma]=t;e:for(c=a.child;c!==null;){if(c.tag===5||c.tag===6)r.appendChild(c.stateNode);else if(c.tag!==4&&c.tag!==27&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===a)break e;for(;c.sibling===null;){if(c.return===null||c.return===a)break e;c=c.return}c.sibling.return=c.return,c=c.sibling}a.stateNode=r;e:switch(_a(r,i,t),i){case"button":case"input":case"select":case"textarea":t=!!t.autoFocus;break e;case"img":t=!0;break e;default:t=!1}t&&Qn(a)}}return Je(a),a.subtreeFlags&=-33554433,yu(a,a.type,e===null?null:e.memoizedProps,a.pendingProps,n),null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==t&&Qn(a);else{if(typeof t!="string"&&a.stateNode===null)throw Error(d(166));if(e=ia.current,bi(a)){if(e=a.stateNode,n=a.memoizedProps,t=null,i=ha,i!==null)switch(i.tag){case 27:case 5:t=i.memoizedProps}e[va]=a,e=!!(e.nodeValue===n||t!==null&&t.suppressHydrationWarning===!0||Ip(e.nodeValue,n)),e||rt(a,!0)}else e=Rr(e).createTextNode(t),e[va]=a,a.stateNode=e}return Je(a),null;case 31:if(n=a.memoizedState,e===null||e.memoizedState!==null){if(t=bi(a),n!==null){if(e===null){if(!t)throw Error(d(318));if(e=a.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(557));e[va]=a}else Mt(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Je(a),e=!1}else n=Ao(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return a.flags&256?(Pa(a),a):(Pa(a),null);if((a.flags&128)!==0)throw Error(d(558))}return Je(a),null;case 13:if(t=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=bi(a),t!==null&&t.dehydrated!==null){if(e===null){if(!i)throw Error(d(318));if(i=a.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(d(317));i[va]=a}else Mt(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Je(a),i=!1}else i=Ao(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return a.flags&256?(Pa(a),a):(Pa(a),null)}return Pa(a),(a.flags&128)!==0?(a.lanes=n,a):(n=t!==null,e=e!==null&&e.memoizedState!==null,n&&(t=a.child,i=null,t.alternate!==null&&t.alternate.memoizedState!==null&&t.alternate.memoizedState.cachePool!==null&&(i=t.alternate.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==i&&(t.flags|=2048)),n!==e&&n&&(a.child.flags|=8192),Ql(a,a.updateQueue),Je(a),null);case 4:return mn(),e===null&&Xu(a.stateNode.containerInfo),a.flags|=67108864,Je(a),null;case 10:return Pn(a.type),Je(a),null;case 19:if(Ro(a),t=a.memoizedState,t===null)return Je(a),null;if(i=(a.flags&128)!==0,r=t.rendering,r===null)if(i)wr(t,!1);else{if(na!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(r=Ol(e),r!==null){for(a.flags|=128,wr(t,!1),e=r.updateQueue,a.updateQueue=e,Ql(a,e),a.subtreeFlags=0,e=n,n=a.child;n!==null;)vm(n,e),n=n.sibling;return zr(a,Sa.current&1|2),Ne&&Vn(a,t.treeForkCount),a.child}e=e.sibling}t.tail!==null&&pa()>ss&&(a.flags|=128,i=!0,wr(t,!1),a.lanes=4194304)}else{if(!i)if(e=Ol(r),e!==null){if(a.flags|=128,i=!0,e=e.updateQueue,a.updateQueue=e,Ql(a,e),wr(t,!0),t.tail===null&&t.tailMode!=="collapsed"&&t.tailMode!=="visible"&&!r.alternate&&!Ne)return Je(a),null}else 2*pa()-t.renderingStartTime>ss&&n!==536870912&&(a.flags|=128,i=!0,wr(t,!1),a.lanes=4194304);t.isBackwards?(r.sibling=a.child,a.child=r):(e=t.last,e!==null?e.sibling=r:a.child=r,t.last=r)}if(t.tail!==null){e=t.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return t.rendering=e,t.tail=e.sibling,t.renderingStartTime=pa(),e.sibling=null,r=Sa.current,r=i?r&1|2:r&1,t.tailMode==="visible"||t.tailMode==="collapsed"||!n||Ne?zr(a,r):(n=r,Te(za,a),Te(Sa,n),ja===null&&(ja=a)),Ne&&Vn(a,t.treeForkCount),e}return Je(a),null;case 22:case 23:return Pa(a),Mo(),t=a.memoizedState!==null,e!==null?e.memoizedState!==null!==t&&(a.flags|=8192):t&&(a.flags|=8192),t?(n&536870912)!==0&&(a.flags&128)===0&&(Je(a),a.subtreeFlags&6&&(a.flags|=8192)):Je(a),n=a.updateQueue,n!==null&&Ql(a,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),t=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(t=a.memoizedState.cachePool.pool),t!==n&&(a.flags|=2048),e!==null&&ge(Gt),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),a.memoizedState.cache!==n&&(a.flags|=2048),Pn(oa),Je(a),null;case 25:return null;case 30:return a.flags|=33554432,Je(a),null}throw Error(d(156,a.tag))}function V0(e,a){switch(zo(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return Pn(oa),mn(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return ei(a),null;case 31:if(a.memoizedState!==null){if(Pa(a),a.alternate===null)throw Error(d(340));Mt()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 13:if(Pa(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(d(340));Mt()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return Ro(a),e=a.flags,e&65536?(a.flags=e&-65537|128,e=a.memoizedState,e!==null&&(e.rendering=null,e.tail=null),a.flags|=4,a):null;case 4:return mn(),null;case 10:return Pn(a.type),null;case 22:case 23:return Pa(a),Mo(),e!==null&&ge(Gt),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return Pn(oa),null;case 25:return null;default:return null}}function Xy(e,a){switch(zo(a),a.tag){case 3:Pn(oa),mn();break;case 26:case 27:case 5:ei(a);break;case 4:mn();break;case 31:a.memoizedState!==null&&Pa(a);break;case 13:Pa(a);break;case 19:Ro(a);break;case 10:Pn(a.type);break;case 22:case 23:Pa(a),Mo(),e!==null&&ge(Gt);break;case 24:Pn(oa)}}function jr(e,a){try{var n=a.updateQueue,t=n!==null?n.lastEffect:null;if(t!==null){var i=t.next;n=i;do{if((n.tag&e)===e){t=void 0;var r=n.create,c=n.inst;t=r(),c.destroy=t}n=n.next}while(n!==i)}}catch(m){Pe(a,a.return,m)}}function pt(e,a,n){try{var t=a.updateQueue,i=t!==null?t.lastEffect:null;if(i!==null){var r=i.next;t=r;do{if((t.tag&e)===e){var c=t.inst,m=c.destroy;if(m!==void 0){c.destroy=void 0,i=a;var k=n,S=m;try{S()}catch(T){Pe(i,k,T)}}}t=t.next}while(t!==r)}}catch(T){Pe(a,a.return,T)}}function Qy(e){var a=e.updateQueue;if(a!==null){var n=e.stateNode;try{Rm(a,n)}catch(t){Pe(e,e.return,t)}}}function Wy(e,a,n){n.props=It(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(t){Pe(e,a,t)}}function An(e,a){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var t=e.stateNode;break;case 30:var i=e.stateNode,r=Un(e.memoizedProps,i);(i.ref===null||i.ref.name!==r)&&(i.ref=tk(r)),t=i.ref;break;case 7:if(e.stateNode===null){var c=new Wa(e);h(e.child,!1,Lg,c,void 0,void 0),e.stateNode=c}t=e.stateNode;break;default:t=e.stateNode}typeof n=="function"?e.refCleanup=n(t):n.current=t}}catch(m){Pe(e,a,m)}}function Aa(e,a){var n=e.ref,t=e.refCleanup;if(n!==null)if(typeof t=="function")try{t()}catch(i){Pe(e,a,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(i){Pe(e,a,i)}else n.current=null}function Wl(e,a){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&a!==null)for(var n=0;n<a.length;n++)uk(e.stateNode,a[n])}function Jy(e){for(var a=e.return;a!==null&&(ku(a)&&uk(e.stateNode,a.stateNode),!pu(a));)a=a.return}function Tr(e){for(var a=e.return;a!==null&&(ku(a)&&Og(e.stateNode,a.stateNode),!pu(a));)a=a.return}function pu(e){return e.tag===5||e.tag===3||e.tag===27}function ku(e){return e&&e.tag===7&&e.stateNode!==null}function fu(e){var a=e.type,n=e.memoizedProps,t=e.stateNode;try{e:switch(a){case"button":case"input":case"select":case"textarea":n.autoFocus&&t.focus();break e;case"img":n.src?t.src=n.src:n.srcSet&&(t.srcset=n.srcSet)}}catch(i){Pe(e,e.return,i)}}function hu(e,a,n){try{var t=e.stateNode;kg(t,e.type,n,a),t[Ma]=a}catch(i){Pe(e,e.return,i)}}function $y(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&xt(e.type)||e.tag===4}function gu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||$y(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&xt(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function bu(e,a,n,t){var i=e.tag;if(i===5||i===6)i=e.stateNode,a?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(i,a):(a=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,a.appendChild(i),n=n._reactRootContainer,n!=null||a.onclick!==null||(a.onclick=xn)),Wl(e,t),Ue=!0;else if(i!==4&&(i===27&&(Wl(e,t),t=null,xt(e.type)&&(n=e.stateNode,a=null)),e=e.child,e!==null))for(bu(e,a,n,t),e=e.sibling;e!==null;)bu(e,a,n,t),e=e.sibling}function Jl(e,a,n,t){var i=e.tag;if(i===5||i===6)i=e.stateNode,a?n.insertBefore(i,a):n.appendChild(i),Wl(e,t),Ue=!0;else if(i!==4&&(i===27&&(Wl(e,t),t=null,xt(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Jl(e,a,n,t),e=e.sibling;e!==null;)Jl(e,a,n,t),e=e.sibling}function Zy(e){var a=e.stateNode,n=e.memoizedProps;try{for(var t=e.type,i=a.attributes;i.length;)a.removeAttributeNode(i[0]);_a(a,t,n),a[va]=e,a[Ma]=n}catch(r){Pe(e,e.return,r)}}var $l=!1,Ia=null;function ep(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&($l=!0)}var _n=null;function ap(){var e=_n;return _n=null,e}var Ra=0;function wi(e,a,n,t,i){return Ra=0,np(e.child,a,n,t,i)}function np(e,a,n,t,i){for(var r=!1;e!==null;){if(e.tag===5){var c=e.stateNode;if(t!==null){var m=nd(c);t.push(m),m.view&&(r=!0)}else r||nd(c).view&&(r=!0);$l=!0,ak(c,Ra===0?a:a+"_"+Ra,n),Ra++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||np(e.child,a,n,t,i)&&(r=!0));e=e.sibling}return r}function Cn(e,a){for(;e!==null;)e.tag===5?nk(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||Cn(e.child,a)),e=e.sibling}function Zl(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Zl(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var a=e.memoizedProps;if(a.name==null||a.name==="auto")throw Error(d(544));var n=a.name;a=Gn(a.default,a.share),a!=="none"&&(wi(e,n,a,null,!1)||Cn(e.child,!1))}e=e.sibling}}function vu(e,a){if(e.tag===30){var n=e.stateNode,t=e.memoizedProps,i=Un(t,n),r=Gn(t.default,n.paired?t.share:t.enter);r!=="none"?wi(e,i,r,null,!1)?(Zl(e),n.paired||a||Ki(e,t.onEnter)):Cn(e.child,!1):Zl(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)vu(e,a),e=e.sibling;else Zl(e)}function xu(e){if(Ia!==null&&Ia.size!==0){var a=Ia;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,t=n.name;if(t!=null&&t!=="auto"){var i=a.get(t);if(i!==void 0){var r=Gn(n.default,n.share);if(r!=="none"&&(wi(e,t,r,null,!1)?(r=e.stateNode,i.paired=r,r.paired=i,Ki(e,n.onShare)):Cn(e.child,!1)),a.delete(t),a.size===0)break}}}xu(e)}e=e.sibling}}}function zu(e){if(e.tag===30){var a=e.memoizedProps,n=Un(a,e.stateNode),t=Ia!==null?Ia.get(n):void 0,i=Gn(a.default,t!==void 0?a.share:a.exit);i!=="none"&&(wi(e,n,i,null,!1)?t!==void 0?(i=e.stateNode,t.paired=i,i.paired=t,Ia.delete(n),Ki(e,a.onShare)):Ki(e,a.onExit):Cn(e.child,!1)),Ia!==null&&xu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)zu(e),e=e.sibling;else Ia!==null&&xu(e)}function tp(e){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,n=Un(a,e.stateNode);a=Gn(a.default,a.update),e.flags&=-5,a!=="none"&&wi(e,n,a,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&tp(e);e=e.sibling}}function Su(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.stateNode;a.paired!==null&&(a.paired=null,Cn(e.child,!1))}Su(e)}e=e.sibling}}function es(e){if(e.tag===30)e.stateNode.paired=null,Cn(e.child,!1),Su(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)es(e),e=e.sibling;else Su(e)}function ip(e){for(e=e.child;e!==null;)e.tag===30?Cn(e.child,!1):(e.subtreeFlags&33554432)!==0&&ip(e),e=e.sibling}function Au(e,a,n,t,i,r,c){for(var m=!1;a!==null;){if(a.tag===5){var k=a.stateNode;if(r!==null&&Ra<r.length){var S=r[Ra],T=nd(k);(S.view||T.view)&&(m=!0);var K;if(K=(e.flags&4)===0)if(T.clip)K=!0;else{K=S.rect;var x=T.rect;K=K.y!==x.y||K.x!==x.x||K.height!==x.height||K.width!==x.width}K&&(e.flags|=4),T.abs?T=!S.abs:(S=S.rect,T=T.rect,T=S.height!==T.height||S.width!==T.width),T&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&ak(k,Ra===0?n:n+"_"+Ra,i),m&&(e.flags&4)!==0||(_n===null&&(_n=[]),_n.push(k,Ra===0?t:t+"_"+Ra,a.memoizedProps)),Ra++}else(a.tag!==22||a.memoizedState===null)&&(a.tag===30&&c?e.flags|=a.flags&32:Au(e,a.child,n,t,i,r,c)&&(m=!0));a=a.sibling}return m}function rp(e,a){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,t=e.stateNode,i=Un(n,t),r=Gn(n.default,n.update),c;c=e.memoizedState,e.memoizedState=null,t=e;var m=e.child;Ra=0,i=Au(t,m,i,i,r,c,!1),(e.flags&4)!==0&&i&&Ki(e,n.onUpdate)}else(e.subtreeFlags&33554432)!==0&&rp(e);e=e.sibling}}var ga=!1,Ve=!1,wn=!1,_u=!1,lp=typeof WeakSet=="function"?WeakSet:Set,ba=null,jn=!1,Nr=!1,as=!1,Cu=!1;function q0(e,a,n){if(e=e.containerInfo,Ju=Pi,e=dm(e),mo(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,c=i.focusNode;i=i.focusOffset;try{t.nodeType,c.nodeType}catch{t=null;break e}var m=0,k=-1,S=-1,T=0,K=0,x=e,w=null;a:for(;;){for(var W;x!==t||r!==0&&x.nodeType!==3||(k=m+r),x!==c||i!==0&&x.nodeType!==3||(S=m+i),x.nodeType===3&&(m+=x.nodeValue.length),(W=x.firstChild)!==null;)w=x,x=W;for(;;){if(x===e)break a;if(w===t&&++T===r&&(k=m),w===c&&++K===i&&(S=m),(W=x.nextSibling)!==null)break;x=w,w=x.parentNode}x=W}t=k===-1||S===-1?null:{start:k,end:S}}else t=null}t=t||{start:0,end:0}}else t=null;for($u={focusedElem:e,selectionRange:t},Pi=!1,n=(n&335544064)===n,ba=a,a=n?9270:1024;ba!==null;){if(e=ba,n&&(t=e.deletions,t!==null))for(r=0;r<t.length;r++)n&&zu(t[r]);if(e.alternate===null&&(e.flags&2)!==0)n&&ep(e),ns(n);else{if(e.tag===22){if(t=e.alternate,e.memoizedState!==null){t!==null&&t.memoizedState===null&&n&&zu(t),ns(n);continue}else if(t!==null&&t.memoizedState!==null){n&&ep(e),ns(n);continue}}t=e.child,(e.subtreeFlags&a)!==0&&t!==null?(t.return=e,ba=t):(n&&tp(e),ns(n))}}Ia=null}function ns(e){for(;ba!==null;){var a=ba,n=e,t=a.alternate,i=a.flags;switch(a.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&t!==null){n=void 0,i=t.memoizedProps,t=t.memoizedState;var r=a.stateNode;try{var c=It(a.type,i);n=r.getSnapshotBeforeUpdate(c,t),r.__reactInternalSnapshotBeforeUpdate=n}catch(m){Pe(a,a.return,m)}}break;case 3:if((i&1024)!==0){if(t=a.stateNode.containerInfo,n=t.nodeType,n===9)rd(t);else if(n===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":rd(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&t!==null&&(n=Un(t.memoizedProps,t.stateNode),i=a.memoizedProps,i=Gn(i.default,i.update),i!=="none"&&wi(t,n,i,t.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(d(163))}if(t=a.sibling,t!==null){t.return=a.return,ba=t;break}ba=a.return}}function sp(e,a,n){var t=n.flags;switch(n.tag){case 0:case 11:case 15:Tn(e,n),t&4&&jr(5,n);break;case 1:if(Tn(e,n),t&4)if(e=n.stateNode,a===null)try{e.componentDidMount()}catch(c){Pe(n,n.return,c)}else{var i=It(n.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(i,a,e.__reactInternalSnapshotBeforeUpdate)}catch(c){Pe(n,n.return,c)}}t&64&&Qy(n),t&512&&An(n,n.return);break;case 3:if(Tn(e,n),t&64&&(e=n.updateQueue,e!==null)){if(a=null,n.child!==null)switch(n.child.tag){case 27:case 5:a=n.child.stateNode;break;case 1:a=n.child.stateNode}try{Rm(e,a)}catch(c){Pe(n,n.return,c)}}break;case 27:a===null&&t&4&&Zy(n);case 26:case 5:Tn(e,n),a===null&&t&4&&fu(n),t&512&&An(n,n.return);break;case 12:Tn(e,n);break;case 31:Tn(e,n),t&4&&cp(e,n);break;case 13:Tn(e,n),t&4&&mp(e,n),t&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=ng.bind(null,n),Dg(e,n))));break;case 22:if(t=n.memoizedState!==null||ga,!t){var r=a!==null&&a.memoizedState!==null||Ve;a=ga,i=Ve,ga=t,(Ve=r)&&!i?(t=2,(n.subtreeFlags&8772)!==0&&(t|=1),fn(e,n,t)):Tn(e,n),ga=a,Ve=i}break;case 30:Tn(e,n),t&512&&An(n,n.return);break;case 7:t&512&&An(n,n.return);default:Tn(e,n)}}function wu(e,a){for(e=e.child;e!==null;)op(e,a),e=e.sibling}function op(e,a){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(a){var t=n.style;typeof t.setProperty=="function"?t.setProperty("display","none","important"):t.display="none"}else{var i=e.stateNode,r=e.memoizedProps.style,c=r!=null&&r.hasOwnProperty("display")?r.display:null;i.style.display=c==null||typeof c=="boolean"?"":(""+c).trim()}}catch(k){Pe(e,e.return,k)}ju(e,a);break;case 6:try{e.stateNode.nodeValue=a?"":e.memoizedProps,Ue=!0}catch(k){Pe(e,e.return,k)}break;case 18:try{var m=e.stateNode;a?ek(m,!0):ek(e.stateNode,!1)}catch(k){Pe(e,e.return,k)}break;case 22:case 23:e.memoizedState===null&&wu(e,a);break;default:wu(e,a)}}function ju(e,a){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,t=a;switch(n.tag){case 4:op(n,t);break e;case 22:n.memoizedState===null&&ju(n,t);break e;default:ju(n,t)}}e=e.sibling}}function up(e){var a=e.alternate;a!==null&&(e.alternate=null,up(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&sl(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var $e=null,Ha=!1;function pn(e,a,n){for(n=n.child;n!==null;)dp(e,a,n),n=n.sibling}function dp(e,a,n){if(wa&&typeof wa.onCommitFiberUnmount=="function")try{wa.onCommitFiberUnmount(Zn,n)}catch{}switch(n.tag){case 26:Ve||Aa(n,a),pn(e,a,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Ve&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Ve||Aa(n,a),Tr(n);var t=$e,i=Ha;xt(n.type)&&($e=n.stateNode,Ha=!1),pn(e,a,n),pk(n.stateNode,n.type,n.memoizedProps),$e=t,Ha=i;break;case 5:Ve||Aa(n,a),Tr(n);case 6:if(n.tag===6&&Tr(n),t=$e,i=Ha,$e=null,pn(e,a,n),$e=t,Ha=i,$e!==null)if(Ha)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(n.stateNode),Ue=!0}catch(r){Pe(n,a,r)}else try{$e.removeChild(n.stateNode),Ue=!0}catch(r){Pe(n,a,r)}break;case 18:$e!==null&&(Ha?(e=$e,Zp(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Ii(e)):Zp($e,n.stateNode));break;case 4:t=$e,i=Ha,$e=n.stateNode.containerInfo,Ha=!0,pn(e,a,n),$e=t,Ha=i;break;case 0:case 11:case 14:case 15:pt(2,n,a),Ve||pt(4,n,a),pn(e,a,n);break;case 1:Ve||(Aa(n,a),t=n.stateNode,typeof t.componentWillUnmount=="function"&&Wy(n,a,t)),pn(e,a,n);break;case 21:pn(e,a,n);break;case 22:Ve=(t=Ve)||n.memoizedState!==null,pn(e,a,n),Ve=t;break;case 30:Aa(n,a),pn(e,a,n);break;case 7:Ve||Aa(n,a),pn(e,a,n);break;default:pn(e,a,n)}}function cp(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ii(e)}catch(n){Pe(a,a.return,n)}}}function mp(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ii(e)}catch(n){Pe(a,a.return,n)}}function P0(e){switch(e.tag){case 31:case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new lp),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new lp),a;default:throw Error(d(435,e.tag))}}function ts(e,a){var n=P0(e);a.forEach(function(t){if(!n.has(t)){n.add(t);var i=tg.bind(null,e,t);t.then(i,i)}})}function Oa(e,a,n){var t=a.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i],c=e,m=a,k=m;e:for(;k!==null;){switch(k.tag){case 27:if(xt(k.type)){$e=k.stateNode,Ha=!1;break e}break;case 5:$e=k.stateNode,Ha=!1;break e;case 3:case 4:$e=k.stateNode.containerInfo,Ha=!0;break e}k=k.return}if($e===null)throw Error(d(160));dp(c,m,r),$e=null,Ha=!1,c=r.alternate,c!==null&&(c.return=null),r.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)yp(a,e,n),a=a.sibling}var kn=null;function yp(e,a,n){var t=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(var r=0;r<t.length;r++){var c=t[r];c.ref.impl=c.nextImpl}Oa(a,e,n),Ka(e),i&4&&(pt(3,e,e.return),jr(3,e),pt(5,e,e.return));break;case 1:Oa(a,e,n),Ka(e),i&512&&(Ve||t===null||Aa(t,t.return)),i&64&&ga&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?a:n.concat(a))));break;case 26:if(r=kn,Oa(a,e,n),Ka(e),i&512&&(Ve||t===null||Aa(t,t.return)),i&4)if(i=t!==null?t.memoizedState:null,n=e.memoizedState,t===null)if(n===null)if(e.stateNode===null)if(ga)e.stateNode=Wp(e.type,e.memoizedProps,a.containerInfo,e);else{e:{a=e.type,n=e.memoizedProps,i=r.ownerDocument||r;a:switch(a){case"title":t=i.getElementsByTagName("title")[0],(!t||t[nr]||t[va]||t.namespaceURI==="http://www.w3.org/2000/svg"||t.hasAttribute("itemprop"))&&(t=i.createElement(a),i.head.insertBefore(t,i.querySelector("head > title"))),_a(t,a,n),t[va]=e,fa(t),a=t;break e;case"link":if(r=vk("link","href",i).get(a+(n.href||""))){for(c=0;c<r.length;c++)if(t=r[c],t.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&t.getAttribute("rel")===(n.rel==null?null:n.rel)&&t.getAttribute("title")===(n.title==null?null:n.title)&&t.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(c,1);break a}}t=i.createElement(a),_a(t,a,n),i.head.appendChild(t);break;case"meta":if(r=vk("meta","content",i).get(a+(n.content||""))){for(c=0;c<r.length;c++)if(t=r[c],t.getAttribute("content")===(n.content==null?null:""+n.content)&&t.getAttribute("name")===(n.name==null?null:n.name)&&t.getAttribute("property")===(n.property==null?null:n.property)&&t.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&t.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(c,1);break a}}t=i.createElement(a),_a(t,a,n),i.head.appendChild(t);break;default:throw Error(d(468,a))}t[va]=e,fa(t),a=t}e.stateNode=a}else ga||md(r,e.type,e.stateNode);else e.stateNode=bk(r,n,e.memoizedProps);else i!==n?(i===null?(a=t.stateNode,a===null||Ve||a.parentNode.removeChild(a)):i.count--,n===null?ga||md(r,e.type,e.stateNode):bk(r,n,e.memoizedProps)):n===null&&e.stateNode!==null&&hu(e,e.memoizedProps,t.memoizedProps);break;case 27:Oa(a,e,n),Ka(e),i&512&&(Ve||t===null||Aa(t,t.return)),t!==null&&i&4&&hu(e,e.memoizedProps,t.memoizedProps);break;case 5:if(r=wn,wn=!1,Oa(a,e,n),wn=r,Ka(e),i&512&&(Ve||t===null||Aa(t,t.return)),e.flags&32){a=e.stateNode;try{ui(a,""),Ue=!0}catch(T){Pe(e,e.return,T)}}i&4&&e.stateNode!=null&&(a=e.memoizedProps,hu(e,a,t!==null?t.memoizedProps:a)),i&1024&&(_u=!0);break;case 6:if(Oa(a,e,n),Ka(e),i&4){if(e.stateNode===null)throw Error(d(162));a=e.memoizedProps,n=e.stateNode;try{n.nodeValue=a,Ue=!0}catch(T){Pe(e,e.return,T)}}break;case 3:if(Ue=!1,gs=null,r=kn,kn=Hr(a.containerInfo),Oa(a,e,n),kn=r,Ka(e),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Ii(a.containerInfo)}catch(T){Pe(e,e.return,T)}_u&&(_u=!1,pp(e)),Ue=!1;break;case 4:i=wn,wn=ga,t=Oc(),r=kn,kn=Hr(e.stateNode.containerInfo),Oa(a,e,n),Ka(e),kn=r,Ue&&Nr&&(as=!0),Ue=t,wn=i;break;case 12:Oa(a,e,n),Ka(e);break;case 31:Oa(a,e,n),Ka(e),i&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,ts(e,a)));break;case 13:Oa(a,e,n),Ka(e),e.child.flags&8192&&e.memoizedState!==null!=(t!==null&&t.memoizedState!==null)&&(ls=pa()),i&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,ts(e,a)));break;case 22:r=e.memoizedState!==null,c=t!==null&&t.memoizedState!==null;var m=ga,k=Ve,S=wn;ga=m||r,wn=S||r,Ve=k||c,Oa(a,e,n),Ve=k,wn=S,ga=m,Ka(e),i&8192&&(a=e.stateNode,a._visibility=r?a._visibility&-2:a._visibility|1,!r||t===null||c||ga||Ve||(a=c||Ve,n=ga,t=Ve,ga=r||ga,Ve=a,kt(e,2),ga=n,Ve=t),!r&&wn||wu(e,r)),i&4&&(a=e.updateQueue,a!==null&&(n=a.retryQueue,n!==null&&(a.retryQueue=null,ts(e,n))));break;case 19:Oa(a,e,n),Ka(e),i&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,ts(e,a)));break;case 30:i&512&&(Ve||t===null||Aa(t,t.return)),i=Oc(),r=Nr,c=(n&335544064)===n,m=e.memoizedProps,Nr=c&&Gn(m.default,m.update)!=="none",Oa(a,e,n),Ka(e),c&&t!==null&&Ue&&(e.flags|=4),Nr=r,Ue=i;break;case 21:break;case 7:i&512&&(Ve||t===null||Aa(t,t.return)),t&&t.stateNode!==null&&(t.stateNode._fragmentFiber=e);default:Oa(a,e,n),Ka(e)}}function Ka(e){var a=e.flags;if(a&2){try{for(var n,t=e.return;t!==null;){if($y(t)){n=t;break}t=t.return}t=null;for(var i=e.return;i!==null;){if(ku(i)){var r=i.stateNode;t===null?t=[r]:t.push(r)}if(pu(i))break;i=i.return}var c=t;if(n==null)throw Error(d(160));switch(n.tag){case 27:var m=n.stateNode,k=gu(e);Jl(e,k,m,c);break;case 5:var S=n.stateNode;n.flags&32&&(ui(S,""),n.flags&=-33);var T=gu(e);Jl(e,T,S,c);break;case 3:case 4:var K=n.stateNode.containerInfo,x=gu(e);bu(e,x,K,c);break;default:throw Error(d(161))}}catch(w){Pe(e,e.return,w)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function pp(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;pp(a),a.tag===5&&a.flags&1024&&(a=a.stateNode,Pi=!0,a.reset(),Pi=!1),e=e.sibling}}function ji(e,a){if(a.subtreeFlags&9270)for(a=a.child;a!==null;)kp(a,e),a=a.sibling;else rp(a)}function kp(e,a){var n=e.alternate;if(n===null)vu(e,!1);else switch(e.tag){case 3:if(Cu=jn=!1,ap(),ji(a,e),!jn&&!as){if(e=_n,e!==null)for(var t=0;t<e.length;t+=3){n=e[t];var i=e[t+1];nk(n,e[t+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}e=a.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Cu=!0}_n=null;break;case 5:ji(a,e);break;case 4:t=jn,jn=!1,ji(a,e),jn&&(as=!0),jn=t;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?vu(e,!1):ji(a,e));break;case 30:t=jn,i=ap(),jn=!1,ji(a,e),jn&&(e.flags|=4);var r=e.memoizedProps,c=e.stateNode;a=Un(r,c),c=Un(n.memoizedProps,c);var m=Gn(r.default,r.update);m==="none"?a=!1:(r=n.memoizedState,n.memoizedState=null,n=e.child,Ra=0,a=Au(e,n,a,c,m,r,!0),Ra!==(r===null?0:r.length)&&(e.flags|=32)),(e.flags&4)!==0&&a?(Ki(e,e.memoizedProps.onUpdate),_n=i):i!==null&&(i.push.apply(i,_n),_n=i),jn=(e.flags&32)!==0?!0:t;break;default:ji(a,e)}}function Tn(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)sp(e,a.alternate,a),a=a.sibling}function kt(e,a){for(e=e.child;e!==null;){var n=e,t=a;switch(n.tag){case 0:case 11:case 14:case 15:pt(4,n,n.return),kt(n,t);break;case 1:Aa(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount=="function"&&Wy(n,n.return,i),kt(n,t);break;case 27:(t&2)!==0&&pk(n.stateNode,n.type,n.memoizedProps);case 5:Aa(n,n.return),n.tag!==5&&n.tag!==27||Tr(n),kt(n,t);break;case 6:Tr(n);break;case 26:Aa(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||Ve||i.parentNode.removeChild(i),kt(n,t);break;case 22:n.memoizedState===null&&kt(n,t);break;case 30:Aa(n,n.return),kt(n,t);break;case 7:Aa(n,n.return);default:kt(n,t)}e=e.sibling}}function fn(e,a,n){for(n=(a.subtreeFlags&8772)!==0?n:n&-2,a=a.child;a!==null;){var t=a.alternate,i=e,r=a,c=r.flags,m=(n&1)!==0;switch(r.tag){case 0:case 11:case 15:fn(i,r,n),jr(4,r);break;case 1:if(fn(i,r,n),t=r,i=t.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(T){Pe(t,t.return,T)}if(t=r,i=t.updateQueue,i!==null){var k=t.stateNode;try{var S=i.shared.hiddenCallbacks;if(S!==null)for(i.shared.hiddenCallbacks=null,i=0;i<S.length;i++)Dm(S[i],k)}catch(T){Pe(t,t.return,T)}}m&&c&64&&Qy(r),An(r,r.return);break;case 27:(n&2)!==0&&Zy(r);case 5:r.tag!==5&&r.tag!==27||Jy(r),fn(i,r,n),m&&t===null&&c&4&&fu(r),An(r,r.return);break;case 6:Jy(r);break;case 26:k=r.stateNode,r.memoizedState!==null||k===null||ga||md(Hr(k.ownerDocument),r.type,k),fn(i,r,n),m&&t===null&&c&4&&fu(r),An(r,r.return);break;case 12:fn(i,r,n);break;case 31:fn(i,r,n),m&&c&4&&cp(i,r);break;case 13:fn(i,r,n),m&&c&4&&mp(i,r);break;case 22:r.memoizedState===null&&fn(i,r,n),An(r,r.return);break;case 30:fn(i,r,n),An(r,r.return);break;case 7:An(r,r.return);default:fn(i,r,n)}a=a.sibling}}function Tu(e,a){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&kr(n))}function Nu(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&kr(e))}function sn(e,a,n,t){var i=(n&335544064)===n;if(a.subtreeFlags&(i?10262:10256))for(a=a.child;a!==null;)fp(e,a,n,t),a=a.sibling;else i&&ip(a)}function fp(e,a,n,t){var i=(n&335544064)===n;i&&a.alternate===null&&a.return!==null&&a.return.alternate!==null&&es(a);var r=a.flags;switch(a.tag){case 0:case 11:case 15:sn(e,a,n,t),r&2048&&jr(9,a);break;case 1:sn(e,a,n,t);break;case 3:sn(e,a,n,t),i&&Cu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,a.alternate!==null&&(r=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==r&&(a.refCount++,r!=null&&kr(r)));break;case 12:if(r&2048){sn(e,a,n,t),r=a.stateNode;try{var c=a.memoizedProps,m=c.id,k=c.onPostCommit;typeof k=="function"&&k(m,a.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(S){Pe(a,a.return,S)}}else sn(e,a,n,t);break;case 31:sn(e,a,n,t);break;case 13:sn(e,a,n,t);break;case 23:break;case 22:c=a.stateNode,m=a.alternate,a.memoizedState!==null?(i&&m!==null&&m.memoizedState===null&&es(m),c._visibility&2?sn(e,a,n,t):Br(e,a)):(i&&m!==null&&m.memoizedState!==null&&es(a),c._visibility&2?sn(e,a,n,t):(c._visibility|=2,Ti(e,a,n,t,(a.subtreeFlags&10256)!==0||!1))),r&2048&&Tu(m,a);break;case 24:sn(e,a,n,t),r&2048&&Nu(a.alternate,a);break;case 30:i&&(r=a.alternate,r!==null&&(Cn(r.child,!0),Cn(a.child,!0))),sn(e,a,n,t);break;default:sn(e,a,n,t)}}function Ti(e,a,n,t,i){for(i=i&&((a.subtreeFlags&10256)!==0||!1),a=a.child;a!==null;){var r=e,c=a,m=n,k=t,S=c.flags;switch(c.tag){case 0:case 11:case 15:Ti(r,c,m,k,i),jr(8,c);break;case 23:break;case 22:var T=c.stateNode;c.memoizedState!==null?T._visibility&2?Ti(r,c,m,k,i):Br(r,c):(T._visibility|=2,Ti(r,c,m,k,i)),i&&S&2048&&Tu(c.alternate,c);break;case 24:Ti(r,c,m,k,i),i&&S&2048&&Nu(c.alternate,c);break;default:Ti(r,c,m,k,i)}a=a.sibling}}function Br(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var n=e,t=a,i=t.flags;switch(t.tag){case 22:Br(n,t),i&2048&&Tu(t.alternate,t);break;case 24:Br(n,t),i&2048&&Nu(t.alternate,t);break;default:Br(n,t)}a=a.sibling}}var Ft=8192;function Xt(e,a,n){if(e.subtreeFlags&Ft)for(e=e.child;e!==null;)hp(e,a,n),e=e.sibling}function hp(e,a,n){switch(e.tag){case 26:Xt(e,a,n),e.flags&Ft&&(e.memoizedState!==null?Jg(n,kn,e.memoizedState,e.memoizedProps):(e=e.stateNode,(a&335544128)===a&&Ak(n,e)));break;case 5:Xt(e,a,n),e.flags&Ft&&(e=e.stateNode,(a&335544128)===a&&Ak(n,e));break;case 3:case 4:var t=kn;kn=Hr(e.stateNode.containerInfo),Xt(e,a,n),kn=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=Ft,Ft=16777216,Xt(e,a,n),Ft=t):Xt(e,a,n));break;case 30:if((e.flags&Ft)!==0&&(t=e.memoizedProps.name,t!=null&&t!=="auto")){var i=e.stateNode;i.paired=null,Ia===null&&(Ia=new Map),Ia.set(t,i)}Xt(e,a,n);break;default:Xt(e,a,n)}}function gp(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function Er(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var n=0;n<a.length;n++){var t=a[n];ba=t,vp(t,e)}gp(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)bp(e),e=e.sibling}function bp(e){switch(e.tag){case 0:case 11:case 15:Er(e),e.flags&2048&&pt(9,e,e.return);break;case 3:Er(e);break;case 12:Er(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,is(e)):Er(e);break;default:Er(e)}}function is(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var n=0;n<a.length;n++){var t=a[n];ba=t,vp(t,e)}gp(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:pt(8,a,a.return),is(a);break;case 22:n=a.stateNode,n._visibility&2&&(n._visibility&=-3,is(a));break;default:is(a)}e=e.sibling}}function vp(e,a){for(;ba!==null;){var n=ba;switch(n.tag){case 0:case 11:case 15:pt(8,n,a);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var t=n.memoizedState.cachePool.pool;t!=null&&t.refCount++}break;case 24:kr(n.memoizedState.cache)}if(t=n.child,t!==null)t.return=n,ba=t;else e:for(n=e;ba!==null;){t=ba;var i=t.sibling,r=t.return;if(up(t),t===n){ba=null;break e}if(i!==null){i.return=r,ba=i;break e}ba=r}}}var I0={getCacheForType:function(e){var a=xa(oa),n=a.data.get(e);return n===void 0&&(n=e(),a.data.set(e,n)),n},cacheSignal:function(){return xa(oa).controller.signal}},F0=typeof WeakMap=="function"?WeakMap:Map,Ge=0,Xe=null,Ee=null,Ke=0,qe=0,Fa=null,ft=!1,Ni=!1,Bu=!1,Wn=0,na=0,ht=0,Qt=0,rs=0,Xa=0,Bi=0,Lr=null,Ua=null,Eu=!1,ls=0,xp=0,ss=1/0,os=null,gt=null,ea=0,hn=null,Wt=null,Nn=0,Lu=0,Ou=null,zp=null,Ei=null,Li=null,Oi=null,Or=0,us=null;function Qa(){return(Ge&2)!==0&&Ke!==0?Ke&-Ke:ee.T!==null?qu():_c()}function Sp(){if(Xa===0)if((Ke&536870912)===0||Ne){var e=tl;tl<<=1,(tl&3932160)===0&&(tl=262144),Xa=e}else Xa=536870912;return e=za.current,e!==null&&(e.flags|=32),Xa}function Ki(e,a){if(a!=null){var n=e.stateNode,t=n.ref;t===null&&(t=n.ref=tk(Un(e.memoizedProps,n))),Li===null&&(Li=[]),Li.push(a.bind(null,t))}}function Ga(e,a,n){(e===Xe&&(qe===2||qe===9)||e.cancelPendingCommit!==null)&&(Mi(e,0),bt(e,Ke,Xa,!1)),ar(e,n),((Ge&2)===0||e!==Xe)&&(e===Xe&&((Ge&2)===0&&(Qt|=n),na===4&&bt(e,Ke,Xa,!1)),Bn(e))}function Ap(e,a,n){if((Ge&6)!==0)throw Error(d(327));var t=!n&&(a&127)===0&&(a&e.expiredLanes)===0||er(e,a),i=t?W0(e,a):Mu(e,a,!0),r=t;do{if(i===0){Ni&&!t&&bt(e,a,0,!1);break}else{if(n=e.current.alternate,r&&!X0(n)){i=Mu(e,a,!1),r=!1;continue}if(i===2){if(r=a,e.errorRecoveryDisabledLanes&r)var c=0;else c=e.pendingLanes&-536870913,c=c!==0?c:c&536870912?536870912:0;if(c!==0){a=c;e:{var m=e;i=Lr;var k=m.current.memoizedState.isDehydrated;if(k&&(Mi(m,c).flags|=256),c=Mu(m,c,!1),c!==2&&c!==6){if(Bu&&!k){m.errorRecoveryDisabledLanes|=r,Qt|=r,i=4;break e}r=Ua,Ua=i,r!==null&&(Ua===null?Ua=r:Ua.push.apply(Ua,r))}i=c}if(r=!1,i!==2)continue}}if(i===1){Mi(e,0),bt(e,a,0,!0);break}e:{switch(t=e,r=i,r){case 0:case 1:throw Error(d(345));case 4:if((a&4194048)!==a&&(a&62914560)!==a)break;case 6:bt(t,a,Xa,!ft);break e;case 2:Ua=null;break;case 3:case 5:break;default:throw Error(d(329))}if((a&62914560)===a&&(i=ls+300-pa(),10<i)){if(bt(t,a,Xa,!ft),rl(t,0,!0)!==0)break e;Nn=a,t.timeoutHandle=ad(_p.bind(null,t,n,Ua,os,Eu,a,Xa,Qt,Bi,ft,r,"Throttled",-0,0),i);break e}_p(t,n,Ua,os,Eu,a,Xa,Qt,Bi,ft,r,null,-0,0)}}break}while(!0);Bn(e)}function _p(e,a,n,t,i,r,c,m,k,S,T,K,x,w){e.timeoutHandle=-1;var W=a.subtreeFlags,re=(r&335544064)===r;if(K=null,(re||W&8192||(W&16785408)===16785408)&&(K={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:xn},Ia=null,hp(a,r,K),re&&(W=K,re=e.containerInfo,re=(re.nodeType===9?re:re.ownerDocument).__reactViewTransition,re!=null&&(W.count++,W.waitingForViewTransition=!0,W=Yr.bind(W),re.finished.then(W,W))),W=(r&62914560)===r?ls-pa():(r&4194048)===r?xp-pa():0,W=$g(K,W),W!==null)){Nn=r,e.cancelPendingCommit=W(Lp.bind(null,e,a,r,n,t,i,c,m,k,S,T,K,null,x,w)),bt(e,r,c,!S);return}Lp(e,a,r,n,t,i,c,m,k,S,T,K)}function X0(e){for(var a=e;;){var n=a.tag;if((n===0||n===11||n===15)&&a.flags&16384&&(n=a.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var t=0;t<n.length;t++){var i=n[t],r=i.getSnapshot;i=i.value;try{if(!qa(r(),i))return!1}catch{return!1}}if(n=a.child,a.subtreeFlags&16384&&n!==null)n.return=a,a=n;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function bt(e,a,n,t){a=vc(e,a),a&=~rs,a&=~Qt,e.suspendedLanes|=a,e.pingedLanes&=~a,t&&(e.warmLanes|=a),t=e.expirationTimes;for(var i=a;0<i;){var r=31-Ya(i),c=1<<r;t[r]=-1,i&=~c}n!==0&&zc(e,n,a)}function ds(){return(Ge&6)===0?(Kr(0),!1):!0}function Ku(){if(Ee!==null){if(qe===0)var e=Ee.return;else e=Ee,qn=Dt=null,Vo(e),zi=null,gr=0,e=Ee;for(;e!==null;)Xy(e.alternate,e),e=e.return;Ee=null}}function Mi(e,a){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,gg(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Nn=0,Ku(),Xe=e,Ee=n=Yn(e.current,null),Ke=a,qe=0,Fa=null,ft=!1,Ni=er(e,a),Bu=!1,Bi=Xa=rs=Qt=ht=na=0,Ua=Lr=null,Eu=!1,Wn=vc(e,a),gl(),n}function Cp(e,a){Ce=null,ee.H=Vl,a===xi||a===Tl?(a=Lm(),qe=3):a===No?(a=Lm(),qe=4):qe=a===iu?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,Fa=a,Ee===null&&(na=1,ql(e,nn(a,e.current)))}function wp(){var e=za.current;return e===null?!0:(Ke&4194048)===Ke?ja===null:(Ke&62914560)===Ke||(Ke&536870912)!==0?e===ja:!1}function jp(){var e=ee.H;return ee.H=Vl,e===null?Vl:e}function Tp(){var e=ee.A;return ee.A=I0,e}function cs(){na=4,ft||(Ke&4194048)!==Ke&&za.current!==null||(Ni=!0),(ht&134217727)===0&&(Qt&134217727)===0||Xe===null||bt(Xe,Ke,Xa,!1)}function Mu(e,a,n){var t=Ge;Ge|=2;var i=jp(),r=Tp();(Xe!==e||Ke!==a)&&(os=null,Mi(e,a)),a=!1;var c=na;e:do try{if(qe!==0&&Ee!==null){var m=Ee,k=Fa;switch(qe){case 8:Ku(),c=6;break e;case 3:case 2:case 9:case 6:za.current===null&&(a=!0);var S=qe;if(qe=0,Fa=null,Di(e,m,k,S),n&&Ni){c=0;break e}break;default:S=qe,qe=0,Fa=null,Di(e,m,k,S)}}Q0(),c=na;break}catch(T){Cp(e,T)}while(!0);return a&&e.shellSuspendCounter++,qn=Dt=null,Ge=t,ee.H=i,ee.A=r,Ee===null&&(Xe=null,Ke=0,gl()),c}function Q0(){for(;Ee!==null;)Np(Ee)}function W0(e,a){var n=Ge;Ge|=2;var t=jp(),i=Tp();Xe!==e||Ke!==a?(os=null,ss=pa()+500,Mi(e,a)):Ni=er(e,a);e:do try{if(qe!==0&&Ee!==null){a=Ee;var r=Fa;a:switch(qe){case 1:qe=0,Fa=null,Di(e,a,r,1);break;case 2:case 9:if(Bm(r)){qe=0,Fa=null,Bp(a);break}a=function(){qe!==2&&qe!==9||Xe!==e||(qe=7),Bn(e)},r.then(a,a);break e;case 3:qe=7;break e;case 4:qe=5;break e;case 7:Bm(r)?(qe=0,Fa=null,Bp(a)):(qe=0,Fa=null,Di(e,a,r,7));break;case 5:var c=null;switch(Ee.tag){case 26:c=Ee.memoizedState;case 5:case 27:var m=Ee;if(c?zk(c):m.stateNode.complete){qe=0,Fa=null;var k=m.sibling;if(k!==null)Ee=k;else{var S=m.return;S!==null?(Ee=S,ms(S)):Ee=null}break a}}qe=0,Fa=null,Di(e,a,r,5);break;case 6:qe=0,Fa=null,Di(e,a,r,6);break;case 8:Ku(),na=6;break e;default:throw Error(d(462))}}J0();break}catch(T){Cp(e,T)}while(!0);return qn=Dt=null,ee.H=t,ee.A=i,Ge=n,Ee!==null?0:(Xe=null,Ke=0,gl(),na)}function J0(){for(;Ee!==null&&!qs();)Np(Ee)}function Np(e){var a=Iy(e.alternate,e,Wn);e.memoizedProps=e.pendingProps,a===null?ms(e):Ee=a}function Bp(e){var a=e,n=a.alternate;switch(a.tag){case 15:case 0:a=Hy(n,a,a.pendingProps,a.type,void 0,Ke);break;case 11:a=Hy(n,a,a.pendingProps,a.type.render,a.ref,Ke);break;case 5:Vo(a);var t=a;t===ha&&(Ne?(Al(t),t.tag===5&&t.stateNode!=null&&(We=t.stateNode)):(Al(t),Ne=!0));default:Xy(n,a),a=Ee=vm(a,Wn),a=Iy(n,a,Wn)}e.memoizedProps=e.pendingProps,a===null?ms(e):Ee=a}function Di(e,a,n,t){qn=Dt=null,Vo(a),zi=null,gr=0;var i=a.return;try{if(R0(e,i,a,n,Ke)){na=1,ql(e,nn(n,e.current)),Ee=null;return}}catch(r){if(i!==null)throw Ee=i,r;na=1,ql(e,nn(n,e.current)),Ee=null;return}a.flags&32768?(Ne||t===1?e=!0:Ni||(Ke&536870912)!==0?e=!1:(ft=e=!0,(t===2||t===9||t===3||t===6)&&(t=za.current,t!==null&&t.tag===13&&(t.flags|=16384))),Ep(a,e)):ms(a)}function ms(e){var a=e;do{if((a.flags&32768)!==0){Ep(a,ft);return}e=a.return;var n=Y0(a.alternate,a,Wn);if(n!==null){Ee=n;return}if(a=a.sibling,a!==null){Ee=a;return}Ee=a=e}while(a!==null);na===0&&(na=5)}function Ep(e,a){do{var n=V0(e.alternate,e);if(n!==null){n.flags&=32767,Ee=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!a&&(e=e.sibling,e!==null)){Ee=e;return}Ee=e=n}while(e!==null);na=6,Ee=null}function Lp(e,a,n,t,i,r,c,m,k,S,T,K){e.cancelPendingCommit=null;do ys();while(ea!==0);if((Ge&6)!==0)throw Error(d(327));if(a!==null){if(a===e.current)throw Error(d(177));e===Xe&&(Ee=Xe=null,Ke=0),Wt=a,hn=e,Nn=n,Ou=i,zp=t,$0(e,a,n,c,m,k,K)}}function $0(e,a,n,t,i,r,c){var m=a.lanes|a.childLanes;if(Lu=m,m|=ho,Ah(e,n,m,t,i,r),Li=null,(n&335544064)===n?(Oi=C0(e),t=10262):(Oi=null,t=10256),(a.subtreeFlags&t)!==0||(a.flags&t)!==0?(e.callbackNode=null,e.callbackPriority=0,ig(Mn,function(){return Uu(),null})):(e.callbackNode=null,e.callbackPriority=0),$l=!1,t=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||t){t=ee.T,ee.T=null,i=ce.p,ce.p=2,r=Ge,Ge|=4;try{q0(e,a,n)}finally{Ge=r,ce.p=i,ee.T=t}}ea=1,$l?Ei=Ag(c,e.containerInfo,Oi,Du,Ru,eg,Hu,Uu,Z0):(Du(),Ru(),Hu())}function Z0(e){if(ea!==0){var a=hn.onRecoverableError;a(e,{componentStack:null})}}function eg(){ea===3&&(ea=0,kp(Wt,hn),ea=4)}function Du(){if(ea===1){ea=0;var e=hn,a=Wt,n=Nn,t=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||t){t=ee.T,ee.T=null;var i=ce.p;ce.p=2;var r=Ge;Ge|=4;try{Nr=as=!1,yp(a,e,n),n=$u;var c=dm(e.containerInfo),m=n.focusedElem,k=n.selectionRange;if(c!==m&&m&&m.ownerDocument&&um(m.ownerDocument.documentElement,m)){if(k!==null&&mo(m)){var S=k.start,T=k.end;if(T===void 0&&(T=S),"selectionStart"in m)m.selectionStart=S,m.selectionEnd=Math.min(T,m.value.length);else{var K=m.ownerDocument||document,x=K&&K.defaultView||window;if(x.getSelection){var w=x.getSelection(),W=m.textContent.length,re=Math.min(k.start,W),we=k.end===void 0?re:Math.min(k.end,W);!w.extend&&re>we&&(c=we,we=re,re=c);var z=om(m,re),g=om(m,we);if(z&&g&&(w.rangeCount!==1||w.anchorNode!==z.node||w.anchorOffset!==z.offset||w.focusNode!==g.node||w.focusOffset!==g.offset)){var _=K.createRange();_.setStart(z.node,z.offset),w.removeAllRanges(),re>we?(w.addRange(_),w.extend(g.node,g.offset)):(_.setEnd(g.node,g.offset),w.addRange(_))}}}}for(K=[],w=m;w=w.parentNode;)w.nodeType===1&&K.push({element:w,left:w.scrollLeft,top:w.scrollTop});for(typeof m.focus=="function"&&m.focus(),m=0;m<K.length;m++){var O=K[m];O.element.scrollLeft=O.left,O.element.scrollTop=O.top}}Pi=!!Ju,$u=Ju=null}finally{Ge=r,ce.p=i,ee.T=t}}e.current=a,ea=2}}function Ru(){if(ea===2){ea=0;var e=hn,a=Wt,n=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||n){n=ee.T,ee.T=null;var t=ce.p;ce.p=2;var i=Ge;Ge|=4;try{sp(e,a.alternate,a)}finally{Ge=i,ce.p=t,ee.T=n}}ea=3}}function Hu(){if(ea===4||ea===3){ea=0;var e=Ei;Ei=null,Kn();var a=hn,n=Wt,t=Nn,i=zp,r=(t&335544064)===t?10262:10256;if((n.subtreeFlags&r)!==0||(n.flags&r)!==0?ea=5:(ea=0,Wt=hn=null,Op(a,a.pendingLanes)),r=a.pendingLanes,r===0&&(gt=null),Fs(t),n=n.stateNode,wa&&typeof wa.onCommitFiberRoot=="function")try{wa.onCommitFiberRoot(Zn,n,void 0,(n.current.flags&128)===128)}catch{}if(i!==null){n=ee.T,r=ce.p,ce.p=2,ee.T=null;try{for(var c=a.onRecoverableError,m=0;m<i.length;m++){var k=i[m];c(k.value,{componentStack:k.stack})}}finally{ee.T=n,ce.p=r}}if(i=Li,c=Oi,Oi=null,i!==null&&(Li=null,c===null&&(c=[]),e!==null))for(k=0;k<i.length;k++)n=(0,i[k])(c),n!==void 0&&e.finished.finally(n);(Nn&3)!==0&&ys(),Bn(a),r=a.pendingLanes,(t&261930)!==0&&(r&42)!==0?a===us?Or++:(Or=0,us=a):(Or=0,us=null),Kr(0)}}function Op(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,kr(a)))}function ys(){return Ei!==null&&(Ei.skipTransition(),Ei=null),Du(),Ru(),Hu(),Uu()}function Uu(){if(ea!==5)return!1;var e=hn,a=Lu;Lu=0;var n=Fs(Nn),t=ee.T,i=ce.p;try{ce.p=32>n?32:n,ee.T=null,n=Ou,Ou=null;var r=hn,c=Nn;if(ea=0,Wt=hn=null,Nn=0,(Ge&6)!==0)throw Error(d(331));var m=Ge;if(Ge|=4,bp(r.current),fp(r,r.current,c,n),Ge=m,Kr(0,!1),wa&&typeof wa.onPostCommitFiberRoot=="function")try{wa.onPostCommitFiberRoot(Zn,r)}catch{}return!0}finally{ce.p=i,ee.T=t,Op(e,a)}}function Kp(e,a,n){a=nn(n,a),a=tu(e.stateNode,a,2),e=dt(e,a,2),e!==null&&(ar(e,2),Bn(e))}function Pe(e,a,n){if(e.tag===3)Kp(e,e,n);else for(;a!==null;){if(a.tag===3){Kp(a,e,n);break}else if(a.tag===1){var t=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof t.componentDidCatch=="function"&&(gt===null||!gt.has(t))){e=nn(n,e),n=By(2),t=dt(a,n,2),t!==null&&(Ey(n,t,a,e),ar(t,2),Bn(t));break}}a=a.return}}function Gu(e,a,n){var t=e.pingCache;if(t===null){t=e.pingCache=new F0;var i=new Set;t.set(a,i)}else i=t.get(a),i===void 0&&(i=new Set,t.set(a,i));i.has(n)||(Bu=!0,i.add(n),e=ag.bind(null,e,a,n),a.then(e,e))}function ag(e,a,n){var t=e.pingCache;t!==null&&t.delete(a),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Xe===e&&(Ke&n)===n&&((na===4||na===3&&(Ke&62914560)===Ke&&300>pa()-ls)&&(Ge&2)===0?Mi(e,0):rs|=n,Bi===Ke&&(Bi=0)),Bn(e)}function Mp(e,a){a===0&&(a=xc()),e=Ot(e,a),e!==null&&(ar(e,a),Bn(e))}function ng(e){var a=e.memoizedState,n=0;a!==null&&(n=a.retryLane),Mp(e,n)}function tg(e,a){var n=0;switch(e.tag){case 31:case 13:var t=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:t=e.stateNode;break;case 22:t=e.stateNode._retryCache;break;default:throw Error(d(314))}t!==null&&t.delete(a),Mp(e,n)}function ig(e,a){return Na(e,a)}var Ri=null,Hi=null,Yu=!1,ps=!1,Vu=!1,vt=0;function Bn(e){e!==Hi&&e.next===null&&(Hi===null?Ri=Hi=e:Hi=Hi.next=e),ps=!0,Yu||(Yu=!0,lg())}function Kr(e,a){if(!Vu&&ps){Vu=!0;do for(var n=!1,t=Ri;t!==null;){if(e!==0){var i=t.pendingLanes;if(i===0)var r=0;else{var c=t.suspendedLanes,m=t.pingedLanes;r=(1<<31-Ya(42|e)+1)-1,r&=i&~(c&~m),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(n=!0,Up(t,r))}else r=Ke,r=rl(t,t===Xe?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),(r&3)===0||er(t,r)||(n=!0,Up(t,r));t=t.next}while(n);Vu=!1}}function rg(){Dp()}function Dp(){ps=Yu=!1;var e=0;vt!==0&&hg()&&(e=vt);for(var a=pa(),n=null,t=Ri;t!==null;){var i=t.next,r=Rp(t,a);r===0?(t.next=null,n===null?Ri=i:n.next=i,i===null&&(Hi=n)):(n=t,(e!==0||(r&3)!==0)&&(ps=!0)),t=i}ea!==0&&ea!==5||Kr(e),vt!==0&&(vt=0)}function Rp(e,a){for(var n=e.suspendedLanes,t=e.pingedLanes,i=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var c=31-Ya(r),m=1<<c,k=i[c];k===-1?((m&n)===0||(m&t)!==0)&&(i[c]=Sh(m,a)):k<=a&&(e.expiredLanes|=m),r&=~m}if(a=Xe,n=Ke,n=rl(e,e===a?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),t=e.callbackNode,n===0||e===a&&(qe===2||qe===9)||e.cancelPendingCommit!==null)return t!==null&&t!==null&&ni(t),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||er(e,n)){if(a=n&-n,a===e.callbackPriority)return a;switch(t!==null&&ni(t),Fs(n)){case 2:case 8:n=Zi;break;case 32:n=Mn;break;case 268435456:n=Ba;break;default:n=Mn}return t=Hp.bind(null,e),n=Na(n,t),e.callbackPriority=a,e.callbackNode=n,a}return t!==null&&t!==null&&ni(t),e.callbackPriority=2,e.callbackNode=null,2}function Hp(e,a){if(ea!==0&&ea!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(ys()&&e.callbackNode!==n)return null;var t=Ke;return t=rl(e,e===Xe?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),t===0?null:(Ap(e,t,a),Rp(e,pa()),e.callbackNode!=null&&e.callbackNode===n?Hp.bind(null,e):null)}function Up(e,a){if(ys())return null;Ap(e,a,!0)}function lg(){bg(function(){(Ge&6)!==0?Na($i,rg):Dp()})}function qu(){if(vt===0){var e=Ut;e===0&&(e=nl,nl<<=1,(nl&261888)===0&&(nl=256)),vt=e}return vt}function Gp(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:dl(e)}function sg(e,a,n,t,i){if(a==="submit"&&n&&n.stateNode===i){var r=Gp((i[Ma]||null).action),c=t.submitter;c&&(a=(a=c[Ma]||null)?Gp(a.formAction):c.getAttribute("formAction"),a!==null&&(r=a,c=null));var m=new pl("action","action",null,t,i);e.push({event:m,listeners:[{instance:null,listener:function(){if(t.defaultPrevented){if(vt!==0){var k=new FormData(i,c);$o(n,{pending:!0,data:k,method:i.method,action:r},null,k)}}else typeof r=="function"&&(m.preventDefault(),k=new FormData(i,c),$o(n,{pending:!0,data:k,method:i.method,action:r},r,k))},currentTarget:i}]})}}for(var Pu=0;Pu<fo.length;Pu++){var Iu=fo[Pu],og=Iu.toLowerCase(),ug=Iu[0].toUpperCase()+Iu.slice(1);yn(og,"on"+ug)}yn(ym,"onAnimationEnd"),yn(pm,"onAnimationIteration"),yn(km,"onAnimationStart"),yn("dblclick","onDoubleClick"),yn("focusin","onFocus"),yn("focusout","onBlur"),yn(g0,"onTransitionRun"),yn(b0,"onTransitionStart"),yn(v0,"onTransitionCancel"),yn(fm,"onTransitionEnd"),si("onMouseEnter",["mouseout","mouseover"]),si("onMouseLeave",["mouseout","mouseover"]),si("onPointerEnter",["pointerout","pointerover"]),si("onPointerLeave",["pointerout","pointerover"]),Bt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Bt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Bt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Bt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Bt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Bt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Mr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),dg=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Mr));function Yp(e,a){a=(a&4)!==0;for(var n=0;n<e.length;n++){var t=e[n],i=t.event;t=t.listeners;e:{var r=void 0;if(a)for(var c=t.length-1;0<=c;c--){var m=t[c],k=m.instance,S=m.currentTarget;if(m=m.listener,k!==r&&i.isPropagationStopped())break e;r=m,i.currentTarget=S;try{r(i)}catch(T){hl(T)}i.currentTarget=null,r=k}else for(c=0;c<t.length;c++){if(m=t[c],k=m.instance,S=m.currentTarget,m=m.listener,k!==r&&i.isPropagationStopped())break e;r=m,i.currentTarget=S;try{r(i)}catch(T){hl(T)}i.currentTarget=null,r=k}}}}function Le(e,a){var n=a[wc];n===void 0&&(n=a[wc]=new Set);var t=e+"__bubble";n.has(t)||(Vp(a,e,2,!1),n.add(t))}function Fu(e,a,n){var t=0;a&&(t|=4),Vp(n,e,t,a)}var ks="_reactListening"+Math.random().toString(36).slice(2);function Xu(e){if(!e[ks]){e[ks]=!0,Nc.forEach(function(n){n!=="selectionchange"&&(dg.has(n)||Fu(n,!1,e),Fu(n,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[ks]||(a[ks]=!0,Fu("selectionchange",!1,a))}}function Vp(e,a,n,t){switch(Ek(a)){case 2:var i=nb;break;case 8:i=tb;break;default:i=pd}n=i.bind(null,a,n,e),i=void 0,!ao||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(i=!0),t?i!==void 0?e.addEventListener(a,n,{capture:!0,passive:i}):e.addEventListener(a,n,!0):i!==void 0?e.addEventListener(a,n,{passive:i}):e.addEventListener(a,n,!1)}function Qu(e,a,n,t,i){var r=t;if((a&1)===0&&(a&2)===0&&t!==null)e:for(;;){if(t===null)return;var c=t.tag;if(c===3||c===4){var m=t.stateNode.containerInfo;if(m===i)break;if(c===4)for(c=t.return;c!==null;){var k=c.tag;if((k===3||k===4)&&c.stateNode.containerInfo===i)return;c=c.return}for(;m!==null;){if(c=Nt(m),c===null)return;if(k=c.tag,k===5||k===6||k===26||k===27){t=r=c;continue e}m=m.parentNode}}t=t.return}Vc(function(){var S=r,T=Zs(n),K=[];e:{var x=hm.get(e);if(x!==void 0){var w=pl,W=e;switch(e){case"keypress":if(ml(n)===0)break e;case"keydown":case"keyup":w=Xh;break;case"focusin":W="focus",w=ro;break;case"focusout":W="blur",w=ro;break;case"beforeblur":case"afterblur":w=ro;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":w=Ic;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":w=Mh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":w=Zh;break;case ym:case pm:case km:w=Hh;break;case fm:w=a0;break;case"scroll":case"scrollend":w=Oh;break;case"wheel":w=t0;break;case"copy":case"cut":case"paste":w=Gh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":w=Xc;break;case"submit":w=Jh;break;case"toggle":case"beforetoggle":w=r0}var re=(a&4)!==0,we=!re&&(e==="scroll"||e==="scrollend"),z=re?x!==null?x+"Capture":null:x;re=[];for(var g=S,_;g!==null;){var O=g;if(_=O.stateNode,O=O.tag,O!==5&&O!==26&&O!==27||_===null||z===null||(O=ir(g,z),O!=null&&re.push(Dr(g,O,_))),we)break;g=g.return}0<re.length&&(x=new w(x,W,null,n,T),K.push({event:x,listeners:re}))}}if((a&7)===0){e:{if(w=e==="mouseover"||e==="pointerover",x=e==="mouseout"||e==="pointerout",w&&n!==$s&&(W=n.relatedTarget||n.fromElement)&&(Nt(W)||W[ii]))break e;(x||w)&&(W=T.window===T?T:(w=T.ownerDocument)?w.defaultView||w.parentWindow:window,x?(w=n.relatedTarget||n.toElement,x=S,w=w?Nt(w):null,w!==null&&(we=p(w),re=w.tag,w!==we||re!==5&&re!==27&&re!==6)&&(w=null)):(x=null,w=S),x!==w&&(re=Ic,O="onMouseLeave",z="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(re=Xc,O="onPointerLeave",z="onPointerEnter",g="pointer"),we=x==null?W:tr(x),_=w==null?W:tr(w),W=new re(O,g+"leave",x,n,T),W.target=we,W.relatedTarget=_,O=null,Nt(T)===S&&(re=new re(z,g+"enter",w,n,T),re.target=_,re.relatedTarget=we,O=re),we=O,re=x&&w?pe(x,w,cg):null,x!==null&&qp(K,W,x,re,!1),w!==null&&we!==null&&qp(K,we,w,re,!0)))}e:{if(x=S?tr(S):window,w=x.nodeName&&x.nodeName.toLowerCase(),w==="select"||w==="input"&&x.type==="file")var ne=nm;else if(em(x))if(tm)ne=k0;else{ne=y0;var Me=m0}else w=x.nodeName,!w||w.toLowerCase()!=="input"||x.type!=="checkbox"&&x.type!=="radio"?S&&Js(S.elementType)&&(ne=nm):ne=p0;if(ne&&(ne=ne(e,S))){am(K,ne,n,T);break e}Me&&Me(e,x,S)}switch(Me=S?tr(S):window,e){case"focusin":(em(Me)||Me.contentEditable==="true")&&(yi=Me,yo=S,mr=null);break;case"focusout":mr=yo=yi=null;break;case"mousedown":po=!0;break;case"contextmenu":case"mouseup":case"dragend":po=!1,cm(K,n,T);break;case"selectionchange":if(h0)break;case"keydown":case"keyup":cm(K,n,T)}var ke;if(so)e:{switch(e){case"compositionstart":var ve="onCompositionStart";break e;case"compositionend":ve="onCompositionEnd";break e;case"compositionupdate":ve="onCompositionUpdate";break e}ve=void 0}else mi?$c(e,n)&&(ve="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(ve="onCompositionStart");ve&&(Qc&&n.locale!=="ko"&&(mi||ve!=="onCompositionStart"?ve==="onCompositionEnd"&&mi&&(ke=qc()):(at=T,no="value"in at?at.value:at.textContent,mi=!0)),Me=fs(S,ve),0<Me.length&&(ve=new Fc(ve,e,null,n,T),K.push({event:ve,listeners:Me}),ke?ve.data=ke:(ke=Zc(n),ke!==null&&(ve.data=ke)))),(ke=s0?o0(e,n):u0(e,n))&&(ve=fs(S,"onBeforeInput"),0<ve.length&&(Me=new Fc("onBeforeInput","beforeinput",null,n,T),K.push({event:Me,listeners:ve}),Me.data=ke)),sg(K,e,S,n,T)}Yp(K,a)})}function Dr(e,a,n){return{instance:e,listener:a,currentTarget:n}}function fs(e,a){for(var n=a+"Capture",t=[];e!==null;){var i=e,r=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||r===null||(i=ir(e,n),i!=null&&t.unshift(Dr(e,i,r)),i=ir(e,a),i!=null&&t.push(Dr(e,i,r))),e.tag===3)return t;e=e.return}return[]}function cg(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function qp(e,a,n,t,i){for(var r=a._reactName,c=[];n!==null&&n!==t;){var m=n,k=m.alternate,S=m.stateNode;if(m=m.tag,k!==null&&k===t)break;m!==5&&m!==26&&m!==27||S===null||(k=S,i?(S=ir(n,r),S!=null&&c.unshift(Dr(n,S,k))):i||(S=ir(n,r),S!=null&&c.push(Dr(n,S,k)))),n=n.return}c.length!==0&&e.push({event:a,listeners:c})}var mg=/\r\n?/g,yg=/\u0000|\uFFFD/g;function Pp(e){return(typeof e=="string"?e:""+e).replace(mg,`
`).replace(yg,"")}function Ip(e,a){return a=Pp(a),Pp(e)===a}function Ie(e,a,n,t,i,r){switch(n){case"children":if(typeof t=="string")a==="body"||a==="textarea"&&t===""||ui(e,t);else if(typeof t=="number"||typeof t=="bigint")a!=="body"&&ui(e,""+t);else return;break;case"className":ul(e,"class",t);break;case"tabIndex":ul(e,"tabindex",t);break;case"dir":case"role":case"viewBox":case"width":case"height":ul(e,n,t);break;case"style":Gc(e,t,r);return;case"data":if(a!=="object"){ul(e,"data",t);break}case"src":case"href":if(t===""&&(a!=="a"||n!=="href")){e.removeAttribute(n);break}if(t==null||typeof t=="function"||typeof t=="symbol"||typeof t=="boolean"){e.removeAttribute(n);break}t=dl(t),e.setAttribute(n,t);break;case"action":case"formAction":if(typeof t=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(n==="formAction"?(a!=="input"&&Ie(e,a,"name",i.name,i,null),Ie(e,a,"formEncType",i.formEncType,i,null),Ie(e,a,"formMethod",i.formMethod,i,null),Ie(e,a,"formTarget",i.formTarget,i,null)):(Ie(e,a,"encType",i.encType,i,null),Ie(e,a,"method",i.method,i,null),Ie(e,a,"target",i.target,i,null)));if(t==null||typeof t=="symbol"||typeof t=="boolean"){e.removeAttribute(n);break}t=dl(t),e.setAttribute(n,t);break;case"onClick":t!=null&&(e.onclick=xn);return;case"onScroll":t!=null&&Le("scroll",e);return;case"onScrollEnd":t!=null&&Le("scrollend",e);return;case"dangerouslySetInnerHTML":if(t!=null){if(typeof t!="object"||!("__html"in t))throw Error(d(61));if(n=t.__html,n!=null){if(i.children!=null)throw Error(d(60));(r!=null?r.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=t&&typeof t!="function"&&typeof t!="symbol";break;case"muted":e.muted=t&&typeof t!="function"&&typeof t!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(t==null||typeof t=="function"||typeof t=="boolean"||typeof t=="symbol"){e.removeAttribute("xlink:href");break}n=dl(t),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":t!=null&&typeof t!="function"&&typeof t!="symbol"?e.setAttribute(n,t):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":t&&typeof t!="function"&&typeof t!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":t===!0?e.setAttribute(n,""):t!==!1&&t!=null&&typeof t!="function"&&typeof t!="symbol"?e.setAttribute(n,t):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":t!=null&&typeof t!="function"&&typeof t!="symbol"&&!isNaN(t)&&1<=t?e.setAttribute(n,t):e.removeAttribute(n);break;case"rowSpan":case"start":t==null||typeof t=="function"||typeof t=="symbol"||isNaN(t)?e.removeAttribute(n):e.setAttribute(n,t);break;case"popover":Le("beforetoggle",e),Le("toggle",e),ol(e,"popover",t);break;case"xlinkActuate":Rn(e,"http://www.w3.org/1999/xlink","xlink:actuate",t);break;case"xlinkArcrole":Rn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",t);break;case"xlinkRole":Rn(e,"http://www.w3.org/1999/xlink","xlink:role",t);break;case"xlinkShow":Rn(e,"http://www.w3.org/1999/xlink","xlink:show",t);break;case"xlinkTitle":Rn(e,"http://www.w3.org/1999/xlink","xlink:title",t);break;case"xlinkType":Rn(e,"http://www.w3.org/1999/xlink","xlink:type",t);break;case"xmlBase":Rn(e,"http://www.w3.org/XML/1998/namespace","xml:base",t);break;case"xmlLang":Rn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",t);break;case"xmlSpace":Rn(e,"http://www.w3.org/XML/1998/namespace","xml:space",t);break;case"is":ol(e,"is",t);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=Eh.get(n)||n,ol(e,n,t);else return}Ue=!0}function Wu(e,a,n,t,i,r){switch(n){case"style":Gc(e,t,r);return;case"dangerouslySetInnerHTML":if(t!=null){if(typeof t!="object"||!("__html"in t))throw Error(d(61));if(n=t.__html,n!=null){if(i.children!=null)throw Error(d(60));(r!=null?r.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"children":if(typeof t=="string")ui(e,t);else if(typeof t=="number"||typeof t=="bigint")ui(e,""+t);else return;break;case"onScroll":t!=null&&Le("scroll",e);return;case"onScrollEnd":t!=null&&Le("scrollend",e);return;case"onClick":t!=null&&(e.onclick=xn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Bc.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(i=n.endsWith("Capture"),r=n.slice(2,i?n.length-7:void 0),a=e[Ma]||null,a=a!=null?a[n]:null,typeof a=="function"&&e.removeEventListener(r,a,i),typeof t=="function")){typeof a!="function"&&a!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(r,t,i);break e}Ue=!0,n in e?e[n]=t:t===!0?e.setAttribute(n,""):ol(e,n,t)}return}Ue=!0}function _a(e,a,n){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Le("error",e),Le("load",e);var t=!1,i=!1,r;for(r in n)if(n.hasOwnProperty(r)){var c=n[r];if(c!=null)switch(r){case"src":t=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(d(137,a));default:Ie(e,a,r,c,n,null)}}i&&Ie(e,a,"srcSet",n.srcSet,n,null),t&&Ie(e,a,"src",n.src,n,null);return;case"input":Le("invalid",e);var m=r=c=i=null,k=null,S=null;for(t in n)if(n.hasOwnProperty(t)){var T=n[t];if(T!=null)switch(t){case"name":i=T;break;case"type":c=T;break;case"checked":k=T;break;case"defaultChecked":S=T;break;case"value":r=T;break;case"defaultValue":m=T;break;case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(d(137,a));break;default:Ie(e,a,t,T,n,null)}}Dc(e,r,m,k,S,c,i,!1);return;case"select":Le("invalid",e),t=c=r=null;for(i in n)if(n.hasOwnProperty(i)&&(m=n[i],m!=null))switch(i){case"value":r=m;break;case"defaultValue":c=m;break;case"multiple":t=m;default:Ie(e,a,i,m,n,null)}a=r,n=c,e.multiple=!!t,a!=null?oi(e,!!t,a,!1):n!=null&&oi(e,!!t,n,!0);return;case"textarea":Le("invalid",e),r=i=t=null;for(c in n)if(n.hasOwnProperty(c)&&(m=n[c],m!=null))switch(c){case"value":t=m;break;case"defaultValue":i=m;break;case"children":r=m;break;case"dangerouslySetInnerHTML":if(m!=null)throw Error(d(91));break;default:Ie(e,a,c,m,n,null)}Hc(e,t,i,r);return;case"option":for(k in n)if(n.hasOwnProperty(k)&&(t=n[k],t!=null))switch(k){case"selected":e.selected=t&&typeof t!="function"&&typeof t!="symbol";break;default:Ie(e,a,k,t,n,null)}return;case"dialog":Le("beforetoggle",e),Le("toggle",e),Le("cancel",e),Le("close",e);break;case"iframe":case"object":Le("load",e);break;case"video":case"audio":for(t=0;t<Mr.length;t++)Le(Mr[t],e);break;case"image":Le("error",e),Le("load",e);break;case"details":Le("toggle",e);break;case"embed":case"source":case"link":Le("error",e),Le("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(S in n)if(n.hasOwnProperty(S)&&(t=n[S],t!=null))switch(S){case"children":case"dangerouslySetInnerHTML":throw Error(d(137,a));default:Ie(e,a,S,t,n,null)}return;default:if(Js(a)){for(T in n)n.hasOwnProperty(T)&&(t=n[T],t!==void 0&&Wu(e,a,T,t,n,void 0));return}}for(m in n)n.hasOwnProperty(m)&&(t=n[m],t!=null&&Ie(e,a,m,t,n,null))}var pg={};function kg(e,a,n,t){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,r=null,c=null,m=null,k=null,S=null,T=null;for(w in n){var K=n[w];if(n.hasOwnProperty(w)&&K!=null)switch(w){case"checked":break;case"value":break;case"defaultValue":k=K;default:t.hasOwnProperty(w)||Ie(e,a,w,null,t,K)}}for(var x in t){var w=t[x];if(K=n[x],t.hasOwnProperty(x)&&(w!=null||K!=null))switch(x){case"type":w!==K&&(Ue=!0),r=w;break;case"name":w!==K&&(Ue=!0),i=w;break;case"checked":w!==K&&(Ue=!0),S=w;break;case"defaultChecked":w!==K&&(Ue=!0),T=w;break;case"value":w!==K&&(Ue=!0),c=w;break;case"defaultValue":w!==K&&(Ue=!0),m=w;break;case"children":case"dangerouslySetInnerHTML":if(w!=null)throw Error(d(137,a));break;default:w!==K&&Ie(e,a,x,w,t,K)}}Qs(e,c,m,k,S,T,r,i);return;case"select":w=c=m=x=null;for(r in n)if(k=n[r],n.hasOwnProperty(r)&&k!=null)switch(r){case"value":break;case"multiple":w=k;default:t.hasOwnProperty(r)||Ie(e,a,r,null,t,k)}for(i in t)if(r=t[i],k=n[i],t.hasOwnProperty(i)&&(r!=null||k!=null))switch(i){case"value":r!==k&&(Ue=!0),x=r;break;case"defaultValue":r!==k&&(Ue=!0),m=r;break;case"multiple":r!==k&&(Ue=!0),c=r;default:r!==k&&Ie(e,a,i,r,t,k)}a=m,n=c,t=w,x!=null?oi(e,!!n,x,!1):!!t!=!!n&&(a!=null?oi(e,!!n,a,!0):oi(e,!!n,n?[]:"",!1));return;case"textarea":w=x=null;for(m in n)if(i=n[m],n.hasOwnProperty(m)&&i!=null&&!t.hasOwnProperty(m))switch(m){case"value":break;case"children":break;default:Ie(e,a,m,null,t,i)}for(c in t)if(i=t[c],r=n[c],t.hasOwnProperty(c)&&(i!=null||r!=null))switch(c){case"value":i!==r&&(Ue=!0),x=i;break;case"defaultValue":i!==r&&(Ue=!0),w=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(d(91));break;default:i!==r&&Ie(e,a,c,i,t,r)}Rc(e,x,w);return;case"option":for(var W in n)if(x=n[W],n.hasOwnProperty(W)&&x!=null&&!t.hasOwnProperty(W))switch(W){case"selected":e.selected=!1;break;default:Ie(e,a,W,null,t,x)}for(k in t)if(x=t[k],w=n[k],t.hasOwnProperty(k)&&x!==w&&(x!=null||w!=null))switch(k){case"selected":x!==w&&(Ue=!0),e.selected=x&&typeof x!="function"&&typeof x!="symbol";break;default:Ie(e,a,k,x,t,w)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var re in n)x=n[re],n.hasOwnProperty(re)&&x!=null&&!t.hasOwnProperty(re)&&Ie(e,a,re,null,t,x);for(S in t)if(x=t[S],w=n[S],t.hasOwnProperty(S)&&x!==w&&(x!=null||w!=null))switch(S){case"children":case"dangerouslySetInnerHTML":if(x!=null)throw Error(d(137,a));break;default:Ie(e,a,S,x,t,w)}return;default:if(Js(a)){for(var we in n)x=n[we],n.hasOwnProperty(we)&&x!==void 0&&!t.hasOwnProperty(we)&&Wu(e,a,we,void 0,t,x);for(T in t)x=t[T],w=n[T],!t.hasOwnProperty(T)||x===w||x===void 0&&w===void 0||Wu(e,a,T,x,t,w);return}}for(var z in n)x=n[z],n.hasOwnProperty(z)&&x!=null&&!t.hasOwnProperty(z)&&Ie(e,a,z,null,t,x);for(K in t)x=t[K],w=n[K],!t.hasOwnProperty(K)||x===w||x==null&&w==null||Ie(e,a,K,x,t,w)}function Fp(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function fg(){if(typeof performance.getEntriesByType=="function"){for(var e=0,a=0,n=performance.getEntriesByType("resource"),t=0;t<n.length;t++){var i=n[t],r=i.transferSize,c=i.initiatorType,m=i.duration;if(r&&m&&Fp(c)){for(c=0,m=i.responseEnd,t+=1;t<n.length;t++){var k=n[t],S=k.startTime;if(S>m)break;var T=k.transferSize,K=k.initiatorType;T&&Fp(K)&&(k=k.responseEnd,c+=T*(k<m?1:(m-S)/(k-S)))}if(--t,a+=8*(r+c)/(i.duration/1e3),e++,10<e)break}}if(0<e)return a/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Ju=null,$u=null;function Rr(e){return e.nodeType===9?e:e.ownerDocument}function Xp(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Qp(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function Wp(e,a,n,t){return n=Rr(n).createElement(e),n[va]=t,n[Ma]=a,_a(n,e,a),fa(n),n}function Zu(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.children=="bigint"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var ed=null;function hg(){var e=window.event;return e&&e.type==="popstate"?e===ed?!1:(ed=e,!0):(ed=null,!1)}var ad=typeof setTimeout=="function"?setTimeout:void 0,gg=typeof clearTimeout=="function"?clearTimeout:void 0,Jp=typeof Promise=="function"?Promise:void 0,$p=typeof requestAnimationFrame=="function"?requestAnimationFrame:ad,bg=typeof queueMicrotask=="function"?queueMicrotask:typeof Jp<"u"?function(e){return Jp.resolve(null).then(e).catch(vg)}:ad;function vg(e){setTimeout(function(){throw e})}function xt(e){return e==="head"}function Zp(e,a){var n=a,t=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"||n==="/&"){if(t===0){e.removeChild(i),Ii(a);return}t--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")t++;else if(n==="html")ud(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,ud(n);for(var r=n.firstChild;r;){var c=r.nextSibling,m=r.nodeName;r[nr]||m==="SCRIPT"||m==="STYLE"||m==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=c}}else n==="body"&&ud(e.ownerDocument.body);n=i}while(n);Ii(a)}function ek(e,a){var n=e;e=0;do{var t=n.nextSibling;if(n.nodeType===1?a?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(a?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),t&&t.nodeType===8)if(n=t.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=t}while(n)}function ak(e,a,n){if(a=CSS.escape(a)!==a?"r-"+btoa(a).replace(/=/g,""):a,e.style.viewTransitionName=a,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(a=e.getClientRects(),a.length===1)var t=1;else for(var i=t=0;i<a.length;i++){var r=a[i];0<r.width&&0<r.height&&t++}t===1&&(e=e.style,e.display=a.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function nk(e,a){e=e.style,a=a.style;var n=a!=null?a.hasOwnProperty("viewTransitionName")?a.viewTransitionName:a.hasOwnProperty("view-transition-name")?a["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=a!=null?a.hasOwnProperty("viewTransitionClass")?a.viewTransitionClass:a.hasOwnProperty("view-transition-class")?a["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(a==null?e.display=e.margin="":(n=a.display,e.display=n==null||typeof n=="boolean"?"":n,n=a.margin,n!=null?e.margin=n:(n=a.hasOwnProperty("marginTop")?a.marginTop:a["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,a=a.hasOwnProperty("marginBottom")?a.marginBottom:a["margin-bottom"],e.marginBottom=a==null||typeof a=="boolean"?"":a)))}function xg(e,a,n){return n=n.ownerDocument.defaultView,{rect:e,abs:a.position==="absolute"||a.position==="fixed",clip:a.clipPath!=="none"||a.overflow!=="visible"||a.filter!=="none"||a.mask!=="none"||a.mask!=="none"||a.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function nd(e){var a=e.getBoundingClientRect(),n=getComputedStyle(e);return xg(a,n,e)}function zg(e){return e.documentElement.clientHeight}function Sg(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Ag(e,a,n,t,i,r,c,m,k){var S=a.nodeType===9?a:a.ownerDocument;try{var T=S.startViewTransition({update:function(){var x=S.defaultView,w=x.navigation&&x.navigation.transition,W=S.fonts.status;t();var re=[];if(W==="loaded"&&(zg(S),S.fonts.status==="loading"&&re.push(S.fonts.ready)),W=re.length,e!==null)for(var we=e.suspenseyImages,z=0,g=0;g<we.length;g++){var _=we[g];if(!_.complete){var O=_.getBoundingClientRect();if(0<O.bottom&&0<O.right&&O.top<x.innerHeight&&O.left<x.innerWidth){if(z+=Sk(_),z>bs){re.length=W;break}_=new Promise(Sg.bind(_)),re.push(_)}}}if(0<re.length)return x=Promise.race([Promise.all(re),new Promise(function(ne){return setTimeout(ne,500)})]).then(i,i),(w?Promise.allSettled([w.finished,x]):x).then(r,r);if(i(),w)return w.finished.then(r,r);r()},types:n});S.__reactViewTransition=T;var K=[];return T.ready.then(function(){for(var x=S.documentElement.getAnimations({subtree:!0}),w=0;w<x.length;w++){var W=x[w],re=W.effect,we=re.pseudoElement;if(we!=null&&we.startsWith("::view-transition")){K.push(W),W=re.getKeyframes();for(var z=we=void 0,g=!0,_=0;_<W.length;_++){var O=W[_],ne=O.width;if(we===void 0)we=ne;else if(we!==ne){g=!1;break}if(ne=O.height,z===void 0)z=ne;else if(z!==ne){g=!1;break}delete O.width,delete O.height,O.transform==="none"&&delete O.transform}g&&we!==void 0&&z!==void 0&&(re.setKeyframes(W),g=getComputedStyle(re.target,re.pseudoElement),g.width!==we||g.height!==z)&&(g=W[0],g.width=we,g.height=z,g=W[W.length-1],g.width=we,g.height=z,re.setKeyframes(W))}}c()},function(x){S.__reactViewTransition===T&&(S.__reactViewTransition=null);try{if(typeof x=="object"&&x!==null)switch(x.name){case"InvalidStateError":(x.message==="View transition was skipped because document visibility state is hidden."||x.message==="Skipping view transition because document visibility state has become hidden."||x.message==="Skipping view transition because viewport size changed."||x.message==="Transition was aborted because of invalid state")&&(x=null)}x!==null&&k(x)}finally{t(),i(),c()}}),T.finished.finally(function(){for(var x=0;x<K.length;x++)K[x].cancel();S.__reactViewTransition===T&&(S.__reactViewTransition=null),m()}),T}catch{return t(),i(),c(),null}}function Jt(e,a){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+a+")"}Jt.prototype.animate=function(e,a){return a=typeof a=="number"?{duration:a}:I({},a),a.pseudoElement=this._selector,this._scope.animate(e,a)},Jt.prototype.getAnimations=function(){for(var e=this._scope,a=this._selector,n=e.getAnimations({subtree:!0}),t=[],i=0;i<n.length;i++){var r=n[i].effect;r!==null&&r.target===e&&r.pseudoElement===a&&t.push(n[i])}return t},Jt.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function tk(e){return{name:e,group:new Jt("group",e),imagePair:new Jt("image-pair",e),old:new Jt("old",e),new:new Jt("new",e)}}function Wa(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Wa.prototype.addEventListener=function(e,a,n){var t=null,i=null;if(!(n!=null&&typeof n!="boolean"&&(t=n.signal||null,t!==null&&t.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(rk(r,e,a,n)===-1){var c=this,m=a;n!=null&&typeof n!="boolean"&&n.once===!0&&(m=function(k){c.removeEventListener(e,a,n),typeof a=="function"?a.call(this,k):a.handleEvent(k)}),t!==null&&(i=c.removeEventListener.bind(c,e,a,n),t.addEventListener("abort",i,{once:!0}),i=t.removeEventListener.bind(t,"abort",i)),t=Ui(n),r.push({type:e,listener:a,optionsOrUseCapture:n,attachedListener:m,cleanup:i}),h(this._fragmentFiber.child,!1,_g,e,m,t)}this._eventListeners=r}};function _g(e,a,n,t){return E(e).addEventListener(a,n,t),!1}Wa.prototype.removeEventListener=function(e,a,n){var t=this._eventListeners;if(t!==null&&(a=rk(t,e,a,n),a!==-1)){var i=t[a];n=i.attachedListener;var r=i.cleanup;i=Ui(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Cg,e,n,i),t.splice(a,1),r!==null&&r()}};function Cg(e,a,n,t){return E(e).removeEventListener(a,n,t),!1}function Ui(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function ik(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function rk(e,a,n,t){if(e.length===0)return-1;t=ik(t);for(var i=0;i<e.length;i++){var r=e[i];if(r.type===a&&r.listener===n&&ik(r.optionsOrUseCapture)===t)return i}return-1}Wa.prototype.dispatchEvent=function(e){var a=j(this._fragmentFiber);if(a===null)return!0;a=E(a);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var t=a.nodeType===9?a.createComment(""):document.createTextNode("");if(n)for(var i=0;i<n.length;i++){var r=n[i];t.addEventListener(r.type,r.attachedListener,Ui(r.optionsOrUseCapture))}if(a.appendChild(t),e=t.dispatchEvent(e),n)for(i=0;i<n.length;i++)r=n[i],t.removeEventListener(r.type,r.attachedListener,Ui(r.optionsOrUseCapture));return a.removeChild(t),e}return a.dispatchEvent(e)},Wa.prototype.focus=function(e){h(this._fragmentFiber.child,!0,lk,e,void 0,void 0)};function lk(e,a){return e.tag===6?!1:(e=E(e),Rg(e,a))}Wa.prototype.focusLast=function(e){var a=[];h(this._fragmentFiber.child,!0,td,a,void 0,void 0);for(var n=a.length-1;0<=n&&!lk(a[n],e);n--);};function td(e,a){return a.push(e),!1}Wa.prototype.blur=function(){var e=j(this._fragmentFiber);e!==null&&(e=E(e),e=Rr(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,wg,e,void 0,void 0))};function wg(e,a){return e.tag===6?!1:(e=E(e),e===a||e.contains(a)?(a.blur(),!0):!1)}Wa.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,jg,e,void 0,void 0)};function jg(e,a){return e.tag===6||(e=E(e),a.observe(e)),!1}Wa.prototype.unobserveUsing=function(e){var a=this._observers;if(a!==null&&a.has(e)){a.delete(e),h(this._fragmentFiber.child,!1,Tg,e,void 0,void 0);for(var n=a=0;n<gn.length;n++){var t=gn[n];t.fragmentInstance===this&&t.observer===e?e.unobserve(t.instance):gn[a++]=t}gn.length=a}};function Tg(e,a){return e.tag===6||(e=E(e),a.unobserve(e)),!1}var gn=[],id=!1;function Ng(e,a,n){gn.push({fragmentInstance:e,observer:a,instance:n}),id||(id=!0,Hg(function(){id=!1;var t=gn;gn=[];for(var i=0;i<t.length;i++){var r=t[i];r.observer.unobserve(r.instance)}}))}Wa.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Bg,e,void 0,void 0),e};function Bg(e,a){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),a.push.apply(a,n.getClientRects())}else e=E(e),a.push.apply(a,e.getClientRects());return!1}Wa.prototype.getRootNode=function(e){var a=j(this._fragmentFiber);return a===null?this:E(a).getRootNode(e)},Wa.prototype.compareDocumentPosition=function(e){var a=j(this._fragmentFiber);if(a===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,td,n,void 0,void 0);var t=E(a);if(n.length===0){if(n=t,G(this._fragmentFiber)){e:{for(a=this._fragmentFiber.return;a!==null;){if(a.tag===4){a=a.stateNode.containerInfo;break e}if(a.tag===3||a.tag===5||a.tag===27)break;a=a.return}a=null}a!=null&&(n=a)}a=this._fragmentFiber;var i=t=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:t&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=fe(a)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=E(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}a=E(n[0]),i=E(n[n.length-1]);var r=G(this._fragmentFiber)?a.parentElement:t;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;t=r.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var c=a.compareDocumentPosition(e),m=i.compareDocumentPosition(e),k=c&Node.DOCUMENT_POSITION_CONTAINED_BY||m&Node.DOCUMENT_POSITION_CONTAINED_BY;return m=t&&r&&c&Node.DOCUMENT_POSITION_FOLLOWING&&m&Node.DOCUMENT_POSITION_PRECEDING,a=t&&a===e||r&&i===e||k||m?Node.DOCUMENT_POSITION_CONTAINED_BY:!t&&a===e||!r&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:c,a&Node.DOCUMENT_POSITION_DISCONNECTED||a&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Eg(a,this._fragmentFiber,n[0],n[n.length-1],e)?a:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Eg(e,a,n,t,i){var r=Nt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!r)e:{for(;r!==null;){if(r.tag===7&&(r===a||r.alternate===a)){n=!0;break e}r=r.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=i.ownerDocument,i===r||i===r.documentElement||i===r.body;e:{for(r=a,a=j(a);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==a&&r.alternate!==a)){r=!0;break e}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((a=!!r)&&!(a=r===n)&&(a=pe(n,r,Z),a===null?a=!1:(h(a,!0,L,r,n),r=q,q=null,a=r!==null)),a):e&Node.DOCUMENT_POSITION_FOLLOWING?((a=!!r)&&!(a=r===t)&&(a=pe(t,r,Z),a===null?a=!1:(h(a,!0,he,r,t),r=q,U=q=null,a=r!==null)),a):!1}function sk(e,a){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,a?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Wa.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(d(566));var a=[];h(this._fragmentFiber.child,!1,td,a,void 0,void 0);var n=e!==!1;if(a.length===0){var t=fe(this._fragmentFiber);if(t=n?t[1]||t[0]||j(this._fragmentFiber):t[0]||t[1],t===null)return;if(t.tag===6){e=E(t),sk(e,n);return}if(t=E(t),t.nodeType!==9){if(t.nodeType===11){n="host"in t?t.host:null,n!==null&&n.scrollIntoView(e);return}t.scrollIntoView(e)}}for(t=n?a.length-1:0;t!==(n?-1:a.length);){var i=a[t];i.tag===6?(i=E(i),sk(i,n)):E(i).scrollIntoView(e),t+=n?-1:1}};function Lg(e,a){return e=E(e),ok(e,a),!1}function ok(e,a){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(a)}function uk(e,a){var n=a._eventListeners;if(n!==null)for(var t=0;t<n.length;t++){var i=n[t];e.addEventListener(i.type,i.attachedListener,Ui(i.optionsOrUseCapture))}e.nodeType!==3&&(n=a._observers,n!==null&&n.forEach(function(r){for(var c=0,m=0;m<gn.length;m++){var k=gn[m];(k.fragmentInstance!==a||k.observer!==r||k.instance!==e)&&(gn[c++]=k)}gn.length=c,r.observe(e)}),ok(e,a))}function Og(e,a){var n=a._eventListeners;if(n!==null)for(var t=0;t<n.length;t++){var i=n[t];e.removeEventListener(i.type,i.attachedListener,Ui(i.optionsOrUseCapture))}e.nodeType!==3&&(n=a._observers,n!==null&&n.forEach(function(r){typeof r.rootMargin=="string"?Ng(a,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(a))}function rd(e){var a=e.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var n=a;switch(a=a.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":rd(n),sl(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Kg(e,a,n,t){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!t&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(t){if(!e[nr])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(a==="input"&&e.type==="hidden"){var r=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=on(e.nextSibling),e===null)break}return null}function Mg(e,a,n){if(a==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=on(e.nextSibling),e===null))return null;return e}function dk(e,a){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=on(e.nextSibling),e===null))return null;return e}function ld(e){return e.data==="$?"||e.data==="$~"}function sd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Dg(e,a){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=a;else if(e.data!=="$?"||n.readyState!=="loading")a();else{var t=function(){a(),n.removeEventListener("DOMContentLoaded",t)};n.addEventListener("DOMContentLoaded",t),e._reactRetry=t}}function on(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"||a==="F!"||a==="F")break;if(a==="/$"||a==="/&")return null}}return e}var od=null;function ck(e){e=e.nextSibling;for(var a=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(a===0)return on(e.nextSibling);a--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||a++}e=e.nextSibling}return null}function mk(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(a===0)return e;a--}else n!=="/$"&&n!=="/&"||a++}e=e.previousSibling}return null}function Rg(e,a){function n(){t=!0}if(e.ownerDocument.activeElement===e)return!0;var t=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,a)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return t}function Hg(e){$p(function(){$p(function(a){return e(a)})})}function yk(e,a,n){switch(a=Rr(n),e){case"html":if(e=a.documentElement,!e)throw Error(d(452));return e;case"head":if(e=a.head,!e)throw Error(d(453));return e;case"body":if(e=a.body,!e)throw Error(d(454));return e;default:throw Error(d(451))}}function pk(e,a,n){for(var t in n){var i=n[t];n.hasOwnProperty(t)&&i!=null&&Ie(e,a,t,null,pg,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===xn&&(e.onclick=null),sl(e)}function ud(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);sl(e)}var un=new Map,kk=new Set;function Hr(e){if(typeof e.getRootNode=="function"){var a=e.getRootNode();if(a.nodeType===9||a.nodeType===11)return a}return e.nodeType===9?e:e.ownerDocument}var Jn=ce.d;ce.d={f:Ug,r:Gg,D:Yg,C:Vg,L:qg,m:Pg,X:Fg,S:Ig,M:Xg};function Ug(){var e=Jn.f(),a=ds();return e||a}function Gg(e){var a=ri(e);a!==null&&a.tag===5&&a.type==="form"?hy(a):Jn.r(e)}var Gi=typeof document>"u"?null:document;function fk(e,a,n){var t=Gi;if(t&&typeof a=="string"&&a){var i=en(a);i='link[rel="'+e+'"][href="'+i+'"]',typeof n=="string"&&(i+='[crossorigin="'+n+'"]'),kk.has(i)||(kk.add(i),e={rel:e,crossOrigin:n,href:a},t.querySelector(i)===null&&(a=t.createElement("link"),_a(a,"link",e),fa(a),t.head.appendChild(a)))}}function Yg(e){Jn.D(e),fk("dns-prefetch",e,null)}function Vg(e,a){Jn.C(e,a),fk("preconnect",e,a)}function qg(e,a,n){Jn.L(e,a,n);var t=Gi;if(t&&e&&a){var i='link[rel="preload"][as="'+en(a)+'"]';a==="image"&&n&&n.imageSrcSet?(i+='[imagesrcset="'+en(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(i+='[imagesizes="'+en(n.imageSizes)+'"]')):i+='[href="'+en(e)+'"]';var r=i;switch(a){case"style":r=Yi(e);break;case"script":r=Vi(e)}if(!(un.has(r)||(e=I({rel:"preload",href:a==="image"&&n&&n.imageSrcSet?void 0:e,as:a},n),un.set(r,e),t.querySelector(i)!==null||a==="style"&&t.querySelector(Ur(r))||a==="script"&&t.querySelector(Gr(r))))){var c=t.createElement("link");_a(c,"link",e),a==="style"&&(c[ll]=!0,c.onload=c.onerror=function(){Tc(c)}),fa(c),t.head.appendChild(c)}}}function Pg(e,a){Jn.m(e,a);var n=Gi;if(n&&e){var t=a&&typeof a.as=="string"?a.as:"script",i='link[rel="modulepreload"][as="'+en(t)+'"][href="'+en(e)+'"]',r=i;switch(t){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=Vi(e)}if(!un.has(r)&&(e=I({rel:"modulepreload",href:e},a),un.set(r,e),n.querySelector(i)===null)){switch(t){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Gr(r)))return}t=n.createElement("link"),_a(t,"link",e),fa(t),n.head.appendChild(t)}}}function Ig(e,a,n){Jn.S(e,a,n);var t=Gi;if(t&&e){var i=li(t).hoistableStyles,r=Yi(e);a=a||"default";var c=i.get(r);if(!c){var m={loading:0,preload:null};if(c=t.querySelector(Ur(r)))m.loading=5;else{e=I({rel:"stylesheet",href:e,"data-precedence":a},n),(n=un.get(r))&&dd(e,n);var k=c=t.createElement("link");fa(k),_a(k,"link",e),k._p=new Promise(function(S,T){k.onload=S,k.onerror=T}),k.addEventListener("load",function(){m.loading|=1}),k.addEventListener("error",function(){m.loading|=2}),m.loading|=4,hs(c,a,t)}c={type:"stylesheet",instance:c,count:1,state:m},i.set(r,c)}}}function Fg(e,a){Jn.X(e,a);var n=Gi;if(n&&e){var t=li(n).hoistableScripts,i=Vi(e),r=t.get(i);r||(r=n.querySelector(Gr(i)),r||(e=I({src:e,async:!0},a),(a=un.get(i))&&cd(e,a),r=n.createElement("script"),fa(r),_a(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},t.set(i,r))}}function Xg(e,a){Jn.M(e,a);var n=Gi;if(n&&e){var t=li(n).hoistableScripts,i=Vi(e),r=t.get(i);r||(r=n.querySelector(Gr(i)),r||(e=I({src:e,async:!0,type:"module"},a),(a=un.get(i))&&cd(e,a),r=n.createElement("script"),fa(r),_a(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},t.set(i,r))}}function hk(e,a,n,t){var i=(i=ia.current)?Hr(i):null;if(!i)throw Error(d(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Yi(n.href),a=li(i).hoistableStyles,t=a.get(n),t||(t={type:"style",instance:null,count:0,state:null},a.set(n,t)),t):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Yi(n.href);var r=li(i).hoistableStyles,c=r.get(e);if(c||(i=i.ownerDocument||i,c={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,c),(r=i.querySelector(Ur(e)))?r._p||(c.instance=r,c.state.loading=5):(r=un.get(e),r||(r={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},un.set(e,r)),Qg(i,e,r,c.state))),a&&t===null)throw Error(d(528,""));return c}if(a&&t!==null)throw Error(d(529,""));return null;case"script":return a=n.async,n=n.src,typeof n=="string"&&a&&typeof a!="function"&&typeof a!="symbol"?(n=Vi(n),a=li(i).hoistableScripts,t=a.get(n),t||(t={type:"script",instance:null,count:0,state:null},a.set(n,t)),t):{type:"void",instance:null,count:0,state:null};default:throw Error(d(444,e))}}function Yi(e){return'href="'+en(e)+'"'}function Ur(e){return'link[rel="stylesheet"]['+e+"]"}function gk(e){return I({},e,{"data-precedence":e.precedence,precedence:null})}function Qg(e,a,n,t){if(a=e.querySelector('link[rel="preload"][as="style"]['+a+"]")){if(a[ll]!==!0){t.loading=1;return}}else a=e.createElement("link"),a[ll]=!0,a.onload=a.onerror=Tc.bind(null,a),_a(a,"link",n),fa(a),e.head.appendChild(a);t.preload=a,a.addEventListener("load",function(){return t.loading|=1}),a.addEventListener("error",function(){return t.loading|=2})}function Vi(e){return'[src="'+en(e)+'"]'}function Gr(e){return"script[async]"+e}function bk(e,a,n){if(a.count++,a.instance===null)switch(a.type){case"style":var t=e.querySelector('style[data-href~="'+en(n.href)+'"]');if(t)return a.instance=t,fa(t),t;var i=I({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return t=(e.ownerDocument||e).createElement("style"),fa(t),_a(t,"style",i),hs(t,n.precedence,e),a.instance=t;case"stylesheet":i=Yi(n.href);var r=e.querySelector(Ur(i));if(r)return a.state.loading|=4,a.instance=r,fa(r),r;t=gk(n),(i=un.get(i))&&dd(t,i),r=(e.ownerDocument||e).createElement("link"),fa(r);var c=r;return c._p=new Promise(function(m,k){c.onload=m,c.onerror=k}),_a(r,"link",t),a.state.loading|=4,hs(r,n.precedence,e),a.instance=r;case"script":return r=Vi(n.src),(i=e.querySelector(Gr(r)))?(a.instance=i,fa(i),i):(t=n,(i=un.get(r))&&(t=I({},n),cd(t,i)),e=e.ownerDocument||e,i=e.createElement("script"),fa(i),_a(i,"link",t),e.head.appendChild(i),a.instance=i);case"void":return null;default:throw Error(d(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(t=a.instance,a.state.loading|=4,hs(t,n.precedence,e));return a.instance}function hs(e,a,n){for(var t=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=t.length?t[t.length-1]:null,r=i,c=0;c<t.length;c++){var m=t[c];if(m.dataset.precedence===a)r=m;else if(r!==i)break}r?r.parentNode.insertBefore(e,r.nextSibling):(a=n.nodeType===9?n.head:n,a.insertBefore(e,a.firstChild))}function dd(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function cd(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var gs=null;function vk(e,a,n){if(gs===null){var t=new Map,i=gs=new Map;i.set(n,t)}else i=gs,t=i.get(n),t||(t=new Map,i.set(n,t));if(t.has(e))return t;for(t.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var r=n[i];if(!(r[nr]||r[va]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var c=r.getAttribute(a)||"";c=e+c;var m=t.get(c);m?m.push(r):t.set(c,[r])}}return t}function md(e,a,n){e=e.ownerDocument||e,e.head.insertBefore(n,a==="title"?e.querySelector("head > title"):null)}function Wg(e,a,n){if(n===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!="string"||typeof a.href!="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!="string"||typeof a.href!="string"||a.href===""||a.onLoad||a.onError)break;switch(a.rel){case"stylesheet":return e=a.disabled,typeof a.precedence=="string"&&e==null;default:return!0}case"script":if(a.async&&typeof a.async!="function"&&typeof a.async!="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src=="string")return!0}return!1}function xk(e,a){return e==="img"&&a.src!=null&&a.src!==""&&a.onLoad==null&&a.loading!=="lazy"}function zk(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Sk(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Ak(e,a){typeof a.decode=="function"&&(e.imgCount++,a.complete||(e.imgBytes+=Sk(a),e.suspenseyImages.push(a)),e=Zg.bind(e),a.decode().then(e,e))}function Jg(e,a,n,t){if(n.type==="stylesheet"&&(typeof t.media!="string"||matchMedia(t.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var i=Yi(t.href),r=a.querySelector(Ur(i));if(r){a=r._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(e.count++,e=Yr.bind(e),a.then(e,e)),n.state.loading|=4,n.instance=r,fa(r);return}r=a.ownerDocument||a,t=gk(t),(i=un.get(i))&&dd(t,i),r=r.createElement("link"),fa(r);var c=r;c._p=new Promise(function(m,k){c.onload=m,c.onerror=k}),_a(r,"link",t),n.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,a),(a=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Yr.bind(e),a.addEventListener("load",n),a.addEventListener("error",n))}}var bs=0;function $g(e,a){return e.stylesheets&&e.count===0&&xs(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var t=setTimeout(function(){if(e.stylesheets&&xs(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+a);0<e.imgBytes&&bs===0&&(bs=62500*fg());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&xs(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>bs?50:800)+a);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(t),clearTimeout(i)}}:null}function _k(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)xs(e,e.stylesheets);else if(e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}}}function Yr(){this.count--,_k(this)}function Zg(){this.imgCount--,_k(this)}var vs=null;function xs(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,vs=new Map,a.forEach(eb,e),vs=null,Yr.call(e))}function eb(e,a){if(!(a.state.loading&4)){var n=vs.get(e);if(n)var t=n.get(null);else{n=new Map,vs.set(e,n);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<i.length;r++){var c=i[r];(c.nodeName==="LINK"||c.getAttribute("media")!=="not all")&&(n.set(c.dataset.precedence,c),t=c)}t&&n.set(null,t)}i=a.instance,c=i.getAttribute("data-precedence"),r=n.get(c)||t,r===t&&n.set(null,i),n.set(c,i),this.count++,t=Yr.bind(this),i.addEventListener("load",t),i.addEventListener("error",t),r?r.parentNode.insertBefore(i,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),a.state.loading|=4}}var qi={$$typeof:je,Provider:null,Consumer:null,_currentValue:H,_currentValue2:H,_threadCount:0};function ab(e,a,n,t,i,r,c,m,k){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ps(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ps(0),this.hiddenUpdates=Ps(null),this.identifierPrefix=t,this.onUncaughtError=i,this.onCaughtError=r,this.onRecoverableError=c,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=k,this.transitionTypes=null,this.incompleteTransitions=new Map}function Ck(e,a,n,t,i,r,c,m,k,S,T,K){return e=new ab(e,a,n,c,k,S,T,K,m),a=1,r===!0&&(a|=24),r=Da(3,null,null,a),e.current=r,r.stateNode=e,a=wo(),a.refCount++,e.pooledCache=a,a.refCount++,r.memoizedState={element:t,isDehydrated:n,cache:a},Bo(r),e}function wk(e){return e?(e=fi,e):fi}function jk(e,a,n,t,i,r){i=wk(i),t.context===null?t.context=i:t.pendingContext=i,t=ut(a),t.payload={element:n},r=r===void 0?null:r,r!==null&&(t.callback=r),n=dt(e,t,a),n!==null&&(Ga(n,e,a),br(n,e,a))}function Tk(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<a?n:a}}function yd(e,a){Tk(e,a),(e=e.alternate)&&Tk(e,a)}function Nk(e){if(e.tag===13||e.tag===31){var a=Ot(e,67108864);a!==null&&Ga(a,e,67108864),yd(e,67108864)}}function Bk(e){if(e.tag===13||e.tag===31){var a=Qa();a=Is(a);var n=Ot(e,a);n!==null&&Ga(n,e,a),yd(e,a)}}var Pi=!0;function nb(e,a,n,t){var i=ee.T;ee.T=null;var r=ce.p;try{ce.p=2,pd(e,a,n,t)}finally{ce.p=r,ee.T=i}}function tb(e,a,n,t){var i=ee.T;ee.T=null;var r=ce.p;try{ce.p=8,pd(e,a,n,t)}finally{ce.p=r,ee.T=i}}function pd(e,a,n,t){if(Pi){var i=kd(t);if(i===null)Qu(e,a,t,zs,n),Lk(e,t);else if(rb(i,e,a,n,t))t.stopPropagation();else if(Lk(e,t),a&4&&-1<ib.indexOf(e)){for(;i!==null;){var r=ri(i);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var c=Tt(r.pendingLanes);if(c!==0){var m=r;for(m.pendingLanes|=2,m.entangledLanes|=2;c;){var k=1<<31-Ya(c);m.entanglements[1]|=k,c&=~k}Bn(r),(Ge&6)===0&&(ss=pa()+500,Kr(0))}}break;case 31:case 13:m=Ot(r,2),m!==null&&Ga(m,r,2),ds(),yd(r,2)}if(r=kd(t),r===null&&Qu(e,a,t,zs,n),r===i)break;i=r}i!==null&&t.stopPropagation()}else Qu(e,a,t,null,n)}}function kd(e){return e=Zs(e),fd(e)}var zs=null;function fd(e){if(zs=null,e=Nt(e),e!==null){var a=p(e);if(a===null)e=null;else{var n=a.tag;if(n===13){if(e=f(a),e!==null)return e;e=null}else if(n===31){if(e=A(a),e!==null)return e;e=null}else if(n===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return zs=e,null}function Ek(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ti()){case $i:return 2;case Zi:return 8;case Mn:case al:return 32;case Ba:return 268435456;default:return 32}default:return 32}}var hd=!1,zt=null,St=null,At=null,Vr=new Map,qr=new Map,_t=[],ib="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Lk(e,a){switch(e){case"focusin":case"focusout":zt=null;break;case"dragenter":case"dragleave":St=null;break;case"mouseover":case"mouseout":At=null;break;case"pointerover":case"pointerout":Vr.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":qr.delete(a.pointerId)}}function Pr(e,a,n,t,i,r){return e===null||e.nativeEvent!==r?(e={blockedOn:a,domEventName:n,eventSystemFlags:t,nativeEvent:r,targetContainers:[i]},a!==null&&(a=ri(a),a!==null&&Nk(a)),e):(e.eventSystemFlags|=t,a=e.targetContainers,i!==null&&a.indexOf(i)===-1&&a.push(i),e)}function rb(e,a,n,t,i){switch(a){case"focusin":return zt=Pr(zt,e,a,n,t,i),!0;case"dragenter":return St=Pr(St,e,a,n,t,i),!0;case"mouseover":return At=Pr(At,e,a,n,t,i),!0;case"pointerover":var r=i.pointerId;return Vr.set(r,Pr(Vr.get(r)||null,e,a,n,t,i)),!0;case"gotpointercapture":return r=i.pointerId,qr.set(r,Pr(qr.get(r)||null,e,a,n,t,i)),!0}return!1}function Ok(e){var a=Nt(e.target);if(a!==null){var n=p(a);if(n!==null){if(a=n.tag,a===13){if(a=f(n),a!==null){e.blockedOn=a,Cc(e.priority,function(){Bk(n)});return}}else if(a===31){if(a=A(n),a!==null){e.blockedOn=a,Cc(e.priority,function(){Bk(n)});return}}else if(a===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ss(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var n=kd(e.nativeEvent);if(n===null){n=e.nativeEvent;var t=new n.constructor(n.type,n);$s=t,n.target.dispatchEvent(t),$s=null}else return a=ri(n),a!==null&&Nk(a),e.blockedOn=n,!1;a.shift()}return!0}function Kk(e,a,n){Ss(e)&&n.delete(a)}function lb(){hd=!1,zt!==null&&Ss(zt)&&(zt=null),St!==null&&Ss(St)&&(St=null),At!==null&&Ss(At)&&(At=null),Vr.forEach(Kk),qr.forEach(Kk)}function As(e,a){e.blockedOn===a&&(e.blockedOn=null,hd||(hd=!0,u.unstable_scheduleCallback(u.unstable_NormalPriority,lb)))}var _s=null;function Mk(e){_s!==e&&(_s=e,u.unstable_scheduleCallback(u.unstable_NormalPriority,function(){_s===e&&(_s=null);for(var a=0;a<e.length;a+=3){var n=e[a],t=e[a+1],i=e[a+2];if(typeof t!="function"){if(fd(t||n)===null)continue;break}var r=ri(n);r!==null&&(e.splice(a,3),a-=3,$o(r,{pending:!0,data:i,method:n.method,action:t},t,i))}}))}function Ii(e){function a(k){return As(k,e)}zt!==null&&As(zt,e),St!==null&&As(St,e),At!==null&&As(At,e),Vr.forEach(a),qr.forEach(a);for(var n=0;n<_t.length;n++){var t=_t[n];t.blockedOn===e&&(t.blockedOn=null)}for(;0<_t.length&&(n=_t[0],n.blockedOn===null);)Ok(n),n.blockedOn===null&&_t.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(t=0;t<n.length;t+=3){var i=n[t],r=n[t+1],c=i[Ma]||null;if(typeof r=="function")c||Mk(n);else if(c){var m=null;if(r&&r.hasAttribute("formAction")){if(i=r,c=r[Ma]||null)m=c.formAction;else if(fd(i)!==null)continue}else m=c.action;typeof m=="function"?n[t+1]=m:(n.splice(t,3),t-=3),Mk(n)}}}function Dk(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(c){return i=c})},focusReset:"manual",scroll:"manual"})}function a(){i!==null&&(i(),i=null),t||setTimeout(n,20)}function n(){if(!t&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var t=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",a),navigation.addEventListener("navigateerror",a),setTimeout(n,100),function(){t=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",a),navigation.removeEventListener("navigateerror",a),i!==null&&(i(),i=null)}}}function gd(e){this._internalRoot=e}Cs.prototype.render=gd.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(d(409));var n=a.current,t=Qa();jk(n,t,e,a,null,null)},Cs.prototype.unmount=gd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;jk(e.current,2,null,e,null,null),ds(),a[ii]=null}};function Cs(e){this._internalRoot=e}Cs.prototype.unstable_scheduleHydration=function(e){if(e){var a=_c();e={blockedOn:null,target:e,priority:a};for(var n=0;n<_t.length&&a!==0&&a<_t[n].priority;n++);_t.splice(n,0,e),n===0&&Ok(e)}};var Rk=l.version;if(Rk!=="19.3.1")throw Error(d(527,Rk,"19.3.1"));ce.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(d(188)):(e=Object.keys(e).join(","),Error(d(268,e)));return e=M(a),e=e!==null?N(e):null,e=e===null?null:e.stateNode,e};var sb={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:ee,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ws=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ws.isDisabled&&ws.supportsFiber)try{Zn=ws.inject(sb),wa=ws}catch{}}return Fr.createRoot=function(e,a){if(!y(e))throw Error(d(299));var n=!1,t="",i=wy,r=jy,c=Ty;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(t=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(r=a.onCaughtError),a.onRecoverableError!==void 0&&(c=a.onRecoverableError)),a=Ck(e,1,!1,null,null,n,t,null,i,r,c,Dk),e[ii]=a.current,Xu(e),new gd(a)},Fr.hydrateRoot=function(e,a,n){if(!y(e))throw Error(d(299));var t=!1,i="",r=wy,c=jy,m=Ty,k=null;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(m=n.onRecoverableError),n.formState!==void 0&&(k=n.formState)),a=Ck(e,1,!0,a,n??null,t,i,k,r,c,m,Dk),a.context=wk(null),n=a.current,t=Qa(),t=Is(t),i=ut(t),i.callback=null,dt(n,i,t),n=t,a.current.lanes=n,ar(a,n),Bn(a),e[ii]=a.current,Xu(e),new Cs(a)},Fr.version="19.3.1",Fr}var Xk;function gb(){if(Xk)return zd.exports;Xk=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(l){console.error(l)}}return u(),zd.exports=hb(),zd.exports}var bb=gb();const vb=vf(bb),xb="modulepreload",zb=function(u){return"/keremberk8/kodarena/onizleme-ana-site-tarzi/v9/"+u},Qk={},ya=function(l,s,d){let y=Promise.resolve();if(s&&s.length>0){let f=function(M){return Promise.all(M.map(N=>Promise.resolve(N).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};document.getElementsByTagName("link");const A=document.querySelector("meta[property=csp-nonce]"),B=(A==null?void 0:A.nonce)||(A==null?void 0:A.getAttribute("nonce"));y=f(s.map(M=>{if(M=zb(M),M in Qk)return;Qk[M]=!0;const N=M.endsWith(".css"),h=N?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${M}"]${h}`))return;const j=document.createElement("link");if(j.rel=N?"stylesheet":xb,N||(j.as="script"),j.crossOrigin="",j.href=M,B&&j.setAttribute("nonce",B),document.head.appendChild(j),N)return new Promise((G,fe)=>{j.addEventListener("load",G),j.addEventListener("error",()=>fe(new Error(`Unable to preload CSS for ${M}`)))})}))}function p(f){const A=new Event("vite:preloadError",{cancelable:!0});if(A.payload=f,window.dispatchEvent(A),!A.defaultPrevented)throw f}return y.then(f=>{for(const A of f||[])A.status==="rejected"&&p(A.reason);return l().catch(p)})},Ln=Object.create(null);Ln.open="0";Ln.close="1";Ln.ping="2";Ln.pong="3";Ln.message="4";Ln.upgrade="5";Ln.noop="6";const Bs=Object.create(null);Object.keys(Ln).forEach(u=>{Bs[Ln[u]]=u});const Id={type:"error",data:"parser error"},Sf=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Af=typeof ArrayBuffer=="function",_f=u=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(u):u&&u.buffer instanceof ArrayBuffer,lc=({type:u,data:l},s,d)=>Sf&&l instanceof Blob?s?d(l):Wk(l,d):Af&&(l instanceof ArrayBuffer||_f(l))?s?d(l):Wk(new Blob([l]),d):d(Ln[u]+(l||"")),Wk=(u,l)=>{const s=new FileReader;return s.onload=function(){const d=s.result.split(",")[1];l("b"+(d||""))},s.readAsDataURL(u)};function Jk(u){return u instanceof Uint8Array?u:u instanceof ArrayBuffer?new Uint8Array(u):new Uint8Array(u.buffer,u.byteOffset,u.byteLength)}let Cd;function Sb(u,l){if(Sf&&u.data instanceof Blob)return u.data.arrayBuffer().then(Jk).then(l);if(Af&&(u.data instanceof ArrayBuffer||_f(u.data)))return l(Jk(u.data));lc(u,!1,s=>{Cd||(Cd=new TextEncoder),l(Cd.encode(s))})}const $k="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Qr=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let u=0;u<$k.length;u++)Qr[$k.charCodeAt(u)]=u;const Ab=u=>{let l=u.length*.75,s=u.length,d,y=0,p,f,A,B;u[u.length-1]==="="&&(l--,u[u.length-2]==="="&&l--);const M=new ArrayBuffer(l),N=new Uint8Array(M);for(d=0;d<s;d+=4)p=Qr[u.charCodeAt(d)],f=Qr[u.charCodeAt(d+1)],A=Qr[u.charCodeAt(d+2)],B=Qr[u.charCodeAt(d+3)],N[y++]=p<<2|f>>4,N[y++]=(f&15)<<4|A>>2,N[y++]=(A&3)<<6|B&63;return M},_b=typeof ArrayBuffer=="function",sc=(u,l)=>{if(typeof u!="string")return{type:"message",data:Cf(u,l)};const s=u.charAt(0);return s==="b"?{type:"message",data:Cb(u.substring(1),l)}:Bs[s]?u.length>1?{type:Bs[s],data:u.substring(1)}:{type:Bs[s]}:Id},Cb=(u,l)=>{if(_b){const s=Ab(u);return Cf(s,l)}else return{base64:!0,data:u}},Cf=(u,l)=>{switch(l){case"blob":return u instanceof Blob?u:new Blob([u]);case"arraybuffer":default:return u instanceof ArrayBuffer?u:u.buffer}},wf="",wb=(u,l)=>{const s=u.length,d=new Array(s);let y=0;u.forEach((p,f)=>{lc(p,!1,A=>{d[f]=A,++y===s&&l(d.join(wf))})})},jb=(u,l)=>{const s=u.split(wf),d=[];for(let y=0;y<s.length;y++){const p=sc(s[y],l);if(d.push(p),p.type==="error")break}return d};function Tb(){return new TransformStream({transform(u,l){Sb(u,s=>{const d=s.length;let y;if(d<126)y=new Uint8Array(1),new DataView(y.buffer).setUint8(0,d);else if(d<65536){y=new Uint8Array(3);const p=new DataView(y.buffer);p.setUint8(0,126),p.setUint16(1,d)}else{y=new Uint8Array(9);const p=new DataView(y.buffer);p.setUint8(0,127),p.setBigUint64(1,BigInt(d))}u.data&&typeof u.data!="string"&&(y[0]|=128),l.enqueue(y),l.enqueue(s)})}})}let wd;function js(u){return u.reduce((l,s)=>l+s.length,0)}function Ts(u,l){if(u[0].length===l)return u.shift();const s=new Uint8Array(l);let d=0;for(let y=0;y<l;y++)s[y]=u[0][d++],d===u[0].length&&(u.shift(),d=0);return u.length&&d<u[0].length&&(u[0]=u[0].slice(d)),s}function Nb(u,l){wd||(wd=new TextDecoder);const s=[];let d=0,y=-1,p=!1;return new TransformStream({transform(f,A){for(s.push(f);;){if(d===0){if(js(s)<1)break;const B=Ts(s,1);p=(B[0]&128)===128,y=B[0]&127,y<126?d=3:y===126?d=1:d=2}else if(d===1){if(js(s)<2)break;const B=Ts(s,2);y=new DataView(B.buffer,B.byteOffset,B.length).getUint16(0),d=3}else if(d===2){if(js(s)<8)break;const B=Ts(s,8),M=new DataView(B.buffer,B.byteOffset,B.length),N=M.getUint32(0);if(N>Math.pow(2,21)-1){A.enqueue(Id);break}y=N*Math.pow(2,32)+M.getUint32(4),d=3}else{if(js(s)<y)break;const B=Ts(s,y);A.enqueue(sc(p?B:wd.decode(B),l)),d=0}if(y===0||y>u){A.enqueue(Id);break}}}})}const jf=4;function ma(u){if(u)return Bb(u)}function Bb(u){for(var l in ma.prototype)u[l]=ma.prototype[l];return u}ma.prototype.on=ma.prototype.addEventListener=function(u,l){return this._callbacks=this._callbacks||{},(this._callbacks["$"+u]=this._callbacks["$"+u]||[]).push(l),this};ma.prototype.once=function(u,l){function s(){this.off(u,s),l.apply(this,arguments)}return s.fn=l,this.on(u,s),this};ma.prototype.off=ma.prototype.removeListener=ma.prototype.removeAllListeners=ma.prototype.removeEventListener=function(u,l){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var s=this._callbacks["$"+u];if(!s)return this;if(arguments.length==1)return delete this._callbacks["$"+u],this;for(var d,y=0;y<s.length;y++)if(d=s[y],d===l||d.fn===l){s.splice(y,1);break}return s.length===0&&delete this._callbacks["$"+u],this};ma.prototype.emit=function(u){this._callbacks=this._callbacks||{};for(var l=new Array(arguments.length-1),s=this._callbacks["$"+u],d=1;d<arguments.length;d++)l[d-1]=arguments[d];if(s){s=s.slice(0);for(var d=0,y=s.length;d<y;++d)s[d].apply(this,l)}return this};ma.prototype.emitReserved=ma.prototype.emit;ma.prototype.listeners=function(u){return this._callbacks=this._callbacks||{},this._callbacks["$"+u]||[]};ma.prototype.hasListeners=function(u){return!!this.listeners(u).length};const Ys=typeof Promise=="function"&&typeof Promise.resolve=="function"?l=>Promise.resolve().then(l):(l,s)=>s(l,0),dn=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),Eb="arraybuffer";function Tf(u,...l){return l.reduce((s,d)=>(u.hasOwnProperty(d)&&(s[d]=u[d]),s),{})}const Lb=dn.setTimeout,Ob=dn.clearTimeout;function Vs(u,l){l.useNativeTimers?(u.setTimeoutFn=Lb.bind(dn),u.clearTimeoutFn=Ob.bind(dn)):(u.setTimeoutFn=dn.setTimeout.bind(dn),u.clearTimeoutFn=dn.clearTimeout.bind(dn))}function Kb(u){var l;return typeof u=="string"?Mb(u):Math.ceil(((l=u.byteLength)!==null&&l!==void 0?l:u.size)/3)*4}function Mb(u){let l=0,s=0;for(let d=0,y=u.length;d<y;d++)l=u.charCodeAt(d),l<128?s+=1:l<2048?s+=2:l<55296||l>=57344?s+=3:(d++,s+=4);return s}function Nf(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function Db(u){let l="";for(let s in u)u.hasOwnProperty(s)&&(l.length&&(l+="&"),l+=encodeURIComponent(s)+"="+encodeURIComponent(u[s]));return l}function Rb(u){let l={},s=u.split("&");for(let d=0,y=s.length;d<y;d++){let p=s[d].split("=");l[decodeURIComponent(p[0])]=decodeURIComponent(p.slice(1).join("="))}return l}class Hb extends Error{constructor(l,s,d){super(l),this.description=s,this.context=d,this.type="TransportError"}}class oc extends ma{constructor(l){super(),this.writable=!1,Vs(this,l),this.opts=l,this.query=l.query,this.socket=l.socket,this.supportsBinary=!l.forceBase64}onError(l,s,d){return super.emitReserved("error",new Hb(l,s,d)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(l){this.readyState==="open"&&this.write(l)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(l){const s=sc(l,this.socket.binaryType);this.onPacket(s)}onPacket(l){super.emitReserved("packet",l)}onClose(l){this.readyState="closed",super.emitReserved("close",l)}pause(l){}createUri(l,s={}){return l+"://"+this._hostname()+this._port()+this.opts.path+this._query(s)}_hostname(){const l=this.opts.hostname;return l.indexOf(":")===-1?l:"["+l+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(l){const s=Db(l);return s.length?"?"+s:""}}class Ub extends oc{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(l){this.readyState="pausing";const s=()=>{this.readyState="paused",l()};if(this._polling||!this.writable){let d=0;this._polling&&(d++,this.once("pollComplete",function(){--d||s()})),this.writable||(d++,this.once("drain",function(){--d||s()}))}else s()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(l){const s=d=>{if(this.readyState==="opening"&&d.type==="open"&&this.onOpen(),d.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(d)};jb(l,this.socket.binaryType).forEach(s),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){this.readyState==="open"&&this.write([{type:"close"}])}write(l){this.writable=!1,wb(l,s=>{this.doWrite(s,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const l=this.opts.secure?"https":"http",s=this.query||{};return this.opts.timestampRequests!==!1&&(s[this.opts.timestampParam]=Nf()),!this.supportsBinary&&!s.sid&&(s.b64=1),this.createUri(l,s)}}let Bf=!1;try{Bf=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const Gb=Bf;function Yb(){}class Vb extends Ub{constructor(l){if(super(l),typeof location<"u"){const s=location.protocol==="https:";let d=location.port;d||(d=s?"443":"80"),this.xd=typeof location<"u"&&l.hostname!==location.hostname||d!==l.port}}doWrite(l,s){const d=this.request({method:"POST",data:l});d.on("success",s),d.on("error",(y,p)=>{this.onError("xhr post error",y,p)})}doPoll(){const l=this.request();l.on("data",this.onData.bind(this)),l.on("error",(s,d)=>{this.onError("xhr poll error",s,d)}),this.pollXhr=l}}class En extends ma{constructor(l,s,d){super(),this.createRequest=l,Vs(this,d),this._opts=d,this._method=d.method||"GET",this._uri=s,this._data=d.data!==void 0?d.data:null,this._create()}_create(){var l;const s=Tf(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");s.xdomain=!!this._opts.xd;const d=this._xhr=this.createRequest(s);try{d.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){d.setDisableHeaderCheck&&d.setDisableHeaderCheck(!0);for(let y in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(y)&&d.setRequestHeader(y,this._opts.extraHeaders[y])}}catch{}if(this._method==="POST")try{d.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{d.setRequestHeader("Accept","*/*")}catch{}(l=this._opts.cookieJar)===null||l===void 0||l.addCookies(d),"withCredentials"in d&&(d.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(d.timeout=this._opts.requestTimeout),d.onreadystatechange=()=>{var y;d.readyState===3&&((y=this._opts.cookieJar)===null||y===void 0||y.parseCookies(d.getResponseHeader("set-cookie"))),d.readyState===4&&(d.status===200||d.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof d.status=="number"?d.status:0)},0))},d.send(this._data)}catch(y){this.setTimeoutFn(()=>{this._onError(y)},0);return}typeof document<"u"&&(this._index=En.requestsCount++,En.requests[this._index]=this)}_onError(l){this.emitReserved("error",l,this._xhr),this._cleanup(!0)}_cleanup(l){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=Yb,l)try{this._xhr.abort()}catch{}typeof document<"u"&&delete En.requests[this._index],this._xhr=null}}_onLoad(){const l=this._xhr.responseText;l!==null&&(this.emitReserved("data",l),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}En.requestsCount=0;En.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",Zk);else if(typeof addEventListener=="function"){const u="onpagehide"in dn?"pagehide":"unload";addEventListener(u,Zk,!1)}}function Zk(){for(let u in En.requests)En.requests.hasOwnProperty(u)&&En.requests[u].abort()}const qb=(function(){const u=Ef({xdomain:!1});return u&&u.responseType!==null})();class Pb extends Vb{constructor(l){super(l);const s=l&&l.forceBase64;this.supportsBinary=qb&&!s}request(l={}){return Object.assign(l,{xd:this.xd},this.opts),new En(Ef,this.uri(),l)}}function Ef(u){const l=u.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!l||Gb))return new XMLHttpRequest}catch{}if(!l)try{return new dn[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Lf=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class Ib extends oc{get name(){return"websocket"}doOpen(){const l=this.uri(),s=this.opts.protocols,d=Lf?{}:Tf(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(d.headers=Object.assign({},this.opts.extraHeaders));try{this.ws=this.createSocket(l,s,d)}catch(y){return this.emitReserved("error",y)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=l=>this.onClose({description:"websocket connection closed",context:l}),this.ws.onmessage=l=>this.onData(l.data),this.ws.onerror=l=>this.onError("websocket error",l)}write(l){this.writable=!1;for(let s=0;s<l.length;s++){const d=l[s],y=s===l.length-1;lc(d,this.supportsBinary,p=>{try{this.doWrite(d,p)}catch{}y&&Ys(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const l=this.opts.secure?"wss":"ws",s=this.query||{};return this.opts.timestampRequests&&(s[this.opts.timestampParam]=Nf()),this.supportsBinary||(s.b64=1),this.createUri(l,s)}}const jd=dn.WebSocket||dn.MozWebSocket;class Fb extends Ib{createSocket(l,s,d){return Lf?new jd(l,s,d):s?new jd(l,s):new jd(l)}doWrite(l,s){this.ws.send(s)}}class Xb extends oc{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(l){return this.emitReserved("error",l)}this._transport.closed.then(()=>{this.onClose()}).catch(l=>{this.onError("webtransport error",l)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(l=>{const s=Nb(Number.MAX_SAFE_INTEGER,this.socket.binaryType),d=l.readable.pipeThrough(s).getReader(),y=Tb();y.readable.pipeTo(l.writable),this._writer=y.writable.getWriter();const p=()=>{d.read().then(({done:A,value:B})=>{A||(this.onPacket(B),p())}).catch(A=>{})};p();const f={type:"open"};this.query.sid&&(f.data=`{"sid":"${this.query.sid}"}`),this._writer.write(f).then(()=>this.onOpen())})})}write(l){this.writable=!1;for(let s=0;s<l.length;s++){const d=l[s],y=s===l.length-1;this._writer.write(d).then(()=>{y&&Ys(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var l;(l=this._transport)===null||l===void 0||l.close()}}const Qb={websocket:Fb,webtransport:Xb,polling:Pb},Wb=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,Jb=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function Fd(u){if(u.length>8e3)throw"URI too long";const l=u,s=u.indexOf("["),d=u.indexOf("]");s!=-1&&d!=-1&&(u=u.substring(0,s)+u.substring(s,d).replace(/:/g,";")+u.substring(d,u.length));let y=Wb.exec(u||""),p={},f=14;for(;f--;)p[Jb[f]]=y[f]||"";return s!=-1&&d!=-1&&(p.source=l,p.host=p.host.substring(1,p.host.length-1).replace(/;/g,":"),p.authority=p.authority.replace("[","").replace("]","").replace(/;/g,":"),p.ipv6uri=!0),p.pathNames=$b(p,p.path),p.queryKey=Zb(p,p.query),p}function $b(u,l){const s=/\/{2,9}/g,d=l.replace(s,"/").split("/");return(l.slice(0,1)=="/"||l.length===0)&&d.splice(0,1),l.slice(-1)=="/"&&d.splice(d.length-1,1),d}function Zb(u,l){const s={};return l.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(d,y,p){y&&(s[y]=p)}),s}const Xd=typeof addEventListener=="function"&&typeof removeEventListener=="function",Es=[],e1=2147483647;Xd&&addEventListener("offline",()=>{Es.forEach(u=>u())},!1);let Of=class Fi extends ma{constructor(l,s={}){var d,y;if(super(),this.binaryType=Eb,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,l&&typeof l=="object"&&(s=l,l=null),l){const p=Fd(l);s.hostname=p.host,s.secure=p.protocol==="https"||p.protocol==="wss",s.port=p.port,p.query&&(s.query=p.query)}else s.host&&(s.hostname=Fd(s.host).host);if(Vs(this,s),this.secure=s.secure!=null?s.secure:typeof location<"u"&&location.protocol==="https:",s.hostname&&!s.port&&(s.port=this.secure?"443":"80"),this.hostname=s.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=s.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),s.transportImplementations&&s.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");s.transportImplementations||!((d=s.transports)===null||d===void 0)&&d.length&&typeof s.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((y=s.transportImplementations)!==null&&y!==void 0?y:s.transports).forEach(p=>{const f=p.prototype.name;this.transports.push(f),this._transportsByName[f]=p})):(this.transports=s.transports?[...s.transports]:["polling","websocket","webtransport"],this._transportsByName=Qb),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},s),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=Rb(this.opts.query)),Xd&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},Es.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(l){const s=Object.assign({},this.opts.query);s.EIO=jf,s.transport=l,this.id&&(s.sid=this.id);const d=Object.assign({},this.opts,{query:s,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[l]);return new this._transportsByName[l](d)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const l=this.opts.rememberUpgrade&&Fi.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const s=this.createTransport(l);s.open(),this.setTransport(s)}setTransport(l){this.transport&&this.transport.removeAllListeners(),this.transport=l,l.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",s=>this._onClose("transport close",s))}_probe(l){let s=this.createTransport(l),d=!1;Fi.priorWebsocketSuccess=!1;const y=()=>{d||(s.send([{type:"ping",data:"probe"}]),s.once("packet",h=>{if(!d)if(h.type==="pong"&&h.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",s),!s)return;Fi.priorWebsocketSuccess=s.name==="websocket",this.transport.pause(()=>{d||this.readyState!=="closed"&&(N(),this.setTransport(s),s.send([{type:"upgrade"}]),this.upgrading=!1,this.emitReserved("upgrade",s),s=null,this.flush())})}else{const j=new Error("probe error");j.transport=s.name,p(),this.emitReserved("upgradeError",j)}}))};function p(){d||(d=!0,N(),s.close(),s=null)}const f=h=>{const j=new Error("probe error: "+h);j.transport=s.name,p(),this.emitReserved("upgradeError",j)};function A(){f("transport closed")}function B(){f("socket closed")}function M(h){s&&h.name!==s.name&&p()}const N=()=>{s.removeListener("open",y),s.removeListener("error",f),s.removeListener("close",A),this.off("close",B),this.off("upgrading",M)};s.once("open",y),s.once("error",f),s.once("close",A),this.once("close",B),this.once("upgrading",M),this._upgrades.indexOf("webtransport")!==-1&&l!=="webtransport"?this.setTimeoutFn(()=>{d||s.open()},200):s.open()}onOpen(){if(this.readyState==="closing"&&this.writeBuffer.length===0)return this._doClose();if(this.readyState="open",Fi.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let l=0;l<this._upgrades.length;l++)this._probe(this._upgrades[l])}_onPacket(l){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",l),this.emitReserved("heartbeat"),l.type){case"open":this.onHandshake(JSON.parse(l.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const s=new Error("server error");s.code=l.data,this._onError(s);break;case"message":this.emitReserved("data",l.data),this.emitReserved("message",l.data);break}}onHandshake(l){this.emitReserved("handshake",l),this.id=l.sid,this.transport.query.sid=l.sid,this._upgrades=this._filterUpgrades(l.upgrades),this._pingInterval=l.pingInterval,this._pingTimeout=l.pingTimeout,this._maxPayload=l.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const l=Math.min(this._pingInterval+this._pingTimeout,e1);this._pingTimeoutTime=Date.now()+l,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},l),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const l=this._getWritablePackets();this.transport.send(l),this._prevBufferLen=l.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let s=1;for(let d=0;d<this.writeBuffer.length;d++){const y=this.writeBuffer[d].data;if(y&&(s+=Kb(y)),d>0&&s>this._maxPayload)return this.writeBuffer.slice(0,d);s+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const l=Date.now()>this._pingTimeoutTime;return l&&(this._pingTimeoutTime=0,Ys(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),l}write(l,s,d){return this._sendPacket("message",l,s,d),this}send(l,s,d){return this._sendPacket("message",l,s,d),this}_sendPacket(l,s,d,y){if(typeof s=="function"&&(y=s,s=void 0),typeof d=="function"&&(y=d,d={}),this.readyState==="closing"||this.readyState==="closed")return;d=d||{},d.compress=d.compress!==!1;const p={type:l,data:s,options:d};this.emitReserved("packetCreate",p),this.writeBuffer.push(p),y&&this.once("flush",y),this.flush()}close(){const l=()=>{this.off("upgrade",l),this.off("upgradeError",l),this._doClose()},s=()=>{this.once("upgrade",l),this.once("upgradeError",l)};if(this.readyState==="opening"||this.readyState==="open"){const d=this.readyState==="opening";this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?s():this._doClose()}):this.upgrading?s():d||this._doClose()}return this}_doClose(){this._onClose("forced close")}_onError(l){if(Fi.priorWebsocketSuccess=!1,this.readyState==="closing")return this._doClose();if(this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",l),this._onClose("transport error",l)}_onClose(l,s){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),Xd&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const d=Es.indexOf(this._offlineEventListener);d!==-1&&Es.splice(d,1)}this.readyState="closed",this.id=null,this.emitReserved("close",l,s),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(l){const s=[];for(let d=0;d<l.length;d++)~this.transports.indexOf(l[d])&&s.push(l[d]);return s}};Of.protocol=jf;function a1(u,l="",s){let d=u;s=s||typeof location<"u"&&location,u==null&&(u=s.protocol+"//"+s.host),typeof u=="string"&&(u.charAt(0)==="/"&&(u.charAt(1)==="/"?u=s.protocol+u:u=s.host+u),/^(https?|wss?):\/\//.test(u)||(typeof s<"u"?u=s.protocol+"//"+u:u="https://"+u),d=Fd(u)),d.port||(/^(http|ws)$/.test(d.protocol)?d.port="80":/^(http|ws)s$/.test(d.protocol)&&(d.port="443")),d.path=d.path||"/";const p=d.host.indexOf(":")!==-1?"["+d.host+"]":d.host;return d.id=d.protocol+"://"+p+":"+d.port+l,d.href=d.protocol+"://"+p+(s&&s.port===d.port?"":":"+d.port),d}const n1=typeof ArrayBuffer=="function",t1=u=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(u):u.buffer instanceof ArrayBuffer,Kf=Object.prototype.toString,i1=typeof Blob=="function"||typeof Blob<"u"&&Kf.call(Blob)==="[object BlobConstructor]",r1=typeof File=="function"||typeof File<"u"&&Kf.call(File)==="[object FileConstructor]";function uc(u){return n1&&(u instanceof ArrayBuffer||t1(u))||i1&&u instanceof Blob||r1&&u instanceof File}function Ls(u,l){if(!u||typeof u!="object")return!1;if(Array.isArray(u)){for(let s=0,d=u.length;s<d;s++)if(Ls(u[s]))return!0;return!1}if(uc(u))return!0;if(u.toJSON&&typeof u.toJSON=="function"&&arguments.length===1)return Ls(u.toJSON(),!0);for(const s in u)if(Object.prototype.hasOwnProperty.call(u,s)&&Ls(u[s]))return!0;return!1}function l1(u){const l=[],s=u.data,d=u;return d.data=Os(s,l),d.attachments=l.length,{packet:d,buffers:l}}function Os(u,l,s){if(!u)return u;if(uc(u)){const d={_placeholder:!0,num:l.length};return l.push(u),d}else if(Array.isArray(u)){const d=new Array(u.length);for(let y=0;y<u.length;y++)d[y]=Os(u[y],l);return d}else if(typeof u=="object"&&!(u instanceof Date)){if(u.toJSON&&typeof u.toJSON=="function"&&!s)return Os(u.toJSON(),l,!0);const d={};for(const y in u)Object.prototype.hasOwnProperty.call(u,y)&&(d[y]=Os(u[y],l));return d}return u}function s1(u,l){return u.data=Qd(u.data,l),delete u.attachments,u}function Qd(u,l){if(!u)return u;if(u&&u._placeholder===!0){if(typeof u.num=="number"&&u.num>=0&&u.num<l.length)return l[u.num];throw new Error("illegal attachments")}else if(Array.isArray(u))for(let s=0;s<u.length;s++)u[s]=Qd(u[s],l);else if(typeof u=="object")for(const s in u)Object.prototype.hasOwnProperty.call(u,s)&&(u[s]=Qd(u[s],l));return u}const o1=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var De;(function(u){u[u.CONNECT=0]="CONNECT",u[u.DISCONNECT=1]="DISCONNECT",u[u.EVENT=2]="EVENT",u[u.ACK=3]="ACK",u[u.CONNECT_ERROR=4]="CONNECT_ERROR",u[u.BINARY_EVENT=5]="BINARY_EVENT",u[u.BINARY_ACK=6]="BINARY_ACK"})(De||(De={}));class u1{constructor(l){this.replacer=l}encode(l){return(l.type===De.EVENT||l.type===De.ACK)&&Ls(l)?this.encodeAsBinary({type:l.type===De.EVENT?De.BINARY_EVENT:De.BINARY_ACK,nsp:l.nsp,data:l.data,id:l.id}):[this.encodeAsString(l)]}encodeAsString(l){let s=""+l.type;return(l.type===De.BINARY_EVENT||l.type===De.BINARY_ACK)&&(s+=l.attachments+"-"),l.nsp&&l.nsp!=="/"&&(s+=l.nsp+","),l.id!=null&&(s+=l.id),l.data!=null&&(s+=JSON.stringify(l.data,this.replacer)),s}encodeAsBinary(l){const s=l1(l),d=this.encodeAsString(s.packet),y=s.buffers;return y.unshift(d),y}}class dc extends ma{constructor(l){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof l=="function"?{reviver:l}:l)}add(l){let s;if(typeof l=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");s=this.decodeString(l);const d=s.type===De.BINARY_EVENT;d||s.type===De.BINARY_ACK?(s.type=d?De.EVENT:De.ACK,this.reconstructor=new d1(s)):super.emitReserved("decoded",s)}else if(uc(l)||l.base64)if(this.reconstructor)s=this.reconstructor.takeBinaryData(l),s&&(this.reconstructor=null,super.emitReserved("decoded",s));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+l)}decodeString(l){let s=0;const d={type:Number(l.charAt(0))};if(De[d.type]===void 0)throw new Error("unknown packet type "+d.type);if(d.type===De.BINARY_EVENT||d.type===De.BINARY_ACK){const p=s+1;for(;l.charAt(++s)!=="-"&&s!=l.length;);const f=l.substring(p,s);if(f!=Number(f)||l.charAt(s)!=="-")throw new Error("Illegal attachments");const A=Number(f);if(!c1(A)||A<1)throw new Error("Illegal attachments");if(A>this.opts.maxAttachments)throw new Error("too many attachments");d.attachments=A}if(l.charAt(s+1)==="/"){const p=s+1;for(;++s&&!(l.charAt(s)===","||s===l.length););d.nsp=l.substring(p,s)}else d.nsp="/";const y=l.charAt(s+1);if(y!==""&&Number(y)==y){const p=s+1;for(;++s;){const f=l.charAt(s);if(f==null||Number(f)!=f){--s;break}if(s===l.length)break}d.id=Number(l.substring(p,s+1))}if(l.charAt(++s)){const p=this.tryParse(l.substr(s));if(dc.isPayloadValid(d.type,p))d.data=p;else throw new Error("invalid payload")}return d}tryParse(l){try{return JSON.parse(l,this.opts.reviver)}catch{return!1}}static isPayloadValid(l,s){switch(l){case De.CONNECT:return ef(s);case De.DISCONNECT:return s===void 0;case De.CONNECT_ERROR:return typeof s=="string"||ef(s);case De.EVENT:case De.BINARY_EVENT:return Array.isArray(s)&&(typeof s[0]=="number"||typeof s[0]=="string"&&o1.indexOf(s[0])===-1);case De.ACK:case De.BINARY_ACK:return Array.isArray(s)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class d1{constructor(l){this.packet=l,this.buffers=[],this.reconPack=l}takeBinaryData(l){if(this.buffers.push(l),this.buffers.length===this.reconPack.attachments){const s=s1(this.reconPack,this.buffers);return this.finishedReconstruction(),s}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const c1=Number.isInteger||function(u){return typeof u=="number"&&isFinite(u)&&Math.floor(u)===u};function ef(u){return Object.prototype.toString.call(u)==="[object Object]"}const m1=Object.freeze(Object.defineProperty({__proto__:null,Decoder:dc,Encoder:u1,get PacketType(){return De}},Symbol.toStringTag,{value:"Module"}));function bn(u,l,s){return u.on(l,s),function(){u.off(l,s)}}const y1=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class Mf extends ma{constructor(l,s,d){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=l,this.nsp=s,d&&d.auth&&(this.auth=d.auth),this._opts=Object.assign({},d),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const l=this.io;this.subs=[bn(l,"open",this.onopen.bind(this)),bn(l,"packet",this.onpacket.bind(this)),bn(l,"error",this.onerror.bind(this)),bn(l,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...l){return l.unshift("message"),this.emit.apply(this,l),this}emit(l,...s){var d,y,p;if(y1.hasOwnProperty(l))throw new Error('"'+l.toString()+'" is a reserved event name');if(s.unshift(l),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(s),this;const f={type:De.EVENT,data:s};if(f.options={},f.options.compress=this.flags.compress!==!1,typeof s[s.length-1]=="function"){const N=this.ids++,h=s.pop();this._registerAckCallback(N,h),f.id=N}const A=(y=(d=this.io.engine)===null||d===void 0?void 0:d.transport)===null||y===void 0?void 0:y.writable,B=this.connected&&!(!((p=this.io.engine)===null||p===void 0)&&p._hasPingExpired());return this.flags.volatile&&!A||(B?(this.notifyOutgoingListeners(f),this.packet(f)):this.sendBuffer.push(f)),this.flags={},this}_registerAckCallback(l,s){var d;const y=(d=this.flags.timeout)!==null&&d!==void 0?d:this._opts.ackTimeout;if(y===void 0){this.acks[l]=s;return}const p=this.io.setTimeoutFn(()=>{delete this.acks[l];for(let A=0;A<this.sendBuffer.length;A++)this.sendBuffer[A].id===l&&this.sendBuffer.splice(A,1);s.call(this,new Error("operation has timed out"))},y),f=(...A)=>{this.io.clearTimeoutFn(p),s.apply(this,A)};f.withError=!0,this.acks[l]=f}emitWithAck(l,...s){return new Promise((d,y)=>{const p=(f,A)=>f?y(f):d(A);p.withError=!0,s.push(p),this.emit(l,...s)})}_addToQueue(l){let s;typeof l[l.length-1]=="function"&&(s=l.pop());const d={id:this._queueSeq++,tryCount:0,pending:!1,args:l,flags:Object.assign({fromQueue:!0},this.flags)};l.push((y,...p)=>(this._queue[0],y!==null?d.tryCount>this._opts.retries&&(this._queue.shift(),s&&s(y)):(this._queue.shift(),s&&s(null,...p)),d.pending=!1,this._drainQueue())),this._queue.push(d),this._drainQueue()}_drainQueue(l=!1){if(!this.connected||this._queue.length===0)return;const s=this._queue[0];s.pending&&!l||(s.pending=!0,s.tryCount++,this.flags=s.flags,this.emit.apply(this,s.args))}packet(l){l.nsp=this.nsp,this.io._packet(l)}onopen(){typeof this.auth=="function"?this.auth(l=>{this._sendConnectPacket(l)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(l){this.packet({type:De.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},l):l})}onerror(l){this.connected||this.emitReserved("connect_error",l)}onclose(l,s){this.connected=!1,delete this.id,this.emitReserved("disconnect",l,s),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(l=>{if(!this.sendBuffer.some(d=>String(d.id)===l)){const d=this.acks[l];delete this.acks[l],d.withError&&d.call(this,new Error("socket has been disconnected"))}})}onpacket(l){if(l.nsp===this.nsp)switch(l.type){case De.CONNECT:l.data&&l.data.sid?this.onconnect(l.data.sid,l.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case De.EVENT:case De.BINARY_EVENT:this.onevent(l);break;case De.ACK:case De.BINARY_ACK:this.onack(l);break;case De.DISCONNECT:this.ondisconnect();break;case De.CONNECT_ERROR:this.destroy();const d=new Error(l.data.message);d.data=l.data.data,this.emitReserved("connect_error",d);break}}onevent(l){const s=l.data||[];l.id!=null&&s.push(this.ack(l.id)),this.connected?this.emitEvent(s):this.receiveBuffer.push(Object.freeze(s))}emitEvent(l){if(this._anyListeners&&this._anyListeners.length){const s=this._anyListeners.slice();for(const d of s)d.apply(this,l)}super.emit.apply(this,l),this._pid&&l.length&&typeof l[l.length-1]=="string"&&(this._lastOffset=l[l.length-1])}ack(l){const s=this;let d=!1;return function(...y){d||(d=!0,s.packet({type:De.ACK,id:l,data:y}))}}onack(l){const s=this.acks[l.id];typeof s=="function"&&(delete this.acks[l.id],s.withError&&l.data.unshift(null),s.apply(this,l.data))}onconnect(l,s){this.id=l,this.recovered=s&&this._pid===s,this._pid=s,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(l=>this.emitEvent(l)),this.receiveBuffer=[],this.sendBuffer.forEach(l=>{this.notifyOutgoingListeners(l),this.packet(l)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(l=>l()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:De.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(l){return this.flags.compress=l,this}get volatile(){return this.flags.volatile=!0,this}timeout(l){return this.flags.timeout=l,this}onAny(l){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(l),this}prependAny(l){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(l),this}offAny(l){if(!this._anyListeners)return this;if(l){const s=this._anyListeners;for(let d=0;d<s.length;d++)if(l===s[d])return s.splice(d,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(l){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(l),this}prependAnyOutgoing(l){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(l),this}offAnyOutgoing(l){if(!this._anyOutgoingListeners)return this;if(l){const s=this._anyOutgoingListeners;for(let d=0;d<s.length;d++)if(l===s[d])return s.splice(d,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(l){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const s=this._anyOutgoingListeners.slice();for(const d of s)d.apply(this,l.data)}}}function Wi(u){u=u||{},this.ms=u.min||100,this.max=u.max||1e4,this.factor=u.factor||2,this.jitter=u.jitter>0&&u.jitter<=1?u.jitter:0,this.attempts=0}Wi.prototype.duration=function(){var u=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var l=Math.random(),s=Math.floor(l*this.jitter*u);u=(Math.floor(l*10)&1)==0?u-s:u+s}return Math.min(u,this.max)|0};Wi.prototype.reset=function(){this.attempts=0};Wi.prototype.setMin=function(u){this.ms=u};Wi.prototype.setMax=function(u){this.max=u};Wi.prototype.setJitter=function(u){this.jitter=u};class Wd extends ma{constructor(l,s){var d;super(),this.nsps={},this.subs=[],l&&typeof l=="object"&&(s=l,l=void 0),s=s||{},s.path=s.path||"/socket.io",this.opts=s,Vs(this,s),this.reconnection(s.reconnection!==!1),this.reconnectionAttempts(s.reconnectionAttempts||1/0),this.reconnectionDelay(s.reconnectionDelay||1e3),this.reconnectionDelayMax(s.reconnectionDelayMax||5e3),this.randomizationFactor((d=s.randomizationFactor)!==null&&d!==void 0?d:.5),this.backoff=new Wi({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(s.timeout==null?2e4:s.timeout),this._readyState="closed",this.uri=l;const y=s.parser||m1;this.encoder=new y.Encoder,this.decoder=new y.Decoder,this._autoConnect=s.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(l){return arguments.length?(this._reconnection=!!l,l||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(l){return l===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=l,this)}reconnectionDelay(l){var s;return l===void 0?this._reconnectionDelay:(this._reconnectionDelay=l,(s=this.backoff)===null||s===void 0||s.setMin(l),this)}randomizationFactor(l){var s;return l===void 0?this._randomizationFactor:(this._randomizationFactor=l,(s=this.backoff)===null||s===void 0||s.setJitter(l),this)}reconnectionDelayMax(l){var s;return l===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=l,(s=this.backoff)===null||s===void 0||s.setMax(l),this)}timeout(l){return arguments.length?(this._timeout=l,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(l){if(~this._readyState.indexOf("open"))return this;this.engine=new Of(this.uri,this.opts);const s=this.engine,d=this;this._readyState="opening",this.skipReconnect=!1;const y=bn(s,"open",function(){d.onopen(),l&&l()}),p=A=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",A),l?l(A):this.maybeReconnectOnOpen()},f=bn(s,"error",p);if(this._timeout!==!1){const A=this._timeout,B=this.setTimeoutFn(()=>{y(),p(new Error("timeout")),s.close()},A);this.opts.autoUnref&&B.unref(),this.subs.push(()=>{this.clearTimeoutFn(B)})}return this.subs.push(y),this.subs.push(f),this}connect(l){return this.open(l)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const l=this.engine;this.subs.push(bn(l,"ping",this.onping.bind(this)),bn(l,"data",this.ondata.bind(this)),bn(l,"error",this.onerror.bind(this)),bn(l,"close",this.onclose.bind(this)),bn(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(l){try{this.decoder.add(l)}catch(s){this.onclose("parse error",s)}}ondecoded(l){Ys(()=>{this.emitReserved("packet",l)},this.setTimeoutFn)}onerror(l){this.emitReserved("error",l)}socket(l,s){let d=this.nsps[l];return d?this._autoConnect&&!d.active&&d.connect():(d=new Mf(this,l,s),this.nsps[l]=d),d}_destroy(l){const s=Object.keys(this.nsps);for(const d of s)if(this.nsps[d].active)return;this._close()}_packet(l){const s=this.encoder.encode(l);for(let d=0;d<s.length;d++)this.engine.write(s[d],l.options)}cleanup(){this.subs.forEach(l=>l()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(l,s){var d;this.cleanup(),(d=this.engine)===null||d===void 0||d.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",l,s),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const l=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const s=this.backoff.duration();this._reconnecting=!0;const d=this.setTimeoutFn(()=>{l.skipReconnect||(this.emitReserved("reconnect_attempt",l.backoff.attempts),!l.skipReconnect&&l.open(y=>{y?(l._reconnecting=!1,l.reconnect(),this.emitReserved("reconnect_error",y)):l.onreconnect()}))},s);this.opts.autoUnref&&d.unref(),this.subs.push(()=>{this.clearTimeoutFn(d)})}}onreconnect(){const l=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",l)}}const Xr={};function Ks(u,l){typeof u=="object"&&(l=u,u=void 0),l=l||{};const s=a1(u,l.path||"/socket.io"),d=s.source,y=s.id,p=s.path,f=Xr[y]&&p in Xr[y].nsps,A=l.forceNew||l["force new connection"]||l.multiplex===!1||f;let B;return A?B=new Wd(d,l):(Xr[y]||(Xr[y]=new Wd(d,l)),B=Xr[y]),s.query&&!l.query&&(l.query=s.queryKey),B.socket(s.path,l)}Object.assign(Ks,{Manager:Wd,Socket:Mf,io:Ks,connect:Ks});/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p1=u=>u.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Df=(...u)=>u.filter((l,s,d)=>!!l&&l.trim()!==""&&d.indexOf(l)===s).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var k1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f1=v.forwardRef(({color:u="currentColor",size:l=24,strokeWidth:s=2,absoluteStrokeWidth:d,className:y="",children:p,iconNode:f,...A},B)=>v.createElement("svg",{ref:B,...k1,width:l,height:l,stroke:u,strokeWidth:d?Number(s)*24/Number(l):s,className:Df("lucide",y),...A},[...f.map(([M,N])=>v.createElement(M,N)),...Array.isArray(p)?p:[p]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ye=(u,l)=>{const s=v.forwardRef(({className:d,...y},p)=>v.createElement(f1,{ref:p,iconNode:l,className:Df(`lucide-${p1(u)}`,d),...y}));return s.displayName=`${u}`,s};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h1=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}],["path",{d:"M10 4v4",key:"pp8u80"}],["path",{d:"M2 8h20",key:"d11cs7"}],["path",{d:"M6 4v4",key:"1svtjw"}]],Rf=ye("AppWindow",h1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g1=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],cc=ye("ArrowLeft",g1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b1=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Jr=ye("ArrowRight",b1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v1=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],x1=ye("Award",v1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z1=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],S1=ye("Bell",z1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A1=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],Hf=ye("BookOpen",A1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _1=[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]],Uf=ye("Bot",_1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C1=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],$r=ye("Check",C1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w1=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],af=ye("ChevronDown",w1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],T1=ye("CircleAlert",j1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Ds=ye("CircleCheck",N1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],Gf=ye("CircleX",B1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E1=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]],Yf=ye("ClipboardList",E1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],Jd=ye("Clock",L1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O1=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],$d=ye("Copy",O1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K1=[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]],Vf=ye("Cpu",K1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M1=[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",key:"1vdc57"}],["path",{d:"M5 21h14",key:"11awu3"}]],Td=ye("Crown",M1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D1=[["rect",{width:"12",height:"12",x:"2",y:"10",rx:"2",ry:"2",key:"6agr2n"}],["path",{d:"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6",key:"1o487t"}],["path",{d:"M6 18h.01",key:"uhywen"}],["path",{d:"M10 14h.01",key:"ssrbsk"}],["path",{d:"M15 6h.01",key:"cblpky"}],["path",{d:"M18 9h.01",key:"2061c0"}]],R1=ye("Dices",D1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H1=[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]],U1=ye("Download",H1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G1=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],qf=ye("EyeOff",G1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y1=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Pf=ye("Eye",Y1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V1=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]],q1=ye("Flame",V1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P1=[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]],If=ye("Gamepad2",P1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I1=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],Ff=ye("Github",I1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F1=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]],X1=ye("House",F1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q1=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]],wt=ye("KeyRound",Q1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W1=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],J1=ye("Lightbulb",W1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $1=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1",key:"1mm8w8"}]],Z1=ye("LockOpen",$1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ev=[["path",{d:"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4",key:"u53s6r"}],["polyline",{points:"10 17 15 12 10 7",key:"1ail0h"}],["line",{x1:"15",x2:"3",y1:"12",y2:"12",key:"v6grx8"}]],Xf=ye("LogIn",ev);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const av=[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]],nv=ye("LogOut",av);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tv=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]],iv=ye("Mail",tv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rv=[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]],lv=ye("Maximize2",rv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sv=[["path",{d:"m3 11 18-5v12L3 14v-3z",key:"n962bs"}],["path",{d:"M11.6 16.8a3 3 0 1 1-5.8-1.6",key:"1yl0tm"}]],Rs=ye("Megaphone",sv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ov=[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]],uv=ye("Menu",ov);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dv=[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],cv=ye("MessageCircleQuestion",dv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mv=[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]],Zd=ye("MessageSquare",mv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yv=[["polyline",{points:"4 14 10 14 10 20",key:"11kfnr"}],["polyline",{points:"20 10 14 10 14 4",key:"rlmsce"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3",key:"o5lafz"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]],pv=ye("Minimize2",yv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kv=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],fv=ye("Play",kv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hv=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],Qf=ye("RefreshCw",hv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gv=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],mc=ye("Send",gv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bv=[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],nf=ye("Settings",bv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vv=[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]],xv=ye("Share2",vv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zv=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Wf=ye("ShieldCheck",zv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sv=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],Av=ye("Shield",Sv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _v=[["path",{d:"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z",key:"1wgbhj"}]],Jf=ye("Shirt",_v);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cv=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]],yc=ye("Smartphone",Cv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wv=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],pc=ye("Sparkles",wv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jv=[["polyline",{points:"14.5 17.5 3 6 3 3 6 3 17.5 14.5",key:"1hfsw2"}],["line",{x1:"13",x2:"19",y1:"19",y2:"13",key:"1vrmhu"}],["line",{x1:"16",x2:"20",y1:"16",y2:"20",key:"1bron3"}],["line",{x1:"19",x2:"21",y1:"21",y2:"19",key:"13pww6"}],["polyline",{points:"14.5 6.5 18 3 21 3 21 6 17.5 9.5",key:"hbey2j"}],["line",{x1:"5",x2:"9",y1:"14",y2:"18",key:"1hf58s"}],["line",{x1:"7",x2:"4",y1:"17",y2:"20",key:"pidxm4"}],["line",{x1:"3",x2:"5",y1:"19",y2:"21",key:"1pehsh"}]],kc=ye("Swords",jv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],$f=ye("Target",Tv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nv=[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]],Zf=ye("Terminal",Nv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bv=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],eh=ye("Trash2",Bv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ev=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Lv=ye("TriangleAlert",Ev);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ov=[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]],ah=ye("Trophy",Ov);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kv=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]],Hs=ye("UserPlus",Kv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mv=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],tf=ye("Volume2",Mv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dv=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],rf=ye("VolumeX",Dv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rv=[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0",key:"dnpr2z"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0",key:"1x1e6c"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}]],Hv=ye("Wifi",Rv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uv=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],On=ye("X",Uv),nh="kodarena_profile_v1",th=["🦊","🤖","🐉","🦉","⚡","🚀","👾","🦁","🐱‍💻","🧙‍♂️","🐼","🦈"],lf=[{title:"Yeni Çömez",badge:"🌱",minXp:0,nextXp:150,color:"text-emerald-400"},{title:"Kod Çırağı",badge:"⚡",minXp:150,nextXp:400,color:"text-cyan-400"},{title:"Mantık Savaşçısı",badge:"🛡️",minXp:400,nextXp:850,color:"text-indigo-400"},{title:"Algoritma Ustası",badge:"🔥",minXp:850,nextXp:1500,color:"text-amber-400"},{title:"Kulüp Kaptanı",badge:"👑",minXp:1500,nextXp:2600,color:"text-fuchsia-400"},{title:"Efsanevi Mimar",badge:"💎",minXp:2600,nextXp:5e3,color:"text-rose-400"}],ec={first_lesson:{title:"İlk Kıvılcım",icon:"✨",desc:"İlk akademi dersini tamamladın!"},unit_1:{title:"Çıktı Kaşifi",icon:"🖨️",desc:"Bölüm 1: Değişkenler & Çıktı ustası"},unit_2:{title:"Karar Verici",icon:"🔀",desc:"Bölüm 2: Koşullar & Mantık ustası"},unit_3:{title:"Döngü Efendisi",icon:"🌀",desc:"Bölüm 3: Döngüler ustası"},unit_4:{title:"Veri Koleksiyoncusu",icon:"📦",desc:"Bölüm 4: Listeler & Metinler ustası"},unit_5:{title:"Fonksiyon Mimarı",icon:"⚙️",desc:"Bölüm 5: Fonksiyonlar & Recursion ustası"},unit_6:{title:"Nesne Ustası (OOP)",icon:"🧱",desc:"Bölüm 6: Sınıflar & Nesneler ustası"},unit_7:{title:"Kulüp Mezunu",icon:"🎓",desc:"Bölüm 7: Algoritmalar & Final ustası"},practice_starter:{title:"Meydan Okuyucu",icon:"🎯",desc:"Kendini Dene alanında ilk görevini çözdün!"},practice_master:{title:"Problem Avcısı",icon:"🏅",desc:"Kendini Dene alanında 10+ görev çözdün!"},placement_done:{title:"Seviye Onaylı",icon:"📜",desc:"Seviye Tespit Sınavını tamamladın!"},bomb_defuser:{title:"Bomba İmha Uzmanı",icon:"💣",desc:"Kod Bomba oyununda 500+ puan!"},mars_pilot:{title:"Mars Kaptanı",icon:"🤖",desc:"Robo-Rota'da 5+ bölüm geçtin!"},circuit_wizard:{title:"Devre Mühendisi",icon:"⚡",desc:"Kapılar & Devreler'de 5+ devre kurdun!"},bug_detective:{title:"Baş Dedektif",icon:"🕵️",desc:"Böcek Avı'nda 5+ vaka çözdün!"},factory_chief:{title:"Fabrika Şefi",icon:"🏭",desc:"Veri Bandı'nda 5+ vardiya bitirdin!"},rule_bender:{title:"Kural Bükücü",icon:"🔮",desc:"Sihirli Kural'da 4+ zindan geçtin!"},tower_commander:{title:"Kale Komutanı",icon:"🏰",desc:"Algoritma Kalesi'nde 4+ dalga savundun!"},algo_scientist:{title:"Algoritma Bilgini",icon:"🧬",desc:"Algo-Lab'da sıralama & arama ustası oldun!"},arena_fighter:{title:"Arena Gladyatörü",icon:"⚔️",desc:"Çok oyunculu arenada maç yaptın!"},curious_mind:{title:"Meraklı Çömez",icon:"🙋",desc:`Kod Hoca'ya ilk "Bu neden böyle?" sorusunu sordun!`},winforms_builder:{title:"C# Form Mimarı",icon:"🖥️",desc:"C# WinForms & OOP Stüdyosunda proje tamamladın!"},arduino_maker:{title:"Arduino Maker",icon:"🔌",desc:"Arduino & Elektronik Stüdyosunda devre çalıştırdın!"},unit_8:{title:"C# OOP & Form Ustası",icon:"🟣",desc:"Bölüm 8: C# OOP & WinForms ustası"},unit_9:{title:"C# Görsel Tasarım Ustası",icon:"🪟",desc:"Bölüm 9: C# Formlar, Toolbox & Nesne Etkileşimi ustası"},hoca_fan:{title:"Hocanın Gözdesi",icon:"🫓",desc:"Kod Hoca'ya iltifat edip lahmacun sözü kaptın!"},secret_finder:{title:"Easter Egg Avcısı",icon:"🥚",desc:"KODARENA içindeki gizli sürprizi keşfettin!"}};function fc(){return new Date().toISOString().slice(0,10)}function Nd(){return{name:"Çömez Coder",avatar:"🦊",xp:0,streak:1,lastActiveDate:fc(),hearts:5,maxHearts:5,completedLessons:[],lessonScores:{},solvedChallenges:[],skillLevel:"baslangic",gameHighScores:{},gameStars:{},badges:[],soundEnabled:!0,unlockAllMode:!1,preferredLanguage:"python",mascotOutfit:"auto",dailyXp:0,dailyGoal:150,savedSnippets:[],passedCertExams:[]}}function Gv(){try{const u=localStorage.getItem(nh);if(!u)return Nd();const l=JSON.parse(u),d={...Nd(),...l,solvedChallenges:l.solvedChallenges??[],passedCertExams:l.passedCertExams??[],skillLevel:l.skillLevel??"baslangic",mascotOutfit:l.mascotOutfit??"auto"},y=fc();if(d.lastActiveDate!==y){const p=new Date(d.lastActiveDate),f=new Date(y),A=Math.round((f.getTime()-p.getTime())/(1e3*60*60*24));A===1?d.streak=(d.streak||0)+1:A>1&&(d.streak=1),d.dailyXp=0,d.hearts=d.maxHearts,d.lastActiveDate=y}return d}catch{return Nd()}}function Yv(u){try{localStorage.setItem(nh,JSON.stringify(u))}catch{}}function ih(u){let l=lf[0];for(const s of lf)u>=s.minXp&&(l=s);return l}function Bd(u,l,s){const d=s&&!u.badges.includes(s)?[...u.badges,s]:u.badges;return{...u,xp:u.xp+l,dailyXp:u.dailyXp+l,badges:d,lastActiveDate:fc()}}function fz(u,l){const d=u.savedSnippets.some(y=>y.id===l.id)?u.savedSnippets.map(y=>y.id===l.id?l:y):[l,...u.savedSnippets];return{...u,savedSnippets:d}}const rh="kodarena_app_settings_v1",lh="kodarena_ui_theme_v1",Ed={uiMode:"dark",themeTone:"midnight",accentColor:"blue",fontScale:"normal",cardDensity:"comfortable",highContrast:!1,codeFontSize:13,codeFontFamily:"jetbrains",reducedMotion:!1,showMascot:!0,autoMascotTips:!0,mascotSpeed:"normal",autoAdvanceQuiz:!1,ctrlEnterRun:!0,dailyReminder:!0};function sf(){if(typeof window>"u")return Ed;try{const u=window.localStorage.getItem(lh)==="light"?"light":"dark",l=window.localStorage.getItem(rh);if(!l)return{...Ed,uiMode:u};const s=JSON.parse(l),d=s.uiMode==="light"||s.uiMode==="dark"?s.uiMode:u,y=s.accentColor,p=y==="emerald"||y==="indigo"||y==="violet"||y==="amber"||y==="rose"||y==="blue"?y:"blue";return{uiMode:d,themeTone:s.themeTone==="charcoal"||s.themeTone==="ocean"||s.themeTone==="forest"||s.themeTone==="sunset"?s.themeTone:"midnight",accentColor:p,fontScale:s.fontScale==="compact"||s.fontScale==="large"?s.fontScale:"normal",cardDensity:s.cardDensity==="compact"?"compact":"comfortable",highContrast:!!s.highContrast,codeFontSize:s.codeFontSize===12||s.codeFontSize===14||s.codeFontSize===16?s.codeFontSize:13,codeFontFamily:s.codeFontFamily==="system"?"system":"jetbrains",reducedMotion:!!s.reducedMotion,showMascot:s.showMascot!==!1,autoMascotTips:s.autoMascotTips!==!1,mascotSpeed:s.mascotSpeed==="slow"||s.mascotSpeed==="fast"?s.mascotSpeed:"normal",autoAdvanceQuiz:!!s.autoAdvanceQuiz,ctrlEnterRun:s.ctrlEnterRun!==!1,dailyReminder:s.dailyReminder!==!1}}catch{return Ed}}function sh(u){if(typeof document>"u")return;const l=document.documentElement;l.dataset.theme=u.uiMode,l.dataset.tone=u.themeTone,l.dataset.accent=u.accentColor,l.dataset.density=u.cardDensity,l.dataset.codeFont=u.codeFontFamily,l.style.fontSize=u.fontScale==="compact"?"15px":u.fontScale==="large"?"17.5px":"16px",l.style.setProperty("--code-font-size",`${u.codeFontSize}px`),l.classList.toggle("reduce-motion",!!u.reducedMotion),l.classList.toggle("high-contrast",!!u.highContrast)}function Vv(u){if(!(typeof window>"u")){try{window.localStorage.setItem(rh,JSON.stringify(u)),window.localStorage.setItem(lh,u.uiMode)}catch{}sh(u),window.dispatchEvent(new CustomEvent("kodarena:app-settings-changed"))}}const qv="kodarena_ai_settings_v2_",Pv="kodarena_auth_session_v1",Iv=["openrouter","gemini","groq","deepseek","mistral","openai","claude","xai"];function oh(u){return typeof u=="string"&&Iv.includes(u)}function uh(u){return(typeof u=="string"?u.trim().toLowerCase():"")||"guest"}function Fv(){if(typeof window>"u")return"guest";try{const u=window.localStorage.getItem(Pv);if(!u)return"guest";const l=JSON.parse(u);return typeof(l==null?void 0:l.username)=="string"?uh(l.username):"guest"}catch{return"guest"}}let dh=Fv();function Xv(u){dh=uh(u),typeof window<"u"&&window.dispatchEvent(new Event("kodarena:ai-settings-changed"))}function ch(){return`${qv}${dh}`}const Zt={openrouter:{id:"openrouter",label:"OpenRouter",keyPlaceholder:"sk-or-v1-...",docsUrl:"https://openrouter.ai/keys",hint:"Tek kişisel anahtarla Türkçe odaklı ücretsiz ve ücretli modelleri (Gemma 3, Llama 3.3, Nemotron, Qwen 3, DeepSeek V3, Kimi, Gemini, Claude) çalıştırabilirsin.",models:[{id:"google/gemma-3-27b-it:free",label:"Gemma 3 27B (Ücretsiz · En Doğal Türkçe)"},{id:"meta-llama/llama-3.3-70b-instruct:free",label:"Llama 3.3 70B (Ücretsiz · Çok İyi Türkçe)"},{id:"nvidia/nemotron-3-nano-30b-a3b:free",label:"NVIDIA Nemotron 3 Nano 30B (Ücretsiz · Hızlı)"},{id:"nvidia/nemotron-3.5-lightning:free",label:"NVIDIA Nemotron 3.5 Lightning (Ücretsiz · Düşünen)"},{id:"nvidia/llama-3.1-nemotron-70b-instruct",label:"NVIDIA Nemotron 70B (Türkçe & Kod)"},{id:"qwen/qwen3-32b:free",label:"Qwen 3 32B (Ücretsiz · Güçlü Kod & Türkçe)"},{id:"qwen/qwen3-235b-a22b:free",label:"Qwen 3 235B (Ücretsiz · Dev Model)"},{id:"deepseek/deepseek-chat-v3-0324:free",label:"DeepSeek V3 (Ücretsiz · İleri Kodlama)"},{id:"mistralai/mistral-small-3.1-24b-instruct:free",label:"Mistral Small 3.1 24B (Ücretsiz · Türkçe)"},{id:"google/gemma-3-12b-it:free",label:"Gemma 3 12B (Ücretsiz · Hafif & Akıcı Türkçe)"},{id:"moonshotai/kimi-k2:free",label:"Kimi K2 (Ücretsiz · Uzun Analiz)"},{id:"openrouter/free",label:"Otomatik Ücretsiz Yedekli"},{id:"google/gemini-2.5-flash",label:"Gemini 2.5 Flash"},{id:"anthropic/claude-3.7-sonnet",label:"Claude 3.7 Sonnet"},{id:"openai/gpt-4.1-mini",label:"GPT-4.1 Mini"}]},gemini:{id:"gemini",label:"Google Gemini",keyPlaceholder:"AIza...",docsUrl:"https://aistudio.google.com/apikey",hint:"Google AI Studio üzerinden aldığın kendi ücretsiz veya ücretli Gemini anahtarını bağla.",models:[{id:"gemini-2.5-flash",label:"Gemini 2.5 Flash — Önerilen Ücretsiz/Hızlı"},{id:"gemini-2.5-flash-lite",label:"Gemini 2.5 Flash-Lite — Yüksek Kota"},{id:"gemini-2.5-pro",label:"Gemini 2.5 Pro — Derin Analiz"},{id:"gemini-2.0-flash",label:"Gemini 2.0 Flash"}]},groq:{id:"groq",label:"Groq",keyPlaceholder:"gsk_...",docsUrl:"https://console.groq.com/keys",hint:"Groq Console üzerinden ücretsiz ve ultra hızlı Llama / Qwen modelleri için kendi anahtarını kullan.",models:[{id:"llama-3.3-70b-versatile",label:"Llama 3.3 70B — Ücretsiz & Çok İyi Türkçe"},{id:"meta-llama/llama-4-scout-17b-16e-instruct",label:"Llama 4 Scout 17B — Ücretsiz & Yeni"},{id:"qwen/qwen3-32b",label:"Qwen 3 32B — Ücretsiz Kod & Türkçe"},{id:"gemma2-9b-it",label:"Gemma 2 9B — Akıcı Türkçe"},{id:"llama-3.1-8b-instant",label:"Llama 3.1 8B Instant"}]},deepseek:{id:"deepseek",label:"DeepSeek",keyPlaceholder:"sk-...",docsUrl:"https://platform.deepseek.com/api_keys",hint:"Kendi DeepSeek API anahtarınla kodlama ve akıl yürütme modellerini doğrudan çalıştır.",models:[{id:"deepseek-chat",label:"DeepSeek Chat (V3)"},{id:"deepseek-reasoner",label:"DeepSeek Reasoner (R1)"}]},mistral:{id:"mistral",label:"Mistral",keyPlaceholder:"...",docsUrl:"https://console.mistral.ai/api-keys/",hint:"Mistral AI ve kod odaklı Codestral modellerini kendi kişisel anahtarınla kullan.",models:[{id:"mistral-small-latest",label:"Mistral Small Latest"},{id:"codestral-latest",label:"Codestral Latest (Kod Odaklı)"},{id:"mistral-large-latest",label:"Mistral Large Latest"}]},openai:{id:"openai",label:"OpenAI / Codex",keyPlaceholder:"sk-proj-...",docsUrl:"https://platform.openai.com/api-keys",hint:"Kendi ChatGPT / OpenAI / Codex hesabındaki API anahtarını doğrudan bağla.",models:[{id:"gpt-4o-mini",label:"GPT-4o Mini"},{id:"gpt-4.1",label:"GPT-4.1"},{id:"gpt-4o",label:"GPT-4o"},{id:"codex-mini-latest",label:"Codex Mini (Kod Odaklı)"},{id:"o3-mini",label:"o3-mini"}]},claude:{id:"claude",label:"Claude (Anthropic)",keyPlaceholder:"sk-ant-api03-...",docsUrl:"https://console.anthropic.com/settings/keys",hint:"Kendi Anthropic / Claude hesabındaki API anahtarını doğrudan bağla.",models:[{id:"claude-sonnet-4-20250514",label:"Claude Sonnet 4"},{id:"claude-3-7-sonnet-20250219",label:"Claude 3.7 Sonnet"},{id:"claude-3-5-haiku-20241022",label:"Claude 3.5 Haiku (Hızlı)"}]},xai:{id:"xai",label:"xAI (Grok)",keyPlaceholder:"xai-...",docsUrl:"https://console.x.ai/",hint:"xAI Console üzerinden aldığın kendi Grok API anahtarını doğrudan bağla.",models:[{id:"grok-3-mini",label:"Grok 3 Mini (Hızlı)"},{id:"grok-3",label:"Grok 3"}]}},Ld={provider:"openrouter",apiKey:"",model:"google/gemma-3-27b-it:free"};function Qi(){var u;if(typeof window>"u")return{...Ld};try{const l=window.localStorage.getItem(ch());if(!l)return{...Ld};const s=JSON.parse(l),d=oh(s.provider)?s.provider:"openrouter",y=((u=Zt[d].models[0])==null?void 0:u.id)??"google/gemma-3-27b-it:free";return{provider:d,apiKey:typeof s.apiKey=="string"?s.apiKey.trim():"",model:typeof s.model=="string"&&s.model.trim()?s.model.trim():y}}catch{return{...Ld}}}function mh(u){if(typeof window>"u")return;const l=oh(u.provider)?u.provider:"openrouter",s={provider:l,apiKey:typeof u.apiKey=="string"?u.apiKey.trim():"",model:(typeof u.model=="string"?u.model.trim():"")||Zt[l].models[0].id};window.localStorage.setItem(ch(),JSON.stringify(s)),window.dispatchEvent(new Event("kodarena:ai-settings-changed"))}function Qv(){const u=Qi();mh({...u,apiKey:""})}function jt(){return Qi().apiKey.trim().length>=12}class Wv{constructor(){bd(this,"ctx",null);bd(this,"enabled",!0)}setEnabled(l){this.enabled=l}isEnabled(){return this.enabled}getContext(){if(!this.enabled||typeof window>"u")return null;if(!this.ctx){const l=window.AudioContext||window.webkitAudioContext;l&&(this.ctx=new l)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}playTone(l,s,d="sine",y=.14,p=0,f){const A=this.getContext();if(!A)return;const B=A.currentTime+p,M=A.createOscillator(),N=A.createGain();M.type=d,M.frequency.setValueAtTime(l,B),f!==void 0&&M.frequency.exponentialRampToValueAtTime(Math.max(20,f),B+s),N.gain.setValueAtTime(1e-4,B),N.gain.linearRampToValueAtTime(y,B+.015),N.gain.exponentialRampToValueAtTime(1e-4,B+s),M.connect(N),N.connect(A.destination),M.start(B),M.stop(B+s+.02)}click(){this.playTone(620,.055,"triangle",.07,0,480)}correct(){this.playTone(523.25,.12,"triangle",.15,0),this.playTone(659.25,.12,"triangle",.15,.08),this.playTone(783.99,.22,"sine",.16,.16)}wrong(){this.playTone(230,.16,"sawtooth",.11,0,165),this.playTone(170,.22,"sawtooth",.11,.12,110)}laser(){this.playTone(1200,.14,"sawtooth",.12,0,220),this.playTone(880,.1,"square",.07,.03,180)}explode(){const l=this.getContext();if(!l)return;const s=l.sampleRate*.28,d=l.createBuffer(1,s,l.sampleRate),y=d.getChannelData(0);for(let B=0;B<s;B++)y[B]=(Math.random()*2-1)*Math.exp(-B/(s*.28));const p=l.createBufferSource();p.buffer=d;const f=l.createBiquadFilter();f.type="lowpass",f.frequency.setValueAtTime(900,l.currentTime),f.frequency.exponentialRampToValueAtTime(90,l.currentTime+.26);const A=l.createGain();A.gain.setValueAtTime(.22,l.currentTime),A.gain.exponentialRampToValueAtTime(.001,l.currentTime+.27),p.connect(f),f.connect(A),A.connect(l.destination),p.start(),this.playTone(120,.25,"sine",.2,0,38)}levelUp(){[523.25,659.25,783.99,1046.5].forEach((s,d)=>{this.playTone(s,.18,"triangle",.16,d*.09)})}powerup(){this.playTone(360,.28,"sine",.14,0,1180),this.playTone(540,.24,"triangle",.1,.06,1420)}step(){this.playTone(440,.05,"sine",.06,0,520)}tick(){this.playTone(880,.04,"square",.05)}emp(){this.playTone(720,.45,"sine",.16,0,95),this.playTone(320,.4,"triangle",.12,.05,60)}}const V=new Wv,hc="kodarena_auth_session_v1";function Zr(){if(typeof window>"u")return null;try{const u=window.localStorage.getItem(hc);if(!u)return null;const l=JSON.parse(u);return!l||typeof l.username!="string"||!l.username.trim()?null:{username:l.username.trim(),avatar:typeof l.avatar=="string"&&l.avatar?l.avatar:"🦊",role:l.role||"member",token:typeof l.token=="string"?l.token:void 0,isGuest:!!l.isGuest,loggedInAt:l.loggedInAt||new Date().toISOString()}}catch{return null}}function ac(u){typeof window>"u"||window.localStorage.setItem(hc,JSON.stringify(u))}function Jv(){typeof window>"u"||window.localStorage.removeItem(hc)}function yh(u){var M,N,h;const l=Object.values(u.gameHighScores||{}).reduce((j,G)=>j+(Number.isFinite(G)?Math.max(0,G):0),0),s=Object.values(u.gameStars||{}).reduce((j,G)=>j+Object.values(G||{}).reduce((fe,ue)=>fe+(Number(ue)||0)*15,0),0),d=l+s,p={baslangic:50,orta:150,ileri:300}[u.skillLevel??"baslangic"]??50,f={comez:50,cirak:150,usta:300,efsane:500},A=u.placementRank?f[u.placementRank]??0:0;return{totalScore:Math.round((u.xp||0)+(((M=u.completedLessons)==null?void 0:M.length)||0)*35+(((N=u.solvedChallenges)==null?void 0:N.length)||0)*60+d*.5+(((h=u.badges)==null?void 0:h.length)||0)*40+p+A),gamePoints:d,skillBonus:p,placementBonus:A}}function Ji(u,l){const s=u.headers.get("Retry-After");if(s){const y=Number(s);if(Number.isFinite(y)&&y>0)return Math.ceil(y)}const d=l==null?void 0:l.retryAfter;if(typeof d=="number"&&Number.isFinite(d)&&d>0)return Math.ceil(d)}async function $v(){try{const u=await fetch("/api/auth/config"),l=await u.json();if(u.ok&&(l!=null&&l.ok))return{mailEnabled:!!l.mailEnabled,mailProvider:l.mailProvider==="apps_script"||l.mailProvider==="brevo"||l.mailProvider==="resend"?l.mailProvider:"none",emailVerificationMode:l.emailVerificationMode==="always"||l.emailVerificationMode==="off"?l.emailVerificationMode:"auto",emailVerificationRequired:!!l.emailVerificationRequired,bruteForceProtection:l.bruteForceProtection!==!1}}catch{}return{mailEnabled:!1,mailProvider:"none",emailVerificationMode:"auto",emailVerificationRequired:!1,bruteForceProtection:!0}}async function Zv(u){try{const l=await fetch("/api/auth/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(u)}),s=await l.json().catch(()=>({}));return!l.ok||!(s!=null&&s.ok)?{ok:!1,code:typeof(s==null?void 0:s.code)=="string"?s.code:void 0,retryAfter:Ji(l,s),error:(s==null?void 0:s.error)||"Kayıt oluşturulamadı."}:{ok:!0,verificationRequired:!!s.verificationRequired,emailVerificationRequired:!!s.emailVerificationRequired,mailSent:typeof s.mailSent=="boolean"?s.mailSent:void 0,emailMasked:typeof s.emailMasked=="string"?s.emailMasked:void 0,username:typeof s.username=="string"?s.username:void 0,message:typeof s.message=="string"?s.message:void 0,account:s.account,token:typeof s.token=="string"?s.token:void 0}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function ex(u){try{const l=await fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(u)}),s=await l.json().catch(()=>({}));return!l.ok||!(s!=null&&s.ok)?{ok:!1,code:typeof(s==null?void 0:s.code)=="string"?s.code:void 0,retryAfter:Ji(l,s),username:typeof(s==null?void 0:s.username)=="string"?s.username:void 0,emailMasked:typeof(s==null?void 0:s.emailMasked)=="string"?s.emailMasked:void 0,error:(s==null?void 0:s.error)||"Giriş yapılamadı."}:{ok:!0,account:s.account,token:typeof s.token=="string"?s.token:void 0}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function ax(u){try{const l=await fetch("/api/auth/verify-email",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(u)}),s=await l.json().catch(()=>({}));return!l.ok||!(s!=null&&s.ok)?{ok:!1,code:typeof(s==null?void 0:s.code)=="string"?s.code:void 0,retryAfter:Ji(l,s),error:(s==null?void 0:s.error)||"Doğrulama başarısız."}:{ok:!0,account:s.account,token:typeof s.token=="string"?s.token:void 0,message:typeof s.message=="string"?s.message:void 0}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function nx(u){try{const l=await fetch("/api/auth/resend-verification",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(u)}),s=await l.json().catch(()=>({}));return!l.ok||!(s!=null&&s.ok)?{ok:!1,retryAfter:Ji(l,s),error:(s==null?void 0:s.error)||"Yeni kod gönderilemedi."}:{ok:!0,cooldownSeconds:Number(s.cooldownSeconds)||60,message:typeof s.message=="string"?s.message:void 0}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function tx(u){try{const l=await fetch("/api/auth/forgot-password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({identifier:u})}),s=await l.json().catch(()=>({}));return!l.ok||!(s!=null&&s.ok)?{ok:!1,retryAfter:Ji(l,s),error:(s==null?void 0:s.error)||"Kod istenemedi."}:{ok:!0,cooldownSeconds:Number(s.cooldownSeconds)||60,message:s.message}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function ix(u){try{const l=await fetch("/api/auth/reset-password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(u)}),s=await l.json().catch(()=>({}));return!l.ok||!(s!=null&&s.ok)?{ok:!1,retryAfter:Ji(l,s),error:(s==null?void 0:s.error)||"Şifre değiştirilemedi."}:{ok:!0,account:s.account,token:typeof s.token=="string"?s.token:void 0,message:typeof s.message=="string"?s.message:void 0}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function hz(){try{const u=await fetch("/api/leaderboard"),l=await u.json();return!u.ok||!(l!=null&&l.ok)?{ok:!1,leaderboard:[],error:(l==null?void 0:l.error)||"Sıralama alınamadı."}:{ok:!0,leaderboard:l.leaderboard||[]}}catch{return{ok:!1,leaderboard:[],error:"Sunucuya bağlanılamadı."}}}async function of(u){var l,s,d;try{const{gamePoints:y}=yh(u),p=await fetch("/api/leaderboard/sync",{method:"POST",headers:Qe(),body:JSON.stringify({avatar:u.avatar,xp:u.xp,lessonsCount:((l=u.completedLessons)==null?void 0:l.length)||0,challengesCount:((s=u.solvedChallenges)==null?void 0:s.length)||0,gamePoints:y,badgesCount:((d=u.badges)==null?void 0:d.length)||0,skillLevel:u.skillLevel??"baslangic",placementRank:u.placementRank})}),f=await p.json();return!p.ok||!(f!=null&&f.ok)?{ok:!1,sessionExpired:p.status===401}:{ok:!0,totalScore:f.totalScore,rank:f.rank,role:f.role,unlockAllMode:typeof f.unlockAllMode=="boolean"?f.unlockAllMode:void 0,leaderboard:f.leaderboard}}catch{return{ok:!1}}}async function ph(){try{const u=await fetch("/api/club/config"),l=await u.json();if(u.ok&&(l!=null&&l.ok))return{announcements:Array.isArray(l.announcements)?l.announcements:[],quests:Array.isArray(l.quests)?l.quests:[],motd:typeof l.motd=="string"?l.motd:"",siteName:typeof l.siteName=="string"?l.siteName:"KODARENA",siteSubtitle:typeof l.siteSubtitle=="string"?l.siteSubtitle:"Kodlama & Kulüp Platformu",allowRegistration:l.allowRegistration!==!1,allowGuest:l.allowGuest!==!1,maintenanceMode:!!l.maintenanceMode,maintenanceMessage:typeof l.maintenanceMessage=="string"?l.maintenanceMessage:"",xpMultiplier:Number(l.xpMultiplier)||1,disabledModules:Array.isArray(l.disabledModules)?l.disabledModules:[]}}catch{}return{announcements:[],quests:[],motd:"",siteName:"KODARENA",siteSubtitle:"Kodlama & Kulüp Platformu",allowRegistration:!0,allowGuest:!0,maintenanceMode:!1,maintenanceMessage:"",xpMultiplier:1,disabledModules:[]}}function Qe(){const u=Zr(),l={"Content-Type":"application/json"};return u!=null&&u.token&&(l.Authorization=`Bearer ${u.token}`),l}async function gz(){try{const u=await fetch("/api/admin/overview",{headers:Qe()}),l=await u.json();return!u.ok||!(l!=null&&l.ok)?{ok:!1,error:(l==null?void 0:l.error)||"Admin verisi alınamadı."}:{ok:!0,data:l}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function bz(u){try{const l=await fetch("/api/admin/users",{method:"POST",headers:Qe(),body:JSON.stringify(u)}),s=await l.json();return l.ok&&(s!=null&&s.ok)?{ok:!0}:{ok:!1,error:(s==null?void 0:s.error)||"Kullanıcı eklenemedi."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function vz(u,l){try{const s=await fetch(`/api/admin/users/${encodeURIComponent(u)}`,{method:"PATCH",headers:Qe(),body:JSON.stringify(l)}),d=await s.json();return s.ok&&(d!=null&&d.ok)?{ok:!0}:{ok:!1,error:(d==null?void 0:d.error)||"Güncellenemedi."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function xz(u){try{const l=await fetch(`/api/admin/users/${encodeURIComponent(u)}`,{method:"DELETE",headers:Qe()}),s=await l.json();return l.ok&&(s!=null&&s.ok)?{ok:!0}:{ok:!1,error:(s==null?void 0:s.error)||"Silinemedi."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function zz(){try{const u=await fetch("/api/admin/users/purge-non-admin",{method:"POST",headers:Qe()}),l=await u.json();return u.ok&&(l!=null&&l.ok)?{ok:!0,removedCount:Number(l.removedCount)||0}:{ok:!1,error:(l==null?void 0:l.error)||"Toplu silme işlemi başarısız."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function Sz(){try{const u=await fetch("/api/admin/leaderboard/reset",{method:"POST",headers:Qe()}),l=await u.json();return u.ok&&(l!=null&&l.ok)?{ok:!0}:{ok:!1,error:(l==null?void 0:l.error)||"Sıfırlanamadı."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function Az(u){try{const l=await fetch("/api/admin/announcements",{method:"POST",headers:Qe(),body:JSON.stringify(u)}),s=await l.json();return l.ok&&(s!=null&&s.ok)?{ok:!0,announcements:s.announcements}:{ok:!1,error:(s==null?void 0:s.error)||"Duyuru eklenemedi."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function _z(u){try{const l=await fetch(`/api/admin/announcements/${encodeURIComponent(u)}`,{method:"DELETE",headers:Qe()}),s=await l.json();return l.ok&&(s!=null&&s.ok)?{ok:!0}:{ok:!1,error:(s==null?void 0:s.error)||"Duyuru silinemedi."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function Cz(u){try{const l=await fetch("/api/admin/quests",{method:"POST",headers:Qe(),body:JSON.stringify(u)}),s=await l.json();return l.ok&&(s!=null&&s.ok)?{ok:!0,quests:s.quests}:{ok:!1,error:(s==null?void 0:s.error)||"Görev eklenemedi."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function wz(u){try{const l=await fetch(`/api/admin/quests/${encodeURIComponent(u)}`,{method:"DELETE",headers:Qe()}),s=await l.json();return l.ok&&(s!=null&&s.ok)?{ok:!0}:{ok:!1,error:(s==null?void 0:s.error)||"Görev silinemedi."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function jz(u){try{const l=await fetch("/api/admin/motd",{method:"PATCH",headers:Qe(),body:JSON.stringify({motd:u})}),s=await l.json();return l.ok&&(s!=null&&s.ok)?{ok:!0}:{ok:!1,error:(s==null?void 0:s.error)||"Güncellenemedi."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function Tz(u){try{const l=await fetch("/api/admin/site-settings",{method:"PATCH",headers:Qe(),body:JSON.stringify(u)}),s=await l.json();return l.ok&&(s!=null&&s.ok)?{ok:!0}:{ok:!1,error:(s==null?void 0:s.error)||"Site ayarları kaydedilemedi."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function Nz(u,l){try{const s=await fetch("/api/admin/change-password",{method:"POST",headers:Qe(),body:JSON.stringify({currentPassword:u,newPassword:l})}),d=await s.json();if(!s.ok||!(d!=null&&d.ok))return{ok:!1,error:(d==null?void 0:d.error)||"Şifre değiştirilemedi."};const y=Zr();return y&&typeof d.token=="string"&&ac({...y,token:d.token}),{ok:!0}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function Bz(){try{const u=await fetch("/api/admin/export",{headers:Qe()}),l=await u.json();return u.ok&&(l!=null&&l.ok)?{ok:!0,backup:l}:{ok:!1,error:(l==null?void 0:l.error)||"Yedek alınamadı."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function Ez(u){try{const l=await fetch("/api/admin/import",{method:"POST",headers:Qe(),body:JSON.stringify(u)}),s=await l.json();return l.ok&&(s!=null&&s.ok)?{ok:!0}:{ok:!1,error:(s==null?void 0:s.error)||"Yedek yüklenemedi."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function Lz(){try{const u=await fetch("/api/leaderboard/weekly"),l=await u.json();return!u.ok||!(l!=null&&l.ok)?{ok:!1,error:(l==null?void 0:l.error)||"Haftalık lig yüklenemedi."}:{ok:!0,data:l}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function Oz(){try{const u=await fetch("/api/admin/weekly/close",{method:"POST",headers:Qe()}),l=await u.json();return u.ok&&(l!=null&&l.ok)?{ok:!0}:{ok:!1,error:(l==null?void 0:l.error)||"Lig kapatılamadı."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function rx(u){try{const l=Qi(),s=Qe(),d=l.apiKey.trim();d&&(s["x-user-api-key"]=d,s["x-user-ai-provider"]=l.provider,l.model.trim()&&(s["x-user-ai-model"]=l.model.trim()));const y=await fetch("/api/submissions/grade",{method:"POST",headers:s,body:JSON.stringify(u)}),p=await y.json();return!y.ok||!(p!=null&&p.ok)?{ok:!1,error:(p==null?void 0:p.error)||"Ödev gönderilemedi."}:{ok:!0,submission:p.submission,awardedPoints:Number(p.awardedPoints)||0}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function Kz(u){try{const l=u?`?username=${encodeURIComponent(u)}`:"",s=await fetch(`/api/submissions${l}`,{headers:Qe()}),d=await s.json();return s.ok&&(d!=null&&d.ok)&&Array.isArray(d.submissions)?d.submissions:[]}catch{return[]}}async function Mz(u,l){try{const s=await fetch(`/api/admin/submissions/${encodeURIComponent(u)}`,{method:"PATCH",headers:Qe(),body:JSON.stringify(l)}),d=await s.json();return s.ok&&(d!=null&&d.ok)?{ok:!0}:{ok:!1,error:(d==null?void 0:d.error)||"Güncellenemedi."}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function Dz(u){try{return{ok:(await fetch(`/api/admin/submissions/${encodeURIComponent(u)}`,{method:"DELETE",headers:Qe()})).ok}}catch{return{ok:!1}}}async function Rz(){try{const u=await fetch("/api/club/chat"),l=await u.json();return u.ok&&(l!=null&&l.ok)&&Array.isArray(l.messages)?l.messages:[]}catch{return[]}}async function Hz(u){try{const l=await fetch("/api/club/chat",{method:"POST",headers:Qe(),body:JSON.stringify(u)}),s=await l.json();return!l.ok||!(s!=null&&s.ok)?{ok:!1,error:(s==null?void 0:s.error)||"Gönderilemedi."}:{ok:!0,message:s.message}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function Uz(u){try{const l=await fetch(`/api/club/chat/${encodeURIComponent(u)}/like`,{method:"POST"}),s=await l.json();return l.ok&&(s!=null&&s.ok)?{ok:!0,likes:Number(s.likes)||0}:{ok:!1}}catch{return{ok:!1}}}async function Gz(u){try{return{ok:(await fetch(`/api/admin/chat/${encodeURIComponent(u)}`,{method:"DELETE",headers:Qe()})).ok}}catch{return{ok:!1}}}async function lx(){try{const u=await fetch("/api/daily-puzzle",{headers:Qe()}),l=await u.json();return u.ok&&(l!=null&&l.ok)?l:null}catch{return null}}async function sx(u){try{const l=await fetch("/api/daily-puzzle/submit",{method:"POST",headers:Qe(),body:JSON.stringify(u)}),s=await l.json();return!l.ok||!(s!=null&&s.ok)?{ok:!1,error:(s==null?void 0:s.error)||"Gönderilemedi."}:s}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}async function Yz(){try{const u=await fetch("/api/club/members"),l=await u.json();return u.ok&&(l!=null&&l.ok)&&Array.isArray(l.members)?l.members:[]}catch{return[]}}function ox(u){var l;u({token:(l=Zr())==null?void 0:l.token})}async function Vz(u){try{const l=u?`?${new URLSearchParams({with:u}).toString()}`:"",s=await fetch(`/api/club/dm${l}`,{headers:Qe()}),d=await s.json();return!s.ok||!(d!=null&&d.ok)?{ok:!1,messages:[],error:s.status===401?"Oturumunun süresi dolmuş. Özel mesajlar için çıkış yapıp tekrar giriş yap.":(d==null?void 0:d.error)||"Mesajlar yüklenemedi."}:{ok:!0,messages:Array.isArray(d.messages)?d.messages:[]}}catch{return{ok:!1,messages:[],error:"Sunucuya bağlanılamadı."}}}async function qz(u){try{const l=await fetch("/api/club/dm",{method:"POST",headers:Qe(),body:JSON.stringify(u)}),s=await l.json();return!l.ok||!(s!=null&&s.ok)?{ok:!1,error:(s==null?void 0:s.error)||"Mesaj gönderilemedi."}:{ok:!0,message:s.message}}catch{return{ok:!1,error:"Sunucuya bağlanılamadı."}}}const Us={baslangic:{id:"baslangic",label:"Başlangıç",emoji:"🟢",badgeClass:"bg-emerald-500/20 text-emerald-300 border-emerald-500/40",desc:"Sıfırdan başlayan çömezler için temel mantık"},orta:{id:"orta",label:"Orta Seviye",emoji:"🟡",badgeClass:"bg-amber-500/20 text-amber-300 border-amber-500/40",desc:"Listeler, fonksiyonlar ve nesne yönelimli projeler"},ileri:{id:"ileri",label:"İleri Seviye",emoji:"🔴",badgeClass:"bg-rose-500/20 text-rose-300 border-rose-500/40",desc:"Algoritmalar, kalıtım ve hızlı yarışma soruları"}},$n={python:{id:"python",name:"Python",short:"PY",icon:"🐍",fileExt:"py",tagline:"En hızlı başlangıç & okunaklı söz dizimi",useCases:"Yapay Zeka, Veri Bilimi, Otomasyon, Web",difficulty:"Çömez Dostu",accentGradient:"from-sky-500 to-emerald-500",badgeClass:"bg-sky-500/20 text-sky-300 border-sky-500/40",helloExample:'print("Merhaba KodArena!")'},csharp:{id:"csharp",name:"C#",short:"C#",icon:"🟣",fileExt:"cs",tagline:"OOP, Windows Formlar & Unity oyun motoru",useCases:"WinForms, Unity Oyunları, .NET, E-Okul Projeleri",difficulty:"Orta · OOP Odaklı",accentGradient:"from-violet-500 to-fuchsia-500",badgeClass:"bg-violet-500/20 text-violet-300 border-violet-500/40",helloExample:'Console.WriteLine("Merhaba KodArena!");'},javascript:{id:"javascript",name:"JavaScript",short:"JS",icon:"⚡",fileExt:"js",tagline:"İnternetin ve tarayıcı oyunlarının dili",useCases:"Web Siteleri, React, Mobil, Node.js",difficulty:"Çömez Dostu",accentGradient:"from-amber-500 to-orange-500",badgeClass:"bg-amber-500/20 text-amber-300 border-amber-500/40",helloExample:'console.log("Merhaba KodArena!");'},cpp:{id:"cpp",name:"C++",short:"C++",icon:"🔵",fileExt:"cpp",tagline:"Işık hızında performans & TÜBİTAK Olimpiyatları",useCases:"Algoritma Olimpiyatları, Oyun Motorları, Robotik",difficulty:"İleri · Hız Odaklı",accentGradient:"from-blue-500 to-cyan-500",badgeClass:"bg-blue-500/20 text-blue-300 border-blue-500/40",helloExample:'cout << "Merhaba KodArena!" << endl;'},java:{id:"java",name:"Java",short:"Java",icon:"☕",fileExt:"java",tagline:"Güçlü OOP, Android & kurumsal uygulamalar",useCases:"Android Uygulama, OOP Projeleri, Backend",difficulty:"Orta · OOP",accentGradient:"from-orange-500 to-red-500",badgeClass:"bg-orange-500/20 text-orange-300 border-orange-500/40",helloExample:'System.out.println("Merhaba KodArena!");'},typescript:{id:"typescript",name:"TypeScript",short:"TS",icon:"🔷",fileExt:"ts",tagline:"Tip güvenli modern web & büyük projeler",useCases:"Next.js, React, Büyük Web Uygulamaları",difficulty:"Orta · Tip Güvenli",accentGradient:"from-cyan-500 to-blue-600",badgeClass:"bg-cyan-500/20 text-cyan-300 border-cyan-500/40",helloExample:'let mesaj: string = "Merhaba!"; console.log(mesaj);'}},kh=["python","csharp","javascript","cpp","java","typescript"];function Pz(u,l,s=""){return u?u[l]?u[l]:l==="java"&&u.csharp?u.csharp.replace(/Console\.WriteLine\s*\(/g,"System.out.println(").replace(/Console\.Write\s*\(/g,"System.out.print(").replace(/Console\.ReadLine\s*\(\s*\)/g,"input()").replace(/\bConvert\.ToInt32\s*\(/g,"Integer.parseInt(").replace(/\bint\.Parse\s*\(/g,"Integer.parseInt(").replace(/\bstring\b/g,"String").replace(/\bbool\b/g,"boolean").replace(/\.ToUpper\(/g,".toUpperCase(").replace(/\.ToLower\(/g,".toLowerCase(").replace(/\.Trim\(/g,".trim(").replace(/\.Add\(/g,".add(").replace(/\.Length\b/g,".length()").replace(/\.Count\b/g,".size()"):l==="typescript"&&u.javascript?u.javascript:u.python??u.csharp??u.javascript??u.cpp??s:s}function Iz(u,l,s,d,y){return s==="python"?u:s==="javascript"||s==="typescript"?l:s==="csharp"?d??l.replace(/console\.log\s*\(/g,"Console.WriteLine("):s==="java"?(d??l).replace(/Console\.WriteLine\s*\(/g,"System.out.println(").replace(/console\.log\s*\(/g,"System.out.println(").replace(/\bstring\b/g,"String").replace(/\bconst\s+|\blet\s+|\bvar\s+/g,"var "):y??l.replace(/console\.log\s*\(([^)]+)\);?/g,"cout << $1 << endl;")}function Fz(u,l){const s=(u+1)/Math.max(1,l);return s<=.38?"baslangic":s<=.72?"orta":"ileri"}var ux=zf();let uf=null;function dx(u,l,s){const d=document.documentElement,y=typeof document.startViewTransition!="function"||window.matchMedia("(prefers-reduced-motion: reduce)").matches||d.classList.contains("reduce-motion");if(!u||y){s();return}const p=u.getBoundingClientRect(),f=p.left+p.width/2,A=p.top+p.height/2,B=Math.hypot(Math.max(f,window.innerWidth-f),Math.max(A,window.innerHeight-A)),M=[`circle(0px at ${f}px ${A}px)`,`circle(${B}px at ${f}px ${A}px)`];d.classList.add("ka-gecis"),d.classList.toggle("ka-gecis--kapan",l);let N;const h=document.startViewTransition(()=>ux.flushSync(s));uf=h,h.ready.then(()=>{N=d.animate({clipPath:l?[...M].reverse():M},{duration:480,easing:"cubic-bezier(.45, .05, .15, 1)",fill:"both",pseudoElement:`::view-transition-${l?"old":"new"}(root)`})}).catch(()=>{}),h.finished.catch(()=>{}).finally(()=>{N==null||N.cancel(),uf===h&&d.classList.remove("ka-gecis","ka-gecis--kapan")})}const Ms=16,Od=100,cx=u=>u<Ms/2;function mx({acik:u,onToggle:l}){const s=v.useRef(null),d=v.useRef(null),y=v.useRef(null),p=v.useRef(!1),[f,A]=v.useState(null),B=f??(u?0:Ms),M=f===null?u:f<1,N=()=>dx(d.current,u,l),h=j=>{const G=y.current;return Math.min(Ms,Math.max(0,(u?0:Ms)+(j.clientX-G.x)*G.oran))};return o.jsx("button",{type:"button",role:"switch","aria-checked":u,"aria-label":"Açık tema",title:u?"Pili sök: koyu tema":"Pili tak: açık tema",className:`ka-pil${M?" is-bagli":""}${f===null?"":" is-tutulan"}`,onPointerDown:j=>{var fe,ue,E;if(p.current=!1,j.button!==0)return;const G=((fe=s.current)==null?void 0:fe.getBoundingClientRect().width)||Od;y.current={x:j.clientX,oran:Od/G,suruklendi:!1},(E=(ue=j.currentTarget).setPointerCapture)==null||E.call(ue,j.pointerId)},onPointerMove:j=>{const G=y.current;G&&(Math.abs(j.clientX-G.x)>4&&(G.suruklendi=!0),G.suruklendi&&A(h(j)))},onPointerUp:j=>{const G=y.current;G!=null&&G.suruklendi&&(p.current=!0,cx(h(j))!==u&&N()),y.current=null,A(null)},onPointerCancel:()=>{y.current=null,A(null)},onClick:j=>{if(p.current&&j.detail!==0){p.current=!1;return}N()},children:o.jsxs("svg",{ref:s,viewBox:`0 0 ${Od} 40`,"aria-hidden":"true",focusable:"false",children:[o.jsx("path",{className:"ka-pil__tel",d:"M26 14h20M26 26h20"}),o.jsxs("g",{ref:d,children:[o.jsx("path",{className:"ka-pil__isin",d:"M5 11 1.5 8M15 5V1M25 11l3.5-3"}),o.jsx("path",{className:"ka-pil__led",d:"M7 28V18a8 8 0 0 1 16 0v10z"}),o.jsx("path",{className:"ka-pil__taban",d:"M5 28h20v4H5z"}),o.jsx("path",{className:"ka-pil__tel",d:"M23 14h4M25 30h1v-4"})]}),o.jsxs("g",{className:"ka-pil__pil",style:{transform:`translateX(${B}px)`},children:[o.jsx("path",{className:"ka-pil__uc",d:"M46 11h6v6h-6zM46 23h6v6h-6z"}),o.jsx("rect",{className:"ka-pil__govde",x:"51",y:"6",width:"31",height:"28",rx:"4"}),o.jsx("path",{className:"ka-pil__bant",d:"M73 6h5a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4h-5z"}),o.jsx("path",{className:"ka-pil__isaret",d:"M57 14h7M60.5 10.5v7M57 26h7"})]})]})})}const Kd="relative inline-flex items-center gap-1 min-h-[44px] text-[15px] whitespace-nowrap border-b-2 transition-colors cursor-pointer",Md="text-white font-semibold border-mercan",Dd="text-slate-200 hover:text-white border-transparent",df=kh,yx=[{id:"auto",label:"Otomatik"},{id:"casual",label:"Kot Ceket",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v9/mascot/casual.png"},{id:"present",label:"Takım Elbise",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v9/mascot/present.png"},{id:"teacher",label:"Kulüp Hocası",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v9/mascot/teacher.png"},{id:"cool",label:"Motorcu",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v9/mascot/cool.png"},{id:"artist",label:"Bere & Atkı",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v9/mascot/artist.png"},{id:"kis",label:"Kış",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v9/mascot/kis.png"},{id:"ilkbahar",label:"İlkbahar",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v9/mascot/ilkbahar.png"},{id:"yaz",label:"Yaz",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v9/mascot/yaz.png"},{id:"sonbahar",label:"Sonbahar",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v9/mascot/sonbahar.png"}],px=({route:u,onNavigate:l,profile:s,onUpdateProfile:d,onOpenAiSettings:y,onOpenInvite:p,authUsername:f,authRole:A="member",clubConfig:B,unreadChatCount:M=0,unreadDmCount:N=0,uiTheme:h="dark",onToggleTheme:j,onOpenLogin:G,onLogout:fe})=>{const[ue,E]=v.useState(!1),[q,U]=v.useState(!1),[L,he]=v.useState(!1),[Z,pe]=v.useState(!1),[I,se]=v.useState(s.name),[F,Oe]=v.useState(()=>jt());v.useEffect(()=>{const C=()=>Oe(jt());return window.addEventListener("kodarena:ai-settings-changed",C),()=>window.removeEventListener("kodarena:ai-settings-changed",C)},[]),v.useEffect(()=>{if(!ue&&!Z&&!L&&!q)return;const C=Y=>{Y.key==="Escape"&&(Y.preventDefault(),Y.stopPropagation(),Y.stopImmediatePropagation(),ue?E(!1):Z?pe(!1):(he(!1),U(!1)))};return window.addEventListener("keydown",C,!0),()=>window.removeEventListener("keydown",C,!0)},[ue,Z,L,q]);const Ye=ih(s.xp),Be=$n[s.preferredLanguage]??$n.python,J=s.skillLevel??"baslangic",le=A==="superadmin"||A==="admin",je=new Set((B==null?void 0:B.disabledModules)||[]),P=le||!je.has("dm"),te=[{id:"home",label:"Ana Sayfa",icon:o.jsx(X1,{className:"w-3.5 h-3.5"})},{id:"academy",label:"Akademi",icon:o.jsx(Hf,{className:"w-3.5 h-3.5"})},{id:"practice",label:"Pratik",icon:o.jsx($f,{className:"w-3.5 h-3.5"})},{id:"games",label:"Oyunlar",icon:o.jsx(If,{className:"w-3.5 h-3.5"}),matchPrefix:"game"},{id:"dm",label:"Mesajlar",icon:o.jsx(Zd,{className:"w-3.5 h-3.5"})}].filter(C=>le||!je.has(C.id)),X=[{id:"community",label:"Duyurular",desc:"Kulüp Duyuruları & Kod Panosu",icon:o.jsx(Rs,{className:"w-4 h-4"})},{id:"leaderboard",label:"Sıralama",desc:"Liderlik Tablosu & 1v1 Düello",icon:o.jsx(ah,{className:"w-4 h-4"})}].filter(C=>le||!je.has(C.id)),ze=[{id:"winforms",label:"C# Formlar",desc:"Görsel WinForms & OOP",icon:o.jsx(Rf,{className:"w-4 h-4"})},{id:"arduino",label:"Arduino Lab",desc:"Donanım & Sensör Simülatörü",icon:o.jsx(Vf,{className:"w-4 h-4"})},{id:"sandbox",label:"Çalışma Odası",desc:"Konsol & Gerçek Derleyici",icon:o.jsx(Zf,{className:"w-4 h-4"})},{id:"github",label:"GitHub İncele",desc:"Repo Bağla & Derinlemesine Analiz",icon:o.jsx(Ff,{className:"w-4 h-4"})},{id:"advisor",label:"Ödev Önerici",desc:"Önce Mantık Sonra Adım Adım Görev",icon:o.jsx(Yf,{className:"w-4 h-4"})},{id:"multiplayer",label:"Arena",desc:"Çok Oyunculu Yarışma",icon:o.jsx(kc,{className:"w-4 h-4"})}].filter(C=>le||!je.has(C.id)),de=C=>!!(u===C.id||C.matchPrefix&&u.startsWith(C.matchPrefix)),oe=X.some(C=>C.id===u)||ze.some(C=>C.id===u),Ae=C=>{V.click(),he(!1),U(!1),pe(!1),l(C)},He=()=>{const C=!s.soundEnabled;V.setEnabled(C),C&&V.click(),d(Y=>({...Y,soundEnabled:C}))},b=C=>{V.click(),d(Y=>({...Y,preferredLanguage:C})),U(!1)},D=()=>{const C=I.trim().slice(0,20)||"Çömez Coder";d(Y=>({...Y,name:C})),V.correct(),E(!1)},$=f||s.name;return o.jsxs(o.Fragment,{children:[o.jsxs("header",{className:"koyu-alan sticky top-0 z-40 bg-gece",style:{paddingTop:"env(safe-area-inset-top, 0px)"},children:[o.jsxs("div",{className:"max-w-[1240px] mx-auto h-16 sm:h-[76px] flex items-center justify-between gap-1.5 sm:gap-4 pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] sm:px-6",children:[o.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[o.jsx("button",{type:"button",onClick:()=>{V.click(),pe(C=>!C)},"aria-expanded":Z,"aria-controls":"mobile-nav-drawer",className:"xl:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-slate-200 hover:text-white hover:bg-yuzey cursor-pointer transition-colors shrink-0","aria-label":Z?"Menüyü kapat":"Menüyü aç",children:Z?o.jsx(On,{className:"w-5 h-5","aria-hidden":"true"}):o.jsx(uv,{className:"w-5 h-5","aria-hidden":"true"})}),o.jsxs("button",{type:"button",onClick:()=>Ae("home"),className:"flex items-center gap-2 min-h-[44px] cursor-pointer min-w-0",children:[o.jsx("div",{className:"w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-indigo-600 text-white hidden min-[360px]:flex items-center justify-center font-mono font-bold text-xs shrink-0",children:"</>"}),o.jsx("div",{className:"text-left leading-tight min-w-0",children:o.jsx("div",{className:"font-display font-bold text-base sm:text-xl text-white truncate",children:(B==null?void 0:B.siteName)||"KODARENA"})})]})]}),o.jsxs("nav",{"aria-label":"Ana menü",className:"hidden xl:flex items-center gap-6 shrink-0 ml-auto mr-2",children:[te.map(C=>{const Y=de(C),ie=C.id==="dm"?N:0;return o.jsxs("button",{type:"button","aria-current":Y?"page":void 0,onClick:()=>Ae(C.id),className:`${Kd} ${Y?Md:Dd}`,children:[o.jsx("span",{children:C.label}),ie>0&&o.jsx("span",{className:"ml-0.5 min-w-[17px] h-[17px] px-1 rounded-full text-[10px] font-semibold inline-flex items-center justify-center leading-none bg-rose-600 text-white",children:ie>99?"99+":ie})]},C.id)}),o.jsxs("div",{className:"relative",children:[o.jsxs("button",{type:"button","aria-expanded":L,onClick:()=>{V.click(),U(!1),he(C=>!C)},className:`${Kd} ${oe?Md:Dd}`,children:[o.jsx("span",{children:"Keşfet"}),M>0&&!oe&&o.jsx("span",{className:"min-w-[16px] h-4 px-1 rounded-full bg-rose-600 text-white text-[10px] font-semibold inline-flex items-center justify-center leading-none",children:M>99?"99+":M}),o.jsx(af,{className:"w-3.5 h-3.5"})]}),L&&o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"fixed inset-0 z-40",onClick:()=>he(!1)}),o.jsxs("div",{className:"absolute left-0 mt-2 w-80 rounded-2xl border border-slate-800 bg-yuzey p-2 shadow-xl z-50 animate-pop space-y-1",children:[X.map(C=>{const Y=u===C.id,ie=C.id==="community"?M:0;return o.jsxs("button",{type:"button",onClick:()=>Ae(C.id),className:`w-full text-left flex items-start justify-between gap-2.5 px-3 py-2 rounded-lg transition-colors cursor-pointer ${Y?"bg-indigo-600 text-white":"text-slate-200 hover:bg-kuyu"}`,children:[o.jsxs("div",{className:"flex items-start gap-2.5 min-w-0",children:[o.jsx("span",{className:"mt-0.5 shrink-0",children:C.icon}),o.jsxs("div",{className:"min-w-0",children:[o.jsx("div",{className:"text-sm font-semibold",children:C.label}),o.jsx("div",{className:`text-[11px] ${Y?"text-indigo-100":"text-slate-400"}`,children:C.desc})]})]}),ie>0&&o.jsx("span",{className:`min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-semibold inline-flex items-center justify-center shrink-0 ${Y?"bg-white text-indigo-700":"bg-rose-600 text-white"}`,children:ie>99?"99+":ie})]},C.id)}),o.jsx("div",{className:"border-t border-slate-800 my-1"}),ze.map(C=>{const Y=u===C.id;return o.jsxs("button",{type:"button",onClick:()=>Ae(C.id),className:`w-full text-left flex items-start gap-2.5 px-3 py-2 rounded-lg transition-colors cursor-pointer ${Y?"bg-indigo-600 text-white":"text-slate-200 hover:bg-kuyu"}`,children:[o.jsx("span",{className:"mt-0.5 shrink-0",children:C.icon}),o.jsxs("div",{className:"min-w-0",children:[o.jsx("div",{className:"text-sm font-semibold",children:C.label}),o.jsx("div",{className:`text-[11px] ${Y?"text-indigo-100":"text-slate-400"}`,children:C.desc})]})]},C.id)})]})]})]}),le&&o.jsx("button",{type:"button",onClick:()=>Ae("admin"),className:`${Kd} ${u==="admin"?Md:Dd}`,children:o.jsx("span",{children:"Admin"})})]}),o.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[P&&o.jsxs("button",{type:"button",onClick:()=>Ae("dm"),className:`xl:hidden relative inline-flex items-center justify-center gap-1 min-w-[44px] min-h-[44px] px-2 rounded-lg text-sm transition-colors cursor-pointer ${N>0?"":"max-[399px]:hidden"} ${u==="dm"?"text-white bg-yuzey":"text-slate-200 hover:text-white hover:bg-yuzey"}`,title:"Özel Mesajlar","aria-label":"Mesajlar",children:[o.jsx(Zd,{className:"w-4 h-4","aria-hidden":"true"}),o.jsx("span",{className:"hidden md:inline",children:"Mesajlar"}),N>0&&o.jsx("span",{className:"min-w-[16px] h-4 px-1 rounded-full bg-rose-600 text-white text-[10px] font-semibold inline-flex items-center justify-center leading-none",children:N>99?"99+":N})]}),o.jsxs("button",{type:"button",onClick:()=>{V.click(),y()},className:"hidden sm:inline-flex relative items-center gap-1.5 min-h-[44px] px-2 rounded-lg hover:bg-yuzey text-sm text-slate-200 hover:text-white transition-colors cursor-pointer",title:"API Anahtarı & Model Seç","aria-label":"AI ayarları",children:[o.jsx(wt,{className:"w-3.5 h-3.5","aria-hidden":"true"}),o.jsx("span",{children:"AI"}),o.jsx("span",{className:`w-1.5 h-1.5 rounded-full ${F?"bg-emerald-400":"bg-amber-400"}`})]}),o.jsxs("div",{className:"relative hidden sm:block",children:[o.jsxs("button",{type:"button","aria-expanded":q,onClick:()=>{V.click(),he(!1),U(C=>!C)},className:"inline-flex items-center gap-1 min-h-[44px] px-2 rounded-lg hover:bg-yuzey text-sm text-slate-200 hover:text-white transition-colors cursor-pointer",title:"Programlama Dili Seç","aria-label":`Programlama dili: ${Be.name}`,children:[o.jsx("span",{children:Be.icon}),o.jsx("span",{children:Be.short}),o.jsx(af,{className:"w-3 h-3 opacity-75","aria-hidden":"true"})]}),q&&o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"fixed inset-0 z-40",onClick:()=>U(!1)}),o.jsxs("div",{className:"absolute right-0 mt-2 w-60 rounded-xl border border-slate-800 bg-yuzey p-2 shadow-xl z-50 animate-pop space-y-1",children:[o.jsx("div",{className:"px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400",children:"Programlama Dili Seç"}),df.map(C=>{const Y=$n[C],ie=s.preferredLanguage===C;return o.jsxs("button",{type:"button",onClick:()=>b(C),className:`w-full text-left flex items-center gap-2.5 px-2.5 py-2 rounded-lg border transition-colors cursor-pointer ${ie?"bg-indigo-600 text-white border-indigo-600":"border-transparent hover:bg-kuyu text-slate-300"}`,children:[o.jsx("span",{className:"text-base leading-none",children:Y.icon}),o.jsxs("div",{className:"min-w-0 flex-1",children:[o.jsx("div",{className:"text-xs font-medium",children:Y.name}),o.jsx("div",{className:`text-[11px] truncate ${ie?"text-indigo-100":"text-slate-400"}`,children:Y.tagline})]})]},C)})]})]})]}),j&&o.jsx(mx,{acik:h==="light",onToggle:()=>{V.click(),j()}}),o.jsx("button",{type:"button",onClick:()=>Ae("settings"),className:`hidden sm:inline-flex min-w-[44px] min-h-[44px] items-center justify-center rounded-lg transition-colors cursor-pointer ${u==="settings"?"bg-yuzey text-white":"text-slate-200 hover:text-white hover:bg-yuzey"}`,title:"Ayarlar","aria-label":"Ayarlar",children:o.jsx(nf,{className:"w-4 h-4","aria-hidden":"true"})}),o.jsxs("button",{type:"button",onClick:()=>{V.click(),se(s.name),E(!0)},className:"flex items-center justify-center gap-2 min-w-[44px] min-h-[44px] sm:min-h-[48px] px-2 md:px-4 rounded-xl bg-white hover:bg-[#dcecee] text-[#0c4a57] transition-colors cursor-pointer max-w-[170px]",title:`${$} · Profil & Ayarlar`,"aria-label":`${$} profili`,children:[o.jsx("span",{className:"text-base leading-none shrink-0",children:s.avatar}),o.jsx("span",{className:"hidden md:inline text-sm font-semibold truncate",children:$})]})]})]}),Z&&o.jsxs("nav",{id:"mobile-nav-drawer","aria-label":"Mobil menü",className:"xl:hidden border-t border-slate-800 bg-gece px-4 py-4 space-y-3 animate-pop max-h-[82dvh] overflow-y-auto",children:[o.jsxs("div",{className:"flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg bg-kuyu border border-slate-800",children:[o.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[o.jsx("span",{className:"text-xl shrink-0",children:s.avatar}),o.jsx("span",{className:"text-xs font-semibold text-white truncate",children:$}),A==="superadmin"&&o.jsx("span",{className:"px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-amber-300 text-[10px] font-medium shrink-0",children:"Baş Admin"}),A==="admin"&&o.jsx("span",{className:"px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-sky-300 text-[10px] font-medium shrink-0",children:"Admin"})]}),o.jsxs("span",{className:"text-[11px] text-slate-300 font-medium shrink-0",children:[s.xp," XP"]})]}),o.jsx("div",{className:"sm:hidden",children:o.jsxs("button",{type:"button",onClick:()=>{pe(!1),V.click(),y()},className:"w-full flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-lg text-xs font-medium border border-slate-700 bg-kuyu text-slate-200 cursor-pointer",children:[o.jsx(wt,{className:"w-3.5 h-3.5","aria-hidden":"true"}),o.jsx("span",{children:"AI Ayarları"}),o.jsx("span",{className:`w-1.5 h-1.5 rounded-full ${F?"bg-emerald-400":"bg-amber-400"}`})]})}),o.jsx("div",{className:"sm:hidden flex flex-wrap gap-1.5",children:df.map(C=>{const Y=$n[C],ie=s.preferredLanguage===C;return o.jsxs("button",{type:"button",onClick:()=>b(C),className:`inline-flex items-center gap-1 min-h-[44px] px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${ie?"bg-indigo-600 text-white border-indigo-600":"bg-kuyu border-slate-800 text-slate-300"}`,children:[o.jsx("span",{children:Y.icon}),o.jsx("span",{children:Y.short})]},C)})}),le&&o.jsxs("button",{type:"button",onClick:()=>Ae("admin"),className:"w-full min-h-[44px] flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 cursor-pointer transition-colors",children:[o.jsx(Td,{className:"w-4 h-4","aria-hidden":"true"}),o.jsx("span",{children:"Baş Admin Paneli"})]}),o.jsx("div",{className:"grid grid-cols-2 gap-2",children:[...te,...X,...ze].map(C=>{const Y=u===C.id,ie=C.id==="dm"?N:C.id==="community"?M:0;return o.jsxs("button",{type:"button",onClick:()=>Ae(C.id),className:`flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer min-w-0 ${Y?"bg-indigo-600 text-white border-indigo-600":"bg-kuyu border-slate-800 text-slate-200 hover:border-slate-700"}`,children:[o.jsxs("span",{className:"flex items-center gap-2 min-w-0",children:[C.icon,o.jsx("span",{className:"truncate",children:C.label})]}),ie>0&&o.jsx("span",{className:`min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-semibold inline-flex items-center justify-center shrink-0 ${Y?"bg-white text-indigo-700":"bg-rose-600 text-white"}`,children:ie>99?"99+":ie})]},C.id)})}),o.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[o.jsxs("button",{type:"button",onClick:()=>{pe(!1),p()},className:"flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-medium border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer transition-colors",children:[o.jsx(Hs,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Arkadaş Davet Et"})]}),o.jsxs("a",{href:"/downloads/KODARENA.apk",download:"KODARENA.apk",className:"flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-medium border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors",children:[o.jsx(yc,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"APK İndir"})]})]}),o.jsxs("button",{type:"button",onClick:()=>Ae("settings"),className:`w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${u==="settings"?"bg-indigo-600 text-white border-indigo-600":"bg-kuyu border-slate-800 text-slate-200 hover:border-slate-700"}`,children:[o.jsx(nf,{className:"w-4 h-4"}),o.jsx("span",{children:"Tüm Ayarlar"})]}),o.jsxs("div",{className:"flex items-center justify-between gap-2 pt-2 border-t border-slate-800",children:[o.jsx("div",{className:"flex items-center gap-1.5",children:["baslangic","orta","ileri"].map(C=>o.jsx("button",{type:"button",onClick:()=>{V.click(),d(Y=>({...Y,skillLevel:C}))},className:`px-2.5 py-1.5 rounded-lg text-[11px] font-medium border cursor-pointer transition-colors ${J===C?"bg-indigo-600 text-white border-indigo-600":"bg-kuyu border-slate-800 text-slate-300"}`,children:Us[C].emoji},C))}),o.jsxs("button",{type:"button",onClick:He,className:"inline-flex items-center gap-1.5 min-h-[44px] px-3 py-1.5 rounded-lg bg-kuyu border border-slate-800 text-xs text-slate-200 cursor-pointer",children:[s.soundEnabled?o.jsx(tf,{className:"w-3.5 h-3.5","aria-hidden":"true"}):o.jsx(rf,{className:"w-3.5 h-3.5","aria-hidden":"true"}),o.jsx("span",{children:s.soundEnabled?"Ses Açık":"Sessiz"})]})]})]})]}),ue&&o.jsx("div",{role:"dialog","aria-modal":"true",className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-pop",children:o.jsxs("div",{className:"w-full max-w-xl rounded-xl border border-slate-800 bg-yuzey p-6 shadow-xl space-y-5 max-h-[90vh] overflow-y-auto",children:[o.jsxs("div",{className:"flex items-center justify-between gap-2",children:[o.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[o.jsx("span",{className:"text-3xl shrink-0",children:s.avatar}),o.jsxs("div",{className:"min-w-0",children:[o.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[o.jsx("h2",{className:"text-lg font-semibold text-white truncate",children:f?`@${f}`:"Kodcu Profili"}),A==="superadmin"&&o.jsxs("span",{className:"inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-amber-300 text-[10px] font-medium",children:[o.jsx(Td,{className:"w-3 h-3"})," Baş Admin"]}),A==="admin"&&o.jsxs("span",{className:"inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-sky-300 text-[10px] font-medium",children:[o.jsx(Av,{className:"w-3 h-3"})," Admin"]})]}),o.jsxs("p",{className:"text-xs text-slate-400 truncate",children:[Ye.badge," ",Ye.title," · ",s.xp," XP · ",Be.icon," ",Be.name]})]})]}),o.jsx("button",{type:"button",onClick:()=>E(!1),"aria-label":"Profil penceresini kapat",className:"min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-slate-800 text-slate-400 cursor-pointer shrink-0",children:o.jsx(On,{className:"w-5 h-5","aria-hidden":"true"})})]}),le&&o.jsxs("button",{type:"button",onClick:()=>{E(!1),l("admin")},className:"w-full py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 text-xs font-medium flex items-center justify-center gap-2 cursor-pointer transition-colors",children:[o.jsx(Td,{className:"w-4 h-4"}),o.jsx("span",{children:"Baş Admin Yönetim Panelini Aç"})]}),o.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[o.jsxs("button",{type:"button",onClick:()=>{E(!1),p()},className:"flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer transition-colors",children:[o.jsx(Hs,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Arkadaş Davet Et"})]}),o.jsxs("button",{type:"button",onClick:He,className:"flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer transition-colors",children:[s.soundEnabled?o.jsx(tf,{className:"w-3.5 h-3.5"}):o.jsx(rf,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:s.soundEnabled?"Ses Açık":"Ses Kapalı"})]})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsx("label",{className:"text-xs font-medium uppercase tracking-wider text-slate-400",children:"Görünen İsim"}),o.jsx("input",{type:"text",value:I,onChange:C=>se(C.target.value),maxLength:20,className:"w-full rounded-lg border border-slate-800 bg-kuyu px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsx("label",{className:"text-xs font-medium uppercase tracking-wider text-slate-400",children:"Avatar Seç"}),o.jsx("div",{className:"grid grid-cols-6 gap-2",children:th.map(C=>o.jsx("button",{type:"button",onClick:()=>{V.click(),d(Y=>({...Y,avatar:C}))},className:`h-11 rounded-lg text-xl flex items-center justify-center border transition-colors cursor-pointer ${s.avatar===C?"bg-indigo-600 text-white border-indigo-600":"bg-kuyu border-slate-800 hover:border-slate-600"}`,children:C},C))})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsxs("label",{className:"text-xs font-medium uppercase tracking-wider text-slate-400 flex items-center gap-1.5",children:[o.jsx(Jf,{className:"w-3.5 h-3.5"})," Kod Hoca Maskot Kombini"]}),o.jsx("div",{className:"grid grid-cols-3 sm:grid-cols-5 gap-2",children:yx.map(C=>{const Y=s.mascotOutfit===C.id;return o.jsxs("button",{type:"button",onClick:()=>{V.click(),d(ie=>({...ie,mascotOutfit:C.id}))},className:`flex flex-col items-center p-2 rounded-lg border transition-colors cursor-pointer ${Y?"bg-indigo-600/15 border-indigo-500 text-white":"bg-kuyu border-slate-800 text-slate-400 hover:border-slate-600"}`,children:[C.src?o.jsx("img",{src:C.src,alt:C.label,className:"h-12 object-contain"}):o.jsx("div",{className:"h-12 flex items-center justify-center text-lg",children:"✨"}),o.jsx("span",{className:"text-[10px] font-medium mt-1 truncate max-w-full",children:C.label})]},C.id)})})]}),(s.unlockAllMode||le)&&o.jsxs("div",{className:"flex items-center justify-between gap-3 p-3.5 rounded-lg bg-kuyu border border-slate-800",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"text-sm font-medium text-white flex items-center gap-1.5",children:[o.jsx(Z1,{className:"w-4 h-4 text-indigo-400"}),"Kulüp Kaptanı Yetkisi Aktif"]}),o.jsx("p",{className:"text-xs text-slate-400",children:"Tüm akademi dersleri ve oyun bölümleri senin için açık."})]}),le&&o.jsx("button",{type:"button",onClick:()=>{V.click(),d(C=>({...C,unlockAllMode:!C.unlockAllMode,hearts:C.maxHearts}))},className:`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer shrink-0 ${s.unlockAllMode?"bg-indigo-600 text-white":"bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700"}`,children:s.unlockAllMode?"AÇIK":"KAPALI"})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsxs("span",{className:"text-xs font-medium uppercase tracking-wider text-slate-400 flex items-center gap-1.5",children:[o.jsx(x1,{className:"w-3.5 h-3.5"})," Kulüp Rozetleri (",s.badges.length,"/",Object.keys(ec).length,")"]}),o.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2",children:Object.entries(ec).map(([C,Y])=>{const ie=s.badges.includes(C);return o.jsxs("div",{className:`flex items-center gap-2.5 p-2.5 rounded-lg border ${ie?"bg-kuyu border-slate-700 text-slate-100":"bg-kuyu/40 border-slate-900 text-slate-500 opacity-60"}`,children:[o.jsx("span",{className:"text-xl",children:ie?Y.icon:"🔒"}),o.jsxs("div",{className:"min-w-0",children:[o.jsx("div",{className:"text-xs font-semibold truncate",children:Y.title}),o.jsx("div",{className:"text-[10px] truncate",children:Y.desc})]})]},C)})})]}),o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800",children:[f?o.jsxs("button",{type:"button",onClick:()=>{E(!1),fe()},className:"inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-rose-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 cursor-pointer transition-colors",children:[o.jsx(nv,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Çıkış Yap"})]}):o.jsxs("button",{type:"button",onClick:()=>{E(!1),G()},className:"inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 cursor-pointer transition-colors",children:[o.jsx(Xf,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Hesap Oluştur / Giriş Yap"})]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("button",{type:"button",onClick:()=>E(!1),className:"px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 cursor-pointer transition-colors",children:"Vazgeç"}),o.jsx("button",{type:"button",onClick:D,className:"px-5 py-2 rounded-lg text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 cursor-pointer transition-colors",children:"Kaydet"})]})]})]})})]})},kx=[{id:"unit-1",order:1,level:"baslangic",title:"Bölüm 1: İlk Kıvılcım",subtitle:"Kodlamayla tanış, ekrana yazdır, kutulara veri koy ve hesap yap!",themeColor:"from-emerald-500 via-teal-500 to-cyan-500",accentHex:"#10b981",badgeId:"unit_1",lessons:[{id:"u1-l1",unitId:"unit-1",title:"print() ile Konuş!",subtitle:"Bilgisayara ilk sözünü söylet",icon:"🗣️",xpReward:40,durationMin:5,conceptSummary:`Programlamanın ilk adımı bilgisayarla konuşmaktır! Ekrana (konsola) yazı veya sayı yazdırmak için Python'da print(), C#'ta Console.WriteLine(), JavaScript'te console.log(), C++'ta cout kullanırız. Yazıların etrafına mutlaka tırnak ("...") koymalısın ki bilgisayar onu komut değil, düz metin olarak anlasın.`,cheatCode:`print("Merhaba KodArena!")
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
`},language:"csharp",tests:[{description:"uyeSayisi=2 -> 50",presetVars:{uyeSayisi:2},expectedOutput:"50"},{description:"uyeSayisi=6 -> 100 (üst sınır!)",presetVars:{uyeSayisi:6},expectedOutput:"100"},{description:"uyeSayisi=0 -> 0",presetVars:{uyeSayisi:0},expectedOutput:"0"}],hint:"C#: Console.WriteLine(Math.Min(100, uyeSayisi * 25)); | Python: print(min(100, uyeSayisi * 25))",explanation:"Tebrikler! ProgressBar taşma korumasını (clamping) da ustaca uyguladın! 🏆"}]}]}],Rd=[{id:"casual",label:"Günlük Kot",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v9/mascot/casual.png",vibe:"Kot ceket, sıcak selam — kulübün klasik havası"},{id:"present",label:"Sunum Takımı",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v9/mascot/present.png",vibe:"Siyah takım elbise — Akademi tahtası benden sorulur"},{id:"teacher",label:"Mentor Ceketi",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v9/mascot/teacher.png",vibe:"Kareli ceket & kulüp yaka kartı — birebir koçluk modu"},{id:"cool",label:"Arena Şampiyonu",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v9/mascot/cool.png",vibe:"Şapka & motorcu ceket — oyunlar ve arena kapışması"},{id:"artist",label:"Dedektif & Sanatçı",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v9/mascot/artist.png",vibe:"Bere & atkı — böcek avı ve serbest atölye ilhamı"},{id:"kis",label:"Kış Kombini",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v9/mascot/kis.png",vibe:"Bere & parka — soğuk günlerde sıcak algoritma kahvesi"},{id:"ilkbahar",label:"İlkbahar Modu",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v9/mascot/ilkbahar.png",vibe:"Taze kazak, neşeli selam — çiçek açan temiz kodlar"},{id:"yaz",label:"Yaz & Gazoz",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v9/mascot/yaz.png",vibe:"Güneş gözlüğü, sarı tişört, gazoz ve zafer işareti!"},{id:"sonbahar",label:"Sonbahar Kampüs",src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v9/mascot/sonbahar.png",vibe:"Turuncu kapüşonlu & sırt çantası — hackathon yürüyüşü"}],Hd={auto:"Otomatik gardırop açık! Her sayfaya göre kombinimi ben seçeceğim. ✨",casual:"Kot ceket giyildi, kollar sıvandı! Hadi keyifli bir kod turuna çıkalım! 👋",present:"Takım elbiseyi çektim, lazer işaretçim hazır. Tahtaya herkes baksın! 🎤",teacher:'Kulüp yaka kartım takılı! Aklına takılan her "neden?" sorusuna hazırım. 🎓',cool:"Motorcu ceket üstümde, klavye ısınıyor... Arena rekorunu kırmaya geldik! 😎",artist:"Beremi taktım, büyütecim elimde. Buglar saklanacak yer arasın! 🎨🕵️",kis:"Dışarısı buz gibi ama sonsuz döngü yazarsak bilgisayar labı hemen ısınır! ❄️",ilkbahar:"Bahar geldi, temiz fonksiyonlar çiçek gibi açıyor! 🌿",yaz:"Güneş gözlükleri takıldı, soğuk gazoz açıldı! Bug sıfır, keyif yüz! ☀️✌️",sonbahar:"Turuncu kapüşonlu ve sırt çantasıyla hackathon havası tam oturdu! 🍂🎒"};function fh(u,l){if(l!=="auto")return l;switch(u){case"home":return"casual";case"academy":return"present";case"practice":case"winforms":case"arduino":case"game-robo":case"game-circuits":case"game-factory":return"teacher";case"games":case"game-bomb":case"game-tower":case"multiplayer":return"cool";case"game-bugs":case"sandbox":return"artist";default:return"casual"}}function fx(u,l){return`/keremberk8/kodarena/onizleme-ana-site-tarzi/v9/mascot/${fh(u,l)}.png`}const nc="kodarena:mascot";function gc(u){typeof window>"u"||window.dispatchEvent(new CustomEvent(nc,{detail:u}))}function hx(u){if(typeof window>"u")return()=>{};const l=s=>{const d=s;d.detail&&u(d.detail)};return window.addEventListener(nc,l),()=>window.removeEventListener(nc,l)}const cf=['Duolingo baykuşu geçen hafta benden "nazikçe seri hatırlatma" dersi aldı. Bugün bir soru çöz, gözüm üstünde! 🦉👀',"Gerçek yazılımcı merdivenleri 0, 1, 2 diye sayar. 1'den sayanları hemen fark ederim!","Sonsuz döngü yazdığın gün okulun bilgisayar laboratuvarında kaloriferleri kapattılar, CPU tek başına ısıttı! 🔥💻","Kodun ilk seferde hatasız mı çalıştı? Bir dur, şüphelen... Kesin bir şeyleri kaydetmeyi unuttun! 😅","Serini bozarsan yarın kulüp toplantısında tahtaya 100 kere noktalı virgül çizdiririm, benden söylemesi!","Unutma: Bug (böcek) çıkmayan kod yoktur, henüz yeterince test edilmemiş kod vardır. 🪲",'Kafana "Bu neden böyle?" diye bir soru takıldıysa bana tıkla! Ezber yok, mantık var.',"Kahvem soğudu ama algoritman hâlâ sıcacık! Hadi bir tur daha çözelim. ☕⚡","Bilgisayar aslında süper hızlı ama biraz saf bir arkadaş: Ne demek istediğini değil, tam yazdığını yapar!","Bir yazılımcının en iyi arkadaşı lastik ördektir... Ama KODARENA'da bizzat ben varım! 🦆👉🧑‍🏫",'Hata mesajları sana kızmıyor, sadece "Kanka 4. satıra bir baksana" diye fısıldıyor.',"Ekrana boş boş bakma taktiği bazen işe yarar ama bana sormak 10 kat daha hızlı! 💬",'Kod yazarken en tehlikeli cümle: "Dur şu çalışan yeri biraz güzelleştireyim..." 😂',"CTRL+C ve CTRL+V güzel ama önce ne kopyaladığını anlamak kulübün 1. kuralı!","Gece 2'de bulamadığın bug, sabah kahvaltıda ekmek sürerken bir anda aklına gelir. Bilimsel gerçek!","Kodun çalışmıyorsa üzülme, NASA'nın roket yazılımları bile testte patlıyor. Önemli olan logları okumak! 🚀","Aferimm aslanıımm! Kod yağ gibi aktı, kulüp gurur duyuyor! 👏🔥","Bu hızla giderseniz kulüp çıkışı size lahmacun ısmarlayacağım! 🫓🍋","Biz bir aileyiz oıfsdhs — bug varsa hep beraber avlarız! 🤝😄","Cips kola getirdim, abur cubur getirdim! Hadi 10 dakika daha kodlayalım! 🥤🍟"],gx={home:["Hoş geldin şampiyon! Bugün XP barını doldurmadan kapıdan çıkmak yok, anlaşalım. 👋✨","Yeni sekme açıp video izlemek yerine KODARENA'ya geldin... İşte kulüp ruhu bu!","Günlük hedefin seni bekliyor! 5 dakikalık bir Akademi dersi bile beynine seviye atlatır. 🧠⚡","Gardırobuma baktın mı? İstersen beni yazlık gözlük ve gazozla bile dolaştırabilirsin! 👔","Hangi dille devam ediyoruz? Python, C#, JS, C++... Dördünde de yanındayım!"],academy:['Takım elbisemi çektim, tahta hazır! Anlamadığın yerde "Bu neden böyle?" diye sor, çekinme. 🎓',"Akademide acele yok: Önce mantığı kap, sonra kod parmaklarından kendiliğinden akar!","Her slaytın altında minik tuzaklar ve gerçek hayat örnekleri var. Gözünü dört aç!","Ders bitince XP yağmuru başlıyor! Notlarını aklında tut, birazdan pratikte lazım olacak. 📚✨","Kod okuma sanatı, kod yazma kadar önemlidir. Satır satır RAM'de ne oluyor hayal et!"],winforms:["C# Form Stüdyosu açıldı! Buton, TextBox ve OOP sınıflarıyla gerçek masaüstü uygulaması kuruyoruz! 🖥️","E-Okul, Kantin POS veya Hesap Makinesi — formdaki araçları sürükle, C# kodunu yaz ve çalıştır!"],arduino:["Arduino Uno & Elektronik Lab açıldı! Laptop veya gerçek kart olmadan devre kurup test edebilirsin! 🔌","LED yak, buton oku, sensörü kaydır, LCD ekrana yaz — tam kulüp atölyesi burası! ⚡"],practice:["Kendini Dene arenasına hoş geldin! Burada kopya yok, saf algoritma kasları çalışıyor! 💪","Testlerden biri kırmızı mı yandı? Harika! En iyi öğrenme tam o kırmızı satırda başlar.","Sınır durumlarını (edge case) unutma: Ya girdi 0 ise? Ya liste boşsa? 🤔","Önce kağıt-kalem gibi kafanda 3 adım planla, sonra klavyeye bas. Hız oradan gelir!","Seviye tespit ya da günlük meydan okuma... Çözdüğün her problem yeni bir süper güç! 🎯"],games:["Oyun merkezi açıldı! Hem eğlenip hem algoritma refleksi kasmaya var mısın? 🎮🔥","Kulüp rekorları kırılmak için vardır. Hangisinden başlıyoruz, kaptan?","Bomba imha, Mars robotu, devreler, böcek avı... Bir kodlama kulübü daha ne ister!","Yıldızları topla, rozetleri diz! Motorcu ceketimi boşuna giymedim. 😎"],"game-bomb":["TİK-TAK! Süre akıyor ama panik yok: Soğukkanlı okuyan kodu saniyede çözer! 💣⏱️","Kırmızı kabloyu değil, doğru çıktıyı kes! Yanlış cevapta ben bile zıplıyorum!","Bomba imha uzmanları önce `if` koşuluna, sonra döngü sayacına bakar. Bol şans!"],"game-robo":["Mars robotuna komut verirken sağını solunu karıştırma, yoksa kratere park ederiz! 🤖🪐","Aynı hareketi 4 kere yazmak yerine döngü kullan; hem yakıttan hem satırdan tasarruf!","Robotun gözünden bak: Her adım bir komut, her köşe bir dönüş açısı!"],"game-circuits":["AND kapısı cimridir: İkisi de 1 olmadan sinyal vermez! OR ise misafirperverdir. ⚡🔌","Bilgisayarın içindeki milyarlarca transistör işte bu mantık kapılarından oluşuyor!","XOR kapısı ikiz sevmez: Girdiler farklıysa 1, aynıysa 0 çıkarır. Aklında tut!"],"game-bugs":["Dedektif beremi taktım! İpuçları hata satırında gizli, böceği kıskıvrak yakalayalım. 🕵️🪲","En sinsi buglar tek bir `=` işareti ya da 1 eksik/fazla indeks yüzünden çıkar!","Kodun suç mahalline hoş geldin. Şüpheli satırı bul, kelepçeyi tak!"],"game-factory":["Veri bandı dönüyor! Filtrele, dönüştür, paketle — tam bir veri mühendisi gibi! 🏭📦","Fabrikada her veri kutusu sırayla geçer. Doğru koşulu koy, hatalı ürünleri ayıkla!"],"game-tower":["Kod Kalesi kuşatma altında! Üzerimize yürüyen canavarlara kodunla doğru kuleyi ateşle! 🏰⚔️","Zırhlıya topçu, hızlıya buz kulesi — doğru if/else yazan kaleyi kurtarır!"],multiplayer:["Çok oyunculu arena! Klavye mekanikse komşulara şimdiden özür dile, hız kapışması başlıyor! ⚔️⌨️","Botlar iddialı konuşuyor ama benim öğrencim onları tek fonksiyonda geçer! 🏆","Hız kadar doğruluk da önemli: Acele edip noktalı virgül kaçıran çok kişi gördüm!"],sandbox:["Çalışma Odası senin laboratuvarın! İster hızlı simülatörde ister gerçek derleyicide deney yap! 💻","Bozmaktan korkma! Sandbox bunun için var: Deneme-yanılma en güçlü öğretmendir.","C#, Python veya C++ ile bir algoritma yazıp değişkenleri sağdaki tablodan canlı izle! 🔍"],github:["GitHub Stüdyosu açıldı! Kullanıcı adını yazıp repolarını getir ya da bir proje linki yapıştır.","Karmaşık görünen bir repoyu dosya dosya birlikte inceleyip sade Türkçe ile çözelim."],advisor:["Hangi konuda pratik yapmak istersin? Önce olayın mantığını anlatıp sonra Arduino, C# veya Python ödevini adım adım hazırlayalım!","Konu boş bıraksan bile seviyene göre tam sana uygun bir kulüp projesi seçerim."],leaderboard:["Sıralama panosu ateş alıyor! Her oyun skoru, ders ve seviye doğrudan puanına ekleniyor! 🏆","Arkadaşını davet et, bakalım bugün zirveye kim oturacak? Birinciye lahmacun sözüm var! 🫓🔥"],admin:["Baş Admin Komuta Merkezi aktif! Buradan üyeleri, duyuruları ve kulüp görevlerini yönetebilirsin. 👑🛡️"],settings:["Ayarlar açıldı! Tema tonu, yazı boyutu, AI anahtarı, ses ve maskot her şey elinin altında. ⚙️✨"],community:["Kulüp Duyuru & Kod Panosu! Baş Admin duyurularını ve paylaşılan kodları buradan takip edebilirsin. 📋"],dm:["Özel Mesajlar! Kulüp arkadaşlarına birebir yazılı, kodlu veya sesli mesaj gönderebilirsin. ✉️"]},tc={python:["Python'da süslü parantez yok ama 1 boşluk fazla koyarsan IndentationError sana sert bakar! 🐍📏","Python o kadar okunaklı ki bazen İngilizce paragraf mı okuyorum kod mu yazıyorum şaşırıyorum!","Python'da Tab ile Space'i karıştıranlar için ayrı bir disiplin kurulu var, dikkat! 😂","Unutma: Python'da `range(1, 5)` 5'i dahil etmez, kapıda bırakır!"],csharp:["C# yazarken satır sonuna `;` koymayı unuttuğun an derleyici dramatik bir şiir yazar! 🟣;","C# ve Unity ikilisiyle kendi 3D oyununu yapmaya sadece birkaç `class` uzaktasın! 🎮",'C# tip güvenliğini sever: `int` kutusuna `"merhaba"` koymaya kalkarsan anında kırmızı kart!',"C#'ta `Console.WriteLine` uzun geliyorsa parmakların yakında otomatik pilotta yazmaya başlar!"],javascript:['JavaScript\'te `"5" + 1` sonucu `"51"`, ama `"5" - 1` sonucu `4` çıkar... JS\'in şakacı ruhu işte! ⚡😂','JavaScript\'te `==` yerine hep `===` kullan; yoksa `0 == ""` doğru çıkınca şok olursun!',"İnternette tıkladığın neredeyse her butonun arkasında JavaScript var — KODARENA bile! 🌐","JavaScript'te `let` ve `const` varken eski `var`ı müzeye kaldırdık, aklında olsun!"],cpp:["C++ öyle hızlı ki kodun daha sen Enter'a basarken yarısını çalıştırmış gibi hissettirir! 🔵🚀","C++'ta noktalı virgülü unutunca derleyici 47 satır hata basar, korkma sadece 1 karakter eksik!","TÜBİTAK Bilgisayar Olimpiyatları'nın kralı C++! `cout <<` oklarının yönünü şaşırma yeter.","C++ sana arabanın kaputunu tamamen açar: Büyük güç, büyük sorumluluk (ve bazen Segmentation Fault)!"],java:[`Java: "Bir kere yaz, her yerde çalıştır!" Android dünyasının ve OOP'nin köklü şampiyonu! ☕`,"Java'da `System.out.println` yazarken parmaklar biraz uzar ama OOP disiplini taş gibidir!","Java ve C# kuzen gibidir: Birini bilen diğerini 2 günde söker! ☕🟣"],typescript:["TypeScript, JavaScript'in kask ve dizlik takmış hâli: Daha kodu çalıştırmadan tip hatalarını yakalar! 🔷","TypeScript'te `: number` veya `: string` yazınca hem editör sana yardım eder hem buglar kaçar!","Büyük web projelerinde ve React'te TypeScript artık standart. Süper tercih! 🚀"]},mf={celebrate:["Aferimm aslanıımm! İşte bu! Kulüp şeref tablosuna adını altın harflerle yazdırıyorsun! 🎉🏆","BOOOM! Bu hızla giderseniz size lahmacun ısmarlayacağım! 🔥🫓","Biz bir aileyiz oıfsdhs! Beynindeki nöronlar şu an fiber optik gibi parlıyor! ⚡✨","Tam isabet! Cips kola getirdim, hak ettin! 👏🥤"],happy:["Aferimm aslanıımm! Küçük adımlar büyük yazılımcılar yaratır. 😊✨","Cips kola getirdim, abur cubur getirdim! İşte bu enerjiyle devam! 🍟🥤","Temiz iş çıkardın! Biz bir aileyiz oıfsdhs, kodun şiir gibi akıyor. 🌟"],oops:["Hoop, minik bir tökezleme! Sorun değil, her usta bu hatayı en az 10 kez yaptı. 💪","Ufak bir bug yakaladık! İstersen hatayı bana sor, 5 saniyede röntgenini çekelim. 🩺","Ah be, kıl payı kaçtı! Derin bir nefes al, satır satır tekrar bak — çözeceksin!","Hata almak başarısızlık değil, bilgisayarın sana verdiği ücretsiz ipucudur! 🔍"],thinking:["Hmm, güzel bir soru bu... Dur gözlüklerimi düzelteyim, derinlere iniyoruz! 🤓",'Bunu sorduğuna çok sevindim! İyi yazılımcılar hep "neden?" diye sorar.'],wave:["Selamlar! Kod Hoca görev başında. Bir sorunun olursa ben sağ alt köşedeyim! 👋","Hey, merhaba! Bugün hangi algoritmayı fethediyoruz? 🚀"],cool:["Güneş gözlükleri takıldı, klavye hazır. Şimdi şov zamanı! 😎⚡","Sakin ol, bu bölümü gözümüz kapalı (ama noktalı virgülleri unutmadan) geçeriz!"]};let Gs="";const Ud=["Aferimm aslanıımm! Ekrana boş boş bakma, 1 satır kod yaz da şenlenelim! ⚡","Cips kola getirdim, abur cubur getirdim! Bugün kulüpte 10 dakika kodlayalım mı? 🥤🍟","Bu hızla giderseniz kulüp çıkışı size lahmacun ısmarlayacağım, hadi bir soru çöz! 🫓🔥","Biz bir aileyiz oıfsdhs — takıldığın yer varsa çekinme, alttan bana yaz! 🤝💻","Bugün noktalı virgül (`;`) unutmadın değil mi? Gözüm üstünde! 🔍😜","Arada çıkıp motivasyon veriyorum: 10 dakikalık pratik, 2 saatlik video izlemekten iyidir! 🚀",'Takıldığın yer varsa sağ alttan tıkla, "Bu neden böyle?" diye sor — hiç çekinme! 💡',"Arduino’da LED yakmadıysan ya da C#’ta buton koymadıysan gün bitmiş sayılmaz! ⚙️✨","İpucu: Bir bug 15 dakikada çözülmüyorsa 2 dakika su içip geri gel — çözüm ekrana kendi gelir! ☕🧠","Kodun çalışmıyorsa üzülme; bilgisayar senin yazdığını harfiyen yapıyor, sadece ne istediğini yanlış anladı! 😂","AlgoLeague sorularından bir tane çözsen var ya, kulüpte efsane olursun! 🏆🔥"];function bx(u){var f,A;const l=(A=tc[u])==null?void 0:A[Math.floor(Math.random()*(((f=tc[u])==null?void 0:f.length)||1))],s=l?[...Ud,l]:Ud,d=s.filter(B=>B!==Gs),y=d.length>0?d:s,p=y[Math.floor(Math.random()*y.length)]??Ud[0];return Gs=p,p}function $t(u,l,s){const d=[];s&&s!=="idle"&&mf[s]?d.push(...mf[s]):(d.push(...gx[u]??[]),d.push(...tc[l]??[]),d.push(...cf));const y=d.filter(A=>A!==Gs),p=y.length>0?y:d,f=p[Math.floor(Math.random()*p.length)]??cf[0];return Gs=f,f}const yf=["Naber Hoca! 👋","C# Hesap Makinesi nasıl yapılır?","E-Okul & OOP (class) mantığı nedir?","Neden = yerine == kullanıyoruz?","İndeksler neden 0'dan başlıyor?","return ile print arasındaki fark ne?","Python mı C# mı öğrenmeliyim?","Nasıl başlamalıyım, oyun önerir misin?"];function Xi(u){return u.replace(/İ/g,"i").replace(/I/g,"i").toLowerCase().replace(/ç/g,"c").replace(/ğ/g,"g").replace(/ı/g,"i").replace(/ö/g,"o").replace(/ş/g,"s").replace(/ü/g,"u").replace(/[’'`"]/g," ").replace(/\s+/g," ").trim()}const vx=[{id:"err_indentation",triggers:["indentationerror","unexpected indent","expected an indented block","girinti hatasi","girinti"],answer:'**IndentationError (Girinti Hatası):** Python, süslü parantez `{ }` kullanmadığı için hangi satırların `if`, `for` veya `def` bloğunun içinde olduğunu **satır başındaki boşluklardan** anlar. Bir satır 4 boşluk, diğeri 3 boşluk ya da Tab+Space karışık olursa Python "Bu satır nereye ait?" diye şaşırır.\n\n**Çözüm:** `:` koyduğun satırdan sonra tüm alt satırları aynı miktarda (standart **4 boşluk**) içeri al.',analogy:"Defterde alt başlık açtığında maddeleri aynı hizadan yazmak gibi: Bir madde çok içeride, diğeri dışarıda kalırsa öğretmen hangisinin alt madde olduğunu anlayamaz.",codeByLang:{python:`# YANLIŞ:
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
}`},followUps:["Özyineleme (recursion) nasıl çalışır?","Sonsuz döngü neden olur?","Stack (yığın) ve Queue (kuyruk) nedir?"]}],pf=[{id:"assign_vs_equal",keywords:["esittir","atama","karsilastirma","tek esittir","cift esittir","uc esittir"],phrases:["= yerine ==","= ile ==","neden ==","neden ===","esitlik kontrolu"],symbols:["==","===","!="],answer:'Programlamada **iki farklı iş** vardır ve bilgisayarın hangisini kastettiğini net bilmesi gerekir:\n• Tek **`=` (Atama):** "Sağdaki değeri soldaki kutuya koy!" demektir (`x = 5`).\n• Çift **`==` (Karşılaştırma):** "Bu ikisi birbirine eşit mi?" sorusudur, `True` ya da `False` cevabı verir.\n\n**JavaScript ekstra notu:** JS\'de `===` (üç eşittir) hem değere hem veri tipine bakar (`5 === "5"` -> `false`), o yüzden JS\'de hep `===` tercih edilir!',analogy:'Tek `=` bir emirdir: "Kupanın içine çay koy." Çift `==` ise bir sorudur: "Kupanın içinde çay mı var?" İkisi aynı sembol olsaydı bilgisayar emir mi soru mu ayırt edemezdi!',codeByLang:{python:`can = 3            # ATAMA: can kutusuna 3 koy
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
İstersen takıldığın bir kodu yapıştır, istersen "Bu neden böyle?" diye sor, istersen **👔 Gardırop**tan bana yazlık gözlük tak!`,analogy:"Yan masada oturan, hiç kızmayan ve en karmaşık konuyu bile 2 cümlede anlatan kulüp abisi gibiyim!",codeByLang:{python:'print("Merhaba! Bugün ne öğreniyoruz? 🚀")',csharp:'Console.WriteLine("Merhaba! Bugün ne öğreniyoruz?");',javascript:'console.log("Merhaba! Bugün ne öğreniyoruz? ⚡");',cpp:'cout << "Merhaba! Bugun ne ogreniyoruz?" << endl;'},followUps:["C# Hesap Makinesi nasıl yapılır?","E-Okul & OOP (class) mantığı nedir?","Nasıl başlamalıyım, oyun önerir misin?"]}];function Wr(u,l){return u[l]?u[l]:l==="java"&&u.csharp?u.csharp.replace(/Console\.WriteLine\s*\(/g,"System.out.println(").replace(/Console\.Write\s*\(/g,"System.out.print(").replace(/\bstring\b/g,"String").replace(/\bbool\b/g,"boolean"):l==="typescript"&&u.javascript?u.javascript:u.python||u.csharp||u.javascript}const Ns=u=>u[Math.floor(Math.random()*u.length)];function xx(u,l,s){const d=l.split(/[^a-z0-9_]+/).filter(Boolean),y=f=>f.some(A=>d.includes(A)),p=f=>f.some(A=>l.includes(A));return y(["naber","nbr","nasilsin","nslsn","napiyorsun","napiyon","napin"])||p(["ne haber","nasil gidiyor","nasil gidio","ne var ne yok","hayat nasil","ne yapiyorsun","ne yapiyon","neler yapiyorsun","iyi misin","keyifler nasil"])?{answer:Ns(["İyidir kanka! Klavyenin tuşlarını yağlıyorum, biraz da bug avlıyorum. Senden naber? Bugün hangi dilden yardıralım? 😄🚀","Harikayım! Az önce bir çömezin unuttuğu noktalı virgülü (`;`) yerine koydum, keyfim yerinde. Senin kodlar nasıl gidiyor? ☕⚡",'Süperim! Duolingo baykuşu aradı, "Hocam sizin kulüp çok hızlı öğreniyor" diye dert yandı 😂 Senden ne haber?']),codeExample:Wr({python:`durum = "Süper!"
print(f"Kod Hoca diyor ki: {durum} Hadi kodlayalım!")`,csharp:`string durum = "Süper!";
Console.WriteLine($"Kod Hoca: {durum} Hadi form yapalım!");`,javascript:`const durum = "Süper!";
console.log("Kod Hoca:", durum);`,cpp:'cout << "Kod Hoca: Super! Hadi baslayalim!" << endl;'},s),codeLang:s,followUps:["Nasıl başlamalıyım, oyun önerir misin?","C# Hesap Makinesi nasıl yapılır?","Bana yazılımcı esprisi yap!"]}:y(["selam","slm","merhaba","mrb","sa","hey","hi","hello","gunaydin"])||p(["selamun aleykum","iyi aksamlar","iyi geceler","hos bulduk"])?{answer:Ns(["Aleykümselam / Selamlar dostum! 👋 Hoş geldin kulübe. Başlangıç, orta veya ileri... Hangi seviyede olursan ol yanındayım!","Merhaba! 👋 Bugün harika şeyler kodlamaya hazır mısın? Aklına takılan her şeyi en basit haliyle sorabilirsin!","Selam şampiyon! 🚀 İster Akademi'den ders bak, ister C# Formlar'da hesap makinesi yap, ister oyunlarda rekor kır!"]),followUps:["Naber Hoca! 👋","Python mı C# mı öğrenmeliyim?","C# Hesap Makinesi nasıl yapılır?"]}:y(["iyiyim","superim","harikayim","guzel"])&&d.length<=4?{answer:"Oh ne güzel, enerjin hep böyle yüksek olsun! 🔥 Hadi bu enerjiyi bir **C# Form** ya da **Kod Bomba** maçına çevirelim!",followUps:["Nasıl başlamalıyım, oyun önerir misin?","E-Okul & OOP (class) mantığı nedir?"]}:y(["kimsin"])||p(["sen kimsin","adin ne","kimsin","nesin sen","sen nesin","kendini tanit","kimin yapay zekasisin","yapay zeka misin","ne ise yararsin","neler yapabilirsin"])?{answer:`Ben Kod Hoca! 👨‍🏫 KODARENA lise kodlama kulübünün yazılım ve donanım rehberiyim. Sana:
• Takıldığın konuyu **aşırı basit Türkçe** ile anlatırım,
• Yapıştırdığın **hatalı kodu** inceleyip hatayı gösteririm,
• C# WinForms, Python, Arduino, algoritma mantığı ve oyunlarda adım adım yol gösteririm!`,followUps:["C# Hesap Makinesi nasıl yapılır?","Neden = yerine == kullanıyoruz?","Nasıl başlamalıyım, oyun önerir misin?"]}:y(["sikildim","zor","yapamiyorum","anlamiyorum","anlamadim","yoruldum","biktim"])||p(["kafam karisti","cok zor","olmuyor","beceremiyorum"])?{answer:`Derin bir nefes al dostum, bu hissi **her** yazılımcı yaşar! ☕💪 Kodu zorla ezberlemeye çalışma; önce eğlenceli bir **Başlangıç seviyesi oyun** (Kod Bomba veya Robo-Rota) aç, 5 dakika kafa dağıt.

Takıldığın kodu direkt buraya yapıştır, satır satır birlikte çözelim!`,analogy:"Bisiklete binerken ilk gün kimse tek teker gitmez — önce 2 tur düşmek öğrenmenin kuralıdır!",followUps:["Nasıl başlamalıyım, oyun önerir misin?","Kodum çalışmıyor, hata ayıklama nasıl yapılır?"]}:y(["tesekkur","tesekkurler","sagol","sagolasin","eyvallah","adamsin","cansin","helal","supersin"])?{answer:Ns(["Rica ederim canım, ne demek! Başka bir soru çıkarsa hemen tıkla, buradayım! 😎✌️","Her zaman! Sen yeter ki merak et, birlikte her algoritmayı sökeriz! 💪✨"]),followUps:["Bana yazılımcı esprisi yap!","E-Okul & OOP (class) mantığı nedir?"]}:y(["espri","saka","fikra","guldur"])?{answer:Ns(['Yazılımcı markete gider. Eşi der ki: "1 ekmek al, eğer yumurta varsa 6 tane al." Yazılımcı eve **6 ekmekle** döner. Eşi sorar: "Niye 6 ekmek aldın?" Cevap: "Yumurta vardı!" 😂🥚',"Programcılar neden karanlık temayı (Dark Mode) sever? Çünkü **ışık bug (böcek) çeker!** 🐛💡","10 çeşit insan vardır: İkili (binary) sistemi bilenler ve bilmeyenler! 😄💻","C# geliştiricisi neden gözlük takar? Çünkü **C#** (See Sharp = Keskin Gör)! 🤓🟣"]),followUps:["Bir espri daha yap!","Naber Hoca! 👋","C# Hesap Makinesi nasıl yapılır?"]}:p(["nasil basla","nereden basla","oyun oner","hangi oyun","ne yapmaliyim","nasil kullan"])?{answer:`Süper plan hazır! Seviyene göre şöyle ilerle:
1. **🟢 Başlangıçsan:** Üstten **Başlangıç** seviyesini seç → *Akademi Bölüm 1–2* + **💣 Kod Bomba** ve **🤖 Robo-Rota** oyna!
2. **🟡 Orta Seviyedeysen:** **🟣 C# Formlar** sekmesinde *Hesap Makinesi* ve *E-Okul* kur, **🏰 Algoritma Kalesi** ile koşul refleksi kas!
3. **🔴 İleriysen:** **🎯 Kendini Dene**'de *Usta/Efsane* görevleri çöz ve **⚔️ Arenada** arkadaşlarınla kapış!`,followUps:["C# Hesap Makinesi nasıl yapılır?","E-Okul & OOP (class) mantığı nedir?","Python mı C# mı öğrenmeliyim?"]}:null}function hh(u,l){if(!(u.includes(";")||u.includes("{")||u.includes("print(")||u.includes("Console.")||u.includes("System.out")||u.includes("cout")||/\b(if|for|while|def|class)\b/.test(u))||u.length<8)return null;const d=[];(/\bif\s*\([^)]*[^=!<>]=[^=][^)]*\)/.test(u)||/\bif\s+[^:\n]*[^=!<>]=[^=][^\n]*:/.test(u))&&d.push("• `if` koşulunun içinde tek `=` gördüm! Eşitlik kontrolü için çift **`==`** kullanmalısın (`=` değer atar, `==` sorar)."),/^\s*(if|elif|else|for|while|def|class)\b[^:\n{;]*$/m.test(u)&&l==="python"&&d.push("• Python'da `if`, `for`, `while`, `def` veya `class` satırının sonuna iki nokta **`:`** koymayı unutmuş olabilirsin."),/console\.writeline|system\.out\.println/i.test(u)&&!u.includes("Console.WriteLine")&&!u.includes("System.out.println")&&d.push("• Büyük/küçük harf hatası var! C#'ta **`Console.WriteLine`** (`C` ve `W` ve `L` büyük), Java'da **`System.out.println`** (`S` büyük) yazılır.");const y=(u.match(/\(/g)||[]).length,p=(u.match(/\)/g)||[]).length;y!==p&&d.push(`• Parantez sayısı tutmuyor: \`(\` ${y} adet, \`)\` ${p} adet.`);const f=(u.match(/\{/g)||[]).length,A=(u.match(/\}/g)||[]).length;return f!==A&&d.push(`• Süslü parantez sayısı tutmuyor: \`{\` ${f} adet, \`}\` ${A} adet.`),(l==="csharp"||l==="cpp"||l==="java")&&!u.includes(";")&&!u.includes("{")&&d.push("• Satır sonunda noktalı virgül **`;`** eksik görünüyor!"),d.length===0?null:{answer:`Yapıştırdığın kodu inceledim! 🔍 İşte bulduğum noktalar:

${d.join(`
`)}`,analogy:"Küçük bir noktalama veya büyük-küçük harf farkı bile bilgisayarın kafasını karıştırabilir; bunları düzeltince kodun yağ gibi akacak!",followUps:["Neden = yerine == kullanıyoruz?","SyntaxError neden olur?","Kodum çalışmıyor, hata ayıklama nasıl yapılır?"]}}function zx(u,l){const s=u.trim();if(!s)return null;const d=hh(s,l);if(d)return d;const y=s.split(`
`).filter(B=>B.trim().length>0),p=[];/\b(for|while|foreach)\b/.test(s)&&p.push("döngü (`for`/`while`)"),/\b(if|else|elif|switch)\b/.test(s)&&p.push("koşul dallanması (`if`/`else`)"),/\b(def|function|void|static|public)\b/.test(s)&&p.push("fonksiyon/metot tanımı"),/\bclass\b/.test(s)&&p.push("sınıf (`class`) yapısı"),/(print\s*\(|Console\.Write|System\.out\.print|console\.log|cout\s*<<)/.test(s)&&p.push("ekrana çıktı yazdırma"),/(input\s*\(|Console\.ReadLine|Scanner|cin\s*>>)/.test(s)&&p.push("kullanıcıdan girdi okuma");const f=p.length>0?`Kodunda şunları tespit ettim: **${p.join(", ")}**.`:`Kodun **${y.length} satır**dan oluşuyor ve temiz görünüyor.`,A={python:"Girintileri hep 4 boşluk tut, değişken adlarını anlamlı seç (`toplam_puan` gibi) ve tekrarlayan blokları `def` fonksiyonuna al.",csharp:"Sınıf/metot isimlerini PascalCase (`OgrenciEkle`), değişkenleri camelCase (`toplamNot`) yaz ve `try/catch` veya `int.TryParse` ile hatalı girdiyi koru.",javascript:"Değişmeyecek değerlerde `const`, değişenlerde `let` kullan; karşılaştırmalarda hep `===` tercih et.",cpp:"Döngü sınırlarına ve dizi indekslerine dikkat et; büyük dizileri fonksiyona `const&` ile geçir.",java:"Sınıf ve dosya yapısını düzenli tut, `System.out.println` çıktılarını anlamlı etiketlerle yaz ve metotları küçük parçalara böl.",typescript:"Parametre ve dönüş tiplerini (`: number`, `: string`) açık yazarak olası tip hatalarını daha yazarken yakala."};return{answer:`Kodunu inceledim! 🔍 (${y.length} aktif satır · ${l.toUpperCase()})

• ${f}
• Görünür bir sözdizimi (parantez/noktalı virgül) eksikliği yok.
• **İyileştirme önerisi:** ${A[l]}`,analogy:"Kod yazmak yemek tarifi yazmak gibidir: Sadece çalışması yetmez, başkası (veya 2 hafta sonraki sen) okuyunca da bir bakışta anlamalı!",followUps:["Fonksiyonlar neden kullanılır?","Temiz kod ve yorum satırları neden önemli?","Neden = yerine == kullanıyoruz?"]}}function Sx(u,l,s){let d=0;for(const y of s.triggers){const p=Xi(y);p&&(u.includes(p)&&(d+=p.length>=8?10:6),l&&l.includes(p)&&(d+=9))}return d}function Gd(u,l,s,d){let y=0;if(d.symbols)for(const p of d.symbols)p&&u.includes(p)&&(y+=6);if(d.phrases)for(const p of d.phrases){const f=Xi(p);f&&l.includes(f)&&(y+=8)}for(const p of d.keywords){const f=Xi(p);f&&(l===f?y+=10:f.includes(" ")?l.includes(f)&&(y+=7):s.has(f)?y+=f.length>=6?6:5:f.length>=6&&l.includes(f)&&(y+=3))}return y}function Ax(u,l,s){var ue;const d=u.trim(),y=Xi(d),p=new Set(y.split(/[^a-z0-9_]+/).filter(Boolean)),f=s!=null&&s.lastError?Xi(s.lastError):"",A=s!=null&&s.topic?Xi(s.topic):"",B=xx(d,y,l);if(B)return B;const M=hh(d,l);if(M)return M;if(!!((ue=s==null?void 0:s.code)!=null&&ue.trim())&&(y.includes("incele")||y.includes("kodum")||y.includes("ne yaptigini")||y.includes("daha iyi")||y.includes("duzelt"))&&(s!=null&&s.code)){const E=zx(s.code,l);if(E)return E}const h=f.length>0&&(y.includes("hata")||y.includes("neden")||y.includes("calismiyor")||y.includes("error")||y.includes("acikla")||y.length<25);let j=null;for(const E of vx){const q=Sx(y,h?f:"",E);q>0&&(!j||q>j.score)&&(j={pat:E,score:q})}let G=null;for(const E of pf){let q=Gd(d,y,p,E);if(A&&q>0){const U=new Set(A.split(/[^a-z0-9_]+/).filter(Boolean));Gd((s==null?void 0:s.topic)??"",A,U,E)>=5&&(q+=2)}q>0&&(!G||q>G.score)&&(G={entry:E,score:q})}if(j&&j.score>=8&&(!G||j.score>=G.score))return{answer:`${s!=null&&s.lastError?`Son aldığın hata (\`${s.lastError.slice(0,90)}\`) için röntgen çektim! 🩺

`:""}${j.pat.answer}`,analogy:j.pat.analogy,codeExample:Wr(j.pat.codeByLang,l),codeLang:l,followUps:j.pat.followUps};if(G&&G.score>=4)return{answer:G.entry.answer,analogy:G.entry.analogy,codeExample:Wr(G.entry.codeByLang,l),codeLang:l,followUps:G.entry.followUps};if(s!=null&&s.lastError)return{answer:`Aldığın hata: \`${s.lastError.slice(0,120)}\`

Şu 3 şeyi hemen kontrol edelim:
1. Hata satırının ve **bir üstündeki satırın** sonunda \`;\`, \`:\` veya parantez eksik mi?
2. Değişken adında büyük/küçük harf farkı var mı?
3. Metinle sayıyı dönüştürmeden toplamaya çalışıyor olabilir misin?`,analogy:"Hata mesajı sana kızmıyor; sadece tam olarak hangi kabloda temassızlık olduğunu söylüyor!",codeExample:Wr({python:'print("Değer:", degisken, type(degisken))',csharp:'Console.WriteLine($"Değer: {degisken}");',javascript:'console.log("Değer:", degisken);',cpp:'cout << "Deger: " << degisken << endl;'},l),codeLang:l,followUps:["Kodum çalışmıyor, hata ayıklama nasıl yapılır?","SyntaxError neden olur?","TypeError hatası neden olur?"]};if(A){const E=new Set(A.split(/[^a-z0-9_]+/).filter(Boolean));let q=null;for(const U of pf){const L=Gd((s==null?void 0:s.topic)??"",A,E,U);L>=5&&(!q||L>q.score)&&(q={entry:U,score:L})}if(q)return{answer:`Şu anki **${s==null?void 0:s.topic}** konusuyla ilgili kısa özet:

${q.entry.answer}`,analogy:q.entry.analogy,codeExample:Wr(q.entry.codeByLang,l),codeLang:l,followUps:q.entry.followUps}}return{answer:`Güzel soru dostum! 🤔${s!=null&&s.topic?` (**${s.topic}** konusundayız)`:""} Tam olarak neyi merak ettiğini birkaç kelimeyle açarsan ya da **hata aldığın kodu buraya yapıştırırsan** sana hemen sade bir dille anlatayım!

Aşağıdaki hızlı sorulardan birine de tıklayabilirsin:`,analogy:"İyi yazılımcı soru sormaktan asla çekinmez — en basit soru bile yeni bir kapı açar!",followUps:["C# Hesap Makinesi nasıl yapılır?","E-Okul & OOP (class) mantığı nedir?","Neden = yerine == kullanıyoruz?"]}}function _x(u){const l=u.toLowerCase().replace(/ı/g,"i").replace(/ğ/g,"g").replace(/ü/g,"u").replace(/ş/g,"s").replace(/ö/g,"o").replace(/ç/g,"c").trim();if(!l)return null;if(/(kralsin|adamsin|cansin|harikasin|supersin|efsanesin|en iyi hoca|seviliyorsun|mukemmelsin|aferin hoca|tesekkur|eyvallah|adamsiniz|kral hoca|aslan hoca)/.test(l)){const s=["Aferimm aslanıımm! Gözlerim doldu vallahi, kulübe gelirken size **bol acılı lahmacun** ısmarlayacağım! 🫓🔥","Biz bir aileyiz! Oıfsdhs 😄 Böyle güzel motivasyon görünce cips kola getirdim, hadi bir soru daha devirelim! 🥤","Estağfurullah aslanım, asıl efsane sensin! Benden sana **+25 Bonus XP** ve kulübün en havalı rozeti! 👑"];return{answer:s[Math.floor(Math.random()*s.length)],analogy:"Kod Hoca İltifat Bonusu aktif — hem moral hem puan tavan yaptı!",badgeId:"hoca_fan",xp:25,followUps:["Lahmacun ne zaman geliyor?","Bana zor bir soru sor!","Sıradaki ders ne?"]}}return/(lahmacun|cips|kola|aburcubur|iskender|kebap)/.test(l)?{answer:"Ooo kulüp menüsünü açmışsın! 🫓🥤 Kodlar yeşil yansın, testler geçsin — sonrası **lahmacun + cips + kola** şöleni! Biz bir aileyiz!",analogy:"Kod Hoca gizli mutfak şifresi çözüldü!",badgeId:"hoca_fan",xp:20,followUps:["Kralsın hocam!","C# Form dersi nasıl gidiyor?"]}:l.startsWith("sudo")||l.includes("sudo rm")?{answer:"🕵️‍♂️ **Root yetkisi tespit edildi!** `sudo` yetkisiyle bile Baş Admin `admin` hesabını silemezsin ama benim kalbimde taht kurdun — **Easter Egg Avcısı** rozeti senin! 🥚🐧",analogy:"Gerçek hacker terminal şakalarını sever!",badgeId:"secret_finder",xp:20,followUps:["42 nedir?","Krallık rozeti var mı?"]}:l==="42"||/(hayatin anlami|evrenin sirri|konami)/.test(l)?{answer:"🌌 **42!** Hayatın, evrenin ve tüm `NullReferenceException` hatalarının tek cevabını buldun! Gizli **Easter Egg Avcısı** rozetin açıldı! 🥚✨",analogy:"Otostopçunun Galaksi Rehberi’nden Kod Hoca kulübüne selamlar!",badgeId:"secret_finder",xp:20,followUps:["sudo make me a sandwich","Hocam kralsın!"]}:null}function kf(){return{pasteEvents:0,pastedChars:0,typedChars:0,largestPasteChars:0,startedAt:Date.now()}}const Cx=[{re:/#?\s*Example usage:?|\/\/\s*Example usage:?/i,weight:28,label:'Tipik AI İngilizce örnek bloğu ("Example usage")'},{re:/#?\s*Output:|\/\/\s*Expected output:/i,weight:18,label:'Tipik AI çıktı açıklaması ("Output:")'},{re:/if\s+__name__\s*==\s*['"]__main__['"]\s*:/,weight:16,label:"Standart olmayan yarışma/LLM __main__ kalıbı"},{re:/"""[\s\S]{40,}?(?:Args:|Returns:|Parameters:)[\s\S]*?"""/,weight:28,label:"Otomatik AI docstring kalıbı (Args/Returns)"},{re:/\/\*\*[\s\S]*?@param[\s\S]*?@returns[\s\S]*?\*\//,weight:25,label:"Otomatik JSDoc/Javadoc AI şablonu"},{re:/(?:Sure!|Here is|Here's the|Certainly,|To solve this)/i,weight:35,label:"Sohbet botu giriş metni kalıntısı"},{re:/\/\/\s*(?:Initialize|Calculate|Read input|Print the result|Loop through|Check if)\b/i,weight:22,label:"İngilizce AI adım yorumları"}];function wx(u,l,s){const d=String(u||"").trim(),y=Math.max(1,d.length),p=Math.max(0,Number((s==null?void 0:s.pastedChars)||0)),f=Math.max(0,Number((s==null?void 0:s.typedChars)||0)),A=Math.max(0,Number((s==null?void 0:s.pasteEvents)||0)),B=Math.max(0,Number((s==null?void 0:s.largestPasteChars)||0)),M=Math.min(100,Math.round(p/y*100));let N=0;const h=[];y>=50&&B>=45&&M>=70&&f<Math.max(12,y*.2)?(N+=55,h.push(`Kodun %${M}'i neredeyse hiç yazılmadan yapıştırıldı`)):y>=40&&M>=50?(N+=32,h.push(`Yüksek yapıştırma oranı (%${M})`)):A>=2&&B>=35&&(N+=18,h.push(`${A} adet kod yapıştırma hareketi`));for(const ue of Cx)ue.re.test(d)&&(N+=ue.weight,h.push(ue.label));const j=d.split(`
`).filter(ue=>/^\s*(#|\/\/)/.test(ue));j.length>=3&&j.filter(E=>/\b(the|this|function|calculate|return|input|output|variable|loop|array|check)\b/i.test(E)).length>=2&&!h.some(E=>E.includes("İngilizce"))&&(N+=22,h.push("Yoğun İngilizce açıklama satırları"));const G=Math.min(100,Math.max(0,Math.round(N))),fe=G>=55?"suspected_ai":G>=28?"review":"clean";return{aiScore:G,pastedRatio:M,flag:fe,signals:h}}const jx=({open:u,username:l,quest:s,onClose:d,onAwarded:y})=>{const[p,f]=v.useState((s==null?void 0:s.title)||"Kulüp Ödevi / Çözüm"),[A,B]=v.useState(s?"Haftalık Görev":"Pratik"),[M,N]=v.useState((s==null?void 0:s.language)||"python"),[h,j]=v.useState(""),[G,fe]=v.useState(""),[ue,E]=v.useState(!1),[q,U]=v.useState(null),[L,he]=v.useState(null),Z=v.useRef(kf());if(v.useEffect(()=>{if(!u)return;const I=se=>{se.key==="Escape"&&d()};return window.addEventListener("keydown",I),()=>window.removeEventListener("keydown",I)},[u,d]),!u)return null;const pe=async I=>{if(I.preventDefault(),ue||h.trim().length<5)return;he(null),E(!0);const se=wx(h,M,Z.current),F=await rx({questId:s==null?void 0:s.id,title:(s==null?void 0:s.title)||p,category:A,language:M,code:h,notes:G,integrity:se});E(!1),F.ok&&F.submission?(V.levelUp(),U({submission:F.submission,awardedPoints:F.awardedPoints||0}),F.awardedPoints&&F.awardedPoints>0&&y&&y(F.awardedPoints)):(V.wrong(),he(F.error||"Teslim değerlendirilemedi."))};return o.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-pop",children:o.jsxs("div",{className:"w-full max-w-2xl rounded-2xl border border-slate-800 bg-yuzey p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto",children:[o.jsxs("div",{className:"flex items-start justify-between gap-3",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400",children:[o.jsx(Uf,{className:"w-4 h-4"})," Kod Hoca AI Ödev & Görev Notlandırma"]}),o.jsx("h2",{className:"text-lg font-bold text-white mt-0.5",children:s?s.title:"Çözümünü Teslim Et & Puan Kazan"}),s&&o.jsxs("p",{className:"text-xs text-slate-300 mt-1",children:[s.description," · Ödül: ",o.jsxs("strong",{className:"text-amber-300",children:["+",s.rewardPoints," Puan"]})]})]}),o.jsx("button",{type:"button",onClick:d,className:"p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 cursor-pointer",children:o.jsx(On,{className:"w-5 h-5"})})]}),q?o.jsxs("div",{className:"space-y-4",children:[o.jsxs("div",{className:`rounded-xl border p-4 space-y-2 ${q.submission.passed?"border-emerald-500/40 bg-emerald-500/10":"border-amber-500/40 bg-amber-500/10"}`,children:[o.jsxs("div",{className:"flex items-center justify-between gap-2",children:[o.jsxs("span",{className:"inline-flex items-center gap-1.5 text-sm font-bold text-white",children:[o.jsx(Ds,{className:"w-4 h-4 text-emerald-400"}),q.submission.passed?"Onaylandı & Puan Eklendi!":"Geliştirme Gerekli"]}),o.jsxs("span",{className:"text-base font-bold text-amber-300",children:[q.submission.score,"/100 (",q.awardedPoints>0?`+${q.awardedPoints} Puan`:"0 Puan",")"]})]}),o.jsx("p",{className:"text-xs sm:text-sm text-slate-200 leading-relaxed",children:q.submission.feedback}),o.jsxs("div",{className:"text-[11px] text-slate-400 flex flex-wrap items-center justify-between gap-2",children:[o.jsxs("span",{children:["Değerlendiren: ",q.submission.gradedBy]}),q.submission.integrity&&q.submission.integrity.flag!=="clean"&&o.jsx("span",{className:`px-2 py-0.5 rounded font-semibold ${q.submission.integrity.flag==="suspected_ai"?"bg-rose-500/20 text-rose-300 border border-rose-500/40":"bg-amber-500/20 text-amber-300 border border-amber-500/40"}`,children:q.submission.integrity.flag==="suspected_ai"?`AI / Kopya Şüphesi (%${q.submission.integrity.aiScore})`:`Özgünlük İncelemesi (%${q.submission.integrity.aiScore})`})]})]}),o.jsxs("div",{className:"flex justify-end gap-2",children:[o.jsx("button",{type:"button",onClick:()=>{Z.current=kf(),U(null)},className:"px-4 py-2 rounded-xl border border-slate-700 text-xs font-semibold text-slate-200 cursor-pointer",children:"Yeni Teslim Gönder"}),o.jsx("button",{type:"button",onClick:d,className:"px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold cursor-pointer",children:"Tamam"})]})]}):o.jsxs("form",{onSubmit:I=>void pe(I),className:"space-y-3.5",children:[!s&&o.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[o.jsxs("div",{className:"space-y-1",children:[o.jsx("label",{className:"text-[11px] text-slate-400",children:"Ödev / Proje Başlığı"}),o.jsx("input",{type:"text",required:!0,value:p,onChange:I=>f(I.target.value),className:"w-full rounded-xl border border-slate-800 bg-kuyu px-3 py-2 text-sm text-white"})]}),o.jsxs("div",{className:"space-y-1",children:[o.jsx("label",{className:"text-[11px] text-slate-400",children:"Kategori"}),o.jsxs("select",{value:A,onChange:I=>B(I.target.value),className:"w-full rounded-xl border border-slate-800 bg-kuyu px-3 py-2 text-sm text-white",children:[o.jsx("option",{value:"C# Form",children:"C# Form / OOP"}),o.jsx("option",{value:"Arduino",children:"Arduino Devre & Kod"}),o.jsx("option",{value:"Pratik",children:"Algoritma / Pratik"}),o.jsx("option",{value:"Haftalık Görev",children:"Haftalık Görev"})]})]})]}),o.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[o.jsxs("div",{className:"space-y-1",children:[o.jsx("label",{className:"text-[11px] text-slate-400",children:"Dil"}),o.jsx("input",{type:"text",value:M,onChange:I=>N(I.target.value),className:"w-full rounded-xl border border-slate-800 bg-kuyu px-3 py-2 text-xs text-white"})]}),o.jsxs("div",{className:"space-y-1",children:[o.jsx("label",{className:"text-[11px] text-slate-400",children:"Kısa Açıklama (Opsiyonel)"}),o.jsx("input",{type:"text",value:G,onChange:I=>fe(I.target.value),placeholder:"Nasıl çalıştığını kısaca yaz",className:"w-full rounded-xl border border-slate-800 bg-kuyu px-3 py-2 text-xs text-white"})]})]}),o.jsxs("div",{className:"space-y-1",children:[o.jsx("label",{className:"text-[11px] text-slate-400",children:"Kodun"}),o.jsx("textarea",{rows:7,required:!0,value:h,onChange:I=>j(I.target.value),onKeyDown:I=>{!I.ctrlKey&&!I.metaKey&&!I.altKey&&(I.key.length===1||I.key==="Enter"||I.key==="Tab")&&(Z.current.typedChars+=1)},onPaste:I=>{var F;const se=((F=I.clipboardData)==null?void 0:F.getData("text"))??"";if(se.length>0){const Oe=Z.current;Oe.pasteEvents+=1,Oe.pastedChars+=se.length,se.length>Oe.largestPasteChars&&(Oe.largestPasteChars=se.length)}},placeholder:"Kodunu buraya yapıştır — AI analiz edip puanını hemen hesabına ekleyecek!",className:"code-font w-full rounded-xl border border-slate-800 bg-kuyu px-3.5 py-2.5 text-xs text-slate-100 focus:border-emerald-500 focus:outline-none"})]}),L&&o.jsx("div",{className:"text-xs text-rose-300",children:L}),o.jsxs("div",{className:"flex items-center justify-between gap-2 pt-1",children:[o.jsxs("span",{className:"text-[11px] text-slate-400 inline-flex items-center gap-1",children:[o.jsx(pc,{className:"w-3.5 h-3.5 text-amber-300"}),l?`@${l} hesabına puan yazılır`:"Puan kazanmak için giriş yapabilirsin"]}),o.jsxs("button",{type:"submit",disabled:ue||h.trim().length<5,className:"inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 text-xs font-bold cursor-pointer",children:[o.jsx(mc,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:ue?"AI İnceliyor...":"Gönder & Notlandır"})]})]})]})]})})},Tx=()=>{var M;const[u,l]=v.useState(null),[s,d]=v.useState(()=>{try{return localStorage.getItem("kodarena_pwa_dismissed_v1")==="1"}catch{return!1}}),[y,p]=v.useState(()=>typeof Notification<"u"?Notification.permission:"unsupported");if(v.useEffect(()=>{const N=h=>{h.preventDefault(),l(h)};return window.addEventListener("beforeinstallprompt",N),()=>window.removeEventListener("beforeinstallprompt",N)},[]),s)return null;const f=typeof window<"u"&&((M=window.matchMedia)==null?void 0:M.call(window,"(display-mode: standalone)").matches),A=async()=>{if(V.click(),!u)return;await u.prompt(),(await u.userChoice).outcome==="accepted"&&d(!0),l(null)},B=async()=>{if(V.click(),typeof Notification>"u")return;const N=await Notification.requestPermission();p(N),N==="granted"&&new Notification("KODARENA Seri Hatırlatıcı Aktif!",{body:"Günlük kodlama serini kaybetmemek için bildirimler açıldı.",icon:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v9/mascot/casual.png"})};return o.jsxs("div",{className:"rounded-2xl border border-zinc-800 bg-yuzey px-5 py-4 flex flex-wrap items-center justify-between gap-3",children:[o.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-[1_1_17rem]",children:[o.jsx(yc,{className:"w-5 h-5 text-indigo-400 shrink-0","aria-hidden":"true"}),o.jsxs("div",{className:"min-w-0 text-sm",children:[o.jsx("div",{className:"font-bold text-white",children:f?"Günlük Seri Hatırlatıcıları":"KODARENA’yı telefonuna kur"}),o.jsx("div",{className:"text-slate-400",children:u?"Tek dokunuşla ana ekranına uygulama gibi yükleyebilirsin.":"iOS Safari: Paylaş → Ana Ekrana Ekle · Android: APK indir veya tarayıcıdan kur."})]})]}),o.jsxs("div",{className:"flex flex-wrap items-center gap-2 shrink-0",children:[u&&o.jsxs("button",{type:"button",onClick:()=>void A(),className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer",children:[o.jsx(U1,{className:"w-3.5 h-3.5"})," Ana Ekrana Ekle"]}),y==="default"&&o.jsxs("button",{type:"button",onClick:()=>void B(),className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-semibold cursor-pointer",children:[o.jsx(S1,{className:"w-3.5 h-3.5"})," Seri Bildirimi Aç"]}),o.jsx("button",{type:"button",onClick:()=>{try{localStorage.setItem("kodarena_pwa_dismissed_v1","1")}catch{}d(!0)},className:"p-1.5 text-slate-400 hover:text-white cursor-pointer","aria-label":"Kapat",children:o.jsx(On,{className:"w-4 h-4"})})]})]})},Nx=({username:u,onRewardXp:l})=>{const[s,d]=v.useState(null),[y,p]=v.useState(!1),[f,A]=v.useState(60),[B,M]=v.useState(!1),[N,h]=v.useState(null),[j,G]=v.useState(null);if(v.useEffect(()=>{lx().then(E=>{E&&(d(E),E.solvedByUser&&E.mySolve&&G({correct:!0,rank:E.mySolve.rank,awardedPoints:E.mySolve.awardedPoints,explanation:E.puzzle.explanation,correctIndex:E.puzzle.correctIndex}))})},[u]),v.useEffect(()=>{if(!y||j||s!=null&&s.solvedByUser)return;const E=window.setInterval(()=>{A(q=>q>0?q-1:0)},1e3);return()=>window.clearInterval(E)},[y,j,s==null?void 0:s.solvedByUser]),!s)return null;const fe=$n[s.puzzle.language||"python"]||$n.python,ue=async E=>{if(B||j!=null&&j.correct||s.solvedByUser)return;h(E),M(!0);const q=Math.max(1,60-f),U=await sx({answerIndex:E,elapsedSec:q});if(M(!1),!!U.ok)if(U.correct){V.levelUp();const L=Number(U.awardedPoints)||0;L>0&&l(L),G({correct:!0,rank:U.rank,awardedPoints:L,explanation:U.explanation,correctIndex:U.correctIndex}),d(he=>he&&{...he,solvedByUser:!0,totalSolvers:U.totalSolvers??he.totalSolvers+1,firstSolvers:U.firstSolvers||he.firstSolvers}),gc({mood:"celebrate",message:`Günün Sorusu çözüldü! ${U.rank?`#${U.rank}. sıradan `:""}+${L} Puan kaptın! ⚡`})}else V.wrong(),G({correct:!1,explanation:U.explanation,correctIndex:U.correctIndex})};return o.jsxs("section",{className:"rounded-2xl border border-slate-800 bg-yuzey p-5 sm:p-7 space-y-5",children:[o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[o.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[o.jsxs("span",{className:"inline-flex items-center gap-2 font-display text-xl font-bold text-white",children:[o.jsx(q1,{className:"w-4 h-4 text-amber-400"}),o.jsx("span",{children:"Günün 1 Dakikalık Bulmacası"})]}),o.jsxs("span",{className:"text-[11px] text-slate-400",children:["· ",fe.icon," ",fe.name," · ",s.dateKey," · ",s.totalSolvers," çözüm"]})]}),!y&&!s.solvedByUser?o.jsxs("button",{type:"button",onClick:()=>{V.click(),p(!0)},className:"inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors cursor-pointer",children:[o.jsx(fv,{className:"w-3.5 h-3.5 fill-current"}),o.jsx("span",{children:"60 Sn Meydan Okumasını Başlat"})]}):o.jsxs("div",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-kuyu border border-slate-800 text-xs font-mono",children:[o.jsx(Jd,{className:`w-3.5 h-3.5 ${f<=10?"text-rose-400":"text-slate-300"}`}),o.jsx("span",{className:f<=10?"text-rose-300 font-semibold":"text-slate-200",children:s.solvedByUser?"Tamamlandı":`${f} sn`})]})]}),!y&&!s.solvedByUser?o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-800 bg-kuyu px-4 py-3",children:[o.jsxs("div",{className:"space-y-0.5",children:[o.jsx("div",{className:"text-sm font-semibold text-white",children:s.puzzle.title}),o.jsx("p",{className:"text-xs text-slate-400",children:"Bugün tüm kulübe gelen ortak mini çıktı sorusunu 60 saniyede çöz, ilk çözenler bonusunu kap."})]}),s.firstSolvers.length>0&&o.jsx("div",{className:"flex flex-wrap items-center gap-1.5 shrink-0",children:s.firstSolvers.slice(0,3).map(E=>o.jsxs("span",{className:"inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-yuzey border border-slate-800 text-[11px] text-slate-200",children:[o.jsxs("span",{className:"text-slate-400",children:["#",E.rank]}),o.jsx("span",{children:E.avatar}),o.jsx("span",{className:"font-medium",children:E.username})]},E.username))})]}):o.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-4 items-start animate-pop",children:[o.jsxs("div",{className:"lg:col-span-6 space-y-2",children:[o.jsx("div",{className:"text-xs font-semibold text-white",children:s.puzzle.title}),o.jsx("pre",{className:"rounded-xl border border-slate-800 bg-kuyu p-3.5 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed",children:s.puzzle.code}),o.jsx("div",{className:"text-xs sm:text-sm font-medium text-slate-100",children:s.puzzle.question})]}),o.jsxs("div",{className:"lg:col-span-6 space-y-2.5",children:[o.jsx("div",{className:"grid grid-cols-2 gap-2",children:s.puzzle.options.map((E,q)=>{const U=(j==null?void 0:j.correctIndex)===q,L=j&&!j.correct&&N===q;return o.jsxs("button",{type:"button",disabled:!!(j!=null&&j.correct||s.solvedByUser||B),onClick:()=>void ue(q),className:`px-3 py-2.5 rounded-lg border text-left font-mono text-xs font-medium transition-colors cursor-pointer disabled:cursor-default ${U?"bg-emerald-500/10 border-emerald-500/50 text-emerald-100":L?"bg-rose-500/10 border-rose-500/50 text-rose-100":"bg-kuyu border-slate-800 hover:border-slate-600 text-slate-100"}`,children:[o.jsxs("span",{className:"text-slate-500 mr-1.5",children:[String.fromCharCode(65+q),")"]}),E]},E)})}),j&&o.jsxs("div",{className:`rounded-lg border p-3 text-xs space-y-1 ${j.correct?"border-emerald-500/40 bg-emerald-500/10 text-emerald-100":"border-rose-500/40 bg-rose-500/10 text-rose-100"}`,children:[o.jsx("div",{className:"font-semibold flex items-center gap-1.5",children:j.correct?o.jsxs(o.Fragment,{children:[o.jsx(Ds,{className:"w-4 h-4 text-emerald-400"}),o.jsxs("span",{children:["Doğru! ",j.rank?`Bugünün #${j.rank}. çözeni oldun`:"Tebrikler"," ",j.awardedPoints?`(+${j.awardedPoints} Puan)`:""]})]}):o.jsxs(o.Fragment,{children:[o.jsx(Gf,{className:"w-4 h-4 text-rose-400"}),o.jsx("span",{children:"Neredeyse! Cevap ve açıklaması:"})]})}),j.explanation&&o.jsx("p",{className:"opacity-90 leading-relaxed",children:j.explanation})]}),s.firstSolvers.length>0&&o.jsxs("div",{className:"flex flex-wrap items-center gap-1.5 pt-1 text-[11px] text-slate-300",children:[o.jsx(ah,{className:"w-3.5 h-3.5 text-amber-400"}),o.jsx("span",{className:"text-slate-400",children:"Bugün İlk Çözenler:"}),s.firstSolvers.map(E=>o.jsxs("span",{className:"inline-flex items-center gap-1 px-2 py-0.5 rounded bg-kuyu border border-slate-800",children:[o.jsxs("span",{className:"text-amber-300 font-semibold",children:["#",E.rank]}),o.jsx("span",{children:E.avatar}),o.jsx("span",{children:E.username})]},E.username))]})]})]})]})},Bx=[{route:"practice",title:"Kendini Dene",desc:"40 algoritma görevi, adım adım değer takibiyle",icon:$f},{route:"games",title:"Mini Oyunlar",desc:"Kod Bomba, Robo-Mars, Devreler, Böcek Avı",icon:If},{route:"multiplayer",title:"Çok Oyunculu Arena",desc:"Arkadaşınla bire bir ya da oda kurup yarış",icon:kc}],Ex=[{route:"winforms",title:"C# Formlar",desc:"Formu sürükleyip tasarla, Form1.cs kodunu gör",icon:Rf},{route:"arduino",title:"Arduino Lab",desc:"Uno, Nano, Mega ve 21 sensör modülü",icon:Vf},{route:"sandbox",title:"Çalışma Odası",desc:"6 dilde serbest editör ve hata analizi",icon:Zf},{route:"github",title:"GitHub Anlatıcı",desc:"Bir depoyu dosya dosya açıklat",icon:Ff}],ff=kx.reduce((u,l)=>u+l.lessons.length,0),Lx=({profile:u,onNavigate:l,onUpdateProfile:s,onOpenAiSettings:d,onOpenInvite:y,onOpenLogin:p,authUsername:f,authRole:A="member"})=>{const B=ih(u.xp),M=Math.min(100,Math.round((u.xp-B.minXp)/Math.max(1,B.nextXp-B.minXp)*100)),[N,h]=v.useState(!1),[j,G]=v.useState(!1),[fe,ue]=v.useState(()=>jt()),[E,q]=v.useState({announcements:[],quests:[],motd:""}),[U,L]=v.useState(!1),[he,Z]=v.useState(null),pe=u.skillLevel??"baslangic",I=yh(u).totalScore,se=A==="superadmin"||A==="admin";v.useEffect(()=>{const J=()=>ue(jt()),le=()=>void ph().then(je=>q(je));return le(),window.addEventListener("kodarena:ai-settings-changed",J),window.addEventListener("kodarena:club-config-changed",le),()=>{window.removeEventListener("kodarena:ai-settings-changed",J),window.removeEventListener("kodarena:club-config-changed",le)}},[]),v.useEffect(()=>{if(!U)return;const J=le=>{le.key==="Escape"&&(le.preventDefault(),L(!1))};return window.addEventListener("keydown",J),()=>window.removeEventListener("keydown",J)},[U]);const F=J=>{V.click(),l(J)},Oe=J=>{V.click(),s(le=>({...le,skillLevel:J}))},Ye=J=>{V.click(),s(le=>({...le,preferredLanguage:J}))},Be=E.announcements[0];return o.jsxs("div",{className:"pb-16",children:[o.jsx("section",{className:"koyu-alan bg-gece",children:o.jsxs("div",{className:"max-w-[1240px] mx-auto px-4 sm:px-6 pt-10 pb-12 sm:pt-16 sm:pb-20 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_400px] gap-10 lg:gap-16 items-center",children:[o.jsxs("div",{className:"min-w-0",children:[o.jsx("h1",{className:"text-[34px] sm:text-5xl lg:text-[56px] leading-[1.06] font-extrabold text-white",children:E.motd||"Kod yazmayı deneyerek öğren."}),o.jsx("p",{className:"mt-5 text-base sm:text-lg leading-relaxed text-slate-200 max-w-[52ch]",children:"Dersler, oyunlar ve gerçek derleyici aynı yerde. Kurulum yok, tarayıcıda açılır."}),o.jsxs("div",{className:"mt-8 flex flex-wrap items-center gap-3",children:[o.jsx("button",{type:"button",onClick:()=>F("academy"),className:"ka-dugme ka-dugme--mercan",children:u.completedLessons.length>0?"Derslere devam et":"Akademiye git"}),!f&&p?o.jsx("button",{type:"button",onClick:p,className:"ka-dugme ka-dugme--cizgi",children:"Giriş yap"}):o.jsx("button",{type:"button",onClick:()=>F("leaderboard"),className:"ka-dugme ka-dugme--cizgi",children:"Sıralama"}),se&&o.jsx("button",{type:"button",onClick:()=>F("admin"),className:"ka-dugme ka-dugme--cizgi",children:"Yönetim"})]})]}),o.jsxs("div",{className:"min-w-0 rounded-2xl bg-[#0a3a45] p-6 sm:p-7",children:[o.jsxs("div",{className:"flex items-start justify-between gap-4",children:[o.jsxs("div",{className:"min-w-0",children:[o.jsx("div",{className:"font-semibold text-white truncate",children:f?`@${f}`:u.name}),o.jsx("div",{className:"text-sm text-slate-300",children:A==="superadmin"?"Baş Admin":B.title})]}),(E.xpMultiplier||1)>1&&o.jsxs("span",{className:"shrink-0 rounded-lg bg-mercan px-2.5 py-1 text-sm font-semibold text-[#2b0f0b]",children:[E.xpMultiplier," kat XP"]})]}),o.jsxs("div",{className:"mt-5 flex items-baseline gap-2",children:[o.jsx("span",{className:"font-display text-5xl font-extrabold text-white tabular-nums",children:I}),o.jsx("span",{className:"text-slate-300",children:"puan"})]}),o.jsx("div",{className:"mt-4 h-2.5 rounded-full bg-gece overflow-hidden",role:"progressbar","aria-label":"Rütbe ilerlemesi","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":M,children:o.jsx("div",{className:"h-full rounded-full bg-mercan transition-[width] duration-300",style:{width:`${M}%`}})}),o.jsxs("div",{className:"mt-2 text-sm text-slate-300 tabular-nums",children:["Sonraki rütbe: ",u.xp," / ",B.nextXp," XP"]}),o.jsx("dl",{className:"mt-6 grid grid-cols-3 gap-3 border-t border-[#1d5563] pt-5",children:[{ad:"Ders",deger:`${u.completedLessons.length}/${ff}`},{ad:"Görev",deger:`${u.solvedChallenges.length}/40`},{ad:"Seri",deger:`${u.streak} gün`}].map(J=>o.jsxs("div",{className:"min-w-0",children:[o.jsx("dt",{className:"text-sm text-slate-300",children:J.ad}),o.jsx("dd",{className:"font-display text-xl font-bold text-white tabular-nums",children:J.deger})]},J.ad))})]})]})}),o.jsxs("div",{className:"max-w-[1240px] mx-auto px-4 sm:px-6 pt-8 sm:pt-12 space-y-12 sm:space-y-16",children:[o.jsxs("div",{className:"space-y-3 empty:hidden",children:[o.jsx(Tx,{}),!j&&Be&&o.jsxs("div",{className:"rounded-2xl bg-yuzey border border-zinc-800 px-5 py-4 flex items-center justify-between gap-3",children:[o.jsxs("div",{className:"flex items-start gap-2.5 min-w-0",children:[o.jsx(Rs,{className:"w-5 h-5 text-indigo-400 shrink-0","aria-hidden":"true"}),o.jsxs("div",{className:"min-w-0 text-sm text-zinc-200",children:[o.jsxs("strong",{className:"font-semibold text-white",children:[Be.title,":"]})," ",o.jsx("span",{className:"text-zinc-300",children:Be.message})]})]}),o.jsx("button",{type:"button",onClick:()=>G(!0),className:"min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 flex items-center justify-center p-1 text-zinc-400 hover:text-white cursor-pointer shrink-0 -m-1.5 sm:m-0","aria-label":"Duyuruyu kapat",children:o.jsx(On,{className:"w-4 h-4","aria-hidden":"true"})})]}),!fe&&!N&&o.jsxs("div",{className:"rounded-2xl bg-yuzey border border-zinc-800 px-5 py-4 flex flex-wrap items-center justify-between gap-3",children:[o.jsxs("div",{className:"flex items-center gap-2.5 text-sm text-zinc-300 min-w-0 flex-[1_1_17rem]",children:[o.jsx(Lv,{className:"w-5 h-5 text-amber-500 shrink-0","aria-hidden":"true"}),o.jsxs("span",{className:"min-w-0",children:[o.jsx("strong",{className:"text-white",children:"Kişisel AI anahtarın bağlı değil."})," Kod Hoca, GitHub analizi ve ödev değerlendirme için kendi anahtarını ekleyebilirsin."]})]}),o.jsxs("div",{className:"flex flex-wrap items-center gap-2 shrink-0 w-full sm:w-auto",children:[d&&o.jsxs("button",{type:"button",onClick:()=>{V.click(),d()},className:"flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium cursor-pointer transition-colors",children:[o.jsx(wt,{className:"w-3.5 h-3.5","aria-hidden":"true"}),o.jsx("span",{children:"API Key Bağla"})]}),o.jsx("button",{type:"button",onClick:()=>h(!0),className:"min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-xs text-zinc-200 cursor-pointer transition-colors",children:"Sonra"})]})]})]}),o.jsxs("section",{"aria-labelledby":"ogren-baslik",children:[o.jsx("h2",{id:"ogren-baslik",className:"text-[26px] sm:text-4xl font-extrabold text-white",children:"Öğren ve oyna"}),o.jsxs("div",{className:"mt-6 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-5",children:[o.jsxs("button",{type:"button",onClick:()=>F("academy"),className:"koyu-alan group text-left rounded-2xl bg-[#0e6a7a] hover:bg-[#0c6170] p-6 sm:p-8 flex flex-col justify-between gap-10 transition-colors cursor-pointer min-w-0",children:[o.jsx(Hf,{className:"w-9 h-9 text-white",strokeWidth:1.75,"aria-hidden":"true"}),o.jsxs("span",{className:"block",children:[o.jsx("span",{className:"block font-display text-3xl sm:text-4xl font-extrabold text-white",children:"Akademi"}),o.jsxs("span",{className:"mt-3 block text-base text-[#dff1f4] max-w-[40ch]",children:["6 dilde ",ff," ders. Her dilin sonunda 5 soruluk sertifika sınavı var."]})]})]}),o.jsx("div",{className:"grid grid-cols-1 gap-5",children:Bx.map(J=>o.jsxs("button",{type:"button",onClick:()=>F(J.route),className:"group text-left rounded-2xl border border-zinc-800 bg-yuzey hover:border-[var(--halka)] p-5 sm:p-6 flex items-center gap-4 sm:gap-5 transition-colors cursor-pointer min-w-0",children:[o.jsx(J.icon,{className:"w-7 h-7 shrink-0 text-indigo-400",strokeWidth:1.75,"aria-hidden":"true"}),o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsx("span",{className:"block font-display text-xl font-bold text-white",children:J.title}),o.jsx("span",{className:"mt-0.5 block text-sm sm:text-base text-zinc-400",children:J.desc})]}),o.jsx(Jr,{className:"w-5 h-5 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-1","aria-hidden":"true"})]},J.route))})]})]}),o.jsxs("section",{"aria-labelledby":"studyo-baslik",children:[o.jsx("h2",{id:"studyo-baslik",className:"text-[26px] sm:text-4xl font-extrabold text-white",children:"Stüdyolar"}),o.jsx("div",{className:"mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-10 border-t border-zinc-800",children:Ex.map(J=>o.jsxs("button",{type:"button",onClick:()=>F(J.route),className:"group text-left border-b border-zinc-800 py-5 flex items-center gap-4 cursor-pointer min-w-0",children:[o.jsx(J.icon,{className:"w-6 h-6 shrink-0 text-indigo-400",strokeWidth:1.75,"aria-hidden":"true"}),o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsx("span",{className:"block text-base sm:text-lg font-semibold text-white group-hover:underline underline-offset-4",children:J.title}),o.jsx("span",{className:"block text-sm text-zinc-400",children:J.desc})]}),o.jsx(Jr,{className:"w-5 h-5 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-1","aria-hidden":"true"})]},J.route))})]}),o.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-5 items-start",children:[o.jsxs("section",{className:"rounded-2xl border border-zinc-800 bg-yuzey p-5 sm:p-7 space-y-5",children:[o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[o.jsxs("div",{children:[o.jsx("h2",{className:"text-xl font-bold text-white",children:"Haftalık Ödev & Görevler"}),o.jsx("p",{className:"text-sm text-zinc-400 mt-1",children:"Proje fikri al veya tamamladığın kodu değerlendirmeye gönder."})]}),o.jsxs("div",{className:"flex flex-wrap items-center gap-2 w-full sm:w-auto",children:[o.jsxs("button",{type:"button",onClick:()=>F("advisor"),className:"flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-lg border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-xs font-medium text-zinc-200 cursor-pointer transition-colors",children:[o.jsx(Yf,{className:"w-3.5 h-3.5","aria-hidden":"true"}),o.jsx("span",{children:"Ödev Önerici"})]}),o.jsxs("button",{type:"button",onClick:()=>{V.click(),Z(null),L(!0)},className:"flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium cursor-pointer transition-colors",children:[o.jsx(mc,{className:"w-3.5 h-3.5","aria-hidden":"true"}),o.jsx("span",{children:"Ödev Teslim Et"})]})]})]}),E.quests.length>0?o.jsx("div",{className:"space-y-2.5",children:E.quests.slice(0,4).map(J=>o.jsxs("div",{className:"rounded-lg border border-zinc-800 bg-kuyu p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[o.jsxs("div",{className:"min-w-0",children:[o.jsxs("div",{className:"text-xs text-zinc-400",children:[J.language," · ",o.jsxs("span",{className:"text-amber-400 font-medium",children:["+",J.rewardPoints," Puan"]})]}),o.jsx("div",{className:"text-sm font-medium text-white truncate",children:J.title}),o.jsx("div",{className:"text-xs text-zinc-400 line-clamp-2 mt-0.5",children:J.description})]}),o.jsx("button",{type:"button",onClick:()=>{V.click(),Z(J),L(!0)},className:"w-full sm:w-auto min-h-[44px] sm:min-h-[34px] px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-blue-600 border border-zinc-700 text-xs font-medium text-zinc-200 hover:text-white transition-colors shrink-0 cursor-pointer",children:"Gönder"})]},J.id))}):o.jsxs("div",{className:"rounded-lg border border-zinc-800 bg-kuyu p-4 text-xs text-zinc-400 leading-relaxed space-y-1.5",children:[o.jsx("div",{className:"font-medium text-zinc-200",children:"Nasıl İşler?"}),o.jsx("p",{children:"1. Ödev Önerici’den seviyene uygun bir görev seç veya kendi projeni yaz."}),o.jsx("p",{children:"2. Stüdyo veya Çalışma Odası’nda test ettikten sonra “Ödev Teslim Et” butonunu kullan."})]})]}),o.jsx("div",{className:"min-w-0",children:o.jsx(Nx,{username:f??null,onRewardXp:J=>s(le=>({...le,xp:le.xp+J,dailyXp:le.dailyXp+J}))})})]}),o.jsx("section",{className:"rounded-2xl border border-zinc-800 bg-yuzey p-5 sm:p-7 space-y-5",children:o.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4",children:[o.jsxs("div",{className:"space-y-2 min-w-0 flex-1",children:[o.jsx("div",{className:"text-sm font-semibold text-white",children:"Programlama dilin"}),o.jsx("div",{className:"flex flex-wrap gap-2",children:kh.map(J=>{const le=$n[J],je=u.preferredLanguage===J;return o.jsx("button",{type:"button",onClick:()=>Ye(J),className:`inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[34px] px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${je?"bg-blue-600 border-blue-600 text-white":"bg-kuyu border-zinc-800 text-zinc-300 hover:border-zinc-700"}`,children:o.jsx("span",{children:le.name})},J)})})]}),o.jsxs("div",{className:"space-y-2 shrink-0",children:[o.jsx("div",{className:"text-sm font-semibold text-white",children:"Seviyen"}),o.jsx("div",{className:"flex flex-wrap gap-2",children:["baslangic","orta","ileri"].map(J=>{const le=Us[J],je=pe===J;return o.jsx("button",{type:"button",onClick:()=>Oe(J),className:`min-h-[44px] sm:min-h-[34px] px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${je?"bg-blue-600 border-blue-600 text-white":"bg-kuyu border-zinc-800 text-zinc-300 hover:border-zinc-700"}`,children:le.label},J)})})]})]})}),o.jsxs("section",{className:"border-t border-zinc-800 pt-6 flex flex-wrap items-center justify-between gap-4",children:[o.jsxs("div",{className:"text-sm sm:text-base text-zinc-400",children:["Kod Arena,"," ",o.jsx("a",{href:"https://czal-software.onrender.com",target:"_blank",rel:"noreferrer",className:"font-semibold text-indigo-400 underline underline-offset-4",children:"CZAL Software"})," ","kulübünün öğrenme sitesi."]}),o.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[o.jsxs("button",{type:"button",onClick:()=>F("community"),className:"inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 py-2 rounded-lg text-xs font-medium text-zinc-200 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 transition-colors cursor-pointer",children:[o.jsx(Rs,{className:"w-3.5 h-3.5","aria-hidden":"true"}),o.jsx("span",{children:"Duyuru Panosu"})]}),y&&o.jsxs("button",{type:"button",onClick:()=>{V.click(),y()},className:"inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 py-2 rounded-lg text-xs font-medium text-zinc-200 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 transition-colors cursor-pointer",children:[o.jsx(Hs,{className:"w-3.5 h-3.5","aria-hidden":"true"}),o.jsx("span",{children:"Davet Et"})]}),o.jsxs("a",{href:"/downloads/KODARENA.apk",download:"KODARENA.apk",className:"inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 py-2 rounded-lg text-xs font-medium text-zinc-200 bg-kuyu hover:bg-zinc-800 border border-zinc-700 transition-colors",children:[o.jsx(yc,{className:"w-3.5 h-3.5","aria-hidden":"true"}),o.jsx("span",{children:"Android APK"})]})]})]})]}),o.jsx(jx,{open:U,username:f??null,quest:he,onClose:()=>L(!1),onAwarded:J=>{s(le=>({...le,xp:le.xp+J})),gc({mood:"celebrate",message:`Ödevin onaylandı ve +${J} Puan hesabına yazıldı!`})}})]})},Ox={sm:"h-20 w-20",md:"h-28 w-28",lg:"h-40 w-40",xl:"h-48 w-48 sm:h-52 sm:w-52"},Kx=[{tx:"-42px",ty:"-54px",rot:"-140deg",glyph:"★",color:"text-amber-300"},{tx:"44px",ty:"-50px",rot:"160deg",glyph:"✦",color:"text-emerald-300"},{tx:"-56px",ty:"-18px",rot:"-90deg",glyph:"●",color:"text-white"},{tx:"56px",ty:"-22px",rot:"110deg",glyph:"●",color:"text-amber-200"},{tx:"-26px",ty:"-68px",rot:"180deg",glyph:"▲",color:"text-emerald-400"},{tx:"24px",ty:"-68px",rot:"-160deg",glyph:"★",color:"text-white"},{tx:"-38px",ty:"-38px",rot:"95deg",glyph:"✦",color:"text-zinc-200"},{tx:"38px",ty:"-36px",rot:"-115deg",glyph:"▲",color:"text-amber-400"}],bc=({characterSrc:u,state:l="idle",message:s,size:d="md",onClick:y,title:p="Dokununca tepki verir!",alt:f="KodArena Maskot",className:A="",showBubble:B=!0,bubblePosition:M="top",bubbleInFlow:N=!1})=>{const[h,j]=v.useState(!1),[G,fe]=v.useState(0),[ue,E]=v.useState(s??""),q=v.useRef(l);v.useEffect(()=>{l==="success"&&q.current!=="success"&&fe(pe=>pe+1),q.current=l},[l]),v.useEffect(()=>{if(!h)return;const pe=window.setTimeout(()=>j(!1),560);return()=>window.clearTimeout(pe)},[h]),v.useEffect(()=>{if(!s||!B){E("");return}if(typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||l!=="talking"){E(s);return}E("");let I=0;const se=s.length>90?2:1,F=window.setInterval(()=>{I=Math.min(s.length,I+se),E(s.slice(0,I)),I>=s.length&&window.clearInterval(F)},22);return()=>window.clearInterval(F)},[s,B,l]);const U=()=>{j(!1),window.requestAnimationFrame(()=>j(!0)),y==null||y()},L=h?"animate-mascot-jello":l==="thinking"?"animate-mascot-think":l==="success"?"animate-mascot-success":l==="error"?"animate-mascot-error":l==="talking"?"animate-mascot-talking":"animate-mascot-idle",he=l==="success"?"animate-mascot-shadow-jump":l==="idle"?"animate-mascot-shadow-idle":"opacity-45",Z=N?"relative mb-3":M==="left"?"absolute right-full mr-3 top-1/2 -translate-y-1/2":M==="right"?"absolute left-full ml-3 top-1/2 -translate-y-1/2":"absolute bottom-full mb-2.5 left-1/2 -translate-x-1/2";return o.jsxs("div",{className:`relative inline-flex flex-col items-center justify-end select-none ${N?"w-full max-w-xs md:items-start":""} ${A}`,children:[B&&s&&o.jsxs("div",{role:"status","aria-live":"polite",className:`${Z} z-20 ${N?"w-full max-w-[17rem] text-left":"w-56 sm:w-64"} rounded-2xl bg-zinc-950 border border-zinc-700 px-3.5 py-2.5 text-xs text-zinc-100 leading-relaxed shadow-xl animate-speech-pop pointer-events-none`,children:[o.jsx("span",{children:ue}),l==="talking"&&ue.length<s.length&&o.jsx("span",{className:"inline-block w-1.5 h-3.5 bg-white/80 ml-0.5 align-middle animate-pulse"}),M==="top"&&o.jsx("span",{"aria-hidden":"true",className:`absolute -bottom-1.5 ${N?"left-1/2 md:left-14 -translate-x-1/2":"left-1/2 -translate-x-1/2"} w-3 h-3 rotate-45 bg-zinc-950 border-r border-b border-zinc-700`})]}),o.jsxs("div",{role:y?"button":void 0,tabIndex:y?0:void 0,onClick:U,onKeyDown:y?pe=>{(pe.key==="Enter"||pe.key===" ")&&(pe.preventDefault(),U())}:void 0,title:p,className:`group relative inline-flex items-end justify-center ${Ox[d]} cursor-pointer transition-transform duration-200 hover:scale-[1.04] focus:outline-none`,children:[o.jsx("span",{"aria-hidden":"true",className:`pointer-events-none absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-[58%] h-3 rounded-full bg-black/75 blur-[3px] ${he}`}),o.jsx("img",{src:u,alt:f,draggable:!1,className:`relative z-10 w-full h-full object-contain mascot-origin ${L} drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]`}),l==="thinking"&&o.jsxs("div",{"aria-hidden":"true",className:"pointer-events-none absolute -top-1 -right-1 z-20 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-zinc-950 border border-zinc-700 shadow-lg",children:[o.jsx("span",{className:"w-2.5 h-2.5 rounded-full border-2 border-zinc-400 border-t-white animate-spin"}),o.jsxs("span",{className:"inline-flex items-center gap-0.5",children:[o.jsx("span",{className:"w-1 h-1 rounded-full bg-white animate-mascot-dot"}),o.jsx("span",{className:"w-1 h-1 rounded-full bg-white animate-mascot-dot",style:{animationDelay:"150ms"}}),o.jsx("span",{className:"w-1 h-1 rounded-full bg-white animate-mascot-dot",style:{animationDelay:"300ms"}})]})]}),l==="error"&&o.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute -top-2 -right-1 z-20 px-2 py-0.5 rounded-full bg-rose-950 border border-rose-500/70 text-[11px] font-bold text-rose-200 shadow-md animate-speech-pop",children:"?!"}),l==="success"&&o.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 flex items-center justify-center z-20",children:Kx.map((pe,I)=>o.jsx("span",{className:`absolute text-xs sm:text-sm font-bold animate-mascot-confetti ${pe.color}`,style:{"--tx":pe.tx,"--ty":pe.ty,"--rot":pe.rot},children:pe.glyph},I))},`burst-${G}`)]})]})};function Mx(u,l,s){return s||u==="thinking"?"thinking":u==="celebrate"||u==="happy"?"success":u==="oops"?"error":l||u==="wave"?"talking":"idle"}const hf=({outfit:u,mood:l="idle",talking:s=!1,thinking:d=!1,size:y="md",onClick:p,title:f,className:A="",message:B})=>{const M=Mx(l,s,d);return o.jsx(bc,{characterSrc:`/keremberk8/kodarena/onizleme-ana-site-tarzi/v9/mascot/${u}.png`,state:M,message:B,showBubble:!!B,size:y,onClick:p,title:f,className:A})};async function Dx(){try{const u=await fetch("/api/ai/status");if(!u.ok)return{configured:!1,model:"",remainingDaily:0};const l=await u.json();return{configured:!!(l!=null&&l.configured),hasPlaceholder:!!(l!=null&&l.hasPlaceholder),model:typeof(l==null?void 0:l.model)=="string"?l.model:"",remainingDaily:typeof(l==null?void 0:l.remainingDaily)=="number"?l.remainingDaily:0}}catch{return{configured:!1,model:"",remainingDaily:0}}}async function gh(u,l){try{const s=l??Qi(),d={"Content-Type":"application/json"},y=s.apiKey.trim();y&&(d["X-User-Api-Key"]=y,d["X-User-Ai-Provider"]=s.provider,s.model.trim()&&(d["X-User-Ai-Model"]=s.model.trim()));const f=await(await fetch("/api/ai/chat",{method:"POST",headers:d,body:JSON.stringify(u)})).json().catch(()=>null);return f||{ok:!1,fallback:!0,error:"Sunucu yanıtı okunamadı."}}catch{return{ok:!1,fallback:!0,error:"Sunucuya bağlanılamadı."}}}async function Rx(u){return gh({messages:[{role:"user",content:'Sadece "Hazırım" yaz.'}],context:{mode:"chat",skillLevel:"baslangic"}},u)}function Hx(u){var p;const l=u.match(/```([a-zA-Z0-9#+-]*)\s*\n([\s\S]*?)```/);if(!l)return{prose:u.trim()};const s=((p=l[1])==null?void 0:p.trim().toLowerCase())||void 0,d=l[2].trim();return{prose:u.replace(l[0],"").replace(/\n{3,}/g,`

`).trim(),codeExample:d,codeLangHint:s}}function Xz(u){try{const l=u.match(/```(?:json)?\s*\n([\s\S]*?)```/i),s=l?l[1]:u,d=s.indexOf("{"),y=s.lastIndexOf("}");if(d===-1||y<=d)return null;const p=JSON.parse(s.slice(d,y+1)),f=typeof p.title=="string"?p.title.trim():"",A=typeof p.description=="string"?p.description.trim():"",B=typeof p.sampleInput=="string"?p.sampleInput:String(p.sampleInput??""),M=typeof p.expectedOutput=="string"?p.expectedOutput.trim():String(p.expectedOutput??"").trim(),N=typeof p.hint=="string"?p.hint.trim():"Girdiyi okuyup adım adım değişkenlerde işle.",h=typeof p.starterCode=="string"?p.starterCode:"";return!f||!A||!M?null:{title:f,description:A,sampleInput:B,expectedOutput:M,hint:N,starterCode:h}}catch{return null}}const bh="kodarena_mascot_minimized_v1";function Ux(){if(typeof window>"u")return!1;try{const u=window.localStorage.getItem(bh);if(u==="true")return!0;if(u==="false")return!1}catch{}return window.innerWidth<768}const Yd=["python","csharp","javascript","cpp","java","typescript"],Vd=new Set(["game-bomb","game-tower","multiplayer"]),gf=["Seni gidi seni! 😄 O eski 7-tık XP açığını kapattık aslanım, hadi bakalım kod yazarak puan kap!","Hâlâ 7 kere tıklayıp bedava XP mi arıyorsun kanka? Kasa kilitli, algoritmaya devam!","Yakalandın! 🕵️‍♂️ 7 tık hilesi tarih oldu, şimdi gerçek kod yazma vakti!","Tıkla tıkla bitmez ama XP gelmez! 😅 Akademi veya Pratik’te bir soru çöz, asıl puan orada!"];function ic(u){return u.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((s,d)=>s.startsWith("**")&&s.endsWith("**")&&s.length>4?o.jsx("strong",{className:"font-semibold text-white",children:s.slice(2,-2)},d):s.startsWith("`")&&s.endsWith("`")&&s.length>2?o.jsx("code",{className:"px-1.5 py-0.5 mx-0.5 rounded-md bg-slate-950/90 border border-indigo-400/25 text-cyan-300 font-mono text-[0.82em]",children:s.slice(1,-1)},d):o.jsx(xf.Fragment,{children:s},d))}function Gx(u){const l=u.split(`
`);return o.jsx("div",{className:"space-y-1.5 text-[13px] leading-relaxed text-slate-200",children:l.map((s,d)=>{if(!s.trim())return o.jsx("div",{className:"h-1"},d);const y=s.trim().startsWith("•")||/^\d+\./.test(s.trim());return o.jsx("p",{className:y?"pl-1.5":"",children:ic(s)},d)})})}const Yx=({code:u,lang:l})=>{const[s,d]=v.useState(!1),y=$n[l],p=()=>{var A;(A=navigator.clipboard)==null||A.writeText(u).catch(()=>{}),V.click(),d(!0),window.setTimeout(()=>d(!1),1600)},f=(A,B)=>{const M=A.trim();if(M.startsWith("#")||M.startsWith("//"))return o.jsx("div",{className:"text-emerald-400/80 italic",children:A||" "},B);const h=l==="python"?"  #":" //",j=A.indexOf(h),G=j>=0?A.slice(0,j):A,fe=j>=0?A.slice(j):"";return o.jsxs("div",{children:[o.jsx("span",{className:"text-sky-200",children:G}),fe&&o.jsx("span",{className:"text-emerald-400/75 italic",children:fe})]},B)};return o.jsxs("div",{className:"rounded-xl bg-slate-950/95 border border-slate-700/80 overflow-hidden shadow-inner",children:[o.jsxs("div",{className:"flex items-center justify-between px-3 py-1.5 bg-slate-900/90 border-b border-slate-800/90",children:[o.jsxs("span",{className:"text-[11px] font-medium text-slate-300 flex items-center gap-1.5",children:[o.jsx("span",{children:y.icon}),o.jsxs("span",{children:[y.name," Örneği"]})]}),o.jsxs("button",{type:"button",onClick:p,className:"inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer",title:"Kodu kopyala",children:[s?o.jsx($r,{className:"w-3.5 h-3.5 text-emerald-400"}):o.jsx($d,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:s?"Kopyalandı":"Kopyala"})]})]}),o.jsx("pre",{className:"p-3 overflow-x-auto font-mono text-[11.5px] leading-relaxed",children:o.jsx("code",{children:u.split(`
`).map(f)})})]})},Vx=({route:u,profile:l,onUpdateProfile:s,onOpenAiSettings:d})=>{const[y,p]=v.useState("wave"),[f,A]=v.useState(0),[B,M]=v.useState(null),[N,h]=v.useState(()=>$t(u,l.preferredLanguage,"wave")),[j,G]=v.useState(!0),[fe,ue]=v.useState(!1),[E,q]=v.useState(()=>Ux()),[U,L]=v.useState(!1),[he,Z]=v.useState("chat"),[pe,I]=v.useState(()=>jt()),[se,F]=v.useState(Hd[l.mascotOutfit]??Hd.auto),[Oe,Ye]=v.useState([]),[Be,J]=v.useState(""),[le,je]=v.useState(!1),[P,te]=v.useState(!1),[X,ze]=v.useState(!1),de=v.useRef([]);de.current=Oe;const oe=v.useRef(null),Ae=v.useRef(null),He=v.useRef(null),b=v.useRef({count:0,lastTs:0}),D=v.useRef(0),$=v.useRef(null),C=v.useRef(null),Y=v.useRef(l);Y.current=l;const ie=v.useRef(s);ie.current=s;const _e=v.useRef(u);_e.current=u;const ee=v.useRef(U);ee.current=U;const ce=v.useRef(E);ce.current=E;const H=v.useCallback((xe,Q=2200)=>{oe.current&&window.clearTimeout(oe.current),p(xe),A(me=>me+1),xe!=="idle"&&(oe.current=window.setTimeout(()=>{p("idle")},Q))},[]),R=v.useCallback((xe,Q=6800)=>{Ae.current&&window.clearTimeout(Ae.current),h(xe),G(!0),Ae.current=window.setTimeout(()=>{G(!1)},Q)},[]);v.useEffect(()=>{if(j){if(fe){Ae.current&&window.clearTimeout(Ae.current);return}return Ae.current&&window.clearTimeout(Ae.current),Ae.current=window.setTimeout(()=>{G(!1)},5500),()=>{Ae.current&&window.clearTimeout(Ae.current)}}},[fe,j]),v.useEffect(()=>{let xe=!0;Dx().then(me=>{xe&&te(me.configured)});const Q=()=>{I(jt())};return window.addEventListener("kodarena:ai-settings-changed",Q),()=>{xe=!1,window.removeEventListener("kodarena:ai-settings-changed",Q),oe.current&&window.clearTimeout(oe.current),Ae.current&&window.clearTimeout(Ae.current),He.current&&window.clearTimeout(He.current)}},[]),v.useEffect(()=>{if(!(typeof window>"u"))try{window.localStorage.setItem(bh,E?"true":"false")}catch{}},[E]),v.useEffect(()=>{const xe=window.setInterval(()=>{if(ee.current||ce.current||Vd.has(_e.current))return;const Q=["wave","happy","cool","celebrate"],me=Q[Math.floor(Math.random()*Q.length)];if(Y.current.mascotOutfit==="auto"){const Ta=["yaz","cool","teacher","artist","ilkbahar"],Na=Ta[Math.floor(Math.random()*Ta.length)];He.current&&window.clearTimeout(He.current),M(Na),He.current=window.setTimeout(()=>M(null),6500)}const Ze=bx(Y.current.preferredLanguage);H(me,2600),R(Ze,6500)},45e3);return()=>window.clearInterval(xe)},[R,H]);const be=v.useRef(!0);v.useEffect(()=>{if(be.current){be.current=!1;const me=$t(u,Y.current.preferredLanguage);ce.current?h(me):(H("wave",2800),R(me,6500));return}M(null);const xe=$t(u,Y.current.preferredLanguage),Q=Vd.has(u)?4200:6200;!ee.current&&!ce.current?(H(Vd.has(u)?"cool":"wave",1800),R(xe,Q)):h(xe)},[u,H,R]),v.useEffect(()=>{var xe;U&&he==="chat"&&((xe=$.current)==null||xe.scrollIntoView({behavior:"smooth",block:"nearest"}))},[Oe.length,X,U,he]),v.useEffect(()=>{if(!U)return;const xe=Q=>{Q.key==="Escape"&&(Q.preventDefault(),Q.stopPropagation(),Q.stopImmediatePropagation(),L(!1))};return window.addEventListener("keydown",xe,!0),()=>window.removeEventListener("keydown",xe,!0)},[U]);const ae=v.useCallback(async(xe,Q)=>{const me=xe.trim();if(!me||X)return;const Ze=Y.current,Ta=Ze.preferredLanguage,Na=!Ze.badges.includes("curious_mind"),ni=Date.now(),qs=`u-${ni}-${Math.random()}`;Ye(Ba=>[...Ba,{id:qs,role:"user",text:me,timestamp:ni}]),J(""),Na?(ie.current(Ba=>Bd(Ba,20,"curious_mind")),V.levelUp()):V.click();const Kn=_x(me);if(Kn&&(!(Q!=null&&Q.aiMode)||Q.aiMode==="chat")){const Ba=Ze.badges.includes(Kn.badgeId);ie.current(sa=>Bd(sa,Kn.xp,Ba?void 0:Kn.badgeId)),V.levelUp(),H("celebrate",3e3);const la=Date.now();Ye(sa=>[...sa,{id:`m-${la}-${Math.random()}`,role:"mentor",reply:{answer:Kn.answer,analogy:Kn.analogy,followUps:Kn.followUps},unlockedBadge:!Ba,timestamp:la}]);return}let pa=null,ti=!1,$i=!1,Zi,Mn;ze(!0),H("thinking",5e3);try{const Ba=de.current.slice(-6).map(sa=>{var Zn,wa;return{role:sa.role==="user"?"user":"assistant",content:sa.role==="user"?sa.text||"":[((Zn=sa.reply)==null?void 0:Zn.answer)||"",(wa=sa.reply)!=null&&wa.codeExample?`\`\`\`
${sa.reply.codeExample}
\`\`\``:""].filter(Boolean).join(`
`)}}).filter(sa=>!!sa.content);Ba.some(sa=>sa.role==="user"&&sa.content===me)||Ba.push({role:"user",content:me});const la=await gh({messages:Ba,context:{route:_e.current,language:Ta,skillLevel:Ze.skillLevel??"baslangic",topic:Q==null?void 0:Q.topic,code:Q==null?void 0:Q.code,error:Q==null?void 0:Q.lastError,mode:(Q==null?void 0:Q.aiMode)??"chat"}});if(la.ok&&la.reply){ti=!0,Zi=la.model,te(!0);const sa=Hx(la.reply);pa={answer:sa.prose||la.reply,codeExample:sa.codeExample,codeLang:Ta,followUps:["Bunu daha basit bir örnekle açıkla","Neden böyle çalışıyor, mantığı nedir?"]}}else la.requiresPersonalKey?($i=!0,te(!1),Mn=la.error||la.detail||"Kendi kişisel API anahtarını eklediğinde yapay zeka canlı yanıt verir."):la.error&&!la.fallback?pa={answer:`⏳ ${la.error}`,followUps:["Değişken nedir?","For döngüsü nasıl çalışır?"]}:(la.detail||la.error)&&(Mn=la.detail||la.error)}catch{Mn="AI sunucusuna ulaşılamadı (yerel mod devrede)."}finally{ze(!1)}pa||(pa=Ax(me,Ta,{topic:Q==null?void 0:Q.topic,lastError:Q==null?void 0:Q.lastError,code:Q==null?void 0:Q.code}));const al=Date.now();Ye(Ba=>[...Ba,{id:`m-${al}-${Math.random()}`,role:"mentor",reply:pa,unlockedBadge:Na,requiresPersonalKey:ti?!1:$i,aiFallbackNote:ti?void 0:Mn,aiModelUsed:Zi,timestamp:al}]),H(Na||ti?"wave":"idle",2400)},[X,H]);v.useEffect(()=>hx(Q=>{Q.outfit&&Y.current.mascotOutfit==="auto"&&(He.current&&window.clearTimeout(He.current),M(Q.outfit),He.current=window.setTimeout(()=>{M(null)},7e3)),Q.mood&&H(Q.mood,Q.mood==="celebrate"?2400:1800),Q.message?ce.current&&!Q.openChat&&!Q.question?(je(!0),h(Q.message)):R(Q.message,7500):Q.mood&&!Q.openChat&&!Q.question&&!ce.current&&R($t(_e.current,Y.current.preferredLanguage,Q.mood),5500),(Q.openChat||Q.question)&&(q(!1),je(!1),Z("chat"),L(!0),G(!1),Q.question?ae(Q.question,{topic:Q.contextTopic,code:Q.contextCode,lastError:Q.lastError,aiMode:Q.aiMode}):window.setTimeout(()=>{var me;return(me=C.current)==null?void 0:me.focus()},120))}),[ae,R,H]);const ge=l.mascotOutfit==="auto"&&B?B:l.mascotOutfit,Te=fx(u,ge),ta=fh(u,ge),Ja=Rd.find(xe=>xe.id===ta)??Rd[0],ia=$n[l.preferredLanguage],$a=xe=>{V.click(),q(!1),je(!1),G(!1),Z(xe),L(!0),xe==="chat"&&window.setTimeout(()=>{var Q;return(Q=C.current)==null?void 0:Q.focus()},120)},cn=()=>{V.click(),L(!1),G(!1),d?d():window.dispatchEvent(new CustomEvent("kodarena:open-ai-settings"))},mn=()=>{V.click(),L(!1)},Za=xe=>{xe==null||xe.stopPropagation(),V.click(),H("happy",1400),R($t(u,l.preferredLanguage),7200)},ei=()=>{const xe=Date.now(),Q=b.current,me=xe-Q.lastTs<1800?Q.count+1:1;if(b.current={count:me,lastTs:xe},me>=7){if(b.current={count:0,lastTs:xe},!Y.current.badges.includes("secret_finder"))ie.current(Na=>Na.badges.includes("secret_finder")?Na:Bd(Na,20,"secret_finder")),V.levelUp(),H("celebrate",3200),R("🥚 GİZLİ SÜRPRİZ! 7 kere dürttün, lahmacun & cips partisini açtın! +20 XP + Easter Egg Avcısı rozeti! 🫓🥤",8500);else{const Na=gf[D.current%gf.length];D.current+=1,V.powerup(),H("cool",2600),R(Na,7e3)}return}V.click(),H(j?"happy":"wave",1500),R($t(u,l.preferredLanguage),7200)},ai=xe=>{M(null),s(Q=>({...Q,mascotOutfit:xe})),V.powerup(),H("celebrate",2e3),F(Hd[xe])},el=()=>{V.click();const xe=Yd.indexOf(l.preferredLanguage),Q=Yd[(xe+1)%Yd.length];s(me=>({...me,preferredLanguage:Q}))},vn=xe=>{xe.preventDefault(),ae(Be)};if(U){const xe=ec.curious_mind,Q=pe||P;return o.jsxs("div",{className:"fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] sm:w-[430px] h-[min(84vh,640px)] flex flex-col rounded-xl bg-yuzey border border-slate-800 shadow-xl overflow-hidden animate-pop",children:[o.jsxs("div",{className:"relative px-4 py-3 bg-kuyu border-b border-slate-800",children:[o.jsxs("div",{className:"flex items-center justify-between gap-2",children:[o.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[o.jsxs("div",{className:"relative shrink-0 w-11 h-11 rounded-lg bg-yuzey border border-slate-800 flex items-center justify-center overflow-hidden",children:[o.jsx(bc,{characterSrc:Te,state:X?"thinking":y==="celebrate"||y==="happy"?"success":y==="oops"?"error":"idle",size:"sm",showBubble:!1,className:"scale-[0.58]"}),o.jsx("span",{className:`absolute bottom-0.5 right-0.5 w-2 h-2 rounded-full ${Q?"bg-emerald-400":"bg-amber-400"}`})]}),o.jsxs("div",{className:"min-w-0",children:[o.jsxs("div",{className:"flex items-center gap-1.5",children:[o.jsx("h3",{className:"font-semibold text-white text-sm tracking-tight truncate",children:"Kod Hoca"}),o.jsx("span",{className:`text-[10px] px-1.5 py-0.5 rounded border font-medium ${Q?"bg-slate-800 text-emerald-300 border-slate-700":"bg-slate-800 text-slate-300 border-slate-700"}`,children:pe?"Kişisel AI":Q?"AI Aktif":"Yerel Mod"})]}),o.jsx("p",{className:"text-[11px] text-slate-400 truncate",children:l.mascotOutfit==="auto"?`Otomatik · ${Ja.label}`:Ja.label})]})]}),o.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[o.jsx("button",{type:"button",onClick:cn,title:"API Anahtarı & Model Seç",className:"p-1.5 rounded-lg bg-yuzey hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer","aria-label":"AI Ayarları",children:o.jsx(wt,{className:"w-3.5 h-3.5"})}),o.jsxs("button",{type:"button",onClick:el,title:"Örnek kod dilini değiştir",className:"inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-slate-800 bg-yuzey hover:bg-slate-800 text-slate-200 text-xs font-medium transition-colors cursor-pointer",children:[o.jsx("span",{children:ia.icon}),o.jsx("span",{children:ia.short})]}),o.jsx("button",{type:"button",onClick:mn,className:"p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer","aria-label":"Mentor penceresini kapat",children:o.jsx(On,{className:"w-4 h-4"})})]})]}),o.jsxs("div",{className:"mt-3 grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-yuzey border border-slate-800",children:[o.jsxs("button",{type:"button",onClick:()=>{V.click(),Z("chat")},className:`flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${he==="chat"?"bg-indigo-600 text-white":"text-slate-400 hover:text-slate-200 hover:bg-slate-800/70"}`,children:[o.jsx(cv,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Sohbet"})]}),o.jsxs("button",{type:"button",onClick:()=>{V.click(),Z("wardrobe")},className:`flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${he==="wardrobe"?"bg-indigo-600 text-white":"text-slate-400 hover:text-slate-200 hover:bg-slate-800/70"}`,children:[o.jsx(Jf,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Kostüm"})]})]})]}),he==="chat"&&o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"flex-1 overflow-y-auto px-3.5 py-3.5 space-y-3.5",children:[o.jsxs("div",{className:"flex items-start gap-2.5",children:[o.jsx("img",{src:Te,alt:"Kod Hoca",className:"w-8 h-8 object-contain shrink-0 mt-0.5 rounded-lg bg-slate-800/80 p-0.5 border border-slate-700/70"}),o.jsxs("div",{className:"flex-1 rounded-2xl rounded-tl-sm bg-slate-800/75 border border-slate-700/80 p-3 space-y-2",children:[o.jsxs("p",{className:"text-[13px] text-slate-200 leading-relaxed",children:["Selam ",o.jsx("strong",{className:"text-white",children:l.name}),"! 👋 Aklına takılan herhangi bir ",o.jsx("strong",{className:"text-indigo-300",children:'"Bu neden böyle?"'})," ","sorusunu sorabilir ya da aldığın bir ",o.jsx("strong",{className:"text-rose-300",children:"hata mesajını"})," ","yapıştırabilirsin. Kod örneklerini şu an"," ",o.jsxs("span",{className:"font-semibold text-cyan-300",children:[ia.icon," ",ia.name]})," ","olarak hazırlıyorum!"]}),!l.badges.includes("curious_mind")&&o.jsxs("div",{className:"inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/30",children:[o.jsx(pc,{className:"w-3 h-3"}),o.jsxs("span",{children:['İlk sorunda "',xe.title,'" rozeti +20 XP kazan!']})]})]})]}),Oe.length===0&&o.jsxs("div",{className:"space-y-2 pt-1",children:[o.jsx("p",{className:"text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-1",children:'🔥 En Çok Sorulan "Bu Neden Böyle?" Soruları'}),o.jsx("div",{className:"flex flex-wrap gap-1.5",children:yf.map(me=>o.jsx("button",{type:"button",onClick:()=>ae(me),className:"text-left text-xs px-2.5 py-1.5 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/25 text-indigo-200 hover:text-white border border-indigo-400/25 hover:border-indigo-400/50 transition-all cursor-pointer active:scale-[0.98]",children:me},me))})]}),Oe.map(me=>{if(me.role==="user")return o.jsx("div",{className:"flex justify-end animate-pop",children:o.jsx("div",{className:"max-w-[85%] rounded-xl rounded-br-sm px-3.5 py-2.5 bg-indigo-600 text-white text-[13px] leading-snug",children:me.text})},me.id);const Ze=me.reply;return Ze?o.jsxs("div",{className:"flex items-start gap-2.5 animate-pop",children:[o.jsx("img",{src:Te,alt:"Kod Hoca",className:"w-8 h-8 object-contain shrink-0 mt-0.5 rounded-lg bg-slate-800/80 p-0.5 border border-slate-700/70"}),o.jsxs("div",{className:"flex-1 min-w-0 space-y-2.5",children:[me.unlockedBadge&&o.jsxs("div",{className:"rounded-xl px-3 py-2 bg-amber-500/15 border border-amber-400/40 flex items-center gap-2 text-xs text-amber-200 font-semibold",children:[o.jsx("span",{className:"text-base",children:xe.icon}),o.jsxs("span",{children:["Yeni Rozet: ",o.jsx("strong",{className:"text-white",children:xe.title})," (+20 XP)"]})]}),o.jsxs("div",{className:"rounded-2xl rounded-tl-sm bg-slate-800/80 border border-slate-700/80 p-3.5 space-y-3",children:[Gx(Ze.answer),Ze.analogy&&o.jsxs("div",{className:"rounded-xl bg-amber-500/10 border border-amber-400/25 p-2.5 flex items-start gap-2",children:[o.jsx(J1,{className:"w-4 h-4 text-amber-400 shrink-0 mt-0.5"}),o.jsxs("div",{className:"text-xs leading-relaxed text-amber-100/95",children:[o.jsx("span",{className:"font-bold text-amber-300 block mb-0.5",children:"Günlük Hayat Benzetmesi"}),ic(Ze.analogy)]})]}),Ze.codeExample&&o.jsx(Yx,{code:Ze.codeExample,lang:Ze.codeLang??l.preferredLanguage}),me.aiModelUsed&&o.jsxs("div",{className:"text-[10.5px] text-emerald-300/80 flex items-center gap-1 pt-0.5",children:[o.jsx("span",{children:"✨ Yapay Zeka"}),o.jsxs("span",{className:"text-slate-500",children:["· ",me.aiModelUsed]})]}),me.requiresPersonalKey&&o.jsxs("div",{className:"rounded-lg bg-kuyu border border-slate-700 p-2.5 space-y-2",children:[o.jsxs("div",{className:"text-[11px] text-slate-200 leading-relaxed",children:["🔑 ",me.aiFallbackNote||"Gerçek yapay zeka yanıtları için kendi API anahtarını ekle."]}),o.jsxs("button",{type:"button",onClick:cn,className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-medium transition-colors cursor-pointer",children:[o.jsx(wt,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"AI Ayarlarını Aç (Anahtar Gir)"})]})]}),!me.requiresPersonalKey&&me.aiFallbackNote&&o.jsxs("div",{className:"rounded-lg bg-slate-900/90 border border-slate-700/80 px-2.5 py-1.5 text-[11px] text-amber-200/90",children:["ℹ️ Yerel Mod: ",me.aiFallbackNote]}),Ze.followUps.length>0&&o.jsxs("div",{className:"pt-1 space-y-1.5",children:[o.jsx("p",{className:"text-[10px] font-semibold uppercase tracking-wider text-slate-400",children:"Devamını Merak Ediyorsan:"}),o.jsx("div",{className:"flex flex-wrap gap-1.5",children:Ze.followUps.map(Ta=>o.jsxs("button",{type:"button",onClick:()=>ae(Ta),className:"text-left text-[11.5px] px-2.5 py-1 rounded-lg bg-slate-900/90 hover:bg-indigo-500/25 text-cyan-200 hover:text-white border border-cyan-500/25 hover:border-indigo-400/50 transition-all cursor-pointer",children:["↳ ",Ta]},Ta))})]})]})]})]},me.id):null}),X&&o.jsxs("div",{className:"flex items-start gap-2.5 animate-pop",children:[o.jsx("img",{src:Te,alt:"Kod Hoca",className:"w-8 h-8 object-contain shrink-0 mt-0.5 rounded-lg bg-slate-800 p-0.5 border border-slate-700"}),o.jsxs("div",{className:"rounded-2xl rounded-tl-sm bg-slate-800/80 border border-slate-700 px-3.5 py-2.5 text-xs text-slate-300 flex items-center gap-2",children:[o.jsx("span",{className:"inline-block w-2 h-2 rounded-full bg-indigo-400 animate-ping"}),o.jsx("span",{children:"Kod Hoca düşünüyor..."})]})]}),o.jsx("div",{ref:$})]}),Oe.length>0&&o.jsxs("div",{className:"px-3 py-1.5 border-t border-slate-800/90 bg-slate-950/50 flex items-center gap-1.5 overflow-x-auto",children:[o.jsxs("button",{type:"button",onClick:()=>{V.click(),Ye([])},title:"Sohbeti temizle",className:"shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] text-slate-400 hover:text-rose-300 hover:bg-slate-800/80 transition-colors cursor-pointer",children:[o.jsx(eh,{className:"w-3 h-3"}),o.jsx("span",{children:"Temizle"})]}),o.jsx("span",{className:"text-slate-700",children:"|"}),yf.slice(0,5).map(me=>o.jsx("button",{type:"button",onClick:()=>ae(me),className:"shrink-0 text-[11px] px-2.5 py-1 rounded-full bg-slate-800/90 hover:bg-indigo-600/35 text-slate-300 hover:text-white border border-slate-700/80 transition-colors cursor-pointer",children:me},me))]}),o.jsxs("form",{onSubmit:vn,className:"p-3 bg-slate-950/85 border-t border-slate-800 flex items-center gap-2",children:[o.jsx("input",{ref:C,type:"text",value:Be,onChange:me=>J(me.target.value),placeholder:"Aklına takılan herhangi bir şeyi sor...",className:"flex-1 bg-slate-900 border border-slate-700 focus:border-indigo-400 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-colors"}),o.jsx("button",{type:"submit",disabled:!Be.trim()||X,className:"shrink-0 p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-all cursor-pointer active:scale-95","aria-label":"Soruyu gönder",children:o.jsx(mc,{className:"w-4 h-4"})})]})]}),he==="wardrobe"&&o.jsxs("div",{className:"flex-1 overflow-y-auto p-3.5 space-y-3.5",children:[o.jsxs("div",{className:"relative rounded-xl bg-kuyu border border-slate-800 p-3.5 flex items-center gap-3.5 overflow-hidden",children:[o.jsxs("div",{className:"relative shrink-0 w-24 h-24 flex items-center justify-center",children:[o.jsx("div",{className:"absolute bottom-1 w-14 h-2.5 rounded-full bg-slate-950/60"}),o.jsx(hf,{outfit:ta,mood:y,talking:!0,size:"sm",className:"relative"},`preview-${f}-${ta}`)]}),o.jsxs("div",{className:"min-w-0 flex-1 space-y-1",children:[o.jsxs("div",{className:"flex items-center gap-1.5 flex-wrap",children:[o.jsx("span",{className:"text-xs font-semibold text-white",children:Ja.label}),l.mascotOutfit==="auto"&&o.jsx("span",{className:"text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700",children:"Otomatik"})]}),o.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:se})]})]}),o.jsxs("button",{type:"button",onClick:()=>ai("auto"),className:`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer ${l.mascotOutfit==="auto"?"bg-indigo-600/15 border-indigo-500 text-white":"bg-kuyu border-slate-800 text-slate-300 hover:border-slate-700"}`,children:[o.jsxs("div",{className:"flex items-center gap-2.5 text-left",children:[o.jsx("span",{className:"text-lg",children:"✨"}),o.jsxs("div",{children:[o.jsx("div",{className:"text-xs font-medium",children:"Otomatik Kombin (Sayfaya Göre)"}),o.jsx("div",{className:"text-[11px] text-slate-400",children:"Akademide takım elbise, arenada motorcu ceket, atölyede bere!"})]})]}),l.mascotOutfit==="auto"&&o.jsx("span",{className:"shrink-0 w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center",children:o.jsx($r,{className:"w-3.5 h-3.5 stroke-[2.5]"})})]}),o.jsx("div",{className:"grid grid-cols-3 gap-2",children:Rd.map(me=>{const Ze=l.mascotOutfit===me.id;return o.jsxs("button",{type:"button",onClick:()=>ai(me.id),title:me.vibe,className:`group relative flex flex-col items-center p-2.5 rounded-lg border text-center transition-colors cursor-pointer ${Ze?"bg-indigo-600/15 border-indigo-500":"bg-kuyu border-slate-800 hover:border-slate-700"}`,children:[Ze&&o.jsx("span",{className:"absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center",children:o.jsx($r,{className:"w-2.5 h-2.5 stroke-[3]"})}),o.jsx("div",{className:"relative w-16 h-16 flex items-center justify-center mb-1.5",children:o.jsx("img",{src:me.src,alt:me.label,className:"relative w-16 h-16 object-contain"})}),o.jsx("span",{className:"text-[11px] font-medium text-slate-100 leading-tight",children:me.label}),o.jsx("span",{className:"text-[9.5px] text-slate-400 leading-tight mt-0.5 line-clamp-2",children:me.vibe})]},me.id)})})]})]})}return E?o.jsxs("div",{className:"fixed bottom-3 right-3 z-30 flex items-center gap-1 rounded-full bg-yuzey border border-zinc-700 p-1 shadow-md",children:[o.jsxs("button",{type:"button",onClick:()=>$a("chat"),className:"relative flex items-center gap-1.5 pl-1 pr-2 py-0.5 rounded-full hover:bg-slate-800 transition-colors cursor-pointer",title:"Kod Hoca'ya soru sor",children:[o.jsx("img",{src:Te,alt:"Kod Hoca",className:"w-6 h-6 object-contain rounded-full bg-slate-800"}),o.jsx("span",{className:"text-[11px] font-medium text-slate-200 hidden sm:inline",children:"Kod Hoca"}),le&&o.jsx("span",{className:"w-2 h-2 rounded-full bg-indigo-400"})]}),o.jsx("button",{type:"button",onClick:()=>{V.click(),q(!1),je(!1),H("wave",1800),R(N||$t(u,l.preferredLanguage),6e3)},className:"p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer",title:"Kod Hoca'yı büyüt","aria-label":"Kod Hoca'yı büyüt",children:o.jsx(lv,{className:"w-3 h-3"})})]}):o.jsxs("div",{className:"fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-30 pointer-events-none flex flex-col items-end gap-1.5 max-w-[calc(100vw-1.5rem)]",children:[j&&o.jsxs("div",{onMouseEnter:()=>ue(!0),onMouseLeave:()=>ue(!1),className:"pointer-events-auto relative max-w-[270px] sm:max-w-[300px] rounded-xl bg-yuzey border border-slate-700 shadow-xl p-3 animate-speech-pop",children:[o.jsxs("div",{className:"flex items-center justify-between gap-2 mb-1.5",children:[o.jsxs("span",{className:"inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-200",children:[o.jsx("span",{className:"w-2 h-2 rounded-full bg-indigo-400"}),"Kod Hoca",o.jsxs("span",{className:"text-slate-500 font-normal",children:["· ",ia.icon]})]}),o.jsxs("div",{className:"flex items-center gap-1",children:[o.jsxs("button",{type:"button",onClick:Za,title:"Başka espri!",className:"inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-[10px] font-medium transition-colors cursor-pointer",children:[o.jsx(R1,{className:"w-3 h-3 text-slate-300"}),o.jsx("span",{className:"hidden sm:inline",children:"Başka espri!"})]}),o.jsx("button",{type:"button",onClick:()=>{V.click(),G(!1)},"aria-label":"Konuşma balonunu kapat",className:"p-0.5 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer",children:o.jsx(On,{className:"w-3.5 h-3.5"})})]})]}),o.jsx("p",{className:"text-xs leading-relaxed text-slate-200",children:ic(N)}),o.jsx("div",{className:"mt-2 pt-1.5 border-t border-slate-800 flex items-center justify-between",children:o.jsx("button",{type:"button",onClick:()=>$a("chat"),className:"text-[11px] font-medium text-indigo-400 hover:text-indigo-300 transition-colors cursor-pointer",children:'💬 "Bu neden böyle?" diye sor →'})}),o.jsx("div",{className:"absolute -bottom-2 right-10 w-3.5 h-3.5 rotate-45 bg-yuzey border-r border-b border-slate-700"})]}),o.jsxs("div",{className:"pointer-events-auto group flex items-end gap-2",children:[o.jsxs("div",{className:"flex flex-col items-end gap-1.5 mb-2",children:[o.jsx("button",{type:"button",onClick:()=>$a("chat"),className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium border border-indigo-500 transition-colors cursor-pointer",children:o.jsx("span",{children:"💬 Hoca'ya Sor"})}),o.jsxs("div",{className:"flex items-center gap-1",children:[o.jsx("button",{type:"button",onClick:()=>$a("wardrobe"),className:"inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-yuzey hover:bg-slate-800 text-slate-200 hover:text-white text-[11px] font-medium border border-slate-700 transition-colors cursor-pointer",title:"Kod Hoca'nın kostümünü değiştir",children:o.jsx("span",{children:"👔 Kostüm"})}),o.jsx("button",{type:"button",onClick:()=>{V.click(),G(!1),q(!0)},className:"p-1.5 rounded-lg bg-yuzey hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-700 transition-colors cursor-pointer",title:"Kod Hoca'yı küçült","aria-label":"Kod Hoca'yı küçült",children:o.jsx(pv,{className:"w-3 h-3"})})]})]}),o.jsxs("button",{type:"button",onClick:ei,className:"relative w-24 h-24 sm:w-28 sm:h-28 flex items-end justify-center focus:outline-none cursor-pointer group/sprite",title:"Kod Hoca'ya tıkla — yeni espri!","aria-label":"Kod Hoca maskotu",children:[o.jsx("div",{className:"absolute bottom-1 left-1/2 -translate-x-1/2 w-14 h-2 rounded-full bg-slate-950/60"}),o.jsx(hf,{outfit:ta,mood:y,talking:j,thinking:X,size:"md",className:"relative transition-transform duration-200 group-hover/sprite:scale-105"},`mascot-${f}-${ta}`)]})]})]})},qx=({title:u,subtitle:l,onBack:s,backLabel:d="Geri",aiQuestion:y,aiTopic:p,aiCode:f,rightSlot:A})=>o.jsxs("div",{className:"flex flex-wrap items-end justify-between gap-x-6 gap-y-4 pt-2 pb-1",children:[o.jsxs("div",{className:"min-w-0 space-y-2",children:[o.jsxs("button",{type:"button",onClick:()=>{V.click(),s()},className:"inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] text-sm font-semibold text-indigo-400 hover:underline underline-offset-4 cursor-pointer",children:[o.jsx(cc,{className:"w-4 h-4","aria-hidden":"true"}),o.jsx("span",{children:d})]}),o.jsxs("div",{className:"min-w-0",children:[o.jsx("h1",{className:"text-[26px] sm:text-4xl leading-[1.12] font-extrabold text-white",children:u}),l&&o.jsx("p",{className:"mt-2 text-sm sm:text-base text-slate-400 max-w-3xl",children:l})]})]}),o.jsxs("div",{className:"flex flex-wrap items-center gap-2 shrink-0",children:[A,y&&o.jsxs("button",{type:"button",onClick:()=>{V.click(),gc({openChat:!0,mood:"thinking",question:y,contextTopic:p||u,contextCode:f,aiMode:"explain"})},className:"inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm font-semibold text-slate-100 transition-colors cursor-pointer",children:[o.jsx(Uf,{className:"w-4 h-4","aria-hidden":"true"}),o.jsx("span",{children:"Kod Hoca AI'a Sor"})]})]})]}),bf=({open:u,onClose:l})=>{const s=Object.values(Zt),[d,y]=v.useState(()=>Qi()),[p,f]=v.useState(!1),[A,B]=v.useState(!1),[M,N]=v.useState(null),[h,j]=v.useState(!1);if(v.useEffect(()=>{var Z;if(!u)return;const U=Qi(),L=Zt[U.provider]??Object.values(Zt)[0];y({provider:L.id,apiKey:U.apiKey,model:U.model||((Z=L.models[0])==null?void 0:Z.id)||""}),N(null),j(!1);const he=pe=>{pe.key==="Escape"&&(pe.stopPropagation(),l())};return window.addEventListener("keydown",he,!0),()=>window.removeEventListener("keydown",he,!0)},[u,l]),!u)return null;const G=Zt[d.provider]??s[0],fe=U=>{var Z;V.click();const L=Zt[U]??s[0],he=((Z=L.models[0])==null?void 0:Z.id)??"";y(pe=>({...pe,provider:L.id,model:he})),N(null)},ue=()=>{V.correct(),mh(d),j(!0),window.setTimeout(()=>{j(!1),l()},600)},E=()=>{V.click(),Qv(),y(U=>({...U,apiKey:""})),N(null)},q=async()=>{if(A||!d.apiKey.trim())return;V.click(),B(!0),N(null);const U=await Rx(d);B(!1),U.ok?(V.correct(),N({ok:!0,text:`Bağlantı başarılı! Aktif model: ${U.model||d.model}`})):(V.wrong(),N({ok:!1,text:U.detail||U.error||"Bağlantı kurulamadı. Anahtarı ve modeli kontrol et."}))};return o.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75",onClick:U=>{U.target===U.currentTarget&&l()},children:o.jsxs("div",{className:"w-full max-w-2xl rounded-2xl border border-slate-800 bg-yuzey p-5 sm:p-6 space-y-5 max-h-[92vh] overflow-y-auto",children:[o.jsxs("div",{className:"flex items-start justify-between gap-3",children:[o.jsxs("div",{className:"flex items-center gap-3",children:[o.jsx("div",{className:"w-10 h-10 rounded-xl bg-indigo-600/15 border border-indigo-500/30 flex items-center justify-center text-indigo-300 shrink-0",children:o.jsx(wt,{className:"w-5 h-5"})}),o.jsxs("div",{children:[o.jsx("h2",{className:"text-base sm:text-lg font-semibold text-white",children:"Kişisel AI Sağlayıcı & Model Ayarları"}),o.jsx("p",{className:"text-xs text-slate-400",children:"OpenRouter, Gemini, Groq, DeepSeek, Mistral, OpenAI, Claude veya xAI anahtarını bağla."})]})]}),o.jsx("button",{type:"button",onClick:l,className:"p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer","aria-label":"Kapat",children:o.jsx(On,{className:"w-5 h-5"})})]}),o.jsxs("div",{className:"flex items-start gap-2.5 rounded-xl border border-slate-800 bg-kuyu px-3.5 py-2.5 text-xs text-slate-300",children:[o.jsx(Wf,{className:"w-4 h-4 text-emerald-400 shrink-0 mt-0.5"}),o.jsxs("span",{children:["API anahtarın ",o.jsx("strong",{children:"yalnızca senin hesabına özeldir"})," ve sadece senin cihazında (localStorage) saklanır. Sunucuya kaydedilmez ve başka hiçbir üyeyle paylaşılmaz."]})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsxs("label",{className:"text-xs font-semibold uppercase tracking-wider text-slate-400",children:["1. Sağlayıcı Seç (",s.length," Sağlayıcı)"]}),o.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2",children:s.map(U=>{const L=d.provider===U.id;return o.jsx("button",{type:"button",onClick:()=>fe(U.id),className:`px-3 py-2 rounded-xl text-xs font-medium border transition cursor-pointer truncate ${L?"bg-indigo-600 text-white border-indigo-500 font-semibold":"bg-kuyu text-slate-300 border-slate-800 hover:border-slate-700"}`,children:U.label},U.id)})}),o.jsx("p",{className:"text-[11px] text-slate-400",children:G.hint})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsxs("label",{className:"text-xs font-semibold uppercase tracking-wider text-slate-400",children:["2. ",G.label," API Anahtarı"]}),G.docsUrl&&o.jsx("a",{href:G.docsUrl,target:"_blank",rel:"noreferrer",className:"text-[11px] text-indigo-300 underline hover:text-indigo-200",children:"Anahtar Al →"})]}),o.jsxs("div",{className:"relative flex items-center gap-2",children:[o.jsx("input",{type:p?"text":"password",value:d.apiKey,onChange:U=>{y(L=>({...L,apiKey:U.target.value})),N(null)},placeholder:G.keyPlaceholder,autoComplete:"off",spellCheck:!1,className:"w-full rounded-xl border border-slate-700 bg-kuyu px-3.5 py-2.5 pr-10 text-sm font-mono text-white placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"}),o.jsx("button",{type:"button",onClick:()=>f(U=>!U),className:"absolute right-2.5 p-1.5 rounded-lg text-slate-400 hover:text-white cursor-pointer","aria-label":p?"Anahtarı gizle":"Anahtarı göster",children:p?o.jsx(qf,{className:"w-4 h-4"}):o.jsx(Pf,{className:"w-4 h-4"})})]})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsx("label",{className:"text-xs font-semibold uppercase tracking-wider text-slate-400",children:"3. Model Seç veya Yaz"}),o.jsx("div",{className:"flex flex-wrap gap-1.5",children:G.models.map(U=>{const L=d.model===U.id;return o.jsx("button",{type:"button",onClick:()=>{V.click(),y(he=>({...he,model:U.id}))},className:`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${L?"bg-indigo-600/20 text-indigo-200 border-indigo-500":"bg-kuyu text-slate-300 border-slate-800 hover:border-slate-700"}`,children:U.label},U.id)})}),o.jsx("input",{type:"text",value:d.model,onChange:U=>y(L=>({...L,model:U.target.value})),placeholder:"İstersen özel model ID yaz (örn. google/gemma-3-27b-it:free veya gemini-2.5-flash)",className:"w-full rounded-xl border border-slate-700 bg-kuyu px-3.5 py-2 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"})]}),M&&o.jsxs("div",{className:`flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${M.ok?"border-emerald-500/40 bg-emerald-950/30 text-emerald-200":"border-rose-500/40 bg-rose-950/30 text-rose-200"}`,children:[M.ok?o.jsx(Ds,{className:"w-4 h-4 text-emerald-400 shrink-0 mt-0.5"}):o.jsx(Gf,{className:"w-4 h-4 text-rose-400 shrink-0 mt-0.5"}),o.jsx("span",{children:M.text})]}),o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsxs("button",{type:"button",disabled:A||!d.apiKey.trim(),onClick:()=>void q(),className:"inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 border border-slate-700 transition cursor-pointer",children:[o.jsx(Hv,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:A?"Test Ediliyor...":"Bağlantıyı Test Et"})]}),d.apiKey&&o.jsxs("button",{type:"button",onClick:E,className:"inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-medium text-rose-300 hover:bg-slate-800 border border-slate-800 transition cursor-pointer",children:[o.jsx(eh,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Sil"})]})]}),o.jsx("button",{type:"button",onClick:ue,className:"inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white transition cursor-pointer",children:h?o.jsxs(o.Fragment,{children:[o.jsx(Ds,{className:"w-4 h-4"}),o.jsx("span",{children:"Kaydedildi"})]}):o.jsx("span",{children:"Kaydet"})})]})]})})},qd="w-full min-h-[46px] rounded-xl border border-slate-700 bg-kuyu px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none",Pd="block text-xs font-semibold text-slate-300",Px=({ilkKimlik:u,onGeri:l,onAuthenticated:s})=>{const[d,y]=v.useState(u),[p,f]=v.useState(!1),[A,B]=v.useState(""),[M,N]=v.useState(""),[h,j]=v.useState(0),[G,fe]=v.useState(!1),[ue,E]=v.useState(null),[q,U]=v.useState(null);v.useEffect(()=>{if(h<=0)return;const Z=window.setTimeout(()=>j(pe=>pe-1),1e3);return()=>window.clearTimeout(Z)},[h]);const L=async()=>{if(G||h>0)return;V.click(),E(null),U(null),fe(!0);const Z=await tx(d.trim());if(fe(!1),Z.ok){f(!0),j(Z.cooldownSeconds||60),U(Z.message||"Kod gönderildi.");return}V.wrong(),Z.retryAfter&&j(Z.retryAfter),E(Z.error||"Kod istenemedi.")},he=async()=>{if(G)return;V.click(),E(null),U(null),fe(!0);const Z=await ix({identifier:d.trim(),code:A,newPassword:M});if(fe(!1),Z.ok&&Z.account){V.levelUp(),s(Z.account,Z.token);return}if(Z.ok){l();return}V.wrong(),E(Z.error||"Şifre değiştirilemedi.")};return o.jsxs("form",{method:"POST",className:"space-y-4",onSubmit:Z=>{Z.preventDefault(),p?he():L()},children:[o.jsxs("div",{className:"flex items-center gap-2.5",children:[o.jsx("div",{className:"w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-center justify-center shrink-0",children:o.jsx(wt,{className:"w-5 h-5","aria-hidden":"true"})}),o.jsxs("div",{className:"min-w-0",children:[o.jsx("h1",{className:"text-lg font-bold text-white",children:"Şifreni yenile"}),o.jsx("p",{className:"text-xs text-slate-400",children:p?"Maildeki kodu ve yeni şifreni yaz.":"Hesabındaki e-postaya 6 haneli kod göndeririz."})]})]}),o.jsxs("div",{className:"space-y-1.5",children:[o.jsx("label",{htmlFor:"sifre-kimlik",className:Pd,children:"Kullanıcı adı veya e-posta"}),o.jsx("input",{id:"sifre-kimlik",name:"username",type:"text",autoComplete:"username",autoCapitalize:"none",spellCheck:!1,maxLength:254,required:!0,readOnly:p,value:d,onChange:Z=>y(Z.target.value),className:`${qd} ${p?"opacity-70":""}`})]}),p&&o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"space-y-1.5",children:[o.jsx("label",{htmlFor:"sifre-kod",className:Pd,children:"Maildeki kod"}),o.jsx("input",{id:"sifre-kod",name:"otp",type:"text",inputMode:"numeric",autoComplete:"one-time-code",placeholder:"000000",required:!0,"aria-describedby":"sifre-kod-ipucu",value:A,onChange:Z=>B(Z.target.value.replace(/\D/g,"").slice(0,6)),className:`${qd} font-mono tracking-[0.35em] text-center`}),o.jsx("p",{id:"sifre-kod-ipucu",className:"text-xs text-slate-400 leading-relaxed",children:'Konusu "KODARENA" ile başlayan en son maile bak. Kod 15 dakika geçerlidir.'})]}),o.jsxs("div",{className:"space-y-1.5",children:[o.jsx("label",{htmlFor:"sifre-yeni",className:Pd,children:"Yeni şifre"}),o.jsx("input",{id:"sifre-yeni",name:"new-password",type:"password",autoComplete:"new-password",minLength:6,placeholder:"En az 6 karakter",required:!0,value:M,onChange:Z=>N(Z.target.value),className:qd})]})]}),q&&o.jsx("div",{role:"status",className:"rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200",children:q}),ue&&o.jsx("div",{role:"alert",className:"rounded-xl border border-rose-500/40 bg-rose-950/35 px-3.5 py-2.5 text-xs text-rose-200",children:ue}),o.jsxs("button",{type:"submit",disabled:G||!d.trim()||(p?A.length!==6||M.length<6:h>0),className:"w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold bg-mercan hover:bg-mercan-acik disabled:opacity-50 text-[#2b0f0b] transition cursor-pointer",children:[o.jsx("span",{children:G?"Bekleniyor...":p?"Şifremi değiştir ve gir":h>0?`Bekle (${h} sn)`:"Kod gönder"}),o.jsx(Jr,{className:"w-4 h-4","aria-hidden":"true"})]}),o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800",children:[o.jsxs("button",{type:"button",onClick:()=>{V.click(),l()},className:"inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-2 text-xs text-slate-300 hover:text-white cursor-pointer",children:[o.jsx(cc,{className:"w-3.5 h-3.5","aria-hidden":"true"}),o.jsx("span",{children:"Girişe dön"})]}),p?o.jsxs("button",{type:"button",disabled:G||h>0,onClick:()=>void L(),className:"inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 rounded-lg border border-slate-700 bg-kuyu hover:bg-slate-800 disabled:opacity-50 text-xs font-medium text-slate-200 cursor-pointer transition",children:[o.jsx(Qf,{className:"w-3.5 h-3.5","aria-hidden":"true"}),o.jsx("span",{children:h>0?`Yeni kod (${h} sn)`:"Yeni kod gönder"})]}):o.jsx("span",{className:"text-xs text-slate-400",children:"Hesabında e-posta yoksa yöneticine yaz."})]})]})},Ix=({invitedBy:u,allowRegistration:l=!0,allowGuest:s=!0,onAuthenticated:d,onContinueGuest:y,onOpenAiSettings:p})=>{const[f,A]=v.useState("login"),[B,M]=v.useState("credentials"),[N,h]=v.useState(""),[j,G]=v.useState(""),[fe,ue]=v.useState(!1),[E,q]=v.useState(""),[U,L]=v.useState("🦊"),[he,Z]=v.useState("baslangic"),[pe,I]=v.useState(""),[se,F]=v.useState(""),[Oe,Ye]=v.useState(""),[Be,J]=v.useState(0),[le,je]=v.useState(0),[P,te]=v.useState(!1),[X,ze]=v.useState(!1),[de,oe]=v.useState(null),[Ae,He]=v.useState(null),[b,D]=v.useState(()=>jt()),[$,C]=v.useState({mailEnabled:!1,mailProvider:"none",emailVerificationMode:"auto",emailVerificationRequired:!1,bruteForceProtection:!0});v.useEffect(()=>{const R=()=>D(jt());return window.addEventListener("kodarena:ai-settings-changed",R),$v().then(be=>C(be)),()=>window.removeEventListener("kodarena:ai-settings-changed",R)},[]),v.useEffect(()=>{if(le<=0)return;const R=window.setInterval(()=>{je(be=>be<=1?0:be-1)},1e3);return()=>window.clearInterval(R)},[le]),v.useEffect(()=>{if(Be<=0)return;const R=window.setInterval(()=>{J(be=>be<=1?0:be-1)},1e3);return()=>window.clearInterval(R)},[Be]);const Y=$.emailVerificationMode==="always",ie=f==="register"&&$.emailVerificationMode!=="off",_e=(R,be,ae)=>{I(R),F(be||""),Ye(""),M("verify"),oe(null),He(ae||null)},ee=async R=>{if(R.preventDefault(),P||le>0)return;oe(null),He(null),V.click();const be=N.trim(),ae=E.trim();if(be.length<2){oe("Kullanıcı adı en az 2 karakter olmalı.");return}if(f==="register"&&j.length<6){oe("Kayıt için şifre en az 6 karakter olmalı.");return}if(f==="login"&&j.length<1){oe("Şifreni gir.");return}if(f==="register"&&Y&&!ae){oe("Kayıt için geçerli bir e-posta adresi gerekli.");return}te(!0);const ge=f==="register"?await Zv({username:be,password:j,email:ae||void 0,avatar:U,skillLevel:he}):await ex({username:be,password:j});if(te(!1),ge.ok&&ge.verificationRequired){V.correct(),J(60),_e(ge.username||be,ge.emailMasked,ge.message||"6 haneli doğrulama kodunu e-posta kutunda kontrol et.");return}if(ge.ok&&ge.account){V.levelUp(),d(ge.account,ge.token);return}if(V.wrong(),ge.code==="EMAIL_UNVERIFIED"){_e(ge.username||be,ge.emailMasked,"E-posta adresin henüz doğrulanmamış. Gelen kutundaki 6 haneli kodu gir veya yeni kod iste.");return}ge.retryAfter&&ge.retryAfter>0&&je(ge.retryAfter),oe(ge.error||"İşlem tamamlanamadı.")},ce=async R=>{if(R.preventDefault(),P||le>0)return;oe(null),He(null),V.click();const be=Oe.replace(/\D/g,"").slice(0,6);if(be.length!==6){oe("6 haneli doğrulama kodunu eksiksiz gir.");return}te(!0);const ae=await ax({identifier:pe,code:be});if(te(!1),ae.ok&&ae.account){V.levelUp(),d(ae.account,ae.token);return}if(ae.ok){V.correct(),M("credentials"),A("login"),He(ae.message||"E-posta doğrulandı! Şimdi giriş yapabilirsin.");return}V.wrong(),ae.retryAfter&&ae.retryAfter>0&&je(ae.retryAfter),oe(ae.error||"Doğrulama başarısız.")},H=async()=>{if(X||Be>0||!pe)return;oe(null),He(null),V.click(),ze(!0);const R=await nx({identifier:pe});ze(!1),R.ok?(V.correct(),J(R.cooldownSeconds||60),He(R.message||"Yeni doğrulama kodu gönderildi.")):(V.wrong(),R.retryAfter&&R.retryAfter>0&&J(R.retryAfter),oe(R.error||"Yeni kod gönderilemedi."))};return o.jsx("div",{className:"min-h-screen bg-zemin text-slate-100 flex items-center justify-center px-4 py-8",children:o.jsxs("div",{className:"w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 gap-6 items-center",children:[o.jsxs("div",{className:"md:col-span-5 space-y-5 text-center md:text-left min-w-0",children:[u&&o.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-semibold",children:[o.jsx(pc,{className:"w-3.5 h-3.5 shrink-0","aria-hidden":"true"}),o.jsxs("span",{children:[u," seni KODARENA'ya davet etti!"]})]}),o.jsxs("div",{className:"flex flex-col items-center md:items-start gap-4",children:[o.jsxs("div",{className:"flex items-center gap-2.5",children:[o.jsx("div",{className:"w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-mono font-bold text-sm shrink-0",children:"</>"}),o.jsxs("div",{className:"text-left",children:[o.jsx("div",{className:"font-display text-2xl font-extrabold text-white",children:"KODARENA"}),o.jsx("div",{className:"text-xs text-slate-400",children:"Kodlama Kulübü · Akademi · Arena"})]})]}),o.jsx("div",{className:"pt-1 pb-1 flex justify-center md:justify-start w-full",children:o.jsx(bc,{characterSrc:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v9/mascot/casual.png",state:"talking",bubbleInFlow:!0,message:B==="verify"?"E-posta kutunu kontrol et, 6 haneli kodu gir ve hemen başlayalım!":B==="reset"?"Dert etme, mailine bir kod atalım, yeni şifreni seç, devam edelim!":"Aferimm aslanıımm! Giriş yap veya hesap aç, puanları topla, sıralamada zirveye çık!",size:"md"})})]}),!b&&o.jsxs("div",{className:"rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-left space-y-2.5",children:[o.jsxs("div",{className:"flex items-start gap-2.5",children:[o.jsx(T1,{className:"w-4 h-4 text-amber-400 shrink-0 mt-0.5","aria-hidden":"true"}),o.jsxs("div",{className:"space-y-1 min-w-0",children:[o.jsx("div",{className:"text-xs font-bold text-amber-200",children:"Henüz Kendi AI API Anahtarın Girilmemiş"}),o.jsx("p",{className:"text-[11px] text-slate-300 leading-relaxed",children:"KODARENA senin kendi anahtarınla çalışır. OpenRouter, Claude, OpenAI / Codex veya Gemini anahtarını şimdi bağlayabilir ya da giriş yaptıktan sonra sağ üstten ekleyebilirsin."})]})]}),o.jsxs("button",{type:"button",onClick:()=>{V.click(),p()},className:"inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition cursor-pointer",children:[o.jsx(wt,{className:"w-3.5 h-3.5","aria-hidden":"true"}),o.jsx("span",{children:"API Anahtarı & Model Bağla"})]})]})]}),o.jsx("div",{className:"md:col-span-7 rounded-2xl border border-slate-800 bg-yuzey p-5 sm:p-7 space-y-5 min-w-0",children:B==="reset"?o.jsx(Px,{ilkKimlik:N.trim(),onGeri:()=>M("credentials"),onAuthenticated:d}):B==="verify"?o.jsxs("form",{onSubmit:ce,method:"POST",className:"space-y-4",children:[o.jsxs("div",{className:"flex items-center gap-2.5",children:[o.jsx("div",{className:"w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-center justify-center shrink-0",children:o.jsx(Wf,{className:"w-5 h-5","aria-hidden":"true"})}),o.jsxs("div",{className:"min-w-0",children:[o.jsx("h1",{className:"text-lg font-bold text-white",children:"E-posta Doğrulama"}),o.jsx("p",{className:"text-xs text-slate-400 truncate",children:se?`${se} adresine gönderildi`:`@${pe}`})]})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsx("label",{htmlFor:"verify-code-input",className:"block text-xs font-semibold text-slate-200",children:"Doğrulama Kodu"}),o.jsx("p",{id:"verify-code-hint",className:"text-xs text-slate-400 leading-relaxed",children:'Konusu "KODARENA" ile başlayan en son maildeki kodu yaz, gelmediyse spam klasörüne bak. Başka siteden gelen kod burada çalışmaz. Kod 15 dakika geçerlidir.'}),o.jsx("input",{id:"verify-code-input",name:"otp",type:"text",inputMode:"numeric",autoComplete:"one-time-code",enterKeyHint:"done","aria-describedby":"verify-code-hint",value:Oe,onChange:R=>Ye(R.target.value.replace(/\D/g,"").slice(0,6)),placeholder:"000000",required:!0,className:"w-full min-h-[48px] rounded-xl border border-slate-700 bg-kuyu px-4 py-2.5 font-mono text-xl tracking-[0.35em] text-center text-white placeholder:text-slate-600 focus:border-indigo-400 focus:outline-none"})]}),Ae&&o.jsx("div",{role:"status",className:"rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200",children:Ae}),le>0&&o.jsxs("div",{role:"alert","aria-live":"polite",className:"rounded-xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200 flex items-center gap-2",children:[o.jsx(Jd,{className:"w-4 h-4 shrink-0","aria-hidden":"true"}),o.jsxs("span",{children:["Çok fazla hatalı deneme yapıldı. ",o.jsxs("strong",{children:[le," saniye"]})," sonra tekrar deneyebilirsin."]})]}),de&&le<=0&&o.jsx("div",{role:"alert",className:"rounded-xl border border-rose-500/40 bg-rose-950/35 px-3.5 py-2.5 text-xs text-rose-200",children:de}),o.jsxs("button",{type:"submit",disabled:P||le>0||Oe.length!==6,className:"w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold bg-mercan hover:bg-mercan-acik disabled:opacity-50 text-[#2b0f0b] transition cursor-pointer",children:[o.jsx("span",{children:le>0?`Bekle (${le} sn)`:P?"Doğrulanıyor...":"Kodu Doğrula & Başla"}),le<=0&&o.jsx(Jr,{className:"w-4 h-4","aria-hidden":"true"})]}),o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800",children:[o.jsxs("button",{type:"button",onClick:()=>{V.click(),M("credentials"),oe(null),He(null)},className:"inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-2 text-xs text-slate-300 hover:text-white cursor-pointer",children:[o.jsx(cc,{className:"w-3.5 h-3.5","aria-hidden":"true"}),o.jsx("span",{children:"Girişe dön"})]}),o.jsxs("button",{type:"button",disabled:X||Be>0,onClick:()=>void H(),className:"inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 rounded-lg border border-slate-700 bg-kuyu hover:bg-slate-800 disabled:opacity-50 text-xs font-medium text-slate-200 cursor-pointer transition",children:[o.jsx(Qf,{className:`w-3.5 h-3.5 ${X?"animate-spin":""}`,"aria-hidden":"true"}),o.jsx("span",{children:Be>0?`Yeni kod (${Be} sn)`:X?"Gönderiliyor...":"Kodu Yeniden Gönder"})]})]})]}):o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"grid grid-cols-2 gap-2 p-1 rounded-xl bg-kuyu border border-slate-800",children:[o.jsxs("button",{type:"button",onClick:()=>{V.click(),A("login"),oe(null),He(null)},className:`flex items-center justify-center gap-1.5 min-h-[44px] py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${f==="login"?"bg-indigo-600 text-white":"text-slate-400 hover:text-white"}`,children:[o.jsx(Xf,{className:"w-4 h-4","aria-hidden":"true"}),o.jsx("span",{children:"Giriş Yap"})]}),o.jsxs("button",{type:"button",onClick:()=>{V.click(),A("register"),oe(null),He(null)},className:`flex items-center justify-center gap-1.5 min-h-[44px] py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${f==="register"?"bg-indigo-600 text-white":"text-slate-400 hover:text-white"}`,children:[o.jsx(Hs,{className:"w-4 h-4","aria-hidden":"true"}),o.jsx("span",{children:"Kayıt Ol"})]})]}),o.jsxs("form",{onSubmit:ee,method:"POST",className:"space-y-4",children:[o.jsxs("div",{className:"space-y-1.5",children:[o.jsx("label",{htmlFor:"auth-username",className:"block text-xs font-semibold text-slate-300",children:"Kullanıcı Adı"}),o.jsx("input",{id:"auth-username",name:"username",type:"text",autoComplete:"username",spellCheck:!1,autoCorrect:"off",autoCapitalize:"none",enterKeyHint:"next",value:N,onChange:R=>h(R.target.value),maxLength:24,placeholder:"Örn: kerem_dev",required:!0,className:"w-full min-h-[46px] rounded-xl border border-slate-700 bg-kuyu px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"})]}),ie&&o.jsxs("div",{className:"space-y-1.5",children:[o.jsxs("label",{htmlFor:"auth-email",className:"flex items-center gap-1.5 text-xs font-semibold text-slate-300",children:[o.jsx(iv,{className:"w-3.5 h-3.5 text-slate-400","aria-hidden":"true"}),o.jsxs("span",{children:["E-posta"," ",o.jsx("span",{className:"font-normal text-slate-400",children:Y?"(zorunlu)":"(isteğe bağlı)"})]})]}),o.jsx("input",{id:"auth-email",name:"email",type:"email",autoComplete:"email",spellCheck:!1,enterKeyHint:"next",value:E,onChange:R=>q(R.target.value),placeholder:"ornek@okul.edu.tr",required:Y,className:"w-full min-h-[46px] rounded-xl border border-slate-700 bg-kuyu px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"}),$.mailEnabled&&o.jsx("p",{className:"text-[11px] text-slate-400",children:"E-posta girersen 6 haneli kodla doğrularsın. Şifreni unutursan da bu adresle yenilersin."})]}),o.jsxs("div",{className:"space-y-1.5",children:[o.jsx("label",{htmlFor:"auth-password",className:"block text-xs font-semibold text-slate-300",children:"Şifre"}),o.jsxs("div",{className:"relative",children:[o.jsx("input",{id:"auth-password",name:"password",type:fe?"text":"password",autoComplete:f==="register"?"new-password":"current-password",enterKeyHint:"done",value:j,onChange:R=>G(R.target.value),minLength:f==="register"?6:void 0,placeholder:f==="register"?"En az 6 karakter":"Şifreni gir",required:!0,className:"w-full min-h-[46px] rounded-xl border border-slate-700 bg-kuyu pl-3.5 pr-12 py-2.5 text-base sm:text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"}),o.jsx("button",{type:"button",onClick:()=>ue(R=>!R),"aria-label":fe?"Şifreyi gizle":"Şifreyi göster",className:"absolute right-1 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-slate-400 hover:text-white cursor-pointer",children:fe?o.jsx(qf,{className:"w-4 h-4","aria-hidden":"true"}):o.jsx(Pf,{className:"w-4 h-4","aria-hidden":"true"})})]}),f==="login"&&$.mailEnabled&&o.jsx("button",{type:"button",onClick:()=>{V.click(),oe(null),He(null),M("reset")},className:"inline-flex items-center min-h-[44px] sm:min-h-[32px] text-xs text-slate-300 hover:text-white underline cursor-pointer",children:"Şifremi unuttum"})]}),f==="register"&&o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"space-y-1.5",children:[o.jsx("span",{className:"block text-xs font-semibold text-slate-300",children:"Avatar Seç"}),o.jsx("div",{className:"grid grid-cols-6 gap-2",children:th.slice(0,6).map(R=>o.jsx("button",{type:"button",onClick:()=>{V.click(),L(R)},"aria-label":`Avatar ${R}`,"aria-pressed":U===R,className:`min-h-[44px] rounded-xl text-lg flex items-center justify-center border transition cursor-pointer ${U===R?"bg-emerald-500/20 border-emerald-400":"bg-kuyu border-slate-800 hover:border-slate-600"}`,children:R},R))})]}),o.jsxs("div",{className:"space-y-1.5",children:[o.jsx("span",{className:"block text-xs font-semibold text-slate-300",children:"Başlangıç Seviyen"}),o.jsx("div",{className:"grid grid-cols-3 gap-2",children:["baslangic","orta","ileri"].map(R=>o.jsxs("button",{type:"button","aria-pressed":he===R,onClick:()=>{V.click(),Z(R)},className:`min-h-[44px] py-2 px-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${he===R?"bg-emerald-500/20 border-emerald-400 text-emerald-200":"bg-kuyu border-slate-800 text-slate-300 hover:border-slate-600"}`,children:[Us[R].emoji," ",Us[R].label.split(" ")[0]]},R))})]})]}),Ae&&o.jsx("div",{role:"status",className:"rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200",children:Ae}),le>0&&o.jsxs("div",{role:"alert","aria-live":"polite",className:"rounded-xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200 flex items-center gap-2",children:[o.jsx(Jd,{className:"w-4 h-4 shrink-0","aria-hidden":"true"}),o.jsxs("span",{children:["Çok fazla hatalı deneme yapıldı. ",o.jsxs("strong",{children:[le," saniye"]})," sonra tekrar deneyebilirsin."]})]}),de&&le<=0&&o.jsx("div",{role:"alert",className:"rounded-xl border border-rose-500/40 bg-rose-950/35 px-3.5 py-2.5 text-xs text-rose-200",children:de}),f==="register"&&!l&&o.jsxs("div",{className:"rounded-xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200",children:["Yeni üye kayıtları şu anda yönetici tarafından kapatıldı. Mevcut hesabınla"," ",o.jsx("button",{type:"button",onClick:()=>A("login"),className:"underline font-bold cursor-pointer",children:"Giriş Yap"})," ","sekmesini kullanabilirsin."]}),o.jsxs("button",{type:"submit",disabled:P||le>0||f==="register"&&!l,className:"w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold bg-mercan hover:bg-mercan-acik disabled:opacity-50 text-[#2b0f0b] transition cursor-pointer",children:[o.jsx("span",{children:le>0?`Bekle (${le} sn)`:P?"Bekleniyor...":f==="register"?"Hesap Oluştur & Başla":"Giriş Yap"}),le<=0&&o.jsx(Jr,{className:"w-4 h-4","aria-hidden":"true"})]})]}),o.jsxs("div",{className:"pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400",children:[o.jsx("span",{children:"Hesap açınca puanların otomatik sıralamaya girer."}),s&&o.jsx("button",{type:"button",onClick:()=>{V.click(),y()},className:"min-h-[44px] sm:min-h-0 px-1 inline-flex items-center text-slate-300 hover:text-white underline cursor-pointer",children:"Misafir olarak devam et"})]})]})})]})})},Fx=({open:u,username:l,onClose:s})=>{const[d,y]=v.useState(null);if(!u)return null;const p=typeof window<"u"?window.location.origin:"https://kodarena-wk2j.onrender.com",f=`${p}/?invite=${encodeURIComponent(l)}`,A=`${p}/?invite=${encodeURIComponent(l)}&mode=arena`,B=(N,h)=>{var j;(j=navigator.clipboard)==null||j.writeText(N).catch(()=>{}),V.correct(),y(h),window.setTimeout(()=>y(null),1800)},M=async(N,h)=>{if(V.click(),navigator.share)try{await navigator.share({title:"KODARENA Davet",text:h,url:N});return}catch{}B(N,"club")};return o.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-pop",children:o.jsxs("div",{className:"w-full max-w-md rounded-2xl border border-slate-800 bg-yuzey p-5 sm:p-6 shadow-2xl space-y-4",children:[o.jsxs("div",{className:"flex items-start justify-between gap-3",children:[o.jsxs("div",{children:[o.jsxs("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:[o.jsx(xv,{className:"w-5 h-5 text-emerald-400"}),o.jsx("span",{children:"Arkadaşını Davet Et"})]}),o.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Linki gönder, arkadaşın direkt senin davetinle katılıp beraber oynasın!"})]}),o.jsx("button",{type:"button",onClick:s,className:"p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer",children:o.jsx(On,{className:"w-5 h-5"})})]}),o.jsxs("div",{className:"rounded-xl border border-slate-800 bg-kuyu p-3.5 space-y-2",children:[o.jsx("div",{className:"text-xs font-semibold text-slate-300",children:"Genel Platform & Sıralama Daveti"}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("input",{type:"text",readOnly:!0,value:f,className:"flex-1 rounded-lg bg-slate-900 border border-slate-800 px-2.5 py-1.5 text-xs font-mono text-slate-200 focus:outline-none"}),o.jsxs("button",{type:"button",onClick:()=>B(f,"club"),className:"inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer shrink-0",children:[d==="club"?o.jsx($r,{className:"w-3.5 h-3.5"}):o.jsx($d,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:d==="club"?"Kopyalandı":"Kopyala"})]})]})]}),o.jsxs("div",{className:"rounded-xl border border-slate-800 bg-kuyu p-3.5 space-y-2",children:[o.jsxs("div",{className:"text-xs font-semibold text-slate-300 flex items-center gap-1.5",children:[o.jsx(kc,{className:"w-3.5 h-3.5 text-sky-400"}),o.jsx("span",{children:"Çok Oyunculu Arena Düello Daveti"})]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("input",{type:"text",readOnly:!0,value:A,className:"flex-1 rounded-lg bg-slate-900 border border-slate-800 px-2.5 py-1.5 text-xs font-mono text-slate-200 focus:outline-none"}),o.jsxs("button",{type:"button",onClick:()=>B(A,"arena"),className:"inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold cursor-pointer shrink-0",children:[d==="arena"?o.jsx($r,{className:"w-3.5 h-3.5"}):o.jsx($d,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:d==="arena"?"Kopyalandı":"Kopyala"})]})]})]}),o.jsxs("div",{className:"flex flex-wrap gap-2 pt-1",children:[o.jsx("a",{href:`https://wa.me/?text=${encodeURIComponent(`Kanka KODARENA'ya gel, beraber kodlayıp sıralamada yarışalım! ${f}`)}`,target:"_blank",rel:"noreferrer",className:"flex-1 text-center py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition",children:"WhatsApp'tan Gönder"}),o.jsx("button",{type:"button",onClick:()=>void M(f,`${l} seni KODARENA'ya davet ediyor!`),className:"px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-semibold transition cursor-pointer",children:"Diğer Paylaş"})]})]})})},Xx=v.lazy(()=>ya(()=>import("./AcademyView-DFFjzMvs.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9])).then(u=>({default:u.AcademyView}))),Qx=v.lazy(()=>ya(()=>import("./PracticeView-UX5HGdz6.js"),__vite__mapDeps([10,1,2,5,6,8,4,7,11])).then(u=>({default:u.PracticeView}))),Wx=v.lazy(()=>ya(()=>import("./GamesHub-D_DjKMxh.js"),__vite__mapDeps([12,13,14,15,16,17,6])).then(u=>({default:u.GamesHub}))),Jx=v.lazy(()=>ya(()=>import("./BombDefusalGame-CIHdH_jx.js"),__vite__mapDeps([18,5,19,11,20,21,22,2,4,7,15,6])).then(u=>({default:u.BombDefusalGame}))),$x=v.lazy(()=>ya(()=>import("./RoboMazeGame-CtonaxKy.js"),__vite__mapDeps([23,5,1,2,24,19,11,13,4,25,26,6,7])).then(u=>({default:u.RoboMazeGame}))),Zx=v.lazy(()=>ya(()=>import("./LogicCircuitsGame-BEoLT9tQ.js"),__vite__mapDeps([27,5,1,2,24,19,11,6,4,13,7,9])).then(u=>({default:u.LogicCircuitsGame}))),ez=v.lazy(()=>ya(()=>import("./BugHunterGame-D_I7cTfC.js"),__vite__mapDeps([28,5,1,2,19,11,16,4,13,7,9])).then(u=>({default:u.BugHunterGame}))),az=v.lazy(()=>ya(()=>import("./DataFactoryGame-B9d3eF6M.js"),__vite__mapDeps([29,5,1,2,19,11,17,4,13,7,9])).then(u=>({default:u.DataFactoryGame}))),nz=v.lazy(()=>ya(()=>import("./TowerDefenseGame-B0XYS0P8.js"),__vite__mapDeps([30,5,1,2,24,19,11,13,21,25,4,14,9,7,6])).then(u=>({default:u.TowerDefenseGame}))),tz=v.lazy(()=>ya(()=>import("./MultiplayerArena-C4XcRhWR.js"),__vite__mapDeps([31,1,2,5,32,8,15,20,6,16,3,33])).then(u=>({default:u.MultiplayerArena}))),iz=v.lazy(()=>ya(()=>import("./SandboxView-B5l_0nml.js"),__vite__mapDeps([34,5,1,2,35,3,11,22,32])).then(u=>({default:u.SandboxView}))),rz=v.lazy(()=>ya(()=>import("./WinFormsStudio-BeCJ3Gns.js"),__vite__mapDeps([36,5,1,2,3,8,22,6,37])).then(u=>({default:u.WinFormsStudio}))),lz=v.lazy(()=>ya(()=>import("./ArduinoStudio-B-ozoToZ.js"),__vite__mapDeps([38,1,2,26,3,6])).then(u=>({default:u.ArduinoStudio}))),sz=v.lazy(()=>ya(()=>import("./GitHubStudioView-CmRf7266.js"),__vite__mapDeps([39,40,32,13,41,8])).then(u=>({default:u.GitHubStudioView}))),oz=v.lazy(()=>ya(()=>import("./ProjectAdvisorView-DxAKtbfN.js"),[]).then(u=>({default:u.ProjectAdvisorView}))),uz=v.lazy(()=>ya(()=>import("./LeaderboardView-Bi8EJoPq.js"),[]).then(u=>({default:u.LeaderboardView}))),dz=v.lazy(()=>ya(()=>import("./AdminPanelView-D7U6DkA5.js"),__vite__mapDeps([42,32,41,3,43,2])).then(u=>({default:u.AdminPanelView}))),cz=v.lazy(()=>ya(()=>import("./SettingsView-VgwmXZ_p.js"),__vite__mapDeps([44,35,4,43,2,40,37])).then(u=>({default:u.SettingsView}))),mz=v.lazy(()=>ya(()=>import("./CommunityView-BEgvP7n3.js"),__vite__mapDeps([45,20,7,8,33,26,4])).then(u=>({default:u.CommunityView}))),yz=v.lazy(()=>ya(()=>import("./DirectMessagesView-BC99hh3F.js"),__vite__mapDeps([46,41,8,33,26])).then(u=>({default:u.DirectMessagesView})));function pz(){const u=v.useMemo(()=>{var H;try{return((H=new URLSearchParams(window.location.search).get("room"))==null?void 0:H.trim().toUpperCase())||null}catch{return null}},[]),[l,s]=v.useState(u?"multiplayer":"home"),d=v.useRef([]),[y,p]=v.useState(!1),[f,A]=v.useState(!1),[B,M]=v.useState(null),[N,h]=v.useState(null),[j,G]=v.useState(0),[fe,ue]=v.useState(0),[E,q]=v.useState(null),U=v.useMemo(()=>{var H;try{return((H=new URLSearchParams(window.location.search).get("invite"))==null?void 0:H.trim())||null}catch{return null}},[]),[L,he]=v.useState(()=>Zr()),[Z,pe]=v.useState(()=>{try{return localStorage.getItem("kodarena_guest_dismissed_v1")==="1"}catch{return!1}}),[I,se]=v.useState(!1),[F,Oe]=v.useState(()=>{const H=Gv();return V.setEnabled(H.soundEnabled),H}),[Ye,Be]=v.useState(()=>{const H=sf();return sh(H),H}),[J,le]=v.useState({announcements:[],quests:[],motd:"",siteName:"KODARENA",siteSubtitle:"Kodlama & Kulüp Platformu",allowRegistration:!0,allowGuest:!0,maintenanceMode:!1,maintenanceMessage:"",xpMultiplier:1,disabledModules:[]});v.useEffect(()=>{Yv(F)},[F]),v.useEffect(()=>{const H=()=>Be(sf()),R=()=>void ph().then(be=>le(be));return R(),window.addEventListener("kodarena:app-settings-changed",H),window.addEventListener("kodarena:club-config-changed",R),()=>{window.removeEventListener("kodarena:app-settings-changed",H),window.removeEventListener("kodarena:club-config-changed",R)}},[]),v.useEffect(()=>{const H=()=>p(!0);return window.addEventListener("kodarena:open-ai-settings",H),()=>window.removeEventListener("kodarena:open-ai-settings",H)},[]),v.useEffect(()=>{if(!(L!=null&&L.username))return;const H=window.setTimeout(()=>{of(F).then(R=>{var be;if(R.sessionExpired&&((be=Zr())==null?void 0:be.token)===L.token&&te(),!!R.ok&&(typeof R.unlockAllMode=="boolean"&&R.unlockAllMode!==F.unlockAllMode&&Oe(ae=>({...ae,unlockAllMode:!!R.unlockAllMode})),R.role&&R.role!==L.role)){const ae={...L,role:R.role};ac(ae),he(ae)}})},900);return()=>window.clearTimeout(H)},[L==null?void 0:L.username,L==null?void 0:L.role,F.xp,F.completedLessons.length,F.solvedChallenges.length,F.skillLevel,F.streak,F.avatar,F.gameHighScores,F.gameStars,F.unlockAllMode]);const je=(H,R)=>{const be={username:H.username,avatar:H.avatar,role:H.role||"member",token:R,loggedInAt:new Date().toISOString()},ae=H.role==="superadmin"?!0:!!H.unlockAllMode;ac(be),he(be),se(!1),pe(!1),Oe(ge=>({...ge,name:H.username,avatar:H.avatar||ge.avatar,skillLevel:H.skillLevel||ge.skillLevel,unlockAllMode:ae})),of(F)},P=()=>{try{localStorage.setItem("kodarena_guest_dismissed_v1","1")}catch{}pe(!0),se(!1),Oe(H=>H.unlockAllMode?{...H,unlockAllMode:!1}:H)},te=()=>{Jv();try{localStorage.removeItem("kodarena_guest_dismissed_v1")}catch{}he(null),pe(!1),se(!0)},X=H=>{Oe(R=>{const be=H(R);return V.setEnabled(be.soundEnabled),be})},ze=v.useRef(l);ze.current=l;const de=v.useCallback(H=>{if(H==="community"&&(G(0),q(R=>R&&!R.isDm?null:R)),H==="dm"&&(ue(0),q(R=>R&&R.isDm?null:R)),H!==ze.current){d.current=[...d.current.slice(-19),ze.current];try{window.history.pushState({kodarenaRoute:H},"")}catch{}s(H)}window.scrollTo({top:0,behavior:"smooth"})},[]),oe=v.useCallback(()=>{if(d.current.length>0){window.history.back();return}if(ze.current!=="home"){s("home");try{window.history.replaceState({kodarenaRoute:"home"},"")}catch{}window.scrollTo({top:0,behavior:"smooth"})}},[]),Ae=I||!L&&!Z,He=(L==null?void 0:L.role)==="superadmin"||(L==null?void 0:L.role)==="admin",b=(L==null?void 0:L.username)??null,D=v.useRef(b);D.current=b;const $=v.useRef(F.name);$.current=F.name;const C=v.useRef(F.soundEnabled);C.current=F.soundEnabled;const Y=v.useRef(null),ie=v.useRef(y);ie.current=y;const _e=v.useRef(f);_e.current=f;const ee=v.useRef(I);ee.current=I;const ce=v.useRef(!!(L||Z));return ce.current=!!(L||Z),v.useEffect(()=>{var R;try{(R=window.history.state)!=null&&R.kodarenaRoute||window.history.replaceState({kodarenaRoute:ze.current},"")}catch{}const H=be=>{var ge;const ae=(ge=be.state)==null?void 0:ge.kodarenaRoute;if(ae){d.current.pop(),s(ae),window.scrollTo({top:0,behavior:"smooth"});return}if(d.current.length>0){const Te=d.current.pop()||"home";s(Te);try{window.history.replaceState({kodarenaRoute:Te},"")}catch{}window.scrollTo({top:0,behavior:"smooth"});return}if(ze.current!=="home"){s("home");try{window.history.replaceState({kodarenaRoute:"home"},"")}catch{}window.scrollTo({top:0,behavior:"smooth"})}};return window.addEventListener("popstate",H),()=>window.removeEventListener("popstate",H)},[]),v.useEffect(()=>{const H=R=>{if(R.key!=="Escape"||R.defaultPrevented)return;if(ie.current){R.preventDefault(),p(!1);return}if(_e.current){R.preventDefault(),A(!1);return}if(ee.current&&ce.current){R.preventDefault(),se(!1);return}const be=document.activeElement;be instanceof HTMLCanvasElement||be!=null&&be.closest("[data-game-canvas]")||be!=null&&be.closest('[role="dialog"]')||ze.current!=="home"&&(R.preventDefault(),oe())};return window.addEventListener("keydown",H),()=>window.removeEventListener("keydown",H)},[oe]),v.useEffect(()=>{Xv(b)},[b]),v.useEffect(()=>{l==="community"?(G(0),q(H=>H&&!H.isDm?null:H)):l==="dm"&&(ue(0),q(H=>H&&H.isDm?null:H))},[l]),v.useEffect(()=>{if(Ae)return;const H=Ks({transports:["websocket","polling"],tryAllTransports:!0,auth:ox}),R=ae=>{const ge=(ae||"").trim().toLowerCase();if(!ge)return!1;const Te=(D.current||"").trim().toLowerCase(),ta=($.current||"").trim().toLowerCase();return!!Te&&ge===Te||!!ta&&ge===ta},be=(ae,ge,Te,ta,Ja,ia)=>{if(ia&&ze.current==="dm"||!ia&&ze.current==="community")return;ia?ue(Za=>Za+1):G(Za=>Za+1),C.current&&V.powerup();const $a=Te.trim(),cn=$a||(ta?`Sesli mesaj${Ja?` (${Math.round(Ja)}sn)`:""}`:"Yeni kod / mesaj"),mn=cn.length>64?`${cn.slice(0,64)}…`:cn;if(q({id:ae,sender:ge,preview:mn,isDm:ia}),Y.current&&window.clearTimeout(Y.current),Y.current=window.setTimeout(()=>{q(null)},7500),typeof window<"u"&&"Notification"in window&&Notification.permission==="granted")try{const Za=new Notification(ia?`@${ge} · Özel Mesaj`:`@${ge} · Kulüp Duyurusu`,{body:mn});Za.onclick=()=>{window.focus(),ia?(h(ge),de("dm")):de("community"),Za.close()}}catch{}};return H.on("club:chat:new",ae=>{ae!=null&&ae.id&&(R(ae.author)||be(ae.id,ae.author,ae.message||"",!!ae.audioData,ae.audioDurationSec,!1))}),H.on("club:dm:new",ae=>{ae!=null&&ae.id&&(R(ae.from)||R(ae.to)&&be(ae.id,ae.from,ae.message||"",!!ae.audioData,ae.audioDurationSec,!0))}),()=>{Y.current&&window.clearTimeout(Y.current),H.disconnect()}},[Ae,de,L==null?void 0:L.token]),Ae?o.jsxs(o.Fragment,{children:[o.jsx(Ix,{invitedBy:U,allowRegistration:J.allowRegistration,allowGuest:J.allowGuest,onAuthenticated:je,onContinueGuest:P,onOpenAiSettings:()=>p(!0)}),o.jsx(bf,{open:y,onClose:()=>p(!1)})]}):J.maintenanceMode&&!He?o.jsx("div",{className:"min-h-screen bg-zemin text-slate-100 flex items-center justify-center p-6",children:o.jsxs("div",{className:"max-w-md w-full rounded-xl border border-slate-800 bg-yuzey p-7 text-center space-y-4",children:[o.jsx("div",{className:"w-11 h-11 rounded-xl bg-slate-800 border border-slate-700 text-amber-300 flex items-center justify-center mx-auto text-xl",children:"🛠️"}),o.jsxs("h1",{className:"text-xl font-semibold text-white",children:[J.siteName||"KODARENA"," Bakım Modunda"]}),o.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:J.maintenanceMessage||"Platform şu anda güncelleniyor. Kısa süre sonra tekrar deneyin!"}),o.jsx("button",{type:"button",onClick:()=>se(!0),className:"inline-flex items-center justify-center px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium cursor-pointer transition-colors",children:"Yönetici Girişi"})]})}):o.jsxs("div",{className:"min-h-screen flex flex-col overflow-x-clip",children:[o.jsx(px,{route:l,onNavigate:de,profile:F,onUpdateProfile:X,onOpenAiSettings:()=>p(!0),onOpenInvite:()=>A(!0),authUsername:(L==null?void 0:L.username)??null,authRole:L==null?void 0:L.role,clubConfig:J,unreadChatCount:j,unreadDmCount:fe,uiTheme:Ye.uiMode,onToggleTheme:()=>{const H=Ye.uiMode==="dark"?"light":"dark",R={...Ye,uiMode:H};Be(R),Vv(R)},onOpenLogin:()=>se(!0),onLogout:te}),E&&(E.isDm&&l!=="dm"||!E.isDm&&l!=="community")&&o.jsx("div",{className:"fixed top-20 left-3 right-3 sm:left-auto sm:right-5 sm:w-[390px] z-50 animate-pop",children:o.jsxs("div",{role:"button",tabIndex:0,onClick:()=>{V.click(),E.isDm?(h(E.sender),de("dm")):de("community")},onKeyDown:H=>{(H.key==="Enter"||H.key===" ")&&(H.preventDefault(),E.isDm?(h(E.sender),de("dm")):de("community"))},className:"w-full text-left flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl border border-slate-700 bg-yuzey hover:border-slate-600 transition-colors cursor-pointer",children:[o.jsxs("div",{className:"flex items-center gap-2.5 min-w-0 flex-1",children:[o.jsx("div",{className:"w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 text-indigo-300 flex items-center justify-center shrink-0",children:E.isDm?o.jsx(Zd,{className:"w-4 h-4"}):o.jsx(Rs,{className:"w-4 h-4"})}),o.jsxs("div",{className:"min-w-0 flex-1 text-xs",children:[o.jsxs("div",{className:"text-slate-100 truncate",children:[o.jsxs("span",{className:"font-semibold text-white",children:["@",E.sender,":"]})," ",o.jsx("span",{className:"text-slate-300",children:E.preview})]}),o.jsx("div",{className:"text-[11px] font-medium text-indigo-400",children:E.isDm?"Özel Mesajı Aç →":"Duyuruyu Aç →"})]})]}),o.jsx("button",{type:"button",onClick:H=>{H.stopPropagation(),q(null)},className:"p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 shrink-0 cursor-pointer","aria-label":"Bildirimi kapat",children:o.jsx(On,{className:"w-4 h-4"})})]})}),o.jsx("main",{className:"flex-1 pb-20",children:o.jsxs(v.Suspense,{fallback:o.jsxs("div",{className:"min-h-[60vh] flex flex-col items-center justify-center gap-2 text-sm text-slate-400",children:[o.jsx("div",{className:"w-7 h-7 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin"}),o.jsx("span",{children:"Modül yükleniyor..."})]}),children:[l==="home"&&o.jsx(Lx,{profile:F,onNavigate:de,onUpdateProfile:X,onOpenAiSettings:()=>p(!0),onOpenInvite:()=>A(!0),onOpenLogin:()=>se(!0),authUsername:(L==null?void 0:L.username)??null,authRole:L==null?void 0:L.role}),l==="academy"&&o.jsx(Xx,{profile:F,onUpdateProfile:X,onNavigate:de,onBack:oe}),l==="practice"&&o.jsx(Qx,{profile:F,onUpdateProfile:X,onBack:oe}),l==="games"&&o.jsx(Wx,{profile:F,onNavigate:de,onUpdateProfile:X,onBack:oe}),l==="winforms"&&o.jsx(rz,{profile:F,onUpdateProfile:X,onBack:oe}),l==="arduino"&&o.jsx(lz,{profile:F,onUpdateProfile:X,onBack:oe}),l==="github"&&o.jsx(sz,{profile:F,onUpdateProfile:X,onBack:oe,onOpenAiSettings:()=>p(!0)}),l==="advisor"&&o.jsx(oz,{profile:F,onNavigate:de,onBack:oe,onOpenAiSettings:()=>p(!0)}),l==="leaderboard"&&o.jsx(uz,{profile:F,loggedInUsername:(L==null?void 0:L.username)??null,onBack:oe,onOpenInvite:()=>A(!0),onDuelUser:H=>{M(H),de("multiplayer")},onMessageUser:H=>{h(H),de("dm")}}),l==="admin"&&o.jsx(dz,{currentUsername:(L==null?void 0:L.username)||"",currentRole:(L==null?void 0:L.role)||"member",onBack:oe}),l==="settings"&&o.jsx(cz,{profile:F,onUpdateProfile:X,onNavigate:de,onBack:oe,onOpenAiSettings:()=>p(!0),onOpenInvite:()=>A(!0),authUsername:(L==null?void 0:L.username)??null,authRole:L==null?void 0:L.role,onOpenLogin:()=>se(!0),onLogout:te}),l==="community"&&o.jsx(mz,{profile:F,authUsername:(L==null?void 0:L.username)??null,authRole:L==null?void 0:L.role,initialDmTarget:N,onBack:oe,onOpenDm:H=>{H&&h(H),de("dm")}}),l==="dm"&&o.jsx(yz,{profile:F,authUsername:(L==null?void 0:L.username)??null,initialDmTarget:N,onBack:oe}),l.startsWith("game-")&&o.jsxs("div",{className:"koyu-alan bg-zemin",children:[l==="game-bomb"&&o.jsx(Jx,{profile:F,onUpdateProfile:X,onBack:oe}),l==="game-robo"&&o.jsx($x,{profile:F,onUpdateProfile:X,onBack:oe}),l==="game-circuits"&&o.jsx(Zx,{profile:F,onUpdateProfile:X,onBack:oe}),l==="game-bugs"&&o.jsx(ez,{profile:F,onUpdateProfile:X,onBack:oe}),l==="game-factory"&&o.jsx(az,{profile:F,onUpdateProfile:X,onBack:oe}),l==="game-tower"&&o.jsx(nz,{profile:F,onUpdateProfile:X,onBack:oe})]}),l==="multiplayer"&&o.jsxs("div",{className:"space-y-2",children:[o.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 pt-5",children:o.jsx(qx,{title:"Çok Oyunculu Arena",subtitle:"Arkadaşını davet et, canlı odada yarış ya da tek başına botlara meydan oku. 5 mod var.",onBack:oe,aiQuestion:"Çok Oyunculu Arenadaki modlar nasıl oynanır ve başlangıç seviyesinde hangi modu seçmeliyim?",aiTopic:"Çok Oyunculu Arena",rightSlot:o.jsx("button",{type:"button",onClick:()=>{V.click(),A(!0)},className:"inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors cursor-pointer",children:"Arkadaş Davet Et"})})}),o.jsx(tz,{profile:F,onUpdateProfile:X,initialRoomCode:u,duelTarget:B,onClearDuelTarget:()=>M(null)})]}),l==="sandbox"&&o.jsx(iz,{profile:F,onUpdateProfile:X,onNavigate:de,onBack:oe})]})}),o.jsx(bf,{open:y,onClose:()=>p(!1)}),o.jsx(Fx,{open:f,username:(L==null?void 0:L.username)||F.name,onClose:()=>A(!1)}),Ye.showMascot&&o.jsx(Vx,{route:l,profile:F,onUpdateProfile:X,onOpenAiSettings:()=>p(!0)})]})}vb.createRoot(document.getElementById("root")).render(o.jsx(xf.StrictMode,{children:o.jsx(pz,{})}));export{kc as $,Rf as A,Hf as B,Ds as C,U1 as D,kf as E,q1 as F,qx as G,Qf as H,Pf as I,$d as J,R1 as K,$n as L,cv as M,gh as N,Xz as O,fv as P,wx as Q,xf as R,pc as S,eh as T,kh as U,Uf as V,Av as W,On as X,Fz as Y,Iz as Z,Pz as _,$r as a,$f as a0,Ks as a1,nv as a2,qz as a3,Hv as a4,xv as a5,fz as a6,Hz as a7,pv as a8,lv as a9,Cz as aA,Bz as aB,Ez as aC,sf as aD,Qi as aE,ph as aF,th as aG,Jf as aH,Zt as aI,Qv as aJ,tf as aK,rf as aL,yc as aM,Hs as aN,Xf as aO,Nd as aP,Vv as aQ,Tz as aR,Rz as aS,Uz as aT,Gz as aU,Yz as aV,ox as aW,Vz as aX,T1 as aY,wt as aa,jt as ab,Ff as ac,bc as ad,Yf as ae,yh as af,Zd as ag,of as ah,Lz as ai,hz as aj,Rs as ak,Mz as al,Dz as am,_z as an,wz as ao,jz as ap,Nz as aq,Oz as ar,Sz as as,gz as at,Kz as au,zz as av,bz as aw,vz as ax,xz as ay,Az as az,af as b,ye as c,x1 as d,Wf as e,Gf as f,kx as g,cc as h,Jd as i,o as j,hf as k,Lv as l,Jr as m,gc as n,Zf as o,Vf as p,mc as q,v as r,V as s,ec as t,J1 as u,Us as v,Z1 as w,Td as x,ah as y,Bd as z};
