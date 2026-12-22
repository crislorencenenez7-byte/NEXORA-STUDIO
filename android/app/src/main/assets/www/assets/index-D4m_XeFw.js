(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const h of u.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var Vd={exports:{}},El={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xv;function Eb(){if(Xv)return El;Xv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,u){var h=null;if(u!==void 0&&(h=""+u),l.key!==void 0&&(h=""+l.key),"key"in l){u={};for(var d in l)d!=="key"&&(u[d]=l[d])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:u}}return El.Fragment=e,El.jsx=i,El.jsxs=i,El}var Yv;function bb(){return Yv||(Yv=1,Vd.exports=Eb()),Vd.exports}var N=bb(),kd={exports:{}},he={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wv;function Tb(){if(Wv)return he;Wv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),E=Symbol.iterator;function b(D){return D===null||typeof D!="object"?null:(D=E&&D[E]||D["@@iterator"],typeof D=="function"?D:null)}var L={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,y={};function T(D,at,Mt){this.props=D,this.context=at,this.refs=y,this.updater=Mt||L}T.prototype.isReactComponent={},T.prototype.setState=function(D,at){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,at,"setState")},T.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function P(){}P.prototype=T.prototype;function U(D,at,Mt){this.props=D,this.context=at,this.refs=y,this.updater=Mt||L}var F=U.prototype=new P;F.constructor=U,S(F,T.prototype),F.isPureReactComponent=!0;var O=Array.isArray;function M(){}var C={H:null,A:null,T:null,S:null},Y=Object.prototype.hasOwnProperty;function B(D,at,Mt){var Ct=Mt.ref;return{$$typeof:o,type:D,key:at,ref:Ct!==void 0?Ct:null,props:Mt}}function j(D,at){return B(D.type,at,D.props)}function W(D){return typeof D=="object"&&D!==null&&D.$$typeof===o}function ct(D){var at={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(Mt){return at[Mt]})}var X=/\/+/g;function it(D,at){return typeof D=="object"&&D!==null&&D.key!=null?ct(""+D.key):at.toString(36)}function Z(D){switch(D.status){case"fulfilled":return D.value;case"rejected":throw D.reason;default:switch(typeof D.status=="string"?D.then(M,M):(D.status="pending",D.then(function(at){D.status==="pending"&&(D.status="fulfilled",D.value=at)},function(at){D.status==="pending"&&(D.status="rejected",D.reason=at)})),D.status){case"fulfilled":return D.value;case"rejected":throw D.reason}}throw D}function q(D,at,Mt,Ct,Nt){var qt=typeof D;(qt==="undefined"||qt==="boolean")&&(D=null);var ie=!1;if(D===null)ie=!0;else switch(qt){case"bigint":case"string":case"number":ie=!0;break;case"object":switch(D.$$typeof){case o:case e:ie=!0;break;case x:return ie=D._init,q(ie(D._payload),at,Mt,Ct,Nt)}}if(ie)return Nt=Nt(D),ie=Ct===""?"."+it(D,0):Ct,O(Nt)?(Mt="",ie!=null&&(Mt=ie.replace(X,"$&/")+"/"),q(Nt,at,Mt,"",function(pe){return pe})):Nt!=null&&(W(Nt)&&(Nt=j(Nt,Mt+(Nt.key==null||D&&D.key===Nt.key?"":(""+Nt.key).replace(X,"$&/")+"/")+ie)),at.push(Nt)),1;ie=0;var wt=Ct===""?".":Ct+":";if(O(D))for(var Ht=0;Ht<D.length;Ht++)Ct=D[Ht],qt=wt+it(Ct,Ht),ie+=q(Ct,at,Mt,qt,Nt);else if(Ht=b(D),typeof Ht=="function")for(D=Ht.call(D),Ht=0;!(Ct=D.next()).done;)Ct=Ct.value,qt=wt+it(Ct,Ht++),ie+=q(Ct,at,Mt,qt,Nt);else if(qt==="object"){if(typeof D.then=="function")return q(Z(D),at,Mt,Ct,Nt);throw at=String(D),Error("Objects are not valid as a React child (found: "+(at==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":at)+"). If you meant to render a collection of children, use an array instead.")}return ie}function ht(D,at,Mt){if(D==null)return D;var Ct=[],Nt=0;return q(D,Ct,"","",function(qt){return at.call(Mt,qt,Nt++)}),Ct}function et(D){if(D._status===-1){var at=D._result,Mt=at();Mt.then(function(Ct){(D._status===0||D._status===-1)&&(D._status=1,D._result=Ct,Mt.status===void 0&&(Mt.status="fulfilled",Mt.value=Ct))},function(Ct){(D._status===0||D._status===-1)&&(D._status=2,D._result=Ct,Mt.status===void 0&&(Mt.status="rejected",Mt.reason=Ct))}),D._status===-1&&(D._status=0,D._result=Mt)}if(D._status===1)return D._result.default;throw D._result}var gt=typeof reportError=="function"?reportError:function(D){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var at=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof D=="object"&&D!==null&&typeof D.message=="string"?String(D.message):String(D),error:D});if(!window.dispatchEvent(at))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",D);return}console.error(D)};function Et(D){var at=C.T,Mt={};Mt.types=at!==null?at.types:null,C.T=Mt;try{var Ct=D(),Nt=C.S;Nt!==null&&Nt(Mt,Ct),typeof Ct=="object"&&Ct!==null&&typeof Ct.then=="function"&&Ct.then(M,gt)}catch(qt){gt(qt)}finally{at!==null&&Mt.types!==null&&(at.types=Mt.types),C.T=at}}function It(D){var at=C.T;if(at!==null){var Mt=at.types;Mt===null?at.types=[D]:Mt.indexOf(D)===-1&&Mt.push(D)}else Et(It.bind(null,D))}var Ot={map:ht,forEach:function(D,at,Mt){ht(D,function(){at.apply(this,arguments)},Mt)},count:function(D){var at=0;return ht(D,function(){at++}),at},toArray:function(D){return ht(D,function(at){return at})||[]},only:function(D){if(!W(D))throw Error("React.Children.only expected to receive a single React element child.");return D}};return he.Activity=_,he.Children=Ot,he.Component=T,he.Fragment=i,he.Profiler=l,he.PureComponent=U,he.StrictMode=s,he.Suspense=p,he.ViewTransition=v,he.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,he.__COMPILER_RUNTIME={__proto__:null,c:function(D){return C.H.useMemoCache(D)}},he.addTransitionType=It,he.cache=function(D){return function(){return D.apply(null,arguments)}},he.cacheSignal=function(){return null},he.cloneElement=function(D,at,Mt){if(D==null)throw Error("The argument must be a React element, but you passed "+D+".");var Ct=S({},D.props),Nt=D.key;if(at!=null)for(qt in at.key!==void 0&&(Nt=""+at.key),at)!Y.call(at,qt)||qt==="key"||qt==="__self"||qt==="__source"||qt==="ref"&&at.ref===void 0||(Ct[qt]=at[qt]);var qt=arguments.length-2;if(qt===1)Ct.children=Mt;else if(1<qt){for(var ie=Array(qt),wt=0;wt<qt;wt++)ie[wt]=arguments[wt+2];Ct.children=ie}return B(D.type,Nt,Ct)},he.createContext=function(D){return D={$$typeof:h,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null},D.Provider=D,D.Consumer={$$typeof:u,_context:D},D},he.createElement=function(D,at,Mt){var Ct,Nt={},qt=null;if(at!=null)for(Ct in at.key!==void 0&&(qt=""+at.key),at)Y.call(at,Ct)&&Ct!=="key"&&Ct!=="__self"&&Ct!=="__source"&&(Nt[Ct]=at[Ct]);var ie=arguments.length-2;if(ie===1)Nt.children=Mt;else if(1<ie){for(var wt=Array(ie),Ht=0;Ht<ie;Ht++)wt[Ht]=arguments[Ht+2];Nt.children=wt}if(D&&D.defaultProps)for(Ct in ie=D.defaultProps,ie)Nt[Ct]===void 0&&(Nt[Ct]=ie[Ct]);return B(D,qt,Nt)},he.createRef=function(){return{current:null}},he.forwardRef=function(D){return{$$typeof:d,render:D}},he.isValidElement=W,he.lazy=function(D){return{$$typeof:x,_payload:{_status:-1,_result:D},_init:et}},he.memo=function(D,at){return{$$typeof:m,type:D,compare:at===void 0?null:at}},he.startTransition=Et,he.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},he.use=function(D){return C.H.use(D)},he.useActionState=function(D,at,Mt){return C.H.useActionState(D,at,Mt)},he.useCallback=function(D,at){return C.H.useCallback(D,at)},he.useContext=function(D){return C.H.useContext(D)},he.useDebugValue=function(){},he.useDeferredValue=function(D,at){return C.H.useDeferredValue(D,at)},he.useEffect=function(D,at){return C.H.useEffect(D,at)},he.useEffectEvent=function(D){return C.H.useEffectEvent(D)},he.useId=function(){return C.H.useId()},he.useImperativeHandle=function(D,at,Mt){return C.H.useImperativeHandle(D,at,Mt)},he.useInsertionEffect=function(D,at){return C.H.useInsertionEffect(D,at)},he.useLayoutEffect=function(D,at){return C.H.useLayoutEffect(D,at)},he.useMemo=function(D,at){return C.H.useMemo(D,at)},he.useOptimistic=function(D,at){return C.H.useOptimistic(D,at)},he.useReducer=function(D,at,Mt){return C.H.useReducer(D,at,Mt)},he.useRef=function(D){return C.H.useRef(D)},he.useState=function(D){return C.H.useState(D)},he.useSyncExternalStore=function(D,at,Mt){return C.H.useSyncExternalStore(D,at,Mt)},he.useTransition=function(){return C.H.useTransition()},he.version="19.3.1",he}var qv;function xm(){return qv||(qv=1,kd.exports=Tb()),kd.exports}var Xt=xm(),Xd={exports:{}},bl={},Yd={exports:{}},Wd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jv;function Ab(){return jv||(jv=1,(function(o){function e(Z,q){var ht=Z.length;Z.push(q);t:for(;0<ht;){var et=ht-1>>>1,gt=Z[et];if(0<l(gt,q))Z[et]=q,Z[ht]=gt,ht=et;else break t}}function i(Z){return Z.length===0?null:Z[0]}function s(Z){if(Z.length===0)return null;var q=Z[0],ht=Z.pop();if(ht!==q){Z[0]=ht;t:for(var et=0,gt=Z.length,Et=gt>>>1;et<Et;){var It=2*(et+1)-1,Ot=Z[It],D=It+1,at=Z[D];if(0>l(Ot,ht))D<gt&&0>l(at,Ot)?(Z[et]=at,Z[D]=ht,et=D):(Z[et]=Ot,Z[It]=ht,et=It);else if(D<gt&&0>l(at,ht))Z[et]=at,Z[D]=ht,et=D;else break t}}return q}function l(Z,q){var ht=Z.sortIndex-q.sortIndex;return ht!==0?ht:Z.id-q.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],m=[],x=1,_=null,v=3,E=!1,b=!1,L=!1,S=!1,y=typeof setTimeout=="function"?setTimeout:null,T=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function U(Z){for(var q=i(m);q!==null;){if(q.callback===null)s(m);else if(q.startTime<=Z)s(m),q.sortIndex=q.expirationTime,e(p,q);else break;q=i(m)}}function F(Z){if(L=!1,U(Z),!b)if(i(p)!==null)b=!0,O||(O=!0,W());else{var q=i(m);q!==null&&it(F,q.startTime-Z)}}var O=!1,M=-1,C=5,Y=-1;function B(){return S?!0:!(o.unstable_now()-Y<C)}function j(){if(S=!1,O){var Z=o.unstable_now();Y=Z;var q=!0;try{t:{b=!1,L&&(L=!1,T(M),M=-1),E=!0;var ht=v;try{e:{for(U(Z),_=i(p);_!==null&&!(_.expirationTime>Z&&B());){var et=_.callback;if(typeof et=="function"){_.callback=null,v=_.priorityLevel;var gt=et(_.expirationTime<=Z);if(Z=o.unstable_now(),typeof gt=="function"){_.callback=gt,U(Z),q=!0;break e}_===i(p)&&s(p),U(Z)}else s(p);_=i(p)}if(_!==null)q=!0;else{var Et=i(m);Et!==null&&it(F,Et.startTime-Z),q=!1}}break t}finally{_=null,v=ht,E=!1}q=void 0}}finally{q?W():O=!1}}}var W;if(typeof P=="function")W=function(){P(j)};else if(typeof MessageChannel<"u"){var ct=new MessageChannel,X=ct.port2;ct.port1.onmessage=j,W=function(){X.postMessage(null)}}else W=function(){y(j,0)};function it(Z,q){M=y(function(){Z(o.unstable_now())},q)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Z){Z.callback=null},o.unstable_forceFrameRate=function(Z){0>Z||125<Z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<Z?Math.floor(1e3/Z):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(Z){switch(v){case 1:case 2:case 3:var q=3;break;default:q=v}var ht=v;v=q;try{return Z()}finally{v=ht}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(Z,q){switch(Z){case 1:case 2:case 3:case 4:case 5:break;default:Z=3}var ht=v;v=Z;try{return q()}finally{v=ht}},o.unstable_scheduleCallback=function(Z,q,ht){var et=o.unstable_now();switch(typeof ht=="object"&&ht!==null?(ht=ht.delay,ht=typeof ht=="number"&&0<ht?et+ht:et):ht=et,Z){case 1:var gt=-1;break;case 2:gt=250;break;case 5:gt=1073741823;break;case 4:gt=1e4;break;default:gt=5e3}return gt=ht+gt,Z={id:x++,callback:q,priorityLevel:Z,startTime:ht,expirationTime:gt,sortIndex:-1},ht>et?(Z.sortIndex=ht,e(m,Z),i(p)===null&&Z===i(m)&&(L?(T(M),M=-1):L=!0,it(F,ht-et))):(Z.sortIndex=gt,e(p,Z),b||E||(b=!0,O||(O=!0,W()))),Z},o.unstable_shouldYield=B,o.unstable_wrapCallback=function(Z){var q=v;return function(){var ht=v;v=q;try{return Z.apply(this,arguments)}finally{v=ht}}}})(Wd)),Wd}var Zv;function Rb(){return Zv||(Zv=1,Yd.exports=Ab()),Yd.exports}var qd={exports:{}},Kn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kv;function wb(){if(Kv)return Kn;Kv=1;var o=xm();function e(x){var _="https://react.dev/errors/"+x;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)_+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+x+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(x,_,v){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:E==null?null:E===h?h:""+E,children:x,containerInfo:_,implementation:v}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(x,_){if(x==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return Kn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Kn.browser=function(x){return{$$typeof:u,_reason:x}},Kn.createPortal=function(x,_){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(e(299));return d(x,_,null,v)},Kn.flushSync=function(x){var _=p.T,v=s.p;try{if(p.T=null,s.p=2,x)return x()}finally{p.T=_,s.p=v,s.d.f()}},Kn.preconnect=function(x,_){typeof x=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,s.d.C(x,_))},Kn.prefetchDNS=function(x){typeof x=="string"&&s.d.D(x)},Kn.preinit=function(x,_){if(typeof x=="string"&&_&&typeof _.as=="string"){var v=_.as,E=m(v,_.crossOrigin),b=typeof _.integrity=="string"?_.integrity:void 0,L=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;v==="style"?s.d.S(x,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:E,integrity:b,fetchPriority:L}):v==="script"&&s.d.X(x,{crossOrigin:E,integrity:b,fetchPriority:L,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},Kn.preinitModule=function(x,_){if(typeof x=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var v=m(_.as,_.crossOrigin);s.d.M(x,{crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&s.d.M(x)},Kn.preload=function(x,_){if(typeof x=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var v=_.as,E=m(v,_.crossOrigin);s.d.L(x,v,{crossOrigin:E,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},Kn.preloadModule=function(x,_){if(typeof x=="string")if(_){var v=m(_.as,_.crossOrigin);s.d.m(x,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else s.d.m(x)},Kn.requestFormReset=function(x){s.d.r(x)},Kn.unstable_batchedUpdates=function(x,_){return x(_)},Kn.useFormState=function(x,_,v){return p.H.useFormState(x,_,v)},Kn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Kn.version="19.3.1",Kn}var Qv;function Cb(){if(Qv)return qd.exports;Qv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),qd.exports=wb(),qd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jv;function Nb(){if(Jv)return bl;Jv=1;var o=Rb(),e=xm(),i=Cb();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(u(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return p(c),t;if(f===r)return p(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=f;else{for(var g=!1,R=c.child;R;){if(R===a){g=!0,a=c,r=f;break}if(R===r){g=!0,r=c,a=f;break}R=R.sibling}if(!g){for(R=f.child;R;){if(R===a){g=!0,a=f,r=c;break}if(R===r){g=!0,r=f,a=c;break}R=R.sibling}if(!g)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function x(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=x(t),n!==null)return n;t=t.sibling}return null}function _(t,n,a,r,c,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&_(t.child,n,a,r,c,f))return!0;t=t.sibling}return!1}function v(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function E(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],a=v(t);return a===null||L(n,t,a.child,{foundSelf:!1}),n}function L(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&L(t,n,a.child,r))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,T=null;function P(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function U(t,n,a){return t===a?(T=t,!1):t===n?(T!==null&&(y=t),!0):!1}function F(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function O(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var f=n;f;f=a(f))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var M=Object.assign,C=Symbol.for("react.element"),Y=Symbol.for("react.transitional.element"),B=Symbol.for("react.portal"),j=Symbol.for("react.fragment"),W=Symbol.for("react.strict_mode"),ct=Symbol.for("react.profiler"),X=Symbol.for("react.consumer"),it=Symbol.for("react.context"),Z=Symbol.for("react.forward_ref"),q=Symbol.for("react.suspense"),ht=Symbol.for("react.suspense_list"),et=Symbol.for("react.memo"),gt=Symbol.for("react.lazy"),Et=Symbol.for("react.activity"),It=Symbol.for("react.legacy_hidden"),Ot=Symbol.for("react.memo_cache_sentinel"),D=Symbol.for("react.view_transition"),at=Symbol.for("react.recoverable"),Mt=Symbol.iterator;function Ct(t){return t===null||typeof t!="object"?null:(t=Mt&&t[Mt]||t["@@iterator"],typeof t=="function"?t:null)}var Nt=Symbol.for("react.client.reference");function qt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Nt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case j:return"Fragment";case ct:return"Profiler";case W:return"StrictMode";case q:return"Suspense";case ht:return"SuspenseList";case Et:return"Activity";case D:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case B:return"Portal";case it:return t.displayName||"Context";case X:return(t._context.displayName||"Context")+".Consumer";case Z:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case et:return n=t.displayName||null,n!==null?n:qt(t.type)||"Memo";case gt:n=t._payload,t=t._init;try{return qt(t(n))}catch{}}return null}var ie=Array.isArray,wt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ht=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,pe={pending:!1,data:null,method:null,action:null},me=[],rn=-1;function Oe(t){return{current:t}}function Pe(t){0>rn||(t.current=me[rn],me[rn]=null,rn--)}function re(t,n){rn++,me[rn]=t.current,t.current=n}var hn=Oe(null),Xe=Oe(null),dn=Oe(null),Mn=Oe(null);function Dn(t,n){switch(re(dn,n),re(Xe,t),re(hn,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?$_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=$_(n),t=tv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Pe(hn),re(hn,t)}function $(){Pe(hn),Pe(Xe),Pe(dn)}function zn(t){var n=t.memoizedState;n!==null&&(so._currentValue=n.memoizedState,re(Mn,t)),n=hn.current;var a=tv(n,t.type);n!==a&&(re(Xe,t),re(hn,a))}function Fe(t){Xe.current===t&&(Pe(hn),Pe(Xe)),Mn.current===t&&(Pe(Mn),so._currentValue=pe)}var Ye,Vt;function We(t){if(Ye===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Ye=n&&n[1]||"",Vt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ye+t+Vt}var ne=!1;function ee(t,n){if(!t||ne)return"";ne=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var Rt=function(){throw Error()};if(Object.defineProperty(Rt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Rt,[])}catch(Wt){var tt=Wt}Reflect.construct(t,[],Rt)}else{try{Rt.call()}catch(Wt){tt=Wt}Rt=!1;try{var pt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Rt=!0,new t}finally{Rt&&(pt!==void 0?Object.defineProperty(t.prototype,"props",pt):delete t.prototype.props)}}}else{try{throw Error()}catch(Wt){tt=Wt}(Rt=t())&&typeof Rt.catch=="function"&&Rt.catch(function(){})}}catch(Wt){if(Wt&&tt&&typeof Wt.stack=="string")return[Wt.stack,tt.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),g=f[0],R=f[1];if(g&&R){var G=g.split(`
`),st=R.split(`
`);for(c=r=0;r<G.length&&!G[r].includes("DetermineComponentFrameRoot");)r++;for(;c<st.length&&!st[c].includes("DetermineComponentFrameRoot");)c++;if(r===G.length||c===st.length)for(r=G.length-1,c=st.length-1;1<=r&&0<=c&&G[r]!==st[c];)c--;for(;1<=r&&0<=c;r--,c--)if(G[r]!==st[c]){if(r!==1||c!==1)do if(r--,c--,0>c||G[r]!==st[c]){var mt=`
`+G[r].replace(" at new "," at ");return t.displayName&&mt.includes("<anonymous>")&&(mt=mt.replace("<anonymous>",t.displayName)),mt}while(1<=r&&0<=c);break}}}finally{ne=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?We(a):""}function z(t,n){switch(t.tag){case 26:case 27:case 5:return We(t.type);case 16:return We("Lazy");case 13:return t.child!==n&&n!==null?We("Suspense Fallback"):We("Suspense");case 19:return We("SuspenseList");case 0:case 15:return ee(t.type,!1);case 11:return ee(t.type.render,!1);case 1:return ee(t.type,!0);case 31:return We("Activity");case 30:return We("ViewTransition");default:return""}}function A(t){try{var n="",a=null;do n+=z(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ot=Object.prototype.hasOwnProperty,Lt=o.unstable_scheduleCallback,bt=o.unstable_cancelCallback,Pt=o.unstable_shouldYield,Gt=o.unstable_requestPaint,vt=o.unstable_now,St=o.unstable_getCurrentPriorityLevel,zt=o.unstable_ImmediatePriority,k=o.unstable_UserBlockingPriority,yt=o.unstable_NormalPriority,xt=o.unstable_LowPriority,I=o.unstable_IdlePriority,H=o.log,V=o.unstable_setDisableYieldValue,rt=null,Tt=null;function lt(t){if(typeof H=="function"&&V(t),Tt&&typeof Tt.setStrictMode=="function")try{Tt.setStrictMode(rt,t)}catch{}}var Dt=Math.clz32?Math.clz32:De,ae=Math.log,Ut=Math.LN2;function De(t){return t>>>=0,t===0?32:31-(ae(t)/Ut|0)|0}var tn=256,$n=262144,ca=4194304;function fi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ua(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,f=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var R=r&134217727;return R!==0?(r=R&~f,r!==0?c=fi(r):(g&=R,g!==0?c=fi(g):a||(a=R&~t,a!==0&&(c=fi(a))))):(R=r&~f,R!==0?c=fi(R):g!==0?c=fi(g):a||(a=r&~t,a!==0&&(c=fi(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function ji(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function ss(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Dt(a),c=1<<r;n|=t[r],a&=~c}return n}function Zi(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function La(){var t=ca;return ca<<=1,(ca&62914560)===0&&(ca=4194304),t}function rs(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function be(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function we(t,n,a,r,c,f){var g=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var R=t.entanglements,G=t.expirationTimes,st=t.hiddenUpdates;for(a=g&~a;0<a;){var mt=31-Dt(a),Rt=1<<mt;R[mt]=0,G[mt]=-1;var tt=st[mt];if(tt!==null)for(st[mt]=null,mt=0;mt<tt.length;mt++){var pt=tt[mt];pt!==null&&(pt.lane&=-536870913)}a&=~Rt}r!==0&&ii(t,r,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(g&~n))}function ii(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Dt(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function Ui(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Dt(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function Oi(t,n){var a=n&-n;return a=(a&42)!==0?1:Ua(a),(a&(t.suspendedLanes|n))!==0?0:a}function Ua(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function yi(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Oa(){var t=Ht.p;return t!==0?t:(t=window.event,t===void 0?32:zv(t.type))}function $l(t,n){var a=Ht.p;try{return Ht.p=t,n()}finally{Ht.p=a}}var Ki=Math.random().toString(36).slice(2),Ln="__reactFiber$"+Ki,Xn="__reactProps$"+Ki,w="__reactContainer$"+Ki,K="__reactEvents$"+Ki,_t="__reactListeners$"+Ki,ft="__reactHandles$"+Ki,dt="__reactResources$"+Ki,Ft="__reactMarker$"+Ki,Zt="__reactLoad$"+Ki;function Bt(t){delete t[Ln],delete t[Xn],delete t[_t],delete t[ft]}function Yt(t){var n;if(n=t[Ln])return n;for(var a=t.parentNode;a;){if(n=a[w]||a[Ln]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=_v(t);t!==null;){if(a=t[Ln])return a;t=_v(t)}return n}t=a,a=t.parentNode}return null}function Jt(t){if(t=t[Ln]||t[w]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function oe(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function ge(t){var n=t[dt];return n||(n=t[dt]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function kt(t){t[Ft]=!0}function ye(t){t[Zt]=void 0}var pn=new Set,je={};function Le(t,n){mn(t,n),mn(t+"Capture",n)}function mn(t,n){for(je[t]=n,t=0;t<n.length;t++)pn.add(n[t])}var $t=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Fn={},Ie={};function Pa(t){return ot.call(Ie,t)?!0:ot.call(Fn,t)?!1:$t.test(t)?Ie[t]=!0:(Fn[t]=!0,!1)}var ue=!1;function Ys(){var t=ue;return ue=!1,t}function Mi(t,n,a){if(Pa(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Pi(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function _e(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function He(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function hi(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function cn(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(g){a=""+g,f.call(this,g)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function vn(t){if(!t._valueTracker){var n=hi(t)?"checked":"value";t._valueTracker=cn(t,n,""+t[n])}}function Ii(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=hi(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var tc=/[\n"\\]/g;function zi(t){return t.replace(tc,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function xf(t,n,a,r,c,f,g,R){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+He(n)):t.value!==""+He(n)&&(t.value=""+He(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?Sf(t,He(t.value)):Sf(t,He(n)):a!=null?Sf(t,He(a)):r!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),R!=null&&typeof R!="function"&&typeof R!="symbol"&&typeof R!="boolean"?t.name=""+He(R):t.removeAttribute("name")}function Vm(t,n,a,r,c,f,g,R){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){vn(t);return}a=a!=null?""+He(a):"",n=n!=null?""+He(n):a,R||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=R?t.checked:!!r,t.defaultChecked=!!r,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),vn(t)}function Sf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function Er(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+He(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function km(t,n,a){if(n!=null&&(n=""+He(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+He(a):""}function Xm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(ie(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=He(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),vn(t)}function br(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Yy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ym(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Yy.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Wm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",ue=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(Ym(t,c,r),ue=!0)}else for(var f in n)n.hasOwnProperty(f)&&Ym(t,f,n[f])}function yf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Wy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),qy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ec(t){return qy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function fa(){}var Mf=null;function Ef(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Tr=null,Ar=null;function qm(t){var n=Jt(t);if(n&&(t=n.stateNode)){var a=t[Xn]||null;t:switch(t=n.stateNode,n.type){case"input":if(xf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+zi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[Xn]||null;if(!c)throw Error(s(90));xf(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Ii(r)}break t;case"textarea":km(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Er(t,!!a.multiple,n,!1)}}}var bf=!1;function jm(t,n,a){if(bf)return t(n,a);bf=!0;try{var r=t(n);return r}finally{if(bf=!1,(Tr!==null||Ar!==null)&&(eu(),Tr&&(n=Tr,t=Ar,Ar=Tr=null,qm(n),t)))for(n=0;n<t.length;n++)qm(t[n])}}function Po(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Xn]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Ia=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Tf=!1;if(Ia)try{var Io={};Object.defineProperty(Io,"passive",{get:function(){Tf=!0}}),window.addEventListener("test",Io,Io),window.removeEventListener("test",Io,Io)}catch{Tf=!1}var os=null,Af=null,nc=null;function Zm(){if(nc)return nc;var t,n=Af,a=n.length,r,c="value"in os?os.value:os.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var g=a-t;for(r=1;r<=g&&n[a-r]===c[f-r];r++);return nc=c.slice(t,1<r?1-r:void 0)}function ic(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function ac(){return!0}function Km(){return!1}function ai(t){function n(a,r,c,f,g){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=f,this.target=g,this.currentTarget=null;for(var R in t)t.hasOwnProperty(R)&&(a=t[R],this[R]=a?a(f):f[R]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?ac:Km,this.isPropagationStopped=Km,this}return M(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=ac)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=ac)},persist:function(){},isPersistent:ac}),n}var ls={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},sc=ai(ls),zo=M({},ls,{view:0,detail:0}),jy=ai(zo),Rf,wf,Fo,rc=M({},zo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Nf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Fo&&(Fo&&t.type==="mousemove"?(Rf=t.screenX-Fo.screenX,wf=t.screenY-Fo.screenY):wf=Rf=0,Fo=t),Rf)},movementY:function(t){return"movementY"in t?t.movementY:wf}}),Qm=ai(rc),Zy=M({},rc,{dataTransfer:0}),Ky=ai(Zy),Qy=M({},zo,{relatedTarget:0}),Cf=ai(Qy),Jy=M({},ls,{animationName:0,elapsedTime:0,pseudoElement:0}),$y=ai(Jy),tM=M({},ls,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),eM=ai(tM),nM=M({},ls,{data:0}),Jm=ai(nM),iM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},aM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},sM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function rM(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=sM[t])?!!n[t]:!1}function Nf(){return rM}var oM=M({},zo,{key:function(t){if(t.key){var n=iM[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=ic(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?aM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Nf,charCode:function(t){return t.type==="keypress"?ic(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ic(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),lM=ai(oM),cM=M({},rc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),$m=ai(cM),uM=M({},ls,{submitter:0}),fM=ai(uM),hM=M({},zo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Nf}),dM=ai(hM),pM=M({},ls,{propertyName:0,elapsedTime:0,pseudoElement:0}),mM=ai(pM),gM=M({},rc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),_M=ai(gM),vM=M({},ls,{newState:0,oldState:0,source:0}),xM=ai(vM),SM=[9,13,27,32],Df=Ia&&"CompositionEvent"in window,Bo=null;Ia&&"documentMode"in document&&(Bo=document.documentMode);var yM=Ia&&"TextEvent"in window&&!Bo,t0=Ia&&(!Df||Bo&&8<Bo&&11>=Bo),e0=" ",n0=!1;function i0(t,n){switch(t){case"keyup":return SM.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function a0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Rr=!1;function MM(t,n){switch(t){case"compositionend":return a0(n);case"keypress":return n.which!==32?null:(n0=!0,e0);case"textInput":return t=n.data,t===e0&&n0?null:t;default:return null}}function EM(t,n){if(Rr)return t==="compositionend"||!Df&&i0(t,n)?(t=Zm(),nc=Af=os=null,Rr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return t0&&n.locale!=="ko"?null:n.data;default:return null}}var bM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function s0(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!bM[t.type]:n==="textarea"}function r0(t,n,a,r){Tr?Ar?Ar.push(r):Ar=[r]:Tr=r,n=ou(n,"onChange"),0<n.length&&(a=new sc("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Ho=null,Go=null;function TM(t){q_(t,0)}function oc(t){var n=oe(t);if(Ii(n))return t}function o0(t,n){if(t==="change")return n}var l0=!1;if(Ia){var Lf;if(Ia){var Uf="oninput"in document;if(!Uf){var c0=document.createElement("div");c0.setAttribute("oninput","return;"),Uf=typeof c0.oninput=="function"}Lf=Uf}else Lf=!1;l0=Lf&&(!document.documentMode||9<document.documentMode)}function u0(){Ho&&(Ho.detachEvent("onpropertychange",f0),Go=Ho=null)}function f0(t){if(t.propertyName==="value"&&oc(Go)){var n=[];r0(n,Go,t,Ef(t)),jm(TM,n)}}function AM(t,n,a){t==="focusin"?(u0(),Ho=n,Go=a,Ho.attachEvent("onpropertychange",f0)):t==="focusout"&&u0()}function RM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return oc(Go)}function wM(t,n){if(t==="click")return oc(n)}function CM(t,n){if(t==="input"||t==="change")return oc(n)}function NM(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Ei=typeof Object.is=="function"?Object.is:NM;function Vo(t,n){if(Ei(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!ot.call(n,c)||!Ei(t[c],n[c]))return!1}return!0}function Of(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function h0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function d0(t,n){var a=h0(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=h0(a)}}function p0(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?p0(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function m0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Of(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Of(t.document)}return n}function Pf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var DM=Ia&&"documentMode"in document&&11>=document.documentMode,wr=null,If=null,ko=null,zf=!1;function g0(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;zf||wr==null||wr!==Of(r)||(r=wr,"selectionStart"in r&&Pf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ko&&Vo(ko,r)||(ko=r,r=ou(If,"onSelect"),0<r.length&&(n=new sc("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=wr)))}function Ws(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Cr={animationend:Ws("Animation","AnimationEnd"),animationiteration:Ws("Animation","AnimationIteration"),animationstart:Ws("Animation","AnimationStart"),transitionrun:Ws("Transition","TransitionRun"),transitionstart:Ws("Transition","TransitionStart"),transitioncancel:Ws("Transition","TransitionCancel"),transitionend:Ws("Transition","TransitionEnd")},Ff={},_0={};Ia&&(_0=document.createElement("div").style,"AnimationEvent"in window||(delete Cr.animationend.animation,delete Cr.animationiteration.animation,delete Cr.animationstart.animation),"TransitionEvent"in window||delete Cr.transitionend.transition);function qs(t){if(Ff[t])return Ff[t];if(!Cr[t])return t;var n=Cr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in _0)return Ff[t]=n[a];return t}var v0=qs("animationend"),x0=qs("animationiteration"),S0=qs("animationstart"),LM=qs("transitionrun"),UM=qs("transitionstart"),OM=qs("transitioncancel"),y0=qs("transitionend"),M0=new Map,Bf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Bf.push("scrollEnd");function Qi(t,n){M0.set(t,n),Le(n,[t])}var PM=0;function za(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=ea.identifierPrefix;var a=PM++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function E0(t){if(t==null||typeof t=="string")return t;var n=null,a=Zr;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function Fa(t,n){return t=E0(t),n=E0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var lc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Fi=[],Nr=0,Hf=0;function cc(){for(var t=Nr,n=Hf=Nr=0;n<t;){var a=Fi[n];Fi[n++]=null;var r=Fi[n];Fi[n++]=null;var c=Fi[n];Fi[n++]=null;var f=Fi[n];if(Fi[n++]=null,r!==null&&c!==null){var g=r.pending;g===null?c.next=c:(c.next=g.next,g.next=c),r.pending=c}f!==0&&b0(a,c,f)}}function uc(t,n,a,r){Fi[Nr++]=t,Fi[Nr++]=n,Fi[Nr++]=a,Fi[Nr++]=r,Hf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Gf(t,n,a,r){return uc(t,n,a,r),fc(t)}function js(t,n){return uc(t,null,null,n),fc(t)}function b0(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-Dt(a),t=f.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),f):null}function fc(t){if(50<fl)throw fl=0,tu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Dr={};function IM(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function di(t,n,a,r){return new IM(t,n,a,r)}function Vf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ba(t,n){var a=t.alternate;return a===null?(a=di(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function T0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function hc(t,n,a,r,c,f){var g=0;if(r=t,typeof r=="function")Vf(r)&&(g=1);else if(typeof r=="string")g=ub(t,a,hn.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Et:return t=di(31,a,n,c),t.elementType=Et,t.lanes=f,t;case j:return Zs(a.children,c,f,n);case W:g=8,c|=24;break;case ct:return t=di(12,a,n,c|2),t.elementType=ct,t.lanes=f,t;case q:return t=di(13,a,n,c),t.elementType=q,t.lanes=f,t;case ht:return t=di(19,a,n,c),t.elementType=ht,t.lanes=f,t;case It:case D:return t=c|32,t=di(30,a,n,t),t.elementType=D,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case it:g=10;break t;case X:g=9;break t;case Z:g=11;break t;case et:g=14;break t;case gt:g=16,r=null;break t}g=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=di(g,a,n,c),n.elementType=t,n.type=r,n.lanes=f,n}function Zs(t,n,a,r){return t=di(7,t,r,n),t.lanes=a,t}function kf(t,n,a){return t=di(6,t,null,n),t.lanes=a,t}function A0(t){var n=di(18,null,null,0);return n.stateNode=t,n}function Xf(t,n,a){return n=di(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var R0=new WeakMap;function Bi(t,n){if(typeof t=="object"&&t!==null){var a=R0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:A(n)},R0.set(t,n),n)}return{value:t,source:n,stack:A(n)}}var Lr=[],Ur=0,dc=null,Xo=0,Hi=[],Gi=0,cs=null,ha=1,da="";function Ha(t,n){Lr[Ur++]=Xo,Lr[Ur++]=dc,dc=t,Xo=n}function w0(t,n,a){Hi[Gi++]=ha,Hi[Gi++]=da,Hi[Gi++]=cs,cs=t;var r=ha;t=da;var c=32-Dt(r)-1;r&=~(1<<c),a+=1;var f=32-Dt(n)+c;if(30<f){var g=c-c%5;f=(r&(1<<g)-1).toString(32),r>>=g,c-=g,ha=1<<32-Dt(n)+c|a<<c|r,da=f+t}else ha=1<<f|a<<c|r,da=t}function pc(t){t.return!==null&&(Ha(t,1),w0(t,1,0))}function Yf(t){for(;t===dc;)dc=Lr[--Ur],Lr[Ur]=null,Xo=Lr[--Ur],Lr[Ur]=null;for(;t===cs;)cs=Hi[--Gi],Hi[Gi]=null,da=Hi[--Gi],Hi[Gi]=null,ha=Hi[--Gi],Hi[Gi]=null}function C0(t,n){Hi[Gi++]=ha,Hi[Gi++]=da,Hi[Gi++]=cs,ha=n.id,da=n.overflow,cs=t}var Bn=null,on=null,Me=!1,us=null,Vi=!1,Wf=Error(s(519));function fs(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Yo(Bi(n,t)),Wf}function N0(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Ln]=t,n[Xn]=r,a){case"dialog":Ae("cancel",n),Ae("close",n);break;case"iframe":case"object":case"embed":Ae("load",n);break;case"video":case"audio":for(a=0;a<dl.length;a++)Ae(dl[a],n);break;case"source":Ae("error",n);break;case"img":case"image":case"link":Ae("error",n),Ae("load",n);break;case"details":Ae("toggle",n);break;case"input":Ae("invalid",n),Vm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Ae("invalid",n);break;case"textarea":Ae("invalid",n),Xm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Q_(n.textContent,a)?(r.popover!=null&&(Ae("beforetoggle",n),Ae("toggle",n)),r.onScroll!=null&&Ae("scroll",n),r.onScrollEnd!=null&&Ae("scrollend",n),r.onClick!=null&&(n.onclick=fa),n=!0):n=!1,n||fs(t,!0)}function mc(t){for(Bn=t.return;Bn;)switch(Bn.tag){case 5:case 31:case 13:Vi=!1;return;case 27:case 3:Vi=!0;return;default:Bn=Bn.return}}function Or(t){if(t!==Bn)return!1;if(!Me)return mc(t),Me=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Md(t.type,t.memoizedProps)),a=!a),a&&on&&fs(t),mc(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));on=gv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));on=gv(t)}else n===27?(n=on,Rs(t.type)?(t=Dd,Dd=null,on=t):on=n):on=Bn?Xi(t.stateNode.nextSibling):null;return!0}function Ks(){on=Bn=null,Me=!1}function qf(){var t=us;return t!==null&&(gi===null?gi=t:gi.push.apply(gi,t),us=null),t}function Yo(t){us===null?us=[t]:us.push(t)}var jf=Oe(null),Qs=null,Ga=null;function hs(t,n,a){re(jf,n._currentValue),n._currentValue=a}function Va(t){t._currentValue=jf.current,Pe(jf)}function gc(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Zf(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var g=c.child;f=f.firstContext;t:for(;f!==null;){var R=f;f=c;for(var G=0;G<n.length;G++)if(R.context===n[G]){f.lanes|=a,R=f.alternate,R!==null&&(R.lanes|=a),gc(f.return,a,t),r||(g=null);break t}f=R.next}}else if(c.tag===18){if(g=c.return,g===null)throw Error(s(341));g.lanes|=a,f=g.alternate,f!==null&&(f.lanes|=a),gc(g,a,t),g=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,g=c.alternate,g!==null&&(g.lanes|=a),gc(c.return,a,t),g=c.child,g=g!==null?g.sibling:null):g=c.child;if(g!==null)g.return=c;else for(g=c;g!==null;){if(g===t){g=null;break}if(c=g.sibling,c!==null){c.return=g.return,g=c;break}g=g.return}c=g}}function Js(t,n,a,r){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var g=c.alternate;if(g===null)throw Error(s(387));if(g=g.memoizedProps,g!==null){var R=c.type;Ei(c.pendingProps.value,g.value)||(t!==null?t.push(R):t=[R])}}else if(c===Mn.current){if(g=c.alternate,g===null)throw Error(s(387));g.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(so):t=[so])}c=c.return}return t!==null&&Zf(n,t,a,r),n.flags|=262144,t!==null}function _c(t){for(t=t.firstContext;t!==null;){if(!Ei(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function $s(t){Qs=t,Ga=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Yn(t){return D0(Qs,t)}function vc(t,n){return Qs===null&&$s(t),D0(t,n)}function D0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ga===null){if(t===null)throw Error(s(308));Ga=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Ga=Ga.next=n;return a}var zM=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},FM=o.unstable_scheduleCallback,BM=o.unstable_NormalPriority,An={$$typeof:it,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Kf(){return{controller:new zM,data:new Map,refCount:0}}function Wo(t){t.refCount--,t.refCount===0&&FM(BM,function(){t.controller.abort()})}function L0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var qo=null;function HM(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var jo=null,Qf=0,tr=0,Pr=null;function GM(t,n){if(jo===null){var a=jo=[];Qf=0,tr=dd(),Pr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Qf++,n.then(U0,U0),n}function U0(){if(--Qf===0&&(qo=null,jo!==null)){Pr!==null&&(Pr.status="fulfilled");var t=jo;jo=null,tr=0,Pr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function VM(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var O0=wt.S;wt.S=function(t,n){if(A_=vt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&GM(t,n),qo!==null)for(var a=$r;a!==null;)L0(a,qo),a=a.next;if(a=t.types,a!==null){for(var r=$r;r!==null;)L0(r,a),r=r.next;if(tr!==0){r=qo,r===null&&(r=qo=[]);for(var c=0;c<a.length;c++){var f=a[c];r.indexOf(f)===-1&&r.push(f)}}}O0!==null&&O0(t,n)};var er=Oe(null);function Jf(){var t=er.current;return t!==null?t:en.pooledCache}function xc(t,n){n===null?re(er,er.current):re(er,n.pool)}function P0(){var t=Jf();return t===null?null:{parent:An._currentValue,pool:t}}var Ir=Error(s(460)),$f=Error(s(474)),Sc=Error(s(542)),yc={then:function(){}};function I0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function z0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(fa,fa),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,B0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(fa,fa);else{if(t=en,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,B0(t),t}throw ir=n,Ir}}function nr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ir=a,Ir):a}}var ir=null;function F0(){if(ir===null)throw Error(s(459));var t=ir;return ir=null,t}function B0(t){if(t===Ir||t===Sc)throw Error(s(483))}var zr=null,Zo=0;function Mc(t){var n=Zo;return Zo+=1,zr===null&&(zr=[]),z0(zr,t,n)}function ds(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Ec(t,n){throw n.$$typeof===C?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function H0(t){function n(nt,Q){if(t){var ut=nt.deletions;ut===null?(nt.deletions=[Q],nt.flags|=16):ut.push(Q)}}function a(nt,Q){if(!t)return null;for(;Q!==null;)n(nt,Q),Q=Q.sibling;return null}function r(nt){for(var Q=new Map;nt!==null;)nt.key===null?Q.set(nt.index,nt):Q.set(nt.key,nt),nt=nt.sibling;return Q}function c(nt,Q){return nt=Ba(nt,Q),nt.index=0,nt.sibling=null,nt}function f(nt,Q,ut){return nt.index=ut,t?(ut=nt.alternate,ut!==null?(ut=ut.index,ut<Q?(nt.flags|=2,Q):ut):(nt.flags|=134217730,Q)):(nt.flags|=1048576,Q)}function g(nt){return t&&nt.alternate===null&&(nt.flags|=134217730),nt}function R(nt,Q,ut,At){return Q===null||Q.tag!==6?(Q=kf(ut,nt.mode,At),Q.return=nt,Q):(Q=c(Q,ut),Q.return=nt,Q)}function G(nt,Q,ut,At){var Qt=ut.type;return Qt===j?(nt=mt(nt,Q,ut.props.children,At,ut.key),ds(nt,ut),nt):Q!==null&&(Q.elementType===Qt||typeof Qt=="object"&&Qt!==null&&Qt.$$typeof===gt&&nr(Qt)===Q.type)?(Q=c(Q,ut.props),ds(Q,ut),Q.return=nt,Q):(Q=hc(ut.type,ut.key,ut.props,null,nt.mode,At),ds(Q,ut),Q.return=nt,Q)}function st(nt,Q,ut,At){return Q===null||Q.tag!==4||Q.stateNode.containerInfo!==ut.containerInfo||Q.stateNode.implementation!==ut.implementation?(Q=Xf(ut,nt.mode,At),Q.return=nt,Q):(Q=c(Q,ut.children||[]),Q.return=nt,Q)}function mt(nt,Q,ut,At,Qt){return Q===null||Q.tag!==7?(Q=Zs(ut,nt.mode,At,Qt),Q.return=nt,Q):(Q=c(Q,ut),Q.return=nt,Q)}function Rt(nt,Q,ut){if(typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint")return Q=kf(""+Q,nt.mode,ut),Q.return=nt,Q;if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case Y:return ut=hc(Q.type,Q.key,Q.props,null,nt.mode,ut),ds(ut,Q),ut.return=nt,ut;case B:return Q=Xf(Q,nt.mode,ut),Q.return=nt,Q;case gt:return Q=nr(Q),Rt(nt,Q,ut)}if(ie(Q)||Ct(Q))return Q=Zs(Q,nt.mode,ut,null),Q.return=nt,Q;if(typeof Q.then=="function")return Rt(nt,Mc(Q),ut);if(Q.$$typeof===it)return Rt(nt,vc(nt,Q),ut);Ec(nt,Q)}return null}function tt(nt,Q,ut,At){var Qt=Q!==null?Q.key:null;if(typeof ut=="string"&&ut!==""||typeof ut=="number"||typeof ut=="bigint")return Qt!==null?null:R(nt,Q,""+ut,At);if(typeof ut=="object"&&ut!==null){switch(ut.$$typeof){case Y:return ut.key===Qt?G(nt,Q,ut,At):null;case B:return ut.key===Qt?st(nt,Q,ut,At):null;case gt:return ut=nr(ut),tt(nt,Q,ut,At)}if(ie(ut)||Ct(ut))return Qt!==null?null:mt(nt,Q,ut,At,null);if(typeof ut.then=="function")return tt(nt,Q,Mc(ut),At);if(ut.$$typeof===it)return tt(nt,Q,vc(nt,ut),At);Ec(nt,ut)}return null}function pt(nt,Q,ut,At,Qt){if(typeof At=="string"&&At!==""||typeof At=="number"||typeof At=="bigint")return nt=nt.get(ut)||null,R(Q,nt,""+At,Qt);if(typeof At=="object"&&At!==null){switch(At.$$typeof){case Y:return nt=nt.get(At.key===null?ut:At.key)||null,G(Q,nt,At,Qt);case B:return nt=nt.get(At.key===null?ut:At.key)||null,st(Q,nt,At,Qt);case gt:return At=nr(At),pt(nt,Q,ut,At,Qt)}if(ie(At)||Ct(At))return nt=nt.get(ut)||null,mt(Q,nt,At,Qt,null);if(typeof At.then=="function")return pt(nt,Q,ut,Mc(At),Qt);if(At.$$typeof===it)return pt(nt,Q,ut,vc(Q,At),Qt);Ec(Q,At)}return null}function Wt(nt,Q,ut,At){for(var Qt=null,Ne=null,se=Q,le=Q=0,Cn=null;se!==null&&le<ut.length;le++){se.index>le?(Cn=se,se=null):Cn=se.sibling;var ze=tt(nt,se,ut[le],At);if(ze===null){se===null&&(se=Cn);break}t&&se&&ze.alternate===null&&n(nt,se),Q=f(ze,Q,le),Ne===null?Qt=ze:Ne.sibling=ze,Ne=ze,se=Cn}if(le===ut.length)return a(nt,se),Me&&Ha(nt,le),Qt;if(se===null){for(;le<ut.length;le++)se=Rt(nt,ut[le],At),se!==null&&(Q=f(se,Q,le),Ne===null?Qt=se:Ne.sibling=se,Ne=se);return Me&&Ha(nt,le),Qt}for(se=r(se);le<ut.length;le++)Cn=pt(se,nt,le,ut[le],At),Cn!==null&&(t&&(ze=Cn.alternate,ze!==null&&se.delete(ze.key===null?le:ze.key)),Q=f(Cn,Q,le),Ne===null?Qt=Cn:Ne.sibling=Cn,Ne=Cn);return t&&se.forEach(function(Ls){return n(nt,Ls)}),Me&&Ha(nt,le),Qt}function te(nt,Q,ut,At){if(ut==null)throw Error(s(151));for(var Qt=null,Ne=null,se=Q,le=Q=0,Cn=null,ze=ut.next();se!==null&&!ze.done;le++,ze=ut.next()){se.index>le?(Cn=se,se=null):Cn=se.sibling;var Ls=tt(nt,se,ze.value,At);if(Ls===null){se===null&&(se=Cn);break}t&&se&&Ls.alternate===null&&n(nt,se),Q=f(Ls,Q,le),Ne===null?Qt=Ls:Ne.sibling=Ls,Ne=Ls,se=Cn}if(ze.done)return a(nt,se),Me&&Ha(nt,le),Qt;if(se===null){for(;!ze.done;le++,ze=ut.next())ze=Rt(nt,ze.value,At),ze!==null&&(Q=f(ze,Q,le),Ne===null?Qt=ze:Ne.sibling=ze,Ne=ze);return Me&&Ha(nt,le),Qt}for(se=r(se);!ze.done;le++,ze=ut.next())ze=pt(se,nt,le,ze.value,At),ze!==null&&(t&&(Cn=ze.alternate,Cn!==null&&se.delete(Cn.key===null?le:Cn.key)),Q=f(ze,Q,le),Ne===null?Qt=ze:Ne.sibling=ze,Ne=ze);return t&&se.forEach(function(Mb){return n(nt,Mb)}),Me&&Ha(nt,le),Qt}function xe(nt,Q,ut,At){if(typeof ut=="object"&&ut!==null&&ut.type===j&&ut.key===null&&ut.props.ref===void 0&&(ut=ut.props.children),typeof ut=="object"&&ut!==null){switch(ut.$$typeof){case Y:t:{for(var Qt=ut.key;Q!==null;){if(Q.key===Qt){if(Qt=ut.type,Qt===j){if(Q.tag===7){a(nt,Q.sibling),At=c(Q,ut.props.children),ds(At,ut),At.return=nt,nt=At;break t}}else if(Q.elementType===Qt||typeof Qt=="object"&&Qt!==null&&Qt.$$typeof===gt&&nr(Qt)===Q.type){a(nt,Q.sibling),At=c(Q,ut.props),ds(At,ut),At.return=nt,nt=At;break t}a(nt,Q);break}else n(nt,Q);Q=Q.sibling}ut.type===j?(At=Zs(ut.props.children,nt.mode,At,ut.key),ds(At,ut),At.return=nt,nt=At):(At=hc(ut.type,ut.key,ut.props,null,nt.mode,At),ds(At,ut),At.return=nt,nt=At)}return g(nt);case B:t:{for(Qt=ut.key;Q!==null;){if(Q.key===Qt)if(Q.tag===4&&Q.stateNode.containerInfo===ut.containerInfo&&Q.stateNode.implementation===ut.implementation){a(nt,Q.sibling),At=c(Q,ut.children||[]),At.return=nt,nt=At;break t}else{a(nt,Q);break}else n(nt,Q);Q=Q.sibling}At=Xf(ut,nt.mode,At),At.return=nt,nt=At}return g(nt);case gt:return ut=nr(ut),xe(nt,Q,ut,At)}if(ie(ut))return Wt(nt,Q,ut,At);if(Ct(ut)){if(Qt=Ct(ut),typeof Qt!="function")throw Error(s(150));return ut=Qt.call(ut),te(nt,Q,ut,At)}if(typeof ut.then=="function")return xe(nt,Q,Mc(ut),At);if(ut.$$typeof===it)return xe(nt,Q,vc(nt,ut),At);Ec(nt,ut)}return typeof ut=="string"&&ut!==""||typeof ut=="number"||typeof ut=="bigint"?(ut=""+ut,Q!==null&&Q.tag===6?(a(nt,Q.sibling),At=c(Q,ut),At.return=nt,nt=At):(a(nt,Q),At=kf(ut,nt.mode,At),At.return=nt,nt=At),g(nt)):a(nt,Q)}return function(nt,Q,ut,At){try{Zo=0;var Qt=xe(nt,Q,ut,At);return zr=null,Qt}catch(se){if(se===Ir||se===Sc)throw se;var Ne=di(29,se,null,nt.mode);return Ne.lanes=At,Ne.return=nt,Ne}finally{}}}var ar=H0(!0),G0=H0(!1),ps=!1;function th(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function eh(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ms(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function gs(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ge&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=fc(t),b0(t,null,a),n}return uc(t,r,n,a),fc(t)}function Ko(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,Ui(t,a)}}function nh(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=g:f=f.next=g,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var ih=!1;function Qo(){if(ih){var t=Pr;if(t!==null)throw t}}function Jo(t,n,a,r){ih=!1;var c=t.updateQueue;ps=!1;var f=c.firstBaseUpdate,g=c.lastBaseUpdate,R=c.shared.pending;if(R!==null){c.shared.pending=null;var G=R,st=G.next;G.next=null,g===null?f=st:g.next=st,g=G;var mt=t.alternate;mt!==null&&(mt=mt.updateQueue,R=mt.lastBaseUpdate,R!==g&&(R===null?mt.firstBaseUpdate=st:R.next=st,mt.lastBaseUpdate=G))}if(f!==null){var Rt=c.baseState;g=0,mt=st=G=null,R=f;do{var tt=R.lane&-536870913,pt=tt!==R.lane;if(pt?(Ce&tt)===tt:(r&tt)===tt){tt!==0&&tt===tr&&(ih=!0),mt!==null&&(mt=mt.next={lane:0,tag:R.tag,payload:R.payload,callback:null,next:null});t:{var Wt=t,te=R;tt=n;var xe=a;switch(te.tag){case 1:if(Wt=te.payload,typeof Wt=="function"){Rt=Wt.call(xe,Rt,tt);break t}Rt=Wt;break t;case 3:Wt.flags=Wt.flags&-65537|128;case 0:if(Wt=te.payload,tt=typeof Wt=="function"?Wt.call(xe,Rt,tt):Wt,tt==null)break t;Rt=M({},Rt,tt);break t;case 2:ps=!0}}tt=R.callback,tt!==null&&(t.flags|=64,pt&&(t.flags|=8192),pt=c.callbacks,pt===null?c.callbacks=[tt]:pt.push(tt))}else pt={lane:tt,tag:R.tag,payload:R.payload,callback:R.callback,next:null},mt===null?(st=mt=pt,G=Rt):mt=mt.next=pt,g|=tt;if(R=R.next,R===null){if(R=c.shared.pending,R===null)break;pt=R,R=pt.next,pt.next=null,c.lastBaseUpdate=pt,c.shared.pending=null}}while(!0);mt===null&&(G=Rt),c.baseState=G,c.firstBaseUpdate=st,c.lastBaseUpdate=mt,f===null&&(c.shared.lanes=0),Es|=g,t.lanes=g,t.memoizedState=Rt}}function V0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function k0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)V0(a[t],n)}var _s=Oe(null),bc=Oe(0);function X0(t,n){t=qa,re(bc,t),re(_s,n),qa=t|n.baseLanes}function ah(){re(bc,qa),re(_s,_s.current)}function sh(){qa=bc.current,Pe(_s),Pe(bc)}var Wn=Oe(null),ti=null;function vs(t){var n=t.alternate;re(qn,qn.current&1),re(Wn,t),ti===null&&(n===null||_s.current!==null||n.memoizedState!==null)&&(ti=t)}function rh(t){re(qn,qn.current),re(Wn,t),ti===null&&(ti=t)}function Y0(t){t.tag===22?(re(qn,qn.current),re(Wn,t),ti===null&&(ti=t)):xs()}function xs(){re(qn,qn.current),re(Wn,Wn.current)}function bi(t){Pe(Wn),ti===t&&(ti=null),Pe(qn)}var qn=Oe(0);function $o(t,n){re(Wn,Wn.current),re(qn,n)}function oh(t){Pe(qn),Pe(Wn),ti===t&&(ti=null)}function Tc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Cd(a)||Nd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ka=0,ve=null,$e=null,Rn=null,Ac=!1,Fr=!1,sr=!1,Rc=0,tl=0,Br=null,kM=0;function xn(){throw Error(s(321))}function lh(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!Ei(t[a],n[a]))return!1;return!0}function ch(t,n,a,r,c,f){return ka=f,ve=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,wt.H=t===null||t.memoizedState===null?wg:Cg,sr=!1,f=a(r,c),sr=!1,Fr&&(f=q0(n,a,r,c)),W0(t),f}function W0(t){wt.H=Oc;var n=$e!==null&&$e.next!==null;if(ka=0,Rn=$e=ve=null,Ac=!1,tl=0,Br=null,n)throw Error(s(300));t===null||wn||(t=t.dependencies,t!==null&&_c(t)&&(wn=!0))}function q0(t,n,a,r){ve=t;var c=0;do{if(Fr&&(Br=null),tl=0,Fr=!1,25<=c)throw Error(s(301));if(c+=1,Rn=$e=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}wt.H=QM,f=n(a,r)}while(Fr);return f}function XM(){var t=wt.H,n=t.useState()[0];return n=typeof n.then=="function"?el(n):n,t=t.useState()[0],($e!==null?$e.memoizedState:null)!==t&&(ve.flags|=1024),n}function uh(){var t=Rc!==0;return Rc=0,t}function fh(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function hh(t){if(Ac){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Ac=!1}ka=0,Rn=$e=ve=null,Fr=!1,tl=Rc=0,Br=null}function si(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Rn===null?ve.memoizedState=Rn=t:Rn=Rn.next=t,Rn}function En(){if($e===null){var t=ve.alternate;t=t!==null?t.memoizedState:null}else t=$e.next;var n=Rn===null?ve.memoizedState:Rn.next;if(n!==null)Rn=n,$e=t;else{if(t===null)throw ve.alternate===null?Error(s(467)):Error(s(310));$e=t,t={memoizedState:$e.memoizedState,baseState:$e.baseState,baseQueue:$e.baseQueue,queue:$e.queue,next:null},Rn===null?ve.memoizedState=Rn=t:Rn=Rn.next=t}return Rn}function wc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function el(t){var n=tl;return tl+=1,Br===null&&(Br=[]),t=z0(Br,t,n),n=ve,(Rn===null?n.memoizedState:Rn.next)===null&&(n=n.alternate,wt.H=n===null||n.memoizedState===null?wg:Cg),t}function Cc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return el(t);if(t.$$typeof===at)return;if(t.$$typeof===it)return Yn(t)}throw Error(s(438,String(t)))}function dh(t){var n=null,a=ve.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=ve.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=wc(),ve.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=Ot;return n.index++,a}function Xa(t,n){return typeof n=="function"?n(t):n}function Nc(t){var n=En();return ph(n,$e,t)}function ph(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,f=r.pending;if(f!==null){if(c!==null){var g=c.next;c.next=f.next,f.next=g}n.baseQueue=c=f,r.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var R=g=null,G=null,st=n,mt=!1;do{var Rt=st.lane&-536870913;if(Rt!==st.lane?(Ce&Rt)===Rt:(ka&Rt)===Rt){var tt=st.revertLane;if(tt===0)G!==null&&(G=G.next={lane:0,revertLane:0,gesture:null,action:st.action,hasEagerState:st.hasEagerState,eagerState:st.eagerState,next:null}),Rt===tr&&(mt=!0);else if((ka&tt)===tt){st=st.next,tt===tr&&(mt=!0);continue}else Rt={lane:0,revertLane:st.revertLane,gesture:null,action:st.action,hasEagerState:st.hasEagerState,eagerState:st.eagerState,next:null},G===null?(R=G=Rt,g=f):G=G.next=Rt,ve.lanes|=tt,Es|=tt;Rt=st.action,sr&&a(f,Rt),f=st.hasEagerState?st.eagerState:a(f,Rt)}else tt={lane:Rt,revertLane:st.revertLane,gesture:st.gesture,action:st.action,hasEagerState:st.hasEagerState,eagerState:st.eagerState,next:null},G===null?(R=G=tt,g=f):G=G.next=tt,ve.lanes|=Rt,Es|=Rt;st=st.next}while(st!==null&&st!==n);if(G===null?g=f:G.next=R,!Ei(f,t.memoizedState)&&(wn=!0,mt&&(a=Pr,a!==null)))throw a;t.memoizedState=f,t.baseState=g,t.baseQueue=G,r.lastRenderedState=f}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function mh(t){var n=En(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var g=c=c.next;do f=t(f,g.action),g=g.next;while(g!==c);Ei(f,n.memoizedState)||(wn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function j0(t,n,a){var r=ve,c=En(),f=Me;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var g=!Ei(($e||c).memoizedState,a);if(g&&(c.memoizedState=a,wn=!0),c=c.queue,vh(Q0.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||g||Rn!==null&&(Rn.memoizedState.tag&1)!==0,Hr(t?9:8,{destroy:void 0},K0.bind(null,r,c,a,n),null),t){if(r.flags|=2048,en===null)throw Error(s(349));f||(ka&127)!==0||Z0(r,n,a)}return a}function Z0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ve.updateQueue,n===null?(n=wc(),ve.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function K0(t,n,a,r){n.value=a,n.getSnapshot=r,J0(n)&&$0(t)}function Q0(t,n,a){return a(function(){J0(n)&&$0(t)})}function J0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!Ei(t,a)}catch{return!0}}function $0(t){var n=js(t,2);n!==null&&_i(n,t,2)}function gh(t){var n=si();if(typeof t=="function"){var a=t;if(t=a(),sr){lt(!0);try{a()}finally{lt(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xa,lastRenderedState:t},n}function tg(t,n,a,r){return t.baseState=a,ph(t,$e,typeof r=="function"?r:Xa)}function YM(t,n,a,r,c){if(Uc(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){f.listeners.push(g)}};wt.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,eg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function eg(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var f=wt.T,g={};g.types=f!==null?f.types:null,wt.T=g;try{var R=a(c,r),G=wt.S;G!==null&&G(g,R),ng(t,n,R)}catch(st){_h(t,n,st)}finally{f!==null&&g.types!==null&&(f.types=g.types),wt.T=f}}else try{f=a(c,r),ng(t,n,f)}catch(st){_h(t,n,st)}}function ng(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){ig(t,n,r)},function(r){return _h(t,n,r)}):ig(t,n,a)}function ig(t,n,a){n.status="fulfilled",n.value=a,ag(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,eg(t,a)))}function _h(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,ag(n),n=n.next;while(n!==r)}t.action=null}function ag(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function sg(t,n){return n}function rg(t,n){if(Me){var a=en.formState;if(a!==null){t:{var r=ve;if(Me){if(on){e:{for(var c=on,f=Vi;c.nodeType!==8;){if(!f){c=null;break e}if(c=Xi(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){on=Xi(c.nextSibling),r=c.data==="F!";break t}}fs(r)}r=!1}r&&(n=a[0])}}return a=si(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sg,lastRenderedState:n},a.queue=r,a=Tg.bind(null,ve,r),r.dispatch=a,r=gh(!1),f=Eh.bind(null,ve,!1,r.queue),r=si(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=YM.bind(null,ve,c,f,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function og(t){var n=En();return lg(n,$e,t)}function lg(t,n,a){if(n=ph(t,n,sg)[0],t=Nc(Xa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=el(n)}catch(g){throw g===Ir?Sc:g}else r=n;n=En();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(ve.flags|=2048,Hr(9,{destroy:void 0},WM.bind(null,c,a),null)),[r,f,t]}function WM(t,n){t.action=n}function cg(t){var n=En(),a=$e;if(a!==null)return lg(n,a,t);En(),n=n.memoizedState,a=En();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Hr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=ve.updateQueue,n===null&&(n=wc(),ve.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function ug(){return En().memoizedState}function Dc(t,n,a,r){var c=si();ve.flags|=t,c.memoizedState=Hr(1|n,{destroy:void 0},a,r===void 0?null:r)}function Lc(t,n,a,r){var c=En();r=r===void 0?null:r;var f=c.memoizedState.inst;$e!==null&&r!==null&&lh(r,$e.memoizedState.deps)?c.memoizedState=Hr(n,f,a,r):(ve.flags|=t,c.memoizedState=Hr(1|n,f,a,r))}function fg(t,n){Dc(8390656,8,t,n)}function vh(t,n){Lc(2048,8,t,n)}function qM(t){ve.flags|=4;var n=ve.updateQueue;if(n===null)n=wc(),ve.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function hg(t){var n=En().memoizedState;return qM({ref:n,nextImpl:t}),function(){if((Ge&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function dg(t,n){return Lc(4,2,t,n)}function pg(t,n){return Lc(4,4,t,n)}function mg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function gg(t,n,a){a=a!=null?a.concat([t]):null,Lc(4,4,mg.bind(null,n,t),a)}function xh(){}function _g(t,n){var a=En();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&lh(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function vg(t,n){var a=En();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&lh(n,r[1]))return r[0];if(r=t(),sr){lt(!0);try{t()}finally{lt(!1)}}return a.memoizedState=[r,n],r}function Sh(t,n,a){return a===void 0||(ka&1073741824)!==0&&(Ce&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=w_(),ve.lanes|=t,Es|=t,a)}function xg(t,n,a,r){return Ei(a,n)?a:_s.current!==null?(t=Sh(t,a,r),Ei(t,n)||(wn=!0),t):(ka&106)===0||(ka&1073741824)!==0&&(Ce&261930)===0?(wn=!0,t.memoizedState=a):(t=w_(),ve.lanes|=t,Es|=t,n)}function Sg(t,n,a,r,c){var f=Ht.p;Ht.p=f!==0&&8>f?f:8;var g=wt.T,R={};R.types=g!==null?g.types:null,wt.T=R,Eh(t,!1,n,a);try{var G=c(),st=wt.S;if(st!==null&&st(R,G),G!==null&&typeof G=="object"&&typeof G.then=="function"){var mt=VM(G,r);nl(t,n,mt,wi(t))}else nl(t,n,r,wi(t))}catch(Rt){nl(t,n,{then:function(){},status:"rejected",reason:Rt},wi())}finally{Ht.p=f,g!==null&&R.types!==null&&(g.types=R.types),wt.T=g}}function jM(){}function yh(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=yg(t).queue;Sg(t,c,n,pe,a===null?jM:function(){return Mg(t),a(r)})}function yg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:pe,baseState:pe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xa,lastRenderedState:pe},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Mg(t){var n=yg(t);n.next===null&&(n=t.alternate.memoizedState),nl(t,n.next.queue,{},wi())}function Mh(){return Yn(so)}function Eg(){return En().memoizedState}function bg(){return En().memoizedState}function ZM(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=wi();t=ms(a);var r=gs(n,t,a);r!==null&&(_i(r,n,a),Ko(r,n,a)),n={cache:Kf()},t.payload=n;return}n=n.return}}function KM(t,n,a){var r=wi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Uc(t)?Ag(n,a):(a=Gf(t,n,a,r),a!==null&&(_i(a,t,r),Rg(a,n,r)))}function Tg(t,n,a){var r=wi();nl(t,n,a,r)}function nl(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Uc(t))Ag(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var g=n.lastRenderedState,R=f(g,a);if(c.hasEagerState=!0,c.eagerState=R,Ei(R,g))return uc(t,n,c,0),en===null&&cc(),!1}catch{}finally{}if(a=Gf(t,n,c,r),a!==null)return _i(a,t,r),Rg(a,n,r),!0}return!1}function Eh(t,n,a,r){if(r={lane:2,revertLane:dd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Uc(t)){if(n)throw Error(s(479))}else n=Gf(t,a,r,2),n!==null&&_i(n,t,2)}function Uc(t){var n=t.alternate;return t===ve||n!==null&&n===ve}function Ag(t,n){Fr=Ac=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Rg(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,Ui(t,a)}}var Oc={readContext:Yn,use:Cc,useCallback:xn,useContext:xn,useEffect:xn,useImperativeHandle:xn,useLayoutEffect:xn,useInsertionEffect:xn,useMemo:xn,useReducer:xn,useRef:xn,useState:xn,useDebugValue:xn,useDeferredValue:xn,useTransition:xn,useSyncExternalStore:xn,useId:xn,useHostTransitionStatus:xn,useFormState:xn,useActionState:xn,useOptimistic:xn,useMemoCache:xn,useCacheRefresh:xn,useEffectEvent:xn},wg={readContext:Yn,use:Cc,useCallback:function(t,n){return si().memoizedState=[t,n===void 0?null:n],t},useContext:Yn,useEffect:fg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Dc(4194308,4,mg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Dc(4194308,4,t,n)},useInsertionEffect:function(t,n){Dc(4,2,t,n)},useMemo:function(t,n){var a=si();n=n===void 0?null:n;var r=t();if(sr){lt(!0);try{t()}finally{lt(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=si();if(a!==void 0){var c=a(n);if(sr){lt(!0);try{a(n)}finally{lt(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=KM.bind(null,ve,t),[r.memoizedState,t]},useRef:function(t){var n=si();return t={current:t},n.memoizedState=t},useState:function(t){t=gh(t);var n=t.queue,a=Tg.bind(null,ve,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:xh,useDeferredValue:function(t,n){var a=si();return Sh(a,t,n)},useTransition:function(){var t=gh(!1);return t=Sg.bind(null,ve,t.queue,!0,!1),si().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=ve,c=si();if(Me){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),en===null)throw Error(s(349));(Ce&127)!==0||Z0(r,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,fg(Q0.bind(null,r,f,t),[t]),r.flags|=2048,Hr(9,{destroy:void 0},K0.bind(null,r,f,a,n),null),a},useId:function(){var t=si(),n=en.identifierPrefix;if(Me){var a=da,r=ha;a=(r&~(1<<32-Dt(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Rc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=kM++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Mh,useFormState:rg,useActionState:rg,useOptimistic:function(t){var n=si();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Eh.bind(null,ve,!0,a),a.dispatch=n,[t,n]},useMemoCache:dh,useCacheRefresh:function(){return si().memoizedState=ZM.bind(null,ve)},useEffectEvent:function(t){var n=si(),a={impl:t};return n.memoizedState=a,function(){if((Ge&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Cg={readContext:Yn,use:Cc,useCallback:_g,useContext:Yn,useEffect:vh,useImperativeHandle:gg,useInsertionEffect:dg,useLayoutEffect:pg,useMemo:vg,useReducer:Nc,useRef:ug,useState:function(){return Nc(Xa)},useDebugValue:xh,useDeferredValue:function(t,n){var a=En();return xg(a,$e.memoizedState,t,n)},useTransition:function(){var t=Nc(Xa)[0],n=En().memoizedState;return[typeof t=="boolean"?t:el(t),n]},useSyncExternalStore:j0,useId:Eg,useHostTransitionStatus:Mh,useFormState:og,useActionState:og,useOptimistic:function(t,n){var a=En();return tg(a,$e,t,n)},useMemoCache:dh,useCacheRefresh:bg,useEffectEvent:hg},QM={readContext:Yn,use:Cc,useCallback:_g,useContext:Yn,useEffect:vh,useImperativeHandle:gg,useInsertionEffect:dg,useLayoutEffect:pg,useMemo:vg,useReducer:mh,useRef:ug,useState:function(){return mh(Xa)},useDebugValue:xh,useDeferredValue:function(t,n){var a=En();return $e===null?Sh(a,t,n):xg(a,$e.memoizedState,t,n)},useTransition:function(){var t=mh(Xa)[0],n=En().memoizedState;return[typeof t=="boolean"?t:el(t),n]},useSyncExternalStore:j0,useId:Eg,useHostTransitionStatus:Mh,useFormState:cg,useActionState:cg,useOptimistic:function(t,n){var a=En();return $e!==null?tg(a,$e,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:dh,useCacheRefresh:bg,useEffectEvent:hg};function bh(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:M({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Th={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=wi(),c=ms(r);c.payload=n,a!=null&&(c.callback=a),n=gs(t,c,r),n!==null&&(_i(n,t,r),Ko(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=wi(),c=ms(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=gs(t,c,r),n!==null&&(_i(n,t,r),Ko(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=wi(),r=ms(a);r.tag=2,n!=null&&(r.callback=n),n=gs(t,r,a),n!==null&&(_i(n,t,a),Ko(n,t,a))}};function Ng(t,n,a,r,c,f,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,g):n.prototype&&n.prototype.isPureReactComponent?!Vo(a,r)||!Vo(c,f):!0}function Dg(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Th.enqueueReplaceState(n,n.state,null)}function rr(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=M({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function Lg(t){lc(t)}function Ug(t){console.error(t)}function Og(t){lc(t)}function Pc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Pg(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Ah(t,n,a){return a=ms(a),a.tag=3,a.payload={element:null},a.callback=function(){Pc(t,n)},a}function Ig(t){return t=ms(t),t.tag=3,t}function zg(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=r.value;t.payload=function(){return c(f)},t.callback=function(){Pg(n,a,r)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){Pg(n,a,r),typeof c!="function"&&(bs===null?bs=new Set([this]):bs.add(this));var R=r.stack;this.componentDidCatch(r.value,{componentStack:R!==null?R:""})})}function JM(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Js(n,a,c,!0),a=Wn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return ti===null?nu():a.alternate===null&&Sn===0&&(Sn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===yc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),ud(t,r,c)),!1;case 22:return a.flags|=65536,r===yc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),ud(t,r,c)),!1}throw Error(s(435,a.tag))}return ud(t,r,c),nu(),!1}if(Me)return n=Wn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==Wf&&(t=Error(s(422),{cause:r}),Yo(Bi(t,a)))):(r!==Wf&&(n=Error(s(423),{cause:r}),Yo(Bi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=Bi(r,a),c=Ah(t.stateNode,r,c),nh(t,c),Sn!==4&&(Sn=2)),!1;var f=Error(s(520),{cause:r});if(f=Bi(f,a),ul===null?ul=[f]:ul.push(f),Sn!==4&&(Sn=2),n===null)return!0;r=Bi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=Ah(a.stateNode,r,t),nh(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(bs===null||!bs.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=Ig(c),zg(c,t,a,r),nh(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Rh=Error(s(461)),wn=!1;function Un(t,n,a,r){n.child=t===null?G0(n,null,a,r):ar(n,t.child,a,r)}function Fg(t,n,a,r,c){a=a.render;var f=n.ref;if("ref"in r){var g={};for(var R in r)R!=="ref"&&(g[R]=r[R])}else g=r;return $s(n),r=ch(t,n,a,g,f,c),R=uh(),t!==null&&!wn?(fh(t,n,c),Ya(t,n,c)):(Me&&R&&pc(n),n.flags|=1,Un(t,n,r,c),n.child)}function Bg(t,n,a,r,c){if(t===null){var f=a.type;return typeof f=="function"&&!Vf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Hg(t,n,f,r,c)):(t=hc(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!Ph(t,c)){var g=f.memoizedProps;if(a=a.compare,a=a!==null?a:Vo,a(g,r)&&t.ref===n.ref)return Ya(t,n,c)}return n.flags|=1,t=Ba(f,r),t.ref=n.ref,t.return=n,n.child=t}function Hg(t,n,a,r,c){if(t!==null){var f=t.memoizedProps;if(Vo(f,r)&&t.ref===n.ref)if(wn=!1,n.pendingProps=r=f,Ph(t,c))(t.flags&131072)!==0&&(wn=!0);else return n.lanes=t.lanes,Ya(t,n,c)}return wh(t,n,a,r,c)}function Gg(t,n,a,r){var c=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~f}else r=0,n.child=null;return Vg(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&xc(n,f!==null?f.cachePool:null),f!==null?X0(n,f):ah(),Y0(n);else return r=n.lanes=536870912,Vg(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(xc(n,f.cachePool),X0(n,f),xs(),n.memoizedState=null):(t!==null&&xc(n,null),ah(),xs());return Un(t,n,c,a),n.child}function il(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Vg(t,n,a,r,c){var f=Jf();return f=f===null?null:{parent:An._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&xc(n,null),ah(),Y0(n),t!==null&&Js(t,n,r,!0),n.childLanes=c,null}function Ic(t,n){return n=zc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function kg(t,n,a){return ar(n,t.child,null,a),t=Ic(n,n.pendingProps),t.flags|=2,bi(n),n.memoizedState=null,t}function $M(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Me){if(r.mode==="hidden")return t=Ic(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},il(null,t);if(rh(n),(t=on)?(t=mv(t,Vi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:cs!==null?{id:ha,overflow:da}:null,retryLane:536870912,hydrationErrors:null},a=A0(t),a.return=n,n.child=a,Bn=n,on=null)):t=null,t===null)throw fs(n);return n.lanes=536870912,null}return Ic(n,r)}var f=t.memoizedState;if(f!==null){var g=f.dehydrated;if(rh(n),c)if(n.flags&256)n.flags&=-257,n=kg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(wn||Js(t,n,a,!1),c=(a&t.childLanes)!==0,wn||c){if(_s.current===null){if(r=en,r!==null&&(g=Oi(r,a),g!==0&&g!==f.retryLane))throw f.retryLane=g,js(t,g),_i(r,t,g),Rh;nu()}n=kg(t,n,a)}else t=f.treeContext,on=Xi(g.nextSibling),Bn=n,Me=!0,us=null,Vi=!1,t!==null&&C0(n,t),n=Ic(n,r),n.flags|=134221824;return n}return t=Ba(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Gr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function wh(t,n,a,r,c){return $s(n),a=ch(t,n,a,r,void 0,c),r=uh(),t!==null&&!wn?(fh(t,n,c),Ya(t,n,c)):(Me&&r&&pc(n),n.flags|=1,Un(t,n,a,c),n.child)}function Xg(t,n,a,r,c,f){return $s(n),n.updateQueue=null,a=q0(n,r,a,c),W0(t),r=uh(),t!==null&&!wn?(fh(t,n,f),Ya(t,n,f)):(Me&&r&&pc(n),n.flags|=1,Un(t,n,a,f),n.child)}function Yg(t,n,a,r,c){if($s(n),n.stateNode===null){var f=Dr,g=a.contextType;typeof g=="object"&&g!==null&&(f=Yn(g)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Th,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},th(n),g=a.contextType,f.context=typeof g=="object"&&g!==null?Yn(g):Dr,f.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(bh(n,a,g,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(g=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),g!==f.state&&Th.enqueueReplaceState(f,f.state,null),Jo(n,r,f,c),Qo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var R=n.memoizedProps,G=rr(a,R);f.props=G;var st=f.context,mt=a.contextType;g=Dr,typeof mt=="object"&&mt!==null&&(g=Yn(mt));var Rt=a.getDerivedStateFromProps;mt=typeof Rt=="function"||typeof f.getSnapshotBeforeUpdate=="function",R=n.pendingProps!==R,mt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(R||st!==g)&&Dg(n,f,r,g),ps=!1;var tt=n.memoizedState;f.state=tt,Jo(n,r,f,c),Qo(),st=n.memoizedState,R||tt!==st||ps?(typeof Rt=="function"&&(bh(n,a,Rt,r),st=n.memoizedState),(G=ps||Ng(n,a,G,r,tt,st,g))?(mt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=st),f.props=r,f.state=st,f.context=g,r=G):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,eh(t,n),g=n.memoizedProps,mt=rr(a,g),f.props=mt,Rt=n.pendingProps,tt=f.context,st=a.contextType,G=Dr,typeof st=="object"&&st!==null&&(G=Yn(st)),R=a.getDerivedStateFromProps,(st=typeof R=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(g!==Rt||tt!==G)&&Dg(n,f,r,G),ps=!1,tt=n.memoizedState,f.state=tt,Jo(n,r,f,c),Qo();var pt=n.memoizedState;g!==Rt||tt!==pt||ps||t!==null&&t.dependencies!==null&&_c(t.dependencies)?(typeof R=="function"&&(bh(n,a,R,r),pt=n.memoizedState),(mt=ps||Ng(n,a,mt,r,tt,pt,G)||t!==null&&t.dependencies!==null&&_c(t.dependencies))?(st||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,pt,G),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,pt,G)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||g===t.memoizedProps&&tt===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&tt===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=pt),f.props=r,f.state=pt,f.context=G,r=mt):(typeof f.componentDidUpdate!="function"||g===t.memoizedProps&&tt===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&tt===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,Gr(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=ar(n,t.child,null,c),n.child=ar(n,null,a,c)):Un(t,n,a,c),n.memoizedState=f.state,t=n.child):t=Ya(t,n,c),t}function Wg(t,n,a,r){return Ks(),n.flags|=256,Un(t,n,a,r),n.child}var Ch={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Nh(t){return{baseLanes:t,cachePool:P0()}}function Dh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=Ri),t}function qg(t,n,a){var r=n.pendingProps,c=!1,f=(n.flags&128)!==0,g;if((g=f)||(g=t!==null&&t.memoizedState===null?!1:(qn.current&2)!==0),g&&(c=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(Me){if(c?vs(n):xs(),(t=on)?(t=mv(t,Vi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:cs!==null?{id:ha,overflow:da}:null,retryLane:536870912,hydrationErrors:null},a=A0(t),a.return=n,n.child=a,Bn=n,on=null)):t=null,t===null)throw fs(n);return Nd(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,c?(xs(),c=n.mode,f=zc({mode:"hidden",children:f},c),r=Zs(r,c,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=Nh(a),r.childLanes=Dh(t,g,a),n.memoizedState=Ch,il(null,r)):(vs(n),Lh(n,f))}var R=t.memoizedState;if(R!==null){var G=R.dehydrated;if(G!==null)return tE(t,n,f,g,r,G,R,a)}return c?(xs(),c=r.fallback,f=n.mode,R=t.child,G=R.sibling,r=Ba(R,{mode:"hidden",children:r.children}),r.subtreeFlags=R.subtreeFlags&1206910976,G!==null?c=Ba(G,c):(c=Zs(c,f,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,il(null,r),r=n.child,c=t.child.memoizedState,c===null?c=Nh(a):(f=c.cachePool,f!==null?(R=An._currentValue,f=f.parent!==R?{parent:R,pool:R}:f):f=P0(),c={baseLanes:c.baseLanes|a,cachePool:f}),r.memoizedState=c,r.childLanes=Dh(t,g,a),n.memoizedState=Ch,il(t.child,r)):(vs(n),a=t.child,t=a.sibling,a=Ba(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=a,n.memoizedState=null,a)}function Lh(t,n){return n=zc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function zc(t,n){return t=di(22,t,null,n),t.lanes=0,t}function Fc(t,n,a){return ar(n,t.child,null,a),t=Lh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function tE(t,n,a,r,c,f,g,R){if(a)return n.flags&256?(vs(n),n.flags&=-257,Fc(t,n,R)):n.memoizedState!==null?(xs(),n.child=t.child,n.flags|=128,null):(xs(),f=c.fallback,g=n.mode,c=zc({mode:"visible",children:c.children},g),f=Zs(f,g,R,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,ar(n,t.child,null,R),c=n.child,c.memoizedState=Nh(R),c.childLanes=Dh(t,r,R),n.memoizedState=Ch,il(null,c));if(vs(n),Nd(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var G=r.dgst;return r=G,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Yo({value:c,source:null,stack:null})),Fc(t,n,R)}if(wn||Js(t,n,R,!1),r=(R&t.childLanes)!==0,wn||r){if(_s.current!==null)return Fc(t,n,R);if(r=en,r!==null&&(c=Oi(r,R),c!==0&&c!==g.retryLane))throw g.retryLane=c,js(t,c),_i(r,t,c),Rh;return Cd(f)||nu(),Fc(t,n,R)}return Cd(f)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,on=Xi(f.nextSibling),Bn=n,Me=!0,us=null,Vi=!1,t!==null&&C0(n,t),n=Lh(n,c.children),n.flags|=134221824,n)}function jg(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),gc(t.return,n,a)}function Zg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&Tc(a)===null&&(n=t),t=t.sibling}return n}function Bc(t,n,a,r,c,f){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:f}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=r,g.tail=a,g.tailMode=c,g.treeForkCount=f)}function Uh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Oh(t,n,a){var r=n.pendingProps,c=r.revealOrder,f=r.tail;r=r.children;var g=qn.current;if(n.flags&128)return $o(n,g),null;var R=(g&2)!==0;if(R?(g=g&1|2,n.flags|=128):g&=1,$o(n,g),c==="backwards"&&t!==null?(Uh(t),Un(t,n,r,a),Uh(t)):Un(t,n,r,a),r=Me?Xo:0,!R&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&jg(t,a,n);else if(t.tag===19)jg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=Zg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,Uh(n)),Bc(n,!0,c,null,f,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&Tc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Bc(n,!0,a,null,f,r);break;case"together":Bc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=Zg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Bc(n,!1,c,a,f,r)}return n.child}function Kg(t,n,a){var r=n.pendingProps;return hs(n,n.type,r.value),Un(t,n,r.children,a),n.child}function Ya(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Es|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Js(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=Ba(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Ba(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Ph(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&_c(t)))}function eE(t,n,a){switch(n.tag){case 3:Dn(n,n.stateNode.containerInfo),hs(n,An,t.memoizedState.cache),Ks();break;case 27:case 5:zn(n);break;case 4:Dn(n,n.stateNode.containerInfo);break;case 10:hs(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,rh(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return vs(n),n.flags|=128,null;r=Js(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?qg(t,n,a):(vs(n),t=Ya(t,n,a),t!==null?t.sibling:null)}vs(n);break;case 19:if(n.flags&128)return Oh(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Js(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return Oh(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),$o(n,qn.current),r)break;return null;case 22:return n.lanes=0,Gg(t,n,a,n.pendingProps);case 24:hs(n,An,t.memoizedState.cache)}return Ya(t,n,a)}function Qg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)wn=!0;else{if(!Ph(t,a)&&(n.flags&128)===0)return wn=!1,eE(t,n,a);wn=(t.flags&131072)!==0}else wn=!1,Me&&(n.flags&1048576)!==0&&w0(n,Xo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=nr(n.elementType),n.type=t,typeof t=="function")Vf(t)?(r=rr(t,r),n.tag=1,n=Yg(null,n,t,r,a)):(n.tag=0,n=wh(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===Z){n.tag=11,n=Fg(null,n,t,r,a);break t}else if(c===et){n.tag=14,n=Bg(null,n,t,r,a);break t}else if(c===it){n.tag=10,n.type=t,n=Kg(null,n,a);break t}}throw n=qt(t)||t,Error(s(306,n,""))}}return n;case 0:return wh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=rr(r,n.pendingProps),Yg(t,n,r,c,a);case 3:t:{if(Dn(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;c=f.element,eh(t,n),Jo(n,r,null,a);var g=n.memoizedState;if(r=g.cache,hs(n,An,r),r!==f.cache&&Zf(n,[An],a,!0),Qo(),r=g.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Wg(t,n,r,a);break t}else if(r!==c){c=Bi(Error(s(424)),n),Yo(c),n=Wg(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(on=Xi(t.firstChild),Bn=n,Me=!0,us=null,Vi=!0,a=G0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Ks(),r===c){n=Ya(t,n,a);break t}Un(t,n,r,a)}n=n.child}return n;case 26:return Gr(t,n),t===null?(a=Mv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Me||(n.stateNode=ev(n.type,n.pendingProps,dn.current,n)):n.memoizedState=Mv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return zn(n),t===null&&Me&&(r=n.stateNode=vv(n.type,n.pendingProps,dn.current),Bn=n,Vi=!0,c=on,Rs(n.type)?(Dd=c,on=Xi(r.firstChild)):on=c),Un(t,n,n.pendingProps.children,a),Gr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Me&&((c=r=on)&&(r=ZE(r,n.type,n.pendingProps,Vi),r!==null?(n.stateNode=r,Bn=n,on=Xi(r.firstChild),Vi=!1,c=!0):c=!1),c||fs(n)),zn(n),c=n.type,f=n.pendingProps,g=t!==null?t.memoizedProps:null,r=f.children,Md(c,f)?r=null:g!==null&&Md(c,g)&&(n.flags|=32),n.memoizedState!==null&&(c=ch(t,n,XM,null,null,a),so._currentValue=c),Gr(t,n),Un(t,n,r,a),n.child;case 6:return t===null&&Me&&((t=a=on)&&(a=KE(a,n.pendingProps,Vi),a!==null?(n.stateNode=a,Bn=n,on=null,t=!0):t=!1),t||fs(n)),null;case 13:return qg(t,n,a);case 4:return Dn(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=ar(n,null,r,a):Un(t,n,r,a),n.child;case 11:return Fg(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Gr(t,n),Un(t,n,r,a),n.child;case 8:return Un(t,n,n.pendingProps.children,a),n.child;case 12:return Un(t,n,n.pendingProps.children,a),n.child;case 10:return Kg(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,$s(n),c=Yn(c),r=r(c),n.flags|=1,Un(t,n,r,a),n.child;case 14:return Bg(t,n,n.type,n.pendingProps,a);case 15:return Hg(t,n,n.type,n.pendingProps,a);case 19:return Oh(t,n,a);case 31:return $M(t,n,a);case 22:return Gg(t,n,a,n.pendingProps);case 24:return $s(n),r=Yn(An),t===null?(c=Jf(),c===null&&(c=en,f=Kf(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:r,cache:c},th(n),hs(n,An,c)):((t.lanes&a)!==0&&(eh(t,n),Jo(n,null,null,a),Qo()),c=t.memoizedState,f=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),hs(n,An,r)):(r=f.cache,hs(n,An,r),r!==c.cache&&Zf(n,[An],a,!0))),Un(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:Me&&pc(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Gr(t,n),Un(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Wa(t){t.flags|=4}function Ih(t,n,a,r,c){var f;if((f=(t.mode&32)!==0)&&(f=a===null?Av(n,r):Av(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(L_())t.flags|=8192;else throw ir=yc,$f}else t.flags&=-16777217}function Jg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Rv(n))if(L_())t.flags|=8192;else throw ir=yc,$f}function Hc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?La():536870912,t.lanes|=n,Wr|=n)}function al(t,n){if(!Me)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function ln(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function nE(t,n,a){var r=n.pendingProps;switch(Yf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ln(n),null;case 1:return ln(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Va(An),$(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Or(n)?Wa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,qf())),ln(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(Wa(n),f!==null?(ln(n),Jg(n,f)):(ln(n),Ih(n,c,null,r,a))):f?f!==t.memoizedState?(Wa(n),ln(n),Jg(n,f)):(ln(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Wa(n),ln(n),Ih(n,c,t,r,a)),null;case 27:if(Fe(n),a=dn.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Wa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return ln(n),n.subtreeFlags&=-33554433,null}t=hn.current,Or(n)?N0(n):(t=vv(c,r,a),n.stateNode=t,Wa(n))}return ln(n),n.subtreeFlags&=-33554433,null;case 5:if(Fe(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Wa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return ln(n),n.subtreeFlags&=-33554433,null}if(f=hn.current,Or(n))N0(n);else{var g=ml(dn.current);switch(f){case 1:f=g.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=g.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=g.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=g.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=g.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?g.createElement("select",{is:r.is}):g.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?g.createElement(c,{is:r.is}):g.createElement(c)}}f[Ln]=n,f[Xn]=r;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)f.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=f;t:switch(Zn(f,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Wa(n)}}return ln(n),n.subtreeFlags&=-33554433,Ih(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Wa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=dn.current,Or(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=Bn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[Ln]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Q_(t.nodeValue,a)),t||fs(n,!0)}else t=ml(t).createTextNode(r),t[Ln]=n,n.stateNode=t}return ln(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=Or(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Ln]=n}else Ks(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;ln(n),t=!1}else a=qf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(bi(n),n):(bi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return ln(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=Or(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Ln]=n}else Ks(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;ln(n),c=!1}else c=qf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(bi(n),n):(bi(n),null)}return bi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Hc(n,n.updateQueue),ln(n),null);case 4:return $(),t===null&&_d(n.stateNode.containerInfo),n.flags|=67108864,ln(n),null;case 10:return Va(n.type),ln(n),null;case 19:if(oh(n),r=n.memoizedState,r===null)return ln(n),null;if(c=(n.flags&128)!==0,f=r.rendering,f===null)if(c)al(r,!1);else{if(Sn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=Tc(t),f!==null){for(n.flags|=128,al(r,!1),t=f.updateQueue,n.updateQueue=t,Hc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)T0(a,t),a=a.sibling;return $o(n,qn.current&1|2),Me&&Ha(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&vt()>Jc&&(n.flags|=128,c=!0,al(r,!1),n.lanes=4194304)}else{if(!c)if(t=Tc(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,Hc(n,t),al(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!Me)return ln(n),null}else 2*vt()-r.renderingStartTime>Jc&&a!==536870912&&(n.flags|=128,c=!0,al(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=vt(),t.sibling=null,f=qn.current,f=c?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Me?$o(n,f):(a=f,re(Wn,n),re(qn,a),ti===null&&(ti=n)),Me&&Ha(n,r.treeForkCount),t}return ln(n),null;case 22:case 23:return bi(n),sh(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(ln(n),n.subtreeFlags&6&&(n.flags|=8192)):ln(n),a=n.updateQueue,a!==null&&Hc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Pe(er),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Va(An),ln(n),null;case 25:return null;case 30:return n.flags|=33554432,ln(n),null}throw Error(s(156,n.tag))}function iE(t,n){switch(Yf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Va(An),$(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Fe(n),null;case 31:if(n.memoizedState!==null){if(bi(n),n.alternate===null)throw Error(s(340));Ks()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(bi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Ks()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return oh(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return $(),null;case 10:return Va(n.type),null;case 22:case 23:return bi(n),sh(),t!==null&&Pe(er),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Va(An),null;case 25:return null;default:return null}}function $g(t,n){switch(Yf(n),n.tag){case 3:Va(An),$();break;case 26:case 27:case 5:Fe(n);break;case 4:$();break;case 31:n.memoizedState!==null&&bi(n);break;case 13:bi(n);break;case 19:oh(n);break;case 10:Va(n.type);break;case 22:case 23:bi(n),sh(),t!==null&&Pe(er);break;case 24:Va(An)}}function sl(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var f=a.create,g=a.inst;r=f(),g.destroy=r}a=a.next}while(a!==c)}}catch(R){Ke(n,n.return,R)}}function Ss(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var f=c.next;r=f;do{if((r.tag&t)===t){var g=r.inst,R=g.destroy;if(R!==void 0){g.destroy=void 0,c=n;var G=a,st=R;try{st()}catch(mt){Ke(c,G,mt)}}}r=r.next}while(r!==f)}}catch(mt){Ke(n,n.return,mt)}}function t_(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{k0(n,a)}catch(r){Ke(t,t.return,r)}}}function e_(t,n,a){a.props=rr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ke(t,n,r)}}function pa(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,f=za(t.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=lv(f)),r=c.ref;break;case 7:if(t.stateNode===null){var g=new Ci(t);_(t.child,!1,qE,g,void 0,void 0),t.stateNode=g}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(R){Ke(t,n,R)}}function jn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Ke(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Ke(t,n,c)}else a.current=null}function Gc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)pv(t.stateNode,n[a])}function n_(t){for(var n=t.return;n!==null&&(Fh(n)&&pv(t.stateNode,n.stateNode),!zh(n));)n=n.return}function rl(t){for(var n=t.return;n!==null&&(Fh(n)&&jE(t.stateNode,n.stateNode),!zh(n));)n=n.return}function zh(t){return t.tag===5||t.tag===3||t.tag===27}function Fh(t){return t&&t.tag===7&&t.stateNode!==null}function Bh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Ke(t,t.return,c)}}function Hh(t,n,a){try{var r=t.stateNode;CE(r,t.type,a,n),r[Xn]=n}catch(c){Ke(t,t.return,c)}}function i_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Rs(t.type)||t.tag===4}function Gh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||i_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Rs(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Vh(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=fa)),Gc(t,r),ue=!0;else if(c!==4&&(c===27&&(Gc(t,r),r=null,Rs(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Vh(t,n,a,r),t=t.sibling;t!==null;)Vh(t,n,a,r),t=t.sibling}function Vc(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Gc(t,r),ue=!0;else if(c!==4&&(c===27&&(Gc(t,r),r=null,Rs(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Vc(t,n,a,r),t=t.sibling;t!==null;)Vc(t,n,a,r),t=t.sibling}function a_(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Zn(n,r,a),n[Ln]=t,n[Xn]=a}catch(f){Ke(t,t.return,f)}}var kc=!1,Ti=null;function s_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(kc=!0)}var ma=null;function r_(){var t=ma;return ma=null,t}var pi=0;function Vr(t,n,a,r,c){return pi=0,o_(t.child,n,a,r,c)}function o_(t,n,a,r,c){for(var f=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(r!==null){var R=Td(g);r.push(R),R.view&&(f=!0)}else f||Td(g).view&&(f=!0);kc=!0,rv(g,pi===0?n:n+"_"+pi,a),pi++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||o_(t.child,n,a,r,c)&&(f=!0));t=t.sibling}return f}function ga(t,n){for(;t!==null;)t.tag===5?ov(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ga(t.child,n)),t=t.sibling}function Xc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Xc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=Fa(n.default,n.share),n!=="none"&&(Vr(t,a,n,null,!1)||ga(t.child,!1))}t=t.sibling}}function kh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=za(r,a),f=Fa(r.default,a.paired?r.share:r.enter);f!=="none"?Vr(t,c,f,null,!1)?(Xc(t),a.paired||n||Kr(t,r.onEnter)):ga(t.child,!1):Xc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)kh(t,n),t=t.sibling;else Xc(t)}function Xh(t){if(Ti!==null&&Ti.size!==0){var n=Ti;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var f=Fa(a.default,a.share);if(f!=="none"&&(Vr(t,r,f,null,!1)?(f=t.stateNode,c.paired=f,f.paired=c,Kr(t,a.onShare)):ga(t.child,!1)),n.delete(r),n.size===0)break}}}Xh(t)}t=t.sibling}}}function Yh(t){if(t.tag===30){var n=t.memoizedProps,a=za(n,t.stateNode),r=Ti!==null?Ti.get(a):void 0,c=Fa(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Vr(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,Ti.delete(a),Kr(t,n.onShare)):Kr(t,n.onExit):ga(t.child,!1)),Ti!==null&&Xh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Yh(t),t=t.sibling;else Ti!==null&&Xh(t)}function l_(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=za(n,t.stateNode);n=Fa(n.default,n.update),t.flags&=-5,n!=="none"&&Vr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&l_(t);t=t.sibling}}function Wh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ga(t.child,!1))}Wh(t)}t=t.sibling}}function Yc(t){if(t.tag===30)t.stateNode.paired=null,ga(t.child,!1),Wh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Yc(t),t=t.sibling;else Wh(t)}function c_(t){for(t=t.child;t!==null;)t.tag===30?ga(t.child,!1):(t.subtreeFlags&33554432)!==0&&c_(t),t=t.sibling}function qh(t,n,a,r,c,f,g){for(var R=!1;n!==null;){if(n.tag===5){var G=n.stateNode;if(f!==null&&pi<f.length){var st=f[pi],mt=Td(G);(st.view||mt.view)&&(R=!0);var Rt;if(Rt=(t.flags&4)===0)if(mt.clip)Rt=!0;else{Rt=st.rect;var tt=mt.rect;Rt=Rt.y!==tt.y||Rt.x!==tt.x||Rt.height!==tt.height||Rt.width!==tt.width}Rt&&(t.flags|=4),mt.abs?mt=!st.abs:(st=st.rect,mt=mt.rect,mt=st.height!==mt.height||st.width!==mt.width),mt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&rv(G,pi===0?a:a+"_"+pi,c),R&&(t.flags&4)!==0||(ma===null&&(ma=[]),ma.push(G,pi===0?r:r+"_"+pi,n.memoizedProps)),pi++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:qh(t,n.child,a,r,c,f,g)&&(R=!0));n=n.sibling}return R}function u_(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=za(a,r),f=Fa(a.default,a.update),g;g=t.memoizedState,t.memoizedState=null,r=t;var R=t.child;pi=0,c=qh(r,R,c,c,f,g,!1),(t.flags&4)!==0&&c&&Kr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&u_(t);t=t.sibling}}var Hn=!1,qe=!1,_a=!1,jh=!1,f_=typeof WeakSet=="function"?WeakSet:Set,Gn=null,va=!1,ol=!1,Wc=!1,Zh=!1;function aE(t,n,a){if(t=t.containerInfo,Sd=ro,t=m0(t),Pf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var f=c.anchorOffset,g=c.focusNode;c=c.focusOffset;try{r.nodeType,g.nodeType}catch{r=null;break t}var R=0,G=-1,st=-1,mt=0,Rt=0,tt=t,pt=null;e:for(;;){for(var Wt;tt!==r||f!==0&&tt.nodeType!==3||(G=R+f),tt!==g||c!==0&&tt.nodeType!==3||(st=R+c),tt.nodeType===3&&(R+=tt.nodeValue.length),(Wt=tt.firstChild)!==null;)pt=tt,tt=Wt;for(;;){if(tt===t)break e;if(pt===r&&++mt===f&&(G=R),pt===g&&++Rt===c&&(st=R),(Wt=tt.nextSibling)!==null)break;tt=pt,pt=tt.parentNode}tt=Wt}r=G===-1||st===-1?null:{start:G,end:st}}else r=null}r=r||{start:0,end:0}}else r=null;for(yd={focusedElem:t,selectionRange:r},ro=!1,a=(a&335544064)===a,Gn=n,n=a?9270:1024;Gn!==null;){if(t=Gn,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&Yh(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&s_(t),qc(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Yh(r),qc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&s_(t),qc(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Gn=r):(a&&l_(t),qc(a))}}Ti=null}function qc(t){for(;Gn!==null;){var n=Gn,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var g=rr(n.type,c);a=f.getSnapshotBeforeUpdate(g,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(R){Ke(n,n.return,R)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)wd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":wd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=za(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=Fa(c.default,c.update),c!=="none"&&Vr(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Gn=r;break}Gn=n.return}}function h_(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:xa(t,a),r&4&&sl(5,a);break;case 1:if(xa(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(g){Ke(a,a.return,g)}else{var c=rr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Ke(a,a.return,g)}}r&64&&t_(a),r&512&&pa(a,a.return);break;case 3:if(xa(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{k0(t,n)}catch(g){Ke(a,a.return,g)}}break;case 27:n===null&&r&4&&a_(a);case 26:case 5:xa(t,a),n===null&&r&4&&Bh(a),r&512&&pa(a,a.return);break;case 12:xa(t,a);break;case 31:xa(t,a),r&4&&g_(t,a);break;case 13:xa(t,a),r&4&&__(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=gE.bind(null,a),QE(t,a))));break;case 22:if(r=a.memoizedState!==null||Hn,!r){var f=n!==null&&n.memoizedState!==null||qe;n=Hn,c=qe,Hn=r,(qe=f)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),ta(t,a,r)):xa(t,a),Hn=n,qe=c}break;case 30:xa(t,a),r&512&&pa(a,a.return);break;case 7:r&512&&pa(a,a.return);default:xa(t,a)}}function Kh(t,n){for(t=t.child;t!==null;)d_(t,n),t=t.sibling}function d_(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,f=t.memoizedProps.style,g=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(G){Ke(t,t.return,G)}Qh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,ue=!0}catch(G){Ke(t,t.return,G)}break;case 18:try{var R=t.stateNode;n?sv(R,!0):sv(t.stateNode,!1)}catch(G){Ke(t,t.return,G)}break;case 22:case 23:t.memoizedState===null&&Kh(t,n);break;default:Kh(t,n)}}function Qh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:d_(a,r);break t;case 22:a.memoizedState===null&&Qh(a,r);break t;default:Qh(a,r)}}t=t.sibling}}function p_(t){var n=t.alternate;n!==null&&(t.alternate=null,p_(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Bt(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var un=null,mi=!1;function Ji(t,n,a){for(a=a.child;a!==null;)m_(t,n,a),a=a.sibling}function m_(t,n,a){if(Tt&&typeof Tt.onCommitFiberUnmount=="function")try{Tt.onCommitFiberUnmount(rt,a)}catch{}switch(a.tag){case 26:qe||jn(a,n),Ji(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!qe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:qe||jn(a,n),rl(a);var r=un,c=mi;Rs(a.type)&&(un=a.stateNode,mi=!1),Ji(t,n,a),xv(a.stateNode,a.type,a.memoizedProps),un=r,mi=c;break;case 5:qe||jn(a,n),rl(a);case 6:if(a.tag===6&&rl(a),r=un,c=mi,un=null,Ji(t,n,a),un=r,mi=c,un!==null)if(mi)try{(un.nodeType===9?un.body:un.nodeName==="HTML"?un.ownerDocument.body:un).removeChild(a.stateNode),ue=!0}catch(f){Ke(a,n,f)}else try{un.removeChild(a.stateNode),ue=!0}catch(f){Ke(a,n,f)}break;case 18:un!==null&&(mi?(t=un,av(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),oo(t)):av(un,a.stateNode));break;case 4:r=un,c=mi,un=a.stateNode.containerInfo,mi=!0,Ji(t,n,a),un=r,mi=c;break;case 0:case 11:case 14:case 15:Ss(2,a,n),qe||Ss(4,a,n),Ji(t,n,a);break;case 1:qe||(jn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&e_(a,n,r)),Ji(t,n,a);break;case 21:Ji(t,n,a);break;case 22:qe=(r=qe)||a.memoizedState!==null,Ji(t,n,a),qe=r;break;case 30:jn(a,n),Ji(t,n,a);break;case 7:qe||jn(a,n),Ji(t,n,a);break;default:Ji(t,n,a)}}function g_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{oo(t)}catch(a){Ke(n,n.return,a)}}}function __(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{oo(t)}catch(a){Ke(n,n.return,a)}}function sE(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new f_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new f_),n;default:throw Error(s(435,t.tag))}}function jc(t,n){var a=sE(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=_E.bind(null,t,r);r.then(c,c)}})}function ri(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var f=r[c],g=t,R=n,G=R;t:for(;G!==null;){switch(G.tag){case 27:if(Rs(G.type)){un=G.stateNode,mi=!1;break t}break;case 5:un=G.stateNode,mi=!1;break t;case 3:case 4:un=G.stateNode.containerInfo,mi=!0;break t}G=G.return}if(un===null)throw Error(s(160));m_(g,R,f),un=null,mi=!1,g=f.alternate,g!==null&&(g.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)v_(n,t,a),n=n.sibling}var $i=null;function v_(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var g=r[f];g.ref.impl=g.nextImpl}ri(n,t,a),oi(t),c&4&&(Ss(3,t,t.return),sl(3,t),Ss(5,t,t.return));break;case 1:ri(n,t,a),oi(t),c&512&&(qe||r===null||jn(r,r.return)),c&64&&Hn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=$i,ri(n,t,a),oi(t),c&512&&(qe||r===null||jn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Hn)t.stateNode=ev(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[Ft]||r[Ln]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Zn(r,n,a),r[Ln]=t,kt(r),n=r;break t;case"link":if(f=Tv("link","href",c).get(n+(a.href||""))){for(g=0;g<f.length;g++)if(r=f[g],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(g,1);break e}}r=c.createElement(n),Zn(r,n,a),c.head.appendChild(r);break;case"meta":if(f=Tv("meta","content",c).get(n+(a.content||""))){for(g=0;g<f.length;g++)if(r=f[g],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(g,1);break e}}r=c.createElement(n),Zn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[Ln]=t,kt(r),n=r}t.stateNode=n}else Hn||Pd(f,t.type,t.stateNode);else t.stateNode=bv(f,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||qe||n.parentNode.removeChild(n)):c.count--,a===null?Hn||Pd(f,t.type,t.stateNode):bv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Hh(t,t.memoizedProps,r.memoizedProps);break;case 27:ri(n,t,a),oi(t),c&512&&(qe||r===null||jn(r,r.return)),r!==null&&c&4&&Hh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=_a,_a=!1,ri(n,t,a),_a=f,oi(t),c&512&&(qe||r===null||jn(r,r.return)),t.flags&32){n=t.stateNode;try{br(n,""),ue=!0}catch(mt){Ke(t,t.return,mt)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,Hh(t,n,r!==null?r.memoizedProps:n)),c&1024&&(jh=!0);break;case 6:if(ri(n,t,a),oi(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,ue=!0}catch(mt){Ke(t,t.return,mt)}}break;case 3:if(ue=!1,cu=null,f=$i,$i=gl(n.containerInfo),ri(n,t,a),$i=f,oi(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{oo(n.containerInfo)}catch(mt){Ke(t,t.return,mt)}jh&&(jh=!1,x_(t)),ue=!1;break;case 4:c=_a,_a=Hn,r=Ys(),f=$i,$i=gl(t.stateNode.containerInfo),ri(n,t,a),oi(t),$i=f,ue&&ol&&(Wc=!0),ue=r,_a=c;break;case 12:ri(n,t,a),oi(t);break;case 31:ri(n,t,a),oi(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,jc(t,n)));break;case 13:ri(n,t,a),oi(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Qc=vt()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,jc(t,n)));break;case 22:f=t.memoizedState!==null,g=r!==null&&r.memoizedState!==null;var R=Hn,G=qe,st=_a;Hn=R||f,_a=st||f,qe=G||g,ri(n,t,a),qe=G,_a=st,Hn=R,oi(t),c&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||g||Hn||qe||(n=g||qe,a=Hn,r=qe,Hn=f||Hn,qe=n,ys(t,2),Hn=a,qe=r),!f&&_a||Kh(t,f)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,jc(t,a))));break;case 19:ri(n,t,a),oi(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,jc(t,n)));break;case 30:c&512&&(qe||r===null||jn(r,r.return)),c=Ys(),f=ol,g=(a&335544064)===a,R=t.memoizedProps,ol=g&&Fa(R.default,R.update)!=="none",ri(n,t,a),oi(t),g&&r!==null&&ue&&(t.flags|=4),ol=f,ue=c;break;case 21:break;case 7:c&512&&(qe||r===null||jn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:ri(n,t,a),oi(t)}}function oi(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(i_(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if(Fh(c)){var f=c.stateNode;r===null?r=[f]:r.push(f)}if(zh(c))break;c=c.return}var g=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var R=a.stateNode,G=Gh(t);Vc(t,G,R,g);break;case 5:var st=a.stateNode;a.flags&32&&(br(st,""),a.flags&=-33);var mt=Gh(t);Vc(t,mt,st,g);break;case 3:case 4:var Rt=a.stateNode.containerInfo,tt=Gh(t);Vh(t,tt,Rt,g);break;default:throw Error(s(161))}}catch(pt){Ke(t,t.return,pt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function x_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;x_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,ro=!0,n.reset(),ro=!1),t=t.sibling}}function kr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)S_(n,t),n=n.sibling;else u_(n)}function S_(t,n){var a=t.alternate;if(a===null)kh(t,!1);else switch(t.tag){case 3:if(Zh=va=!1,r_(),kr(n,t),!va&&!Wc){if(t=ma,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];ov(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Zh=!0}ma=null;break;case 5:kr(n,t);break;case 4:r=va,va=!1,kr(n,t),va&&(Wc=!0),va=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?kh(t,!1):kr(n,t));break;case 30:r=va,c=r_(),va=!1,kr(n,t),va&&(t.flags|=4);var f=t.memoizedProps,g=t.stateNode;n=za(f,g),g=za(a.memoizedProps,g);var R=Fa(f.default,f.update);R==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,pi=0,n=qh(t,a,n,g,R,f,!0),pi!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Kr(t,t.memoizedProps.onUpdate),ma=c):c!==null&&(c.push.apply(c,ma),ma=c),va=(t.flags&32)!==0?!0:r;break;default:kr(n,t)}}function xa(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)h_(t,n.alternate,n),n=n.sibling}function ys(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Ss(4,a,a.return),ys(a,r);break;case 1:jn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&e_(a,a.return,c),ys(a,r);break;case 27:(r&2)!==0&&xv(a.stateNode,a.type,a.memoizedProps);case 5:jn(a,a.return),a.tag!==5&&a.tag!==27||rl(a),ys(a,r);break;case 6:rl(a);break;case 26:jn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||qe||c.parentNode.removeChild(c),ys(a,r);break;case 22:a.memoizedState===null&&ys(a,r);break;case 30:jn(a,a.return),ys(a,r);break;case 7:jn(a,a.return);default:ys(a,r)}t=t.sibling}}function ta(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,f=n,g=f.flags,R=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:ta(c,f,a),sl(4,f);break;case 1:if(ta(c,f,a),r=f,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(mt){Ke(r,r.return,mt)}if(r=f,c=r.updateQueue,c!==null){var G=r.stateNode;try{var st=c.shared.hiddenCallbacks;if(st!==null)for(c.shared.hiddenCallbacks=null,c=0;c<st.length;c++)V0(st[c],G)}catch(mt){Ke(r,r.return,mt)}}R&&g&64&&t_(f),pa(f,f.return);break;case 27:(a&2)!==0&&a_(f);case 5:f.tag!==5&&f.tag!==27||n_(f),ta(c,f,a),R&&r===null&&g&4&&Bh(f),pa(f,f.return);break;case 6:n_(f);break;case 26:G=f.stateNode,f.memoizedState!==null||G===null||Hn||Pd(gl(G.ownerDocument),f.type,G),ta(c,f,a),R&&r===null&&g&4&&Bh(f),pa(f,f.return);break;case 12:ta(c,f,a);break;case 31:ta(c,f,a),R&&g&4&&g_(c,f);break;case 13:ta(c,f,a),R&&g&4&&__(c,f);break;case 22:f.memoizedState===null&&ta(c,f,a),pa(f,f.return);break;case 30:ta(c,f,a),pa(f,f.return);break;case 7:pa(f,f.return);default:ta(c,f,a)}n=n.sibling}}function Jh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Wo(a))}function $h(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Wo(t))}function ki(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)y_(t,n,a,r),n=n.sibling;else c&&c_(n)}function y_(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Yc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:ki(t,n,a,r),f&2048&&sl(9,n);break;case 1:ki(t,n,a,r);break;case 3:ki(t,n,a,r),c&&Zh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Wo(f)));break;case 12:if(f&2048){ki(t,n,a,r),f=n.stateNode;try{var g=n.memoizedProps,R=g.id,G=g.onPostCommit;typeof G=="function"&&G(R,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(st){Ke(n,n.return,st)}}else ki(t,n,a,r);break;case 31:ki(t,n,a,r);break;case 13:ki(t,n,a,r);break;case 23:break;case 22:g=n.stateNode,R=n.alternate,n.memoizedState!==null?(c&&R!==null&&R.memoizedState===null&&Yc(R),g._visibility&2?ki(t,n,a,r):ll(t,n)):(c&&R!==null&&R.memoizedState!==null&&Yc(n),g._visibility&2?ki(t,n,a,r):(g._visibility|=2,Xr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Jh(R,n);break;case 24:ki(t,n,a,r),f&2048&&$h(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(ga(f.child,!0),ga(n.child,!0))),ki(t,n,a,r);break;default:ki(t,n,a,r)}}function Xr(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,g=n,R=a,G=r,st=g.flags;switch(g.tag){case 0:case 11:case 15:Xr(f,g,R,G,c),sl(8,g);break;case 23:break;case 22:var mt=g.stateNode;g.memoizedState!==null?mt._visibility&2?Xr(f,g,R,G,c):ll(f,g):(mt._visibility|=2,Xr(f,g,R,G,c)),c&&st&2048&&Jh(g.alternate,g);break;case 24:Xr(f,g,R,G,c),c&&st&2048&&$h(g.alternate,g);break;default:Xr(f,g,R,G,c)}n=n.sibling}}function ll(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:ll(a,r),c&2048&&Jh(r.alternate,r);break;case 24:ll(a,r),c&2048&&$h(r.alternate,r);break;default:ll(a,r)}n=n.sibling}}var or=8192;function lr(t,n,a){if(t.subtreeFlags&or)for(t=t.child;t!==null;)M_(t,n,a),t=t.sibling}function M_(t,n,a){switch(t.tag){case 26:lr(t,n,a),t.flags&or&&(t.memoizedState!==null?fb(a,$i,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Cv(a,t)));break;case 5:lr(t,n,a),t.flags&or&&(t=t.stateNode,(n&335544128)===n&&Cv(a,t));break;case 3:case 4:var r=$i;$i=gl(t.stateNode.containerInfo),lr(t,n,a),$i=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=or,or=16777216,lr(t,n,a),or=r):lr(t,n,a));break;case 30:if((t.flags&or)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,Ti===null&&(Ti=new Map),Ti.set(r,c)}lr(t,n,a);break;default:lr(t,n,a)}}function E_(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function cl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Gn=r,T_(r,t)}E_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)b_(t),t=t.sibling}function b_(t){switch(t.tag){case 0:case 11:case 15:cl(t),t.flags&2048&&Ss(9,t,t.return);break;case 3:cl(t);break;case 12:cl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Zc(t)):cl(t);break;default:cl(t)}}function Zc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Gn=r,T_(r,t)}E_(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ss(8,n,n.return),Zc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Zc(n));break;default:Zc(n)}t=t.sibling}}function T_(t,n){for(;Gn!==null;){var a=Gn;switch(a.tag){case 0:case 11:case 15:Ss(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Wo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Gn=r;else t:for(a=t;Gn!==null;){r=Gn;var c=r.sibling,f=r.return;if(p_(r),r===a){Gn=null;break t}if(c!==null){c.return=f,Gn=c;break t}Gn=f}}}var rE={getCacheForType:function(t){var n=Yn(An),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Yn(An).controller.signal}},oE=typeof WeakMap=="function"?WeakMap:Map,Ge=0,en=null,Te=null,Ce=0,Ze=0,Ai=null,Ms=!1,Yr=!1,td=!1,qa=0,Sn=0,Es=0,cr=0,Kc=0,Ri=0,Wr=0,ul=null,gi=null,ed=!1,Qc=0,A_=0,Jc=1/0,$c=null,bs=null,gn=0,ea=null,ur=null,Sa=0,nd=0,id=null,R_=null,qr=null,jr=null,Zr=null,fl=0,tu=null;function wi(){return(Ge&2)!==0&&Ce!==0?Ce&-Ce:wt.T!==null?dd():Oa()}function w_(){if(Ri===0)if((Ce&536870912)===0||Me){var t=$n;$n<<=1,($n&3932160)===0&&($n=262144),Ri=t}else Ri=536870912;return t=Wn.current,t!==null&&(t.flags|=32),Ri}function Kr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=lv(za(t.memoizedProps,a))),jr===null&&(jr=[]),jr.push(n.bind(null,r))}}function _i(t,n,a){(t===en&&(Ze===2||Ze===9)||t.cancelPendingCommit!==null)&&(Qr(t,0),Ts(t,Ce,Ri,!1)),be(t,a),((Ge&2)===0||t!==en)&&(t===en&&((Ge&2)===0&&(cr|=a),Sn===4&&Ts(t,Ce,Ri,!1)),ya(t))}function C_(t,n,a){if((Ge&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||ji(t,n),c=r?uE(t,n):sd(t,n,!0),f=r;do{if(c===0){Yr&&!r&&Ts(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!lE(a)){c=sd(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var R=t;c=ul;var G=R.current.memoizedState.isDehydrated;if(G&&(Qr(R,g).flags|=256),g=sd(R,g,!1),g!==2&&g!==6){if(td&&!G){R.errorRecoveryDisabledLanes|=f,cr|=f,c=4;break t}f=gi,gi=c,f!==null&&(gi===null?gi=f:gi.push.apply(gi,f))}c=g}if(f=!1,c!==2)continue}}if(c===1){Qr(t,0),Ts(t,n,0,!0);break}t:{switch(r=t,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ts(r,n,Ri,!Ms);break t;case 2:gi=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Qc+300-vt(),10<c)){if(Ts(r,n,Ri,!Ms),ua(r,0,!0)!==0)break t;Sa=n,r.timeoutHandle=bd(N_.bind(null,r,a,gi,$c,ed,n,Ri,cr,Wr,Ms,f,"Throttled",-0,0),c);break t}N_(r,a,gi,$c,ed,n,Ri,cr,Wr,Ms,f,null,-0,0)}}break}while(!0);ya(t)}function N_(t,n,a,r,c,f,g,R,G,st,mt,Rt,tt,pt){t.timeoutHandle=-1;var Wt=n.subtreeFlags,te=(f&335544064)===f;if(Rt=null,(te||Wt&8192||(Wt&16785408)===16785408)&&(Rt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:fa},Ti=null,M_(n,f,Rt),te&&(Wt=Rt,te=t.containerInfo,te=(te.nodeType===9?te:te.ownerDocument).__reactViewTransition,te!=null&&(Wt.count++,Wt.waitingForViewTransition=!0,Wt=xl.bind(Wt),te.finished.then(Wt,Wt))),Wt=(f&62914560)===f?Qc-vt():(f&4194048)===f?A_-vt():0,Wt=hb(Rt,Wt),Wt!==null)){Sa=f,t.cancelPendingCommit=Wt(F_.bind(null,t,n,f,a,r,c,g,R,G,st,mt,Rt,null,tt,pt)),Ts(t,f,g,!st);return}F_(t,n,f,a,r,c,g,R,G,st,mt,Rt)}function lE(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],f=c.getSnapshot;c=c.value;try{if(!Ei(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ts(t,n,a,r){n=ss(t,n),n&=~Kc,n&=~cr,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var f=31-Dt(c),g=1<<f;r[f]=-1,c&=~g}a!==0&&ii(t,a,n)}function eu(){return(Ge&6)===0?(hl(0),!1):!0}function ad(){if(Te!==null){if(Ze===0)var t=Te.return;else t=Te,Ga=Qs=null,hh(t),zr=null,Zo=0,t=Te;for(;t!==null;)$g(t.alternate,t),t=t.return;Te=null}}function Qr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,LE(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Sa=0,ad(),en=t,Te=a=Ba(t.current,null),Ce=n,Ze=0,Ai=null,Ms=!1,Yr=ji(t,n),td=!1,Wr=Ri=Kc=cr=Es=Sn=0,gi=ul=null,ed=!1,qa=ss(t,n),cc(),a}function D_(t,n){ve=null,wt.H=Oc,n===Ir||n===Sc?(n=F0(),Ze=3):n===$f?(n=F0(),Ze=4):Ze=n===Rh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Ai=n,Te===null&&(Sn=1,Pc(t,Bi(n,t.current)))}function L_(){var t=Wn.current;return t===null?!0:(Ce&4194048)===Ce?ti===null:(Ce&62914560)===Ce||(Ce&536870912)!==0?t===ti:!1}function U_(){var t=wt.H;return wt.H=Oc,t===null?Oc:t}function O_(){var t=wt.A;return wt.A=rE,t}function nu(){Sn=4,Ms||(Ce&4194048)!==Ce&&Wn.current!==null||(Yr=!0),(Es&134217727)===0&&(cr&134217727)===0||en===null||Ts(en,Ce,Ri,!1)}function sd(t,n,a){var r=Ge;Ge|=2;var c=U_(),f=O_();(en!==t||Ce!==n)&&($c=null,Qr(t,n)),n=!1;var g=Sn;t:do try{if(Ze!==0&&Te!==null){var R=Te,G=Ai;switch(Ze){case 8:ad(),g=6;break t;case 3:case 2:case 9:case 6:Wn.current===null&&(n=!0);var st=Ze;if(Ze=0,Ai=null,Jr(t,R,G,st),a&&Yr){g=0;break t}break;default:st=Ze,Ze=0,Ai=null,Jr(t,R,G,st)}}cE(),g=Sn;break}catch(mt){D_(t,mt)}while(!0);return n&&t.shellSuspendCounter++,Ga=Qs=null,Ge=r,wt.H=c,wt.A=f,Te===null&&(en=null,Ce=0,cc()),g}function cE(){for(;Te!==null;)P_(Te)}function uE(t,n){var a=Ge;Ge|=2;var r=U_(),c=O_();en!==t||Ce!==n?($c=null,Jc=vt()+500,Qr(t,n)):Yr=ji(t,n);t:do try{if(Ze!==0&&Te!==null){n=Te;var f=Ai;e:switch(Ze){case 1:Ze=0,Ai=null,Jr(t,n,f,1);break;case 2:case 9:if(I0(f)){Ze=0,Ai=null,I_(n);break}n=function(){Ze!==2&&Ze!==9||en!==t||(Ze=7),ya(t)},f.then(n,n);break t;case 3:Ze=7;break t;case 4:Ze=5;break t;case 7:I0(f)?(Ze=0,Ai=null,I_(n)):(Ze=0,Ai=null,Jr(t,n,f,7));break;case 5:var g=null;switch(Te.tag){case 26:g=Te.memoizedState;case 5:case 27:var R=Te;if(g?Rv(g):R.stateNode.complete){Ze=0,Ai=null;var G=R.sibling;if(G!==null)Te=G;else{var st=R.return;st!==null?(Te=st,iu(st)):Te=null}break e}}Ze=0,Ai=null,Jr(t,n,f,5);break;case 6:Ze=0,Ai=null,Jr(t,n,f,6);break;case 8:ad(),Sn=6;break t;default:throw Error(s(462))}}fE();break}catch(mt){D_(t,mt)}while(!0);return Ga=Qs=null,wt.H=r,wt.A=c,Ge=a,Te!==null?0:(en=null,Ce=0,cc(),Sn)}function fE(){for(;Te!==null&&!Pt();)P_(Te)}function P_(t){var n=Qg(t.alternate,t,qa);t.memoizedProps=t.pendingProps,n===null?iu(t):Te=n}function I_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Xg(a,n,n.pendingProps,n.type,void 0,Ce);break;case 11:n=Xg(a,n,n.pendingProps,n.type.render,n.ref,Ce);break;case 5:hh(n);var r=n;r===Bn&&(Me?(mc(r),r.tag===5&&r.stateNode!=null&&(on=r.stateNode)):(mc(r),Me=!0));default:$g(a,n),n=Te=T0(n,qa),n=Qg(a,n,qa)}t.memoizedProps=t.pendingProps,n===null?iu(t):Te=n}function Jr(t,n,a,r){Ga=Qs=null,hh(n),zr=null,Zo=0;var c=n.return;try{if(JM(t,c,n,a,Ce)){Sn=1,Pc(t,Bi(a,t.current)),Te=null;return}}catch(f){if(c!==null)throw Te=c,f;Sn=1,Pc(t,Bi(a,t.current)),Te=null;return}n.flags&32768?(Me||r===1?t=!0:Yr||(Ce&536870912)!==0?t=!1:(Ms=t=!0,(r===2||r===9||r===3||r===6)&&(r=Wn.current,r!==null&&r.tag===13&&(r.flags|=16384))),z_(n,t)):iu(n)}function iu(t){var n=t;do{if((n.flags&32768)!==0){z_(n,Ms);return}t=n.return;var a=nE(n.alternate,n,qa);if(a!==null){Te=a;return}if(n=n.sibling,n!==null){Te=n;return}Te=n=t}while(n!==null);Sn===0&&(Sn=5)}function z_(t,n){do{var a=iE(t.alternate,t);if(a!==null){a.flags&=32767,Te=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Te=t;return}Te=t=a}while(t!==null);Sn=6,Te=null}function F_(t,n,a,r,c,f,g,R,G,st,mt,Rt){t.cancelPendingCommit=null;do au();while(gn!==0);if((Ge&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===en&&(Te=en=null,Ce=0),ur=n,ea=t,Sa=a,id=c,R_=r,hE(t,n,a,g,R,G,Rt)}}function hE(t,n,a,r,c,f,g){var R=n.lanes|n.childLanes;if(nd=R,R|=Hf,we(t,a,R,r,c,f),jr=null,(a&335544064)===a?(Zr=HM(t),r=10262):(Zr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,vE(yt,function(){return cd(),null})):(t.callbackNode=null,t.callbackPriority=0),kc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=wt.T,wt.T=null,c=Ht.p,Ht.p=2,f=Ge,Ge|=4;try{aE(t,n,a)}finally{Ge=f,Ht.p=c,wt.T=r}}gn=1,kc?qr=FE(g,t.containerInfo,Zr,rd,od,pE,ld,cd,dE):(rd(),od(),ld())}function dE(t){if(gn!==0){var n=ea.onRecoverableError;n(t,{componentStack:null})}}function pE(){gn===3&&(gn=0,S_(ur,ea),gn=4)}function rd(){if(gn===1){gn=0;var t=ea,n=ur,a=Sa,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=wt.T,wt.T=null;var c=Ht.p;Ht.p=2;var f=Ge;Ge|=4;try{ol=Wc=!1,v_(n,t,a),a=yd;var g=m0(t.containerInfo),R=a.focusedElem,G=a.selectionRange;if(g!==R&&R&&R.ownerDocument&&p0(R.ownerDocument.documentElement,R)){if(G!==null&&Pf(R)){var st=G.start,mt=G.end;if(mt===void 0&&(mt=st),"selectionStart"in R)R.selectionStart=st,R.selectionEnd=Math.min(mt,R.value.length);else{var Rt=R.ownerDocument||document,tt=Rt&&Rt.defaultView||window;if(tt.getSelection){var pt=tt.getSelection(),Wt=R.textContent.length,te=Math.min(G.start,Wt),xe=G.end===void 0?te:Math.min(G.end,Wt);!pt.extend&&te>xe&&(g=xe,xe=te,te=g);var nt=d0(R,te),Q=d0(R,xe);if(nt&&Q&&(pt.rangeCount!==1||pt.anchorNode!==nt.node||pt.anchorOffset!==nt.offset||pt.focusNode!==Q.node||pt.focusOffset!==Q.offset)){var ut=Rt.createRange();ut.setStart(nt.node,nt.offset),pt.removeAllRanges(),te>xe?(pt.addRange(ut),pt.extend(Q.node,Q.offset)):(ut.setEnd(Q.node,Q.offset),pt.addRange(ut))}}}}for(Rt=[],pt=R;pt=pt.parentNode;)pt.nodeType===1&&Rt.push({element:pt,left:pt.scrollLeft,top:pt.scrollTop});for(typeof R.focus=="function"&&R.focus(),R=0;R<Rt.length;R++){var At=Rt[R];At.element.scrollLeft=At.left,At.element.scrollTop=At.top}}ro=!!Sd,yd=Sd=null}finally{Ge=f,Ht.p=c,wt.T=r}}t.current=n,gn=2}}function od(){if(gn===2){gn=0;var t=ea,n=ur,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=wt.T,wt.T=null;var r=Ht.p;Ht.p=2;var c=Ge;Ge|=4;try{h_(t,n.alternate,n)}finally{Ge=c,Ht.p=r,wt.T=a}}gn=3}}function ld(){if(gn===4||gn===3){gn=0;var t=qr;qr=null,Gt();var n=ea,a=ur,r=Sa,c=R_,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?gn=5:(gn=0,ur=ea=null,B_(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(bs=null),yi(r),a=a.stateNode,Tt&&typeof Tt.onCommitFiberRoot=="function")try{Tt.onCommitFiberRoot(rt,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=wt.T,f=Ht.p,Ht.p=2,wt.T=null;try{for(var g=n.onRecoverableError,R=0;R<c.length;R++){var G=c[R];g(G.value,{componentStack:G.stack})}}finally{wt.T=a,Ht.p=f}}if(c=jr,g=Zr,Zr=null,c!==null&&(jr=null,g===null&&(g=[]),t!==null))for(G=0;G<c.length;G++)a=(0,c[G])(g),a!==void 0&&t.finished.finally(a);(Sa&3)!==0&&au(),ya(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===tu?fl++:(fl=0,tu=n):(fl=0,tu=null),hl(0)}}function B_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Wo(n)))}function au(){return qr!==null&&(qr.skipTransition(),qr=null),rd(),od(),ld(),cd()}function cd(){if(gn!==5)return!1;var t=ea,n=nd;nd=0;var a=yi(Sa),r=wt.T,c=Ht.p;try{Ht.p=32>a?32:a,wt.T=null,a=id,id=null;var f=ea,g=Sa;if(gn=0,ur=ea=null,Sa=0,(Ge&6)!==0)throw Error(s(331));var R=Ge;if(Ge|=4,b_(f.current),y_(f,f.current,g,a),Ge=R,hl(0,!1),Tt&&typeof Tt.onPostCommitFiberRoot=="function")try{Tt.onPostCommitFiberRoot(rt,f)}catch{}return!0}finally{Ht.p=c,wt.T=r,B_(t,n)}}function H_(t,n,a){n=Bi(a,n),n=Ah(t.stateNode,n,2),t=gs(t,n,2),t!==null&&(be(t,2),ya(t))}function Ke(t,n,a){if(t.tag===3)H_(t,t,a);else for(;n!==null;){if(n.tag===3){H_(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(bs===null||!bs.has(r))){t=Bi(a,t),a=Ig(2),r=gs(n,a,2),r!==null&&(zg(a,r,n,t),be(r,2),ya(r));break}}n=n.return}}function ud(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new oE;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(td=!0,c.add(a),t=mE.bind(null,t,n,a),n.then(t,t))}function mE(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,en===t&&(Ce&a)===a&&((Sn===4||Sn===3&&(Ce&62914560)===Ce&&300>vt()-Qc)&&(Ge&2)===0?Qr(t,0):Kc|=a,Wr===Ce&&(Wr=0)),ya(t)}function G_(t,n){n===0&&(n=La()),t=js(t,n),t!==null&&(be(t,n),ya(t))}function gE(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),G_(t,a)}function _E(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),G_(t,a)}function vE(t,n){return Lt(t,n)}var $r=null,to=null,fd=!1,su=!1,hd=!1,As=0;function ya(t){t!==to&&t.next===null&&(to===null?$r=to=t:to=to.next=t),su=!0,fd||(fd=!0,SE())}function hl(t,n){if(!hd&&su){hd=!0;do for(var a=!1,r=$r;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var f=0;else{var g=r.suspendedLanes,R=r.pingedLanes;f=(1<<31-Dt(42|t)+1)-1,f&=c&~(g&~R),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Y_(r,f))}else f=Ce,f=ua(r,r===en?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||ji(r,f)||(a=!0,Y_(r,f));r=r.next}while(a);hd=!1}}function xE(){V_()}function V_(){su=fd=!1;var t=0;As!==0&&DE()&&(t=As);for(var n=vt(),a=null,r=$r;r!==null;){var c=r.next,f=k_(r,n);f===0?(r.next=null,a===null?$r=c:a.next=c,c===null&&(to=a)):(a=r,(t!==0||(f&3)!==0)&&(su=!0)),r=c}gn!==0&&gn!==5||hl(t),As!==0&&(As=0)}function k_(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var g=31-Dt(f),R=1<<g,G=c[g];G===-1?((R&a)===0||(R&r)!==0)&&(c[g]=Zi(R,n)):G<=n&&(t.expiredLanes|=R),f&=~R}if(n=en,a=Ce,a=ua(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Ze===2||Ze===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&bt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||ji(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&bt(r),yi(a)){case 2:case 8:a=k;break;case 32:a=yt;break;case 268435456:a=I;break;default:a=yt}return r=X_.bind(null,t),a=Lt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&bt(r),t.callbackPriority=2,t.callbackNode=null,2}function X_(t,n){if(gn!==0&&gn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(au()&&t.callbackNode!==a)return null;var r=Ce;return r=ua(t,t===en?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(C_(t,r,n),k_(t,vt()),t.callbackNode!=null&&t.callbackNode===a?X_.bind(null,t):null)}function Y_(t,n){if(au())return null;C_(t,n,!0)}function SE(){UE(function(){(Ge&6)!==0?Lt(zt,xE):V_()})}function dd(){if(As===0){var t=tr;t===0&&(t=tn,tn<<=1,(tn&261888)===0&&(tn=256)),As=t}return As}function W_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:ec(t)}function yE(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var f=W_((c[Xn]||null).action),g=r.submitter;g&&(n=(n=g[Xn]||null)?W_(n.formAction):g.getAttribute("formAction"),n!==null&&(f=n,g=null));var R=new sc("action","action",null,r,c);t.push({event:R,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(As!==0){var G=new FormData(c,g);yh(a,{pending:!0,data:G,method:c.method,action:f},null,G)}}else typeof f=="function"&&(R.preventDefault(),G=new FormData(c,g),yh(a,{pending:!0,data:G,method:c.method,action:f},f,G))},currentTarget:c}]})}}for(var pd=0;pd<Bf.length;pd++){var md=Bf[pd],ME=md.toLowerCase(),EE=md[0].toUpperCase()+md.slice(1);Qi(ME,"on"+EE)}Qi(v0,"onAnimationEnd"),Qi(x0,"onAnimationIteration"),Qi(S0,"onAnimationStart"),Qi("dblclick","onDoubleClick"),Qi("focusin","onFocus"),Qi("focusout","onBlur"),Qi(LM,"onTransitionRun"),Qi(UM,"onTransitionStart"),Qi(OM,"onTransitionCancel"),Qi(y0,"onTransitionEnd"),mn("onMouseEnter",["mouseout","mouseover"]),mn("onMouseLeave",["mouseout","mouseover"]),mn("onPointerEnter",["pointerout","pointerover"]),mn("onPointerLeave",["pointerout","pointerover"]),Le("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Le("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Le("onBeforeInput",["compositionend","keypress","textInput","paste"]),Le("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Le("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Le("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var dl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),bE=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(dl));function q_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var g=r.length-1;0<=g;g--){var R=r[g],G=R.instance,st=R.currentTarget;if(R=R.listener,G!==f&&c.isPropagationStopped())break t;f=R,c.currentTarget=st;try{f(c)}catch(mt){lc(mt)}c.currentTarget=null,f=G}else for(g=0;g<r.length;g++){if(R=r[g],G=R.instance,st=R.currentTarget,R=R.listener,G!==f&&c.isPropagationStopped())break t;f=R,c.currentTarget=st;try{f(c)}catch(mt){lc(mt)}c.currentTarget=null,f=G}}}}function Ae(t,n){var a=n[K];a===void 0&&(a=n[K]=new Set);var r=t+"__bubble";a.has(r)||(j_(n,t,2,!1),a.add(r))}function gd(t,n,a){var r=0;n&&(r|=4),j_(a,t,r,n)}var ru="_reactListening"+Math.random().toString(36).slice(2);function _d(t){if(!t[ru]){t[ru]=!0,pn.forEach(function(a){a!=="selectionchange"&&(bE.has(a)||gd(a,!1,t),gd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[ru]||(n[ru]=!0,gd("selectionchange",!1,n))}}function j_(t,n,a,r){switch(zv(n)){case 2:var c=gb;break;case 8:c=_b;break;default:c=zd}a=c.bind(null,n,a,t),c=void 0,!Tf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function vd(t,n,a,r,c){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var g=r.tag;if(g===3||g===4){var R=r.stateNode.containerInfo;if(R===c)break;if(g===4)for(g=r.return;g!==null;){var G=g.tag;if((G===3||G===4)&&g.stateNode.containerInfo===c)return;g=g.return}for(;R!==null;){if(g=Yt(R),g===null)return;if(G=g.tag,G===5||G===6||G===26||G===27){r=f=g;continue t}R=R.parentNode}}r=r.return}jm(function(){var st=f,mt=Ef(a),Rt=[];t:{var tt=M0.get(t);if(tt!==void 0){var pt=sc,Wt=t;switch(t){case"keypress":if(ic(a)===0)break t;case"keydown":case"keyup":pt=lM;break;case"focusin":Wt="focus",pt=Cf;break;case"focusout":Wt="blur",pt=Cf;break;case"beforeblur":case"afterblur":pt=Cf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":pt=Qm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":pt=Ky;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":pt=dM;break;case v0:case x0:case S0:pt=$y;break;case y0:pt=mM;break;case"scroll":case"scrollend":pt=jy;break;case"wheel":pt=_M;break;case"copy":case"cut":case"paste":pt=eM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":pt=$m;break;case"submit":pt=fM;break;case"toggle":case"beforetoggle":pt=xM}var te=(n&4)!==0,xe=!te&&(t==="scroll"||t==="scrollend"),nt=te?tt!==null?tt+"Capture":null:tt;te=[];for(var Q=st,ut;Q!==null;){var At=Q;if(ut=At.stateNode,At=At.tag,At!==5&&At!==26&&At!==27||ut===null||nt===null||(At=Po(Q,nt),At!=null&&te.push(pl(Q,At,ut))),xe)break;Q=Q.return}0<te.length&&(tt=new pt(tt,Wt,null,a,mt),Rt.push({event:tt,listeners:te}))}}if((n&7)===0){t:{if(pt=t==="mouseover"||t==="pointerover",tt=t==="mouseout"||t==="pointerout",pt&&a!==Mf&&(Wt=a.relatedTarget||a.fromElement)&&(Yt(Wt)||Wt[w]))break t;(tt||pt)&&(Wt=mt.window===mt?mt:(pt=mt.ownerDocument)?pt.defaultView||pt.parentWindow:window,tt?(pt=a.relatedTarget||a.toElement,tt=st,pt=pt?Yt(pt):null,pt!==null&&(xe=u(pt),te=pt.tag,pt!==xe||te!==5&&te!==27&&te!==6)&&(pt=null)):(tt=null,pt=st),tt!==pt&&(te=Qm,At="onMouseLeave",nt="onMouseEnter",Q="mouse",(t==="pointerout"||t==="pointerover")&&(te=$m,At="onPointerLeave",nt="onPointerEnter",Q="pointer"),xe=tt==null?Wt:oe(tt),ut=pt==null?Wt:oe(pt),Wt=new te(At,Q+"leave",tt,a,mt),Wt.target=xe,Wt.relatedTarget=ut,At=null,Yt(mt)===st&&(te=new te(nt,Q+"enter",pt,a,mt),te.target=ut,te.relatedTarget=xe,At=te),xe=At,te=tt&&pt?O(tt,pt,TE):null,tt!==null&&Z_(Rt,Wt,tt,te,!1),pt!==null&&xe!==null&&Z_(Rt,xe,pt,te,!0)))}t:{if(tt=st?oe(st):window,pt=tt.nodeName&&tt.nodeName.toLowerCase(),pt==="select"||pt==="input"&&tt.type==="file")var Qt=o0;else if(s0(tt))if(l0)Qt=CM;else{Qt=RM;var Ne=AM}else pt=tt.nodeName,!pt||pt.toLowerCase()!=="input"||tt.type!=="checkbox"&&tt.type!=="radio"?st&&yf(st.elementType)&&(Qt=o0):Qt=wM;if(Qt&&(Qt=Qt(t,st))){r0(Rt,Qt,a,mt);break t}Ne&&Ne(t,tt,st)}switch(Ne=st?oe(st):window,t){case"focusin":(s0(Ne)||Ne.contentEditable==="true")&&(wr=Ne,If=st,ko=null);break;case"focusout":ko=If=wr=null;break;case"mousedown":zf=!0;break;case"contextmenu":case"mouseup":case"dragend":zf=!1,g0(Rt,a,mt);break;case"selectionchange":if(DM)break;case"keydown":case"keyup":g0(Rt,a,mt)}var se;if(Df)t:{switch(t){case"compositionstart":var le="onCompositionStart";break t;case"compositionend":le="onCompositionEnd";break t;case"compositionupdate":le="onCompositionUpdate";break t}le=void 0}else Rr?i0(t,a)&&(le="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(le="onCompositionStart");le&&(t0&&a.locale!=="ko"&&(Rr||le!=="onCompositionStart"?le==="onCompositionEnd"&&Rr&&(se=Zm()):(os=mt,Af="value"in os?os.value:os.textContent,Rr=!0)),Ne=ou(st,le),0<Ne.length&&(le=new Jm(le,t,null,a,mt),Rt.push({event:le,listeners:Ne}),se?le.data=se:(se=a0(a),se!==null&&(le.data=se)))),(se=yM?MM(t,a):EM(t,a))&&(le=ou(st,"onBeforeInput"),0<le.length&&(Ne=new Jm("onBeforeInput","beforeinput",null,a,mt),Rt.push({event:Ne,listeners:le}),Ne.data=se)),yE(Rt,t,st,a,mt)}q_(Rt,n)})}function pl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function ou(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=Po(t,a),c!=null&&r.unshift(pl(t,c,f)),c=Po(t,n),c!=null&&r.push(pl(t,c,f))),t.tag===3)return r;t=t.return}return[]}function TE(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Z_(t,n,a,r,c){for(var f=n._reactName,g=[];a!==null&&a!==r;){var R=a,G=R.alternate,st=R.stateNode;if(R=R.tag,G!==null&&G===r)break;R!==5&&R!==26&&R!==27||st===null||(G=st,c?(st=Po(a,f),st!=null&&g.unshift(pl(a,st,G))):c||(st=Po(a,f),st!=null&&g.push(pl(a,st,G)))),a=a.return}g.length!==0&&t.push({event:n,listeners:g})}var AE=/\r\n?/g,RE=/\u0000|\uFFFD/g;function K_(t){return(typeof t=="string"?t:""+t).replace(AE,`
`).replace(RE,"")}function Q_(t,n){return n=K_(n),K_(t)===n}function Qe(t,n,a,r,c,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||br(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&br(t,""+r);else return;break;case"className":Pi(t,"class",r);break;case"tabIndex":Pi(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Pi(t,a,r);break;case"style":Wm(t,r,f);return;case"data":if(n!=="object"){Pi(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=ec(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Qe(t,n,"name",c.name,c,null),Qe(t,n,"formEncType",c.formEncType,c,null),Qe(t,n,"formMethod",c.formMethod,c,null),Qe(t,n,"formTarget",c.formTarget,c,null)):(Qe(t,n,"encType",c.encType,c,null),Qe(t,n,"method",c.method,c,null),Qe(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=ec(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=fa);return;case"onScroll":r!=null&&Ae("scroll",t);return;case"onScrollEnd":r!=null&&Ae("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=ec(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Ae("beforetoggle",t),Ae("toggle",t),Mi(t,"popover",r);break;case"xlinkActuate":_e(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":_e(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":_e(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":_e(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":_e(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":_e(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":_e(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":_e(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":_e(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Mi(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Wy.get(a)||a,Mi(t,a,r);else return}ue=!0}function xd(t,n,a,r,c,f){switch(a){case"style":Wm(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")br(t,r);else if(typeof r=="number"||typeof r=="bigint")br(t,""+r);else return;break;case"onScroll":r!=null&&Ae("scroll",t);return;case"onScrollEnd":r!=null&&Ae("scrollend",t);return;case"onClick":r!=null&&(t.onclick=fa);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!je.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=t[Xn]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,c);break t}ue=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Mi(t,a,r)}return}ue=!0}function Zn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ae("error",t),Ae("load",t);var r=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var g=a[f];if(g!=null)switch(f){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Qe(t,n,f,g,a,null)}}c&&Qe(t,n,"srcSet",a.srcSet,a,null),r&&Qe(t,n,"src",a.src,a,null);return;case"input":Ae("invalid",t);var R=f=g=c=null,G=null,st=null;for(r in a)if(a.hasOwnProperty(r)){var mt=a[r];if(mt!=null)switch(r){case"name":c=mt;break;case"type":g=mt;break;case"checked":G=mt;break;case"defaultChecked":st=mt;break;case"value":f=mt;break;case"defaultValue":R=mt;break;case"children":case"dangerouslySetInnerHTML":if(mt!=null)throw Error(s(137,n));break;default:Qe(t,n,r,mt,a,null)}}Vm(t,f,R,G,st,g,c,!1);return;case"select":Ae("invalid",t),r=g=f=null;for(c in a)if(a.hasOwnProperty(c)&&(R=a[c],R!=null))switch(c){case"value":f=R;break;case"defaultValue":g=R;break;case"multiple":r=R;default:Qe(t,n,c,R,a,null)}n=f,a=g,t.multiple=!!r,n!=null?Er(t,!!r,n,!1):a!=null&&Er(t,!!r,a,!0);return;case"textarea":Ae("invalid",t),f=c=r=null;for(g in a)if(a.hasOwnProperty(g)&&(R=a[g],R!=null))switch(g){case"value":r=R;break;case"defaultValue":c=R;break;case"children":f=R;break;case"dangerouslySetInnerHTML":if(R!=null)throw Error(s(91));break;default:Qe(t,n,g,R,a,null)}Xm(t,r,c,f);return;case"option":for(G in a)if(a.hasOwnProperty(G)&&(r=a[G],r!=null))switch(G){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Qe(t,n,G,r,a,null)}return;case"dialog":Ae("beforetoggle",t),Ae("toggle",t),Ae("cancel",t),Ae("close",t);break;case"iframe":case"object":Ae("load",t);break;case"video":case"audio":for(r=0;r<dl.length;r++)Ae(dl[r],t);break;case"image":Ae("error",t),Ae("load",t);break;case"details":Ae("toggle",t);break;case"embed":case"source":case"link":Ae("error",t),Ae("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(st in a)if(a.hasOwnProperty(st)&&(r=a[st],r!=null))switch(st){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Qe(t,n,st,r,a,null)}return;default:if(yf(n)){for(mt in a)a.hasOwnProperty(mt)&&(r=a[mt],r!==void 0&&xd(t,n,mt,r,a,void 0));return}}for(R in a)a.hasOwnProperty(R)&&(r=a[R],r!=null&&Qe(t,n,R,r,a,null))}var wE={};function CE(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,g=null,R=null,G=null,st=null,mt=null;for(pt in a){var Rt=a[pt];if(a.hasOwnProperty(pt)&&Rt!=null)switch(pt){case"checked":break;case"value":break;case"defaultValue":G=Rt;default:r.hasOwnProperty(pt)||Qe(t,n,pt,null,r,Rt)}}for(var tt in r){var pt=r[tt];if(Rt=a[tt],r.hasOwnProperty(tt)&&(pt!=null||Rt!=null))switch(tt){case"type":pt!==Rt&&(ue=!0),f=pt;break;case"name":pt!==Rt&&(ue=!0),c=pt;break;case"checked":pt!==Rt&&(ue=!0),st=pt;break;case"defaultChecked":pt!==Rt&&(ue=!0),mt=pt;break;case"value":pt!==Rt&&(ue=!0),g=pt;break;case"defaultValue":pt!==Rt&&(ue=!0),R=pt;break;case"children":case"dangerouslySetInnerHTML":if(pt!=null)throw Error(s(137,n));break;default:pt!==Rt&&Qe(t,n,tt,pt,r,Rt)}}xf(t,g,R,G,st,mt,f,c);return;case"select":pt=g=R=tt=null;for(f in a)if(G=a[f],a.hasOwnProperty(f)&&G!=null)switch(f){case"value":break;case"multiple":pt=G;default:r.hasOwnProperty(f)||Qe(t,n,f,null,r,G)}for(c in r)if(f=r[c],G=a[c],r.hasOwnProperty(c)&&(f!=null||G!=null))switch(c){case"value":f!==G&&(ue=!0),tt=f;break;case"defaultValue":f!==G&&(ue=!0),R=f;break;case"multiple":f!==G&&(ue=!0),g=f;default:f!==G&&Qe(t,n,c,f,r,G)}n=R,a=g,r=pt,tt!=null?Er(t,!!a,tt,!1):!!r!=!!a&&(n!=null?Er(t,!!a,n,!0):Er(t,!!a,a?[]:"",!1));return;case"textarea":pt=tt=null;for(R in a)if(c=a[R],a.hasOwnProperty(R)&&c!=null&&!r.hasOwnProperty(R))switch(R){case"value":break;case"children":break;default:Qe(t,n,R,null,r,c)}for(g in r)if(c=r[g],f=a[g],r.hasOwnProperty(g)&&(c!=null||f!=null))switch(g){case"value":c!==f&&(ue=!0),tt=c;break;case"defaultValue":c!==f&&(ue=!0),pt=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&Qe(t,n,g,c,r,f)}km(t,tt,pt);return;case"option":for(var Wt in a)if(tt=a[Wt],a.hasOwnProperty(Wt)&&tt!=null&&!r.hasOwnProperty(Wt))switch(Wt){case"selected":t.selected=!1;break;default:Qe(t,n,Wt,null,r,tt)}for(G in r)if(tt=r[G],pt=a[G],r.hasOwnProperty(G)&&tt!==pt&&(tt!=null||pt!=null))switch(G){case"selected":tt!==pt&&(ue=!0),t.selected=tt&&typeof tt!="function"&&typeof tt!="symbol";break;default:Qe(t,n,G,tt,r,pt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var te in a)tt=a[te],a.hasOwnProperty(te)&&tt!=null&&!r.hasOwnProperty(te)&&Qe(t,n,te,null,r,tt);for(st in r)if(tt=r[st],pt=a[st],r.hasOwnProperty(st)&&tt!==pt&&(tt!=null||pt!=null))switch(st){case"children":case"dangerouslySetInnerHTML":if(tt!=null)throw Error(s(137,n));break;default:Qe(t,n,st,tt,r,pt)}return;default:if(yf(n)){for(var xe in a)tt=a[xe],a.hasOwnProperty(xe)&&tt!==void 0&&!r.hasOwnProperty(xe)&&xd(t,n,xe,void 0,r,tt);for(mt in r)tt=r[mt],pt=a[mt],!r.hasOwnProperty(mt)||tt===pt||tt===void 0&&pt===void 0||xd(t,n,mt,tt,r,pt);return}}for(var nt in a)tt=a[nt],a.hasOwnProperty(nt)&&tt!=null&&!r.hasOwnProperty(nt)&&Qe(t,n,nt,null,r,tt);for(Rt in r)tt=r[Rt],pt=a[Rt],!r.hasOwnProperty(Rt)||tt===pt||tt==null&&pt==null||Qe(t,n,Rt,tt,r,pt)}function J_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function NE(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],f=c.transferSize,g=c.initiatorType,R=c.duration;if(f&&R&&J_(g)){for(g=0,R=c.responseEnd,r+=1;r<a.length;r++){var G=a[r],st=G.startTime;if(st>R)break;var mt=G.transferSize,Rt=G.initiatorType;mt&&J_(Rt)&&(G=G.responseEnd,g+=mt*(G<R?1:(R-st)/(G-st)))}if(--r,n+=8*(f+g)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Sd=null,yd=null;function ml(t){return t.nodeType===9?t:t.ownerDocument}function $_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function tv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function ev(t,n,a,r){return a=ml(a).createElement(t),a[Ln]=r,a[Xn]=n,Zn(a,t,n),kt(a),a}function Md(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Ed=null;function DE(){var t=window.event;return t&&t.type==="popstate"?t===Ed?!1:(Ed=t,!0):(Ed=null,!1)}var bd=typeof setTimeout=="function"?setTimeout:void 0,LE=typeof clearTimeout=="function"?clearTimeout:void 0,nv=typeof Promise=="function"?Promise:void 0,iv=typeof requestAnimationFrame=="function"?requestAnimationFrame:bd,UE=typeof queueMicrotask=="function"?queueMicrotask:typeof nv<"u"?function(t){return nv.resolve(null).then(t).catch(OE)}:bd;function OE(t){setTimeout(function(){throw t})}function Rs(t){return t==="head"}function av(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),oo(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Ld(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Ld(a);for(var f=a.firstChild;f;){var g=f.nextSibling,R=f.nodeName;f[Ft]||R==="SCRIPT"||R==="STYLE"||R==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=g}}else a==="body"&&Ld(t.ownerDocument.body);a=c}while(a);oo(n)}function sv(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function rv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function ov(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function PE(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Td(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return PE(n,a,t)}function IE(t){return t.documentElement.clientHeight}function zE(t){this.addEventListener("load",t),this.addEventListener("error",t)}function FE(t,n,a,r,c,f,g,R,G){var st=n.nodeType===9?n:n.ownerDocument;try{var mt=st.startViewTransition({update:function(){var tt=st.defaultView,pt=tt.navigation&&tt.navigation.transition,Wt=st.fonts.status;r();var te=[];if(Wt==="loaded"&&(IE(st),st.fonts.status==="loading"&&te.push(st.fonts.ready)),Wt=te.length,t!==null)for(var xe=t.suspenseyImages,nt=0,Q=0;Q<xe.length;Q++){var ut=xe[Q];if(!ut.complete){var At=ut.getBoundingClientRect();if(0<At.bottom&&0<At.right&&At.top<tt.innerHeight&&At.left<tt.innerWidth){if(nt+=wv(ut),nt>uu){te.length=Wt;break}ut=new Promise(zE.bind(ut)),te.push(ut)}}}if(0<te.length)return tt=Promise.race([Promise.all(te),new Promise(function(Qt){return setTimeout(Qt,500)})]).then(c,c),(pt?Promise.allSettled([pt.finished,tt]):tt).then(f,f);if(c(),pt)return pt.finished.then(f,f);f()},types:a});st.__reactViewTransition=mt;var Rt=[];return mt.ready.then(function(){for(var tt=st.documentElement.getAnimations({subtree:!0}),pt=0;pt<tt.length;pt++){var Wt=tt[pt],te=Wt.effect,xe=te.pseudoElement;if(xe!=null&&xe.startsWith("::view-transition")){Rt.push(Wt),Wt=te.getKeyframes();for(var nt=xe=void 0,Q=!0,ut=0;ut<Wt.length;ut++){var At=Wt[ut],Qt=At.width;if(xe===void 0)xe=Qt;else if(xe!==Qt){Q=!1;break}if(Qt=At.height,nt===void 0)nt=Qt;else if(nt!==Qt){Q=!1;break}delete At.width,delete At.height,At.transform==="none"&&delete At.transform}Q&&xe!==void 0&&nt!==void 0&&(te.setKeyframes(Wt),Q=getComputedStyle(te.target,te.pseudoElement),Q.width!==xe||Q.height!==nt)&&(Q=Wt[0],Q.width=xe,Q.height=nt,Q=Wt[Wt.length-1],Q.width=xe,Q.height=nt,te.setKeyframes(Wt))}}g()},function(tt){st.__reactViewTransition===mt&&(st.__reactViewTransition=null);try{if(typeof tt=="object"&&tt!==null)switch(tt.name){case"InvalidStateError":(tt.message==="View transition was skipped because document visibility state is hidden."||tt.message==="Skipping view transition because document visibility state has become hidden."||tt.message==="Skipping view transition because viewport size changed."||tt.message==="Transition was aborted because of invalid state")&&(tt=null)}tt!==null&&G(tt)}finally{r(),c(),g()}}),mt.finished.finally(function(){for(var tt=0;tt<Rt.length;tt++)Rt[tt].cancel();st.__reactViewTransition===mt&&(st.__reactViewTransition=null),R()}),mt}catch{return r(),c(),g(),null}}function fr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}fr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:M({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},fr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[c])}return r},fr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function lv(t){return{name:t,group:new fr("group",t),imagePair:new fr("image-pair",t),old:new fr("old",t),new:new fr("new",t)}}function Ci(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Ci.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(uv(f,t,n,a)===-1){var g=this,R=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(R=function(G){g.removeEventListener(t,n,a),typeof n=="function"?n.call(this,G):n.handleEvent(G)}),r!==null&&(c=g.removeEventListener.bind(g,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=eo(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:R,cleanup:c}),_(this._fragmentFiber.child,!1,BE,t,R,r)}this._eventListeners=f}};function BE(t,n,a,r){return S(t).addEventListener(n,a,r),!1}Ci.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=uv(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var f=c.cleanup;c=eo(c.optionsOrUseCapture),_(this._fragmentFiber.child,!1,HE,t,a,c),r.splice(n,1),f!==null&&f()}};function HE(t,n,a,r){return S(t).removeEventListener(n,a,r),!1}function eo(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function cv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function uv(t,n,a,r){if(t.length===0)return-1;r=cv(r);for(var c=0;c<t.length;c++){var f=t[c];if(f.type===n&&f.listener===a&&cv(f.optionsOrUseCapture)===r)return c}return-1}Ci.prototype.dispatchEvent=function(t){var n=v(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];r.addEventListener(f.type,f.attachedListener,eo(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)f=a[c],r.removeEventListener(f.type,f.attachedListener,eo(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},Ci.prototype.focus=function(t){_(this._fragmentFiber.child,!0,fv,t,void 0,void 0)};function fv(t,n){return t.tag===6?!1:(t=S(t),JE(t,n))}Ci.prototype.focusLast=function(t){var n=[];_(this._fragmentFiber.child,!0,Ad,n,void 0,void 0);for(var a=n.length-1;0<=a&&!fv(n[a],t);a--);};function Ad(t,n){return n.push(t),!1}Ci.prototype.blur=function(){var t=v(this._fragmentFiber);t!==null&&(t=S(t),t=ml(t).activeElement,t!==null&&_(this._fragmentFiber.child,!1,GE,t,void 0,void 0))};function GE(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}Ci.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),_(this._fragmentFiber.child,!1,VE,t,void 0,void 0)};function VE(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}Ci.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),_(this._fragmentFiber.child,!1,kE,t,void 0,void 0);for(var a=n=0;a<na.length;a++){var r=na[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):na[n++]=r}na.length=n}};function kE(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var na=[],Rd=!1;function XE(t,n,a){na.push({fragmentInstance:t,observer:n,instance:a}),Rd||(Rd=!0,$E(function(){Rd=!1;var r=na;na=[];for(var c=0;c<r.length;c++){var f=r[c];f.observer.unobserve(f.instance)}}))}Ci.prototype.getClientRects=function(){var t=[];return _(this._fragmentFiber.child,!1,YE,t,void 0,void 0),t};function YE(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}Ci.prototype.getRootNode=function(t){var n=v(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},Ci.prototype.compareDocumentPosition=function(t){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];_(this._fragmentFiber.child,!1,Ad,a,void 0,void 0);var r=S(n);if(a.length===0){if(a=r,E(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),c=S(a[a.length-1]);var f=E(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),R=c.compareDocumentPosition(t),G=g&Node.DOCUMENT_POSITION_CONTAINED_BY||R&Node.DOCUMENT_POSITION_CONTAINED_BY;return R=r&&f&&g&Node.DOCUMENT_POSITION_FOLLOWING&&R&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&c===t||G||R?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||WE(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function WE(t,n,a,r,c){var f=Yt(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=v(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=O(a,f,F),n===null?n=!1:(_(n,!0,P,f,a),f=y,y=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=O(r,f,F),n===null?n=!1:(_(n,!0,U,f,r),f=y,T=y=null,n=f!==null)),n):!1}function hv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Ci.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];_(this._fragmentFiber.child,!1,Ad,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=b(this._fragmentFiber);if(r=a?r[1]||r[0]||v(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=S(r),hv(t,a);return}if(r=S(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=S(c),hv(c,a)):S(c).scrollIntoView(t),r+=a?-1:1}};function qE(t,n){return t=S(t),dv(t,n),!1}function dv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function pv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,eo(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var g=0,R=0;R<na.length;R++){var G=na[R];(G.fragmentInstance!==n||G.observer!==f||G.instance!==t)&&(na[g++]=G)}na.length=g,f.observe(t)}),dv(t,n))}function jE(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,eo(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?XE(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function wd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":wd(a),Bt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function ZE(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Ft])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Xi(t.nextSibling),t===null)break}return null}function KE(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Xi(t.nextSibling),t===null))return null;return t}function mv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Xi(t.nextSibling),t===null))return null;return t}function Cd(t){return t.data==="$?"||t.data==="$~"}function Nd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function QE(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Xi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Dd=null;function gv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Xi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function _v(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function JE(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function $E(t){iv(function(){iv(function(n){return t(n)})})}function vv(t,n,a){switch(n=ml(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function xv(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&Qe(t,n,r,null,wE,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===fa&&(t.onclick=null),Bt(t)}function Ld(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Bt(t)}var Yi=new Map,Sv=new Set;function gl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ja=Ht.d;Ht.d={f:tb,r:eb,D:nb,C:ib,L:ab,m:sb,X:ob,S:rb,M:lb};function tb(){var t=ja.f(),n=eu();return t||n}function eb(t){var n=Jt(t);n!==null&&n.tag===5&&n.type==="form"?Mg(n):ja.r(t)}var no=typeof document>"u"?null:document;function yv(t,n,a){var r=no;if(r&&typeof n=="string"&&n){var c=zi(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Sv.has(c)||(Sv.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Zn(n,"link",t),kt(n),r.head.appendChild(n)))}}function nb(t){ja.D(t),yv("dns-prefetch",t,null)}function ib(t,n){ja.C(t,n),yv("preconnect",t,n)}function ab(t,n,a){ja.L(t,n,a);var r=no;if(r&&t&&n){var c='link[rel="preload"][as="'+zi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+zi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+zi(a.imageSizes)+'"]')):c+='[href="'+zi(t)+'"]';var f=c;switch(n){case"style":f=io(t);break;case"script":f=ao(t)}if(!(Yi.has(f)||(t=M({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Yi.set(f,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(_l(f))||n==="script"&&r.querySelector(vl(f))))){var g=r.createElement("link");Zn(g,"link",t),n==="style"&&(g[Zt]=!0,g.onload=g.onerror=function(){ye(g)}),kt(g),r.head.appendChild(g)}}}function sb(t,n){ja.m(t,n);var a=no;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+zi(r)+'"][href="'+zi(t)+'"]',f=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=ao(t)}if(!Yi.has(f)&&(t=M({rel:"modulepreload",href:t},n),Yi.set(f,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(vl(f)))return}r=a.createElement("link"),Zn(r,"link",t),kt(r),a.head.appendChild(r)}}}function rb(t,n,a){ja.S(t,n,a);var r=no;if(r&&t){var c=ge(r).hoistableStyles,f=io(t);n=n||"default";var g=c.get(f);if(!g){var R={loading:0,preload:null};if(g=r.querySelector(_l(f)))R.loading=5;else{t=M({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Yi.get(f))&&Ud(t,a);var G=g=r.createElement("link");kt(G),Zn(G,"link",t),G._p=new Promise(function(st,mt){G.onload=st,G.onerror=mt}),G.addEventListener("load",function(){R.loading|=1}),G.addEventListener("error",function(){R.loading|=2}),R.loading|=4,lu(g,n,r)}g={type:"stylesheet",instance:g,count:1,state:R},c.set(f,g)}}}function ob(t,n){ja.X(t,n);var a=no;if(a&&t){var r=ge(a).hoistableScripts,c=ao(t),f=r.get(c);f||(f=a.querySelector(vl(c)),f||(t=M({src:t,async:!0},n),(n=Yi.get(c))&&Od(t,n),f=a.createElement("script"),kt(f),Zn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function lb(t,n){ja.M(t,n);var a=no;if(a&&t){var r=ge(a).hoistableScripts,c=ao(t),f=r.get(c);f||(f=a.querySelector(vl(c)),f||(t=M({src:t,async:!0,type:"module"},n),(n=Yi.get(c))&&Od(t,n),f=a.createElement("script"),kt(f),Zn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function Mv(t,n,a,r){var c=(c=dn.current)?gl(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=io(a.href),n=ge(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=io(a.href);var f=ge(c).hoistableStyles,g=f.get(t);if(g||(c=c.ownerDocument||c,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,g),(f=c.querySelector(_l(t)))?f._p||(g.instance=f,g.state.loading=5):(f=Yi.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Yi.set(t,f)),cb(c,t,f,g.state))),n&&r===null)throw Error(s(528,""));return g}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=ao(a),n=ge(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function io(t){return'href="'+zi(t)+'"'}function _l(t){return'link[rel="stylesheet"]['+t+"]"}function Ev(t){return M({},t,{"data-precedence":t.precedence,precedence:null})}function cb(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Zt]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Zt]=!0,n.onload=n.onerror=ye.bind(null,n),Zn(n,"link",a),kt(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function ao(t){return'[src="'+zi(t)+'"]'}function vl(t){return"script[async]"+t}function bv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+zi(a.href)+'"]');if(r)return n.instance=r,kt(r),r;var c=M({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),kt(r),Zn(r,"style",c),lu(r,a.precedence,t),n.instance=r;case"stylesheet":c=io(a.href);var f=t.querySelector(_l(c));if(f)return n.state.loading|=4,n.instance=f,kt(f),f;r=Ev(a),(c=Yi.get(c))&&Ud(r,c),f=(t.ownerDocument||t).createElement("link"),kt(f);var g=f;return g._p=new Promise(function(R,G){g.onload=R,g.onerror=G}),Zn(f,"link",r),n.state.loading|=4,lu(f,a.precedence,t),n.instance=f;case"script":return f=ao(a.src),(c=t.querySelector(vl(f)))?(n.instance=c,kt(c),c):(r=a,(c=Yi.get(f))&&(r=M({},a),Od(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),kt(c),Zn(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,lu(r,a.precedence,t));return n.instance}function lu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,f=c,g=0;g<r.length;g++){var R=r[g];if(R.dataset.precedence===n)f=R;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Ud(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Od(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var cu=null;function Tv(t,n,a){if(cu===null){var r=new Map,c=cu=new Map;c.set(a,r)}else c=cu,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[Ft]||f[Ln]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var g=f.getAttribute(n)||"";g=t+g;var R=r.get(g);R?R.push(f):r.set(g,[f])}}return r}function Pd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function ub(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Av(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Rv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function wv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Cv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=wv(n),t.suspenseyImages.push(n)),t=db.bind(t),n.decode().then(t,t))}function fb(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=io(r.href),f=n.querySelector(_l(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=xl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,kt(f);return}f=n.ownerDocument||n,r=Ev(r),(c=Yi.get(c))&&Ud(r,c),f=f.createElement("link"),kt(f);var g=f;g._p=new Promise(function(R,G){g.onload=R,g.onerror=G}),Zn(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=xl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var uu=0;function hb(t,n){return t.stylesheets&&t.count===0&&hu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&hu(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&uu===0&&(uu=62500*NE());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&hu(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>uu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function Nv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)hu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function xl(){this.count--,Nv(this)}function db(){this.imgCount--,Nv(this)}var fu=null;function hu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,fu=new Map,n.forEach(pb,t),fu=null,xl.call(t))}function pb(t,n){if(!(n.state.loading&4)){var a=fu.get(t);if(a)var r=a.get(null);else{a=new Map,fu.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var g=c[f];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),r=g)}r&&a.set(null,r)}c=n.instance,g=c.getAttribute("data-precedence"),f=a.get(g)||r,f===r&&a.set(null,c),a.set(g,c),this.count++,r=xl.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var so={$$typeof:it,Provider:null,Consumer:null,_currentValue:pe,_currentValue2:pe,_threadCount:0};function mb(t,n,a,r,c,f,g,R,G){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=rs(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=rs(0),this.hiddenUpdates=rs(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=G,this.transitionTypes=null,this.incompleteTransitions=new Map}function Dv(t,n,a,r,c,f,g,R,G,st,mt,Rt){return t=new mb(t,n,a,g,G,st,mt,Rt,R),n=1,f===!0&&(n|=24),f=di(3,null,null,n),t.current=f,f.stateNode=t,n=Kf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},th(f),t}function Lv(t){return t?(t=Dr,t):Dr}function Uv(t,n,a,r,c,f){c=Lv(c),r.context===null?r.context=c:r.pendingContext=c,r=ms(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=gs(t,r,n),a!==null&&(_i(a,t,n),Ko(a,t,n))}function Ov(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Id(t,n){Ov(t,n),(t=t.alternate)&&Ov(t,n)}function Pv(t){if(t.tag===13||t.tag===31){var n=js(t,67108864);n!==null&&_i(n,t,67108864),Id(t,67108864)}}function Iv(t){if(t.tag===13||t.tag===31){var n=wi();n=Ua(n);var a=js(t,n);a!==null&&_i(a,t,n),Id(t,n)}}var ro=!0;function gb(t,n,a,r){var c=wt.T;wt.T=null;var f=Ht.p;try{Ht.p=2,zd(t,n,a,r)}finally{Ht.p=f,wt.T=c}}function _b(t,n,a,r){var c=wt.T;wt.T=null;var f=Ht.p;try{Ht.p=8,zd(t,n,a,r)}finally{Ht.p=f,wt.T=c}}function zd(t,n,a,r){if(ro){var c=Fd(r);if(c===null)vd(t,n,r,du,a),Fv(t,r);else if(xb(c,t,n,a,r))r.stopPropagation();else if(Fv(t,r),n&4&&-1<vb.indexOf(t)){for(;c!==null;){var f=Jt(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var g=fi(f.pendingLanes);if(g!==0){var R=f;for(R.pendingLanes|=2,R.entangledLanes|=2;g;){var G=1<<31-Dt(g);R.entanglements[1]|=G,g&=~G}ya(f),(Ge&6)===0&&(Jc=vt()+500,hl(0))}}break;case 31:case 13:R=js(f,2),R!==null&&_i(R,f,2),eu(),Id(f,2)}if(f=Fd(r),f===null&&vd(t,n,r,du,a),f===c)break;c=f}c!==null&&r.stopPropagation()}else vd(t,n,r,null,a)}}function Fd(t){return t=Ef(t),Bd(t)}var du=null;function Bd(t){if(du=null,t=Yt(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return du=t,null}function zv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(St()){case zt:return 2;case k:return 8;case yt:case xt:return 32;case I:return 268435456;default:return 32}default:return 32}}var Hd=!1,ws=null,Cs=null,Ns=null,Sl=new Map,yl=new Map,Ds=[],vb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Fv(t,n){switch(t){case"focusin":case"focusout":ws=null;break;case"dragenter":case"dragleave":Cs=null;break;case"mouseover":case"mouseout":Ns=null;break;case"pointerover":case"pointerout":Sl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":yl.delete(n.pointerId)}}function Ml(t,n,a,r,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[c]},n!==null&&(n=Jt(n),n!==null&&Pv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function xb(t,n,a,r,c){switch(n){case"focusin":return ws=Ml(ws,t,n,a,r,c),!0;case"dragenter":return Cs=Ml(Cs,t,n,a,r,c),!0;case"mouseover":return Ns=Ml(Ns,t,n,a,r,c),!0;case"pointerover":var f=c.pointerId;return Sl.set(f,Ml(Sl.get(f)||null,t,n,a,r,c)),!0;case"gotpointercapture":return f=c.pointerId,yl.set(f,Ml(yl.get(f)||null,t,n,a,r,c)),!0}return!1}function Bv(t){var n=Yt(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,$l(t.priority,function(){Iv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,$l(t.priority,function(){Iv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function pu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Fd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Mf=r,a.target.dispatchEvent(r),Mf=null}else return n=Jt(a),n!==null&&Pv(n),t.blockedOn=a,!1;n.shift()}return!0}function Hv(t,n,a){pu(t)&&a.delete(n)}function Sb(){Hd=!1,ws!==null&&pu(ws)&&(ws=null),Cs!==null&&pu(Cs)&&(Cs=null),Ns!==null&&pu(Ns)&&(Ns=null),Sl.forEach(Hv),yl.forEach(Hv)}function mu(t,n){t.blockedOn===n&&(t.blockedOn=null,Hd||(Hd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Sb)))}var gu=null;function Gv(t){gu!==t&&(gu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){gu===t&&(gu=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(Bd(r||a)===null)continue;break}var f=Jt(a);f!==null&&(t.splice(n,3),n-=3,yh(f,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function oo(t){function n(G){return mu(G,t)}ws!==null&&mu(ws,t),Cs!==null&&mu(Cs,t),Ns!==null&&mu(Ns,t),Sl.forEach(n),yl.forEach(n);for(var a=0;a<Ds.length;a++){var r=Ds[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Ds.length&&(a=Ds[0],a.blockedOn===null);)Bv(a),a.blockedOn===null&&Ds.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],f=a[r+1],g=c[Xn]||null;if(typeof f=="function")g||Gv(a);else if(g){var R=null;if(f&&f.hasAttribute("formAction")){if(c=f,g=f[Xn]||null)R=g.formAction;else if(Bd(c)!==null)continue}else R=g.action;typeof R=="function"?a[r+1]=R:(a.splice(r,3),r-=3),Gv(a)}}}function Vv(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(g){return c=g})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Gd(t){this._internalRoot=t}_u.prototype.render=Gd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=wi();Uv(a,r,t,n,null,null)},_u.prototype.unmount=Gd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Uv(t.current,2,null,t,null,null),eu(),n[w]=null}};function _u(t){this._internalRoot=t}_u.prototype.unstable_scheduleHydration=function(t){if(t){var n=Oa();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Ds.length&&n!==0&&n<Ds[a].priority;a++);Ds.splice(a,0,t),a===0&&Bv(t)}};var kv=e.version;if(kv!=="19.3.1")throw Error(s(527,kv,"19.3.1"));Ht.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?x(t):null,t=t===null?null:t.stateNode,t};var yb={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:wt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var vu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!vu.isDisabled&&vu.supportsFiber)try{rt=vu.inject(yb),Tt=vu}catch{}}return bl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=Lg,f=Ug,g=Og;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=Dv(t,1,!1,null,null,a,r,null,c,f,g,Vv),t[w]=n.current,_d(t),new Gd(n)},bl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",f=Lg,g=Ug,R=Og,G=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(R=a.onRecoverableError),a.formState!==void 0&&(G=a.formState)),n=Dv(t,1,!0,n,a??null,r,c,G,f,g,R,Vv),n.context=Lv(null),a=n.current,r=wi(),r=Ua(r),c=ms(r),c.callback=null,gs(a,c,r),a=r,n.current.lanes=a,be(n,a),ya(n),t[w]=n.current,_d(t),new _u(n)},bl.version="19.3.1",bl}var $v;function Db(){if($v)return Xd.exports;$v=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Xd.exports=Nb(),Xd.exports}var Lb=Db();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sm="187",To={ROTATE:0,DOLLY:1,PAN:2},Eo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ub=0,tx=1,Ob=2,Ku=1,pS=2,Ol=3,Sr=0,Si=1,Aa=2,Ao=0,Hl=1,ex=2,nx=3,ix=4,Pb=5,Mo=100,Ib=101,zb=102,Fb=103,Bb=104,Hb=200,Gb=201,Vb=202,kb=203,mS=204,gS=205,Xb=206,Yb=207,Wb=208,qb=209,jb=210,Zb=211,Kb=212,Qb=213,Jb=214,Rp=0,wp=1,Cp=2,kl=3,Np=4,Dp=5,Lp=6,Up=7,_S=0,$b=1,t1=2,ns=0,vS=1,xS=2,SS=3,yS=4,MS=5,ES=6,bS=7,TS=300,wo=301,Xl=302,jd=303,Zd=304,Op=1e3,es=1001,Pp=1002,Jn=1003,e1=1004,xu=1005,xi=1006,Kd=1007,Gs=1008,Li=1009,AS=1010,RS=1011,Yl=1012,ym=1013,Na=1014,Ra=1015,Da=1016,Mm=1017,Em=1018,Co=1020,wS=35902,CS=35899,NS=1021,DS=1022,wa=1023,ks=1026,Vs=1027,LS=1028,bm=1029,yr=1030,Tm=1031,Am=1033,Qu=33776,Ju=33777,$u=33778,tf=33779,Ip=35840,zp=35841,Fp=35842,Bp=35843,Hp=36196,Gp=37492,Vp=37496,kp=37488,Xp=37489,sf=37490,Yp=37491,Wp=37808,qp=37809,jp=37810,Zp=37811,Kp=37812,Qp=37813,Jp=37814,$p=37815,tm=37816,em=37817,nm=37818,im=37819,am=37820,sm=37821,rm=36492,om=36494,lm=36495,cm=36283,um=36284,rf=36285,fm=36286,n1=3200,hm=0,i1=1,Hs="",qi="srgb",of="srgb-linear",lf="linear",Je="srgb",Qd=7680,a1=519,s1=512,r1=513,o1=514,US=515,l1=516,c1=517,OS=518,PS=519,u1=35044,ax="300 es",la=2e3,Wl=2001;function f1(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function cf(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function h1(){const o=cf("canvas");return o.style.display="block",o}const sx={};function rx(...o){const e="THREE."+o.shift();console.log(e,...o)}function IS(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function fe(...o){o=IS(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...o)}}function Be(...o){o=IS(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...o)}}function ef(...o){const e=o.join(" ");e in sx||(sx[e]=!0,fe(...o))}function d1(o,e,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}const p1={[Rp]:Rp,[Cp]:Lp,[Np]:Np,[kl]:Dp,[wp]:wp,[Lp]:Cp,[Up]:Up,[Dp]:kl};class Xs{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let u=0,h=l.length;u<h;u++)l[u].call(this,e);e.target=null}}}const ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ox=1234567;const Gl=Math.PI/180,ql=180/Math.PI;function Lo(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(ei[o&255]+ei[o>>8&255]+ei[o>>16&255]+ei[o>>24&255]+"-"+ei[e&255]+ei[e>>8&255]+"-"+ei[e>>16&15|64]+ei[e>>24&255]+"-"+ei[i&63|128]+ei[i>>8&255]+"-"+ei[i>>16&255]+ei[i>>24&255]+ei[s&255]+ei[s>>8&255]+ei[s>>16&255]+ei[s>>24&255]).toLowerCase()}function Ee(o,e,i){return Math.max(e,Math.min(i,o))}function Rm(o,e){return(o%e+e)%e}function m1(o,e,i,s,l){return s+(o-e)*(l-s)/(i-e)}function g1(o,e,i){return o!==e?(i-o)/(e-o):0}function Vl(o,e,i){return(1-i)*o+i*e}function _1(o,e,i,s){return Vl(o,e,1-Math.exp(-i*s))}function v1(o,e=1){return e-Math.abs(Rm(o,e*2)-e)}function x1(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function S1(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function y1(o,e){return o+Math.floor(Math.random()*(e-o+1))}function M1(o,e){return o+Math.random()*(e-o)}function E1(o){return o*(.5-Math.random())}function b1(o){o!==void 0&&(ox=o);let e=ox+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function T1(o){return o*Gl}function A1(o){return o*ql}function R1(o){return o>0&&Number.isInteger(o)&&2**Math.round(Math.log2(o))===o}function w1(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function zS(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function C1(o,e,i,s,l){const u=Math.cos,h=Math.sin,d=u(i/2),p=h(i/2),m=u((e+s)/2),x=h((e+s)/2),_=u((e-s)/2),v=h((e-s)/2),E=u((s-e)/2),b=h((s-e)/2);switch(l){case"XYX":o.set(d*x,p*_,p*v,d*m);break;case"YZY":o.set(p*v,d*x,p*_,d*m);break;case"ZXZ":o.set(p*_,p*v,d*x,d*m);break;case"XZX":o.set(d*x,p*b,p*E,d*m);break;case"YXY":o.set(p*E,d*x,p*b,d*m);break;case"ZYZ":o.set(p*b,p*E,d*x,d*m);break;default:fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function wm(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function FS(o,e){if(e.constructor===Float32Array)return o;const i=wm(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function BS(o,e){if(e.constructor===Float32Array)return o;const i=wm(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const Pl={DEG2RAD:Gl,RAD2DEG:ql,generateUUID:Lo,clamp:Ee,euclideanModulo:Rm,mapLinear:m1,inverseLerp:g1,lerp:Vl,damp:_1,pingpong:v1,smoothstep:x1,smootherstep:S1,randInt:y1,randFloat:M1,randFloatSpread:E1,seededRandom:b1,degToRad:T1,radToDeg:A1,isPowerOfTwo:R1,ceilPowerOfTwo:w1,floorPowerOfTwo:zS,setQuaternionFromProperEuler:C1,normalize:BS,denormalize:FS},Fm=class Fm{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ee(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ee(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-e.x,h=this.y-e.y;return this.x=u*s-h*l+e.x,this.y=u*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Fm.prototype.isVector2=!0;let ce=Fm;class kn{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,u,h,d){let p=s[l+0],m=s[l+1],x=s[l+2],_=s[l+3],v=u[h+0],E=u[h+1],b=u[h+2],L=u[h+3];if(_!==L||p!==v||m!==E||x!==b){let S=p*v+m*E+x*b+_*L;S<0&&(v=-v,E=-E,b=-b,L=-L,S=-S);let y=1-d;if(S<.9995){const T=Math.acos(S),P=Math.sin(T);y=Math.sin(y*T)/P,d=Math.sin(d*T)/P,p=p*y+v*d,m=m*y+E*d,x=x*y+b*d,_=_*y+L*d}else{p=p*y+v*d,m=m*y+E*d,x=x*y+b*d,_=_*y+L*d;const T=1/Math.sqrt(p*p+m*m+x*x+_*_);p*=T,m*=T,x*=T,_*=T}}e[i]=p,e[i+1]=m,e[i+2]=x,e[i+3]=_}static multiplyQuaternionsFlat(e,i,s,l,u,h){const d=s[l],p=s[l+1],m=s[l+2],x=s[l+3],_=u[h],v=u[h+1],E=u[h+2],b=u[h+3];return e[i]=d*b+x*_+p*E-m*v,e[i+1]=p*b+x*v+m*_-d*E,e[i+2]=m*b+x*E+d*v-p*_,e[i+3]=x*b-d*_-p*v-m*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,u=e._z,h=e._order,d=Math.cos,p=Math.sin,m=d(s/2),x=d(l/2),_=d(u/2),v=p(s/2),E=p(l/2),b=p(u/2);switch(h){case"XYZ":this._x=v*x*_+m*E*b,this._y=m*E*_-v*x*b,this._z=m*x*b+v*E*_,this._w=m*x*_-v*E*b;break;case"YXZ":this._x=v*x*_+m*E*b,this._y=m*E*_-v*x*b,this._z=m*x*b-v*E*_,this._w=m*x*_+v*E*b;break;case"ZXY":this._x=v*x*_-m*E*b,this._y=m*E*_+v*x*b,this._z=m*x*b+v*E*_,this._w=m*x*_-v*E*b;break;case"ZYX":this._x=v*x*_-m*E*b,this._y=m*E*_+v*x*b,this._z=m*x*b-v*E*_,this._w=m*x*_+v*E*b;break;case"YZX":this._x=v*x*_+m*E*b,this._y=m*E*_+v*x*b,this._z=m*x*b-v*E*_,this._w=m*x*_-v*E*b;break;case"XZY":this._x=v*x*_-m*E*b,this._y=m*E*_-v*x*b,this._z=m*x*b+v*E*_,this._w=m*x*_+v*E*b;break;default:fe("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],u=i[8],h=i[1],d=i[5],p=i[9],m=i[2],x=i[6],_=i[10],v=s+d+_;if(v>0){const E=.5/Math.sqrt(v+1);this._w=.25/E,this._x=(x-p)*E,this._y=(u-m)*E,this._z=(h-l)*E}else if(s>d&&s>_){const E=2*Math.sqrt(1+s-d-_);this._w=(x-p)/E,this._x=.25*E,this._y=(l+h)/E,this._z=(u+m)/E}else if(d>_){const E=2*Math.sqrt(1+d-s-_);this._w=(u-m)/E,this._x=(l+h)/E,this._y=.25*E,this._z=(p+x)/E}else{const E=2*Math.sqrt(1+_-s-d);this._w=(h-l)/E,this._x=(u+m)/E,this._y=(p+x)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ee(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,u=e._z,h=e._w,d=i._x,p=i._y,m=i._z,x=i._w;return this._x=s*x+h*d+l*m-u*p,this._y=l*x+h*p+u*d-s*m,this._z=u*x+h*m+s*p-l*d,this._w=h*x-s*d-l*p-u*m,this._onChangeCallback(),this}slerp(e,i){let s=e._x,l=e._y,u=e._z,h=e._w,d=this.dot(e);d<0&&(s=-s,l=-l,u=-u,h=-h,d=-d);let p=1-i;if(d<.9995){const m=Math.acos(d),x=Math.sin(m);p=Math.sin(p*m)/x,i=Math.sin(i*m)/x,this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+h*i,this._onChangeCallback()}else this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+h*i,this.normalize();return this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Bm=class Bm{constructor(e=0,i=0,s=0){this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(lx.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(lx.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=e.elements,h=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*h,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*h,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,u=e.x,h=e.y,d=e.z,p=e.w,m=2*(h*l-d*s),x=2*(d*i-u*l),_=2*(u*s-h*i);return this.x=i+p*m+h*_-d*x,this.y=s+p*x+d*m-u*_,this.z=l+p*_+u*x-h*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this.z=Ee(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this.z=Ee(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ee(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,u=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-u*d,this.y=u*h-s*p,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Jd.copy(this).projectOnVector(e),this.sub(Jd)}reflect(e){return this.sub(Jd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ee(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bm.prototype.isVector3=!0;let J=Bm;const Jd=new J,lx=new kn,Hm=class Hm{constructor(e,i,s,l,u,h,d,p,m){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,h,d,p,m)}set(e,i,s,l,u,h,d,p,m){const x=this.elements;return x[0]=e,x[1]=l,x[2]=d,x[3]=i,x[4]=u,x[5]=p,x[6]=s,x[7]=h,x[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,h=s[0],d=s[3],p=s[6],m=s[1],x=s[4],_=s[7],v=s[2],E=s[5],b=s[8],L=l[0],S=l[3],y=l[6],T=l[1],P=l[4],U=l[7],F=l[2],O=l[5],M=l[8];return u[0]=h*L+d*T+p*F,u[3]=h*S+d*P+p*O,u[6]=h*y+d*U+p*M,u[1]=m*L+x*T+_*F,u[4]=m*S+x*P+_*O,u[7]=m*y+x*U+_*M,u[2]=v*L+E*T+b*F,u[5]=v*S+E*P+b*O,u[8]=v*y+E*U+b*M,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],m=e[7],x=e[8];return i*h*x-i*d*m-s*u*x+s*d*p+l*u*m-l*h*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],m=e[7],x=e[8],_=x*h-d*m,v=d*p-x*u,E=m*u-h*p,b=i*_+s*v+l*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const L=1/b;return e[0]=_*L,e[1]=(l*m-x*s)*L,e[2]=(d*s-l*h)*L,e[3]=v*L,e[4]=(x*i-l*p)*L,e[5]=(l*u-d*i)*L,e[6]=E*L,e[7]=(s*p-m*i)*L,e[8]=(h*i-s*u)*L,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,u,h,d){const p=Math.cos(u),m=Math.sin(u);return this.set(s*p,s*m,-s*(p*h+m*d)+h+e,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(e,i){return ef("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($d.makeScale(e,i)),this}rotate(e){return ef("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($d.makeRotation(-e)),this}translate(e,i){return ef("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($d.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Hm.prototype.isMatrix3=!0;let de=Hm;const $d=new de,cx=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ux=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function N1(){const o={enabled:!0,workingColorSpace:of,spaces:{},convert:function(l,u,h){return this.enabled===!1||u===h||!u||!h||(this.spaces[u].transfer===Je&&(l.r=is(l.r),l.g=is(l.g),l.b=is(l.b)),this.spaces[u].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Je&&(l.r=Ro(l.r),l.g=Ro(l.g),l.b=Ro(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Hs?lf:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,h){return l.copy(this.spaces[h].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[of]:{primaries:e,whitePoint:s,transfer:lf,toXYZ:cx,fromXYZ:ux,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:qi},outputColorSpaceConfig:{drawingBufferColorSpace:qi}},[qi]:{primaries:e,whitePoint:s,transfer:Je,toXYZ:cx,fromXYZ:ux,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:qi}}}),o}const Ue=N1();function is(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Ro(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let lo;class D1{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{lo===void 0&&(lo=cf("canvas")),lo.width=e.width,lo.height=e.height;const l=lo.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=lo}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=cf("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),u=l.data;for(let h=0;h<u.length;h++)u[h]=is(u[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(is(i[s]/255)*255):i[s]=is(i[s]);return{data:i,width:e.width,height:e.height}}else return fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let L1=0;class Cm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=Lo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?u.push(tp(l[h].image)):u.push(tp(l[h]))}else u=tp(l);s.url=u}return i||(e.images[this.uuid]=s),s}}function tp(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?D1.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(fe("Texture: Unable to serialize Texture."),{})}let U1=0;const ep=new J;class ci extends Xs{constructor(e=ci.DEFAULT_IMAGE,i=ci.DEFAULT_MAPPING,s=es,l=es,u=xi,h=Gs,d=wa,p=Li,m=ci.DEFAULT_ANISOTROPY,x=Hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=Lo(),this.name="",this.source=new Cm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ep).x}get height(){return this.source.getSize(ep).y}get depth(){return this.source.getSize(ep).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){fe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){fe(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==TS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Op:e.x=e.x-Math.floor(e.x);break;case es:e.x=e.x<0?0:1;break;case Pp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Op:e.y=e.y-Math.floor(e.y);break;case es:e.y=e.y<0?0:1;break;case Pp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ci.DEFAULT_IMAGE=null;ci.DEFAULT_MAPPING=TS;ci.DEFAULT_ANISOTROPY=1;const Gm=class Gm{constructor(e=0,i=0,s=0,l=1){this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*u,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*u,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*u,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,u;const p=e.elements,m=p[0],x=p[4],_=p[8],v=p[1],E=p[5],b=p[9],L=p[2],S=p[6],y=p[10];if(Math.abs(x-v)<.01&&Math.abs(_-L)<.01&&Math.abs(b-S)<.01){if(Math.abs(x+v)<.1&&Math.abs(_+L)<.1&&Math.abs(b+S)<.1&&Math.abs(m+E+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const P=(m+1)/2,U=(E+1)/2,F=(y+1)/2,O=(x+v)/4,M=(_+L)/4,C=(b+S)/4;return P>U&&P>F?P<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(P),l=O/s,u=M/s):U>F?U<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(U),s=O/l,u=C/l):F<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(F),s=M/u,l=C/u),this.set(s,l,u,i),this}let T=Math.sqrt((S-b)*(S-b)+(_-L)*(_-L)+(v-x)*(v-x));return Math.abs(T)<.001&&(T=1),this.x=(S-b)/T,this.y=(_-L)/T,this.z=(v-x)/T,this.w=Math.acos((m+E+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this.z=Ee(this.z,e.z,i.z),this.w=Ee(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this.z=Ee(this.z,e,i),this.w=Ee(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ee(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gm.prototype.isVector4=!0;let _n=Gm;class O1 extends Xs{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new _n(0,0,e,i),this.scissorTest=!1,this.viewport=new _n(0,0,e,i),this.textures=[];const l=s.count;for(let u=0;u<l;u++)this.textures[u]=new ci({width:e,height:i,depth:s.depth}),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Cm(l)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ca extends O1{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class HS extends ci{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class P1 extends ci{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const pf=class pf{constructor(e,i,s,l,u,h,d,p,m,x,_,v,E,b,L,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,h,d,p,m,x,_,v,E,b,L,S)}set(e,i,s,l,u,h,d,p,m,x,_,v,E,b,L,S){const y=this.elements;return y[0]=e,y[4]=i,y[8]=s,y[12]=l,y[1]=u,y[5]=h,y[9]=d,y[13]=p,y[2]=m,y[6]=x,y[10]=_,y[14]=v,y[3]=E,y[7]=b,y[11]=L,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pf().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,s=e.elements,l=1/co.setFromMatrixColumn(e,0).length(),u=1/co.setFromMatrixColumn(e,1).length(),h=1/co.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,u=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),m=Math.sin(l),x=Math.cos(u),_=Math.sin(u);if(e.order==="XYZ"){const v=h*x,E=h*_,b=d*x,L=d*_;i[0]=p*x,i[4]=-p*_,i[8]=m,i[1]=E+b*m,i[5]=v-L*m,i[9]=-d*p,i[2]=L-v*m,i[6]=b+E*m,i[10]=h*p}else if(e.order==="YXZ"){const v=p*x,E=p*_,b=m*x,L=m*_;i[0]=v+L*d,i[4]=b*d-E,i[8]=h*m,i[1]=h*_,i[5]=h*x,i[9]=-d,i[2]=E*d-b,i[6]=L+v*d,i[10]=h*p}else if(e.order==="ZXY"){const v=p*x,E=p*_,b=m*x,L=m*_;i[0]=v-L*d,i[4]=-h*_,i[8]=b+E*d,i[1]=E+b*d,i[5]=h*x,i[9]=L-v*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const v=h*x,E=h*_,b=d*x,L=d*_;i[0]=p*x,i[4]=b*m-E,i[8]=v*m+L,i[1]=p*_,i[5]=L*m+v,i[9]=E*m-b,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const v=h*p,E=h*m,b=d*p,L=d*m;i[0]=p*x,i[4]=L-v*_,i[8]=b*_+E,i[1]=_,i[5]=h*x,i[9]=-d*x,i[2]=-m*x,i[6]=E*_+b,i[10]=v-L*_}else if(e.order==="XZY"){const v=h*p,E=h*m,b=d*p,L=d*m;i[0]=p*x,i[4]=-_,i[8]=m*x,i[1]=v*_+L,i[5]=h*x,i[9]=E*_-b,i[2]=b*_-E,i[6]=d*x,i[10]=L*_+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(I1,e,z1)}lookAt(e,i,s){const l=this.elements;return Ni.subVectors(e,i),Ni.lengthSq()===0&&(Ni.z=1),Ni.normalize(),Us.crossVectors(s,Ni),Us.lengthSq()===0&&(Math.abs(s.z)===1?Ni.x+=1e-4:Ni.z+=1e-4,Ni.normalize(),Us.crossVectors(s,Ni)),Us.normalize(),Su.crossVectors(Ni,Us),l[0]=Us.x,l[4]=Su.x,l[8]=Ni.x,l[1]=Us.y,l[5]=Su.y,l[9]=Ni.y,l[2]=Us.z,l[6]=Su.z,l[10]=Ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,h=s[0],d=s[4],p=s[8],m=s[12],x=s[1],_=s[5],v=s[9],E=s[13],b=s[2],L=s[6],S=s[10],y=s[14],T=s[3],P=s[7],U=s[11],F=s[15],O=l[0],M=l[4],C=l[8],Y=l[12],B=l[1],j=l[5],W=l[9],ct=l[13],X=l[2],it=l[6],Z=l[10],q=l[14],ht=l[3],et=l[7],gt=l[11],Et=l[15];return u[0]=h*O+d*B+p*X+m*ht,u[4]=h*M+d*j+p*it+m*et,u[8]=h*C+d*W+p*Z+m*gt,u[12]=h*Y+d*ct+p*q+m*Et,u[1]=x*O+_*B+v*X+E*ht,u[5]=x*M+_*j+v*it+E*et,u[9]=x*C+_*W+v*Z+E*gt,u[13]=x*Y+_*ct+v*q+E*Et,u[2]=b*O+L*B+S*X+y*ht,u[6]=b*M+L*j+S*it+y*et,u[10]=b*C+L*W+S*Z+y*gt,u[14]=b*Y+L*ct+S*q+y*Et,u[3]=T*O+P*B+U*X+F*ht,u[7]=T*M+P*j+U*it+F*et,u[11]=T*C+P*W+U*Z+F*gt,u[15]=T*Y+P*ct+U*q+F*Et,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[12],h=e[1],d=e[5],p=e[9],m=e[13],x=e[2],_=e[6],v=e[10],E=e[14],b=e[3],L=e[7],S=e[11],y=e[15],T=p*E-m*v,P=d*E-m*_,U=d*v-p*_,F=h*E-m*x,O=h*v-p*x,M=h*_-d*x;return i*(L*T-S*P+y*U)-s*(b*T-S*F+y*O)+l*(b*P-L*F+y*M)-u*(b*U-L*O+S*M)}determinantAffine(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[1],h=e[5],d=e[9],p=e[2],m=e[6],x=e[10];return i*(h*x-d*m)-s*(u*x-d*p)+l*(u*m-h*p)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],m=e[7],x=e[8],_=e[9],v=e[10],E=e[11],b=e[12],L=e[13],S=e[14],y=e[15],T=i*d-s*h,P=i*p-l*h,U=i*m-u*h,F=s*p-l*d,O=s*m-u*d,M=l*m-u*p,C=x*L-_*b,Y=x*S-v*b,B=x*y-E*b,j=_*S-v*L,W=_*y-E*L,ct=v*y-E*S,X=T*ct-P*W+U*j+F*B-O*Y+M*C;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const it=1/X;return e[0]=(d*ct-p*W+m*j)*it,e[1]=(l*W-s*ct-u*j)*it,e[2]=(L*M-S*O+y*F)*it,e[3]=(v*O-_*M-E*F)*it,e[4]=(p*B-h*ct-m*Y)*it,e[5]=(i*ct-l*B+u*Y)*it,e[6]=(S*U-b*M-y*P)*it,e[7]=(x*M-v*U+E*P)*it,e[8]=(h*W-d*B+m*C)*it,e[9]=(s*B-i*W-u*C)*it,e[10]=(b*O-L*U+y*T)*it,e[11]=(_*U-x*O-E*T)*it,e[12]=(d*Y-h*j-p*C)*it,e[13]=(i*j-s*Y+l*C)*it,e[14]=(L*P-b*F-S*T)*it,e[15]=(x*F-_*P+v*T)*it,this}scale(e){const i=this.elements,s=e.x,l=e.y,u=e.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,h=e.x,d=e.y,p=e.z,m=u*h,x=u*d;return this.set(m*h+s,m*d-l*p,m*p+l*d,0,m*d+l*p,x*d+s,x*p-l*h,0,m*p-l*d,x*p+l*h,u*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,u,h){return this.set(1,s,u,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,u=i._x,h=i._y,d=i._z,p=i._w,m=u+u,x=h+h,_=d+d,v=u*m,E=u*x,b=u*_,L=h*x,S=h*_,y=d*_,T=p*m,P=p*x,U=p*_,F=s.x,O=s.y,M=s.z;return l[0]=(1-(L+y))*F,l[1]=(E+U)*F,l[2]=(b-P)*F,l[3]=0,l[4]=(E-U)*O,l[5]=(1-(v+y))*O,l[6]=(S+T)*O,l[7]=0,l[8]=(b+P)*M,l[9]=(S-T)*M,l[10]=(1-(v+L))*M,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const u=this.determinantAffine();if(u===0)return s.set(1,1,1),i.identity(),this;let h=co.set(l[0],l[1],l[2]).length();const d=co.set(l[4],l[5],l[6]).length(),p=co.set(l[8],l[9],l[10]).length();u<0&&(h=-h),ia.copy(this);const m=1/h,x=1/d,_=1/p;return ia.elements[0]*=m,ia.elements[1]*=m,ia.elements[2]*=m,ia.elements[4]*=x,ia.elements[5]*=x,ia.elements[6]*=x,ia.elements[8]*=_,ia.elements[9]*=_,ia.elements[10]*=_,i.setFromRotationMatrix(ia),s.x=h,s.y=d,s.z=p,this}makePerspective(e,i,s,l,u,h,d=la,p=!1){const m=this.elements,x=2*u/(i-e),_=2*u/(s-l),v=(i+e)/(i-e),E=(s+l)/(s-l);let b,L;if(p)b=u/(h-u),L=h*u/(h-u);else if(d===la)b=-(h+u)/(h-u),L=-2*h*u/(h-u);else if(d===Wl)b=-h/(h-u),L=-h*u/(h-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=x,m[4]=0,m[8]=v,m[12]=0,m[1]=0,m[5]=_,m[9]=E,m[13]=0,m[2]=0,m[6]=0,m[10]=b,m[14]=L,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,l,u,h,d=la,p=!1){const m=this.elements,x=2/(i-e),_=2/(s-l),v=-(i+e)/(i-e),E=-(s+l)/(s-l);let b,L;if(p)b=1/(h-u),L=h/(h-u);else if(d===la)b=-2/(h-u),L=-(h+u)/(h-u);else if(d===Wl)b=-1/(h-u),L=-u/(h-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=x,m[4]=0,m[8]=0,m[12]=v,m[1]=0,m[5]=_,m[9]=0,m[13]=E,m[2]=0,m[6]=0,m[10]=b,m[14]=L,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}};pf.prototype.isMatrix4=!0;let an=pf;const co=new J,ia=new an,I1=new J(0,0,0),z1=new J(1,1,1),Us=new J,Su=new J,Ni=new J,fx=new an,hx=new kn;class as{constructor(e=0,i=0,s=0,l=as.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,u=l[0],h=l[4],d=l[8],p=l[1],m=l[5],x=l[9],_=l[2],v=l[6],E=l[10];switch(i){case"XYZ":this._y=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-x,E),this._z=Math.atan2(-h,u)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(d,E),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-_,u),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,E),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Ee(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,E),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Ee(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-x,m),this._y=Math.atan2(-_,u)):(this._x=0,this._y=Math.atan2(d,E));break;case"XZY":this._z=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-x,E),this._y=0);break;default:fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return fx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fx,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return hx.setFromEuler(this),this.setFromQuaternion(hx,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}as.DEFAULT_ORDER="XYZ";let Nm=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},F1=0;const dx=new J,uo=new kn,Za=new an,yu=new J,Tl=new J,B1=new J,H1=new kn,px=new J(1,0,0),mx=new J(0,1,0),gx=new J(0,0,1),_x={type:"added"},G1={type:"removed"},fo={type:"childadded",child:null},np={type:"childremoved",child:null};class Tn extends Xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F1++}),this.uuid=Lo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tn.DEFAULT_UP.clone();const e=new J,i=new as,s=new kn,l=new J(1,1,1);function u(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new an},normalMatrix:{value:new de}}),this.matrix=new an,this.matrixWorld=new an,this.matrixAutoUpdate=Tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return uo.setFromAxisAngle(e,i),this.quaternion.multiply(uo),this}rotateOnWorldAxis(e,i){return uo.setFromAxisAngle(e,i),this.quaternion.premultiply(uo),this}rotateX(e){return this.rotateOnAxis(px,e)}rotateY(e){return this.rotateOnAxis(mx,e)}rotateZ(e){return this.rotateOnAxis(gx,e)}translateOnAxis(e,i){return dx.copy(e).applyQuaternion(this.quaternion),this.position.add(dx.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(px,e)}translateY(e){return this.translateOnAxis(mx,e)}translateZ(e){return this.translateOnAxis(gx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Za.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?yu.copy(e):yu.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Tl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Za.lookAt(Tl,yu,this.up):Za.lookAt(yu,Tl,this.up),this.quaternion.setFromRotationMatrix(Za),l&&(Za.extractRotation(l.matrixWorld),uo.setFromRotationMatrix(Za),this.quaternion.premultiply(uo.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_x),fo.child=e,this.dispatchEvent(fo),fo.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(G1),np.child=e,this.dispatchEvent(np),np.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Za.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Za.multiply(e.parent.matrixWorld)),e.applyMatrix4(Za),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_x),fo.child=e,this.dispatchEvent(fo),fo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tl,e,B1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tl,H1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,s=e.y,l=e.z,u=this.matrix.elements;u[12]+=i-u[0]*i-u[4]*s-u[8]*l,u[13]+=s-u[1]*i-u[5]*s-u[9]*l,u[14]+=l-u[2]*i-u[6]*s-u[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i,s=!1){const l=this.parent;if(e===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const u=this.children;for(let h=0,d=u.length;h<d;h++)u[h].updateWorldMatrix(!1,!0,s)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,x=p.length;m<x;m++){const _=p[m];u(e.shapes,_)}else u(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(u(e.materials,this.material[p]));l.material=d}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(u(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),m=h(e.textures),x=h(e.images),_=h(e.shapes),v=h(e.skeletons),E=h(e.animations),b=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),x.length>0&&(s.images=x),_.length>0&&(s.shapes=_),v.length>0&&(s.skeletons=v),E.length>0&&(s.animations=E),b.length>0&&(s.nodes=b)}return s.object=l,s;function h(d){const p=[];for(const m in d){const x=d[m];delete x.metadata,p.push(x)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Tn.DEFAULT_UP=new J(0,1,0);Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Il extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const V1={type:"move"};class ip{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Il,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Il,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Il,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,u=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){h=!0;for(const L of e.hand.values()){const S=i.getJointPose(L,s),y=this._getHandJoint(m,L);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const x=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],v=x.position.distanceTo(_.position),E=.02,b=.005;m.inputState.pinching&&v>E+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&v<=E-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,s),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(V1)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=u!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Il;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const GS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Os={h:0,s:0,l:0},Mu={h:0,s:0,l:0};function ap(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Re{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=qi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ue.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Ue.workingColorSpace){return this.r=e,this.g=i,this.b=s,Ue.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Ue.workingColorSpace){if(e=Rm(e,1),i=Ee(i,0,1),s=Ee(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,h=2*s-u;this.r=ap(h,u,e+1/3),this.g=ap(h,u,e),this.b=ap(h,u,e-1/3)}return Ue.colorSpaceToWorking(this,l),this}setStyle(e,i=qi){function s(u){u!==void 0&&parseFloat(u)<1&&fe("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(100,parseFloat(u[1]))/100,Math.min(100,parseFloat(u[2]))/100,Math.min(100,parseFloat(u[3]))/100,i);break;case"hsl":case"hsla":if(u=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:fe("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],h=u.length;if(h===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(u,16),i);fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=qi){const s=GS[e.toLowerCase()];return s!==void 0?this.setHex(s,i):fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}copyLinearToSRGB(e){return this.r=Ro(e.r),this.g=Ro(e.g),this.b=Ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qi){return Ue.workingToColorSpace(ni.copy(this),e),Math.round(Ee(ni.r*255,0,255))*65536+Math.round(Ee(ni.g*255,0,255))*256+Math.round(Ee(ni.b*255,0,255))}getHexString(e=qi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ue.workingColorSpace){Ue.workingToColorSpace(ni.copy(this),i);const s=ni.r,l=ni.g,u=ni.b,h=Math.max(s,l,u),d=Math.min(s,l,u);let p,m;const x=(d+h)/2;if(d===h)p=0,m=0;else{const _=h-d;switch(m=x<=.5?_/(h+d):_/(2-h-d),h){case s:p=(l-u)/_+(l<u?6:0);break;case l:p=(u-s)/_+2;break;case u:p=(s-l)/_+4;break}p/=6}return e.h=p,e.s=m,e.l=x,e}getRGB(e,i=Ue.workingColorSpace){return Ue.workingToColorSpace(ni.copy(this),i),e.r=ni.r,e.g=ni.g,e.b=ni.b,e}getStyle(e=qi){Ue.workingToColorSpace(ni.copy(this),e);const i=ni.r,s=ni.g,l=ni.b;return e!==qi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(Os),this.setHSL(Os.h+e,Os.s+i,Os.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(Os),e.getHSL(Mu);const s=Vl(Os.h,Mu.h,i),l=Vl(Os.s,Mu.s,i),u=Vl(Os.l,Mu.l,i);return this.setHSL(s,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ni=new Re;Re.NAMES=GS;class Dm{constructor(e,i=1,s=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=i,this.far=s}clone(){return new Dm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class k1 extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new as,this.environmentIntensity=1,this.environmentRotation=new as,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const aa=new J,Ka=new J,sp=new J,Qa=new J,ho=new J,po=new J,vx=new J,rp=new J,op=new J,lp=new J,cp=new _n,up=new _n,fp=new _n;class oa{constructor(e=new J,i=new J,s=new J){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),aa.subVectors(e,i),l.cross(aa);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,s,l,u){aa.subVectors(l,i),Ka.subVectors(s,i),sp.subVectors(e,i);const h=aa.dot(aa),d=aa.dot(Ka),p=aa.dot(sp),m=Ka.dot(Ka),x=Ka.dot(sp),_=h*m-d*d;if(_===0)return u.set(0,0,0),null;const v=1/_,E=(m*p-d*x)*v,b=(h*x-d*p)*v;return u.set(1-E-b,b,E)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Qa)===null?!1:Qa.x>=0&&Qa.y>=0&&Qa.x+Qa.y<=1}static getInterpolation(e,i,s,l,u,h,d,p){return this.getBarycoord(e,i,s,l,Qa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,Qa.x),p.addScaledVector(h,Qa.y),p.addScaledVector(d,Qa.z),p)}static getInterpolatedAttribute(e,i,s,l,u,h){return cp.setScalar(0),up.setScalar(0),fp.setScalar(0),cp.fromBufferAttribute(e,i),up.fromBufferAttribute(e,s),fp.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(cp,u.x),h.addScaledVector(up,u.y),h.addScaledVector(fp,u.z),h}static isFrontFacing(e,i,s,l){return aa.subVectors(s,i),Ka.subVectors(e,i),aa.cross(Ka).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return aa.subVectors(this.c,this.b),Ka.subVectors(this.a,this.b),aa.cross(Ka).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return oa.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return oa.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,u){return oa.getInterpolation(e,this.a,this.b,this.c,i,s,l,u)}containsPoint(e){return oa.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return oa.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,u=this.c;let h,d;ho.subVectors(l,s),po.subVectors(u,s),rp.subVectors(e,s);const p=ho.dot(rp),m=po.dot(rp);if(p<=0&&m<=0)return i.copy(s);op.subVectors(e,l);const x=ho.dot(op),_=po.dot(op);if(x>=0&&_<=x)return i.copy(l);const v=p*_-x*m;if(v<=0&&p>=0&&x<=0&&p-x>0)return h=p/(p-x),i.copy(s).addScaledVector(ho,h);lp.subVectors(e,u);const E=ho.dot(lp),b=po.dot(lp);if(b>=0&&E<=b)return i.copy(u);const L=E*m-p*b;if(L<=0&&m>=0&&b<=0)return d=m/(m-b),i.copy(s).addScaledVector(po,d);const S=x*b-E*_;if(S<=0&&_-x>=0&&E-b>=0)return vx.subVectors(u,l),d=(_-x)/(_-x+(E-b)),i.copy(l).addScaledVector(vx,d);const y=1/(S+L+v);return h=L*y,d=v*y,i.copy(s).addScaledVector(ho,h).addScaledVector(po,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Kl{constructor(e=new J(1/0,1/0,1/0),i=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(sa.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(sa.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=sa.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let h=0,d=u.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,sa):sa.fromBufferAttribute(u,h),sa.applyMatrix4(e.matrixWorld),this.expandByPoint(sa);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Eu.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Eu.copy(s.boundingBox)),Eu.applyMatrix4(e.matrixWorld),this.union(Eu)}const l=e.children;for(let u=0,h=l.length;u<h;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,sa),sa.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Al),bu.subVectors(this.max,Al),mo.subVectors(e.a,Al),go.subVectors(e.b,Al),_o.subVectors(e.c,Al),Ps.subVectors(go,mo),Is.subVectors(_o,go),hr.subVectors(mo,_o);let i=[0,-Ps.z,Ps.y,0,-Is.z,Is.y,0,-hr.z,hr.y,Ps.z,0,-Ps.x,Is.z,0,-Is.x,hr.z,0,-hr.x,-Ps.y,Ps.x,0,-Is.y,Is.x,0,-hr.y,hr.x,0];return!hp(i,mo,go,_o,bu)||(i=[1,0,0,0,1,0,0,0,1],!hp(i,mo,go,_o,bu))?!1:(Tu.crossVectors(Ps,Is),i=[Tu.x,Tu.y,Tu.z],hp(i,mo,go,_o,bu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ja[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ja[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ja[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ja[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ja[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ja[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ja[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ja[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ja),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ja=[new J,new J,new J,new J,new J,new J,new J,new J],sa=new J,Eu=new Kl,mo=new J,go=new J,_o=new J,Ps=new J,Is=new J,hr=new J,Al=new J,bu=new J,Tu=new J,dr=new J;function hp(o,e,i,s,l){for(let u=0,h=o.length-3;u<=h;u+=3){dr.fromArray(o,u);const d=l.x*Math.abs(dr.x)+l.y*Math.abs(dr.y)+l.z*Math.abs(dr.z),p=e.dot(dr),m=i.dot(dr),x=s.dot(dr);if(Math.max(-Math.max(p,m,x),Math.min(p,m,x))>d)return!1}return!0}const Nn=new J,Au=new ce;let X1=0;class xr extends Xs{constructor(e,i,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:X1++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=u1,this.updateRanges=[],this.gpuType=Ra,this.version=0,this._normalizationScale=e!==void 0?wm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Au.fromBufferAttribute(this,i),Au.applyMatrix3(e),this.setXY(i,Au.x,Au.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.applyMatrix3(e),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.applyMatrix4(e),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.applyNormalMatrix(e),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.transformDirection(e),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,i,s){return this.normalized&&(s=this._normalize(s)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),u=this._normalize(u)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):FS(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):BS(e,this.array)}}class VS extends xr{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class kS extends xr{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class sn extends xr{constructor(e,i,s){super(new Float32Array(e),i,s)}}const Y1=new Kl,Rl=new J,dp=new J;class mf{constructor(e=new J,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):Y1.setFromPoints(e).getCenter(s);let l=0;for(let u=0,h=e.length;u<h;u++)l=Math.max(l,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rl.subVectors(e,this.center);const i=Rl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Rl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rl.copy(e.center).add(dp)),this.expandByPoint(Rl.copy(e.center).sub(dp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let W1=0;const Wi=new an,pp=new Tn,vo=new J,Di=new Kl,wl=new Kl,Vn=new J;class ui extends Xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=Lo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(f1(e)?kS:VS)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new de().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wi.makeRotationFromQuaternion(e),this.applyMatrix4(Wi),this}rotateX(e){return Wi.makeRotationX(e),this.applyMatrix4(Wi),this}rotateY(e){return Wi.makeRotationY(e),this.applyMatrix4(Wi),this}rotateZ(e){return Wi.makeRotationZ(e),this.applyMatrix4(Wi),this}translate(e,i,s){return Wi.makeTranslation(e,i,s),this.applyMatrix4(Wi),this}scale(e,i,s){return Wi.makeScale(e,i,s),this.applyMatrix4(Wi),this}lookAt(e){return pp.lookAt(e),pp.updateMatrix(),this.applyMatrix4(pp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vo).negate(),this.translate(vo.x,vo.y,vo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new sn(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];Di.setFromBufferAttribute(u),this.morphTargetsRelative?(Vn.addVectors(this.boundingBox.min,Di.min),this.boundingBox.expandByPoint(Vn),Vn.addVectors(this.boundingBox.max,Di.max),this.boundingBox.expandByPoint(Vn)):(this.boundingBox.expandByPoint(Di.min),this.boundingBox.expandByPoint(Di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mf);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const s=this.boundingSphere.center;if(Di.setFromBufferAttribute(e),i)for(let u=0,h=i.length;u<h;u++){const d=i[u];wl.setFromBufferAttribute(d),this.morphTargetsRelative?(Vn.addVectors(Di.min,wl.min),Di.expandByPoint(Vn),Vn.addVectors(Di.max,wl.max),Di.expandByPoint(Vn)):(Di.expandByPoint(wl.min),Di.expandByPoint(wl.max))}Di.getCenter(s);let l=0;for(let u=0,h=e.count;u<h;u++)Vn.fromBufferAttribute(e,u),l=Math.max(l,s.distanceToSquared(Vn));if(i)for(let u=0,h=i.length;u<h;u++){const d=i[u],p=this.morphTargetsRelative;for(let m=0,x=d.count;m<x;m++)Vn.fromBufferAttribute(d,m),p&&(vo.fromBufferAttribute(e,m),Vn.add(vo)),l=Math.max(l,s.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;let h=this.getAttribute("tangent");(h===void 0||h.count!==s.count)&&(h=new xr(new Float32Array(4*s.count),4),this.setAttribute("tangent",h));const d=[],p=[],m=new Uint8Array(s.count);for(let Y=0;Y<s.count;Y++)d[Y]=new J,p[Y]=new J;const x=new J,_=new J,v=new J,E=new ce,b=new ce,L=new ce,S=new J,y=new J;function T(Y,B,j){m[Y]=m[B]=m[j]=1,x.fromBufferAttribute(s,Y),_.fromBufferAttribute(s,B),v.fromBufferAttribute(s,j),E.fromBufferAttribute(u,Y),b.fromBufferAttribute(u,B),L.fromBufferAttribute(u,j),_.sub(x),v.sub(x),b.sub(E),L.sub(E);const W=1/(b.x*L.y-L.x*b.y);isFinite(W)&&(S.copy(_).multiplyScalar(L.y).addScaledVector(v,-b.y).multiplyScalar(W),y.copy(v).multiplyScalar(b.x).addScaledVector(_,-L.x).multiplyScalar(W),d[Y].add(S),d[B].add(S),d[j].add(S),p[Y].add(y),p[B].add(y),p[j].add(y))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let Y=0,B=P.length;Y<B;++Y){const j=P[Y],W=j.start,ct=j.count;for(let X=W,it=W+ct;X<it;X+=3)T(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const U=new J,F=new J,O=new J,M=new J;function C(Y){O.fromBufferAttribute(l,Y),M.copy(O);const B=d[Y];U.copy(B),U.sub(O.multiplyScalar(O.dot(B))).normalize(),F.crossVectors(M,B);const W=F.dot(p[Y])<0?-1:1;h.setXYZW(Y,U.x,U.y,U.z,W)}for(let Y=0,B=s.count;Y<B;++Y)m[Y]&&C(Y);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new xr(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let v=0,E=s.count;v<E;v++)s.setXYZ(v,0,0,0);const l=new J,u=new J,h=new J,d=new J,p=new J,m=new J,x=new J,_=new J;if(e)for(let v=0,E=e.count;v<E;v+=3){const b=e.getX(v+0),L=e.getX(v+1),S=e.getX(v+2);l.fromBufferAttribute(i,b),u.fromBufferAttribute(i,L),h.fromBufferAttribute(i,S),x.subVectors(h,u),_.subVectors(l,u),x.cross(_),d.fromBufferAttribute(s,b),p.fromBufferAttribute(s,L),m.fromBufferAttribute(s,S),d.add(x),p.add(x),m.add(x),s.setXYZ(b,d.x,d.y,d.z),s.setXYZ(L,p.x,p.y,p.z),s.setXYZ(S,m.x,m.y,m.z)}else for(let v=0,E=i.count;v<E;v+=3)l.fromBufferAttribute(i,v+0),u.fromBufferAttribute(i,v+1),h.fromBufferAttribute(i,v+2),x.subVectors(h,u),_.subVectors(l,u),x.cross(_),s.setXYZ(v+0,x.x,x.y,x.z),s.setXYZ(v+1,x.x,x.y,x.z),s.setXYZ(v+2,x.x,x.y,x.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Vn.fromBufferAttribute(e,i),Vn.normalize(),e.setXYZ(i,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function e(d,p){const m=d.array,x=d.itemSize,_=d.normalized,v=new m.constructor(p.length*x);let E=0,b=0;for(let L=0,S=p.length;L<S;L++){d.isInterleavedBufferAttribute?E=p[L]*d.data.stride+d.offset:E=p[L]*x;for(let y=0;y<x;y++)v[b++]=m[E++]}return new xr(v,x,_)}if(this.index===null)return fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ui,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=e(p,s);i.setAttribute(d,m)}const u=this.morphAttributes;for(const d in u){const p=[],m=u[d];for(let x=0,_=m.length;x<_;x++){const v=m[x],E=e(v,s);p.push(E)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];e.data.attributes[p]=m.toJSON(e.data)}const l={};let u=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],x=[];for(let _=0,v=m.length;_<v;_++){const E=m[_];x.push(E.toJSON(e.data))}x.length>0&&(l[p]=x,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const m in l){const x=l[m];this.setAttribute(m,x.clone(i))}const u=e.morphAttributes;for(const m in u){const x=[],_=u[m];for(let v=0,E=_.length;v<E;v++)x.push(_[v].clone(i));this.morphAttributes[m]=x}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let m=0,x=h.length;m<x;m++){const _=h[m];this.addGroup(_.start,_.count,_.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const mp=new J,q1=new J,j1=new de;class ts{constructor(e=new J(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=mp.subVectors(s,i).cross(q1.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,s=!0){const l=e.delta(mp),u=this.normal.dot(l);if(u===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const h=-(e.start.dot(this.normal)+this.constant)/u;return s===!0&&(h<0||h>1)?null:i.copy(e.start).addScaledVector(l,h)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||j1.getNormalMatrix(e),l=this.coplanarPoint(mp).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Z1=0;class Uo extends Xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z1++}),this.uuid=Lo(),this.name="",this.type="Material",this.blending=Hl,this.side=Sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mS,this.blendDst=gS,this.blendEquation=Mo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=kl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=a1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qd,this.stencilZFail=Qd,this.stencilZPass=Qd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){fe(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){fe(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(u=>u.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const h=[];for(const d in u){const p=u[d];delete p.metadata,h.push(p)}return h}if(i){const u=l(e.textures),h=l(e.images);u.length>0&&(s.textures=u),h.length>0&&(s.images=h)}return s}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new ts().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new ce().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const $a=new J,gp=new J,Ru=new J,wu=new J;class gf{constructor(e=new J,i=new J(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$a)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=$a.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):($a.copy(this.origin).addScaledVector(this.direction,i),$a.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){gp.copy(e).add(i).multiplyScalar(.5),Ru.copy(i).sub(e).normalize(),wu.copy(this.origin).sub(gp);const u=e.distanceTo(i)*.5,h=-this.direction.dot(Ru),d=wu.dot(this.direction),p=-wu.dot(Ru),m=wu.lengthSq(),x=Math.abs(1-h*h);let _,v,E,b;if(x>0)if(_=h*p-d,v=h*d-p,b=u*x,_>=0)if(v>=-b)if(v<=b){const L=1/x;_*=L,v*=L,E=_*(_+h*v+2*d)+v*(h*_+v+2*p)+m}else v=u,_=Math.max(0,-(h*v+d)),E=-_*_+v*(v+2*p)+m;else v=-u,_=Math.max(0,-(h*v+d)),E=-_*_+v*(v+2*p)+m;else v<=-b?(_=Math.max(0,-(-h*u+d)),v=_>0?-u:Math.min(Math.max(-u,-p),u),E=-_*_+v*(v+2*p)+m):v<=b?(_=0,v=Math.min(Math.max(-u,-p),u),E=v*(v+2*p)+m):(_=Math.max(0,-(h*u+d)),v=_>0?u:Math.min(Math.max(-u,-p),u),E=-_*_+v*(v+2*p)+m);else v=h>0?-u:u,_=Math.max(0,-(h*v+d)),E=-_*_+v*(v+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(gp).addScaledVector(Ru,v),E}intersectSphere(e,i){if(e.radius<0)return null;$a.subVectors(e.center,this.origin);const s=$a.dot(this.direction),l=$a.dot($a)-s*s,u=e.radius*e.radius;if(l>u)return null;const h=Math.sqrt(u-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,u,h,d,p;const m=1/this.direction.x,x=1/this.direction.y,_=1/this.direction.z,v=this.origin;return m>=0?(s=(e.min.x-v.x)*m,l=(e.max.x-v.x)*m):(s=(e.max.x-v.x)*m,l=(e.min.x-v.x)*m),x>=0?(u=(e.min.y-v.y)*x,h=(e.max.y-v.y)*x):(u=(e.max.y-v.y)*x,h=(e.min.y-v.y)*x),s>h||u>l||((u>s||isNaN(s))&&(s=u),(h<l||isNaN(l))&&(l=h),_>=0?(d=(e.min.z-v.z)*_,p=(e.max.z-v.z)*_):(d=(e.max.z-v.z)*_,p=(e.min.z-v.z)*_),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,$a)!==null}intersectTriangle(e,i,s,l,u){const h=this.origin,d=this.direction,p=d.x,m=d.y,x=d.z,_=e.x-h.x,v=e.y-h.y,E=e.z-h.z,b=i.x-h.x,L=i.y-h.y,S=i.z-h.z,y=s.x-h.x,T=s.y-h.y,P=s.z-h.z,U=Math.abs(p),F=Math.abs(m),O=Math.abs(x);let M,C,Y,B,j,W,ct,X,it,Z,q,ht;if(U>=F&&U>=O?(Y=p,W=_,it=b,ht=y,p>=0?(M=m,C=x,B=v,j=E,ct=L,X=S,Z=T,q=P):(M=x,C=m,B=E,j=v,ct=S,X=L,Z=P,q=T)):F>=O?(Y=m,W=v,it=L,ht=T,m>=0?(M=x,C=p,B=E,j=_,ct=S,X=b,Z=P,q=y):(M=p,C=x,B=_,j=E,ct=b,X=S,Z=y,q=P)):(Y=x,W=E,it=S,ht=P,x>=0?(M=p,C=m,B=_,j=v,ct=b,X=L,Z=y,q=T):(M=m,C=p,B=v,j=_,ct=L,X=b,Z=T,q=y)),Y===0)return null;const et=M/Y,gt=C/Y,Et=1/Y,It=B-et*W,Ot=j-gt*W,D=ct-et*it,at=X-gt*it,Mt=Z-et*ht,Ct=q-gt*ht,Nt=Mt*at-Ct*D,qt=It*Ct-Ot*Mt,ie=D*Ot-at*It;if(l){if(Nt<0||qt<0||ie<0)return null}else if((Nt<0||qt<0||ie<0)&&(Nt>0||qt>0||ie>0))return null;const wt=Nt+qt+ie;if(wt===0)return null;const Ht=Et*(Nt*W+qt*it+ie*ht);return(wt>0?Ht<0:Ht>0)?null:this.at(Ht/wt,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Lm extends Uo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=_S,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xx=new an,pr=new gf,Cu=new mf,Sx=new J,Nu=new J,Du=new J,Lu=new J,_p=new J,Uu=new J,yx=new J,Ou=new J;class Kt extends Tn{constructor(e=new ui,i=new Lm){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(u&&d){Uu.set(0,0,0);for(let p=0,m=u.length;p<m;p++){const x=d[p],_=u[p];x!==0&&(_p.fromBufferAttribute(_,e),h?Uu.addScaledVector(_p,x):Uu.addScaledVector(_p.sub(i),x))}i.add(Uu)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Cu.copy(s.boundingSphere),Cu.applyMatrix4(u),pr.copy(e.ray).recast(e.near),!(Cu.containsPoint(pr.origin)===!1&&(pr.intersectSphere(Cu,Sx)===null||pr.origin.distanceToSquared(Sx)>(e.far-e.near)**2))&&(xx.copy(u).invert(),pr.copy(e.ray).applyMatrix4(xx),!(s.boundingBox!==null&&pr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,pr)))}_computeIntersections(e,i,s){let l;const u=this.geometry,h=this.material,d=u.index,p=u.attributes.position,m=u.attributes.uv,x=u.attributes.uv1,_=u.attributes.normal,v=u.groups,E=u.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,L=v.length;b<L;b++){const S=v[b],y=h[S.materialIndex],T=Math.max(S.start,E.start),P=Math.min(d.count,Math.min(S.start+S.count,E.start+E.count));for(let U=T,F=P;U<F;U+=3){const O=d.getX(U),M=d.getX(U+1),C=d.getX(U+2);l=Pu(this,y,e,s,m,x,_,O,M,C),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const b=Math.max(0,E.start),L=Math.min(d.count,E.start+E.count);for(let S=b,y=L;S<y;S+=3){const T=d.getX(S),P=d.getX(S+1),U=d.getX(S+2);l=Pu(this,h,e,s,m,x,_,T,P,U),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let b=0,L=v.length;b<L;b++){const S=v[b],y=h[S.materialIndex],T=Math.max(S.start,E.start),P=Math.min(p.count,Math.min(S.start+S.count,E.start+E.count));for(let U=T,F=P;U<F;U+=3){const O=U,M=U+1,C=U+2;l=Pu(this,y,e,s,m,x,_,O,M,C),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const b=Math.max(0,E.start),L=Math.min(p.count,E.start+E.count);for(let S=b,y=L;S<y;S+=3){const T=S,P=S+1,U=S+2;l=Pu(this,h,e,s,m,x,_,T,P,U),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function K1(o,e,i,s,l,u,h,d){let p;if(e.side===Si?p=s.intersectTriangle(h,u,l,!0,d):p=s.intersectTriangle(l,u,h,e.side===Sr,d),p===null)return null;Ou.copy(d),Ou.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(Ou);return m<i.near||m>i.far?null:{distance:m,point:Ou.clone(),object:o}}function Pu(o,e,i,s,l,u,h,d,p,m){o.getVertexPosition(d,Nu),o.getVertexPosition(p,Du),o.getVertexPosition(m,Lu);const x=K1(o,e,i,s,Nu,Du,Lu,yx);if(x){const _=new J;oa.getBarycoord(yx,Nu,Du,Lu,_),l&&(x.uv=oa.getInterpolatedAttribute(l,d,p,m,_,new ce)),u&&(x.uv1=oa.getInterpolatedAttribute(u,d,p,m,_,new ce)),h&&(x.normal=oa.getInterpolatedAttribute(h,d,p,m,_,new J),x.normal.dot(s.direction)>0&&x.normal.multiplyScalar(-1));const v={a:d,b:p,c:m,normal:new J,materialIndex:0};oa.getNormal(Nu,Du,Lu,v.normal),x.face=v,x.barycoord=_}return x}class Q1 extends ci{constructor(e=null,i=1,s=1,l,u,h,d,p,m=Jn,x=Jn,_,v){super(null,h,d,p,m,x,l,u,_,v),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const mr=new mf,J1=new ce(.5,.5),Iu=new J;class jl{constructor(e=new ts,i=new ts,s=new ts,l=new ts,u=new ts,h=new ts){this.planes=[e,i,s,l,u,h]}set(e,i,s,l,u,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(u),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=la,s=!1){const l=this.planes,u=e.elements,h=u[0],d=u[1],p=u[2],m=u[3],x=u[4],_=u[5],v=u[6],E=u[7],b=u[8],L=u[9],S=u[10],y=u[11],T=u[12],P=u[13],U=u[14],F=u[15];if(l[0].setComponents(m-h,E-x,y-b,F-T).normalize(),l[1].setComponents(m+h,E+x,y+b,F+T).normalize(),l[2].setComponents(m+d,E+_,y+L,F+P).normalize(),l[3].setComponents(m-d,E-_,y-L,F-P).normalize(),s)l[4].setComponents(p,v,S,U).normalize(),l[5].setComponents(m-p,E-v,y-S,F-U).normalize();else if(l[4].setComponents(m-p,E-v,y-S,F-U).normalize(),i===la)l[5].setComponents(m+p,E+v,y+S,F+U).normalize();else if(i===Wl)l[5].setComponents(p,v,S,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),mr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(e){mr.center.set(0,0,0);const i=J1.distanceTo(e.center);return mr.radius=.7071067811865476+i,mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Iu.x=l.normal.x>0?e.max.x:e.min.x,Iu.y=l.normal.y>0?e.max.y:e.min.y,Iu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Iu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Mx=new an;class Um{constructor(){this.coordinateSystem=la,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const u=i[l];Mx.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),s[l]===void 0&&(s[l]=new jl),s[l].setFromProjectionMatrix(Mx,u.coordinateSystem,u.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,s=e._frustums;for(let l=0;l<e._count;l++)i[l]===void 0&&(i[l]=new jl),i[l].copy(s[l]);return this._count=e._count,this}clone(){return new Um().copy(this)}}class XS extends Uo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const uf=new J,ff=new J,Ex=new an,Cl=new gf,zu=new mf,vp=new J,bx=new J;class zs extends Tn{constructor(e=new ui,i=new XS){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[0];for(let l=1,u=i.count;l<u;l++)uf.fromBufferAttribute(i,l-1),ff.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=uf.distanceTo(ff);e.setAttribute("lineDistance",new sn(s,1))}else fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.matrixWorld,u=e.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),zu.copy(s.boundingSphere),zu.applyMatrix4(l),zu.radius+=u,e.ray.intersectsSphere(zu)===!1)return;Ex.copy(l).invert(),Cl.copy(e.ray).applyMatrix4(Ex);const d=u/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=this.isLineSegments?2:1,x=s.index,v=s.attributes.position;if(x!==null){const E=Math.max(0,h.start),b=Math.min(x.count,h.start+h.count);for(let L=E,S=b-1;L<S;L+=m){const y=x.getX(L),T=x.getX(L+1),P=Fu(this,e,Cl,p,y,T,L);P&&i.push(P)}if(this.isLineLoop){const L=x.getX(b-1),S=x.getX(E),y=Fu(this,e,Cl,p,L,S,b-1);y&&i.push(y)}}else{const E=Math.max(0,h.start),b=Math.min(v.count,h.start+h.count);for(let L=E,S=b-1;L<S;L+=m){const y=Fu(this,e,Cl,p,L,L+1,L);y&&i.push(y)}if(this.isLineLoop){const L=Fu(this,e,Cl,p,b-1,E,b-1);L&&i.push(L)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}}function Fu(o,e,i,s,l,u,h){const d=o.geometry.attributes.position;if(uf.fromBufferAttribute(d,l),ff.fromBufferAttribute(d,u),i.distanceSqToSegment(uf,ff,vp,bx)>s)return;vp.applyMatrix4(o.matrixWorld);const m=e.ray.origin.distanceTo(vp);if(!(m<e.near||m>e.far))return{distance:m,point:bx.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}class YS extends ci{constructor(e=[],i=wo,s,l,u,h,d,p,m,x){super(e,i,s,l,u,h,d,p,m,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class No extends ci{constructor(e,i,s=Na,l,u,h,d=Jn,p=Jn,m,x=ks,_=1){if(x!==ks&&x!==Vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:i,depth:_};super(v,l,u,h,d,p,x,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class WS extends No{constructor(e,i=Na,s=wo,l,u,h=Jn,d=Jn,p,m=ks){const x={width:e,height:e,depth:1},_=[x,x,x,x,x,x];super(e,e,i,s,l,u,h,d,p,m),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class qS extends ci{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class bn extends ui{constructor(e=1,i=1,s=1,l=1,u=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:h};const d=this;l=Math.floor(l),u=Math.floor(u),h=Math.floor(h);const p=[],m=[],x=[],_=[];let v=0,E=0;b("z","y","x",-1,-1,s,i,e,h,u,0),b("z","y","x",1,-1,s,i,-e,h,u,1),b("x","z","y",1,1,e,s,i,l,h,2),b("x","z","y",1,-1,e,s,-i,l,h,3),b("x","y","z",1,-1,e,i,s,l,u,4),b("x","y","z",-1,-1,e,i,-s,l,u,5),this.setIndex(p),this.setAttribute("position",new sn(m,3)),this.setAttribute("normal",new sn(x,3)),this.setAttribute("uv",new sn(_,2));function b(L,S,y,T,P,U,F,O,M,C,Y){const B=U/M,j=F/C,W=U/2,ct=F/2,X=O/2,it=M+1,Z=C+1;let q=0,ht=0;const et=new J;for(let gt=0;gt<Z;gt++){const Et=gt*j-ct;for(let It=0;It<it;It++){const Ot=It*B-W;et[L]=Ot*T,et[S]=Et*P,et[y]=X,m.push(et.x,et.y,et.z),et[L]=0,et[S]=0,et[y]=O>0?1:-1,x.push(et.x,et.y,et.z),_.push(It/M),_.push(1-gt/C),q+=1}}for(let gt=0;gt<C;gt++)for(let Et=0;Et<M;Et++){const It=v+Et+it*gt,Ot=v+Et+it*(gt+1),D=v+(Et+1)+it*(gt+1),at=v+(Et+1)+it*gt;p.push(It,Ot,at),p.push(Ot,D,at),ht+=6}d.addGroup(E,ht,Y),E+=ht,v+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Om extends ui{constructor(e=1,i=1,s=4,l=8,u=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:i,capSegments:s,radialSegments:l,heightSegments:u},i=Math.max(0,i),s=Math.max(1,Math.floor(s)),l=Math.max(3,Math.floor(l)),u=Math.max(1,Math.floor(u));const h=[],d=[],p=[],m=[],x=i/2,_=Math.PI/2*e,v=i,E=2*_+v,b=s*2+u,L=l+1,S=new J,y=new J;for(let T=0;T<=b;T++){let P=0,U=0,F=0,O=0;if(T<=s){const Y=T/s,B=Y*Math.PI/2;U=-x-e*Math.cos(B),F=e*Math.sin(B),O=-e*Math.cos(B),P=Y*_}else if(T<=s+u){const Y=(T-s)/u;U=-x+Y*i,F=e,O=0,P=_+Y*v}else{const Y=(T-s-u)/s,B=Y*Math.PI/2;U=x+e*Math.sin(B),F=e*Math.cos(B),O=e*Math.sin(B),P=_+v+Y*_}const M=Math.max(0,Math.min(1,P/E));let C=0;T===0?C=.5/l:T===b&&(C=-.5/l);for(let Y=0;Y<=l;Y++){const B=Y/l,j=B*Math.PI*2,W=Math.sin(j),ct=Math.cos(j);y.x=-F*ct,y.y=U,y.z=F*W,d.push(y.x,y.y,y.z),S.set(-F*ct,O,F*W),S.normalize(),p.push(S.x,S.y,S.z),m.push(B+C,M)}if(T>0){const Y=(T-1)*L;for(let B=0;B<l;B++){const j=Y+B,W=Y+B+1,ct=T*L+B,X=T*L+B+1;h.push(j,W,ct),h.push(W,X,ct)}}}this.setIndex(h),this.setAttribute("position",new sn(d,3)),this.setAttribute("normal",new sn(p,3)),this.setAttribute("uv",new sn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Om(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Qn extends ui{constructor(e=1,i=1,s=1,l=32,u=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:u,openEnded:h,thetaStart:d,thetaLength:p};const m=this;l=Math.floor(l),u=Math.floor(u);const x=[],_=[],v=[],E=[];let b=0;const L=[],S=s/2;let y=0;T(),h===!1&&(e>0&&P(!0),i>0&&P(!1)),this.setIndex(x),this.setAttribute("position",new sn(_,3)),this.setAttribute("normal",new sn(v,3)),this.setAttribute("uv",new sn(E,2));function T(){const U=new J,F=new J;let O=0;const M=(i-e)/s;for(let C=0;C<=u;C++){const Y=[],B=C/u,j=B*(i-e)+e;for(let W=0;W<=l;W++){const ct=W/l,X=ct*p+d,it=Math.sin(X),Z=Math.cos(X);F.x=j*it,F.y=-B*s+S,F.z=j*Z,_.push(F.x,F.y,F.z),U.set(it,M,Z).normalize(),v.push(U.x,U.y,U.z),E.push(ct,1-B),Y.push(b++)}L.push(Y)}for(let C=0;C<l;C++)for(let Y=0;Y<u;Y++){const B=L[Y][C],j=L[Y+1][C],W=L[Y+1][C+1],ct=L[Y][C+1];(e>0||Y!==0)&&(x.push(B,j,ct),O+=3),(i>0||Y!==u-1)&&(x.push(j,W,ct),O+=3)}m.addGroup(y,O,0),y+=O}function P(U){const F=b,O=new ce,M=new J;let C=0;const Y=U===!0?e:i,B=U===!0?1:-1;for(let W=1;W<=l;W++)_.push(0,S*B,0),v.push(0,B,0),E.push(.5,.5),b++;const j=b;for(let W=0;W<=l;W++){const X=W/l*p+d,it=Math.cos(X),Z=Math.sin(X);M.x=Y*Z,M.y=S*B,M.z=Y*it,_.push(M.x,M.y,M.z),v.push(0,B,0),O.x=it*.5+.5,O.y=Z*.5*B+.5,E.push(O.x,O.y),b++}for(let W=0;W<l;W++){const ct=F+W,X=j+W;U===!0?x.push(X,X+1,ct):x.push(X+1,X,ct),C+=3}m.addGroup(y,C,U===!0?1:2),y+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Pm extends ui{constructor(e=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:s,detail:l};const u=[],h=[];d(l),m(s),x(),this.setAttribute("position",new sn(u,3)),this.setAttribute("normal",new sn(u.slice(),3)),this.setAttribute("uv",new sn(h,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function d(T){const P=new J,U=new J,F=new J;for(let O=0;O<i.length;O+=3)E(i[O+0],P),E(i[O+1],U),E(i[O+2],F),p(P,U,F,T)}function p(T,P,U,F){const O=F+1,M=[];for(let C=0;C<=O;C++){M[C]=[];const Y=T.clone().lerp(U,C/O),B=P.clone().lerp(U,C/O),j=O-C;for(let W=0;W<=j;W++)W===0&&C===O?M[C][W]=Y:M[C][W]=Y.clone().lerp(B,W/j)}for(let C=0;C<O;C++)for(let Y=0;Y<2*(O-C)-1;Y++){const B=Math.floor(Y/2);Y%2===0?(v(M[C][B+1]),v(M[C+1][B]),v(M[C][B])):(v(M[C][B+1]),v(M[C+1][B+1]),v(M[C+1][B]))}}function m(T){const P=new J;for(let U=0;U<u.length;U+=3)P.x=u[U+0],P.y=u[U+1],P.z=u[U+2],P.normalize().multiplyScalar(T),u[U+0]=P.x,u[U+1]=P.y,u[U+2]=P.z}function x(){const T=new J;for(let P=0;P<u.length;P+=3){T.x=u[P+0],T.y=u[P+1],T.z=u[P+2];const U=S(T)/2/Math.PI+.5,F=y(T)/Math.PI+.5;h.push(U,1-F)}b(),_()}function _(){for(let T=0;T<h.length;T+=6){const P=h[T+0],U=h[T+2],F=h[T+4],O=Math.max(P,U,F),M=Math.min(P,U,F);O>.9&&M<.1&&(P<.2&&(h[T+0]+=1),U<.2&&(h[T+2]+=1),F<.2&&(h[T+4]+=1))}}function v(T){u.push(T.x,T.y,T.z)}function E(T,P){const U=T*3;P.x=e[U+0],P.y=e[U+1],P.z=e[U+2]}function b(){const T=new J,P=new J,U=new J,F=new J,O=new ce,M=new ce,C=new ce;for(let Y=0,B=0;Y<u.length;Y+=9,B+=6){T.set(u[Y+0],u[Y+1],u[Y+2]),P.set(u[Y+3],u[Y+4],u[Y+5]),U.set(u[Y+6],u[Y+7],u[Y+8]),O.set(h[B+0],h[B+1]),M.set(h[B+2],h[B+3]),C.set(h[B+4],h[B+5]),F.copy(T).add(P).add(U).divideScalar(3);const j=S(F);L(O,B+0,T,j),L(M,B+2,P,j),L(C,B+4,U,j)}}function L(T,P,U,F){F<0&&T.x===1&&(h[P]=T.x-1),U.x===0&&U.z===0&&(h[P]=F/2/Math.PI+.5)}function S(T){return Math.atan2(T.z,-T.x)}function y(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pm(e.vertices,e.indices,e.radius,e.detail)}}class bo extends Pm{constructor(e=1,i=0){const s=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],l=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(s,l,e,i),this.type="OctahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new bo(e.radius,e.detail)}}class Ql extends ui{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const u=e/2,h=i/2,d=Math.floor(s),p=Math.floor(l),m=d+1,x=p+1,_=e/d,v=i/p,E=[],b=[],L=[],S=[];for(let y=0;y<x;y++){const T=y*v-h;for(let P=0;P<m;P++){const U=P*_-u;b.push(U,-T,0),L.push(0,0,1),S.push(P/d),S.push(1-y/p)}}for(let y=0;y<p;y++)for(let T=0;T<d;T++){const P=T+m*y,U=T+m*(y+1),F=T+1+m*(y+1),O=T+1+m*y;E.push(P,U,O),E.push(U,F,O)}this.setIndex(E),this.setAttribute("position",new sn(b,3)),this.setAttribute("normal",new sn(L,3)),this.setAttribute("uv",new sn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ql(e.width,e.height,e.widthSegments,e.heightSegments)}}class Zl extends ui{constructor(e=1,i=32,s=16,l=0,u=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:u,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(h+d,Math.PI);let m=0;const x=[],_=new J,v=new J,E=[],b=[],L=[],S=[];for(let y=0;y<=s;y++){const T=[],P=y/s,U=h+P*d,F=e*Math.cos(U),O=Math.sqrt(e*e-F*F);let M=0;y===0&&h===0?M=.5/i:y===s&&p===Math.PI&&(M=-.5/i);for(let C=0;C<=i;C++){const Y=C/i,B=l+Y*u;_.x=-O*Math.cos(B),_.y=F,_.z=O*Math.sin(B),b.push(_.x,_.y,_.z),v.copy(_).normalize(),L.push(v.x,v.y,v.z),S.push(Y+M,1-P),T.push(m++)}x.push(T)}for(let y=0;y<s;y++)for(let T=0;T<i;T++){const P=x[y][T+1],U=x[y][T],F=x[y+1][T],O=x[y+1][T+1];(y!==0||h>0)&&E.push(P,U,O),(y!==s-1||p<Math.PI)&&E.push(U,F,O)}this.setIndex(E),this.setAttribute("position",new sn(b,3)),this.setAttribute("normal",new sn(L,3)),this.setAttribute("uv",new sn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class vr extends ui{constructor(e=1,i=.4,s=12,l=48,u=Math.PI*2,h=0,d=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:s,tubularSegments:l,arc:u,thetaStart:h,thetaLength:d},s=Math.floor(s),l=Math.floor(l);const p=[],m=[],x=[],_=[],v=new J,E=new J,b=new J;for(let L=0;L<=s;L++){const S=h+L/s*d;for(let y=0;y<=l;y++){const T=y/l*u;E.x=(e+i*Math.cos(S))*Math.cos(T),E.y=(e+i*Math.cos(S))*Math.sin(T),E.z=i*Math.sin(S),m.push(E.x,E.y,E.z),v.x=e*Math.cos(T),v.y=e*Math.sin(T),b.subVectors(E,v).normalize(),x.push(b.x,b.y,b.z),_.push(y/l),_.push(L/s)}}for(let L=1;L<=s;L++)for(let S=1;S<=l;S++){const y=(l+1)*L+S-1,T=(l+1)*(L-1)+S-1,P=(l+1)*(L-1)+S,U=(l+1)*L+S;p.push(y,T,U),p.push(T,P,U)}this.setIndex(p),this.setAttribute("position",new sn(m,3)),this.setAttribute("normal",new sn(x,3)),this.setAttribute("uv",new sn(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Do(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];if(Tx(l))l.isRenderTargetTexture?(fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone();else if(Array.isArray(l))if(Tx(l[0])){const u=[];for(let h=0,d=l.length;h<d;h++)u[h]=l[h].clone();e[i][s]=u}else e[i][s]=l.slice();else e[i][s]=l}}return e}function li(o){const e={};for(let i=0;i<o.length;i++){const s=Do(o[i]);for(const l in s)e[l]=s[l]}return e}function Tx(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function $1(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function jS(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ue.workingColorSpace}const tT={clone:Do,merge:li};var eT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mr extends Uo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eT,this.fragmentShader=nT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Do(e.uniforms),this.uniformsGroups=$1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const s in e.uniforms){const l=e.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new Re().setHex(l.value);break;case"v2":this.uniforms[s].value=new ce().fromArray(l.value);break;case"v3":this.uniforms[s].value=new J().fromArray(l.value);break;case"v4":this.uniforms[s].value=new _n().fromArray(l.value);break;case"m3":this.uniforms[s].value=new de().fromArray(l.value);break;case"m4":this.uniforms[s].value=new an().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class iT extends Mr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class xp extends Uo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hm,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class aT extends Uo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=n1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class sT extends Uo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ZS extends Tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=i}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class rT extends ZS{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}toJSON(e){const i=super.toJSON(e);return i.object.groundColor=this.groundColor.getHex(),i}}const Sp=new an,Ax=new J,Rx=new J;class oT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Li,this.map=null,this.mapPass=null,this.matrix=new an,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jl,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new _n(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera;Ax.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ax),Rx.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(Rx),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(e,i,s,l){Sp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s.setFromProjectionMatrix(Sp,e.coordinateSystem,e.reversedDepth);const u=this._frameExtents,h=l?l.z/u.x:1,d=l?l.w/u.y:1,p=l?l.x/u.x:0,m=l?l.y/u.y:0;e.coordinateSystem===Wl||e.reversedDepth?i.set(.5*h,0,0,.5*h+p,0,.5*d,0,.5*d+m,0,0,1,0,0,0,0,1):i.set(.5*h,0,0,.5*h+p,0,.5*d,0,.5*d+m,0,0,.5,.5,0,0,0,1),i.multiply(Sp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Bu=new J,Hu=new kn,Ma=new J;class KS extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new an,this.projectionMatrix=new an,this.projectionMatrixInverse=new an,this.coordinateSystem=la,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bu,Hu,Ma),Ma.x===1&&Ma.y===1&&Ma.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bu,Hu,Ma.set(1,1,1)).invert()}updateWorldMatrix(e,i,s=!1){super.updateWorldMatrix(e,i,s),this.matrixWorld.decompose(Bu,Hu,Ma),Ma.x===1&&Ma.y===1&&Ma.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bu,Hu,Ma.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Fs=new J,wx=new ce,Cx=new ce;class ra extends KS{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=ql*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Gl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ql*2*Math.atan(Math.tan(Gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z)}getViewSize(e,i){return this.getViewBounds(e,wx,Cx),i.subVectors(Cx,wx)}setViewOffset(e,i,s,l,u,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Gl*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;u+=h.offsetX*l/p,i-=h.offsetY*s/m,l*=h.width/p,s*=h.height/m}const d=this.filmOffset;d!==0&&(u+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class QS extends KS{constructor(e=-1,i=1,s=1,l=-1,u=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,u,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-e,h=s+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,h=u+m*this.view.width,d-=x*this.view.offsetY,p=d-x*this.view.height}this.projectionMatrix.makeOrthographic(u,h,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class lT extends oT{constructor(){super(new QS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cT extends ZS{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new lT}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}const xo=-90,So=1;class dm extends Tn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ra(xo,So,e,i);l.layers=this.layers,this.add(l);const u=new ra(xo,So,e,i);u.layers=this.layers,this.add(u);const h=new ra(xo,So,e,i);h.layers=this.layers,this.add(h);const d=new ra(xo,So,e,i);d.layers=this.layers,this.add(d);const p=new ra(xo,So,e,i);p.layers=this.layers,this.add(p);const m=new ra(xo,So,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,u,h,d,p]=i;for(const m of i)this.remove(m);if(e===la)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Wl)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,h,d,p,m,x]=this.children,_=e.getRenderTarget(),v=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const L=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(s,0,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,u),e.setRenderTarget(s,1,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(s,2,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(s,3,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),e.setRenderTarget(s,4,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),s.texture.mipmapsAutoUpdate=L,e.setRenderTarget(s,5,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,x),e.setRenderTarget(_,v,E),e.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class uT extends ra{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Nx=new an;class JS{constructor(e,i,s=0,l=1/0){this.ray=new gf(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new Nm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,i.projectionMatrix.elements[14]).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):Be("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return Nx.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nx),this}intersectObject(e,i=!0,s=[]){return pm(e,this,s,i),s.sort(Dx),s}intersectObjects(e,i=!0,s=[]){for(let l=0,u=e.length;l<u;l++)pm(e[l],this,s,i);return s.sort(Dx),s}}function Dx(o,e){return o.distance-e.distance}function pm(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const u=o.children;for(let h=0,d=u.length;h<d;h++)pm(u[h],e,i,!0)}}class fT{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,fe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=performance.now();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}class Lx{constructor(e=1,i=0,s=0){this.radius=e,this.phi=i,this.theta=s}set(e,i,s){return this.radius=e,this.phi=i,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ee(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,s){return this.radius=Math.sqrt(e*e+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(Ee(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class $S extends Xs{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Ux(o,e,i,s){const l=hT(s);switch(i){case NS:return o*e;case LS:return o*e/l.components*l.byteLength;case bm:return o*e/l.components*l.byteLength;case yr:return o*e*2/l.components*l.byteLength;case Tm:return o*e*2/l.components*l.byteLength;case DS:return o*e*3/l.components*l.byteLength;case wa:return o*e*4/l.components*l.byteLength;case Am:return o*e*4/l.components*l.byteLength;case Qu:case Ju:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case $u:case tf:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case zp:case Bp:return Math.max(o,16)*Math.max(e,8)/4;case Ip:case Fp:return Math.max(o,8)*Math.max(e,8)/2;case Hp:case Gp:case kp:case Xp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Vp:case sf:case Yp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Wp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case qp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case jp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Zp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Kp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Qp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Jp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case $p:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case tm:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case em:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case nm:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case im:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case am:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case sm:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case rm:case om:case lm:return Math.ceil(o/4)*Math.ceil(e/4)*16;case cm:case um:return Math.ceil(o/4)*Math.ceil(e/4)*8;case rf:case fm:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function hT(o){switch(o){case Li:case AS:return{byteLength:1,components:1};case Yl:case RS:case Da:return{byteLength:2,components:1};case Mm:case Em:return{byteLength:2,components:4};case Na:case ym:case Ra:return{byteLength:4,components:1};case wS:case CS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sm}}));typeof window<"u"&&(window.__THREE__?fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ty(){let o=null,e=!1,i=null,s=null;function l(u,h){s=o.requestAnimationFrame(l),i(u,h)}return{start:function(){e!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function dT(o){const e=new WeakMap;function i(d,p){const m=d.array,x=d.usage,_=m.byteLength,v=o.createBuffer();o.bindBuffer(p,v),o.bufferData(p,m,x),d.onUploadCallback();let E;if(m instanceof Float32Array)E=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)E=o.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?E=o.HALF_FLOAT:E=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)E=o.SHORT;else if(m instanceof Uint32Array)E=o.UNSIGNED_INT;else if(m instanceof Int32Array)E=o.INT;else if(m instanceof Int8Array)E=o.BYTE;else if(m instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:E,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:_}}function s(d,p,m){const x=p.array,_=p.updateRanges;if(o.bindBuffer(m,d),_.length===0)o.bufferSubData(m,0,x);else{_.sort((E,b)=>E.start-b.start);let v=0;for(let E=1;E<_.length;E++){const b=_[v],L=_[E];L.start<=b.start+b.count+1?b.count=Math.max(b.count,L.start+L.count-b.start):(++v,_[v]=L)}_.length=v+1;for(let E=0,b=_.length;E<b;E++){const L=_[E];o.bufferSubData(m,L.start*x.BYTES_PER_ELEMENT,x,L.start,L.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const x=e.get(d);(!x||x.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:l,remove:u,update:h}}var pT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mT=`#ifdef USE_ALPHAHASH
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
#endif`,gT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_T=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ST=`#ifdef USE_AOMAP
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
#endif`,yT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,MT=`#ifdef USE_BATCHING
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
#endif`,ET=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,TT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,AT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,RT=`#ifdef USE_IRIDESCENCE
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
#endif`,wT=`#ifdef USE_BUMPMAP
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
#endif`,CT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,NT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,DT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,LT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,UT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,OT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,PT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,IT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zT=`#define PI 3.141592653589793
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
} // validated`,FT=`vec3 transformedNormal = objectNormal;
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
#endif`,BT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,HT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,GT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,VT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kT="gl_FragColor = linearToOutputTexel( gl_FragColor );",XT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,YT=`#ifdef USE_ENVMAP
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
#endif`,WT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qT=`#ifdef USE_ENVMAP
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
#endif`,jT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ZT=`#ifdef USE_ENVMAP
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
#endif`,KT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,QT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,JT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$T=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tA=`#ifdef USE_GRADIENTMAP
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
}`,eA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aA=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,sA=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,rA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,oA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uA=`PhysicalMaterial material;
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
#endif`,fA=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,hA=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,dA=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,pA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mA=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,gA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_A=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,SA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,MA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,EA=`#if defined( USE_POINTS_UV )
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
#endif`,bA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,TA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,AA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,RA=`#if defined( USE_MORPHCOLORS )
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
#endif`,wA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CA=`#ifdef USE_MORPHTARGETS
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
#endif`,NA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,LA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,UA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,IA=`#ifdef USE_NORMALMAP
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
#endif`,zA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,FA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,BA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,HA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,GA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,VA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,XA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,YA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,WA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ZA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,KA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,QA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,JA=`float getShadowMask() {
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
}`,$A=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tR=`#ifdef USE_SKINNING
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
#endif`,eR=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nR=`#ifdef USE_SKINNING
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
#endif`,iR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,aR=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rR=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,oR=`#ifdef USE_TRANSMISSION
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
#endif`,lR=`#ifdef USE_TRANSMISSION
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
#endif`,cR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pR=`uniform sampler2D t2D;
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
}`,mR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gR=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_R=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xR=`#include <common>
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
}`,SR=`#if DEPTH_PACKING == 3200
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
}`,yR=`#define DISTANCE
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
}`,MR=`#define DISTANCE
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
}`,ER=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TR=`uniform float scale;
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
}`,AR=`uniform vec3 diffuse;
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
}`,RR=`#include <common>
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
}`,wR=`uniform vec3 diffuse;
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
}`,CR=`#define LAMBERT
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
}`,NR=`#define LAMBERT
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
}`,DR=`#define MATCAP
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
}`,LR=`#define MATCAP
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
}`,UR=`#define NORMAL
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
}`,OR=`#define NORMAL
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
}`,PR=`#define PHONG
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
}`,IR=`#define PHONG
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
}`,zR=`#define STANDARD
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
}`,FR=`#define STANDARD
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
}`,BR=`#define TOON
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
}`,HR=`#define TOON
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
}`,GR=`uniform float size;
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
}`,VR=`uniform vec3 diffuse;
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
}`,kR=`#include <common>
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
}`,XR=`uniform vec3 color;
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
}`,YR=`uniform float rotation;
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
}`,WR=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:pT,alphahash_pars_fragment:mT,alphamap_fragment:gT,alphamap_pars_fragment:_T,alphatest_fragment:vT,alphatest_pars_fragment:xT,aomap_fragment:ST,aomap_pars_fragment:yT,batching_pars_vertex:MT,batching_vertex:ET,begin_vertex:bT,beginnormal_vertex:TT,bsdfs:AT,iridescence_fragment:RT,bumpmap_pars_fragment:wT,clipping_planes_fragment:CT,clipping_planes_pars_fragment:NT,clipping_planes_pars_vertex:DT,clipping_planes_vertex:LT,color_fragment:UT,color_pars_fragment:OT,color_pars_vertex:PT,color_vertex:IT,common:zT,defaultnormal_vertex:FT,displacementmap_pars_vertex:BT,displacementmap_vertex:HT,emissivemap_fragment:GT,emissivemap_pars_fragment:VT,colorspace_fragment:kT,colorspace_pars_fragment:XT,envmap_fragment:YT,envmap_common_pars_fragment:WT,envmap_pars_fragment:qT,envmap_pars_vertex:jT,envmap_physical_pars_fragment:sA,envmap_vertex:ZT,fog_vertex:KT,fog_pars_vertex:QT,fog_fragment:JT,fog_pars_fragment:$T,gradientmap_pars_fragment:tA,lightmap_pars_fragment:eA,lights_lambert_fragment:nA,lights_lambert_pars_fragment:iA,lights_pars_begin:aA,lights_toon_fragment:rA,lights_toon_pars_fragment:oA,lights_phong_fragment:lA,lights_phong_pars_fragment:cA,lights_physical_fragment:uA,lights_physical_pars_fragment:fA,lights_fragment_begin:hA,lights_fragment_maps:dA,lights_fragment_end:pA,lightprobes_pars_fragment:mA,logdepthbuf_fragment:gA,logdepthbuf_pars_fragment:_A,logdepthbuf_pars_vertex:vA,logdepthbuf_vertex:xA,map_fragment:SA,map_pars_fragment:yA,map_particle_fragment:MA,map_particle_pars_fragment:EA,metalnessmap_fragment:bA,metalnessmap_pars_fragment:TA,morphinstance_vertex:AA,morphcolor_vertex:RA,morphnormal_vertex:wA,morphtarget_pars_vertex:CA,morphtarget_vertex:NA,normal_fragment_begin:DA,normal_fragment_maps:LA,normal_pars_fragment:UA,normal_pars_vertex:OA,normal_vertex:PA,normalmap_pars_fragment:IA,clearcoat_normal_fragment_begin:zA,clearcoat_normal_fragment_maps:FA,clearcoat_pars_fragment:BA,iridescence_pars_fragment:HA,opaque_fragment:GA,packing:VA,premultiplied_alpha_fragment:kA,project_vertex:XA,dithering_fragment:YA,dithering_pars_fragment:WA,roughnessmap_fragment:qA,roughnessmap_pars_fragment:jA,shadowmap_pars_fragment:ZA,shadowmap_pars_vertex:KA,shadowmap_vertex:QA,shadowmask_pars_fragment:JA,skinbase_vertex:$A,skinning_pars_vertex:tR,skinning_vertex:eR,skinnormal_vertex:nR,specularmap_fragment:iR,specularmap_pars_fragment:aR,tonemapping_fragment:sR,tonemapping_pars_fragment:rR,transmission_fragment:oR,transmission_pars_fragment:lR,uv_pars_fragment:cR,uv_pars_vertex:uR,uv_vertex:fR,worldpos_vertex:hR,background_vert:dR,background_frag:pR,backgroundCube_vert:mR,backgroundCube_frag:gR,cube_vert:_R,cube_frag:vR,depth_vert:xR,depth_frag:SR,distance_vert:yR,distance_frag:MR,equirect_vert:ER,equirect_frag:bR,linedashed_vert:TR,linedashed_frag:AR,meshbasic_vert:RR,meshbasic_frag:wR,meshlambert_vert:CR,meshlambert_frag:NR,meshmatcap_vert:DR,meshmatcap_frag:LR,meshnormal_vert:UR,meshnormal_frag:OR,meshphong_vert:PR,meshphong_frag:IR,meshphysical_vert:zR,meshphysical_frag:FR,meshtoon_vert:BR,meshtoon_frag:HR,points_vert:GR,points_frag:VR,shadow_vert:kR,shadow_frag:XR,sprite_vert:YR,sprite_frag:WR},jt={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Ta={basic:{uniforms:li([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:li([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:li([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:li([jt.common,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.roughnessmap,jt.metalnessmap,jt.fog,jt.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:li([jt.common,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.gradientmap,jt.fog,jt.lights,{emissive:{value:new Re(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:li([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:li([jt.points,jt.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:li([jt.common,jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:li([jt.common,jt.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:li([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:li([jt.sprite,jt.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distance:{uniforms:li([jt.common,jt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distance_vert,fragmentShader:Se.distance_frag},shadow:{uniforms:li([jt.lights,jt.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};Ta.physical={uniforms:li([Ta.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};const Gu={r:0,b:0,g:0},qR=new an,ey=new de;ey.set(-1,0,0,0,1,0,0,0,1);function jR(o,e,i,s,l,u){const h=new Re(0);let d=l===!0?0:1,p,m,x=null,_=0,v=null;function E(T){let P=T.isScene===!0?T.background:null;if(P&&P.isTexture){const U=T.backgroundBlurriness>0;P=e.get(P,U)}return P}function b(T){let P=!1;const U=E(T);U===null?S(h,d):U&&U.isColor&&(S(U,1),P=!0);const F=o.xr.getEnvironmentBlendMode();F==="additive"?i.buffers.color.setClear(0,0,0,1,u):F==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(o.autoClear||P)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function L(T,P){const U=E(P);U&&U.isCubeTexture?(m===void 0&&(m=new Kt(new bn(1,1,1),new Mr({name:"BackgroundCubeMaterial",uniforms:Do(Ta.backgroundCube.uniforms),vertexShader:Ta.backgroundCube.vertexShader,fragmentShader:Ta.backgroundCube.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(F,O,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=U,m.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(qR.makeRotationFromEuler(P.backgroundRotation)).transpose(),U.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(ey),m.material.toneMapped=Ue.getTransfer(U.colorSpace)!==Je,(x!==U||_!==U.version||v!==o.toneMapping)&&(m.material.needsUpdate=!0,x=U,_=U.version,v=o.toneMapping),m.layers.enableAll(),T.unshift(m,m.geometry,m.material,0,0,null)):U&&U.isTexture&&(p===void 0&&(p=new Kt(new Ql(2,2),new Mr({name:"BackgroundMaterial",uniforms:Do(Ta.background.uniforms),vertexShader:Ta.background.vertexShader,fragmentShader:Ta.background.fragmentShader,side:Sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=U,p.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,p.material.toneMapped=Ue.getTransfer(U.colorSpace)!==Je,U.matrixAutoUpdate===!0&&U.updateMatrix(),p.material.uniforms.uvTransform.value.copy(U.matrix),(x!==U||_!==U.version||v!==o.toneMapping)&&(p.material.needsUpdate=!0,x=U,_=U.version,v=o.toneMapping),p.layers.enableAll(),T.unshift(p,p.geometry,p.material,0,0,null))}function S(T,P){T.getRGB(Gu,jS(o)),i.buffers.color.setClear(Gu.r,Gu.g,Gu.b,P,u)}function y(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return h},setClearColor:function(T,P=1){h.set(T),d=P,S(h,d)},getClearAlpha:function(){return d},setClearAlpha:function(T){d=T,S(h,d)},render:b,addToRenderList:L,dispose:y}}function ZR(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=v(null);let u=l,h=!1;function d(j,W,ct,X,it){let Z=!1;const q=_(j,X,ct,W);u!==q&&(u=q,m(u.object)),Z=E(j,X,ct,it),Z&&b(j,X,ct,it),it!==null&&e.update(it,o.ELEMENT_ARRAY_BUFFER),(Z||h)&&(h=!1,U(j,W,ct,X),it!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(it).buffer))}function p(){return o.createVertexArray()}function m(j){return o.bindVertexArray(j)}function x(j){return o.deleteVertexArray(j)}function _(j,W,ct,X){const it=X.wireframe===!0;let Z=s[W.id];Z===void 0&&(Z={},s[W.id]=Z);const q=j.isInstancedMesh===!0?j.id:0;let ht=Z[q];ht===void 0&&(ht={},Z[q]=ht);let et=ht[ct.id];et===void 0&&(et={},ht[ct.id]=et);let gt=et[it];return gt===void 0&&(gt=v(p()),et[it]=gt),gt}function v(j){const W=[],ct=[],X=[];for(let it=0;it<i;it++)W[it]=0,ct[it]=0,X[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:ct,attributeDivisors:X,object:j,attributes:{},index:null}}function E(j,W,ct,X){const it=u.attributes,Z=W.attributes;let q=0;const ht=ct.getAttributes();for(const et in ht)if(ht[et].location>=0){const Et=it[et];let It=Z[et];if(It===void 0&&(et==="instanceMatrix"&&j.instanceMatrix&&(It=j.instanceMatrix),et==="instanceColor"&&j.instanceColor&&(It=j.instanceColor)),Et===void 0||Et.attribute!==It||It&&Et.data!==It.data)return!0;q++}return u.attributesNum!==q||u.index!==X}function b(j,W,ct,X){const it={},Z=W.attributes;let q=0;const ht=ct.getAttributes();for(const et in ht)if(ht[et].location>=0){let Et=Z[et];Et===void 0&&(et==="instanceMatrix"&&j.instanceMatrix&&(Et=j.instanceMatrix),et==="instanceColor"&&j.instanceColor&&(Et=j.instanceColor));const It={};It.attribute=Et,Et&&Et.data&&(It.data=Et.data),it[et]=It,q++}u.attributes=it,u.attributesNum=q,u.index=X}function L(){const j=u.newAttributes;for(let W=0,ct=j.length;W<ct;W++)j[W]=0}function S(j){y(j,0)}function y(j,W){const ct=u.newAttributes,X=u.enabledAttributes,it=u.attributeDivisors;ct[j]=1,X[j]===0&&(o.enableVertexAttribArray(j),X[j]=1),it[j]!==W&&(o.vertexAttribDivisor(j,W),it[j]=W)}function T(){const j=u.newAttributes,W=u.enabledAttributes;for(let ct=0,X=W.length;ct<X;ct++)W[ct]!==j[ct]&&(o.disableVertexAttribArray(ct),W[ct]=0)}function P(j,W,ct,X,it,Z,q){q===!0?o.vertexAttribIPointer(j,W,ct,it,Z):o.vertexAttribPointer(j,W,ct,X,it,Z)}function U(j,W,ct,X){L();const it=X.attributes,Z=ct.getAttributes(),q=W.defaultAttributeValues;for(const ht in Z){const et=Z[ht];if(et.location>=0){let gt=it[ht];if(gt===void 0&&(ht==="instanceMatrix"&&j.instanceMatrix&&(gt=j.instanceMatrix),ht==="instanceColor"&&j.instanceColor&&(gt=j.instanceColor)),gt!==void 0){const Et=gt.normalized,It=gt.itemSize,Ot=e.get(gt);if(Ot===void 0)continue;const D=Ot.buffer,at=Ot.type,Mt=Ot.bytesPerElement,Ct=at===o.INT||at===o.UNSIGNED_INT||gt.gpuType===ym;if(gt.isInterleavedBufferAttribute){const Nt=gt.data,qt=Nt.isInterleavedBuffer===!0?Nt.stride:Nt.itemSize,ie=gt.offset;if(Nt.isInstancedInterleavedBuffer||Nt.isInstancedBufferAttribute){for(let wt=0;wt<et.locationSize;wt++)y(et.location+wt,Nt.meshPerAttribute);j.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Nt.meshPerAttribute*Nt.count)}else for(let wt=0;wt<et.locationSize;wt++)S(et.location+wt);o.bindBuffer(o.ARRAY_BUFFER,D);for(let wt=0;wt<et.locationSize;wt++)P(et.location+wt,It/et.locationSize,at,Et,qt*Mt,(ie+It/et.locationSize*wt)*Mt,Ct)}else{if(gt.isInstancedBufferAttribute){for(let Nt=0;Nt<et.locationSize;Nt++)y(et.location+Nt,gt.meshPerAttribute);j.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Nt=0;Nt<et.locationSize;Nt++)S(et.location+Nt);o.bindBuffer(o.ARRAY_BUFFER,D);for(let Nt=0;Nt<et.locationSize;Nt++)P(et.location+Nt,It/et.locationSize,at,Et,It*Mt,It/et.locationSize*Nt*Mt,Ct)}}else if(q!==void 0){const Et=q[ht];if(Et!==void 0)switch(Et.length){case 2:o.vertexAttrib2fv(et.location,Et);break;case 3:o.vertexAttrib3fv(et.location,Et);break;case 4:o.vertexAttrib4fv(et.location,Et);break;default:o.vertexAttrib1fv(et.location,Et)}}}}T()}function F(){Y();for(const j in s){const W=s[j];for(const ct in W){const X=W[ct];for(const it in X){const Z=X[it];for(const q in Z)x(Z[q].object),delete Z[q];delete X[it]}}delete s[j]}}function O(j){if(s[j.id]===void 0)return;const W=s[j.id];for(const ct in W){const X=W[ct];for(const it in X){const Z=X[it];for(const q in Z)x(Z[q].object),delete Z[q];delete X[it]}}delete s[j.id]}function M(j){for(const W in s){const ct=s[W];for(const X in ct){const it=ct[X];if(it[j.id]===void 0)continue;const Z=it[j.id];for(const q in Z)x(Z[q].object),delete Z[q];delete it[j.id]}}}function C(j){for(const W in s){const ct=s[W],X=j.isInstancedMesh===!0?j.id:0,it=ct[X];if(it!==void 0){for(const Z in it){const q=it[Z];for(const ht in q)x(q[ht].object),delete q[ht];delete it[Z]}delete ct[X],Object.keys(ct).length===0&&delete s[W]}}}function Y(){B(),h=!0,u!==l&&(u=l,m(u.object))}function B(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:Y,resetDefaultState:B,dispose:F,releaseStatesOfGeometry:O,releaseStatesOfObject:C,releaseStatesOfProgram:M,initAttributes:L,enableAttribute:S,disableUnusedAttributes:T}}function KR(o,e,i){let s;function l(p){s=p}function u(p,m){o.drawArrays(s,p,m),i.update(m,s,1)}function h(p,m,x){x!==0&&(o.drawArraysInstanced(s,p,m,x),i.update(m,s,x))}function d(p,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,m,0,x);let v=0;for(let E=0;E<x;E++)v+=m[E];i.update(v,s,1)}this.setMode=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function QR(o,e,i,s){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(M){return!(M!==wa&&s.convert(M)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(M){const C=M===Da&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Li&&M!==Ra&&!C&&s.convert(M)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function p(M){if(M==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const x=p(m);x!==m&&(fe("WebGLRenderer:",m,"not supported, using",x,"instead."),m=x);const _=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=i.logarithmicDepthBuffer===!0&&_===!1;i.reversedDepthBuffer===!0&&_===!1&&fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&_===!0&&fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),T=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),F=o.getParameter(o.MAX_SAMPLES),O=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:v,reversedDepthBuffer:_,maxTextures:E,maxVertexTextures:b,maxTextureSize:L,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:T,maxVaryings:P,maxFragmentUniforms:U,maxSamples:F,samples:O}}function JR(o){const e=this;let i=null,s=0,l=!1,u=!1;const h=new ts,d=new de,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const E=_.length!==0||v||s!==0||l;return l=v,s=_.length,E},this.beginShadows=function(){u=!0,x(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(_,v){i=x(_,v,0)},this.setState=function(_,v,E){const b=_.clippingPlanes,L=_.clipIntersection,S=_.clipShadows,y=o.get(_);if(!l||b===null||b.length===0||u&&!S)u?x(null):m();else{const T=u?0:s,P=T*4;let U=y.clippingState||null;p.value=U,U=x(b,v,P,E);for(let F=0;F!==P;++F)U[F]=i[F];y.clippingState=U,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=T}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function x(_,v,E,b){const L=_!==null?_.length:0;let S=null;if(L!==0){if(S=p.value,b!==!0||S===null){const y=E+L*4,T=v.matrixWorldInverse;d.getNormalMatrix(T),(S===null||S.length<y)&&(S=new Float32Array(y));for(let P=0,U=E;P!==L;++P,U+=4)h.copy(_[P]).applyMatrix4(T,d),h.normal.toArray(S,U),S[U+3]=h.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=L,e.numIntersection=0,S}}class Im extends Ca{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new YS(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new bn(5,5,5),u=new Mr({name:"CubemapFromEquirect",uniforms:Do(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Si,blending:Ao});u.uniforms.tEquirect.value=i;const h=new Kt(l,u),d=i.minFilter;return i.minFilter===Gs&&(i.minFilter=xi),new dm(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const u=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(u)}}const Ox=256,$R=3,tw=20,ny=256,iy=16,ew=3,nw=new J,iw=new Re;class hf{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new dm(1,10,null),this._boxMesh=new Kt(new bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,i=0,s=.1,l=100,u={}){const{size:h=256,position:d=nw}=u,p=this._renderer;this._setSize(h);const m=this._allocateTarget(),x=this._getSourceTarget(!0);i>0&&(x.texture.mipmapsAutoUpdate=!1);const _=p.autoClear,v=p.autoClearColor,E=p.autoClearDepth,b=p.autoClearStencil,L=e.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,L===null&&(e.background=p.getClearColor(iw));const S=new dm(s,l,x);return S.position.copy(d),S.update(p,e),p.autoClear=_,p.autoClearColor=v,p.autoClearDepth=E,p.autoClearStencil=b,e.background=L,i>0&&(x.texture.mipmapsAutoUpdate=!0,this._blur(m,i)),this._applyPMREM(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ix(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,i){return i>0?1-Math.sqrt(1-e/i):0}_setSize(e){this._cubeSize=Math.max(Ox,zS(e))}_fromTexture(e,i){e.mapping===wo||e.mapping===Xl?this._setSize(e.image.length===0?Ox:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(s),s}_allocateTarget(){const e=this._cubeSize,i=Px(e,!1,!1),s=Math.log2(e)-$R;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:e>>l,height:e>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(e=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||e&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=Px(i,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,i,s){const l=this._boxMesh,u=this._cubeCamera;l.material=s,u.renderTarget=e,u.activeMipmapLevel=i;const h=e.width>>i;e.viewport.set(0,0,h,h),u.update(this._renderer,l),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let i;e.mapping===wo||e.mapping===Xl?(this._cubemapMaterial===null&&(this._cubemapMaterial=zx()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ix()),i=this._equirectMaterial),i.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=aw(),this._integrationMaterial=sw());const i=this._cubeSize,s=e.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const u=this._integrationMaterial.uniforms;u.envMap.value=this._sourceTarget.texture,u.sourceLod.value=Math.log2(i/iy);for(let h=0;h<=s;h++){const d=hf.lodToRoughness(h,s);if(h>s-ew)u.roughness.value=d,this._renderCube(e,h,this._integrationMaterial);else{const p=d>0?Math.log2(i)+.5*Math.log2(6/(ny*Math.pow(d,4)))+.5:0;l.roughness.value=d,l.lodBias.value=p,this._renderCube(e,h,this._ggxMaterial)}}}_blur(e,i){this._blurMaterial===null&&(this._blurMaterial=rw());const s=this._blurMaterial,l=s.uniforms,u=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=u.texture,this._renderCube(e,0,s),l.envMap.value=e.texture,this._renderCube(u,0,s)}}function Px(o,e,i){return new Im(o,{minFilter:Gs,generateMipmaps:e,type:Da,colorSpace:of,depthBuffer:i})}function Jl(o,e,i){return new Mr({name:o,uniforms:e,vertexShader:Se.cube_vert,fragmentShader:i,side:Si,blending:Ao,depthTest:!1,depthWrite:!1})}function aw(){return Jl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ny}u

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
	`)}function sw(){return Jl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:iy}},`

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
	`)}function rw(){return Jl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tw}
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
	`)}function Ix(){return Jl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zx(){return Jl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ow(o){let e=new WeakMap,i=new WeakMap,s=null;function l(v,E=!1){return v==null?null:E?h(v):u(v)}function u(v){if(v&&v.isTexture){const E=v.mapping;if(E===jd||E===Zd)if(e.has(v)){const b=e.get(v).texture;return d(b,v.mapping)}else{const b=v.image;if(b&&b.height>0){const L=new Im(b.height);return L.fromEquirectangularTexture(o,v),e.set(v,L),v.addEventListener("dispose",m),d(L.texture,v.mapping)}else return null}}return v}function h(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const E=v.mapping,b=E===jd||E===Zd,L=E===wo||E===Xl;if(b||L){let S=i.get(v);const y=S!==void 0?S.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==y)return s===null&&(s=new hf(o)),S=b?s.fromEquirectangular(v,S):s.fromCubemap(v,S),S.texture.pmremVersion=v.pmremVersion,i.set(v,S),S.texture;if(S!==void 0)return S.texture;{const T=v.image;return b&&T&&T.height>0||L&&T&&p(T)?(s===null&&(s=new hf(o)),S=b?s.fromEquirectangular(v):s.fromCubemap(v),S.texture.pmremVersion=v.pmremVersion,i.set(v,S),v.addEventListener("dispose",x),S.texture):null}}}return v}function d(v,E){return E===jd?v.mapping=wo:E===Zd&&(v.mapping=Xl),v}function p(v){let E=0;const b=6;for(let L=0;L<b;L++)v[L]!==void 0&&E++;return E===b}function m(v){const E=v.target;E.removeEventListener("dispose",m);const b=e.get(E);b!==void 0&&(e.delete(E),b.dispose())}function x(v){const E=v.target;E.removeEventListener("dispose",x);const b=i.get(E);b!==void 0&&(i.delete(E),b.dispose())}function _(){e=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:_}}function lw(o){const e={};function i(s){if(e[s]!==void 0)return e[s];const l=o.getExtension(s);return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&ef("WebGLRenderer: "+s+" extension not supported."),l}}}function cw(o,e,i,s){const l={},u=new WeakMap,h=new FinalizationRegistry(b=>delete l[b]);function d(b){p(b.target)}function p(b){b.index!==null&&e.remove(b.index);for(const S in b.attributes)e.remove(b.attributes[S]);b.removeEventListener("dispose",d),delete l[b.id],h.unregister(b);const L=u.get(b);L&&(e.remove(L),u.delete(b)),s.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,i.memory.geometries--}function m(b,L){return l[L.id]!==void 0||(L.addEventListener("dispose",d),l[L.id]=new WeakRef(L),h.register(L,L.id,L),i.memory.geometries++),L}function x(b){const L=b.attributes;for(const S in L)e.update(L[S],o.ARRAY_BUFFER)}function _(b){const L=b.index,S=b.attributes.position;let y=0;if(S===void 0)return;const T=L!==null?L.array.length:S.array.length/3-1,P=S.count>=65535?kS:VS,U=new P(Math.ceil(T/3)*6,1),F=U.array;if(L!==null){const M=L.array;y=L.version;for(let C=0,Y=0;C<T;C+=3){const B=M[C+0],j=M[C+1],W=M[C+2];F[Y++]=B,F[Y++]=j,F[Y++]=j,F[Y++]=W,F[Y++]=W,F[Y++]=B}}else{y=S.version;for(let M=0,C=0;M<T;M+=3){const Y=M+0,B=M+1,j=M+2;F[C++]=Y,F[C++]=B,F[C++]=B,F[C++]=j,F[C++]=j,F[C++]=Y}}U.version=y;const O=u.get(b);O&&e.remove(O),u.set(b,U)}function v(b){const L=u.get(b);if(L){const S=b.index;S!==null&&L.version<S.version&&_(b)}else _(b);return u.get(b)}function E(){for(const b in l){const L=l[b].deref();L!==void 0&&p(L)}}return{get:m,update:x,getWireframeAttribute:v,dispose:E}}function uw(o,e,i){let s;function l(_){s=_}let u,h;function d(_){u=_.type,h=_.bytesPerElement}function p(_,v){o.drawElements(s,v,u,_*h),i.update(v,s,1)}function m(_,v,E){E!==0&&(o.drawElementsInstanced(s,v,u,_*h,E),i.update(v,s,E))}function x(_,v,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,v,0,u,_,0,E);let L=0;for(let S=0;S<E;S++)L+=v[S];i.update(L,s,1)}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=x}function fw(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(u/3);break;case o.LINES:i.lines+=d*(u/2);break;case o.LINE_STRIP:i.lines+=d*(u-1);break;case o.LINE_LOOP:i.lines+=d*u;break;case o.POINTS:i.points+=d*u;break;default:Be("WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function hw(o,e,i){const s=new WeakMap,l=new _n;function u(h,d,p){const m=h.morphTargetInfluences,x=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=x!==void 0?x.length:0;let v=s.get(d);if(v===void 0||v.count!==_){let B=function(){C.dispose(),s.delete(d),d.removeEventListener("dispose",B)};var E=B;v!==void 0&&v.texture.dispose();const b=d.morphAttributes.position!==void 0,L=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],T=d.morphAttributes.normal||[],P=d.morphAttributes.color||[];let U=0;b===!0&&(U=1),L===!0&&(U=2),S===!0&&(U=3);let F=d.attributes.position.count*U,O=1;F>e.maxTextureSize&&(O=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);const M=new Float32Array(F*O*4*_),C=new HS(M,F,O,_);C.type=Ra,C.needsUpdate=!0;const Y=U*4;for(let j=0;j<_;j++){const W=y[j],ct=T[j],X=P[j],it=F*O*4*j;for(let Z=0;Z<W.count;Z++){const q=Z*Y;b===!0&&(l.fromBufferAttribute(W,Z),M[it+q+0]=l.x,M[it+q+1]=l.y,M[it+q+2]=l.z,M[it+q+3]=0),L===!0&&(l.fromBufferAttribute(ct,Z),M[it+q+4]=l.x,M[it+q+5]=l.y,M[it+q+6]=l.z,M[it+q+7]=0),S===!0&&(l.fromBufferAttribute(X,Z),M[it+q+8]=l.x,M[it+q+9]=l.y,M[it+q+10]=l.z,M[it+q+11]=X.itemSize===4?l.w:1)}}v={count:_,texture:C,size:new ce(F,O)},s.set(d,v),d.addEventListener("dispose",B)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let b=0;for(let S=0;S<m.length;S++)b+=m[S];const L=d.morphTargetsRelative?1:1-b;p.getUniforms().setValue(o,"morphTargetBaseInfluence",L),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",v.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:u}}function dw(o,e,i,s,l){let u=new WeakMap;function h(m){const x=l.render.frame,_=m.geometry,v=e.get(m,_);if(u.get(v)!==x&&(e.update(v),u.set(v,x)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),u.get(m)!==x&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),u.set(m,x))),m.isSkinnedMesh){const E=m.skeleton;u.get(E)!==x&&(E.update(),u.set(E,x))}return v}function d(){u=new WeakMap}function p(m){const x=m.target;x.removeEventListener("dispose",p),s.releaseStatesOfObject(x),i.remove(x.instanceMatrix),x.instanceColor!==null&&i.remove(x.instanceColor)}return{update:h,dispose:d}}const pw={[vS]:"LINEAR_TONE_MAPPING",[xS]:"REINHARD_TONE_MAPPING",[SS]:"CINEON_TONE_MAPPING",[yS]:"ACES_FILMIC_TONE_MAPPING",[ES]:"AGX_TONE_MAPPING",[bS]:"NEUTRAL_TONE_MAPPING",[MS]:"CUSTOM_TONE_MAPPING"};function mw(o,e,i,s,l,u){const h=new Ca(e,i,{type:o,depthBuffer:l,stencilBuffer:u,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,p=null,m=null;const x=new ui;x.setAttribute("position",new sn([-1,3,0,-1,-1,0,3,-1,0],3)),x.setAttribute("uv",new sn([0,2,0,0,2,0],2));const _=new iT({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new Kt(x,_),E=new QS(-1,1,1,-1,0,1);let b=null,L=null,S=!1,y,T=null,P=[],U=!1;this.setSize=function(F,O){h.setSize(F,O),d!==null&&d.setSize(F,O),p!==null&&p.setSize(F,O);for(let M=0;M<P.length;M++){const C=P[M];C.setSize&&C.setSize(F,O)}},this.setEffects=function(F){P=F,U=P.length>0&&P[0].isRenderPass===!0;const O=h.width,M=h.height;P.length>0&&d===null&&(d=new Ca(O,M,{type:Da,depthBuffer:!1,stencilBuffer:!1}),p=new Ca(O,M,{type:Da,depthBuffer:!1,stencilBuffer:!1}));const C=l===!0&&P.some(Y=>Y.needsDepthTexture===!0);C!==(h.depthTexture!==null)&&(C===!0&&m===null&&(m=new No(O,M),u===!0&&(m.format=Vs,m.type=Co)),h.dispose(),h.depthTexture=C?m:null,h.resolveDepthBuffer=C,h.storeMultisampledDepthBuffer=C);for(let Y=0;Y<P.length;Y++){const B=P[Y];B.setSize&&B.setSize(O,M),C&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(m)}},this.begin=function(F,O){if(S||F.toneMapping===ns&&P.length===0)return!1;if(T=O,O!==null){const M=O.width,C=O.height;(h.width!==M||h.height!==C)&&this.setSize(M,C)}return U===!1&&F.setRenderTarget(h),y=F.toneMapping,F.toneMapping=ns,!0},this.hasRenderPass=function(){return U},this.end=function(F,O){F.toneMapping=y,S=!0;let M=h,C=d;for(let Y=0;Y<P.length;Y++){const B=P[Y];B.enabled!==!1&&(B.render(F,C,M,O),B.needsSwap!==!1&&(M=C,C=C===d?p:d))}if(b!==F.outputColorSpace||L!==F.toneMapping){b=F.outputColorSpace,L=F.toneMapping,_.defines={},Ue.getTransfer(b)===Je&&(_.defines.SRGB_TRANSFER="");const Y=pw[L];Y&&(_.defines[Y]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=M.texture,F.setRenderTarget(T),F.render(v,E),T=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){h.dispose(),d!==null&&d.dispose(),p!==null&&p.dispose(),x.dispose(),_.dispose()}}const ay=new ci,sy=new No(1,1),ry=new WS(1),oy=new HS,ly=new P1,cy=new YS,Fx=[],Bx=[],Hx=new Float32Array(16),Gx=new Float32Array(9),Vx=new Float32Array(4);function Oo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let u=Fx[l];if(u===void 0&&(u=new Float32Array(l),Fx[l]=u),e!==0){s.toArray(u,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(u,d)}return u}function Pn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function In(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function _f(o,e){let i=Bx[e];i===void 0&&(i=new Int32Array(e),Bx[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function gw(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function _w(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Pn(i,e))return;o.uniform2fv(this.addr,e),In(i,e)}}function vw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Pn(i,e))return;o.uniform3fv(this.addr,e),In(i,e)}}function xw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Pn(i,e))return;o.uniform4fv(this.addr,e),In(i,e)}}function Sw(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Pn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),In(i,e)}else{if(Pn(i,s))return;Vx.set(s),o.uniformMatrix2fv(this.addr,!1,Vx),In(i,s)}}function yw(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Pn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),In(i,e)}else{if(Pn(i,s))return;Gx.set(s),o.uniformMatrix3fv(this.addr,!1,Gx),In(i,s)}}function Mw(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Pn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),In(i,e)}else{if(Pn(i,s))return;Hx.set(s),o.uniformMatrix4fv(this.addr,!1,Hx),In(i,s)}}function Ew(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function bw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Pn(i,e))return;o.uniform2iv(this.addr,e),In(i,e)}}function Tw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Pn(i,e))return;o.uniform3iv(this.addr,e),In(i,e)}}function Aw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Pn(i,e))return;o.uniform4iv(this.addr,e),In(i,e)}}function Rw(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function ww(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Pn(i,e))return;o.uniform2uiv(this.addr,e),In(i,e)}}function Cw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Pn(i,e))return;o.uniform3uiv(this.addr,e),In(i,e)}}function Nw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Pn(i,e))return;o.uniform4uiv(this.addr,e),In(i,e)}}function vf(o){return o.version===0&&(o.compareFunction=PS,o.needsUpdate=!0),o}function Dw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?u=vf(sy):u=ay,i.setTexture2D(e||u,l)}function Lw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||ly,l)}function Uw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_CUBE_SHADOW?u=vf(ry):u=cy,i.setTextureCube(e||u,l)}function Ow(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||oy,l)}function Pw(o){switch(o){case 5126:return gw;case 35664:return _w;case 35665:return vw;case 35666:return xw;case 35674:return Sw;case 35675:return yw;case 35676:return Mw;case 5124:case 35670:return Ew;case 35667:case 35671:return bw;case 35668:case 35672:return Tw;case 35669:case 35673:return Aw;case 5125:return Rw;case 36294:return ww;case 36295:return Cw;case 36296:return Nw;case 35678:case 36198:case 36298:case 36306:case 35682:return Dw;case 35679:case 36299:case 36307:return Lw;case 35680:case 36300:case 36308:case 36293:return Uw;case 36289:case 36303:case 36311:case 36292:return Ow}}function Iw(o,e){o.uniform1fv(this.addr,e)}function zw(o,e){const i=Oo(e,this.size,2);o.uniform2fv(this.addr,i)}function Fw(o,e){const i=Oo(e,this.size,3);o.uniform3fv(this.addr,i)}function Bw(o,e){const i=Oo(e,this.size,4);o.uniform4fv(this.addr,i)}function Hw(o,e){const i=Oo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function Gw(o,e){const i=Oo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function Vw(o,e){const i=Oo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function kw(o,e){o.uniform1iv(this.addr,e)}function Xw(o,e){o.uniform2iv(this.addr,e)}function Yw(o,e){o.uniform3iv(this.addr,e)}function Ww(o,e){o.uniform4iv(this.addr,e)}function qw(o,e){o.uniform1uiv(this.addr,e)}function jw(o,e){o.uniform2uiv(this.addr,e)}function Zw(o,e){o.uniform3uiv(this.addr,e)}function Kw(o,e){o.uniform4uiv(this.addr,e)}function Qw(o,e,i){const s=this.cache,l=e.length,u=_f(i,l);Pn(s,u)||(o.uniform1iv(this.addr,u),In(s,u));let h;this.type===o.SAMPLER_2D_SHADOW?h=vf(sy):h=ay;for(let d=0;d!==l;++d)i.setTexture2D(e[d]||h,u[d])}function Jw(o,e,i){const s=this.cache,l=e.length,u=_f(i,l);Pn(s,u)||(o.uniform1iv(this.addr,u),In(s,u));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||ly,u[h])}function $w(o,e,i){const s=this.cache,l=e.length,u=_f(i,l);Pn(s,u)||(o.uniform1iv(this.addr,u),In(s,u));let h;this.type===o.SAMPLER_CUBE_SHADOW?h=vf(ry):h=cy;for(let d=0;d!==l;++d)i.setTextureCube(e[d]||h,u[d])}function tC(o,e,i){const s=this.cache,l=e.length,u=_f(i,l);Pn(s,u)||(o.uniform1iv(this.addr,u),In(s,u));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||oy,u[h])}function eC(o){switch(o){case 5126:return Iw;case 35664:return zw;case 35665:return Fw;case 35666:return Bw;case 35674:return Hw;case 35675:return Gw;case 35676:return Vw;case 5124:case 35670:return kw;case 35667:case 35671:return Xw;case 35668:case 35672:return Yw;case 35669:case 35673:return Ww;case 5125:return qw;case 36294:return jw;case 36295:return Zw;case 36296:return Kw;case 35678:case 36198:case 36298:case 36306:case 35682:return Qw;case 35679:case 36299:case 36307:return Jw;case 35680:case 36300:case 36308:case 36293:return $w;case 36289:case 36303:case 36311:case 36292:return tC}}class nC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=Pw(i.type)}}class iC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=eC(i.type)}}class aC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let u=0,h=l.length;u!==h;++u){const d=l[u];d.setValue(e,i[d.id],s)}}}const yp=/(\w+)(\])?(\[|\.)?/g;function kx(o,e){o.seq.push(e),o.map[e.id]=e}function sC(o,e,i){const s=o.name,l=s.length;for(yp.lastIndex=0;;){const u=yp.exec(s),h=yp.lastIndex;let d=u[1];const p=u[2]==="]",m=u[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){kx(i,m===void 0?new nC(d,o,e):new iC(d,o,e));break}else{let _=i.map[d];_===void 0&&(_=new aC(d),kx(i,_)),i=_}}}class nf{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let h=0;h<s;++h){const d=e.getActiveUniform(i,h),p=e.getUniformLocation(i,d.name);sC(d,p,this)}const l=[],u=[];for(const h of this.seq)h.type===e.SAMPLER_2D_SHADOW||h.type===e.SAMPLER_CUBE_SHADOW||h.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(h):u.push(h);l.length>0&&(this.seq=l.concat(u))}setValue(e,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let u=0,h=i.length;u!==h;++u){const d=i[u],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,u=e.length;l!==u;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function Xx(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const rC=37297;let oC=0;function lC(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let h=l;h<u;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const Yx=new de;function cC(o){Ue._getMatrix(Yx,Ue.workingColorSpace,o);const e=`mat3( ${Yx.elements.map(i=>i.toFixed(4))} )`;switch(Ue.getTransfer(o)){case lf:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return fe("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Wx(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),u=(o.getShaderInfoLog(e)||"").trim();if(s&&u==="")return"";const h=/ERROR: 0:(\d+)/.exec(u);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+u+`

`+lC(o.getShaderSource(e),d)}else return u}function uC(o,e){const i=cC(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const fC={[vS]:"Linear",[xS]:"Reinhard",[SS]:"Cineon",[yS]:"ACESFilmic",[ES]:"AgX",[bS]:"Neutral",[MS]:"Custom"};function hC(o,e){const i=fC[e];return i===void 0?(fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Vu=new J;function dC(){Ue.getLuminanceCoefficients(Vu);const o=Vu.x.toFixed(4),e=Vu.y.toFixed(4),i=Vu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zl).join(`
`)}function mC(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function gC(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(e,l),h=u.name;let d=1;u.type===o.FLOAT_MAT2&&(d=2),u.type===o.FLOAT_MAT3&&(d=3),u.type===o.FLOAT_MAT4&&(d=4),i[h]={type:u.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function zl(o){return o!==""}function qx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _C=/^[ \t]*#include +<([\w\d./]+)>/gm;function mm(o){return o.replace(_C,vC)}function vC(o,e){const i=Se[e];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return mm(i)}const xC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zx(o){return o.replace(xC,SC)}function SC(o,e,i,s){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function Kx(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const yC={[Ku]:"SHADOWMAP_TYPE_PCF",[Ol]:"SHADOWMAP_TYPE_VSM"};function MC(o){return yC[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const EC={[Xl]:"ENVMAP_MODE_REFRACTION"};function bC(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":EC[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const TC={[_S]:"ENVMAP_BLENDING_MULTIPLY",[$b]:"ENVMAP_BLENDING_MIX",[t1]:"ENVMAP_BLENDING_ADD"};function AC(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":TC[o.combine]||"ENVMAP_BLENDING_NONE"}function RC(o,e,i,s){const l=o.getContext(),u=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=MC(i),m=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",x=bC(i),_=AC(i),v=pC(i),E=mC(u),b=l.createProgram();let L,S,y=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(L=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(zl).join(`
`),L.length>0&&(L+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(zl).join(`
`),S.length>0&&(S+=`
`)):(L=[Kx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+x:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zl).join(`
`),S=[Kx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+x:"",i.envMap?"#define "+_:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ns?"#define TONE_MAPPING":"",i.toneMapping!==ns?Se.tonemapping_pars_fragment:"",i.toneMapping!==ns?hC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,uC("linearToOutputTexel",i.outputColorSpace),dC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(zl).join(`
`)),h=mm(h),h=qx(h,i),h=jx(h,i),d=mm(d),d=qx(d,i),d=jx(d,i),h=Zx(h),d=Zx(d),i.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,L=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,S=["#define varying in",i.glslVersion===ax?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===ax?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const T=y+L+h,P=y+S+d,U=Xx(l,l.VERTEX_SHADER,T),F=Xx(l,l.FRAGMENT_SHADER,P);l.attachShader(b,U),l.attachShader(b,F),i.index0AttributeName!==void 0?l.bindAttribLocation(b,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(b,0,"position"),l.linkProgram(b);function O(B){if(o.debug.checkShaderErrors){const j=l.getProgramInfoLog(b)||"",W=l.getShaderInfoLog(U)||"",ct=l.getShaderInfoLog(F)||"",X=j.trim(),it=W.trim(),Z=ct.trim();let q=!0,ht=!0;if(l.getProgramParameter(b,l.LINK_STATUS)===!1)if(q=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,b,U,F);else{const et=Wx(l,U,"vertex"),gt=Wx(l,F,"fragment");Be("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(b,l.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+X+`
`+et+`
`+gt)}else X!==""?fe("WebGLProgram: Program Info Log:",X):(it===""||Z==="")&&(ht=!1);ht&&(B.diagnostics={runnable:q,programLog:X,vertexShader:{log:it,prefix:L},fragmentShader:{log:Z,prefix:S}})}l.deleteShader(U),l.deleteShader(F),M=new nf(l,b),C=gC(l,b)}let M;this.getUniforms=function(){return M===void 0&&O(this),M};let C;this.getAttributes=function(){return C===void 0&&O(this),C};let Y=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=l.getProgramParameter(b,rC)),Y},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(b),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=oC++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=U,this.fragmentShader=F,this}let wC=0;class CC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,s){const l=this._getShaderCacheForMaterial(e);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new NC(e),i.set(e,s)),s}}class NC{constructor(e){this.id=wC++,this.code=e,this.usedTimes=0}}function DC(o){return o===yr||o===sf||o===rf}function LC(o,e,i,s,l,u){const h=new Nm,d=new CC,p=new Set,m=[],x=new Map,_=s.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(M){return p.add(M),M===0?"uv":`uv${M}`}function b(M,C,Y,B,j,W){const ct=B.fog,X=j.geometry,it=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?B.environment:null,Z=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,q=e.get(M.envMap||it,Z),ht=v[M.type];let et=s.precision;M.precision!==null&&(et=s.getMaxPrecision(M.precision),et!==M.precision&&fe("WebGLProgram.getParameters:",M.precision,"not supported, using",et,"instead."));const gt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Et=gt!==void 0?gt.length:0;let It=0;X.morphAttributes.position!==void 0&&(It=1),X.morphAttributes.normal!==void 0&&(It=2),X.morphAttributes.color!==void 0&&(It=3);let Ot,D,at,Mt;if(ht){const Ut=Ta[ht];Ot=Ut.vertexShader,D=Ut.fragmentShader}else{Ot=M.vertexShader,D=M.fragmentShader;const Ut=d.getVertexShaderStage(M),De=d.getFragmentShaderStage(M);d.update(M,Ut,De),at=Ut.id,Mt=De.id}const Ct=o.getRenderTarget(),Nt=o.state.buffers.depth.getReversed(),qt=j.isInstancedMesh===!0,ie=j.isBatchedMesh===!0,wt=!!M.map,Ht=!!M.matcap,pe=!!q,me=pe&&q.isPMREMTexture===!0,rn=!!M.aoMap,Oe=!!M.lightMap,Pe=!!M.bumpMap&&M.wireframe===!1,re=!!M.normalMap,hn=!!M.displacementMap,Xe=!!M.emissiveMap,dn=!!M.metalnessMap,Mn=!!M.roughnessMap,Dn=M.anisotropy>0,$=M.clearcoat>0,zn=M.diffuseRoughness>0,Fe=M.dispersion>0,Ye=M.retroreflectivity>0,Vt=M.iridescence>0,We=M.sheen>0,ne=M.transmission>0,ee=Dn&&!!M.anisotropyMap,z=$&&!!M.clearcoatMap,A=$&&!!M.clearcoatNormalMap,ot=$&&!!M.clearcoatRoughnessMap,Lt=zn&&!!M.diffuseRoughnessMap,bt=Vt&&!!M.iridescenceMap,Pt=Vt&&!!M.iridescenceThicknessMap,Gt=We&&!!M.sheenColorMap,vt=We&&!!M.sheenRoughnessMap,St=!!M.specularMap,zt=!!M.specularColorMap,k=!!M.specularIntensityMap,yt=ne&&!!M.transmissionMap,xt=ne&&!!M.thicknessMap,I=!!M.gradientMap,H=!!M.alphaMap,V=M.alphaTest>0,rt=!!M.alphaHash,Tt=!!M.extensions;let lt=ns;M.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(lt=o.toneMapping);const Dt=me?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,ae={shaderID:ht,shaderType:M.type,shaderName:M.name,vertexShader:Ot,fragmentShader:D,defines:M.defines,customVertexShaderID:at,customFragmentShaderID:Mt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:et,batching:ie,batchingColor:ie&&j._colorsTexture!==null,instancing:qt,instancingColor:qt&&j.instanceColor!==null,instancingMorph:qt&&j.morphTexture!==null,outputColorSpace:Ct===null?o.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Ue.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:wt,matcap:Ht,envMap:pe,envMapMode:pe&&q.mapping,envMapPMREM:me,envMapMaxLod:me?Dt.length-1:null,envMapSize:me?Dt[0].width:null,aoMap:rn,lightMap:Oe,bumpMap:Pe,normalMap:re,displacementMap:hn,emissiveMap:Xe,normalMapObjectSpace:re&&M.normalMapType===i1,normalMapTangentSpace:re&&M.normalMapType===hm,packedNormalMap:re&&M.normalMapType===hm&&DC(M.normalMap.format),metalnessMap:dn,roughnessMap:Mn,anisotropy:Dn,anisotropyMap:ee,clearcoat:$,clearcoatMap:z,clearcoatNormalMap:A,clearcoatRoughnessMap:ot,diffuseRoughness:zn,diffuseRoughnessMap:Lt,dispersion:Fe,retroreflection:Ye,iridescence:Vt,iridescenceMap:bt,iridescenceThicknessMap:Pt,sheen:We,sheenColorMap:Gt,sheenRoughnessMap:vt,specularMap:St,specularColorMap:zt,specularIntensityMap:k,transmission:ne,transmissionMap:yt,thicknessMap:xt,gradientMap:I,opaque:M.transparent===!1&&M.blending===Hl&&M.alphaToCoverage===!1,alphaMap:H,alphaTest:V,alphaHash:rt,combine:M.combine,mapUv:wt&&E(M.map.channel),aoMapUv:rn&&E(M.aoMap.channel),lightMapUv:Oe&&E(M.lightMap.channel),bumpMapUv:Pe&&E(M.bumpMap.channel),normalMapUv:re&&E(M.normalMap.channel),displacementMapUv:hn&&E(M.displacementMap.channel),emissiveMapUv:Xe&&E(M.emissiveMap.channel),metalnessMapUv:dn&&E(M.metalnessMap.channel),roughnessMapUv:Mn&&E(M.roughnessMap.channel),anisotropyMapUv:ee&&E(M.anisotropyMap.channel),clearcoatMapUv:z&&E(M.clearcoatMap.channel),clearcoatNormalMapUv:A&&E(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&E(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Lt&&E(M.diffuseRoughnessMap.channel),iridescenceMapUv:bt&&E(M.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&E(M.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&E(M.sheenColorMap.channel),sheenRoughnessMapUv:vt&&E(M.sheenRoughnessMap.channel),specularMapUv:St&&E(M.specularMap.channel),specularColorMapUv:zt&&E(M.specularColorMap.channel),specularIntensityMapUv:k&&E(M.specularIntensityMap.channel),transmissionMapUv:yt&&E(M.transmissionMap.channel),thicknessMapUv:xt&&E(M.thicknessMap.channel),alphaMapUv:H&&E(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(re||Dn),vertexNormals:!!X.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!X.attributes.uv&&(wt||H),fog:!!ct,useFog:M.fog===!0,fogExp2:!!ct&&ct.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||X.attributes.normal===void 0&&re===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Nt,skinning:j.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:It,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:W.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:M.dithering,shadowMapEnabled:o.shadowMap.enabled&&Y.length>0,shadowMapType:o.shadowMap.type,toneMapping:lt,decodeVideoTexture:wt&&M.map.isVideoTexture===!0&&Ue.getTransfer(M.map.colorSpace)===Je,decodeVideoTextureEmissive:Xe&&M.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(M.emissiveMap.colorSpace)===Je,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Aa,flipSided:M.side===Si,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Tt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&M.extensions.multiDraw===!0||ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ae.vertexUv1s=p.has(1),ae.vertexUv2s=p.has(2),ae.vertexUv3s=p.has(3),p.clear(),ae}function L(M){const C=[];if(M.shaderID?C.push(M.shaderID):(C.push(M.customVertexShaderID),C.push(M.customFragmentShaderID)),M.defines!==void 0)for(const Y in M.defines)C.push(Y),C.push(M.defines[Y]);return M.isRawShaderMaterial===!1&&(S(C,M),y(C,M),C.push(o.outputColorSpace)),C.push(M.customProgramCacheKey),C.join()}function S(M,C){M.push(C.precision),M.push(C.outputColorSpace),M.push(C.envMapMode),M.push(C.envMapPMREM),M.push(C.envMapMaxLod),M.push(C.envMapSize),M.push(C.mapUv),M.push(C.alphaMapUv),M.push(C.lightMapUv),M.push(C.aoMapUv),M.push(C.bumpMapUv),M.push(C.normalMapUv),M.push(C.displacementMapUv),M.push(C.emissiveMapUv),M.push(C.metalnessMapUv),M.push(C.roughnessMapUv),M.push(C.anisotropyMapUv),M.push(C.clearcoatMapUv),M.push(C.clearcoatNormalMapUv),M.push(C.clearcoatRoughnessMapUv),M.push(C.diffuseRoughnessMapUv),M.push(C.iridescenceMapUv),M.push(C.iridescenceThicknessMapUv),M.push(C.sheenColorMapUv),M.push(C.sheenRoughnessMapUv),M.push(C.specularMapUv),M.push(C.specularColorMapUv),M.push(C.specularIntensityMapUv),M.push(C.transmissionMapUv),M.push(C.thicknessMapUv),M.push(C.combine),M.push(C.fogExp2),M.push(C.sizeAttenuation),M.push(C.morphTargetsCount),M.push(C.numSunLights),M.push(C.numDirLights),M.push(C.numPointLights),M.push(C.numSpotLights),M.push(C.numSpotLightMaps),M.push(C.numHemiLights),M.push(C.numRectAreaLights),M.push(C.numSunLightShadows),M.push(C.numDirLightShadows),M.push(C.numPointLightShadows),M.push(C.numSpotLightShadows),M.push(C.numSpotLightShadowsWithMaps),M.push(C.numLightProbes),M.push(C.numLightProbeGrids),M.push(C.shadowMapType),M.push(C.toneMapping),M.push(C.numClippingPlanes),M.push(C.numClipIntersection),M.push(C.depthPacking)}function y(M,C){h.disableAll(),C.instancing&&h.enable(0),C.instancingColor&&h.enable(1),C.instancingMorph&&h.enable(2),C.matcap&&h.enable(3),C.envMap&&h.enable(4),C.normalMapObjectSpace&&h.enable(5),C.normalMapTangentSpace&&h.enable(6),C.clearcoat&&h.enable(7),C.iridescence&&h.enable(8),C.alphaTest&&h.enable(9),C.vertexColors&&h.enable(10),C.vertexAlphas&&h.enable(11),C.vertexUv1s&&h.enable(12),C.vertexUv2s&&h.enable(13),C.vertexUv3s&&h.enable(14),C.vertexTangents&&h.enable(15),C.anisotropy&&h.enable(16),C.alphaHash&&h.enable(17),C.batching&&h.enable(18),C.dispersion&&h.enable(19),C.retroreflection&&h.enable(24),C.diffuseRoughness&&h.enable(25),C.batchingColor&&h.enable(20),C.gradientMap&&h.enable(21),C.packedNormalMap&&h.enable(22),C.vertexNormals&&h.enable(23),M.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reversedDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),C.numLightProbeGrids>0&&h.enable(22),C.hasPositionAttribute&&h.enable(23),M.push(h.mask)}function T(M){const C=v[M.type];let Y;if(C){const B=Ta[C];Y=tT.clone(B.uniforms)}else Y=M.uniforms;return Y}function P(M,C){let Y=x.get(C);return Y!==void 0?++Y.usedTimes:(Y=new RC(o,C,M,l),m.push(Y),x.set(C,Y)),Y}function U(M){if(--M.usedTimes===0){const C=m.indexOf(M);m[C]=m[m.length-1],m.pop(),x.delete(M.cacheKey),M.destroy()}}function F(M){d.remove(M)}function O(){d.dispose()}return{getParameters:b,getProgramCacheKey:L,getUniforms:T,acquireProgram:P,releaseProgram:U,releaseShaderCache:F,programs:m,dispose:O}}function UC(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function u(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:u}}function OC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function Qx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Jx(){const o=[];let e=0;const i=[],s=[],l=[];function u(){e=0,i.length=0,s.length=0,l.length=0}function h(v){let E=0;return v.isInstancedMesh&&(E+=2),v.isSkinnedMesh&&(E+=1),E}function d(v,E,b,L,S,y){let T=o[e];return T===void 0?(T={id:v.id,object:v,geometry:E,material:b,materialVariant:h(v),groupOrder:L,renderOrder:v.renderOrder,z:S,group:y},o[e]=T):(T.id=v.id,T.object=v,T.geometry=E,T.material=b,T.materialVariant=h(v),T.groupOrder=L,T.renderOrder=v.renderOrder,T.z=S,T.group=y),e++,T}function p(v,E,b,L,S,y,T){T.reversedDepth===!0&&(S=-S);const P=d(v,E,b,L,S,y);b.transmission>0?s.push(P):b.transparent===!0?l.push(P):i.push(P)}function m(v,E,b,L,S,y){const T=d(v,E,b,L,S,y);b.transmission>0?s.unshift(T):b.transparent===!0?l.unshift(T):i.unshift(T)}function x(v,E){i.length>1&&i.sort(v||OC),s.length>1&&s.sort(E||Qx),l.length>1&&l.sort(E||Qx)}function _(){for(let v=e,E=o.length;v<E;v++){const b=o[v];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:p,unshift:m,finish:_,sort:x}}function PC(){let o=new WeakMap;function e(s,l){const u=o.get(s);let h;return u===void 0?(h=new Jx,o.set(s,[h])):l>=u.length?(h=new Jx,u.push(h)):h=u[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function IC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new J,color:new Re};break;case"SpotLight":i={position:new J,direction:new J,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new J,color:new Re,distance:0,decay:0};break;case"HemisphereLight":i={direction:new J,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":i={color:new Re,position:new J,halfWidth:new J,halfHeight:new J};break}return o[e.id]=i,i}}}function zC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let FC=0;function BC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function HC(o){const e=new IC,i=zC(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new J);const l=new J,u=new an,h=new an;function d(m){let x=0,_=0,v=0;for(let W=0;W<9;W++)s.probe[W].set(0,0,0);let E=0,b=0,L=0,S=0,y=0,T=0,P=0,U=0,F=0,O=0,M=0,C=0,Y=0,B=0;m.sort(BC);for(let W=0,ct=m.length;W<ct;W++){const X=m[W],it=X.color,Z=X.intensity,q=X.distance;let ht=null;if(X.shadow&&X.shadow.map&&(X.shadow.map.texture.format===yr?ht=X.shadow.map.texture:ht=X.shadow.map.depthTexture||X.shadow.map.texture),X.isAmbientLight)x+=it.r*Z,_+=it.g*Z,v+=it.b*Z;else if(X.isLightProbe){for(let et=0;et<9;et++)s.probe[et].addScaledVector(X.sh.coefficients[et],Z);B++}else if(X.isSunLight){const et=e.get(X);if(et.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){const gt=X.shadow,Et=i.get(X);Et.shadowIntensity=gt.intensity,Et.shadowBias=gt.bias,Et.shadowNormalBias=gt.normalBias,Et.shadowRadius=gt.radius,Et.shadowMapSize.copy(gt.mapSize).multiply(gt.getFrameExtents()),s.sunShadow[b]=Et,s.sunShadowMap[b]=ht;const It=gt.getViewportCount();for(let Ot=0;Ot<It;Ot++)s.sunShadowMatrix[L+Ot]=gt.getMatrix(Ot),s.sunShadowCascade[L+Ot]=gt._cascadeData[Ot];L+=It,b++}s.sun[E]=et,E++}else if(X.isDirectionalLight){const et=e.get(X);if(et.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){const gt=X.shadow,Et=i.get(X);Et.shadowIntensity=gt.intensity,Et.shadowBias=gt.bias,Et.shadowNormalBias=gt.normalBias,Et.shadowRadius=gt.radius,Et.shadowMapSize=gt.mapSize,s.directionalShadow[S]=Et,s.directionalShadowMap[S]=ht,s.directionalShadowMatrix[S]=X.shadow.matrix,F++}s.directional[S]=et,S++}else if(X.isSpotLight){const et=e.get(X);et.position.setFromMatrixPosition(X.matrixWorld),et.color.copy(it).multiplyScalar(Z),et.distance=q,et.coneCos=Math.cos(X.angle),et.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),et.decay=X.decay,s.spot[T]=et;const gt=X.shadow;if(X.map&&(s.spotLightMap[C]=X.map,C++,gt.updateMatrices(X),X.castShadow&&Y++),s.spotLightMatrix[T]=gt.matrix,X.castShadow){const Et=i.get(X);Et.shadowIntensity=gt.intensity,Et.shadowBias=gt.bias,Et.shadowNormalBias=gt.normalBias,Et.shadowRadius=gt.radius,Et.shadowMapSize=gt.mapSize,s.spotShadow[T]=Et,s.spotShadowMap[T]=ht,M++}T++}else if(X.isRectAreaLight){const et=e.get(X);et.color.copy(it).multiplyScalar(Z),et.halfWidth.set(X.width*.5,0,0),et.halfHeight.set(0,X.height*.5,0),s.rectArea[P]=et,P++}else if(X.isPointLight){const et=e.get(X);if(et.color.copy(X.color).multiplyScalar(X.intensity),et.distance=X.distance,et.decay=X.decay,X.castShadow){const gt=X.shadow,Et=i.get(X);Et.shadowIntensity=gt.intensity,Et.shadowBias=gt.bias,Et.shadowNormalBias=gt.normalBias,Et.shadowRadius=gt.radius,Et.shadowMapSize=gt.mapSize,Et.shadowCameraNear=gt.camera.near,Et.shadowCameraFar=gt.camera.far,s.pointShadow[y]=Et,s.pointShadowMap[y]=ht,s.pointShadowMatrix[y]=X.shadow.matrix,O++}s.point[y]=et,y++}else if(X.isHemisphereLight){const et=e.get(X);et.skyColor.copy(X.color).multiplyScalar(Z),et.groundColor.copy(X.groundColor).multiplyScalar(Z),s.hemi[U]=et,U++}}P>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=jt.LTC_FLOAT_1,s.rectAreaLTC2=jt.LTC_FLOAT_2):(s.rectAreaLTC1=jt.LTC_HALF_1,s.rectAreaLTC2=jt.LTC_HALF_2)),s.ambient[0]=x,s.ambient[1]=_,s.ambient[2]=v;const j=s.hash;(j.sunLength!==E||j.directionalLength!==S||j.pointLength!==y||j.spotLength!==T||j.rectAreaLength!==P||j.hemiLength!==U||j.numSunShadows!==b||j.numDirectionalShadows!==F||j.numPointShadows!==O||j.numSpotShadows!==M||j.numSpotMaps!==C||j.numLightProbes!==B)&&(s.sun.length=E,s.directional.length=S,s.spot.length=T,s.rectArea.length=P,s.point.length=y,s.hemi.length=U,s.sunShadow.length=b,s.sunShadowMap.length=b,s.sunShadowMatrix.length=L,s.sunShadowCascade.length=L,s.directionalShadow.length=F,s.directionalShadowMap.length=F,s.directionalShadowMatrix.length=F,s.pointShadow.length=O,s.pointShadowMap.length=O,s.pointShadowMatrix.length=O,s.spotShadow.length=M,s.spotShadowMap.length=M,s.spotLightMatrix.length=M+C-Y,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=Y,s.numLightProbes=B,j.sunLength=E,j.directionalLength=S,j.pointLength=y,j.spotLength=T,j.rectAreaLength=P,j.hemiLength=U,j.numSunShadows=b,j.numDirectionalShadows=F,j.numPointShadows=O,j.numSpotShadows=M,j.numSpotMaps=C,j.numLightProbes=B,s.version=FC++)}function p(m,x){let _=0,v=0,E=0,b=0,L=0,S=0;const y=x.matrixWorldInverse;for(let T=0,P=m.length;T<P;T++){const U=m[T];if(U.isSunLight){const F=s.sun[_];F.direction.setFromMatrixPosition(U.matrixWorld),F.direction.transformDirection(y),_++}else if(U.isDirectionalLight){const F=s.directional[v];F.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),F.direction.sub(l),F.direction.transformDirection(y),v++}else if(U.isSpotLight){const F=s.spot[b];F.position.setFromMatrixPosition(U.matrixWorld),F.position.applyMatrix4(y),F.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),F.direction.sub(l),F.direction.transformDirection(y),b++}else if(U.isRectAreaLight){const F=s.rectArea[L];F.position.setFromMatrixPosition(U.matrixWorld),F.position.applyMatrix4(y),h.identity(),u.copy(U.matrixWorld),u.premultiply(y),h.extractRotation(u),F.halfWidth.set(U.width*.5,0,0),F.halfHeight.set(0,U.height*.5,0),F.halfWidth.applyMatrix4(h),F.halfHeight.applyMatrix4(h),L++}else if(U.isPointLight){const F=s.point[E];F.position.setFromMatrixPosition(U.matrixWorld),F.position.applyMatrix4(y),E++}else if(U.isHemisphereLight){const F=s.hemi[S];F.direction.setFromMatrixPosition(U.matrixWorld),F.direction.transformDirection(y),S++}}}return{setup:d,setupView:p,state:s}}function $x(o){const e=new HC(o),i=[],s=[],l=[];function u(_){x.camera=_,i.length=0,s.length=0,l.length=0}function h(_){_.isLightProbeGrid?l.push(_):i.push(_)}function d(_){s.push(_)}function p(){e.setup(i),l.sort((_,v)=>_.priority-v.priority||_.id-v.id)}function m(_){e.setupView(i,_)}const x={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:x,setupLights:p,setupLightsView:m,pushLight:h,pushShadow:d}}function GC(o){let e=new WeakMap;function i(l,u=0){const h=e.get(l);let d;return h===void 0?(d=new $x(o),e.set(l,[d])):u>=h.length?(d=new $x(o),h.push(d)):d=h[u],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const VC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kC=`uniform sampler2D shadow_pass;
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
}`,XC=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],YC=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],tS=new an,Nl=new J,Mp=new J;function WC(o,e,i){let s=new jl;const l=new ce,u=new ce,h=new _n,d=new aT,p=new sT,m={},x=i.maxTextureSize,_={[Sr]:Si,[Si]:Sr,[Aa]:Aa},v=new Mr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:VC,fragmentShader:kC}),E=v.clone();E.defines.HORIZONTAL_PASS=1;const b=new ui;b.setAttribute("position",new xr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const L=new Kt(b,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ku;let y=this.type;this.render=function(O,M,C){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||O.length===0)return;this.type===pS&&(fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ku);const Y=o.getRenderTarget(),B=o.getActiveCubeFace(),j=o.getActiveMipmapLevel(),W=o.state;W.setBlending(Ao),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const ct=y!==this.type;ct&&M.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(it=>it.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,it=O.length;X<it;X++){const Z=O[X],q=Z.shadow;if(q===void 0){fe("WebGLShadowMap:",Z,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;l.copy(q.mapSize);const ht=q.getFrameExtents();l.multiply(ht),u.copy(q.mapSize),(l.x>x||l.y>x)&&(l.x>x&&(u.x=Math.floor(x/ht.x),l.x=u.x*ht.x,q.mapSize.x=u.x),l.y>x&&(u.y=Math.floor(x/ht.y),l.y=u.y*ht.y,q.mapSize.y=u.y));const et=o.state.buffers.depth.getReversed();if(q.camera._reversedDepth=et,q.map===null||ct===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Ol){if(Z.isPointLight){fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Ca(l.x,l.y,{format:yr,type:Da,minFilter:xi,magFilter:xi,generateMipmaps:!1}),q.map.texture.name=Z.name+".shadowMap",q.map.depthTexture=new No(l.x,l.y,Ra),q.map.depthTexture.name=Z.name+".shadowMapDepth",q.map.depthTexture.format=ks,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Jn,q.map.depthTexture.magFilter=Jn}else Z.isPointLight?(q.map=new Im(l.x),q.map.depthTexture=new WS(l.x,Na)):(q.map=new Ca(l.x,l.y),q.map.depthTexture=new No(l.x,l.y,Na)),q.map.depthTexture.name=Z.name+".shadowMap",q.map.depthTexture.format=ks,this.type===Ku?(q.map.depthTexture.compareFunction=et?OS:US,q.map.depthTexture.minFilter=xi,q.map.depthTexture.magFilter=xi):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Jn,q.map.depthTexture.magFilter=Jn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==l.x||q.map.height!==l.y)&&q.map.setSize(l.x,l.y);const gt=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();Z.isPointLight!==!0&&q.updateMatrices(Z,C);const Et=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:C.layers;for(let It=0;It<gt;It++){const Ot=q.getCamera(It);if(Z.isPointLight){const D=q.camera,at=q.matrix,Mt=Z.distance||D.far;Mt!==D.far&&(D.far=Mt,D.updateProjectionMatrix()),Nl.setFromMatrixPosition(Z.matrixWorld),D.position.copy(Nl),Mp.copy(D.position),Mp.add(XC[It]),D.up.copy(YC[It]),D.lookAt(Mp),D.updateMatrixWorld(),at.makeTranslation(-Nl.x,-Nl.y,-Nl.z),tS.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),q._frustum.setFromProjectionMatrix(tS,D.coordinateSystem,D.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)o.setRenderTarget(q.map,It),o.clear();else{It===0&&(o.setRenderTarget(q.map),o.clear());const D=q.getViewport(It);h.set(u.x*D.x,u.y*D.y,u.x*D.z,u.y*D.w),W.viewport(h)}s=q.getFrustum(It),U(M,C,Ot,Z,Et,this.type)}q.isPointLightShadow!==!0&&this.type===Ol&&T(q,C),q.needsUpdate=!1}y=this.type,S.needsUpdate=!1,o.setRenderTarget(Y,B,j)};function T(O,M){const C=e.update(L);v.defines.VSM_SAMPLES!==O.blurSamples&&(v.defines.VSM_SAMPLES=O.blurSamples,E.defines.VSM_SAMPLES=O.blurSamples,v.needsUpdate=!0,E.needsUpdate=!0),O.mapPass===null?O.mapPass=new Ca(l.x,l.y,{format:yr,type:Da}):(O.mapPass.width!==O.map.width||O.mapPass.height!==O.map.height)&&O.mapPass.setSize(O.map.width,O.map.height),v.uniforms.shadow_pass.value=O.map.depthTexture,v.uniforms.resolution.value.set(O.map.width,O.map.height),v.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(M,null,C,v,L,null),E.uniforms.shadow_pass.value=O.mapPass.texture,E.uniforms.resolution.value.set(O.map.width,O.map.height),E.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(M,null,C,E,L,null)}function P(O,M,C,Y){let B=null;const j=C.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(j!==void 0)B=j;else if(B=C.isPointLight===!0?p:d,o.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const W=B.uuid,ct=M.uuid;let X=m[W];X===void 0&&(X={},m[W]=X);let it=X[ct];it===void 0&&(it=B.clone(),X[ct]=it,M.addEventListener("dispose",F)),B=it}if(B.visible=M.visible,B.wireframe=M.wireframe,Y===Ol?B.side=M.shadowSide!==null?M.shadowSide:M.side:B.side=M.shadowSide!==null?M.shadowSide:_[M.side],B.alphaMap=M.alphaMap,B.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,B.map=M.map,B.clipShadows=M.clipShadows,B.clippingPlanes=M.clippingPlanes,B.clipIntersection=M.clipIntersection,B.displacementMap=M.displacementMap,B.displacementScale=M.displacementScale,B.displacementBias=M.displacementBias,B.wireframeLinewidth=M.wireframeLinewidth,B.linewidth=M.linewidth,C.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const W=o.properties.get(B);W.light=C}return B}function U(O,M,C,Y,B,j){if(O.visible===!1)return;if(O.layers.test(B)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&j===Ol)&&(!O.frustumCulled||O.intersectsFrustum(s))){O.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,O.matrixWorld);const X=e.update(O),it=O.material;if(Array.isArray(it)){const Z=X.groups;for(let q=0,ht=Z.length;q<ht;q++){const et=Z[q],gt=it[et.materialIndex];if(gt&&gt.visible){const Et=P(O,gt,Y,j);O.onBeforeShadow(o,O,M,C,X,Et,et),o.renderBufferDirect(C,null,X,Et,O,et),O.onAfterShadow(o,O,M,C,X,Et,et)}}}else if(it.visible){const Z=P(O,it,Y,j);O.onBeforeShadow(o,O,M,C,X,Z,null),o.renderBufferDirect(C,null,X,Z,O,null),O.onAfterShadow(o,O,M,C,X,Z,null)}}const ct=O.children;for(let X=0,it=ct.length;X<it;X++)U(ct[X],M,C,Y,B,j)}function F(O){O.target.removeEventListener("dispose",F);for(const C in m){const Y=m[C],B=O.target.uuid;B in Y&&(Y[B].dispose(),delete Y[B])}}}function qC(o,e){function i(){let k=!1;const yt=new _n;let xt=null;const I=new _n(0,0,0,0);return{setMask:function(H){xt!==H&&!k&&(o.colorMask(H,H,H,H),xt=H)},setLocked:function(H){k=H},setClear:function(H,V,rt,Tt,lt){lt===!0&&(H*=Tt,V*=Tt,rt*=Tt),yt.set(H,V,rt,Tt),I.equals(yt)===!1&&(o.clearColor(H,V,rt,Tt),I.copy(yt))},reset:function(){k=!1,xt=null,I.set(-1,0,0,0)}}}function s(){let k=!1,yt=!1,xt=null,I=null,H=null;return{setReversed:function(V){if(yt!==V){const rt=e.get("EXT_clip_control");V?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT),yt=V;const Tt=H;H=null,this.setClear(Tt)}},getReversed:function(){return yt},setTest:function(V){V?Nt(o.DEPTH_TEST):qt(o.DEPTH_TEST)},setMask:function(V){xt!==V&&!k&&(o.depthMask(V),xt=V)},setFunc:function(V){if(yt&&(V=p1[V]),I!==V){switch(V){case Rp:o.depthFunc(o.NEVER);break;case wp:o.depthFunc(o.ALWAYS);break;case Cp:o.depthFunc(o.LESS);break;case kl:o.depthFunc(o.LEQUAL);break;case Np:o.depthFunc(o.EQUAL);break;case Dp:o.depthFunc(o.GEQUAL);break;case Lp:o.depthFunc(o.GREATER);break;case Up:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}I=V}},setLocked:function(V){k=V},setClear:function(V){H!==V&&(H=V,yt&&(V=1-V),o.clearDepth(V))},reset:function(){k=!1,xt=null,I=null,H=null,yt=!1}}}function l(){let k=!1,yt=null,xt=null,I=null,H=null,V=null,rt=null,Tt=null,lt=null;return{setTest:function(Dt){k||(Dt?Nt(o.STENCIL_TEST):qt(o.STENCIL_TEST))},setMask:function(Dt){yt!==Dt&&!k&&(o.stencilMask(Dt),yt=Dt)},setFunc:function(Dt,ae,Ut){(xt!==Dt||I!==ae||H!==Ut)&&(o.stencilFunc(Dt,ae,Ut),xt=Dt,I=ae,H=Ut)},setOp:function(Dt,ae,Ut){(V!==Dt||rt!==ae||Tt!==Ut)&&(o.stencilOp(Dt,ae,Ut),V=Dt,rt=ae,Tt=Ut)},setLocked:function(Dt){k=Dt},setClear:function(Dt){lt!==Dt&&(o.clearStencil(Dt),lt=Dt)},reset:function(){k=!1,yt=null,xt=null,I=null,H=null,V=null,rt=null,Tt=null,lt=null}}}const u=new i,h=new s,d=new l;let p={};const m=new WeakMap;let x={},_={},v={},E=new WeakMap,b=[],L=null,S=!1,y=null,T=null,P=null,U=null,F=null,O=null,M=null,C=new Re(0,0,0),Y=0,B=!1,j=null,W=null,ct=null,X=null,it=null;const Z=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,ht=0;const et=o.getParameter(o.VERSION);et.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(et)[1]),q=ht>=1):et.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),q=ht>=2);let gt=null,Et={};const It=o.getParameter(o.SCISSOR_BOX),Ot=o.getParameter(o.VIEWPORT),D=new _n().fromArray(It),at=new _n().fromArray(Ot);function Mt(k,yt,xt,I){const H=new Uint8Array(4),V=o.createTexture();o.bindTexture(k,V),o.texParameteri(k,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(k,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let rt=0;rt<xt;rt++)k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY?o.texImage3D(yt,0,o.RGBA,1,1,I,0,o.RGBA,o.UNSIGNED_BYTE,H):o.texImage2D(yt+rt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,H);return V}const Ct={};Ct[o.TEXTURE_2D]=Mt(o.TEXTURE_2D,o.TEXTURE_2D,1),Ct[o.TEXTURE_CUBE_MAP]=Mt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[o.TEXTURE_2D_ARRAY]=Mt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Ct[o.TEXTURE_3D]=Mt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),h.setClear(1),d.setClear(0),Nt(o.DEPTH_TEST),h.setFunc(kl),Pe(!1),re(tx),Nt(o.CULL_FACE),rn(Ao);function Nt(k){x[k]!==!0&&(o.enable(k),x[k]=!0)}function qt(k){x[k]!==!1&&(o.disable(k),x[k]=!1)}function ie(k,yt){return v[k]!==yt?(o.bindFramebuffer(k,yt),v[k]=yt,k===o.DRAW_FRAMEBUFFER&&(v[o.FRAMEBUFFER]=yt),k===o.FRAMEBUFFER&&(v[o.DRAW_FRAMEBUFFER]=yt),!0):!1}function wt(k,yt){let xt=b,I=!1;if(k){xt=E.get(yt),xt===void 0&&(xt=[],E.set(yt,xt));const H=k.textures;if(xt.length!==H.length||xt[0]!==o.COLOR_ATTACHMENT0){for(let V=0,rt=H.length;V<rt;V++)xt[V]=o.COLOR_ATTACHMENT0+V;xt.length=H.length,I=!0}}else xt[0]!==o.BACK&&(xt[0]=o.BACK,I=!0);I&&o.drawBuffers(xt)}function Ht(k){return L!==k?(o.useProgram(k),L=k,!0):!1}const pe={[Mo]:o.FUNC_ADD,[Ib]:o.FUNC_SUBTRACT,[zb]:o.FUNC_REVERSE_SUBTRACT};pe[Fb]=o.MIN,pe[Bb]=o.MAX;const me={[Hb]:o.ZERO,[Gb]:o.ONE,[Vb]:o.SRC_COLOR,[mS]:o.SRC_ALPHA,[jb]:o.SRC_ALPHA_SATURATE,[Wb]:o.DST_COLOR,[Xb]:o.DST_ALPHA,[kb]:o.ONE_MINUS_SRC_COLOR,[gS]:o.ONE_MINUS_SRC_ALPHA,[qb]:o.ONE_MINUS_DST_COLOR,[Yb]:o.ONE_MINUS_DST_ALPHA,[Zb]:o.CONSTANT_COLOR,[Kb]:o.ONE_MINUS_CONSTANT_COLOR,[Qb]:o.CONSTANT_ALPHA,[Jb]:o.ONE_MINUS_CONSTANT_ALPHA};function rn(k,yt,xt,I,H,V,rt,Tt,lt,Dt){if(k===Ao){S===!0&&(qt(o.BLEND),S=!1);return}if(S===!1&&(Nt(o.BLEND),S=!0),k!==Pb){if(k!==y||Dt!==B){if((T!==Mo||F!==Mo)&&(o.blendEquation(o.FUNC_ADD),T=Mo,F=Mo),Dt)switch(k){case Hl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ex:o.blendFunc(o.ONE,o.ONE);break;case nx:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case ix:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Be("WebGLState: Invalid blending: ",k);break}else switch(k){case Hl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ex:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case nx:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ix:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",k);break}P=null,U=null,O=null,M=null,C.set(0,0,0),Y=0,y=k,B=Dt}return}H=H||yt,V=V||xt,rt=rt||I,(yt!==T||H!==F)&&(o.blendEquationSeparate(pe[yt],pe[H]),T=yt,F=H),(xt!==P||I!==U||V!==O||rt!==M)&&(o.blendFuncSeparate(me[xt],me[I],me[V],me[rt]),P=xt,U=I,O=V,M=rt),(Tt.equals(C)===!1||lt!==Y)&&(o.blendColor(Tt.r,Tt.g,Tt.b,lt),C.copy(Tt),Y=lt),y=k,B=!1}function Oe(k,yt){k.side===Aa?qt(o.CULL_FACE):Nt(o.CULL_FACE);let xt=k.side===Si;yt&&(xt=!xt),Pe(xt),k.blending===Hl&&k.transparent===!1?rn(Ao):rn(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),h.setFunc(k.depthFunc),h.setTest(k.depthTest),h.setMask(k.depthWrite),u.setMask(k.colorWrite);const I=k.stencilWrite;d.setTest(I),I&&(d.setMask(k.stencilWriteMask),d.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),d.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Xe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Nt(o.SAMPLE_ALPHA_TO_COVERAGE):qt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(k){j!==k&&(k?o.frontFace(o.CW):o.frontFace(o.CCW),j=k)}function re(k){k!==Ub?(Nt(o.CULL_FACE),k!==W&&(k===tx?o.cullFace(o.BACK):k===Ob?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):qt(o.CULL_FACE),W=k}function hn(k){k!==ct&&(q&&o.lineWidth(k),ct=k)}function Xe(k,yt,xt){k?(Nt(o.POLYGON_OFFSET_FILL),(X!==yt||it!==xt)&&(X=yt,it=xt,h.getReversed()&&(yt=-yt,xt=-xt),o.polygonOffset(yt,xt))):qt(o.POLYGON_OFFSET_FILL)}function dn(k){k?Nt(o.SCISSOR_TEST):qt(o.SCISSOR_TEST)}function Mn(k){k===void 0&&(k=o.TEXTURE0+Z-1),gt!==k&&(o.activeTexture(k),gt=k)}function Dn(k,yt,xt){xt===void 0&&(gt===null?xt=o.TEXTURE0+Z-1:xt=gt);let I=Et[xt];I===void 0&&(I={type:void 0,texture:void 0},Et[xt]=I),(I.type!==k||I.texture!==yt)&&(gt!==xt&&(o.activeTexture(xt),gt=xt),o.bindTexture(k,yt||Ct[k]),I.type=k,I.texture=yt)}function $(){const k=Et[gt];k!==void 0&&k.type!==void 0&&(o.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function zn(){try{o.compressedTexImage2D(...arguments)}catch(k){Be("WebGLState:",k)}}function Fe(){try{o.compressedTexImage3D(...arguments)}catch(k){Be("WebGLState:",k)}}function Ye(){try{o.texSubImage2D(...arguments)}catch(k){Be("WebGLState:",k)}}function Vt(){try{o.texSubImage3D(...arguments)}catch(k){Be("WebGLState:",k)}}function We(){try{o.compressedTexSubImage2D(...arguments)}catch(k){Be("WebGLState:",k)}}function ne(){try{o.compressedTexSubImage3D(...arguments)}catch(k){Be("WebGLState:",k)}}function ee(){try{o.texStorage2D(...arguments)}catch(k){Be("WebGLState:",k)}}function z(){try{o.texStorage3D(...arguments)}catch(k){Be("WebGLState:",k)}}function A(){try{o.texImage2D(...arguments)}catch(k){Be("WebGLState:",k)}}function ot(){try{o.texImage3D(...arguments)}catch(k){Be("WebGLState:",k)}}function Lt(k){return _[k]!==void 0?_[k]:o.getParameter(k)}function bt(k,yt){_[k]!==yt&&(o.pixelStorei(k,yt),_[k]=yt)}function Pt(k){D.equals(k)===!1&&(o.scissor(k.x,k.y,k.z,k.w),D.copy(k))}function Gt(k){at.equals(k)===!1&&(o.viewport(k.x,k.y,k.z,k.w),at.copy(k))}function vt(k,yt){let xt=m.get(yt);xt===void 0&&(xt=new WeakMap,m.set(yt,xt));let I=xt.get(k);I===void 0&&(I=o.getUniformBlockIndex(yt,k.name),o.uniformBlockBinding(yt,I,I),xt.set(k,I))}function St(k,yt,xt){const H=m.get(yt).get(k);p[H]!==xt&&(o.bindBufferBase(o.UNIFORM_BUFFER,H,xt),p[H]=xt)}function zt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),x={},_={},gt=null,Et={},v={},p={},E=new WeakMap,b=[],L=null,S=!1,y=null,T=null,P=null,U=null,F=null,O=null,M=null,C=new Re(0,0,0),Y=0,B=!1,j=null,W=null,ct=null,X=null,it=null,D.set(0,0,o.canvas.width,o.canvas.height),at.set(0,0,o.canvas.width,o.canvas.height),u.reset(),h.reset(),d.reset()}return{buffers:{color:u,depth:h,stencil:d},enable:Nt,disable:qt,bindFramebuffer:ie,drawBuffers:wt,useProgram:Ht,setBlending:rn,setMaterial:Oe,setFlipSided:Pe,setCullFace:re,setLineWidth:hn,setPolygonOffset:Xe,setScissorTest:dn,activeTexture:Mn,bindTexture:Dn,unbindTexture:$,compressedTexImage2D:zn,compressedTexImage3D:Fe,texImage2D:A,texImage3D:ot,pixelStorei:bt,getParameter:Lt,updateUBOMapping:vt,uniformBlockBinding:St,texStorage2D:ee,texStorage3D:z,texSubImage2D:Ye,texSubImage3D:Vt,compressedTexSubImage2D:We,compressedTexSubImage3D:ne,scissor:Pt,viewport:Gt,reset:zt}}function jC(o,e,i,s,l,u,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new ce,x=new WeakMap,_=new Set;let v;const E=new WeakMap,b=new Set,L=new FinalizationRegistry(z=>b.delete(z));let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(z,A){return S?new OffscreenCanvas(z,A):cf("canvas")}function T(z,A,ot){let Lt=1;const bt=ee(z);if((bt.width>ot||bt.height>ot)&&(Lt=ot/Math.max(bt.width,bt.height)),Lt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const Pt=Math.floor(Lt*bt.width),Gt=Math.floor(Lt*bt.height);v===void 0&&(v=y(Pt,Gt));const vt=A?y(Pt,Gt):v;return vt.width=Pt,vt.height=Gt,vt.getContext("2d").drawImage(z,0,0,Pt,Gt),fe("WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+Pt+"x"+Gt+")."),vt}else return"data"in z&&fe("WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),z;return z}function P(z){return z.generateMipmaps}function U(z){o.generateMipmap(z)}function F(z){return z.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?o.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(z,A,ot,Lt,bt,Pt=!1){if(z!==null){if(o[z]!==void 0)return o[z];fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Gt;Lt&&(Gt=e.get("EXT_texture_norm16"),Gt||fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let vt=A;if(A===o.RED&&(ot===o.FLOAT&&(vt=o.R32F),ot===o.HALF_FLOAT&&(vt=o.R16F),ot===o.UNSIGNED_BYTE&&(vt=o.R8),ot===o.UNSIGNED_SHORT&&Gt&&(vt=Gt.R16_EXT),ot===o.SHORT&&Gt&&(vt=Gt.R16_SNORM_EXT)),A===o.RED_INTEGER&&(ot===o.UNSIGNED_BYTE&&(vt=o.R8UI),ot===o.UNSIGNED_SHORT&&(vt=o.R16UI),ot===o.UNSIGNED_INT&&(vt=o.R32UI),ot===o.BYTE&&(vt=o.R8I),ot===o.SHORT&&(vt=o.R16I),ot===o.INT&&(vt=o.R32I)),A===o.RG&&(ot===o.FLOAT&&(vt=o.RG32F),ot===o.HALF_FLOAT&&(vt=o.RG16F),ot===o.UNSIGNED_BYTE&&(vt=o.RG8),ot===o.UNSIGNED_SHORT&&Gt&&(vt=Gt.RG16_EXT),ot===o.SHORT&&Gt&&(vt=Gt.RG16_SNORM_EXT)),A===o.RG_INTEGER&&(ot===o.UNSIGNED_BYTE&&(vt=o.RG8UI),ot===o.UNSIGNED_SHORT&&(vt=o.RG16UI),ot===o.UNSIGNED_INT&&(vt=o.RG32UI),ot===o.BYTE&&(vt=o.RG8I),ot===o.SHORT&&(vt=o.RG16I),ot===o.INT&&(vt=o.RG32I)),A===o.RGB_INTEGER&&(ot===o.UNSIGNED_BYTE&&(vt=o.RGB8UI),ot===o.UNSIGNED_SHORT&&(vt=o.RGB16UI),ot===o.UNSIGNED_INT&&(vt=o.RGB32UI),ot===o.BYTE&&(vt=o.RGB8I),ot===o.SHORT&&(vt=o.RGB16I),ot===o.INT&&(vt=o.RGB32I)),A===o.RGBA_INTEGER&&(ot===o.UNSIGNED_BYTE&&(vt=o.RGBA8UI),ot===o.UNSIGNED_SHORT&&(vt=o.RGBA16UI),ot===o.UNSIGNED_INT&&(vt=o.RGBA32UI),ot===o.BYTE&&(vt=o.RGBA8I),ot===o.SHORT&&(vt=o.RGBA16I),ot===o.INT&&(vt=o.RGBA32I)),A===o.RGB&&(ot===o.UNSIGNED_SHORT&&Gt&&(vt=Gt.RGB16_EXT),ot===o.SHORT&&Gt&&(vt=Gt.RGB16_SNORM_EXT),ot===o.UNSIGNED_INT_5_9_9_9_REV&&(vt=o.RGB9_E5),ot===o.UNSIGNED_INT_10F_11F_11F_REV&&(vt=o.R11F_G11F_B10F)),A===o.RGBA){const St=Pt?lf:Ue.getTransfer(bt);ot===o.FLOAT&&(vt=o.RGBA32F),ot===o.HALF_FLOAT&&(vt=o.RGBA16F),ot===o.UNSIGNED_BYTE&&(vt=St===Je?o.SRGB8_ALPHA8:o.RGBA8),ot===o.UNSIGNED_SHORT&&Gt&&(vt=Gt.RGBA16_EXT),ot===o.SHORT&&Gt&&(vt=Gt.RGBA16_SNORM_EXT),ot===o.UNSIGNED_SHORT_4_4_4_4&&(vt=o.RGBA4),ot===o.UNSIGNED_SHORT_5_5_5_1&&(vt=o.RGB5_A1)}return(vt===o.R16F||vt===o.R32F||vt===o.RG16F||vt===o.RG32F||vt===o.RGBA16F||vt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),vt}function M(z,A){let ot;return z?A===null||A===Na||A===Co?ot=o.DEPTH24_STENCIL8:A===Ra?ot=o.DEPTH32F_STENCIL8:A===Yl&&(ot=o.DEPTH24_STENCIL8,fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Na||A===Co?ot=o.DEPTH_COMPONENT24:A===Ra?ot=o.DEPTH_COMPONENT32F:A===Yl&&(ot=o.DEPTH_COMPONENT16),ot}function C(z,A){return P(z)===!0||z.isFramebufferTexture&&z.minFilter!==Jn&&z.minFilter!==xi?Math.log2(Math.max(A.width,A.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?A.mipmaps.length:1}function Y(z){const A=new WeakRef(z);s.get(z).__ref=A,b.add(A),L.register(z,A,A)}function B(z){const A=s.get(z).__ref;A!==void 0&&(b.delete(A),L.unregister(A))}function j(z){ct(z.target)}function W(z){X(z.target)}function ct(z){z.removeEventListener("dispose",j),B(z),Z(z),z.isVideoTexture&&x.delete(z),z.isHTMLTexture&&_.delete(z)}function X(z){z.removeEventListener("dispose",W),B(z),ht(z)}function it(){for(const z of b){const A=z.deref();A!==void 0&&(A.isRenderTarget===!0?X(A):ct(A))}b.clear(),_.clear()}function Z(z){const A=s.get(z);if(A.__webglInit===void 0)return;const ot=z.source,Lt=E.get(ot);if(Lt){const bt=Lt[A.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&q(z),Object.keys(Lt).length===0&&E.delete(ot)}s.remove(z)}function q(z){const A=s.get(z);o.deleteTexture(A.__webglTexture);const ot=z.source,Lt=E.get(ot);delete Lt[A.__cacheKey],h.memory.textures--}function ht(z){const A=s.get(z);A.__depthDisposeCallback&&A.__depthDisposeCallback();const ot=z.depthTexture;if(ot&&ot.renderTarget===z&&ct(ot),z.isWebGLCubeRenderTarget)for(let bt=0;bt<6;bt++){if(Array.isArray(A.__webglFramebuffer[bt]))for(let Pt=0;Pt<A.__webglFramebuffer[bt].length;Pt++)o.deleteFramebuffer(A.__webglFramebuffer[bt][Pt]);else o.deleteFramebuffer(A.__webglFramebuffer[bt]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[bt])}else{if(Array.isArray(A.__webglFramebuffer))for(let bt=0;bt<A.__webglFramebuffer.length;bt++)o.deleteFramebuffer(A.__webglFramebuffer[bt]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let bt=0;bt<A.__webglColorRenderbuffer.length;bt++)A.__webglColorRenderbuffer[bt]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[bt]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Lt=z.textures;for(let bt=0,Pt=Lt.length;bt<Pt;bt++){const Gt=s.get(Lt[bt]);Gt.__webglTexture&&(o.deleteTexture(Gt.__webglTexture),h.memory.textures--),s.remove(Lt[bt])}s.remove(z)}let et=0;function gt(){et=0}function Et(){return et}function It(z){et=z}function Ot(){const z=et;return z>=l.maxTextures&&fe("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+l.maxTextures),et+=1,z}function D(z){const A=[];return A.push(z.wrapS),A.push(z.wrapT),A.push(z.wrapR||0),A.push(z.magFilter),A.push(z.minFilter),A.push(z.anisotropy),A.push(z.internalFormat),A.push(z.format),A.push(z.type),A.push(z.generateMipmaps),A.push(z.mipmapsAutoUpdate),A.push(z.premultiplyAlpha),A.push(z.flipY),A.push(z.unpackAlignment),A.push(z.colorSpace),A.join()}function at(z,A){const ot=s.get(z);if(z.isVideoTexture&&We(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&ot.__version!==z.version){const Lt=z.image;if(Lt===null)fe("WebGLRenderer: Texture marked for update but no image data found.");else if(Lt.complete===!1)fe("WebGLRenderer: Texture marked for update but image is incomplete");else{Oe(ot,z,A);return}}else z.isExternalTexture&&(ot.__webglTexture=z.sourceTexture?z.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,ot.__webglTexture,o.TEXTURE0+A)}function Mt(z,A){const ot=s.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ot.__version!==z.version){Oe(ot,z,A);return}else z.isExternalTexture&&(ot.__webglTexture=z.sourceTexture?z.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,ot.__webglTexture,o.TEXTURE0+A)}function Ct(z,A){const ot=s.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ot.__version!==z.version){Oe(ot,z,A);return}i.bindTexture(o.TEXTURE_3D,ot.__webglTexture,o.TEXTURE0+A)}function Nt(z,A){const ot=s.get(z);if(z.version>0&&ot.__version!==z.version){Pe(ot,z,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,ot.__webglTexture,o.TEXTURE0+A)}const qt={[Op]:o.REPEAT,[es]:o.CLAMP_TO_EDGE,[Pp]:o.MIRRORED_REPEAT},ie={[Jn]:o.NEAREST,[e1]:o.NEAREST_MIPMAP_NEAREST,[xu]:o.NEAREST_MIPMAP_LINEAR,[xi]:o.LINEAR,[Kd]:o.LINEAR_MIPMAP_NEAREST,[Gs]:o.LINEAR_MIPMAP_LINEAR},wt={[s1]:o.NEVER,[PS]:o.ALWAYS,[r1]:o.LESS,[US]:o.LEQUAL,[o1]:o.EQUAL,[OS]:o.GEQUAL,[l1]:o.GREATER,[c1]:o.NOTEQUAL};function Ht(z,A){if(A.type===Ra&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===xi||A.magFilter===Kd||A.magFilter===xu||A.magFilter===Gs||A.minFilter===xi||A.minFilter===Kd||A.minFilter===xu||A.minFilter===Gs)&&fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(z,o.TEXTURE_WRAP_S,qt[A.wrapS]),o.texParameteri(z,o.TEXTURE_WRAP_T,qt[A.wrapT]),(z===o.TEXTURE_3D||z===o.TEXTURE_2D_ARRAY)&&o.texParameteri(z,o.TEXTURE_WRAP_R,qt[A.wrapR]),o.texParameteri(z,o.TEXTURE_MAG_FILTER,ie[A.magFilter]),o.texParameteri(z,o.TEXTURE_MIN_FILTER,ie[A.minFilter]),A.compareFunction&&(o.texParameteri(z,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(z,o.TEXTURE_COMPARE_FUNC,wt[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Jn||A.minFilter!==xu&&A.minFilter!==Gs||A.type===Ra&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const ot=e.get("EXT_texture_filter_anisotropic");o.texParameterf(z,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function pe(z,A){let ot=!1;z.__webglInit===void 0&&(z.__webglInit=!0,A.addEventListener("dispose",j),Y(A));const Lt=A.source;let bt=E.get(Lt);bt===void 0&&(bt={},E.set(Lt,bt));const Pt=D(A);if(Pt!==z.__cacheKey){bt[Pt]===void 0&&(bt[Pt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,ot=!0),bt[Pt].usedTimes++;const Gt=bt[z.__cacheKey];Gt!==void 0&&(bt[z.__cacheKey].usedTimes--,Gt.usedTimes===0&&q(A)),z.__cacheKey=Pt,z.__webglTexture=bt[Pt].texture}return ot}function me(z,A,ot){return Math.floor(Math.floor(z/ot)/A)}function rn(z,A,ot,Lt){const Pt=z.updateRanges;if(Pt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,A.width,A.height,ot,Lt,A.data);else{Pt.sort((k,yt)=>k.start-yt.start);let Gt=0;for(let k=1;k<Pt.length;k++){const yt=Pt[Gt],xt=Pt[k],I=yt.start+yt.count,H=me(xt.start,A.width,4),V=me(yt.start,A.width,4);xt.start<=I+1&&H===V&&me(xt.start+xt.count-1,A.width,4)===H?yt.count=Math.max(yt.count,xt.start+xt.count-yt.start):(++Gt,Pt[Gt]=xt)}Pt.length=Gt+1;const vt=i.getParameter(o.UNPACK_ROW_LENGTH),St=i.getParameter(o.UNPACK_SKIP_PIXELS),zt=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,A.width);for(let k=0,yt=Pt.length;k<yt;k++){const xt=Pt[k],I=Math.floor(xt.start/4),H=Math.ceil(xt.count/4),V=I%A.width,rt=Math.floor(I/A.width),Tt=H,lt=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,V),i.pixelStorei(o.UNPACK_SKIP_ROWS,rt),i.texSubImage2D(o.TEXTURE_2D,0,V,rt,Tt,lt,ot,Lt,A.data)}z.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,vt),i.pixelStorei(o.UNPACK_SKIP_PIXELS,St),i.pixelStorei(o.UNPACK_SKIP_ROWS,zt)}}function Oe(z,A,ot){let Lt=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Lt=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Lt=o.TEXTURE_3D);const bt=pe(z,A),Pt=A.source;i.bindTexture(Lt,z.__webglTexture,o.TEXTURE0+ot);const Gt=s.get(Pt);if(Pt.version!==Gt.__version||bt===!0){if(i.activeTexture(o.TEXTURE0+ot),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const lt=Ue.getPrimaries(Ue.workingColorSpace),Dt=A.colorSpace===Hs?null:Ue.getPrimaries(A.colorSpace),ae=A.colorSpace===Hs||lt===Dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}i.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment);let St=T(A.image,!1,l.maxTextureSize);St=ne(A,St);const zt=u.convert(A.format,A.colorSpace),k=u.convert(A.type);let yt=O(A.internalFormat,zt,k,A.normalized,A.colorSpace,A.isVideoTexture);Ht(Lt,A);let xt;const I=A.mipmaps,H=A.isVideoTexture!==!0,V=Gt.__version===void 0||bt===!0,rt=Pt.dataReady,Tt=C(A,St);if(A.isDepthTexture)yt=M(A.format===Vs,A.type),V&&(H?i.texStorage2D(o.TEXTURE_2D,1,yt,St.width,St.height):i.texImage2D(o.TEXTURE_2D,0,yt,St.width,St.height,0,zt,k,null));else if(A.isDataTexture)if(I.length>0){H&&V&&i.texStorage2D(o.TEXTURE_2D,Tt,yt,I[0].width,I[0].height);for(let lt=0,Dt=I.length;lt<Dt;lt++)xt=I[lt],H?rt&&i.texSubImage2D(o.TEXTURE_2D,lt,0,0,xt.width,xt.height,zt,k,xt.data):i.texImage2D(o.TEXTURE_2D,lt,yt,xt.width,xt.height,0,zt,k,xt.data);A.generateMipmaps=!1}else H?(V&&i.texStorage2D(o.TEXTURE_2D,Tt,yt,St.width,St.height),rt&&rn(A,St,zt,k)):i.texImage2D(o.TEXTURE_2D,0,yt,St.width,St.height,0,zt,k,St.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){H&&V&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Tt,yt,I[0].width,I[0].height,St.depth);for(let lt=0,Dt=I.length;lt<Dt;lt++)if(xt=I[lt],A.format!==wa)if(zt!==null)if(H){if(rt)if(A.layerUpdates.size>0){const ae=Ux(xt.width,xt.height,A.format,A.type);for(const Ut of A.layerUpdates){const De=xt.data.subarray(Ut*ae/xt.data.BYTES_PER_ELEMENT,(Ut+1)*ae/xt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,lt,0,0,Ut,xt.width,xt.height,1,zt,De)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,lt,0,0,0,xt.width,xt.height,St.depth,zt,xt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,lt,yt,xt.width,xt.height,St.depth,0,xt.data,0,0);else fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?rt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,lt,0,0,0,xt.width,xt.height,St.depth,zt,k,xt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,lt,yt,xt.width,xt.height,St.depth,0,zt,k,xt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{H&&V&&i.texStorage2D(o.TEXTURE_2D,Tt,yt,I[0].width,I[0].height);for(let lt=0,Dt=I.length;lt<Dt;lt++)xt=I[lt],A.format!==wa?zt!==null?H?rt&&i.compressedTexSubImage2D(o.TEXTURE_2D,lt,0,0,xt.width,xt.height,zt,xt.data):i.compressedTexImage2D(o.TEXTURE_2D,lt,yt,xt.width,xt.height,0,xt.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?rt&&i.texSubImage2D(o.TEXTURE_2D,lt,0,0,xt.width,xt.height,zt,k,xt.data):i.texImage2D(o.TEXTURE_2D,lt,yt,xt.width,xt.height,0,zt,k,xt.data)}else if(A.isDataArrayTexture)if(H){if(V&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Tt,yt,St.width,St.height,St.depth),rt)if(A.layerUpdates.size>0){const lt=Ux(St.width,St.height,A.format,A.type);for(const Dt of A.layerUpdates){const ae=St.data.subarray(Dt*lt/St.data.BYTES_PER_ELEMENT,(Dt+1)*lt/St.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Dt,St.width,St.height,1,zt,k,ae)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,zt,k,St.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,yt,St.width,St.height,St.depth,0,zt,k,St.data);else if(A.isData3DTexture)H?(V&&i.texStorage3D(o.TEXTURE_3D,Tt,yt,St.width,St.height,St.depth),rt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,zt,k,St.data)):i.texImage3D(o.TEXTURE_3D,0,yt,St.width,St.height,St.depth,0,zt,k,St.data);else if(A.isFramebufferTexture){if(V)if(H)i.texStorage2D(o.TEXTURE_2D,Tt,yt,St.width,St.height);else{let lt=St.width,Dt=St.height;for(let ae=0;ae<Tt;ae++)i.texImage2D(o.TEXTURE_2D,ae,yt,lt,Dt,0,zt,k,null),lt>>=1,Dt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in o){const lt=o.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),St.parentNode!==lt){lt.appendChild(St),_.add(A),lt.onpaint=Dt=>{const ae=Dt.changedElements;for(const Ut of _)ae.includes(Ut.image)&&(Ut.needsUpdate=!0)},lt.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,St);else{const ae=o.RGBA,Ut=o.RGBA,De=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,ae,Ut,De,St)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(I.length>0){if(H&&V){const lt=ee(I[0]);i.texStorage2D(o.TEXTURE_2D,Tt,yt,lt.width,lt.height)}for(let lt=0,Dt=I.length;lt<Dt;lt++)xt=I[lt],H?rt&&i.texSubImage2D(o.TEXTURE_2D,lt,0,0,zt,k,xt):i.texImage2D(o.TEXTURE_2D,lt,yt,zt,k,xt);A.generateMipmaps=!1}else if(H){if(V){const lt=ee(St);i.texStorage2D(o.TEXTURE_2D,Tt,yt,lt.width,lt.height)}rt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,zt,k,St)}else i.texImage2D(o.TEXTURE_2D,0,yt,zt,k,St);P(A)&&A.mipmapsAutoUpdate===!0&&U(Lt),Gt.__version=Pt.version,A.onUpdate&&A.onUpdate(A)}z.__version=A.version}function Pe(z,A,ot){if(A.image.length!==6)return;const Lt=pe(z,A),bt=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,z.__webglTexture,o.TEXTURE0+ot);const Pt=s.get(bt);if(bt.version!==Pt.__version||Lt===!0){i.activeTexture(o.TEXTURE0+ot);const Gt=Ue.getPrimaries(Ue.workingColorSpace),vt=A.colorSpace===Hs?null:Ue.getPrimaries(A.colorSpace),St=A.colorSpace===Hs||Gt===vt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const zt=A.isCompressedTexture||A.image[0].isCompressedTexture,k=A.image[0]&&A.image[0].isDataTexture,yt=[];for(let Ut=0;Ut<6;Ut++)!zt&&!k?yt[Ut]=T(A.image[Ut],!0,l.maxCubemapSize):yt[Ut]=k?A.image[Ut].image:A.image[Ut],yt[Ut]=ne(A,yt[Ut]);const xt=yt[0],I=u.convert(A.format,A.colorSpace),H=u.convert(A.type);let V=O(A.internalFormat,I,H,A.normalized,A.colorSpace);const rt=A.isVideoTexture!==!0,Tt=Pt.__version===void 0||Lt===!0,lt=bt.dataReady;let Dt=C(A,xt);Ht(o.TEXTURE_CUBE_MAP,A);let ae;if(A.isDepthTexture){if(V=M(A.format===Vs,A.type),Tt)if(rt)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,V,xt.width,xt.height);else for(let Ut=0;Ut<6;Ut++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,V,xt.width,xt.height,0,I,H,null)}else if(zt){rt&&Tt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Dt,V,xt.width,xt.height);for(let Ut=0;Ut<6;Ut++){ae=yt[Ut].mipmaps;for(let De=0;De<ae.length;De++){const tn=ae[De];A.format!==wa?I!==null?rt?lt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,De,0,0,tn.width,tn.height,I,tn.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,De,V,tn.width,tn.height,0,tn.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,De,0,0,tn.width,tn.height,I,H,tn.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,De,V,tn.width,tn.height,0,I,H,tn.data)}}}else{if(ae=A.mipmaps,rt&&Tt){ae.length>0&&Dt++;const Ut=ee(yt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Dt,V,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(k){rt?lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,yt[Ut].width,yt[Ut].height,I,H,yt[Ut].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,V,yt[Ut].width,yt[Ut].height,0,I,H,yt[Ut].data);for(let De=0;De<ae.length;De++){const $n=ae[De].image[Ut].image;rt?lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,De+1,0,0,$n.width,$n.height,I,H,$n.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,De+1,V,$n.width,$n.height,0,I,H,$n.data)}}else{rt?lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,I,H,yt[Ut]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,V,I,H,yt[Ut]);for(let De=0;De<ae.length;De++){const tn=ae[De];rt?lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,De+1,0,0,I,H,tn.image[Ut]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,De+1,V,I,H,tn.image[Ut])}}}P(A)&&A.mipmapsAutoUpdate===!0&&U(o.TEXTURE_CUBE_MAP),Pt.__version=bt.version,A.onUpdate&&A.onUpdate(A)}z.__version=A.version}function re(z,A,ot,Lt,bt,Pt){const Gt=u.convert(ot.format,ot.colorSpace),vt=u.convert(ot.type),St=O(ot.internalFormat,Gt,vt,ot.normalized,ot.colorSpace),zt=s.get(A),k=s.get(ot);if(k.__renderTarget=A,!zt.__hasExternalTextures){const yt=Math.max(1,A.width>>Pt),xt=Math.max(1,A.height>>Pt);bt===o.TEXTURE_3D||bt===o.TEXTURE_2D_ARRAY?i.texImage3D(bt,Pt,St,yt,xt,A.depth,0,Gt,vt,null):i.texImage2D(bt,Pt,St,yt,xt,0,Gt,vt,null)}i.bindFramebuffer(o.FRAMEBUFFER,z),Vt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Lt,bt,k.__webglTexture,0,Ye(A)):(bt===o.TEXTURE_2D||bt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Lt,bt,k.__webglTexture,Pt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function hn(z,A,ot){if(o.bindRenderbuffer(o.RENDERBUFFER,z),A.depthBuffer){const Lt=A.depthTexture,bt=Lt&&Lt.isDepthTexture?Lt.type:null,Pt=M(A.stencilBuffer,bt),Gt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Vt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ye(A),Pt,A.width,A.height):ot?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ye(A),Pt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Pt,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Gt,o.RENDERBUFFER,z)}else{const Lt=A.textures;for(let bt=0;bt<Lt.length;bt++){const Pt=Lt[bt],Gt=u.convert(Pt.format,Pt.colorSpace),vt=u.convert(Pt.type),St=O(Pt.internalFormat,Gt,vt,Pt.normalized,Pt.colorSpace);Vt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ye(A),St,A.width,A.height):ot?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ye(A),St,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,St,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Xe(z,A,ot){const Lt=A.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,z),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const bt=s.get(A.depthTexture);bt.__renderTarget=A;const Pt=Lt?A.depthTexture.image[0]:A.depthTexture.image;(!bt.__webglTexture||Pt.width!==A.width||Pt.height!==A.height)&&(Pt.width=A.width,Pt.height=A.height,A.depthTexture.needsUpdate=!0),Lt?Nt(A.depthTexture,0):at(A.depthTexture,0);const Gt=bt.__webglTexture,vt=Ye(A),St=Lt?o.TEXTURE_CUBE_MAP_POSITIVE_X+ot:o.TEXTURE_2D,zt=A.depthTexture.format===Vs?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(A.depthTexture.format===ks)Vt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,zt,St,Gt,0,vt):o.framebufferTexture2D(o.FRAMEBUFFER,zt,St,Gt,0);else if(A.depthTexture.format===Vs)Vt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,zt,St,Gt,0,vt):o.framebufferTexture2D(o.FRAMEBUFFER,zt,St,Gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(z){const A=s.get(z),ot=z.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==z.depthTexture){const Lt=z.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Lt){const bt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Lt.removeEventListener("dispose",bt)};Lt.addEventListener("dispose",bt),A.__depthDisposeCallback=bt}A.__boundDepthTexture=Lt}if(z.depthTexture&&!A.__autoAllocateDepthBuffer)if(ot)for(let Lt=0;Lt<6;Lt++)Xe(A.__webglFramebuffer[Lt],z,Lt);else z.texture.mipmaps.length>0?Xe(A.__webglFramebuffer[0],z,0):Xe(A.__webglFramebuffer,z,0);else if(ot){A.__webglDepthbuffer=[];for(let Lt=0;Lt<6;Lt++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[Lt]),A.__webglDepthbuffer[Lt]===void 0)A.__webglDepthbuffer[Lt]=o.createRenderbuffer(),hn(A.__webglDepthbuffer[Lt],z,!1);else{const bt=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Pt=A.__webglDepthbuffer[Lt];o.bindRenderbuffer(o.RENDERBUFFER,Pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,bt,o.RENDERBUFFER,Pt)}}else if(z.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),hn(A.__webglDepthbuffer,z,!1);else{const bt=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Pt=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,bt,o.RENDERBUFFER,Pt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Mn(z,A,ot){const Lt=s.get(z);A!==void 0&&re(Lt.__webglFramebuffer,z,z.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ot!==void 0&&dn(z)}function Dn(z){const A=z.texture,ot=s.get(z),Lt=s.get(A);z.addEventListener("dispose",W),Y(z);const bt=z.textures,Pt=z.isWebGLCubeRenderTarget===!0,Gt=bt.length>1;if(Gt||(Lt.__webglTexture===void 0&&(Lt.__webglTexture=o.createTexture()),Lt.__version=A.version,h.memory.textures++),Pt){ot.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(A.mipmaps.length>0){ot.__webglFramebuffer[vt]=[];for(let St=0;St<A.mipmaps.length;St++)ot.__webglFramebuffer[vt][St]=o.createFramebuffer()}else ot.__webglFramebuffer[vt]=o.createFramebuffer()}else{if(A.mipmaps.length>0){ot.__webglFramebuffer=[];for(let vt=0;vt<A.mipmaps.length;vt++)ot.__webglFramebuffer[vt]=o.createFramebuffer()}else ot.__webglFramebuffer=o.createFramebuffer();if(Gt)for(let vt=0,St=bt.length;vt<St;vt++){const zt=s.get(bt[vt]);zt.__webglTexture===void 0&&(zt.__webglTexture=o.createTexture(),h.memory.textures++)}if(z.samples>0&&Vt(z)===!1){ot.__webglMultisampledFramebuffer=o.createFramebuffer(),ot.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let vt=0;vt<bt.length;vt++){const St=bt[vt];ot.__webglColorRenderbuffer[vt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ot.__webglColorRenderbuffer[vt]);const zt=u.convert(St.format,St.colorSpace),k=u.convert(St.type),yt=O(St.internalFormat,zt,k,St.normalized,St.colorSpace,z.isXRRenderTarget===!0),xt=Ye(z);o.renderbufferStorageMultisample(o.RENDERBUFFER,xt,yt,z.width,z.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+vt,o.RENDERBUFFER,ot.__webglColorRenderbuffer[vt])}o.bindRenderbuffer(o.RENDERBUFFER,null),z.depthBuffer&&(ot.__webglDepthRenderbuffer=o.createRenderbuffer(),hn(ot.__webglDepthRenderbuffer,z,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Pt){i.bindTexture(o.TEXTURE_CUBE_MAP,Lt.__webglTexture),Ht(o.TEXTURE_CUBE_MAP,A);for(let vt=0;vt<6;vt++)if(A.mipmaps.length>0)for(let St=0;St<A.mipmaps.length;St++)re(ot.__webglFramebuffer[vt][St],z,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,St);else re(ot.__webglFramebuffer[vt],z,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);P(A)?U(o.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),i.unbindTexture()}else if(Gt){for(let vt=0,St=bt.length;vt<St;vt++){const zt=bt[vt],k=s.get(zt);let yt=o.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(yt=z.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(yt,k.__webglTexture),Ht(yt,zt),re(ot.__webglFramebuffer,z,zt,o.COLOR_ATTACHMENT0+vt,yt,0),P(zt)&&U(yt)}i.unbindTexture()}else{let vt=o.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(vt=z.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(vt,Lt.__webglTexture),Ht(vt,A),A.mipmaps.length>0)for(let St=0;St<A.mipmaps.length;St++)re(ot.__webglFramebuffer[St],z,A,o.COLOR_ATTACHMENT0,vt,St);else re(ot.__webglFramebuffer,z,A,o.COLOR_ATTACHMENT0,vt,0);P(A)?U(vt):A.mipmaps.length>0&&o.texParameteri(vt,o.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),i.unbindTexture()}z.depthBuffer&&dn(z)}function $(z){const A=z.textures;for(let ot=0,Lt=A.length;ot<Lt;ot++){const bt=A[ot];if(P(bt)&&bt.mipmapsAutoUpdate===!0){const Pt=F(z),Gt=s.get(bt).__webglTexture;i.bindTexture(Pt,Gt),U(Pt),i.unbindTexture()}}}const zn=[];function Fe(z){if(z.samples>0){if(Vt(z)===!1){const A=z.textures,ot=z.width,Lt=z.height;let bt=o.COLOR_BUFFER_BIT;const Pt=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Gt=s.get(z),vt=A.length>1;if(vt)for(let zt=0;zt<A.length;zt++)i.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let zt=0;zt<A.length;zt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(bt|=o.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(bt|=o.STENCIL_BUFFER_BIT)),vt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Gt.__webglColorRenderbuffer[zt]);const k=s.get(A[zt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,k,0)}o.blitFramebuffer(0,0,ot,Lt,0,0,ot,Lt,bt,o.NEAREST),p===!0&&(zn.length=0,zn.push(o.COLOR_ATTACHMENT0+zt),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&zn.push(Pt),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,zn))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),vt)for(let zt=0;zt<A.length;zt++){i.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,Gt.__webglColorRenderbuffer[zt]);const k=s.get(A[zt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,k,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&p){const A=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function Ye(z){return Math.min(l.maxSamples,z.samples)}function Vt(z){const A=s.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function We(z){const A=h.render.frame;x.get(z)!==A&&(x.set(z,A),z.update())}function ne(z,A){const ot=z.colorSpace,Lt=z.format,bt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||ot!==of&&ot!==Hs&&(Ue.getTransfer(ot)===Je?(Lt!==wa||bt!==Li)&&fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",ot)),A}function ee(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(m.width=z.naturalWidth||z.width,m.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(m.width=z.displayWidth,m.height=z.displayHeight):(m.width=z.width,m.height=z.height),m}this.allocateTextureUnit=Ot,this.resetTextureUnits=gt,this.getTextureUnits=Et,this.setTextureUnits=It,this.setTexture2D=at,this.setTexture2DArray=Mt,this.setTexture3D=Ct,this.setTextureCube=Nt,this.rebindTextures=Mn,this.setupRenderTarget=Dn,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=re,this.useMultisampledRTT=Vt,this.dispose=it}function ZC(o,e){function i(s,l=Hs){let u;const h=Ue.getTransfer(l);if(s===Li)return o.UNSIGNED_BYTE;if(s===Mm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Em)return o.UNSIGNED_SHORT_5_5_5_1;if(s===wS)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===CS)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===AS)return o.BYTE;if(s===RS)return o.SHORT;if(s===Yl)return o.UNSIGNED_SHORT;if(s===ym)return o.INT;if(s===Na)return o.UNSIGNED_INT;if(s===Ra)return o.FLOAT;if(s===Da)return o.HALF_FLOAT;if(s===NS)return o.ALPHA;if(s===DS)return o.RGB;if(s===wa)return o.RGBA;if(s===ks)return o.DEPTH_COMPONENT;if(s===Vs)return o.DEPTH_STENCIL;if(s===LS)return o.RED;if(s===bm)return o.RED_INTEGER;if(s===yr)return o.RG;if(s===Tm)return o.RG_INTEGER;if(s===Am)return o.RGBA_INTEGER;if(s===Qu||s===Ju||s===$u||s===tf)if(h===Je)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===Qu)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Ju)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===$u)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===tf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===Qu)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Ju)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===$u)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===tf)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Ip||s===zp||s===Fp||s===Bp)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===Ip)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===zp)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Fp)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Bp)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Hp||s===Gp||s===Vp||s===kp||s===Xp||s===sf||s===Yp)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===Hp||s===Gp)return h===Je?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Vp)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(s===kp)return u.COMPRESSED_R11_EAC;if(s===Xp)return u.COMPRESSED_SIGNED_R11_EAC;if(s===sf)return u.COMPRESSED_RG11_EAC;if(s===Yp)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Wp||s===qp||s===jp||s===Zp||s===Kp||s===Qp||s===Jp||s===$p||s===tm||s===em||s===nm||s===im||s===am||s===sm)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===Wp)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===qp)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===jp)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Zp)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Kp)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Qp)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Jp)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===$p)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===tm)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===em)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===nm)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===im)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===am)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===sm)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===rm||s===om||s===lm)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===rm)return h===Je?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===om)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===lm)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===cm||s===um||s===rf||s===fm)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===cm)return u.COMPRESSED_RED_RGTC1_EXT;if(s===um)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===rf)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===fm)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Co?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const KC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QC=`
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

}`;class JC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new qS(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Mr({vertexShader:KC,fragmentShader:QC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Kt(new Ql(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $C extends Xs{constructor(e,i){super();const s=this;let l=null,u=1,h=null,d="local-floor",p=1,m=null,x=null,_=null,v=null,E=null,b=null;const L=typeof XRWebGLBinding<"u",S=new JC,y={},T=i.getContextAttributes();let P=null,U=null;const F=[],O=[],M=new ce;let C=null,Y=null;const B=new ra;B.viewport=new _n;const j=new ra;j.viewport=new _n;const W=[B,j],ct=new uT;let X=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let at=F[D];return at===void 0&&(at=new ip,F[D]=at),at.getTargetRaySpace()},this.getControllerGrip=function(D){let at=F[D];return at===void 0&&(at=new ip,F[D]=at),at.getGripSpace()},this.getHand=function(D){let at=F[D];return at===void 0&&(at=new ip,F[D]=at),at.getHandSpace()};function Z(D){const at=O.indexOf(D.inputSource);if(at===-1)return;const Mt=F[at];Mt!==void 0&&(Mt.update(D.inputSource,D.frame,m||h),Mt.dispatchEvent({type:D.type,data:D.inputSource}))}function q(){l.removeEventListener("select",Z),l.removeEventListener("selectstart",Z),l.removeEventListener("selectend",Z),l.removeEventListener("squeeze",Z),l.removeEventListener("squeezestart",Z),l.removeEventListener("squeezeend",Z),l.removeEventListener("end",q),l.removeEventListener("inputsourceschange",ht);for(let D=0;D<F.length;D++){const at=O[D];at!==null&&(O[D]=null,F[D].disconnect(at))}X=null,it=null,S.reset();for(const D in y)delete y[D];if(e.setRenderTarget(P),E=null,v=null,_=null,l=null,U=null,Ot.stop(),s.isPresenting=!1,e.setPixelRatio(C),e.setSize(M.width,M.height,!1),Y!==null){const D=Y.camera;D.fov=Y.fov,D.zoom=Y.zoom,D.updateProjectionMatrix(),Y=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){u=D,s.isPresenting===!0&&fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){d=D,s.isPresenting===!0&&fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(D){m=D},this.getBaseLayer=function(){return v!==null?v:E},this.getBinding=function(){return _===null&&L&&(_=new XRWebGLBinding(l,i)),_},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(D){if(l=D,l!==null){if(P=e.getRenderTarget(),l.addEventListener("select",Z),l.addEventListener("selectstart",Z),l.addEventListener("selectend",Z),l.addEventListener("squeeze",Z),l.addEventListener("squeezestart",Z),l.addEventListener("squeezeend",Z),l.addEventListener("end",q),l.addEventListener("inputsourceschange",ht),T.xrCompatible!==!0&&await i.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(M),L&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Ct=null,Nt=null;T.depth&&(Nt=T.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Mt=T.stencil?Vs:ks,Ct=T.stencil?Co:Na);const qt={colorFormat:i.RGBA8,depthFormat:Nt,scaleFactor:u};_=this.getBinding(),v=_.createProjectionLayer(qt),l.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),U=new Ca(v.textureWidth,v.textureHeight,{format:wa,type:Li,depthTexture:new No(v.textureWidth,v.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const Mt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:u};E=new XRWebGLLayer(l,i,Mt),l.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),U=new Ca(E.framebufferWidth,E.framebufferHeight,{format:wa,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),Ot.setContext(l),Ot.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function ht(D){for(let at=0;at<D.removed.length;at++){const Mt=D.removed[at],Ct=O.indexOf(Mt);Ct>=0&&(O[Ct]=null,F[Ct].disconnect(Mt))}for(let at=0;at<D.added.length;at++){const Mt=D.added[at];let Ct=O.indexOf(Mt);if(Ct===-1){for(let qt=0;qt<F.length;qt++)if(qt>=O.length){O.push(Mt),Ct=qt;break}else if(O[qt]===null){O[qt]=Mt,Ct=qt;break}if(Ct===-1)break}const Nt=F[Ct];Nt&&Nt.connect(Mt)}}function et(D,at){at===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(at.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(l===null)return;let at=D.near,Mt=D.far;S.texture!==null&&(S.depthNear>0&&(at=S.depthNear),S.depthFar>0&&(Mt=S.depthFar)),ct.near=j.near=B.near=at,ct.far=j.far=B.far=Mt,(X!==ct.near||it!==ct.far)&&(l.updateRenderState({depthNear:ct.near,depthFar:ct.far}),X=ct.near,it=ct.far),ct.layers.mask=D.layers.mask|6,B.layers.mask=ct.layers.mask&-5,j.layers.mask=ct.layers.mask&-3;const Ct=D.parent,Nt=ct.cameras;et(ct,Ct);for(let qt=0;qt<Nt.length;qt++)et(Nt[qt],Ct);ct.projectionMatrix.copy(B.projectionMatrix),ct.projectionMatrixInverse.copy(B.projectionMatrixInverse),Y===null&&D.isPerspectiveCamera&&(Y={camera:D,fov:D.fov,zoom:D.zoom}),gt(D,ct,Ct)};function gt(D,at,Mt){Mt===null?D.matrix.copy(at.matrixWorld):(D.matrix.copy(Mt.matrixWorld),D.matrix.invert(),D.matrix.multiply(at.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(at.projectionMatrix),D.projectionMatrixInverse.copy(at.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=ql*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return ct},this.getFoveation=function(){if(!(v===null&&E===null))return p},this.setFoveation=function(D){p=D,v!==null&&(v.fixedFoveation=D),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=D)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(ct)},this.getCameraTexture=function(D){return y[D]};let Et=null;function It(D,at){if(x=at.getViewerPose(m||h),b=at,x!==null){const Mt=x.views;E!==null&&(e.setRenderTargetFramebuffer(U,E.framebuffer),e.setRenderTarget(U));let Ct=!1;Mt.length!==ct.cameras.length&&(ct.cameras.length=0,Ct=!0);for(let wt=0;wt<Mt.length;wt++){const Ht=Mt[wt];let pe=null;if(E!==null)pe=E.getViewport(Ht);else{const rn=_.getViewSubImage(v,Ht);pe=rn.viewport,wt===0&&(e.setRenderTargetTextures(U,rn.colorTexture,rn.depthStencilTexture),e.setRenderTarget(U))}let me=W[wt];me===void 0&&(me=new ra,me.layers.enable(wt),me.viewport=new _n,W[wt]=me),me.matrix.fromArray(Ht.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(Ht.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(pe.x,pe.y,pe.width,pe.height),wt===0&&(ct.matrix.copy(me.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale)),Ct===!0&&ct.cameras.push(me)}const Nt=l.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&L){_=s.getBinding();const wt=_.getDepthInformation(Mt[0]);wt&&wt.isValid&&wt.texture&&S.init(wt,l.renderState)}if(Nt&&Nt.includes("camera-access")&&L){e.state.unbindTexture(),_=s.getBinding();for(let wt=0;wt<Mt.length;wt++){const Ht=Mt[wt].camera;if(Ht){let pe=y[Ht];pe||(pe=new qS,y[Ht]=pe);const me=_.getCameraImage(Ht);pe.sourceTexture=me}}}}for(let Mt=0;Mt<F.length;Mt++){const Ct=O[Mt],Nt=F[Mt];Ct!==null&&Nt!==void 0&&Nt.update(Ct,at,m||h)}Et&&Et(D,at),at.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:at}),b=null}const Ot=new ty;Ot.setAnimationLoop(It),this.setAnimationLoop=function(D){Et=D},this.dispose=function(){}}}const t2=new an,uy=new de;uy.set(-1,0,0,0,1,0,0,0,1);function e2(o,e){function i(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function s(S,y){y.color.getRGB(S.fogColor.value,jS(o)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function l(S,y,T,P,U){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?u(S,y):y.isMeshLambertMaterial?(u(S,y),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(u(S,y),_(S,y)):y.isMeshPhongMaterial?(u(S,y),x(S,y),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(u(S,y),v(S,y),y.isMeshPhysicalMaterial&&E(S,y,U)):y.isMeshMatcapMaterial?(u(S,y),b(S,y)):y.isMeshDepthMaterial?u(S,y):y.isMeshDistanceMaterial?(u(S,y),L(S,y)):y.isMeshNormalMaterial?u(S,y):y.isLineBasicMaterial?(h(S,y),y.isLineDashedMaterial&&d(S,y)):y.isPointsMaterial?p(S,y,T,P):y.isSpriteMaterial?m(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function u(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,i(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===Si&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,i(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===Si&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,i(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,i(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const T=e.get(y),P=T.envMap,U=T.envMapRotation;P&&(S.envMap.value=P,S.envMapRotation.value.setFromMatrix4(t2.makeRotationFromEuler(U)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(uy),S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,S.aoMapTransform))}function h(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform))}function d(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function p(S,y,T,P){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*T,S.scale.value=P*.5,y.map&&(S.map.value=y.map,i(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function m(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function x(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function _(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function v(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function E(S,y,T){S.ior.value=y.ior,y.diffuseRoughness>0&&(S.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=y.diffuseRoughnessMap,i(y.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Si&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.retroreflectivity>0&&(S.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=T.texture,S.transmissionSamplerSize.value.set(T.width,T.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,S.specularIntensityMapTransform))}function b(S,y){y.matcap&&(S.matcap.value=y.matcap)}function L(S,y){const T=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(T.matrixWorld),S.nearDistance.value=T.shadow.camera.near,S.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function n2(o,e,i,s){let l={},u={};function h(T,P){const U=P.program;s.uniformBlockBinding(T,U,l[T.id])}function d(T,P){let U=l[T.id];U===void 0&&(b(T),U=p(T),l[T.id]=U,T.addEventListener("dispose",S));const F=P.program;s.updateUBOMapping(T,F);const O=e.render.frame;u[T.id]!==O&&(m(T),u[T.id]=O)}function p(T){const P=o.createBuffer(),U=T.__size,F=T.usage;return o.bindBuffer(o.UNIFORM_BUFFER,P),o.bufferData(o.UNIFORM_BUFFER,U,F),o.bindBuffer(o.UNIFORM_BUFFER,null),P}function m(T){const P=l[T.id],U=T.uniforms,F=T.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let O=0,M=U.length;O<M;O++){const C=U[O];if(Array.isArray(C))for(let Y=0,B=C.length;Y<B;Y++)x(C[Y],O,Y,F);else x(C,O,0,F)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function x(T,P,U,F){if(v(T,P,U,F)===!0){const O=T.__offset,M=T.value;if(Array.isArray(M)){let C=0;for(let Y=0;Y<M.length;Y++){const B=M[Y],j=L(B,!0);_(B,T.__data,C),C+=j.storage/Float32Array.BYTES_PER_ELEMENT}}else _(M,T.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,O,T.__data)}}function _(T,P,U){typeof T=="number"||typeof T=="boolean"?P[U]=T:T.isMatrix3?(P[U]=T.elements[0],P[U+1]=T.elements[1],P[U+2]=T.elements[2],P[U+3]=0,P[U+4]=T.elements[3],P[U+5]=T.elements[4],P[U+6]=T.elements[5],P[U+7]=0,P[U+8]=T.elements[6],P[U+9]=T.elements[7],P[U+10]=T.elements[8],P[U+11]=0):ArrayBuffer.isView(T)?P.set(T.subarray(0,P.length-U),U):T.toArray(P,U)}function v(T,P,U,F){const O=T.value,M=P+"_"+U;if(Array.isArray(O)){F[M]===void 0&&(F[M]=[]);const C=F[M];let Y=!1;for(let B=0;B<O.length;B++)E(O[B],C,B)===!0&&(Y=!0);return Y}return E(O,F,M)}function E(T,P,U){if(P[U]===void 0)return typeof T=="number"||typeof T=="boolean"?P[U]=T:ArrayBuffer.isView(T)?P[U]=T.slice():P[U]=T.clone(),!0;{const F=P[U];if(typeof T=="number"||typeof T=="boolean"){if(F!==T)return P[U]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(F.equals(T)===!1)return F.copy(T),!0}}return!1}function b(T){const P=T.uniforms;let U=0;const F=16;for(let M=0,C=P.length;M<C;M++){const Y=Array.isArray(P[M])?P[M]:[P[M]];for(let B=0,j=Y.length;B<j;B++){const W=Y[B],ct=Array.isArray(W.value)?W.value:[W.value],X=Array.isArray(P[M])||Array.isArray(W.value);let it=U;for(let q=0,ht=ct.length;q<ht;q++){const et=ct[q],gt=L(et,X),Et=U%F,It=Et%gt.boundary,Ot=Et+It;U+=It,Ot!==0&&F-Ot<gt.storage&&(U+=F-Ot),q===0&&(it=U),U+=gt.storage}const Z=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new Z((U-it)/Float32Array.BYTES_PER_ELEMENT),W.__offset=it}}const O=U%F;return O>0&&(U+=F-O),T.__size=U,T.__cache={},this}function L(T,P){const U={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(U.boundary=4,U.storage=4):T.isVector2?(U.boundary=8,U.storage=8):T.isVector3||T.isColor?(U.boundary=16,U.storage=12):T.isVector4?(U.boundary=16,U.storage=16):T.isMatrix3?(U.boundary=16,U.storage=48):T.isMatrix4?(U.boundary=16,U.storage=64):T.isTexture?fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(U.boundary=16,U.storage=T.byteLength):fe("WebGLRenderer: Unsupported uniform value type.",T),P===!0&&(U.boundary=16,U.storage=Math.ceil(U.storage/16)*16),U}function S(T){const P=T.target;P.removeEventListener("dispose",S),o.deleteBuffer(l[P.id]),delete l[P.id],delete u[P.id]}function y(){for(const T in l)o.deleteBuffer(l[T]);l={},u={}}return{bind:h,update:d,dispose:y}}const i2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ea=null;function a2(){return Ea===null&&(Ea=new Q1(i2,16,16,yr,Da),Ea.name="DFG_LUT",Ea.minFilter=xi,Ea.magFilter=xi,Ea.wrapS=es,Ea.wrapT=es,Ea.generateMipmaps=!1,Ea.needsUpdate=!0),Ea}class s2{constructor(e={}){const{canvas:i=h1(),context:s=null,depth:l=!0,stencil:u=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:v=!1,outputBufferType:E=Li}=e;this.isWebGLRenderer=!0;let b;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=s.getContextAttributes().alpha}else b=h;const L=E,S=new Set([Am,Tm,bm]),y=new Set([Li,Na,Yl,Co,Mm,Em]),T=new Uint32Array(4),P=new Int32Array(4),U={textures:[],min:[],max:[],resolution:[]};let F=null,O=null;const M=[],C=[];let Y=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const B=this;let j=!1,W=null,ct=null,X=null,it=null;this._outputColorSpace=qi;let Z=0,q=0,ht=null,et=-1,gt=null;const Et=new _n,It=new _n;let Ot=null;const D=new Re(0);let at=0,Mt=i.width,Ct=i.height,Nt=1,qt=null,ie=null;const wt=new _n(0,0,Mt,Ct),Ht=new _n(0,0,Mt,Ct);let pe=!1;const me=new jl,rn=new Um;let Oe=!1,Pe=!1;const re=new an,hn=new J,Xe=new _n,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mn=!1;function Dn(){return ht===null?Nt:1}let $=s;function zn(w,K){return i.getContext(w,K)}let Fe,Ye,Vt,We,ne,ee,z,A,ot,Lt,bt,Pt,Gt,vt,St,zt,k,yt,xt,I,H,V,rt;try{const w={alpha:!0,depth:l,stencil:u,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:x,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Sm}`),i.addEventListener("webglcontextlost",Dt,!1),i.addEventListener("webglcontextrestored",ae,!1),i.addEventListener("webglcontextcreationerror",Ut,!1),$===null){const K="webgl2";if($=zn(K,w),$===null)throw zn(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Tt()}catch(w){throw i.removeEventListener("webglcontextlost",Dt,!1),i.removeEventListener("webglcontextrestored",ae,!1),i.removeEventListener("webglcontextcreationerror",Ut,!1),Be("WebGLRenderer: "+w.message),w}function Tt(){Fe=new lw($),Fe.init(),H=new ZC($,Fe),Ye=new QR($,Fe,e,H),Vt=new qC($,Fe),Ye.reversedDepthBuffer&&v&&Vt.buffers.depth.setReversed(!0),ct=$.createFramebuffer(),X=$.createFramebuffer(),it=$.createFramebuffer(),We=new fw($),ne=new UC,ee=new jC($,Fe,Vt,ne,Ye,H,We),z=new ow(B),A=new dT($),V=new ZR($,A),ot=new cw($,A,We,V),Lt=new dw($,ot,A,V,We),yt=new hw($,Ye,ee),St=new JR(ne),bt=new LC(B,z,Fe,Ye,V,St),Pt=new e2(B,ne),Gt=new PC,vt=new GC(Fe),k=new jR(B,z,Vt,Lt,b,p),zt=new WC(B,Lt,Ye),rt=new n2($,We,Ye,Vt),xt=new KR($,Fe,We),I=new uw($,Fe,We),We.programs=bt.programs,B.capabilities=Ye,B.extensions=Fe,B.properties=ne,B.renderLists=Gt,B.shadowMap=zt,B.state=Vt,B.info=We}L!==Li&&(Y=new mw(L,i.width,i.height,d,l,u));const lt=new $C(B,$);this.xr=lt,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){const w=Fe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Fe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Nt},this.setPixelRatio=function(w){w!==void 0&&(Nt=w,this.setSize(Mt,Ct,!1))},this.getSize=function(w){return w.set(Mt,Ct)},this.setSize=function(w,K,_t=!0){if(lt.isPresenting){fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=w,Ct=K,i.width=Math.floor(w*Nt),i.height=Math.floor(K*Nt),_t===!0&&(i.style.width=w+"px",i.style.height=K+"px"),Y!==null&&Y.setSize(i.width,i.height),this.setViewport(0,0,w,K)},this.getDrawingBufferSize=function(w){return w.set(Mt*Nt,Ct*Nt).floor()},this.setDrawingBufferSize=function(w,K,_t){Mt=w,Ct=K,Nt=_t,i.width=Math.floor(w*_t),i.height=Math.floor(K*_t),this.setViewport(0,0,w,K)},this.setEffects=function(w){if(L===Li){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let K=0;K<w.length;K++)if(w[K].isOutputPass===!0){fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Y.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Et)},this.getViewport=function(w){return w.copy(wt)},this.setViewport=function(w,K,_t,ft){w.isVector4?wt.set(w.x,w.y,w.z,w.w):wt.set(w,K,_t,ft),Vt.viewport(Et.copy(wt).multiplyScalar(Dn()).round())},this.getScissor=function(w){return w.copy(Ht)},this.setScissor=function(w,K,_t,ft){w.isVector4?Ht.set(w.x,w.y,w.z,w.w):Ht.set(w,K,_t,ft),Vt.scissor(It.copy(Ht).multiplyScalar(Dn()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(w){Vt.setScissorTest(pe=w)},this.setOpaqueSort=function(w){qt=w},this.setTransparentSort=function(w){ie=w},this.getClearColor=function(w){return w.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(w=!0,K=!0,_t=!0){let ft=0;if(w){let dt=!1;if(ht!==null){const Ft=ht.texture.format;dt=S.has(Ft)}if(dt){const Ft=ht.texture.type,Zt=y.has(Ft),Bt=k.getClearColor(),Yt=k.getClearAlpha(),Jt=Bt.r,oe=Bt.g,ge=Bt.b;Zt?(T[0]=Jt,T[1]=oe,T[2]=ge,T[3]=Yt,$.clearBufferuiv($.COLOR,0,T)):(P[0]=Jt,P[1]=oe,P[2]=ge,P[3]=Yt,$.clearBufferiv($.COLOR,0,P))}else ft|=$.COLOR_BUFFER_BIT}K&&(ft|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_t&&(ft|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ft!==0&&$.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),W=w},this.dispose=function(){i.removeEventListener("webglcontextlost",Dt,!1),i.removeEventListener("webglcontextrestored",ae,!1),i.removeEventListener("webglcontextcreationerror",Ut,!1),k.dispose(),Gt.dispose(),vt.dispose(),ee.dispose(),ne.dispose(),z.dispose(),Lt.dispose(),ot.dispose(),V.dispose(),rt.dispose(),bt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",ji),lt.removeEventListener("sessionend",ss),Zi.stop()};function Dt(w){w.preventDefault(),rx("WebGLRenderer: Context Lost."),j=!0}function ae(){rx("WebGLRenderer: Context Restored."),j=!1;const w=We.autoReset,K=zt.enabled,_t=zt.autoUpdate,ft=zt.needsUpdate,dt=zt.type;Tt(),We.autoReset=w,zt.enabled=K,zt.autoUpdate=_t,zt.needsUpdate=ft,zt.type=dt}function Ut(w){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function De(w){const K=w.target;K.removeEventListener("dispose",De),tn(K)}function tn(w){$n(w),ne.remove(w)}function $n(w){const K=ne.get(w).programs;K!==void 0&&(K.forEach(function(_t){bt.releaseProgram(_t)}),w.isShaderMaterial&&bt.releaseShaderCache(w))}this.renderBufferDirect=function(w,K,_t,ft,dt,Ft){K===null&&(K=dn);const Zt=dt.isMesh&&dt.matrixWorld.determinantAffine()<0,Bt=$l(w,K,_t,ft,dt);Vt.setMaterial(ft,Zt);let Yt=_t.index,Jt=1;if(ft.wireframe===!0){if(Yt=ot.getWireframeAttribute(_t),Yt===void 0)return;Jt=2}const oe=_t.drawRange,ge=_t.attributes.position;let kt=oe.start*Jt,ye=(oe.start+oe.count)*Jt;Ft!==null&&(kt=Math.max(kt,Ft.start*Jt),ye=Math.min(ye,(Ft.start+Ft.count)*Jt)),Yt!==null?(kt=Math.max(kt,0),ye=Math.min(ye,Yt.count)):ge!=null&&(kt=Math.max(kt,0),ye=Math.min(ye,ge.count));const pn=ye-kt;if(pn<0||pn===1/0)return;V.setup(dt,ft,Bt,_t,Yt);let je,Le=xt;if(Yt!==null&&(je=A.get(Yt),Le=I,Le.setIndex(je)),dt.isMesh)ft.wireframe===!0?(Vt.setLineWidth(ft.wireframeLinewidth*Dn()),Le.setMode($.LINES)):Le.setMode($.TRIANGLES);else if(dt.isLine){let mn=ft.linewidth;mn===void 0&&(mn=1),Vt.setLineWidth(mn*Dn()),dt.isLineSegments?Le.setMode($.LINES):dt.isLineLoop?Le.setMode($.LINE_LOOP):Le.setMode($.LINE_STRIP)}else dt.isPoints?Le.setMode($.POINTS):dt.isSprite&&Le.setMode($.TRIANGLES);if(dt.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))Le.renderMultiDraw(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount);else{const mn=dt._multiDrawStarts,$t=dt._multiDrawCounts,Fn=dt._multiDrawCount,Ie=Yt?A.get(Yt).bytesPerElement:1,Pa=ne.get(ft).currentProgram.getUniforms();for(let ue=0;ue<Fn;ue++)Pa.setValue($,"_gl_DrawID",ue),Le.render(mn[ue]/Ie,$t[ue])}else if(dt.isInstancedMesh)Le.renderInstances(kt,pn,dt.count);else if(_t.isInstancedBufferGeometry){const mn=_t._maxInstanceCount!==void 0?_t._maxInstanceCount:1/0,$t=Math.min(_t.instanceCount,mn);Le.renderInstances(kt,pn,$t)}else Le.render(kt,pn)};function ca(w,K,_t,ft){W!==null&&w.isNodeMaterial&&W.setObject(ft,w),Oe===!0&&St.setState(w,_t,!1),w.transparent===!0&&w.side===Aa&&w.forceSinglePass===!1?(w.side=Si,w.needsUpdate=!0,Oi(w,K,ft),w.side=Sr,w.needsUpdate=!0,Oi(w,K,ft),w.side=Aa):Oi(w,K,ft)}this.compile=function(w,K,_t=null){_t===null&&(_t=w),W!==null&&W.renderStart(w,K,_t),O=vt.get(_t),O.init(K),C.push(O),_t.traverseVisible(function(dt){dt.isLight&&dt.layers.test(K.layers)&&(O.pushLight(dt),dt.castShadow&&O.pushShadow(dt))}),w!==_t&&w.traverseVisible(function(dt){dt.isLight&&dt.layers.test(K.layers)&&(O.pushLight(dt),dt.castShadow&&O.pushShadow(dt))}),O.setupLights(),W!==null&&W.updateLights(O.state.lightsArray),Pe=this.localClippingEnabled,Oe=St.init(this.clippingPlanes,Pe),Oe===!0&&St.setGlobalState(this.clippingPlanes,K),W!==null&&zt.render(O.state.shadowsArray,_t,K);const ft=new Set;return w.traverse(function(dt){if(!(dt.isMesh||dt.isPoints||dt.isLine||dt.isSprite))return;const Ft=dt.material;if(Ft)if(Array.isArray(Ft))for(let Zt=0;Zt<Ft.length;Zt++){const Bt=Ft[Zt];ca(Bt,_t,K,dt),ft.add(Bt)}else ca(Ft,_t,K,dt),ft.add(Ft)}),O=C.pop(),W!==null&&W.renderEnd(),ft},this.compileAsync=function(w,K,_t=null){const ft=this.compile(w,K,_t);return new Promise(dt=>{function Ft(){if(ft.forEach(function(Zt){const Yt=ne.get(Zt).currentProgram;(Yt===void 0||Yt.isReady())&&ft.delete(Zt)}),ft.size===0){dt(w);return}setTimeout(Ft,10)}Fe.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let fi=null;function ua(w){fi&&fi(w)}function ji(){Zi.stop()}function ss(){Zi.start()}const Zi=new ty;Zi.setAnimationLoop(ua),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(w){fi=w,lt.setAnimationLoop(w),w===null?Zi.stop():Zi.start()},lt.addEventListener("sessionstart",ji),lt.addEventListener("sessionend",ss),this.render=function(w,K){if(K!==void 0&&K.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;W!==null&&W.renderStart(w,K);const _t=lt.enabled===!0&&lt.isPresenting===!0,ft=Y!==null&&(ht===null||_t)&&Y.begin(B,ht);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(Y===null||Y.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(K),K=lt.getCamera()),w.isScene===!0&&w.onBeforeRender(B,w,K,ht),O=vt.get(w,C.length),O.init(K),O.state.textureUnits=ee.getTextureUnits(),C.push(O),re.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?rn.setFromArrayCamera(K):me.setFromProjectionMatrix(re,la,K.reversedDepth),Pe=this.localClippingEnabled,Oe=St.init(this.clippingPlanes,Pe),F=Gt.get(w,M.length),F.init(),M.push(F),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){const Zt=B.xr.getDepthSensingMesh();Zt!==null&&La(Zt,K,-1/0,B.sortObjects)}La(w,K,0,B.sortObjects),F.finish(),W!==null&&W.updateLights(O.state.lightsArray),B.sortObjects===!0&&F.sort(qt,ie),Mn=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Mn&&k.addToRenderList(F,w),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&St.beginShadows();const dt=O.state.shadowsArray;if(zt.render(dt,w,K),Oe===!0&&St.endShadows(),(ft&&Y.hasRenderPass())===!1){const Zt=F.opaque,Bt=F.transmissive;if(O.setupLights(),K.isArrayCamera){const Yt=K.cameras;if(Bt.length>0)for(let Jt=0,oe=Yt.length;Jt<oe;Jt++){const ge=Yt[Jt];be(Zt,Bt,w,ge)}Mn&&k.render(w);for(let Jt=0,oe=Yt.length;Jt<oe;Jt++){const ge=Yt[Jt];rs(F,w,ge,ge.viewport)}}else Bt.length>0&&be(Zt,Bt,w,K),Mn&&k.render(w),rs(F,w,K)}ht!==null&&q===0&&(ee.updateMultisampleRenderTarget(ht),ee.updateRenderTargetMipmap(ht)),ft&&Y.end(B),w.isScene===!0&&w.onAfterRender(B,w,K),V.resetDefaultState(),et=-1,gt=null,C.pop(),C.length>0?(O=C[C.length-1],ee.setTextureUnits(O.state.textureUnits),Oe===!0&&St.setGlobalState(B.clippingPlanes,O.state.camera)):O=null,M.pop(),M.length>0?F=M[M.length-1]:F=null,W!==null&&W.renderEnd()};function La(w,K,_t,ft){if(w.visible===!1)return;if(w.layers.test(K.layers)){if(w.isGroup)_t=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(K);else if(w.isLight)O.pushLight(w),w.castShadow&&O.pushShadow(w);else if(w.isSprite){const Zt=K.isArrayCamera?rn:me;if(!w.frustumCulled||w.intersectsFrustum(Zt)){ft&&Xe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(re);const Bt=Lt.update(w),Yt=w.material;Yt.visible&&F.push(w,Bt,Yt,_t,Xe.z,null,K)}}else if(w.isMesh||w.isLine||w.isPoints){const Zt=K.isArrayCamera?rn:me;if(!w.frustumCulled||w.intersectsFrustum(Zt)){const Bt=Lt.update(w),Yt=w.material;if(ft&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Xe.copy(w.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Xe.copy(Bt.boundingSphere.center)),Xe.applyMatrix4(w.matrixWorld).applyMatrix4(re)),Array.isArray(Yt)){const Jt=Bt.groups;for(let oe=0,ge=Jt.length;oe<ge;oe++){const kt=Jt[oe],ye=Yt[kt.materialIndex];ye&&ye.visible&&F.push(w,Bt,ye,_t,Xe.z,kt,K)}}else Yt.visible&&F.push(w,Bt,Yt,_t,Xe.z,null,K)}}}const Ft=w.children;for(let Zt=0,Bt=Ft.length;Zt<Bt;Zt++)La(Ft[Zt],K,_t,ft)}function rs(w,K,_t,ft){const{opaque:dt,transmissive:Ft,transparent:Zt}=w;O.setupLightsView(_t),Oe===!0&&St.setGlobalState(B.clippingPlanes,_t),ft&&Vt.viewport(Et.copy(ft)),dt.length>0&&we(dt,K,_t),Ft.length>0&&we(Ft,K,_t),Zt.length>0&&we(Zt,K,_t),Vt.buffers.depth.setTest(!0),Vt.buffers.depth.setMask(!0),Vt.buffers.color.setMask(!0),Vt.setPolygonOffset(!1)}function be(w,K,_t,ft){if((_t.isScene===!0?_t.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[ft.id]===void 0){const kt=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[ft.id]=new Ca(1,1,{generateMipmaps:!0,type:kt?Da:Li,minFilter:Gs,samples:Math.max(4,Ye.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ue.workingColorSpace})}const Ft=O.state.transmissionRenderTarget[ft.id],Zt=ft.viewport||Et;Ft.setSize(Zt.z*B.transmissionResolutionScale,Zt.w*B.transmissionResolutionScale);const Bt=B.getRenderTarget(),Yt=B.getActiveCubeFace(),Jt=B.getActiveMipmapLevel();B.setRenderTarget(Ft),B.getClearColor(D),at=B.getClearAlpha(),at<1&&B.setClearColor(16777215,.5),B.clear(),Mn&&k.render(_t);const oe=B.toneMapping;B.toneMapping=ns;const ge=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),O.setupLightsView(ft),Oe===!0&&St.setGlobalState(B.clippingPlanes,ft),we(w,_t,ft),ee.updateMultisampleRenderTarget(Ft),ee.updateRenderTargetMipmap(Ft),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ye=0,pn=K.length;ye<pn;ye++){const je=K[ye],{object:Le,geometry:mn,material:$t,group:Fn}=je;if($t.side===Aa&&Le.layers.test(ft.layers)){const Ie=$t.side;$t.side=Si,$t.needsUpdate=!0,ii(Le,_t,ft,mn,$t,Fn),$t.side=Ie,$t.needsUpdate=!0,kt=!0}}kt===!0&&(ee.updateMultisampleRenderTarget(Ft),ee.updateRenderTargetMipmap(Ft))}B.setRenderTarget(Bt,Yt,Jt),B.setClearColor(D,at),ge!==void 0&&(ft.viewport=ge),B.toneMapping=oe}function we(w,K,_t){const ft=K.isScene===!0?K.overrideMaterial:null;for(let dt=0,Ft=w.length;dt<Ft;dt++){const Zt=w[dt],{object:Bt,geometry:Yt,group:Jt}=Zt;let oe=Zt.material;oe.allowOverride===!0&&ft!==null&&(oe=ft),Bt.layers.test(_t.layers)&&ii(Bt,K,_t,Yt,oe,Jt)}}function ii(w,K,_t,ft,dt,Ft){W!==null&&dt.isNodeMaterial&&W.setObject(w,dt),w.onBeforeRender(B,K,_t,ft,dt,Ft),w.modelViewMatrix.multiplyMatrices(_t.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),dt.onBeforeRender(B,K,_t,ft,w,Ft),dt.transparent===!0&&dt.side===Aa&&dt.forceSinglePass===!1?(dt.side=Si,dt.needsUpdate=!0,B.renderBufferDirect(_t,K,ft,dt,w,Ft),dt.side=Sr,dt.needsUpdate=!0,B.renderBufferDirect(_t,K,ft,dt,w,Ft),dt.side=Aa):B.renderBufferDirect(_t,K,ft,dt,w,Ft),w.onAfterRender(B,K,_t,ft,dt,Ft)}function Ui(w){let K=0;for(const _t of w)_t.texture!==null&&K++;return K}function Oi(w,K,_t){K.isScene!==!0&&(K=dn);const ft=ne.get(w),dt=O.state.lights,Ft=O.state.shadowsArray,Zt=dt.state.version,Bt=bt.getParameters(w,dt.state,Ft,K,_t,O.state.lightProbeGridArray),Yt=bt.getProgramCacheKey(Bt);let Jt=ft.programs;ft.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?K.environment:null,ft.fog=K.fog;const oe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;ft.envMap=z.get(w.envMap||ft.environment,oe),ft.envMapRotation=ft.environment!==null&&w.envMap===null?K.environmentRotation:w.envMapRotation,Jt===void 0&&(w.addEventListener("dispose",De),Jt=new Map,ft.programs=Jt,ft.programVariants=new Map);let ge=Jt.get(Yt);if(ge!==void 0){if(ft.currentProgram===ge&&ft.lightsStateVersion===Zt)return Oa(w,Bt),ge}else Bt.uniforms=bt.getUniforms(w),W!==null&&w.isNodeMaterial&&W.build(w,_t,Bt),w.onBeforeCompile(Bt,B),ge=bt.acquireProgram(Bt,Yt),Jt.set(Yt,ge),ft.uniforms=Bt.uniforms;const kt=ft.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(kt.clippingPlanes=St.uniform),Oa(w,Bt),ft.needsLights=Ln(w),ft.lightsStateVersion=Zt,ft.needsLights&&(kt.ambientLightColor.value=dt.state.ambient,kt.lightProbe.value=dt.state.probe,kt.sunLights.value=dt.state.sun,kt.sunLightShadows.value=dt.state.sunShadow,kt.directionalLights.value=dt.state.directional,kt.directionalLightShadows.value=dt.state.directionalShadow,kt.spotLights.value=dt.state.spot,kt.spotLightShadows.value=dt.state.spotShadow,kt.rectAreaLights.value=dt.state.rectArea,kt.ltc_1.value=dt.state.rectAreaLTC1,kt.ltc_2.value=dt.state.rectAreaLTC2,kt.pointLights.value=dt.state.point,kt.pointLightShadows.value=dt.state.pointShadow,kt.hemisphereLights.value=dt.state.hemi,kt.sunShadowMatrix.value=dt.state.sunShadowMatrix,kt.sunShadowCascade.value=dt.state.sunShadowCascade,kt.directionalShadowMatrix.value=dt.state.directionalShadowMatrix,kt.spotLightMatrix.value=dt.state.spotLightMatrix,kt.spotLightMap.value=dt.state.spotLightMap,kt.pointShadowMatrix.value=dt.state.pointShadowMatrix),ft.numLightProbeGrids=Ui(O.state.lightProbeGridArray),ft.currentProgram=ge,ft.uniformsList=null,ge}function Ua(w,K,_t,ft,dt){const Ft=ne.get(w),Zt=Ft.currentProgram.id+","+ft+","+dt;let Bt=Ft.programVariants.get(Zt);return Bt===void 0?(Bt=Oi(w,K,_t),Ft.programVariants.set(Zt,Bt)):(Ft.currentProgram=Bt,Ft.uniformsList=null,Ft.outputColorSpace=ft,Ft.toneMapping=dt),Bt}function yi(w){if(w.uniformsList===null){const K=w.currentProgram.getUniforms();w.uniformsList=nf.seqWithValue(K.seq,w.uniforms)}return w.uniformsList}function Oa(w,K){const _t=ne.get(w);_t.outputColorSpace=K.outputColorSpace,_t.batching=K.batching,_t.batchingColor=K.batchingColor,_t.instancing=K.instancing,_t.instancingColor=K.instancingColor,_t.instancingMorph=K.instancingMorph,_t.skinning=K.skinning,_t.morphTargets=K.morphTargets,_t.morphNormals=K.morphNormals,_t.morphColors=K.morphColors,_t.morphTargetsCount=K.morphTargetsCount,_t.numClippingPlanes=K.numClippingPlanes,_t.numIntersection=K.numClipIntersection,_t.vertexAlphas=K.vertexAlphas,_t.vertexTangents=K.vertexTangents,_t.toneMapping=K.toneMapping}function $l(w,K,_t,ft,dt){K.isScene!==!0&&(K=dn),ee.resetTextureUnits();const Ft=K.fog,Zt=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial?K.environment:null,Bt=ht===null?B.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Ue.workingColorSpace,Yt=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial&&!ft.envMap||ft.isMeshPhongMaterial&&!ft.envMap,Jt=z.get(ft.envMap||Zt,Yt),oe=ft.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,ge=!!_t.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),kt=!!_t.morphAttributes.position,ye=!!_t.morphAttributes.normal,pn=!!_t.morphAttributes.color;let je=ns;ft.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(je=B.toneMapping);const Le=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,mn=Le!==void 0?Le.length:0,$t=ne.get(ft),Fn=O.state.lights;if(Oe===!0&&(Pe===!0||w!==gt)){const cn=w===gt&&ft.id===et;St.setState(ft,w,cn)}let Ie=!1,Pa=!1;ft.version===$t.__version?$t.needsLights&&$t.lightsStateVersion!==Fn.state.version||dt.isBatchedMesh&&$t.batching===!1||!dt.isBatchedMesh&&$t.batching===!0||dt.isBatchedMesh&&$t.batchingColor===!0&&dt._colorsTexture===null||dt.isBatchedMesh&&$t.batchingColor===!1&&dt._colorsTexture!==null||dt.isInstancedMesh&&$t.instancing===!1||!dt.isInstancedMesh&&$t.instancing===!0||dt.isSkinnedMesh&&$t.skinning===!1||!dt.isSkinnedMesh&&$t.skinning===!0||dt.isInstancedMesh&&$t.instancingColor===!0&&dt.instanceColor===null||dt.isInstancedMesh&&$t.instancingColor===!1&&dt.instanceColor!==null||dt.isInstancedMesh&&$t.instancingMorph===!0&&dt.morphTexture===null||dt.isInstancedMesh&&$t.instancingMorph===!1&&dt.morphTexture!==null||$t.envMap!==Jt||ft.fog===!0&&$t.fog!==Ft||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==St.numPlanes||$t.numIntersection!==St.numIntersection)||$t.vertexAlphas!==oe||$t.vertexTangents!==ge||$t.morphTargets!==kt||$t.morphNormals!==ye||$t.morphColors!==pn||$t.morphTargetsCount!==mn||$t.numLightProbeGrids!==Ui(O.state.lightProbeGridArray)?Ie=!0:($t.outputColorSpace!==Bt||$t.toneMapping!==je)&&(Pa=!0):(Ie=!0,$t.__version=ft.version);let ue=$t.currentProgram;(Ie===!0||Pa===!0)&&(ue=Pa===!0?Ua(ft,K,dt,Bt,je):Oi(ft,K,dt),W&&ft.isNodeMaterial&&W.onUpdateProgram(ft,ue,$t));let Ys=!1,Mi=!1,Pi=!1;const _e=ue.getUniforms(),He=$t.uniforms;if(Vt.useProgram(ue.program)&&(Ys=!0,Mi=!0,Pi=!0),ft.id!==et&&(et=ft.id,Mi=!0),Ys||gt!==w){Vt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_e.setValue($,"projectionMatrix",w.projectionMatrix),_e.setValue($,"viewMatrix",w.matrixWorldInverse);const vn=_e.map.cameraPosition;vn!==void 0&&vn.setValue($,hn.setFromMatrixPosition(w.matrixWorld)),Ye.logarithmicDepthBuffer&&_e.setValue($,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&_e.setValue($,"isOrthographic",w.isOrthographicCamera===!0),gt!==w&&(gt=w,Mi=!0,Pi=!0)}if($t.needsLights&&(Fn.state.sunShadowMap.length>0&&_e.setValue($,"sunShadowMap",Fn.state.sunShadowMap,ee),Fn.state.directionalShadowMap.length>0&&_e.setValue($,"directionalShadowMap",Fn.state.directionalShadowMap,ee),Fn.state.spotShadowMap.length>0&&_e.setValue($,"spotShadowMap",Fn.state.spotShadowMap,ee),Fn.state.pointShadowMap.length>0&&_e.setValue($,"pointShadowMap",Fn.state.pointShadowMap,ee)),dt.isSkinnedMesh){_e.setOptional($,dt,"bindMatrix"),_e.setOptional($,dt,"bindMatrixInverse");const cn=dt.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),_e.setValue($,"boneTexture",cn.boneTexture,ee))}dt.isBatchedMesh&&(_e.setOptional($,dt,"batchingTexture"),_e.setValue($,"batchingTexture",dt._matricesTexture,ee),_e.setOptional($,dt,"batchingIdTexture"),_e.setValue($,"batchingIdTexture",dt._indirectTexture,ee),_e.setOptional($,dt,"batchingColorTexture"),dt._colorsTexture!==null&&_e.setValue($,"batchingColorTexture",dt._colorsTexture,ee));const hi=_t.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&yt.update(dt,_t,ue),(Mi||$t.receiveShadow!==dt.receiveShadow)&&($t.receiveShadow=dt.receiveShadow,_e.setValue($,"receiveShadow",dt.receiveShadow)),(ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial)&&ft.envMap===null&&K.environment!==null&&(He.envMapIntensity.value=K.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=a2()),Mi){if(_e.setValue($,"toneMappingExposure",B.toneMappingExposure),$t.needsLights&&Ki(He,Pi),Ft&&ft.fog===!0&&Pt.refreshFogUniforms(He,Ft),Pt.refreshMaterialUniforms(He,ft,Nt,Ct,O.state.transmissionRenderTarget[w.id]),$t.needsLights&&$t.numLightProbeGrids>0){const cn=U;let vn=0;for(const Ii of O.state.lightProbeGridArray)Ii.texture!==null&&(cn.textures[vn]=Ii.texture,cn.min[vn]=Ii.boundingBox.min,cn.max[vn]=Ii.boundingBox.max,cn.resolution[vn]=Ii.resolution,vn++);for(const Ii in cn)cn[Ii].length=vn;He.probesSH.value=cn.textures,He.probesMin.value=cn.min,He.probesMax.value=cn.max,He.probesResolution.value=cn.resolution}nf.upload($,yi($t),He,ee)}if(ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(nf.upload($,yi($t),He,ee),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&_e.setValue($,"center",dt.center),_e.setValue($,"modelViewMatrix",dt.modelViewMatrix),_e.setValue($,"normalMatrix",dt.normalMatrix),_e.setValue($,"modelMatrix",dt.matrixWorld),ft.uniformsGroups!==void 0){const cn=ft.uniformsGroups;for(let vn=0,Ii=cn.length;vn<Ii;vn++){const tc=cn[vn];rt.update(tc,ue),rt.bind(tc,ue)}}return ue}function Ki(w,K){w.ambientLightColor.needsUpdate=K,w.lightProbe.needsUpdate=K,w.sunLights.needsUpdate=K,w.sunLightShadows.needsUpdate=K,w.directionalLights.needsUpdate=K,w.directionalLightShadows.needsUpdate=K,w.pointLights.needsUpdate=K,w.pointLightShadows.needsUpdate=K,w.spotLights.needsUpdate=K,w.spotLightShadows.needsUpdate=K,w.rectAreaLights.needsUpdate=K,w.hemisphereLights.needsUpdate=K}function Ln(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(w,K,_t){const ft=ne.get(w);ft.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ft.__autoAllocateDepthBuffer===!1&&(ft.__useRenderToTexture=!1),ne.get(w.texture).__webglTexture=K,ne.get(w.depthTexture).__webglTexture=ft.__autoAllocateDepthBuffer?void 0:_t,ft.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,K){const _t=ne.get(w);_t.__webglFramebuffer=K,_t.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(w,K=0,_t=0){ht=w,Z=K,q=_t;let ft=null,dt=!1,Ft=!1;if(w){const Bt=ne.get(w);if(Bt.__useDefaultFramebuffer!==void 0){Vt.bindFramebuffer($.FRAMEBUFFER,Bt.__webglFramebuffer),Et.copy(w.viewport),It.copy(w.scissor),Ot=w.scissorTest,Vt.viewport(Et),Vt.scissor(It),Vt.setScissorTest(Ot),et=-1;return}else if(Bt.__webglFramebuffer===void 0)ee.setupRenderTarget(w);else if(Bt.__hasExternalTextures)ee.rebindTextures(w,ne.get(w.texture).__webglTexture,ne.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const oe=w.depthTexture;if(Bt.__boundDepthTexture!==oe){if(oe!==null&&ne.has(oe)&&(w.width!==oe.image.width||w.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(w)}}const Yt=w.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Ft=!0);const Jt=ne.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Jt[K])?ft=Jt[K][_t]:ft=Jt[K],dt=!0):w.samples>0&&ee.useMultisampledRTT(w)===!1?ft=ne.get(w).__webglMultisampledFramebuffer:Array.isArray(Jt)?ft=Jt[_t]:ft=Jt,Et.copy(w.viewport),It.copy(w.scissor),Ot=w.scissorTest}else Et.copy(wt).multiplyScalar(Nt).floor(),It.copy(Ht).multiplyScalar(Nt).floor(),Ot=pe;if(_t!==0&&(ft=ct),Vt.bindFramebuffer($.FRAMEBUFFER,ft)&&Vt.drawBuffers(w,ft),Vt.viewport(Et),Vt.scissor(It),Vt.setScissorTest(Ot),dt){const Bt=ne.get(w.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+K,Bt.__webglTexture,_t)}else if(Ft){const Bt=K;for(let Yt=0;Yt<w.textures.length;Yt++){const Jt=ne.get(w.textures[Yt]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Yt,Jt.__webglTexture,_t,Bt)}}else if(w!==null&&_t!==0){const Bt=ne.get(w.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Bt.__webglTexture,_t)}et=-1};function Xn(w){const K=ne.get(w);return(K.__readFormat!==w.format||K.__readType!==w.type)&&(K.__readFormat=w.format,K.__readType=w.type,K.__formatReadable=Ye.textureFormatReadable(w.format),K.__typeReadable=Ye.textureTypeReadable(w.type)),K}this.readRenderTargetPixels=function(w,K,_t,ft,dt,Ft,Zt,Bt=0){if(!(w&&w.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Zt!==void 0&&(Yt=Yt[Zt],Array.isArray(Yt)&&(Yt=Yt[0])),Yt){Vt.bindFramebuffer($.FRAMEBUFFER,Yt);try{const Jt=w.textures[Bt],oe=Jt.format,ge=Jt.type;w.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Bt);const kt=Xn(Jt);if(kt.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=w.width-ft&&_t>=0&&_t<=w.height-dt&&$.readPixels(K,_t,ft,dt,H.convert(oe),H.convert(ge),Ft)}finally{const Jt=ht!==null?ne.get(ht).__webglFramebuffer:null;Vt.bindFramebuffer($.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(w,K,_t,ft,dt,Ft,Zt,Bt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Zt!==void 0&&(Yt=Yt[Zt],Array.isArray(Yt)&&(Yt=Yt[0])),Yt)if(K>=0&&K<=w.width-ft&&_t>=0&&_t<=w.height-dt){Vt.bindFramebuffer($.FRAMEBUFFER,Yt);const Jt=w.textures[Bt],oe=Jt.format,ge=Jt.type;w.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Bt);const kt=Xn(Jt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ye=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,ye),$.bufferData($.PIXEL_PACK_BUFFER,Ft.byteLength,$.STREAM_READ),$.readPixels(K,_t,ft,dt,H.convert(oe),H.convert(ge),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);const pn=ht!==null?ne.get(ht).__webglFramebuffer:null;Vt.bindFramebuffer($.FRAMEBUFFER,pn);const je=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await d1($,je,4),$.bindBuffer($.PIXEL_PACK_BUFFER,ye),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Ft),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(ye),$.deleteSync(je),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,K=null,_t=0){const ft=Math.pow(2,-_t),dt=Math.floor(w.image.width*ft),Ft=Math.floor(w.image.height*ft),Zt=K!==null?K.x:0,Bt=K!==null?K.y:0;ee.setTexture2D(w,0),$.copyTexSubImage2D($.TEXTURE_2D,_t,0,0,Zt,Bt,dt,Ft),Vt.unbindTexture()},this.copyTextureToTexture=function(w,K,_t=null,ft=null,dt=0,Ft=0){let Zt,Bt,Yt,Jt,oe,ge,kt,ye,pn;const je=w.isCompressedTexture?w.mipmaps[Ft]:w.image;if(_t!==null)Zt=_t.max.x-_t.min.x,Bt=_t.max.y-_t.min.y,Yt=_t.isBox3?_t.max.z-_t.min.z:1,Jt=_t.min.x,oe=_t.min.y,ge=_t.isBox3?_t.min.z:0;else{const _e=Math.pow(2,-dt);Zt=Math.floor(je.width*_e),Bt=Math.floor(je.height*_e),w.isDataArrayTexture?Yt=je.depth:w.isData3DTexture?Yt=Math.floor(je.depth*_e):Yt=1,Jt=0,oe=0,ge=0}ft!==null?(kt=ft.x,ye=ft.y,pn=ft.z):(kt=0,ye=0,pn=0);const Le=H.convert(K.format),mn=H.convert(K.type);let $t;K.isData3DTexture?(ee.setTexture3D(K,0),$t=$.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(ee.setTexture2DArray(K,0),$t=$.TEXTURE_2D_ARRAY):(ee.setTexture2D(K,0),$t=$.TEXTURE_2D),Vt.activeTexture($.TEXTURE0),Vt.pixelStorei($.UNPACK_FLIP_Y_WEBGL,K.flipY),Vt.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Vt.pixelStorei($.UNPACK_ALIGNMENT,K.unpackAlignment);const Fn=Vt.getParameter($.UNPACK_ROW_LENGTH),Ie=Vt.getParameter($.UNPACK_IMAGE_HEIGHT),Pa=Vt.getParameter($.UNPACK_SKIP_PIXELS),ue=Vt.getParameter($.UNPACK_SKIP_ROWS),Ys=Vt.getParameter($.UNPACK_SKIP_IMAGES);Vt.pixelStorei($.UNPACK_ROW_LENGTH,je.width),Vt.pixelStorei($.UNPACK_IMAGE_HEIGHT,je.height),Vt.pixelStorei($.UNPACK_SKIP_PIXELS,Jt),Vt.pixelStorei($.UNPACK_SKIP_ROWS,oe),Vt.pixelStorei($.UNPACK_SKIP_IMAGES,ge);const Mi=w.isDataArrayTexture||w.isData3DTexture,Pi=K.isDataArrayTexture||K.isData3DTexture;if(w.isDepthTexture){const _e=ne.get(w),He=ne.get(K),hi=ne.get(_e.__renderTarget),cn=ne.get(He.__renderTarget);Vt.bindFramebuffer($.READ_FRAMEBUFFER,hi.__webglFramebuffer),Vt.bindFramebuffer($.DRAW_FRAMEBUFFER,cn.__webglFramebuffer);for(let vn=0;vn<Yt;vn++)Mi&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ne.get(w).__webglTexture,dt,ge+vn),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ne.get(K).__webglTexture,Ft,pn+vn)),$.blitFramebuffer(Jt,oe,Jt+Zt,oe+Bt,kt,ye,kt+Zt,ye+Bt,$.DEPTH_BUFFER_BIT,$.NEAREST);Vt.bindFramebuffer($.READ_FRAMEBUFFER,null),Vt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(dt!==0||w.isRenderTargetTexture||ne.has(w)){const _e=ne.get(w),He=ne.get(K);Vt.bindFramebuffer($.READ_FRAMEBUFFER,X),Vt.bindFramebuffer($.DRAW_FRAMEBUFFER,it);for(let hi=0;hi<Yt;hi++)Mi?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,_e.__webglTexture,dt,ge+hi):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,_e.__webglTexture,dt),Pi?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,He.__webglTexture,Ft,pn+hi):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,He.__webglTexture,Ft),dt!==0?$.blitFramebuffer(Jt,oe,Jt+Zt,oe+Bt,kt,ye,kt+Zt,ye+Bt,$.COLOR_BUFFER_BIT,$.NEAREST):Pi?$.copyTexSubImage3D($t,Ft,kt,ye,pn+hi,Jt,oe,Zt,Bt):$.copyTexSubImage2D($t,Ft,kt,ye,Jt,oe,Zt,Bt);Vt.bindFramebuffer($.READ_FRAMEBUFFER,null),Vt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Pi?w.isDataTexture||w.isData3DTexture?$.texSubImage3D($t,Ft,kt,ye,pn,Zt,Bt,Yt,Le,mn,je.data):K.isCompressedArrayTexture?$.compressedTexSubImage3D($t,Ft,kt,ye,pn,Zt,Bt,Yt,Le,je.data):$.texSubImage3D($t,Ft,kt,ye,pn,Zt,Bt,Yt,Le,mn,je):w.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Ft,kt,ye,Zt,Bt,Le,mn,je.data):w.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Ft,kt,ye,je.width,je.height,Le,je.data):$.texSubImage2D($.TEXTURE_2D,Ft,kt,ye,Zt,Bt,Le,mn,je);Vt.pixelStorei($.UNPACK_ROW_LENGTH,Fn),Vt.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ie),Vt.pixelStorei($.UNPACK_SKIP_PIXELS,Pa),Vt.pixelStorei($.UNPACK_SKIP_ROWS,ue),Vt.pixelStorei($.UNPACK_SKIP_IMAGES,Ys),Ft===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&$.generateMipmap($t),Vt.unbindTexture()},this.initRenderTarget=function(w){ne.get(w).__webglFramebuffer===void 0&&ee.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ee.setTextureCube(w,0):w.isData3DTexture?ee.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ee.setTexture2DArray(w,0):ee.setTexture2D(w,0),Vt.unbindTexture()},this.resetState=function(){Z=0,q=0,ht=null,Vt.reset(),V.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return la}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ue._getUnpackColorSpace()}}const eS={type:"change"},zm={type:"start"},fy={type:"end"},ku=new gf,nS=new ts,r2=Math.cos(70*Pl.DEG2RAD),On=new J,vi=2*Math.PI,Ve={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ep=1e-6;class o2 extends $S{constructor(e,i=null){super(e,i),this.state=Ve.NONE,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:To.ROTATE,MIDDLE:To.DOLLY,RIGHT:To.PAN},this.touches={ONE:Eo.ROTATE,TWO:Eo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new J,this._lastQuaternion=new kn,this._lastTargetPosition=new J,this._quat=new kn().setFromUnitVectors(e.up,new J(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Lx,this._sphericalDelta=new Lx,this._scale=1,this._panOffset=new J,this._rotateStart=new ce,this._rotateEnd=new ce,this._rotateDelta=new ce,this._panStart=new ce,this._panEnd=new ce,this._panDelta=new ce,this._dollyStart=new ce,this._dollyEnd=new ce,this._dollyDelta=new ce,this._dollyDirection=new J,this._mouse=new ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=c2.bind(this),this._onPointerDown=l2.bind(this),this._onPointerUp=u2.bind(this),this._onContextMenu=_2.bind(this),this._onMouseWheel=d2.bind(this),this._onKeyDown=p2.bind(this),this._onTouchStart=m2.bind(this),this._onTouchMove=g2.bind(this),this._onMouseDown=f2.bind(this),this._onMouseMove=h2.bind(this),this._interceptControlDown=v2.bind(this),this._interceptControlUp=x2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ve.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(eS),this.update(),this.state=Ve.NONE}pan(e,i){this._pan(e,i),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const i=this.object.position;On.copy(i).sub(this.target),On.applyQuaternion(this._quat),this._spherical.setFromVector3(On),this.autoRotate&&this.state===Ve.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=vi:s>Math.PI&&(s-=vi),l<-Math.PI?l+=vi:l>Math.PI&&(l-=vi),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let u=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),u=h!=this._spherical.radius}if(On.setFromSpherical(this._spherical),On.applyQuaternion(this._quatInverse),i.copy(this.target).add(On),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=On.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),u=!!p}else if(this.object.isOrthographicCamera){const d=new J(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),u=p!==this.object.zoom;const m=new J(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(d),this.object.updateMatrixWorld(),h=On.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(ku.origin.copy(this.object.position),ku.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ku.direction))<r2?this.object.lookAt(this.target):(nS.setFromNormalAndCoplanarPoint(this.object.up,this.target),ku.intersectPlane(nS,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),u=!0)}return this._scale=1,this._performCursorZoom=!1,u||this._lastPosition.distanceToSquared(this.object.position)>Ep||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ep||this._lastTargetPosition.distanceToSquared(this.target)>Ep?(this.dispatchEvent(eS),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?vi/60*this.autoRotateSpeed*e:vi/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){On.setFromMatrixColumn(i,0),On.multiplyScalar(-e),this._panOffset.add(On)}_panUp(e,i){this.screenSpacePanning===!0?On.setFromMatrixColumn(i,1):(On.setFromMatrixColumn(i,0),On.crossVectors(this.object.up,On)),On.multiplyScalar(e),this._panOffset.add(On)}_pan(e,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;On.copy(l).sub(this.target);let u=On.length();u*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*u/s.clientHeight,this.object.matrix),this._panUp(2*i*u/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=e-s.left,u=i-s.top,h=s.width,d=s.height;this._mouse.x=l/h*2-1,this._mouse.y=-(u/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(vi*this._rotateDelta.x/i.clientHeight),this._rotateUp(vi*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(vi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-vi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(vi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-vi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,u=Math.sqrt(s*s+l*l);this._dollyStart.set(0,u)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),l=.5*(e.pageX+s.x),u=.5*(e.pageY+s.y);this._rotateEnd.set(l,u)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(vi*this._rotateDelta.x/i.clientHeight),this._rotateUp(vi*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,u=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,u),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new ce,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function l2(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function c2(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function u2(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(fy),this.state=Ve.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function f2(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case To.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ve.DOLLY;break;case To.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ve.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ve.ROTATE}break;case To.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ve.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ve.PAN}break;default:this.state=Ve.NONE}this.state!==Ve.NONE&&this.dispatchEvent(zm)}function h2(o){switch(this.state){case Ve.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ve.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function d2(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ve.NONE||(o.preventDefault(),this.dispatchEvent(zm),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(fy))}function p2(o){this.enabled!==!1&&this._handleKeyDown(o)}function m2(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case Eo.ROTATE:if(this.enableRotate===!1){this.state=Ve.NONE;break}this._handleTouchStartRotate(o),this.state=Ve.TOUCH_ROTATE;break;case Eo.PAN:if(this.enablePan===!1){this.state=Ve.NONE;break}this._handleTouchStartPan(o),this.state=Ve.TOUCH_PAN;break;default:this.state=Ve.NONE}break;case 2:switch(this.touches.TWO){case Eo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ve.TOUCH_DOLLY_PAN;break;case Eo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ve.TOUCH_DOLLY_ROTATE;break;default:this.state=Ve.NONE}break;default:this.state=Ve.NONE}this.state!==Ve.NONE&&this.dispatchEvent(zm)}function g2(o){switch(this._trackPointer(o),this.state){case Ve.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ve.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ve.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ve.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ve.NONE}}function _2(o){this.enabled!==!1&&o.preventDefault()}function v2(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function x2(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const gr=new JS,yn=new J,Bs=new J,fn=new kn,iS={X:new J(1,0,0),Y:new J(0,1,0),Z:new J(0,0,1)},bp={type:"change"},aS={type:"mouseDown",mode:null},sS={type:"mouseUp",mode:null},rS={type:"objectChange"};class S2 extends $S{constructor(e,i=null){super(void 0,i);const s=new A2(this);this._root=s;const l=new R2;this._gizmo=l,s.add(l);const u=new w2;this._plane=u,s.add(u);const h=this;function d(P,U){let F=U;Object.defineProperty(h,P,{get:function(){return F!==void 0?F:U},set:function(O){F!==O&&(F=O,u[P]=O,l[P]=O,h.dispatchEvent({type:P+"-changed",value:O}),h.dispatchEvent(bp))}}),h[P]=U,u[P]=U,l[P]=U}d("camera",e),d("object",void 0),d("enabled",!0),d("axis",null),d("mode","translate"),d("translationSnap",null),d("rotationSnap",null),d("scaleSnap",null),d("space","world"),d("size",1),this.viewport=null,d("dragging",!1),d("showX",!0),d("showY",!0),d("showZ",!0),d("showXY",!0),d("showYZ",!0),d("showXZ",!0),d("showXYZE",!0),d("showE",!0),d("minX",-1/0),d("maxX",1/0),d("minY",-1/0),d("maxY",1/0),d("minZ",-1/0),d("maxZ",1/0);const p=new J,m=new J,x=new kn,_=new kn,v=new J,E=new kn,b=new J,L=new J,S=new J,y=0,T=new J;d("worldPosition",p),d("worldPositionStart",m),d("worldQuaternion",x),d("worldQuaternionStart",_),d("cameraPosition",v),d("cameraQuaternion",E),d("pointStart",b),d("pointEnd",L),d("rotationAxis",S),d("rotationAngle",y),d("eye",T),this._offset=new J,this._startNorm=new J,this._endNorm=new J,this._cameraScale=new J,this._parentPosition=new J,this._parentQuaternion=new kn,this._parentQuaternionInv=new kn,this._parentScale=new J,this._worldScaleStart=new J,this._worldQuaternionInv=new kn,this._worldScale=new J,this._positionStart=new J,this._quaternionStart=new kn,this._scaleStart=new J,this._getPointer=y2.bind(this),this._onPointerDown=E2.bind(this),this._onPointerHover=M2.bind(this),this._onPointerMove=b2.bind(this),this._onPointerUp=T2.bind(this),i!==null&&this.connect(i)}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction=""}getHelper(){return this._root}pointerHover(e){if(this.object===void 0||this.dragging===!0)return;e!==null&&gr.setFromCamera(e,this.camera);const i=Tp(this._gizmo.picker[this.mode],gr);i?this.axis=i.object.name:this.axis=null}pointerDown(e){if(!(this.object===void 0||this.dragging===!0||e!=null&&e.button!==0)&&this.axis!==null){e!==null&&gr.setFromCamera(e,this.camera);const i=Tp(this._plane,gr,!0);i&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(i.point).sub(this.worldPositionStart)),this.dragging=!0,aS.mode=this.mode,this.dispatchEvent(aS)}}pointerMove(e){const i=this.axis,s=this.mode,l=this.object;let u=this.space;if(s==="scale"?u="local":(i==="E"||i==="XYZE"||i==="XYZ")&&(u="world"),l===void 0||i===null||this.dragging===!1||e!==null&&e.button!==-1)return;e!==null&&gr.setFromCamera(e,this.camera);const h=Tp(this._plane,gr,!0);if(h){if(this.pointEnd.copy(h.point).sub(this.worldPositionStart),s==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),u==="local"&&i!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),i.indexOf("X")===-1&&(this._offset.x=0),i.indexOf("Y")===-1&&(this._offset.y=0),i.indexOf("Z")===-1&&(this._offset.z=0),u==="local"&&i!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),l.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(u==="local"&&(l.position.applyQuaternion(fn.copy(this._quaternionStart).invert()),i.search("X")!==-1&&(l.position.x=Math.round(l.position.x/this.translationSnap)*this.translationSnap),i.search("Y")!==-1&&(l.position.y=Math.round(l.position.y/this.translationSnap)*this.translationSnap),i.search("Z")!==-1&&(l.position.z=Math.round(l.position.z/this.translationSnap)*this.translationSnap),l.position.applyQuaternion(this._quaternionStart)),u==="world"&&(l.getWorldPosition(yn),i.search("X")!==-1&&(yn.x=Math.round(yn.x/this.translationSnap)*this.translationSnap),i.search("Y")!==-1&&(yn.y=Math.round(yn.y/this.translationSnap)*this.translationSnap),i.search("Z")!==-1&&(yn.z=Math.round(yn.z/this.translationSnap)*this.translationSnap),l.position.copy(l.parent.worldToLocal(yn)))),l.position.x=Math.max(this.minX,Math.min(this.maxX,l.position.x)),l.position.y=Math.max(this.minY,Math.min(this.maxY,l.position.y)),l.position.z=Math.max(this.minZ,Math.min(this.maxZ,l.position.z));else if(s==="scale"){if(i.search("XYZ")!==-1){let d=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(d*=-1),Bs.set(d,d,d)}else yn.copy(this.pointStart),Bs.copy(this.pointEnd),yn.applyQuaternion(this._worldQuaternionInv),Bs.applyQuaternion(this._worldQuaternionInv),Bs.divide(yn),i.search("X")===-1&&(Bs.x=1),i.search("Y")===-1&&(Bs.y=1),i.search("Z")===-1&&(Bs.z=1);l.scale.copy(this._scaleStart).multiply(Bs),this.scaleSnap&&(i.search("X")!==-1&&(l.scale.x=Math.round(l.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),i.search("Y")!==-1&&(l.scale.y=Math.round(l.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),i.search("Z")!==-1&&(l.scale.z=Math.round(l.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(s==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);const d=20/this.worldPosition.distanceTo(yn.setFromMatrixPosition(this.camera.matrixWorld));let p=!1;i==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(yn.copy(this.rotationAxis).cross(this.eye))*d):(i==="X"||i==="Y"||i==="Z")&&(this.rotationAxis.copy(iS[i]),yn.copy(iS[i]),u==="local"&&yn.applyQuaternion(this.worldQuaternion),yn.cross(this.eye),yn.length()===0?p=!0:this.rotationAngle=this._offset.dot(yn.normalize())*d),(i==="E"||p)&&(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),u==="local"&&i!=="E"&&i!=="XYZE"?(l.quaternion.copy(this._quaternionStart),l.quaternion.multiply(fn.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),l.quaternion.copy(fn.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),l.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(bp),this.dispatchEvent(rS)}}pointerUp(e){e!==null&&e.button!==0||(this.dragging&&this.axis!==null&&(sS.mode=this.mode,this.dispatchEvent(sS)),this.dragging=!1,this.axis=null)}dispose(){this.disconnect(),this._root.dispose()}attach(e){return this.object=e,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){this.enabled&&this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(bp),this.dispatchEvent(rS),this.pointStart.copy(this.pointEnd))}getRaycaster(){return gr}getMode(){return this.mode}setMode(e){this.mode=e}setTranslationSnap(e){this.translationSnap=e}setRotationSnap(e){this.rotationSnap=e}setScaleSnap(e){this.scaleSnap=e}setSize(e){this.size=e}setSpace(e){this.space=e}setColors(e,i,s,l){const u=this._gizmo.materialLib;u.xAxis.color.set(e),u.yAxis.color.set(i),u.zAxis.color.set(s),u.active.color.set(l),u.xAxisTransparent.color.set(e),u.yAxisTransparent.color.set(i),u.zAxisTransparent.color.set(s),u.activeTransparent.color.set(l),u.xAxis._color&&u.xAxis._color.set(e),u.yAxis._color&&u.yAxis._color.set(i),u.zAxis._color&&u.zAxis._color.set(s),u.active._color&&u.active._color.set(l),u.xAxisTransparent._color&&u.xAxisTransparent._color.set(e),u.yAxisTransparent._color&&u.yAxisTransparent._color.set(i),u.zAxisTransparent._color&&u.zAxisTransparent._color.set(s),u.activeTransparent._color&&u.activeTransparent._color.set(l)}}function y2(o){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:o.button};{const e=this.domElement.getBoundingClientRect(),i=this.viewport;let s,l,u,h;return i!==null?(s=i.x,l=e.height-i.y-i.w,u=i.z,h=i.w):(s=0,l=0,u=e.width,h=e.height),{x:(o.clientX-e.left-s)/u*2-1,y:-(o.clientY-e.top-l)/h*2+1,button:o.button}}}function M2(o){if(this.enabled)switch(o.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(o));break}}function E2(o){this.enabled&&(document.pointerLockElement||this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(o)),this.pointerDown(this._getPointer(o)))}function b2(o){this.enabled&&this.pointerMove(this._getPointer(o))}function T2(o){this.enabled&&(this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(o)))}function Tp(o,e,i){const s=e.intersectObject(o,!0);for(let l=0;l<s.length;l++)if(s[l].object.visible||i)return s[l];return!1}const Xu=new as,nn=new J(0,1,0),oS=new J(0,0,0),lS=new an,Yu=new kn,af=new kn,ba=new J,df=new an,Fl=new J(1,0,0),_r=new J(0,1,0),Bl=new J(0,0,1),Wu=new J,Dl=new J,Ll=new J;class A2 extends Tn{constructor(e){super(),this.isTransformControlsRoot=!0,this.controls=e,this.visible=!1}updateMatrixWorld(e){const i=this.controls;i.object!==void 0&&(i.object.updateMatrixWorld(),i.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):i.object.parent.matrixWorld.decompose(i._parentPosition,i._parentQuaternion,i._parentScale),i.object.matrixWorld.decompose(i.worldPosition,i.worldQuaternion,i._worldScale),i._parentQuaternionInv.copy(i._parentQuaternion).invert(),i._worldQuaternionInv.copy(i.worldQuaternion).invert()),i.camera.updateMatrixWorld(),i.camera.matrixWorld.decompose(i.cameraPosition,i.cameraQuaternion,i._cameraScale),i.camera.isOrthographicCamera?i.camera.getWorldDirection(i.eye).negate():i.eye.copy(i.cameraPosition).sub(i.worldPosition).normalize(),this.parent&&(df.copy(this.parent.matrixWorld).invert(),df.decompose(this.position,this.quaternion,this.scale)),super.updateMatrixWorld(e)}dispose(){this.traverse(function(e){e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})}}class R2 extends Tn{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";const e=new Lm({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),i=new XS({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),s=e.clone();s.opacity=.15;const l=i.clone();l.opacity=.5;const u=e.clone();u.color.setHex(16711680);const h=e.clone();h.color.setHex(65280);const d=e.clone();d.color.setHex(255);const p=e.clone();p.color.setHex(16711680),p.opacity=.5;const m=e.clone();m.color.setHex(65280),m.opacity=.5;const x=e.clone();x.color.setHex(255),x.opacity=.5;const _=e.clone();_.opacity=.25;const v=e.clone();v.color.setHex(16776960),v.opacity=.25;const E=e.clone();E.color.setHex(16776960);const b=e.clone();b.color.setHex(7895160),this.materialLib={xAxis:u,yAxis:h,zAxis:d,active:E,xAxisTransparent:p,yAxisTransparent:m,zAxisTransparent:x,activeTransparent:v};const L=new Qn(0,.04,.1,12);L.translate(0,.05,0);const S=new bn(.08,.08,.08);S.translate(0,.04,0);const y=new ui;y.setAttribute("position",new sn([0,0,0,1,0,0],3));const T=new Qn(.0075,.0075,.5,3);T.translate(0,.25,0);function P(it,Z){const q=new vr(it,.0075,3,64,Z*Math.PI*2);return q.rotateY(Math.PI/2),q.rotateX(Math.PI/2),q}function U(){const it=new ui;return it.setAttribute("position",new sn([0,0,0,1,1,1],3)),it}const F={X:[[new Kt(L,u),[.5,0,0],[0,0,-Math.PI/2]],[new Kt(L,u),[-.5,0,0],[0,0,Math.PI/2]],[new Kt(T,u),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new Kt(L,h),[0,.5,0]],[new Kt(L,h),[0,-.5,0],[Math.PI,0,0]],[new Kt(T,h)]],Z:[[new Kt(L,d),[0,0,.5],[Math.PI/2,0,0]],[new Kt(L,d),[0,0,-.5],[-Math.PI/2,0,0]],[new Kt(T,d),null,[Math.PI/2,0,0]]],XYZ:[[new Kt(new bo(.1,0),_),[0,0,0]]],XY:[[new Kt(new bn(.15,.15,.01),x),[.15,.15,0]]],YZ:[[new Kt(new bn(.15,.15,.01),p),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new Kt(new bn(.15,.15,.01),m),[.15,0,.15],[-Math.PI/2,0,0]]]},O={X:[[new Kt(new Qn(.2,0,.6,4),s),[.3,0,0],[0,0,-Math.PI/2]],[new Kt(new Qn(.2,0,.6,4),s),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new Kt(new Qn(.2,0,.6,4),s),[0,.3,0]],[new Kt(new Qn(.2,0,.6,4),s),[0,-.3,0],[0,0,Math.PI]]],Z:[[new Kt(new Qn(.2,0,.6,4),s),[0,0,.3],[Math.PI/2,0,0]],[new Kt(new Qn(.2,0,.6,4),s),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new Kt(new bo(.2,0),s)]],XY:[[new Kt(new bn(.2,.2,.01),s),[.15,.15,0]]],YZ:[[new Kt(new bn(.2,.2,.01),s),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new Kt(new bn(.2,.2,.01),s),[.15,0,.15],[-Math.PI/2,0,0]]]},M={START:[[new Kt(new bo(.01,2),l),null,null,null,"helper"]],END:[[new Kt(new bo(.01,2),l),null,null,null,"helper"]],DELTA:[[new zs(U(),l),null,null,null,"helper"]],X:[[new zs(y,l),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new zs(y,l),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new zs(y,l),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},C={XYZE:[[new Kt(P(.5,1),b),null,[0,Math.PI/2,0]]],X:[[new Kt(P(.5,.5),u)]],Y:[[new Kt(P(.5,.5),h),null,[0,0,-Math.PI/2]]],Z:[[new Kt(P(.5,.5),d),null,[0,Math.PI/2,0]]],E:[[new Kt(P(.75,1),v),null,[0,Math.PI/2,0]]]},Y={AXIS:[[new zs(y,l),[-1e3,0,0],null,[1e6,1,1],"helper"]]},B={XYZE:[[new Kt(new Zl(.25,10,8),s)]],X:[[new Kt(new vr(.5,.1,4,24),s),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new Kt(new vr(.5,.1,4,24),s),[0,0,0],[Math.PI/2,0,0]]],Z:[[new Kt(new vr(.5,.1,4,24),s),[0,0,0],[0,0,-Math.PI/2]]],E:[[new Kt(new vr(.75,.1,2,24),s)]]},j={X:[[new Kt(S,u),[.5,0,0],[0,0,-Math.PI/2]],[new Kt(T,u),[0,0,0],[0,0,-Math.PI/2]],[new Kt(S,u),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new Kt(S,h),[0,.5,0]],[new Kt(T,h)],[new Kt(S,h),[0,-.5,0],[0,0,Math.PI]]],Z:[[new Kt(S,d),[0,0,.5],[Math.PI/2,0,0]],[new Kt(T,d),[0,0,0],[Math.PI/2,0,0]],[new Kt(S,d),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new Kt(new bn(.15,.15,.01),x),[.15,.15,0]]],YZ:[[new Kt(new bn(.15,.15,.01),p),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new Kt(new bn(.15,.15,.01),m),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new Kt(new bn(.1,.1,.1),_)]]},W={X:[[new Kt(new Qn(.2,0,.6,4),s),[.3,0,0],[0,0,-Math.PI/2]],[new Kt(new Qn(.2,0,.6,4),s),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new Kt(new Qn(.2,0,.6,4),s),[0,.3,0]],[new Kt(new Qn(.2,0,.6,4),s),[0,-.3,0],[0,0,Math.PI]]],Z:[[new Kt(new Qn(.2,0,.6,4),s),[0,0,.3],[Math.PI/2,0,0]],[new Kt(new Qn(.2,0,.6,4),s),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new Kt(new bn(.2,.2,.01),s),[.15,.15,0]]],YZ:[[new Kt(new bn(.2,.2,.01),s),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new Kt(new bn(.2,.2,.01),s),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new Kt(new bn(.2,.2,.2),s),[0,0,0]]]},ct={X:[[new zs(y,l),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new zs(y,l),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new zs(y,l),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function X(it){const Z=new Tn;for(const q in it)for(let ht=it[q].length;ht--;){const et=it[q][ht][0].clone(),gt=it[q][ht][1],Et=it[q][ht][2],It=it[q][ht][3],Ot=it[q][ht][4];et.name=q,et.tag=Ot,gt&&et.position.set(gt[0],gt[1],gt[2]),Et&&et.rotation.set(Et[0],Et[1],Et[2]),It&&et.scale.set(It[0],It[1],It[2]),et.updateMatrix();const D=et.geometry.clone();D.applyMatrix4(et.matrix),et.geometry=D,et.renderOrder=1/0,et.position.set(0,0,0),et.rotation.set(0,0,0),et.scale.set(1,1,1),Z.add(et)}return Z}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=X(F)),this.add(this.gizmo.rotate=X(C)),this.add(this.gizmo.scale=X(j)),this.add(this.picker.translate=X(O)),this.add(this.picker.rotate=X(B)),this.add(this.picker.scale=X(W)),this.add(this.helper.translate=X(M)),this.add(this.helper.rotate=X(Y)),this.add(this.helper.scale=X(ct)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(e){const s=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:af;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let l=[];l=l.concat(this.picker[this.mode].children),l=l.concat(this.gizmo[this.mode].children),l=l.concat(this.helper[this.mode].children);for(let u=0;u<l.length;u++){const h=l[u];h.visible=!0,h.rotation.set(0,0,0),h.position.copy(this.worldPosition);let d;if(this.camera.isOrthographicCamera?d=(this.camera.top-this.camera.bottom)/this.camera.zoom:d=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),h.scale.set(1,1,1).multiplyScalar(d*this.size/4),h.tag==="helper"){h.visible=!1,h.name==="AXIS"?(h.visible=!!this.axis,this.axis==="X"&&(fn.setFromEuler(Xu.set(0,0,0)),h.quaternion.copy(s).multiply(fn),Math.abs(nn.copy(Fl).applyQuaternion(s).dot(this.eye))>.9&&(h.visible=!1)),this.axis==="Y"&&(fn.setFromEuler(Xu.set(0,0,Math.PI/2)),h.quaternion.copy(s).multiply(fn),Math.abs(nn.copy(_r).applyQuaternion(s).dot(this.eye))>.9&&(h.visible=!1)),this.axis==="Z"&&(fn.setFromEuler(Xu.set(0,Math.PI/2,0)),h.quaternion.copy(s).multiply(fn),Math.abs(nn.copy(Bl).applyQuaternion(s).dot(this.eye))>.9&&(h.visible=!1)),this.axis==="XYZE"&&(fn.setFromEuler(Xu.set(0,Math.PI/2,0)),nn.copy(this.rotationAxis),h.quaternion.setFromRotationMatrix(lS.lookAt(oS,nn,_r)),h.quaternion.multiply(fn),h.visible=this.dragging),this.axis==="E"&&(h.visible=!1)):h.name==="START"?(h.position.copy(this.worldPositionStart),h.visible=this.dragging):h.name==="END"?(h.position.copy(this.worldPosition),h.visible=this.dragging):h.name==="DELTA"?(h.position.copy(this.worldPositionStart),h.quaternion.copy(this.worldQuaternionStart),yn.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),yn.applyQuaternion(this.worldQuaternionStart.clone().invert()),h.scale.copy(yn),h.visible=this.dragging):(h.quaternion.copy(s),this.dragging?h.position.copy(this.worldPositionStart):h.position.copy(this.worldPosition),this.axis&&(h.visible=this.axis.search(h.name)!==-1));continue}h.quaternion.copy(s),this.mode==="translate"||this.mode==="scale"?(h.name==="X"&&Math.abs(nn.copy(Fl).applyQuaternion(s).dot(this.eye))>.99&&(h.scale.set(1e-10,1e-10,1e-10),h.visible=!1),h.name==="Y"&&Math.abs(nn.copy(_r).applyQuaternion(s).dot(this.eye))>.99&&(h.scale.set(1e-10,1e-10,1e-10),h.visible=!1),h.name==="Z"&&Math.abs(nn.copy(Bl).applyQuaternion(s).dot(this.eye))>.99&&(h.scale.set(1e-10,1e-10,1e-10),h.visible=!1),h.name==="XY"&&Math.abs(nn.copy(Bl).applyQuaternion(s).dot(this.eye))<.2&&(h.scale.set(1e-10,1e-10,1e-10),h.visible=!1),h.name==="YZ"&&Math.abs(nn.copy(Fl).applyQuaternion(s).dot(this.eye))<.2&&(h.scale.set(1e-10,1e-10,1e-10),h.visible=!1),h.name==="XZ"&&Math.abs(nn.copy(_r).applyQuaternion(s).dot(this.eye))<.2&&(h.scale.set(1e-10,1e-10,1e-10),h.visible=!1)):this.mode==="rotate"&&(Yu.copy(s),nn.copy(this.eye).applyQuaternion(fn.copy(s).invert()),h.name.search("E")!==-1&&h.quaternion.setFromRotationMatrix(lS.lookAt(this.eye,oS,_r)),h.name==="X"&&(fn.setFromAxisAngle(Fl,Math.atan2(-nn.y,nn.z)),fn.multiplyQuaternions(Yu,fn),h.quaternion.copy(fn)),h.name==="Y"&&(fn.setFromAxisAngle(_r,Math.atan2(nn.x,nn.z)),fn.multiplyQuaternions(Yu,fn),h.quaternion.copy(fn)),h.name==="Z"&&(fn.setFromAxisAngle(Bl,Math.atan2(nn.y,nn.x)),fn.multiplyQuaternions(Yu,fn),h.quaternion.copy(fn))),h.visible=h.visible&&(h.name.indexOf("X")===-1||this.showX),h.visible=h.visible&&(h.name.indexOf("Y")===-1||this.showY),h.visible=h.visible&&(h.name.indexOf("Z")===-1||this.showZ),h.visible=h.visible&&(h.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),h.visible=h.visible&&(h.name.indexOf("XY")===-1||this.showXY),h.visible=h.visible&&(h.name.indexOf("YZ")===-1||this.showYZ),h.visible=h.visible&&(h.name.indexOf("XZ")===-1||this.showXZ),h.visible=h.visible&&(h.name!=="E"||this.showE),h.visible=h.visible&&(h.name!=="XYZE"||this.showXYZE),h.material._color=h.material._color||h.material.color.clone(),h.material._opacity=h.material._opacity||h.material.opacity,h.material.color.copy(h.material._color),h.material.opacity=h.material._opacity,this.enabled&&this.axis&&(h.name===this.axis?(h.material.color.copy(this.materialLib.active.color),h.material.opacity=1):this.axis.split("").some(function(p){return h.name===p})&&(h.material.color.copy(this.materialLib.active.color),h.material.opacity=1))}super.updateMatrixWorld(e)}}class w2 extends Kt{constructor(){super(new Ql(1e5,1e5,2,2),new Lm({visible:!1,wireframe:!0,side:Aa,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(e){let i=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(i="local"),Wu.copy(Fl).applyQuaternion(i==="local"?this.worldQuaternion:af),Dl.copy(_r).applyQuaternion(i==="local"?this.worldQuaternion:af),Ll.copy(Bl).applyQuaternion(i==="local"?this.worldQuaternion:af),nn.copy(Dl),this.mode){case"translate":case"scale":switch(this.axis){case"X":nn.copy(this.eye).cross(Wu),ba.copy(Wu).cross(nn);break;case"Y":nn.copy(this.eye).cross(Dl),ba.copy(Dl).cross(nn);break;case"Z":nn.copy(this.eye).cross(Ll),ba.copy(Ll).cross(nn);break;case"XY":ba.copy(Ll);break;case"YZ":ba.copy(Wu);break;case"XZ":nn.copy(Ll),ba.copy(Dl);break;case"XYZ":case"E":ba.set(0,0,0);break}break;case"rotate":default:ba.set(0,0,0)}ba.length()===0?this.quaternion.copy(this.cameraQuaternion):(df.lookAt(yn.set(0,0,0),ba,nn),this.quaternion.setFromRotationMatrix(df)),super.updateMatrixWorld(e)}}const C2=o=>(o.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function N2(o,e,i=[]){if(e==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:C2(o),size:24,node:e,...i.length>0?{aliases:i}:{}}}const D2=o=>{let e="",i=!1;for(const s of o){if(s==="-"||s==="_"||s<=" "){i=e.length>0;continue}e.length===0?e+=s.toLowerCase():e+=i?s.toUpperCase():s,i=!1}return e},L2=o=>{const e=D2(o);return e.charAt(0).toUpperCase()+e.slice(1)},gm=(...o)=>{const e=new Set;for(const i of o)if(typeof i=="string")for(const s of i.split(/\s+/))s&&e.add(s);return[...e].join(" ")},yo={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function Ap(o){return o!=null}function U2(o,e={}){var v,E;const i=e.attributeNames??{},s=b=>i[b]??b,l=o.size??o.width??yo.width,u=o.size??o.height??yo.height,h=((v=o.aliases)==null?void 0:v.filter(b=>typeof b=="string"&&b.trim()!=="").map(b=>`lucide-${b}`))??[],d=[...o.name?[`lucide-${o.name}`]:[],...h],p=((E=e.className)==null?void 0:E.split(" ").filter(Boolean))??[],m=e.includeDefaultClasses===!1?gm(...p):gm("lucide",...d,...p);let x=e.strokeWidth??yo["stroke-width"];if(e.absoluteStrokeWidth){const b=Number(x)*Number(o.size??o.width??yo.width)/Number(e.size??e.width??yo.width);Number.isFinite(b)&&(x=b)}return["svg",{...Object.entries(yo).reduce((b,[L,S])=>(b[s(L)]=S,b),{}),..."color"in e&&e.color&&{[s("stroke")]:e.color},..."size"in e&&Ap(e.size)&&{[s("width")]:e.size,[s("height")]:e.size},..."width"in e&&Ap(e.width)&&{[s("width")]:e.width},..."height"in e&&Ap(e.height)&&{[s("height")]:e.height},[s("stroke-width")]:x,...m&&{[s("class")]:m},[s("viewBox")]:`0 0 ${l} ${u}`,...e.hasA11yProp===!1?{[s("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},o.node.map(b=>{const[L,S,y]=b,T=e.nonScalingStroke?{[s("vector-effect")]:"non-scaling-stroke",...S}:S;return y?[L,T,y]:[L,T]})]}function O2(o,e={}){return U2(o,{...e,attributeNames:{...e.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}const P2=o=>{if(o==null||typeof o!="object")return!1;for(const e in o)if(Object.prototype.hasOwnProperty.call(o,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&o[e]!=null)return!0;return!1},I2=Xt.createContext({}),z2=()=>Xt.useContext(I2),F2=Xt.forwardRef(({color:o,size:e,width:i,height:s,strokeWidth:l,absoluteStrokeWidth:u,nonScalingStroke:h,className:d="",children:p,iconNode:m=[],icon:x={node:m,aliases:[],size:24},..._},v)=>{const{size:E=24,strokeWidth:b=2,absoluteStrokeWidth:L=!1,nonScalingStroke:S=!1,color:y="currentColor",className:T=""}=z2()??{},P=P2(_),[U,F,O=[]]=O2(x,{color:o??y,width:i??e??E,height:s??e??E,strokeWidth:l??b,absoluteStrokeWidth:u??L,nonScalingStroke:h??S,className:gm(T,d),hasA11yProp:P,attributes:_});return Xt.createElement(U,{ref:v,...F},[...O.map(([M,C])=>Xt.createElement(M,C)),...Array.isArray(p)?p:[p]])});function ke(o,e=[],i=[]){const s=typeof o=="string"?N2(o,e,i):o,l=Xt.forwardRef(({className:u,...h},d)=>Xt.createElement(F2,{ref:d,icon:s,className:u,...h}));return s.name&&(l.displayName=L2(s.name)),l}const hy={name:"box",size:24,node:[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]};hy.node;const _m=ke(hy),dy={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};dy.node;const qu=ke(dy),py={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};py.node;const cS=ke(py),my={name:"circle",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]};my.node;const gy=ke(my),_y={name:"code-xml",size:24,node:[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],aliases:["code-2"]};_y.node;const Ul=ke(_y),vy={name:"copy",size:24,node:[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]};vy.node;const uS=ke(vy),xy={name:"cylinder",size:24,node:[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5v14a9 3 0 0 0 18 0V5",key:"aqi0yr"}]]};xy.node;const Sy=ke(xy),yy={name:"download",size:24,node:[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]]};yy.node;const B2=ke(yy),My={name:"eighth-note",size:24,node:[["path",{d:"m19 6-5.2-3.9a.5.5 0 0 0-.8.4V18",key:"nsdg4r"}],["circle",{cx:"9",cy:"18",r:"4",key:"1972g7"}]],aliases:["music-2"]};My.node;const H2=ke(My),Ey={name:"eye",size:24,node:[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]};Ey.node;const G2=ke(Ey),by={name:"film",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M3 7.5h4",key:"zfgn84"}],["path",{d:"M3 12h18",key:"1i2n21"}],["path",{d:"M3 16.5h4",key:"1230mu"}],["path",{d:"M17 3v18",key:"in4fa5"}],["path",{d:"M17 7.5h4",key:"myr1c1"}],["path",{d:"M17 16.5h4",key:"go4c1d"}]]};by.node;const V2=ke(by),Ty={name:"folder",size:24,node:[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}]]};Ty.node;const k2=ke(Ty),Ay={name:"grid-3x3",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"M15 3v18",key:"14nvp0"}]],aliases:["grid","grid-3-x-3"]};Ay.node;const X2=ke(Ay),Ry={name:"layers",size:24,node:[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],aliases:["layers-3"]};Ry.node;const Y2=ke(Ry),wy={name:"maximize",size:24,node:[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]]};wy.node;const W2=ke(wy),Cy={name:"mountain",size:24,node:[["path",{d:"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z",key:"3a79ad"}]]};Cy.node;const q2=ke(Cy),Ny={name:"mouse-pointer-2",size:24,node:[["path",{d:"M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z",key:"ptkub"}]]};Ny.node;const j2=ke(Ny),Dy={name:"move-3d",size:24,node:[["path",{d:"M5 3v16h16",key:"1mqmf9"}],["path",{d:"m5 19 6-6",key:"jh6hbb"}],["path",{d:"m2 6 3-3 3 3",key:"tkyvxa"}],["path",{d:"m18 16 3 3-3 3",key:"1d4glt"}]],aliases:["move-3-d"]};Dy.node;const Z2=ke(Dy),Ly={name:"package",size:24,node:[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]]};Ly.node;const K2=ke(Ly),Uy={name:"pencil",size:24,node:[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]};Uy.node;const fS=ke(Uy),Oy={name:"play",size:24,node:[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]]};Oy.node;const Q2=ke(Oy),Py={name:"plus",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]};Py.node;const ju=ke(Py),Iy={name:"redo-2",size:24,node:[["path",{d:"m15 14 5-5-5-5",key:"12vg1m"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13",key:"130331"}]]};Iy.node;const J2=ke(Iy),zy={name:"rotate-3d",size:24,node:[["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814",key:"16shm9"}],["path",{d:"M16.472 7.528A5 10 0 1 0 13 21.798",key:"1xqyq4"}],["path",{d:"M21.798 11A10 5 0 1 0 19 15.57",key:"1woi2v"}]],aliases:["rotate-3-d"]};zy.node;const $2=ke(zy),Fy={name:"save",size:24,node:[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]};Fy.node;const vm=ke(Fy),By={name:"search",size:24,node:[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]]};By.node;const t3=ke(By),Hy={name:"settings-2",size:24,node:[["path",{d:"M14 17H5",key:"gfn3mx"}],["path",{d:"M19 7h-9",key:"6i9tg"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]};Hy.node;const e3=ke(Hy),Gy={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};Gy.node;const n3=ke(Gy),Vy={name:"terminal",size:24,node:[["path",{d:"M12 19h8",key:"baeox8"}],["path",{d:"m4 17 6-6-6-6",key:"1yngyt"}]]};Vy.node;const i3=ke(Vy),ky={name:"trash",size:24,node:[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],aliases:["trash-2"]};ky.node;const hS=ke(ky),Xy={name:"undo-2",size:24,node:[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11",key:"1hiwst"}]]};Xy.node;const a3=ke(Xy);function s3({onComplete:o}){const[e,i]=Xt.useState(0),s=Xt.useRef(o);s.current=o,Xt.useEffect(()=>{const u=Date.now(),h=2200;let d;const p=window.setInterval(()=>{const m=Math.min(100,Math.round((Date.now()-u)/h*100));i(m),m>=100&&(window.clearInterval(p),d=window.setTimeout(()=>{s.current()},500))},60);return()=>{window.clearInterval(p),d!==void 0&&window.clearTimeout(d)}},[]);const l=e<25?"INITIALIZING NEXORA CORE":e<50?"GENERATING CREATIVE WORLDS":e<75?"LOADING STUDIO SYSTEMS":e<100?"PREPARING YOUR WORKSPACE":"READY TO CREATE";return N.jsxs("main",{className:"nx-loading",children:[N.jsxs("div",{className:"nx-cinematic","aria-hidden":"true",children:[N.jsx("div",{className:"nx-stars"}),N.jsx("div",{className:"nx-planet",children:N.jsx("span",{})}),N.jsx("div",{className:"nx-orbit nx-orbit-one"}),N.jsx("div",{className:"nx-orbit nx-orbit-two"}),N.jsxs("div",{className:"nx-city",children:[N.jsx("i",{}),N.jsx("i",{}),N.jsx("i",{}),N.jsx("i",{}),N.jsx("i",{}),N.jsx("i",{}),N.jsx("i",{})]}),N.jsx("div",{className:"nx-platform nx-platform-back"}),N.jsx("div",{className:"nx-platform nx-platform-front"}),N.jsx("div",{className:"nx-grid"}),N.jsx("div",{className:"nx-light-beam"})]}),N.jsxs("header",{className:"nx-loading-header",children:[N.jsx("div",{className:"nx-logo",children:"N"}),N.jsxs("div",{children:["NEXORA ",N.jsx("span",{children:"CREATION SYSTEM"})]}),N.jsx("small",{children:"STUDIO · 0.5"})]}),N.jsxs("section",{className:"nx-loading-card",children:[N.jsxs("div",{className:"nx-kicker",children:[N.jsx("i",{})," THE NEXT WORLD IS YOURS TO BUILD"]}),N.jsxs("h1",{children:["NEXORA ",N.jsx("span",{children:"STUDIO"})]}),N.jsx("h2",{children:"BUILD. CREATE. EXPLORE."}),N.jsxs("p",{children:["From imagination to creation.",N.jsx("br",{}),"Build your own worlds. Bring your ideas to life."]}),N.jsxs("div",{className:"nx-progress-info",children:[N.jsx("span",{children:l}),N.jsxs("strong",{children:[e,"%"]})]}),N.jsx("div",{className:"nx-progress-track",children:N.jsx("div",{className:"nx-progress-fill",style:{width:`${e}%`}})}),N.jsxs("footer",{children:[N.jsx("span",{children:"POWERED BY NEXORA"}),N.jsx("span",{children:e===100?"WELCOME CREATOR":"LOADING EXPERIENCE"})]})]}),N.jsx("div",{className:"nx-bottom-note",children:"IMAGINE IT. BUILD IT."})]})}const r3=["Assets","Terrain","Script","Test","Animation","Audio","AI","Visual","Export"],dS={"Server Script":`-- ServerScriptService/GameManager.server.luau
local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(player)
    print(player.Name .. " joined the game!")
end)
`,"Local Script":`-- StarterPlayerScripts/Controls.client.luau
local Players = game:GetService("Players")
local player = Players.LocalPlayer

print("Welcome, " .. player.Name)
`,"Module Script":`-- ReplicatedStorage/Shared/Utils.luau
local Utils = {}

function Utils.Greet(name: string): string
    return "Hello, " .. name
end

return Utils
`};function o3({tab:o,objects:e,selected:i,onAdd:s,onColor:l,onLog:u,onSave:h,onExport:d}){const[p,m]=Xt.useState("Server Script"),[x,_]=Xt.useState(dS["Server Script"]),[v,E]=Xt.useState("Luau editor ready. Select a script type and save your .luau source."),[b,L]=Xt.useState(!0),[S,y]=Xt.useState(2),[T,P]=Xt.useState(0),[U,F]=Xt.useState(440),[O,M]=Xt.useState(""),[C,Y]=Xt.useState("I can explain the editor and help draft NEXORA Script. This offline assistant does not send your project to a server."),[B,j]=Xt.useState(["On Start","Move Object","Set Color"]),[W,ct]=Xt.useState("Standard"),[X,it]=Xt.useState(7),Z=r3.includes(o)?o:"Assets",q=()=>{try{const Ot=`nexora-luau-${p.toLowerCase().replaceAll(" ","-")}`;localStorage.setItem(Ot,x),E(`Saved ${p} source locally as ${Ot}.luau
Native Luau VM execution is provided by the C++ runtime target, not this WebView preview.`),u(`Saved ${p} Luau source.`)}catch{E("Could not save script in local storage.")}},ht=Ot=>{m(Ot);const D=`nexora-luau-${Ot.toLowerCase().replaceAll(" ","-")}`;_(localStorage.getItem(D)??dS[Ot]),E(`${Ot} template loaded. Save to keep your changes.`)},et=()=>{try{const Ot=window.AudioContext,D=new Ot,at=D.createOscillator(),Mt=D.createGain();at.frequency.value=U,Mt.gain.value=.08,at.connect(Mt),Mt.connect(D.destination),at.start(),Mt.gain.exponentialRampToValueAtTime(.001,D.currentTime+.45),at.stop(D.currentTime+.46),at.onended=()=>void D.close(),u(`Audio preview played at ${U} Hz.`)}catch{u("Audio preview is unavailable in this WebView.")}},gt=()=>{const Ot=O.trim();Ot&&Y(Ot.toLowerCase().includes("script")?'Start with print("Hello!"). NEXORA is adopting the official Luau language. Use Server Script, Local Script, and Module Script templates in the Script tab.':Ot.toLowerCase().includes("physics")?"Phase 4 will use a fixed-step physics simulation with gravity, colliders, and rigid bodies. The current play mode is a preview, not a full physics simulation.":"I can help plan editor workflows. Try asking about scripts, physics, assets, materials, or exporting a project. This is an offline rule-based assistant prototype.")},Et=Ot=>{j(D=>[...D,Ot]),u(`Visual node added: ${Ot}`)},It=(Ot,D)=>N.jsxs("div",{className:"nx-system-panel",children:[N.jsx("div",{className:"nx-system-heading",children:Ot}),D]});return Z==="Assets"?It("ASSET LIBRARY",N.jsxs(N.Fragment,{children:[N.jsx("p",{className:"nx-muted",children:"Insert built-in primitives into the current Workspace."}),N.jsxs("div",{className:"nx-asset-grid",children:[N.jsxs("button",{onClick:()=>s("Cube"),children:[N.jsx(_m,{}),N.jsx("b",{children:"Part"}),N.jsx("small",{children:"Cube"})]}),N.jsxs("button",{onClick:()=>s("Sphere"),children:[N.jsx(gy,{}),N.jsx("b",{children:"Sphere"}),N.jsx("small",{children:"Round"})]}),N.jsxs("button",{onClick:()=>s("Cylinder"),children:[N.jsx(Sy,{}),N.jsx("b",{children:"Cylinder"}),N.jsx("small",{children:"Tube"})]})]}),N.jsx("div",{className:"nx-system-heading",children:"MATERIALS"}),N.jsxs("label",{className:"nx-field",children:["Material preset",N.jsxs("select",{value:W,onChange:Ot=>{ct(Ot.target.value),u(`Material preset selected: ${Ot.target.value}.`)},children:[N.jsx("option",{children:"Standard"}),N.jsx("option",{children:"Metallic"}),N.jsx("option",{children:"Matte"}),N.jsx("option",{children:"Plastic"}),N.jsx("option",{children:"Emissive preview"})]})]}),N.jsxs("label",{className:"nx-field",children:["Selected object color",N.jsx("input",{type:"color",value:(i==null?void 0:i.color)??"#3988d8",disabled:!i,onChange:Ot=>l(Ot.target.value)})]}),N.jsx("p",{className:"nx-muted",children:"Material presets are currently metadata; color is applied to the selected scene object."})]})):Z==="Terrain"?It("TERRAIN TOOLS",N.jsxs(N.Fragment,{children:[N.jsx("p",{className:"nx-muted",children:"Create editable terrain starter tiles. Terrain sculpting and chunk streaming are future engine work."}),N.jsxs("label",{className:"nx-field",children:["Tile height ",N.jsx("input",{type:"range",min:"1",max:"12",value:S,onChange:Ot=>y(Number(Ot.target.value))}),N.jsx("b",{children:S})]}),N.jsxs("label",{className:"nx-field",children:["Seed ",N.jsx("input",{type:"number",value:X,onChange:Ot=>it(Number(Ot.target.value)||1)})]}),N.jsxs("button",{className:"nx-primary",onClick:()=>{s("Cube"),u(`Terrain foundation tile requested (height ${S}, seed ${X}). Set its scale in Properties.`)},children:[N.jsx(q2,{size:15})," Add terrain tile"]}),N.jsx("p",{className:"nx-muted",children:"Current limitation: adds a primitive tile; heightmap sculpting is not implemented yet."})]})):Z==="Script"?It("NEXORA LUAU SCRIPT EDITOR · .LUAU",N.jsxs(N.Fragment,{children:[N.jsx("p",{className:"nx-muted",children:"Luau is the scripting language for NEXORA games. Server and client scripts run in separate runtime contexts."}),N.jsxs("label",{className:"nx-field",children:["Script type",N.jsxs("select",{value:p,onChange:Ot=>ht(Ot.target.value),children:[N.jsx("option",{children:"Server Script"}),N.jsx("option",{children:"Local Script"}),N.jsx("option",{children:"Module Script"})]})]}),N.jsxs("div",{className:"nx-status-card",children:[N.jsx("b",{children:p}),N.jsx("span",{children:p==="Server Script"?"Server-side game logic":p==="Local Script"?"Client-side input, camera and UI":"Reusable shared module"})]}),N.jsx("textarea",{className:"nx-code-editor",spellCheck:!1,value:x,onChange:Ot=>_(Ot.target.value)}),N.jsxs("div",{className:"nx-inline-actions",children:[N.jsxs("button",{className:"nx-primary",onClick:q,children:[N.jsx(vm,{size:14})," Save .luau script"]}),N.jsx("button",{onClick:()=>ht(p),children:"Reload template"})]}),N.jsx("pre",{className:"nx-output",children:v}),N.jsx("p",{className:"nx-muted",children:"Editor templates use Luau syntax. The native C++ Luau VM target is separate from this WebView editor; game services and server-client networking are being integrated in engine runtime stages."})]})):Z==="Test"?It("PLAYTEST & PHYSICS",N.jsxs(N.Fragment,{children:[N.jsxs("div",{className:"nx-status-card",children:[N.jsx("b",{children:"Playtest controls"}),N.jsx("span",{children:"Use the main Play button to enter or leave preview mode."})]}),N.jsxs("label",{className:"nx-check",children:[N.jsx("input",{type:"checkbox",checked:b,onChange:Ot=>L(Ot.target.checked)})," Gravity enabled (simulation setting)"]}),N.jsxs("div",{className:"nx-stat-grid",children:[N.jsxs("div",{children:[N.jsx("small",{children:"Objects"}),N.jsx("b",{children:e.length})]}),N.jsxs("div",{children:[N.jsx("small",{children:"Gravity"}),N.jsx("b",{children:b?"On":"Off"})]})]}),N.jsx("p",{className:"nx-muted",children:"Physics engine integration is not yet active. These settings are stored in the editor session only."})]})):Z==="Animation"?It("ANIMATION TIMELINE",N.jsxs(N.Fragment,{children:[N.jsxs("div",{className:"nx-status-card",children:[N.jsxs("b",{children:["Selected: ",(i==null?void 0:i.name)??"None"]}),N.jsx("span",{children:"Animation tracks and keyframe data foundation."})]}),N.jsxs("label",{className:"nx-field",children:["Timeline frame ",N.jsx("input",{type:"range",min:"0",max:"120",value:T,onChange:Ot=>P(Number(Ot.target.value))}),N.jsxs("b",{children:[T," / 120"]})]}),N.jsxs("button",{className:"nx-primary",disabled:!i,onClick:()=>u(`Keyframe marker created at frame ${T} for ${i==null?void 0:i.name}.`),children:[N.jsx(V2,{size:15})," Add keyframe marker"]}),N.jsx("p",{className:"nx-muted",children:"Keyframe markers are currently logged, not persisted as animated tracks."})]})):Z==="Audio"?It("AUDIO WORKSPACE",N.jsxs(N.Fragment,{children:[N.jsx("p",{className:"nx-muted",children:"Web Audio preview tone. This verifies audio output; it is not a full asset importer or mixer."}),N.jsxs("label",{className:"nx-field",children:["Preview frequency ",N.jsx("input",{type:"range",min:"110",max:"880",step:"10",value:U,onChange:Ot=>F(Number(Ot.target.value))}),N.jsxs("b",{children:[U," Hz"]})]}),N.jsxs("button",{className:"nx-primary",onClick:et,children:[N.jsx(H2,{size:15})," Play audio preview"]})]})):Z==="AI"?It("NEXORA AI ASSISTANT",N.jsxs(N.Fragment,{children:[N.jsx("div",{className:"nx-ai-answer",children:C}),N.jsx("textarea",{className:"nx-ai-input",placeholder:"Ask about NEXORA Studio...",value:O,onChange:Ot=>M(Ot.target.value)}),N.jsxs("button",{className:"nx-primary",onClick:gt,children:[N.jsx(n3,{size:15})," Ask offline assistant"]}),N.jsx("p",{className:"nx-muted",children:"Offline prototype only. No remote model/API is connected."})]})):Z==="Visual"?It("VISUAL SCRIPTING",N.jsxs(N.Fragment,{children:[N.jsx("p",{className:"nx-muted",children:"Starter node graph. Add nodes to assemble a draft flow."}),N.jsx("div",{className:"nx-node-canvas",children:B.map((Ot,D)=>N.jsxs("div",{className:"nx-node",children:[N.jsx("span",{}),Ot,N.jsxs("small",{children:["NODE ",D+1]})]},`${Ot}-${D}`))}),N.jsxs("div",{className:"nx-inline-actions",children:[N.jsx("button",{onClick:()=>Et("Wait"),children:"+ Wait"}),N.jsx("button",{onClick:()=>Et("Print Message"),children:"+ Print"}),N.jsx("button",{onClick:()=>Et("Set Position"),children:"+ Set Position"})]}),N.jsx("p",{className:"nx-muted",children:"Node connections and graph execution are not implemented yet."})]})):It("PROJECT EXPORT & PUBLISH",N.jsxs(N.Fragment,{children:[N.jsxs("div",{className:"nx-status-card",children:[N.jsx("b",{children:"Project: NEXORA Studio"}),N.jsxs("span",{children:[e.length," scene objects · local project data"]})]}),N.jsxs("button",{className:"nx-primary",onClick:h,children:[N.jsx(vm,{size:15})," Save project file"]}),N.jsxs("button",{onClick:()=>d("nexora"),children:[N.jsx(K2,{size:15})," Export .nexora project"]}),N.jsxs("button",{onClick:()=>d("json"),children:[N.jsx(B2,{size:15})," Export scene JSON"]}),N.jsx("p",{className:"nx-muted",children:"Android APK/game publishing requires the separate runtime template and Android build toolchain. This editor export does not compile an APK."})]}))}const Zu=[{id:"base",name:"Baseplate",type:"Cube",position:[0,-.25,0],rotation:[0,0,0],scale:[32,.5,32],color:"#737b83",parentId:"workspace"},{id:"part-1",name:"Part",type:"Cube",position:[0,.62,0],rotation:[0,0,0],scale:[1,1,1],color:"#3988d8",parentId:"workspace"}];function l3(){const o=Xt.useRef(null),e=Xt.useRef(null),i=Xt.useRef(new Map),s=Xt.useRef(null),l=Xt.useRef(null),u=Xt.useRef(!1),h=Xt.useRef({x:0,y:0}),[d,p]=Xt.useState(!1),[m,x]=Xt.useState({x:0,y:0}),[_,v]=Xt.useState(()=>{try{const I=localStorage.getItem("nexora-project-autosave"),H=I?JSON.parse(I):null;return Array.isArray(H==null?void 0:H.objects)?H.objects:Zu}catch{return Zu}}),E=Xt.useRef(Zu);E.current=_;const[b,L]=Xt.useState(()=>{try{const I=localStorage.getItem("nexora-project-autosave"),H=I?JSON.parse(I):null;return Array.isArray(H==null?void 0:H.scripts)?H.scripts.filter(V=>V&&typeof V.id=="string"&&typeof V.name=="string"&&typeof V.source=="string"&&["Script","LocalScript","ModuleScript"].includes(V.kind)):[]}catch{return[]}}),[S,y]=Xt.useState(()=>{try{const I=localStorage.getItem("nexora-project-autosave"),H=I?JSON.parse(I):null,V=new Set(Array.isArray(H==null?void 0:H.scripts)?H.scripts.map(rt=>rt.id):[]);return Array.isArray(H==null?void 0:H.openScriptTabs)?H.openScriptTabs.filter(rt=>V.has(rt)):[]}catch{return[]}}),[T,P]=Xt.useState(()=>{try{const I=localStorage.getItem("nexora-project-autosave"),H=I?JSON.parse(I):null,V=new Set(Array.isArray(H==null?void 0:H.scripts)?H.scripts.map(rt=>rt.id):[]);return H!=null&&H.activeScriptId&&V.has(H.activeScriptId)?H.activeScriptId:null}catch{return null}}),U=Xt.useRef(b);U.current=b;const[F,O]=Xt.useState("viewport"),[M,C]=Xt.useState(!1),Y=Xt.useRef([[...Zu]]),B=Xt.useRef(0),[,j]=Xt.useState(0),W=Xt.useCallback(I=>{qt(H=>[...H.slice(-80),I])},[]),ct=Xt.useCallback(I=>{const V=Y.current.slice(0,B.current+1);V.push(I.map(rt=>({...rt,position:[...rt.position],rotation:[...rt.rotation],scale:[...rt.scale]}))),V.length>101&&V.shift(),Y.current=V,B.current=V.length-1,j(rt=>rt+1)},[]),X=Xt.useCallback(()=>{if(B.current<=0)return;B.current-=1;const I=Y.current[B.current];v(I),et(H=>{var V;return I.some(rt=>rt.id===H)?H:((V=I[0])==null?void 0:V.id)??""}),Et(H=>{const V=[...H].filter(rt=>I.some(Tt=>Tt.id===rt));return new Set(V.length?V:I[0]?[I[0].id]:[])}),j(H=>H+1),W("Undo")},[W]),it=Xt.useCallback(()=>{if(B.current>=Y.current.length-1)return;B.current+=1;const I=Y.current[B.current];v(I),et(H=>{var V;return I.some(rt=>rt.id===H)?H:((V=I[0])==null?void 0:V.id)??""}),Et(H=>{const V=[...H].filter(rt=>I.some(Tt=>Tt.id===rt));return new Set(V.length?V:I[0]?[I[0].id]:[])}),j(H=>H+1),W("Redo")},[W]),Z=B.current>0,q=B.current<Y.current.length-1,[ht,et]=Xt.useState("part-1"),[gt,Et]=Xt.useState(new Set(["part-1"])),[It,Ot]=Xt.useState(new Set(["workspace","base","part-1"])),[D,at]=Xt.useState(null),[Mt,Ct]=Xt.useState(""),[Nt,qt]=Xt.useState(["NEXORA Studio initialized.","3D viewport ready."]),[ie,wt]=Xt.useState("Home"),[Ht,pe]=Xt.useState("Select"),[me,rn]=Xt.useState(""),[Oe,Pe]=Xt.useState(!0),[re,hn]=Xt.useState(null),[Xe,dn]=Xt.useState("Ready to download"),[Mn,Dn]=Xt.useState(0);Xt.useEffect(()=>{var I;return window.onNexoraUpdateAvailable=H=>{hn(H)},window.onNexoraUpdateStatus=(H,V)=>{dn(H),Dn(Math.max(0,Math.min(100,V)))},(I=window.NexoraAndroid)==null||I.onPageReady(),()=>{delete window.onNexoraUpdateAvailable,delete window.onNexoraUpdateStatus}},[]);const $=Xt.useCallback(()=>{const I={format:"nexora-project",version:2,name:"Untitled Project",objects:E.current,scripts:U.current,openScriptTabs:S,activeScriptId:T};try{localStorage.setItem("nexora-project-autosave",JSON.stringify(I))}catch{}const H=new Blob([JSON.stringify(I,null,2)],{type:"application/json"}),V=URL.createObjectURL(H),rt=document.createElement("a");rt.href=V,rt.download="Untitled-Project.nexora",rt.click(),URL.revokeObjectURL(V),W("Project saved and .nexora file export started.")},[W,S,T]),zn=Xt.useCallback(I=>{const H={format:"nexora-project",version:2,name:"Untitled Project",objects:E.current,scripts:U.current,openScriptTabs:S,activeScriptId:T},V=new Blob([JSON.stringify(H,null,2)],{type:"application/json"}),rt=URL.createObjectURL(V),Tt=document.createElement("a");Tt.href=rt,Tt.download=I==="nexora"?"NEXORA-Project.nexora":"NEXORA-Scene.json",Tt.click(),URL.revokeObjectURL(rt),W(`Exported ${I==="nexora"?".nexora project":"scene JSON"}.`)},[W,S,T]),Fe=Xt.useCallback(I=>{const H=`script-${Date.now()}-${Math.floor(Math.random()*1e4)}`,V=I==="Script"?"Script":I==="LocalScript"?"LocalScript":"ModuleScript",rt={id:H,name:V,kind:I,source:I==="ModuleScript"?"-- NEXORA ModuleScript\\nlocal module = {}\\n\\nreturn module":`-- NEXORA ${I}\\nprint("Hello from ${V}!")`};L(Tt=>[...Tt,rt]),y(Tt=>[...Tt,H]),P(H),O("script"),C(!1),W(`Created ${I}: ${V}`)},[W]),Ye=Xt.useCallback(I=>{y(H=>H.includes(I)?H:[...H,I]),P(I),O("script")},[]),Vt=Xt.useCallback(I=>{y(H=>{const V=H.filter(rt=>rt!==I);if(T===I){const rt=H.indexOf(I),Tt=V[Math.max(0,rt-1)]??V[0]??null;P(Tt)}return V})},[T]),We=Xt.useCallback(I=>{const H=U.current.find(rt=>rt.id===I);if(!H)return;const V=window.prompt("Rename script:",H.name);V!=null&&V.trim()&&L(rt=>rt.map(Tt=>Tt.id===I?{...Tt,name:V.trim()}:Tt))},[]),ne=Xt.useCallback((I,H)=>{L(V=>V.map(rt=>rt.id===I?{...rt,source:H}:rt))},[]);Xt.useEffect(()=>{try{const I=localStorage.getItem("nexora-project-autosave"),H=I?JSON.parse(I):{};localStorage.setItem("nexora-project-autosave",JSON.stringify({...H,format:"nexora-project",version:2,objects:_,scripts:b,openScriptTabs:S,activeScriptId:T}))}catch{}},[_,b,S,T]);const ee=b.find(I=>I.id===T)??null,z=Xt.useCallback(I=>{const H=E.current.map(rt=>rt.id===ht?{...rt,color:I}:rt);v(H),ct(H);const V=E.current.find(rt=>rt.id===ht);W(`Updated ${(V==null?void 0:V.name)??"object"} material color.`)},[ht,ct,W]),A=()=>{var I;(I=window.NexoraAndroid)!=null&&I.downloadUpdate?window.NexoraAndroid.downloadUpdate():W("APK update is available in the Android app only.")};Xt.useEffect(()=>{const I=o.current;if(!I)return;const H=()=>{const rt=I.clientWidth,Tt=I.clientHeight;if(!rt||!Tt)return;const lt=Math.min(rt/1280,Tt/800);I.style.setProperty("--nx-width",`${rt}px`),I.style.setProperty("--nx-height",`${Tt}px`),I.style.setProperty("--nx-scale",String(Math.max(.65,Math.min(1.25,lt))))},V=new ResizeObserver(H);return V.observe(I),H(),()=>V.disconnect()},[Oe]);const ot=_.find(I=>I.id===ht),Lt=Xt.useCallback((I,H=!1)=>{et(I),Et(V=>{if(!H)return new Set([I]);const rt=new Set(V);return rt.has(I)?(rt.delete(I),rt.size===0&&rt.add(I)):rt.add(I),rt})},[]),bt=Xt.useCallback(I=>{Ot(H=>{const V=new Set(H);return V.has(I)?V.delete(I):V.add(I),V})},[]),Pt=Xt.useCallback(I=>{at(I.id),Ct(I.name)},[]),Gt=Xt.useCallback(()=>{var H;if(!D)return;const I=Mt.trim();if(I){const V=E.current;if(((H=V.find(rt=>rt.id===D))==null?void 0:H.name)!==I){const rt=V.map(Tt=>Tt.id===D?{...Tt,name:I}:Tt);v(rt),ct(rt)}W(`Renamed object to ${I}`)}at(null)},[D,Mt,W,ct]),vt=Xt.useCallback(()=>{const I=_.find(Tt=>Tt.id===ht);if(!I)return;const H=`object-${Date.now()}-${Math.floor(Math.random()*1e3)}`,V={...I,id:H,name:`${I.name} Copy`,position:[I.position[0]+1.5,I.position[1],I.position[2]]},rt=[...E.current,V];v(rt),ct(rt),et(H),Et(new Set([H])),Ot(Tt=>new Set([...Tt,I.parentId])),W(`Duplicated ${I.name}`)},[_,ht,W,ct]),St=Xt.useCallback((I,H="workspace")=>{const V=`object-${Date.now()}-${Math.floor(Math.random()*1e3)}`,rt=_.filter(Ut=>Ut.type===I).length+1,Tt=_.find(Ut=>Ut.id===H),lt=Tt?[Tt.position[0],Tt.position[1]+1.5,Tt.position[2]]:[0,.5,0],Dt={id:V,name:I==="Cube"?"Part":`${I}${rt}`,type:I,position:lt,rotation:[0,0,0],scale:[1,1,1],color:"#3988d8",parentId:H},ae=[...E.current,Dt];v(ae),ct(ae),et(V),Et(new Set([V])),Ot(Ut=>new Set([...Ut,H])),W(`Inserted ${Dt.name}`)},[_,W,ct]),zt=Xt.useCallback(()=>{const I=_.filter(lt=>gt.has(lt.id)&&lt.id!=="base");if(!I.length){W("Baseplate cannot be deleted.");return}const H=new Set(I.map(lt=>lt.id)),V=E.current.filter(lt=>!H.has(lt.id)).map(lt=>H.has(lt.parentId)?{...lt,parentId:"workspace"}:lt);v(V),ct(V);const rt=_.find(lt=>!H.has(lt.id)),Tt=(rt==null?void 0:rt.id)??"";et(Tt),Et(Tt?new Set([Tt]):new Set),W(`Deleted ${I.length} object(s)`)},[_,gt,W,ct]),k=Xt.useCallback((I,H,V)=>{const rt=E.current.map(Tt=>{if(Tt.id!==ht)return Tt;const lt=[...Tt[I]];return lt[H]=V,{...Tt,[I]:lt}});v(rt),ct(rt)},[ht,ct]);if(Xt.useEffect(()=>{const I=H=>{const V=H.target,rt=V==null?void 0:V.tagName,Tt=rt==="INPUT"||rt==="TEXTAREA"||rt==="SELECT"||(V==null?void 0:V.isContentEditable);if((H.ctrlKey||H.metaKey)&&!H.altKey&&!Tt){const ae=H.key.toLowerCase();if(ae==="z"){H.preventDefault(),H.shiftKey?it():X();return}if(ae==="y"){H.preventDefault(),it();return}}if(H.ctrlKey||H.metaKey||H.altKey||Tt)return;const Dt={q:"Select",w:"Move",e:"Rotate",r:"Scale"}[H.key.toLowerCase()];Dt&&pe(Dt)};return window.addEventListener("keydown",I),()=>window.removeEventListener("keydown",I)},[X,it]),Xt.useEffect(()=>{const I=e.current;if(!I)return;const H=new k1;H.background=new Re("#9bd5f5"),H.fog=new Dm("#9bd5f5",85,180);const V=new ra(55,1,.1,1e3);V.position.set(8,7,10);const rt=new s2({antialias:!0});rt.setPixelRatio(Math.min(window.devicePixelRatio,2)),rt.shadowMap.enabled=!0,rt.shadowMap.type=pS,I.appendChild(rt.domElement);const Tt=new o2(V,rt.domElement);Tt.enableDamping=!0,Tt.target.set(0,0,0);const lt=new S2(V,rt.domElement);H.add(lt.getHelper()),lt.addEventListener("dragging-changed",be=>{if(Tt.enabled=!be.value,be.value){ct(E.current);return}const we=lt.object,ii=we==null?void 0:we.userData.id;if(!we||!ii)return;const Ui=[we.position.x,we.position.y,we.position.z],Oi=[we.rotation.x,we.rotation.y,we.rotation.z],Ua=[we.scale.x,we.scale.y,we.scale.z],yi=E.current.map(Oa=>Oa.id===ii?{...Oa,position:Ui,rotation:Oi,scale:Ua}:Oa);v(yi),ct(yi)});const Dt=()=>{const be=lt.object;if(!be)return;const we=be.userData.id;if(!we)return;const ii=[be.position.x,be.position.y,be.position.z],Ui=[be.rotation.x,be.rotation.y,be.rotation.z],Oi=[be.scale.x,be.scale.y,be.scale.z];v(Ua=>Ua.map(yi=>yi.id===we?{...yi,position:ii,rotation:Ui,scale:Oi}:yi))};lt.addEventListener("objectChange",Dt),s.current=lt,H.add(new rT(16777215,4542827,2));const ae=new cT(16777215,2.8);ae.position.set(5,12,7),ae.castShadow=!0,H.add(ae);const Ut=new Il,De=new Kt(new Om(.32,.65,4,10),new xp({color:"#2878d0",roughness:.7}));De.position.y=.82,De.castShadow=!0,Ut.add(De);const tn=new Kt(new Zl(.23,20,16),new xp({color:"#f0c9a4",roughness:.8}));tn.position.y=1.48,tn.castShadow=!0,Ut.add(tn),Ut.position.set(0,0,3),Ut.visible=!1,H.add(Ut),l.current=Ut;const $n=()=>{const be=I.clientWidth,we=I.clientHeight;!be||!we||(V.aspect=be/we,V.updateProjectionMatrix(),rt.setSize(be,we))};$n();const ca=new ResizeObserver($n);ca.observe(I);const fi=new JS,ua=new ce,ji=be=>{if(be.button!==0||lt.dragging)return;const we=rt.domElement.getBoundingClientRect();ua.x=(be.clientX-we.left)/we.width*2-1,ua.y=-((be.clientY-we.top)/we.height)*2+1,fi.setFromCamera(ua,V);const ii=fi.intersectObjects([...i.current.values()]);if(ii.length){const Ui=ii[0].object.userData.id;Ui&&Lt(Ui)}};rt.domElement.addEventListener("pointerdown",ji);let ss=0;const Zi=new fT,La=()=>{ss=requestAnimationFrame(La);const be=Math.min(Zi.getDelta(),.05);Ut.visible&&u.current&&(Ut.position.x+=h.current.x*5*be,Ut.position.z+=h.current.y*5*be,Ut.position.x=Pl.clamp(Ut.position.x,-15,15),Ut.position.z=Pl.clamp(Ut.position.z,-15,15)),Tt.update(),rt.render(H,V)};La();const rs={scene:H};return I.__nexoraScene=rs.scene,()=>{cancelAnimationFrame(ss),ca.disconnect(),rt.domElement.removeEventListener("pointerdown",ji),Tt.dispose(),lt.removeEventListener("objectChange",Dt),lt.detach(),lt.dispose(),s.current=null,l.current=null,i.current.forEach(be=>{be.geometry.dispose();const we=be.material;Array.isArray(we)?we.forEach(ii=>ii.dispose()):we.dispose()}),i.current.clear(),rt.dispose(),rt.domElement.remove()}},[Oe,Lt,ct]),Xt.useEffect(()=>{const I=e.current,H=I==null?void 0:I.__nexoraScene;if(!H)return;const V=new Set(_.map(lt=>lt.id));i.current.forEach((lt,Dt)=>{V.has(Dt)||(H.remove(lt),lt.geometry.dispose(),lt.material.dispose(),i.current.delete(Dt))}),_.forEach(lt=>{let Dt=i.current.get(lt.id);if(!Dt){let Ut;lt.type==="Sphere"?Ut=new Zl(.5,32,24):lt.type==="Cylinder"?Ut=new Qn(.5,.5,1,32):Ut=new bn(1,1,1),Dt=new Kt(Ut,new xp({color:lt.color,roughness:lt.id==="base"?.9:.65,metalness:lt.id==="base"?0:.1})),Dt.userData.id=lt.id,Dt.castShadow=!0,Dt.receiveShadow=!0,H.add(Dt),i.current.set(lt.id,Dt)}Dt.position.set(...lt.position),Dt.rotation.set(...lt.rotation),Dt.scale.set(...lt.scale);const ae=Dt.material;ae.color.set(lt.color),ae.emissive.set(lt.id===ht?"#173b62":"#000000")});const rt=s.current,Tt=i.current.get(ht);if(rt)if(Tt&&Ht!=="Select"){rt.attach(Tt);const lt=Ht==="Move"?"translate":Ht==="Rotate"?"rotate":"scale";rt.setMode(lt),rt.setSpace("world")}else rt.detach()},[_,ht,Ht]),Oe)return N.jsx(s3,{onComplete:()=>Pe(!1)});const yt=_.filter(I=>I.name.toLowerCase().includes(me.toLowerCase())),xt=(I,H=0)=>yt.filter(V=>V.parentId===I).map(V=>{const rt=_.some(Dt=>Dt.parentId===V.id),Tt=It.has(V.id),lt=gt.has(V.id);return N.jsxs("div",{className:"tree-node",children:[N.jsxs("div",{className:"tree-node-row",children:[N.jsx("button",{className:"tree-chevron",title:Tt?"Collapse":"Expand",onClick:()=>bt(V.id),children:rt?Tt?N.jsx(qu,{size:13}):N.jsx(cS,{size:13}):N.jsx("span",{className:"tree-chevron-spacer"})}),D===V.id?N.jsx("input",{className:"tree-rename-input",autoFocus:!0,value:Mt,onChange:Dt=>Ct(Dt.target.value),onBlur:Gt,onKeyDown:Dt=>{Dt.key==="Enter"&&Gt(),Dt.key==="Escape"&&at(null)}}):N.jsxs("button",{className:lt?"tree-item selected":"tree-item",style:{paddingLeft:`${Math.max(2,H*8)}px`},onClick:Dt=>Lt(V.id,Dt.ctrlKey||Dt.metaKey),onDoubleClick:()=>Pt(V),title:"Click to select · Double-click to rename · Ctrl-click for multi-select",children:[V.type==="Sphere"?N.jsx(gy,{size:14}):V.type==="Cylinder"?N.jsx(Sy,{size:14}):N.jsx(_m,{size:14}),N.jsx("span",{children:V.name})]}),N.jsx("button",{className:"tree-action",title:"Rename",onClick:()=>Pt(V),children:N.jsx(fS,{size:12})}),N.jsx("button",{className:"tree-action",title:"Duplicate",onClick:()=>{Lt(V.id),setTimeout(()=>{const Dt=`object-${Date.now()}-${Math.floor(Math.random()*1e3)}`,ae={...V,id:Dt,name:`${V.name} Copy`,position:[V.position[0]+1.5,V.position[1],V.position[2]]};ct(E.current),v(Ut=>[...Ut,ae]),Lt(Dt),W(`Duplicated ${V.name}`)},0)},children:N.jsx(uS,{size:12})}),N.jsx("button",{className:"tree-add",title:`Add child to ${V.name}`,onClick:()=>St("Cube",V.id),children:N.jsx(ju,{size:13})})]}),Tt&&xt(V.id,H+1)]},V.id)});return N.jsxs("main",{className:"studio",ref:o,children:[re&&N.jsxs("section",{className:"update-banner",role:"status","aria-live":"polite",children:[N.jsxs("div",{className:"update-banner-copy",children:[N.jsxs("strong",{children:["New Version Detected · v",re]}),N.jsx("span",{children:Xe}),N.jsx("div",{className:"update-progress-track",role:"progressbar","aria-label":"Update download progress","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Mn,children:N.jsx("div",{className:"update-progress-fill",style:{width:`${Mn}%`}})}),N.jsxs("small",{className:"update-progress-label",children:[Mn,"%"]})]}),N.jsx("button",{className:"update-now-button",onClick:A,disabled:["Downloading update","Validating APK","Opening Android installer"].includes(Xe),children:Xe==="Downloading update"?"Downloading...":Xe==="Validating APK"?"Verifying...":Xe==="Opening Android installer"?"Opening...":"Update now"})]}),N.jsxs("header",{className:"topbar",children:[N.jsx("div",{className:"brand",children:N.jsx("img",{className:"brand-logo",src:"./nexora-logo.png",alt:"NEXORA"})}),N.jsxs("div",{className:"project-name",children:[N.jsx("span",{children:"Workspace"}),N.jsx(qu,{size:14}),N.jsx("b",{children:"Untitled Project"})]}),N.jsxs("div",{className:"top-actions",children:[N.jsx("button",{className:"icon-button",title:"Save project",onClick:$,children:N.jsx(vm,{size:17})}),N.jsx("button",{className:"publish-button",onClick:()=>wt("Export"),children:"Export / Publish"})]})]}),N.jsxs("nav",{className:"ribbon",children:[N.jsx("div",{className:"ribbon-tabs",children:["Home","Model","Assets","Terrain","Script","Test","Animation","Audio","AI","Visual","Export"].map(I=>N.jsx("button",{className:ie===I?"ribbon-tab active":"ribbon-tab",onClick:()=>wt(I),children:I},I))}),N.jsxs("div",{className:"ribbon-tools",children:[N.jsxs("button",{className:"tool history-tool",title:"Undo (Ctrl+Z)",disabled:!Z,onClick:X,children:[N.jsx(a3,{size:16})," Undo"]}),N.jsxs("button",{className:"tool history-tool",title:"Redo (Ctrl+Y)",disabled:!q,onClick:it,children:[N.jsx(J2,{size:16})," Redo"]}),N.jsx("div",{className:"ribbon-divider"}),N.jsxs("button",{title:"Select (Q)",onClick:()=>pe("Select"),className:Ht==="Select"?"tool active":"tool",children:[N.jsx(j2,{size:16})," Select ",N.jsx("kbd",{children:"Q"})]}),N.jsxs("button",{title:"Move (W)",onClick:()=>pe("Move"),className:Ht==="Move"?"tool active":"tool",children:[N.jsx(Z2,{size:16})," Move ",N.jsx("kbd",{children:"W"})]}),N.jsxs("button",{title:"Rotate (E)",onClick:()=>pe("Rotate"),className:Ht==="Rotate"?"tool active":"tool",children:[N.jsx($2,{size:16})," Rotate ",N.jsx("kbd",{children:"E"})]}),N.jsxs("button",{title:"Scale (R)",onClick:()=>pe("Scale"),className:Ht==="Scale"?"tool active":"tool",children:[N.jsx(W2,{size:16})," Scale ",N.jsx("kbd",{children:"R"})]}),N.jsx("div",{className:"ribbon-divider"}),N.jsxs("button",{className:d?"tool active":"tool",onClick:()=>{const I=!d;u.current=I,p(I),h.current={x:0,y:0},x({x:0,y:0}),l.current&&(l.current.visible=I),W(I?"Play mode started. Use the mobile joystick.":"Play mode stopped.")},children:[N.jsx(Q2,{size:16})," ",d?"Stop":"Play"]})]})]}),N.jsxs("section",{className:"workspace",children:[N.jsxs("aside",{className:"toolbox panel",children:[N.jsxs("div",{className:"panel-heading",children:[N.jsxs("span",{children:[N.jsx(X2,{size:15})," TOOLBOX"]}),N.jsx("button",{className:"subtle-icon",children:N.jsx(qu,{size:14})})]}),N.jsxs("div",{className:"search-box",children:[N.jsx(t3,{size:14}),N.jsx("input",{placeholder:"Search objects...",value:me,onChange:I=>rn(I.target.value)})]}),N.jsx("div",{className:"toolbox-section",children:ie==="Home"||ie==="Model"?"ASSET LIBRARY":ie.toUpperCase()}),N.jsx(o3,{tab:ie,objects:_,selected:ot,onAdd:I=>St(I),onColor:z,onLog:W,onSave:$,onExport:zn}),N.jsxs("div",{className:"toolbox-footer",children:["NEXORA STUDIO",N.jsx("br",{}),N.jsx("span",{children:"Integrated creation workspace"})]})]}),N.jsxs("section",{className:"center-column",children:[N.jsxs("div",{className:"center-mode-bar",children:[N.jsx("button",{className:F==="viewport"?"center-mode-button active":"center-mode-button",onClick:()=>O("viewport"),children:"3D Viewport"}),N.jsx("button",{className:F==="script"?"center-mode-button active":"center-mode-button",onClick:()=>O("script"),disabled:!ee,children:"Script Editor"}),N.jsx("button",{className:F==="split"?"center-mode-button active":"center-mode-button",onClick:()=>O("split"),disabled:!ee,children:"Split View"})]}),N.jsxs("div",{className:`center-workspace center-workspace-${F}`,children:[N.jsxs("div",{className:"viewport-panel panel",children:[N.jsxs("div",{className:"viewport-heading",children:[N.jsxs("div",{children:[N.jsx(G2,{size:15}),N.jsx("b",{children:"3D VIEWPORT"}),N.jsx("span",{className:"live-dot"})]}),N.jsxs("span",{className:"viewport-mode",children:["Perspective · ",Ht]})]}),N.jsxs("div",{className:"viewport",ref:e,children:[N.jsx("div",{className:"viewport-label",children:"NEXORA SCENE"}),N.jsx("div",{className:"viewport-controls",children:d?"Joystick: Move character · Stop to edit":"Left click: Select · Drag: Orbit · Scroll: Zoom"}),d&&N.jsx("div",{className:"mobile-joystick",onPointerDown:I=>{I.currentTarget.setPointerCapture(I.pointerId);const H=I.currentTarget.getBoundingClientRect(),V=(I.clientX-H.left-H.width/2)/(H.width*.34),rt=(I.clientY-H.top-H.height/2)/(H.height*.34),Tt=Math.max(1,Math.hypot(V,rt)),lt={x:V/Tt,y:rt/Tt};h.current=lt,x({x:lt.x*25,y:lt.y*25})},onPointerMove:I=>{if(!I.currentTarget.hasPointerCapture(I.pointerId))return;const H=I.currentTarget.getBoundingClientRect(),V=(I.clientX-H.left-H.width/2)/(H.width*.34),rt=(I.clientY-H.top-H.height/2)/(H.height*.34),Tt=Math.max(1,Math.hypot(V,rt)),lt={x:V/Tt,y:rt/Tt};h.current=lt,x({x:lt.x*25,y:lt.y*25})},onPointerUp:I=>{I.currentTarget.releasePointerCapture(I.pointerId),h.current={x:0,y:0},x({x:0,y:0})},onPointerCancel:()=>{h.current={x:0,y:0},x({x:0,y:0})},children:N.jsx("div",{className:"mobile-joystick-knob",style:{transform:`translate(${m.x}px, ${m.y}px)`}})})]}),N.jsxs("div",{className:"viewport-footer",children:[N.jsxs("span",{children:[N.jsx("span",{className:"status-dot"})," Ready"]}),N.jsxs("span",{children:["Objects: ",_.length]}),N.jsx("span",{children:"Renderer: WebGL"})]})]}),N.jsxs("section",{className:"script-editor-panel panel",children:[N.jsxs("div",{className:"script-editor-heading",children:[N.jsxs("span",{children:[N.jsx(Ul,{size:14})," SCRIPT EDITOR"]}),N.jsx("span",{className:"script-editor-status",children:ee?ee.kind:"No script open"})]}),S.length>0&&N.jsx("div",{className:"script-tabs",children:S.map(I=>{const H=b.find(V=>V.id===I);return H?N.jsxs("div",{className:T===I?"script-tab active":"script-tab",children:[N.jsxs("button",{onClick:()=>{P(I),O("script")},children:[N.jsx(Ul,{size:12}),N.jsx("span",{children:H.name})]}),N.jsx("button",{className:"script-tab-close",title:"Close tab (does not delete script)",onClick:()=>Vt(I),children:"×"})]},I):null})}),ee?N.jsxs("div",{className:"script-editor-body",children:[N.jsx("div",{className:"script-line-numbers","aria-hidden":"true",children:ee.source.split(`
`).map((I,H)=>N.jsx("span",{children:H+1},H))}),N.jsx("textarea",{className:"script-code-input","aria-label":`${ee.name} source code`,spellCheck:!1,autoCapitalize:"off",autoCorrect:"off",value:ee.source,onChange:I=>ne(ee.id,I.target.value),onKeyDown:I=>{var H;if(I.key==="Tab"){I.preventDefault();const V=I.currentTarget,rt=V.selectionStart,Tt=V.selectionEnd,lt=V.value;ne(ee.id,lt.slice(0,rt)+"  "+lt.slice(Tt)),requestAnimationFrame(()=>{V.selectionStart=V.selectionEnd=rt+2})}if(I.key==="Enter"){const V=I.currentTarget,rt=V.selectionStart,Tt=V.value.lastIndexOf(`
`,rt-1)+1,lt=((H=V.value.slice(Tt,rt).match(/^\s*/))==null?void 0:H[0])??"";if(lt){I.preventDefault();const Dt=V.value;ne(ee.id,Dt.slice(0,rt)+`
`+lt+Dt.slice(V.selectionEnd)),requestAnimationFrame(()=>{V.selectionStart=V.selectionEnd=rt+1+lt.length})}}}})]}):N.jsx("div",{className:"script-editor-empty",children:"Select a script in Explorer or create a new Script, LocalScript, or ModuleScript."}),N.jsxs("div",{className:"script-editor-footer",children:[N.jsx("span",{children:ee?`${ee.source.split(`
`).length} lines`:"Ready"}),N.jsx("span",{children:"Luau · Local editing"})]})]})]}),N.jsxs("div",{className:"output-panel panel",children:[N.jsxs("div",{className:"panel-heading",children:[N.jsxs("span",{children:[N.jsx(i3,{size:15})," OUTPUT"]}),N.jsx("button",{className:"clear-button",onClick:()=>qt([]),children:"Clear"})]}),N.jsx("div",{className:"output-lines",children:Nt.map((I,H)=>N.jsxs("div",{className:"output-line",children:[N.jsx("span",{children:String(H+1).padStart(2,"0")}),I]},`${H}-${I}`))})]})]}),N.jsxs("aside",{className:"right-column",children:[N.jsxs("section",{className:"explorer-panel panel",children:[N.jsxs("div",{className:"panel-heading",children:[N.jsxs("span",{children:[N.jsx(Y2,{size:15})," EXPLORER"]}),N.jsx("button",{className:"subtle-icon",onClick:()=>St("Cube"),children:N.jsx(ju,{size:15})})]}),N.jsxs("div",{className:"explorer-tree",children:[N.jsxs("div",{className:"tree-root",children:[N.jsxs("span",{children:[N.jsx("button",{className:"tree-chevron",onClick:()=>bt("workspace"),title:"Toggle Workspace",children:It.has("workspace")?N.jsx(qu,{size:14}):N.jsx(cS,{size:14})}),N.jsx(k2,{size:15})," Workspace"]}),N.jsx("button",{className:"tree-add",title:"Add Part to Workspace",onClick:()=>St("Cube","workspace"),children:N.jsx(ju,{size:14})})]}),It.has("workspace")&&xt("workspace"),N.jsxs("div",{className:"script-explorer-heading",children:[N.jsxs("span",{children:[N.jsx(Ul,{size:13})," SCRIPTS"]}),N.jsxs("div",{className:"script-add-menu-wrap",children:[N.jsx("button",{className:"script-add-plus",title:"Create a script","aria-expanded":M,onClick:()=>C(I=>!I),children:N.jsx(ju,{size:14})}),M&&N.jsxs("div",{className:"script-add-menu",children:[N.jsx("button",{onClick:()=>Fe("Script"),children:"＋ Script"}),N.jsx("button",{onClick:()=>Fe("LocalScript"),children:"＋ LocalScript"}),N.jsx("button",{onClick:()=>Fe("ModuleScript"),children:"＋ ModuleScript"})]})]})]}),N.jsx("div",{className:"script-explorer-list",children:b.map(I=>N.jsxs("button",{onClick:()=>Ye(I.id),onDoubleClick:()=>We(I.id),title:"Click to open · Double-click to rename",children:[N.jsx(Ul,{size:13})," ",I.name]},I.id))}),N.jsxs("div",{className:"explorer-actions",children:[N.jsxs("button",{onClick:vt,disabled:!ot,children:[" ",N.jsx(uS,{size:12})," Duplicate"]}),N.jsxs("button",{onClick:()=>ot&&Pt(ot),disabled:!ot,children:[N.jsx(fS,{size:12})," Rename"]}),N.jsxs("button",{onClick:zt,disabled:!gt.size,children:[N.jsx(hS,{size:12})," Delete"]})]})]})]}),N.jsxs("section",{className:"properties-panel panel",children:[N.jsx("div",{className:"panel-heading",children:N.jsxs("span",{children:[N.jsx(e3,{size:15})," PROPERTIES"]})}),ot?N.jsxs("div",{className:"properties-content",children:[N.jsxs("div",{className:"selected-object",children:[N.jsx(_m,{size:20}),N.jsxs("div",{children:[N.jsx("b",{children:ot.name}),N.jsx("small",{children:ot.type})]})]}),N.jsxs("div",{className:"property-group",children:[N.jsx("div",{className:"property-title",children:"TRANSFORM"}),N.jsx("div",{className:"property-label",children:"Position"}),["X","Y","Z"].map((I,H)=>N.jsxs("label",{className:"property-row",children:[N.jsx("span",{children:I}),N.jsx("input",{type:"number",step:"0.1",value:ot.position[H],onChange:V=>k("position",H,Number(V.target.value))})]},`p-${I}`)),N.jsx("div",{className:"property-label",children:"Rotation (degrees)"}),["X","Y","Z"].map((I,H)=>N.jsxs("label",{className:"property-row",children:[N.jsx("span",{children:I}),N.jsx("input",{type:"number",step:"1",value:Number(Pl.radToDeg(ot.rotation[H]).toFixed(1)),onChange:V=>k("rotation",H,Pl.degToRad(Number(V.target.value)))})]},`r-${I}`)),N.jsx("div",{className:"property-label",children:"Scale"}),["X","Y","Z"].map((I,H)=>N.jsxs("label",{className:"property-row",children:[N.jsx("span",{children:I}),N.jsx("input",{type:"number",min:"0.1",step:"0.1",value:ot.scale[H],onChange:V=>k("scale",H,Math.max(.1,Number(V.target.value)))})]},`s-${I}`))]}),N.jsxs("button",{className:"delete-button",onClick:zt,children:[N.jsx(hS,{size:15})," Delete Object"]})]}):N.jsx("div",{className:"empty-properties",children:"Select an object to edit its properties."})]})]})]}),N.jsxs("footer",{className:"statusbar",children:[N.jsxs("span",{children:[N.jsx("span",{className:"status-dot"})," NEXORA Studio v1.1.0"]}),N.jsxs("span",{children:[N.jsx(Ul,{size:13})," React + Three.js"]}),N.jsx("span",{children:"Ready"})]})]})}Lb.createRoot(document.getElementById("root")).render(N.jsx(Xt.StrictMode,{children:N.jsx(l3,{})}));
