// stadiums: built from plugins-src/stadiums of haxballcito 2.2.0 (npm run build:plugins). Edit the sources, not this file.
const __reactCopy = () => { var copy=(()=>{var Um=Object.create;var mn=Object.defineProperty;var Hm=Object.getOwnPropertyDescriptor;var Nm=Object.getOwnPropertyNames;var pm=Object.getPrototypeOf,qm=Object.prototype.hasOwnProperty;var Wl=(l,t)=>()=>{try{return t||l((t={exports:{}}).exports,t),t.exports}catch(u){throw t=0,u}},Rm=(l,t)=>{for(var u in t)mn(l,u,{get:t[u],enumerable:!0})},Ri=(l,t,u,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of Nm(t))!qm.call(l,n)&&n!==u&&mn(l,n,{get:()=>t[n],enumerable:!(a=Hm(t,n))||a.enumerable});return l};var dn=(l,t,u)=>(u=l!=null?Um(pm(l)):{},Ri(t||!l||!l.__esModule?mn(u,"default",{value:l,enumerable:!0}):u,l)),Ym=l=>Ri(mn({},"__esModule",{value:!0}),l);var Li=Wl(_=>{"use strict";var we=Symbol.for("react.transitional.element"),Bm=Symbol.for("react.portal"),Cm=Symbol.for("react.fragment"),Gm=Symbol.for("react.strict_mode"),Xm=Symbol.for("react.profiler"),Qm=Symbol.for("react.consumer"),jm=Symbol.for("react.context"),Zm=Symbol.for("react.forward_ref"),Vm=Symbol.for("react.suspense"),xm=Symbol.for("react.memo"),Xi=Symbol.for("react.lazy"),Lm=Symbol.for("react.activity"),Yi=Symbol.iterator;function Km(l){return l===null||typeof l!="object"?null:(l=Yi&&l[Yi]||l["@@iterator"],typeof l=="function"?l:null)}var Qi={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ji=Object.assign,Zi={};function bu(l,t,u){this.props=l,this.context=t,this.refs=Zi,this.updater=u||Qi}bu.prototype.isReactComponent={};bu.prototype.setState=function(l,t){if(typeof l!="object"&&typeof l!="function"&&l!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,l,t,"setState")};bu.prototype.forceUpdate=function(l){this.updater.enqueueForceUpdate(this,l,"forceUpdate")};function Vi(){}Vi.prototype=bu.prototype;function We(l,t,u){this.props=l,this.context=t,this.refs=Zi,this.updater=u||Qi}var $e=We.prototype=new Vi;$e.constructor=We;ji($e,bu.prototype);$e.isPureReactComponent=!0;var Bi=Array.isArray;function re(){}var L={H:null,A:null,T:null,S:null},xi=Object.prototype.hasOwnProperty;function Fe(l,t,u){var a=u.ref;return{$$typeof:we,type:l,key:t,ref:a!==void 0?a:null,props:u}}function Jm(l,t){return Fe(l.type,t,l.props)}function ke(l){return typeof l=="object"&&l!==null&&l.$$typeof===we}function rm(l){var t={"=":"=0",":":"=2"};return"$"+l.replace(/[=:]/g,function(u){return t[u]})}var Ci=/\/+/g;function Je(l,t){return typeof l=="object"&&l!==null&&l.key!=null?rm(""+l.key):t.toString(36)}function wm(l){switch(l.status){case"fulfilled":return l.value;case"rejected":throw l.reason;default:switch(typeof l.status=="string"?l.then(re,re):(l.status="pending",l.then(function(t){l.status==="pending"&&(l.status="fulfilled",l.value=t)},function(t){l.status==="pending"&&(l.status="rejected",l.reason=t)})),l.status){case"fulfilled":return l.value;case"rejected":throw l.reason}}throw l}function su(l,t,u,a,n){var e=typeof l;(e==="undefined"||e==="boolean")&&(l=null);var f=!1;if(l===null)f=!0;else switch(e){case"bigint":case"string":case"number":f=!0;break;case"object":switch(l.$$typeof){case we:case Bm:f=!0;break;case Xi:return f=l._init,su(f(l._payload),t,u,a,n)}}if(f)return n=n(l),f=a===""?"."+Je(l,0):a,Bi(n)?(u="",f!=null&&(u=f.replace(Ci,"$&/")+"/"),su(n,t,u,"",function(m){return m})):n!=null&&(ke(n)&&(n=Jm(n,u+(n.key==null||l&&l.key===n.key?"":(""+n.key).replace(Ci,"$&/")+"/")+f)),t.push(n)),1;f=0;var c=a===""?".":a+":";if(Bi(l))for(var i=0;i<l.length;i++)a=l[i],e=c+Je(a,i),f+=su(a,t,u,e,n);else if(i=Km(l),typeof i=="function")for(l=i.call(l),i=0;!(a=l.next()).done;)a=a.value,e=c+Je(a,i++),f+=su(a,t,u,e,n);else if(e==="object"){if(typeof l.then=="function")return su(wm(l),t,u,a,n);throw t=String(l),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(l).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return f}function hn(l,t,u){if(l==null)return l;var a=[],n=0;return su(l,a,"","",function(e){return t.call(u,e,n++)}),a}function Wm(l){if(l._status===-1){var t=l._result;t=t(),t.then(function(u){(l._status===0||l._status===-1)&&(l._status=1,l._result=u)},function(u){(l._status===0||l._status===-1)&&(l._status=2,l._result=u)}),l._status===-1&&(l._status=0,l._result=t)}if(l._status===1)return l._result.default;throw l._result}var Gi=typeof reportError=="function"?reportError:function(l){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof l=="object"&&l!==null&&typeof l.message=="string"?String(l.message):String(l),error:l});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",l);return}console.error(l)},$m={map:hn,forEach:function(l,t,u){hn(l,function(){t.apply(this,arguments)},u)},count:function(l){var t=0;return hn(l,function(){t++}),t},toArray:function(l){return hn(l,function(t){return t})||[]},only:function(l){if(!ke(l))throw Error("React.Children.only expected to receive a single React element child.");return l}};_.Activity=Lm;_.Children=$m;_.Component=bu;_.Fragment=Cm;_.Profiler=Xm;_.PureComponent=We;_.StrictMode=Gm;_.Suspense=Vm;_.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=L;_.__COMPILER_RUNTIME={__proto__:null,c:function(l){return L.H.useMemoCache(l)}};_.cache=function(l){return function(){return l.apply(null,arguments)}};_.cacheSignal=function(){return null};_.cloneElement=function(l,t,u){if(l==null)throw Error("The argument must be a React element, but you passed "+l+".");var a=ji({},l.props),n=l.key;if(t!=null)for(e in t.key!==void 0&&(n=""+t.key),t)!xi.call(t,e)||e==="key"||e==="__self"||e==="__source"||e==="ref"&&t.ref===void 0||(a[e]=t[e]);var e=arguments.length-2;if(e===1)a.children=u;else if(1<e){for(var f=Array(e),c=0;c<e;c++)f[c]=arguments[c+2];a.children=f}return Fe(l.type,n,a)};_.createContext=function(l){return l={$$typeof:jm,_currentValue:l,_currentValue2:l,_threadCount:0,Provider:null,Consumer:null},l.Provider=l,l.Consumer={$$typeof:Qm,_context:l},l};_.createElement=function(l,t,u){var a,n={},e=null;if(t!=null)for(a in t.key!==void 0&&(e=""+t.key),t)xi.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(n[a]=t[a]);var f=arguments.length-2;if(f===1)n.children=u;else if(1<f){for(var c=Array(f),i=0;i<f;i++)c[i]=arguments[i+2];n.children=c}if(l&&l.defaultProps)for(a in f=l.defaultProps,f)n[a]===void 0&&(n[a]=f[a]);return Fe(l,e,n)};_.createRef=function(){return{current:null}};_.forwardRef=function(l){return{$$typeof:Zm,render:l}};_.isValidElement=ke;_.lazy=function(l){return{$$typeof:Xi,_payload:{_status:-1,_result:l},_init:Wm}};_.memo=function(l,t){return{$$typeof:xm,type:l,compare:t===void 0?null:t}};_.startTransition=function(l){var t=L.T,u={};L.T=u;try{var a=l(),n=L.S;n!==null&&n(u,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(re,Gi)}catch(e){Gi(e)}finally{t!==null&&u.types!==null&&(t.types=u.types),L.T=t}};_.unstable_useCacheRefresh=function(){return L.H.useCacheRefresh()};_.use=function(l){return L.H.use(l)};_.useActionState=function(l,t,u){return L.H.useActionState(l,t,u)};_.useCallback=function(l,t){return L.H.useCallback(l,t)};_.useContext=function(l){return L.H.useContext(l)};_.useDebugValue=function(){};_.useDeferredValue=function(l,t){return L.H.useDeferredValue(l,t)};_.useEffect=function(l,t){return L.H.useEffect(l,t)};_.useEffectEvent=function(l){return L.H.useEffectEvent(l)};_.useId=function(){return L.H.useId()};_.useImperativeHandle=function(l,t,u){return L.H.useImperativeHandle(l,t,u)};_.useInsertionEffect=function(l,t){return L.H.useInsertionEffect(l,t)};_.useLayoutEffect=function(l,t){return L.H.useLayoutEffect(l,t)};_.useMemo=function(l,t){return L.H.useMemo(l,t)};_.useOptimistic=function(l,t){return L.H.useOptimistic(l,t)};_.useReducer=function(l,t,u){return L.H.useReducer(l,t,u)};_.useRef=function(l){return L.H.useRef(l)};_.useState=function(l){return L.H.useState(l)};_.useSyncExternalStore=function(l,t,u){return L.H.useSyncExternalStore(l,t,u)};_.useTransition=function(){return L.H.useTransition()};_.version="19.2.4"});var Sn=Wl((C2,Ki)=>{"use strict";Ki.exports=Li()});var ri=Wl(gl=>{"use strict";var Fm=Sn();function Ji(l){var t="https://react.dev/errors/"+l;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var u=2;u<arguments.length;u++)t+="&args[]="+encodeURIComponent(arguments[u])}return"Minified React error #"+l+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ot(){}var Sl={d:{f:Ot,r:function(){throw Error(Ji(522))},D:Ot,C:Ot,L:Ot,m:Ot,X:Ot,S:Ot,M:Ot},p:0,findDOMNode:null},km=Symbol.for("react.portal");function Im(l,t,u){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:km,key:a==null?null:""+a,children:l,containerInfo:t,implementation:u}}var ya=Fm.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function gn(l,t){if(l==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}gl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Sl;gl.createPortal=function(l,t){var u=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Ji(299));return Im(l,t,null,u)};gl.flushSync=function(l){var t=ya.T,u=Sl.p;try{if(ya.T=null,Sl.p=2,l)return l()}finally{ya.T=t,Sl.p=u,Sl.d.f()}};gl.preconnect=function(l,t){typeof l=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Sl.d.C(l,t))};gl.prefetchDNS=function(l){typeof l=="string"&&Sl.d.D(l)};gl.preinit=function(l,t){if(typeof l=="string"&&t&&typeof t.as=="string"){var u=t.as,a=gn(u,t.crossOrigin),n=typeof t.integrity=="string"?t.integrity:void 0,e=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;u==="style"?Sl.d.S(l,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:n,fetchPriority:e}):u==="script"&&Sl.d.X(l,{crossOrigin:a,integrity:n,fetchPriority:e,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};gl.preinitModule=function(l,t){if(typeof l=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var u=gn(t.as,t.crossOrigin);Sl.d.M(l,{crossOrigin:u,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&Sl.d.M(l)};gl.preload=function(l,t){if(typeof l=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var u=t.as,a=gn(u,t.crossOrigin);Sl.d.L(l,u,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};gl.preloadModule=function(l,t){if(typeof l=="string")if(t){var u=gn(t.as,t.crossOrigin);Sl.d.m(l,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:u,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else Sl.d.m(l)};gl.requestFormReset=function(l){Sl.d.r(l)};gl.unstable_batchedUpdates=function(l,t){return l(t)};gl.useFormState=function(l,t,u){return ya.H.useFormState(l,t,u)};gl.useFormStatus=function(){return ya.H.useHostTransitionStatus()};gl.version="19.2.4"});var Ie=Wl((X2,Wi)=>{"use strict";function wi(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(wi)}catch(l){console.error(l)}}wi(),Wi.exports=ri()});var n0=Wl(w=>{"use strict";function uf(l,t){var u=l.length;l.push(t);l:for(;0<u;){var a=u-1>>>1,n=l[a];if(0<on(n,t))l[a]=t,l[u]=n,u=a;else break l}}function $l(l){return l.length===0?null:l[0]}function bn(l){if(l.length===0)return null;var t=l[0],u=l.pop();if(u!==t){l[0]=u;l:for(var a=0,n=l.length,e=n>>>1;a<e;){var f=2*(a+1)-1,c=l[f],i=f+1,m=l[i];if(0>on(c,u))i<n&&0>on(m,c)?(l[a]=m,l[i]=u,a=i):(l[a]=c,l[f]=u,a=f);else if(i<n&&0>on(m,u))l[a]=m,l[i]=u,a=i;else break l}}return t}function on(l,t){var u=l.sortIndex-t.sortIndex;return u!==0?u:l.id-t.id}w.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?($i=performance,w.unstable_now=function(){return $i.now()}):(Pe=Date,Fi=Pe.now(),w.unstable_now=function(){return Pe.now()-Fi});var $i,Pe,Fi,ut=[],_t=[],Pm=1,Bl=null,hl=3,af=!1,va=!1,ma=!1,nf=!1,Pi=typeof setTimeout=="function"?setTimeout:null,l0=typeof clearTimeout=="function"?clearTimeout:null,ki=typeof setImmediate<"u"?setImmediate:null;function sn(l){for(var t=$l(_t);t!==null;){if(t.callback===null)bn(_t);else if(t.startTime<=l)bn(_t),t.sortIndex=t.expirationTime,uf(ut,t);else break;t=$l(_t)}}function ef(l){if(ma=!1,sn(l),!va)if($l(ut)!==null)va=!0,Eu||(Eu=!0,zu());else{var t=$l(_t);t!==null&&ff(ef,t.startTime-l)}}var Eu=!1,da=-1,t0=5,u0=-1;function a0(){return nf?!0:!(w.unstable_now()-u0<t0)}function lf(){if(nf=!1,Eu){var l=w.unstable_now();u0=l;var t=!0;try{l:{va=!1,ma&&(ma=!1,l0(da),da=-1),af=!0;var u=hl;try{t:{for(sn(l),Bl=$l(ut);Bl!==null&&!(Bl.expirationTime>l&&a0());){var a=Bl.callback;if(typeof a=="function"){Bl.callback=null,hl=Bl.priorityLevel;var n=a(Bl.expirationTime<=l);if(l=w.unstable_now(),typeof n=="function"){Bl.callback=n,sn(l),t=!0;break t}Bl===$l(ut)&&bn(ut),sn(l)}else bn(ut);Bl=$l(ut)}if(Bl!==null)t=!0;else{var e=$l(_t);e!==null&&ff(ef,e.startTime-l),t=!1}}break l}finally{Bl=null,hl=u,af=!1}t=void 0}}finally{t?zu():Eu=!1}}}var zu;typeof ki=="function"?zu=function(){ki(lf)}:typeof MessageChannel<"u"?(tf=new MessageChannel,Ii=tf.port2,tf.port1.onmessage=lf,zu=function(){Ii.postMessage(null)}):zu=function(){Pi(lf,0)};var tf,Ii;function ff(l,t){da=Pi(function(){l(w.unstable_now())},t)}w.unstable_IdlePriority=5;w.unstable_ImmediatePriority=1;w.unstable_LowPriority=4;w.unstable_NormalPriority=3;w.unstable_Profiling=null;w.unstable_UserBlockingPriority=2;w.unstable_cancelCallback=function(l){l.callback=null};w.unstable_forceFrameRate=function(l){0>l||125<l?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):t0=0<l?Math.floor(1e3/l):5};w.unstable_getCurrentPriorityLevel=function(){return hl};w.unstable_next=function(l){switch(hl){case 1:case 2:case 3:var t=3;break;default:t=hl}var u=hl;hl=t;try{return l()}finally{hl=u}};w.unstable_requestPaint=function(){nf=!0};w.unstable_runWithPriority=function(l,t){switch(l){case 1:case 2:case 3:case 4:case 5:break;default:l=3}var u=hl;hl=l;try{return t()}finally{hl=u}};w.unstable_scheduleCallback=function(l,t,u){var a=w.unstable_now();switch(typeof u=="object"&&u!==null?(u=u.delay,u=typeof u=="number"&&0<u?a+u:a):u=a,l){case 1:var n=-1;break;case 2:n=250;break;case 5:n=1073741823;break;case 4:n=1e4;break;default:n=5e3}return n=u+n,l={id:Pm++,callback:t,priorityLevel:l,startTime:u,expirationTime:n,sortIndex:-1},u>a?(l.sortIndex=u,uf(_t,l),$l(ut)===null&&l===$l(_t)&&(ma?(l0(da),da=-1):ma=!0,ff(ef,u-a))):(l.sortIndex=n,uf(ut,l),va||af||(va=!0,Eu||(Eu=!0,zu()))),l};w.unstable_shouldYield=a0;w.unstable_wrapCallback=function(l){var t=hl;return function(){var u=hl;hl=t;try{return l.apply(this,arguments)}finally{hl=u}}}});var f0=Wl((j2,e0)=>{"use strict";e0.exports=n0()});var bm=Wl(Le=>{"use strict";var nl=f0(),R1=Sn(),ld=Ie();function b(l){var t="https://react.dev/errors/"+l;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var u=2;u<arguments.length;u++)t+="&args[]="+encodeURIComponent(arguments[u])}return"Minified React error #"+l+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Y1(l){return!(!l||l.nodeType!==1&&l.nodeType!==9&&l.nodeType!==11)}function Ia(l){var t=l,u=l;if(l.alternate)for(;t.return;)t=t.return;else{l=t;do t=l,(t.flags&4098)!==0&&(u=t.return),l=t.return;while(l)}return t.tag===3?u:null}function B1(l){if(l.tag===13){var t=l.memoizedState;if(t===null&&(l=l.alternate,l!==null&&(t=l.memoizedState)),t!==null)return t.dehydrated}return null}function C1(l){if(l.tag===31){var t=l.memoizedState;if(t===null&&(l=l.alternate,l!==null&&(t=l.memoizedState)),t!==null)return t.dehydrated}return null}function c0(l){if(Ia(l)!==l)throw Error(b(188))}function td(l){var t=l.alternate;if(!t){if(t=Ia(l),t===null)throw Error(b(188));return t!==l?null:l}for(var u=l,a=t;;){var n=u.return;if(n===null)break;var e=n.alternate;if(e===null){if(a=n.return,a!==null){u=a;continue}break}if(n.child===e.child){for(e=n.child;e;){if(e===u)return c0(n),l;if(e===a)return c0(n),t;e=e.sibling}throw Error(b(188))}if(u.return!==a.return)u=n,a=e;else{for(var f=!1,c=n.child;c;){if(c===u){f=!0,u=n,a=e;break}if(c===a){f=!0,a=n,u=e;break}c=c.sibling}if(!f){for(c=e.child;c;){if(c===u){f=!0,u=e,a=n;break}if(c===a){f=!0,a=e,u=n;break}c=c.sibling}if(!f)throw Error(b(189))}}if(u.alternate!==a)throw Error(b(190))}if(u.tag!==3)throw Error(b(188));return u.stateNode.current===u?l:t}function G1(l){var t=l.tag;if(t===5||t===26||t===27||t===6)return l;for(l=l.child;l!==null;){if(t=G1(l),t!==null)return t;l=l.sibling}return null}var r=Object.assign,ud=Symbol.for("react.element"),zn=Symbol.for("react.transitional.element"),Ea=Symbol.for("react.portal"),Du=Symbol.for("react.fragment"),X1=Symbol.for("react.strict_mode"),Vf=Symbol.for("react.profiler"),Q1=Symbol.for("react.consumer"),vt=Symbol.for("react.context"),Gc=Symbol.for("react.forward_ref"),xf=Symbol.for("react.suspense"),Lf=Symbol.for("react.suspense_list"),Xc=Symbol.for("react.memo"),Mt=Symbol.for("react.lazy"),Kf=Symbol.for("react.activity"),ad=Symbol.for("react.memo_cache_sentinel"),i0=Symbol.iterator;function ha(l){return l===null||typeof l!="object"?null:(l=i0&&l[i0]||l["@@iterator"],typeof l=="function"?l:null)}var nd=Symbol.for("react.client.reference");function Jf(l){if(l==null)return null;if(typeof l=="function")return l.$$typeof===nd?null:l.displayName||l.name||null;if(typeof l=="string")return l;switch(l){case Du:return"Fragment";case Vf:return"Profiler";case X1:return"StrictMode";case xf:return"Suspense";case Lf:return"SuspenseList";case Kf:return"Activity"}if(typeof l=="object")switch(l.$$typeof){case Ea:return"Portal";case vt:return l.displayName||"Context";case Q1:return(l._context.displayName||"Context")+".Consumer";case Gc:var t=l.render;return l=l.displayName,l||(l=t.displayName||t.name||"",l=l!==""?"ForwardRef("+l+")":"ForwardRef"),l;case Xc:return t=l.displayName||null,t!==null?t:Jf(l.type)||"Memo";case Mt:t=l._payload,l=l._init;try{return Jf(l(t))}catch{}}return null}var Ta=Array.isArray,O=R1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,C=ld.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,uu={pending:!1,data:null,method:null,action:null},rf=[],Uu=-1;function lt(l){return{current:l}}function cl(l){0>Uu||(l.current=rf[Uu],rf[Uu]=null,Uu--)}function x(l,t){Uu++,rf[Uu]=l.current,l.current=t}var Pl=lt(null),Qa=lt(null),Gt=lt(null),In=lt(null);function Pn(l,t){switch(x(Gt,t),x(Qa,l),x(Pl,null),t.nodeType){case 9:case 11:l=(l=t.documentElement)&&(l=l.namespaceURI)?g1(l):0;break;default:if(l=t.tagName,t=t.namespaceURI)t=g1(t),l=nm(t,l);else switch(l){case"svg":l=1;break;case"math":l=2;break;default:l=0}}cl(Pl),x(Pl,l)}function Ju(){cl(Pl),cl(Qa),cl(Gt)}function wf(l){l.memoizedState!==null&&x(In,l);var t=Pl.current,u=nm(t,l.type);t!==u&&(x(Qa,l),x(Pl,u))}function le(l){Qa.current===l&&(cl(Pl),cl(Qa)),In.current===l&&(cl(In),$a._currentValue=uu)}var cf,y0;function It(l){if(cf===void 0)try{throw Error()}catch(u){var t=u.stack.trim().match(/\n( *(at )?)/);cf=t&&t[1]||"",y0=-1<u.stack.indexOf(`
    at`)?" (<anonymous>)":-1<u.stack.indexOf("@")?"@unknown:0:0":""}return`
`+cf+l+y0}var yf=!1;function vf(l,t){if(!l||yf)return"";yf=!0;var u=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var s=function(){throw Error()};if(Object.defineProperty(s.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(s,[])}catch(S){var h=S}Reflect.construct(l,[],s)}else{try{s.call()}catch(S){h=S}l.call(s.prototype)}}else{try{throw Error()}catch(S){h=S}(s=l())&&typeof s.catch=="function"&&s.catch(function(){})}}catch(S){if(S&&h&&typeof S.stack=="string")return[S.stack,h.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var e=a.DetermineComponentFrameRoot(),f=e[0],c=e[1];if(f&&c){var i=f.split(`
`),m=c.split(`
`);for(n=a=0;a<i.length&&!i[a].includes("DetermineComponentFrameRoot");)a++;for(;n<m.length&&!m[n].includes("DetermineComponentFrameRoot");)n++;if(a===i.length||n===m.length)for(a=i.length-1,n=m.length-1;1<=a&&0<=n&&i[a]!==m[n];)n--;for(;1<=a&&0<=n;a--,n--)if(i[a]!==m[n]){if(a!==1||n!==1)do if(a--,n--,0>n||i[a]!==m[n]){var g=`
`+i[a].replace(" at new "," at ");return l.displayName&&g.includes("<anonymous>")&&(g=g.replace("<anonymous>",l.displayName)),g}while(1<=a&&0<=n);break}}}finally{yf=!1,Error.prepareStackTrace=u}return(u=l?l.displayName||l.name:"")?It(u):""}function ed(l,t){switch(l.tag){case 26:case 27:case 5:return It(l.type);case 16:return It("Lazy");case 13:return l.child!==t&&t!==null?It("Suspense Fallback"):It("Suspense");case 19:return It("SuspenseList");case 0:case 15:return vf(l.type,!1);case 11:return vf(l.type.render,!1);case 1:return vf(l.type,!0);case 31:return It("Activity");default:return""}}function v0(l){try{var t="",u=null;do t+=ed(l,u),u=l,l=l.return;while(l);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Wf=Object.prototype.hasOwnProperty,Qc=nl.unstable_scheduleCallback,mf=nl.unstable_cancelCallback,fd=nl.unstable_shouldYield,cd=nl.unstable_requestPaint,Hl=nl.unstable_now,id=nl.unstable_getCurrentPriorityLevel,j1=nl.unstable_ImmediatePriority,Z1=nl.unstable_UserBlockingPriority,te=nl.unstable_NormalPriority,yd=nl.unstable_LowPriority,V1=nl.unstable_IdlePriority,vd=nl.log,md=nl.unstable_setDisableYieldValue,Pa=null,Nl=null;function qt(l){if(typeof vd=="function"&&md(l),Nl&&typeof Nl.setStrictMode=="function")try{Nl.setStrictMode(Pa,l)}catch{}}var pl=Math.clz32?Math.clz32:Sd,dd=Math.log,hd=Math.LN2;function Sd(l){return l>>>=0,l===0?32:31-(dd(l)/hd|0)|0}var En=256,Tn=262144,An=4194304;function Pt(l){var t=l&42;if(t!==0)return t;switch(l&-l){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return l&261888;case 262144:case 524288:case 1048576:case 2097152:return l&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return l&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return l}}function Ue(l,t,u){var a=l.pendingLanes;if(a===0)return 0;var n=0,e=l.suspendedLanes,f=l.pingedLanes;l=l.warmLanes;var c=a&134217727;return c!==0?(a=c&~e,a!==0?n=Pt(a):(f&=c,f!==0?n=Pt(f):u||(u=c&~l,u!==0&&(n=Pt(u))))):(c=a&~e,c!==0?n=Pt(c):f!==0?n=Pt(f):u||(u=a&~l,u!==0&&(n=Pt(u)))),n===0?0:t!==0&&t!==n&&(t&e)===0&&(e=n&-n,u=t&-t,e>=u||e===32&&(u&4194048)!==0)?t:n}function ln(l,t){return(l.pendingLanes&~(l.suspendedLanes&~l.pingedLanes)&t)===0}function gd(l,t){switch(l){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function x1(){var l=An;return An<<=1,(An&62914560)===0&&(An=4194304),l}function df(l){for(var t=[],u=0;31>u;u++)t.push(l);return t}function tn(l,t){l.pendingLanes|=t,t!==268435456&&(l.suspendedLanes=0,l.pingedLanes=0,l.warmLanes=0)}function od(l,t,u,a,n,e){var f=l.pendingLanes;l.pendingLanes=u,l.suspendedLanes=0,l.pingedLanes=0,l.warmLanes=0,l.expiredLanes&=u,l.entangledLanes&=u,l.errorRecoveryDisabledLanes&=u,l.shellSuspendCounter=0;var c=l.entanglements,i=l.expirationTimes,m=l.hiddenUpdates;for(u=f&~u;0<u;){var g=31-pl(u),s=1<<g;c[g]=0,i[g]=-1;var h=m[g];if(h!==null)for(m[g]=null,g=0;g<h.length;g++){var S=h[g];S!==null&&(S.lane&=-536870913)}u&=~s}a!==0&&L1(l,a,0),e!==0&&n===0&&l.tag!==0&&(l.suspendedLanes|=e&~(f&~t))}function L1(l,t,u){l.pendingLanes|=t,l.suspendedLanes&=~t;var a=31-pl(t);l.entangledLanes|=t,l.entanglements[a]=l.entanglements[a]|1073741824|u&261930}function K1(l,t){var u=l.entangledLanes|=t;for(l=l.entanglements;u;){var a=31-pl(u),n=1<<a;n&t|l[a]&t&&(l[a]|=t),u&=~n}}function J1(l,t){var u=t&-t;return u=(u&42)!==0?1:jc(u),(u&(l.suspendedLanes|t))!==0?0:u}function jc(l){switch(l){case 2:l=1;break;case 8:l=4;break;case 32:l=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:l=128;break;case 268435456:l=134217728;break;default:l=0}return l}function Zc(l){return l&=-l,2<l?8<l?(l&134217727)!==0?32:268435456:8:2}function r1(){var l=C.p;return l!==0?l:(l=window.event,l===void 0?32:gm(l.type))}function m0(l,t){var u=C.p;try{return C.p=l,t()}finally{C.p=u}}var $t=Math.random().toString(36).slice(2),yl="__reactFiber$"+$t,Al="__reactProps$"+$t,ua="__reactContainer$"+$t,$f="__reactEvents$"+$t,sd="__reactListeners$"+$t,bd="__reactHandles$"+$t,d0="__reactResources$"+$t,un="__reactMarker$"+$t;function Vc(l){delete l[yl],delete l[Al],delete l[$f],delete l[sd],delete l[bd]}function Hu(l){var t=l[yl];if(t)return t;for(var u=l.parentNode;u;){if(t=u[ua]||u[yl]){if(u=t.alternate,t.child!==null||u!==null&&u.child!==null)for(l=E1(l);l!==null;){if(u=l[yl])return u;l=E1(l)}return t}l=u,u=l.parentNode}return null}function aa(l){if(l=l[yl]||l[ua]){var t=l.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return l}return null}function Aa(l){var t=l.tag;if(t===5||t===26||t===27||t===6)return l.stateNode;throw Error(b(33))}function Qu(l){var t=l[d0];return t||(t=l[d0]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function fl(l){l[un]=!0}var w1=new Set,W1={};function du(l,t){ru(l,t),ru(l+"Capture",t)}function ru(l,t){for(W1[l]=t,l=0;l<t.length;l++)w1.add(t[l])}var zd=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),h0={},S0={};function Ed(l){return Wf.call(S0,l)?!0:Wf.call(h0,l)?!1:zd.test(l)?S0[l]=!0:(h0[l]=!0,!1)}function Xn(l,t,u){if(Ed(t))if(u===null)l.removeAttribute(t);else{switch(typeof u){case"undefined":case"function":case"symbol":l.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){l.removeAttribute(t);return}}l.setAttribute(t,""+u)}}function On(l,t,u){if(u===null)l.removeAttribute(t);else{switch(typeof u){case"undefined":case"function":case"symbol":case"boolean":l.removeAttribute(t);return}l.setAttribute(t,""+u)}}function at(l,t,u,a){if(a===null)l.removeAttribute(u);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":l.removeAttribute(u);return}l.setAttributeNS(t,u,""+a)}}function Gl(l){switch(typeof l){case"bigint":case"boolean":case"number":case"string":case"undefined":return l;case"object":return l;default:return""}}function $1(l){var t=l.type;return(l=l.nodeName)&&l.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Td(l,t,u){var a=Object.getOwnPropertyDescriptor(l.constructor.prototype,t);if(!l.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var n=a.get,e=a.set;return Object.defineProperty(l,t,{configurable:!0,get:function(){return n.call(this)},set:function(f){u=""+f,e.call(this,f)}}),Object.defineProperty(l,t,{enumerable:a.enumerable}),{getValue:function(){return u},setValue:function(f){u=""+f},stopTracking:function(){l._valueTracker=null,delete l[t]}}}}function Ff(l){if(!l._valueTracker){var t=$1(l)?"checked":"value";l._valueTracker=Td(l,t,""+l[t])}}function F1(l){if(!l)return!1;var t=l._valueTracker;if(!t)return!0;var u=t.getValue(),a="";return l&&(a=$1(l)?l.checked?"true":"false":l.value),l=a,l!==u?(t.setValue(l),!0):!1}function ue(l){if(l=l||(typeof document<"u"?document:void 0),typeof l>"u")return null;try{return l.activeElement||l.body}catch{return l.body}}var Ad=/[\n"\\]/g;function jl(l){return l.replace(Ad,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function kf(l,t,u,a,n,e,f,c){l.name="",f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?l.type=f:l.removeAttribute("type"),t!=null?f==="number"?(t===0&&l.value===""||l.value!=t)&&(l.value=""+Gl(t)):l.value!==""+Gl(t)&&(l.value=""+Gl(t)):f!=="submit"&&f!=="reset"||l.removeAttribute("value"),t!=null?If(l,f,Gl(t)):u!=null?If(l,f,Gl(u)):a!=null&&l.removeAttribute("value"),n==null&&e!=null&&(l.defaultChecked=!!e),n!=null&&(l.checked=n&&typeof n!="function"&&typeof n!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?l.name=""+Gl(c):l.removeAttribute("name")}function k1(l,t,u,a,n,e,f,c){if(e!=null&&typeof e!="function"&&typeof e!="symbol"&&typeof e!="boolean"&&(l.type=e),t!=null||u!=null){if(!(e!=="submit"&&e!=="reset"||t!=null)){Ff(l);return}u=u!=null?""+Gl(u):"",t=t!=null?""+Gl(t):u,c||t===l.value||(l.value=t),l.defaultValue=t}a=a??n,a=typeof a!="function"&&typeof a!="symbol"&&!!a,l.checked=c?l.checked:!!a,l.defaultChecked=!!a,f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(l.name=f),Ff(l)}function If(l,t,u){t==="number"&&ue(l.ownerDocument)===l||l.defaultValue===""+u||(l.defaultValue=""+u)}function ju(l,t,u,a){if(l=l.options,t){t={};for(var n=0;n<u.length;n++)t["$"+u[n]]=!0;for(u=0;u<l.length;u++)n=t.hasOwnProperty("$"+l[u].value),l[u].selected!==n&&(l[u].selected=n),n&&a&&(l[u].defaultSelected=!0)}else{for(u=""+Gl(u),t=null,n=0;n<l.length;n++){if(l[n].value===u){l[n].selected=!0,a&&(l[n].defaultSelected=!0);return}t!==null||l[n].disabled||(t=l[n])}t!==null&&(t.selected=!0)}}function I1(l,t,u){if(t!=null&&(t=""+Gl(t),t!==l.value&&(l.value=t),u==null)){l.defaultValue!==t&&(l.defaultValue=t);return}l.defaultValue=u!=null?""+Gl(u):""}function P1(l,t,u,a){if(t==null){if(a!=null){if(u!=null)throw Error(b(92));if(Ta(a)){if(1<a.length)throw Error(b(93));a=a[0]}u=a}u==null&&(u=""),t=u}u=Gl(t),l.defaultValue=u,a=l.textContent,a===u&&a!==""&&a!==null&&(l.value=a),Ff(l)}function wu(l,t){if(t){var u=l.firstChild;if(u&&u===l.lastChild&&u.nodeType===3){u.nodeValue=t;return}}l.textContent=t}var Od=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function g0(l,t,u){var a=t.indexOf("--")===0;u==null||typeof u=="boolean"||u===""?a?l.setProperty(t,""):t==="float"?l.cssFloat="":l[t]="":a?l.setProperty(t,u):typeof u!="number"||u===0||Od.has(t)?t==="float"?l.cssFloat=u:l[t]=(""+u).trim():l[t]=u+"px"}function ly(l,t,u){if(t!=null&&typeof t!="object")throw Error(b(62));if(l=l.style,u!=null){for(var a in u)!u.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?l.setProperty(a,""):a==="float"?l.cssFloat="":l[a]="");for(var n in t)a=t[n],t.hasOwnProperty(n)&&u[n]!==a&&g0(l,n,a)}else for(var e in t)t.hasOwnProperty(e)&&g0(l,e,t[e])}function xc(l){if(l.indexOf("-")===-1)return!1;switch(l){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var _d=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Md=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Qn(l){return Md.test(""+l)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":l}function mt(){}var Pf=null;function Lc(l){return l=l.target||l.srcElement||window,l.correspondingUseElement&&(l=l.correspondingUseElement),l.nodeType===3?l.parentNode:l}var Nu=null,Zu=null;function o0(l){var t=aa(l);if(t&&(l=t.stateNode)){var u=l[Al]||null;l:switch(l=t.stateNode,t.type){case"input":if(kf(l,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name),t=u.name,u.type==="radio"&&t!=null){for(u=l;u.parentNode;)u=u.parentNode;for(u=u.querySelectorAll('input[name="'+jl(""+t)+'"][type="radio"]'),t=0;t<u.length;t++){var a=u[t];if(a!==l&&a.form===l.form){var n=a[Al]||null;if(!n)throw Error(b(90));kf(a,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<u.length;t++)a=u[t],a.form===l.form&&F1(a)}break l;case"textarea":I1(l,u.value,u.defaultValue);break l;case"select":t=u.value,t!=null&&ju(l,!!u.multiple,t,!1)}}}var hf=!1;function ty(l,t,u){if(hf)return l(t,u);hf=!0;try{var a=l(t);return a}finally{if(hf=!1,(Nu!==null||Zu!==null)&&(je(),Nu&&(t=Nu,l=Zu,Zu=Nu=null,o0(t),l)))for(t=0;t<l.length;t++)o0(l[t])}}function ja(l,t){var u=l.stateNode;if(u===null)return null;var a=u[Al]||null;if(a===null)return null;u=a[t];l:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(l=l.type,a=!(l==="button"||l==="input"||l==="select"||l==="textarea")),l=!a;break l;default:l=!1}if(l)return null;if(u&&typeof u!="function")throw Error(b(231,t,typeof u));return u}var ot=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),lc=!1;if(ot)try{Tu={},Object.defineProperty(Tu,"passive",{get:function(){lc=!0}}),window.addEventListener("test",Tu,Tu),window.removeEventListener("test",Tu,Tu)}catch{lc=!1}var Tu,Rt=null,Kc=null,jn=null;function uy(){if(jn)return jn;var l,t=Kc,u=t.length,a,n="value"in Rt?Rt.value:Rt.textContent,e=n.length;for(l=0;l<u&&t[l]===n[l];l++);var f=u-l;for(a=1;a<=f&&t[u-a]===n[e-a];a++);return jn=n.slice(l,1<a?1-a:void 0)}function Zn(l){var t=l.keyCode;return"charCode"in l?(l=l.charCode,l===0&&t===13&&(l=13)):l=t,l===10&&(l=13),32<=l||l===13?l:0}function _n(){return!0}function s0(){return!1}function Ol(l){function t(u,a,n,e,f){this._reactName=u,this._targetInst=n,this.type=a,this.nativeEvent=e,this.target=f,this.currentTarget=null;for(var c in l)l.hasOwnProperty(c)&&(u=l[c],this[c]=u?u(e):e[c]);return this.isDefaultPrevented=(e.defaultPrevented!=null?e.defaultPrevented:e.returnValue===!1)?_n:s0,this.isPropagationStopped=s0,this}return r(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var u=this.nativeEvent;u&&(u.preventDefault?u.preventDefault():typeof u.returnValue!="unknown"&&(u.returnValue=!1),this.isDefaultPrevented=_n)},stopPropagation:function(){var u=this.nativeEvent;u&&(u.stopPropagation?u.stopPropagation():typeof u.cancelBubble!="unknown"&&(u.cancelBubble=!0),this.isPropagationStopped=_n)},persist:function(){},isPersistent:_n}),t}var hu={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(l){return l.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},He=Ol(hu),an=r({},hu,{view:0,detail:0}),Dd=Ol(an),Sf,gf,Sa,Ne=r({},an,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Jc,button:0,buttons:0,relatedTarget:function(l){return l.relatedTarget===void 0?l.fromElement===l.srcElement?l.toElement:l.fromElement:l.relatedTarget},movementX:function(l){return"movementX"in l?l.movementX:(l!==Sa&&(Sa&&l.type==="mousemove"?(Sf=l.screenX-Sa.screenX,gf=l.screenY-Sa.screenY):gf=Sf=0,Sa=l),Sf)},movementY:function(l){return"movementY"in l?l.movementY:gf}}),b0=Ol(Ne),Ud=r({},Ne,{dataTransfer:0}),Hd=Ol(Ud),Nd=r({},an,{relatedTarget:0}),of=Ol(Nd),pd=r({},hu,{animationName:0,elapsedTime:0,pseudoElement:0}),qd=Ol(pd),Rd=r({},hu,{clipboardData:function(l){return"clipboardData"in l?l.clipboardData:window.clipboardData}}),Yd=Ol(Rd),Bd=r({},hu,{data:0}),z0=Ol(Bd),Cd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Gd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Xd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Qd(l){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(l):(l=Xd[l])?!!t[l]:!1}function Jc(){return Qd}var jd=r({},an,{key:function(l){if(l.key){var t=Cd[l.key]||l.key;if(t!=="Unidentified")return t}return l.type==="keypress"?(l=Zn(l),l===13?"Enter":String.fromCharCode(l)):l.type==="keydown"||l.type==="keyup"?Gd[l.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Jc,charCode:function(l){return l.type==="keypress"?Zn(l):0},keyCode:function(l){return l.type==="keydown"||l.type==="keyup"?l.keyCode:0},which:function(l){return l.type==="keypress"?Zn(l):l.type==="keydown"||l.type==="keyup"?l.keyCode:0}}),Zd=Ol(jd),Vd=r({},Ne,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),E0=Ol(Vd),xd=r({},an,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Jc}),Ld=Ol(xd),Kd=r({},hu,{propertyName:0,elapsedTime:0,pseudoElement:0}),Jd=Ol(Kd),rd=r({},Ne,{deltaX:function(l){return"deltaX"in l?l.deltaX:"wheelDeltaX"in l?-l.wheelDeltaX:0},deltaY:function(l){return"deltaY"in l?l.deltaY:"wheelDeltaY"in l?-l.wheelDeltaY:"wheelDelta"in l?-l.wheelDelta:0},deltaZ:0,deltaMode:0}),wd=Ol(rd),Wd=r({},hu,{newState:0,oldState:0}),$d=Ol(Wd),Fd=[9,13,27,32],rc=ot&&"CompositionEvent"in window,Ma=null;ot&&"documentMode"in document&&(Ma=document.documentMode);var kd=ot&&"TextEvent"in window&&!Ma,ay=ot&&(!rc||Ma&&8<Ma&&11>=Ma),T0=" ",A0=!1;function ny(l,t){switch(l){case"keyup":return Fd.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ey(l){return l=l.detail,typeof l=="object"&&"data"in l?l.data:null}var pu=!1;function Id(l,t){switch(l){case"compositionend":return ey(t);case"keypress":return t.which!==32?null:(A0=!0,T0);case"textInput":return l=t.data,l===T0&&A0?null:l;default:return null}}function Pd(l,t){if(pu)return l==="compositionend"||!rc&&ny(l,t)?(l=uy(),jn=Kc=Rt=null,pu=!1,l):null;switch(l){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ay&&t.locale!=="ko"?null:t.data;default:return null}}var lh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function O0(l){var t=l&&l.nodeName&&l.nodeName.toLowerCase();return t==="input"?!!lh[l.type]:t==="textarea"}function fy(l,t,u,a){Nu?Zu?Zu.push(a):Zu=[a]:Nu=a,t=Ee(t,"onChange"),0<t.length&&(u=new He("onChange","change",null,u,a),l.push({event:u,listeners:t}))}var Da=null,Za=null;function th(l){tm(l,0)}function pe(l){var t=Aa(l);if(F1(t))return l}function _0(l,t){if(l==="change")return t}var cy=!1;ot&&(ot?(Dn="oninput"in document,Dn||(sf=document.createElement("div"),sf.setAttribute("oninput","return;"),Dn=typeof sf.oninput=="function"),Mn=Dn):Mn=!1,cy=Mn&&(!document.documentMode||9<document.documentMode));var Mn,Dn,sf;function M0(){Da&&(Da.detachEvent("onpropertychange",iy),Za=Da=null)}function iy(l){if(l.propertyName==="value"&&pe(Za)){var t=[];fy(t,Za,l,Lc(l)),ty(th,t)}}function uh(l,t,u){l==="focusin"?(M0(),Da=t,Za=u,Da.attachEvent("onpropertychange",iy)):l==="focusout"&&M0()}function ah(l){if(l==="selectionchange"||l==="keyup"||l==="keydown")return pe(Za)}function nh(l,t){if(l==="click")return pe(t)}function eh(l,t){if(l==="input"||l==="change")return pe(t)}function fh(l,t){return l===t&&(l!==0||1/l===1/t)||l!==l&&t!==t}var Rl=typeof Object.is=="function"?Object.is:fh;function Va(l,t){if(Rl(l,t))return!0;if(typeof l!="object"||l===null||typeof t!="object"||t===null)return!1;var u=Object.keys(l),a=Object.keys(t);if(u.length!==a.length)return!1;for(a=0;a<u.length;a++){var n=u[a];if(!Wf.call(t,n)||!Rl(l[n],t[n]))return!1}return!0}function D0(l){for(;l&&l.firstChild;)l=l.firstChild;return l}function U0(l,t){var u=D0(l);l=0;for(var a;u;){if(u.nodeType===3){if(a=l+u.textContent.length,l<=t&&a>=t)return{node:u,offset:t-l};l=a}l:{for(;u;){if(u.nextSibling){u=u.nextSibling;break l}u=u.parentNode}u=void 0}u=D0(u)}}function yy(l,t){return l&&t?l===t?!0:l&&l.nodeType===3?!1:t&&t.nodeType===3?yy(l,t.parentNode):"contains"in l?l.contains(t):l.compareDocumentPosition?!!(l.compareDocumentPosition(t)&16):!1:!1}function vy(l){l=l!=null&&l.ownerDocument!=null&&l.ownerDocument.defaultView!=null?l.ownerDocument.defaultView:window;for(var t=ue(l.document);t instanceof l.HTMLIFrameElement;){try{var u=typeof t.contentWindow.location.href=="string"}catch{u=!1}if(u)l=t.contentWindow;else break;t=ue(l.document)}return t}function wc(l){var t=l&&l.nodeName&&l.nodeName.toLowerCase();return t&&(t==="input"&&(l.type==="text"||l.type==="search"||l.type==="tel"||l.type==="url"||l.type==="password")||t==="textarea"||l.contentEditable==="true")}var ch=ot&&"documentMode"in document&&11>=document.documentMode,qu=null,tc=null,Ua=null,uc=!1;function H0(l,t,u){var a=u.window===u?u.document:u.nodeType===9?u:u.ownerDocument;uc||qu==null||qu!==ue(a)||(a=qu,"selectionStart"in a&&wc(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Ua&&Va(Ua,a)||(Ua=a,a=Ee(tc,"onSelect"),0<a.length&&(t=new He("onSelect","select",null,t,u),l.push({event:t,listeners:a}),t.target=qu)))}function kt(l,t){var u={};return u[l.toLowerCase()]=t.toLowerCase(),u["Webkit"+l]="webkit"+t,u["Moz"+l]="moz"+t,u}var Ru={animationend:kt("Animation","AnimationEnd"),animationiteration:kt("Animation","AnimationIteration"),animationstart:kt("Animation","AnimationStart"),transitionrun:kt("Transition","TransitionRun"),transitionstart:kt("Transition","TransitionStart"),transitioncancel:kt("Transition","TransitionCancel"),transitionend:kt("Transition","TransitionEnd")},bf={},my={};ot&&(my=document.createElement("div").style,"AnimationEvent"in window||(delete Ru.animationend.animation,delete Ru.animationiteration.animation,delete Ru.animationstart.animation),"TransitionEvent"in window||delete Ru.transitionend.transition);function Su(l){if(bf[l])return bf[l];if(!Ru[l])return l;var t=Ru[l],u;for(u in t)if(t.hasOwnProperty(u)&&u in my)return bf[l]=t[u];return l}var dy=Su("animationend"),hy=Su("animationiteration"),Sy=Su("animationstart"),ih=Su("transitionrun"),yh=Su("transitionstart"),vh=Su("transitioncancel"),gy=Su("transitionend"),oy=new Map,ac="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ac.push("scrollEnd");function wl(l,t){oy.set(l,t),du(t,[l])}var ae=typeof reportError=="function"?reportError:function(l){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof l=="object"&&l!==null&&typeof l.message=="string"?String(l.message):String(l),error:l});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",l);return}console.error(l)},Cl=[],Yu=0,Wc=0;function qe(){for(var l=Yu,t=Wc=Yu=0;t<l;){var u=Cl[t];Cl[t++]=null;var a=Cl[t];Cl[t++]=null;var n=Cl[t];Cl[t++]=null;var e=Cl[t];if(Cl[t++]=null,a!==null&&n!==null){var f=a.pending;f===null?n.next=n:(n.next=f.next,f.next=n),a.pending=n}e!==0&&sy(u,n,e)}}function Re(l,t,u,a){Cl[Yu++]=l,Cl[Yu++]=t,Cl[Yu++]=u,Cl[Yu++]=a,Wc|=a,l.lanes|=a,l=l.alternate,l!==null&&(l.lanes|=a)}function $c(l,t,u,a){return Re(l,t,u,a),ne(l)}function gu(l,t){return Re(l,null,null,t),ne(l)}function sy(l,t,u){l.lanes|=u;var a=l.alternate;a!==null&&(a.lanes|=u);for(var n=!1,e=l.return;e!==null;)e.childLanes|=u,a=e.alternate,a!==null&&(a.childLanes|=u),e.tag===22&&(l=e.stateNode,l===null||l._visibility&1||(n=!0)),l=e,e=e.return;return l.tag===3?(e=l.stateNode,n&&t!==null&&(n=31-pl(u),l=e.hiddenUpdates,a=l[n],a===null?l[n]=[t]:a.push(t),t.lane=u|536870912),e):null}function ne(l){if(50<Ga)throw Ga=0,_c=null,Error(b(185));for(var t=l.return;t!==null;)l=t,t=l.return;return l.tag===3?l.stateNode:null}var Bu={};function mh(l,t,u,a){this.tag=l,this.key=u,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Dl(l,t,u,a){return new mh(l,t,u,a)}function Fc(l){return l=l.prototype,!(!l||!l.isReactComponent)}function ht(l,t){var u=l.alternate;return u===null?(u=Dl(l.tag,t,l.key,l.mode),u.elementType=l.elementType,u.type=l.type,u.stateNode=l.stateNode,u.alternate=l,l.alternate=u):(u.pendingProps=t,u.type=l.type,u.flags=0,u.subtreeFlags=0,u.deletions=null),u.flags=l.flags&65011712,u.childLanes=l.childLanes,u.lanes=l.lanes,u.child=l.child,u.memoizedProps=l.memoizedProps,u.memoizedState=l.memoizedState,u.updateQueue=l.updateQueue,t=l.dependencies,u.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},u.sibling=l.sibling,u.index=l.index,u.ref=l.ref,u.refCleanup=l.refCleanup,u}function by(l,t){l.flags&=65011714;var u=l.alternate;return u===null?(l.childLanes=0,l.lanes=t,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=u.childLanes,l.lanes=u.lanes,l.child=u.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=u.memoizedProps,l.memoizedState=u.memoizedState,l.updateQueue=u.updateQueue,l.type=u.type,t=u.dependencies,l.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),l}function Vn(l,t,u,a,n,e){var f=0;if(a=l,typeof l=="function")Fc(l)&&(f=1);else if(typeof l=="string")f=S2(l,u,Pl.current)?26:l==="html"||l==="head"||l==="body"?27:5;else l:switch(l){case Kf:return l=Dl(31,u,t,n),l.elementType=Kf,l.lanes=e,l;case Du:return au(u.children,n,e,t);case X1:f=8,n|=24;break;case Vf:return l=Dl(12,u,t,n|2),l.elementType=Vf,l.lanes=e,l;case xf:return l=Dl(13,u,t,n),l.elementType=xf,l.lanes=e,l;case Lf:return l=Dl(19,u,t,n),l.elementType=Lf,l.lanes=e,l;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case vt:f=10;break l;case Q1:f=9;break l;case Gc:f=11;break l;case Xc:f=14;break l;case Mt:f=16,a=null;break l}f=29,u=Error(b(130,l===null?"null":typeof l,"")),a=null}return t=Dl(f,u,t,n),t.elementType=l,t.type=a,t.lanes=e,t}function au(l,t,u,a){return l=Dl(7,l,a,t),l.lanes=u,l}function zf(l,t,u){return l=Dl(6,l,null,t),l.lanes=u,l}function zy(l){var t=Dl(18,null,null,0);return t.stateNode=l,t}function Ef(l,t,u){return t=Dl(4,l.children!==null?l.children:[],l.key,t),t.lanes=u,t.stateNode={containerInfo:l.containerInfo,pendingChildren:null,implementation:l.implementation},t}var N0=new WeakMap;function Zl(l,t){if(typeof l=="object"&&l!==null){var u=N0.get(l);return u!==void 0?u:(t={value:l,source:t,stack:v0(t)},N0.set(l,t),t)}return{value:l,source:t,stack:v0(t)}}var Cu=[],Gu=0,ee=null,xa=0,Xl=[],Ql=0,Jt=null,Fl=1,kl="";function it(l,t){Cu[Gu++]=xa,Cu[Gu++]=ee,ee=l,xa=t}function Ey(l,t,u){Xl[Ql++]=Fl,Xl[Ql++]=kl,Xl[Ql++]=Jt,Jt=l;var a=Fl;l=kl;var n=32-pl(a)-1;a&=~(1<<n),u+=1;var e=32-pl(t)+n;if(30<e){var f=n-n%5;e=(a&(1<<f)-1).toString(32),a>>=f,n-=f,Fl=1<<32-pl(t)+n|u<<n|a,kl=e+l}else Fl=1<<e|u<<n|a,kl=l}function kc(l){l.return!==null&&(it(l,1),Ey(l,1,0))}function Ic(l){for(;l===ee;)ee=Cu[--Gu],Cu[Gu]=null,xa=Cu[--Gu],Cu[Gu]=null;for(;l===Jt;)Jt=Xl[--Ql],Xl[Ql]=null,kl=Xl[--Ql],Xl[Ql]=null,Fl=Xl[--Ql],Xl[Ql]=null}function Ty(l,t){Xl[Ql++]=Fl,Xl[Ql++]=kl,Xl[Ql++]=Jt,Fl=t.id,kl=t.overflow,Jt=l}var vl=null,J=null,q=!1,Xt=null,Vl=!1,nc=Error(b(519));function rt(l){var t=Error(b(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw La(Zl(t,l)),nc}function p0(l){var t=l.stateNode,u=l.type,a=l.memoizedProps;switch(t[yl]=l,t[Al]=a,u){case"dialog":U("cancel",t),U("close",t);break;case"iframe":case"object":case"embed":U("load",t);break;case"video":case"audio":for(u=0;u<wa.length;u++)U(wa[u],t);break;case"source":U("error",t);break;case"img":case"image":case"link":U("error",t),U("load",t);break;case"details":U("toggle",t);break;case"input":U("invalid",t),k1(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":U("invalid",t);break;case"textarea":U("invalid",t),P1(t,a.value,a.defaultValue,a.children)}u=a.children,typeof u!="string"&&typeof u!="number"&&typeof u!="bigint"||t.textContent===""+u||a.suppressHydrationWarning===!0||am(t.textContent,u)?(a.popover!=null&&(U("beforetoggle",t),U("toggle",t)),a.onScroll!=null&&U("scroll",t),a.onScrollEnd!=null&&U("scrollend",t),a.onClick!=null&&(t.onclick=mt),t=!0):t=!1,t||rt(l,!0)}function q0(l){for(vl=l.return;vl;)switch(vl.tag){case 5:case 31:case 13:Vl=!1;return;case 27:case 3:Vl=!0;return;default:vl=vl.return}}function Au(l){if(l!==vl)return!1;if(!q)return q0(l),q=!0,!1;var t=l.tag,u;if((u=t!==3&&t!==27)&&((u=t===5)&&(u=l.type,u=!(u!=="form"&&u!=="button")||Nc(l.type,l.memoizedProps)),u=!u),u&&J&&rt(l),q0(l),t===13){if(l=l.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(b(317));J=z1(l)}else if(t===31){if(l=l.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(b(317));J=z1(l)}else t===27?(t=J,Ft(l.type)?(l=Yc,Yc=null,J=l):J=t):J=vl?Ll(l.stateNode.nextSibling):null;return!0}function cu(){J=vl=null,q=!1}function Tf(){var l=Xt;return l!==null&&(El===null?El=l:El.push.apply(El,l),Xt=null),l}function La(l){Xt===null?Xt=[l]:Xt.push(l)}var ec=lt(null),ou=null,dt=null;function Ut(l,t,u){x(ec,t._currentValue),t._currentValue=u}function St(l){l._currentValue=ec.current,cl(ec)}function fc(l,t,u){for(;l!==null;){var a=l.alternate;if((l.childLanes&t)!==t?(l.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),l===u)break;l=l.return}}function cc(l,t,u,a){var n=l.child;for(n!==null&&(n.return=l);n!==null;){var e=n.dependencies;if(e!==null){var f=n.child;e=e.firstContext;l:for(;e!==null;){var c=e;e=n;for(var i=0;i<t.length;i++)if(c.context===t[i]){e.lanes|=u,c=e.alternate,c!==null&&(c.lanes|=u),fc(e.return,u,l),a||(f=null);break l}e=c.next}}else if(n.tag===18){if(f=n.return,f===null)throw Error(b(341));f.lanes|=u,e=f.alternate,e!==null&&(e.lanes|=u),fc(f,u,l),f=null}else f=n.child;if(f!==null)f.return=n;else for(f=n;f!==null;){if(f===l){f=null;break}if(n=f.sibling,n!==null){n.return=f.return,f=n;break}f=f.return}n=f}}function na(l,t,u,a){l=null;for(var n=t,e=!1;n!==null;){if(!e){if((n.flags&524288)!==0)e=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var f=n.alternate;if(f===null)throw Error(b(387));if(f=f.memoizedProps,f!==null){var c=n.type;Rl(n.pendingProps.value,f.value)||(l!==null?l.push(c):l=[c])}}else if(n===In.current){if(f=n.alternate,f===null)throw Error(b(387));f.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(l!==null?l.push($a):l=[$a])}n=n.return}l!==null&&cc(t,l,u,a),t.flags|=262144}function fe(l){for(l=l.firstContext;l!==null;){if(!Rl(l.context._currentValue,l.memoizedValue))return!0;l=l.next}return!1}function iu(l){ou=l,dt=null,l=l.dependencies,l!==null&&(l.firstContext=null)}function ml(l){return Ay(ou,l)}function Un(l,t){return ou===null&&iu(l),Ay(l,t)}function Ay(l,t){var u=t._currentValue;if(t={context:t,memoizedValue:u,next:null},dt===null){if(l===null)throw Error(b(308));dt=t,l.dependencies={lanes:0,firstContext:t},l.flags|=524288}else dt=dt.next=t;return u}var dh=typeof AbortController<"u"?AbortController:function(){var l=[],t=this.signal={aborted:!1,addEventListener:function(u,a){l.push(a)}};this.abort=function(){t.aborted=!0,l.forEach(function(u){return u()})}},hh=nl.unstable_scheduleCallback,Sh=nl.unstable_NormalPriority,tl={$$typeof:vt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Pc(){return{controller:new dh,data:new Map,refCount:0}}function nn(l){l.refCount--,l.refCount===0&&hh(Sh,function(){l.controller.abort()})}var Ha=null,ic=0,Wu=0,Vu=null;function gh(l,t){if(Ha===null){var u=Ha=[];ic=0,Wu=_i(),Vu={status:"pending",value:void 0,then:function(a){u.push(a)}}}return ic++,t.then(R0,R0),t}function R0(){if(--ic===0&&Ha!==null){Vu!==null&&(Vu.status="fulfilled");var l=Ha;Ha=null,Wu=0,Vu=null;for(var t=0;t<l.length;t++)(0,l[t])()}}function oh(l,t){var u=[],a={status:"pending",value:null,reason:null,then:function(n){u.push(n)}};return l.then(function(){a.status="fulfilled",a.value=t;for(var n=0;n<u.length;n++)(0,u[n])(t)},function(n){for(a.status="rejected",a.reason=n,n=0;n<u.length;n++)(0,u[n])(void 0)}),a}var Y0=O.S;O.S=function(l,t){Gv=Hl(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&gh(l,t),Y0!==null&&Y0(l,t)};var nu=lt(null);function li(){var l=nu.current;return l!==null?l:V.pooledCache}function xn(l,t){t===null?x(nu,nu.current):x(nu,t.pool)}function Oy(){var l=li();return l===null?null:{parent:tl._currentValue,pool:l}}var ea=Error(b(460)),ti=Error(b(474)),Ye=Error(b(542)),ce={then:function(){}};function B0(l){return l=l.status,l==="fulfilled"||l==="rejected"}function _y(l,t,u){switch(u=l[u],u===void 0?l.push(t):u!==t&&(t.then(mt,mt),t=u),t.status){case"fulfilled":return t.value;case"rejected":throw l=t.reason,G0(l),l;default:if(typeof t.status=="string")t.then(mt,mt);else{if(l=V,l!==null&&100<l.shellSuspendCounter)throw Error(b(482));l=t,l.status="pending",l.then(function(a){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=a}},function(a){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw l=t.reason,G0(l),l}throw eu=t,ea}}function lu(l){try{var t=l._init;return t(l._payload)}catch(u){throw u!==null&&typeof u=="object"&&typeof u.then=="function"?(eu=u,ea):u}}var eu=null;function C0(){if(eu===null)throw Error(b(459));var l=eu;return eu=null,l}function G0(l){if(l===ea||l===Ye)throw Error(b(483))}var xu=null,Ka=0;function Hn(l){var t=Ka;return Ka+=1,xu===null&&(xu=[]),_y(xu,l,t)}function ga(l,t){t=t.props.ref,l.ref=t!==void 0?t:null}function Nn(l,t){throw t.$$typeof===ud?Error(b(525)):(l=Object.prototype.toString.call(t),Error(b(31,l==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":l)))}function My(l){function t(v,y){if(l){var d=v.deletions;d===null?(v.deletions=[y],v.flags|=16):d.push(y)}}function u(v,y){if(!l)return null;for(;y!==null;)t(v,y),y=y.sibling;return null}function a(v){for(var y=new Map;v!==null;)v.key!==null?y.set(v.key,v):y.set(v.index,v),v=v.sibling;return y}function n(v,y){return v=ht(v,y),v.index=0,v.sibling=null,v}function e(v,y,d){return v.index=d,l?(d=v.alternate,d!==null?(d=d.index,d<y?(v.flags|=67108866,y):d):(v.flags|=67108866,y)):(v.flags|=1048576,y)}function f(v){return l&&v.alternate===null&&(v.flags|=67108866),v}function c(v,y,d,o){return y===null||y.tag!==6?(y=zf(d,v.mode,o),y.return=v,y):(y=n(y,d),y.return=v,y)}function i(v,y,d,o){var T=d.type;return T===Du?g(v,y,d.props.children,o,d.key):y!==null&&(y.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Mt&&lu(T)===y.type)?(y=n(y,d.props),ga(y,d),y.return=v,y):(y=Vn(d.type,d.key,d.props,null,v.mode,o),ga(y,d),y.return=v,y)}function m(v,y,d,o){return y===null||y.tag!==4||y.stateNode.containerInfo!==d.containerInfo||y.stateNode.implementation!==d.implementation?(y=Ef(d,v.mode,o),y.return=v,y):(y=n(y,d.children||[]),y.return=v,y)}function g(v,y,d,o,T){return y===null||y.tag!==7?(y=au(d,v.mode,o,T),y.return=v,y):(y=n(y,d),y.return=v,y)}function s(v,y,d){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return y=zf(""+y,v.mode,d),y.return=v,y;if(typeof y=="object"&&y!==null){switch(y.$$typeof){case zn:return d=Vn(y.type,y.key,y.props,null,v.mode,d),ga(d,y),d.return=v,d;case Ea:return y=Ef(y,v.mode,d),y.return=v,y;case Mt:return y=lu(y),s(v,y,d)}if(Ta(y)||ha(y))return y=au(y,v.mode,d,null),y.return=v,y;if(typeof y.then=="function")return s(v,Hn(y),d);if(y.$$typeof===vt)return s(v,Un(v,y),d);Nn(v,y)}return null}function h(v,y,d,o){var T=y!==null?y.key:null;if(typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint")return T!==null?null:c(v,y,""+d,o);if(typeof d=="object"&&d!==null){switch(d.$$typeof){case zn:return d.key===T?i(v,y,d,o):null;case Ea:return d.key===T?m(v,y,d,o):null;case Mt:return d=lu(d),h(v,y,d,o)}if(Ta(d)||ha(d))return T!==null?null:g(v,y,d,o,null);if(typeof d.then=="function")return h(v,y,Hn(d),o);if(d.$$typeof===vt)return h(v,y,Un(v,d),o);Nn(v,d)}return null}function S(v,y,d,o,T){if(typeof o=="string"&&o!==""||typeof o=="number"||typeof o=="bigint")return v=v.get(d)||null,c(y,v,""+o,T);if(typeof o=="object"&&o!==null){switch(o.$$typeof){case zn:return v=v.get(o.key===null?d:o.key)||null,i(y,v,o,T);case Ea:return v=v.get(o.key===null?d:o.key)||null,m(y,v,o,T);case Mt:return o=lu(o),S(v,y,d,o,T)}if(Ta(o)||ha(o))return v=v.get(d)||null,g(y,v,o,T,null);if(typeof o.then=="function")return S(v,y,d,Hn(o),T);if(o.$$typeof===vt)return S(v,y,d,Un(y,o),T);Nn(y,o)}return null}function z(v,y,d,o){for(var T=null,R=null,E=y,D=y=0,N=null;E!==null&&D<d.length;D++){E.index>D?(N=E,E=null):N=E.sibling;var Y=h(v,E,d[D],o);if(Y===null){E===null&&(E=N);break}l&&E&&Y.alternate===null&&t(v,E),y=e(Y,y,D),R===null?T=Y:R.sibling=Y,R=Y,E=N}if(D===d.length)return u(v,E),q&&it(v,D),T;if(E===null){for(;D<d.length;D++)E=s(v,d[D],o),E!==null&&(y=e(E,y,D),R===null?T=E:R.sibling=E,R=E);return q&&it(v,D),T}for(E=a(E);D<d.length;D++)N=S(E,v,D,d[D],o),N!==null&&(l&&N.alternate!==null&&E.delete(N.key===null?D:N.key),y=e(N,y,D),R===null?T=N:R.sibling=N,R=N);return l&&E.forEach(function(At){return t(v,At)}),q&&it(v,D),T}function A(v,y,d,o){if(d==null)throw Error(b(151));for(var T=null,R=null,E=y,D=y=0,N=null,Y=d.next();E!==null&&!Y.done;D++,Y=d.next()){E.index>D?(N=E,E=null):N=E.sibling;var At=h(v,E,Y.value,o);if(At===null){E===null&&(E=N);break}l&&E&&At.alternate===null&&t(v,E),y=e(At,y,D),R===null?T=At:R.sibling=At,R=At,E=N}if(Y.done)return u(v,E),q&&it(v,D),T;if(E===null){for(;!Y.done;D++,Y=d.next())Y=s(v,Y.value,o),Y!==null&&(y=e(Y,y,D),R===null?T=Y:R.sibling=Y,R=Y);return q&&it(v,D),T}for(E=a(E);!Y.done;D++,Y=d.next())Y=S(E,v,D,Y.value,o),Y!==null&&(l&&Y.alternate!==null&&E.delete(Y.key===null?D:Y.key),y=e(Y,y,D),R===null?T=Y:R.sibling=Y,R=Y);return l&&E.forEach(function(Dm){return t(v,Dm)}),q&&it(v,D),T}function Q(v,y,d,o){if(typeof d=="object"&&d!==null&&d.type===Du&&d.key===null&&(d=d.props.children),typeof d=="object"&&d!==null){switch(d.$$typeof){case zn:l:{for(var T=d.key;y!==null;){if(y.key===T){if(T=d.type,T===Du){if(y.tag===7){u(v,y.sibling),o=n(y,d.props.children),o.return=v,v=o;break l}}else if(y.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Mt&&lu(T)===y.type){u(v,y.sibling),o=n(y,d.props),ga(o,d),o.return=v,v=o;break l}u(v,y);break}else t(v,y);y=y.sibling}d.type===Du?(o=au(d.props.children,v.mode,o,d.key),o.return=v,v=o):(o=Vn(d.type,d.key,d.props,null,v.mode,o),ga(o,d),o.return=v,v=o)}return f(v);case Ea:l:{for(T=d.key;y!==null;){if(y.key===T)if(y.tag===4&&y.stateNode.containerInfo===d.containerInfo&&y.stateNode.implementation===d.implementation){u(v,y.sibling),o=n(y,d.children||[]),o.return=v,v=o;break l}else{u(v,y);break}else t(v,y);y=y.sibling}o=Ef(d,v.mode,o),o.return=v,v=o}return f(v);case Mt:return d=lu(d),Q(v,y,d,o)}if(Ta(d))return z(v,y,d,o);if(ha(d)){if(T=ha(d),typeof T!="function")throw Error(b(150));return d=T.call(d),A(v,y,d,o)}if(typeof d.then=="function")return Q(v,y,Hn(d),o);if(d.$$typeof===vt)return Q(v,y,Un(v,d),o);Nn(v,d)}return typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint"?(d=""+d,y!==null&&y.tag===6?(u(v,y.sibling),o=n(y,d),o.return=v,v=o):(u(v,y),o=zf(d,v.mode,o),o.return=v,v=o),f(v)):u(v,y)}return function(v,y,d,o){try{Ka=0;var T=Q(v,y,d,o);return xu=null,T}catch(E){if(E===ea||E===Ye)throw E;var R=Dl(29,E,null,v.mode);return R.lanes=o,R.return=v,R}}}var yu=My(!0),Dy=My(!1),Dt=!1;function ui(l){l.updateQueue={baseState:l.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function yc(l,t){l=l.updateQueue,t.updateQueue===l&&(t.updateQueue={baseState:l.baseState,firstBaseUpdate:l.firstBaseUpdate,lastBaseUpdate:l.lastBaseUpdate,shared:l.shared,callbacks:null})}function Qt(l){return{lane:l,tag:0,payload:null,callback:null,next:null}}function jt(l,t,u){var a=l.updateQueue;if(a===null)return null;if(a=a.shared,(B&2)!==0){var n=a.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),a.pending=t,t=ne(l),sy(l,null,u),t}return Re(l,a,t,u),ne(l)}function Na(l,t,u){if(t=t.updateQueue,t!==null&&(t=t.shared,(u&4194048)!==0)){var a=t.lanes;a&=l.pendingLanes,u|=a,t.lanes=u,K1(l,u)}}function Af(l,t){var u=l.updateQueue,a=l.alternate;if(a!==null&&(a=a.updateQueue,u===a)){var n=null,e=null;if(u=u.firstBaseUpdate,u!==null){do{var f={lane:u.lane,tag:u.tag,payload:u.payload,callback:null,next:null};e===null?n=e=f:e=e.next=f,u=u.next}while(u!==null);e===null?n=e=t:e=e.next=t}else n=e=t;u={baseState:a.baseState,firstBaseUpdate:n,lastBaseUpdate:e,shared:a.shared,callbacks:a.callbacks},l.updateQueue=u;return}l=u.lastBaseUpdate,l===null?u.firstBaseUpdate=t:l.next=t,u.lastBaseUpdate=t}var vc=!1;function pa(){if(vc){var l=Vu;if(l!==null)throw l}}function qa(l,t,u,a){vc=!1;var n=l.updateQueue;Dt=!1;var e=n.firstBaseUpdate,f=n.lastBaseUpdate,c=n.shared.pending;if(c!==null){n.shared.pending=null;var i=c,m=i.next;i.next=null,f===null?e=m:f.next=m,f=i;var g=l.alternate;g!==null&&(g=g.updateQueue,c=g.lastBaseUpdate,c!==f&&(c===null?g.firstBaseUpdate=m:c.next=m,g.lastBaseUpdate=i))}if(e!==null){var s=n.baseState;f=0,g=m=i=null,c=e;do{var h=c.lane&-536870913,S=h!==c.lane;if(S?(p&h)===h:(a&h)===h){h!==0&&h===Wu&&(vc=!0),g!==null&&(g=g.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});l:{var z=l,A=c;h=t;var Q=u;switch(A.tag){case 1:if(z=A.payload,typeof z=="function"){s=z.call(Q,s,h);break l}s=z;break l;case 3:z.flags=z.flags&-65537|128;case 0:if(z=A.payload,h=typeof z=="function"?z.call(Q,s,h):z,h==null)break l;s=r({},s,h);break l;case 2:Dt=!0}}h=c.callback,h!==null&&(l.flags|=64,S&&(l.flags|=8192),S=n.callbacks,S===null?n.callbacks=[h]:S.push(h))}else S={lane:h,tag:c.tag,payload:c.payload,callback:c.callback,next:null},g===null?(m=g=S,i=s):g=g.next=S,f|=h;if(c=c.next,c===null){if(c=n.shared.pending,c===null)break;S=c,c=S.next,S.next=null,n.lastBaseUpdate=S,n.shared.pending=null}}while(!0);g===null&&(i=s),n.baseState=i,n.firstBaseUpdate=m,n.lastBaseUpdate=g,e===null&&(n.shared.lanes=0),Wt|=f,l.lanes=f,l.memoizedState=s}}function Uy(l,t){if(typeof l!="function")throw Error(b(191,l));l.call(t)}function Hy(l,t){var u=l.callbacks;if(u!==null)for(l.callbacks=null,l=0;l<u.length;l++)Uy(u[l],t)}var $u=lt(null),ie=lt(0);function X0(l,t){l=Et,x(ie,l),x($u,t),Et=l|t.baseLanes}function mc(){x(ie,Et),x($u,$u.current)}function ai(){Et=ie.current,cl($u),cl(ie)}var Yl=lt(null),xl=null;function Ht(l){var t=l.alternate;x(k,k.current&1),x(Yl,l),xl===null&&(t===null||$u.current!==null||t.memoizedState!==null)&&(xl=l)}function dc(l){x(k,k.current),x(Yl,l),xl===null&&(xl=l)}function Ny(l){l.tag===22?(x(k,k.current),x(Yl,l),xl===null&&(xl=l)):Nt(l)}function Nt(){x(k,k.current),x(Yl,Yl.current)}function Ml(l){cl(Yl),xl===l&&(xl=null),cl(k)}var k=lt(0);function ye(l){for(var t=l;t!==null;){if(t.tag===13){var u=t.memoizedState;if(u!==null&&(u=u.dehydrated,u===null||qc(u)||Rc(u)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===l)break;for(;t.sibling===null;){if(t.return===null||t.return===l)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var st=0,M=null,Z=null,P=null,ve=!1,Lu=!1,vu=!1,me=0,Ja=0,Ku=null,sh=0;function $(){throw Error(b(321))}function ni(l,t){if(t===null)return!1;for(var u=0;u<t.length&&u<l.length;u++)if(!Rl(l[u],t[u]))return!1;return!0}function ei(l,t,u,a,n,e){return st=e,M=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,O.H=l===null||l.memoizedState===null?fv:oi,vu=!1,e=u(a,n),vu=!1,Lu&&(e=qy(t,u,a,n)),py(l),e}function py(l){O.H=ra;var t=Z!==null&&Z.next!==null;if(st=0,P=Z=M=null,ve=!1,Ja=0,Ku=null,t)throw Error(b(300));l===null||ul||(l=l.dependencies,l!==null&&fe(l)&&(ul=!0))}function qy(l,t,u,a){M=l;var n=0;do{if(Lu&&(Ku=null),Ja=0,Lu=!1,25<=n)throw Error(b(301));if(n+=1,P=Z=null,l.updateQueue!=null){var e=l.updateQueue;e.lastEffect=null,e.events=null,e.stores=null,e.memoCache!=null&&(e.memoCache.index=0)}O.H=cv,e=t(u,a)}while(Lu);return e}function bh(){var l=O.H,t=l.useState()[0];return t=typeof t.then=="function"?en(t):t,l=l.useState()[0],(Z!==null?Z.memoizedState:null)!==l&&(M.flags|=1024),t}function fi(){var l=me!==0;return me=0,l}function ci(l,t,u){t.updateQueue=l.updateQueue,t.flags&=-2053,l.lanes&=~u}function ii(l){if(ve){for(l=l.memoizedState;l!==null;){var t=l.queue;t!==null&&(t.pending=null),l=l.next}ve=!1}st=0,P=Z=M=null,Lu=!1,Ja=me=0,Ku=null}function ol(){var l={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return P===null?M.memoizedState=P=l:P=P.next=l,P}function I(){if(Z===null){var l=M.alternate;l=l!==null?l.memoizedState:null}else l=Z.next;var t=P===null?M.memoizedState:P.next;if(t!==null)P=t,Z=l;else{if(l===null)throw M.alternate===null?Error(b(467)):Error(b(310));Z=l,l={memoizedState:Z.memoizedState,baseState:Z.baseState,baseQueue:Z.baseQueue,queue:Z.queue,next:null},P===null?M.memoizedState=P=l:P=P.next=l}return P}function Be(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function en(l){var t=Ja;return Ja+=1,Ku===null&&(Ku=[]),l=_y(Ku,l,t),t=M,(P===null?t.memoizedState:P.next)===null&&(t=t.alternate,O.H=t===null||t.memoizedState===null?fv:oi),l}function Ce(l){if(l!==null&&typeof l=="object"){if(typeof l.then=="function")return en(l);if(l.$$typeof===vt)return ml(l)}throw Error(b(438,String(l)))}function yi(l){var t=null,u=M.updateQueue;if(u!==null&&(t=u.memoCache),t==null){var a=M.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),u===null&&(u=Be(),M.updateQueue=u),u.memoCache=t,u=t.data[t.index],u===void 0)for(u=t.data[t.index]=Array(l),a=0;a<l;a++)u[a]=ad;return t.index++,u}function bt(l,t){return typeof t=="function"?t(l):t}function Ln(l){var t=I();return vi(t,Z,l)}function vi(l,t,u){var a=l.queue;if(a===null)throw Error(b(311));a.lastRenderedReducer=u;var n=l.baseQueue,e=a.pending;if(e!==null){if(n!==null){var f=n.next;n.next=e.next,e.next=f}t.baseQueue=n=e,a.pending=null}if(e=l.baseState,n===null)l.memoizedState=e;else{t=n.next;var c=f=null,i=null,m=t,g=!1;do{var s=m.lane&-536870913;if(s!==m.lane?(p&s)===s:(st&s)===s){var h=m.revertLane;if(h===0)i!==null&&(i=i.next={lane:0,revertLane:0,gesture:null,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null}),s===Wu&&(g=!0);else if((st&h)===h){m=m.next,h===Wu&&(g=!0);continue}else s={lane:0,revertLane:m.revertLane,gesture:null,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null},i===null?(c=i=s,f=e):i=i.next=s,M.lanes|=h,Wt|=h;s=m.action,vu&&u(e,s),e=m.hasEagerState?m.eagerState:u(e,s)}else h={lane:s,revertLane:m.revertLane,gesture:m.gesture,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null},i===null?(c=i=h,f=e):i=i.next=h,M.lanes|=s,Wt|=s;m=m.next}while(m!==null&&m!==t);if(i===null?f=e:i.next=c,!Rl(e,l.memoizedState)&&(ul=!0,g&&(u=Vu,u!==null)))throw u;l.memoizedState=e,l.baseState=f,l.baseQueue=i,a.lastRenderedState=e}return n===null&&(a.lanes=0),[l.memoizedState,a.dispatch]}function Of(l){var t=I(),u=t.queue;if(u===null)throw Error(b(311));u.lastRenderedReducer=l;var a=u.dispatch,n=u.pending,e=t.memoizedState;if(n!==null){u.pending=null;var f=n=n.next;do e=l(e,f.action),f=f.next;while(f!==n);Rl(e,t.memoizedState)||(ul=!0),t.memoizedState=e,t.baseQueue===null&&(t.baseState=e),u.lastRenderedState=e}return[e,a]}function Ry(l,t,u){var a=M,n=I(),e=q;if(e){if(u===void 0)throw Error(b(407));u=u()}else u=t();var f=!Rl((Z||n).memoizedState,u);if(f&&(n.memoizedState=u,ul=!0),n=n.queue,mi(Cy.bind(null,a,n,l),[l]),n.getSnapshot!==t||f||P!==null&&P.memoizedState.tag&1){if(a.flags|=2048,Fu(9,{destroy:void 0},By.bind(null,a,n,u,t),null),V===null)throw Error(b(349));e||(st&127)!==0||Yy(a,t,u)}return u}function Yy(l,t,u){l.flags|=16384,l={getSnapshot:t,value:u},t=M.updateQueue,t===null?(t=Be(),M.updateQueue=t,t.stores=[l]):(u=t.stores,u===null?t.stores=[l]:u.push(l))}function By(l,t,u,a){t.value=u,t.getSnapshot=a,Gy(t)&&Xy(l)}function Cy(l,t,u){return u(function(){Gy(t)&&Xy(l)})}function Gy(l){var t=l.getSnapshot;l=l.value;try{var u=t();return!Rl(l,u)}catch{return!0}}function Xy(l){var t=gu(l,2);t!==null&&Tl(t,l,2)}function hc(l){var t=ol();if(typeof l=="function"){var u=l;if(l=u(),vu){qt(!0);try{u()}finally{qt(!1)}}}return t.memoizedState=t.baseState=l,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:bt,lastRenderedState:l},t}function Qy(l,t,u,a){return l.baseState=u,vi(l,Z,typeof a=="function"?a:bt)}function zh(l,t,u,a,n){if(Xe(l))throw Error(b(485));if(l=t.action,l!==null){var e={payload:n,action:l,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(f){e.listeners.push(f)}};O.T!==null?u(!0):e.isTransition=!1,a(e),u=t.pending,u===null?(e.next=t.pending=e,jy(t,e)):(e.next=u.next,t.pending=u.next=e)}}function jy(l,t){var u=t.action,a=t.payload,n=l.state;if(t.isTransition){var e=O.T,f={};O.T=f;try{var c=u(n,a),i=O.S;i!==null&&i(f,c),Q0(l,t,c)}catch(m){Sc(l,t,m)}finally{e!==null&&f.types!==null&&(e.types=f.types),O.T=e}}else try{e=u(n,a),Q0(l,t,e)}catch(m){Sc(l,t,m)}}function Q0(l,t,u){u!==null&&typeof u=="object"&&typeof u.then=="function"?u.then(function(a){j0(l,t,a)},function(a){return Sc(l,t,a)}):j0(l,t,u)}function j0(l,t,u){t.status="fulfilled",t.value=u,Zy(t),l.state=u,t=l.pending,t!==null&&(u=t.next,u===t?l.pending=null:(u=u.next,t.next=u,jy(l,u)))}function Sc(l,t,u){var a=l.pending;if(l.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=u,Zy(t),t=t.next;while(t!==a)}l.action=null}function Zy(l){l=l.listeners;for(var t=0;t<l.length;t++)(0,l[t])()}function Vy(l,t){return t}function Z0(l,t){if(q){var u=V.formState;if(u!==null){l:{var a=M;if(q){if(J){t:{for(var n=J,e=Vl;n.nodeType!==8;){if(!e){n=null;break t}if(n=Ll(n.nextSibling),n===null){n=null;break t}}e=n.data,n=e==="F!"||e==="F"?n:null}if(n){J=Ll(n.nextSibling),a=n.data==="F!";break l}}rt(a)}a=!1}a&&(t=u[0])}}return u=ol(),u.memoizedState=u.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vy,lastRenderedState:t},u.queue=a,u=av.bind(null,M,a),a.dispatch=u,a=hc(!1),e=gi.bind(null,M,!1,a.queue),a=ol(),n={state:t,dispatch:null,action:l,pending:null},a.queue=n,u=zh.bind(null,M,n,e,u),n.dispatch=u,a.memoizedState=l,[t,u,!1]}function V0(l){var t=I();return xy(t,Z,l)}function xy(l,t,u){if(t=vi(l,t,Vy)[0],l=Ln(bt)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=en(t)}catch(f){throw f===ea?Ye:f}else a=t;t=I();var n=t.queue,e=n.dispatch;return u!==t.memoizedState&&(M.flags|=2048,Fu(9,{destroy:void 0},Eh.bind(null,n,u),null)),[a,e,l]}function Eh(l,t){l.action=t}function x0(l){var t=I(),u=Z;if(u!==null)return xy(t,u,l);I(),t=t.memoizedState,u=I();var a=u.queue.dispatch;return u.memoizedState=l,[t,a,!1]}function Fu(l,t,u,a){return l={tag:l,create:u,deps:a,inst:t,next:null},t=M.updateQueue,t===null&&(t=Be(),M.updateQueue=t),u=t.lastEffect,u===null?t.lastEffect=l.next=l:(a=u.next,u.next=l,l.next=a,t.lastEffect=l),l}function Ly(){return I().memoizedState}function Kn(l,t,u,a){var n=ol();M.flags|=l,n.memoizedState=Fu(1|t,{destroy:void 0},u,a===void 0?null:a)}function Ge(l,t,u,a){var n=I();a=a===void 0?null:a;var e=n.memoizedState.inst;Z!==null&&a!==null&&ni(a,Z.memoizedState.deps)?n.memoizedState=Fu(t,e,u,a):(M.flags|=l,n.memoizedState=Fu(1|t,e,u,a))}function L0(l,t){Kn(8390656,8,l,t)}function mi(l,t){Ge(2048,8,l,t)}function Th(l){M.flags|=4;var t=M.updateQueue;if(t===null)t=Be(),M.updateQueue=t,t.events=[l];else{var u=t.events;u===null?t.events=[l]:u.push(l)}}function Ky(l){var t=I().memoizedState;return Th({ref:t,nextImpl:l}),function(){if((B&2)!==0)throw Error(b(440));return t.impl.apply(void 0,arguments)}}function Jy(l,t){return Ge(4,2,l,t)}function ry(l,t){return Ge(4,4,l,t)}function wy(l,t){if(typeof t=="function"){l=l();var u=t(l);return function(){typeof u=="function"?u():t(null)}}if(t!=null)return l=l(),t.current=l,function(){t.current=null}}function Wy(l,t,u){u=u!=null?u.concat([l]):null,Ge(4,4,wy.bind(null,t,l),u)}function di(){}function $y(l,t){var u=I();t=t===void 0?null:t;var a=u.memoizedState;return t!==null&&ni(t,a[1])?a[0]:(u.memoizedState=[l,t],l)}function Fy(l,t){var u=I();t=t===void 0?null:t;var a=u.memoizedState;if(t!==null&&ni(t,a[1]))return a[0];if(a=l(),vu){qt(!0);try{l()}finally{qt(!1)}}return u.memoizedState=[a,t],a}function hi(l,t,u){return u===void 0||(st&1073741824)!==0&&(p&261930)===0?l.memoizedState=t:(l.memoizedState=u,l=Qv(),M.lanes|=l,Wt|=l,u)}function ky(l,t,u,a){return Rl(u,t)?u:$u.current!==null?(l=hi(l,u,a),Rl(l,t)||(ul=!0),l):(st&42)===0||(st&1073741824)!==0&&(p&261930)===0?(ul=!0,l.memoizedState=u):(l=Qv(),M.lanes|=l,Wt|=l,t)}function Iy(l,t,u,a,n){var e=C.p;C.p=e!==0&&8>e?e:8;var f=O.T,c={};O.T=c,gi(l,!1,t,u);try{var i=n(),m=O.S;if(m!==null&&m(c,i),i!==null&&typeof i=="object"&&typeof i.then=="function"){var g=oh(i,a);Ra(l,t,g,ql(l))}else Ra(l,t,a,ql(l))}catch(s){Ra(l,t,{then:function(){},status:"rejected",reason:s},ql())}finally{C.p=e,f!==null&&c.types!==null&&(f.types=c.types),O.T=f}}function Ah(){}function gc(l,t,u,a){if(l.tag!==5)throw Error(b(476));var n=Py(l).queue;Iy(l,n,t,uu,u===null?Ah:function(){return lv(l),u(a)})}function Py(l){var t=l.memoizedState;if(t!==null)return t;t={memoizedState:uu,baseState:uu,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:bt,lastRenderedState:uu},next:null};var u={};return t.next={memoizedState:u,baseState:u,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:bt,lastRenderedState:u},next:null},l.memoizedState=t,l=l.alternate,l!==null&&(l.memoizedState=t),t}function lv(l){var t=Py(l);t.next===null&&(t=l.alternate.memoizedState),Ra(l,t.next.queue,{},ql())}function Si(){return ml($a)}function tv(){return I().memoizedState}function uv(){return I().memoizedState}function Oh(l){for(var t=l.return;t!==null;){switch(t.tag){case 24:case 3:var u=ql();l=Qt(u);var a=jt(t,l,u);a!==null&&(Tl(a,t,u),Na(a,t,u)),t={cache:Pc()},l.payload=t;return}t=t.return}}function _h(l,t,u){var a=ql();u={lane:a,revertLane:0,gesture:null,action:u,hasEagerState:!1,eagerState:null,next:null},Xe(l)?nv(t,u):(u=$c(l,t,u,a),u!==null&&(Tl(u,l,a),ev(u,t,a)))}function av(l,t,u){var a=ql();Ra(l,t,u,a)}function Ra(l,t,u,a){var n={lane:a,revertLane:0,gesture:null,action:u,hasEagerState:!1,eagerState:null,next:null};if(Xe(l))nv(t,n);else{var e=l.alternate;if(l.lanes===0&&(e===null||e.lanes===0)&&(e=t.lastRenderedReducer,e!==null))try{var f=t.lastRenderedState,c=e(f,u);if(n.hasEagerState=!0,n.eagerState=c,Rl(c,f))return Re(l,t,n,0),V===null&&qe(),!1}catch{}if(u=$c(l,t,n,a),u!==null)return Tl(u,l,a),ev(u,t,a),!0}return!1}function gi(l,t,u,a){if(a={lane:2,revertLane:_i(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Xe(l)){if(t)throw Error(b(479))}else t=$c(l,u,a,2),t!==null&&Tl(t,l,2)}function Xe(l){var t=l.alternate;return l===M||t!==null&&t===M}function nv(l,t){Lu=ve=!0;var u=l.pending;u===null?t.next=t:(t.next=u.next,u.next=t),l.pending=t}function ev(l,t,u){if((u&4194048)!==0){var a=t.lanes;a&=l.pendingLanes,u|=a,t.lanes=u,K1(l,u)}}var ra={readContext:ml,use:Ce,useCallback:$,useContext:$,useEffect:$,useImperativeHandle:$,useLayoutEffect:$,useInsertionEffect:$,useMemo:$,useReducer:$,useRef:$,useState:$,useDebugValue:$,useDeferredValue:$,useTransition:$,useSyncExternalStore:$,useId:$,useHostTransitionStatus:$,useFormState:$,useActionState:$,useOptimistic:$,useMemoCache:$,useCacheRefresh:$};ra.useEffectEvent=$;var fv={readContext:ml,use:Ce,useCallback:function(l,t){return ol().memoizedState=[l,t===void 0?null:t],l},useContext:ml,useEffect:L0,useImperativeHandle:function(l,t,u){u=u!=null?u.concat([l]):null,Kn(4194308,4,wy.bind(null,t,l),u)},useLayoutEffect:function(l,t){return Kn(4194308,4,l,t)},useInsertionEffect:function(l,t){Kn(4,2,l,t)},useMemo:function(l,t){var u=ol();t=t===void 0?null:t;var a=l();if(vu){qt(!0);try{l()}finally{qt(!1)}}return u.memoizedState=[a,t],a},useReducer:function(l,t,u){var a=ol();if(u!==void 0){var n=u(t);if(vu){qt(!0);try{u(t)}finally{qt(!1)}}}else n=t;return a.memoizedState=a.baseState=n,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:l,lastRenderedState:n},a.queue=l,l=l.dispatch=_h.bind(null,M,l),[a.memoizedState,l]},useRef:function(l){var t=ol();return l={current:l},t.memoizedState=l},useState:function(l){l=hc(l);var t=l.queue,u=av.bind(null,M,t);return t.dispatch=u,[l.memoizedState,u]},useDebugValue:di,useDeferredValue:function(l,t){var u=ol();return hi(u,l,t)},useTransition:function(){var l=hc(!1);return l=Iy.bind(null,M,l.queue,!0,!1),ol().memoizedState=l,[!1,l]},useSyncExternalStore:function(l,t,u){var a=M,n=ol();if(q){if(u===void 0)throw Error(b(407));u=u()}else{if(u=t(),V===null)throw Error(b(349));(p&127)!==0||Yy(a,t,u)}n.memoizedState=u;var e={value:u,getSnapshot:t};return n.queue=e,L0(Cy.bind(null,a,e,l),[l]),a.flags|=2048,Fu(9,{destroy:void 0},By.bind(null,a,e,u,t),null),u},useId:function(){var l=ol(),t=V.identifierPrefix;if(q){var u=kl,a=Fl;u=(a&~(1<<32-pl(a)-1)).toString(32)+u,t="_"+t+"R_"+u,u=me++,0<u&&(t+="H"+u.toString(32)),t+="_"}else u=sh++,t="_"+t+"r_"+u.toString(32)+"_";return l.memoizedState=t},useHostTransitionStatus:Si,useFormState:Z0,useActionState:Z0,useOptimistic:function(l){var t=ol();t.memoizedState=t.baseState=l;var u={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=u,t=gi.bind(null,M,!0,u),u.dispatch=t,[l,t]},useMemoCache:yi,useCacheRefresh:function(){return ol().memoizedState=Oh.bind(null,M)},useEffectEvent:function(l){var t=ol(),u={impl:l};return t.memoizedState=u,function(){if((B&2)!==0)throw Error(b(440));return u.impl.apply(void 0,arguments)}}},oi={readContext:ml,use:Ce,useCallback:$y,useContext:ml,useEffect:mi,useImperativeHandle:Wy,useInsertionEffect:Jy,useLayoutEffect:ry,useMemo:Fy,useReducer:Ln,useRef:Ly,useState:function(){return Ln(bt)},useDebugValue:di,useDeferredValue:function(l,t){var u=I();return ky(u,Z.memoizedState,l,t)},useTransition:function(){var l=Ln(bt)[0],t=I().memoizedState;return[typeof l=="boolean"?l:en(l),t]},useSyncExternalStore:Ry,useId:tv,useHostTransitionStatus:Si,useFormState:V0,useActionState:V0,useOptimistic:function(l,t){var u=I();return Qy(u,Z,l,t)},useMemoCache:yi,useCacheRefresh:uv};oi.useEffectEvent=Ky;var cv={readContext:ml,use:Ce,useCallback:$y,useContext:ml,useEffect:mi,useImperativeHandle:Wy,useInsertionEffect:Jy,useLayoutEffect:ry,useMemo:Fy,useReducer:Of,useRef:Ly,useState:function(){return Of(bt)},useDebugValue:di,useDeferredValue:function(l,t){var u=I();return Z===null?hi(u,l,t):ky(u,Z.memoizedState,l,t)},useTransition:function(){var l=Of(bt)[0],t=I().memoizedState;return[typeof l=="boolean"?l:en(l),t]},useSyncExternalStore:Ry,useId:tv,useHostTransitionStatus:Si,useFormState:x0,useActionState:x0,useOptimistic:function(l,t){var u=I();return Z!==null?Qy(u,Z,l,t):(u.baseState=l,[l,u.queue.dispatch])},useMemoCache:yi,useCacheRefresh:uv};cv.useEffectEvent=Ky;function _f(l,t,u,a){t=l.memoizedState,u=u(a,t),u=u==null?t:r({},t,u),l.memoizedState=u,l.lanes===0&&(l.updateQueue.baseState=u)}var oc={enqueueSetState:function(l,t,u){l=l._reactInternals;var a=ql(),n=Qt(a);n.payload=t,u!=null&&(n.callback=u),t=jt(l,n,a),t!==null&&(Tl(t,l,a),Na(t,l,a))},enqueueReplaceState:function(l,t,u){l=l._reactInternals;var a=ql(),n=Qt(a);n.tag=1,n.payload=t,u!=null&&(n.callback=u),t=jt(l,n,a),t!==null&&(Tl(t,l,a),Na(t,l,a))},enqueueForceUpdate:function(l,t){l=l._reactInternals;var u=ql(),a=Qt(u);a.tag=2,t!=null&&(a.callback=t),t=jt(l,a,u),t!==null&&(Tl(t,l,u),Na(t,l,u))}};function K0(l,t,u,a,n,e,f){return l=l.stateNode,typeof l.shouldComponentUpdate=="function"?l.shouldComponentUpdate(a,e,f):t.prototype&&t.prototype.isPureReactComponent?!Va(u,a)||!Va(n,e):!0}function J0(l,t,u,a){l=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(u,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(u,a),t.state!==l&&oc.enqueueReplaceState(t,t.state,null)}function mu(l,t){var u=t;if("ref"in t){u={};for(var a in t)a!=="ref"&&(u[a]=t[a])}if(l=l.defaultProps){u===t&&(u=r({},u));for(var n in l)u[n]===void 0&&(u[n]=l[n])}return u}function iv(l){ae(l)}function yv(l){console.error(l)}function vv(l){ae(l)}function de(l,t){try{var u=l.onUncaughtError;u(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function r0(l,t,u){try{var a=l.onCaughtError;a(u.value,{componentStack:u.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function sc(l,t,u){return u=Qt(u),u.tag=3,u.payload={element:null},u.callback=function(){de(l,t)},u}function mv(l){return l=Qt(l),l.tag=3,l}function dv(l,t,u,a){var n=u.type.getDerivedStateFromError;if(typeof n=="function"){var e=a.value;l.payload=function(){return n(e)},l.callback=function(){r0(t,u,a)}}var f=u.stateNode;f!==null&&typeof f.componentDidCatch=="function"&&(l.callback=function(){r0(t,u,a),typeof n!="function"&&(Zt===null?Zt=new Set([this]):Zt.add(this));var c=a.stack;this.componentDidCatch(a.value,{componentStack:c!==null?c:""})})}function Mh(l,t,u,a,n){if(u.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=u.alternate,t!==null&&na(t,u,n,!0),u=Yl.current,u!==null){switch(u.tag){case 31:case 13:return xl===null?se():u.alternate===null&&F===0&&(F=3),u.flags&=-257,u.flags|=65536,u.lanes=n,a===ce?u.flags|=16384:(t=u.updateQueue,t===null?u.updateQueue=new Set([a]):t.add(a),Cf(l,a,n)),!1;case 22:return u.flags|=65536,a===ce?u.flags|=16384:(t=u.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},u.updateQueue=t):(u=t.retryQueue,u===null?t.retryQueue=new Set([a]):u.add(a)),Cf(l,a,n)),!1}throw Error(b(435,u.tag))}return Cf(l,a,n),se(),!1}if(q)return t=Yl.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=n,a!==nc&&(l=Error(b(422),{cause:a}),La(Zl(l,u)))):(a!==nc&&(t=Error(b(423),{cause:a}),La(Zl(t,u))),l=l.current.alternate,l.flags|=65536,n&=-n,l.lanes|=n,a=Zl(a,u),n=sc(l.stateNode,a,n),Af(l,n),F!==4&&(F=2)),!1;var e=Error(b(520),{cause:a});if(e=Zl(e,u),Ca===null?Ca=[e]:Ca.push(e),F!==4&&(F=2),t===null)return!0;a=Zl(a,u),u=t;do{switch(u.tag){case 3:return u.flags|=65536,l=n&-n,u.lanes|=l,l=sc(u.stateNode,a,l),Af(u,l),!1;case 1:if(t=u.type,e=u.stateNode,(u.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||e!==null&&typeof e.componentDidCatch=="function"&&(Zt===null||!Zt.has(e))))return u.flags|=65536,n&=-n,u.lanes|=n,n=mv(n),dv(n,l,u,a),Af(u,n),!1}u=u.return}while(u!==null);return!1}var si=Error(b(461)),ul=!1;function il(l,t,u,a){t.child=l===null?Dy(t,null,u,a):yu(t,l.child,u,a)}function w0(l,t,u,a,n){u=u.render;var e=t.ref;if("ref"in a){var f={};for(var c in a)c!=="ref"&&(f[c]=a[c])}else f=a;return iu(t),a=ei(l,t,u,f,e,n),c=fi(),l!==null&&!ul?(ci(l,t,n),zt(l,t,n)):(q&&c&&kc(t),t.flags|=1,il(l,t,a,n),t.child)}function W0(l,t,u,a,n){if(l===null){var e=u.type;return typeof e=="function"&&!Fc(e)&&e.defaultProps===void 0&&u.compare===null?(t.tag=15,t.type=e,hv(l,t,e,a,n)):(l=Vn(u.type,null,a,t,t.mode,n),l.ref=t.ref,l.return=t,t.child=l)}if(e=l.child,!bi(l,n)){var f=e.memoizedProps;if(u=u.compare,u=u!==null?u:Va,u(f,a)&&l.ref===t.ref)return zt(l,t,n)}return t.flags|=1,l=ht(e,a),l.ref=t.ref,l.return=t,t.child=l}function hv(l,t,u,a,n){if(l!==null){var e=l.memoizedProps;if(Va(e,a)&&l.ref===t.ref)if(ul=!1,t.pendingProps=a=e,bi(l,n))(l.flags&131072)!==0&&(ul=!0);else return t.lanes=l.lanes,zt(l,t,n)}return bc(l,t,u,a,n)}function Sv(l,t,u,a){var n=a.children,e=l!==null?l.memoizedState:null;if(l===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(e=e!==null?e.baseLanes|u:u,l!==null){for(a=t.child=l.child,n=0;a!==null;)n=n|a.lanes|a.childLanes,a=a.sibling;a=n&~e}else a=0,t.child=null;return $0(l,t,e,u,a)}if((u&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},l!==null&&xn(t,e!==null?e.cachePool:null),e!==null?X0(t,e):mc(),Ny(t);else return a=t.lanes=536870912,$0(l,t,e!==null?e.baseLanes|u:u,u,a)}else e!==null?(xn(t,e.cachePool),X0(t,e),Nt(t),t.memoizedState=null):(l!==null&&xn(t,null),mc(),Nt(t));return il(l,t,n,u),t.child}function Oa(l,t){return l!==null&&l.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function $0(l,t,u,a,n){var e=li();return e=e===null?null:{parent:tl._currentValue,pool:e},t.memoizedState={baseLanes:u,cachePool:e},l!==null&&xn(t,null),mc(),Ny(t),l!==null&&na(l,t,a,!0),t.childLanes=n,null}function Jn(l,t){return t=he({mode:t.mode,children:t.children},l.mode),t.ref=l.ref,l.child=t,t.return=l,t}function F0(l,t,u){return yu(t,l.child,null,u),l=Jn(t,t.pendingProps),l.flags|=2,Ml(t),t.memoizedState=null,l}function Dh(l,t,u){var a=t.pendingProps,n=(t.flags&128)!==0;if(t.flags&=-129,l===null){if(q){if(a.mode==="hidden")return l=Jn(t,a),t.lanes=536870912,Oa(null,l);if(dc(t),(l=J)?(l=fm(l,Vl),l=l!==null&&l.data==="&"?l:null,l!==null&&(t.memoizedState={dehydrated:l,treeContext:Jt!==null?{id:Fl,overflow:kl}:null,retryLane:536870912,hydrationErrors:null},u=zy(l),u.return=t,t.child=u,vl=t,J=null)):l=null,l===null)throw rt(t);return t.lanes=536870912,null}return Jn(t,a)}var e=l.memoizedState;if(e!==null){var f=e.dehydrated;if(dc(t),n)if(t.flags&256)t.flags&=-257,t=F0(l,t,u);else if(t.memoizedState!==null)t.child=l.child,t.flags|=128,t=null;else throw Error(b(558));else if(ul||na(l,t,u,!1),n=(u&l.childLanes)!==0,ul||n){if(a=V,a!==null&&(f=J1(a,u),f!==0&&f!==e.retryLane))throw e.retryLane=f,gu(l,f),Tl(a,l,f),si;se(),t=F0(l,t,u)}else l=e.treeContext,J=Ll(f.nextSibling),vl=t,q=!0,Xt=null,Vl=!1,l!==null&&Ty(t,l),t=Jn(t,a),t.flags|=4096;return t}return l=ht(l.child,{mode:a.mode,children:a.children}),l.ref=t.ref,t.child=l,l.return=t,l}function rn(l,t){var u=t.ref;if(u===null)l!==null&&l.ref!==null&&(t.flags|=4194816);else{if(typeof u!="function"&&typeof u!="object")throw Error(b(284));(l===null||l.ref!==u)&&(t.flags|=4194816)}}function bc(l,t,u,a,n){return iu(t),u=ei(l,t,u,a,void 0,n),a=fi(),l!==null&&!ul?(ci(l,t,n),zt(l,t,n)):(q&&a&&kc(t),t.flags|=1,il(l,t,u,n),t.child)}function k0(l,t,u,a,n,e){return iu(t),t.updateQueue=null,u=qy(t,a,u,n),py(l),a=fi(),l!==null&&!ul?(ci(l,t,e),zt(l,t,e)):(q&&a&&kc(t),t.flags|=1,il(l,t,u,e),t.child)}function I0(l,t,u,a,n){if(iu(t),t.stateNode===null){var e=Bu,f=u.contextType;typeof f=="object"&&f!==null&&(e=ml(f)),e=new u(a,e),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=oc,t.stateNode=e,e._reactInternals=t,e=t.stateNode,e.props=a,e.state=t.memoizedState,e.refs={},ui(t),f=u.contextType,e.context=typeof f=="object"&&f!==null?ml(f):Bu,e.state=t.memoizedState,f=u.getDerivedStateFromProps,typeof f=="function"&&(_f(t,u,f,a),e.state=t.memoizedState),typeof u.getDerivedStateFromProps=="function"||typeof e.getSnapshotBeforeUpdate=="function"||typeof e.UNSAFE_componentWillMount!="function"&&typeof e.componentWillMount!="function"||(f=e.state,typeof e.componentWillMount=="function"&&e.componentWillMount(),typeof e.UNSAFE_componentWillMount=="function"&&e.UNSAFE_componentWillMount(),f!==e.state&&oc.enqueueReplaceState(e,e.state,null),qa(t,a,e,n),pa(),e.state=t.memoizedState),typeof e.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(l===null){e=t.stateNode;var c=t.memoizedProps,i=mu(u,c);e.props=i;var m=e.context,g=u.contextType;f=Bu,typeof g=="object"&&g!==null&&(f=ml(g));var s=u.getDerivedStateFromProps;g=typeof s=="function"||typeof e.getSnapshotBeforeUpdate=="function",c=t.pendingProps!==c,g||typeof e.UNSAFE_componentWillReceiveProps!="function"&&typeof e.componentWillReceiveProps!="function"||(c||m!==f)&&J0(t,e,a,f),Dt=!1;var h=t.memoizedState;e.state=h,qa(t,a,e,n),pa(),m=t.memoizedState,c||h!==m||Dt?(typeof s=="function"&&(_f(t,u,s,a),m=t.memoizedState),(i=Dt||K0(t,u,i,a,h,m,f))?(g||typeof e.UNSAFE_componentWillMount!="function"&&typeof e.componentWillMount!="function"||(typeof e.componentWillMount=="function"&&e.componentWillMount(),typeof e.UNSAFE_componentWillMount=="function"&&e.UNSAFE_componentWillMount()),typeof e.componentDidMount=="function"&&(t.flags|=4194308)):(typeof e.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=m),e.props=a,e.state=m,e.context=f,a=i):(typeof e.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{e=t.stateNode,yc(l,t),f=t.memoizedProps,g=mu(u,f),e.props=g,s=t.pendingProps,h=e.context,m=u.contextType,i=Bu,typeof m=="object"&&m!==null&&(i=ml(m)),c=u.getDerivedStateFromProps,(m=typeof c=="function"||typeof e.getSnapshotBeforeUpdate=="function")||typeof e.UNSAFE_componentWillReceiveProps!="function"&&typeof e.componentWillReceiveProps!="function"||(f!==s||h!==i)&&J0(t,e,a,i),Dt=!1,h=t.memoizedState,e.state=h,qa(t,a,e,n),pa();var S=t.memoizedState;f!==s||h!==S||Dt||l!==null&&l.dependencies!==null&&fe(l.dependencies)?(typeof c=="function"&&(_f(t,u,c,a),S=t.memoizedState),(g=Dt||K0(t,u,g,a,h,S,i)||l!==null&&l.dependencies!==null&&fe(l.dependencies))?(m||typeof e.UNSAFE_componentWillUpdate!="function"&&typeof e.componentWillUpdate!="function"||(typeof e.componentWillUpdate=="function"&&e.componentWillUpdate(a,S,i),typeof e.UNSAFE_componentWillUpdate=="function"&&e.UNSAFE_componentWillUpdate(a,S,i)),typeof e.componentDidUpdate=="function"&&(t.flags|=4),typeof e.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof e.componentDidUpdate!="function"||f===l.memoizedProps&&h===l.memoizedState||(t.flags|=4),typeof e.getSnapshotBeforeUpdate!="function"||f===l.memoizedProps&&h===l.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=S),e.props=a,e.state=S,e.context=i,a=g):(typeof e.componentDidUpdate!="function"||f===l.memoizedProps&&h===l.memoizedState||(t.flags|=4),typeof e.getSnapshotBeforeUpdate!="function"||f===l.memoizedProps&&h===l.memoizedState||(t.flags|=1024),a=!1)}return e=a,rn(l,t),a=(t.flags&128)!==0,e||a?(e=t.stateNode,u=a&&typeof u.getDerivedStateFromError!="function"?null:e.render(),t.flags|=1,l!==null&&a?(t.child=yu(t,l.child,null,n),t.child=yu(t,null,u,n)):il(l,t,u,n),t.memoizedState=e.state,l=t.child):l=zt(l,t,n),l}function P0(l,t,u,a){return cu(),t.flags|=256,il(l,t,u,a),t.child}var Mf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Df(l){return{baseLanes:l,cachePool:Oy()}}function Uf(l,t,u){return l=l!==null?l.childLanes&~u:0,t&&(l|=Ul),l}function gv(l,t,u){var a=t.pendingProps,n=!1,e=(t.flags&128)!==0,f;if((f=e)||(f=l!==null&&l.memoizedState===null?!1:(k.current&2)!==0),f&&(n=!0,t.flags&=-129),f=(t.flags&32)!==0,t.flags&=-33,l===null){if(q){if(n?Ht(t):Nt(t),(l=J)?(l=fm(l,Vl),l=l!==null&&l.data!=="&"?l:null,l!==null&&(t.memoizedState={dehydrated:l,treeContext:Jt!==null?{id:Fl,overflow:kl}:null,retryLane:536870912,hydrationErrors:null},u=zy(l),u.return=t,t.child=u,vl=t,J=null)):l=null,l===null)throw rt(t);return Rc(l)?t.lanes=32:t.lanes=536870912,null}var c=a.children;return a=a.fallback,n?(Nt(t),n=t.mode,c=he({mode:"hidden",children:c},n),a=au(a,n,u,null),c.return=t,a.return=t,c.sibling=a,t.child=c,a=t.child,a.memoizedState=Df(u),a.childLanes=Uf(l,f,u),t.memoizedState=Mf,Oa(null,a)):(Ht(t),zc(t,c))}var i=l.memoizedState;if(i!==null&&(c=i.dehydrated,c!==null)){if(e)t.flags&256?(Ht(t),t.flags&=-257,t=Hf(l,t,u)):t.memoizedState!==null?(Nt(t),t.child=l.child,t.flags|=128,t=null):(Nt(t),c=a.fallback,n=t.mode,a=he({mode:"visible",children:a.children},n),c=au(c,n,u,null),c.flags|=2,a.return=t,c.return=t,a.sibling=c,t.child=a,yu(t,l.child,null,u),a=t.child,a.memoizedState=Df(u),a.childLanes=Uf(l,f,u),t.memoizedState=Mf,t=Oa(null,a));else if(Ht(t),Rc(c)){if(f=c.nextSibling&&c.nextSibling.dataset,f)var m=f.dgst;f=m,a=Error(b(419)),a.stack="",a.digest=f,La({value:a,source:null,stack:null}),t=Hf(l,t,u)}else if(ul||na(l,t,u,!1),f=(u&l.childLanes)!==0,ul||f){if(f=V,f!==null&&(a=J1(f,u),a!==0&&a!==i.retryLane))throw i.retryLane=a,gu(l,a),Tl(f,l,a),si;qc(c)||se(),t=Hf(l,t,u)}else qc(c)?(t.flags|=192,t.child=l.child,t=null):(l=i.treeContext,J=Ll(c.nextSibling),vl=t,q=!0,Xt=null,Vl=!1,l!==null&&Ty(t,l),t=zc(t,a.children),t.flags|=4096);return t}return n?(Nt(t),c=a.fallback,n=t.mode,i=l.child,m=i.sibling,a=ht(i,{mode:"hidden",children:a.children}),a.subtreeFlags=i.subtreeFlags&65011712,m!==null?c=ht(m,c):(c=au(c,n,u,null),c.flags|=2),c.return=t,a.return=t,a.sibling=c,t.child=a,Oa(null,a),a=t.child,c=l.child.memoizedState,c===null?c=Df(u):(n=c.cachePool,n!==null?(i=tl._currentValue,n=n.parent!==i?{parent:i,pool:i}:n):n=Oy(),c={baseLanes:c.baseLanes|u,cachePool:n}),a.memoizedState=c,a.childLanes=Uf(l,f,u),t.memoizedState=Mf,Oa(l.child,a)):(Ht(t),u=l.child,l=u.sibling,u=ht(u,{mode:"visible",children:a.children}),u.return=t,u.sibling=null,l!==null&&(f=t.deletions,f===null?(t.deletions=[l],t.flags|=16):f.push(l)),t.child=u,t.memoizedState=null,u)}function zc(l,t){return t=he({mode:"visible",children:t},l.mode),t.return=l,l.child=t}function he(l,t){return l=Dl(22,l,null,t),l.lanes=0,l}function Hf(l,t,u){return yu(t,l.child,null,u),l=zc(t,t.pendingProps.children),l.flags|=2,t.memoizedState=null,l}function l1(l,t,u){l.lanes|=t;var a=l.alternate;a!==null&&(a.lanes|=t),fc(l.return,t,u)}function Nf(l,t,u,a,n,e){var f=l.memoizedState;f===null?l.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:u,tailMode:n,treeForkCount:e}:(f.isBackwards=t,f.rendering=null,f.renderingStartTime=0,f.last=a,f.tail=u,f.tailMode=n,f.treeForkCount=e)}function ov(l,t,u){var a=t.pendingProps,n=a.revealOrder,e=a.tail;a=a.children;var f=k.current,c=(f&2)!==0;if(c?(f=f&1|2,t.flags|=128):f&=1,x(k,f),il(l,t,a,u),a=q?xa:0,!c&&l!==null&&(l.flags&128)!==0)l:for(l=t.child;l!==null;){if(l.tag===13)l.memoizedState!==null&&l1(l,u,t);else if(l.tag===19)l1(l,u,t);else if(l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break l;for(;l.sibling===null;){if(l.return===null||l.return===t)break l;l=l.return}l.sibling.return=l.return,l=l.sibling}switch(n){case"forwards":for(u=t.child,n=null;u!==null;)l=u.alternate,l!==null&&ye(l)===null&&(n=u),u=u.sibling;u=n,u===null?(n=t.child,t.child=null):(n=u.sibling,u.sibling=null),Nf(t,!1,n,u,e,a);break;case"backwards":case"unstable_legacy-backwards":for(u=null,n=t.child,t.child=null;n!==null;){if(l=n.alternate,l!==null&&ye(l)===null){t.child=n;break}l=n.sibling,n.sibling=u,u=n,n=l}Nf(t,!0,u,null,e,a);break;case"together":Nf(t,!1,null,null,void 0,a);break;default:t.memoizedState=null}return t.child}function zt(l,t,u){if(l!==null&&(t.dependencies=l.dependencies),Wt|=t.lanes,(u&t.childLanes)===0)if(l!==null){if(na(l,t,u,!1),(u&t.childLanes)===0)return null}else return null;if(l!==null&&t.child!==l.child)throw Error(b(153));if(t.child!==null){for(l=t.child,u=ht(l,l.pendingProps),t.child=u,u.return=t;l.sibling!==null;)l=l.sibling,u=u.sibling=ht(l,l.pendingProps),u.return=t;u.sibling=null}return t.child}function bi(l,t){return(l.lanes&t)!==0?!0:(l=l.dependencies,!!(l!==null&&fe(l)))}function Uh(l,t,u){switch(t.tag){case 3:Pn(t,t.stateNode.containerInfo),Ut(t,tl,l.memoizedState.cache),cu();break;case 27:case 5:wf(t);break;case 4:Pn(t,t.stateNode.containerInfo);break;case 10:Ut(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,dc(t),null;break;case 13:var a=t.memoizedState;if(a!==null)return a.dehydrated!==null?(Ht(t),t.flags|=128,null):(u&t.child.childLanes)!==0?gv(l,t,u):(Ht(t),l=zt(l,t,u),l!==null?l.sibling:null);Ht(t);break;case 19:var n=(l.flags&128)!==0;if(a=(u&t.childLanes)!==0,a||(na(l,t,u,!1),a=(u&t.childLanes)!==0),n){if(a)return ov(l,t,u);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),x(k,k.current),a)break;return null;case 22:return t.lanes=0,Sv(l,t,u,t.pendingProps);case 24:Ut(t,tl,l.memoizedState.cache)}return zt(l,t,u)}function sv(l,t,u){if(l!==null)if(l.memoizedProps!==t.pendingProps)ul=!0;else{if(!bi(l,u)&&(t.flags&128)===0)return ul=!1,Uh(l,t,u);ul=(l.flags&131072)!==0}else ul=!1,q&&(t.flags&1048576)!==0&&Ey(t,xa,t.index);switch(t.lanes=0,t.tag){case 16:l:{var a=t.pendingProps;if(l=lu(t.elementType),t.type=l,typeof l=="function")Fc(l)?(a=mu(l,a),t.tag=1,t=I0(null,t,l,a,u)):(t.tag=0,t=bc(null,t,l,a,u));else{if(l!=null){var n=l.$$typeof;if(n===Gc){t.tag=11,t=w0(null,t,l,a,u);break l}else if(n===Xc){t.tag=14,t=W0(null,t,l,a,u);break l}}throw t=Jf(l)||l,Error(b(306,t,""))}}return t;case 0:return bc(l,t,t.type,t.pendingProps,u);case 1:return a=t.type,n=mu(a,t.pendingProps),I0(l,t,a,n,u);case 3:l:{if(Pn(t,t.stateNode.containerInfo),l===null)throw Error(b(387));a=t.pendingProps;var e=t.memoizedState;n=e.element,yc(l,t),qa(t,a,null,u);var f=t.memoizedState;if(a=f.cache,Ut(t,tl,a),a!==e.cache&&cc(t,[tl],u,!0),pa(),a=f.element,e.isDehydrated)if(e={element:a,isDehydrated:!1,cache:f.cache},t.updateQueue.baseState=e,t.memoizedState=e,t.flags&256){t=P0(l,t,a,u);break l}else if(a!==n){n=Zl(Error(b(424)),t),La(n),t=P0(l,t,a,u);break l}else for(l=t.stateNode.containerInfo,l.nodeType===9?l=l.body:l=l.nodeName==="HTML"?l.ownerDocument.body:l,J=Ll(l.firstChild),vl=t,q=!0,Xt=null,Vl=!0,u=Dy(t,null,a,u),t.child=u;u;)u.flags=u.flags&-3|4096,u=u.sibling;else{if(cu(),a===n){t=zt(l,t,u);break l}il(l,t,a,u)}t=t.child}return t;case 26:return rn(l,t),l===null?(u=A1(t.type,null,t.pendingProps,null))?t.memoizedState=u:q||(u=t.type,l=t.pendingProps,a=Te(Gt.current).createElement(u),a[yl]=t,a[Al]=l,dl(a,u,l),fl(a),t.stateNode=a):t.memoizedState=A1(t.type,l.memoizedProps,t.pendingProps,l.memoizedState),null;case 27:return wf(t),l===null&&q&&(a=t.stateNode=cm(t.type,t.pendingProps,Gt.current),vl=t,Vl=!0,n=J,Ft(t.type)?(Yc=n,J=Ll(a.firstChild)):J=n),il(l,t,t.pendingProps.children,u),rn(l,t),l===null&&(t.flags|=4194304),t.child;case 5:return l===null&&q&&((n=a=J)&&(a=t2(a,t.type,t.pendingProps,Vl),a!==null?(t.stateNode=a,vl=t,J=Ll(a.firstChild),Vl=!1,n=!0):n=!1),n||rt(t)),wf(t),n=t.type,e=t.pendingProps,f=l!==null?l.memoizedProps:null,a=e.children,Nc(n,e)?a=null:f!==null&&Nc(n,f)&&(t.flags|=32),t.memoizedState!==null&&(n=ei(l,t,bh,null,null,u),$a._currentValue=n),rn(l,t),il(l,t,a,u),t.child;case 6:return l===null&&q&&((l=u=J)&&(u=u2(u,t.pendingProps,Vl),u!==null?(t.stateNode=u,vl=t,J=null,l=!0):l=!1),l||rt(t)),null;case 13:return gv(l,t,u);case 4:return Pn(t,t.stateNode.containerInfo),a=t.pendingProps,l===null?t.child=yu(t,null,a,u):il(l,t,a,u),t.child;case 11:return w0(l,t,t.type,t.pendingProps,u);case 7:return il(l,t,t.pendingProps,u),t.child;case 8:return il(l,t,t.pendingProps.children,u),t.child;case 12:return il(l,t,t.pendingProps.children,u),t.child;case 10:return a=t.pendingProps,Ut(t,t.type,a.value),il(l,t,a.children,u),t.child;case 9:return n=t.type._context,a=t.pendingProps.children,iu(t),n=ml(n),a=a(n),t.flags|=1,il(l,t,a,u),t.child;case 14:return W0(l,t,t.type,t.pendingProps,u);case 15:return hv(l,t,t.type,t.pendingProps,u);case 19:return ov(l,t,u);case 31:return Dh(l,t,u);case 22:return Sv(l,t,u,t.pendingProps);case 24:return iu(t),a=ml(tl),l===null?(n=li(),n===null&&(n=V,e=Pc(),n.pooledCache=e,e.refCount++,e!==null&&(n.pooledCacheLanes|=u),n=e),t.memoizedState={parent:a,cache:n},ui(t),Ut(t,tl,n)):((l.lanes&u)!==0&&(yc(l,t),qa(t,null,null,u),pa()),n=l.memoizedState,e=t.memoizedState,n.parent!==a?(n={parent:a,cache:a},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),Ut(t,tl,a)):(a=e.cache,Ut(t,tl,a),a!==n.cache&&cc(t,[tl],u,!0))),il(l,t,t.pendingProps.children,u),t.child;case 29:throw t.pendingProps}throw Error(b(156,t.tag))}function nt(l){l.flags|=4}function pf(l,t,u,a,n){if((t=(l.mode&32)!==0)&&(t=!1),t){if(l.flags|=16777216,(n&335544128)===n)if(l.stateNode.complete)l.flags|=8192;else if(Vv())l.flags|=8192;else throw eu=ce,ti}else l.flags&=-16777217}function t1(l,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)l.flags&=-16777217;else if(l.flags|=16777216,!vm(t))if(Vv())l.flags|=8192;else throw eu=ce,ti}function pn(l,t){t!==null&&(l.flags|=4),l.flags&16384&&(t=l.tag!==22?x1():536870912,l.lanes|=t,ku|=t)}function oa(l,t){if(!q)switch(l.tailMode){case"hidden":t=l.tail;for(var u=null;t!==null;)t.alternate!==null&&(u=t),t=t.sibling;u===null?l.tail=null:u.sibling=null;break;case"collapsed":u=l.tail;for(var a=null;u!==null;)u.alternate!==null&&(a=u),u=u.sibling;a===null?t||l.tail===null?l.tail=null:l.tail.sibling=null:a.sibling=null}}function K(l){var t=l.alternate!==null&&l.alternate.child===l.child,u=0,a=0;if(t)for(var n=l.child;n!==null;)u|=n.lanes|n.childLanes,a|=n.subtreeFlags&65011712,a|=n.flags&65011712,n.return=l,n=n.sibling;else for(n=l.child;n!==null;)u|=n.lanes|n.childLanes,a|=n.subtreeFlags,a|=n.flags,n.return=l,n=n.sibling;return l.subtreeFlags|=a,l.childLanes=u,t}function Hh(l,t,u){var a=t.pendingProps;switch(Ic(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return K(t),null;case 1:return K(t),null;case 3:return u=t.stateNode,a=null,l!==null&&(a=l.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),St(tl),Ju(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(l===null||l.child===null)&&(Au(t)?nt(t):l===null||l.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Tf())),K(t),null;case 26:var n=t.type,e=t.memoizedState;return l===null?(nt(t),e!==null?(K(t),t1(t,e)):(K(t),pf(t,n,null,a,u))):e?e!==l.memoizedState?(nt(t),K(t),t1(t,e)):(K(t),t.flags&=-16777217):(l=l.memoizedProps,l!==a&&nt(t),K(t),pf(t,n,l,a,u)),null;case 27:if(le(t),u=Gt.current,n=t.type,l!==null&&t.stateNode!=null)l.memoizedProps!==a&&nt(t);else{if(!a){if(t.stateNode===null)throw Error(b(166));return K(t),null}l=Pl.current,Au(t)?p0(t,l):(l=cm(n,a,u),t.stateNode=l,nt(t))}return K(t),null;case 5:if(le(t),n=t.type,l!==null&&t.stateNode!=null)l.memoizedProps!==a&&nt(t);else{if(!a){if(t.stateNode===null)throw Error(b(166));return K(t),null}if(e=Pl.current,Au(t))p0(t,e);else{var f=Te(Gt.current);switch(e){case 1:e=f.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:e=f.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":e=f.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":e=f.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":e=f.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof a.is=="string"?f.createElement("select",{is:a.is}):f.createElement("select"),a.multiple?e.multiple=!0:a.size&&(e.size=a.size);break;default:e=typeof a.is=="string"?f.createElement(n,{is:a.is}):f.createElement(n)}}e[yl]=t,e[Al]=a;l:for(f=t.child;f!==null;){if(f.tag===5||f.tag===6)e.appendChild(f.stateNode);else if(f.tag!==4&&f.tag!==27&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break l;for(;f.sibling===null;){if(f.return===null||f.return===t)break l;f=f.return}f.sibling.return=f.return,f=f.sibling}t.stateNode=e;l:switch(dl(e,n,a),n){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break l;case"img":a=!0;break l;default:a=!1}a&&nt(t)}}return K(t),pf(t,t.type,l===null?null:l.memoizedProps,t.pendingProps,u),null;case 6:if(l&&t.stateNode!=null)l.memoizedProps!==a&&nt(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(b(166));if(l=Gt.current,Au(t)){if(l=t.stateNode,u=t.memoizedProps,a=null,n=vl,n!==null)switch(n.tag){case 27:case 5:a=n.memoizedProps}l[yl]=t,l=!!(l.nodeValue===u||a!==null&&a.suppressHydrationWarning===!0||am(l.nodeValue,u)),l||rt(t,!0)}else l=Te(l).createTextNode(a),l[yl]=t,t.stateNode=l}return K(t),null;case 31:if(u=t.memoizedState,l===null||l.memoizedState!==null){if(a=Au(t),u!==null){if(l===null){if(!a)throw Error(b(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(b(557));l[yl]=t}else cu(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;K(t),l=!1}else u=Tf(),l!==null&&l.memoizedState!==null&&(l.memoizedState.hydrationErrors=u),l=!0;if(!l)return t.flags&256?(Ml(t),t):(Ml(t),null);if((t.flags&128)!==0)throw Error(b(558))}return K(t),null;case 13:if(a=t.memoizedState,l===null||l.memoizedState!==null&&l.memoizedState.dehydrated!==null){if(n=Au(t),a!==null&&a.dehydrated!==null){if(l===null){if(!n)throw Error(b(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(b(317));n[yl]=t}else cu(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;K(t),n=!1}else n=Tf(),l!==null&&l.memoizedState!==null&&(l.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(Ml(t),t):(Ml(t),null)}return Ml(t),(t.flags&128)!==0?(t.lanes=u,t):(u=a!==null,l=l!==null&&l.memoizedState!==null,u&&(a=t.child,n=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(n=a.alternate.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==n&&(a.flags|=2048)),u!==l&&u&&(t.child.flags|=8192),pn(t,t.updateQueue),K(t),null);case 4:return Ju(),l===null&&Mi(t.stateNode.containerInfo),K(t),null;case 10:return St(t.type),K(t),null;case 19:if(cl(k),a=t.memoizedState,a===null)return K(t),null;if(n=(t.flags&128)!==0,e=a.rendering,e===null)if(n)oa(a,!1);else{if(F!==0||l!==null&&(l.flags&128)!==0)for(l=t.child;l!==null;){if(e=ye(l),e!==null){for(t.flags|=128,oa(a,!1),l=e.updateQueue,t.updateQueue=l,pn(t,l),t.subtreeFlags=0,l=u,u=t.child;u!==null;)by(u,l),u=u.sibling;return x(k,k.current&1|2),q&&it(t,a.treeForkCount),t.child}l=l.sibling}a.tail!==null&&Hl()>ge&&(t.flags|=128,n=!0,oa(a,!1),t.lanes=4194304)}else{if(!n)if(l=ye(e),l!==null){if(t.flags|=128,n=!0,l=l.updateQueue,t.updateQueue=l,pn(t,l),oa(a,!0),a.tail===null&&a.tailMode==="hidden"&&!e.alternate&&!q)return K(t),null}else 2*Hl()-a.renderingStartTime>ge&&u!==536870912&&(t.flags|=128,n=!0,oa(a,!1),t.lanes=4194304);a.isBackwards?(e.sibling=t.child,t.child=e):(l=a.last,l!==null?l.sibling=e:t.child=e,a.last=e)}return a.tail!==null?(l=a.tail,a.rendering=l,a.tail=l.sibling,a.renderingStartTime=Hl(),l.sibling=null,u=k.current,x(k,n?u&1|2:u&1),q&&it(t,a.treeForkCount),l):(K(t),null);case 22:case 23:return Ml(t),ai(),a=t.memoizedState!==null,l!==null?l.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(u&536870912)!==0&&(t.flags&128)===0&&(K(t),t.subtreeFlags&6&&(t.flags|=8192)):K(t),u=t.updateQueue,u!==null&&pn(t,u.retryQueue),u=null,l!==null&&l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(u=l.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==u&&(t.flags|=2048),l!==null&&cl(nu),null;case 24:return u=null,l!==null&&(u=l.memoizedState.cache),t.memoizedState.cache!==u&&(t.flags|=2048),St(tl),K(t),null;case 25:return null;case 30:return null}throw Error(b(156,t.tag))}function Nh(l,t){switch(Ic(t),t.tag){case 1:return l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 3:return St(tl),Ju(),l=t.flags,(l&65536)!==0&&(l&128)===0?(t.flags=l&-65537|128,t):null;case 26:case 27:case 5:return le(t),null;case 31:if(t.memoizedState!==null){if(Ml(t),t.alternate===null)throw Error(b(340));cu()}return l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 13:if(Ml(t),l=t.memoizedState,l!==null&&l.dehydrated!==null){if(t.alternate===null)throw Error(b(340));cu()}return l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 19:return cl(k),null;case 4:return Ju(),null;case 10:return St(t.type),null;case 22:case 23:return Ml(t),ai(),l!==null&&cl(nu),l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 24:return St(tl),null;case 25:return null;default:return null}}function bv(l,t){switch(Ic(t),t.tag){case 3:St(tl),Ju();break;case 26:case 27:case 5:le(t);break;case 4:Ju();break;case 31:t.memoizedState!==null&&Ml(t);break;case 13:Ml(t);break;case 19:cl(k);break;case 10:St(t.type);break;case 22:case 23:Ml(t),ai(),l!==null&&cl(nu);break;case 24:St(tl)}}function fn(l,t){try{var u=t.updateQueue,a=u!==null?u.lastEffect:null;if(a!==null){var n=a.next;u=n;do{if((u.tag&l)===l){a=void 0;var e=u.create,f=u.inst;a=e(),f.destroy=a}u=u.next}while(u!==n)}}catch(c){X(t,t.return,c)}}function wt(l,t,u){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var e=n.next;a=e;do{if((a.tag&l)===l){var f=a.inst,c=f.destroy;if(c!==void 0){f.destroy=void 0,n=t;var i=u,m=c;try{m()}catch(g){X(n,i,g)}}}a=a.next}while(a!==e)}}catch(g){X(t,t.return,g)}}function zv(l){var t=l.updateQueue;if(t!==null){var u=l.stateNode;try{Hy(t,u)}catch(a){X(l,l.return,a)}}}function Ev(l,t,u){u.props=mu(l.type,l.memoizedProps),u.state=l.memoizedState;try{u.componentWillUnmount()}catch(a){X(l,t,a)}}function Ya(l,t){try{var u=l.ref;if(u!==null){switch(l.tag){case 26:case 27:case 5:var a=l.stateNode;break;case 30:a=l.stateNode;break;default:a=l.stateNode}typeof u=="function"?l.refCleanup=u(a):u.current=a}}catch(n){X(l,t,n)}}function Il(l,t){var u=l.ref,a=l.refCleanup;if(u!==null)if(typeof a=="function")try{a()}catch(n){X(l,t,n)}finally{l.refCleanup=null,l=l.alternate,l!=null&&(l.refCleanup=null)}else if(typeof u=="function")try{u(null)}catch(n){X(l,t,n)}else u.current=null}function Tv(l){var t=l.type,u=l.memoizedProps,a=l.stateNode;try{l:switch(t){case"button":case"input":case"select":case"textarea":u.autoFocus&&a.focus();break l;case"img":u.src?a.src=u.src:u.srcSet&&(a.srcset=u.srcSet)}}catch(n){X(l,l.return,n)}}function qf(l,t,u){try{var a=l.stateNode;$h(a,l.type,u,t),a[Al]=t}catch(n){X(l,l.return,n)}}function Av(l){return l.tag===5||l.tag===3||l.tag===26||l.tag===27&&Ft(l.type)||l.tag===4}function Rf(l){l:for(;;){for(;l.sibling===null;){if(l.return===null||Av(l.return))return null;l=l.return}for(l.sibling.return=l.return,l=l.sibling;l.tag!==5&&l.tag!==6&&l.tag!==18;){if(l.tag===27&&Ft(l.type)||l.flags&2||l.child===null||l.tag===4)continue l;l.child.return=l,l=l.child}if(!(l.flags&2))return l.stateNode}}function Ec(l,t,u){var a=l.tag;if(a===5||a===6)l=l.stateNode,t?(u.nodeType===9?u.body:u.nodeName==="HTML"?u.ownerDocument.body:u).insertBefore(l,t):(t=u.nodeType===9?u.body:u.nodeName==="HTML"?u.ownerDocument.body:u,t.appendChild(l),u=u._reactRootContainer,u!=null||t.onclick!==null||(t.onclick=mt));else if(a!==4&&(a===27&&Ft(l.type)&&(u=l.stateNode,t=null),l=l.child,l!==null))for(Ec(l,t,u),l=l.sibling;l!==null;)Ec(l,t,u),l=l.sibling}function Se(l,t,u){var a=l.tag;if(a===5||a===6)l=l.stateNode,t?u.insertBefore(l,t):u.appendChild(l);else if(a!==4&&(a===27&&Ft(l.type)&&(u=l.stateNode),l=l.child,l!==null))for(Se(l,t,u),l=l.sibling;l!==null;)Se(l,t,u),l=l.sibling}function Ov(l){var t=l.stateNode,u=l.memoizedProps;try{for(var a=l.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);dl(t,a,u),t[yl]=l,t[Al]=u}catch(e){X(l,l.return,e)}}var yt=!1,ll=!1,Yf=!1,u1=typeof WeakSet=="function"?WeakSet:Set,el=null;function ph(l,t){if(l=l.containerInfo,Uc=Me,l=vy(l),wc(l)){if("selectionStart"in l)var u={start:l.selectionStart,end:l.selectionEnd};else l:{u=(u=l.ownerDocument)&&u.defaultView||window;var a=u.getSelection&&u.getSelection();if(a&&a.rangeCount!==0){u=a.anchorNode;var n=a.anchorOffset,e=a.focusNode;a=a.focusOffset;try{u.nodeType,e.nodeType}catch{u=null;break l}var f=0,c=-1,i=-1,m=0,g=0,s=l,h=null;t:for(;;){for(var S;s!==u||n!==0&&s.nodeType!==3||(c=f+n),s!==e||a!==0&&s.nodeType!==3||(i=f+a),s.nodeType===3&&(f+=s.nodeValue.length),(S=s.firstChild)!==null;)h=s,s=S;for(;;){if(s===l)break t;if(h===u&&++m===n&&(c=f),h===e&&++g===a&&(i=f),(S=s.nextSibling)!==null)break;s=h,h=s.parentNode}s=S}u=c===-1||i===-1?null:{start:c,end:i}}else u=null}u=u||{start:0,end:0}}else u=null;for(Hc={focusedElem:l,selectionRange:u},Me=!1,el=t;el!==null;)if(t=el,l=t.child,(t.subtreeFlags&1028)!==0&&l!==null)l.return=t,el=l;else for(;el!==null;){switch(t=el,e=t.alternate,l=t.flags,t.tag){case 0:if((l&4)!==0&&(l=t.updateQueue,l=l!==null?l.events:null,l!==null))for(u=0;u<l.length;u++)n=l[u],n.ref.impl=n.nextImpl;break;case 11:case 15:break;case 1:if((l&1024)!==0&&e!==null){l=void 0,u=t,n=e.memoizedProps,e=e.memoizedState,a=u.stateNode;try{var z=mu(u.type,n);l=a.getSnapshotBeforeUpdate(z,e),a.__reactInternalSnapshotBeforeUpdate=l}catch(A){X(u,u.return,A)}}break;case 3:if((l&1024)!==0){if(l=t.stateNode.containerInfo,u=l.nodeType,u===9)pc(l);else if(u===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":pc(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((l&1024)!==0)throw Error(b(163))}if(l=t.sibling,l!==null){l.return=t.return,el=l;break}el=t.return}}function _v(l,t,u){var a=u.flags;switch(u.tag){case 0:case 11:case 15:ft(l,u),a&4&&fn(5,u);break;case 1:if(ft(l,u),a&4)if(l=u.stateNode,t===null)try{l.componentDidMount()}catch(f){X(u,u.return,f)}else{var n=mu(u.type,t.memoizedProps);t=t.memoizedState;try{l.componentDidUpdate(n,t,l.__reactInternalSnapshotBeforeUpdate)}catch(f){X(u,u.return,f)}}a&64&&zv(u),a&512&&Ya(u,u.return);break;case 3:if(ft(l,u),a&64&&(l=u.updateQueue,l!==null)){if(t=null,u.child!==null)switch(u.child.tag){case 27:case 5:t=u.child.stateNode;break;case 1:t=u.child.stateNode}try{Hy(l,t)}catch(f){X(u,u.return,f)}}break;case 27:t===null&&a&4&&Ov(u);case 26:case 5:ft(l,u),t===null&&a&4&&Tv(u),a&512&&Ya(u,u.return);break;case 12:ft(l,u);break;case 31:ft(l,u),a&4&&Uv(l,u);break;case 13:ft(l,u),a&4&&Hv(l,u),a&64&&(l=u.memoizedState,l!==null&&(l=l.dehydrated,l!==null&&(u=jh.bind(null,u),a2(l,u))));break;case 22:if(a=u.memoizedState!==null||yt,!a){t=t!==null&&t.memoizedState!==null||ll,n=yt;var e=ll;yt=a,(ll=t)&&!e?ct(l,u,(u.subtreeFlags&8772)!==0):ft(l,u),yt=n,ll=e}break;case 30:break;default:ft(l,u)}}function Mv(l){var t=l.alternate;t!==null&&(l.alternate=null,Mv(t)),l.child=null,l.deletions=null,l.sibling=null,l.tag===5&&(t=l.stateNode,t!==null&&Vc(t)),l.stateNode=null,l.return=null,l.dependencies=null,l.memoizedProps=null,l.memoizedState=null,l.pendingProps=null,l.stateNode=null,l.updateQueue=null}var W=null,zl=!1;function et(l,t,u){for(u=u.child;u!==null;)Dv(l,t,u),u=u.sibling}function Dv(l,t,u){if(Nl&&typeof Nl.onCommitFiberUnmount=="function")try{Nl.onCommitFiberUnmount(Pa,u)}catch{}switch(u.tag){case 26:ll||Il(u,t),et(l,t,u),u.memoizedState?u.memoizedState.count--:u.stateNode&&(u=u.stateNode,u.parentNode.removeChild(u));break;case 27:ll||Il(u,t);var a=W,n=zl;Ft(u.type)&&(W=u.stateNode,zl=!1),et(l,t,u),Xa(u.stateNode),W=a,zl=n;break;case 5:ll||Il(u,t);case 6:if(a=W,n=zl,W=null,et(l,t,u),W=a,zl=n,W!==null)if(zl)try{(W.nodeType===9?W.body:W.nodeName==="HTML"?W.ownerDocument.body:W).removeChild(u.stateNode)}catch(e){X(u,t,e)}else try{W.removeChild(u.stateNode)}catch(e){X(u,t,e)}break;case 18:W!==null&&(zl?(l=W,s1(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,u.stateNode),ta(l)):s1(W,u.stateNode));break;case 4:a=W,n=zl,W=u.stateNode.containerInfo,zl=!0,et(l,t,u),W=a,zl=n;break;case 0:case 11:case 14:case 15:wt(2,u,t),ll||wt(4,u,t),et(l,t,u);break;case 1:ll||(Il(u,t),a=u.stateNode,typeof a.componentWillUnmount=="function"&&Ev(u,t,a)),et(l,t,u);break;case 21:et(l,t,u);break;case 22:ll=(a=ll)||u.memoizedState!==null,et(l,t,u),ll=a;break;default:et(l,t,u)}}function Uv(l,t){if(t.memoizedState===null&&(l=t.alternate,l!==null&&(l=l.memoizedState,l!==null))){l=l.dehydrated;try{ta(l)}catch(u){X(t,t.return,u)}}}function Hv(l,t){if(t.memoizedState===null&&(l=t.alternate,l!==null&&(l=l.memoizedState,l!==null&&(l=l.dehydrated,l!==null))))try{ta(l)}catch(u){X(t,t.return,u)}}function qh(l){switch(l.tag){case 31:case 13:case 19:var t=l.stateNode;return t===null&&(t=l.stateNode=new u1),t;case 22:return l=l.stateNode,t=l._retryCache,t===null&&(t=l._retryCache=new u1),t;default:throw Error(b(435,l.tag))}}function qn(l,t){var u=qh(l);t.forEach(function(a){if(!u.has(a)){u.add(a);var n=Zh.bind(null,l,a);a.then(n,n)}})}function sl(l,t){var u=t.deletions;if(u!==null)for(var a=0;a<u.length;a++){var n=u[a],e=l,f=t,c=f;l:for(;c!==null;){switch(c.tag){case 27:if(Ft(c.type)){W=c.stateNode,zl=!1;break l}break;case 5:W=c.stateNode,zl=!1;break l;case 3:case 4:W=c.stateNode.containerInfo,zl=!0;break l}c=c.return}if(W===null)throw Error(b(160));Dv(e,f,n),W=null,zl=!1,e=n.alternate,e!==null&&(e.return=null),n.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Nv(t,l),t=t.sibling}var rl=null;function Nv(l,t){var u=l.alternate,a=l.flags;switch(l.tag){case 0:case 11:case 14:case 15:sl(t,l),bl(l),a&4&&(wt(3,l,l.return),fn(3,l),wt(5,l,l.return));break;case 1:sl(t,l),bl(l),a&512&&(ll||u===null||Il(u,u.return)),a&64&&yt&&(l=l.updateQueue,l!==null&&(a=l.callbacks,a!==null&&(u=l.shared.hiddenCallbacks,l.shared.hiddenCallbacks=u===null?a:u.concat(a))));break;case 26:var n=rl;if(sl(t,l),bl(l),a&512&&(ll||u===null||Il(u,u.return)),a&4){var e=u!==null?u.memoizedState:null;if(a=l.memoizedState,u===null)if(a===null)if(l.stateNode===null){l:{a=l.type,u=l.memoizedProps,n=n.ownerDocument||n;t:switch(a){case"title":e=n.getElementsByTagName("title")[0],(!e||e[un]||e[yl]||e.namespaceURI==="http://www.w3.org/2000/svg"||e.hasAttribute("itemprop"))&&(e=n.createElement(a),n.head.insertBefore(e,n.querySelector("head > title"))),dl(e,a,u),e[yl]=l,fl(e),a=e;break l;case"link":var f=_1("link","href",n).get(a+(u.href||""));if(f){for(var c=0;c<f.length;c++)if(e=f[c],e.getAttribute("href")===(u.href==null||u.href===""?null:u.href)&&e.getAttribute("rel")===(u.rel==null?null:u.rel)&&e.getAttribute("title")===(u.title==null?null:u.title)&&e.getAttribute("crossorigin")===(u.crossOrigin==null?null:u.crossOrigin)){f.splice(c,1);break t}}e=n.createElement(a),dl(e,a,u),n.head.appendChild(e);break;case"meta":if(f=_1("meta","content",n).get(a+(u.content||""))){for(c=0;c<f.length;c++)if(e=f[c],e.getAttribute("content")===(u.content==null?null:""+u.content)&&e.getAttribute("name")===(u.name==null?null:u.name)&&e.getAttribute("property")===(u.property==null?null:u.property)&&e.getAttribute("http-equiv")===(u.httpEquiv==null?null:u.httpEquiv)&&e.getAttribute("charset")===(u.charSet==null?null:u.charSet)){f.splice(c,1);break t}}e=n.createElement(a),dl(e,a,u),n.head.appendChild(e);break;default:throw Error(b(468,a))}e[yl]=l,fl(e),a=e}l.stateNode=a}else M1(n,l.type,l.stateNode);else l.stateNode=O1(n,a,l.memoizedProps);else e!==a?(e===null?u.stateNode!==null&&(u=u.stateNode,u.parentNode.removeChild(u)):e.count--,a===null?M1(n,l.type,l.stateNode):O1(n,a,l.memoizedProps)):a===null&&l.stateNode!==null&&qf(l,l.memoizedProps,u.memoizedProps)}break;case 27:sl(t,l),bl(l),a&512&&(ll||u===null||Il(u,u.return)),u!==null&&a&4&&qf(l,l.memoizedProps,u.memoizedProps);break;case 5:if(sl(t,l),bl(l),a&512&&(ll||u===null||Il(u,u.return)),l.flags&32){n=l.stateNode;try{wu(n,"")}catch(z){X(l,l.return,z)}}a&4&&l.stateNode!=null&&(n=l.memoizedProps,qf(l,n,u!==null?u.memoizedProps:n)),a&1024&&(Yf=!0);break;case 6:if(sl(t,l),bl(l),a&4){if(l.stateNode===null)throw Error(b(162));a=l.memoizedProps,u=l.stateNode;try{u.nodeValue=a}catch(z){X(l,l.return,z)}}break;case 3:if($n=null,n=rl,rl=Ae(t.containerInfo),sl(t,l),rl=n,bl(l),a&4&&u!==null&&u.memoizedState.isDehydrated)try{ta(t.containerInfo)}catch(z){X(l,l.return,z)}Yf&&(Yf=!1,pv(l));break;case 4:a=rl,rl=Ae(l.stateNode.containerInfo),sl(t,l),bl(l),rl=a;break;case 12:sl(t,l),bl(l);break;case 31:sl(t,l),bl(l),a&4&&(a=l.updateQueue,a!==null&&(l.updateQueue=null,qn(l,a)));break;case 13:sl(t,l),bl(l),l.child.flags&8192&&l.memoizedState!==null!=(u!==null&&u.memoizedState!==null)&&(Qe=Hl()),a&4&&(a=l.updateQueue,a!==null&&(l.updateQueue=null,qn(l,a)));break;case 22:n=l.memoizedState!==null;var i=u!==null&&u.memoizedState!==null,m=yt,g=ll;if(yt=m||n,ll=g||i,sl(t,l),ll=g,yt=m,bl(l),a&8192)l:for(t=l.stateNode,t._visibility=n?t._visibility&-2:t._visibility|1,n&&(u===null||i||yt||ll||tu(l)),u=null,t=l;;){if(t.tag===5||t.tag===26){if(u===null){i=u=t;try{if(e=i.stateNode,n)f=e.style,typeof f.setProperty=="function"?f.setProperty("display","none","important"):f.display="none";else{c=i.stateNode;var s=i.memoizedProps.style,h=s!=null&&s.hasOwnProperty("display")?s.display:null;c.style.display=h==null||typeof h=="boolean"?"":(""+h).trim()}}catch(z){X(i,i.return,z)}}}else if(t.tag===6){if(u===null){i=t;try{i.stateNode.nodeValue=n?"":i.memoizedProps}catch(z){X(i,i.return,z)}}}else if(t.tag===18){if(u===null){i=t;try{var S=i.stateNode;n?b1(S,!0):b1(i.stateNode,!1)}catch(z){X(i,i.return,z)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===l)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===l)break l;for(;t.sibling===null;){if(t.return===null||t.return===l)break l;u===t&&(u=null),t=t.return}u===t&&(u=null),t.sibling.return=t.return,t=t.sibling}a&4&&(a=l.updateQueue,a!==null&&(u=a.retryQueue,u!==null&&(a.retryQueue=null,qn(l,u))));break;case 19:sl(t,l),bl(l),a&4&&(a=l.updateQueue,a!==null&&(l.updateQueue=null,qn(l,a)));break;case 30:break;case 21:break;default:sl(t,l),bl(l)}}function bl(l){var t=l.flags;if(t&2){try{for(var u,a=l.return;a!==null;){if(Av(a)){u=a;break}a=a.return}if(u==null)throw Error(b(160));switch(u.tag){case 27:var n=u.stateNode,e=Rf(l);Se(l,e,n);break;case 5:var f=u.stateNode;u.flags&32&&(wu(f,""),u.flags&=-33);var c=Rf(l);Se(l,c,f);break;case 3:case 4:var i=u.stateNode.containerInfo,m=Rf(l);Ec(l,m,i);break;default:throw Error(b(161))}}catch(g){X(l,l.return,g)}l.flags&=-3}t&4096&&(l.flags&=-4097)}function pv(l){if(l.subtreeFlags&1024)for(l=l.child;l!==null;){var t=l;pv(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),l=l.sibling}}function ft(l,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)_v(l,t.alternate,t),t=t.sibling}function tu(l){for(l=l.child;l!==null;){var t=l;switch(t.tag){case 0:case 11:case 14:case 15:wt(4,t,t.return),tu(t);break;case 1:Il(t,t.return);var u=t.stateNode;typeof u.componentWillUnmount=="function"&&Ev(t,t.return,u),tu(t);break;case 27:Xa(t.stateNode);case 26:case 5:Il(t,t.return),tu(t);break;case 22:t.memoizedState===null&&tu(t);break;case 30:tu(t);break;default:tu(t)}l=l.sibling}}function ct(l,t,u){for(u=u&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var a=t.alternate,n=l,e=t,f=e.flags;switch(e.tag){case 0:case 11:case 15:ct(n,e,u),fn(4,e);break;case 1:if(ct(n,e,u),a=e,n=a.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(m){X(a,a.return,m)}if(a=e,n=a.updateQueue,n!==null){var c=a.stateNode;try{var i=n.shared.hiddenCallbacks;if(i!==null)for(n.shared.hiddenCallbacks=null,n=0;n<i.length;n++)Uy(i[n],c)}catch(m){X(a,a.return,m)}}u&&f&64&&zv(e),Ya(e,e.return);break;case 27:Ov(e);case 26:case 5:ct(n,e,u),u&&a===null&&f&4&&Tv(e),Ya(e,e.return);break;case 12:ct(n,e,u);break;case 31:ct(n,e,u),u&&f&4&&Uv(n,e);break;case 13:ct(n,e,u),u&&f&4&&Hv(n,e);break;case 22:e.memoizedState===null&&ct(n,e,u),Ya(e,e.return);break;case 30:break;default:ct(n,e,u)}t=t.sibling}}function zi(l,t){var u=null;l!==null&&l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(u=l.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==u&&(l!=null&&l.refCount++,u!=null&&nn(u))}function Ei(l,t){l=null,t.alternate!==null&&(l=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==l&&(t.refCount++,l!=null&&nn(l))}function Jl(l,t,u,a){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)qv(l,t,u,a),t=t.sibling}function qv(l,t,u,a){var n=t.flags;switch(t.tag){case 0:case 11:case 15:Jl(l,t,u,a),n&2048&&fn(9,t);break;case 1:Jl(l,t,u,a);break;case 3:Jl(l,t,u,a),n&2048&&(l=null,t.alternate!==null&&(l=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==l&&(t.refCount++,l!=null&&nn(l)));break;case 12:if(n&2048){Jl(l,t,u,a),l=t.stateNode;try{var e=t.memoizedProps,f=e.id,c=e.onPostCommit;typeof c=="function"&&c(f,t.alternate===null?"mount":"update",l.passiveEffectDuration,-0)}catch(i){X(t,t.return,i)}}else Jl(l,t,u,a);break;case 31:Jl(l,t,u,a);break;case 13:Jl(l,t,u,a);break;case 23:break;case 22:e=t.stateNode,f=t.alternate,t.memoizedState!==null?e._visibility&2?Jl(l,t,u,a):Ba(l,t):e._visibility&2?Jl(l,t,u,a):(e._visibility|=2,_u(l,t,u,a,(t.subtreeFlags&10256)!==0||!1)),n&2048&&zi(f,t);break;case 24:Jl(l,t,u,a),n&2048&&Ei(t.alternate,t);break;default:Jl(l,t,u,a)}}function _u(l,t,u,a,n){for(n=n&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var e=l,f=t,c=u,i=a,m=f.flags;switch(f.tag){case 0:case 11:case 15:_u(e,f,c,i,n),fn(8,f);break;case 23:break;case 22:var g=f.stateNode;f.memoizedState!==null?g._visibility&2?_u(e,f,c,i,n):Ba(e,f):(g._visibility|=2,_u(e,f,c,i,n)),n&&m&2048&&zi(f.alternate,f);break;case 24:_u(e,f,c,i,n),n&&m&2048&&Ei(f.alternate,f);break;default:_u(e,f,c,i,n)}t=t.sibling}}function Ba(l,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var u=l,a=t,n=a.flags;switch(a.tag){case 22:Ba(u,a),n&2048&&zi(a.alternate,a);break;case 24:Ba(u,a),n&2048&&Ei(a.alternate,a);break;default:Ba(u,a)}t=t.sibling}}var _a=8192;function Ou(l,t,u){if(l.subtreeFlags&_a)for(l=l.child;l!==null;)Rv(l,t,u),l=l.sibling}function Rv(l,t,u){switch(l.tag){case 26:Ou(l,t,u),l.flags&_a&&l.memoizedState!==null&&g2(u,rl,l.memoizedState,l.memoizedProps);break;case 5:Ou(l,t,u);break;case 3:case 4:var a=rl;rl=Ae(l.stateNode.containerInfo),Ou(l,t,u),rl=a;break;case 22:l.memoizedState===null&&(a=l.alternate,a!==null&&a.memoizedState!==null?(a=_a,_a=16777216,Ou(l,t,u),_a=a):Ou(l,t,u));break;default:Ou(l,t,u)}}function Yv(l){var t=l.alternate;if(t!==null&&(l=t.child,l!==null)){t.child=null;do t=l.sibling,l.sibling=null,l=t;while(l!==null)}}function sa(l){var t=l.deletions;if((l.flags&16)!==0){if(t!==null)for(var u=0;u<t.length;u++){var a=t[u];el=a,Cv(a,l)}Yv(l)}if(l.subtreeFlags&10256)for(l=l.child;l!==null;)Bv(l),l=l.sibling}function Bv(l){switch(l.tag){case 0:case 11:case 15:sa(l),l.flags&2048&&wt(9,l,l.return);break;case 3:sa(l);break;case 12:sa(l);break;case 22:var t=l.stateNode;l.memoizedState!==null&&t._visibility&2&&(l.return===null||l.return.tag!==13)?(t._visibility&=-3,wn(l)):sa(l);break;default:sa(l)}}function wn(l){var t=l.deletions;if((l.flags&16)!==0){if(t!==null)for(var u=0;u<t.length;u++){var a=t[u];el=a,Cv(a,l)}Yv(l)}for(l=l.child;l!==null;){switch(t=l,t.tag){case 0:case 11:case 15:wt(8,t,t.return),wn(t);break;case 22:u=t.stateNode,u._visibility&2&&(u._visibility&=-3,wn(t));break;default:wn(t)}l=l.sibling}}function Cv(l,t){for(;el!==null;){var u=el;switch(u.tag){case 0:case 11:case 15:wt(8,u,t);break;case 23:case 22:if(u.memoizedState!==null&&u.memoizedState.cachePool!==null){var a=u.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:nn(u.memoizedState.cache)}if(a=u.child,a!==null)a.return=u,el=a;else l:for(u=l;el!==null;){a=el;var n=a.sibling,e=a.return;if(Mv(a),a===u){el=null;break l}if(n!==null){n.return=e,el=n;break l}el=e}}}var Rh={getCacheForType:function(l){var t=ml(tl),u=t.data.get(l);return u===void 0&&(u=l(),t.data.set(l,u)),u},cacheSignal:function(){return ml(tl).controller.signal}},Yh=typeof WeakMap=="function"?WeakMap:Map,B=0,V=null,H=null,p=0,G=0,_l=null,Yt=!1,fa=!1,Ti=!1,Et=0,F=0,Wt=0,fu=0,Ai=0,Ul=0,ku=0,Ca=null,El=null,Tc=!1,Qe=0,Gv=0,ge=1/0,oe=null,Zt=null,al=0,Vt=null,Iu=null,gt=0,Ac=0,Oc=null,Xv=null,Ga=0,_c=null;function ql(){return(B&2)!==0&&p!==0?p&-p:O.T!==null?_i():r1()}function Qv(){if(Ul===0)if((p&536870912)===0||q){var l=Tn;Tn<<=1,(Tn&3932160)===0&&(Tn=262144),Ul=l}else Ul=536870912;return l=Yl.current,l!==null&&(l.flags|=32),Ul}function Tl(l,t,u){(l===V&&(G===2||G===9)||l.cancelPendingCommit!==null)&&(Pu(l,0),Bt(l,p,Ul,!1)),tn(l,u),((B&2)===0||l!==V)&&(l===V&&((B&2)===0&&(fu|=u),F===4&&Bt(l,p,Ul,!1)),tt(l))}function jv(l,t,u){if((B&6)!==0)throw Error(b(327));var a=!u&&(t&127)===0&&(t&l.expiredLanes)===0||ln(l,t),n=a?Gh(l,t):Bf(l,t,!0),e=a;do{if(n===0){fa&&!a&&Bt(l,t,0,!1);break}else{if(u=l.current.alternate,e&&!Bh(u)){n=Bf(l,t,!1),e=!1;continue}if(n===2){if(e=t,l.errorRecoveryDisabledLanes&e)var f=0;else f=l.pendingLanes&-536870913,f=f!==0?f:f&536870912?536870912:0;if(f!==0){t=f;l:{var c=l;n=Ca;var i=c.current.memoizedState.isDehydrated;if(i&&(Pu(c,f).flags|=256),f=Bf(c,f,!1),f!==2){if(Ti&&!i){c.errorRecoveryDisabledLanes|=e,fu|=e,n=4;break l}e=El,El=n,e!==null&&(El===null?El=e:El.push.apply(El,e))}n=f}if(e=!1,n!==2)continue}}if(n===1){Pu(l,0),Bt(l,t,0,!0);break}l:{switch(a=l,e=n,e){case 0:case 1:throw Error(b(345));case 4:if((t&4194048)!==t)break;case 6:Bt(a,t,Ul,!Yt);break l;case 2:El=null;break;case 3:case 5:break;default:throw Error(b(329))}if((t&62914560)===t&&(n=Qe+300-Hl(),10<n)){if(Bt(a,t,Ul,!Yt),Ue(a,0,!0)!==0)break l;gt=t,a.timeoutHandle=em(a1.bind(null,a,u,El,oe,Tc,t,Ul,fu,ku,Yt,e,"Throttled",-0,0),n);break l}a1(a,u,El,oe,Tc,t,Ul,fu,ku,Yt,e,null,-0,0)}}break}while(!0);tt(l)}function a1(l,t,u,a,n,e,f,c,i,m,g,s,h,S){if(l.timeoutHandle=-1,s=t.subtreeFlags,s&8192||(s&16785408)===16785408){s={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:mt},Rv(t,e,s);var z=(e&62914560)===e?Qe-Hl():(e&4194048)===e?Gv-Hl():0;if(z=o2(s,z),z!==null){gt=e,l.cancelPendingCommit=z(e1.bind(null,l,t,e,u,a,n,f,c,i,g,s,null,h,S)),Bt(l,e,f,!m);return}}e1(l,t,e,u,a,n,f,c,i)}function Bh(l){for(var t=l;;){var u=t.tag;if((u===0||u===11||u===15)&&t.flags&16384&&(u=t.updateQueue,u!==null&&(u=u.stores,u!==null)))for(var a=0;a<u.length;a++){var n=u[a],e=n.getSnapshot;n=n.value;try{if(!Rl(e(),n))return!1}catch{return!1}}if(u=t.child,t.subtreeFlags&16384&&u!==null)u.return=t,t=u;else{if(t===l)break;for(;t.sibling===null;){if(t.return===null||t.return===l)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Bt(l,t,u,a){t&=~Ai,t&=~fu,l.suspendedLanes|=t,l.pingedLanes&=~t,a&&(l.warmLanes|=t),a=l.expirationTimes;for(var n=t;0<n;){var e=31-pl(n),f=1<<e;a[e]=-1,n&=~f}u!==0&&L1(l,u,t)}function je(){return(B&6)===0?(cn(0,!1),!1):!0}function Oi(){if(H!==null){if(G===0)var l=H.return;else l=H,dt=ou=null,ii(l),xu=null,Ka=0,l=H;for(;l!==null;)bv(l.alternate,l),l=l.return;H=null}}function Pu(l,t){var u=l.timeoutHandle;u!==-1&&(l.timeoutHandle=-1,Ih(u)),u=l.cancelPendingCommit,u!==null&&(l.cancelPendingCommit=null,u()),gt=0,Oi(),V=l,H=u=ht(l.current,null),p=t,G=0,_l=null,Yt=!1,fa=ln(l,t),Ti=!1,ku=Ul=Ai=fu=Wt=F=0,El=Ca=null,Tc=!1,(t&8)!==0&&(t|=t&32);var a=l.entangledLanes;if(a!==0)for(l=l.entanglements,a&=t;0<a;){var n=31-pl(a),e=1<<n;t|=l[n],a&=~e}return Et=t,qe(),u}function Zv(l,t){M=null,O.H=ra,t===ea||t===Ye?(t=C0(),G=3):t===ti?(t=C0(),G=4):G=t===si?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,_l=t,H===null&&(F=1,de(l,Zl(t,l.current)))}function Vv(){var l=Yl.current;return l===null?!0:(p&4194048)===p?xl===null:(p&62914560)===p||(p&536870912)!==0?l===xl:!1}function xv(){var l=O.H;return O.H=ra,l===null?ra:l}function Lv(){var l=O.A;return O.A=Rh,l}function se(){F=4,Yt||(p&4194048)!==p&&Yl.current!==null||(fa=!0),(Wt&134217727)===0&&(fu&134217727)===0||V===null||Bt(V,p,Ul,!1)}function Bf(l,t,u){var a=B;B|=2;var n=xv(),e=Lv();(V!==l||p!==t)&&(oe=null,Pu(l,t)),t=!1;var f=F;l:do try{if(G!==0&&H!==null){var c=H,i=_l;switch(G){case 8:Oi(),f=6;break l;case 3:case 2:case 9:case 6:Yl.current===null&&(t=!0);var m=G;if(G=0,_l=null,Xu(l,c,i,m),u&&fa){f=0;break l}break;default:m=G,G=0,_l=null,Xu(l,c,i,m)}}Ch(),f=F;break}catch(g){Zv(l,g)}while(!0);return t&&l.shellSuspendCounter++,dt=ou=null,B=a,O.H=n,O.A=e,H===null&&(V=null,p=0,qe()),f}function Ch(){for(;H!==null;)Kv(H)}function Gh(l,t){var u=B;B|=2;var a=xv(),n=Lv();V!==l||p!==t?(oe=null,ge=Hl()+500,Pu(l,t)):fa=ln(l,t);l:do try{if(G!==0&&H!==null){t=H;var e=_l;t:switch(G){case 1:G=0,_l=null,Xu(l,t,e,1);break;case 2:case 9:if(B0(e)){G=0,_l=null,n1(t);break}t=function(){G!==2&&G!==9||V!==l||(G=7),tt(l)},e.then(t,t);break l;case 3:G=7;break l;case 4:G=5;break l;case 7:B0(e)?(G=0,_l=null,n1(t)):(G=0,_l=null,Xu(l,t,e,7));break;case 5:var f=null;switch(H.tag){case 26:f=H.memoizedState;case 5:case 27:var c=H;if(f?vm(f):c.stateNode.complete){G=0,_l=null;var i=c.sibling;if(i!==null)H=i;else{var m=c.return;m!==null?(H=m,Ze(m)):H=null}break t}}G=0,_l=null,Xu(l,t,e,5);break;case 6:G=0,_l=null,Xu(l,t,e,6);break;case 8:Oi(),F=6;break l;default:throw Error(b(462))}}Xh();break}catch(g){Zv(l,g)}while(!0);return dt=ou=null,O.H=a,O.A=n,B=u,H!==null?0:(V=null,p=0,qe(),F)}function Xh(){for(;H!==null&&!fd();)Kv(H)}function Kv(l){var t=sv(l.alternate,l,Et);l.memoizedProps=l.pendingProps,t===null?Ze(l):H=t}function n1(l){var t=l,u=t.alternate;switch(t.tag){case 15:case 0:t=k0(u,t,t.pendingProps,t.type,void 0,p);break;case 11:t=k0(u,t,t.pendingProps,t.type.render,t.ref,p);break;case 5:ii(t);default:bv(u,t),t=H=by(t,Et),t=sv(u,t,Et)}l.memoizedProps=l.pendingProps,t===null?Ze(l):H=t}function Xu(l,t,u,a){dt=ou=null,ii(t),xu=null,Ka=0;var n=t.return;try{if(Mh(l,n,t,u,p)){F=1,de(l,Zl(u,l.current)),H=null;return}}catch(e){if(n!==null)throw H=n,e;F=1,de(l,Zl(u,l.current)),H=null;return}t.flags&32768?(q||a===1?l=!0:fa||(p&536870912)!==0?l=!1:(Yt=l=!0,(a===2||a===9||a===3||a===6)&&(a=Yl.current,a!==null&&a.tag===13&&(a.flags|=16384))),Jv(t,l)):Ze(t)}function Ze(l){var t=l;do{if((t.flags&32768)!==0){Jv(t,Yt);return}l=t.return;var u=Hh(t.alternate,t,Et);if(u!==null){H=u;return}if(t=t.sibling,t!==null){H=t;return}H=t=l}while(t!==null);F===0&&(F=5)}function Jv(l,t){do{var u=Nh(l.alternate,l);if(u!==null){u.flags&=32767,H=u;return}if(u=l.return,u!==null&&(u.flags|=32768,u.subtreeFlags=0,u.deletions=null),!t&&(l=l.sibling,l!==null)){H=l;return}H=l=u}while(l!==null);F=6,H=null}function e1(l,t,u,a,n,e,f,c,i){l.cancelPendingCommit=null;do Ve();while(al!==0);if((B&6)!==0)throw Error(b(327));if(t!==null){if(t===l.current)throw Error(b(177));if(e=t.lanes|t.childLanes,e|=Wc,od(l,u,e,f,c,i),l===V&&(H=V=null,p=0),Iu=t,Vt=l,gt=u,Ac=e,Oc=n,Xv=a,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(l.callbackNode=null,l.callbackPriority=0,Vh(te,function(){return Fv(),null})):(l.callbackNode=null,l.callbackPriority=0),a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=O.T,O.T=null,n=C.p,C.p=2,f=B,B|=4;try{ph(l,t,u)}finally{B=f,C.p=n,O.T=a}}al=1,rv(),wv(),Wv()}}function rv(){if(al===1){al=0;var l=Vt,t=Iu,u=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||u){u=O.T,O.T=null;var a=C.p;C.p=2;var n=B;B|=4;try{Nv(t,l);var e=Hc,f=vy(l.containerInfo),c=e.focusedElem,i=e.selectionRange;if(f!==c&&c&&c.ownerDocument&&yy(c.ownerDocument.documentElement,c)){if(i!==null&&wc(c)){var m=i.start,g=i.end;if(g===void 0&&(g=m),"selectionStart"in c)c.selectionStart=m,c.selectionEnd=Math.min(g,c.value.length);else{var s=c.ownerDocument||document,h=s&&s.defaultView||window;if(h.getSelection){var S=h.getSelection(),z=c.textContent.length,A=Math.min(i.start,z),Q=i.end===void 0?A:Math.min(i.end,z);!S.extend&&A>Q&&(f=Q,Q=A,A=f);var v=U0(c,A),y=U0(c,Q);if(v&&y&&(S.rangeCount!==1||S.anchorNode!==v.node||S.anchorOffset!==v.offset||S.focusNode!==y.node||S.focusOffset!==y.offset)){var d=s.createRange();d.setStart(v.node,v.offset),S.removeAllRanges(),A>Q?(S.addRange(d),S.extend(y.node,y.offset)):(d.setEnd(y.node,y.offset),S.addRange(d))}}}}for(s=[],S=c;S=S.parentNode;)S.nodeType===1&&s.push({element:S,left:S.scrollLeft,top:S.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<s.length;c++){var o=s[c];o.element.scrollLeft=o.left,o.element.scrollTop=o.top}}Me=!!Uc,Hc=Uc=null}finally{B=n,C.p=a,O.T=u}}l.current=t,al=2}}function wv(){if(al===2){al=0;var l=Vt,t=Iu,u=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||u){u=O.T,O.T=null;var a=C.p;C.p=2;var n=B;B|=4;try{_v(l,t.alternate,t)}finally{B=n,C.p=a,O.T=u}}al=3}}function Wv(){if(al===4||al===3){al=0,cd();var l=Vt,t=Iu,u=gt,a=Xv;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?al=5:(al=0,Iu=Vt=null,$v(l,l.pendingLanes));var n=l.pendingLanes;if(n===0&&(Zt=null),Zc(u),t=t.stateNode,Nl&&typeof Nl.onCommitFiberRoot=="function")try{Nl.onCommitFiberRoot(Pa,t,void 0,(t.current.flags&128)===128)}catch{}if(a!==null){t=O.T,n=C.p,C.p=2,O.T=null;try{for(var e=l.onRecoverableError,f=0;f<a.length;f++){var c=a[f];e(c.value,{componentStack:c.stack})}}finally{O.T=t,C.p=n}}(gt&3)!==0&&Ve(),tt(l),n=l.pendingLanes,(u&261930)!==0&&(n&42)!==0?l===_c?Ga++:(Ga=0,_c=l):Ga=0,cn(0,!1)}}function $v(l,t){(l.pooledCacheLanes&=t)===0&&(t=l.pooledCache,t!=null&&(l.pooledCache=null,nn(t)))}function Ve(){return rv(),wv(),Wv(),Fv()}function Fv(){if(al!==5)return!1;var l=Vt,t=Ac;Ac=0;var u=Zc(gt),a=O.T,n=C.p;try{C.p=32>u?32:u,O.T=null,u=Oc,Oc=null;var e=Vt,f=gt;if(al=0,Iu=Vt=null,gt=0,(B&6)!==0)throw Error(b(331));var c=B;if(B|=4,Bv(e.current),qv(e,e.current,f,u),B=c,cn(0,!1),Nl&&typeof Nl.onPostCommitFiberRoot=="function")try{Nl.onPostCommitFiberRoot(Pa,e)}catch{}return!0}finally{C.p=n,O.T=a,$v(l,t)}}function f1(l,t,u){t=Zl(u,t),t=sc(l.stateNode,t,2),l=jt(l,t,2),l!==null&&(tn(l,2),tt(l))}function X(l,t,u){if(l.tag===3)f1(l,l,u);else for(;t!==null;){if(t.tag===3){f1(t,l,u);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Zt===null||!Zt.has(a))){l=Zl(u,l),u=mv(2),a=jt(t,u,2),a!==null&&(dv(u,a,t,l),tn(a,2),tt(a));break}}t=t.return}}function Cf(l,t,u){var a=l.pingCache;if(a===null){a=l.pingCache=new Yh;var n=new Set;a.set(t,n)}else n=a.get(t),n===void 0&&(n=new Set,a.set(t,n));n.has(u)||(Ti=!0,n.add(u),l=Qh.bind(null,l,t,u),t.then(l,l))}function Qh(l,t,u){var a=l.pingCache;a!==null&&a.delete(t),l.pingedLanes|=l.suspendedLanes&u,l.warmLanes&=~u,V===l&&(p&u)===u&&(F===4||F===3&&(p&62914560)===p&&300>Hl()-Qe?(B&2)===0&&Pu(l,0):Ai|=u,ku===p&&(ku=0)),tt(l)}function kv(l,t){t===0&&(t=x1()),l=gu(l,t),l!==null&&(tn(l,t),tt(l))}function jh(l){var t=l.memoizedState,u=0;t!==null&&(u=t.retryLane),kv(l,u)}function Zh(l,t){var u=0;switch(l.tag){case 31:case 13:var a=l.stateNode,n=l.memoizedState;n!==null&&(u=n.retryLane);break;case 19:a=l.stateNode;break;case 22:a=l.stateNode._retryCache;break;default:throw Error(b(314))}a!==null&&a.delete(t),kv(l,u)}function Vh(l,t){return Qc(l,t)}var be=null,Mu=null,Mc=!1,ze=!1,Gf=!1,Ct=0;function tt(l){l!==Mu&&l.next===null&&(Mu===null?be=Mu=l:Mu=Mu.next=l),ze=!0,Mc||(Mc=!0,Lh())}function cn(l,t){if(!Gf&&ze){Gf=!0;do for(var u=!1,a=be;a!==null;){if(!t)if(l!==0){var n=a.pendingLanes;if(n===0)var e=0;else{var f=a.suspendedLanes,c=a.pingedLanes;e=(1<<31-pl(42|l)+1)-1,e&=n&~(f&~c),e=e&201326741?e&201326741|1:e?e|2:0}e!==0&&(u=!0,c1(a,e))}else e=p,e=Ue(a,a===V?e:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(e&3)===0||ln(a,e)||(u=!0,c1(a,e));a=a.next}while(u);Gf=!1}}function xh(){Iv()}function Iv(){ze=Mc=!1;var l=0;Ct!==0&&kh()&&(l=Ct);for(var t=Hl(),u=null,a=be;a!==null;){var n=a.next,e=Pv(a,t);e===0?(a.next=null,u===null?be=n:u.next=n,n===null&&(Mu=u)):(u=a,(l!==0||(e&3)!==0)&&(ze=!0)),a=n}al!==0&&al!==5||cn(l,!1),Ct!==0&&(Ct=0)}function Pv(l,t){for(var u=l.suspendedLanes,a=l.pingedLanes,n=l.expirationTimes,e=l.pendingLanes&-62914561;0<e;){var f=31-pl(e),c=1<<f,i=n[f];i===-1?((c&u)===0||(c&a)!==0)&&(n[f]=gd(c,t)):i<=t&&(l.expiredLanes|=c),e&=~c}if(t=V,u=p,u=Ue(l,l===t?u:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),a=l.callbackNode,u===0||l===t&&(G===2||G===9)||l.cancelPendingCommit!==null)return a!==null&&a!==null&&mf(a),l.callbackNode=null,l.callbackPriority=0;if((u&3)===0||ln(l,u)){if(t=u&-u,t===l.callbackPriority)return t;switch(a!==null&&mf(a),Zc(u)){case 2:case 8:u=Z1;break;case 32:u=te;break;case 268435456:u=V1;break;default:u=te}return a=lm.bind(null,l),u=Qc(u,a),l.callbackPriority=t,l.callbackNode=u,t}return a!==null&&a!==null&&mf(a),l.callbackPriority=2,l.callbackNode=null,2}function lm(l,t){if(al!==0&&al!==5)return l.callbackNode=null,l.callbackPriority=0,null;var u=l.callbackNode;if(Ve()&&l.callbackNode!==u)return null;var a=p;return a=Ue(l,l===V?a:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),a===0?null:(jv(l,a,t),Pv(l,Hl()),l.callbackNode!=null&&l.callbackNode===u?lm.bind(null,l):null)}function c1(l,t){if(Ve())return null;jv(l,t,!0)}function Lh(){Ph(function(){(B&6)!==0?Qc(j1,xh):Iv()})}function _i(){if(Ct===0){var l=Wu;l===0&&(l=En,En<<=1,(En&261888)===0&&(En=256)),Ct=l}return Ct}function i1(l){return l==null||typeof l=="symbol"||typeof l=="boolean"?null:typeof l=="function"?l:Qn(""+l)}function y1(l,t){var u=t.ownerDocument.createElement("input");return u.name=t.name,u.value=t.value,l.id&&u.setAttribute("form",l.id),t.parentNode.insertBefore(u,t),l=new FormData(l),u.parentNode.removeChild(u),l}function Kh(l,t,u,a,n){if(t==="submit"&&u&&u.stateNode===n){var e=i1((n[Al]||null).action),f=a.submitter;f&&(t=(t=f[Al]||null)?i1(t.formAction):f.getAttribute("formAction"),t!==null&&(e=t,f=null));var c=new He("action","action",null,a,n);l.push({event:c,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Ct!==0){var i=f?y1(n,f):new FormData(n);gc(u,{pending:!0,data:i,method:n.method,action:e},null,i)}}else typeof e=="function"&&(c.preventDefault(),i=f?y1(n,f):new FormData(n),gc(u,{pending:!0,data:i,method:n.method,action:e},e,i))},currentTarget:n}]})}}for(Rn=0;Rn<ac.length;Rn++)Yn=ac[Rn],v1=Yn.toLowerCase(),m1=Yn[0].toUpperCase()+Yn.slice(1),wl(v1,"on"+m1);var Yn,v1,m1,Rn;wl(dy,"onAnimationEnd");wl(hy,"onAnimationIteration");wl(Sy,"onAnimationStart");wl("dblclick","onDoubleClick");wl("focusin","onFocus");wl("focusout","onBlur");wl(ih,"onTransitionRun");wl(yh,"onTransitionStart");wl(vh,"onTransitionCancel");wl(gy,"onTransitionEnd");ru("onMouseEnter",["mouseout","mouseover"]);ru("onMouseLeave",["mouseout","mouseover"]);ru("onPointerEnter",["pointerout","pointerover"]);ru("onPointerLeave",["pointerout","pointerover"]);du("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));du("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));du("onBeforeInput",["compositionend","keypress","textInput","paste"]);du("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));du("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));du("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var wa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Jh=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(wa));function tm(l,t){t=(t&4)!==0;for(var u=0;u<l.length;u++){var a=l[u],n=a.event;a=a.listeners;l:{var e=void 0;if(t)for(var f=a.length-1;0<=f;f--){var c=a[f],i=c.instance,m=c.currentTarget;if(c=c.listener,i!==e&&n.isPropagationStopped())break l;e=c,n.currentTarget=m;try{e(n)}catch(g){ae(g)}n.currentTarget=null,e=i}else for(f=0;f<a.length;f++){if(c=a[f],i=c.instance,m=c.currentTarget,c=c.listener,i!==e&&n.isPropagationStopped())break l;e=c,n.currentTarget=m;try{e(n)}catch(g){ae(g)}n.currentTarget=null,e=i}}}}function U(l,t){var u=t[$f];u===void 0&&(u=t[$f]=new Set);var a=l+"__bubble";u.has(a)||(um(t,l,2,!1),u.add(a))}function Xf(l,t,u){var a=0;t&&(a|=4),um(u,l,a,t)}var Bn="_reactListening"+Math.random().toString(36).slice(2);function Mi(l){if(!l[Bn]){l[Bn]=!0,w1.forEach(function(u){u!=="selectionchange"&&(Jh.has(u)||Xf(u,!1,l),Xf(u,!0,l))});var t=l.nodeType===9?l:l.ownerDocument;t===null||t[Bn]||(t[Bn]=!0,Xf("selectionchange",!1,t))}}function um(l,t,u,a){switch(gm(t)){case 2:var n=z2;break;case 8:n=E2;break;default:n=Ni}u=n.bind(null,t,u,l),n=void 0,!lc||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),a?n!==void 0?l.addEventListener(t,u,{capture:!0,passive:n}):l.addEventListener(t,u,!0):n!==void 0?l.addEventListener(t,u,{passive:n}):l.addEventListener(t,u,!1)}function Qf(l,t,u,a,n){var e=a;if((t&1)===0&&(t&2)===0&&a!==null)l:for(;;){if(a===null)return;var f=a.tag;if(f===3||f===4){var c=a.stateNode.containerInfo;if(c===n)break;if(f===4)for(f=a.return;f!==null;){var i=f.tag;if((i===3||i===4)&&f.stateNode.containerInfo===n)return;f=f.return}for(;c!==null;){if(f=Hu(c),f===null)return;if(i=f.tag,i===5||i===6||i===26||i===27){a=e=f;continue l}c=c.parentNode}}a=a.return}ty(function(){var m=e,g=Lc(u),s=[];l:{var h=oy.get(l);if(h!==void 0){var S=He,z=l;switch(l){case"keypress":if(Zn(u)===0)break l;case"keydown":case"keyup":S=Zd;break;case"focusin":z="focus",S=of;break;case"focusout":z="blur",S=of;break;case"beforeblur":case"afterblur":S=of;break;case"click":if(u.button===2)break l;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":S=b0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":S=Hd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":S=Ld;break;case dy:case hy:case Sy:S=qd;break;case gy:S=Jd;break;case"scroll":case"scrollend":S=Dd;break;case"wheel":S=wd;break;case"copy":case"cut":case"paste":S=Yd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":S=E0;break;case"toggle":case"beforetoggle":S=$d}var A=(t&4)!==0,Q=!A&&(l==="scroll"||l==="scrollend"),v=A?h!==null?h+"Capture":null:h;A=[];for(var y=m,d;y!==null;){var o=y;if(d=o.stateNode,o=o.tag,o!==5&&o!==26&&o!==27||d===null||v===null||(o=ja(y,v),o!=null&&A.push(Wa(y,o,d))),Q)break;y=y.return}0<A.length&&(h=new S(h,z,null,u,g),s.push({event:h,listeners:A}))}}if((t&7)===0){l:{if(h=l==="mouseover"||l==="pointerover",S=l==="mouseout"||l==="pointerout",h&&u!==Pf&&(z=u.relatedTarget||u.fromElement)&&(Hu(z)||z[ua]))break l;if((S||h)&&(h=g.window===g?g:(h=g.ownerDocument)?h.defaultView||h.parentWindow:window,S?(z=u.relatedTarget||u.toElement,S=m,z=z?Hu(z):null,z!==null&&(Q=Ia(z),A=z.tag,z!==Q||A!==5&&A!==27&&A!==6)&&(z=null)):(S=null,z=m),S!==z)){if(A=b0,o="onMouseLeave",v="onMouseEnter",y="mouse",(l==="pointerout"||l==="pointerover")&&(A=E0,o="onPointerLeave",v="onPointerEnter",y="pointer"),Q=S==null?h:Aa(S),d=z==null?h:Aa(z),h=new A(o,y+"leave",S,u,g),h.target=Q,h.relatedTarget=d,o=null,Hu(g)===m&&(A=new A(v,y+"enter",z,u,g),A.target=d,A.relatedTarget=Q,o=A),Q=o,S&&z)t:{for(A=rh,v=S,y=z,d=0,o=v;o;o=A(o))d++;o=0;for(var T=y;T;T=A(T))o++;for(;0<d-o;)v=A(v),d--;for(;0<o-d;)y=A(y),o--;for(;d--;){if(v===y||y!==null&&v===y.alternate){A=v;break t}v=A(v),y=A(y)}A=null}else A=null;S!==null&&d1(s,h,S,A,!1),z!==null&&Q!==null&&d1(s,Q,z,A,!0)}}l:{if(h=m?Aa(m):window,S=h.nodeName&&h.nodeName.toLowerCase(),S==="select"||S==="input"&&h.type==="file")var R=_0;else if(O0(h))if(cy)R=eh;else{R=ah;var E=uh}else S=h.nodeName,!S||S.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?m&&xc(m.elementType)&&(R=_0):R=nh;if(R&&(R=R(l,m))){fy(s,R,u,g);break l}E&&E(l,h,m),l==="focusout"&&m&&h.type==="number"&&m.memoizedProps.value!=null&&If(h,"number",h.value)}switch(E=m?Aa(m):window,l){case"focusin":(O0(E)||E.contentEditable==="true")&&(qu=E,tc=m,Ua=null);break;case"focusout":Ua=tc=qu=null;break;case"mousedown":uc=!0;break;case"contextmenu":case"mouseup":case"dragend":uc=!1,H0(s,u,g);break;case"selectionchange":if(ch)break;case"keydown":case"keyup":H0(s,u,g)}var D;if(rc)l:{switch(l){case"compositionstart":var N="onCompositionStart";break l;case"compositionend":N="onCompositionEnd";break l;case"compositionupdate":N="onCompositionUpdate";break l}N=void 0}else pu?ny(l,u)&&(N="onCompositionEnd"):l==="keydown"&&u.keyCode===229&&(N="onCompositionStart");N&&(ay&&u.locale!=="ko"&&(pu||N!=="onCompositionStart"?N==="onCompositionEnd"&&pu&&(D=uy()):(Rt=g,Kc="value"in Rt?Rt.value:Rt.textContent,pu=!0)),E=Ee(m,N),0<E.length&&(N=new z0(N,l,null,u,g),s.push({event:N,listeners:E}),D?N.data=D:(D=ey(u),D!==null&&(N.data=D)))),(D=kd?Id(l,u):Pd(l,u))&&(N=Ee(m,"onBeforeInput"),0<N.length&&(E=new z0("onBeforeInput","beforeinput",null,u,g),s.push({event:E,listeners:N}),E.data=D)),Kh(s,l,m,u,g)}tm(s,t)})}function Wa(l,t,u){return{instance:l,listener:t,currentTarget:u}}function Ee(l,t){for(var u=t+"Capture",a=[];l!==null;){var n=l,e=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||e===null||(n=ja(l,u),n!=null&&a.unshift(Wa(l,n,e)),n=ja(l,t),n!=null&&a.push(Wa(l,n,e))),l.tag===3)return a;l=l.return}return[]}function rh(l){if(l===null)return null;do l=l.return;while(l&&l.tag!==5&&l.tag!==27);return l||null}function d1(l,t,u,a,n){for(var e=t._reactName,f=[];u!==null&&u!==a;){var c=u,i=c.alternate,m=c.stateNode;if(c=c.tag,i!==null&&i===a)break;c!==5&&c!==26&&c!==27||m===null||(i=m,n?(m=ja(u,e),m!=null&&f.unshift(Wa(u,m,i))):n||(m=ja(u,e),m!=null&&f.push(Wa(u,m,i)))),u=u.return}f.length!==0&&l.push({event:t,listeners:f})}var wh=/\r\n?/g,Wh=/\u0000|\uFFFD/g;function h1(l){return(typeof l=="string"?l:""+l).replace(wh,`
`).replace(Wh,"")}function am(l,t){return t=h1(t),h1(l)===t}function j(l,t,u,a,n,e){switch(u){case"children":typeof a=="string"?t==="body"||t==="textarea"&&a===""||wu(l,a):(typeof a=="number"||typeof a=="bigint")&&t!=="body"&&wu(l,""+a);break;case"className":On(l,"class",a);break;case"tabIndex":On(l,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":On(l,u,a);break;case"style":ly(l,a,e);break;case"data":if(t!=="object"){On(l,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||u!=="href")){l.removeAttribute(u);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){l.removeAttribute(u);break}a=Qn(""+a),l.setAttribute(u,a);break;case"action":case"formAction":if(typeof a=="function"){l.setAttribute(u,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof e=="function"&&(u==="formAction"?(t!=="input"&&j(l,t,"name",n.name,n,null),j(l,t,"formEncType",n.formEncType,n,null),j(l,t,"formMethod",n.formMethod,n,null),j(l,t,"formTarget",n.formTarget,n,null)):(j(l,t,"encType",n.encType,n,null),j(l,t,"method",n.method,n,null),j(l,t,"target",n.target,n,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){l.removeAttribute(u);break}a=Qn(""+a),l.setAttribute(u,a);break;case"onClick":a!=null&&(l.onclick=mt);break;case"onScroll":a!=null&&U("scroll",l);break;case"onScrollEnd":a!=null&&U("scrollend",l);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(b(61));if(u=a.__html,u!=null){if(n.children!=null)throw Error(b(60));l.innerHTML=u}}break;case"multiple":l.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":l.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){l.removeAttribute("xlink:href");break}u=Qn(""+a),l.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",u);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?l.setAttribute(u,""+a):l.removeAttribute(u);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?l.setAttribute(u,""):l.removeAttribute(u);break;case"capture":case"download":a===!0?l.setAttribute(u,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?l.setAttribute(u,a):l.removeAttribute(u);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?l.setAttribute(u,a):l.removeAttribute(u);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?l.removeAttribute(u):l.setAttribute(u,a);break;case"popover":U("beforetoggle",l),U("toggle",l),Xn(l,"popover",a);break;case"xlinkActuate":at(l,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":at(l,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":at(l,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":at(l,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":at(l,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":at(l,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":at(l,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":at(l,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":at(l,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Xn(l,"is",a);break;case"innerText":case"textContent":break;default:(!(2<u.length)||u[0]!=="o"&&u[0]!=="O"||u[1]!=="n"&&u[1]!=="N")&&(u=_d.get(u)||u,Xn(l,u,a))}}function Dc(l,t,u,a,n,e){switch(u){case"style":ly(l,a,e);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(b(61));if(u=a.__html,u!=null){if(n.children!=null)throw Error(b(60));l.innerHTML=u}}break;case"children":typeof a=="string"?wu(l,a):(typeof a=="number"||typeof a=="bigint")&&wu(l,""+a);break;case"onScroll":a!=null&&U("scroll",l);break;case"onScrollEnd":a!=null&&U("scrollend",l);break;case"onClick":a!=null&&(l.onclick=mt);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!W1.hasOwnProperty(u))l:{if(u[0]==="o"&&u[1]==="n"&&(n=u.endsWith("Capture"),t=u.slice(2,n?u.length-7:void 0),e=l[Al]||null,e=e!=null?e[u]:null,typeof e=="function"&&l.removeEventListener(t,e,n),typeof a=="function")){typeof e!="function"&&e!==null&&(u in l?l[u]=null:l.hasAttribute(u)&&l.removeAttribute(u)),l.addEventListener(t,a,n);break l}u in l?l[u]=a:a===!0?l.setAttribute(u,""):Xn(l,u,a)}}}function dl(l,t,u){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":U("error",l),U("load",l);var a=!1,n=!1,e;for(e in u)if(u.hasOwnProperty(e)){var f=u[e];if(f!=null)switch(e){case"src":a=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(b(137,t));default:j(l,t,e,f,u,null)}}n&&j(l,t,"srcSet",u.srcSet,u,null),a&&j(l,t,"src",u.src,u,null);return;case"input":U("invalid",l);var c=e=f=n=null,i=null,m=null;for(a in u)if(u.hasOwnProperty(a)){var g=u[a];if(g!=null)switch(a){case"name":n=g;break;case"type":f=g;break;case"checked":i=g;break;case"defaultChecked":m=g;break;case"value":e=g;break;case"defaultValue":c=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(b(137,t));break;default:j(l,t,a,g,u,null)}}k1(l,e,c,i,m,f,n,!1);return;case"select":U("invalid",l),a=f=e=null;for(n in u)if(u.hasOwnProperty(n)&&(c=u[n],c!=null))switch(n){case"value":e=c;break;case"defaultValue":f=c;break;case"multiple":a=c;default:j(l,t,n,c,u,null)}t=e,u=f,l.multiple=!!a,t!=null?ju(l,!!a,t,!1):u!=null&&ju(l,!!a,u,!0);return;case"textarea":U("invalid",l),e=n=a=null;for(f in u)if(u.hasOwnProperty(f)&&(c=u[f],c!=null))switch(f){case"value":a=c;break;case"defaultValue":n=c;break;case"children":e=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(b(91));break;default:j(l,t,f,c,u,null)}P1(l,a,n,e);return;case"option":for(i in u)u.hasOwnProperty(i)&&(a=u[i],a!=null)&&(i==="selected"?l.selected=a&&typeof a!="function"&&typeof a!="symbol":j(l,t,i,a,u,null));return;case"dialog":U("beforetoggle",l),U("toggle",l),U("cancel",l),U("close",l);break;case"iframe":case"object":U("load",l);break;case"video":case"audio":for(a=0;a<wa.length;a++)U(wa[a],l);break;case"image":U("error",l),U("load",l);break;case"details":U("toggle",l);break;case"embed":case"source":case"link":U("error",l),U("load",l);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(m in u)if(u.hasOwnProperty(m)&&(a=u[m],a!=null))switch(m){case"children":case"dangerouslySetInnerHTML":throw Error(b(137,t));default:j(l,t,m,a,u,null)}return;default:if(xc(t)){for(g in u)u.hasOwnProperty(g)&&(a=u[g],a!==void 0&&Dc(l,t,g,a,u,void 0));return}}for(c in u)u.hasOwnProperty(c)&&(a=u[c],a!=null&&j(l,t,c,a,u,null))}function $h(l,t,u,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,e=null,f=null,c=null,i=null,m=null,g=null;for(S in u){var s=u[S];if(u.hasOwnProperty(S)&&s!=null)switch(S){case"checked":break;case"value":break;case"defaultValue":i=s;default:a.hasOwnProperty(S)||j(l,t,S,null,a,s)}}for(var h in a){var S=a[h];if(s=u[h],a.hasOwnProperty(h)&&(S!=null||s!=null))switch(h){case"type":e=S;break;case"name":n=S;break;case"checked":m=S;break;case"defaultChecked":g=S;break;case"value":f=S;break;case"defaultValue":c=S;break;case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(b(137,t));break;default:S!==s&&j(l,t,h,S,a,s)}}kf(l,f,c,i,m,g,e,n);return;case"select":S=f=c=h=null;for(e in u)if(i=u[e],u.hasOwnProperty(e)&&i!=null)switch(e){case"value":break;case"multiple":S=i;default:a.hasOwnProperty(e)||j(l,t,e,null,a,i)}for(n in a)if(e=a[n],i=u[n],a.hasOwnProperty(n)&&(e!=null||i!=null))switch(n){case"value":h=e;break;case"defaultValue":c=e;break;case"multiple":f=e;default:e!==i&&j(l,t,n,e,a,i)}t=c,u=f,a=S,h!=null?ju(l,!!u,h,!1):!!a!=!!u&&(t!=null?ju(l,!!u,t,!0):ju(l,!!u,u?[]:"",!1));return;case"textarea":S=h=null;for(c in u)if(n=u[c],u.hasOwnProperty(c)&&n!=null&&!a.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:j(l,t,c,null,a,n)}for(f in a)if(n=a[f],e=u[f],a.hasOwnProperty(f)&&(n!=null||e!=null))switch(f){case"value":h=n;break;case"defaultValue":S=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(b(91));break;default:n!==e&&j(l,t,f,n,a,e)}I1(l,h,S);return;case"option":for(var z in u)h=u[z],u.hasOwnProperty(z)&&h!=null&&!a.hasOwnProperty(z)&&(z==="selected"?l.selected=!1:j(l,t,z,null,a,h));for(i in a)h=a[i],S=u[i],a.hasOwnProperty(i)&&h!==S&&(h!=null||S!=null)&&(i==="selected"?l.selected=h&&typeof h!="function"&&typeof h!="symbol":j(l,t,i,h,a,S));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var A in u)h=u[A],u.hasOwnProperty(A)&&h!=null&&!a.hasOwnProperty(A)&&j(l,t,A,null,a,h);for(m in a)if(h=a[m],S=u[m],a.hasOwnProperty(m)&&h!==S&&(h!=null||S!=null))switch(m){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(b(137,t));break;default:j(l,t,m,h,a,S)}return;default:if(xc(t)){for(var Q in u)h=u[Q],u.hasOwnProperty(Q)&&h!==void 0&&!a.hasOwnProperty(Q)&&Dc(l,t,Q,void 0,a,h);for(g in a)h=a[g],S=u[g],!a.hasOwnProperty(g)||h===S||h===void 0&&S===void 0||Dc(l,t,g,h,a,S);return}}for(var v in u)h=u[v],u.hasOwnProperty(v)&&h!=null&&!a.hasOwnProperty(v)&&j(l,t,v,null,a,h);for(s in a)h=a[s],S=u[s],!a.hasOwnProperty(s)||h===S||h==null&&S==null||j(l,t,s,h,a,S)}function S1(l){switch(l){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Fh(){if(typeof performance.getEntriesByType=="function"){for(var l=0,t=0,u=performance.getEntriesByType("resource"),a=0;a<u.length;a++){var n=u[a],e=n.transferSize,f=n.initiatorType,c=n.duration;if(e&&c&&S1(f)){for(f=0,c=n.responseEnd,a+=1;a<u.length;a++){var i=u[a],m=i.startTime;if(m>c)break;var g=i.transferSize,s=i.initiatorType;g&&S1(s)&&(i=i.responseEnd,f+=g*(i<c?1:(c-m)/(i-m)))}if(--a,t+=8*(e+f)/(n.duration/1e3),l++,10<l)break}}if(0<l)return t/l/1e6}return navigator.connection&&(l=navigator.connection.downlink,typeof l=="number")?l:5}var Uc=null,Hc=null;function Te(l){return l.nodeType===9?l:l.ownerDocument}function g1(l){switch(l){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function nm(l,t){if(l===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return l===1&&t==="foreignObject"?0:l}function Nc(l,t){return l==="textarea"||l==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var jf=null;function kh(){var l=window.event;return l&&l.type==="popstate"?l===jf?!1:(jf=l,!0):(jf=null,!1)}var em=typeof setTimeout=="function"?setTimeout:void 0,Ih=typeof clearTimeout=="function"?clearTimeout:void 0,o1=typeof Promise=="function"?Promise:void 0,Ph=typeof queueMicrotask=="function"?queueMicrotask:typeof o1<"u"?function(l){return o1.resolve(null).then(l).catch(l2)}:em;function l2(l){setTimeout(function(){throw l})}function Ft(l){return l==="head"}function s1(l,t){var u=t,a=0;do{var n=u.nextSibling;if(l.removeChild(u),n&&n.nodeType===8)if(u=n.data,u==="/$"||u==="/&"){if(a===0){l.removeChild(n),ta(t);return}a--}else if(u==="$"||u==="$?"||u==="$~"||u==="$!"||u==="&")a++;else if(u==="html")Xa(l.ownerDocument.documentElement);else if(u==="head"){u=l.ownerDocument.head,Xa(u);for(var e=u.firstChild;e;){var f=e.nextSibling,c=e.nodeName;e[un]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&e.rel.toLowerCase()==="stylesheet"||u.removeChild(e),e=f}}else u==="body"&&Xa(l.ownerDocument.body);u=n}while(u);ta(t)}function b1(l,t){var u=l;l=0;do{var a=u.nextSibling;if(u.nodeType===1?t?(u._stashedDisplay=u.style.display,u.style.display="none"):(u.style.display=u._stashedDisplay||"",u.getAttribute("style")===""&&u.removeAttribute("style")):u.nodeType===3&&(t?(u._stashedText=u.nodeValue,u.nodeValue=""):u.nodeValue=u._stashedText||""),a&&a.nodeType===8)if(u=a.data,u==="/$"){if(l===0)break;l--}else u!=="$"&&u!=="$?"&&u!=="$~"&&u!=="$!"||l++;u=a}while(u)}function pc(l){var t=l.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var u=t;switch(t=t.nextSibling,u.nodeName){case"HTML":case"HEAD":case"BODY":pc(u),Vc(u);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(u.rel.toLowerCase()==="stylesheet")continue}l.removeChild(u)}}function t2(l,t,u,a){for(;l.nodeType===1;){var n=u;if(l.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(l.nodeName!=="INPUT"||l.type!=="hidden"))break}else if(a){if(!l[un])switch(t){case"meta":if(!l.hasAttribute("itemprop"))break;return l;case"link":if(e=l.getAttribute("rel"),e==="stylesheet"&&l.hasAttribute("data-precedence"))break;if(e!==n.rel||l.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||l.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||l.getAttribute("title")!==(n.title==null?null:n.title))break;return l;case"style":if(l.hasAttribute("data-precedence"))break;return l;case"script":if(e=l.getAttribute("src"),(e!==(n.src==null?null:n.src)||l.getAttribute("type")!==(n.type==null?null:n.type)||l.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&e&&l.hasAttribute("async")&&!l.hasAttribute("itemprop"))break;return l;default:return l}}else if(t==="input"&&l.type==="hidden"){var e=n.name==null?null:""+n.name;if(n.type==="hidden"&&l.getAttribute("name")===e)return l}else return l;if(l=Ll(l.nextSibling),l===null)break}return null}function u2(l,t,u){if(t==="")return null;for(;l.nodeType!==3;)if((l.nodeType!==1||l.nodeName!=="INPUT"||l.type!=="hidden")&&!u||(l=Ll(l.nextSibling),l===null))return null;return l}function fm(l,t){for(;l.nodeType!==8;)if((l.nodeType!==1||l.nodeName!=="INPUT"||l.type!=="hidden")&&!t||(l=Ll(l.nextSibling),l===null))return null;return l}function qc(l){return l.data==="$?"||l.data==="$~"}function Rc(l){return l.data==="$!"||l.data==="$?"&&l.ownerDocument.readyState!=="loading"}function a2(l,t){var u=l.ownerDocument;if(l.data==="$~")l._reactRetry=t;else if(l.data!=="$?"||u.readyState!=="loading")t();else{var a=function(){t(),u.removeEventListener("DOMContentLoaded",a)};u.addEventListener("DOMContentLoaded",a),l._reactRetry=a}}function Ll(l){for(;l!=null;l=l.nextSibling){var t=l.nodeType;if(t===1||t===3)break;if(t===8){if(t=l.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return l}var Yc=null;function z1(l){l=l.nextSibling;for(var t=0;l;){if(l.nodeType===8){var u=l.data;if(u==="/$"||u==="/&"){if(t===0)return Ll(l.nextSibling);t--}else u!=="$"&&u!=="$!"&&u!=="$?"&&u!=="$~"&&u!=="&"||t++}l=l.nextSibling}return null}function E1(l){l=l.previousSibling;for(var t=0;l;){if(l.nodeType===8){var u=l.data;if(u==="$"||u==="$!"||u==="$?"||u==="$~"||u==="&"){if(t===0)return l;t--}else u!=="/$"&&u!=="/&"||t++}l=l.previousSibling}return null}function cm(l,t,u){switch(t=Te(u),l){case"html":if(l=t.documentElement,!l)throw Error(b(452));return l;case"head":if(l=t.head,!l)throw Error(b(453));return l;case"body":if(l=t.body,!l)throw Error(b(454));return l;default:throw Error(b(451))}}function Xa(l){for(var t=l.attributes;t.length;)l.removeAttributeNode(t[0]);Vc(l)}var Kl=new Map,T1=new Set;function Ae(l){return typeof l.getRootNode=="function"?l.getRootNode():l.nodeType===9?l:l.ownerDocument}var Tt=C.d;C.d={f:n2,r:e2,D:f2,C:c2,L:i2,m:y2,X:m2,S:v2,M:d2};function n2(){var l=Tt.f(),t=je();return l||t}function e2(l){var t=aa(l);t!==null&&t.tag===5&&t.type==="form"?lv(t):Tt.r(l)}var ca=typeof document>"u"?null:document;function im(l,t,u){var a=ca;if(a&&typeof t=="string"&&t){var n=jl(t);n='link[rel="'+l+'"][href="'+n+'"]',typeof u=="string"&&(n+='[crossorigin="'+u+'"]'),T1.has(n)||(T1.add(n),l={rel:l,crossOrigin:u,href:t},a.querySelector(n)===null&&(t=a.createElement("link"),dl(t,"link",l),fl(t),a.head.appendChild(t)))}}function f2(l){Tt.D(l),im("dns-prefetch",l,null)}function c2(l,t){Tt.C(l,t),im("preconnect",l,t)}function i2(l,t,u){Tt.L(l,t,u);var a=ca;if(a&&l&&t){var n='link[rel="preload"][as="'+jl(t)+'"]';t==="image"&&u&&u.imageSrcSet?(n+='[imagesrcset="'+jl(u.imageSrcSet)+'"]',typeof u.imageSizes=="string"&&(n+='[imagesizes="'+jl(u.imageSizes)+'"]')):n+='[href="'+jl(l)+'"]';var e=n;switch(t){case"style":e=la(l);break;case"script":e=ia(l)}Kl.has(e)||(l=r({rel:"preload",href:t==="image"&&u&&u.imageSrcSet?void 0:l,as:t},u),Kl.set(e,l),a.querySelector(n)!==null||t==="style"&&a.querySelector(yn(e))||t==="script"&&a.querySelector(vn(e))||(t=a.createElement("link"),dl(t,"link",l),fl(t),a.head.appendChild(t)))}}function y2(l,t){Tt.m(l,t);var u=ca;if(u&&l){var a=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+jl(a)+'"][href="'+jl(l)+'"]',e=n;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":e=ia(l)}if(!Kl.has(e)&&(l=r({rel:"modulepreload",href:l},t),Kl.set(e,l),u.querySelector(n)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(u.querySelector(vn(e)))return}a=u.createElement("link"),dl(a,"link",l),fl(a),u.head.appendChild(a)}}}function v2(l,t,u){Tt.S(l,t,u);var a=ca;if(a&&l){var n=Qu(a).hoistableStyles,e=la(l);t=t||"default";var f=n.get(e);if(!f){var c={loading:0,preload:null};if(f=a.querySelector(yn(e)))c.loading=5;else{l=r({rel:"stylesheet",href:l,"data-precedence":t},u),(u=Kl.get(e))&&Di(l,u);var i=f=a.createElement("link");fl(i),dl(i,"link",l),i._p=new Promise(function(m,g){i.onload=m,i.onerror=g}),i.addEventListener("load",function(){c.loading|=1}),i.addEventListener("error",function(){c.loading|=2}),c.loading|=4,Wn(f,t,a)}f={type:"stylesheet",instance:f,count:1,state:c},n.set(e,f)}}}function m2(l,t){Tt.X(l,t);var u=ca;if(u&&l){var a=Qu(u).hoistableScripts,n=ia(l),e=a.get(n);e||(e=u.querySelector(vn(n)),e||(l=r({src:l,async:!0},t),(t=Kl.get(n))&&Ui(l,t),e=u.createElement("script"),fl(e),dl(e,"link",l),u.head.appendChild(e)),e={type:"script",instance:e,count:1,state:null},a.set(n,e))}}function d2(l,t){Tt.M(l,t);var u=ca;if(u&&l){var a=Qu(u).hoistableScripts,n=ia(l),e=a.get(n);e||(e=u.querySelector(vn(n)),e||(l=r({src:l,async:!0,type:"module"},t),(t=Kl.get(n))&&Ui(l,t),e=u.createElement("script"),fl(e),dl(e,"link",l),u.head.appendChild(e)),e={type:"script",instance:e,count:1,state:null},a.set(n,e))}}function A1(l,t,u,a){var n=(n=Gt.current)?Ae(n):null;if(!n)throw Error(b(446));switch(l){case"meta":case"title":return null;case"style":return typeof u.precedence=="string"&&typeof u.href=="string"?(t=la(u.href),u=Qu(n).hoistableStyles,a=u.get(t),a||(a={type:"style",instance:null,count:0,state:null},u.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(u.rel==="stylesheet"&&typeof u.href=="string"&&typeof u.precedence=="string"){l=la(u.href);var e=Qu(n).hoistableStyles,f=e.get(l);if(f||(n=n.ownerDocument||n,f={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},e.set(l,f),(e=n.querySelector(yn(l)))&&!e._p&&(f.instance=e,f.state.loading=5),Kl.has(l)||(u={rel:"preload",as:"style",href:u.href,crossOrigin:u.crossOrigin,integrity:u.integrity,media:u.media,hrefLang:u.hrefLang,referrerPolicy:u.referrerPolicy},Kl.set(l,u),e||h2(n,l,u,f.state))),t&&a===null)throw Error(b(528,""));return f}if(t&&a!==null)throw Error(b(529,""));return null;case"script":return t=u.async,u=u.src,typeof u=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=ia(u),u=Qu(n).hoistableScripts,a=u.get(t),a||(a={type:"script",instance:null,count:0,state:null},u.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(b(444,l))}}function la(l){return'href="'+jl(l)+'"'}function yn(l){return'link[rel="stylesheet"]['+l+"]"}function ym(l){return r({},l,{"data-precedence":l.precedence,precedence:null})}function h2(l,t,u,a){l.querySelector('link[rel="preload"][as="style"]['+t+"]")?a.loading=1:(t=l.createElement("link"),a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2}),dl(t,"link",u),fl(t),l.head.appendChild(t))}function ia(l){return'[src="'+jl(l)+'"]'}function vn(l){return"script[async]"+l}function O1(l,t,u){if(t.count++,t.instance===null)switch(t.type){case"style":var a=l.querySelector('style[data-href~="'+jl(u.href)+'"]');if(a)return t.instance=a,fl(a),a;var n=r({},u,{"data-href":u.href,"data-precedence":u.precedence,href:null,precedence:null});return a=(l.ownerDocument||l).createElement("style"),fl(a),dl(a,"style",n),Wn(a,u.precedence,l),t.instance=a;case"stylesheet":n=la(u.href);var e=l.querySelector(yn(n));if(e)return t.state.loading|=4,t.instance=e,fl(e),e;a=ym(u),(n=Kl.get(n))&&Di(a,n),e=(l.ownerDocument||l).createElement("link"),fl(e);var f=e;return f._p=new Promise(function(c,i){f.onload=c,f.onerror=i}),dl(e,"link",a),t.state.loading|=4,Wn(e,u.precedence,l),t.instance=e;case"script":return e=ia(u.src),(n=l.querySelector(vn(e)))?(t.instance=n,fl(n),n):(a=u,(n=Kl.get(e))&&(a=r({},u),Ui(a,n)),l=l.ownerDocument||l,n=l.createElement("script"),fl(n),dl(n,"link",a),l.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(b(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,Wn(a,u.precedence,l));return t.instance}function Wn(l,t,u){for(var a=u.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=a.length?a[a.length-1]:null,e=n,f=0;f<a.length;f++){var c=a[f];if(c.dataset.precedence===t)e=c;else if(e!==n)break}e?e.parentNode.insertBefore(l,e.nextSibling):(t=u.nodeType===9?u.head:u,t.insertBefore(l,t.firstChild))}function Di(l,t){l.crossOrigin==null&&(l.crossOrigin=t.crossOrigin),l.referrerPolicy==null&&(l.referrerPolicy=t.referrerPolicy),l.title==null&&(l.title=t.title)}function Ui(l,t){l.crossOrigin==null&&(l.crossOrigin=t.crossOrigin),l.referrerPolicy==null&&(l.referrerPolicy=t.referrerPolicy),l.integrity==null&&(l.integrity=t.integrity)}var $n=null;function _1(l,t,u){if($n===null){var a=new Map,n=$n=new Map;n.set(u,a)}else n=$n,a=n.get(u),a||(a=new Map,n.set(u,a));if(a.has(l))return a;for(a.set(l,null),u=u.getElementsByTagName(l),n=0;n<u.length;n++){var e=u[n];if(!(e[un]||e[yl]||l==="link"&&e.getAttribute("rel")==="stylesheet")&&e.namespaceURI!=="http://www.w3.org/2000/svg"){var f=e.getAttribute(t)||"";f=l+f;var c=a.get(f);c?c.push(e):a.set(f,[e])}}return a}function M1(l,t,u){l=l.ownerDocument||l,l.head.insertBefore(u,t==="title"?l.querySelector("head > title"):null)}function S2(l,t,u){if(u===1||t.itemProp!=null)return!1;switch(l){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(l=t.disabled,typeof t.precedence=="string"&&l==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function vm(l){return!(l.type==="stylesheet"&&(l.state.loading&3)===0)}function g2(l,t,u,a){if(u.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(u.state.loading&4)===0){if(u.instance===null){var n=la(a.href),e=t.querySelector(yn(n));if(e){t=e._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(l.count++,l=Oe.bind(l),t.then(l,l)),u.state.loading|=4,u.instance=e,fl(e);return}e=t.ownerDocument||t,a=ym(a),(n=Kl.get(n))&&Di(a,n),e=e.createElement("link"),fl(e);var f=e;f._p=new Promise(function(c,i){f.onload=c,f.onerror=i}),dl(e,"link",a),u.instance=e}l.stylesheets===null&&(l.stylesheets=new Map),l.stylesheets.set(u,t),(t=u.state.preload)&&(u.state.loading&3)===0&&(l.count++,u=Oe.bind(l),t.addEventListener("load",u),t.addEventListener("error",u))}}var Zf=0;function o2(l,t){return l.stylesheets&&l.count===0&&Fn(l,l.stylesheets),0<l.count||0<l.imgCount?function(u){var a=setTimeout(function(){if(l.stylesheets&&Fn(l,l.stylesheets),l.unsuspend){var e=l.unsuspend;l.unsuspend=null,e()}},6e4+t);0<l.imgBytes&&Zf===0&&(Zf=62500*Fh());var n=setTimeout(function(){if(l.waitingForImages=!1,l.count===0&&(l.stylesheets&&Fn(l,l.stylesheets),l.unsuspend)){var e=l.unsuspend;l.unsuspend=null,e()}},(l.imgBytes>Zf?50:800)+t);return l.unsuspend=u,function(){l.unsuspend=null,clearTimeout(a),clearTimeout(n)}}:null}function Oe(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Fn(this,this.stylesheets);else if(this.unsuspend){var l=this.unsuspend;this.unsuspend=null,l()}}}var _e=null;function Fn(l,t){l.stylesheets=null,l.unsuspend!==null&&(l.count++,_e=new Map,t.forEach(s2,l),_e=null,Oe.call(l))}function s2(l,t){if(!(t.state.loading&4)){var u=_e.get(l);if(u)var a=u.get(null);else{u=new Map,_e.set(l,u);for(var n=l.querySelectorAll("link[data-precedence],style[data-precedence]"),e=0;e<n.length;e++){var f=n[e];(f.nodeName==="LINK"||f.getAttribute("media")!=="not all")&&(u.set(f.dataset.precedence,f),a=f)}a&&u.set(null,a)}n=t.instance,f=n.getAttribute("data-precedence"),e=u.get(f)||a,e===a&&u.set(null,n),u.set(f,n),this.count++,a=Oe.bind(this),n.addEventListener("load",a),n.addEventListener("error",a),e?e.parentNode.insertBefore(n,e.nextSibling):(l=l.nodeType===9?l.head:l,l.insertBefore(n,l.firstChild)),t.state.loading|=4}}var $a={$$typeof:vt,Provider:null,Consumer:null,_currentValue:uu,_currentValue2:uu,_threadCount:0};function b2(l,t,u,a,n,e,f,c,i){this.tag=1,this.containerInfo=l,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=df(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=df(0),this.hiddenUpdates=df(null),this.identifierPrefix=a,this.onUncaughtError=n,this.onCaughtError=e,this.onRecoverableError=f,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=i,this.incompleteTransitions=new Map}function mm(l,t,u,a,n,e,f,c,i,m,g,s){return l=new b2(l,t,u,f,i,m,g,s,c),t=1,e===!0&&(t|=24),e=Dl(3,null,null,t),l.current=e,e.stateNode=l,t=Pc(),t.refCount++,l.pooledCache=t,t.refCount++,e.memoizedState={element:a,isDehydrated:u,cache:t},ui(e),l}function dm(l){return l?(l=Bu,l):Bu}function hm(l,t,u,a,n,e){n=dm(n),a.context===null?a.context=n:a.pendingContext=n,a=Qt(t),a.payload={element:u},e=e===void 0?null:e,e!==null&&(a.callback=e),u=jt(l,a,t),u!==null&&(Tl(u,l,t),Na(u,l,t))}function D1(l,t){if(l=l.memoizedState,l!==null&&l.dehydrated!==null){var u=l.retryLane;l.retryLane=u!==0&&u<t?u:t}}function Hi(l,t){D1(l,t),(l=l.alternate)&&D1(l,t)}function Sm(l){if(l.tag===13||l.tag===31){var t=gu(l,67108864);t!==null&&Tl(t,l,67108864),Hi(l,67108864)}}function U1(l){if(l.tag===13||l.tag===31){var t=ql();t=jc(t);var u=gu(l,t);u!==null&&Tl(u,l,t),Hi(l,t)}}var Me=!0;function z2(l,t,u,a){var n=O.T;O.T=null;var e=C.p;try{C.p=2,Ni(l,t,u,a)}finally{C.p=e,O.T=n}}function E2(l,t,u,a){var n=O.T;O.T=null;var e=C.p;try{C.p=8,Ni(l,t,u,a)}finally{C.p=e,O.T=n}}function Ni(l,t,u,a){if(Me){var n=Bc(a);if(n===null)Qf(l,t,a,De,u),H1(l,a);else if(A2(n,l,t,u,a))a.stopPropagation();else if(H1(l,a),t&4&&-1<T2.indexOf(l)){for(;n!==null;){var e=aa(n);if(e!==null)switch(e.tag){case 3:if(e=e.stateNode,e.current.memoizedState.isDehydrated){var f=Pt(e.pendingLanes);if(f!==0){var c=e;for(c.pendingLanes|=2,c.entangledLanes|=2;f;){var i=1<<31-pl(f);c.entanglements[1]|=i,f&=~i}tt(e),(B&6)===0&&(ge=Hl()+500,cn(0,!1))}}break;case 31:case 13:c=gu(e,2),c!==null&&Tl(c,e,2),je(),Hi(e,2)}if(e=Bc(a),e===null&&Qf(l,t,a,De,u),e===n)break;n=e}n!==null&&a.stopPropagation()}else Qf(l,t,a,null,u)}}function Bc(l){return l=Lc(l),pi(l)}var De=null;function pi(l){if(De=null,l=Hu(l),l!==null){var t=Ia(l);if(t===null)l=null;else{var u=t.tag;if(u===13){if(l=B1(t),l!==null)return l;l=null}else if(u===31){if(l=C1(t),l!==null)return l;l=null}else if(u===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;l=null}else t!==l&&(l=null)}}return De=l,null}function gm(l){switch(l){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(id()){case j1:return 2;case Z1:return 8;case te:case yd:return 32;case V1:return 268435456;default:return 32}default:return 32}}var Cc=!1,xt=null,Lt=null,Kt=null,Fa=new Map,ka=new Map,pt=[],T2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function H1(l,t){switch(l){case"focusin":case"focusout":xt=null;break;case"dragenter":case"dragleave":Lt=null;break;case"mouseover":case"mouseout":Kt=null;break;case"pointerover":case"pointerout":Fa.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ka.delete(t.pointerId)}}function ba(l,t,u,a,n,e){return l===null||l.nativeEvent!==e?(l={blockedOn:t,domEventName:u,eventSystemFlags:a,nativeEvent:e,targetContainers:[n]},t!==null&&(t=aa(t),t!==null&&Sm(t)),l):(l.eventSystemFlags|=a,t=l.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),l)}function A2(l,t,u,a,n){switch(t){case"focusin":return xt=ba(xt,l,t,u,a,n),!0;case"dragenter":return Lt=ba(Lt,l,t,u,a,n),!0;case"mouseover":return Kt=ba(Kt,l,t,u,a,n),!0;case"pointerover":var e=n.pointerId;return Fa.set(e,ba(Fa.get(e)||null,l,t,u,a,n)),!0;case"gotpointercapture":return e=n.pointerId,ka.set(e,ba(ka.get(e)||null,l,t,u,a,n)),!0}return!1}function om(l){var t=Hu(l.target);if(t!==null){var u=Ia(t);if(u!==null){if(t=u.tag,t===13){if(t=B1(u),t!==null){l.blockedOn=t,m0(l.priority,function(){U1(u)});return}}else if(t===31){if(t=C1(u),t!==null){l.blockedOn=t,m0(l.priority,function(){U1(u)});return}}else if(t===3&&u.stateNode.current.memoizedState.isDehydrated){l.blockedOn=u.tag===3?u.stateNode.containerInfo:null;return}}}l.blockedOn=null}function kn(l){if(l.blockedOn!==null)return!1;for(var t=l.targetContainers;0<t.length;){var u=Bc(l.nativeEvent);if(u===null){u=l.nativeEvent;var a=new u.constructor(u.type,u);Pf=a,u.target.dispatchEvent(a),Pf=null}else return t=aa(u),t!==null&&Sm(t),l.blockedOn=u,!1;t.shift()}return!0}function N1(l,t,u){kn(l)&&u.delete(t)}function O2(){Cc=!1,xt!==null&&kn(xt)&&(xt=null),Lt!==null&&kn(Lt)&&(Lt=null),Kt!==null&&kn(Kt)&&(Kt=null),Fa.forEach(N1),ka.forEach(N1)}function Cn(l,t){l.blockedOn===t&&(l.blockedOn=null,Cc||(Cc=!0,nl.unstable_scheduleCallback(nl.unstable_NormalPriority,O2)))}var Gn=null;function p1(l){Gn!==l&&(Gn=l,nl.unstable_scheduleCallback(nl.unstable_NormalPriority,function(){Gn===l&&(Gn=null);for(var t=0;t<l.length;t+=3){var u=l[t],a=l[t+1],n=l[t+2];if(typeof a!="function"){if(pi(a||u)===null)continue;break}var e=aa(u);e!==null&&(l.splice(t,3),t-=3,gc(e,{pending:!0,data:n,method:u.method,action:a},a,n))}}))}function ta(l){function t(i){return Cn(i,l)}xt!==null&&Cn(xt,l),Lt!==null&&Cn(Lt,l),Kt!==null&&Cn(Kt,l),Fa.forEach(t),ka.forEach(t);for(var u=0;u<pt.length;u++){var a=pt[u];a.blockedOn===l&&(a.blockedOn=null)}for(;0<pt.length&&(u=pt[0],u.blockedOn===null);)om(u),u.blockedOn===null&&pt.shift();if(u=(l.ownerDocument||l).$$reactFormReplay,u!=null)for(a=0;a<u.length;a+=3){var n=u[a],e=u[a+1],f=n[Al]||null;if(typeof e=="function")f||p1(u);else if(f){var c=null;if(e&&e.hasAttribute("formAction")){if(n=e,f=e[Al]||null)c=f.formAction;else if(pi(n)!==null)continue}else c=f.action;typeof c=="function"?u[a+1]=c:(u.splice(a,3),a-=3),p1(u)}}}function sm(){function l(e){e.canIntercept&&e.info==="react-transition"&&e.intercept({handler:function(){return new Promise(function(f){return n=f})},focusReset:"manual",scroll:"manual"})}function t(){n!==null&&(n(),n=null),a||setTimeout(u,20)}function u(){if(!a&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,n=null;return navigation.addEventListener("navigate",l),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(u,100),function(){a=!0,navigation.removeEventListener("navigate",l),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),n!==null&&(n(),n=null)}}}function qi(l){this._internalRoot=l}xe.prototype.render=qi.prototype.render=function(l){var t=this._internalRoot;if(t===null)throw Error(b(409));var u=t.current,a=ql();hm(u,a,l,t,null,null)};xe.prototype.unmount=qi.prototype.unmount=function(){var l=this._internalRoot;if(l!==null){this._internalRoot=null;var t=l.containerInfo;hm(l.current,2,null,l,null,null),je(),t[ua]=null}};function xe(l){this._internalRoot=l}xe.prototype.unstable_scheduleHydration=function(l){if(l){var t=r1();l={blockedOn:null,target:l,priority:t};for(var u=0;u<pt.length&&t!==0&&t<pt[u].priority;u++);pt.splice(u,0,l),u===0&&om(l)}};var q1=R1.version;if(q1!=="19.2.4")throw Error(b(527,q1,"19.2.4"));C.findDOMNode=function(l){var t=l._reactInternals;if(t===void 0)throw typeof l.render=="function"?Error(b(188)):(l=Object.keys(l).join(","),Error(b(268,l)));return l=td(t),l=l!==null?G1(l):null,l=l===null?null:l.stateNode,l};var _2={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:O,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(za=__REACT_DEVTOOLS_GLOBAL_HOOK__,!za.isDisabled&&za.supportsFiber))try{Pa=za.inject(_2),Nl=za}catch{}var za;Le.createRoot=function(l,t){if(!Y1(l))throw Error(b(299));var u=!1,a="",n=iv,e=yv,f=vv;return t!=null&&(t.unstable_strictMode===!0&&(u=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(e=t.onCaughtError),t.onRecoverableError!==void 0&&(f=t.onRecoverableError)),t=mm(l,1,!1,null,null,u,a,null,n,e,f,sm),l[ua]=t.current,Mi(l),new qi(t)};Le.hydrateRoot=function(l,t,u){if(!Y1(l))throw Error(b(299));var a=!1,n="",e=iv,f=yv,c=vv,i=null;return u!=null&&(u.unstable_strictMode===!0&&(a=!0),u.identifierPrefix!==void 0&&(n=u.identifierPrefix),u.onUncaughtError!==void 0&&(e=u.onUncaughtError),u.onCaughtError!==void 0&&(f=u.onCaughtError),u.onRecoverableError!==void 0&&(c=u.onRecoverableError),u.formState!==void 0&&(i=u.formState)),t=mm(l,1,!0,t,u??null,a,n,i,e,f,c,sm),t.context=dm(null),u=t.current,a=ql(),a=jc(a),n=Qt(a),n.callback=null,jt(u,n,a),u=a,t.current.lanes=u,tn(t,u),tt(t),l[ua]=t.current,Mi(l),new xe(t)};Le.version="19.2.4"});var Tm=Wl((V2,Em)=>{"use strict";function zm(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(zm)}catch(l){console.error(l)}}zm(),Em.exports=bm()});var Om=Wl(Ke=>{"use strict";var M2=Symbol.for("react.transitional.element"),D2=Symbol.for("react.fragment");function Am(l,t,u){var a=null;if(u!==void 0&&(a=""+u),t.key!==void 0&&(a=""+t.key),"key"in t){u={};for(var n in t)n!=="key"&&(u[n]=t[n])}else u=t;return t=u.ref,{$$typeof:M2,type:l,key:a,ref:t!==void 0?t:null,props:u}}Ke.Fragment=D2;Ke.jsx=Am;Ke.jsxs=Am});var Mm=Wl((L2,_m)=>{"use strict";_m.exports=Om()});var R2={};Rm(R2,{default:()=>q2});var U2=dn(Sn(),1),H2=dn(Ie(),1),N2=dn(Tm(),1),p2=dn(Mm(),1),q2={React:U2,ReactDOM:{...H2,...N2},jsxRuntime:p2};return Ym(R2);})(); return copy.default; }; // React 19.2.4 (MIT), minified
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res, err) => function() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: !0 });
}, __copyProps = (to, from, except, desc) => {
  if (from && typeof from == "object" || typeof from == "function")
    for (let key of __getOwnPropNames(from))
      !__hasOwnProp.call(to, key) && key !== except && __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: !0 }), mod);

// plugins-src/_shared/reactCopy.js
var reactCopy_default, init_reactCopy = __esm({
  "plugins-src/_shared/reactCopy.js"() {
    reactCopy_default = () => __reactCopy();
  }
});

// plugins-src/_shared/fallbackUi.js
var chosen, clientUi, init_fallbackUi = __esm({
  "plugins-src/_shared/fallbackUi.js"() {
    init_reactCopy();
    chosen = null, clientUi = () => chosen ??= globalThis.__nodeHaxballClientUi?.React ? globalThis.__nodeHaxballClientUi : reactCopy_default();
  }
});

// plugins-src/_shared/react.js
var R, useState, useEffect, useLayoutEffect, useRef, useMemo, useCallback, useReducer, useContext, useId, useSyncExternalStore, useImperativeHandle, createElement, cloneElement, isValidElement, createContext, createRef, memo, forwardRef, Fragment, StrictMode, Children, react_default, init_react = __esm({
  "plugins-src/_shared/react.js"() {
    init_fallbackUi();
    R = () => clientUi().React, useState = (...a) => R().useState(...a), useEffect = (...a) => R().useEffect(...a), useLayoutEffect = (...a) => R().useLayoutEffect(...a), useRef = (...a) => R().useRef(...a), useMemo = (...a) => R().useMemo(...a), useCallback = (...a) => R().useCallback(...a), useReducer = (...a) => R().useReducer(...a), useContext = (...a) => R().useContext(...a), useId = (...a) => R().useId(...a), useSyncExternalStore = (...a) => R().useSyncExternalStore(...a), useImperativeHandle = (...a) => R().useImperativeHandle(...a), createElement = (...a) => R().createElement(...a), cloneElement = (...a) => R().cloneElement(...a), isValidElement = (...a) => R().isValidElement(...a), createContext = (...a) => R().createContext(...a), createRef = (...a) => R().createRef(...a), memo = (type, compare = null) => ({ $$typeof: /* @__PURE__ */ Symbol.for("react.memo"), type, compare }), forwardRef = (render) => ({ $$typeof: /* @__PURE__ */ Symbol.for("react.forward_ref"), render }), Fragment = /* @__PURE__ */ Symbol.for("react.fragment"), StrictMode = /* @__PURE__ */ Symbol.for("react.strict_mode"), Children = {
      map: (...a) => R().Children.map(...a),
      forEach: (...a) => R().Children.forEach(...a),
      count: (...a) => R().Children.count(...a),
      toArray: (...a) => R().Children.toArray(...a),
      only: (...a) => R().Children.only(...a)
    }, react_default = {
      useState,
      useEffect,
      useLayoutEffect,
      useRef,
      useMemo,
      useCallback,
      useReducer,
      useContext,
      useId,
      useSyncExternalStore,
      useImperativeHandle,
      createElement,
      cloneElement,
      isValidElement,
      createContext,
      createRef,
      memo,
      forwardRef,
      Fragment,
      StrictMode,
      Children
    };
  }
});

// src/i18n/spanish.js
var spanish_default, init_spanish = __esm({
  "src/i18n/spanish.js"() {
    spanish_default = { Blue: "Azul", "Can't store default stadium.": "No se puede guardar un estadio predeterminado.", Cancel: "Cancelar", Close: "Cerrar", Delete: "Borrar", "Delete {name}?": "\xBFBorrar {name}?", "Error occurred while storing stadium.": "Ocurri\xF3 un error al guardar el estadio.", Export: "Exportar", Import: "Importar", 'Imported "{name}".': 'Se import\xF3 "{name}".', Input: "Controles", "Leave room?": "\xBFSalir de la sala?", "Loading...": "Cargando...", Name: "Nombre", OK: "OK", Pick: "Elegir", "Pick a stadium": "Elige un estadio", Red: "Rojo", "Saved: {location}": "Guardado en {location}", Spectators: "Espectadores", Stadium: "Estadio", View: "Vista", Show: "Mostrar", "Sort by": "Ordenar por", 'Already saved as "{name}".': 'Ya estaba guardado como "{name}".', 'Deleted "{name}".': 'Se borr\xF3 "{name}".', Rename: "Renombrar", "Select a stadium to see it here.": "Elige un estadio para verlo aqu\xED.", "Size: {width} \xD7 {height}": "Tama\xF1o: {width} \xD7 {height}", "Goals: {goals} \xB7 Discs: {discs}": "Arcos: {goals} \xB7 Discos: {discs}", "Saved by an older version in a form that can't be read. You can delete it.": "Lo guard\xF3 una versi\xF3n anterior en un formato que no se puede leer. Puedes borrarlo.", "This stadium can't be read.": "Este estadio no se puede leer.", "Default stadium": "Estadio predeterminado", "Saved on {date}": "Guardado el {date}", "Last picked on {date}": "Elegido por \xFAltima vez el {date}", "Only admins can change the stadium.": "Solo los admins pueden cambiar el estadio.", "Stop the game to change the stadium.": "Det\xE9n el partido para cambiar el estadio.", "\"{name}\" can't be read, so it can't be picked.": '"{name}" no se puede leer, as\xED que no se puede elegir.', "Could not change the stadium.": "No se pudo cambiar el estadio.", 'Saved "{name}".': 'Se guard\xF3 "{name}".', "Imported {count} stadiums.": "Se importaron {count} estadios.", "Already saved: {names}": "Ya estaban guardados: {names}", "Not valid stadium files: {files}": "Archivos de estadio no v\xE1lidos: {files}", "Could not save the change.": "No se pudo guardar el cambio.", 'Renamed to "{name}".': 'Se renombr\xF3 a "{name}".', 'Could not export "{name}".': 'No se pudo exportar "{name}".', "Default ({count})": "Predeterminados ({count})", "Saved ({count})": "Guardados ({count})", Saved: "Guardados", "Favorites ({count})": "Favoritos ({count})", Favorites: "Favoritos", "Could not read your saved stadiums: {error}": "No se pudieron leer tus estadios guardados: {error}", "No stadiums match the search.": "Ning\xFAn estadio coincide con la b\xFAsqueda.", "No saved stadiums yet. Import .hbs files, or save the room's stadium.": "Todav\xEDa no hay estadios guardados. Importa archivos .hbs o guarda el estadio de la sala.", "No favorites yet. Mark saved stadiums with the star.": "Todav\xEDa no hay favoritos. Marca estadios guardados con la estrella.", Stadiums: "Estadios", "Search stadium...": "Buscar estadio...", "Last picked": "\xDAltimos elegidos", "Last saved": "\xDAltimos guardados", "Remove from favorites": "Quitar de favoritos", "Add to favorites": "Agregar a favoritos", "Double-click or Enter also pick it": "Doble clic o Enter tambi\xE9n lo eligen", "Adds the room's stadium to your saved stadiums": "Agrega el estadio de la sala a tus estadios guardados", "The room's stadium is a default one": "El estadio de la sala es uno predeterminado", "Save current": "Guardar actual", "Saves .hbs files in your stadiums. You can also drop them here.": "Guarda archivos .hbs en tus estadios. Tambi\xE9n puedes soltarlos aqu\xED.", "It is removed from your saved stadiums. Export it first to keep a copy.": "Se quita de tus estadios guardados. Exp\xF3rtalo antes para quedarte con una copia.", "Rename stadium": "Renombrar estadio", Home: "Inicio", Hide: "Ocultar", "Your saved stadiums": "Tus estadios guardados", "Hide sensitive value": "Ocultar el dato", "Show sensitive value": "Mostrar el dato", "Stadium manager: search, favorites, preview, and import and export several .hbs at once.": "Administrador de estadios: buscar, favoritos, vista previa, e importar y exportar varios .hbs a la vez." };
  }
});

// src/i18n/portuguese.js
var portuguese_default, init_portuguese = __esm({
  "src/i18n/portuguese.js"() {
    portuguese_default = { Blue: "Azul", "Can't store default stadium.": "N\xE3o \xE9 poss\xEDvel salvar um est\xE1dio padr\xE3o.", Cancel: "Cancelar", Close: "Fechar", Delete: "Excluir", "Delete {name}?": "Excluir {name}?", "Error occurred while storing stadium.": "Ocorreu um erro ao salvar o est\xE1dio.", Export: "Exportar", Import: "Importar", 'Imported "{name}".': '"{name}" importado.', Input: "Controles", "Leave room?": "Sair da sala?", "Loading...": "Carregando...", Name: "Nome", OK: "OK", Pick: "Escolher", "Pick a stadium": "Escolha um est\xE1dio", Red: "Vermelho", "Saved: {location}": "Salvo em {location}", Spectators: "Espectadores", Stadium: "Est\xE1dio", View: "Vis\xE3o", Show: "Mostrar", "Sort by": "Ordenar por", 'Already saved as "{name}".': 'J\xE1 est\xE1 salvo como "{name}".', 'Deleted "{name}".': '"{name}" exclu\xEDdo.', Rename: "Renomear", "Select a stadium to see it here.": "Selecione um est\xE1dio para v\xEA-lo aqui.", "Size: {width} \xD7 {height}": "Tamanho: {width} \xD7 {height}", "Goals: {goals} \xB7 Discs: {discs}": "Gols: {goals} \xB7 Discos: {discs}", "Saved by an older version in a form that can't be read. You can delete it.": "Salvo por uma vers\xE3o antiga em um formato que n\xE3o pode ser lido. Voc\xEA pode exclu\xED-lo.", "This stadium can't be read.": "N\xE3o \xE9 poss\xEDvel ler este est\xE1dio.", "Default stadium": "Est\xE1dio padr\xE3o", "Saved on {date}": "Salvo em {date}", "Last picked on {date}": "Escolhido por \xFAltimo em {date}", "Only admins can change the stadium.": "S\xF3 os admins podem mudar o est\xE1dio.", "Stop the game to change the stadium.": "Pare o jogo para mudar o est\xE1dio.", "\"{name}\" can't be read, so it can't be picked.": 'N\xE3o \xE9 poss\xEDvel ler "{name}", ent\xE3o ele n\xE3o pode ser escolhido.', "Could not change the stadium.": "N\xE3o foi poss\xEDvel mudar o est\xE1dio.", 'Saved "{name}".': '"{name}" salvo.', "Imported {count} stadiums.": "{count} est\xE1dios importados.", "Already saved: {names}": "J\xE1 salvos: {names}", "Not valid stadium files: {files}": "Arquivos de est\xE1dio inv\xE1lidos: {files}", "Could not save the change.": "N\xE3o foi poss\xEDvel salvar a altera\xE7\xE3o.", 'Renamed to "{name}".': 'Renomeado para "{name}".', 'Could not export "{name}".': 'N\xE3o foi poss\xEDvel exportar "{name}".', "Default ({count})": "Padr\xE3o ({count})", "Saved ({count})": "Salvos ({count})", Saved: "Salvos", "Favorites ({count})": "Favoritos ({count})", Favorites: "Favoritos", "Could not read your saved stadiums: {error}": "N\xE3o foi poss\xEDvel ler seus est\xE1dios salvos: {error}", "No stadiums match the search.": "Nenhum est\xE1dio corresponde \xE0 busca.", "No saved stadiums yet. Import .hbs files, or save the room's stadium.": "Ainda n\xE3o h\xE1 est\xE1dios salvos. Importe arquivos .hbs ou salve o est\xE1dio da sala.", "No favorites yet. Mark saved stadiums with the star.": "Ainda n\xE3o h\xE1 favoritos. Marque est\xE1dios salvos com a estrela.", Stadiums: "Est\xE1dios", "Search stadium...": "Buscar est\xE1dio...", "Last picked": "\xDAltimos escolhidos", "Last saved": "\xDAltimos salvos", "Remove from favorites": "Remover dos favoritos", "Add to favorites": "Adicionar aos favoritos", "Double-click or Enter also pick it": "Clique duplo ou Enter tamb\xE9m o escolhem", "Adds the room's stadium to your saved stadiums": "Adiciona o est\xE1dio da sala aos seus est\xE1dios salvos", "The room's stadium is a default one": "O est\xE1dio da sala \xE9 um est\xE1dio padr\xE3o", "Save current": "Salvar o atual", "Saves .hbs files in your stadiums. You can also drop them here.": "Salva arquivos .hbs nos seus est\xE1dios. Voc\xEA tamb\xE9m pode solt\xE1-los aqui.", "It is removed from your saved stadiums. Export it first to keep a copy.": "Ele ser\xE1 removido dos seus est\xE1dios salvos. Exporte-o antes para manter uma c\xF3pia.", "Rename stadium": "Renomear est\xE1dio", Home: "In\xEDcio", Hide: "Esconder", "Your saved stadiums": "Seus est\xE1dios salvos", "Hide sensitive value": "Ocultar o dado", "Show sensitive value": "Mostrar o dado", "Stadium manager: search, favorites, preview, and import and export several .hbs at once.": "Gerenciador de est\xE1dios: buscar, favoritos, pr\xE9via, e importar e exportar v\xE1rios .hbs de uma vez." };
  }
});

// src/i18n/turkish.js
var turkish_default, init_turkish = __esm({
  "src/i18n/turkish.js"() {
    turkish_default = { Blue: "Mavi", "Can't store default stadium.": "Varsay\u0131lan stadyum kaydedilemez.", Cancel: "\u0130ptal", Close: "Kapat", Delete: "Sil", "Delete {name}?": "{name} silinsin mi?", "Error occurred while storing stadium.": "Stadyum kaydedilirken hata olu\u015Ftu.", Export: "D\u0131\u015Fa aktar", Import: "\u0130\xE7e aktar", 'Imported "{name}".': '"{name}" i\xE7e aktar\u0131ld\u0131.', Input: "Kontroller", "Leave room?": "Odadan \xE7\u0131k\u0131ls\u0131n m\u0131?", "Loading...": "Y\xFCkleniyor...", Name: "\u0130sim", OK: "Tamam", Pick: "Se\xE7", "Pick a stadium": "Stadyum se\xE7", Red: "K\u0131rm\u0131z\u0131", "Saved: {location}": "Kaydedildi: {location}", Spectators: "\u0130zleyiciler", Stadium: "Stadyum", View: "G\xF6r\xFCn\xFCm", Show: "G\xF6ster", "Sort by": "S\u0131rala", 'Already saved as "{name}".': 'Zaten "{name}" ad\u0131yla kay\u0131tl\u0131.', 'Deleted "{name}".': '"{name}" silindi.', Rename: "Ad de\u011Fi\u015Ftir", "Select a stadium to see it here.": "Burada g\xF6rmek i\xE7in bir stadyum se\xE7.", "Size: {width} \xD7 {height}": "Boyut: {width} \xD7 {height}", "Goals: {goals} \xB7 Discs: {discs}": "Kale: {goals} \xB7 Disk: {discs}", "Saved by an older version in a form that can't be read. You can delete it.": "Eski bir s\xFCr\xFCm taraf\u0131ndan okunamayan bir bi\xE7imde kaydedilmi\u015F. Silebilirsin.", "This stadium can't be read.": "Bu stadyum okunam\u0131yor.", "Default stadium": "Varsay\u0131lan stadyum", "Saved on {date}": "Kay\u0131t tarihi: {date}", "Last picked on {date}": "Son se\xE7ilme: {date}", "Only admins can change the stadium.": "Stadyumu sadece adminler de\u011Fi\u015Ftirebilir.", "Stop the game to change the stadium.": "Stadyumu de\u011Fi\u015Ftirmek i\xE7in oyunu durdur.", "\"{name}\" can't be read, so it can't be picked.": '"{name}" okunam\u0131yor, bu y\xFCzden se\xE7ilemez.', "Could not change the stadium.": "Stadyum de\u011Fi\u015Ftirilemedi.", 'Saved "{name}".': '"{name}" kaydedildi.', "Imported {count} stadiums.": "{count} stadyum i\xE7e aktar\u0131ld\u0131.", "Already saved: {names}": "Zaten kay\u0131tl\u0131: {names}", "Not valid stadium files: {files}": "Ge\xE7erli stadyum dosyas\u0131 de\u011Fil: {files}", "Could not save the change.": "De\u011Fi\u015Fiklik kaydedilemedi.", 'Renamed to "{name}".': 'Yeni ad\u0131: "{name}".', 'Could not export "{name}".': '"{name}" d\u0131\u015Fa aktar\u0131lamad\u0131.', "Default ({count})": "Varsay\u0131lan ({count})", "Saved ({count})": "Kay\u0131tl\u0131 ({count})", Saved: "Kay\u0131tl\u0131", "Favorites ({count})": "Favoriler ({count})", Favorites: "Favoriler", "Could not read your saved stadiums: {error}": "Kay\u0131tl\u0131 stadyumlar\u0131n okunamad\u0131: {error}", "No stadiums match the search.": "Aramaya uyan stadyum yok.", "No saved stadiums yet. Import .hbs files, or save the room's stadium.": "Hen\xFCz kay\u0131tl\u0131 stadyum yok. .hbs dosyalar\u0131n\u0131 i\xE7e aktar ya da odan\u0131n stadyumunu kaydet.", "No favorites yet. Mark saved stadiums with the star.": "Hen\xFCz favori yok. Kay\u0131tl\u0131 stadyumlar\u0131 y\u0131ld\u0131zla i\u015Faretle.", Stadiums: "Stadyumlar", "Search stadium...": "Stadyum ara...", "Last picked": "Son se\xE7ilen", "Last saved": "Son kaydedilen", "Remove from favorites": "Favorilerden \xE7\u0131kar", "Add to favorites": "Favorilere ekle", "Double-click or Enter also pick it": "\xC7ift t\u0131klama veya Enter ile de se\xE7ilir", "Adds the room's stadium to your saved stadiums": "Odan\u0131n stadyumunu kay\u0131tl\u0131 stadyumlar\u0131na ekler", "The room's stadium is a default one": "Odan\u0131n stadyumu varsay\u0131lan bir stadyum", "Save current": "Mevcudu kaydet", "Saves .hbs files in your stadiums. You can also drop them here.": ".hbs dosyalar\u0131n\u0131 stadyumlar\u0131na kaydeder. Onlar\u0131 buraya da b\u0131rakabilirsin.", "It is removed from your saved stadiums. Export it first to keep a copy.": "Kay\u0131tl\u0131 stadyumlar\u0131ndan kald\u0131r\u0131l\u0131r. Bir kopyas\u0131n\u0131 saklamak i\xE7in \xF6nce d\u0131\u015Fa aktar.", "Rename stadium": "Stadyumun ad\u0131n\u0131 de\u011Fi\u015Ftir", Home: "Ana klas\xF6r", Hide: "Gizle", "Your saved stadiums": "Kay\u0131tl\u0131 stadyumlar\u0131n", "Hide sensitive value": "Gizli de\u011Feri sakla", "Show sensitive value": "Gizli de\u011Feri g\xF6ster", "Stadium manager: search, favorites, preview, and import and export several .hbs at once.": "Stadyum y\xF6neticisi: ara, favoriler, \xF6nizleme ve birden \xE7ok .hbs dosyas\u0131n\u0131 birlikte i\xE7e/d\u0131\u015Fa aktar." };
  }
});

// src/i18n/index.js
function languageOf(locale) {
  return BY_CODE[String(locale ?? "").slice(0, 2).toLowerCase()] ?? "english";
}
function savedLanguage() {
  try {
    let saved = localStorage.getItem("playerData");
    return saved ? JSON.parse(saved)?.language || "english" : languageOf(navigator.language);
  } catch {
    return "english";
  }
}
function getLanguage() {
  return current;
}
function setLanguage(language) {
  let next = language || "english";
  next !== current && (current = next, listeners.forEach((listener) => listener()));
}
function subscribe(listener) {
  return listeners.add(listener), () => listeners.delete(listener);
}
function t(text, vars) {
  let translated = DICTIONARIES[current]?.[text] ?? text;
  return vars ? translated.replace(/\{(\w+)\}/g, (match, name) => name in vars ? String(vars[name]) : match) : translated;
}
function useT() {
  return useSyncExternalStore(subscribe, getLanguage, getLanguage), t;
}
var DICTIONARIES, BY_CODE, current, listeners, init_i18n = __esm({
  "src/i18n/index.js"() {
    init_react();
    init_spanish();
    init_portuguese();
    init_turkish();
    DICTIONARIES = { spanish: spanish_default, portuguese: portuguese_default, turkish: turkish_default }, BY_CODE = { es: "spanish", pt: "portuguese", tr: "turkish" };
    current = typeof localStorage < "u" ? savedLanguage() : "english", listeners = /* @__PURE__ */ new Set();
  }
});

// plugins-src/stadiums/plugin.js
var plugin_exports = {};
__export(plugin_exports, {
  default: () => plugin_default
});
module.exports = __toCommonJS(plugin_exports);

// plugins-src/_shared/compat.js
var LOCAL_EVENTS = ["dataChanged", "instanceChanged"], SCREEN_OF_PLACE = { game: (screen) => screen === "game", roomList: (screen) => screen === "roomList", app: () => !0 };
function readJson(key, fallback) {
  try {
    let value = localStorage.getItem(key);
    return value == null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}
function promptDialog({ title = "", message = "", placeholder = "", inputType = "text", submitText = "OK", cancelText = "Cancel" } = {}) {
  return new Promise((resolve) => {
    let back = document.createElement("div");
    back.style.cssText = "position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.45);font:14px 'Segoe UI',system-ui,sans-serif";
    let box = document.createElement("form");
    box.style.cssText = "min-width:300px;max-width:90vw;padding:14px 16px;border-radius:6px;background:#1a2125;color:#fff;box-shadow:0 6px 24px rgba(0,0,0,.5)";
    let heading = document.createElement("h3");
    heading.textContent = title, heading.style.cssText = "margin:0 0 6px;font-size:16px";
    let text = document.createElement("p");
    text.textContent = message, text.style.cssText = "margin:0 0 10px;opacity:.85";
    let input = document.createElement("input");
    input.type = inputType === "password" ? "password" : "text", input.placeholder = placeholder, input.style.cssText = "width:100%;box-sizing:border-box;padding:6px 8px;border:1px solid #3a4a55;border-radius:4px;background:#11171a;color:#fff";
    let row = document.createElement("div");
    row.style.cssText = "display:flex;gap:8px;justify-content:flex-end;margin-top:12px";
    let cancel = document.createElement("button");
    cancel.type = "button", cancel.textContent = cancelText;
    let ok = document.createElement("button");
    ok.type = "submit", ok.textContent = submitText;
    for (let button of [cancel, ok]) button.style.cssText = "padding:5px 12px;border:0;border-radius:4px;background:#244967;color:#fff;cursor:pointer";
    row.append(cancel, ok), box.append(...title ? [heading] : [], ...message ? [text] : [], input, row), back.append(box);
    let finish = (value) => {
      back.remove(), resolve(value);
    };
    box.addEventListener("submit", (event) => {
      event.preventDefault(), finish(input.value);
    }), cancel.addEventListener("click", () => finish(null)), input.addEventListener("keydown", (event) => {
      event.stopPropagation(), event.key === "Escape" && finish(null);
    }), document.body.append(back), input.focus();
  });
}
async function selectedRoomFromList() {
  let row = document.querySelector("tr.selected");
  if (!row) return null;
  let name = row.querySelector('[data-hook="name"]')?.textContent ?? "", players = row.querySelector('[data-hook="players"]')?.textContent ?? "", flag = (row.querySelector('[data-hook="flag"]')?.className.match(/\bf-(\S+)/) ?? [])[1], rooms = [];
  try {
    rooms = await globalThis.API?.Utils?.getRoomList?.() ?? [];
  } catch {
    return null;
  }
  let same = rooms.filter((room) => room.data?.name === name);
  return same.find((room) => `${room.data.players}/${room.data.maxPlayers}` === players && (!flag || room.data.flag === flag)) ?? same[0] ?? null;
}
var holdNote = null;
function showHold(lines) {
  holdNote || (holdNote = document.createElement("div"), holdNote.style.cssText = "position:fixed;left:50%;bottom:18%;transform:translateX(-50%);z-index:2147482000;padding:8px 14px;border-radius:6px;background:rgba(0,0,0,.7);color:#fff;font:14px 'Segoe UI',system-ui,sans-serif;text-align:center;pointer-events:none;white-space:pre-line", document.body.append(holdNote)), holdNote.textContent = [].concat(lines ?? []).join(`
`);
}
function hideHold() {
  holdNote?.remove(), holdNote = null;
}
function withCompat(app, name) {
  if (!app || app.instance !== void 0) return app;
  let listeners3 = new Map(LOCAL_EVENTS.map((event) => [event, /* @__PURE__ */ new Set()])), cleanups = /* @__PURE__ */ new Set(), dataKey = `haxballcito-plugin:${name}`, panels = /* @__PURE__ */ new Set(), showPanels = () => {
    let screen = app.screen;
    for (let panel of panels) {
      let visible = SCREEN_OF_PLACE[panel.place]?.(screen) ?? !1;
      if (visible && !panel.container) {
        panel.container = document.createElement("div"), panel.container.className = `plugin-panel plugin-panel--${name}`, panel.container.style.cssText = `position:fixed;top:0;bottom:0;left:var(--shorts-split-left,0px);width:calc(100vw - var(--shorts-split-width,0px));pointer-events:none;z-index:${1e3 + (panel.order ?? 0)}`, document.body.append(panel.container);
        try {
          panel.cleanup = panel.render(panel.container);
        } catch (error) {
          console.error(`[plugin ${name}] panel failed`, error);
        }
      } else if (!visible && panel.container) {
        try {
          panel.cleanup?.();
        } catch (error) {
          console.error(`[plugin ${name}] panel cleanup failed`, error);
        }
        panel.container.remove(), panel.container = panel.cleanup = null;
      }
    }
  }, offScreen = null, poly = {
    get instance() {
      return { id: "main", active: !0 };
    },
    get data() {
      return readJson(dataKey, null);
    },
    setData(value) {
      localStorage.setItem(dataKey, JSON.stringify(value ?? null)), listeners3.get("dataChanged").forEach((fn) => fn({}));
    },
    get player() {
      return readJson("playerData", {});
    },
    get selectedRoom() {
      return null;
    },
    get gameAudio() {
      return null;
    },
    get plugins() {
      return null;
    },
    get ui() {
      return globalThis.__nodeHaxballClientUi ?? null;
    },
    getNetworkStats: async () => null,
    prompt: promptDialog,
    addSettingsTab: () => () => {
    },
    hideScoreboard() {
      let style = document.createElement("style");
      style.textContent = ".game-state-view .bar-container{visibility:hidden!important}", document.head.append(style);
      let remove = () => {
        style.remove(), cleanups.delete(remove);
      };
      return cleanups.add(remove), remove;
    },
    addPanel({ place, render, order = 0 }) {
      if (typeof render != "function") throw new Error("addPanel: render must be a function");
      let panel = { place, render, order, container: null, cleanup: null };
      panels.add(panel), offScreen ??= app.on("screenChanged", showPanels), showPanels();
      let remove = () => {
        if (panels.delete(panel), panel.container) {
          try {
            panel.cleanup?.();
          } catch {
          }
          panel.container.remove();
        }
        cleanups.delete(remove);
      };
      return cleanups.add(remove), remove;
    },
    addButton(options) {
      let onClick = options?.onClick;
      return typeof onClick != "function" || options.place !== "roomList" ? app.addButton(options) : app.addButton({ ...options, onClick: async () => onClick({ selectedRoom: await selectedRoomFromList() }) });
    },
    on(event, fn) {
      return listeners3.has(event) ? (listeners3.get(event).add(fn), () => listeners3.get(event).delete(fn)) : event === "joinFailed" ? app.on(event, (e) => fn(e.hold ? e : { ...e, hold: showHold })) : event === "screenChanged" || event === "roomJoined" ? app.on(event, (e) => {
        (event === "roomJoined" || e?.screen !== "joining") && hideHold(), fn(e);
      }) : app.on(event, fn);
    },
    // Everything the stand-ins added, removed when the plugin stops (its client part returns this too).
    disposeCompat() {
      [...cleanups].forEach((remove) => remove()), hideHold(), offScreen?.(), offScreen = null;
    }
  };
  return new Proxy(app, {
    get(target, prop) {
      return prop === "on" || prop === "addButton" || prop === "disposeCompat" ? poly[prop] : prop in target ? Reflect.get(target, prop) : prop in poly ? poly[prop] : void 0;
    }
  });
}

// plugins-src/_shared/react-dom.js
init_fallbackUi();
var D = () => clientUi().ReactDOM;
var createRoot = (...a) => D().createRoot(...a);

// plugins-src/_shared/client.js
init_react();
init_i18n();

// plugins-src/_shared/styles.js
var stylesheets = [], addStylesheet = (css) => stylesheets.push(css);

// src/hooks/PlayerDataDefaultValues.js
var PlayerDataDefaultValues_default = {
  // Which one-time updates of older settings this profile already had (settingsMigration.js):
  // a new profile starts with the current defaults, so with all of them.
  settingsVersion: 4,
  name: null,
  authKey: null,
  geo: null,
  avatar: null,
  language: "english",
  theme: "classic",
  extrapolation: 0,
  chat: {
    alwaysHide: !1,
    opacity: 0.8,
    height: 200,
    neverHide: !0
  },
  cursor: {
    neverHide: !0
  },
  sound: {
    chat: !0,
    crowd: !0,
    main: !0,
    highlight: !0,
    gain: 1,
    // Each sound has its switch (chat, crowd and highlight above too), a volume (0-1) and an
    // optional file of the player's ("sound:<sha256>", in IndexedDB; null = the default sound).
    // No "version" here on purpose: see src/features/audio/soundSettings.js.
    goal: !0,
    kick: !0,
    join: !0,
    leave: !0,
    volumes: { goal: 1, kick: 1, chat: 1, highlight: 1, join: 1, leave: 1, crowd: 1 },
    files: { goal: null, kick: null, chat: null, highlight: null, join: null, leave: null, crowd: null }
  },
  renderer: {
    webGPU: !0,
    discLineWidth: 4,
    generalLineWidth: 3,
    resolutionScale: 1,
    showTeamColors: !0,
    showAvatars: !0,
    showChatIndicators: !0,
    // The lines of the stats box at the bottom left of the game (see src/features/game/statsView.js):
    // FPS, input lag, ping with the network graph, and packet loss.
    showFPS: !0,
    showInputLag: !0,
    showNetGraph: !0,
    showPacketLoss: !0,
    // FPS limit: "monitor" (the refresh rate of the monitor the window is on), "unlimited" or
    // "custom" (targetFPS). See utils/refreshRate.js.
    fpsLimit: "monitor",
    targetFPS: 144,
    // The limit while the window is behind others or this game tab is not the one shown.
    backgroundFPS: 15,
    // "windowed", "fullscreen" (older "borderless") or "exclusive" (see utils/resolutions.js).
    displayMode: "windowed",
    // Renderer resolution: the game is drawn at this size ("1280x720") and stretched to the game
    // area; "native" draws it at the area's own size.
    resolution: "native",
    // Size of the desktop window in windowed mode; "native" = maximized.
    windowResolution: "native",
    zoomCoeff: 1,
    // Draw a frame as soon as a game key is pressed, without waiting for the FPS limit.
    immediateRender: !0,
    extrapolationCache: !0,
    playerAvatarTexturePath: null
  },
  // In-game HUD layout, arranged in Settings > Game view > Edit HUD (see
  // src/features/game/hudLayout.js): elements: { [scoreboard and its parts, stats and its parts,
  // chat]: { visible, anchor, x, y, scale, opacity, grouped, docked } }. Empty: the classic layout. The lines of the stats box are
  // shown or hidden by renderer.show*.
  hud: {
    elements: {}
  },
  // The player's own CSS, added after every other style while enabled (src/themes/customCss.js).
  // lineNumbers: whether its editor shows them.
  customCss: {
    enabled: !0,
    code: "",
    lineNumbers: !0
  },
  keys: {
    up: ["KeyW", "ArrowUp"],
    down: ["KeyS", "ArrowDown"],
    left: ["KeyA", "ArrowLeft"],
    right: ["KeyD", "ArrowRight"],
    kick: ["Space", "KeyX", "CtrlLeft", "ShiftRight"],
    // Shows or hides the chat, as HaxBall's "Toggle Chat": no key until the player binds one.
    toggleChat: []
  },
  // On-screen controls (Android). movement: "joystick" (appears where the thumb lands),
  // "fixedJoystick" (stays in the bottom-left corner) or "dpad" (a fixed cross).
  // viewA/viewB: the two zoom levels (1-7, as the number keys) the "View" button switches between.
  // opacity: of all the on-screen controls, 10-100 (%).
  touch: {
    movement: "joystick",
    viewA: 1,
    viewB: 3,
    opacity: 100
  },
  // Saved team kits (Kits manager, /kits): [{ id, name, angle, text, stripes }], see features/kits/kits.js.
  kits: [],
  // Field background pictures, by slot: image ("default", a built-in variant or "custom:<sha256>"),
  // custom (the last uploaded picture) and scale. See features/game/fieldAssets.js.
  field: {
    grass: { image: "default", custom: null, scale: 2 },
    // Around the grass field: "default" draws nothing there (the stadium's own color).
    grassOutside: { image: "default", custom: null, scale: 2 },
    hockey: { image: "default", custom: null, scale: 2 },
    hockeyOutside: { image: "default", custom: null, scale: 2 }
  },
  // Room list: column it is sorted by (name, players, distance), direction, the distance filter in
  // km (0 = no limit), the "Show locked/full/empty" toggles (true shows the rooms with a password,
  // the full ones, the empty ones; older profiles have "all", "only" or "hide", read by
  // showsRooms), the countries shown (flag codes, [] = all) and the list shown: "all",
  // "favorites" or "recent" (see src/features/rooms/roomListView.js; favorites and visits are not
  // per profile: savedRooms.js).
  roomList: {
    sortBy: "distance",
    descending: !1,
    maxDistance: 0,
    password: !0,
    full: !0,
    empty: !0,
    flags: [],
    view: "all"
  },
  // Saved addon settings, by addon name:
  // plugins: { [name]: { enabled, vars: { [variable]: value } } }, libraries: { [name]: { vars } }
  // On by default: the parts of the client that are plugins. A profile saved before one existed
  // gets it on too (mergeDefaults); one the player turned off stays off.
  addons: {
    plugins: {
      autoJoin: { enabled: !0 },
      backgrounds: { enabled: !0 },
      // Ready, but nothing is recorded until the player turns it on (Settings > Clips).
      clips: { enabled: !0, vars: { recording: !1 } },
      customCss: { enabled: !0 },
      discordPresence: { enabled: !0 },
      hud: { enabled: !0 },
      // the classic HUD until the player chooses another
      kits: { enabled: !0 },
      replayStats: { enabled: !0 },
      rooms: { enabled: !0 },
      sounds: { enabled: !0 },
      stadiums: { enabled: !0 }
    },
    libraries: {}
  },
  // The player's GitHub user, to publish new plugins from their fork of the catalog.
  githubUser: "",
  // Create room dialog (src/features/rooms/CreateRoom.jsx), as the player left it last time.
  // name: "" = "<nick>'s room"; geoMode: "auto" (the player's own location) or "custom" (geo:
  // { lat, lon, flag }, null until chosen); mode: "form" or "script" (a Headless API script,
  // see src/features/rooms/create/headlessScript.js). The password is not kept.
  createRoom: {
    name: "",
    maxPlayers: 10,
    showInRoomList: !0,
    geoMode: "auto",
    geo: { lat: null, lon: null, flag: "" },
    mode: "form",
    script: ""
  }
};

// src/hooks/useLocalStorageState.js
init_react();
function mergeDefaults(obj, defaults) {
  if (typeof defaults != "object" || defaults === null)
    return obj ?? defaults;
  let result = { ...obj };
  for (let [key, value] of Object.entries(defaults))
    key in result ? typeof value == "object" && value !== null && !Array.isArray(value) && (result[key] = mergeDefaults(result[key], value)) : result[key] = value;
  return result;
}

// src/components/Popup.jsx
init_react();

// src/components/layerStack.js
init_react();
function createLayerStack() {
  let layers = [];
  return { push: (dismiss) => {
    let layer = { dismiss };
    return layers.push(layer), () => {
      let i = layers.lastIndexOf(layer);
      i >= 0 && layers.splice(i, 1);
    };
  }, handleKeyDown: (e) => e.key !== "Escape" || e.isComposing || layers.length === 0 ? !1 : (e.preventDefault(), e.stopImmediatePropagation(), e.repeat || layers[layers.length - 1].dismiss(), !0), size: () => layers.length };
}
var globalStack = globalThis.__nodeHaxballLayers ??= createLayerStack();
function install() {
  globalStack.installed || typeof window > "u" || (globalStack.installed = !0, window.addEventListener("keydown", globalStack.handleKeyDown, !0));
}
function pushLayer(dismiss) {
  return install(), globalStack.push(dismiss);
}
function useDismissable(onDismiss, active = !0) {
  let ref = useRef(onDismiss);
  useEffect(() => {
    ref.current = onDismiss;
  }), useEffect(() => {
    if (active)
      return pushLayer(() => ref.current?.());
  }, [active]);
}

// plugins-src/_shared/jsx-runtime.js
init_fallbackUi();
var J = () => clientUi().jsxRuntime, jsx = (...a) => J().jsx(...a), jsxs = (...a) => J().jsxs(...a), Fragment2 = /* @__PURE__ */ Symbol.for("react.fragment");

// src/components/Popup.jsx
var Popup_default = react_default.memo(function({ PopupComponent, popupComponentProps = {}, closePopup, classes = "" }) {
  let guardRef = useRef(null), setCloseGuard = useCallback((guard) => {
    guardRef.current = guard;
  }, []), requestClose = useCallback(() => {
    guardRef.current ? guardRef.current() : closePopup?.();
  }, [closePopup]);
  return useDismissable(requestClose, !!PopupComponent), PopupComponent ? /* @__PURE__ */ jsx("div", { className: classes, style: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    zIndex: 1e3
  }, children: /* @__PURE__ */ jsx(PopupComponent, { ...popupComponentProps, onClose: closePopup, setCloseGuard }) }) : /* @__PURE__ */ jsx(Fragment2, {});
});

// plugins-src/_shared/base.css
var base_default = `/* What the plugins' dialogs need in a client without Haxballcito's styles. */
.plugin-popup .dialog { max-height: 94vh; box-sizing: border-box; }
.plugin-popup .plugin-settings-dialog { display: flex; flex-direction: column; width: 640px; max-width: 94vw; }
.plugin-popup .plugin-settings-dialog .tabcontents { overflow-y: auto; min-height: 0; }
.plugin-popup .plugin-settings-dialog > button[data-hook="close"] { position: absolute; right: 10px; top: 10px; }
.svg-icon { width: 1em; height: 1em; fill: currentColor; vertical-align: -0.125em; }
`;

// plugins-src/_shared/client.js
var LOCAL_KEY = "haxballcito-settings", current2 = null, snapshot = null, listeners2 = /* @__PURE__ */ new Set(), inHaxballcito = () => typeof current2?.extend == "function";
function readLocal() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY)) ?? {};
  } catch {
    return {};
  }
}
function readPlayer() {
  let own = current2?.player ?? {};
  return mergeDefaults(inHaxballcito() ? own : { ...own, ...readLocal() }, PlayerDataDefaultValues_default);
}
function getPlayer() {
  return snapshot ??= readPlayer();
}
function changed() {
  snapshot = null, listeners2.forEach((listener) => listener());
}
function setPlayerField(field, value) {
  inHaxballcito() ? current2.setPlayerField(field, value) : localStorage.setItem(LOCAL_KEY, JSON.stringify({ ...readLocal(), [field]: value })), changed();
}
function subscribePlayer(listener) {
  return listeners2.add(listener), () => listeners2.delete(listener);
}
function usePlayerData() {
  return { player: useSyncExternalStore(subscribePlayer, getPlayer, getPlayer), setPlayerField };
}
function mountReact(container, Component, props = {}) {
  let root = createRoot(container);
  return root.render(createElement(Component, props)), () => setTimeout(() => root.unmount());
}
function connectClient(rawApp, name) {
  let app = withCompat(rawApp, name);
  current2 = app, snapshot = null, setLanguage(app.language);
  let cleanups = [], style = document.createElement("style");
  style.dataset.plugin = name, style.textContent = [inHaxballcito() ? "" : base_default, ...stylesheets].join(`
`), document.head.prepend(style), cleanups.push(() => style.remove()), cleanups.push(app.on("languageChanged", ({ language }) => setLanguage(language))), cleanups.push(app.on("dataChanged", changed));
  let onStorage = (event) => {
    event.key === LOCAL_KEY && changed();
  };
  window.addEventListener("storage", onStorage), cleanups.push(() => window.removeEventListener("storage", onStorage));
  let closeOpen = null, client = {
    app,
    inHaxballcito: inHaxballcito(),
    // Opens a dialog of src/ over the whole client: it gets the props, onClose and showPopup.
    // Returns what closes it.
    openPopup(Component, props = {}) {
      closeOpen?.();
      let container = document.createElement("div");
      container.className = "plugin-popup", document.body.append(container);
      let unmount = null, close = () => {
        closeOpen === close && (closeOpen = null, unmount?.(), setTimeout(() => container.remove()));
      };
      return closeOpen = close, unmount = mountReact(container, Popup_default, {
        PopupComponent: Component,
        popupComponentProps: { ...props, showPopup: (next) => next?.component ? client.openPopup(next.component, next.props) : close() },
        closePopup: close
      }), close;
    },
    // A section of the settings. The official client has none for plugins: a button of the room
    // list opens it there.
    addSettings({ id = "settings", label, hint, group, icon = "cog", Component, props = {} }) {
      if (inHaxballcito()) {
        cleanups.push(app.addSettingsTab({
          id,
          label,
          hint,
          group,
          render: (container, { close, room }) => mountReact(container, Component, { ...props, ...clientProps(), close, room, roomRef: room })
        }));
        return;
      }
      let Dialog = ({ onClose }) => createElement(
        "div",
        { className: "dialog settings-view plugin-settings-dialog" },
        createElement("h1", null, label()),
        createElement("button", { "data-hook": "close", onClick: onClose }, "\u2715"),
        createElement("div", { className: "tabcontents" }, createElement(WithPlayer, { Component, props: { ...props, room: app.room, roomRef: app.room } }))
      );
      client.addTranslatedButton(() => ({ place: "roomList", label: label(), title: hint?.() ?? "", icon, onClick: () => client.openPopup(Dialog) }));
    },
    // A button whose texts follow the language: options() is read again when it changes.
    addTranslatedButton(options) {
      let remove = null, add = () => {
        remove?.(), remove = app.addButton(options());
      };
      add(), cleanups.push(app.on("languageChanged", add), () => remove?.());
    },
    onDispose: (fn) => cleanups.push(fn),
    dispose() {
      closeOpen?.(), [...cleanups].reverse().forEach((fn) => {
        try {
          fn?.();
        } catch (error) {
          console.error(`[plugin ${name}] cleanup failed`, error);
        }
      }), app.disposeCompat?.();
    }
  };
  return client;
}
var clientProps = () => ({ player: getPlayer(), setPlayerField });
function WithPlayer({ Component, props }) {
  let { player } = usePlayerData();
  return createElement(Component, { ...props, player, setPlayerField });
}
function clientOnlyPlugin(name, metadata, define) {
  return function(API) {
    Object.setPrototypeOf(this, API.Plugin.prototype), API.Plugin.call(this, name, !1, { version: "1.0", author: "EduMejorado, NHCmod", ...metadata, allowFlags: 0 }), define?.call(this, API);
  };
}

// src/features/stadiums/StadiumManager.jsx
init_react();

// src/components/InputDialog.jsx
init_react();
init_i18n();

// src/components/SensitiveInput.jsx
init_i18n();
init_react();
var SensitiveInput = forwardRef(function({ multiline = !1, className = "", ...props }, ref) {
  let [revealed, setRevealed] = useState(!1), fieldClassName = `${className}${multiline && !revealed ? " sensitive-input__field--masked" : ""}`.trim(), fieldProps = { ...props, ref, className: fieldClassName };
  return /* @__PURE__ */ jsxs("span", { className: "sensitive-input", children: [
    multiline ? /* @__PURE__ */ jsx("textarea", { ...fieldProps }) : /* @__PURE__ */ jsx("input", { ...fieldProps, type: revealed ? "text" : "password" }),
    /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        className: "sensitive-input__toggle",
        "aria-label": revealed ? t("Hide sensitive value") : t("Show sensitive value"),
        "aria-pressed": revealed,
        title: revealed ? t("Hide") : t("Show"),
        onClick: () => setRevealed((current3) => !current3),
        children: revealed ? t("Hide") : t("Show")
      }
    )
  ] });
}), SensitiveInput_default = SensitiveInput;

// src/components/InputDialog.jsx
function InputDialog({
  title = t("Input"),
  message,
  placeholder = "",
  initialValue = "",
  submitText = t("OK"),
  cancelText = t("Cancel"),
  inputType = "text",
  onSubmit,
  onCancel,
  onClose,
  setCloseGuard
}) {
  let [value, setValue] = useState(initialValue), inputRef = useRef(null), handleCancel = onCancel || onClose;
  useEffect(() => {
    inputRef.current?.focus(), inputRef.current?.select();
  }, []);
  let handleSubmit = (e) => {
    e?.preventDefault(), onSubmit && onSubmit(value);
  };
  return useEffect(() => {
    if (!(!setCloseGuard || !handleCancel))
      return setCloseGuard(handleCancel), () => setCloseGuard(null);
  }, [setCloseGuard, handleCancel]), /* @__PURE__ */ jsx("div", { className: "room-password-view", children: /* @__PURE__ */ jsxs("form", { className: "dialog", onSubmit: handleSubmit, style: { minWidth: 300 }, children: [
    /* @__PURE__ */ jsx("h1", { children: title }),
    message && /* @__PURE__ */ jsx("p", { style: { lineHeight: "1.4em", marginBottom: 8 }, children: message }),
    inputType === "password" ? /* @__PURE__ */ jsx(
      SensitiveInput_default,
      {
        ref: inputRef,
        value,
        placeholder,
        onChange: (e) => setValue(e.target.value),
        style: { height: 30 }
      }
    ) : /* @__PURE__ */ jsx(
      "input",
      {
        ref: inputRef,
        type: inputType,
        value,
        placeholder,
        onChange: (e) => setValue(e.target.value),
        style: { height: 30 }
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "buttons", style: { marginTop: 8 }, children: [
      /* @__PURE__ */ jsx("button", { type: "submit", children: submitText }),
      /* @__PURE__ */ jsx("button", { type: "button", onClick: handleCancel, children: cancelText })
    ] })
  ] }) });
}

// src/components/ConfirmDialog.jsx
function ConfirmDialog({ title, message, buttons, onDismiss }) {
  return useDismissable(onDismiss), /* @__PURE__ */ jsx("div", { className: "confirm-overlay", onMouseDown: (e) => e.target === e.currentTarget && onDismiss?.(), children: /* @__PURE__ */ jsxs("div", { className: "dialog confirm-dialog", children: [
    title && /* @__PURE__ */ jsx("h1", { children: title }),
    message && /* @__PURE__ */ jsx("p", { children: message }),
    /* @__PURE__ */ jsx("div", { className: "confirm-buttons", children: buttons.map(({ label, onClick, className }, i) => /* @__PURE__ */ jsx("button", { className, onClick, autoFocus: i === 0, children: label }, label)) })
  ] }) });
}

// src/utils/downloadFile.js
var downloadFile = (fileName, blobType, blobContents) => {
  var c = window.document.createElement("a");
  c.style.display = "display: none", window.document.body.appendChild(c);
  var d = URL.createObjectURL(new Blob([blobContents], { type: blobType }));
  c.href = d, c.download = fileName, c.click(), URL.revokeObjectURL(d), c.remove();
};

// src/platform/index.js
var isNW = typeof window < "u" && typeof window.nw < "u", isAndroid = typeof window < "u" && !!window.Capacitor?.isNativePlatform?.() && window.Capacitor.getPlatform?.() === "android";
function wantsTouchControls() {
  return isAndroid ? !0 : typeof window < "u" && !!window.matchMedia?.("(pointer: coarse)").matches && !window.matchMedia("(pointer: fine)").matches;
}

// src/features/stadiums/stadiumStore.js
function hashText(text) {
  let s = String(text ?? ""), h1 = 2166136261, h2 = 16777619 ^ s.length;
  for (let i = 0; i < s.length; i++) {
    let c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 16777619), h2 = Math.imul(h2 ^ c, 1540483477), h2 ^= h2 >>> 15;
  }
  let hex = (n) => (n >>> 0).toString(16).padStart(8, "0");
  return hex(h1) + hex(h2);
}
var isRecord = (value) => !!value && typeof value == "object" && value.v === 2;
function cleanName(name, fallback = "Stadium") {
  return String(name ?? "").replace(/\s+/g, " ").trim().slice(0, 100) || fallback;
}
function baseName(fileName) {
  return String(fileName ?? "").replace(/^.*[\\/]/, "").replace(/\.(hbs|json5?|txt)$/i, "");
}
function nameInText(text) {
  let match = /["']?name["']?\s*:\s*(["'])((?:\\.|(?!\1).)*)\1/.exec(String(text ?? ""));
  return match ? match[2] : null;
}
function describeText(text, codec) {
  let { name, canonical } = codec.read(text);
  return { name, hash: hashText(canonical) };
}
function newRecord({ hbs, name, hash, fileName = null }, now) {
  return { v: 2, name: cleanName(name), hbs, hash, addedAt: now, lastUsedAt: null, favorite: !1, fileName: fileName || null };
}
function migrateLegacyValue(value, codec, now) {
  if (isRecord(value)) return value;
  if (typeof value == "string")
    try {
      let { name, hash } = describeText(value, codec);
      return newRecord({ hbs: value, name, hash }, now);
    } catch {
      return newRecord({ hbs: value, name: nameInText(value), hash: hashText(value) }, now);
    }
  if (value && typeof value == "object") {
    for (let toText of [() => JSON.stringify(value), () => codec.write(value)])
      try {
        let hbs = toText(), { name, hash } = describeText(hbs, codec);
        return newRecord({ hbs, name, hash }, now);
      } catch {
      }
    return { ...newRecord({ hbs: null, name: typeof value.name == "string" ? value.name : null, hash: null }, now), legacy: value };
  }
  return { ...newRecord({ hbs: null, name: null, hash: null }, now), legacy: value ?? null };
}
function findDuplicate(records, hash) {
  return hash ? records.find((r) => r.hash === hash) ?? null : null;
}
var normalize = (text) => String(text ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function searchStadiums(items, query) {
  let terms = normalize(query).split(/\s+/).filter(Boolean);
  return terms.length ? items.filter((item) => {
    let text = normalize(`${item.name ?? ""}
${item.fileName ?? ""}`);
    return terms.every((term) => text.includes(term));
  }) : [...items];
}
var byName = (a, b) => String(a.name).localeCompare(String(b.name), void 0, { sensitivity: "base", numeric: !0 }), newestFirst = (key) => (a, b) => (b[key] ?? -1 / 0) - (a[key] ?? -1 / 0);
function sortStadiums(items, order = "name") {
  let tie = (a, b) => byName(a, b) || String(a.id ?? "").localeCompare(String(b.id ?? ""), void 0, { numeric: !0 }), compare = order === "recent" ? newestFirst("lastUsedAt") : order === "added" ? newestFirst("addedAt") : () => 0;
  return [...items].sort((a, b) => compare(a, b) || tie(a, b));
}
function createStadiumStore(adapter, { codec, now = () => Date.now() } = {}) {
  let withId = (record, id) => ({ ...record, id });
  async function list() {
    let records = [];
    for (let { key, value } of await adapter.getAll()) {
      let record = value;
      if (!isRecord(value)) {
        record = migrateLegacyValue(value, codec, now());
        try {
          await adapter.put(key, record);
        } catch (e) {
          console.warn("Could not update a saved stadium", e);
        }
      }
      records.push(withId(record, key));
    }
    return records;
  }
  async function update(id, change) {
    let value = await adapter.get(id);
    if (value === void 0) throw new Error("That stadium is not saved anymore");
    let current3 = isRecord(value) ? value : migrateLegacyValue(value, codec, now()), next = { ...current3, ...change(current3) };
    return await adapter.put(id, next), withId(next, id);
  }
  async function saveText(text, { fileName = null } = {}) {
    let { name, hash } = describeText(text, codec), existing = findDuplicate(await list(), hash);
    if (existing) return { record: existing, duplicate: !0 };
    let record = newRecord({ hbs: text, name: cleanName(name, cleanName(baseName(fileName))), hash, fileName }, now()), id = await adapter.add(record);
    return { record: withId(record, id), duplicate: !1 };
  }
  return {
    list,
    saveText,
    // A node-haxball Stadium, e.g. the room's current one.
    saveStadium: (stadium) => saveText(codec.write(stadium)),
    rename: (id, name) => update(id, (current3) => ({ name: cleanName(name, current3.name) })),
    setFavorite: (id, favorite) => update(id, () => ({ favorite: !!favorite })),
    markUsed: (id) => update(id, () => ({ lastUsedAt: now() })),
    remove: (id) => adapter.delete(id)
  };
}

// src/features/stadiums/stadiumDb.js
var DB_NAME = "stadiums", DB_VERSION = 2, STORE = "stadiums";
function openStadiumDb({ indexedDB: indexedDB2 = globalThis.indexedDB, migrate = null, name = DB_NAME } = {}) {
  return new Promise((resolve, reject) => {
    if (!indexedDB2) {
      reject(new Error("IndexedDB is not available"));
      return;
    }
    let request = indexedDB2.open(name, DB_VERSION);
    request.onupgradeneeded = (event) => {
      let db = request.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { autoIncrement: !0 });
        return;
      }
      if (event.oldVersion >= 2 || !migrate) return;
      let cursorRequest = request.transaction.objectStore(STORE).openCursor();
      cursorRequest.onsuccess = () => {
        let cursor = cursorRequest.result;
        if (cursor) {
          if (!isRecord(cursor.value))
            try {
              let update = cursor.update(migrate(cursor.value));
              update.onerror = (e) => {
                e.preventDefault(), console.warn("Could not migrate a saved stadium", update.error);
              };
            } catch (e) {
              console.warn("Could not migrate a saved stadium", e);
            }
          cursor.continue();
        }
      };
    }, request.onsuccess = () => resolve(request.result), request.onerror = () => reject(request.error ?? new Error("Could not open the stadiums database")), request.onblocked = () => console.warn("The stadiums database is open elsewhere with an older version");
  });
}
function indexedDbAdapter(options = {}) {
  let opening = null, db = () => (opening ??= openStadiumDb(options).then(
    (database) => {
      let forget = () => {
        database.close(), opening = null;
      };
      return database.onversionchange = forget, database.onclose = () => {
        opening = null;
      }, database;
    },
    (error) => {
      throw opening = null, error;
    }
  ), opening), read = async (run) => {
    let store2 = (await db()).transaction(STORE, "readonly").objectStore(STORE);
    return new Promise((resolve, reject) => run(store2, resolve, reject));
  }, write = async (run) => {
    let transaction = (await db()).transaction(STORE, "readwrite"), request = run(transaction.objectStore(STORE));
    return new Promise((resolve, reject) => {
      transaction.oncomplete = () => resolve(request.result), transaction.onerror = () => reject(transaction.error ?? request.error), transaction.onabort = () => reject(transaction.error ?? new Error("The change to the saved stadiums was cancelled"));
    });
  };
  return {
    getAll: () => read((store2, resolve, reject) => {
      let entries = [], request = store2.openCursor();
      request.onsuccess = () => {
        let cursor = request.result;
        if (!cursor) {
          resolve(entries);
          return;
        }
        entries.push({ key: cursor.key, value: cursor.value }), cursor.continue();
      }, request.onerror = () => reject(request.error);
    }),
    get: (key) => read((store2, resolve, reject) => {
      let request = store2.get(key);
      request.onsuccess = () => resolve(request.result), request.onerror = () => reject(request.error);
    }),
    add: (value) => write((store2) => store2.add(value)),
    put: (key, value) => write((store2) => store2.put(value, key)),
    delete: (key) => write((store2) => store2.delete(key))
  };
}

// src/features/stadiums/stadiumLibrary.js
var utils = () => window.API.Utils;
function parseHbs(text) {
  if (typeof text != "string") throw new Error("There is no .hbs to read");
  let stadium = utils().parseStadium(text.replace(/^\uFEFF/, ""));
  if (!stadium) throw new Error("Not a stadium");
  return stadium;
}
var hbsCodec = {
  read(text) {
    let stadium = parseHbs(text);
    return { name: stadium.name, canonical: utils().exportStadium(stadium) };
  },
  write: (stadium) => utils().exportStadium(stadium)
}, store = null, databaseName;
function setStadiumDatabase(name) {
  databaseName = name, store = null;
}
function getStadiumStore() {
  return store ??= createStadiumStore(
    indexedDbAdapter({
      name: databaseName,
      // Without node-haxball the old values stay as they are until the store lists them.
      migrate: window.API ? (value) => migrateLegacyValue(value, hbsCodec, Date.now()) : null
    }),
    { codec: hbsCodec }
  ), store;
}
function getDefaultStadiums() {
  try {
    return window.API?.Utils?.getDefaultStadiums?.() ?? [];
  } catch (e) {
    return console.error("Could not read the default stadiums", e), [];
  }
}
function exportFileName(name) {
  return `${cleanName(name).replace(/[\\/:*?"<>|\u0000-\u001f]/g, "_")}.hbs`;
}

// src/features/stadiums/stadiumPreview.js
function colorToCss(color) {
  return typeof color != "number" || !Number.isFinite(color) || color < 0 ? null : `#${(color & 16777215).toString(16).padStart(6, "0")}`;
}
var finite = (...values) => values.every((v) => typeof v == "number" && Number.isFinite(v));
function stadiumSummary(stadium) {
  return {
    name: stadium?.name ?? "",
    width: stadium?.width ?? 0,
    height: stadium?.height ?? 0,
    goals: stadium?.goals?.length ?? 0,
    discs: stadium?.discs?.length ?? 0
  };
}
function viewBounds(stadium, shapes) {
  let w = stadium?.width, h = stadium?.height;
  if (finite(w, h) && w > 0 && h > 0) return { minX: -w, minY: -h, maxX: w, maxY: h };
  let xs = [], ys = [];
  for (let s of shapes.segments)
    xs.push(s.x0, s.x1), ys.push(s.y0, s.y1);
  for (let d of shapes.discs)
    xs.push(d.x - d.r, d.x + d.r), ys.push(d.y - d.r, d.y + d.r);
  return xs.length ? { minX: Math.min(...xs), minY: Math.min(...ys), maxX: Math.max(...xs), maxY: Math.max(...ys) } : { minX: -100, minY: -100, maxX: 100, maxY: 100 };
}
function previewShapes(stadium) {
  let segments = [];
  for (let s of stadium?.segments ?? []) {
    let color = colorToCss(s?.color), p0 = s?.v0?.pos, p1 = s?.v1?.pos;
    if (!s?.vis || !color || !p0 || !p1 || !finite(p0.x, p0.y, p1.x, p1.y)) continue;
    let c = s.arcCenter, arc = c && finite(c.x, c.y, s.arcRadius) ? { cx: c.x, cy: c.y, r: s.arcRadius, a0: Math.atan2(p0.y - c.y, p0.x - c.x), a1: Math.atan2(p1.y - c.y, p1.x - c.x) } : null;
    segments.push({ x0: p0.x, y0: p0.y, x1: p1.x, y1: p1.y, color, arc });
  }
  let goals = [];
  for (let g of stadium?.goals ?? [])
    !g?.p0 || !g?.p1 || !finite(g.p0.x, g.p0.y, g.p1.x, g.p1.y) || goals.push({ x0: g.p0.x, y0: g.p0.y, x1: g.p1.x, y1: g.p1.y, team: typeof g.team == "object" ? g.team?.id : g.team });
  let discs = [];
  for (let d of stadium?.discs ?? []) {
    let color = colorToCss(d?.color);
    !color || !d?.pos || !finite(d.pos.x, d.pos.y, d.radius) || d.radius <= 0 || discs.push({ x: d.pos.x, y: d.pos.y, r: d.radius, color });
  }
  let shapes = { bg: {
    type: stadium?.bgType ?? 0,
    color: colorToCss(stadium?.bgColor) ?? "#718c5a",
    width: finite(stadium?.bgWidth) ? stadium.bgWidth : 0,
    height: finite(stadium?.bgHeight) ? stadium.bgHeight : 0,
    cornerRadius: finite(stadium?.bgCornerRadius) ? Math.max(0, stadium.bgCornerRadius) : 0,
    kickOffRadius: finite(stadium?.bgKickOffRadius) ? Math.max(0, stadium.bgKickOffRadius) : 0,
    goalLine: finite(stadium?.bgGoalLine) ? stadium.bgGoalLine : 0
  }, segments, goals, discs };
  return shapes.bounds = viewBounds(stadium, shapes), shapes;
}
function fitView(bounds, width, height, padding = 4) {
  let bw = Math.max(1, bounds.maxX - bounds.minX), bh = Math.max(1, bounds.maxY - bounds.minY), scale = Math.max(1e-6, Math.min((width - 2 * padding) / bw, (height - 2 * padding) / bh));
  return {
    scale,
    offsetX: width / 2 - (bounds.minX + bw / 2) * scale,
    offsetY: height / 2 - (bounds.minY + bh / 2) * scale
  };
}

// src/features/stadiums/StadiumPreview.jsx
init_react();

// src/assets/images/grass.png
var grass_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAsTAAALEwEAmpwYAAAABGdBTUEAALGOfPtRkwAAACBjSFJNAAB6JQAAgIMAAPn/AACA6QAAdTAAAOpgAAA6mAAAF2+SX8VGAAAT+ElEQVR42lyOWQoDMQxDnZVAoTDHmyv0NL1oodCf7GmfIfNRgbGjyJLN43ku+SGlJK01cc5p995LKUX53ruEEGSMof9zTllraVlrxRijtXUg56wetdbLAz278Lzp99tx5QF8wM4CZFCb//fgTvbgyWLGkzzuQQdijNr3Le/PS74CMEUHKwDDIAxAb5PB/v8nC4OdvI4npLQgYm0SY4cVCTARAjFUVXspahkwgyKSYQxBTIbJkmLgxMXsfT3DkaWKc/ho5L67p6YnHAvOZ0TfO5pw+vT0Mxeu91vj7xeASXo7ARCIgSgKViAI23+BC4IV6AlcMJ8hmbl5HBURztimAlIUYDDivwx5howzYtoiu1y6/K5zTY+LicDo6jVMvWnGUb26vqSPoIk59hnyy9Hrk+5nDwuOVwCq6R0FQCgGoijYvVYQ3P/mBMH21XKEK1qkCPnMZJgsBjVpMKQw53wtBVgYTEFA2Y/VEXRg9g8sQvaNMR6B7N/W/ZmBm9N6Mbma3fDKI+/gbF58xUqUnIkDjr3UeR0/wW8BaKZjFABAIAaCjdX9/6OCYCsrjI2iksvpZslp4qKQIUMs2p+Zv4ZnghWoOWjCsHOGRaC5zHs02URd+jWNKrnNX/s1Dnm+0qeHJsRBX61z99frvo96AnBRBykAgzAQRTeuC0Lvf79CoVcor/CLKLiQmDgmMzMyDqsJRbk0uOsnLWeACsqLhjVQXMwZoHmcvwc05RjVZ/KEmhIr0r2c2AATzAagjsb37mqY6tzP9dW13YdL7BVALDCDYEkSZhBIE6yQg6USWBJHLrRgYiC1ID2wWIcVgjDHcnPwoRSMMM/B8iwom8BqEZB+WLkEYsPUoYvDUiUIgNyMXGjDIgdk3+t3L8CeRi5HYNkHIABT9bICAAgCURRaBkH//7VxgwMugnykKeO4wNaKmLNcQE0wNwUpWUcx6fLFvhUzN8HZ99+NT/FBOX3vbIZ8km0lhCg3pJh1OWoEPoDEbLE9RGTv3xqa/ARgqo5SAABBIIiC9z+0zMeDDYSwMtNJT/XuQIvbDj0wPczouhC6yFF8UJKEvYiv3aQg+IKIyvmS0X4UyrSKL9O+Rrb4riU3L/MoFFTt03gBmKxjFIBhGAiC4P//NpW7ZAMjVBlcSGeJu/XZnpPmHpbAHg5fm+ttufvECCF5MF77OE9gp6xhq2pjOSKgS5vcfwfD0s9A6dqY/i11n0G4OrRbVj1eAbisoxMAQBiGgqBf7r+wRLgSXKDYmLxmAZRHR2mg0aKiqCjIKOtHiIZalnwA22cghB+ZI8cuhbiBXcNMuWoHofffShu8OXW45jM5q3tHXHEFYLKOUQAAYRiKLo6C4P0PqxleiYtSVDS0v1nZRKW2nmMU/lp7AhWEbndI5cxn34mDoMzwWGVnYAA+aK/uSDxn2hdEIIAG4NQ8PmBTt0QZ5q9PACbrIAWAEIahKHj/uw4I7oc/+IYuREGp2qRNFk1keHyCtM26MRekSwVpramFPBMEhc/23lKajGufbMYkTOsclegdWMI0SYiyA9o+z88KjU6zbpTAaaOL8QrAdR2cAADCMAAE959UEBxB8rgSfEhB0EraJHU1xw0JhK0rksgtoJ19wKS1wnkPo8ymRi0HMHe0HRJJTgOc36b7v5KV3OfuoQiwuvKE1Hka9wRgul5SAIBBGIiC9z+0zOJBlv1QrE3qeCvp5XUd3ZYrcisgZbNxB0d4S17kRrI8T+4Szdu6UYkHZJhkmyyobb3f3n4KQY6sVSw9gDl3fgG4roMUAEAQiKIb739mGfGB2DKKyr6jUwRBVDxeKqi5+gP4SJ0hYgWPipu391YB53yjxLWhCh260Gt4UJkR7Bkv69yVh/FZSTO6JoAtABd2kAMACMJA8OL/30z2MEnjXRBIaFffbw8dLrAGKabLOMCKZoIHlyXXKJEiWhWA0hZO7L2hFAdV+b5hQfbyxvbAZ/8U9MNxDMIae+xV4wnAdL2kAACDMBQEV73/iSWFkbjrph9NfWaaoeSqei6UNSTC4mf1vJsb2lVSD+W015dAndhDcV601PUGM0sSHEsrskebOV8GdhUn5ysCqq0ATNgxCgAwDMNAyP8fHTwcaC5dGmErvWICt/a1JIauyc3tBR5ja+93sl6fIdJde4BpQbmfIdVm+bTAQ6MM0TxCs8a4OyoV1c5eAAHEhNzSgvWzketlWO8JZjjIIiF+UZRBBlhsw2IclqqQu6fISRlkJsws5K41LAXAAgGkBpb9YPLff32BJ3nkVAuzEzaMB+s6w1p9sH4ErC8Ay4oAAZiwYxQAYBCGoov3P7P84UG6dKmgJmrsQZrEzNC4WjR057q98YKq3lByDpUYcn6LyGBlI7FY141lxqVAov1ucgQV3yTYCq4cMLLY6Aq+vQBiQm41wWjYwAcshmEdCS52XrgYrFqCZRNY1YMcWyBzYCNMyFkBlo+RW57oTVWYGlhH7PO3D/BUBhvEhQ28wprNsHFDWOzDClaY+bCaBrlHCRCACztIAQCEYSAI/v/RJYeBxauCaEzTJg+iNOB3VIzHaE9RCw7U1T+Rc95+mGfHFoMRJnGgzSTdZY9fq7Mm/upMIAtolIfZulXbOdC2fwKICdbPhtXdsOQIa8WBQlOAVxhuKMxRyFUhzLHII8zITWYYhpUlyHkY1qKEmQVrCcIaZi/fPIPXUjCHg9wIS7mwdgnyaDNymQAzG3nkGjnCAQIwYccoAMAgDABpl/7/xyXCSbZORjQm1Uv0VLQPBxP0vFViNPVx6eMivWAv7b0WG/PXyaK7ovTekZl3lNGoxAjNxdIY4gYv72ByE1rTthjMLwBX9rICAAgCURT6/4+WuzgwtAgqdJGTj9GniKEI4c5Y3TJBJOhvSOILjOhLp7esDvJSHB8lC90eL17gIFyLnNTszpBEUbeNWfuMJ6i2TgABqLJjFABAGAiCjf9/ryCIpBhY+0CuSG4vuuyxQAJfON/T1H5xVemwzfEes4UUgjui2F3EjsBz9/cOyTd6aCFK/y9awxPqRSI4zaP3CcCEHZwAAMMgFN1/4EKhl5LDC3+CiE2sumGIBxgQ8/IDgFkBtDpAK9xmCw2CKBdY36q9XKEOt6r3nZ1TkvqXN5rDXIdXgluatL5D0heAKTs6AQCGQSgI2X/o4MfBm6BUjY32MICZub0M3wa1Pf7Acpkpw1iQXsEh15YfU0XPpai5Pf+guibUAqhv8M7bXyxZDXTGGkn9b3wBuLKDFABAGAaC4P8fXXIYWPSutGjabXwO3eZBjor9G6R6PUkonDC5/wZAihyMtIKpZt32bKzabQ1UkbS8CARb49aIrIPhAbQqL/7ECSAmWKElJiwJL/yQS1dYAQmLRVhhhD6jizwWALIY2VLkqg7bjNHHL+/gMQ/rZsPaHLAAhTWXYXqRq0NYQYs89odceCMP6MLyPyyLAAQQuM3JzsIFj0FYsocZAEvWyB0b9BkimGeRh5xhsQCzHNbCQ+7zg+RByR7WoEGeVIV10JBLfOShdZB6WGAhN7thnTfkni1y7YRcHoAAQACm7BgJABCEgWDD/9/MUCxzlYUWIAkGMydyaPIao3eIoemdNzNUxzdwSbbS9iXgz0Dl8bOwpjLfvso8gRZFkl5jhRbUFE8vDXpXAAG4tIMUAEAQiKLg/Q8tLh58XLQKKmqcvtYgMG5rcojpQeJ/ipA7lNAM3vi2ADjqNC6rK/1RFvUIH9djNw40USJfQZatCWqqyu07w18BuLKDEwBgGISi0P2HDh4efDpALzZRo4/Wl5jqu/+Ium2MC4v5MN5+o919JWlS1wPJhLC3nRogSn7ofLmgiRCAkKD1ax2/d6vrBsgJwKUdpAAAgkAUBe9/aHHx4OM6ghJ1/mSjxnRzVNd0wgjkjWsjjbWZ6sxF6uCMqK0VaigOsuy+C/4fuTsb0FJezWYPtmhXEO5zBrpcAbi0gxQAYBAGgtD/P7rkMLD4gWIPxmT1NVB0vWT2ltFRUm6QCivyXnoAFGb+Pn8ZQlEW1Fa03YCjTgatDlWLFa31NIceLNLbgeztL4CYYIUcLHkgrZxAsRTWgkKu+mDDZ7A8CjMLeaQXVpuA+vPIcwnoZQRsMBU50GEpAtbEhulHHrxBXraDXFgjL9aClTsiguIYI9IAAcSEPIsDK3RgY/SwOhNWxyIvYoANUsJGV2CBA3MAcm/s19/vKLGCXI3CyhtY4KNPuMCyC7ayCNb7hOmBlWOwlipsOA+kBpTnkUe2YCkUIACVdpACAAjDQBD8/6Ml4MB68CKooDFtmp4vJDwxsiFk6LGBCC/QQ+xR9UYpzqtrvQ5UZWTWigj4w+XVNUKY/nwLH/QA1OK0zVG1dYRkjFcAMcGSG6xggVkMy4+wUIPV18jLT2CGgAoamKNgSRU8NP3nGzxrIc8co6/ng5kFq1ph7RFYHkZuw6OvW0KuxmHugqVMkDyowEPuNSIPzIDUAATg0k5SAIBBGACC/390CXQkeOyla7QxcbpQ4JzIlu2rgfXtGVx5+UM7N59xGJ7ixL/evUDYmmRrD16UudL8wAEpv+1AQSJkZu7E/FWaIdu6TwAu7SAFABiEgeD/f11yGFh7LpRgYzWaMxJDXVTvOrrBqIWlMwAXr877OAWpqqz2GwD1AXsEjKtnyMZKk0YlYgccSt5y/hdTUgaenT0BqLSDEwBAGAiC4E8Q7L9byWNgrUCUO7O5ZDmguRs5qcXAQvnwEZE3740VxvO2NQEREiP5pj/AqamyRshFITHpNt3RlXZafPb99hzZxIM1i3wCMGnHKACAMAxFB128/4Wlwyt/EEFwMaaxibeW+AwF0NWDUPN4605d9j7IV5Mh3B9luKx5QQNzZdG+hiYsezQgh1s/zlv+e1m2oeMbAPkLICZYAYichJHn25AXKiG31WEGw9iwRg5MDJbvYcNhyPU0bAkMrNBE7okiT13Bki+sRQlzF8zzyGuLwTUTKzfKKBFygQlrZyBPn4HMBgjApL2kAACDMBQE739oyWLgrQouCvXXmHgaBkPR3M5FCopiw/ObGwZyyhp1i0OK+oI6XVZIgeC6hVJyVUMVBKIMh+3xFVOqP+IUlJ8y3l0vAJd2dAIACMNA9Mf9Z5aCT45OUAWvqWlOIyP4b3hpLvs183Gzreuuu7oZriHaWE0RwXz59vVVW4N0cEObpjdSx8maeiz4LZ1eVtMnVwAm7RgFABiEoSh4/0NLhgd/6yQ11BhtrjWIQV2MKBLIQOL5rdXtXJ1QS1r1uZiIrWB03O16S1KcawCqoWM+RIDglJYfrqrm6GfOC8CkHZwAAMJAEAT7r1YQfEoeI9uAj2CSvcutprrBiGGkd5vdw+fn7g8i0HXapasI4BA8jaj1VN7YW61zP6vGRvXI6HnFMCu87y7ZbcLuqyn6BODKjlEAAEIYCIL/f/Q1zrHYWgkGNySDiTd4rMEgwd+prbdvKOm6rtHH2bSGUprS3uXRAnrbQcAm1LWjqLX2Nzqvc6SUJwCTdo4CAADCQBD8/6MlxcD2YpN4xdxQ6y/dbF4gREnPar50ttJiT2u5vaQrcT0EdW+gLnEUa2qjXZ7JeJjibigQYom8/RKbQCTAF4BpOzgBAAhhIAj2X7TkMbDPgxNEMEaNx4C8pZL5aoRmvBsbDispBRoUV7qgm9Uhl0Ha1SEoeyvD8KALTgPctsL+C2xvjYgzOzKTogD/BRB8uTzyagzkkVNY7ILW28M8iTwwitxFhpUjsKSL3ARFntxAV4vcNEZnw/IwuHRn40GZREVe1QYzG3kwFOY+WAMIeS4S5i+AAFzbMQoAAAhCUej+h46GB5/2lhAlraZzNn7iqiYvwOyVJ5T7tfHvAlEESt0RNCLr8qS+wBxBi87S0hgIEzX19R2N8PVUbULRFYBpO0YBAABBKArd/9DS8OHt0RBYVnoF+YJS4xvJ8bQtliQ/XpSVsFcUpfLlb+2t4HqUImFPb9USaYqofwRj/U01u/I2DvU5TAABmLaDFABAGAaC4P8fLTlMWU+eBE1bwra+XsBhcmf2thMk1OinCmrYc2hHXNJcxRaFZZUoGCnsnPKqvcnV9hOlV0m2+lXzJhLR6j3u1heASztIAQCEYSAI/v/RJYeBxatQpFANTfY1W6sniMzYpXZ849nwsckwx9ibJHU0vA2WEQI1NVZb7eK6nwvuOmuSfNL1MrBCFKHONgJ+5ycA1XawAgAERFF04/9/10qJnLr2E9GYO55nwJZCeFvWNT+LGzeFQevP6UOjBdYf4MbGqFzdsC3xiYGz+9/vVfsKGUWoY2jDYVX8mQ9pZF9ldRmwBaDa3k4AAGEYiiII7r9x8ePIdYa2Sclj41OdgAt4lclqgkiT42N01Nh8vX/bVTXIlHsiRJL3kK3zqdEArlXdRuGdQztBQK9OddUpfsEIwLUdnAAAgzAUvXT/mSWHB58uYKliDNG8emlHbys86l2fM0bwhY4ZvVhzBPJTHaGXnN4qqI3k1Pryb4fgw5LWq++KImLDgwKswol1AnBtBykAgDAMBMH/P7rkMLB4V6Ep1TQ1T30s+Kootaz0x/XWYo8AKpUGnu6vg0t6nKdQJgG14AuGvZ0v/C62eo1xDvUt+1RsN792fueeAEzbgQkAMAgDwf23lggPN4KttjFPPjg5SqtwSIX1kkpnRGF1g0nOdEGzV+H+wYadWptXfAfdbQdb7US5YfOsj6mnoVPsfiMmOwHEAmrhIU8YIE9uwvIbzNPILS/kxUcwR8NomAeQJ0DQd4kjb80XF5FC6R/APIy8hB650YQ8gYKcCmHisOwJy2LIs1nIvUcQAAgwAJzZsf/XH/XTAAAAAElFTkSuQmCC";

// src/assets/images/concrete.png
var concrete_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAIAAAADnC86AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAXzSURBVFhHVdbpWpoxEIZhjlVRFJTFBU6/d3hyBTs/0lneZZJP226+v79Pp9PHx8fX19fn5+d+v//9/T0cDpfLpf71ejUSElPN9/f3WDpyGOf5fO5UUvj5+ZEQRKSmk6zO7XaD3DDwh/rt7W2321F8eXmBfn191VFut1seFNGEpvJ4PBrJceWmuPKauLmWUGshSCcY8DAmp3YbLSU0KAmlkU01Yzo1hUSzF9IPgEKxDg/cnNxev6cCw5rG/jBDc1dJ4x7AKWCSkwOQQHai6DPoPdnkZCpBB9B3E2U3MUWZxiTMslcKaCBymnJQGNO+Al1hia4oh/EwC0bN2RJ0NN2k5bDaaaPuS1Bxypt1m0BUelsJGwkkmD3kwRAzhpQINslCgtlADqAcxlq8FQigJMIxQNNpikZrfQIwSxASmq0OA6/fGQtSEAFrURT4+cO1XkwCIaDbxokGbVkEGAEsTGn1ewJgs96sVwRY4kQkNAGc48aBcLp6OZVwzp4rV1okAITbuFZOmoXSSQcXxmZyTUGEH0HNYcxP0AVtfQm0mX6PY6rs98pUYgNavS0huaZSwKCz7w0sB0DBKc9o3jg/i5v1gAZOKqCCyhJ1wi9RdIkyDED3ZkCKTk3iOs7/boypZRGEpAUckMQJ10JEnWxCKnFFrpD2MAWW6MBACgrd1SmmMRo0GoQksjEPnSUhgRS21EHO0r0lwHSNdOSaHsaJSCpWgpry+evkVLSyk4QxnN37EElbqLJVlFhJ18eFlChJ1XdC9jVtML/x2sgJSr1A4EooOVDI9qWiXCuS0+yLcu1hTddOTtMsIXUexjIqEmhjTZFo7ymWFmOnUiLaAFfO1dI6vWeLugM8QMqtOIzRFBBqAU0CTmTWjfWFMpgEy1otIRdcu/0SkfOrtAGABHcY+2D4avzxyve/bJXUJZrRBKSyD+wTeAa6TrBcIZXrZgX7VqegLB/GIjKCFl1hKQQlrfoCjHovBIOi1KRAVO66+qbAEgqaQseITnczncbtSKifPbigeRulrlxvgEJCycAqct7+u2JqtGyEkbOLpfwwJgSah9yppOKkqw9dYiTpPUVvgOK0FoN2sr07wAPg2qkE7GEMTWu1KvNA6D0J+a8dslVIw0jg5QBggdveBpKeARHYVIkOLB/Gun7YAqXbgjr4oZG7nIXu9xxvqIR09nV6c4qaWD0sTUhTsKLRMO7GnOyuNosJzdhpFVN9Qk7qiWrSdXaDZeOsT0RihKJs6T7KNM6GQS0nAyVQ6H6mNJ3CZgwgRVcPVkkNXk65piehWXRJdhsFD0xyQo7Z4pKewZRKhB6WGUA7mbaoXAc3QUn4PqVSU1id5rixP+LoOtkTrdP6wgZOBvAS/R6TCpteMvUeBlcTGLHmXeZkD8hprA5dtAf7zODii76IpkRpRB0SHUvHxjpclfysAg9ckkJvNozREHS5tjvpFLuTac8ALNFxEorLRtIV2xKSq8geOGLGpuPGjZPAbDU5b6M89HF0cHT0lTzkiE4jFKISIQEQpnVYUNYn1XtMY7SgkRHgWMolAPmZonV1TTmAURs7RXRJgpThlegEow/jPJypuK7k73aVqWQm0fGpcqWolPCg4yV6JNOu1AV6Evr1hzGOLcgZkMABSo66PANIkSumjhMx1vpAfeZ0bKmUCPYwzscPV6Ceoi+XX6uEw9EXpOWBsdB5CzkKADWY+0uNJwQL7ASDsa6Yv078tNIyblMShJKGUeoD2ENT4p8va/n7wSo6FLCAseSaPYlzrHz/jXcZG0zjDLQMEl1NfjoSO0k0BTNMpUSJCEAOnTGkRKd19a0L3wMk9TBGdgMzpWXlEJIu2tZswqSCItGRKLsrek6ixH5EIPkRBKA8jTGFpEfjRA5N0yko9qSLDNb6rcUAuLs6UfQFAwsZxVLSkQ9joD6nMRqJTnxQo/blIRFg8t5ZHlIH2LrwwF2Ujp3o6xg50fX9h2IYo6XYjn5ekjYzaienviah9sVPSF/o6zw/PwNjSZxPT0+26fRatjElMgjb7T/GMPupHPDBIgAAAABJRU5ErkJggg==";

// src/assets/images/concrete2.png
var concrete2_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAoCAYAAACfKfiZAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsIAAA7CARUoSoAAAAUaSURBVFhHbdYLTmQxDETR1+HPEtn/GvhDD8fitiI0lqIktqtcdh7Tc3p6ejq/vb0dt7e3x+fn57HWOr6/v4/r6+vjfD6Pj4l/fHxc4tb9/f3x+vp6nE6n4+rq6vj6+jru7u4G487kwXXHeXNzMzlii4NFwvgEERLC3t/fZ2fEIEGsoHx5OPjsmuJ3JtSeQKLhYRZiXQEwIHcAIohKBHPeO3RGysImDJ7P3bmJ2flgl27qCKnCzqknsEkkCrAuFJTjriiOeOyJYHBqaRZuJpBiSU3BrigSSUDMnelAcUXhYRWHIwbm5eXlUlhugpqY2EwASJBDIU53SZHzEeleR/aI+COGtR4eHiZGTDXsNQzPVgDqdG1PSMRI+LsDWwhZ90Tyy8NrJ8beJOQ4T5MIBCvOECDUgURnIDtztvq6CYZ1JqKzfLwJc7Yz3DOROlPI+6Us9QETYclzR4AcWYuYcuFx1T1/Mft8hAoBcki2+4AAkPnQdlAmXpd/m0gkPgLtTViMT3H4RR0TUAzQmznrEFgMQWKB7YkkAimMZ3Hnh5GHR3HnfSruMwEOXVcsIneCZlS/XTHABCnsLJc1JQXqsvETYall51uCCiJA5t4oG58OFCGCOWd8iIjqo3RXHG/Tw0UUrsfHx/HNkzSeSHoSxicRsRzkiI23KSjgbleQEY2n54BzZnJNAI/YtCQBod1KXe/LejP3/z2F4uE1RZCuGS4mn08OHvf5Lei9ejO27xLrZlT/dp04e0WIE4PzlAx/ftMRwzECBAV6L4aMX3dEpbwY4jrP+MSI4RdvUqxcvM5iI6CilHEAInGukGR5gPyBd3F8cJpxhy3HIi4eZ3nWAlKkjhonQRXKjyhiK3OOMAwRjRs2cQTIEZc3E6g74/HWAp6kImKWez5ifGxIw8Dj6jk0xc+XVYOPiEuEQ5ClHonCYsjEEYpVTGc6aryEsSbJXy5z7s+VLcSCCgEAKkCEGJ+iESPIzwcXJi5F+XHsTdhh5LLxSzDKigCn3qioNdIARl5HM8KfXRyGAD53uYl0xyPurl4clwlw9KZ8BAEhCSzPjly+vXHWgHwmbvHbiRAntG9mBEhGKgFYB4KZIkYGWFELWP7+XHIseDE5rMLE4tAoEcMjUddAja6J2AGR97UzefIT5ecbTk4+pjBTEJc73J43El32L5kpxl8nCvR2OtnJ/LiEY31kJsMIFo+nOsONBClCZKPqJ2gHtDfeiCtuKQ6HmLCEwIlX0JnZ8eIcIYgRCFCMHBjQ6v2pFVcgMOOvAJ5ivXENiTsnFudMhsNoFQZGKNmSJAawxwAr7q4Y8oTjfH5+nrjieJoMPnZ5FkEfUYEI7QxZ4ixmV8jaRXXG1YdpwatTvt1zzUSpdkDQV47AvQkkhmIEYnywxPQcfIpZmTienk9McY2x+T9hBdopTBRQYH6E+8dGEDI54cpR2Nl3pLBcd/lED78uMgAB5ILIiAKQlx8hMoawGJ+Yc8/o3p+pXD41iJ1aDsxuBSRGsbpKPTJxi08ege69axi++J3hCZFPGJvfAoV0QVEq23tPheT4uBozAQQnCnFWMTh5id2NuHnIfYQlIXSWZBFCtdw6zsLyDenPXb4zn1jGpwEfN555AoCKpJavcSZsn05i+pjkyUnYziGvJuXLUXw+ZokIK+ZsT5AkZ0UA7Qrt09FNOT2nOD+havCJeTLLHWb+IVKIIsUtJtguh8DEykXgTFSEuvvbyC6Urxy4tdbxD20Mwq5jFbEmAAAAAElFTkSuQmCC";

// src/features/stadiums/StadiumPreview.jsx
var textures = { grass: null, concrete: null, concrete2: null }, texturesLoading = null;
function loadTextures() {
  return texturesLoading ??= Promise.all(
    Object.entries({ grass: grass_default, concrete: concrete_default, concrete2: concrete2_default }).map(([name, src]) => new Promise((resolve) => {
      let image = new Image();
      image.onload = () => {
        textures[name] = image, resolve();
      }, image.onerror = () => resolve(), image.src = src;
    }))
  ), texturesLoading;
}
function texture(ctx, name) {
  let image = textures[name], pattern = image && ctx.createPattern(image, "repeat");
  return pattern?.setTransform?.(new DOMMatrix().scale(2)), pattern || null;
}
function cssVar(name, fallback) {
  try {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
  } catch {
    return fallback;
  }
}
function fieldPath(ctx, { width, height, cornerRadius }) {
  ctx.beginPath(), ctx.roundRect ? ctx.roundRect(-width, -height, 2 * width, 2 * height, Math.min(cornerRadius, width, height)) : ctx.rect(-width, -height, 2 * width, 2 * height);
}
function line(ctx, x0, y0, x1, y1) {
  ctx.beginPath(), ctx.moveTo(x0, y0), ctx.lineTo(x1, y1), ctx.stroke();
}
function drawStadium(ctx, shapes, width, height, dpr) {
  let { scale, offsetX, offsetY } = fitView(shapes.bounds, width, height, 4), px = 1 / scale;
  ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * offsetX, dpr * offsetY);
  let { bg } = shapes, left = -offsetX / scale, top = -offsetY / scale;
  if (ctx.fillStyle = bg.type === 2 && texture(ctx, "concrete2") || (bg.type === 2 ? "#555555" : bg.color), ctx.fillRect(left, top, width / scale, height / scale), (bg.type === 1 || bg.type === 2) && bg.width > 0 && bg.height > 0) {
    let hockey = bg.type === 2;
    if (fieldPath(ctx, bg), ctx.fillStyle = texture(ctx, hockey ? "concrete" : "grass") || (hockey ? "#777777" : bg.color), ctx.fill(), ctx.lineWidth = px, ctx.strokeStyle = hockey ? "#e9cc6e" : "#c7e6bd", ctx.stroke(), line(ctx, 0, -bg.height, 0, bg.height), !hockey)
      ctx.beginPath(), ctx.arc(0, 0, bg.kickOffRadius, 0, 2 * Math.PI), ctx.stroke();
    else {
      let delta = bg.goalLine < bg.cornerRadius ? 0 : bg.width - bg.goalLine;
      for (let [color, sign] of [["#85acf3", 1], ["#e18977", -1]])
        ctx.strokeStyle = color, ctx.beginPath(), ctx.arc(0, 0, bg.kickOffRadius, -Math.PI / 2, Math.PI / 2, sign < 0), ctx.stroke(), delta && line(ctx, sign * delta, -bg.height, sign * delta, bg.height);
    }
  }
  ctx.lineWidth = 1.5 * px;
  for (let s of shapes.segments)
    ctx.strokeStyle = s.color, ctx.beginPath(), s.arc ? ctx.arc(s.arc.cx, s.arc.cy, s.arc.r, s.arc.a0, s.arc.a1) : (ctx.moveTo(s.x0, s.y0), ctx.lineTo(s.x1, s.y1)), ctx.stroke();
  ctx.lineWidth = 2 * px;
  let teamColors = { 1: cssVar("--team-red", "#e56e56"), 2: cssVar("--team-blue", "#5689e5") };
  for (let g of shapes.goals)
    ctx.strokeStyle = teamColors[g.team] ?? "#ffffff", line(ctx, g.x0, g.y0, g.x1, g.y1);
  ctx.lineWidth = px, ctx.strokeStyle = "#000000";
  for (let d of shapes.discs)
    ctx.beginPath(), ctx.arc(d.x, d.y, Math.max(d.r, 1.5 * px), 0, 2 * Math.PI), ctx.fillStyle = d.color, ctx.fill(), ctx.stroke();
}
function StadiumPreview({ stadium, width = 220, height = 132 }) {
  let canvasRef = useRef(null), [texturesReady, setTexturesReady] = useState(() => !!textures.grass);
  return useEffect(() => {
    let alive = !0;
    return loadTextures().then(() => alive && setTexturesReady(!0)), () => {
      alive = !1;
    };
  }, []), useEffect(() => {
    let canvas = canvasRef.current, ctx = canvas?.getContext("2d");
    if (!ctx) return;
    let dpr = window.devicePixelRatio || 1;
    if (canvas.width = Math.round(width * dpr), canvas.height = Math.round(height * dpr), ctx.setTransform(1, 0, 0, 1, 0, 0), ctx.clearRect(0, 0, canvas.width, canvas.height), !!stadium)
      try {
        drawStadium(ctx, previewShapes(stadium), width, height, dpr);
      } catch (e) {
        console.warn("Could not draw the stadium preview", e);
      }
  }, [stadium, width, height, texturesReady]), /* @__PURE__ */ jsx("canvas", { ref: canvasRef, className: "stadium-preview-canvas", style: { width, height }, "aria-hidden": "true" });
}

// src/features/stadiums/StadiumManager.jsx
init_i18n();

// src/assets/css/stadiumManager.css
addStylesheet(`/* Stadium manager (StadiumManager.jsx): HaxBall's "Pick a stadium" list (.pick-stadium-view in\r
   game.css), wider, with sections, a search box, a preview and more buttons. */\r
\r
/* Wraps the dialog and its rename popup without changing the layout */\r
.stadium-manager-root {\r
    display: contents;\r
}\r
\r
.pick-stadium-view.stadium-manager {\r
    position: relative; /* the delete confirmation covers it */\r
    width: 700px;\r
    max-width: calc(100vw - 20px);\r
    max-height: min(480px, calc(100vh - 20px));\r
}\r
\r
/* .pick-stadium-view keeps everything on one line; the delete confirmation wraps */\r
.pick-stadium-view.stadium-manager .confirm-dialog {\r
    white-space: normal;\r
}\r
\r
.pick-stadium-view.stadium-manager.dragging {\r
    outline: 2px dashed var(--text-link);\r
    outline-offset: -4px;\r
}\r
\r
.stadium-toolbar {\r
    display: flex;\r
    align-items: center;\r
    gap: 6px;\r
}\r
\r
.stadium-tabs {\r
    display: flex;\r
    flex: 0 0 auto;\r
}\r
\r
.stadium-tabs > :not(:last-child) {\r
    margin-right: 2px;\r
}\r
\r
.dialog .stadium-tabs button {\r
    padding: 5px 10px;\r
    border-radius: 0;\r
    font-size: 13px;\r
}\r
\r
.dialog .stadium-tabs button:first-child {\r
    border-radius: 5px 0 0 5px;\r
}\r
\r
.dialog .stadium-tabs button:last-child {\r
    border-radius: 0 5px 5px 0;\r
}\r
\r
.dialog .stadium-tabs button.selected {\r
    background-color: var(--btn-primary-hover);\r
}\r
\r
.dialog .stadium-toolbar input.stadium-search {\r
    flex: 1;\r
    min-width: 80px;\r
    height: 28px;\r
}\r
\r
.dialog .stadium-toolbar select {\r
    height: 28px;\r
    cursor: pointer;\r
}\r
\r
.stadium-manager .list {\r
    min-width: 150px;\r
    border-radius: 4px;\r
    outline: none;\r
}\r
\r
.stadium-manager .list:focus-visible {\r
    box-shadow: inset 0 0 0 1px var(--border-input-focus);\r
}\r
\r
.stadium-manager .list > .elem {\r
    display: flex;\r
    align-items: center;\r
    gap: 2px;\r
    cursor: default;\r
}\r
\r
.stadium-manager .list > .elem.unreadable .stadium-name {\r
    text-decoration: line-through;\r
    opacity: .7;\r
}\r
\r
.stadium-name {\r
    flex: 1;\r
    min-width: 0;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
}\r
\r
.dialog .stadium-manager button.stadium-star {\r
    flex: 0 0 auto;\r
    padding: 0;\r
    background: none;\r
    color: var(--text-muted);\r
    font-size: 12px;\r
    line-height: 22px;\r
    cursor: pointer;\r
}\r
\r
.dialog .stadium-manager button.stadium-star:hover {\r
    background: none;\r
    color: var(--text-primary);\r
}\r
\r
.dialog .stadium-manager button.stadium-star.on {\r
    color: var(--text-admin);\r
}\r
\r
.stadium-empty,\r
.stadium-preview-empty {\r
    padding: 10px 6px;\r
    font-size: 13px;\r
    line-height: 1.4em;\r
    white-space: normal;\r
    color: var(--text-secondary);\r
}\r
\r
.stadium-preview {\r
    flex: 0 0 220px;\r
    min-width: 0;\r
    display: flex;\r
    flex-direction: column;\r
    gap: 6px;\r
    margin-left: 6px;\r
}\r
\r
.stadium-preview-canvas {\r
    display: block;\r
    border-radius: 4px;\r
    background-color: var(--bg-secondary);\r
}\r
\r
.stadium-info {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 2px;\r
    font-size: 12px;\r
    white-space: normal;\r
    overflow-wrap: anywhere;\r
}\r
\r
.stadium-info-name {\r
    overflow: hidden;\r
    font-size: 13px;\r
    font-weight: bold;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
.stadium-info-name.custom {\r
    color: var(--text-admin);\r
}\r
\r
.stadium-meta {\r
    overflow: hidden;\r
    font-size: 11px;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
    color: var(--text-secondary);\r
}\r
\r
.stadium-error {\r
    color: var(--btn-danger-hover);\r
}\r
\r
.stadium-hint {\r
    margin-top: auto;\r
    font-size: 11px;\r
    white-space: normal;\r
    color: var(--text-admin);\r
}\r
\r
.pick-stadium-view.stadium-manager .buttons {\r
    flex: 0 0 120px;\r
    min-width: 0;\r
}\r
\r
.dialog.stadium-manager .buttons button,\r
.dialog.stadium-manager .buttons .file-btn label {\r
    overflow: hidden;\r
    padding: 5px 8px;\r
    font-size: 14px;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
.dialog.stadium-manager .buttons button.confirm-danger:disabled {\r
    background-color: var(--btn-disabled);\r
}\r
\r
.stadium-status {\r
    font-size: 12px;\r
    white-space: pre-line;\r
    overflow-wrap: anywhere;\r
    color: var(--text-notice);\r
}\r
\r
.stadium-status.error {\r
    color: var(--btn-danger-hover);\r
}\r
\r
/* Narrow screens (phones): no room for the preview */\r
@media (max-width: 640px) {\r
    .stadium-preview {\r
        display: none;\r
    }\r
\r
    .stadium-toolbar {\r
        flex-wrap: wrap;\r
    }\r
}\r
`);

// src/features/stadiums/StadiumManager.jsx
var view = { section: "default", search: "", sort: "name" }, hasFiles = (e) => Array.from(e.dataTransfer?.types ?? []).includes("Files");
function formatDate(time) {
  try {
    return new Date(time).toLocaleDateString();
  } catch {
    return "";
  }
}
function stadiumOf(item) {
  if (!item) return null;
  if (item.kind === "default") return item.stadium;
  try {
    return parseHbs(item.hbs);
  } catch {
    return null;
  }
}
function Preview({ item, stadium }) {
  if (useT(), !item) return /* @__PURE__ */ jsx("div", { className: "stadium-preview-empty", children: t("Select a stadium to see it here.") });
  let info = stadium ? stadiumSummary(stadium) : null;
  return /* @__PURE__ */ jsxs(Fragment2, { children: [
    /* @__PURE__ */ jsx(StadiumPreview, { stadium }),
    /* @__PURE__ */ jsxs("div", { className: "stadium-info", children: [
      /* @__PURE__ */ jsx("div", { className: `stadium-info-name${item.kind === "saved" ? " custom" : ""}`, title: item.name, children: item.name }),
      info ? /* @__PURE__ */ jsxs(Fragment2, { children: [
        /* @__PURE__ */ jsx("div", { children: t("Size: {width} \xD7 {height}", { width: info.width, height: info.height }) }),
        /* @__PURE__ */ jsx("div", { children: t("Goals: {goals} \xB7 Discs: {discs}", { goals: info.goals, discs: info.discs }) })
      ] }) : /* @__PURE__ */ jsx("div", { className: "stadium-error", children: item.hbs == null ? t("Saved by an older version in a form that can't be read. You can delete it.") : t("This stadium can't be read.") }),
      item.kind === "default" ? /* @__PURE__ */ jsx("div", { className: "stadium-meta", children: t("Default stadium") }) : /* @__PURE__ */ jsxs(Fragment2, { children: [
        item.fileName && /* @__PURE__ */ jsx("div", { className: "stadium-meta", title: item.fileName, children: item.fileName }),
        item.addedAt != null && /* @__PURE__ */ jsx("div", { className: "stadium-meta", children: t("Saved on {date}", { date: formatDate(item.addedAt) }) }),
        item.lastUsedAt != null && /* @__PURE__ */ jsx("div", { className: "stadium-meta", children: t("Last picked on {date}", { date: formatDate(item.lastUsedAt) }) })
      ] })
    ] })
  ] });
}
function StadiumManager({ room = null, onClose }) {
  useT();
  let store2 = getStadiumStore(), [section, setSectionState] = useState(view.section), [search, setSearchState] = useState(view.search), [sort, setSortState] = useState(view.sort), [records, setRecords] = useState(null), [loadError, setLoadError] = useState(null), [selectedKey, setSelectedKey] = useState(null), [status, setStatus] = useState(null), [busy, setBusy] = useState(!1), [deleting, setDeleting] = useState(null), [renaming, setRenaming] = useState(null), [dragging, setDragging] = useState(!1), dragDepth = useRef(0), listRef = useRef(null), [autoFocus] = useState(() => !wantsTouchControls()), setSection = (next) => {
    view.section = next, setSectionState(next);
  }, setSearch = (next) => {
    view.search = next, setSearchState(next);
  }, setSort = (next) => {
    view.sort = next, setSortState(next);
  }, refresh = useCallback(
    () => store2.list().then((list) => {
      setRecords(list), setLoadError(null);
    }).catch((e) => {
      console.error("Could not read the saved stadiums", e), setLoadError(e?.message ?? String(e)), setRecords([]);
    }),
    [store2]
  );
  useEffect(() => {
    refresh();
  }, [refresh]);
  let defaults = useMemo(
    () => getDefaultStadiums().map((stadium, index) => ({ key: `d${index}`, kind: "default", name: stadium.name, stadium })),
    []
  ), saved = useMemo(
    () => (records ?? []).map((record) => ({ ...record, key: `s${record.id}`, kind: "saved" })),
    [records]
  ), favorites = useMemo(() => saved.filter((item) => item.favorite), [saved]), items = useMemo(() => section === "default" ? searchStadiums(defaults, search) : sortStadiums(searchStadiums(section === "saved" ? saved : favorites, search), sort), [section, search, sort, defaults, saved, favorites]), selected = items.find((item) => item.key === selectedKey) ?? null, selectedStadium = useMemo(() => stadiumOf(selected), [selected]);
  useEffect(() => {
    listRef.current?.querySelector(".elem.selected")?.scrollIntoView?.({ block: "nearest" });
  }, [selectedKey, section]);
  let isAdmin = !!room?.currentPlayer?.isAdmin, gameRunning = !!room?.gameState, canPick = !!room && isAdmin && !gameRunning, pickHint = room ? isAdmin ? gameRunning ? t("Stop the game to change the stadium.") : null : t("Only admins can change the stadium.") : null, roomStadium = room?.stadium ?? null, showSaved = (record) => {
    setSection("saved"), setSearch(""), setSelectedKey(`s${record.id}`);
  }, pick = (item = selected) => {
    if (!item || !canPick) return;
    let stadium = item === selected ? selectedStadium : stadiumOf(item);
    if (!stadium) {
      setStatus({ error: !0, text: t(`"{name}" can't be read, so it can't be picked.`, { name: item.name }) });
      return;
    }
    try {
      room.setCurrentStadium(item.kind === "saved" ? parseHbs(item.hbs) : stadium);
    } catch (e) {
      console.error("Could not change the stadium", e), setStatus({ error: !0, text: t("Could not change the stadium.") });
      return;
    }
    item.kind === "saved" && store2.markUsed(item.id).catch((e) => console.warn("Could not save when the stadium was used", e)), onClose?.();
  }, saveCurrent = async () => {
    if (roomStadium) {
      if (!roomStadium.isCustom) {
        setStatus({ error: !0, text: t("Can't store default stadium.") });
        return;
      }
      setBusy(!0);
      try {
        let { record, duplicate } = await store2.saveStadium(roomStadium);
        await refresh(), showSaved(record), setStatus({ text: duplicate ? t('Already saved as "{name}".', { name: record.name }) : t('Saved "{name}".', { name: record.name }) });
      } catch (e) {
        console.error("Could not save the stadium", e), setStatus({ error: !0, text: t("Error occurred while storing stadium.") });
      } finally {
        setBusy(!1);
      }
    }
  }, importFiles = async (files) => {
    if (!files.length) return;
    setBusy(!0), setStatus(null);
    let added = [], duplicates = [], failed = [], last = null;
    for (let file of files)
      try {
        let { record, duplicate } = await store2.saveText(await file.text(), { fileName: file.name });
        (duplicate ? duplicates : added).push(record.name), last = record;
      } catch (e) {
        console.warn(`Could not import ${file.name}`, e), failed.push(file.name);
      }
    await refresh(), setBusy(!1), last && showSaved(last);
    let lines = [];
    added.length === 1 ? lines.push(t('Imported "{name}".', { name: added[0] })) : added.length && lines.push(t("Imported {count} stadiums.", { count: added.length })), duplicates.length && lines.push(t("Already saved: {names}", { names: duplicates.join(", ") })), failed.length && lines.push(t("Not valid stadium files: {files}", { files: failed.join(", ") })), setStatus({ text: lines.join(`
`), error: !last }), listRef.current?.focus();
  }, onPickFiles = (e) => {
    let files = Array.from(e.target.files ?? []);
    e.target.value = "", importFiles(files);
  }, toggleFavorite = async (item) => {
    let favorite = !item.favorite;
    setRecords((list) => list?.map((r) => r.id === item.id ? { ...r, favorite } : r) ?? list);
    try {
      await store2.setFavorite(item.id, favorite);
    } catch (e) {
      console.error("Could not save the favorite", e), setStatus({ error: !0, text: t("Could not save the change.") }), refresh();
    }
  }, rename = async (item, name) => {
    if (setRenaming(null), !(!name?.trim() || name.trim() === item.name))
      try {
        let record = await store2.rename(item.id, name);
        await refresh(), setSelectedKey(`s${record.id}`), setStatus({ text: t('Renamed to "{name}".', { name: record.name }) });
      } catch (e) {
        console.error("Could not rename the stadium", e), setStatus({ error: !0, text: t("Could not save the change.") });
      }
  }, remove = async (item) => {
    setDeleting(null);
    let index = items.findIndex((i) => i.key === item.key), next = items[index + 1] ?? items[index - 1] ?? null;
    try {
      await store2.remove(item.id), await refresh(), setSelectedKey(next?.key ?? null), setStatus({ text: t('Deleted "{name}".', { name: item.name }) });
    } catch (e) {
      console.error("Could not delete the stadium", e), setStatus({ error: !0, text: t("Could not save the change.") });
    }
    listRef.current?.focus();
  }, exportItem = (item) => {
    try {
      let text = item.kind === "default" ? window.API.Utils.exportStadium(item.stadium) : item.hbs;
      if (typeof text != "string") throw new Error("Nothing to export");
      downloadFile(exportFileName(item.name), "text/plain", text);
    } catch (e) {
      console.error("Could not export the stadium", e), setStatus({ error: !0, text: t('Could not export "{name}".', { name: item.name }) });
    }
  }, move = (delta) => {
    if (!items.length) return;
    let index = items.findIndex((item) => item.key === selectedKey), next = index < 0 ? delta > 0 ? 0 : items.length - 1 : Math.min(items.length - 1, Math.max(0, index + delta));
    setSelectedKey(items[next].key);
  }, onNavigationKey = (e, fromSearch = !1) => {
    switch (e.key) {
      case "ArrowDown":
        move(1);
        break;
      case "ArrowUp":
        move(-1);
        break;
      case "PageDown":
        move(10);
        break;
      case "PageUp":
        move(-10);
        break;
      case "Home":
        if (fromSearch || !items.length) return;
        setSelectedKey(items[0].key);
        break;
      case "End":
        if (fromSearch || !items.length) return;
        setSelectedKey(items[items.length - 1].key);
        break;
      case "Enter":
        pick(selected ?? (fromSearch ? items[0] : null));
        break;
      case "Delete":
        if (fromSearch || selected?.kind !== "saved") return;
        setDeleting(selected);
        break;
      case "F2":
        if (selected?.kind !== "saved") return;
        setRenaming(selected);
        break;
      case " ":
        if (fromSearch || selected?.kind !== "saved") return;
        toggleFavorite(selected);
        break;
      default:
        return;
    }
    e.preventDefault();
  }, dropHandlers = {
    onDragEnter: (e) => {
      hasFiles(e) && (e.preventDefault(), dragDepth.current += 1, setDragging(!0));
    },
    onDragOver: (e) => {
      hasFiles(e) && (e.preventDefault(), e.dataTransfer.dropEffect = "copy");
    },
    onDragLeave: (e) => {
      hasFiles(e) && (dragDepth.current = Math.max(0, dragDepth.current - 1), dragDepth.current || setDragging(!1));
    },
    onDrop: (e) => {
      hasFiles(e) && (e.preventDefault(), dragDepth.current = 0, setDragging(!1), importFiles(Array.from(e.dataTransfer.files ?? [])));
    }
  }, sections = [
    ["default", t("Default ({count})", { count: defaults.length })],
    ["saved", records ? t("Saved ({count})", { count: saved.length }) : t("Saved")],
    ["favorites", records ? t("Favorites ({count})", { count: favorites.length }) : t("Favorites")]
  ], empty = null;
  items.length || (section !== "default" && !records ? empty = t("Loading...") : section !== "default" && loadError ? empty = t("Could not read your saved stadiums: {error}", { error: loadError }) : search.trim() ? empty = t("No stadiums match the search.") : section === "saved" ? empty = t("No saved stadiums yet. Import .hbs files, or save the room's stadium.") : section === "favorites" && (empty = t("No favorites yet. Mark saved stadiums with the star.")));
  let selectedSaved = selected?.kind === "saved" ? selected : null;
  return (
    // Keys typed here (search, rename) must not reach the game: it would move, pause or open the chat.
    /* @__PURE__ */ jsxs("div", { className: "stadium-manager-root", onKeyDown: (e) => e.stopPropagation(), children: [
      /* @__PURE__ */ jsxs("div", { className: `dialog pick-stadium-view stadium-manager${dragging ? " dragging" : ""}`, ...dropHandlers, children: [
        /* @__PURE__ */ jsx("h1", { children: room ? t("Pick a stadium") : t("Stadiums") }),
        /* @__PURE__ */ jsxs("div", { className: "stadium-toolbar", children: [
          /* @__PURE__ */ jsx("div", { className: "stadium-tabs", role: "tablist", children: sections.map(([id, label]) => /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": section === id,
              className: section === id ? "selected" : "",
              onClick: () => setSection(id),
              children: [
                id === "favorites" && /* @__PURE__ */ jsx("i", { className: "icon-star" }),
                label
              ]
            },
            id
          )) }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "search",
              className: "stadium-search",
              value: search,
              placeholder: t("Search stadium..."),
              "aria-label": t("Search stadium..."),
              spellCheck: !1,
              autoFocus,
              onChange: (e) => setSearch(e.target.value),
              onKeyDown: (e) => onNavigationKey(e, !0)
            }
          ),
          section !== "default" && /* @__PURE__ */ jsxs("select", { value: sort, onChange: (e) => setSort(e.target.value), title: t("Sort by"), "aria-label": t("Sort by"), children: [
            /* @__PURE__ */ jsx("option", { value: "name", children: t("Name") }),
            /* @__PURE__ */ jsx("option", { value: "recent", children: t("Last picked") }),
            /* @__PURE__ */ jsx("option", { value: "added", children: t("Last saved") })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "splitter", children: [
          /* @__PURE__ */ jsxs(
            "div",
            {
              ref: listRef,
              className: "list thin-scrollbar",
              role: "listbox",
              tabIndex: 0,
              "aria-label": t("Stadiums"),
              "aria-activedescendant": selected ? `stadium-${selected.key}` : void 0,
              onKeyDown: (e) => onNavigationKey(e),
              children: [
                items.map((item) => /* @__PURE__ */ jsxs(
                  "div",
                  {
                    id: `stadium-${item.key}`,
                    role: "option",
                    "aria-selected": item.key === selectedKey,
                    className: `elem${item.kind === "saved" ? " custom" : ""}${item.key === selectedKey ? " selected" : ""}${item.kind === "saved" && item.hbs == null ? " unreadable" : ""}`,
                    title: item.fileName ?? void 0,
                    onClick: () => setSelectedKey(item.key),
                    onDoubleClick: () => {
                      setSelectedKey(item.key), pick(item);
                    },
                    children: [
                      item.kind === "saved" && /* @__PURE__ */ jsx(
                        "button",
                        {
                          type: "button",
                          tabIndex: -1,
                          className: `stadium-star${item.favorite ? " on" : ""}`,
                          "aria-pressed": item.favorite,
                          title: item.favorite ? t("Remove from favorites") : t("Add to favorites"),
                          onClick: (e) => {
                            e.stopPropagation(), toggleFavorite(item);
                          },
                          onDoubleClick: (e) => e.stopPropagation(),
                          children: /* @__PURE__ */ jsx("i", { className: item.favorite ? "icon-star" : "icon-star-empty" })
                        }
                      ),
                      /* @__PURE__ */ jsx("span", { className: "stadium-name", children: item.name })
                    ]
                  },
                  item.key
                )),
                empty && /* @__PURE__ */ jsx("div", { className: "stadium-empty", children: empty })
              ]
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "stadium-preview", children: [
            /* @__PURE__ */ jsx(Preview, { item: selected, stadium: selectedStadium }),
            pickHint && /* @__PURE__ */ jsx("div", { className: "stadium-hint", children: pickHint })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "buttons", children: [
            room && /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                "data-hook": "pick",
                onClick: () => pick(),
                disabled: !selected || !canPick,
                title: pickHint ?? t("Double-click or Enter also pick it"),
                children: t("Pick")
              }
            ),
            room && /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                onClick: saveCurrent,
                disabled: busy || !roomStadium?.isCustom,
                title: roomStadium?.isCustom ? t("Adds the room's stadium to your saved stadiums") : t("The room's stadium is a default one"),
                children: t("Save current")
              }
            ),
            /* @__PURE__ */ jsxs("div", { className: "file-btn", title: t("Saves .hbs files in your stadiums. You can also drop them here."), children: [
              /* @__PURE__ */ jsx("label", { htmlFor: "stadium-import", children: t("Import") }),
              /* @__PURE__ */ jsx("input", { id: "stadium-import", type: "file", multiple: !0, accept: ".hbs,.json,.json5", "data-hook": "file", disabled: busy, onChange: onPickFiles })
            ] }),
            /* @__PURE__ */ jsx("button", { type: "button", onClick: () => setRenaming(selectedSaved), disabled: !selectedSaved, children: t("Rename") }),
            /* @__PURE__ */ jsx("button", { type: "button", "data-hook": "export", onClick: () => exportItem(selected), disabled: !selected || selectedSaved && selectedSaved.hbs == null, children: t("Export") }),
            /* @__PURE__ */ jsx("button", { type: "button", "data-hook": "delete", className: "confirm-danger", onClick: () => setDeleting(selectedSaved), disabled: !selectedSaved, children: t("Delete") }),
            /* @__PURE__ */ jsx("div", { className: "spacer" }),
            /* @__PURE__ */ jsx("button", { type: "button", "data-hook": "cancel", onClick: () => onClose?.(), children: room ? t("Cancel") : t("Close") })
          ] })
        ] }),
        status?.text && /* @__PURE__ */ jsx("div", { className: `stadium-status${status.error ? " error" : ""}`, role: "status", children: status.text }),
        deleting && /* @__PURE__ */ jsx(
          ConfirmDialog,
          {
            title: t("Delete {name}?", { name: deleting.name }),
            message: t("It is removed from your saved stadiums. Export it first to keep a copy."),
            onDismiss: () => setDeleting(null),
            buttons: [
              { label: t("Delete"), onClick: () => remove(deleting), className: "confirm-danger" },
              { label: t("Cancel"), onClick: () => setDeleting(null) }
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsx(
        Popup_default,
        {
          PopupComponent: renaming ? InputDialog : null,
          closePopup: () => setRenaming(null),
          popupComponentProps: {
            title: t("Rename stadium"),
            initialValue: renaming?.name ?? "",
            placeholder: t("Name"),
            submitText: t("Rename"),
            onSubmit: (name) => rename(renaming, name),
            onCancel: () => setRenaming(null)
          }
        }
      )
    ] })
  );
}

// plugins-src/stadiums/plugin.js
init_i18n();
var Stadiums = clientOnlyPlugin("stadiums", {
  description: "Stadium manager: search, favorites, preview, and import and export several .hbs at once."
}), OWN_DATABASE = "haxballcito-stadiums";
function copyOfficialStadiums() {
  let request = indexedDB.open("stadiums");
  request.onupgradeneeded = () => request.transaction.abort(), request.onsuccess = () => {
    let db = request.result, done = () => db.close();
    if (!db.objectStoreNames.contains("stadiums")) return done();
    let all = db.transaction("stadiums", "readonly").objectStore("stadiums").getAll();
    all.onerror = done, all.onsuccess = async () => {
      done();
      for (let value of all.result)
        try {
          let { parseStadium } = window.API.Utils;
          typeof value == "string" && await getStadiumStore().saveStadium(parseStadium(value));
        } catch (error) {
          console.warn("[plugin stadiums] a stadium could not be copied", error);
        }
    };
  };
}
Stadiums.client = (rawApp) => {
  let client = connectClient(rawApp, "stadiums"), { app } = client, open = () => client.openPopup(StadiumManager, { room: app.room });
  if (client.inHaxballcito)
    return app.extend("stadiumPicker", { open }), client.dispose;
  setStadiumDatabase(OWN_DATABASE), copyOfficialStadiums();
  let onClick = (event) => {
    let pick = event.target.closest?.('[data-hook="stadium-pick"]');
    !pick || pick.disabled || (event.preventDefault(), event.stopImmediatePropagation(), open());
  };
  return window.addEventListener("click", onClick, !0), client.onDispose(() => window.removeEventListener("click", onClick, !0)), client.addTranslatedButton(() => ({ place: "roomList", label: t("Stadiums"), title: t("Your saved stadiums"), icon: "award", onClick: open })), client.dispose;
};
var plugin_default = Stadiums;
module.exports = module.exports.default;
