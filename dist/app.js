(()=>{var Yp=Object.create;var wu=Object.defineProperty;var Zp=Object.getOwnPropertyDescriptor;var $p=Object.getOwnPropertyNames;var Kp=Object.getPrototypeOf,Jp=Object.prototype.hasOwnProperty;var V=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(i){throw n=[i],i}};var en=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}};var jp=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of $p(e))!Jp.call(t,s)&&s!==n&&wu(t,s,{get:()=>e[s],enumerable:!(i=Zp(e,s))||i.enumerable});return t};var On=(t,e,n)=>(n=t!=null?Yp(Kp(t)):{},jp(e||!t||!t.__esModule?wu(n,"default",{value:t,enumerable:!0}):n,t));var Uu=en(G=>{"use strict";var _s=Symbol.for("react.element"),Qp=Symbol.for("react.portal"),e2=Symbol.for("react.fragment"),t2=Symbol.for("react.strict_mode"),n2=Symbol.for("react.profiler"),i2=Symbol.for("react.provider"),s2=Symbol.for("react.context"),a2=Symbol.for("react.forward_ref"),r2=Symbol.for("react.suspense"),o2=Symbol.for("react.memo"),l2=Symbol.for("react.lazy"),Cu=Symbol.iterator;function d2(t){return t===null||typeof t!="object"?null:(t=Cu&&t[Cu]||t["@@iterator"],typeof t=="function"?t:null)}var Au={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Tu=Object.assign,Eu={};function yi(t,e,n){this.props=t,this.context=e,this.refs=Eu,this.updater=n||Au}yi.prototype.isReactComponent={};yi.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};yi.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function bu(){}bu.prototype=yi.prototype;function el(t,e,n){this.props=t,this.context=e,this.refs=Eu,this.updater=n||Au}var tl=el.prototype=new bu;tl.constructor=el;Tu(tl,yi.prototype);tl.isPureReactComponent=!0;var Lu=Array.isArray,Pu=Object.prototype.hasOwnProperty,nl={current:null},Ru={key:!0,ref:!0,__self:!0,__source:!0};function Du(t,e,n){var i,s={},a=null,r=null;if(e!=null)for(i in e.ref!==void 0&&(r=e.ref),e.key!==void 0&&(a=""+e.key),e)Pu.call(e,i)&&!Ru.hasOwnProperty(i)&&(s[i]=e[i]);var o=arguments.length-2;if(o===1)s.children=n;else if(1<o){for(var l=Array(o),d=0;d<o;d++)l[d]=arguments[d+2];s.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)s[i]===void 0&&(s[i]=o[i]);return{$$typeof:_s,type:t,key:a,ref:r,props:s,_owner:nl.current}}function u2(t,e){return{$$typeof:_s,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function il(t){return typeof t=="object"&&t!==null&&t.$$typeof===_s}function c2(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Iu=/\/+/g;function Qo(t,e){return typeof t=="object"&&t!==null&&t.key!=null?c2(""+t.key):e.toString(36)}function Va(t,e,n,i,s){var a=typeof t;(a==="undefined"||a==="boolean")&&(t=null);var r=!1;if(t===null)r=!0;else switch(a){case"string":case"number":r=!0;break;case"object":switch(t.$$typeof){case _s:case Qp:r=!0}}if(r)return r=t,s=s(r),t=i===""?"."+Qo(r,0):i,Lu(s)?(n="",t!=null&&(n=t.replace(Iu,"$&/")+"/"),Va(s,e,n,"",function(d){return d})):s!=null&&(il(s)&&(s=u2(s,n+(!s.key||r&&r.key===s.key?"":(""+s.key).replace(Iu,"$&/")+"/")+t)),e.push(s)),1;if(r=0,i=i===""?".":i+":",Lu(t))for(var o=0;o<t.length;o++){a=t[o];var l=i+Qo(a,o);r+=Va(a,e,n,l,s)}else if(l=d2(t),typeof l=="function")for(t=l.call(t),o=0;!(a=t.next()).done;)a=a.value,l=i+Qo(a,o++),r+=Va(a,e,n,l,s);else if(a==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return r}function Ha(t,e,n){if(t==null)return t;var i=[],s=0;return Va(t,i,"","",function(a){return e.call(n,a,s++)}),i}function f2(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Ee={current:null},Ga={transition:null},h2={ReactCurrentDispatcher:Ee,ReactCurrentBatchConfig:Ga,ReactCurrentOwner:nl};function ku(){throw Error("act(...) is not supported in production builds of React.")}G.Children={map:Ha,forEach:function(t,e,n){Ha(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Ha(t,function(){e++}),e},toArray:function(t){return Ha(t,function(e){return e})||[]},only:function(t){if(!il(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};G.Component=yi;G.Fragment=e2;G.Profiler=n2;G.PureComponent=el;G.StrictMode=t2;G.Suspense=r2;G.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=h2;G.act=ku;G.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Tu({},t.props),s=t.key,a=t.ref,r=t._owner;if(e!=null){if(e.ref!==void 0&&(a=e.ref,r=nl.current),e.key!==void 0&&(s=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)Pu.call(e,l)&&!Ru.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var d=0;d<l;d++)o[d]=arguments[d+2];i.children=o}return{$$typeof:_s,type:t.type,key:s,ref:a,props:i,_owner:r}};G.createContext=function(t){return t={$$typeof:s2,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:i2,_context:t},t.Consumer=t};G.createElement=Du;G.createFactory=function(t){var e=Du.bind(null,t);return e.type=t,e};G.createRef=function(){return{current:null}};G.forwardRef=function(t){return{$$typeof:a2,render:t}};G.isValidElement=il;G.lazy=function(t){return{$$typeof:l2,_payload:{_status:-1,_result:t},_init:f2}};G.memo=function(t,e){return{$$typeof:o2,type:t,compare:e===void 0?null:e}};G.startTransition=function(t){var e=Ga.transition;Ga.transition={};try{t()}finally{Ga.transition=e}};G.unstable_act=ku;G.useCallback=function(t,e){return Ee.current.useCallback(t,e)};G.useContext=function(t){return Ee.current.useContext(t)};G.useDebugValue=function(){};G.useDeferredValue=function(t){return Ee.current.useDeferredValue(t)};G.useEffect=function(t,e){return Ee.current.useEffect(t,e)};G.useId=function(){return Ee.current.useId()};G.useImperativeHandle=function(t,e,n){return Ee.current.useImperativeHandle(t,e,n)};G.useInsertionEffect=function(t,e){return Ee.current.useInsertionEffect(t,e)};G.useLayoutEffect=function(t,e){return Ee.current.useLayoutEffect(t,e)};G.useMemo=function(t,e){return Ee.current.useMemo(t,e)};G.useReducer=function(t,e,n){return Ee.current.useReducer(t,e,n)};G.useRef=function(t){return Ee.current.useRef(t)};G.useState=function(t){return Ee.current.useState(t)};G.useSyncExternalStore=function(t,e,n){return Ee.current.useSyncExternalStore(t,e,n)};G.useTransition=function(){return Ee.current.useTransition()};G.version="18.3.1"});var tn=en((O5,Fu)=>{"use strict";Fu.exports=Uu()});var Xu=en(Z=>{"use strict";function ol(t,e){var n=t.length;t.push(e);e:for(;0<n;){var i=n-1>>>1,s=t[i];if(0<Wa(s,e))t[i]=e,t[n]=s,n=i;else break e}}function ut(t){return t.length===0?null:t[0]}function Xa(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;e:for(var i=0,s=t.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=t[r],l=r+1,d=t[l];if(0>Wa(o,n))l<s&&0>Wa(d,o)?(t[i]=d,t[l]=n,i=l):(t[i]=o,t[r]=n,i=r);else if(l<s&&0>Wa(d,n))t[i]=d,t[l]=n,i=l;else break e}}return e}function Wa(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}typeof performance=="object"&&typeof performance.now=="function"?(Nu=performance,Z.unstable_now=function(){return Nu.now()}):(sl=Date,Bu=sl.now(),Z.unstable_now=function(){return sl.now()-Bu});var Nu,sl,Bu,It=[],nn=[],p2=1,je=null,Se=3,Ya=!1,zn=!1,Ss=!1,Hu=typeof setTimeout=="function"?setTimeout:null,Vu=typeof clearTimeout=="function"?clearTimeout:null,Ou=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function ll(t){for(var e=ut(nn);e!==null;){if(e.callback===null)Xa(nn);else if(e.startTime<=t)Xa(nn),e.sortIndex=e.expirationTime,ol(It,e);else break;e=ut(nn)}}function dl(t){if(Ss=!1,ll(t),!zn)if(ut(It)!==null)zn=!0,cl(ul);else{var e=ut(nn);e!==null&&fl(dl,e.startTime-t)}}function ul(t,e){zn=!1,Ss&&(Ss=!1,Vu(Ms),Ms=-1),Ya=!0;var n=Se;try{for(ll(e),je=ut(It);je!==null&&(!(je.expirationTime>e)||t&&!qu());){var i=je.callback;if(typeof i=="function"){je.callback=null,Se=je.priorityLevel;var s=i(je.expirationTime<=e);e=Z.unstable_now(),typeof s=="function"?je.callback=s:je===ut(It)&&Xa(It),ll(e)}else Xa(It);je=ut(It)}if(je!==null)var a=!0;else{var r=ut(nn);r!==null&&fl(dl,r.startTime-e),a=!1}return a}finally{je=null,Se=n,Ya=!1}}var Za=!1,qa=null,Ms=-1,Gu=5,Wu=-1;function qu(){return!(Z.unstable_now()-Wu<Gu)}function al(){if(qa!==null){var t=Z.unstable_now();Wu=t;var e=!0;try{e=qa(!0,t)}finally{e?vs():(Za=!1,qa=null)}}else Za=!1}var vs;typeof Ou=="function"?vs=function(){Ou(al)}:typeof MessageChannel<"u"?(rl=new MessageChannel,zu=rl.port2,rl.port1.onmessage=al,vs=function(){zu.postMessage(null)}):vs=function(){Hu(al,0)};var rl,zu;function cl(t){qa=t,Za||(Za=!0,vs())}function fl(t,e){Ms=Hu(function(){t(Z.unstable_now())},e)}Z.unstable_IdlePriority=5;Z.unstable_ImmediatePriority=1;Z.unstable_LowPriority=4;Z.unstable_NormalPriority=3;Z.unstable_Profiling=null;Z.unstable_UserBlockingPriority=2;Z.unstable_cancelCallback=function(t){t.callback=null};Z.unstable_continueExecution=function(){zn||Ya||(zn=!0,cl(ul))};Z.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Gu=0<t?Math.floor(1e3/t):5};Z.unstable_getCurrentPriorityLevel=function(){return Se};Z.unstable_getFirstCallbackNode=function(){return ut(It)};Z.unstable_next=function(t){switch(Se){case 1:case 2:case 3:var e=3;break;default:e=Se}var n=Se;Se=e;try{return t()}finally{Se=n}};Z.unstable_pauseExecution=function(){};Z.unstable_requestPaint=function(){};Z.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=Se;Se=t;try{return e()}finally{Se=n}};Z.unstable_scheduleCallback=function(t,e,n){var i=Z.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,t){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,t={id:p2++,callback:e,priorityLevel:t,startTime:n,expirationTime:s,sortIndex:-1},n>i?(t.sortIndex=n,ol(nn,t),ut(It)===null&&t===ut(nn)&&(Ss?(Vu(Ms),Ms=-1):Ss=!0,fl(dl,n-i))):(t.sortIndex=s,ol(It,t),zn||Ya||(zn=!0,cl(ul))),t};Z.unstable_shouldYield=qu;Z.unstable_wrapCallback=function(t){var e=Se;return function(){var n=Se;Se=e;try{return t.apply(this,arguments)}finally{Se=n}}}});var Zu=en((H5,Yu)=>{"use strict";Yu.exports=Xu()});var Qh=en(Ze=>{"use strict";var m2=tn(),Xe=Zu();function b(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var tf=new Set,Ws={};function Qn(t,e){Oi(t,e),Oi(t+"Capture",e)}function Oi(t,e){for(Ws[t]=e,t=0;t<e.length;t++)tf.add(e[t])}var zt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ul=Object.prototype.hasOwnProperty,g2=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,$u={},Ku={};function x2(t){return Ul.call(Ku,t)?!0:Ul.call($u,t)?!1:g2.test(t)?Ku[t]=!0:($u[t]=!0,!1)}function y2(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function _2(t,e,n,i){if(e===null||typeof e>"u"||y2(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Re(t,e,n,i,s,a,r){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=s,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=a,this.removeEmptyString=r}var ye={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){ye[t]=new Re(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];ye[e]=new Re(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){ye[t]=new Re(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){ye[t]=new Re(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){ye[t]=new Re(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){ye[t]=new Re(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){ye[t]=new Re(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){ye[t]=new Re(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){ye[t]=new Re(t,5,!1,t.toLowerCase(),null,!1,!1)});var A0=/[\-:]([a-z])/g;function T0(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(A0,T0);ye[e]=new Re(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(A0,T0);ye[e]=new Re(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(A0,T0);ye[e]=new Re(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){ye[t]=new Re(t,1,!1,t.toLowerCase(),null,!1,!1)});ye.xlinkHref=new Re("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){ye[t]=new Re(t,1,!1,t.toLowerCase(),null,!0,!0)});function E0(t,e,n,i){var s=ye.hasOwnProperty(e)?ye[e]:null;(s!==null?s.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(_2(e,n,s,i)&&(n=null),i||s===null?x2(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):s.mustUseProperty?t[s.propertyName]=n===null?s.type===3?!1:"":n:(e=s.attributeName,i=s.attributeNamespace,n===null?t.removeAttribute(e):(s=s.type,n=s===3||s===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Wt=m2.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,$a=Symbol.for("react.element"),Si=Symbol.for("react.portal"),Mi=Symbol.for("react.fragment"),b0=Symbol.for("react.strict_mode"),Fl=Symbol.for("react.profiler"),nf=Symbol.for("react.provider"),sf=Symbol.for("react.context"),P0=Symbol.for("react.forward_ref"),Nl=Symbol.for("react.suspense"),Bl=Symbol.for("react.suspense_list"),R0=Symbol.for("react.memo"),an=Symbol.for("react.lazy"),af=Symbol.for("react.offscreen"),Ju=Symbol.iterator;function ws(t){return t===null||typeof t!="object"?null:(t=Ju&&t[Ju]||t["@@iterator"],typeof t=="function"?t:null)}var ie=Object.assign,hl;function Ps(t){if(hl===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);hl=e&&e[1]||""}return`
`+hl+t}var pl=!1;function ml(t,e){if(!t||pl)return"";pl=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(d){var i=d}Reflect.construct(t,[],e)}else{try{e.call()}catch(d){i=d}t.call(e.prototype)}else{try{throw Error()}catch(d){i=d}t()}}catch(d){if(d&&i&&typeof d.stack=="string"){for(var s=d.stack.split(`
`),a=i.stack.split(`
`),r=s.length-1,o=a.length-1;1<=r&&0<=o&&s[r]!==a[o];)o--;for(;1<=r&&0<=o;r--,o--)if(s[r]!==a[o]){if(r!==1||o!==1)do if(r--,o--,0>o||s[r]!==a[o]){var l=`
`+s[r].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=r&&0<=o);break}}}finally{pl=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Ps(t):""}function v2(t){switch(t.tag){case 5:return Ps(t.type);case 16:return Ps("Lazy");case 13:return Ps("Suspense");case 19:return Ps("SuspenseList");case 0:case 2:case 15:return t=ml(t.type,!1),t;case 11:return t=ml(t.type.render,!1),t;case 1:return t=ml(t.type,!0),t;default:return""}}function Ol(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Mi:return"Fragment";case Si:return"Portal";case Fl:return"Profiler";case b0:return"StrictMode";case Nl:return"Suspense";case Bl:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case sf:return(t.displayName||"Context")+".Consumer";case nf:return(t._context.displayName||"Context")+".Provider";case P0:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case R0:return e=t.displayName||null,e!==null?e:Ol(t.type)||"Memo";case an:e=t._payload,t=t._init;try{return Ol(t(e))}catch{}}return null}function S2(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ol(e);case 8:return e===b0?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function _n(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function rf(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function M2(t){var e=rf(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,a=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(r){i=""+r,a.call(this,r)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(r){i=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Ka(t){t._valueTracker||(t._valueTracker=M2(t))}function of(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=rf(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Cr(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function zl(t,e){var n=e.checked;return ie({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function ju(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=_n(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function lf(t,e){e=e.checked,e!=null&&E0(t,"checked",e,!1)}function Hl(t,e){lf(t,e);var n=_n(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Vl(t,e.type,n):e.hasOwnProperty("defaultValue")&&Vl(t,e.type,_n(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Qu(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Vl(t,e,n){(e!=="number"||Cr(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Rs=Array.isArray;function Di(t,e,n,i){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&i&&(t[n].defaultSelected=!0)}else{for(n=""+_n(n),e=null,s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,i&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function Gl(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(b(91));return ie({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function ec(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(b(92));if(Rs(n)){if(1<n.length)throw Error(b(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:_n(n)}}function df(t,e){var n=_n(e.value),i=_n(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function tc(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function uf(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Wl(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?uf(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ja,cf=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,s){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,s)})}:t})(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Ja=Ja||document.createElement("div"),Ja.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Ja.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function qs(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Us={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},w2=["Webkit","ms","Moz","O"];Object.keys(Us).forEach(function(t){w2.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Us[e]=Us[t]})});function ff(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Us.hasOwnProperty(t)&&Us[t]?(""+e).trim():e+"px"}function hf(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,s=ff(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,s):t[n]=s}}var C2=ie({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ql(t,e){if(e){if(C2[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(b(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(b(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(b(61))}if(e.style!=null&&typeof e.style!="object")throw Error(b(62))}}function Xl(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Yl=null;function D0(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Zl=null,ki=null,Ui=null;function nc(t){if(t=da(t)){if(typeof Zl!="function")throw Error(b(280));var e=t.stateNode;e&&(e=jr(e),Zl(t.stateNode,t.type,e))}}function pf(t){ki?Ui?Ui.push(t):Ui=[t]:ki=t}function mf(){if(ki){var t=ki,e=Ui;if(Ui=ki=null,nc(t),e)for(t=0;t<e.length;t++)nc(e[t])}}function gf(t,e){return t(e)}function xf(){}var gl=!1;function yf(t,e,n){if(gl)return t(e,n);gl=!0;try{return gf(t,e,n)}finally{gl=!1,(ki!==null||Ui!==null)&&(xf(),mf())}}function Xs(t,e){var n=t.stateNode;if(n===null)return null;var i=jr(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(b(231,e,typeof n));return n}var $l=!1;if(zt)try{_i={},Object.defineProperty(_i,"passive",{get:function(){$l=!0}}),window.addEventListener("test",_i,_i),window.removeEventListener("test",_i,_i)}catch{$l=!1}var _i;function L2(t,e,n,i,s,a,r,o,l){var d=Array.prototype.slice.call(arguments,3);try{e.apply(n,d)}catch(u){this.onError(u)}}var Fs=!1,Lr=null,Ir=!1,Kl=null,I2={onError:function(t){Fs=!0,Lr=t}};function A2(t,e,n,i,s,a,r,o,l){Fs=!1,Lr=null,L2.apply(I2,arguments)}function T2(t,e,n,i,s,a,r,o,l){if(A2.apply(this,arguments),Fs){if(Fs){var d=Lr;Fs=!1,Lr=null}else throw Error(b(198));Ir||(Ir=!0,Kl=d)}}function ei(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function _f(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function ic(t){if(ei(t)!==t)throw Error(b(188))}function E2(t){var e=t.alternate;if(!e){if(e=ei(t),e===null)throw Error(b(188));return e!==t?null:t}for(var n=t,i=e;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return ic(s),t;if(a===i)return ic(s),e;a=a.sibling}throw Error(b(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(b(189))}}if(n.alternate!==i)throw Error(b(190))}if(n.tag!==3)throw Error(b(188));return n.stateNode.current===n?t:e}function vf(t){return t=E2(t),t!==null?Sf(t):null}function Sf(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Sf(t);if(e!==null)return e;t=t.sibling}return null}var Mf=Xe.unstable_scheduleCallback,sc=Xe.unstable_cancelCallback,b2=Xe.unstable_shouldYield,P2=Xe.unstable_requestPaint,ae=Xe.unstable_now,R2=Xe.unstable_getCurrentPriorityLevel,k0=Xe.unstable_ImmediatePriority,wf=Xe.unstable_UserBlockingPriority,Ar=Xe.unstable_NormalPriority,D2=Xe.unstable_LowPriority,Cf=Xe.unstable_IdlePriority,Zr=null,bt=null;function k2(t){if(bt&&typeof bt.onCommitFiberRoot=="function")try{bt.onCommitFiberRoot(Zr,t,void 0,(t.current.flags&128)===128)}catch{}}var mt=Math.clz32?Math.clz32:N2,U2=Math.log,F2=Math.LN2;function N2(t){return t>>>=0,t===0?32:31-(U2(t)/F2|0)|0}var ja=64,Qa=4194304;function Ds(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Tr(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,s=t.suspendedLanes,a=t.pingedLanes,r=n&268435455;if(r!==0){var o=r&~s;o!==0?i=Ds(o):(a&=r,a!==0&&(i=Ds(a)))}else r=n&~s,r!==0?i=Ds(r):a!==0&&(i=Ds(a));if(i===0)return 0;if(e!==0&&e!==i&&(e&s)===0&&(s=i&-i,a=e&-e,s>=a||s===16&&(a&4194240)!==0))return e;if((i&4)!==0&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-mt(e),s=1<<n,i|=t[n],e&=~s;return i}function B2(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function O2(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,s=t.expirationTimes,a=t.pendingLanes;0<a;){var r=31-mt(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=B2(o,e)):l<=e&&(t.expiredLanes|=o),a&=~o}}function Jl(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Lf(){var t=ja;return ja<<=1,(ja&4194240)===0&&(ja=64),t}function xl(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function oa(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-mt(e),t[e]=n}function z2(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var s=31-mt(n),a=1<<s;e[s]=0,i[s]=-1,t[s]=-1,n&=~a}}function U0(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-mt(n),s=1<<i;s&e|t[i]&e&&(t[i]|=e),n&=~s}}var Y=0;function If(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Af,F0,Tf,Ef,bf,jl=!1,er=[],cn=null,fn=null,hn=null,Ys=new Map,Zs=new Map,on=[],H2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ac(t,e){switch(t){case"focusin":case"focusout":cn=null;break;case"dragenter":case"dragleave":fn=null;break;case"mouseover":case"mouseout":hn=null;break;case"pointerover":case"pointerout":Ys.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Zs.delete(e.pointerId)}}function Cs(t,e,n,i,s,a){return t===null||t.nativeEvent!==a?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},e!==null&&(e=da(e),e!==null&&F0(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t)}function V2(t,e,n,i,s){switch(e){case"focusin":return cn=Cs(cn,t,e,n,i,s),!0;case"dragenter":return fn=Cs(fn,t,e,n,i,s),!0;case"mouseover":return hn=Cs(hn,t,e,n,i,s),!0;case"pointerover":var a=s.pointerId;return Ys.set(a,Cs(Ys.get(a)||null,t,e,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,Zs.set(a,Cs(Zs.get(a)||null,t,e,n,i,s)),!0}return!1}function Pf(t){var e=Gn(t.target);if(e!==null){var n=ei(e);if(n!==null){if(e=n.tag,e===13){if(e=_f(n),e!==null){t.blockedOn=e,bf(t.priority,function(){Tf(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function pr(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Ql(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Yl=i,n.target.dispatchEvent(i),Yl=null}else return e=da(n),e!==null&&F0(e),t.blockedOn=n,!1;e.shift()}return!0}function rc(t,e,n){pr(t)&&n.delete(e)}function G2(){jl=!1,cn!==null&&pr(cn)&&(cn=null),fn!==null&&pr(fn)&&(fn=null),hn!==null&&pr(hn)&&(hn=null),Ys.forEach(rc),Zs.forEach(rc)}function Ls(t,e){t.blockedOn===e&&(t.blockedOn=null,jl||(jl=!0,Xe.unstable_scheduleCallback(Xe.unstable_NormalPriority,G2)))}function $s(t){function e(s){return Ls(s,t)}if(0<er.length){Ls(er[0],t);for(var n=1;n<er.length;n++){var i=er[n];i.blockedOn===t&&(i.blockedOn=null)}}for(cn!==null&&Ls(cn,t),fn!==null&&Ls(fn,t),hn!==null&&Ls(hn,t),Ys.forEach(e),Zs.forEach(e),n=0;n<on.length;n++)i=on[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<on.length&&(n=on[0],n.blockedOn===null);)Pf(n),n.blockedOn===null&&on.shift()}var Fi=Wt.ReactCurrentBatchConfig,Er=!0;function W2(t,e,n,i){var s=Y,a=Fi.transition;Fi.transition=null;try{Y=1,N0(t,e,n,i)}finally{Y=s,Fi.transition=a}}function q2(t,e,n,i){var s=Y,a=Fi.transition;Fi.transition=null;try{Y=4,N0(t,e,n,i)}finally{Y=s,Fi.transition=a}}function N0(t,e,n,i){if(Er){var s=Ql(t,e,n,i);if(s===null)Cl(t,e,i,br,n),ac(t,i);else if(V2(s,t,e,n,i))i.stopPropagation();else if(ac(t,i),e&4&&-1<H2.indexOf(t)){for(;s!==null;){var a=da(s);if(a!==null&&Af(a),a=Ql(t,e,n,i),a===null&&Cl(t,e,i,br,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else Cl(t,e,i,null,n)}}var br=null;function Ql(t,e,n,i){if(br=null,t=D0(i),t=Gn(t),t!==null)if(e=ei(t),e===null)t=null;else if(n=e.tag,n===13){if(t=_f(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return br=t,null}function Rf(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(R2()){case k0:return 1;case wf:return 4;case Ar:case D2:return 16;case Cf:return 536870912;default:return 16}default:return 16}}var dn=null,B0=null,mr=null;function Df(){if(mr)return mr;var t,e=B0,n=e.length,i,s="value"in dn?dn.value:dn.textContent,a=s.length;for(t=0;t<n&&e[t]===s[t];t++);var r=n-t;for(i=1;i<=r&&e[n-i]===s[a-i];i++);return mr=s.slice(t,1<i?1-i:void 0)}function gr(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function tr(){return!0}function oc(){return!1}function Ye(t){function e(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?tr:oc,this.isPropagationStopped=oc,this}return ie(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=tr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=tr)},persist:function(){},isPersistent:tr}),e}var Xi={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},O0=Ye(Xi),la=ie({},Xi,{view:0,detail:0}),X2=Ye(la),yl,_l,Is,$r=ie({},la,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:z0,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Is&&(Is&&t.type==="mousemove"?(yl=t.screenX-Is.screenX,_l=t.screenY-Is.screenY):_l=yl=0,Is=t),yl)},movementY:function(t){return"movementY"in t?t.movementY:_l}}),lc=Ye($r),Y2=ie({},$r,{dataTransfer:0}),Z2=Ye(Y2),$2=ie({},la,{relatedTarget:0}),vl=Ye($2),K2=ie({},Xi,{animationName:0,elapsedTime:0,pseudoElement:0}),J2=Ye(K2),j2=ie({},Xi,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Q2=Ye(j2),e3=ie({},Xi,{data:0}),dc=Ye(e3),t3={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},n3={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},i3={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function s3(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=i3[t])?!!e[t]:!1}function z0(){return s3}var a3=ie({},la,{key:function(t){if(t.key){var e=t3[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=gr(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?n3[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:z0,charCode:function(t){return t.type==="keypress"?gr(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?gr(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),r3=Ye(a3),o3=ie({},$r,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),uc=Ye(o3),l3=ie({},la,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:z0}),d3=Ye(l3),u3=ie({},Xi,{propertyName:0,elapsedTime:0,pseudoElement:0}),c3=Ye(u3),f3=ie({},$r,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),h3=Ye(f3),p3=[9,13,27,32],H0=zt&&"CompositionEvent"in window,Ns=null;zt&&"documentMode"in document&&(Ns=document.documentMode);var m3=zt&&"TextEvent"in window&&!Ns,kf=zt&&(!H0||Ns&&8<Ns&&11>=Ns),cc=" ",fc=!1;function Uf(t,e){switch(t){case"keyup":return p3.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ff(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var wi=!1;function g3(t,e){switch(t){case"compositionend":return Ff(e);case"keypress":return e.which!==32?null:(fc=!0,cc);case"textInput":return t=e.data,t===cc&&fc?null:t;default:return null}}function x3(t,e){if(wi)return t==="compositionend"||!H0&&Uf(t,e)?(t=Df(),mr=B0=dn=null,wi=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return kf&&e.locale!=="ko"?null:e.data;default:return null}}var y3={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function hc(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!y3[t.type]:e==="textarea"}function Nf(t,e,n,i){pf(i),e=Pr(e,"onChange"),0<e.length&&(n=new O0("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Bs=null,Ks=null;function _3(t){Zf(t,0)}function Kr(t){var e=Ii(t);if(of(e))return t}function v3(t,e){if(t==="change")return e}var Bf=!1;zt&&(zt?(ir="oninput"in document,ir||(Sl=document.createElement("div"),Sl.setAttribute("oninput","return;"),ir=typeof Sl.oninput=="function"),nr=ir):nr=!1,Bf=nr&&(!document.documentMode||9<document.documentMode));var nr,ir,Sl;function pc(){Bs&&(Bs.detachEvent("onpropertychange",Of),Ks=Bs=null)}function Of(t){if(t.propertyName==="value"&&Kr(Ks)){var e=[];Nf(e,Ks,t,D0(t)),yf(_3,e)}}function S3(t,e,n){t==="focusin"?(pc(),Bs=e,Ks=n,Bs.attachEvent("onpropertychange",Of)):t==="focusout"&&pc()}function M3(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Kr(Ks)}function w3(t,e){if(t==="click")return Kr(e)}function C3(t,e){if(t==="input"||t==="change")return Kr(e)}function L3(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var xt=typeof Object.is=="function"?Object.is:L3;function Js(t,e){if(xt(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!Ul.call(e,s)||!xt(t[s],e[s]))return!1}return!0}function mc(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function gc(t,e){var n=mc(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=mc(n)}}function zf(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?zf(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Hf(){for(var t=window,e=Cr();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Cr(t.document)}return e}function V0(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function I3(t){var e=Hf(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&zf(n.ownerDocument.documentElement,n)){if(i!==null&&V0(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var s=n.textContent.length,a=Math.min(i.start,s);i=i.end===void 0?a:Math.min(i.end,s),!t.extend&&a>i&&(s=i,i=a,a=s),s=gc(n,a);var r=gc(n,i);s&&r&&(t.rangeCount!==1||t.anchorNode!==s.node||t.anchorOffset!==s.offset||t.focusNode!==r.node||t.focusOffset!==r.offset)&&(e=e.createRange(),e.setStart(s.node,s.offset),t.removeAllRanges(),a>i?(t.addRange(e),t.extend(r.node,r.offset)):(e.setEnd(r.node,r.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var A3=zt&&"documentMode"in document&&11>=document.documentMode,Ci=null,e0=null,Os=null,t0=!1;function xc(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;t0||Ci==null||Ci!==Cr(i)||(i=Ci,"selectionStart"in i&&V0(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Os&&Js(Os,i)||(Os=i,i=Pr(e0,"onSelect"),0<i.length&&(e=new O0("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Ci)))}function sr(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Li={animationend:sr("Animation","AnimationEnd"),animationiteration:sr("Animation","AnimationIteration"),animationstart:sr("Animation","AnimationStart"),transitionend:sr("Transition","TransitionEnd")},Ml={},Vf={};zt&&(Vf=document.createElement("div").style,"AnimationEvent"in window||(delete Li.animationend.animation,delete Li.animationiteration.animation,delete Li.animationstart.animation),"TransitionEvent"in window||delete Li.transitionend.transition);function Jr(t){if(Ml[t])return Ml[t];if(!Li[t])return t;var e=Li[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Vf)return Ml[t]=e[n];return t}var Gf=Jr("animationend"),Wf=Jr("animationiteration"),qf=Jr("animationstart"),Xf=Jr("transitionend"),Yf=new Map,yc="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Sn(t,e){Yf.set(t,e),Qn(e,[t])}for(ar=0;ar<yc.length;ar++)rr=yc[ar],_c=rr.toLowerCase(),vc=rr[0].toUpperCase()+rr.slice(1),Sn(_c,"on"+vc);var rr,_c,vc,ar;Sn(Gf,"onAnimationEnd");Sn(Wf,"onAnimationIteration");Sn(qf,"onAnimationStart");Sn("dblclick","onDoubleClick");Sn("focusin","onFocus");Sn("focusout","onBlur");Sn(Xf,"onTransitionEnd");Oi("onMouseEnter",["mouseout","mouseover"]);Oi("onMouseLeave",["mouseout","mouseover"]);Oi("onPointerEnter",["pointerout","pointerover"]);Oi("onPointerLeave",["pointerout","pointerover"]);Qn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Qn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Qn("onBeforeInput",["compositionend","keypress","textInput","paste"]);Qn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Qn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Qn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ks="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),T3=new Set("cancel close invalid load scroll toggle".split(" ").concat(ks));function Sc(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,T2(i,e,void 0,t),t.currentTarget=null}function Zf(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],s=i.event;i=i.listeners;e:{var a=void 0;if(e)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,d=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break e;Sc(s,o,d),a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,d=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break e;Sc(s,o,d),a=l}}}if(Ir)throw t=Kl,Ir=!1,Kl=null,t}function K(t,e){var n=e[r0];n===void 0&&(n=e[r0]=new Set);var i=t+"__bubble";n.has(i)||($f(e,t,2,!1),n.add(i))}function wl(t,e,n){var i=0;e&&(i|=4),$f(n,t,i,e)}var or="_reactListening"+Math.random().toString(36).slice(2);function js(t){if(!t[or]){t[or]=!0,tf.forEach(function(n){n!=="selectionchange"&&(T3.has(n)||wl(n,!1,t),wl(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[or]||(e[or]=!0,wl("selectionchange",!1,e))}}function $f(t,e,n,i){switch(Rf(e)){case 1:var s=W2;break;case 4:s=q2;break;default:s=N0}n=s.bind(null,e,n,t),s=void 0,!$l||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),i?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function Cl(t,e,n,i,s){var a=i;if((e&1)===0&&(e&2)===0&&i!==null)e:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s||o.nodeType===8&&o.parentNode===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&(l=r.stateNode.containerInfo,l===s||l.nodeType===8&&l.parentNode===s))return;r=r.return}for(;o!==null;){if(r=Gn(o),r===null)return;if(l=r.tag,l===5||l===6){i=a=r;continue e}o=o.parentNode}}i=i.return}yf(function(){var d=a,u=D0(n),c=[];e:{var f=Yf.get(t);if(f!==void 0){var h=O0,m=t;switch(t){case"keypress":if(gr(n)===0)break e;case"keydown":case"keyup":h=r3;break;case"focusin":m="focus",h=vl;break;case"focusout":m="blur",h=vl;break;case"beforeblur":case"afterblur":h=vl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=lc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=Z2;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=d3;break;case Gf:case Wf:case qf:h=J2;break;case Xf:h=c3;break;case"scroll":h=X2;break;case"wheel":h=h3;break;case"copy":case"cut":case"paste":h=Q2;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=uc}var _=(e&4)!==0,M=!_&&t==="scroll",p=_?f!==null?f+"Capture":null:f;_=[];for(var g=d,y;g!==null;){y=g;var S=y.stateNode;if(y.tag===5&&S!==null&&(y=S,p!==null&&(S=Xs(g,p),S!=null&&_.push(Qs(g,S,y)))),M)break;g=g.return}0<_.length&&(f=new h(f,m,null,n,u),c.push({event:f,listeners:_}))}}if((e&7)===0){e:{if(f=t==="mouseover"||t==="pointerover",h=t==="mouseout"||t==="pointerout",f&&n!==Yl&&(m=n.relatedTarget||n.fromElement)&&(Gn(m)||m[Ht]))break e;if((h||f)&&(f=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,h?(m=n.relatedTarget||n.toElement,h=d,m=m?Gn(m):null,m!==null&&(M=ei(m),m!==M||m.tag!==5&&m.tag!==6)&&(m=null)):(h=null,m=d),h!==m)){if(_=lc,S="onMouseLeave",p="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(_=uc,S="onPointerLeave",p="onPointerEnter",g="pointer"),M=h==null?f:Ii(h),y=m==null?f:Ii(m),f=new _(S,g+"leave",h,n,u),f.target=M,f.relatedTarget=y,S=null,Gn(u)===d&&(_=new _(p,g+"enter",m,n,u),_.target=y,_.relatedTarget=M,S=_),M=S,h&&m)t:{for(_=h,p=m,g=0,y=_;y;y=vi(y))g++;for(y=0,S=p;S;S=vi(S))y++;for(;0<g-y;)_=vi(_),g--;for(;0<y-g;)p=vi(p),y--;for(;g--;){if(_===p||p!==null&&_===p.alternate)break t;_=vi(_),p=vi(p)}_=null}else _=null;h!==null&&Mc(c,f,h,_,!1),m!==null&&M!==null&&Mc(c,M,m,_,!0)}}e:{if(f=d?Ii(d):window,h=f.nodeName&&f.nodeName.toLowerCase(),h==="select"||h==="input"&&f.type==="file")var w=v3;else if(hc(f))if(Bf)w=C3;else{w=M3;var E=S3}else(h=f.nodeName)&&h.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(w=w3);if(w&&(w=w(t,d))){Nf(c,w,n,u);break e}E&&E(t,f,d),t==="focusout"&&(E=f._wrapperState)&&E.controlled&&f.type==="number"&&Vl(f,"number",f.value)}switch(E=d?Ii(d):window,t){case"focusin":(hc(E)||E.contentEditable==="true")&&(Ci=E,e0=d,Os=null);break;case"focusout":Os=e0=Ci=null;break;case"mousedown":t0=!0;break;case"contextmenu":case"mouseup":case"dragend":t0=!1,xc(c,n,u);break;case"selectionchange":if(A3)break;case"keydown":case"keyup":xc(c,n,u)}var L;if(H0)e:{switch(t){case"compositionstart":var I="onCompositionStart";break e;case"compositionend":I="onCompositionEnd";break e;case"compositionupdate":I="onCompositionUpdate";break e}I=void 0}else wi?Uf(t,n)&&(I="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(I="onCompositionStart");I&&(kf&&n.locale!=="ko"&&(wi||I!=="onCompositionStart"?I==="onCompositionEnd"&&wi&&(L=Df()):(dn=u,B0="value"in dn?dn.value:dn.textContent,wi=!0)),E=Pr(d,I),0<E.length&&(I=new dc(I,t,null,n,u),c.push({event:I,listeners:E}),L?I.data=L:(L=Ff(n),L!==null&&(I.data=L)))),(L=m3?g3(t,n):x3(t,n))&&(d=Pr(d,"onBeforeInput"),0<d.length&&(u=new dc("onBeforeInput","beforeinput",null,n,u),c.push({event:u,listeners:d}),u.data=L))}Zf(c,e)})}function Qs(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Pr(t,e){for(var n=e+"Capture",i=[];t!==null;){var s=t,a=s.stateNode;s.tag===5&&a!==null&&(s=a,a=Xs(t,n),a!=null&&i.unshift(Qs(t,a,s)),a=Xs(t,e),a!=null&&i.push(Qs(t,a,s))),t=t.return}return i}function vi(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Mc(t,e,n,i,s){for(var a=e._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,d=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&d!==null&&(o=d,s?(l=Xs(n,a),l!=null&&r.unshift(Qs(n,l,o))):s||(l=Xs(n,a),l!=null&&r.push(Qs(n,l,o)))),n=n.return}r.length!==0&&t.push({event:e,listeners:r})}var E3=/\r\n?/g,b3=/\u0000|\uFFFD/g;function wc(t){return(typeof t=="string"?t:""+t).replace(E3,`
`).replace(b3,"")}function lr(t,e,n){if(e=wc(e),wc(t)!==e&&n)throw Error(b(425))}function Rr(){}var n0=null,i0=null;function s0(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var a0=typeof setTimeout=="function"?setTimeout:void 0,P3=typeof clearTimeout=="function"?clearTimeout:void 0,Cc=typeof Promise=="function"?Promise:void 0,R3=typeof queueMicrotask=="function"?queueMicrotask:typeof Cc<"u"?function(t){return Cc.resolve(null).then(t).catch(D3)}:a0;function D3(t){setTimeout(function(){throw t})}function Ll(t,e){var n=e,i=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(i===0){t.removeChild(s),$s(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=s}while(n);$s(e)}function pn(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Lc(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Yi=Math.random().toString(36).slice(2),Et="__reactFiber$"+Yi,ea="__reactProps$"+Yi,Ht="__reactContainer$"+Yi,r0="__reactEvents$"+Yi,k3="__reactListeners$"+Yi,U3="__reactHandles$"+Yi;function Gn(t){var e=t[Et];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Ht]||n[Et]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Lc(t);t!==null;){if(n=t[Et])return n;t=Lc(t)}return e}t=n,n=t.parentNode}return null}function da(t){return t=t[Et]||t[Ht],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Ii(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(b(33))}function jr(t){return t[ea]||null}var o0=[],Ai=-1;function Mn(t){return{current:t}}function J(t){0>Ai||(t.current=o0[Ai],o0[Ai]=null,Ai--)}function $(t,e){Ai++,o0[Ai]=t.current,t.current=e}var vn={},Le=Mn(vn),Ne=Mn(!1),Zn=vn;function zi(t,e){var n=t.type.contextTypes;if(!n)return vn;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var s={},a;for(a in n)s[a]=e[a];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=s),s}function Be(t){return t=t.childContextTypes,t!=null}function Dr(){J(Ne),J(Le)}function Ic(t,e,n){if(Le.current!==vn)throw Error(b(168));$(Le,e),$(Ne,n)}function Kf(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var s in i)if(!(s in e))throw Error(b(108,S2(t)||"Unknown",s));return ie({},n,i)}function kr(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||vn,Zn=Le.current,$(Le,t),$(Ne,Ne.current),!0}function Ac(t,e,n){var i=t.stateNode;if(!i)throw Error(b(169));n?(t=Kf(t,e,Zn),i.__reactInternalMemoizedMergedChildContext=t,J(Ne),J(Le),$(Le,t)):J(Ne),$(Ne,n)}var Ft=null,Qr=!1,Il=!1;function Jf(t){Ft===null?Ft=[t]:Ft.push(t)}function F3(t){Qr=!0,Jf(t)}function wn(){if(!Il&&Ft!==null){Il=!0;var t=0,e=Y;try{var n=Ft;for(Y=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Ft=null,Qr=!1}catch(s){throw Ft!==null&&(Ft=Ft.slice(t+1)),Mf(k0,wn),s}finally{Y=e,Il=!1}}return null}var Ti=[],Ei=0,Ur=null,Fr=0,Qe=[],et=0,$n=null,Nt=1,Bt="";function Hn(t,e){Ti[Ei++]=Fr,Ti[Ei++]=Ur,Ur=t,Fr=e}function jf(t,e,n){Qe[et++]=Nt,Qe[et++]=Bt,Qe[et++]=$n,$n=t;var i=Nt;t=Bt;var s=32-mt(i)-1;i&=~(1<<s),n+=1;var a=32-mt(e)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,Nt=1<<32-mt(e)+s|n<<s|i,Bt=a+t}else Nt=1<<a|n<<s|i,Bt=t}function G0(t){t.return!==null&&(Hn(t,1),jf(t,1,0))}function W0(t){for(;t===Ur;)Ur=Ti[--Ei],Ti[Ei]=null,Fr=Ti[--Ei],Ti[Ei]=null;for(;t===$n;)$n=Qe[--et],Qe[et]=null,Bt=Qe[--et],Qe[et]=null,Nt=Qe[--et],Qe[et]=null}var qe=null,We=null,Q=!1,pt=null;function Qf(t,e){var n=tt(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Tc(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,qe=t,We=pn(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,qe=t,We=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=$n!==null?{id:Nt,overflow:Bt}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=tt(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,qe=t,We=null,!0):!1;default:return!1}}function l0(t){return(t.mode&1)!==0&&(t.flags&128)===0}function d0(t){if(Q){var e=We;if(e){var n=e;if(!Tc(t,e)){if(l0(t))throw Error(b(418));e=pn(n.nextSibling);var i=qe;e&&Tc(t,e)?Qf(i,n):(t.flags=t.flags&-4097|2,Q=!1,qe=t)}}else{if(l0(t))throw Error(b(418));t.flags=t.flags&-4097|2,Q=!1,qe=t}}}function Ec(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;qe=t}function dr(t){if(t!==qe)return!1;if(!Q)return Ec(t),Q=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!s0(t.type,t.memoizedProps)),e&&(e=We)){if(l0(t))throw eh(),Error(b(418));for(;e;)Qf(t,e),e=pn(e.nextSibling)}if(Ec(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(b(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){We=pn(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}We=null}}else We=qe?pn(t.stateNode.nextSibling):null;return!0}function eh(){for(var t=We;t;)t=pn(t.nextSibling)}function Hi(){We=qe=null,Q=!1}function q0(t){pt===null?pt=[t]:pt.push(t)}var N3=Wt.ReactCurrentBatchConfig;function As(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(b(309));var i=n.stateNode}if(!i)throw Error(b(147,t));var s=i,a=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===a?e.ref:(e=function(r){var o=s.refs;r===null?delete o[a]:o[a]=r},e._stringRef=a,e)}if(typeof t!="string")throw Error(b(284));if(!n._owner)throw Error(b(290,t))}return t}function ur(t,e){throw t=Object.prototype.toString.call(e),Error(b(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function bc(t){var e=t._init;return e(t._payload)}function th(t){function e(p,g){if(t){var y=p.deletions;y===null?(p.deletions=[g],p.flags|=16):y.push(g)}}function n(p,g){if(!t)return null;for(;g!==null;)e(p,g),g=g.sibling;return null}function i(p,g){for(p=new Map;g!==null;)g.key!==null?p.set(g.key,g):p.set(g.index,g),g=g.sibling;return p}function s(p,g){return p=yn(p,g),p.index=0,p.sibling=null,p}function a(p,g,y){return p.index=y,t?(y=p.alternate,y!==null?(y=y.index,y<g?(p.flags|=2,g):y):(p.flags|=2,g)):(p.flags|=1048576,g)}function r(p){return t&&p.alternate===null&&(p.flags|=2),p}function o(p,g,y,S){return g===null||g.tag!==6?(g=Dl(y,p.mode,S),g.return=p,g):(g=s(g,y),g.return=p,g)}function l(p,g,y,S){var w=y.type;return w===Mi?u(p,g,y.props.children,S,y.key):g!==null&&(g.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===an&&bc(w)===g.type)?(S=s(g,y.props),S.ref=As(p,g,y),S.return=p,S):(S=wr(y.type,y.key,y.props,null,p.mode,S),S.ref=As(p,g,y),S.return=p,S)}function d(p,g,y,S){return g===null||g.tag!==4||g.stateNode.containerInfo!==y.containerInfo||g.stateNode.implementation!==y.implementation?(g=kl(y,p.mode,S),g.return=p,g):(g=s(g,y.children||[]),g.return=p,g)}function u(p,g,y,S,w){return g===null||g.tag!==7?(g=Yn(y,p.mode,S,w),g.return=p,g):(g=s(g,y),g.return=p,g)}function c(p,g,y){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Dl(""+g,p.mode,y),g.return=p,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case $a:return y=wr(g.type,g.key,g.props,null,p.mode,y),y.ref=As(p,null,g),y.return=p,y;case Si:return g=kl(g,p.mode,y),g.return=p,g;case an:var S=g._init;return c(p,S(g._payload),y)}if(Rs(g)||ws(g))return g=Yn(g,p.mode,y,null),g.return=p,g;ur(p,g)}return null}function f(p,g,y,S){var w=g!==null?g.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return w!==null?null:o(p,g,""+y,S);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case $a:return y.key===w?l(p,g,y,S):null;case Si:return y.key===w?d(p,g,y,S):null;case an:return w=y._init,f(p,g,w(y._payload),S)}if(Rs(y)||ws(y))return w!==null?null:u(p,g,y,S,null);ur(p,y)}return null}function h(p,g,y,S,w){if(typeof S=="string"&&S!==""||typeof S=="number")return p=p.get(y)||null,o(g,p,""+S,w);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case $a:return p=p.get(S.key===null?y:S.key)||null,l(g,p,S,w);case Si:return p=p.get(S.key===null?y:S.key)||null,d(g,p,S,w);case an:var E=S._init;return h(p,g,y,E(S._payload),w)}if(Rs(S)||ws(S))return p=p.get(y)||null,u(g,p,S,w,null);ur(g,S)}return null}function m(p,g,y,S){for(var w=null,E=null,L=g,I=g=0,U=null;L!==null&&I<y.length;I++){L.index>I?(U=L,L=null):U=L.sibling;var P=f(p,L,y[I],S);if(P===null){L===null&&(L=U);break}t&&L&&P.alternate===null&&e(p,L),g=a(P,g,I),E===null?w=P:E.sibling=P,E=P,L=U}if(I===y.length)return n(p,L),Q&&Hn(p,I),w;if(L===null){for(;I<y.length;I++)L=c(p,y[I],S),L!==null&&(g=a(L,g,I),E===null?w=L:E.sibling=L,E=L);return Q&&Hn(p,I),w}for(L=i(p,L);I<y.length;I++)U=h(L,p,I,y[I],S),U!==null&&(t&&U.alternate!==null&&L.delete(U.key===null?I:U.key),g=a(U,g,I),E===null?w=U:E.sibling=U,E=U);return t&&L.forEach(function(O){return e(p,O)}),Q&&Hn(p,I),w}function _(p,g,y,S){var w=ws(y);if(typeof w!="function")throw Error(b(150));if(y=w.call(y),y==null)throw Error(b(151));for(var E=w=null,L=g,I=g=0,U=null,P=y.next();L!==null&&!P.done;I++,P=y.next()){L.index>I?(U=L,L=null):U=L.sibling;var O=f(p,L,P.value,S);if(O===null){L===null&&(L=U);break}t&&L&&O.alternate===null&&e(p,L),g=a(O,g,I),E===null?w=O:E.sibling=O,E=O,L=U}if(P.done)return n(p,L),Q&&Hn(p,I),w;if(L===null){for(;!P.done;I++,P=y.next())P=c(p,P.value,S),P!==null&&(g=a(P,g,I),E===null?w=P:E.sibling=P,E=P);return Q&&Hn(p,I),w}for(L=i(p,L);!P.done;I++,P=y.next())P=h(L,p,I,P.value,S),P!==null&&(t&&P.alternate!==null&&L.delete(P.key===null?I:P.key),g=a(P,g,I),E===null?w=P:E.sibling=P,E=P);return t&&L.forEach(function(T){return e(p,T)}),Q&&Hn(p,I),w}function M(p,g,y,S){if(typeof y=="object"&&y!==null&&y.type===Mi&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case $a:e:{for(var w=y.key,E=g;E!==null;){if(E.key===w){if(w=y.type,w===Mi){if(E.tag===7){n(p,E.sibling),g=s(E,y.props.children),g.return=p,p=g;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===an&&bc(w)===E.type){n(p,E.sibling),g=s(E,y.props),g.ref=As(p,E,y),g.return=p,p=g;break e}n(p,E);break}else e(p,E);E=E.sibling}y.type===Mi?(g=Yn(y.props.children,p.mode,S,y.key),g.return=p,p=g):(S=wr(y.type,y.key,y.props,null,p.mode,S),S.ref=As(p,g,y),S.return=p,p=S)}return r(p);case Si:e:{for(E=y.key;g!==null;){if(g.key===E)if(g.tag===4&&g.stateNode.containerInfo===y.containerInfo&&g.stateNode.implementation===y.implementation){n(p,g.sibling),g=s(g,y.children||[]),g.return=p,p=g;break e}else{n(p,g);break}else e(p,g);g=g.sibling}g=kl(y,p.mode,S),g.return=p,p=g}return r(p);case an:return E=y._init,M(p,g,E(y._payload),S)}if(Rs(y))return m(p,g,y,S);if(ws(y))return _(p,g,y,S);ur(p,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,g!==null&&g.tag===6?(n(p,g.sibling),g=s(g,y),g.return=p,p=g):(n(p,g),g=Dl(y,p.mode,S),g.return=p,p=g),r(p)):n(p,g)}return M}var Vi=th(!0),nh=th(!1),Nr=Mn(null),Br=null,bi=null,X0=null;function Y0(){X0=bi=Br=null}function Z0(t){var e=Nr.current;J(Nr),t._currentValue=e}function u0(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Ni(t,e){Br=t,X0=bi=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&e)!==0&&(Fe=!0),t.firstContext=null)}function it(t){var e=t._currentValue;if(X0!==t)if(t={context:t,memoizedValue:e,next:null},bi===null){if(Br===null)throw Error(b(308));bi=t,Br.dependencies={lanes:0,firstContext:t}}else bi=bi.next=t;return e}var Wn=null;function $0(t){Wn===null?Wn=[t]:Wn.push(t)}function ih(t,e,n,i){var s=e.interleaved;return s===null?(n.next=n,$0(e)):(n.next=s.next,s.next=n),e.interleaved=n,Vt(t,i)}function Vt(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var rn=!1;function K0(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function sh(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ot(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function mn(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,(q&2)!==0){var s=i.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),i.pending=e,Vt(t,n)}return s=i.interleaved,s===null?(e.next=e,$0(i)):(e.next=s.next,s.next=e),i.interleaved=e,Vt(t,n)}function xr(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,U0(t,n)}}function Pc(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=e:a=a.next=e}else s=a=e;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Or(t,e,n,i){var s=t.updateQueue;rn=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,d=l.next;l.next=null,r===null?a=d:r.next=d,r=l;var u=t.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==r&&(o===null?u.firstBaseUpdate=d:o.next=d,u.lastBaseUpdate=l))}if(a!==null){var c=s.baseState;r=0,u=d=l=null,o=a;do{var f=o.lane,h=o.eventTime;if((i&f)===f){u!==null&&(u=u.next={eventTime:h,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var m=t,_=o;switch(f=e,h=n,_.tag){case 1:if(m=_.payload,typeof m=="function"){c=m.call(h,c,f);break e}c=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=_.payload,f=typeof m=="function"?m.call(h,c,f):m,f==null)break e;c=ie({},c,f);break e;case 2:rn=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,f=s.effects,f===null?s.effects=[o]:f.push(o))}else h={eventTime:h,lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(d=u=h,l=c):u=u.next=h,r|=f;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;f=o,o=f.next,f.next=null,s.lastBaseUpdate=f,s.shared.pending=null}}while(!0);if(u===null&&(l=c),s.baseState=l,s.firstBaseUpdate=d,s.lastBaseUpdate=u,e=s.shared.interleaved,e!==null){s=e;do r|=s.lane,s=s.next;while(s!==e)}else a===null&&(s.shared.lanes=0);Jn|=r,t.lanes=r,t.memoizedState=c}}function Rc(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],s=i.callback;if(s!==null){if(i.callback=null,i=n,typeof s!="function")throw Error(b(191,s));s.call(i)}}}var ua={},Pt=Mn(ua),ta=Mn(ua),na=Mn(ua);function qn(t){if(t===ua)throw Error(b(174));return t}function J0(t,e){switch($(na,e),$(ta,t),$(Pt,ua),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Wl(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Wl(e,t)}J(Pt),$(Pt,e)}function Gi(){J(Pt),J(ta),J(na)}function ah(t){qn(na.current);var e=qn(Pt.current),n=Wl(e,t.type);e!==n&&($(ta,t),$(Pt,n))}function j0(t){ta.current===t&&(J(Pt),J(ta))}var te=Mn(0);function zr(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Al=[];function Q0(){for(var t=0;t<Al.length;t++)Al[t]._workInProgressVersionPrimary=null;Al.length=0}var yr=Wt.ReactCurrentDispatcher,Tl=Wt.ReactCurrentBatchConfig,Kn=0,ne=null,ue=null,he=null,Hr=!1,zs=!1,ia=0,B3=0;function Me(){throw Error(b(321))}function ed(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!xt(t[n],e[n]))return!1;return!0}function td(t,e,n,i,s,a){if(Kn=a,ne=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,yr.current=t===null||t.memoizedState===null?V3:G3,t=n(i,s),zs){a=0;do{if(zs=!1,ia=0,25<=a)throw Error(b(301));a+=1,he=ue=null,e.updateQueue=null,yr.current=W3,t=n(i,s)}while(zs)}if(yr.current=Vr,e=ue!==null&&ue.next!==null,Kn=0,he=ue=ne=null,Hr=!1,e)throw Error(b(300));return t}function nd(){var t=ia!==0;return ia=0,t}function Tt(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return he===null?ne.memoizedState=he=t:he=he.next=t,he}function st(){if(ue===null){var t=ne.alternate;t=t!==null?t.memoizedState:null}else t=ue.next;var e=he===null?ne.memoizedState:he.next;if(e!==null)he=e,ue=t;else{if(t===null)throw Error(b(310));ue=t,t={memoizedState:ue.memoizedState,baseState:ue.baseState,baseQueue:ue.baseQueue,queue:ue.queue,next:null},he===null?ne.memoizedState=he=t:he=he.next=t}return he}function sa(t,e){return typeof e=="function"?e(t):e}function El(t){var e=st(),n=e.queue;if(n===null)throw Error(b(311));n.lastRenderedReducer=t;var i=ue,s=i.baseQueue,a=n.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}i.baseQueue=s=a,n.pending=null}if(s!==null){a=s.next,i=i.baseState;var o=r=null,l=null,d=a;do{var u=d.lane;if((Kn&u)===u)l!==null&&(l=l.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),i=d.hasEagerState?d.eagerState:t(i,d.action);else{var c={lane:u,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};l===null?(o=l=c,r=i):l=l.next=c,ne.lanes|=u,Jn|=u}d=d.next}while(d!==null&&d!==a);l===null?r=i:l.next=o,xt(i,e.memoizedState)||(Fe=!0),e.memoizedState=i,e.baseState=r,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){s=t;do a=s.lane,ne.lanes|=a,Jn|=a,s=s.next;while(s!==t)}else s===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function bl(t){var e=st(),n=e.queue;if(n===null)throw Error(b(311));n.lastRenderedReducer=t;var i=n.dispatch,s=n.pending,a=e.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=t(a,r.action),r=r.next;while(r!==s);xt(a,e.memoizedState)||(Fe=!0),e.memoizedState=a,e.baseQueue===null&&(e.baseState=a),n.lastRenderedState=a}return[a,i]}function rh(){}function oh(t,e){var n=ne,i=st(),s=e(),a=!xt(i.memoizedState,s);if(a&&(i.memoizedState=s,Fe=!0),i=i.queue,id(uh.bind(null,n,i,t),[t]),i.getSnapshot!==e||a||he!==null&&he.memoizedState.tag&1){if(n.flags|=2048,aa(9,dh.bind(null,n,i,s,e),void 0,null),pe===null)throw Error(b(349));(Kn&30)!==0||lh(n,e,s)}return s}function lh(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=ne.updateQueue,e===null?(e={lastEffect:null,stores:null},ne.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function dh(t,e,n,i){e.value=n,e.getSnapshot=i,ch(e)&&fh(t)}function uh(t,e,n){return n(function(){ch(e)&&fh(t)})}function ch(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!xt(t,n)}catch{return!0}}function fh(t){var e=Vt(t,1);e!==null&&gt(e,t,1,-1)}function Dc(t){var e=Tt();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:t},e.queue=t,t=t.dispatch=H3.bind(null,ne,t),[e.memoizedState,t]}function aa(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=ne.updateQueue,e===null?(e={lastEffect:null,stores:null},ne.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function hh(){return st().memoizedState}function _r(t,e,n,i){var s=Tt();ne.flags|=t,s.memoizedState=aa(1|e,n,void 0,i===void 0?null:i)}function eo(t,e,n,i){var s=st();i=i===void 0?null:i;var a=void 0;if(ue!==null){var r=ue.memoizedState;if(a=r.destroy,i!==null&&ed(i,r.deps)){s.memoizedState=aa(e,n,a,i);return}}ne.flags|=t,s.memoizedState=aa(1|e,n,a,i)}function kc(t,e){return _r(8390656,8,t,e)}function id(t,e){return eo(2048,8,t,e)}function ph(t,e){return eo(4,2,t,e)}function mh(t,e){return eo(4,4,t,e)}function gh(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function xh(t,e,n){return n=n!=null?n.concat([t]):null,eo(4,4,gh.bind(null,e,t),n)}function sd(){}function yh(t,e){var n=st();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&ed(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function _h(t,e){var n=st();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&ed(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function vh(t,e,n){return(Kn&21)===0?(t.baseState&&(t.baseState=!1,Fe=!0),t.memoizedState=n):(xt(n,e)||(n=Lf(),ne.lanes|=n,Jn|=n,t.baseState=!0),e)}function O3(t,e){var n=Y;Y=n!==0&&4>n?n:4,t(!0);var i=Tl.transition;Tl.transition={};try{t(!1),e()}finally{Y=n,Tl.transition=i}}function Sh(){return st().memoizedState}function z3(t,e,n){var i=xn(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Mh(t))wh(e,n);else if(n=ih(t,e,n,i),n!==null){var s=Pe();gt(n,t,i,s),Ch(n,e,i)}}function H3(t,e,n){var i=xn(t),s={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Mh(t))wh(e,s);else{var a=t.alternate;if(t.lanes===0&&(a===null||a.lanes===0)&&(a=e.lastRenderedReducer,a!==null))try{var r=e.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,xt(o,r)){var l=e.interleaved;l===null?(s.next=s,$0(e)):(s.next=l.next,l.next=s),e.interleaved=s;return}}catch{}n=ih(t,e,s,i),n!==null&&(s=Pe(),gt(n,t,i,s),Ch(n,e,i))}}function Mh(t){var e=t.alternate;return t===ne||e!==null&&e===ne}function wh(t,e){zs=Hr=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Ch(t,e,n){if((n&4194240)!==0){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,U0(t,n)}}var Vr={readContext:it,useCallback:Me,useContext:Me,useEffect:Me,useImperativeHandle:Me,useInsertionEffect:Me,useLayoutEffect:Me,useMemo:Me,useReducer:Me,useRef:Me,useState:Me,useDebugValue:Me,useDeferredValue:Me,useTransition:Me,useMutableSource:Me,useSyncExternalStore:Me,useId:Me,unstable_isNewReconciler:!1},V3={readContext:it,useCallback:function(t,e){return Tt().memoizedState=[t,e===void 0?null:e],t},useContext:it,useEffect:kc,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,_r(4194308,4,gh.bind(null,e,t),n)},useLayoutEffect:function(t,e){return _r(4194308,4,t,e)},useInsertionEffect:function(t,e){return _r(4,2,t,e)},useMemo:function(t,e){var n=Tt();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Tt();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=z3.bind(null,ne,t),[i.memoizedState,t]},useRef:function(t){var e=Tt();return t={current:t},e.memoizedState=t},useState:Dc,useDebugValue:sd,useDeferredValue:function(t){return Tt().memoizedState=t},useTransition:function(){var t=Dc(!1),e=t[0];return t=O3.bind(null,t[1]),Tt().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=ne,s=Tt();if(Q){if(n===void 0)throw Error(b(407));n=n()}else{if(n=e(),pe===null)throw Error(b(349));(Kn&30)!==0||lh(i,e,n)}s.memoizedState=n;var a={value:n,getSnapshot:e};return s.queue=a,kc(uh.bind(null,i,a,t),[t]),i.flags|=2048,aa(9,dh.bind(null,i,a,n,e),void 0,null),n},useId:function(){var t=Tt(),e=pe.identifierPrefix;if(Q){var n=Bt,i=Nt;n=(i&~(1<<32-mt(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=ia++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=B3++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},G3={readContext:it,useCallback:yh,useContext:it,useEffect:id,useImperativeHandle:xh,useInsertionEffect:ph,useLayoutEffect:mh,useMemo:_h,useReducer:El,useRef:hh,useState:function(){return El(sa)},useDebugValue:sd,useDeferredValue:function(t){var e=st();return vh(e,ue.memoizedState,t)},useTransition:function(){var t=El(sa)[0],e=st().memoizedState;return[t,e]},useMutableSource:rh,useSyncExternalStore:oh,useId:Sh,unstable_isNewReconciler:!1},W3={readContext:it,useCallback:yh,useContext:it,useEffect:id,useImperativeHandle:xh,useInsertionEffect:ph,useLayoutEffect:mh,useMemo:_h,useReducer:bl,useRef:hh,useState:function(){return bl(sa)},useDebugValue:sd,useDeferredValue:function(t){var e=st();return ue===null?e.memoizedState=t:vh(e,ue.memoizedState,t)},useTransition:function(){var t=bl(sa)[0],e=st().memoizedState;return[t,e]},useMutableSource:rh,useSyncExternalStore:oh,useId:Sh,unstable_isNewReconciler:!1};function ft(t,e){if(t&&t.defaultProps){e=ie({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function c0(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:ie({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var to={isMounted:function(t){return(t=t._reactInternals)?ei(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Pe(),s=xn(t),a=Ot(i,s);a.payload=e,n!=null&&(a.callback=n),e=mn(t,a,s),e!==null&&(gt(e,t,s,i),xr(e,t,s))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Pe(),s=xn(t),a=Ot(i,s);a.tag=1,a.payload=e,n!=null&&(a.callback=n),e=mn(t,a,s),e!==null&&(gt(e,t,s,i),xr(e,t,s))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Pe(),i=xn(t),s=Ot(n,i);s.tag=2,e!=null&&(s.callback=e),e=mn(t,s,i),e!==null&&(gt(e,t,i,n),xr(e,t,i))}};function Uc(t,e,n,i,s,a,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,a,r):e.prototype&&e.prototype.isPureReactComponent?!Js(n,i)||!Js(s,a):!0}function Lh(t,e,n){var i=!1,s=vn,a=e.contextType;return typeof a=="object"&&a!==null?a=it(a):(s=Be(e)?Zn:Le.current,i=e.contextTypes,a=(i=i!=null)?zi(t,s):vn),e=new e(n,a),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=to,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=a),e}function Fc(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&to.enqueueReplaceState(e,e.state,null)}function f0(t,e,n,i){var s=t.stateNode;s.props=n,s.state=t.memoizedState,s.refs={},K0(t);var a=e.contextType;typeof a=="object"&&a!==null?s.context=it(a):(a=Be(e)?Zn:Le.current,s.context=zi(t,a)),s.state=t.memoizedState,a=e.getDerivedStateFromProps,typeof a=="function"&&(c0(t,e,a,n),s.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(e=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),e!==s.state&&to.enqueueReplaceState(s,s.state,null),Or(t,n,s,i),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308)}function Wi(t,e){try{var n="",i=e;do n+=v2(i),i=i.return;while(i);var s=n}catch(a){s=`
Error generating stack: `+a.message+`
`+a.stack}return{value:t,source:e,stack:s,digest:null}}function Pl(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function h0(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var q3=typeof WeakMap=="function"?WeakMap:Map;function Ih(t,e,n){n=Ot(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Wr||(Wr=!0,w0=i),h0(t,e)},n}function Ah(t,e,n){n=Ot(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var s=e.value;n.payload=function(){return i(s)},n.callback=function(){h0(t,e)}}var a=t.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(n.callback=function(){h0(t,e),typeof i!="function"&&(gn===null?gn=new Set([this]):gn.add(this));var r=e.stack;this.componentDidCatch(e.value,{componentStack:r!==null?r:""})}),n}function Nc(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new q3;var s=new Set;i.set(e,s)}else s=i.get(e),s===void 0&&(s=new Set,i.set(e,s));s.has(n)||(s.add(n),t=a9.bind(null,t,e,n),e.then(t,t))}function Bc(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Oc(t,e,n,i,s){return(t.mode&1)===0?(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Ot(-1,1),e.tag=2,mn(n,e,1))),n.lanes|=1),t):(t.flags|=65536,t.lanes=s,t)}var X3=Wt.ReactCurrentOwner,Fe=!1;function be(t,e,n,i){e.child=t===null?nh(e,null,n,i):Vi(e,t.child,n,i)}function zc(t,e,n,i,s){n=n.render;var a=e.ref;return Ni(e,s),i=td(t,e,n,i,a,s),n=nd(),t!==null&&!Fe?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,Gt(t,e,s)):(Q&&n&&G0(e),e.flags|=1,be(t,e,i,s),e.child)}function Hc(t,e,n,i,s){if(t===null){var a=n.type;return typeof a=="function"&&!fd(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=a,Th(t,e,a,i,s)):(t=wr(n.type,null,i,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t)}if(a=t.child,(t.lanes&s)===0){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:Js,n(r,i)&&t.ref===e.ref)return Gt(t,e,s)}return e.flags|=1,t=yn(a,i),t.ref=e.ref,t.return=e,e.child=t}function Th(t,e,n,i,s){if(t!==null){var a=t.memoizedProps;if(Js(a,i)&&t.ref===e.ref)if(Fe=!1,e.pendingProps=i=a,(t.lanes&s)!==0)(t.flags&131072)!==0&&(Fe=!0);else return e.lanes=t.lanes,Gt(t,e,s)}return p0(t,e,n,i,s)}function Eh(t,e,n){var i=e.pendingProps,s=i.children,a=t!==null?t.memoizedState:null;if(i.mode==="hidden")if((e.mode&1)===0)e.memoizedState={baseLanes:0,cachePool:null,transitions:null},$(Ri,Ge),Ge|=n;else{if((n&1073741824)===0)return t=a!==null?a.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,$(Ri,Ge),Ge|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=a!==null?a.baseLanes:n,$(Ri,Ge),Ge|=i}else a!==null?(i=a.baseLanes|n,e.memoizedState=null):i=n,$(Ri,Ge),Ge|=i;return be(t,e,s,n),e.child}function bh(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function p0(t,e,n,i,s){var a=Be(n)?Zn:Le.current;return a=zi(e,a),Ni(e,s),n=td(t,e,n,i,a,s),i=nd(),t!==null&&!Fe?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,Gt(t,e,s)):(Q&&i&&G0(e),e.flags|=1,be(t,e,n,s),e.child)}function Vc(t,e,n,i,s){if(Be(n)){var a=!0;kr(e)}else a=!1;if(Ni(e,s),e.stateNode===null)vr(t,e),Lh(e,n,i),f0(e,n,i,s),i=!0;else if(t===null){var r=e.stateNode,o=e.memoizedProps;r.props=o;var l=r.context,d=n.contextType;typeof d=="object"&&d!==null?d=it(d):(d=Be(n)?Zn:Le.current,d=zi(e,d));var u=n.getDerivedStateFromProps,c=typeof u=="function"||typeof r.getSnapshotBeforeUpdate=="function";c||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(o!==i||l!==d)&&Fc(e,r,i,d),rn=!1;var f=e.memoizedState;r.state=f,Or(e,i,r,s),l=e.memoizedState,o!==i||f!==l||Ne.current||rn?(typeof u=="function"&&(c0(e,n,u,i),l=e.memoizedState),(o=rn||Uc(e,n,o,i,f,l,d))?(c||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(e.flags|=4194308)):(typeof r.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),r.props=i,r.state=l,r.context=d,i=o):(typeof r.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{r=e.stateNode,sh(t,e),o=e.memoizedProps,d=e.type===e.elementType?o:ft(e.type,o),r.props=d,c=e.pendingProps,f=r.context,l=n.contextType,typeof l=="object"&&l!==null?l=it(l):(l=Be(n)?Zn:Le.current,l=zi(e,l));var h=n.getDerivedStateFromProps;(u=typeof h=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(o!==c||f!==l)&&Fc(e,r,i,l),rn=!1,f=e.memoizedState,r.state=f,Or(e,i,r,s);var m=e.memoizedState;o!==c||f!==m||Ne.current||rn?(typeof h=="function"&&(c0(e,n,h,i),m=e.memoizedState),(d=rn||Uc(e,n,d,i,f,m,l)||!1)?(u||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(i,m,l),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(i,m,l)),typeof r.componentDidUpdate=="function"&&(e.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof r.componentDidUpdate!="function"||o===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),r.props=i,r.state=m,r.context=l,i=d):(typeof r.componentDidUpdate!="function"||o===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),i=!1)}return m0(t,e,n,i,a,s)}function m0(t,e,n,i,s,a){bh(t,e);var r=(e.flags&128)!==0;if(!i&&!r)return s&&Ac(e,n,!1),Gt(t,e,a);i=e.stateNode,X3.current=e;var o=r&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&r?(e.child=Vi(e,t.child,null,a),e.child=Vi(e,null,o,a)):be(t,e,o,a),e.memoizedState=i.state,s&&Ac(e,n,!0),e.child}function Ph(t){var e=t.stateNode;e.pendingContext?Ic(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Ic(t,e.context,!1),J0(t,e.containerInfo)}function Gc(t,e,n,i,s){return Hi(),q0(s),e.flags|=256,be(t,e,n,i),e.child}var g0={dehydrated:null,treeContext:null,retryLane:0};function x0(t){return{baseLanes:t,cachePool:null,transitions:null}}function Rh(t,e,n){var i=e.pendingProps,s=te.current,a=!1,r=(e.flags&128)!==0,o;if((o=r)||(o=t!==null&&t.memoizedState===null?!1:(s&2)!==0),o?(a=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(s|=1),$(te,s&1),t===null)return d0(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((e.mode&1)===0?e.lanes=1:t.data==="$!"?e.lanes=8:e.lanes=1073741824,null):(r=i.children,t=i.fallback,a?(i=e.mode,a=e.child,r={mode:"hidden",children:r},(i&1)===0&&a!==null?(a.childLanes=0,a.pendingProps=r):a=so(r,i,0,null),t=Yn(t,i,n,null),a.return=e,t.return=e,a.sibling=t,e.child=a,e.child.memoizedState=x0(n),e.memoizedState=g0,t):ad(e,r));if(s=t.memoizedState,s!==null&&(o=s.dehydrated,o!==null))return Y3(t,e,r,i,o,s,n);if(a){a=i.fallback,r=e.mode,s=t.child,o=s.sibling;var l={mode:"hidden",children:i.children};return(r&1)===0&&e.child!==s?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=yn(s,l),i.subtreeFlags=s.subtreeFlags&14680064),o!==null?a=yn(o,a):(a=Yn(a,r,n,null),a.flags|=2),a.return=e,i.return=e,i.sibling=a,e.child=i,i=a,a=e.child,r=t.child.memoizedState,r=r===null?x0(n):{baseLanes:r.baseLanes|n,cachePool:null,transitions:r.transitions},a.memoizedState=r,a.childLanes=t.childLanes&~n,e.memoizedState=g0,i}return a=t.child,t=a.sibling,i=yn(a,{mode:"visible",children:i.children}),(e.mode&1)===0&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function ad(t,e){return e=so({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function cr(t,e,n,i){return i!==null&&q0(i),Vi(e,t.child,null,n),t=ad(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Y3(t,e,n,i,s,a,r){if(n)return e.flags&256?(e.flags&=-257,i=Pl(Error(b(422))),cr(t,e,r,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(a=i.fallback,s=e.mode,i=so({mode:"visible",children:i.children},s,0,null),a=Yn(a,s,r,null),a.flags|=2,i.return=e,a.return=e,i.sibling=a,e.child=i,(e.mode&1)!==0&&Vi(e,t.child,null,r),e.child.memoizedState=x0(r),e.memoizedState=g0,a);if((e.mode&1)===0)return cr(t,e,r,null);if(s.data==="$!"){if(i=s.nextSibling&&s.nextSibling.dataset,i)var o=i.dgst;return i=o,a=Error(b(419)),i=Pl(a,i,void 0),cr(t,e,r,i)}if(o=(r&t.childLanes)!==0,Fe||o){if(i=pe,i!==null){switch(r&-r){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=(s&(i.suspendedLanes|r))!==0?0:s,s!==0&&s!==a.retryLane&&(a.retryLane=s,Vt(t,s),gt(i,t,s,-1))}return cd(),i=Pl(Error(b(421))),cr(t,e,r,i)}return s.data==="$?"?(e.flags|=128,e.child=t.child,e=r9.bind(null,t),s._reactRetry=e,null):(t=a.treeContext,We=pn(s.nextSibling),qe=e,Q=!0,pt=null,t!==null&&(Qe[et++]=Nt,Qe[et++]=Bt,Qe[et++]=$n,Nt=t.id,Bt=t.overflow,$n=e),e=ad(e,i.children),e.flags|=4096,e)}function Wc(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),u0(t.return,e,n)}function Rl(t,e,n,i,s){var a=t.memoizedState;a===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s}:(a.isBackwards=e,a.rendering=null,a.renderingStartTime=0,a.last=i,a.tail=n,a.tailMode=s)}function Dh(t,e,n){var i=e.pendingProps,s=i.revealOrder,a=i.tail;if(be(t,e,i.children,n),i=te.current,(i&2)!==0)i=i&1|2,e.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Wc(t,n,e);else if(t.tag===19)Wc(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if($(te,i),(e.mode&1)===0)e.memoizedState=null;else switch(s){case"forwards":for(n=e.child,s=null;n!==null;)t=n.alternate,t!==null&&zr(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),Rl(e,!1,s,n,a);break;case"backwards":for(n=null,s=e.child,e.child=null;s!==null;){if(t=s.alternate,t!==null&&zr(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}Rl(e,!0,n,null,a);break;case"together":Rl(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function vr(t,e){(e.mode&1)===0&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Gt(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Jn|=e.lanes,(n&e.childLanes)===0)return null;if(t!==null&&e.child!==t.child)throw Error(b(153));if(e.child!==null){for(t=e.child,n=yn(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=yn(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function Z3(t,e,n){switch(e.tag){case 3:Ph(e),Hi();break;case 5:ah(e);break;case 1:Be(e.type)&&kr(e);break;case 4:J0(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,s=e.memoizedProps.value;$(Nr,i._currentValue),i._currentValue=s;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?($(te,te.current&1),e.flags|=128,null):(n&e.child.childLanes)!==0?Rh(t,e,n):($(te,te.current&1),t=Gt(t,e,n),t!==null?t.sibling:null);$(te,te.current&1);break;case 19:if(i=(n&e.childLanes)!==0,(t.flags&128)!==0){if(i)return Dh(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),$(te,te.current),i)break;return null;case 22:case 23:return e.lanes=0,Eh(t,e,n)}return Gt(t,e,n)}var kh,y0,Uh,Fh;kh=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};y0=function(){};Uh=function(t,e,n,i){var s=t.memoizedProps;if(s!==i){t=e.stateNode,qn(Pt.current);var a=null;switch(n){case"input":s=zl(t,s),i=zl(t,i),a=[];break;case"select":s=ie({},s,{value:void 0}),i=ie({},i,{value:void 0}),a=[];break;case"textarea":s=Gl(t,s),i=Gl(t,i),a=[];break;default:typeof s.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Rr)}ql(n,i);var r;n=null;for(d in s)if(!i.hasOwnProperty(d)&&s.hasOwnProperty(d)&&s[d]!=null)if(d==="style"){var o=s[d];for(r in o)o.hasOwnProperty(r)&&(n||(n={}),n[r]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(Ws.hasOwnProperty(d)?a||(a=[]):(a=a||[]).push(d,null));for(d in i){var l=i[d];if(o=s?.[d],i.hasOwnProperty(d)&&l!==o&&(l!=null||o!=null))if(d==="style")if(o){for(r in o)!o.hasOwnProperty(r)||l&&l.hasOwnProperty(r)||(n||(n={}),n[r]="");for(r in l)l.hasOwnProperty(r)&&o[r]!==l[r]&&(n||(n={}),n[r]=l[r])}else n||(a||(a=[]),a.push(d,n)),n=l;else d==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(a=a||[]).push(d,l)):d==="children"?typeof l!="string"&&typeof l!="number"||(a=a||[]).push(d,""+l):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(Ws.hasOwnProperty(d)?(l!=null&&d==="onScroll"&&K("scroll",t),a||o===l||(a=[])):(a=a||[]).push(d,l))}n&&(a=a||[]).push("style",n);var d=a;(e.updateQueue=d)&&(e.flags|=4)}};Fh=function(t,e,n,i){n!==i&&(e.flags|=4)};function Ts(t,e){if(!Q)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function we(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&14680064,i|=s.flags&14680064,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function $3(t,e,n){var i=e.pendingProps;switch(W0(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return we(e),null;case 1:return Be(e.type)&&Dr(),we(e),null;case 3:return i=e.stateNode,Gi(),J(Ne),J(Le),Q0(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(dr(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,pt!==null&&(I0(pt),pt=null))),y0(t,e),we(e),null;case 5:j0(e);var s=qn(na.current);if(n=e.type,t!==null&&e.stateNode!=null)Uh(t,e,n,i,s),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(b(166));return we(e),null}if(t=qn(Pt.current),dr(e)){i=e.stateNode,n=e.type;var a=e.memoizedProps;switch(i[Et]=e,i[ea]=a,t=(e.mode&1)!==0,n){case"dialog":K("cancel",i),K("close",i);break;case"iframe":case"object":case"embed":K("load",i);break;case"video":case"audio":for(s=0;s<ks.length;s++)K(ks[s],i);break;case"source":K("error",i);break;case"img":case"image":case"link":K("error",i),K("load",i);break;case"details":K("toggle",i);break;case"input":ju(i,a),K("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!a.multiple},K("invalid",i);break;case"textarea":ec(i,a),K("invalid",i)}ql(n,a),s=null;for(var r in a)if(a.hasOwnProperty(r)){var o=a[r];r==="children"?typeof o=="string"?i.textContent!==o&&(a.suppressHydrationWarning!==!0&&lr(i.textContent,o,t),s=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(a.suppressHydrationWarning!==!0&&lr(i.textContent,o,t),s=["children",""+o]):Ws.hasOwnProperty(r)&&o!=null&&r==="onScroll"&&K("scroll",i)}switch(n){case"input":Ka(i),Qu(i,a,!0);break;case"textarea":Ka(i),tc(i);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(i.onclick=Rr)}i=s,e.updateQueue=i,i!==null&&(e.flags|=4)}else{r=s.nodeType===9?s:s.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=uf(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=r.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=r.createElement(n,{is:i.is}):(t=r.createElement(n),n==="select"&&(r=t,i.multiple?r.multiple=!0:i.size&&(r.size=i.size))):t=r.createElementNS(t,n),t[Et]=e,t[ea]=i,kh(t,e,!1,!1),e.stateNode=t;e:{switch(r=Xl(n,i),n){case"dialog":K("cancel",t),K("close",t),s=i;break;case"iframe":case"object":case"embed":K("load",t),s=i;break;case"video":case"audio":for(s=0;s<ks.length;s++)K(ks[s],t);s=i;break;case"source":K("error",t),s=i;break;case"img":case"image":case"link":K("error",t),K("load",t),s=i;break;case"details":K("toggle",t),s=i;break;case"input":ju(t,i),s=zl(t,i),K("invalid",t);break;case"option":s=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},s=ie({},i,{value:void 0}),K("invalid",t);break;case"textarea":ec(t,i),s=Gl(t,i),K("invalid",t);break;default:s=i}ql(n,s),o=s;for(a in o)if(o.hasOwnProperty(a)){var l=o[a];a==="style"?hf(t,l):a==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&cf(t,l)):a==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&qs(t,l):typeof l=="number"&&qs(t,""+l):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(Ws.hasOwnProperty(a)?l!=null&&a==="onScroll"&&K("scroll",t):l!=null&&E0(t,a,l,r))}switch(n){case"input":Ka(t),Qu(t,i,!1);break;case"textarea":Ka(t),tc(t);break;case"option":i.value!=null&&t.setAttribute("value",""+_n(i.value));break;case"select":t.multiple=!!i.multiple,a=i.value,a!=null?Di(t,!!i.multiple,a,!1):i.defaultValue!=null&&Di(t,!!i.multiple,i.defaultValue,!0);break;default:typeof s.onClick=="function"&&(t.onclick=Rr)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return we(e),null;case 6:if(t&&e.stateNode!=null)Fh(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(b(166));if(n=qn(na.current),qn(Pt.current),dr(e)){if(i=e.stateNode,n=e.memoizedProps,i[Et]=e,(a=i.nodeValue!==n)&&(t=qe,t!==null))switch(t.tag){case 3:lr(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&lr(i.nodeValue,n,(t.mode&1)!==0)}a&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Et]=e,e.stateNode=i}return we(e),null;case 13:if(J(te),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Q&&We!==null&&(e.mode&1)!==0&&(e.flags&128)===0)eh(),Hi(),e.flags|=98560,a=!1;else if(a=dr(e),i!==null&&i.dehydrated!==null){if(t===null){if(!a)throw Error(b(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(b(317));a[Et]=e}else Hi(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;we(e),a=!1}else pt!==null&&(I0(pt),pt=null),a=!0;if(!a)return e.flags&65536?e:null}return(e.flags&128)!==0?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,(e.mode&1)!==0&&(t===null||(te.current&1)!==0?ce===0&&(ce=3):cd())),e.updateQueue!==null&&(e.flags|=4),we(e),null);case 4:return Gi(),y0(t,e),t===null&&js(e.stateNode.containerInfo),we(e),null;case 10:return Z0(e.type._context),we(e),null;case 17:return Be(e.type)&&Dr(),we(e),null;case 19:if(J(te),a=e.memoizedState,a===null)return we(e),null;if(i=(e.flags&128)!==0,r=a.rendering,r===null)if(i)Ts(a,!1);else{if(ce!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(r=zr(t),r!==null){for(e.flags|=128,Ts(a,!1),i=r.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)a=n,t=i,a.flags&=14680066,r=a.alternate,r===null?(a.childLanes=0,a.lanes=t,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=r.childLanes,a.lanes=r.lanes,a.child=r.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=r.memoizedProps,a.memoizedState=r.memoizedState,a.updateQueue=r.updateQueue,a.type=r.type,t=r.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return $(te,te.current&1|2),e.child}t=t.sibling}a.tail!==null&&ae()>qi&&(e.flags|=128,i=!0,Ts(a,!1),e.lanes=4194304)}else{if(!i)if(t=zr(r),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Ts(a,!0),a.tail===null&&a.tailMode==="hidden"&&!r.alternate&&!Q)return we(e),null}else 2*ae()-a.renderingStartTime>qi&&n!==1073741824&&(e.flags|=128,i=!0,Ts(a,!1),e.lanes=4194304);a.isBackwards?(r.sibling=e.child,e.child=r):(n=a.last,n!==null?n.sibling=r:e.child=r,a.last=r)}return a.tail!==null?(e=a.tail,a.rendering=e,a.tail=e.sibling,a.renderingStartTime=ae(),e.sibling=null,n=te.current,$(te,i?n&1|2:n&1),e):(we(e),null);case 22:case 23:return ud(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&(e.mode&1)!==0?(Ge&1073741824)!==0&&(we(e),e.subtreeFlags&6&&(e.flags|=8192)):we(e),null;case 24:return null;case 25:return null}throw Error(b(156,e.tag))}function K3(t,e){switch(W0(e),e.tag){case 1:return Be(e.type)&&Dr(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Gi(),J(Ne),J(Le),Q0(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 5:return j0(e),null;case 13:if(J(te),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(b(340));Hi()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return J(te),null;case 4:return Gi(),null;case 10:return Z0(e.type._context),null;case 22:case 23:return ud(),null;case 24:return null;default:return null}}var fr=!1,Ce=!1,J3=typeof WeakSet=="function"?WeakSet:Set,k=null;function Pi(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){se(t,e,i)}else n.current=null}function _0(t,e,n){try{n()}catch(i){se(t,e,i)}}var qc=!1;function j3(t,e){if(n0=Er,t=Hf(),V0(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,a=i.focusNode;i=i.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break e}var r=0,o=-1,l=-1,d=0,u=0,c=t,f=null;t:for(;;){for(var h;c!==n||s!==0&&c.nodeType!==3||(o=r+s),c!==a||i!==0&&c.nodeType!==3||(l=r+i),c.nodeType===3&&(r+=c.nodeValue.length),(h=c.firstChild)!==null;)f=c,c=h;for(;;){if(c===t)break t;if(f===n&&++d===s&&(o=r),f===a&&++u===i&&(l=r),(h=c.nextSibling)!==null)break;c=f,f=c.parentNode}c=h}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(i0={focusedElem:t,selectionRange:n},Er=!1,k=e;k!==null;)if(e=k,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,k=t;else for(;k!==null;){e=k;try{var m=e.alternate;if((e.flags&1024)!==0)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var _=m.memoizedProps,M=m.memoizedState,p=e.stateNode,g=p.getSnapshotBeforeUpdate(e.elementType===e.type?_:ft(e.type,_),M);p.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(b(163))}}catch(S){se(e,e.return,S)}if(t=e.sibling,t!==null){t.return=e.return,k=t;break}k=e.return}return m=qc,qc=!1,m}function Hs(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var s=i=i.next;do{if((s.tag&t)===t){var a=s.destroy;s.destroy=void 0,a!==void 0&&_0(e,n,a)}s=s.next}while(s!==i)}}function no(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function v0(t){var e=t.ref;if(e!==null){var n=t.stateNode;t.tag,t=n,typeof e=="function"?e(t):e.current=t}}function Nh(t){var e=t.alternate;e!==null&&(t.alternate=null,Nh(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Et],delete e[ea],delete e[r0],delete e[k3],delete e[U3])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Bh(t){return t.tag===5||t.tag===3||t.tag===4}function Xc(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Bh(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function S0(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Rr));else if(i!==4&&(t=t.child,t!==null))for(S0(t,e,n),t=t.sibling;t!==null;)S0(t,e,n),t=t.sibling}function M0(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(M0(t,e,n),t=t.sibling;t!==null;)M0(t,e,n),t=t.sibling}var ge=null,ht=!1;function sn(t,e,n){for(n=n.child;n!==null;)Oh(t,e,n),n=n.sibling}function Oh(t,e,n){if(bt&&typeof bt.onCommitFiberUnmount=="function")try{bt.onCommitFiberUnmount(Zr,n)}catch{}switch(n.tag){case 5:Ce||Pi(n,e);case 6:var i=ge,s=ht;ge=null,sn(t,e,n),ge=i,ht=s,ge!==null&&(ht?(t=ge,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):ge.removeChild(n.stateNode));break;case 18:ge!==null&&(ht?(t=ge,n=n.stateNode,t.nodeType===8?Ll(t.parentNode,n):t.nodeType===1&&Ll(t,n),$s(t)):Ll(ge,n.stateNode));break;case 4:i=ge,s=ht,ge=n.stateNode.containerInfo,ht=!0,sn(t,e,n),ge=i,ht=s;break;case 0:case 11:case 14:case 15:if(!Ce&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){s=i=i.next;do{var a=s,r=a.destroy;a=a.tag,r!==void 0&&((a&2)!==0||(a&4)!==0)&&_0(n,e,r),s=s.next}while(s!==i)}sn(t,e,n);break;case 1:if(!Ce&&(Pi(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){se(n,e,o)}sn(t,e,n);break;case 21:sn(t,e,n);break;case 22:n.mode&1?(Ce=(i=Ce)||n.memoizedState!==null,sn(t,e,n),Ce=i):sn(t,e,n);break;default:sn(t,e,n)}}function Yc(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new J3),e.forEach(function(i){var s=o9.bind(null,t,i);n.has(i)||(n.add(i),i.then(s,s))})}}function ct(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];try{var a=t,r=e,o=r;e:for(;o!==null;){switch(o.tag){case 5:ge=o.stateNode,ht=!1;break e;case 3:ge=o.stateNode.containerInfo,ht=!0;break e;case 4:ge=o.stateNode.containerInfo,ht=!0;break e}o=o.return}if(ge===null)throw Error(b(160));Oh(a,r,s),ge=null,ht=!1;var l=s.alternate;l!==null&&(l.return=null),s.return=null}catch(d){se(s,e,d)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)zh(e,t),e=e.sibling}function zh(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ct(e,t),At(t),i&4){try{Hs(3,t,t.return),no(3,t)}catch(_){se(t,t.return,_)}try{Hs(5,t,t.return)}catch(_){se(t,t.return,_)}}break;case 1:ct(e,t),At(t),i&512&&n!==null&&Pi(n,n.return);break;case 5:if(ct(e,t),At(t),i&512&&n!==null&&Pi(n,n.return),t.flags&32){var s=t.stateNode;try{qs(s,"")}catch(_){se(t,t.return,_)}}if(i&4&&(s=t.stateNode,s!=null)){var a=t.memoizedProps,r=n!==null?n.memoizedProps:a,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&a.type==="radio"&&a.name!=null&&lf(s,a),Xl(o,r);var d=Xl(o,a);for(r=0;r<l.length;r+=2){var u=l[r],c=l[r+1];u==="style"?hf(s,c):u==="dangerouslySetInnerHTML"?cf(s,c):u==="children"?qs(s,c):E0(s,u,c,d)}switch(o){case"input":Hl(s,a);break;case"textarea":df(s,a);break;case"select":var f=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!a.multiple;var h=a.value;h!=null?Di(s,!!a.multiple,h,!1):f!==!!a.multiple&&(a.defaultValue!=null?Di(s,!!a.multiple,a.defaultValue,!0):Di(s,!!a.multiple,a.multiple?[]:"",!1))}s[ea]=a}catch(_){se(t,t.return,_)}}break;case 6:if(ct(e,t),At(t),i&4){if(t.stateNode===null)throw Error(b(162));s=t.stateNode,a=t.memoizedProps;try{s.nodeValue=a}catch(_){se(t,t.return,_)}}break;case 3:if(ct(e,t),At(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{$s(e.containerInfo)}catch(_){se(t,t.return,_)}break;case 4:ct(e,t),At(t);break;case 13:ct(e,t),At(t),s=t.child,s.flags&8192&&(a=s.memoizedState!==null,s.stateNode.isHidden=a,!a||s.alternate!==null&&s.alternate.memoizedState!==null||(ld=ae())),i&4&&Yc(t);break;case 22:if(u=n!==null&&n.memoizedState!==null,t.mode&1?(Ce=(d=Ce)||u,ct(e,t),Ce=d):ct(e,t),At(t),i&8192){if(d=t.memoizedState!==null,(t.stateNode.isHidden=d)&&!u&&(t.mode&1)!==0)for(k=t,u=t.child;u!==null;){for(c=k=u;k!==null;){switch(f=k,h=f.child,f.tag){case 0:case 11:case 14:case 15:Hs(4,f,f.return);break;case 1:Pi(f,f.return);var m=f.stateNode;if(typeof m.componentWillUnmount=="function"){i=f,n=f.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(_){se(i,n,_)}}break;case 5:Pi(f,f.return);break;case 22:if(f.memoizedState!==null){$c(c);continue}}h!==null?(h.return=f,k=h):$c(c)}u=u.sibling}e:for(u=null,c=t;;){if(c.tag===5){if(u===null){u=c;try{s=c.stateNode,d?(a=s.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(o=c.stateNode,l=c.memoizedProps.style,r=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=ff("display",r))}catch(_){se(t,t.return,_)}}}else if(c.tag===6){if(u===null)try{c.stateNode.nodeValue=d?"":c.memoizedProps}catch(_){se(t,t.return,_)}}else if((c.tag!==22&&c.tag!==23||c.memoizedState===null||c===t)&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===t)break e;for(;c.sibling===null;){if(c.return===null||c.return===t)break e;u===c&&(u=null),c=c.return}u===c&&(u=null),c.sibling.return=c.return,c=c.sibling}}break;case 19:ct(e,t),At(t),i&4&&Yc(t);break;case 21:break;default:ct(e,t),At(t)}}function At(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Bh(n)){var i=n;break e}n=n.return}throw Error(b(160))}switch(i.tag){case 5:var s=i.stateNode;i.flags&32&&(qs(s,""),i.flags&=-33);var a=Xc(t);M0(t,a,s);break;case 3:case 4:var r=i.stateNode.containerInfo,o=Xc(t);S0(t,o,r);break;default:throw Error(b(161))}}catch(l){se(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Q3(t,e,n){k=t,Hh(t,e,n)}function Hh(t,e,n){for(var i=(t.mode&1)!==0;k!==null;){var s=k,a=s.child;if(s.tag===22&&i){var r=s.memoizedState!==null||fr;if(!r){var o=s.alternate,l=o!==null&&o.memoizedState!==null||Ce;o=fr;var d=Ce;if(fr=r,(Ce=l)&&!d)for(k=s;k!==null;)r=k,l=r.child,r.tag===22&&r.memoizedState!==null?Kc(s):l!==null?(l.return=r,k=l):Kc(s);for(;a!==null;)k=a,Hh(a,e,n),a=a.sibling;k=s,fr=o,Ce=d}Zc(t,e,n)}else(s.subtreeFlags&8772)!==0&&a!==null?(a.return=s,k=a):Zc(t,e,n)}}function Zc(t){for(;k!==null;){var e=k;if((e.flags&8772)!==0){var n=e.alternate;try{if((e.flags&8772)!==0)switch(e.tag){case 0:case 11:case 15:Ce||no(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Ce)if(n===null)i.componentDidMount();else{var s=e.elementType===e.type?n.memoizedProps:ft(e.type,n.memoizedProps);i.componentDidUpdate(s,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var a=e.updateQueue;a!==null&&Rc(e,a,i);break;case 3:var r=e.updateQueue;if(r!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Rc(e,r,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var d=e.alternate;if(d!==null){var u=d.memoizedState;if(u!==null){var c=u.dehydrated;c!==null&&$s(c)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(b(163))}Ce||e.flags&512&&v0(e)}catch(f){se(e,e.return,f)}}if(e===t){k=null;break}if(n=e.sibling,n!==null){n.return=e.return,k=n;break}k=e.return}}function $c(t){for(;k!==null;){var e=k;if(e===t){k=null;break}var n=e.sibling;if(n!==null){n.return=e.return,k=n;break}k=e.return}}function Kc(t){for(;k!==null;){var e=k;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{no(4,e)}catch(l){se(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var s=e.return;try{i.componentDidMount()}catch(l){se(e,s,l)}}var a=e.return;try{v0(e)}catch(l){se(e,a,l)}break;case 5:var r=e.return;try{v0(e)}catch(l){se(e,r,l)}}}catch(l){se(e,e.return,l)}if(e===t){k=null;break}var o=e.sibling;if(o!==null){o.return=e.return,k=o;break}k=e.return}}var e9=Math.ceil,Gr=Wt.ReactCurrentDispatcher,rd=Wt.ReactCurrentOwner,nt=Wt.ReactCurrentBatchConfig,q=0,pe=null,re=null,xe=0,Ge=0,Ri=Mn(0),ce=0,ra=null,Jn=0,io=0,od=0,Vs=null,Ue=null,ld=0,qi=1/0,Ut=null,Wr=!1,w0=null,gn=null,hr=!1,un=null,qr=0,Gs=0,C0=null,Sr=-1,Mr=0;function Pe(){return(q&6)!==0?ae():Sr!==-1?Sr:Sr=ae()}function xn(t){return(t.mode&1)===0?1:(q&2)!==0&&xe!==0?xe&-xe:N3.transition!==null?(Mr===0&&(Mr=Lf()),Mr):(t=Y,t!==0||(t=window.event,t=t===void 0?16:Rf(t.type)),t)}function gt(t,e,n,i){if(50<Gs)throw Gs=0,C0=null,Error(b(185));oa(t,n,i),((q&2)===0||t!==pe)&&(t===pe&&((q&2)===0&&(io|=n),ce===4&&ln(t,xe)),Oe(t,i),n===1&&q===0&&(e.mode&1)===0&&(qi=ae()+500,Qr&&wn()))}function Oe(t,e){var n=t.callbackNode;O2(t,e);var i=Tr(t,t===pe?xe:0);if(i===0)n!==null&&sc(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&sc(n),e===1)t.tag===0?F3(Jc.bind(null,t)):Jf(Jc.bind(null,t)),R3(function(){(q&6)===0&&wn()}),n=null;else{switch(If(i)){case 1:n=k0;break;case 4:n=wf;break;case 16:n=Ar;break;case 536870912:n=Cf;break;default:n=Ar}n=$h(n,Vh.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function Vh(t,e){if(Sr=-1,Mr=0,(q&6)!==0)throw Error(b(327));var n=t.callbackNode;if(Bi()&&t.callbackNode!==n)return null;var i=Tr(t,t===pe?xe:0);if(i===0)return null;if((i&30)!==0||(i&t.expiredLanes)!==0||e)e=Xr(t,i);else{e=i;var s=q;q|=2;var a=Wh();(pe!==t||xe!==e)&&(Ut=null,qi=ae()+500,Xn(t,e));do try{i9();break}catch(o){Gh(t,o)}while(!0);Y0(),Gr.current=a,q=s,re!==null?e=0:(pe=null,xe=0,e=ce)}if(e!==0){if(e===2&&(s=Jl(t),s!==0&&(i=s,e=L0(t,s))),e===1)throw n=ra,Xn(t,0),ln(t,i),Oe(t,ae()),n;if(e===6)ln(t,i);else{if(s=t.current.alternate,(i&30)===0&&!t9(s)&&(e=Xr(t,i),e===2&&(a=Jl(t),a!==0&&(i=a,e=L0(t,a))),e===1))throw n=ra,Xn(t,0),ln(t,i),Oe(t,ae()),n;switch(t.finishedWork=s,t.finishedLanes=i,e){case 0:case 1:throw Error(b(345));case 2:Vn(t,Ue,Ut);break;case 3:if(ln(t,i),(i&130023424)===i&&(e=ld+500-ae(),10<e)){if(Tr(t,0)!==0)break;if(s=t.suspendedLanes,(s&i)!==i){Pe(),t.pingedLanes|=t.suspendedLanes&s;break}t.timeoutHandle=a0(Vn.bind(null,t,Ue,Ut),e);break}Vn(t,Ue,Ut);break;case 4:if(ln(t,i),(i&4194240)===i)break;for(e=t.eventTimes,s=-1;0<i;){var r=31-mt(i);a=1<<r,r=e[r],r>s&&(s=r),i&=~a}if(i=s,i=ae()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*e9(i/1960))-i,10<i){t.timeoutHandle=a0(Vn.bind(null,t,Ue,Ut),i);break}Vn(t,Ue,Ut);break;case 5:Vn(t,Ue,Ut);break;default:throw Error(b(329))}}}return Oe(t,ae()),t.callbackNode===n?Vh.bind(null,t):null}function L0(t,e){var n=Vs;return t.current.memoizedState.isDehydrated&&(Xn(t,e).flags|=256),t=Xr(t,e),t!==2&&(e=Ue,Ue=n,e!==null&&I0(e)),t}function I0(t){Ue===null?Ue=t:Ue.push.apply(Ue,t)}function t9(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!xt(a(),s))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function ln(t,e){for(e&=~od,e&=~io,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-mt(e),i=1<<n;t[n]=-1,e&=~i}}function Jc(t){if((q&6)!==0)throw Error(b(327));Bi();var e=Tr(t,0);if((e&1)===0)return Oe(t,ae()),null;var n=Xr(t,e);if(t.tag!==0&&n===2){var i=Jl(t);i!==0&&(e=i,n=L0(t,i))}if(n===1)throw n=ra,Xn(t,0),ln(t,e),Oe(t,ae()),n;if(n===6)throw Error(b(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Vn(t,Ue,Ut),Oe(t,ae()),null}function dd(t,e){var n=q;q|=1;try{return t(e)}finally{q=n,q===0&&(qi=ae()+500,Qr&&wn())}}function jn(t){un!==null&&un.tag===0&&(q&6)===0&&Bi();var e=q;q|=1;var n=nt.transition,i=Y;try{if(nt.transition=null,Y=1,t)return t()}finally{Y=i,nt.transition=n,q=e,(q&6)===0&&wn()}}function ud(){Ge=Ri.current,J(Ri)}function Xn(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,P3(n)),re!==null)for(n=re.return;n!==null;){var i=n;switch(W0(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Dr();break;case 3:Gi(),J(Ne),J(Le),Q0();break;case 5:j0(i);break;case 4:Gi();break;case 13:J(te);break;case 19:J(te);break;case 10:Z0(i.type._context);break;case 22:case 23:ud()}n=n.return}if(pe=t,re=t=yn(t.current,null),xe=Ge=e,ce=0,ra=null,od=io=Jn=0,Ue=Vs=null,Wn!==null){for(e=0;e<Wn.length;e++)if(n=Wn[e],i=n.interleaved,i!==null){n.interleaved=null;var s=i.next,a=n.pending;if(a!==null){var r=a.next;a.next=s,i.next=r}n.pending=i}Wn=null}return t}function Gh(t,e){do{var n=re;try{if(Y0(),yr.current=Vr,Hr){for(var i=ne.memoizedState;i!==null;){var s=i.queue;s!==null&&(s.pending=null),i=i.next}Hr=!1}if(Kn=0,he=ue=ne=null,zs=!1,ia=0,rd.current=null,n===null||n.return===null){ce=1,ra=e,re=null;break}e:{var a=t,r=n.return,o=n,l=e;if(e=xe,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var d=l,u=o,c=u.tag;if((u.mode&1)===0&&(c===0||c===11||c===15)){var f=u.alternate;f?(u.updateQueue=f.updateQueue,u.memoizedState=f.memoizedState,u.lanes=f.lanes):(u.updateQueue=null,u.memoizedState=null)}var h=Bc(r);if(h!==null){h.flags&=-257,Oc(h,r,o,a,e),h.mode&1&&Nc(a,d,e),e=h,l=d;var m=e.updateQueue;if(m===null){var _=new Set;_.add(l),e.updateQueue=_}else m.add(l);break e}else{if((e&1)===0){Nc(a,d,e),cd();break e}l=Error(b(426))}}else if(Q&&o.mode&1){var M=Bc(r);if(M!==null){(M.flags&65536)===0&&(M.flags|=256),Oc(M,r,o,a,e),q0(Wi(l,o));break e}}a=l=Wi(l,o),ce!==4&&(ce=2),Vs===null?Vs=[a]:Vs.push(a),a=r;do{switch(a.tag){case 3:a.flags|=65536,e&=-e,a.lanes|=e;var p=Ih(a,l,e);Pc(a,p);break e;case 1:o=l;var g=a.type,y=a.stateNode;if((a.flags&128)===0&&(typeof g.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(gn===null||!gn.has(y)))){a.flags|=65536,e&=-e,a.lanes|=e;var S=Ah(a,o,e);Pc(a,S);break e}}a=a.return}while(a!==null)}Xh(n)}catch(w){e=w,re===n&&n!==null&&(re=n=n.return);continue}break}while(!0)}function Wh(){var t=Gr.current;return Gr.current=Vr,t===null?Vr:t}function cd(){(ce===0||ce===3||ce===2)&&(ce=4),pe===null||(Jn&268435455)===0&&(io&268435455)===0||ln(pe,xe)}function Xr(t,e){var n=q;q|=2;var i=Wh();(pe!==t||xe!==e)&&(Ut=null,Xn(t,e));do try{n9();break}catch(s){Gh(t,s)}while(!0);if(Y0(),q=n,Gr.current=i,re!==null)throw Error(b(261));return pe=null,xe=0,ce}function n9(){for(;re!==null;)qh(re)}function i9(){for(;re!==null&&!b2();)qh(re)}function qh(t){var e=Zh(t.alternate,t,Ge);t.memoizedProps=t.pendingProps,e===null?Xh(t):re=e,rd.current=null}function Xh(t){var e=t;do{var n=e.alternate;if(t=e.return,(e.flags&32768)===0){if(n=$3(n,e,Ge),n!==null){re=n;return}}else{if(n=K3(n,e),n!==null){n.flags&=32767,re=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{ce=6,re=null;return}}if(e=e.sibling,e!==null){re=e;return}re=e=t}while(e!==null);ce===0&&(ce=5)}function Vn(t,e,n){var i=Y,s=nt.transition;try{nt.transition=null,Y=1,s9(t,e,n,i)}finally{nt.transition=s,Y=i}return null}function s9(t,e,n,i){do Bi();while(un!==null);if((q&6)!==0)throw Error(b(327));n=t.finishedWork;var s=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(b(177));t.callbackNode=null,t.callbackPriority=0;var a=n.lanes|n.childLanes;if(z2(t,a),t===pe&&(re=pe=null,xe=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||hr||(hr=!0,$h(Ar,function(){return Bi(),null})),a=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||a){a=nt.transition,nt.transition=null;var r=Y;Y=1;var o=q;q|=4,rd.current=null,j3(t,n),zh(n,t),I3(i0),Er=!!n0,i0=n0=null,t.current=n,Q3(n,t,s),P2(),q=o,Y=r,nt.transition=a}else t.current=n;if(hr&&(hr=!1,un=t,qr=s),a=t.pendingLanes,a===0&&(gn=null),k2(n.stateNode,i),Oe(t,ae()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)s=e[n],i(s.value,{componentStack:s.stack,digest:s.digest});if(Wr)throw Wr=!1,t=w0,w0=null,t;return(qr&1)!==0&&t.tag!==0&&Bi(),a=t.pendingLanes,(a&1)!==0?t===C0?Gs++:(Gs=0,C0=t):Gs=0,wn(),null}function Bi(){if(un!==null){var t=If(qr),e=nt.transition,n=Y;try{if(nt.transition=null,Y=16>t?16:t,un===null)var i=!1;else{if(t=un,un=null,qr=0,(q&6)!==0)throw Error(b(331));var s=q;for(q|=4,k=t.current;k!==null;){var a=k,r=a.child;if((k.flags&16)!==0){var o=a.deletions;if(o!==null){for(var l=0;l<o.length;l++){var d=o[l];for(k=d;k!==null;){var u=k;switch(u.tag){case 0:case 11:case 15:Hs(8,u,a)}var c=u.child;if(c!==null)c.return=u,k=c;else for(;k!==null;){u=k;var f=u.sibling,h=u.return;if(Nh(u),u===d){k=null;break}if(f!==null){f.return=h,k=f;break}k=h}}}var m=a.alternate;if(m!==null){var _=m.child;if(_!==null){m.child=null;do{var M=_.sibling;_.sibling=null,_=M}while(_!==null)}}k=a}}if((a.subtreeFlags&2064)!==0&&r!==null)r.return=a,k=r;else e:for(;k!==null;){if(a=k,(a.flags&2048)!==0)switch(a.tag){case 0:case 11:case 15:Hs(9,a,a.return)}var p=a.sibling;if(p!==null){p.return=a.return,k=p;break e}k=a.return}}var g=t.current;for(k=g;k!==null;){r=k;var y=r.child;if((r.subtreeFlags&2064)!==0&&y!==null)y.return=r,k=y;else e:for(r=g;k!==null;){if(o=k,(o.flags&2048)!==0)try{switch(o.tag){case 0:case 11:case 15:no(9,o)}}catch(w){se(o,o.return,w)}if(o===r){k=null;break e}var S=o.sibling;if(S!==null){S.return=o.return,k=S;break e}k=o.return}}if(q=s,wn(),bt&&typeof bt.onPostCommitFiberRoot=="function")try{bt.onPostCommitFiberRoot(Zr,t)}catch{}i=!0}return i}finally{Y=n,nt.transition=e}}return!1}function jc(t,e,n){e=Wi(n,e),e=Ih(t,e,1),t=mn(t,e,1),e=Pe(),t!==null&&(oa(t,1,e),Oe(t,e))}function se(t,e,n){if(t.tag===3)jc(t,t,n);else for(;e!==null;){if(e.tag===3){jc(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(gn===null||!gn.has(i))){t=Wi(n,t),t=Ah(e,t,1),e=mn(e,t,1),t=Pe(),e!==null&&(oa(e,1,t),Oe(e,t));break}}e=e.return}}function a9(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Pe(),t.pingedLanes|=t.suspendedLanes&n,pe===t&&(xe&n)===n&&(ce===4||ce===3&&(xe&130023424)===xe&&500>ae()-ld?Xn(t,0):od|=n),Oe(t,e)}function Yh(t,e){e===0&&((t.mode&1)===0?e=1:(e=Qa,Qa<<=1,(Qa&130023424)===0&&(Qa=4194304)));var n=Pe();t=Vt(t,e),t!==null&&(oa(t,e,n),Oe(t,n))}function r9(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Yh(t,n)}function o9(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,s=t.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(b(314))}i!==null&&i.delete(e),Yh(t,n)}var Zh;Zh=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Ne.current)Fe=!0;else{if((t.lanes&n)===0&&(e.flags&128)===0)return Fe=!1,Z3(t,e,n);Fe=(t.flags&131072)!==0}else Fe=!1,Q&&(e.flags&1048576)!==0&&jf(e,Fr,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;vr(t,e),t=e.pendingProps;var s=zi(e,Le.current);Ni(e,n),s=td(null,e,i,t,s,n);var a=nd();return e.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Be(i)?(a=!0,kr(e)):a=!1,e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,K0(e),s.updater=to,e.stateNode=s,s._reactInternals=e,f0(e,i,t,n),e=m0(null,e,i,!0,a,n)):(e.tag=0,Q&&a&&G0(e),be(null,e,s,n),e=e.child),e;case 16:i=e.elementType;e:{switch(vr(t,e),t=e.pendingProps,s=i._init,i=s(i._payload),e.type=i,s=e.tag=d9(i),t=ft(i,t),s){case 0:e=p0(null,e,i,t,n);break e;case 1:e=Vc(null,e,i,t,n);break e;case 11:e=zc(null,e,i,t,n);break e;case 14:e=Hc(null,e,i,ft(i.type,t),n);break e}throw Error(b(306,i,""))}return e;case 0:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:ft(i,s),p0(t,e,i,s,n);case 1:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:ft(i,s),Vc(t,e,i,s,n);case 3:e:{if(Ph(e),t===null)throw Error(b(387));i=e.pendingProps,a=e.memoizedState,s=a.element,sh(t,e),Or(e,i,null,n);var r=e.memoizedState;if(i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache,pendingSuspenseBoundaries:r.pendingSuspenseBoundaries,transitions:r.transitions},e.updateQueue.baseState=a,e.memoizedState=a,e.flags&256){s=Wi(Error(b(423)),e),e=Gc(t,e,i,n,s);break e}else if(i!==s){s=Wi(Error(b(424)),e),e=Gc(t,e,i,n,s);break e}else for(We=pn(e.stateNode.containerInfo.firstChild),qe=e,Q=!0,pt=null,n=nh(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Hi(),i===s){e=Gt(t,e,n);break e}be(t,e,i,n)}e=e.child}return e;case 5:return ah(e),t===null&&d0(e),i=e.type,s=e.pendingProps,a=t!==null?t.memoizedProps:null,r=s.children,s0(i,s)?r=null:a!==null&&s0(i,a)&&(e.flags|=32),bh(t,e),be(t,e,r,n),e.child;case 6:return t===null&&d0(e),null;case 13:return Rh(t,e,n);case 4:return J0(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Vi(e,null,i,n):be(t,e,i,n),e.child;case 11:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:ft(i,s),zc(t,e,i,s,n);case 7:return be(t,e,e.pendingProps,n),e.child;case 8:return be(t,e,e.pendingProps.children,n),e.child;case 12:return be(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,s=e.pendingProps,a=e.memoizedProps,r=s.value,$(Nr,i._currentValue),i._currentValue=r,a!==null)if(xt(a.value,r)){if(a.children===s.children&&!Ne.current){e=Gt(t,e,n);break e}}else for(a=e.child,a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){r=a.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(a.tag===1){l=Ot(-1,n&-n),l.tag=2;var d=a.updateQueue;if(d!==null){d=d.shared;var u=d.pending;u===null?l.next=l:(l.next=u.next,u.next=l),d.pending=l}}a.lanes|=n,l=a.alternate,l!==null&&(l.lanes|=n),u0(a.return,n,e),o.lanes|=n;break}l=l.next}}else if(a.tag===10)r=a.type===e.type?null:a.child;else if(a.tag===18){if(r=a.return,r===null)throw Error(b(341));r.lanes|=n,o=r.alternate,o!==null&&(o.lanes|=n),u0(r,n,e),r=a.sibling}else r=a.child;if(r!==null)r.return=a;else for(r=a;r!==null;){if(r===e){r=null;break}if(a=r.sibling,a!==null){a.return=r.return,r=a;break}r=r.return}a=r}be(t,e,s.children,n),e=e.child}return e;case 9:return s=e.type,i=e.pendingProps.children,Ni(e,n),s=it(s),i=i(s),e.flags|=1,be(t,e,i,n),e.child;case 14:return i=e.type,s=ft(i,e.pendingProps),s=ft(i.type,s),Hc(t,e,i,s,n);case 15:return Th(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:ft(i,s),vr(t,e),e.tag=1,Be(i)?(t=!0,kr(e)):t=!1,Ni(e,n),Lh(e,i,s),f0(e,i,s,n),m0(null,e,i,!0,t,n);case 19:return Dh(t,e,n);case 22:return Eh(t,e,n)}throw Error(b(156,e.tag))};function $h(t,e){return Mf(t,e)}function l9(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function tt(t,e,n,i){return new l9(t,e,n,i)}function fd(t){return t=t.prototype,!(!t||!t.isReactComponent)}function d9(t){if(typeof t=="function")return fd(t)?1:0;if(t!=null){if(t=t.$$typeof,t===P0)return 11;if(t===R0)return 14}return 2}function yn(t,e){var n=t.alternate;return n===null?(n=tt(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function wr(t,e,n,i,s,a){var r=2;if(i=t,typeof t=="function")fd(t)&&(r=1);else if(typeof t=="string")r=5;else e:switch(t){case Mi:return Yn(n.children,s,a,e);case b0:r=8,s|=8;break;case Fl:return t=tt(12,n,e,s|2),t.elementType=Fl,t.lanes=a,t;case Nl:return t=tt(13,n,e,s),t.elementType=Nl,t.lanes=a,t;case Bl:return t=tt(19,n,e,s),t.elementType=Bl,t.lanes=a,t;case af:return so(n,s,a,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case nf:r=10;break e;case sf:r=9;break e;case P0:r=11;break e;case R0:r=14;break e;case an:r=16,i=null;break e}throw Error(b(130,t==null?t:typeof t,""))}return e=tt(r,n,e,s),e.elementType=t,e.type=i,e.lanes=a,e}function Yn(t,e,n,i){return t=tt(7,t,i,e),t.lanes=n,t}function so(t,e,n,i){return t=tt(22,t,i,e),t.elementType=af,t.lanes=n,t.stateNode={isHidden:!1},t}function Dl(t,e,n){return t=tt(6,t,null,e),t.lanes=n,t}function kl(t,e,n){return e=tt(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function u9(t,e,n,i,s){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=xl(0),this.expirationTimes=xl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xl(0),this.identifierPrefix=i,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function hd(t,e,n,i,s,a,r,o,l){return t=new u9(t,e,n,o,l),e===1?(e=1,a===!0&&(e|=8)):e=0,a=tt(3,null,null,e),t.current=a,a.stateNode=t,a.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},K0(a),t}function c9(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Si,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function Kh(t){if(!t)return vn;t=t._reactInternals;e:{if(ei(t)!==t||t.tag!==1)throw Error(b(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Be(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(b(171))}if(t.tag===1){var n=t.type;if(Be(n))return Kf(t,n,e)}return e}function Jh(t,e,n,i,s,a,r,o,l){return t=hd(n,i,!0,t,s,a,r,o,l),t.context=Kh(null),n=t.current,i=Pe(),s=xn(n),a=Ot(i,s),a.callback=e??null,mn(n,a,s),t.current.lanes=s,oa(t,s,i),Oe(t,i),t}function ao(t,e,n,i){var s=e.current,a=Pe(),r=xn(s);return n=Kh(n),e.context===null?e.context=n:e.pendingContext=n,e=Ot(a,r),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=mn(s,e,r),t!==null&&(gt(t,s,r,a),xr(t,s,r)),r}function Yr(t){return t=t.current,t.child?(t.child.tag===5,t.child.stateNode):null}function Qc(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function pd(t,e){Qc(t,e),(t=t.alternate)&&Qc(t,e)}function f9(){return null}var jh=typeof reportError=="function"?reportError:function(t){console.error(t)};function md(t){this._internalRoot=t}ro.prototype.render=md.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(b(409));ao(t,e,null,null)};ro.prototype.unmount=md.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;jn(function(){ao(null,t,null,null)}),e[Ht]=null}};function ro(t){this._internalRoot=t}ro.prototype.unstable_scheduleHydration=function(t){if(t){var e=Ef();t={blockedOn:null,target:t,priority:e};for(var n=0;n<on.length&&e!==0&&e<on[n].priority;n++);on.splice(n,0,t),n===0&&Pf(t)}};function gd(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function oo(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function ef(){}function h9(t,e,n,i,s){if(s){if(typeof i=="function"){var a=i;i=function(){var d=Yr(r);a.call(d)}}var r=Jh(e,i,t,0,null,!1,!1,"",ef);return t._reactRootContainer=r,t[Ht]=r.current,js(t.nodeType===8?t.parentNode:t),jn(),r}for(;s=t.lastChild;)t.removeChild(s);if(typeof i=="function"){var o=i;i=function(){var d=Yr(l);o.call(d)}}var l=hd(t,0,!1,null,null,!1,!1,"",ef);return t._reactRootContainer=l,t[Ht]=l.current,js(t.nodeType===8?t.parentNode:t),jn(function(){ao(e,l,n,i)}),l}function lo(t,e,n,i,s){var a=n._reactRootContainer;if(a){var r=a;if(typeof s=="function"){var o=s;s=function(){var l=Yr(r);o.call(l)}}ao(e,r,t,s)}else r=h9(n,e,t,s,i);return Yr(r)}Af=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Ds(e.pendingLanes);n!==0&&(U0(e,n|1),Oe(e,ae()),(q&6)===0&&(qi=ae()+500,wn()))}break;case 13:jn(function(){var i=Vt(t,1);if(i!==null){var s=Pe();gt(i,t,1,s)}}),pd(t,1)}};F0=function(t){if(t.tag===13){var e=Vt(t,134217728);if(e!==null){var n=Pe();gt(e,t,134217728,n)}pd(t,134217728)}};Tf=function(t){if(t.tag===13){var e=xn(t),n=Vt(t,e);if(n!==null){var i=Pe();gt(n,t,e,i)}pd(t,e)}};Ef=function(){return Y};bf=function(t,e){var n=Y;try{return Y=t,e()}finally{Y=n}};Zl=function(t,e,n){switch(e){case"input":if(Hl(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var s=jr(i);if(!s)throw Error(b(90));of(i),Hl(i,s)}}}break;case"textarea":df(t,n);break;case"select":e=n.value,e!=null&&Di(t,!!n.multiple,e,!1)}};gf=dd;xf=jn;var p9={usingClientEntryPoint:!1,Events:[da,Ii,jr,pf,mf,dd]},Es={findFiberByHostInstance:Gn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},m9={bundleType:Es.bundleType,version:Es.version,rendererPackageName:Es.rendererPackageName,rendererConfig:Es.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Wt.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=vf(t),t===null?null:t.stateNode},findFiberByHostInstance:Es.findFiberByHostInstance||f9,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(bs=__REACT_DEVTOOLS_GLOBAL_HOOK__,!bs.isDisabled&&bs.supportsFiber))try{Zr=bs.inject(m9),bt=bs}catch{}var bs;Ze.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=p9;Ze.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!gd(e))throw Error(b(200));return c9(t,e,null,n)};Ze.createRoot=function(t,e){if(!gd(t))throw Error(b(299));var n=!1,i="",s=jh;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=hd(t,1,!1,null,null,n,!1,i,s),t[Ht]=e.current,js(t.nodeType===8?t.parentNode:t),new md(e)};Ze.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(b(188)):(t=Object.keys(t).join(","),Error(b(268,t)));return t=vf(e),t=t===null?null:t.stateNode,t};Ze.flushSync=function(t){return jn(t)};Ze.hydrate=function(t,e,n){if(!oo(e))throw Error(b(200));return lo(null,t,e,!0,n)};Ze.hydrateRoot=function(t,e,n){if(!gd(t))throw Error(b(405));var i=n!=null&&n.hydratedSources||null,s=!1,a="",r=jh;if(n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(r=n.onRecoverableError)),e=Jh(e,null,t,1,n??null,s,!1,a,r),t[Ht]=e.current,js(t),i)for(t=0;t<i.length;t++)n=i[t],s=n._getVersion,s=s(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,s]:e.mutableSourceEagerHydrationData.push(n,s);return new ro(e)};Ze.render=function(t,e,n){if(!oo(e))throw Error(b(200));return lo(null,t,e,!1,n)};Ze.unmountComponentAtNode=function(t){if(!oo(t))throw Error(b(40));return t._reactRootContainer?(jn(function(){lo(null,null,t,!1,function(){t._reactRootContainer=null,t[Ht]=null})}),!0):!1};Ze.unstable_batchedUpdates=dd;Ze.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!oo(n))throw Error(b(200));if(t==null||t._reactInternals===void 0)throw Error(b(38));return lo(t,e,n,!1,i)};Ze.version="18.3.1-next-f1338f8080-20240426"});var n1=en((G5,t1)=>{"use strict";function e1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e1)}catch(t){console.error(t)}}e1(),t1.exports=Qh()});var s1=en(xd=>{"use strict";var i1=n1();xd.createRoot=i1.createRoot,xd.hydrateRoot=i1.hydrateRoot;var W5});var a1,uo,yd=V(()=>{a1=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),uo=(...t)=>t.filter((e,n,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===n).join(" ").trim()});var r1,o1=V(()=>{r1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"}});var ca,l1,d1=V(()=>{ca=On(tn());o1();yd();l1=(0,ca.forwardRef)(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:i,className:s="",children:a,iconNode:r,...o},l)=>(0,ca.createElement)("svg",{ref:l,...r1,width:e,height:e,stroke:t,strokeWidth:i?Number(n)*24/Number(e):n,className:uo("lucide",s),...o},[...r.map(([d,u])=>(0,ca.createElement)(d,u)),...Array.isArray(a)?a:[a]]))});var co,B,j=V(()=>{co=On(tn());yd();d1();B=(t,e)=>{let n=(0,co.forwardRef)(({className:i,...s},a)=>(0,co.createElement)(l1,{ref:a,iconNode:e,className:uo(`lucide-${a1(t)}`,i),...s}));return n.displayName=`${t}`,n}});var ti,u1=V(()=>{j();ti=B("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]])});var fa,c1=V(()=>{j();fa=B("AudioLines",[["path",{d:"M2 10v3",key:"1fnikh"}],["path",{d:"M6 6v11",key:"11sgs0"}],["path",{d:"M10 3v18",key:"yhl04a"}],["path",{d:"M14 8v7",key:"3a1oy3"}],["path",{d:"M18 5v13",key:"123xd1"}],["path",{d:"M22 10v3",key:"154ddg"}]])});var Zi,f1=V(()=>{j();Zi=B("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]])});var ha,h1=V(()=>{j();ha=B("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]])});var qt,p1=V(()=>{j();qt=B("ChartNoAxesColumn",[["line",{x1:"18",x2:"18",y1:"20",y2:"10",key:"1xfpm4"}],["line",{x1:"12",x2:"12",y1:"20",y2:"4",key:"be30l9"}],["line",{x1:"6",x2:"6",y1:"20",y2:"14",key:"1r4le6"}]])});var $i,m1=V(()=>{j();$i=B("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]])});var pa,g1=V(()=>{j();pa=B("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]])});var ma,x1=V(()=>{j();ma=B("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]])});var ga,y1=V(()=>{j();ga=B("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]])});var xa,_1=V(()=>{j();xa=B("FlaskConical",[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",key:"18mbvz"}],["path",{d:"M6.453 15h11.094",key:"3shlmq"}],["path",{d:"M8.5 2h7",key:"csnxdl"}]])});var ya,v1=V(()=>{j();ya=B("Footprints",[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z",key:"1dudjm"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z",key:"l2t8xc"}],["path",{d:"M16 17h4",key:"1dejxt"}],["path",{d:"M4 13h4",key:"1bwh8b"}]])});var _a,S1=V(()=>{j();_a=B("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]])});var Ki,M1=V(()=>{j();Ki=B("Heart",[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]])});var va,w1=V(()=>{j();va=B("Minus",[["path",{d:"M5 12h14",key:"1ays0h"}]])});var Ji,C1=V(()=>{j();Ji=B("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]])});var Sa,L1=V(()=>{j();Sa=B("Radio",[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9",key:"1vaf9d"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",key:"u1ii0m"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",key:"1j5fej"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19",key:"10b0cb"}]])});var ji,I1=V(()=>{j();ji=B("Scale",[["path",{d:"m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z",key:"7g6ntu"}],["path",{d:"m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z",key:"ijws7r"}],["path",{d:"M7 21h10",key:"1b0cd5"}],["path",{d:"M12 3v18",key:"108xh3"}],["path",{d:"M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2",key:"3gwbw2"}]])});var Ma,A1=V(()=>{j();Ma=B("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]])});var wa,T1=V(()=>{j();wa=B("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]])});var Cn,E1=V(()=>{j();Cn=B("ShoppingBag",[["path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z",key:"hou9p0"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}]])});var Ca,b1=V(()=>{j();Ca=B("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]])});var Ln,P1=V(()=>{j();Ln=B("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]])});var In,R1=V(()=>{j();In=B("UserRound",[["circle",{cx:"12",cy:"8",r:"5",key:"1hypcn"}],["path",{d:"M20 21a8 8 0 0 0-16 0",key:"rfgkzh"}]])});var ni,D1=V(()=>{j();ni=B("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]])});var fo=V(()=>{p1();P1();R1();u1();c1();f1();h1();m1();g1();x1();y1();_1();v1();S1();M1();w1();C1();L1();I1();A1();T1();E1();b1();D1();});var F,ho=V(()=>{F=[["Sonic Pro","Audio",14999,"Wireless noise-cancelling headphones",5],["Stride 01","Footwear",6499,"Lightweight mesh running shoes",2],["Tempo X","Wearables",8999,"Fitness watch with an OLED display",1],["Frame S","Cameras",42999,"Compact mirrorless digital camera",4],["Moss Studio","Audio",9499,"Over-ear wireless headphones",6],["Trek 24","Accessories",3499,"24L weather-resistant daypack",3],["Air Mini","Audio",4499,"Wireless earbuds with charging case",2],["Pulse Go","Audio",3999,"Portable Bluetooth speaker",5],["Arc Sport","Accessories",2199,"Wraparound sports sunglasses",1],["Keyform 75","Computing",5999,"Compact mechanical keyboard",0],["Aero Violet","Footwear",7699,"Cushioned road running shoes with breathable mesh",21],["Snap Mint","Cameras",8799,"Instant print camera with built-in flash",13],["Meridian","Wearables",5499,"Steel bracelet watch with an analog dial",22],["Dune Pack","Accessories",2999,"Canvas backpack with padded shoulder straps",11],["Wave Mic","Audio",6799,"Desktop condenser microphone with stand",9],["Ember","Gaming",3299,"Ergonomic precision gaming mouse",9],["Drift Pad","Gaming",4599,"Wireless game controller with dual analog sticks",17],["Sonic Ember","Audio",11499,"Over-ear headphones with memory foam ear pads",16],["Luma Mini","Computing",16499,"Portable projector with adjustable focus",23],["Ridge Trail","Footwear",8199,"Trail running shoes with all-terrain tread",5],["Focus Go","Cameras",22499,"Compact action camera with a wide-angle lens",19],["Tempo Lite","Wearables",2399,"Lightweight activity band with sleep tracking",10],["Sienna Sling","Accessories",3799,"Leather crossbody bag with zippered pockets",12],["Radio One","Audio",5499,"Retro wireless speaker with a carry strap",18],["Slate 14","Computing",62999,"14-inch aluminum laptop with a backlit keyboard",26],["Air Noir","Audio",5799,"Noise-isolating earbuds and a pocket charging case",21],["Glide","Computing",2499,"Low-profile wireless mouse with silent buttons",24],["Orbit Air","Cameras",44999,"Foldable aerial camera with a stabilized gimbal",5]]});function po(){sessionStorage.removeItem("flux.token"),sessionStorage.removeItem("flux.uid"),sessionStorage.removeItem("fluxsid"),history.replaceState(null,"",location.pathname),location.reload()}function k1(t,e,n,i){let[s,a]=(0,X.useState)(null),[r,o]=(0,X.useState)(""),[l,d]=(0,X.useState)(!1),u=(0,X.useRef)(Promise.resolve()),c=(0,X.useRef)(0);async function f(_="",M){let p=await fetch(t+"/api/v1/account"+_,{headers:{..._d,...M?{"Content-Type":"application/json"}:{}},method:M?"POST":"GET",body:JSON.stringify(M),signal:AbortSignal.timeout(9e4),cache:"no-store"});if(Ie&&p.status===401)throw po(),Error("Session expired.");if(!p.ok)throw Error((await p.json().catch(()=>({}))).detail||"Account unavailable. Try again.");return p.json()}function h(_){a(M=>M&&M.revision>_.revision?M:_)}(0,X.useEffect)(()=>{if(!e||!Ie)return;let _=!1;async function M(){if(!(_||document.hidden)){_=!0;try{h(await f()),o(g=>g.startsWith("Sync paused")?"":g)}catch{o(g=>g||"Sync paused. Reconnecting\u2026")}finally{_=!1}}}M();let p=setInterval(M,8e3);return window.addEventListener("focus",M),()=>{clearInterval(p),window.removeEventListener("focus",M)}},[]);function m(_,M=[],p=[]){return s?(c.current++,d(!0),o(""),u.current=u.current.then(async()=>{try{return h(await f("/change",{action:_,bag:M,likes:p})),_==="merge"&&(n([]),i([])),!0}catch(g){return o("Change unconfirmed. Check your bag and wishlist. "+g.message),!1}finally{--c.current||d(!1)}}),u.current):Promise.resolve(!1)}return{user:s,issue:r,pending:l,request:f,change:m,alert:o}}function U1({account:t,guestBag:e,guestLikes:n}){let[i,s]=(0,X.useState)(!1),[a,r]=(0,X.useState)(!1),{user:o,request:l,pending:d,change:u,alert:c}=t;return Ie?X.default.createElement("section",{className:"member"},o?X.default.createElement(X.default.Fragment,null,X.default.createElement("strong",null,"@",o.username," \xB7 ",o.admin?"Administrator":"Shopper"),X.default.createElement("small",null,"Your bag and wishlist sync across devices. Activity below stays on this browser."),!!(e.length+n.length)&&X.default.createElement("button",{className:"outlined",disabled:d,onClick:()=>u("merge",e,n)},"Import guest bag (",e.length,") and wishlist (",n.length,")"),X.default.createElement("details",null,X.default.createElement("summary",null,"Account ID"),X.default.createElement("small",{style:{overflowWrap:"anywhere"}},o.id))):X.default.createElement("p",null,"Loading your account\u2026"),X.default.createElement("button",{className:"outlined",disabled:a||d,onClick:async()=>{r(!0);try{await l("/logout",{}),po()}catch{c("Sign out failed. Please retry."),r(!1)}}},"Sign out")):X.default.createElement("form",{className:"member",onSubmit:async f=>{f.preventDefault(),r(!0),c("");try{let h=await l(i?"/register":"/login",Object.fromEntries(new FormData(f.currentTarget)));sessionStorage.setItem("flux.token",h.token),sessionStorage.setItem("flux.uid",h.id),location.reload()}catch(h){c(h.message),r(!1)}}},X.default.createElement("strong",null,i?"Create your account":"Sign in to Fluxora"),X.default.createElement("small",null,"Keep your bag and wishlist in sync on every device."),X.default.createElement("label",null,"Username",X.default.createElement("input",{name:"username",autoComplete:"username",required:!0,pattern:"[A-Za-z0-9_]{3,32}",title:"3\u201332 letters, digits or underscores",placeholder:"3\u201332 letters, digits or underscores"})),X.default.createElement("label",null,"Password",X.default.createElement("input",{name:"password",type:"password",autoComplete:i?"new-password":"current-password",required:!0,minLength:12,maxLength:128,placeholder:"At least 12 characters"})),X.default.createElement("button",{className:"dark",disabled:a},a?"Please wait\u2026":i?"Register":"Sign in"),X.default.createElement("button",{type:"button",disabled:a,onClick:()=>{s(!i),c("")}},i?"Already registered? Sign in":"Create an account"))}var X,Ie,_d,vd=V(()=>{X=On(tn()),Ie=sessionStorage.getItem("flux.token"),_d=Ie?{Authorization:"Bearer "+Ie}:{}});function mo({data:t,price:e=!1}){let n=e?Math.min(...t):0,i=Math.max(...t),s=i-n||1,r="M"+t.map((o,l)=>[l*600/(t.length-1||1),140-126*(o-n)/s]).map(o=>o.join(",")).join(" L");return A.default.createElement("div",{className:"chart"},A.default.createElement("div",null,A.default.createElement("small",null,e?An(i):i),A.default.createElement("small",null,e?An(n):0)),A.default.createElement("svg",{viewBox:"0 0 600 155",preserveAspectRatio:"none"},A.default.createElement("defs",null,A.default.createElement("linearGradient",{id:"purple",x1:"0",x2:"0",y1:"0",y2:"1"},A.default.createElement("stop",{stopColor:"#8956ff",stopOpacity:".42"}),A.default.createElement("stop",{offset:"1",stopColor:"#8956ff",stopOpacity:"0"}))),[14,56,98,140].map(o=>A.default.createElement("path",{key:o,d:"M0 "+o+"h600",stroke:"#e5e3ed",strokeDasharray:"5 6"})),A.default.createElement("path",{d:r+" L600,150 L0,150 Z",fill:"url(#purple)"}),A.default.createElement("path",{d:r,stroke:"#7743f5",strokeWidth:"3",fill:"none",vectorEffect:"non-scaling-stroke"})))}function Sd({s:t,news:e,arm:n,group:i,trace:s,send:a,view:r,server:o,origin:l=""}){let[d,u]=(0,A.useState)(0),[c,f]=(0,A.useState)(0),[h,m]=(0,A.useState)(""),[_,M]=(0,A.useState)(!1),[p,g]=(0,A.useState)(null);A.default.useEffect(()=>{if(!o)return;let T=()=>fetch(l+"/api/v1/analytics/overview",{headers:_d}).then(z=>{if(z.status===401&&po(),z.status===403&&location.reload(),!z.ok)throw Error();return z.json()}).then(g).catch(()=>g(null));T();let R=setInterval(T,5e3);return()=>clearInterval(R)},[]);let y=o?p?.experiments||{}:t.metrics,S=T=>Number(y["A"+T]||0)+Number(y["B"+T]||0),w=[...s].sort((T,R)=>R.ms-T.ms)[Math.floor(s.length*.01)]?.ms,E=F.filter((T,R)=>Math.abs(t.prices[R]-T[2])>T[2]*.1+.5),L=F.filter((T,R)=>t.prices[R]!==T[2]).length,I=[[_a,"P99 response",w==null?"\u2014":w.toFixed(1)+" ms"],[ti,"Repriced products",L+" / "+F.length],[Cn,"Demo orders",S("purchase")],[qt,"Demo revenue",An(S("revenue"))]],U=Object.entries(t.interest).sort((T,R)=>R[1]-T[1]),P=U.reduce((T,R)=>T+R[1],0),O=s.filter((T,R)=>R&&s[R-1].prices[c]!==T.prices[c]).reverse();return A.default.createElement("div",{className:"analytics"},A.default.createElement("div",{className:"dashhead"},A.default.createElement("div",null,A.default.createElement("small",{className:"live"},A.default.createElement("i",null),o?"Apache Kafka \xB7 Redis \xB7 FastAPI":"On-device inference"," ","\xB7 GRU4Rec + XGBoost"),A.default.createElement("h2",null,"Live insights")),A.default.createElement("button",{className:"dark",disabled:_,onClick:async()=>{M(!0);try{for(let T of[1,2,1,1,0,1,6,2,1,1,3,1])await a("view",[T])}finally{M(!1)}}},_?"Simulating\u2026":"Simulate 12 views")),A.default.createElement("div",{className:"subnav"},x9.map((T,R)=>{let z=y9[R];return A.default.createElement("button",{key:R,className:R===d?"on":"",onClick:()=>u(R)},A.default.createElement(z,{size:17}),T)})),A.default.createElement("div",{className:"stats"},I.map(([T,R,z])=>A.default.createElement("div",{key:R},A.default.createElement(T,{size:20}),A.default.createElement("small",null,R),A.default.createElement("b",null,z)))),p&&A.default.createElement("section",null,A.default.createElement("h3",null,"Apache Kafka \xB7"," ",p.workerOnline?"Worker online":"Worker offline"),A.default.createElement("small",null,p.kafkaTopic," \xB7 Partition 0 \xB7 Last applied offset"," ",p.appliedOffset),A.default.createElement("small",null,p.activeSessions," active sessions \xB7 ",p.repricingRate," ","changes/s \xB7 ",p.kafkaLag," pending Kafka events \xB7"," ",p.p99Latency??"\u2014"," ms worker p99")),d===0&&A.default.createElement(A.default.Fragment,null,A.default.createElement("div",{className:"panes"},A.default.createElement("section",null,A.default.createElement("h3",null,"Demand velocity"),A.default.createElement("small",null,"Weighted signals across all products \xB7 rolling 60 seconds"),A.default.createElement(mo,{data:[0,...s.map(T=>T.velocity)]}),A.default.createElement("small",null,"Last ",s.length," samples \xB7 ",t.velocity," views in this session\u2019s last minute")),A.default.createElement("section",null,A.default.createElement("h3",null,"Session interests"),A.default.createElement("small",null,"Decays by half each minute"),U.length?U.map(([T,R])=>A.default.createElement("div",{key:T,className:"my-3"},T,A.default.createElement("b",{className:"float-right"},Math.round(R/P*100),"%"),A.default.createElement("div",{className:"track"},A.default.createElement("div",{style:{width:R/P*100+"%"}})))):A.default.createElement("p",null,"Browse products or simulate views to populate your profile."))),A.default.createElement("section",null,A.default.createElement("h3",null,"Recommendation queue"),A.default.createElement("small",null,"Next products in the session model\u2019s ranking"),A.default.createElement("div",{className:"queue"},t.rank.slice(0,5).map(T=>A.default.createElement("button",{key:T,onClick:()=>r(T)},A.default.createElement("img",{src:T+".webp"}),F[T][0]))))),d===1&&A.default.createElement(A.default.Fragment,null,A.default.createElement("section",null,A.default.createElement("select",{value:c,onChange:T=>f(+T.target.value)},F.map((T,R)=>A.default.createElement("option",{key:R,value:R},T[0]))),A.default.createElement("h3",null,An(t.prices[c])," \xB7 ",O.length," changes observed"),A.default.createElement(mo,{price:!0,data:[F[c][2],...s.map(T=>T.prices[c])]}),A.default.createElement("small",null,"Base price followed by sampled prices"),O.slice(0,6).map(T=>A.default.createElement("div",{className:"row",key:T.at},T.time," \xB7 ",An(T.prices[c])," \xB7 Demand ",T.demand[c]," \xB7 Stock ",T.stock[c]))),A.default.createElement("section",null,A.default.createElement("input",{placeholder:"Filter inventory by name",value:h,onChange:T=>m(T.target.value)}),A.default.createElement("div",{className:"table"},A.default.createElement("table",null,A.default.createElement("thead",null,A.default.createElement("tr",null,["Product","Stock","Demand","Base","Current","Change"].map(T=>A.default.createElement("th",{key:T},T)))),A.default.createElement("tbody",null,F.map((T,R)=>T[0].toLowerCase().includes(h.toLowerCase())&&A.default.createElement("tr",{key:R},A.default.createElement("td",null,A.default.createElement("button",{onClick:()=>{f(R),window.scrollTo(0,0)}},T[0])),A.default.createElement("td",null,t.stock[R]),A.default.createElement("td",null,t.demand[R]),A.default.createElement("td",null,An(T[2])),A.default.createElement("td",null,An(t.prices[R])),A.default.createElement("td",null,Math.round(100*t.prices[R]/T[2]-100),"%")))))))),d===2&&A.default.createElement(A.default.Fragment,null,A.default.createElement("div",{className:"panes"},["A","B"].map(T=>{let R=z=>Number(y[T+z]||0);return A.default.createElement("section",{key:T},A.default.createElement("h3",null,T," \xB7"," ",T==="A"?"Category affinity":"Hybrid session model"),["view","cart","purchase","revenue"].map(z=>A.default.createElement("div",{className:"row",key:z},z,A.default.createElement("b",{className:"ml-auto"},z==="revenue"?An(R(z)):R(z)))),A.default.createElement("p",null,"Orders per 100 views \xB7"," ",R("view")?(R("purchase")/R("view")*100).toFixed(1):"\u2014"),A.default.createElement("button",{className:"dark",onClick:()=>i(T),disabled:n===T},n===T?"Active variant":"Use this variant"))})),A.default.createElement("small",null,"These counts include simulated traffic and manual changes. They cannot establish causal lift.")),d===3&&A.default.createElement("section",null,A.default.createElement("h3",null,F.length-E.length," of ",F.length," products within limits"),A.default.createElement("p",null,"Every SKU has a shared price across variants. The model uses demand, stock and market deltas. Price movement is capped at \xB110% before rounding."),A.default.createElement("div",{className:"track"},A.default.createElement("div",{style:{width:(1-E.length/F.length)*100+"%"}})),A.default.createElement("p",null,E.map(T=>T[0]).join(", ")||"No current price cap violations."),A.default.createElement("small",null,"This live check measures price bounds. The Python audit separately tests synthetic cohort parity.")),d===4&&A.default.createElement("section",null,A.default.createElement("h3",null,"Recent activity"),A.default.createElement("small",null,o?"Kafka backlog \xB7 "+(t.backlog??"\u2014")+" entries":"Local session \xB7 inference time measured on this device"),e.length?e.map((T,R)=>A.default.createElement("div",{key:R,className:"row"},A.default.createElement("b",null,T.kind)," ",T.label,A.default.createElement("small",{className:"ml-auto"},T.time))):A.default.createElement("p",null,"No events yet. Try the simulation.")))}var A,An,x9,y9,F1=V(()=>{vd();A=On(tn());fo();ho();An=t=>"\u20B9"+t.toLocaleString("en-IN");x9=["Overview","Pricing","Experiments","Fairness","Event stream"],y9=[qt,ga,xa,wa,Sa]});function Ua(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ae[t&255]+Ae[t>>8&255]+Ae[t>>16&255]+Ae[t>>24&255]+"-"+Ae[e&255]+Ae[e>>8&255]+"-"+Ae[e>>16&15|64]+Ae[e>>24&255]+"-"+Ae[n&63|128]+Ae[n>>8&255]+"-"+Ae[n>>16&255]+Ae[n>>24&255]+Ae[i&255]+Ae[i>>8&255]+Ae[i>>16&255]+Ae[i>>24&255]).toLowerCase()}function Ve(t,e,n){return Math.max(e,Math.min(n,t))}function I9(t,e){return(t%e+e)%e}function wd(t,e,n){return(1-n)*t+n*e}function La(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function ze(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}function A9(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function np(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Jt(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function cs(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}function Ld(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Xd.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Ad(t,e,n,i,s){for(let a=0,r=t.length-3;a<=r;a+=3){si.fromArray(t,a);let o=s.x*Math.abs(si.x)+s.y*Math.abs(si.y)+s.z*Math.abs(si.z),l=e.dot(si),d=n.dot(si),u=i.dot(si);if(Math.max(-Math.max(l,d,u),Math.min(l,d,u))>o)return!1}return!0}function zd(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}function O9(t,e,n,i,s,a,r,o){let l;if(e.side===_9?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,e.side===Gd,o),l===null)return null;Ro.copy(o),Ro.applyMatrix4(t.matrixWorld);let d=n.ray.origin.distanceTo(Ro);return d<n.near||d>n.far?null:{distance:d,point:Ro.clone(),object:t}}function Do(t,e,n,i,s,a,r,o,l,d){t.getVertexPosition(o,To),t.getVertexPosition(l,Eo),t.getVertexPosition(d,bo);let u=O9(t,e,n,i,To,Eo,bo,_p);if(u){let c=new C;oi.getBarycoord(_p,To,Eo,bo,c),s&&(u.uv=oi.getInterpolatedAttribute(s,o,l,d,c,new _e)),a&&(u.uv1=oi.getInterpolatedAttribute(a,o,l,d,c,new _e)),r&&(u.normal=oi.getInterpolatedAttribute(r,o,l,d,c,new C),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c:d,normal:new C,materialIndex:0};oi.getNormal(To,Eo,bo,f.normal),u.face=f,u.barycoord=c}return u}function z9(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function He(t){let e={};for(let n=0;n<t.length;n++){let i=z9(t[n]);for(let s in i)e[s]=i[s]}return e}function ko(t,e,n){return!t||!n&&t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function v5(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var Gd,_9,N1,B1,O1,z1,H1,V1,G1,Uo,W1,q1,X1,Y1,v9,Sp,Z1,go,$1,S9,M9,w9,C9,L9,Fo,Wd,Md,K1,J1,j1,Mp,St,wp,Cp,qd,Qi,Q1,ep,xo,tp,fs,Ae,L8,I8,_e,H,Cd,rt,ip,sp,ap,rp,op,es,Xd,T9,Yd,E9,ba,Pa,kn,C,Id,lp,li,Xt,yt,yo,ts,ns,is,Tn,En,ii,Ia,_o,vo,si,b9,Aa,Td,No,Yt,Ed,So,bn,bd,Mo,Pd,Zd,Rt,ss,_t,P9,R9,Pn,wo,$e,dp,up,Ra,$d,D9,cp,as,Zt,Co,Ta,k9,U9,fp,hp,pp,mp,F9,rs,Rd,Un,vt,$t,Dd,Kt,os,ls,gp,kd,Ud,Fd,Nd,Bd,Od,oi,Lp,Rn,Lo,fe,Te,N9,Kd,Jd,oe,Io,Dn,jd,Qd,jt,B9,at,Hd,ds,Ke,Ea,me,Da,xp,ai,Ao,yp,To,Eo,bo,Vd,Po,_p,Ro,Bo,H9,V9,G9,W9,q9,X9,Y9,Z9,$9,K9,J9,j9,Q9,em,tm,nm,im,sm,am,rm,om,lm,dm,um,cm,fm,hm,pm,mm,gm,xm,ym,_m,vm,Sm,Mm,wm,Cm,Lm,Im,Am,Tm,Em,bm,Pm,Rm,Dm,km,Um,Fm,Nm,Bm,Om,zm,Hm,Vm,Gm,Wm,qm,Xm,Ym,Zm,$m,Km,Jm,jm,Qm,e4,t4,n4,i4,s4,a4,r4,o4,l4,d4,u4,c4,f4,h4,p4,m4,g4,x4,y4,_4,v4,S4,M4,w4,C4,L4,I4,A4,T4,E4,b4,P4,R4,D4,k4,U4,F4,N4,B4,O4,z4,H4,V4,G4,W4,q4,X4,Y4,Z4,$4,K4,J4,j4,Q4,e5,t5,n5,i5,s5,a5,r5,o5,l5,d5,u5,c5,f5,h5,p5,m5,g5,x5,y5,_5,W,D,vp,ri,us,A8,T8,E8,b8,P8,Oo,ka,hs,ps,eu,tu,nu,Mt,di,iu,su,au,zo,ui,ru,ou,S5,lu,uu,M5,cu,w5,C5,L5,I5,A5,T5,E5,du,ee,R8,Ip=V(()=>{Gd=0,_9=1,N1=1,B1=100,O1=204,z1=205,H1=0,V1=1,G1=2,Uo=3,W1=4,q1=5,X1=6,Y1=7,v9=0,Sp=300,Z1=1e3,go=1001,$1=1002,S9=1006,M9=1008,w9=1009,C9=1015,L9=1023,Fo=2300,Wd=2301,Md=2302,K1=2400,J1=2401,j1=2402,Mp="",St="srgb",wp="srgb-linear",Cp="linear",qd="srgb",Qi=7680,Q1=519,ep=35044,xo=2e3,tp=2001,fs=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],L8=Math.PI/180,I8=180/Math.PI;_e=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Ve(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},H=class t{constructor(e,n,i,s,a,r,o,l,d){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,a,r,o,l,d)}set(e,n,i,s,a,r,o,l,d){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=n,u[4]=a,u[5]=l,u[6]=i,u[7]=r,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],d=i[1],u=i[4],c=i[7],f=i[2],h=i[5],m=i[8],_=s[0],M=s[3],p=s[6],g=s[1],y=s[4],S=s[7],w=s[2],E=s[5],L=s[8];return a[0]=r*_+o*g+l*w,a[3]=r*M+o*y+l*E,a[6]=r*p+o*S+l*L,a[1]=d*_+u*g+c*w,a[4]=d*M+u*y+c*E,a[7]=d*p+u*S+c*L,a[2]=f*_+h*g+m*w,a[5]=f*M+h*y+m*E,a[8]=f*p+h*S+m*L,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],d=e[7],u=e[8];return n*r*u-n*o*d-i*a*u+i*o*l+s*a*d-s*r*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],d=e[7],u=e[8],c=u*r-o*d,f=o*l-u*a,h=d*a-r*l,m=n*c+i*f+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=c*_,e[1]=(s*d-u*i)*_,e[2]=(o*i-s*r)*_,e[3]=f*_,e[4]=(u*n-s*l)*_,e[5]=(s*a-o*n)*_,e[6]=h*_,e[7]=(i*l-d*n)*_,e[8]=(r*n-i*a)*_,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,a,r,o){let l=Math.cos(a),d=Math.sin(a);return this.set(i*l,i*d,-i*(l*r+d*o)+r+e,-s*d,s*l,-s*(-d*r+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(Cd.makeScale(e,n)),this}rotate(e){return this.premultiply(Cd.makeRotation(-e)),this}translate(e,n){return this.premultiply(Cd.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cd=new H;rt={enabled:!0,workingColorSpace:wp,spaces:{},convert:function(t,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===qd&&(t.r=Jt(t.r),t.g=Jt(t.g),t.b=Jt(t.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===qd&&(t.r=cs(t.r),t.g=cs(t.g),t.b=cs(t.b))),t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===Mp?Cp:this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,n){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};ip=[.64,.33,.3,.6,.15,.06],sp=[.2126,.7152,.0722],ap=[.3127,.329],rp=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),op=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);rt.define({[wp]:{primaries:ip,whitePoint:ap,transfer:Cp,toXYZ:rp,fromXYZ:op,luminanceCoefficients:sp,workingColorSpaceConfig:{unpackColorSpace:St},outputColorSpaceConfig:{drawingBufferColorSpace:St}},[St]:{primaries:ip,whitePoint:ap,transfer:qd,toXYZ:rp,fromXYZ:op,luminanceCoefficients:sp,outputColorSpaceConfig:{drawingBufferColorSpace:St}}});Xd=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{es===void 0&&(es=np("canvas")),es.width=e.width,es.height=e.height;let i=es.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=es}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=np("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Jt(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Jt(n[i]/255)*255):n[i]=Jt(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},T9=0,Yd=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:T9++}),this.uuid=Ua(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Ld(s[r].image)):a.push(Ld(s[r]))}else a=Ld(s);i.url=a}return n||(e.images[this.uuid]=i),i}};E9=0,ba=class t extends fs{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=go,s=go,a=S9,r=M9,o=L9,l=w9,d=t.DEFAULT_ANISOTROPY,u=Mp){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E9++}),this.uuid=Ua(),this.name="",this.source=new Yd(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=d,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Z1:e.x=e.x-Math.floor(e.x);break;case go:e.x=e.x<0?0:1;break;case $1:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Z1:e.y=e.y-Math.floor(e.y);break;case go:e.y=e.y<0?0:1;break;case $1:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ba.DEFAULT_IMAGE=null;ba.DEFAULT_MAPPING=Sp;ba.DEFAULT_ANISOTROPY=1;Pa=class t{constructor(e=0,n=0,i=0,s=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,a,l=e.elements,d=l[0],u=l[4],c=l[8],f=l[1],h=l[5],m=l[9],_=l[2],M=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(c-_)<.01&&Math.abs(m-M)<.01){if(Math.abs(u+f)<.1&&Math.abs(c+_)<.1&&Math.abs(m+M)<.1&&Math.abs(d+h+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let y=(d+1)/2,S=(h+1)/2,w=(p+1)/2,E=(u+f)/4,L=(c+_)/4,I=(m+M)/4;return y>S&&y>w?y<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(y),s=E/i,a=L/i):S>w?S<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(S),i=E/s,a=I/s):w<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(w),i=L/a,s=I/a),this.set(i,s,a,n),this}let g=Math.sqrt((M-m)*(M-m)+(c-_)*(c-_)+(f-u)*(f-u));return Math.abs(g)<.001&&(g=1),this.x=(M-m)/g,this.y=(c-_)/g,this.z=(f-u)/g,this.w=Math.acos((d+h+p-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kn=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,a,r,o){let l=i[s+0],d=i[s+1],u=i[s+2],c=i[s+3],f=a[r+0],h=a[r+1],m=a[r+2],_=a[r+3];if(o===0){e[n+0]=l,e[n+1]=d,e[n+2]=u,e[n+3]=c;return}if(o===1){e[n+0]=f,e[n+1]=h,e[n+2]=m,e[n+3]=_;return}if(c!==_||l!==f||d!==h||u!==m){let M=1-o,p=l*f+d*h+u*m+c*_,g=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let w=Math.sqrt(y),E=Math.atan2(w,p*g);M=Math.sin(M*E)/w,o=Math.sin(o*E)/w}let S=o*g;if(l=l*M+f*S,d=d*M+h*S,u=u*M+m*S,c=c*M+_*S,M===1-o){let w=1/Math.sqrt(l*l+d*d+u*u+c*c);l*=w,d*=w,u*=w,c*=w}}e[n]=l,e[n+1]=d,e[n+2]=u,e[n+3]=c}static multiplyQuaternionsFlat(e,n,i,s,a,r){let o=i[s],l=i[s+1],d=i[s+2],u=i[s+3],c=a[r],f=a[r+1],h=a[r+2],m=a[r+3];return e[n]=o*m+u*c+l*h-d*f,e[n+1]=l*m+u*f+d*c-o*h,e[n+2]=d*m+u*h+o*f-l*c,e[n+3]=u*m-o*c-l*f-d*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,d=o(i/2),u=o(s/2),c=o(a/2),f=l(i/2),h=l(s/2),m=l(a/2);switch(r){case"XYZ":this._x=f*u*c+d*h*m,this._y=d*h*c-f*u*m,this._z=d*u*m+f*h*c,this._w=d*u*c-f*h*m;break;case"YXZ":this._x=f*u*c+d*h*m,this._y=d*h*c-f*u*m,this._z=d*u*m-f*h*c,this._w=d*u*c+f*h*m;break;case"ZXY":this._x=f*u*c-d*h*m,this._y=d*h*c+f*u*m,this._z=d*u*m+f*h*c,this._w=d*u*c-f*h*m;break;case"ZYX":this._x=f*u*c-d*h*m,this._y=d*h*c+f*u*m,this._z=d*u*m-f*h*c,this._w=d*u*c+f*h*m;break;case"YZX":this._x=f*u*c+d*h*m,this._y=d*h*c+f*u*m,this._z=d*u*m-f*h*c,this._w=d*u*c-f*h*m;break;case"XZY":this._x=f*u*c-d*h*m,this._y=d*h*c-f*u*m,this._z=d*u*m+f*h*c,this._w=d*u*c+f*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],d=n[2],u=n[6],c=n[10],f=i+o+c;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(a-d)*h,this._z=(r-s)*h}else if(i>o&&i>c){let h=2*Math.sqrt(1+i-o-c);this._w=(u-l)/h,this._x=.25*h,this._y=(s+r)/h,this._z=(a+d)/h}else if(o>c){let h=2*Math.sqrt(1+o-i-c);this._w=(a-d)/h,this._x=(s+r)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+c-i-o);this._w=(r-s)/h,this._x=(a+d)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ve(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,a=e._z,r=e._w,o=n._x,l=n._y,d=n._z,u=n._w;return this._x=i*u+r*o+s*d-a*l,this._y=s*u+r*l+a*o-i*d,this._z=a*u+r*d+i*l-s*o,this._w=r*u-i*o-s*l-a*d,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,s=this._y,a=this._z,r=this._w,o=r*e._w+i*e._x+s*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=i,this._y=s,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let h=1-n;return this._w=h*r+n*this._w,this._x=h*i+n*this._x,this._y=h*s+n*this._y,this._z=h*a+n*this._z,this.normalize(),this}let d=Math.sqrt(l),u=Math.atan2(d,o),c=Math.sin((1-n)*u)/d,f=Math.sin(n*u)/d;return this._w=r*c+this._w*f,this._x=i*c+this._x*f,this._y=s*c+this._y*f,this._z=a*c+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(n),a*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(lp.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(lp.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,d=2*(r*s-o*i),u=2*(o*n-a*s),c=2*(a*i-r*n);return this.x=n+l*d+r*c-o*u,this.y=i+l*u+o*d-a*c,this.z=s+l*c+a*u-r*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,a=e.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Id.copy(this).projectOnVector(e),this.sub(Id)}reflect(e){return this.sub(Id.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Ve(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Id=new C,lp=new kn,li=class{constructor(e=new C(1/0,1/0,1/0),n=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(yt.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(yt.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=yt.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,yt):yt.fromBufferAttribute(a,r),yt.applyMatrix4(e.matrixWorld),this.expandByPoint(yt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yo.copy(i.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yt),yt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ia),_o.subVectors(this.max,Ia),ts.subVectors(e.a,Ia),ns.subVectors(e.b,Ia),is.subVectors(e.c,Ia),Tn.subVectors(ns,ts),En.subVectors(is,ns),ii.subVectors(ts,is);let n=[0,-Tn.z,Tn.y,0,-En.z,En.y,0,-ii.z,ii.y,Tn.z,0,-Tn.x,En.z,0,-En.x,ii.z,0,-ii.x,-Tn.y,Tn.x,0,-En.y,En.x,0,-ii.y,ii.x,0];return!Ad(n,ts,ns,is,_o)||(n=[1,0,0,0,1,0,0,0,1],!Ad(n,ts,ns,is,_o))?!1:(vo.crossVectors(Tn,En),n=[vo.x,vo.y,vo.z],Ad(n,ts,ns,is,_o))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Xt=[new C,new C,new C,new C,new C,new C,new C,new C],yt=new C,yo=new li,ts=new C,ns=new C,is=new C,Tn=new C,En=new C,ii=new C,Ia=new C,_o=new C,vo=new C,si=new C;b9=new li,Aa=new C,Td=new C,No=class{constructor(e=new C,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):b9.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Aa.subVectors(e,this.center);let n=Aa.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Aa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Td.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Aa.copy(e.center).add(Td)),this.expandByPoint(Aa.copy(e.center).sub(Td))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yt=new C,Ed=new C,So=new C,bn=new C,bd=new C,Mo=new C,Pd=new C,Zd=class{constructor(e=new C,n=new C(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yt)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Yt.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Yt.copy(this.origin).addScaledVector(this.direction,n),Yt.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){Ed.copy(e).add(n).multiplyScalar(.5),So.copy(n).sub(e).normalize(),bn.copy(this.origin).sub(Ed);let a=e.distanceTo(n)*.5,r=-this.direction.dot(So),o=bn.dot(this.direction),l=-bn.dot(So),d=bn.lengthSq(),u=Math.abs(1-r*r),c,f,h,m;if(u>0)if(c=r*l-o,f=r*o-l,m=a*u,c>=0)if(f>=-m)if(f<=m){let _=1/u;c*=_,f*=_,h=c*(c+r*f+2*o)+f*(r*c+f+2*l)+d}else f=a,c=Math.max(0,-(r*f+o)),h=-c*c+f*(f+2*l)+d;else f=-a,c=Math.max(0,-(r*f+o)),h=-c*c+f*(f+2*l)+d;else f<=-m?(c=Math.max(0,-(-r*a+o)),f=c>0?-a:Math.min(Math.max(-a,-l),a),h=-c*c+f*(f+2*l)+d):f<=m?(c=0,f=Math.min(Math.max(-a,-l),a),h=f*(f+2*l)+d):(c=Math.max(0,-(r*a+o)),f=c>0?a:Math.min(Math.max(-a,-l),a),h=-c*c+f*(f+2*l)+d);else f=r>0?-a:a,c=Math.max(0,-(r*f+o)),h=-c*c+f*(f+2*l)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(Ed).addScaledVector(So,f),h}intersectSphere(e,n){Yt.subVectors(e.center,this.origin);let i=Yt.dot(this.direction),s=Yt.dot(Yt)-i*i,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,a,r,o,l,d=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,f=this.origin;return d>=0?(i=(e.min.x-f.x)*d,s=(e.max.x-f.x)*d):(i=(e.max.x-f.x)*d,s=(e.min.x-f.x)*d),u>=0?(a=(e.min.y-f.y)*u,r=(e.max.y-f.y)*u):(a=(e.max.y-f.y)*u,r=(e.min.y-f.y)*u),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),c>=0?(o=(e.min.z-f.z)*c,l=(e.max.z-f.z)*c):(o=(e.max.z-f.z)*c,l=(e.min.z-f.z)*c),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,Yt)!==null}intersectTriangle(e,n,i,s,a){bd.subVectors(n,e),Mo.subVectors(i,e),Pd.crossVectors(bd,Mo);let r=this.direction.dot(Pd),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;bn.subVectors(this.origin,e);let l=o*this.direction.dot(Mo.crossVectors(bn,Mo));if(l<0)return null;let d=o*this.direction.dot(bd.cross(bn));if(d<0||l+d>r)return null;let u=-o*bn.dot(Pd);return u<0?null:this.at(u/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rt=class t{constructor(e,n,i,s,a,r,o,l,d,u,c,f,h,m,_,M){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,a,r,o,l,d,u,c,f,h,m,_,M)}set(e,n,i,s,a,r,o,l,d,u,c,f,h,m,_,M){let p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=d,p[6]=u,p[10]=c,p[14]=f,p[3]=h,p[7]=m,p[11]=_,p[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,s=1/ss.setFromMatrixColumn(e,0).length(),a=1/ss.setFromMatrixColumn(e,1).length(),r=1/ss.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),d=Math.sin(s),u=Math.cos(a),c=Math.sin(a);if(e.order==="XYZ"){let f=r*u,h=r*c,m=o*u,_=o*c;n[0]=l*u,n[4]=-l*c,n[8]=d,n[1]=h+m*d,n[5]=f-_*d,n[9]=-o*l,n[2]=_-f*d,n[6]=m+h*d,n[10]=r*l}else if(e.order==="YXZ"){let f=l*u,h=l*c,m=d*u,_=d*c;n[0]=f+_*o,n[4]=m*o-h,n[8]=r*d,n[1]=r*c,n[5]=r*u,n[9]=-o,n[2]=h*o-m,n[6]=_+f*o,n[10]=r*l}else if(e.order==="ZXY"){let f=l*u,h=l*c,m=d*u,_=d*c;n[0]=f-_*o,n[4]=-r*c,n[8]=m+h*o,n[1]=h+m*o,n[5]=r*u,n[9]=_-f*o,n[2]=-r*d,n[6]=o,n[10]=r*l}else if(e.order==="ZYX"){let f=r*u,h=r*c,m=o*u,_=o*c;n[0]=l*u,n[4]=m*d-h,n[8]=f*d+_,n[1]=l*c,n[5]=_*d+f,n[9]=h*d-m,n[2]=-d,n[6]=o*l,n[10]=r*l}else if(e.order==="YZX"){let f=r*l,h=r*d,m=o*l,_=o*d;n[0]=l*u,n[4]=_-f*c,n[8]=m*c+h,n[1]=c,n[5]=r*u,n[9]=-o*u,n[2]=-d*u,n[6]=h*c+m,n[10]=f-_*c}else if(e.order==="XZY"){let f=r*l,h=r*d,m=o*l,_=o*d;n[0]=l*u,n[4]=-c,n[8]=d*u,n[1]=f*c+_,n[5]=r*u,n[9]=h*c-m,n[2]=m*c-h,n[6]=o*u,n[10]=_*c+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(P9,e,R9)}lookAt(e,n,i){let s=this.elements;return $e.subVectors(e,n),$e.lengthSq()===0&&($e.z=1),$e.normalize(),Pn.crossVectors(i,$e),Pn.lengthSq()===0&&(Math.abs(i.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),Pn.crossVectors(i,$e)),Pn.normalize(),wo.crossVectors($e,Pn),s[0]=Pn.x,s[4]=wo.x,s[8]=$e.x,s[1]=Pn.y,s[5]=wo.y,s[9]=$e.y,s[2]=Pn.z,s[6]=wo.z,s[10]=$e.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],d=i[12],u=i[1],c=i[5],f=i[9],h=i[13],m=i[2],_=i[6],M=i[10],p=i[14],g=i[3],y=i[7],S=i[11],w=i[15],E=s[0],L=s[4],I=s[8],U=s[12],P=s[1],O=s[5],T=s[9],R=s[13],z=s[2],De=s[6],ve=s[10],Bn=s[14],hi=s[3],Qt=s[7],pi=s[11],ke=s[15];return a[0]=r*E+o*P+l*z+d*hi,a[4]=r*L+o*O+l*De+d*Qt,a[8]=r*I+o*T+l*ve+d*pi,a[12]=r*U+o*R+l*Bn+d*ke,a[1]=u*E+c*P+f*z+h*hi,a[5]=u*L+c*O+f*De+h*Qt,a[9]=u*I+c*T+f*ve+h*pi,a[13]=u*U+c*R+f*Bn+h*ke,a[2]=m*E+_*P+M*z+p*hi,a[6]=m*L+_*O+M*De+p*Qt,a[10]=m*I+_*T+M*ve+p*pi,a[14]=m*U+_*R+M*Bn+p*ke,a[3]=g*E+y*P+S*z+w*hi,a[7]=g*L+y*O+S*De+w*Qt,a[11]=g*I+y*T+S*ve+w*pi,a[15]=g*U+y*R+S*Bn+w*ke,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],d=e[13],u=e[2],c=e[6],f=e[10],h=e[14],m=e[3],_=e[7],M=e[11],p=e[15];return m*(+a*l*c-s*d*c-a*o*f+i*d*f+s*o*h-i*l*h)+_*(+n*l*h-n*d*f+a*r*f-s*r*h+s*d*u-a*l*u)+M*(+n*d*c-n*o*h-a*r*c+i*r*h+a*o*u-i*d*u)+p*(-s*o*u-n*l*c+n*o*f+s*r*c-i*r*f+i*l*u)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],d=e[7],u=e[8],c=e[9],f=e[10],h=e[11],m=e[12],_=e[13],M=e[14],p=e[15],g=c*M*d-_*f*d+_*l*h-o*M*h-c*l*p+o*f*p,y=m*f*d-u*M*d-m*l*h+r*M*h+u*l*p-r*f*p,S=u*_*d-m*c*d+m*o*h-r*_*h-u*o*p+r*c*p,w=m*c*l-u*_*l-m*o*f+r*_*f+u*o*M-r*c*M,E=n*g+i*y+s*S+a*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/E;return e[0]=g*L,e[1]=(_*f*a-c*M*a-_*s*h+i*M*h+c*s*p-i*f*p)*L,e[2]=(o*M*a-_*l*a+_*s*d-i*M*d-o*s*p+i*l*p)*L,e[3]=(c*l*a-o*f*a-c*s*d+i*f*d+o*s*h-i*l*h)*L,e[4]=y*L,e[5]=(u*M*a-m*f*a+m*s*h-n*M*h-u*s*p+n*f*p)*L,e[6]=(m*l*a-r*M*a-m*s*d+n*M*d+r*s*p-n*l*p)*L,e[7]=(r*f*a-u*l*a+u*s*d-n*f*d-r*s*h+n*l*h)*L,e[8]=S*L,e[9]=(m*c*a-u*_*a-m*i*h+n*_*h+u*i*p-n*c*p)*L,e[10]=(r*_*a-m*o*a+m*i*d-n*_*d-r*i*p+n*o*p)*L,e[11]=(u*o*a-r*c*a-u*i*d+n*c*d+r*i*h-n*o*h)*L,e[12]=w*L,e[13]=(u*_*s-m*c*s+m*i*f-n*_*f-u*i*M+n*c*M)*L,e[14]=(m*o*s-r*_*s-m*i*l+n*_*l+r*i*M-n*o*M)*L,e[15]=(r*c*s-u*o*s+u*i*l-n*c*l-r*i*f+n*o*f)*L,this}scale(e){let n=this.elements,i=e.x,s=e.y,a=e.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=e.x,o=e.y,l=e.z,d=a*r,u=a*o;return this.set(d*r+i,d*o-s*l,d*l+s*o,0,d*o+s*l,u*o+i,u*l-s*r,0,d*l-s*o,u*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,d=a+a,u=r+r,c=o+o,f=a*d,h=a*u,m=a*c,_=r*u,M=r*c,p=o*c,g=l*d,y=l*u,S=l*c,w=i.x,E=i.y,L=i.z;return s[0]=(1-(_+p))*w,s[1]=(h+S)*w,s[2]=(m-y)*w,s[3]=0,s[4]=(h-S)*E,s[5]=(1-(f+p))*E,s[6]=(M+g)*E,s[7]=0,s[8]=(m+y)*L,s[9]=(M-g)*L,s[10]=(1-(f+_))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements,a=ss.set(s[0],s[1],s[2]).length(),r=ss.set(s[4],s[5],s[6]).length(),o=ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],_t.copy(this);let d=1/a,u=1/r,c=1/o;return _t.elements[0]*=d,_t.elements[1]*=d,_t.elements[2]*=d,_t.elements[4]*=u,_t.elements[5]*=u,_t.elements[6]*=u,_t.elements[8]*=c,_t.elements[9]*=c,_t.elements[10]*=c,n.setFromRotationMatrix(_t),i.x=a,i.y=r,i.z=o,this}makePerspective(e,n,i,s,a,r,o=xo){let l=this.elements,d=2*a/(n-e),u=2*a/(i-s),c=(n+e)/(n-e),f=(i+s)/(i-s),h,m;if(o===xo)h=-(r+a)/(r-a),m=-2*r*a/(r-a);else if(o===tp)h=-r/(r-a),m=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,s,a,r,o=xo){let l=this.elements,d=1/(n-e),u=1/(i-s),c=1/(r-a),f=(n+e)*d,h=(i+s)*u,m,_;if(o===xo)m=(r+a)*c,_=-2*c;else if(o===tp)m=a*c,_=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*d,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},ss=new C,_t=new Rt,P9=new C(0,0,0),R9=new C(1,1,1),Pn=new C,wo=new C,$e=new C,dp=new Rt,up=new kn,Ra=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],d=s[5],u=s[9],c=s[2],f=s[6],h=s[10];switch(n){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,d)):(this._y=Math.atan2(-c,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-c,h),this._z=Math.atan2(-r,d)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,d));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-c,a)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Ve(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,d),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return dp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dp,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return up.setFromEuler(this),this.setFromQuaternion(up,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ra.DEFAULT_ORDER="XYZ";$d=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},D9=0,cp=new C,as=new kn,Zt=new Rt,Co=new C,Ta=new C,k9=new C,U9=new kn,fp=new C(1,0,0),hp=new C(0,1,0),pp=new C(0,0,1),mp={type:"added"},F9={type:"removed"},rs={type:"childadded",child:null},Rd={type:"childremoved",child:null},Un=class t extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:D9++}),this.uuid=Ua(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new C,n=new Ra,i=new kn,s=new C(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new H}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $d,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return as.setFromAxisAngle(e,n),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,n){return as.setFromAxisAngle(e,n),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(fp,e)}rotateY(e){return this.rotateOnAxis(hp,e)}rotateZ(e){return this.rotateOnAxis(pp,e)}translateOnAxis(e,n){return cp.copy(e).applyQuaternion(this.quaternion),this.position.add(cp.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(fp,e)}translateY(e){return this.translateOnAxis(hp,e)}translateZ(e){return this.translateOnAxis(pp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zt.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Co.copy(e):Co.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zt.lookAt(Ta,Co,this.up):Zt.lookAt(Co,Ta,this.up),this.quaternion.setFromRotationMatrix(Zt),s&&(Zt.extractRotation(s.matrixWorld),as.setFromRotationMatrix(Zt),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mp),rs.child=e,this.dispatchEvent(rs),rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(F9),Rd.child=e,this.dispatchEvent(Rd),Rd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mp),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,n);if(r!==void 0)return r}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,e,k9),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,U9,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let d=0,u=l.length;d<u;d++){let c=l[d];a(e.shapes,c)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,d=this.material.length;l<d;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(e.animations,l))}}if(n){let o=r(e.geometries),l=r(e.materials),d=r(e.textures),u=r(e.images),c=r(e.shapes),f=r(e.skeletons),h=r(e.animations),m=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),d.length>0&&(i.textures=d),u.length>0&&(i.images=u),c.length>0&&(i.shapes=c),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=s,i;function r(o){let l=[];for(let d in o){let u=o[d];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Un.DEFAULT_UP=new C(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;vt=new C,$t=new C,Dd=new C,Kt=new C,os=new C,ls=new C,gp=new C,kd=new C,Ud=new C,Fd=new C,Nd=new Pa,Bd=new Pa,Od=new Pa,oi=class t{constructor(e=new C,n=new C,i=new C){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),vt.subVectors(e,n),s.cross(vt);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,n,i,s,a){vt.subVectors(s,n),$t.subVectors(i,n),Dd.subVectors(e,n);let r=vt.dot(vt),o=vt.dot($t),l=vt.dot(Dd),d=$t.dot($t),u=$t.dot(Dd),c=r*d-o*o;if(c===0)return a.set(0,0,0),null;let f=1/c,h=(d*l-o*u)*f,m=(r*u-o*l)*f;return a.set(1-h-m,m,h)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,Kt)===null?!1:Kt.x>=0&&Kt.y>=0&&Kt.x+Kt.y<=1}static getInterpolation(e,n,i,s,a,r,o,l){return this.getBarycoord(e,n,i,s,Kt)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Kt.x),l.addScaledVector(r,Kt.y),l.addScaledVector(o,Kt.z),l)}static getInterpolatedAttribute(e,n,i,s,a,r){return Nd.setScalar(0),Bd.setScalar(0),Od.setScalar(0),Nd.fromBufferAttribute(e,n),Bd.fromBufferAttribute(e,i),Od.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Nd,a.x),r.addScaledVector(Bd,a.y),r.addScaledVector(Od,a.z),r}static isFrontFacing(e,n,i,s){return vt.subVectors(i,n),$t.subVectors(e,n),vt.cross($t).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vt.subVectors(this.c,this.b),$t.subVectors(this.a,this.b),vt.cross($t).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,a){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,a)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,a=this.c,r,o;os.subVectors(s,i),ls.subVectors(a,i),kd.subVectors(e,i);let l=os.dot(kd),d=ls.dot(kd);if(l<=0&&d<=0)return n.copy(i);Ud.subVectors(e,s);let u=os.dot(Ud),c=ls.dot(Ud);if(u>=0&&c<=u)return n.copy(s);let f=l*c-u*d;if(f<=0&&l>=0&&u<=0)return r=l/(l-u),n.copy(i).addScaledVector(os,r);Fd.subVectors(e,a);let h=os.dot(Fd),m=ls.dot(Fd);if(m>=0&&h<=m)return n.copy(a);let _=h*d-l*m;if(_<=0&&d>=0&&m<=0)return o=d/(d-m),n.copy(i).addScaledVector(ls,o);let M=u*m-h*c;if(M<=0&&c-u>=0&&h-m>=0)return gp.subVectors(a,s),o=(c-u)/(c-u+(h-m)),n.copy(s).addScaledVector(gp,o);let p=1/(M+_+f);return r=_*p,o=f*p,n.copy(i).addScaledVector(os,r).addScaledVector(ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Lo={h:0,s:0,l:0};fe=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,n),this}setRGB(e,n,i,s=rt.workingColorSpace){return this.r=e,this.g=n,this.b=i,rt.toWorkingColorSpace(this,s),this}setHSL(e,n,i,s=rt.workingColorSpace){if(e=I9(e,1),n=Ve(n,0,1),i=Ve(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=zd(r,a,e+1/3),this.g=zd(r,a,e),this.b=zd(r,a,e-1/3)}return rt.toWorkingColorSpace(this,s),this}setStyle(e,n=St){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,n);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=St){let i=Lp[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jt(e.r),this.g=Jt(e.g),this.b=Jt(e.b),this}copyLinearToSRGB(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return rt.fromWorkingColorSpace(Te.copy(this),e),Math.round(Ve(Te.r*255,0,255))*65536+Math.round(Ve(Te.g*255,0,255))*256+Math.round(Ve(Te.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=rt.workingColorSpace){rt.fromWorkingColorSpace(Te.copy(this),n);let i=Te.r,s=Te.g,a=Te.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,d,u=(o+r)/2;if(o===r)l=0,d=0;else{let c=r-o;switch(d=u<=.5?c/(r+o):c/(2-r-o),r){case i:l=(s-a)/c+(s<a?6:0);break;case s:l=(a-i)/c+2;break;case a:l=(i-s)/c+4;break}l/=6}return e.h=l,e.s=d,e.l=u,e}getRGB(e,n=rt.workingColorSpace){return rt.fromWorkingColorSpace(Te.copy(this),n),e.r=Te.r,e.g=Te.g,e.b=Te.b,e}getStyle(e=St){rt.fromWorkingColorSpace(Te.copy(this),e);let n=Te.r,i=Te.g,s=Te.b;return e!==St?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Rn),this.setHSL(Rn.h+e,Rn.s+n,Rn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Rn),e.getHSL(Lo);let i=wd(Rn.h,Lo.h,n),s=wd(Rn.s,Lo.s,n),a=wd(Rn.l,Lo.l,n);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Te=new fe;fe.NAMES=Lp;N9=0,Kd=class extends fs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:N9++}),this.uuid=Ua(),this.name="",this.blending=N1,this.side=Gd,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=O1,this.blendDst=z1,this.blendEquation=B1,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=Uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Q1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==N1&&(i.blending=this.blending),this.side!==Gd&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==O1&&(i.blendSrc=this.blendSrc),this.blendDst!==z1&&(i.blendDst=this.blendDst),this.blendEquation!==B1&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Uo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Q1&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Jd=class extends Kd{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ra,this.combine=v9,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},oe=new C,Io=new _e,Dn=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=ep,this.updateRanges=[],this.gpuType=C9,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Io.fromBufferAttribute(this,n),Io.applyMatrix3(e),this.setXY(n,Io.x,Io.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)oe.fromBufferAttribute(this,n),oe.applyMatrix3(e),this.setXYZ(n,oe.x,oe.y,oe.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)oe.fromBufferAttribute(this,n),oe.applyMatrix4(e),this.setXYZ(n,oe.x,oe.y,oe.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)oe.fromBufferAttribute(this,n),oe.applyNormalMatrix(e),this.setXYZ(n,oe.x,oe.y,oe.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)oe.fromBufferAttribute(this,n),oe.transformDirection(e),this.setXYZ(n,oe.x,oe.y,oe.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=La(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=ze(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=La(n,this.array)),n}setX(e,n){return this.normalized&&(n=ze(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=La(n,this.array)),n}setY(e,n){return this.normalized&&(n=ze(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=La(n,this.array)),n}setZ(e,n){return this.normalized&&(n=ze(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=La(n,this.array)),n}setW(e,n){return this.normalized&&(n=ze(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=ze(n,this.array),i=ze(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=ze(n,this.array),i=ze(i,this.array),s=ze(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,a){return e*=this.itemSize,this.normalized&&(n=ze(n,this.array),i=ze(i,this.array),s=ze(s,this.array),a=ze(a,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ep&&(e.usage=this.usage),e}},jd=class extends Dn{constructor(e,n,i){super(new Uint16Array(e),n,i)}},Qd=class extends Dn{constructor(e,n,i){super(new Uint32Array(e),n,i)}},jt=class extends Dn{constructor(e,n,i){super(new Float32Array(e),n,i)}},B9=0,at=new Rt,Hd=new Un,ds=new C,Ke=new li,Ea=new li,me=new C,Da=class t extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B9++}),this.uuid=Ua(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(A9(e)?Qd:jd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new H().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return at.makeRotationFromQuaternion(e),this.applyMatrix4(at),this}rotateX(e){return at.makeRotationX(e),this.applyMatrix4(at),this}rotateY(e){return at.makeRotationY(e),this.applyMatrix4(at),this}rotateZ(e){return at.makeRotationZ(e),this.applyMatrix4(at),this}translate(e,n,i){return at.makeTranslation(e,n,i),this.applyMatrix4(at),this}scale(e,n,i){return at.makeScale(e,n,i),this.applyMatrix4(at),this}lookAt(e){return Hd.lookAt(e),Hd.updateMatrix(),this.applyMatrix4(Hd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new jt(i,3))}else{for(let i=0,s=n.count;i<s;i++){let a=e[i];n.setXYZ(i,a.x,a.y,a.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];Ke.setFromBufferAttribute(a),this.morphTargetsRelative?(me.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(me),me.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(me)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new No);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(Ke.setFromBufferAttribute(e),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];Ea.setFromBufferAttribute(o),this.morphTargetsRelative?(me.addVectors(Ke.min,Ea.min),Ke.expandByPoint(me),me.addVectors(Ke.max,Ea.max),Ke.expandByPoint(me)):(Ke.expandByPoint(Ea.min),Ke.expandByPoint(Ea.max))}Ke.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)me.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(me));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let d=0,u=o.count;d<u;d++)me.fromBufferAttribute(o,d),l&&(ds.fromBufferAttribute(e,d),me.add(ds)),s=Math.max(s,i.distanceToSquared(me))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dn(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<i.count;I++)o[I]=new C,l[I]=new C;let d=new C,u=new C,c=new C,f=new _e,h=new _e,m=new _e,_=new C,M=new C;function p(I,U,P){d.fromBufferAttribute(i,I),u.fromBufferAttribute(i,U),c.fromBufferAttribute(i,P),f.fromBufferAttribute(a,I),h.fromBufferAttribute(a,U),m.fromBufferAttribute(a,P),u.sub(d),c.sub(d),h.sub(f),m.sub(f);let O=1/(h.x*m.y-m.x*h.y);isFinite(O)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(c,-h.y).multiplyScalar(O),M.copy(c).multiplyScalar(h.x).addScaledVector(u,-m.x).multiplyScalar(O),o[I].add(_),o[U].add(_),o[P].add(_),l[I].add(M),l[U].add(M),l[P].add(M))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let I=0,U=g.length;I<U;++I){let P=g[I],O=P.start,T=P.count;for(let R=O,z=O+T;R<z;R+=3)p(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let y=new C,S=new C,w=new C,E=new C;function L(I){w.fromBufferAttribute(s,I),E.copy(w);let U=o[I];y.copy(U),y.sub(w.multiplyScalar(w.dot(U))).normalize(),S.crossVectors(E,U);let O=S.dot(l[I])<0?-1:1;r.setXYZW(I,y.x,y.y,y.z,O)}for(let I=0,U=g.length;I<U;++I){let P=g[I],O=P.start,T=P.count;for(let R=O,z=O+T;R<z;R+=3)L(e.getX(R+0)),L(e.getX(R+1)),L(e.getX(R+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Dn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);let s=new C,a=new C,r=new C,o=new C,l=new C,d=new C,u=new C,c=new C;if(e)for(let f=0,h=e.count;f<h;f+=3){let m=e.getX(f+0),_=e.getX(f+1),M=e.getX(f+2);s.fromBufferAttribute(n,m),a.fromBufferAttribute(n,_),r.fromBufferAttribute(n,M),u.subVectors(r,a),c.subVectors(s,a),u.cross(c),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),d.fromBufferAttribute(i,M),o.add(u),l.add(u),d.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(M,d.x,d.y,d.z)}else for(let f=0,h=n.count;f<h;f+=3)s.fromBufferAttribute(n,f+0),a.fromBufferAttribute(n,f+1),r.fromBufferAttribute(n,f+2),u.subVectors(r,a),c.subVectors(s,a),u.cross(c),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)me.fromBufferAttribute(e,n),me.normalize(),e.setXYZ(n,me.x,me.y,me.z)}toNonIndexed(){function e(o,l){let d=o.array,u=o.itemSize,c=o.normalized,f=new d.constructor(l.length*u),h=0,m=0;for(let _=0,M=l.length;_<M;_++){o.isInterleavedBufferAttribute?h=l[_]*o.data.stride+o.offset:h=l[_]*u;for(let p=0;p<u;p++)f[m++]=d[h++]}return new Dn(f,u,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],d=e(l,i);n.setAttribute(o,d)}let a=this.morphAttributes;for(let o in a){let l=[],d=a[o];for(let u=0,c=d.length;u<c;u++){let f=d[u],h=e(f,i);l.push(h)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let d=r[o];n.addGroup(d.start,d.count,d.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let d in l)l[d]!==void 0&&(e[d]=l[d]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let d=i[l];e.data.attributes[l]=d.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let d=this.morphAttributes[l],u=[];for(let c=0,f=d.length;c<f;c++){let h=d[c];u.push(h.toJSON(e.data))}u.length>0&&(s[l]=u,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(n));let s=e.attributes;for(let d in s){let u=s[d];this.setAttribute(d,u.clone(n))}let a=e.morphAttributes;for(let d in a){let u=[],c=a[d];for(let f=0,h=c.length;f<h;f++)u.push(c[f].clone(n));this.morphAttributes[d]=u}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let d=0,u=r.length;d<u;d++){let c=r[d];this.addGroup(c.start,c.count,c.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xp=new Rt,ai=new Zd,Ao=new No,yp=new C,To=new C,Eo=new C,bo=new C,Vd=new C,Po=new C,_p=new C,Ro=new C,Bo=class extends Un{constructor(e=new Da,n=new Jd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){Po.set(0,0,0);for(let l=0,d=a.length;l<d;l++){let u=o[l],c=a[l];u!==0&&(Vd.fromBufferAttribute(c,e),r?Po.addScaledVector(Vd,u):Po.addScaledVector(Vd.sub(n),u))}n.add(Po)}return n}raycast(e,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ao.copy(i.boundingSphere),Ao.applyMatrix4(a),ai.copy(e.ray).recast(e.near),!(Ao.containsPoint(ai.origin)===!1&&(ai.intersectSphere(Ao,yp)===null||ai.origin.distanceToSquared(yp)>(e.far-e.near)**2))&&(xp.copy(a).invert(),ai.copy(e.ray).applyMatrix4(xp),!(i.boundingBox!==null&&ai.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,ai)))}_computeIntersections(e,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,d=a.attributes.uv,u=a.attributes.uv1,c=a.attributes.normal,f=a.groups,h=a.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,_=f.length;m<_;m++){let M=f[m],p=r[M.materialIndex],g=Math.max(M.start,h.start),y=Math.min(o.count,Math.min(M.start+M.count,h.start+h.count));for(let S=g,w=y;S<w;S+=3){let E=o.getX(S),L=o.getX(S+1),I=o.getX(S+2);s=Do(this,p,e,i,d,u,c,E,L,I),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=M.materialIndex,n.push(s))}}else{let m=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let M=m,p=_;M<p;M+=3){let g=o.getX(M),y=o.getX(M+1),S=o.getX(M+2);s=Do(this,r,e,i,d,u,c,g,y,S),s&&(s.faceIndex=Math.floor(M/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,_=f.length;m<_;m++){let M=f[m],p=r[M.materialIndex],g=Math.max(M.start,h.start),y=Math.min(l.count,Math.min(M.start+M.count,h.start+h.count));for(let S=g,w=y;S<w;S+=3){let E=S,L=S+1,I=S+2;s=Do(this,p,e,i,d,u,c,E,L,I),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=M.materialIndex,n.push(s))}}else{let m=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let M=m,p=_;M<p;M+=3){let g=M,y=M+1,S=M+2;s=Do(this,r,e,i,d,u,c,g,y,S),s&&(s.faceIndex=Math.floor(M/3),n.push(s))}}}};H9=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V9=`#ifdef USE_ALPHAHASH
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
#endif`,G9=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W9=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q9=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X9=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y9=`#ifdef USE_AOMAP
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
#endif`,Z9=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$9=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,K9=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J9=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j9=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q9=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,em=`#ifdef USE_IRIDESCENCE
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
#endif`,tm=`#ifdef USE_BUMPMAP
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,um=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,cm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,fm=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_m=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tm=`#ifdef USE_GRADIENTMAP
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
}`,Em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rm=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Dm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Om=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Km=`#if defined( USE_POINTS_UV )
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
#endif`,Jm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e4=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t4=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n4=`#ifdef USE_MORPHTARGETS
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
#endif`,i4=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s4=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,a4=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,r4=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o4=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l4=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,d4=`#ifdef USE_NORMALMAP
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
#endif`,u4=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c4=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f4=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h4=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p4=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m4=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,g4=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x4=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y4=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_4=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v4=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S4=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M4=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,w4=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,C4=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,L4=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,I4=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A4=`#ifdef USE_SKINNING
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
#endif`,T4=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E4=`#ifdef USE_SKINNING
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
#endif`,b4=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P4=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R4=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D4=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k4=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,U4=`#ifdef USE_TRANSMISSION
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
#endif`,F4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H4=`uniform sampler2D t2D;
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
}`,V4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G4=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X4=`#include <common>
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
}`,Y4=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Z4=`#define DISTANCE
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
}`,$4=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,K4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j4=`uniform float scale;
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
}`,Q4=`uniform vec3 diffuse;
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
}`,e5=`#include <common>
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
}`,t5=`uniform vec3 diffuse;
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
}`,n5=`#define LAMBERT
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
}`,i5=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,s5=`#define MATCAP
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
}`,a5=`#define MATCAP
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
}`,r5=`#define NORMAL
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
}`,o5=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,l5=`#define PHONG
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
}`,d5=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,u5=`#define STANDARD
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
}`,c5=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,f5=`#define TOON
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
}`,h5=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,p5=`uniform float size;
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
}`,m5=`uniform vec3 diffuse;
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
}`,g5=`#include <common>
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
}`,x5=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,y5=`uniform float rotation;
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
}`,_5=`uniform vec3 diffuse;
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
}`,W={alphahash_fragment:H9,alphahash_pars_fragment:V9,alphamap_fragment:G9,alphamap_pars_fragment:W9,alphatest_fragment:q9,alphatest_pars_fragment:X9,aomap_fragment:Y9,aomap_pars_fragment:Z9,batching_pars_vertex:$9,batching_vertex:K9,begin_vertex:J9,beginnormal_vertex:j9,bsdfs:Q9,iridescence_fragment:em,bumpmap_pars_fragment:tm,clipping_planes_fragment:nm,clipping_planes_pars_fragment:im,clipping_planes_pars_vertex:sm,clipping_planes_vertex:am,color_fragment:rm,color_pars_fragment:om,color_pars_vertex:lm,color_vertex:dm,common:um,cube_uv_reflection_fragment:cm,defaultnormal_vertex:fm,displacementmap_pars_vertex:hm,displacementmap_vertex:pm,emissivemap_fragment:mm,emissivemap_pars_fragment:gm,colorspace_fragment:xm,colorspace_pars_fragment:ym,envmap_fragment:_m,envmap_common_pars_fragment:vm,envmap_pars_fragment:Sm,envmap_pars_vertex:Mm,envmap_physical_pars_fragment:Dm,envmap_vertex:wm,fog_vertex:Cm,fog_pars_vertex:Lm,fog_fragment:Im,fog_pars_fragment:Am,gradientmap_pars_fragment:Tm,lightmap_pars_fragment:Em,lights_lambert_fragment:bm,lights_lambert_pars_fragment:Pm,lights_pars_begin:Rm,lights_toon_fragment:km,lights_toon_pars_fragment:Um,lights_phong_fragment:Fm,lights_phong_pars_fragment:Nm,lights_physical_fragment:Bm,lights_physical_pars_fragment:Om,lights_fragment_begin:zm,lights_fragment_maps:Hm,lights_fragment_end:Vm,logdepthbuf_fragment:Gm,logdepthbuf_pars_fragment:Wm,logdepthbuf_pars_vertex:qm,logdepthbuf_vertex:Xm,map_fragment:Ym,map_pars_fragment:Zm,map_particle_fragment:$m,map_particle_pars_fragment:Km,metalnessmap_fragment:Jm,metalnessmap_pars_fragment:jm,morphinstance_vertex:Qm,morphcolor_vertex:e4,morphnormal_vertex:t4,morphtarget_pars_vertex:n4,morphtarget_vertex:i4,normal_fragment_begin:s4,normal_fragment_maps:a4,normal_pars_fragment:r4,normal_pars_vertex:o4,normal_vertex:l4,normalmap_pars_fragment:d4,clearcoat_normal_fragment_begin:u4,clearcoat_normal_fragment_maps:c4,clearcoat_pars_fragment:f4,iridescence_pars_fragment:h4,opaque_fragment:p4,packing:m4,premultiplied_alpha_fragment:g4,project_vertex:x4,dithering_fragment:y4,dithering_pars_fragment:_4,roughnessmap_fragment:v4,roughnessmap_pars_fragment:S4,shadowmap_pars_fragment:M4,shadowmap_pars_vertex:w4,shadowmap_vertex:C4,shadowmask_pars_fragment:L4,skinbase_vertex:I4,skinning_pars_vertex:A4,skinning_vertex:T4,skinnormal_vertex:E4,specularmap_fragment:b4,specularmap_pars_fragment:P4,tonemapping_fragment:R4,tonemapping_pars_fragment:D4,transmission_fragment:k4,transmission_pars_fragment:U4,uv_pars_fragment:F4,uv_pars_vertex:N4,uv_vertex:B4,worldpos_vertex:O4,background_vert:z4,background_frag:H4,backgroundCube_vert:V4,backgroundCube_frag:G4,cube_vert:W4,cube_frag:q4,depth_vert:X4,depth_frag:Y4,distanceRGBA_vert:Z4,distanceRGBA_frag:$4,equirect_vert:K4,equirect_frag:J4,linedashed_vert:j4,linedashed_frag:Q4,meshbasic_vert:e5,meshbasic_frag:t5,meshlambert_vert:n5,meshlambert_frag:i5,meshmatcap_vert:s5,meshmatcap_frag:a5,meshnormal_vert:r5,meshnormal_frag:o5,meshphong_vert:l5,meshphong_frag:d5,meshphysical_vert:u5,meshphysical_frag:c5,meshtoon_vert:f5,meshtoon_frag:h5,points_vert:p5,points_frag:m5,shadow_vert:g5,shadow_frag:x5,sprite_vert:y5,sprite_frag:_5},D={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},vp={basic:{uniforms:He([D.common,D.specularmap,D.envmap,D.aomap,D.lightmap,D.fog]),vertexShader:W.meshbasic_vert,fragmentShader:W.meshbasic_frag},lambert:{uniforms:He([D.common,D.specularmap,D.envmap,D.aomap,D.lightmap,D.emissivemap,D.bumpmap,D.normalmap,D.displacementmap,D.fog,D.lights,{emissive:{value:new fe(0)}}]),vertexShader:W.meshlambert_vert,fragmentShader:W.meshlambert_frag},phong:{uniforms:He([D.common,D.specularmap,D.envmap,D.aomap,D.lightmap,D.emissivemap,D.bumpmap,D.normalmap,D.displacementmap,D.fog,D.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:W.meshphong_vert,fragmentShader:W.meshphong_frag},standard:{uniforms:He([D.common,D.envmap,D.aomap,D.lightmap,D.emissivemap,D.bumpmap,D.normalmap,D.displacementmap,D.roughnessmap,D.metalnessmap,D.fog,D.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag},toon:{uniforms:He([D.common,D.aomap,D.lightmap,D.emissivemap,D.bumpmap,D.normalmap,D.displacementmap,D.gradientmap,D.fog,D.lights,{emissive:{value:new fe(0)}}]),vertexShader:W.meshtoon_vert,fragmentShader:W.meshtoon_frag},matcap:{uniforms:He([D.common,D.bumpmap,D.normalmap,D.displacementmap,D.fog,{matcap:{value:null}}]),vertexShader:W.meshmatcap_vert,fragmentShader:W.meshmatcap_frag},points:{uniforms:He([D.points,D.fog]),vertexShader:W.points_vert,fragmentShader:W.points_frag},dashed:{uniforms:He([D.common,D.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:W.linedashed_vert,fragmentShader:W.linedashed_frag},depth:{uniforms:He([D.common,D.displacementmap]),vertexShader:W.depth_vert,fragmentShader:W.depth_frag},normal:{uniforms:He([D.common,D.bumpmap,D.normalmap,D.displacementmap,{opacity:{value:1}}]),vertexShader:W.meshnormal_vert,fragmentShader:W.meshnormal_frag},sprite:{uniforms:He([D.sprite,D.fog]),vertexShader:W.sprite_vert,fragmentShader:W.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:W.background_vert,fragmentShader:W.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:W.backgroundCube_vert,fragmentShader:W.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:W.cube_vert,fragmentShader:W.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:W.equirect_vert,fragmentShader:W.equirect_frag},distanceRGBA:{uniforms:He([D.common,D.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:W.distanceRGBA_vert,fragmentShader:W.distanceRGBA_frag},shadow:{uniforms:He([D.lights,D.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:W.shadow_vert,fragmentShader:W.shadow_frag}};vp.physical={uniforms:He([vp.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag};ri=(1+Math.sqrt(5))/2,us=1/ri,A8=[new C(-ri,us,0),new C(ri,us,0),new C(-us,0,ri),new C(us,0,ri),new C(0,ri,-us),new C(0,ri,us),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],T8=new Float32Array(16),E8=new Float32Array(9),b8=new Float32Array(4),P8={[H1]:V1,[G1]:X1,[W1]:Y1,[Uo]:q1,[V1]:H1,[X1]:G1,[Y1]:W1,[q1]:Uo},Oo=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},ka=class t extends Da{constructor(e=1,n=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let d=this;s=Math.floor(s),a=Math.floor(a);let u=[],c=[],f=[],h=[],m=0,_=[],M=i/2,p=0;g(),r===!1&&(e>0&&y(!0),n>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(h,2));function g(){let S=new C,w=new C,E=0,L=(n-e)/i;for(let I=0;I<=a;I++){let U=[],P=I/a,O=P*(n-e)+e;for(let T=0;T<=s;T++){let R=T/s,z=R*l+o,De=Math.sin(z),ve=Math.cos(z);w.x=O*De,w.y=-P*i+M,w.z=O*ve,c.push(w.x,w.y,w.z),S.set(De,L,ve).normalize(),f.push(S.x,S.y,S.z),h.push(R,1-P),U.push(m++)}_.push(U)}for(let I=0;I<s;I++)for(let U=0;U<a;U++){let P=_[U][I],O=_[U+1][I],T=_[U+1][I+1],R=_[U][I+1];(e>0||U!==0)&&(u.push(P,O,R),E+=3),(n>0||U!==a-1)&&(u.push(O,T,R),E+=3)}d.addGroup(p,E,0),p+=E}function y(S){let w=m,E=new _e,L=new C,I=0,U=S===!0?e:n,P=S===!0?1:-1;for(let T=1;T<=s;T++)c.push(0,M*P,0),f.push(0,P,0),h.push(.5,.5),m++;let O=m;for(let T=0;T<=s;T++){let z=T/s*l+o,De=Math.cos(z),ve=Math.sin(z);L.x=U*ve,L.y=M*P,L.z=U*De,c.push(L.x,L.y,L.z),f.push(0,P,0),E.x=De*.5+.5,E.y=ve*.5*P+.5,h.push(E.x,E.y),m++}for(let T=0;T<s;T++){let R=w+T,z=O+T;S===!0?u.push(z,z+1,R):u.push(z+1,z,R),I+=3}d.addGroup(p,I,S===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hs=class t extends Da{constructor(e=1,n=.4,i=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:s,arc:a},i=Math.floor(i),s=Math.floor(s);let r=[],o=[],l=[],d=[],u=new C,c=new C,f=new C;for(let h=0;h<=i;h++)for(let m=0;m<=s;m++){let _=m/s*a,M=h/i*Math.PI*2;c.x=(e+n*Math.cos(M))*Math.cos(_),c.y=(e+n*Math.cos(M))*Math.sin(_),c.z=n*Math.sin(M),o.push(c.x,c.y,c.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(c,u).normalize(),l.push(f.x,f.y,f.z),d.push(m/s),d.push(h/i)}for(let h=1;h<=i;h++)for(let m=1;m<=s;m++){let _=(s+1)*h+m-1,M=(s+1)*(h-1)+m-1,p=(s+1)*(h-1)+m,g=(s+1)*h+m;r.push(_,M,g),r.push(M,p,g)}this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};ps=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];e:{t:{let r;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],e<s)break t}r=n.length;break n}if(!(e>=a)){let o=n[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],e>=a)break t}r=i,i=0;break n}break e}for(;i<r;){let o=i+r>>>1;e<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},eu=class extends ps{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:K1,endingEnd:K1}}intervalChanged_(e,n,i){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case J1:a=e,o=2*n-i;break;case j1:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case J1:r=e,l=2*i-n;break;case j1:r=1,l=i+s[1]-s[0];break;default:r=e-1,l=n}let d=(i-n)*.5,u=this.valueSize;this._weightPrev=d/(n-o),this._weightNext=d/(l-i),this._offsetPrev=a*u,this._offsetNext=r*u}interpolate_(e,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,d=l-o,u=this._offsetPrev,c=this._offsetNext,f=this._weightPrev,h=this._weightNext,m=(i-n)/(s-n),_=m*m,M=_*m,p=-f*M+2*f*_-f*m,g=(1+f)*M+(-1.5-2*f)*_+(-.5+f)*m+1,y=(-1-h)*M+(1.5+h)*_+.5*m,S=h*M-h*_;for(let w=0;w!==o;++w)a[w]=p*r[u+w]+g*r[d+w]+y*r[l+w]+S*r[c+w];return a}},tu=class extends ps{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,d=l-o,u=(i-n)/(s-n),c=1-u;for(let f=0;f!==o;++f)a[f]=r[d+f]*c+r[l+f]*u;return a}},nu=class extends ps{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Mt=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ko(n,this.TimeBufferType),this.values=ko(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:ko(e.times,Array),values:ko(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new nu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case Fo:n=this.InterpolantFactoryMethodDiscrete;break;case Wd:n=this.InterpolantFactoryMethodLinear;break;case Md:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fo;case this.InterpolantFactoryMethodLinear:return Wd;case this.InterpolantFactoryMethodSmooth:return Md}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e}return this}trim(e,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<e;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&v5(s))for(let o=0,l=s.length;o!==l;++o){let d=s[o];if(isNaN(d)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,d),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Md,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,d=e[o],u=e[o+1];if(d!==u&&(o!==1||d!==e[0]))if(s)l=!0;else{let c=o*i,f=c-i,h=c+i;for(let m=0;m!==i;++m){let _=n[c+m];if(_!==n[f+m]||_!==n[h+m]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let c=o*i,f=r*i;for(let h=0;h!==i;++h)n[f+h]=n[c+h]}++r}}if(a>0){e[r]=e[a];for(let o=a*i,l=r*i,d=0;d!==i;++d)n[l+d]=n[o+d];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=n.slice(0,r*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,s}};Mt.prototype.TimeBufferType=Float32Array;Mt.prototype.ValueBufferType=Float32Array;Mt.prototype.DefaultInterpolation=Wd;di=class extends Mt{constructor(e,n,i){super(e,n,i)}};di.prototype.ValueTypeName="bool";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=Fo;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;iu=class extends Mt{};iu.prototype.ValueTypeName="color";su=class extends Mt{};su.prototype.ValueTypeName="number";au=class extends ps{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),d=e*o;for(let u=d+o;d!==u;d+=4)kn.slerpFlat(a,0,r,d-o,r,d,l);return a}},zo=class extends Mt{InterpolantFactoryMethodLinear(e){return new au(this.times,this.values,this.getValueSize(),e)}};zo.prototype.ValueTypeName="quaternion";zo.prototype.InterpolantFactoryMethodSmooth=void 0;ui=class extends Mt{constructor(e,n,i){super(e,n,i)}};ui.prototype.ValueTypeName="string";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=Fo;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;ru=class extends Mt{};ru.prototype.ValueTypeName="vector";ou=class{constructor(e,n,i){let s=this,a=!1,r=0,o=0,l,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(u){o++,a===!1&&s.onStart!==void 0&&s.onStart(u,r,o),a=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,c){return d.push(u,c),this},this.removeHandler=function(u){let c=d.indexOf(u);return c!==-1&&d.splice(c,2),this},this.getHandler=function(u){for(let c=0,f=d.length;c<f;c+=2){let h=d[c],m=d[c+1];if(h.global&&(h.lastIndex=0),h.test(u))return m}return null}}},S5=new ou,lu=class{constructor(e){this.manager=e!==void 0?e:S5,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,a){i.load(e,s,n,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};lu.DEFAULT_MATERIAL_NAME="__DEFAULT";uu="\\[\\]\\.:\\/",M5=new RegExp("["+uu+"]","g"),cu="[^"+uu+"]",w5="[^"+uu.replace("\\.","")+"]",C5=/((?:WC+[\/:])*)/.source.replace("WC",cu),L5=/(WCOD+)?/.source.replace("WCOD",w5),I5=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),A5=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),T5=new RegExp("^"+C5+L5+I5+A5+"$"),E5=["material","materials","bones","map"],du=class{constructor(e,n,i){let s=i||ee.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},ee=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(M5,"")}static parseTrackName(e){let n=T5.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);E5.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let d=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===d){d=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(d!==void 0){if(e[d]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}let r=e[s];if(r===void 0){let d=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+d+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ee.Composite=du;ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ee.prototype.GetterByBindingType=[ee.prototype._getValue_direct,ee.prototype._getValue_array,ee.prototype._getValue_arrayElement,ee.prototype._getValue_toArray];ee.prototype.SetterByBindingTypeAndVersioning=[[ee.prototype._setValue_direct,ee.prototype._setValue_direct_setNeedsUpdate,ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_array,ee.prototype._setValue_array_setNeedsUpdate,ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_arrayElement,ee.prototype._setValue_arrayElement_setNeedsUpdate,ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_fromArray,ee.prototype._setValue_fromArray_setNeedsUpdate,ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];R8=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function fu(){let t=(0,ot.useRef)(),e=(0,ot.useRef)(!1),[n,i]=(0,ot.useState)(!0);return(0,ot.useEffect)(()=>{let s=t.current,a=s.getContext("2d"),r=new Oo,o=[];function l(p,g,y,S,w,E,L=[1,1,1]){let I=new Bo(p);I.position.set(g,y,S),I.rotation.set(...w),I.scale.set(...L),r.add(I);let U=p.index?p.toNonIndexed():p,P=[];for(let O=0;O<U.attributes.position.count;O+=3)P.push([0,1,2].map(T=>new C().fromBufferAttribute(U.attributes.position,O+T)));o.push({object:I,faces:P,color:E})}let d=[176,176,190],u=[30,28,37];l(new hs(1.32,.126,12,48,Math.PI),0,.02,0,[0,0,0],d,[1,1.08,2.25]),l(new hs(1.23,.112,12,48,Math.PI),0,.02,0,[0,0,0],u,[1,1.07,2.35]);for(let p of[-1,1]){l(new ka(.09,.085,.64,18),p*1.32,-.24,0,[0,0,0],d,[1,1,2.7]);for(let[g,y,S,w]of[[1.26,.66,.24,d],[1.4,.57,.075,u],[1.448,.54,.053,d],[1.48,.42,.022,[156,156,173]],[1.1,.62,.18,u],[.91,.51,.14,[12,10,20]]])l(new ka(y,y,S,40),p*g,-.71,0,[0,0,Math.PI/2],w,[1.15,1,1]);l(new hs(.49,.175,14,40),p*.89,-.71,0,[0,Math.PI/2,0],u,[1,1.16,1])}let c=.68,f=.2,h=null,m,_=0;s.onpointerdown=p=>{h=[p.clientX,p.clientY],s.setPointerCapture(p.pointerId)},s.onpointermove=p=>{h&&(c+=(p.clientX-h[0])*.013,f=Math.max(-1.4,Math.min(1.4,f+(p.clientY-h[1])*.012)),h=[p.clientX,p.clientY])},s.onpointerup=s.onpointercancel=()=>h=null;function M(p){if(m=requestAnimationFrame(M),p-_<40)return;_=p,!h&&!e.current&&(c+=.014),r.rotation.set(f,c,-.16),r.updateMatrixWorld();let g=[];for(let{object:y,faces:S,color:w}of o)for(let E of S){let[L,I,U]=E.map(R=>R.clone().applyMatrix4(y.matrixWorld)),P=new C().crossVectors(I.clone().sub(L),U.clone().sub(L)).normalize();if(P.z<=0)continue;let O=.54+.42*P.y+.19*P.z-.18*P.x,T=Math.pow(Math.max(0,.45*P.x+.58*P.y+.678*P.z),18)*95;g.push([L.z+I.z+U.z,L,I,U,"rgb("+w.map(R=>Math.round(R*O+T)).join(",")+")"])}a.clearRect(0,0,800,640),a.lineWidth=1.15;for(let[,y,S,w,E]of g.sort((L,I)=>L[0]-I[0]))a.beginPath(),a.moveTo(400+155*y.x,320-155*y.y),a.lineTo(400+155*S.x,320-155*S.y),a.lineTo(400+155*w.x,320-155*w.y),a.closePath(),a.fillStyle=a.strokeStyle=E,a.fill(),a.stroke()}return m=requestAnimationFrame(M),()=>cancelAnimationFrame(m)},[]),ot.default.createElement("div",{className:"viewer"},ot.default.createElement("canvas",{width:"800",height:"640",ref:t}),ot.default.createElement("p",null,"Drag to rotate the Sonic Pro concept model."),ot.default.createElement("button",{className:"outlined",onClick:()=>{e.current=n,i(!n)}},n?"Pause":"Resume"," rotation"))}var ot,Ap=V(()=>{ot=On(tn());Ip()});var ci,Tp=V(()=>{ci={"embed.weight":[[.4151637852191925,.19587619602680206,.9065678715705872,-.42143359780311584,-1.0428613424301147,-.14569419622421265,-.9469165205955505,.8619818091392517,-.7182666063308716,-1.44389009475708,.3154258131980896,-1.821460247039795,-.6908056139945984,-.8982514142990112,-.7768551707267761,.02329220063984394],[-.2758635878562927,-.6460387706756592,-.1261121928691864,-1.0217530727386475,-1.397444486618042,-.48882320523262024,-.11103329807519913,.8660926818847656,-2.5463664531707764,2.425776481628418,.7131428122520447,-.8603023290634155,-.6346070170402527,-.3718804121017456,.20387490093708038,-1.0044304132461548],[-.15924839675426483,1.1695263385772705,-.227565199136734,.38259708881378174,-.9540315270423889,-.3657532036304474,-.33590981364250183,.7734946012496948,-.9218999147415161,.6825639009475708,.45330479741096497,.6349712014198303,-1.2996271848678589,.4293886125087738,-.5119211077690125,2.1140964031219482],[.9701281785964966,2.3144614696502686,-.6624950170516968,-3.005204200744629,1.0818244218826294,1.6731094121932983,1.837353229522705,-.6548383831977844,.5099859237670898,-.4153890013694763,-1.9961482286453247,-1.0617414712905884,-1.3821313381195068,1.2647489309310913,-1.9062695503234863,-.017371399328112602],[-1.368335485458374,1.4938585758209229,.7179896831512451,-1.061397671699524,1.6122429370880127,1.401769757270813,-1.0474028587341309,-.05415689945220947,.15056070685386658,.8258365988731384,.7453861832618713,-1.1749942302703857,1.3895524740219116,-.47160470485687256,.5253360867500305,-.6767736077308655],[-.677272379398346,-.08800250291824341,-1.5276212692260742,.5658019781112671,-1.0642062425613403,-.6955310106277466,-.81559157371521,-1.4096976518630981,1.196476936340332,-1.0723638534545898,-.6990900039672852,-.7957792282104492,-.43748900294303894,1.515548825263977,-1.0906517505645752,-1.5643752813339233],[-.3116619884967804,.6703513860702515,-.5418127775192261,-1.1017416715621948,.37596410512924194,-1.470885992050171,-1.7719447612762451,-.7461642026901245,-.9234663248062134,.30581900477409363,.16457180678844452,-2.934570789337158,-.9425650835037231,.6977735161781311,-.16608020663261414,-.8266018033027649],[.27225419878959656,.29232481122016907,-.057792600244283676,-.21522459387779236,1.3527623414993286,-.018944500014185905,.6364691853523254,1.587438702583313,-.6379287838935852,-.17875799536705017,-2.6242029666900635,-1.1172082424163818,.8985599279403687,-.7210682034492493,-.4820254147052765,-.46754521131515503],[.1452993005514145,-.28741130232810974,.09874109923839569,-.335030198097229,-2.2974398136138916,-.8350585103034973,-.7745543718338013,-.3393847942352295,-.023106200620532036,-1.2275464534759521,.23350009322166443,2.0791361331939697,.19847390055656433,-1.6108691692352295,-.7117760181427002,-.03540189936757088],[.5058541893959045,-.056615199893713,-1.0660094022750854,.8896988034248352,1.3301873207092285,-.5011484026908875,-.5839843153953552,2.0063114166259766,-1.8871134519577026,-1.6688090562820435,1.0668721199035645,.36384519934654236,.09425540268421173,.5355021953582764,1.875319242477417,1.4362362623214722],[-1.0935121774673462,.19176580011844635,-1.3245950937271118,.2918415069580078,-.7045834064483643,.8633278012275696,-.48185840249061584,1.8379086256027222,-.4425537884235382,1.150376558303833,-.8444877862930298,-.028385000303387642,-.4607509970664978,1.079707384109497,-.9234305024147034,1.3426916599273682],[-.6821569204330444,1.3755284547805786,-1.5279275178909302,1.350425362586975,-.15582169592380524,-.48938190937042236,1.7480747699737549,.4045971930027008,2.072394847869873,.9175466895103455,-.1126812994480133,-.06619299948215485,.47102800011634827,.9215090274810791,-1.6627264022827148,.08155470341444016],[-1.0264840126037598,.5598015785217285,-1.6696038246154785,-.7641304135322571,-1.3225741386413574,-1.4403353929519653,-1.4241300821304321,-.19069740176200867,-1.156480073928833,.6272895932197571,-.6019077897071838,.19296309351921082,1.0205963850021362,.9294651746749878,-.2613905072212219,-.9625210165977478],[1.148734450340271,-.09703700244426727,1.95391845703125,-.30206841230392456,-2.4041056632995605,-.8447309136390686,.5031757950782776,.2378765046596527,-1.9991507530212402,-.48769640922546387,-1.478407859802246,1.3571783304214478,-1.9505369663238525,2.409543514251709,.5727654099464417,-1.5324499607086182],[1.5021395683288574,.9704905152320862,-1.0397841930389404,-.10213000327348709,.3184165060520172,.7957214117050171,-.6715105772018433,-.884445071220398,-.5232049822807312,-2.0339882373809814,.7207695245742798,-.056302301585674286,1.5446138381958008,-.8145670294761658,-2.043792486190796,-.7106974124908447],[1.372462511062622,.45013150572776794,-1.312380075454712,-1.3865842819213867,-.7724946141242981,-.7009729146957397,1.5042263269424438,1.1725128889083862,.6047015190124512,-.29209619760513306,.9059550762176514,.11464550346136093,.7258960008621216,.6361622214317322,-1.8837637901306152,-.4414294958114624],[.48986339569091797,2.6706080436706543,-.0840224027633667,-.8271238207817078,-1.7492648363113403,.36649349331855774,1.2955882549285889,.5667170286178589,-.414806604385376,-1.3956271409988403,.015147600322961807,-.7449902296066284,1.5235464572906494,2.5426032543182373,.8719267249107361,.29786160588264465],[1.7896528244018555,1.6622002124786377,-1.936231017112732,-.675224781036377,-.042777299880981445,-.07880239933729172,-1.900869369506836,.9510815143585205,.009547100402414799,-2.422455310821533,-1.2333483695983887,.2790507972240448,-1.7275079488754272,.07038810104131699,.36840540170669556,-2.038862943649292],[.03006969951093197,-1.1266236305236816,2.419569730758667,-2.526317834854126,1.044845700263977,-1.7632794380187988,.5304628014564514,.012184999883174896,-.858321487903595,.415982186794281,1.0309392213821411,.7356345057487488,-1.4063477516174316,.03492230176925659,-1.2111811637878418,1.428372859954834],[-.0034954999573528767,-.9989585876464844,.5044928789138794,.17314940690994263,-.6616315841674805,.16753749549388885,.885393500328064,.39240220189094543,.26074010133743286,-.25361698865890503,.03220440074801445,-1.443301796913147,.22883790731430054,-.9670165777206421,-.9059420824050903,1.9885283708572388],[-.05413400009274483,-1.9159486293792725,-.021187400445342064,.15265919268131256,.059594299644231796,2.290255308151245,.6326925158500671,.04237249866127968,.40871909260749817,-1.2680238485336304,.5051321983337402,-.23752880096435547,-1.037034034729004,2.19144868850708,-.05233839899301529,-.16194239258766174],[1.2791470289230347,-.7949098944664001,-.6851767897605896,-1.6846599578857422,-.7262037992477417,-1.0343921184539795,.7966498136520386,-1.6044197082519531,-.4921734035015106,.8190187811851501,.30115601420402527,-.7518259882926941,-1.1878689527511597,-.45555728673934937,.8774896264076233,2.6386353969573975],[1.0003044605255127,.03381400182843208,1.2750279903411865,.9881942868232727,.29880550503730774,-1.0765560865402222,.04320430010557175,.5610077977180481,.6307386159896851,-.6276993751525879,-1.275174856185913,-.03889239951968193,.28851118683815,.8277037143707275,.3684085011482239,2.024627447128296],[.380230188369751,-1.0489320755004883,-.007648199796676636,1.5801570415496826,-.06945080310106277,-.659141480922699,-2.673203468322754,.665448009967804,-.24770499765872955,.7614424824714661,2.3379180431365967,-2.243685722351074,-.9249904751777649,1.5003515481948853,.1518010050058365,.6371785998344421],[1.3634307384490967,-1.8862862586975098,.9193150997161865,.9769319891929626,.4421910047531128,-.8696436882019043,.14612489938735962,.4154106080532074,-.929502010345459,-.4037322998046875,1.5508058071136475,-.32523199915885925,-1.0424376726150513,1.5537117719650269,-2.1123080253601074,-1.8541462421417236],[.806488573551178,.2993468940258026,-.04792489856481552,-.04790259897708893,-.41660380363464355,1.1533982753753662,-2.0598506927490234,1.5976792573928833,.695023775100708,1.1602228879928589,-.8055942058563232,-1.2707722187042236,1.0275297164916992,.7973377704620361,-1.084547519683838,-.8174011707305908],[-2.2334609031677246,-.8654236197471619,-.6994320154190063,-.9682766795158386,.8751065731048584,-.4581277072429657,.857952892780304,.5556538105010986,.6795275807380676,-.5042994022369385,.8102594017982483,-.8418905735015869,1.4959282875061035,.14909499883651733,-.9242873191833496,.8799206018447876],[1.0133355855941772,.7598382830619812,-.43528661131858826,-.18487049639225006,-1.128978967666626,-.3368318974971771,.5971508026123047,-.3373431861400604,1.2870824337005615,-.24618390202522278,-2.1948282718658447,-1.0356887578964233,-2.1439883708953857,-1.1210522651672363,-1.3262805938720703,-2.3433806896209717]],"gru.weight_ih_l0":[[-.3625822961330414,-.10426650196313858,.2628714144229889,.1750859022140503,.15339769423007965,.036766499280929565,-.0647301971912384,-.12811319530010223,-.08879560232162476,.33849048614501953,.5765957832336426,-.0027834998909384012,-.001054299995303154,-.19995619356632233,.6445502042770386,.14087329804897308],[-.10384389758110046,-.09781569987535477,-.07632909715175629,.12269529700279236,.128813698887825,.21488940715789795,-.0509502999484539,-.2524029016494751,.10479190200567245,-.09390679746866226,.22313280403614044,-.2860074043273926,.07421120256185532,-.1454779952764511,1.0145022869110107,.020721599459648132],[-.16751159727573395,-.15887010097503662,.17113849520683289,-.03268380090594292,.19306960701942444,-.39274999499320984,.10365360230207443,-.14937010407447815,.11451180279254913,-.07523450255393982,.2299789935350418,-.07668299973011017,-.30331748723983765,.08987999707460403,.4511899948120117,.22603480517864227],[.09041459858417511,-.2333361953496933,.24464260041713715,.4098410904407501,-.48453179001808167,.38283640146255493,-.0226524006575346,-.19082799553871155,.11739300191402435,-.23453779518604279,-.05467430129647255,.3552854061126709,-.33759841322898865,-.11992549896240234,.025332799181342125,-.06604649871587753],[.3768137991428375,.21639859676361084,-.0823718011379242,-.434158593416214,.1348731964826584,.41861361265182495,.054130300879478455,-.37476059794425964,.061938900500535965,-.21296130120754242,.09166800230741501,-.07602979987859726,.3891479969024658,.0995652973651886,.3722738027572632,.5068092942237854],[-.43037939071655273,-.22730180621147156,-.20122790336608887,.25500059127807617,.17535920441150665,-.5829902291297913,.17143920063972473,-.3725540041923523,.413633793592453,.2457887977361679,-.272216796875,-.2525427043437958,.2051118016242981,.03961290046572685,-.05869150161743164,.1314191073179245],[.28791481256484985,-.06902950257062912,.07678940147161484,.2696341872215271,-.07220520079135895,.23750770092010498,.056563299149274826,-.39797550439834595,.31077539920806885,-.4834108054637909,-.049377501010894775,.6816418170928955,-.2319156974554062,-.6433603763580322,.5754337906837463,.21534009277820587],[-.14234019815921783,-.34780898690223694,.35568779706954956,-.11628980189561844,.18043169379234314,.20154960453510284,.104898601770401,-.20751729607582092,.2830184996128082,.05551360175013542,.36169520020484924,.09056860208511353,.08799780160188675,-.5422989726066589,.2159699946641922,.13748690485954285],[-.4525909125804901,-.2930820882320404,.5388807058334351,-.13961659371852875,.1530732959508896,.46079638600349426,.017485300078988075,-.21448379755020142,-.027900800108909607,.5777587890625,-.3510326147079468,.31795579195022583,-.1552083045244217,.11878190189599991,.05437169969081879,.24863530695438385],[.22117739915847778,-.05253079906105995,.33509859442710876,-.20716169476509094,.38341769576072693,.21766839921474457,.23993100225925446,.45828551054000854,-.34152668714523315,.2644316852092743,-.1154576987028122,.5666064023971558,-.17280720174312592,-.31486618518829346,.7787528038024902,.26840099692344666],[-.14533990621566772,.21330879628658295,.2567276060581207,.11411669850349426,.18944799900054932,.25764909386634827,.41527390480041504,.5698788166046143,.3842945098876953,.3439193069934845,.2695283889770508,.6195437908172607,.02128629945218563,.384559690952301,.02314320020377636,.1464858055114746],[.1130542978644371,-.23974239826202393,-.14571219682693481,-.04659850150346756,.07942560315132141,.1288405954837799,-.04240959882736206,-.31774601340293884,-.20712949335575104,-.3634366989135742,.2625086009502411,.5162271857261658,.3787708878517151,-.48913678526878357,.03141989931464195,.05900010094046593],[.2852868139743805,-.1305409073829651,-.05258610099554062,.0801066979765892,.40614670515060425,.08117049932479858,.3105725049972534,-.14192290604114532,.3256351947784424,.05989990010857582,-.14045870304107666,.3184579014778137,-.07301460206508636,-.42523980140686035,-.09327930212020874,.15748560428619385],[-.6190354228019714,-.06177489832043648,.11866039782762527,.40190058946609497,-.1121068000793457,-.049754101783037186,-.19957250356674194,-.4152939021587372,.4293762147426605,.023127099499106407,-.03184489905834198,.4798505902290344,-.20219910144805908,-.05059099942445755,-.1663358062505722,-.15119269490242004],[-.4880836009979248,.24633580446243286,-.3118439018726349,.28729990124702454,-.18204540014266968,.30277881026268005,-.567884624004364,-.09699220210313797,.0837773010134697,.4117718040943146,.05032439902424812,.2900865972042084,.24771280586719513,.3032791018486023,.19992360472679138,-.5062423944473267],[-.3399336040019989,.19108040630817413,-.1742659956216812,-.003504799911752343,.00677420012652874,.2565790116786957,-.05506559833884239,-.02891620062291622,-.06461460143327713,.16576190292835236,-.1272834986448288,.23912130296230316,.15424740314483643,-.4242376983165741,.11464720219373703,.023028099909424782],[.3819139003753662,-.19130660593509674,-.04245460033416748,-.35333460569381714,.34305059909820557,-.201277494430542,-.21007609367370605,.051753800362348557,-.07227610051631927,-.05363510176539421,.002066300017759204,.2212841957807541,.13158699870109558,-.5620583891868591,.39478468894958496,-.3641026020050049],[-.025088800117373466,.0732204020023346,-.11697369813919067,-.19132860004901886,.4836185872554779,.004237299785017967,.6374307870864868,.16731970012187958,.03964350000023842,.3924435079097748,.171607106924057,.12143229693174362,-.07991989701986313,-.02465040050446987,-.11089769750833511,.07029599696397781],[.26509079337120056,-.17015519738197327,.128588005900383,-.08447939902544022,-.04337659850716591,-.06913849711418152,-.3914411962032318,-.08225779980421066,-.2995564937591553,.4489977955818176,.40956181287765503,-.4136827886104584,.1712750941514969,.3827315866947174,1.041207194328308,.020605800673365593],[-.3770911991596222,-.0006556999869644642,-.562391996383667,.12074770033359528,.05514439940452576,.4628539979457855,.2809978127479553,.04677170142531395,.1718612015247345,-.20715349912643433,-.03915109857916832,-.07524459809064865,.8080561757087708,-.2352762073278427,-.15054939687252045,-.12441790103912354],[-.528711199760437,-.035355500876903534,.1690710037946701,-.21426640450954437,-.24811780452728271,-.13844460248947144,.3889563977718353,-.248022198677063,.2784203886985779,.3510284125804901,.25724220275878906,-.39405131340026855,-.029093200340867043,-.09611369669437408,.5642861723899841,.009900799952447414],[.3866964876651764,.33030039072036743,-.11045339703559875,.03766540065407753,.6251134276390076,.10171499848365784,.16888779401779175,-.39104190468788147,.07289519906044006,.048555999994277954,.29759690165519714,-.1605118066072464,.004361500032246113,.36269891262054443,.009407799690961838,-.1412343978881836],[-.15768089890480042,-.37668851017951965,-.03671960160136223,.024494599550962448,.7096508145332336,-.3547151982784271,.09390690177679062,-.12645770609378815,-.3628385066986084,-.11205539852380753,-.0901252031326294,.007496200036257505,.3688366115093231,-.44320380687713623,.42707520723342896,-.17103250324726105],[.23893199861049652,.07336019724607468,.26286670565605164,.16261190176010132,.09564100205898285,.24663640558719635,.2841911017894745,-.2518864870071411,.4074713885784149,-.4486860930919647,-.5551066994667053,.25917819142341614,.032358698546886444,-.14348609745502472,-.2627513110637665,-.3456918001174927],[.008230400271713734,-.4522722065448761,-.2391992062330246,.05880109965801239,.14723710715770721,-.39770379662513733,-.056355301290750504,.1216111034154892,.05228570103645325,.2746112048625946,-.423442006111145,-.2300328016281128,-.3988392949104309,.17042909562587738,-.14783009886741638,-.390331894159317],[-.08939839899539948,-.3778964877128601,.12141390144824982,.5823850035667419,-.00874940026551485,.05873889848589897,.44273480772972107,-.4206368923187256,.17151279747486115,-.2679474949836731,-.42518359422683716,.46177780628204346,-.24624650180339813,.21887549757957458,.4520503878593445,.09981539845466614],[-.44938740134239197,-.03114599920809269,.5917108058929443,-.04003940150141716,.02917039953172207,.033827200531959534,-.07010489702224731,.3811923861503601,-.13219599425792694,.1525138020515442,-.11991500109434128,.6444622278213501,.17678320407867432,-.3385798931121826,.464316189289093,.20749559998512268],[.4834381937980652,.16412539780139923,.47595450282096863,-.293205201625824,-.33196699619293213,-.3624401092529297,-.17536090314388275,.4095720946788788,-.31223639845848083,.4488089978694916,-.3307406008243561,-.10050489753484726,-.07442600280046463,.0704289972782135,.03393619880080223,.012687800452113152],[.060833901166915894,-.0854094997048378,-.22488060593605042,.28686338663101196,.31686070561408997,.19494999945163727,.03931239992380142,-.15085579454898834,.055891700088977814,.23070159554481506,.33853980898857117,.2861397862434387,.378928005695343,-.5406783819198608,.18910150229930878,.008752100169658661],[.4561139941215515,-.5507591962814331,.08226580172777176,-.28175920248031616,.042096201330423355,-.20398850739002228,-.02552019990980625,-.47446921467781067,-.6112480759620667,-.23375649750232697,.5057343244552612,.4312536120414734,.06148099899291992,-.08555059880018234,.3786951005458832,-.43304988741874695],[.3194487988948822,-.8871694803237915,.6985079050064087,-.14364810287952423,-.07107040286064148,-.15564760565757751,.35508018732070923,-.2911176085472107,.16489329934120178,-.07769230008125305,.11599340289831161,.3262428939342499,-.11904489994049072,-.4112209975719452,-.06101809814572334,.3859775960445404],[.3035517930984497,-.376352995634079,.45668068528175354,-.06504879891872406,.1223227009177208,.3622641861438751,.5032376050949097,.4400402903556824,.3640610873699188,-.06018339842557907,-.05441230162978172,-.21113260090351105,.170832097530365,.20399519801139832,.08999720215797424,-.21615740656852722],[-.5312731862068176,-.751704216003418,-.3246324956417084,-.1987909972667694,.734996497631073,.8056955933570862,.38050389289855957,.05025690048933029,.21863439679145813,-.5526677966117859,.03266039863228798,.3041701018810272,.32695290446281433,-.19743940234184265,.6092844009399414,.09422659873962402],[.1672143042087555,-.04330030083656311,-.048113398253917694,.6558132171630859,.186388298869133,-.33936840295791626,-.0789756029844284,-.6533752083778381,.2418496012687683,-.2460249960422516,.4448103904724121,.2622429132461548,-.34844520688056946,.39913469552993774,.22055919468402863,-.5451282858848572],[-.2508159875869751,-.5672051906585693,.4578804075717926,.03995649889111519,-.018423600122332573,-.1766224056482315,-.0040616001933813095,-.26499900221824646,.07637249678373337,.4907084107398987,.45800378918647766,.5122017860412598,-.08200009912252426,-.13499340415000916,.26462140679359436,.3877556025981903],[.01042190007865429,-.18858709931373596,.47484320402145386,.5830404758453369,.24638600647449493,.5045722126960754,.39827099442481995,-.4032098948955536,.33511361479759216,.17320939898490906,-.11894030123949051,.21681149303913116,.1715351939201355,.13121700286865234,.4986436069011688,-.26813068985939026],[-.46431419253349304,-.23515740036964417,-.09652239829301834,.16163299977779388,.4812738001346588,-.2986012101173401,-.14103740453720093,-.40041661262512207,-.22724540531635284,-.19571009278297424,.204454705119133,.5832939147949219,.07767029851675034,-.11645510047674179,.6734831929206848,.29177090525627136],[-.5545551776885986,-.5280503034591675,.18341679871082306,.1616206020116806,.21758130192756653,-.396298885345459,-.6857640147209167,-.2464911937713623,.21370910108089447,.35751020908355713,.1279204934835434,.04847880080342293,.09056629985570908,-.15682880580425262,.32525619864463806,.09391040354967117],[-.08220130205154419,.30041390657424927,.341070294380188,.23662230372428894,.008831500075757504,.6401448845863342,-.04570769891142845,-.3370594084262848,-.0383371002972126,.18990570306777954,.16827930510044098,.41252779960632324,.29062989354133606,-.2036525011062622,.6781471967697144,-.3043172061443329],[.1262526959180832,.3143388032913208,-.1253986954689026,-.41351309418678284,.08507899940013885,.3982906937599182,.7973092198371887,-.5877417922019958,.322992205619812,.06345520168542862,.3189617991447449,.6169750094413757,.5126329064369202,.07149670273065567,.06152620166540146,.06861799955368042],[-.43377500772476196,-.3377228081226349,.3754267990589142,-.38192421197891235,-.17336289584636688,-.17086780071258545,-.21941369771957397,-.2388271987438202,.09053699672222137,.61637282371521,.6088567972183228,.05283360183238983,-.2733722925186157,-.8381209969520569,-.16234789788722992,.09775940328836441],[.3476867079734802,.3972640931606293,.35801610350608826,-.33640140295028687,.27216801047325134,-.13513390719890594,.13066840171813965,.18506290018558502,-.2540723979473114,-.21683989465236664,-.21749019622802734,.4876145124435425,.08335399627685547,.18448220193386078,.7663810849189758,-.13009299337863922],[.2501837909221649,-.20933449268341064,.148820698261261,.8529506921768188,.23916089534759521,-.01537569984793663,-.1550717055797577,.28005459904670715,.3874155879020691,-.5840902924537659,-.17480990290641785,.23642569780349731,.13271169364452362,.5268586874008179,.32201769948005676,-.07578740268945694],[.1394377052783966,-.5919677019119263,-.09014420211315155,.2504779100418091,.2689152956008911,-.4126743972301483,.08929499983787537,-.45135200023651123,.07231029868125916,-.1643753945827484,-.09158000349998474,.22305840253829956,.10100659728050232,-.4669502079486847,.5555027723312378,-.3562859892845154],[.07776769995689392,-.12999579310417175,.21395419538021088,.5896604061126709,.18418389558792114,.17721539735794067,.541888415813446,-.13343960046768188,.17544099688529968,.3803611993789673,-.6962563991546631,.16222970187664032,.1701035052537918,-.27857860922813416,-.052371300756931305,-.5470229983329773],[-.026000600308179855,-.31872159242630005,.35070860385894775,.7184984087944031,.2833282947540283,.10630360245704651,-.3452799916267395,-.6770616769790649,.218075692653656,.27225789427757263,.6845430135726929,.01746539957821369,.02789909951388836,-.1584284007549286,.4545725882053375,.022944100201129913],[-.1355109065771103,.07840880006551743,-.4310447871685028,.32361018657684326,-.10335350036621094,.5742533802986145,.38928958773612976,-.5368298888206482,.6122332811355591,.26959219574928284,-.6744539737701416,-.2669607996940613,-.4462873935699463,-.32942110300064087,-.3012334108352661,-.0643744021654129],[-.14041580259799957,.11072739958763123,-.30426689982414246,.27883678674697876,-.18392600119113922,-.0012637999607250094,-.3310792148113251,-.0849383994936943,-.18113459646701813,.593716025352478,.07616320252418518,.08764539659023285,.0213795006275177,-.4404864013195038,.48381689190864563,.04119490087032318],[-.47917601466178894,-.35817399621009827,.6265597939491272,.0031711000483483076,.21788659691810608,-.4492188096046448,.03241699934005737,-.2139635980129242,-.1412891000509262,.3198989927768707,.44019320607185364,.06450790166854858,-.7803606986999512,-.4110170006752014,-.478412389755249,-.6787887811660767],[-.2618210017681122,.5791875720024109,-.1638278067111969,-.2344159036874771,.4872148036956787,.335769385099411,-.2158631980419159,-.0976686030626297,.08639939874410629,-.328861802816391,-.4766835868358612,-.21710160374641418,-.20756010711193085,-.3595902919769287,.6828150153160095,.007063299883157015],[-.14435939490795135,-.40693721175193787,-.1486600935459137,.5725343823432922,.21533210575580597,-.006279999855905771,.0703601986169815,-.43276500701904297,.25913509726524353,-.13291020691394806,.5221295952796936,.6738656759262085,.24184130132198334,-.03800370171666145,.27803799510002136,-.17212030291557312],[-.05678969994187355,.5276235938072205,-.4975404143333435,.15346629917621613,.08244650065898895,.16386869549751282,.23760700225830078,-.32850030064582825,.4384557902812958,-.27894410490989685,.5149745941162109,.021027300506830215,.3354625999927521,-.030998900532722473,.12596569955348969,-.21199139952659607],[.15737970173358917,.1830662041902542,.5721752047538757,-.15262269973754883,.15471379458904266,-.16734139621257782,.4586496949195862,-.28082749247550964,.05337430164217949,.2444508969783783,.03245300054550171,.12530219554901123,-.07649070024490356,-.012490900233387947,.41203659772872925,.019187700003385544],[.043911099433898926,.7128522992134094,-.28817230463027954,.375501811504364,.5477967858314514,.13900209963321686,.36145830154418945,-.4561884105205536,.4110904932022095,-.04893549904227257,.139656201004982,.271327406167984,.578617513179779,.10102050006389618,.3544211983680725,-.1190819963812828],[.3569624125957489,.08324400335550308,.05615140125155449,.3824234902858734,.016450699418783188,-.1127069965004921,-.07560239732265472,.14010049402713776,.26886239647865295,-.17637929320335388,-.2747248113155365,.671598494052887,-.013174599967896938,-.33605819940567017,.4986534118652344,.04654980078339577],[.09716679900884628,.4281637966632843,.22655220329761505,-.10554859787225723,.34590309858322144,.5497552156448364,.15886910259723663,-.17891310155391693,-.07181359827518463,.09085749834775925,-.4107876121997833,.1234607994556427,.1457923948764801,-.2852858901023865,.39920538663864136,-.5982717871665955],[-.24499930441379547,-.18277280032634735,-.06279280036687851,.43586239218711853,.22459860146045685,-.17384660243988037,.010515100322663784,-.2923865020275116,-.0036414999049156904,.7616121768951416,.349199503660202,.0754133015871048,-.15637220442295074,-.04377090185880661,.18028269708156586,.055706899613142014],[.06935629993677139,.04891340062022209,.04872969910502434,-.20491650700569153,.2587125897407532,.16689999401569366,.6474263072013855,-.520306408405304,.228159099817276,.5728561878204346,-.1633014976978302,.17591999471187592,-.22575749456882477,-.330229789018631,-.12398070096969604,-.3583950996398926],[.04573950171470642,-.23059000074863434,.393832802772522,.40128418803215027,-.08054029941558838,-.28396710753440857,.22630639374256134,-.2822459936141968,.05218850076198578,.4491940140724182,-.003650000086054206,.5152226090431213,.08003800362348557,-.19024179875850677,.34535959362983704,.34812599420547485],[.17856450378894806,.40445050597190857,.2784178853034973,.4156138002872467,.016630299389362335,-.15198349952697754,-.10458750277757645,.023429900407791138,-.14366689324378967,.43904080986976624,-.6534916162490845,.29541459679603577,.23923100531101227,-.19508449733257294,.3473319113254547,.18173420429229736],[-.03395570069551468,.03761009871959686,.2942599058151245,.48168641328811646,.441897988319397,-.057485099881887436,-.045227400958538055,.09850169718265533,-.18890610337257385,.5644521117210388,.05854430049657822,.7149255871772766,.291568398475647,-.3567405939102173,-.18045209348201752,-.2617444097995758],[.05954590067267418,-.15748140215873718,.23978330194950104,.41000160574913025,-.12095720320940018,-.30580198764801025,-.4698050022125244,.5763615965843201,.0366550013422966,.03274400159716606,.5043675899505615,.03266739845275879,.2567499876022339,-.23864559829235077,.3771289885044098,-.170660600066185],[-.014118700288236141,-.3018653988838196,.25128060579299927,.09957469999790192,.034161001443862915,.6101943850517273,.6322135925292969,-.396096795797348,.5930309891700745,-.19873060286045074,-.3409830927848816,-.14145860075950623,-.042967699468135834,-.07655630260705948,.4496043026447296,.46911320090293884],[.17985500395298004,-.03140860050916672,.3155919909477234,-.10450950264930725,.1111202985048294,.5890606045722961,-.209751695394516,-.2909986972808838,.011888500303030014,.4470807909965515,-.09584560245275497,.016346899792551994,.27818939089775085,-.13963909447193146,-.18247169256210327,-.06252499669790268],[.5215985774993896,-.09767430275678635,.12126520276069641,.43778419494628906,.3602566123008728,.2612046003341675,-.23622800409793854,.376506507396698,.0018500000005587935,-.26365798711776733,.1363079994916916,.31290408968925476,-.6379879117012024,.4043950140476227,.2327079027891159,.015268599614501],[-.14573660492897034,-.13045629858970642,-.2883248031139374,-.42071059346199036,-.21216610074043274,.027982499450445175,-.3008587956428528,.19010379910469055,.16133560240268707,.18409739434719086,.24735839664936066,.5091655850410461,-.3034859895706177,.768911600112915,-.7631800770759583,-.2121146023273468],[.18836499750614166,-.01824050024151802,.14947029948234558,-.5678644776344299,.04666389897465706,-.41078680753707886,.6115484237670898,.47511059045791626,-.0977184996008873,-.02415730059146881,.09579329937696457,-.27565979957580566,-.43881040811538696,.026271700859069824,.08061400055885315,-.19840660691261292],[-.008263600058853626,-.18852980434894562,.2167816013097763,-.18752029538154602,.5863950252532959,-.11404360085725784,-.285776287317276,.05389250069856644,-.22249940037727356,-.5783591866493225,.08521170169115067,-.09688790142536163,-.08557060360908508,-.6605969071388245,.023534899577498436,-.3212290108203888],[-.08095599710941315,-.020457999780774117,.30295529961586,.09941689670085907,-.08541239798069,.6389359831809998,-.17661240696907043,.5495085120201111,-.3178119957447052,.12530109286308289,-.04354320093989372,-.4313696026802063,.22902970016002655,-.21682679653167725,.4762864112854004,.33344390988349915],[-.13975359499454498,-.20148049294948578,.25446128845214844,.29338619112968445,.1770365983247757,-.4212478995323181,-.4088631868362427,-.08660750091075897,-.16474370658397675,.3654173016548157,.17605020105838776,-.5264983773231506,-.39302560687065125,-.3379800021648407,.057027798146009445,.09248320013284683],[-.49090659618377686,-.13106130063533783,.11263059824705124,-.2567276060581207,.40516120195388794,-.4552988111972809,-.16169479489326477,-.012548600323498249,-.7234131097793579,.2301028072834015,.09904289990663528,-.16065670549869537,.43071651458740234,.3238449990749359,-.03814680129289627,-.4640223979949951],[-.18425320088863373,-.08670780062675476,-.41918039321899414,.5951815843582153,.39215409755706787,-.14799560606479645,-.1830155998468399,.10152669996023178,-.003405099967494607,-.2973062992095947,.5991178750991821,.4422244131565094,.120619997382164,.19158239662647247,.29741370677948,-.29997068643569946],[.08690270036458969,.3817239999771118,-.14231939613819122,.646102786064148,.13112260401248932,-.34841620922088623,.014515499584376812,.47015780210494995,.5476744174957275,-.2748030126094818,-.15048809349536896,-.3675174117088318,-.0044686999171972275,.012659600004553795,.38250431418418884,-.20186740159988403],[-.007626499980688095,.6679584980010986,-.2586531937122345,-.2617737948894501,.41858288645744324,-.5124198794364929,-.16492390632629395,-.0334709994494915,.27158600091934204,-.34738579392433167,-.30008620023727417,-.3398281931877136,.5354145765304565,.08440569788217545,.07606030255556107,-.3403105139732361],[-.5981699824333191,.18912169337272644,.43504130840301514,.12050879746675491,.24307480454444885,.02134780026972294,.25386810302734375,.7683027982711792,.34624651074409485,.006272799801081419,.4291766881942749,.44793960452079773,.1749165952205658,-.333065003156662,-.03522380068898201,.4178785979747772],[-.14777110517024994,.4772509038448334,-.14778049290180206,.38441818952560425,.6498540043830872,.540480375289917,-.3808085024356842,.20089280605316162,.14905360341072083,.3600221872329712,.09327410161495209,-.0413345992565155,-.547451376914978,.28496840596199036,-.19745859503746033,-.014270099811255932],[-.046014100313186646,-.24227969348430634,-.34761059284210205,-.1671576052904129,.5634031891822815,-.06399960070848465,.5531589984893799,.4929963946342468,-.19907979667186737,.23598800599575043,.04323890060186386,.3274317979812622,-.17436039447784424,-.10636790096759796,-.047892700880765915,.3112162947654724],[.20643889904022217,.3794032037258148,.515851616859436,-.3514409065246582,.2130769044160843,.20415489375591278,.3346345126628876,-.11854589730501175,-.23452860116958618,-.3428381085395813,-.19659259915351868,.06194650009274483,-.332568496465683,-.36951589584350586,-.06402499973773956,.029671499505639076],[.5788183808326721,.6686800122261047,.2749095857143402,-.39276349544525146,.23764219880104065,.24023689329624176,.1529628038406372,-.14858469367027283,.5587589740753174,-.034787699580192566,-.3097460865974426,-.029720600694417953,-.1657111942768097,-.07000900059938431,-.38044801354408264,.33846598863601685],[.12767459452152252,.0716421976685524,-.0922091007232666,.419820100069046,-.00722770020365715,-.3211072087287903,-.3013952970504761,.38490599393844604,.25308340787887573,.3832296133041382,.04322180151939392,.1951860934495926,.5658348202705383,-.5653195977210999,.03324170038104057,.24089199304580688],[.35875460505485535,-.2170131951570511,-.006659099832177162,-.14133420586585999,.15491479635238647,-.7165532112121582,.17762359976768494,-.26143839955329895,.42666441202163696,-.11850400269031525,-.38704729080200195,-.2558943033218384,-.457247793674469,-.2303180992603302,-.3196241855621338,.2106352001428604],[.13409410417079926,-.21755020320415497,-.15888400375843048,-.38429298996925354,.2427217960357666,.3874666094779968,.779028594493866,-.2095929980278015,-.231290802359581,.23491470515727997,.6356121897697449,-.2587786912918091,.11325070261955261,-.13576890528202057,-.3328143060207367,-.1103615015745163],[.386820912361145,.12456219643354416,-.4167858064174652,.10992210358381271,-.1442762017250061,-.26907798647880554,-.346158504486084,.22600840032100677,-.04097529873251915,.3665930926799774,.33742108941078186,.13766710460186005,.24068839848041534,.9376493096351624,.656751275062561,.04417549818754196],[-.45095258951187134,-.1347503960132599,-.5649576783180237,.23754650354385376,-.049511201679706573,.23795560002326965,-.020850300788879395,.34396201372146606,.4186354875564575,-.2776826024055481,-.0577998012304306,-.03141520172357559,.4791615903377533,-.21835260093212128,-.4468212127685547,-.4183824062347412],[.5110738277435303,.16457299888134003,-.023579100146889687,-.18363240361213684,.4330301880836487,.15613879263401031,-.3050672113895416,.46813079714775085,-.32662469148635864,.03573710098862648,-.27068859338760376,.22450220584869385,.3178535997867584,.10815910249948502,-.28544509410858154,-.23107649385929108],[.08165120333433151,.23046019673347473,-.0998883992433548,.5718027949333191,-.455841600894928,-.4055696129798889,.06681279838085175,.36763250827789307,.35232409834861755,-.13179369270801544,-.48394250869750977,.10568749904632568,.2554888129234314,.04944689944386482,-.6310977935791016,.1693612039089203],[-.1118277981877327,.2061654031276703,.19605320692062378,.6310575008392334,-.36235660314559937,.6320862174034119,.44607800245285034,.2816688120365143,-.07180020213127136,-.18155670166015625,-.4042220115661621,.03324659913778305,-.3232792019844055,-.06521470099687576,.0065692998468875885,.27342650294303894],[.15495219826698303,-.15885570645332336,-.47167640924453735,-.32288220524787903,.4562230110168457,.3605915904045105,-.03881619870662689,-.0077575999312102795,.14422090351581573,.3311944901943207,.3138364851474762,-.6792696118354797,.16219550371170044,-.4460715055465698,.4351758062839508,.14239010214805603],[.010953100398182869,.39130619168281555,.05194820091128349,.3177945017814636,-.22215789556503296,.07561150193214417,.38247570395469666,-.29462000727653503,.2882263958454132,.09492090344429016,.46868211030960083,.22393740713596344,.5926054120063782,-.27786940336227417,-.03972649946808815,.08745220303535461],[-.31310370564460754,-.33154991269111633,.22737370431423187,.2764632999897003,.19578930735588074,-.22343400120735168,.2950819134712219,-.21936850249767303,.10874760150909424,-.6565694808959961,-.148757204413414,.402665913105011,.3384492099285126,.35026440024375916,.18019889295101166,.2777242958545685],[.2471442073583603,.5477690100669861,-.09450320154428482,-.42191100120544434,.44122540950775146,.12201900035142899,-.36819860339164734,.4401090145111084,-.13110889494419098,-.45447421073913574,.3019939959049225,-.3101752996444702,.37836310267448425,-.19558370113372803,-.024314500391483307,.28495389223098755],[-.5589898824691772,-.19615480303764343,-.5048915147781372,.047550901770591736,.3884811997413635,.453288197517395,.021435700356960297,-.1605072021484375,.6116498112678528,-.04051090031862259,-.034406598657369614,.28154468536376953,.11856590211391449,.2729088068008423,.09506580233573914,-.2539987862110138],[.3578459918498993,-.5717599987983704,-.17433719336986542,.34324899315834045,-.36313170194625854,.012000500224530697,.12077619880437851,.3889566957950592,.15287140011787415,-.35847920179367065,.16767169535160065,.07331209629774094,-.4568014144897461,-.050163399428129196,-.2939442992210388,-.4499526917934418],[-.03873959928750992,.06983020156621933,.5865454077720642,.18826180696487427,.3626435101032257,.2867262065410614,.386519193649292,.08779609948396683,.49018779397010803,.3931886851787567,-.3796423077583313,.2700451910495758,-.03431190177798271,.14769050478935242,.07192199677228928,-.41775280237197876],[.46341198682785034,-.08350949734449387,.25311949849128723,.3295728862285614,.18056939542293549,.07650739699602127,.20357219874858856,.14944760501384735,.3314703106880188,-.1828334927558899,.38425999879837036,-.08152160048484802,.2820858061313629,.3342781960964203,-.5525473952293396,.5140821933746338],[-.08470139652490616,.6003608107566833,-.34875309467315674,-.21262399852275848,.10740470141172409,-.2970261871814728,-.43892520666122437,-.4219939112663269,-.07509879767894745,-.006250299979001284,.01724660024046898,.6835911870002747,-.14226050674915314,-.25233471393585205,.518426775932312,.215134397149086]],"gru.weight_hh_l0":[[-.04889269918203354,.02768469974398613,-.07411710172891617,-.40305739641189575,-.06758420169353485,-.023044800385832787,-.4466226100921631,.02864699997007847,.0702935978770256,-.36715659499168396,.08523490279912949,.20406490564346313,-.16138920187950134,-.0051691001281142235,.6300697922706604,-.007018100004643202,.3504413068294525,.03662069886922836,-.35146090388298035,-.3761225938796997,.04029360041022301,-.1027195006608963,.511720597743988,-.2538149952888489,.18406540155410767,.18929700553417206,-.18366579711437225,.2582044005393982,-.2609207034111023,.14166200160980225,.21942000091075897,.38126859068870544],[.06949490308761597,.19585150480270386,.16490259766578674,-.2565594017505646,.5524942874908447,.03285770118236542,-.1817820966243744,.09768740087747574,-.06230340152978897,-.22657470405101776,.06146169826388359,.3028284013271332,-.0724491998553276,-.12005250155925751,-.4295651912689209,-.14736750721931458,-.5189793705940247,.07327090203762054,-.30293241143226624,-.01573829911649227,-.275144100189209,.009340199641883373,.13170960545539856,.18098899722099304,-.20708340406417847,-.3038308024406433,.026856500655412674,.27653050422668457,-.032349299639463425,.0834387019276619,-.4080553948879242,.05998520180583],[.1941497027873993,-.3071501851081848,-.5441070795059204,.20695680379867554,-.0022221000399440527,.07098820060491562,-.06070540100336075,.2355525940656662,-.09798289835453033,.11096060276031494,.09822999686002731,-.33552899956703186,-.12762750685214996,-.1342214047908783,.4856312870979309,.058694399893283844,.2967588007450104,-.3033764064311981,-.27770429849624634,-.0486178994178772,.11192750185728073,.6158269047737122,.1723974049091339,-.1754543036222458,.15210239589214325,.1899529993534088,.051930300891399384,.07406289875507355,.02848139964044094,.09642469882965088,.30337420105934143,.10827810317277908],[-.4546205997467041,.17124350368976593,.4541633129119873,.028432300314307213,.0908351019024849,-.30524998903274536,.16868680715560913,.06630399823188782,.40954700112342834,.28658729791641235,-.04877740144729614,.015690499916672707,.0456513985991478,-.26900050044059753,-.2131572961807251,.20734329521656036,-.06665810197591782,-.0061842999421060085,-.09355170279741287,-.1319240927696228,-.25356680154800415,.25132519006729126,.20916590094566345,-.03570539876818657,.33373910188674927,.04242689907550812,-.22143830358982086,.0799541026353836,.08367480337619781,.5055828094482422,.16411429643630981,.06455619633197784],[.3804891109466553,-.10365889966487885,.07570909708738327,-.04180379956960678,.05642019957304001,.08561229705810547,-.03796989843249321,.3249306082725525,-.015226799994707108,-.2645756006240845,-.3813548982143402,-.2499462068080902,-.08663470298051834,-.11266350001096725,-.5438798069953918,-.18114399909973145,-.3069545030593872,.07322219759225845,.005974799860268831,-.44595178961753845,.13154329359531403,-.1430675983428955,-.060481999069452286,.20468659698963165,-.3920747935771942,-.43958649039268494,-.1487354040145874,.10636869817972183,.132436603307724,.08720020204782486,-.20147530734539032,.27263641357421875],[-.3019241988658905,-.12944519519805908,-.40364110469818115,.11178019642829895,-.1526007056236267,.01233300007879734,.39646199345588684,.2583743929862976,-.2093116044998169,.2876943051815033,.1947433054447174,-.07218769937753677,-.37236109375953674,-.1673073023557663,-.06507710367441177,.10834930092096329,-.4583303928375244,-.44420260190963745,-.4574146866798401,.27326300740242004,.20341430604457855,-.2793731093406677,.05120899900794029,-.029762500897049904,.36558911204338074,.11200600117444992,.08923319727182388,.035872701555490494,-.37103471159935,.3773539960384369,-.4861428141593933,.536530613899231],[-.05166729912161827,.1757097989320755,.16549690067768097,-.0641120970249176,.09173990041017532,.007895800285041332,.32483139634132385,.16262580454349518,-.19932839274406433,-.10233619809150696,-.1475234031677246,-.13426919281482697,.18652120232582092,-.10920629650354385,.0729219987988472,-.12922589480876923,.24984680116176605,.1928406059741974,-.5876678228378296,.0622824989259243,-.14245079457759857,.11935149878263474,-.29315081238746643,.15377379953861237,.045351799577474594,.4766196012496948,-.3845073878765106,-.1604716032743454,-.4044871926307678,.008390399627387524,.041411399841308594,.3107840120792389],[-.03919190168380737,.017841000109910965,-.011575499549508095,.18751740455627441,.5852456092834473,.15946519374847412,.03734369948506355,-.0541095994412899,-.06456699967384338,-.08464720100164413,.23828700184822083,.14930379390716553,-.07883299887180328,-.5224553942680359,-.034934598952531815,.16011889278888702,-.29404550790786743,-.1359097957611084,-.12465210258960724,-.0764148011803627,-.13885200023651123,.3106251060962677,-.03902839869260788,.07959400117397308,-.09766410291194916,.18036019802093506,-.026435699313879013,.0794702023267746,-.03905490040779114,-.014308500103652477,.3853428065776825,-.10625459998846054],[.17206530272960663,-.3661116063594818,-.4961934983730316,-.2086171954870224,-.07163900136947632,-.02423729933798313,-.22296670079231262,.1474848985671997,.3682940900325775,.07501459866762161,-.24998469650745392,.01745229959487915,.11751560121774673,-.22594699263572693,.1443755030632019,.07068009674549103,.26421990990638733,-.42984598875045776,.03955740109086037,-.1571837067604065,.04337000101804733,-.10196340084075928,-.04433789849281311,.08948799967765808,.2355906069278717,.3724449872970581,-.3859874904155731,.296491414308548,-.09600310027599335,.14651450514793396,-.24639110267162323,.08975569903850555],[.018352599814534187,-.1191273033618927,.19291269779205322,.2777262032032013,-.1437063068151474,.12594710290431976,-.025916200131177902,.49775099754333496,.3284808099269867,.3840456008911133,.1612434983253479,.11870259791612625,.24068230390548706,-.13345679640769958,.2307509034872055,-.14883500337600708,.0813727006316185,-.27172210812568665,-.13475359976291656,.15609419345855713,.42450520396232605,-.23726040124893188,-.08250059932470322,-.06601390242576599,.407901406288147,.12083390355110168,-.03157820180058479,.46205830574035645,.23154279589653015,.2105271965265274,.13284829258918762,-.18665620684623718],[-.002985399914905429,.05885019898414612,.22202980518341064,.07864300161600113,-.2368934005498886,.18263490498065948,.11794529855251312,-.18655019998550415,.03544830158352852,.13763819634914398,-.28690388798713684,-.46574321389198303,-.1676636040210724,-.007493500132113695,-.09848800301551819,.06265340000391006,.20753410458564758,.3235718011856079,-.16507160663604736,.03586610034108162,-.2689763009548187,-.0704822987318039,-.19405829906463623,.012904900126159191,-.14886300265789032,-.28790029883384705,-.38091030716896057,-.08900889754295349,.1647057980298996,.23053720593452454,.17719140648841858,.24729549884796143],[-.059342700988054276,-.36617520451545715,-.35524439811706543,.06844770163297653,-.07905980199575424,-.2248920053243637,-.11448050290346146,.017906099557876587,.3306879997253418,.08600220084190369,-.10995759814977646,.0259598009288311,-.0321355015039444,-.48300600051879883,.3261012136936188,.17914600670337677,-.0533934012055397,-.07922620326280594,-.09914670139551163,-.010582700371742249,.4591200053691864,-.3522711992263794,.03743530064821243,.49610260128974915,.2061862051486969,.06640329957008362,-.11467380076646805,.22150829434394836,-.2073380947113037,.05165280029177666,-.19561460614204407,.3215666115283966],[.29005900025367737,-.4676631987094879,-.20935769379138947,.09719269722700119,.20380069315433502,-.08702919632196426,.05150109902024269,.02332260087132454,-.10950180143117905,-.2075771987438202,.23125560581684113,-.2354792058467865,.08785250037908554,.17198829352855682,.2848016023635864,.09298969805240631,-.13856220245361328,-.09249600023031235,-.4247756898403168,-.28470760583877563,.3286283016204834,-.11133360117673874,.18615590035915375,-.08255419880151749,.4370628893375397,.017862500622868538,-.10072969645261765,-.11577639728784561,.03588319942355156,.029241099953651428,-.23137520253658295,.37417879700660706],[.06111200153827667,-.4848442077636719,-.5471020936965942,.46474719047546387,.017726199701428413,.1586948037147522,.09792040288448334,.17001500725746155,.5715101957321167,.13237689435482025,.12469720095396042,-.027686500921845436,.031177600845694542,-.15033720433712006,-.04970860108733177,.20850829780101776,.15096870064735413,-.4543780982494354,-.3972339928150177,.1330288052558899,.47233331203460693,-.053815700113773346,.02246999926865101,.021077100187540054,.2233320027589798,.07878249883651733,-.13905459642410278,.3481397032737732,.1500502973794937,.3180876076221466,.25848039984703064,.24693800508975983],[.3868640959262848,.13484230637550354,-.08772239834070206,.3472563922405243,-.12564650177955627,-.027930499985814095,-.21743179857730865,-.02042279951274395,.0979233980178833,.14317379891872406,-.07958710193634033,-.04894829913973808,.3491685092449188,.08031900227069855,.4081448018550873,-.15086080133914948,.052055101841688156,.26191699504852295,-.30224719643592834,-.2756546139717102,.3766691982746124,-.13963359594345093,-.06312129646539688,-.17022299766540527,.36834201216697693,.08635660260915756,-.27641820907592773,.08903320133686066,.2840999960899353,.17387959361076355,.11353710293769836,.005568100139498711],[-.010761699639260769,-.15953780710697174,-.3125371038913727,-.01851229928433895,.06572940200567245,-.4323487877845764,-.13289619982242584,.08446060121059418,.26749899983406067,.04798220098018646,-.04046490043401718,-.10764189809560776,-.3741092085838318,-.2929551899433136,.688795804977417,-.1331803947687149,-.4009590148925781,-.0035737999714910984,-.36998289823532104,-.061887599527835846,.13349300622940063,.13154280185699463,.4342206120491028,-.13713020086288452,.33923009037971497,.1487634927034378,-.32921430468559265,.597241997718811,.03704319894313812,.11353939771652222,-.005183400120586157,.37989699840545654],[-.2677417993545532,-.19995470345020294,-.049282900989055634,.09704829752445221,.1745736002922058,-.11989939957857132,.013022500090301037,-.10781329870223999,.24858489632606506,.3010830879211426,.22129100561141968,-.31023189425468445,.2466064989566803,.06518849730491638,.08377440273761749,.34905898571014404,-.22414660453796387,.485427588224411,-.23460659384727478,.04408140107989311,.018614400178194046,.12463519722223282,.33561840653419495,.17748980224132538,-.22812660038471222,.26992368698120117,-.16959139704704285,.11435980349779129,.18300139904022217,.20917309820652008,-.06877650320529938,.15440599620342255],[.09475480020046234,-.1025514006614685,-.15612800419330597,-.050443198531866074,-.3195129930973053,-.043436698615550995,-.3112742006778717,.30636030435562134,.2090855985879898,.13616350293159485,.09975060075521469,.1278465986251831,-.10104169696569443,-.12440569698810577,.12077470123767853,-.09030450135469437,-.1223737969994545,-.26628220081329346,.07538320124149323,-.15894579887390137,.011963600292801857,-.1544937938451767,-.005767100024968386,-.06557749956846237,.38868629932403564,-.058605898171663284,-.3866423964500427,.009161300025880337,-.03265710175037384,.2691594064235687,-.04982120171189308,.04554570093750954],[.03428030014038086,.13988010585308075,-.18419520556926727,-.0318337008357048,-.002172499895095825,-.3658375144004822,-.18392489850521088,-.02357950061559677,-.026371199637651443,-.09550140053033829,.2648591995239258,.02403780072927475,.06852930039167404,.029583800584077835,.09220550209283829,-.03994790092110634,-.1481447070837021,-.3602220118045807,-.3378225862979889,.007837699726223946,-.10727789998054504,-.15032529830932617,.01334729976952076,-.3017440140247345,.39395520091056824,.10699260234832764,-.07404190301895142,.2854515016078949,.0024687000550329685,.0014838000060990453,.17559009790420532,.16615860164165497],[.3371224105358124,-.07898029685020447,.06656800210475922,.24961380660533905,-.4705381989479065,.0969213992357254,-.15712739527225494,.06249589845538139,-.05102299898862839,.14580559730529785,-.1733669936656952,-.2663702070713043,.1625538021326065,.39395999908447266,.03528590127825737,-.3659347891807556,-.00975670013576746,-.01573910005390644,-.2235478013753891,-.36588239669799805,.43828219175338745,-.3594518005847931,-.00859609991312027,-.1151501014828682,-.07795999944210052,-.0742034986615181,-.28528159856796265,.3102104961872101,-.20853710174560547,.33724090456962585,.026239000260829926,.7041923999786377],[.5282790064811707,.13993850350379944,-.3374468982219696,.3669686019420624,.2048678994178772,-.170489102602005,-.024955300614237785,.1273391991853714,.2221565991640091,-.04560229927301407,.08858989924192429,.2977362871170044,-.00010279999696649611,-.0768297016620636,-.03988879919052124,.13082720339298248,-.21526479721069336,.43495818972587585,.009151499718427658,.10687460005283356,.4402328133583069,-.322074294090271,.03146670013666153,.5264880061149597,-.11856970191001892,-.030319999903440475,-.01108890026807785,.19175679981708527,-.16150599718093872,.1595647931098938,.28510090708732605,.11977420002222061],[-.2728849947452545,.08515089750289917,.02617510035634041,-.3188230097293854,-.2840318977832794,-.20229770243167877,-.7199594974517822,-.17614169418811798,.1246073991060257,.1864043027162552,-.1568032056093216,-.03512230142951012,-.10980570316314697,-.11540179699659348,-.07302019745111465,.19780179858207703,-.09482890367507935,.11743710190057755,-.17180399596691132,-.4341368079185486,-.48408499360084534,-.05257260054349899,.3650588095188141,-.1892147958278656,.22504180669784546,-.20054739713668823,-.44969919323921204,-.11548289656639099,-.2015887051820755,-.10609470307826996,-.03798079863190651,.3658283054828644],[.5835925936698914,-.06803149729967117,-.3980824947357178,.3966737985610962,-.2916620969772339,-.1442151963710785,.389559805393219,.10925529897212982,.02869350090622902,-.20433759689331055,-.13215720653533936,-.057531800121068954,-.30590561032295227,.07867100089788437,-.19336390495300293,-.03640279918909073,-.12807750701904297,-.29980719089508057,-.11669439822435379,-.1414027065038681,.399726003408432,.032626401633024216,.1818283051252365,-.017179099842905998,.5215640068054199,.1844618022441864,-.3378587067127228,.1478462964296341,.3624868094921112,.10783780366182327,.1839044988155365,.4108332097530365],[.24748319387435913,-.12267470359802246,-.2237699031829834,.037493299692869186,.06758719682693481,-.026418400928378105,.34629499912261963,.6053329706192017,-.08793289959430695,.4191265106201172,.5072026252746582,-.30836978554725647,.21282370388507843,-.30097758769989014,-.015081199817359447,.3490526080131531,.15667420625686646,.14503659307956696,-.03368749842047691,.10160280019044876,-.16249719262123108,.12358920276165009,-.28445860743522644,.026154499500989914,.20728689432144165,.33852869272232056,.27021101117134094,.31577059626579285,-.19259589910507202,-.2119836062192917,-.05462560057640076,.39922910928726196],[-.20714490115642548,-.19798119366168976,-.6433839201927185,-.14713110029697418,-.256919801235199,.005595299880951643,-.41883429884910583,.4179975986480713,-.15584489703178406,-.18467609584331512,-.24429099261760712,-.2843509912490845,-.16914039850234985,-.10980240255594254,-.04890219867229462,.060475900769233704,-.18607130646705627,-.08946389704942703,.2909823954105377,.02075669914484024,.07934659719467163,-.16228799521923065,.1363459974527359,-.018796199932694435,.5337716937065125,.0036077999975532293,-.03368069976568222,.025346500799059868,-.18898800015449524,-.1780432015657425,-.13992489874362946,.3234570026397705],[-.011724400334060192,.00990429986268282,.09201440215110779,.3651126027107239,-.1746101975440979,-.16178369522094727,-.09130220115184784,.2124519944190979,.16147580742835999,.3329145908355713,.09995169937610626,-.11110369861125946,.1163095012307167,.0876924991607666,.40376660227775574,-.11646349728107452,-.370822012424469,.17653459310531616,-.5444530248641968,.041138600558042526,.26605790853500366,.13790209591388702,.18384000658988953,-.009201199747622013,.28835511207580566,-.11697319895029068,-.010138699784874916,.49846920371055603,.4214445948600769,-.04642409831285477,-.06813070178031921,.31584781408309937],[-.2916758954524994,-.14536519348621368,.03373090177774429,.20931510627269745,.11310859769582748,.06298259645700455,-.03348739817738533,-.0217071995139122,.43495720624923706,.13979309797286987,-.2410607933998108,.33474528789520264,-.11595100164413452,-.18503320217132568,.2590655982494354,.16865859925746918,.14307400584220886,-.3951632082462311,-.36536720395088196,.37069758772850037,-.07166360318660736,.37083950638771057,.019882600754499435,-.032610200345516205,-.07690680027008057,-.18425379693508148,.00024360000679735094,.008968199603259563,.3808414041996002,.37703290581703186,-.3031061887741089,-.2098972052335739],[-.02289789915084839,-.1007516011595726,-.4458284080028534,.06823080033063889,.3829587996006012,.09711120277643204,.0838295966386795,.06841330230236053,.1623615026473999,.05389939993619919,.3583618998527527,.5136998295783997,.1933874934911728,-.39903560280799866,.6341946125030518,-.2059101015329361,-.11853870004415512,-.3106324076652527,-.1975419968366623,.18475620448589325,.09931469708681107,-.09152039885520935,.10974550247192383,.12572969496250153,.09552949666976929,.1455581933259964,.24127499759197235,.7356640100479126,-.000610699993558228,.3109346926212311,.054723501205444336,.0016476999735459685],[-.061309099197387695,-.6936033964157104,.412594199180603,.5197293758392334,.08956020325422287,-.11188290268182755,.13083089888095856,-.25797849893569946,.1429705023765564,.13147999346256256,-.02358669973909855,.09211400151252747,-.3800272047519684,-.04879799857735634,.258409708738327,-.28006139397621155,-.42354458570480347,-.03358219936490059,-.2601681053638458,.047707699239254,-.3032780885696411,-.3227587938308716,.06590250134468079,.09664440155029297,.18450729548931122,-.12209580093622208,-.018108399584889412,.10403479635715485,-.10554809868335724,-.12490729987621307,-.11643639951944351,.29623571038246155],[.13737420737743378,-.2234203964471817,.012266100384294987,-.08631379902362823,.06088630110025406,-.04300190135836601,.01360930036753416,-.022574400529265404,.20759829878807068,-.1690904051065445,.05440140143036842,-.1688511073589325,-.2158184051513672,.03651430085301399,-.05414149910211563,.19273529946804047,-.40272361040115356,-.17668239772319794,.17724579572677612,-.5505021810531616,.11205790191888809,-.34248781204223633,.18959170579910278,-.1292743980884552,.3681151866912842,.0034201000817120075,-.2392808049917221,.12407969683408737,-.32130518555641174,.09324409812688828,.28591740131378174,.13332930207252502],[.004434399772435427,.09711179882287979,.06059589982032776,.022594399750232697,.19997960329055786,.07273499667644501,.024682100862264633,-.0012765000574290752,-.2939859926700592,-.32237619161605835,.0005849999724887311,.1183737963438034,.21198239922523499,-.32534119486808777,.17223620414733887,-.1168920025229454,.05423960089683533,.22522090375423431,-.049807898700237274,-.27318841218948364,.3579564094543457,.004004899878054857,.28245460987091064,-.18735699355602264,.04591590166091919,.21774660050868988,-.10154029726982117,.05570419877767563,-.12160889804363251,.16491129994392395,-.03235679864883423,.021107200533151627],[.3451772928237915,-.022760499268770218,-.15926140546798706,-.14621520042419434,-.10197850316762924,.03923020139336586,.04902999848127365,.20322200655937195,-.09225159883499146,-.2129615992307663,.25221678614616394,.19820569455623627,.08829840272665024,-.1988099068403244,-.22220639884471893,.25994959473609924,-.022150399163365364,-.14863550662994385,.18079419434070587,.025122199207544327,-.08779390156269073,.011615400202572346,.08048930019140244,.08561979979276657,.1182916983962059,-.13417840003967285,.06357169896364212,-.17606930434703827,-.042649801820516586,-.09099920094013214,.15888920426368713,.08172760158777237],[-.5185073018074036,-.3402175009250641,-.010235000401735306,.07218430191278458,-.35121139883995056,-.20700380206108093,-.16377270221710205,.11776839941740036,-.10629189759492874,.299434095621109,.4626477062702179,-.12680299580097198,.00790220033377409,-.5895476937294006,.4463388919830322,-.19233259558677673,.09004530310630798,.05609169974923134,-.40846219658851624,.03748520091176033,.37714698910713196,-.3920269012451172,.13085980713367462,.24971699714660645,.3748660981655121,-.43833309412002563,-.0433012992143631,.6689872145652771,-.28344520926475525,-.1509086936712265,.2924213111400604,.1807287037372589],[.2826769948005676,.22155989706516266,-.31904271245002747,.050924498587846756,-.5057883858680725,-.38223978877067566,-.04706360027194023,.45339199900627136,.13007590174674988,-.0771171972155571,.32493850588798523,-.24566550552845,-.36553120613098145,-.1156081035733223,-.07856730371713638,-.2790369987487793,-.014097499661147594,-.12928089499473572,-.00023360000341199338,-.24970920383930206,-.20539429783821106,-.2032092958688736,.06543300300836563,.05407489836215973,.2571927011013031,-.0018219000194221735,-.2578589916229248,.1371499001979828,.5500766038894653,.026947200298309326,.2935293912887573,.33291441202163696],[.19607339799404144,-.05829659849405289,.1403844952583313,.037144798785448074,.009704899974167347,.22000449895858765,.1558241993188858,-.02959359996020794,.20860910415649414,-.055786099284887314,.1132683977484703,-.21162909269332886,-.1916476935148239,.013011599890887737,-.24345199763774872,.2045373022556305,-.07662840187549591,.032081298530101776,-.05469280108809471,-.3806428015232086,.01104579959064722,-.14587140083312988,.3007088005542755,-.21538959443569183,-.13296540081501007,.13904699683189392,.029510200023651123,-.05842319875955582,-.015394399873912334,.3162809908390045,.035710401833057404,.3769676983356476],[.30505189299583435,-.10894949734210968,.05610080063343048,-.015498099848628044,.06759549677371979,.2399550974369049,.0897291973233223,.08935370296239853,-.09445299953222275,.10823970288038254,.2076054960489273,-.14636680483818054,-.2961294949054718,-.19951090216636658,-.18715530633926392,-.07812339812517166,-.18015539646148682,.22392770648002625,-.23624490201473236,-.20154060423374176,.03543179854750633,-.07650019973516464,.2599447965621948,.18801580369472504,.039909299463033676,-.38656941056251526,-.246253103017807,.3421742022037506,.06568259745836258,-.06758499890565872,-.21376389265060425,.2725158929824829],[-.1811915934085846,-.5206692218780518,-.15609809756278992,.035186901688575745,-.14787930250167847,-.09388510137796402,.1870872974395752,-.20053640007972717,-.2844829857349396,.10123059898614883,-.6337755918502808,-.32198959589004517,-.3276903033256531,.02529059909284115,.26704519987106323,.08401879668235779,.212117999792099,.16268600523471832,-.44039618968963623,-.1876952052116394,.1971679925918579,-.1812880039215088,.2756761908531189,.27914708852767944,.25781959295272827,-.03144590184092522,-.4500229060649872,-.0051691001281142235,-.34882810711860657,.3927313983440399,-.15210029482841492,.18383429944515228],[-.16960029304027557,-.03613189980387688,-.06201130151748657,.1654966026544571,.17403779923915863,.41428568959236145,.18868829309940338,-.2701337933540344,.5745853781700134,.01933230087161064,.23473100364208221,.18998199701309204,.01859080046415329,-.24391129612922668,-.06642969697713852,.1635138988494873,-.3795422911643982,-.22439420223236084,.21744340658187866,-.047071900218725204,-.079966701567173,-.22137899696826935,.13341620564460754,.0017201999435201287,.2233266979455948,-.09929089993238449,-.1507599949836731,.18444590270519257,.05940850079059601,-.048552799969911575,.35717499256134033,.11899170279502869],[.4114381968975067,-.5328444242477417,-.20470759272575378,.14837810397148132,.10496900230646133,-.2523132860660553,-.003725500078871846,.2153874933719635,.2970207929611206,.10902149975299835,.2511991858482361,-.421025812625885,-.1447426974773407,-.15800100564956665,.42070311307907104,.0729295015335083,.11032450199127197,-.1278340071439743,-.5967727899551392,-.2482268065214157,-.01702209934592247,-.0031167000997811556,.4650922119617462,.26806938648223877,.45069849491119385,-.5243985056877136,-.04697350040078163,.2242286056280136,.2091486006975174,-.14450359344482422,-.0923181027173996,.6698353886604309],[-.06631830334663391,-.1968165934085846,-.43504640460014343,-.06171809881925583,-.25914129614830017,.15300819277763367,-.04063570126891136,-.03441790118813515,.1674468070268631,.19337229430675507,-.05992420017719269,-.13677279651165009,-.3067218065261841,-.19517000019550323,.23405539989471436,.04437119886279106,-.4020684063434601,-.4694949984550476,-.5310142040252686,-.40499579906463623,.08174680173397064,-.027523500844836235,.4797919988632202,.18324370682239532,.1852715015411377,-.3481321930885315,-.16272659599781036,.44683438539505005,-.22478820383548737,.03952519968152046,.09068910032510757,.36434540152549744],[-.10234300047159195,.13327740132808685,-.20230309665203094,.20074370503425598,-.2698073089122772,-.10252709686756134,.10808520019054413,-.09217630326747894,.09373550117015839,-.32130861282348633,-.01059310045093298,.16852439939975739,-.2168249934911728,-.11260080337524414,.33181920647621155,.25350290536880493,-.13164019584655762,.3116810917854309,-.390546590089798,-.3173676133155823,-.2919479012489319,-.06270220130681992,.18617479503154755,.11180429905653,.452827513217926,-.501909613609314,.13319440186023712,.18999619781970978,-.14694589376449585,-.10475129634141922,.0060940999537706375,.20696419477462769],[.5248085856437683,-.14892129600048065,-.19316670298576355,.14536739885807037,-.2656078040599823,-.3947654068470001,.5350229740142822,.24042490124702454,.18105940520763397,.1472344994544983,.12790900468826294,-.14797580242156982,-.264254093170166,-.17190979421138763,-.04545129835605621,.3009769916534424,.21999859809875488,-.16051210463047028,-.44127899408340454,-.5719156861305237,-.34438350796699524,-.24509119987487793,.07849950343370438,.4539783000946045,.3035925030708313,-.2645784020423889,-.2971299886703491,.3795337975025177,-.08684170246124268,.07887759804725647,-.022094499319791794,.2723936140537262],[.34874260425567627,-.49126338958740234,-.021282600238919258,.1299109011888504,-.1905526965856552,-.4577862024307251,-.05341770127415657,.25587159395217896,.6243917942047119,-.1931719034910202,.1481384038925171,-.1738937944173813,-.12282119691371918,-.3336654007434845,.5383967757225037,-.20155499875545502,.011062299832701683,.0850818008184433,-.5456929802894592,.07501629739999771,.3111439049243927,.15203750133514404,.2884815037250519,.022539300844073296,-.006670000031590462,.09050650149583817,-.4481309950351715,.13532769680023193,.49103400111198425,.07635980099439621,.23617030680179596,.4105469882488251],[.32840630412101746,-.4820305109024048,-.4874700903892517,-.10553939640522003,-.4522593915462494,.09697079658508301,.38969650864601135,.06054709851741791,.2659892141819,-.18270200490951538,.26440030336380005,-.2579387128353119,-.02989640086889267,-.4030725061893463,.0969138965010643,.09268350154161453,-.018227800726890564,-.011928999796509743,-.4316735863685608,-.13066700100898743,.19072739779949188,-.14763499796390533,.2194291055202484,.20230180025100708,-.2372903972864151,-.02315709926187992,-.1788170039653778,.2884261906147003,.11437860131263733,.29995331168174744,-.44624170660972595,.13945400714874268],[.044501300901174545,-.20714439451694489,-.1043895035982132,-.1868039071559906,-.5006232857704163,-.18943679332733154,.04765800014138222,-.2535736858844757,.12688130140304565,.010214099660515785,.006576899904757738,-.31852221488952637,-.2312649041414261,-.1917129009962082,.018710099160671234,.12896710634231567,.2801207900047302,-.2874112129211426,-.30947810411453247,-.30697959661483765,.25070878863334656,-.23023660480976105,.48906880617141724,.149331197142601,.12223070114850998,-.5086836814880371,-.29041388630867004,.12647010385990143,-.1412108987569809,.19498039782047272,-.2837032973766327,.3832154870033264],[.3718861937522888,.03478259965777397,-.02696550078690052,-.08676639944314957,-.17802269756793976,-.12386529892683029,-.0614021010696888,-.02501090057194233,-.04437530040740967,-.26761528849601746,-.006782299838960171,-.27101999521255493,-.18806539475917816,-.09654159843921661,.16955140233039856,.34036698937416077,-.11084429919719696,.09561219811439514,-.5238564014434814,-.43124040961265564,.19526900351047516,-.45406419038772583,.08191409707069397,-.07909730076789856,-.04059550166130066,-.3278014063835144,-.2287967950105667,.08924750238656998,-.029904000461101532,-.15766839683055878,.019404400140047073,.4070656895637512],[-.19134800136089325,-.3275041878223419,-.09826619923114777,-.18421019613742828,-.03431110084056854,-.04497700184583664,.14315859973430634,-.04438500106334686,-.16711759567260742,-.17358750104904175,.03219600021839142,.21860399842262268,-.26729559898376465,-.17658190429210663,.691758394241333,-.28648871183395386,-.17159810662269592,-.017682500183582306,-.22965210676193237,-.02890859916806221,.0068165999837219715,-.24741409718990326,.13316839933395386,.05845090001821518,.32539209723472595,-.41602298617362976,-.39532729983329773,.3058964014053345,.4175114035606384,.21770769357681274,.033783700317144394,.3308812975883484],[.2537072002887726,-.541763186454773,-.1620531976222992,.20941360294818878,.0373242013156414,.19708630442619324,.1886104941368103,.26720160245895386,.6468954086303711,.042632900178432465,-.17038419842720032,.18661940097808838,.1004256010055542,-.3825767934322357,.21345320343971252,.541994571685791,-.06778039783239365,-.26778870820999146,.054499801248311996,-.2303439974784851,.017208699136972427,-.1399724930524826,.29124701023101807,.42973440885543823,-.03906920179724693,-.34798160195350647,.14403240382671356,.37396499514579773,.2545366883277893,-.2941384017467499,.1774097979068756,.4680751860141754],[.2917396128177643,-.04421389847993851,-.07079160213470459,.37785419821739197,-.5151110291481018,.0034415998961776495,.48096808791160583,.0956680029630661,.1655254065990448,-.10067190229892731,-.04474769905209541,-.2512069046497345,-.1501159965991974,.1262131929397583,.1581657975912094,.034251198172569275,-.19333720207214355,-.07724049687385559,-.06858579814434052,-.5359551906585693,-.21495209634304047,-.16844449937343597,.19895349442958832,.12272509932518005,-.05644720047712326,-.2845538854598999,-.3500364124774933,.06129610165953636,-.07794950157403946,-.031272999942302704,.4230344891548157,-.17349369823932648],[-.1486888974905014,-.2101925015449524,-.14517240226268768,-.13925640285015106,.10335949808359146,-.13953909277915955,.14323489367961884,.051552899181842804,.24241989850997925,.10957510024309158,-.23352520167827606,-.30319350957870483,-.32485368847846985,-.3367205858230591,.058587100356817245,.1524267941713333,-.2201596051454544,.15431760251522064,-.19723549485206604,-.18323269486427307,.3022668957710266,-.3547273874282837,.1257552057504654,.23991480469703674,-.09486819803714752,-.39132100343704224,-.05911879986524582,.1283905953168869,.09580609947443008,-.03403420001268387,.1112293004989624,.5890927910804749],[.42782458662986755,-.491773396730423,-.7896329760551453,-.1805122047662735,-.25564900040626526,-.3220249116420746,.22608059644699097,.25690579414367676,.09763979911804199,.2639962136745453,-.130130797624588,-.2778179943561554,-.5147252082824707,.15091480314731598,.32917320728302,.02861570008099079,-.3904792070388794,-.211734801530838,-.09433689713478088,-.3365804851055145,.09461390227079391,-.005411500111222267,.22666479647159576,.09192810207605362,.5203170776367188,-.4583005905151367,-.1588355004787445,.3370426893234253,.4095644950866699,.17205040156841278,.06630019843578339,.0215160995721817],[-.004064899869263172,.03422990068793297,.0029589999467134476,-.07596729695796967,.014003699645400047,.09824000298976898,.3672868013381958,.2446139007806778,.3828788101673126,-.22456710040569305,.1746138036251068,-.017840400338172913,-.13298359513282776,-.0259442999958992,.20165850222110748,-.004799600224941969,-.4430185854434967,.2538464069366455,-.18742619454860687,-.053300198167562485,.031481798738241196,.18069739639759064,-.15116320550441742,-.1345663070678711,.23180079460144043,-.24644160270690918,.05409549921751022,.235568106174469,.1878834068775177,-.062304601073265076,.186708003282547,.40671050548553467],[.27522221207618713,-.33865299820899963,.16681019961833954,.05096140131354332,.09371379762887955,-.3665117919445038,.1540279984474182,-.18433749675750732,.3542258143424988,-.08758290112018585,.10132219642400742,-.5689128041267395,-.012786399573087692,.09964899718761444,.22862069308757782,.03901990130543709,-.042451199144124985,-.2772389054298401,-.7199620008468628,-.45638540387153625,-.013345999643206596,-.23386980593204498,.05514350160956383,.16176800429821014,.2637335956096649,-.0017355999443680048,-.3688409924507141,.19350360333919525,.1409866064786911,.2925516963005066,.028258899226784706,.4727747142314911],[.6737381219863892,-.33978891372680664,.23242099583148956,.1949930042028427,-.21306200325489044,-.33442720770835876,.14382730424404144,.17734819650650024,.32677990198135376,-.05614180117845535,-.15370869636535645,-.19232560694217682,.22606509923934937,.3142055869102478,-.49913859367370605,-.23218399286270142,-.20627689361572266,.08869919925928116,-.4156804084777832,-.602223813533783,.39734339714050293,-.14856849610805511,.4504537880420685,.04943380132317543,-.16787190735340118,.2624509036540985,-.04830079898238182,-.11589469760656357,.02540149912238121,.16418209671974182,-.054085999727249146,.33677640557289124],[.29947689175605774,-.15682929754257202,-.12915930151939392,-.35040000081062317,.2378367930650711,-.4902794063091278,.18928009271621704,.15946349501609802,.3778296113014221,-.20949099957942963,.012138799764215946,-.3897295892238617,-.06889589875936508,-.41589778661727905,.11118890345096588,.4555467963218689,-.11016950011253357,-.07733479887247086,-.39289090037345886,-.3324359953403473,.14498549699783325,-.40241479873657227,.17173759639263153,.5234822034835815,.717163622379303,.006080999970436096,-.2013666033744812,.3931503891944885,.0007816000143066049,.10484659671783447,-.05150660127401352,.6692178249359131],[.0881384015083313,-.4397622048854828,-.09090139716863632,-.05203089863061905,-.2976857125759125,-.21953320503234863,.3054859936237335,-.0383714996278286,.1473291963338852,.288583904504776,-.23752179741859436,-.34851768612861633,-.41507598757743835,.10266820341348648,.32247498631477356,-.17601299285888672,-.17393119633197784,-.4388059079647064,-.6786718964576721,-.3674772083759308,.20395709574222565,-.4797269105911255,.14451560378074646,.4979318082332611,.1165798008441925,-.4216480851173401,-.38932400941848755,.1347115933895111,.07313240319490433,.3640269935131073,.15953579545021057,.32070618867874146],[.07863470166921616,-.04802919924259186,-.3564780056476593,-.10732310265302658,-.04944000020623207,.27313458919525146,.8181818127632141,-.04680129885673523,-.23805730044841766,-.24061469733715057,.12489020079374313,-.0010364999761804938,-.1346382051706314,-.396485298871994,.055492401123046875,-.021352700889110565,.03114680014550686,-.13007579743862152,-.005367899779230356,-.3625321090221405,.13463349640369415,-.10025980323553085,.10273359715938568,.028450800105929375,-.14547330141067505,-.46113258600234985,-.2607893943786621,.5217747092247009,-.25123879313468933,.027770599350333214,-.10504750162363052,.23879440128803253],[-.09123329818248749,-.030789600685238838,-.3698625862598419,-.21647019684314728,.003137500025331974,-.28683018684387207,-.014232099987566471,.07831630110740662,.1824216991662979,.040233299136161804,-.09843309968709946,-.028594400733709335,.04598049819469452,-.41165900230407715,.40003401041030884,.19516479969024658,.06256189942359924,-.3558093011379242,-.4080807864665985,.215926393866539,.39132049679756165,-.015117499977350235,.24385760724544525,.025668399408459663,.29025980830192566,-.013405900448560715,-.18699470162391663,.21576400101184845,-.2994194030761719,.20884579420089722,.03911050036549568,.4508810043334961],[.0636076033115387,-.5339187979698181,-.14917929470539093,-.6257950067520142,.05236630141735077,-.08386640250682831,-.3236047923564911,-.12584279477596283,.20941470563411713,-.1821593940258026,.11594700068235397,-.3002941906452179,-.010144899599254131,-.18211840093135834,.31734499335289,.23296819627285004,-.1005564033985138,-.3073002099990845,-.2574363052845001,-.2363222986459732,-.10903880000114441,-.43030840158462524,.42689791321754456,.042577799409627914,.2871311902999878,.22816039621829987,-.3759506940841675,.22386300563812256,.07790569961071014,.27156949043273926,-.1801684945821762,.4760831892490387],[.40436339378356934,-.4650070071220398,-.2682800889015198,.1837373971939087,-.11841599643230438,-.2413824051618576,.11040619760751724,.10033640265464783,.17411799728870392,-.08590470254421234,-.0007267000037245452,-.24377299845218658,-.3386003077030182,-.11228679865598679,.18577539920806885,.3934333026409149,-.25568410754203796,-.40321579575538635,-.5325756072998047,-.3980030119419098,.1896602064371109,-.19087660312652588,.4119074046611786,.02007940039038658,.4242059886455536,-.24265429377555847,-.2611340880393982,-.25534749031066895,.06745389848947525,-.1553167998790741,.03989569842815399,.29673030972480774],[.2301822006702423,-.15862689912319183,-.3441494107246399,.08841300010681152,-.15658719837665558,-.21772420406341553,.4372748136520386,.04478999972343445,.2344595044851303,.050926100462675095,-.14015689492225647,-.2130327969789505,-.2383916974067688,-.2518424093723297,.06940150260925293,.17578400671482086,-.04722210019826889,-.21142829954624176,-.4139123857021332,.013079299591481686,-.019673800095915794,.09708140045404434,.2522754967212677,.2690984010696411,-.017165299504995346,-.23889240622520447,-.1775418072938919,.38767439126968384,-.0004800999886356294,.006260300055146217,.09643139690160751,.3348093032836914],[.4031907916069031,-.3187333941459656,-.1441514939069748,.006448700092732906,.0004453999863471836,-.25405439734458923,.049594901502132416,.2906050980091095,.4720037877559662,-.25928860902786255,-.0319783017039299,-.11079149693250656,.1459147036075592,.01257800031453371,.19204330444335938,.17309880256652832,.20015400648117065,-.42162978649139404,-.3684405982494354,.11192099750041962,.08682040125131607,.06806910037994385,.04479920119047165,.40476810932159424,.4036661982536316,-.17845770716667175,-.13496780395507812,.2542259097099304,.24777120351791382,.07682940363883972,.4126873016357422,.22228999435901642],[-.02760230004787445,-.359578400850296,-.2239203006029129,-.14696860313415527,.07775390148162842,.2714383900165558,-.19270190596580505,-.08769410103559494,-.09872599691152573,-.12297450006008148,.6124979853630066,-.27794429659843445,.017858000472187996,-.2270004004240036,.035948701202869415,-.08526209741830826,.034388601779937744,.17114199697971344,-.6714841723442078,-.4691171944141388,.33977389335632324,.13916249573230743,.3283950090408325,.3769294023513794,.21295620501041412,-.06346350163221359,.07926040142774582,-.11645089834928513,-.2699041962623596,.2579970061779022,.15885740518569946,.02768390066921711],[.05924459919333458,-.19407649338245392,-.5093168020248413,.048674099147319794,-.0013253999641165137,-.11724399775266647,.015072500333189964,.14949959516525269,.2912467122077942,.10993240028619766,.13188019394874573,.15183760225772858,-.30672839283943176,-.30880579352378845,.59352707862854,-.09782139956951141,-.14379669725894928,-.1650266945362091,-.7495617866516113,-.36481839418411255,.3143784999847412,-.23426130414009094,.43402421474456787,.23063120245933533,.15575699508190155,-.4040656089782715,-.2082591950893402,.3563893139362335,-.0905655026435852,.5744240880012512,-.010085299611091614,-.27086490392684937],[-.19312170147895813,-.14199459552764893,.1492726057767868,-.00399089977145195,.029636200517416,-.02731500007212162,.05217590183019638,-.1587049961090088,.12072580307722092,.15335409343242645,-.2125747948884964,-.2994396984577179,.07376959919929504,-.3375290036201477,.17994290590286255,-.022578300908207893,-.017679400742053986,.34608250856399536,.05447020009160042,.37824389338493347,-.13475659489631653,.011116200126707554,-.1228213980793953,-.03645880147814751,.142979696393013,.13673000037670135,-.08908160030841827,.18504640460014343,-.22177940607070923,-.1218940019607544,-.09877610206604004,.07583039999008179],[.14152559638023376,-.4385451078414917,-.3083260953426361,.1765574961900711,-.03231719881296158,-.0774616003036499,.08211799710988998,.020580200478434563,.13911640644073486,.08446519821882248,.2603236138820648,-.39935389161109924,-.1717471033334732,.20946399867534637,.2798539996147156,.3230415880680084,.2155206948518753,-.02357340045273304,-.16630080342292786,-.033410198986530304,.19277989864349365,-.11668310314416885,.25620439648628235,.008599099703133106,.4068928062915802,.1541243940591812,-.13564619421958923,-.25001680850982666,.07864589989185333,.06389439851045609,.07677009701728821,-.12935690581798553],[.04398849979043007,.1120447963476181,-.5799254775047302,-.3049496114253998,-.35482990741729736,.024592900648713112,.09395760297775269,.14908039569854736,-.08892679959535599,.6453955173492432,.16554619371891022,-.18655669689178467,-.14407490193843842,-.24821139872074127,.1801254004240036,.03466250002384186,-.006593800149857998,.1462291032075882,.05812700092792511,.0266868993639946,.537928581237793,.19836890697479248,-.35985541343688965,-.044051799923181534,-.07333710044622421,.28904989361763,.09841480106115341,.12448389828205109,-.0578904002904892,.13427110016345978,.2127618044614792,-.15121039748191833],[.16349859535694122,.20339709520339966,-.04853909835219383,-.13691890239715576,-.2863312065601349,-.3123016953468323,-.10065069794654846,.1867228001356125,.07871239632368088,.1832709014415741,.031805798411369324,-.1255359947681427,-.01490429975092411,-.15132540464401245,.14773260056972504,-.19960859417915344,.002647999906912446,-.025533799082040787,.2544166147708893,-.2327899932861328,.06241210177540779,-.05507360026240349,.19085699319839478,.04449149966239929,.31750619411468506,-.20934750139713287,.009229499846696854,.32802268862724304,.11532700061798096,.16566769778728485,.014240399934351444,-.06398560106754303],[.24353060126304626,.05635669827461243,.12321040034294128,.10600709915161133,-.5435457825660706,-.4428020119667053,.07268639653921127,.12935349345207214,.19370469450950623,.0543707013130188,.10000810027122498,.07822690159082413,.20681710541248322,.31068089604377747,-.0065957000479102135,-.19367820024490356,.17877890169620514,.26211661100387573,-.06242230162024498,-.22169800102710724,.2842237949371338,-.09655249863862991,-.021393999457359314,-.09137050062417984,.20497380197048187,.1805569976568222,-.0026426000986248255,-.15769700706005096,.21640099585056305,.014356900006532669,-.05901150032877922,.1043580025434494],[-.2472222000360489,.29668518900871277,-.3010933995246887,-.01151950005441904,-.15375280380249023,-.03016600012779236,-.1815025955438614,.26921480894088745,-.2397540956735611,.011264899745583534,.22151049971580505,-.07414860278367996,-.05031229928135872,.360861599445343,-.0019835999701172113,-.14768089354038239,-.1369372010231018,-.48499709367752075,-.0895749032497406,.1278740018606186,.12157359719276428,.007130200043320656,-.19441799819469452,-.04941840097308159,.17342840135097504,.31169331073760986,.009895199909806252,-.1419554054737091,-.22580920159816742,.07393849641084671,.25981220602989197,-.02133210003376007],[-.0955428034067154,.01662909984588623,.2569170892238617,-.08665390312671661,.26282739639282227,-.10899379849433899,-.24759109318256378,-.1463754028081894,-.3941324055194855,.14203409850597382,-.24828960001468658,.2875364124774933,.08529379963874817,-.20160320401191711,.14688080549240112,.18464869260787964,.37451958656311035,.2263731062412262,-.016379399225115776,-.18687839806079865,.08097179979085922,.04200870171189308,.18053850531578064,.4569740891456604,-.05418559908866882,.20094220340251923,.14530019462108612,.14101199805736542,-.08695320039987564,.07193680107593536,.06094060093164444,.025565100833773613],[-.006342300213873386,-.1529242992401123,.17036229372024536,.2203415036201477,.04185499995946884,-.07042720168828964,-.04985620081424713,-.6632362008094788,-.2138487994670868,-.13452279567718506,-.19538849592208862,-.44743451476097107,.022711200639605522,.14095839858055115,.3088498115539551,.46030619740486145,.12426900118589401,.012702600099146366,-.06267719715833664,-.41155511140823364,-.2900739908218384,.11071590334177017,-.04755380004644394,-.20783770084381104,.11163119971752167,-.006949500180780888,.04372129961848259,.05122679844498634,-.3745855987071991,-.3292883038520813,.08490709960460663,.05913570150732994],[.19196739792823792,.11489909887313843,.1627923995256424,.16285459697246552,.050845399498939514,-.12598469853401184,.03856600075960159,-.17480039596557617,-.19225040078163147,-.14663000404834747,.16117620468139648,-.23166100680828094,-.11329919844865799,.00702890008687973,-.3509044945240021,-.08710750192403793,-.2253212034702301,.20973339676856995,-.15528379380702972,-.21770170331001282,-.2337435930967331,.18502600491046906,.15432429313659668,-.052491698414087296,-.025678200647234917,-.29450950026512146,.04668379947543144,-.13011999428272247,.2620854079723358,.13923729956150055,-.2214186042547226,.28318798542022705],[.6564868092536926,-.09815529733896255,.2341488003730774,.6232821941375732,-.14516720175743103,.2720262110233307,.23770080506801605,.14333060383796692,.06463109701871872,-.11245790123939514,.153678297996521,-.053301699459552765,.009507600218057632,.12751220166683197,-.43385249376296997,.1366060972213745,.05775820091366768,-.04061120003461838,-.015351800248026848,-.21920280158519745,-.035752300173044205,.10870339721441269,.35390758514404297,-.1015906035900116,-.22385139763355255,-.04033819958567619,-.09424480050802231,-.2731805145740509,-.0015433999942615628,-.411794513463974,.014055400155484676,.07616270333528519],[-.14106720685958862,.13412080705165863,.45547759532928467,-.21641899645328522,-.06799440085887909,.007966100238263607,-.05420760065317154,-.0007235999801196158,-.0445869006216526,-.001956900116056204,-.34490129351615906,-.042515598237514496,-.08140230178833008,.017537200823426247,.27033400535583496,.0005622999742627144,.25772398710250854,-.05202310159802437,.11758430302143097,.25778838992118835,.025455500930547714,.1998257040977478,-.12208399921655655,-.07769040018320084,-.11430169641971588,-.06422760337591171,.09195969998836517,-.14874060451984406,.0010686999885365367,.33977970480918884,.005865999963134527,-.04869909957051277],[.22093060612678528,.09736300259828568,-.17551779747009277,.12307009845972061,.04227999970316887,-.057742100208997726,.2311462014913559,.03487290069460869,-.09576349705457687,.20825399458408356,-.12944810092449188,-.4342398941516876,-.2279302030801773,.09191279858350754,-.034308601170778275,-.07564820349216461,.026650700718164444,.11582879722118378,-.019052600488066673,.16608689725399017,-.05620859935879707,.30336350202560425,-.13292059302330017,-.21671999990940094,.054990001022815704,-.07541940361261368,-.4165126085281372,.10340580344200134,.08791709691286087,-.1586741954088211,.1042523980140686,.05830259993672371],[.18054020404815674,.020963599905371666,-.02699130028486252,.046108100563287735,.08878780156373978,-.14070209860801697,.16408100724220276,-.13311660289764404,-.20532940328121185,-.013549599796533585,.08194649964570999,-.345619797706604,-.14481090009212494,.0039137001149356365,.23283059895038605,-.07789040356874466,-.23491649329662323,-.15893569588661194,-.25079280138015747,.2456682026386261,-.03676990047097206,.14409400522708893,.042590100318193436,-.023856699466705322,.04729430004954338,-.10438860207796097,.1835417002439499,.12894569337368011,.16770640015602112,.007078300230205059,-.3459183871746063,-.040948301553726196],[.015784800052642822,.16406509280204773,-.06041470170021057,-.31329411268234253,-.20191270112991333,-.08628720045089722,-.20220960676670074,.08727949857711792,.1255871057510376,.2880533039569855,.007307299878448248,.4440813958644867,.07258269935846329,-.3710539937019348,-.28697800636291504,.0403779000043869,.06611210107803345,-.18307119607925415,.17555099725723267,.29606878757476807,-.09556780010461807,-.11100369691848755,-.23708060383796692,-.2579245865345001,.005537500139325857,-.057042598724365234,-.0815092995762825,-.04583070054650307,.12062489986419678,.10303819924592972,-.32406359910964966,-.07210080325603485],[-.1849830001592636,-.06705150008201599,.5254113078117371,.00383859989233315,.1298667937517166,-.020330699160695076,.045179400593042374,-.02565309964120388,.17702360451221466,-.17678280174732208,-.05508720129728317,.29781869053840637,.08814290165901184,-.10543990135192871,-.601616382598877,.043469399213790894,-.1010620966553688,-.19303840398788452,-.08183450251817703,.18299999833106995,-.20811909437179565,-.24608869850635529,-.2802397906780243,.02085139974951744,.010685699991881847,.05545260012149811,.13550600409507751,-.356953501701355,-.3893710970878601,-.022466499358415604,.29923850297927856,-.2646048069000244],[-.015193399973213673,.056464098393917084,-.04636469855904579,-.0813153013586998,.259577214717865,-.10683310031890869,-.22530649602413177,-.0675273984670639,-.0563604012131691,-.1455073058605194,-.30733680725097656,.11920350044965744,-.15481700003147125,.234642893075943,.3092975914478302,-.3845885992050171,-.4505288004875183,.0717523992061615,-.19564220309257507,.08751879632472992,-.06978269666433334,.2045699954032898,-.16414490342140198,-.04951769858598709,.06933099776506424,.08749239891767502,.09444549679756165,.16290199756622314,.0400857999920845,-.05476989969611168,-.24540649354457855,.02510339953005314],[-.030099399387836456,.3438141942024231,.15881359577178955,-.20729270577430725,.41820138692855835,-.01954299956560135,.4631502032279968,.2347317934036255,.17410309612751007,.09060490131378174,.2812359035015106,-.016876699402928352,.2063114047050476,-.14773650467395782,-.2262641042470932,-.4048615097999573,-.7298424243927002,-.10301119834184647,-.03353609889745712,-.15875160694122314,.10421320050954819,-.30369651317596436,.2058577984571457,-.01551359985023737,.2156020998954773,-.20511069893836975,.4237644076347351,.2553569972515106,-.20067019760608673,-.11010000109672546,-.1472339928150177,-.1688144952058792],[-.007972399704158306,.08747710287570953,-.1447111964225769,.018023399636149406,-.03484009951353073,-.054506201297044754,-.28184840083122253,-.0687016025185585,-.12737810611724854,.1366422027349472,.17823830246925354,.11944229900836945,-.01154599990695715,.24125759303569794,-.2013905942440033,.07410980015993118,-.08070050179958344,-.17344190180301666,.22039289772510529,-.14922089874744415,-.051435600966215134,.04812689870595932,.2772705852985382,-.30475980043411255,.007830100134015083,-.039159998297691345,.0003561000048648566,-.14651939272880554,.32288751006126404,.30464139580726624,-.03129379823803902,-.055331699550151825],[-.33173009753227234,.2736057937145233,.049982599914073944,.12446119636297226,-.38390979170799255,-.024595800787210464,-.3624477982521057,-.11820659786462784,-.3423455059528351,-.08444619923830032,.19296659529209137,-.24247349798679352,-.017463399097323418,.14209170639514923,.2346796989440918,-.024038000032305717,-.11787889897823334,-.07301200181245804,-.16333399713039398,.16255159676074982,-.21065069735050201,.04756920039653778,-.15911619365215302,-.5574237108230591,.024665100499987602,.2048812061548233,.015821700915694237,-.010367600247263908,-.2342747002840042,.10497219860553741,-.12001150101423264,-.1705465018749237],[.2506161034107208,.14358699321746826,.06903299689292908,.13115300238132477,-.21247150003910065,-.3458901047706604,.12974919378757477,.046408601105213165,.15693029761314392,.03174839913845062,-.042690400034189224,-.2442920058965683,.2813799977302551,.3009949028491974,.12572410702705383,-.21106989681720734,.24844320118427277,-.2299351990222931,.22608639299869537,-.26789590716362,.02650419995188713,-.2505398988723755,-.22105039656162262,-.0496722012758255,.10001319646835327,-.02879830077290535,.017149800434708595,.12905099987983704,-.24645939469337463,-.004798700101673603,.24297909438610077,.2375601977109909],[-.14940980076789856,-.3200658857822418,.26643839478492737,-.05906910076737404,-.17829230427742004,-.11523430049419403,.09242679923772812,.07546529918909073,.04570379853248596,.14113719761371613,.046766798943281174,-.27577340602874756,-.09789589792490005,-.266266405582428,.09859210252761841,.14395399391651154,.26033419370651245,-.28538429737091064,.12903009355068207,-.1811836063861847,-.23984569311141968,-.15577609837055206,.19272960722446442,-.057467199862003326,.23165829479694366,-.02546760067343712,.0015385999577119946,-.14971649646759033,-.18068310618400574,-.21061310172080994,-.12112169712781906,.1343235969543457],[-.18695180118083954,-.009970500133931637,-.21412749588489532,-.06918910145759583,-.1530964970588684,-.20666860044002533,.21476370096206665,-.20101909339427948,.15238070487976074,.16810500621795654,-.008696399629116058,-.16831940412521362,.2366923987865448,-.005331799853593111,.27943840622901917,.07128790020942688,-.04285280033946037,.5526381731033325,-.08045119792222977,-.36772799491882324,.17260779440402985,-.44387879967689514,-.19273729622364044,.22680340707302094,.24308790266513824,.21077300608158112,.05558779835700989,.015709100291132927,-.2185996025800705,-.129660502076149,.19903190433979034,.1294327974319458],[.14838190376758575,.18399439752101898,.30292829871177673,-.09779129922389984,.17759369313716888,.18478809297084808,.23571820557117462,-.06926760077476501,-.13123750686645508,-.04008850082755089,.24028649926185608,-.006241700146347284,.03932499885559082,-.1410282999277115,-.2145622968673706,-.014022399671375751,-.10252779722213745,.2535977065563202,.10914269834756851,.07043450325727463,-.6057906150817871,-.1727156937122345,-.3876391053199768,.06632430106401443,-.07568780332803726,-.031258098781108856,-.18514910340309143,-.09442690014839172,-.000667200016323477,-.12161699682474136,.0755091980099678,.2922416925430298],[-.3415699005126953,-.0717632994055748,-.09046070277690887,-.07548719644546509,-.11294929683208466,-.258105993270874,-.36683380603790283,.192146897315979,-.09381470084190369,-.2503404915332794,.0037312000058591366,.22203220427036285,.11130189895629883,.2656750977039337,.46334999799728394,-.010094599798321724,-.03629999980330467,.11144930124282837,.20478180050849915,-.03156280145049095,.1599223017692566,-.08921380341053009,-.019262200221419334,-.517358124256134,-.13871680200099945,.007882400415837765,-.025110999122262,-.08565980195999146,.14176659286022186,.05192729830741882,.34301498532295227,-.3762342035770416],[.38850000500679016,-.06835369765758514,.34189990162849426,-.1280221939086914,.11038710176944733,.12119439989328384,.32213538885116577,.015604199841618538,-.1178641989827156,.2355646938085556,-.012556900270283222,.38108378648757935,.06575419753789902,-.12970280647277832,.1825893074274063,-.1312292069196701,-.0465564988553524,.1631145030260086,-.37157198786735535,.08862189948558807,.17353969812393188,-.0768532007932663,.010254899971187115,.2336663007736206,-.40529099106788635,-.07865940034389496,.028203800320625305,.20580579340457916,.12752829492092133,.1589640974998474,.2002495974302292,-.26874610781669617],[-.12663720548152924,-.3105708062648773,.42804670333862305,.1390375941991806,-.24406370520591736,-.07747820019721985,-.057572100311517715,-.08421110361814499,.19276680052280426,.164717897772789,-.17412009835243225,.03447429835796356,-.1611945927143097,.16979239881038666,.36742159724235535,-.13396219909191132,-.06629090011119843,.24407550692558289,-.2546598017215729,.023183800280094147,.1890321969985962,-.05369209870696068,-.1855182945728302,-.21169139444828033,.3134956955909729,-.2933022081851959,.3315387964248657,.018720999360084534,.31244489550590515,.06280159950256348,.048209600150585175,-.11847329884767532],[-.2540571987628937,.19455820322036743,.17719580233097076,.13022880256175995,.08669070154428482,-.11389289796352386,.17119580507278442,.12249760329723358,.07164839655160904,.25464800000190735,-.32026609778404236,-.023629600182175636,-.025549300014972687,-.3219476044178009,.26285359263420105,.03902040049433708,-.029508400708436966,.2681213915348053,.32315459847450256,.21703700721263885,-.15866619348526,.0560029000043869,.11525020003318787,-.2158930003643036,-.25962430238723755,-.07164250314235687,-.40680089592933655,-.11171609908342361,.48088279366493225,-.028262799605727196,-.26600369811058044,-.15042659640312195],[.13305559754371643,-.17782020568847656,.23616260290145874,-.28570958971977234,-.0935157984495163,.19633549451828003,-.2041109949350357,-.08273199945688248,-.15482330322265625,-.30005720257759094,-.11574970185756683,-.39089348912239075,-.10179489850997925,.07879160344600677,-.38324248790740967,.2348320037126541,-.061155401170253754,-.09437040239572525,.05441480129957199,-.24742139875888824,.0003065000055357814,.2599552869796753,.29406070709228516,-.15903249382972717,.18367299437522888,-.058814000338315964,-9860000136541203e-20,-.39599621295928955,-.29835841059684753,-.18440109491348267,-.04287559911608696,.3456665873527527],[.15222099423408508,-.11646450310945511,-.12463240325450897,-.1884440928697586,-.14607550203800201,.13122870028018951,-.09988009929656982,-.026037799194455147,.026794400066137314,.08277539908885956,.46449440717697144,-.29343560338020325,.15724140405654907,-.07267670333385468,.20706109702587128,-.16059480607509613,-.05240660160779953,.05462229996919632,.11856920272111893,-.30134519934654236,.031813401728868484,-.16186650097370148,.022891299799084663,-.024549100548028946,.2759195864200592,-.014629599638283253,.030665099620819092,.37772709131240845,-.5548943877220154,.08773919939994812,.12409940361976624,-.00029299999005161226],[-.15623949468135834,.20649689435958862,-.3216046988964081,-.4213283956050873,-.32352039217948914,.1037662997841835,.04783270135521889,.0014912999467924237,.18996840715408325,-.15481139719486237,-.004510900005698204,-.30819061398506165,.231972798705101,-.33520960807800293,.060512199997901917,.0822715014219284,-.008561099879443645,.14034950733184814,.2247588038444519,-.29085278511047363,-.2636590003967285,-.10403980314731598,-.09003269672393799,-.11356820166110992,.018745899200439453,-.068402498960495,-.29742661118507385,-.13705140352249146,-.28999269008636475,-.5671591758728027,.26113349199295044,.09413120150566101],[.0564596988260746,.2655656933784485,.036941900849342346,.19113390147686005,-.10671970248222351,-.004633400123566389,.22147579491138458,-.026004500687122345,-.3119103014469147,-.2811301052570343,-.14875419437885284,-.10307040065526962,.12094759941101074,.05088460072875023,-.19410200417041779,-.3361366093158722,-.12557780742645264,.06572259962558746,.3484914004802704,-.128035306930542,-.3314470946788788,-.05270129814743996,.09944730252027512,-.30836260318756104,-.3852697014808655,-.020124100148677826,.057582199573516846,-.024977300316095352,.15909509360790253,-.23388029634952545,-.30944758653640747,-.07225289940834045],[.13758939504623413,.184442400932312,.11914090067148209,.03720150142908096,-.10401610285043716,.22258420288562775,.27050459384918213,.15214510262012482,.00435320008546114,.0692216008901596,.26235100626945496,-.041656699031591415,-.15518030524253845,-.09149879962205887,.009684099815785885,-.26040178537368774,-.018794000148773193,.4714514911174774,-.3711755871772766,-.20148129761219025,.11414709687232971,-.10745210200548172,.141860693693161,-.15252140164375305,.012731299735605717,.07327380031347275,-.14145250618457794,.08791320025920868,-.04437059909105301,.03250759840011597,.45387089252471924,-.09833379834890366]],"gru.bias_ih_l0":[-.6056476831436157,-.1992654949426651,-.031849201768636703,-.28917449712753296,-.21767739951610565,-.38564610481262207,-.26136448979377747,.04490840062499046,-.4097425937652588,-.25262871384620667,.022886700928211212,-.3095476031303406,-.5021787881851196,-.21422210335731506,.0114054000005126,-.5465075969696045,-.1850450038909912,-.35651901364326477,-.019574999809265137,-.24183419346809387,-.2113109976053238,-.29450181126594543,-.6005442142486572,-.3004576861858368,.012917100451886654,-.2493177056312561,-.012866700068116188,-9329999738838524e-20,-.2846544086933136,-.4875577986240387,-.3599725067615509,.05276859924197197,-.4489946961402893,-.6913126111030579,-.08499539643526077,-.4819776117801666,-.33157360553741455,-.32155731320381165,-.6878756284713745,-.3768213093280792,-.5008584260940552,-.49295690655708313,-.6285820007324219,-.45151111483573914,-.5217046141624451,-.48369020223617554,-.49090129137039185,-.4815087914466858,-.39864641427993774,-.615979015827179,-.5474507808685303,-.4842919111251831,-.7867798209190369,-.6921511888504028,-.45634138584136963,-.6389896869659424,-.39614999294281006,-.748009204864502,-.6969068050384521,-.6300967931747437,-.5913283824920654,-.6513155102729797,-.5117174983024597,-.4160152077674866,-.3608973026275635,.06818310171365738,-.000588800001423806,-.04707609862089157,.14420630037784576,.3282712996006012,.09703020006418228,-.18135130405426025,-.2972888946533203,.07034999877214432,.11628580093383789,.008126500062644482,-.03125520050525665,.1341681033372879,.07123430073261261,.12094060331583023,.11019159853458405,-.20101070404052734,.3913499116897583,.12925009429454803,-.21193209290504456,.34901049733161926,-.2095530927181244,-.01460179965943098,.11054989695549011,.15538859367370605,-.07357329875230789,-.21006439626216888,-.17883369326591492,-.049366701394319534,.2294131964445114,-.5827593207359314],"gru.bias_hh_l0":[-.3111379146575928,-.21431639790534973,-.04189779981970787,-.38115280866622925,-.3230355978012085,-.321808785200119,-.38764169812202454,.06691289693117142,-.2156749963760376,-.1337316930294037,.0680008977651596,-.3584898114204407,-.41441911458969116,-.268469899892807,-.13524079322814941,-.4363707900047302,-.0844762995839119,-.24791160225868225,.017657499760389328,-.2341437041759491,-.13808399438858032,-.4126752018928528,-.5081762075424194,-.09563349932432175,.004667799919843674,-.03506679832935333,-.12810510396957397,-.037568598985672,-.21180079877376556,-.2999686002731323,-.382927805185318,.03954010084271431,-.31635329127311707,-.5773935914039612,-.21783339977264404,-.39101099967956543,-.3143480122089386,-.2947266101837158,-.78644198179245,-.2992514967918396,-.22939999401569366,-.546911895275116,-.4396336078643799,-.6715357899665833,-.5770773887634277,-.6535822153091431,-.2967005968093872,-.6291422247886658,-.2985233962535858,-.6763105988502502,-.4181182086467743,-.3043467104434967,-.7531926035881042,-.6665098071098328,-.6169105172157288,-.3624615967273712,-.46175360679626465,-.4285542070865631,-.7606773972511292,-.5617892146110535,-.3254314959049225,-.40717020630836487,-.33434998989105225,-.507135808467865,.010074700228869915,-.23780280351638794,.09729450196027756,.034559499472379684,-.00991590041667223,-.004957499913871288,-.15120500326156616,-.05178629979491234,-.10552780330181122,.03353109955787659,.3478994071483612,-.19275400042533875,.16662220656871796,.03559949994087219,-.25053781270980835,.13534140586853027,.168607696890831,-.02011759951710701,.4235072135925293,.3952895998954773,-.2994047999382019,-.18428540229797363,-.14453290402889252,-.25298380851745605,-.2930724024772644,.3042612075805664,-.04950390011072159,-.5678666234016418,.07724729925394058,.02939089946448803,.1277163028717041,-.4607503116130829],"head.weight":[[-.04124020040035248,-.21536210179328918,-.09325230121612549,.37286698818206787,-.16110390424728394,.055662598460912704,.2589857876300812,.17101719975471497,.4782082140445709,.3590708076953888,.007146399933844805,.4528923034667969,.20125630497932434,.08185780048370361,-.34927961230278015,.337238609790802,-.26463571190834045,-.14975379407405853,.2349907010793686,-.10584419965744019,.3548201024532318,-.22928360104560852,-.015606200322508812,.42514100670814514,.14235560595989227,.0872735008597374,.27710670232772827,-.2400818020105362,.16921110451221466,-.11815059930086136,.17125460505485535,.13535350561141968],[-.1180230975151062,.26384320855140686,-.19292309880256653,-.047686100006103516,.09596490114927292,.07565460354089737,-.41165098547935486,-.12757359445095062,-.41882508993148804,-.5904780030250549,.70903080701828,.44767680764198303,.12929420173168182,-.09755630046129227,-.038825199007987976,.11726310104131699,-.0037253000773489475,-.3611806035041809,-.20694290101528168,.16908760368824005,-.2617444097995758,.41285619139671326,.22083060443401337,-.2043990045785904,.3900620937347412,.09984640032052994,-.04661320149898529,-.44551241397857666,-.01956469938158989,-.5103880167007446,-.3037990927696228,.46678951382637024],[-.4123953878879547,.1462375968694687,.1950782984495163,-.07172039896249771,.16021689772605896,.17105379700660706,.18799670040607452,-.20724959671497345,.005558399949222803,.22759929299354553,-.4832074046134949,-.12292730063199997,-.05050700157880783,-.32825779914855957,-.16737060248851776,.06369689851999283,.026116900146007538,.3081626892089844,.3585638105869293,-.22759079933166504,-.0662584975361824,-.2887825071811676,-.12617109715938568,.250247597694397,-.01984339952468872,-.13171379268169403,-.16776670515537262,-.34368228912353516,-.47488680481910706,-.24195219576358795,-.5390058755874634,.30125918984413147],[-.38164809346199036,-.1817014068365097,-.1923213005065918,-.22334900498390198,-.08271250128746033,.1960688978433609,-.29376021027565,.21490859985351562,.3834295868873596,.2663413882255554,-.04611409828066826,.22696439921855927,.01964390091598034,-.325239896774292,-.005235900171101093,-.4855411946773529,-.05194519832730293,-.009169300086796284,-.11441870033740997,.07657890021800995,-.5374429821968079,-.0819874033331871,-.00967239961028099,-.21117599308490753,-.2894653081893921,.13576020300388336,-.43312519788742065,.4044725000858307,.44389739632606506,.060340698808431625,-.021820100024342537,-.22048379480838776],[-.056502699851989746,.2647702991962433,-.007119100075215101,-.11016800254583359,.2863186001777649,-.3629741966724396,-.006689299829304218,.20052839815616608,-.2283719927072525,.22788240015506744,-.46677741408348083,.2734546959400177,-.1980890929698944,.20942169427871704,-.1522219032049179,-.1379397064447403,.40937939286231995,-.06680759787559509,-.4807755947113037,-.14094580709934235,.2438632994890213,-.030925199389457703,.08760710060596466,.14997079968452454,-.3758808970451355,-.17054779827594757,.5638329982757568,.1262402981519699,-.17157889902591705,.07392779737710953,.3674609959125519,-.017641400918364525],[-.0430665984749794,-.5232061743736267,.272594690322876,.2781256139278412,.3165262043476105,.20902930200099945,-.19972699880599976,-.5799462199211121,-.07426910102367401,-.0536981001496315,.030709199607372284,-.40198850631713867,-.024624500423669815,.3609139919281006,-.258484810590744,.29197460412979126,.25634118914604187,-.2547678053379059,-.4035367965698242,.24835580587387085,-.0028899998869746923,.6400163769721985,.2743234932422638,-.08639760315418243,-.11228469759225845,.12335439771413803,-.24548150599002838,-.23304109275341034,.3524549901485443,.2929143011569977,-.21142630279064178,-.26157060265541077],[.13867859542369843,-.5971879959106445,-.2369266003370285,-.15926620364189148,.20000170171260834,.09506160020828247,.04233349859714508,.26062560081481934,-.12384650111198425,.1631965935230255,.6335796117782593,.3317393958568573,-.5551792979240417,.45018890500068665,.18149040639400482,.0683974027633667,-.3749960958957672,.22086560726165771,-.16780610382556915,.04097390174865723,.30518290400505066,-.31186148524284363,-.3873215913772583,.0002601000014692545,.0004589000018313527,-.40789490938186646,.161810502409935,.2678351104259491,.10284660011529922,.3976418972015381,-.014644299633800983,-.010417499579489231],[.1906152069568634,.006241899915039539,-.20968939363956451,.2951784133911133,.02636069990694523,.011406400240957737,.09104649722576141,.10982509702444077,-.014535300433635712,.3681826889514923,-.11128479987382889,.13264800608158112,-.446575790643692,.013435499742627144,.16590850055217743,.030902199447155,-.2745482921600342,.09762780368328094,-.0017152000218629837,-.04782789945602417,-.05761969834566116,-.24264590442180634,-.07863759994506836,.26124849915504456,.014931700192391872,-.515439510345459,.30507001280784607,-.034892499446868896,.20898640155792236,.04277599975466728,.19539639353752136,-.10589420050382614],[.2360260933637619,-.1520777940750122,-.3805330991744995,-.21055179834365845,.10463409870862961,.09847979992628098,.1246320977807045,-.136366605758667,.002764000091701746,.17048439383506775,-.10720320045948029,-.15304070711135864,.1841616928577423,-.009199200198054314,.10486350208520889,-.2626833915710449,.2733680009841919,-.5416693091392517,.32080960273742676,-.4013040065765381,-.02543639950454235,.074794702231884,-.17642870545387268,-.26568859815597534,-.11850850284099579,.47410640120506287,-.2555423080921173,.33787238597869873,.10332199931144714,.16343620419502258,-.15823359787464142,-.35900458693504333],[.4327057898044586,.23470740020275116,-.36397770047187805,.1739557981491089,-.4034995138645172,-.3232792913913727,.39926260709762573,.07172449678182602,-.20038379728794098,.1792680025100708,.14607560634613037,-.5434117913246155,.29761719703674316,-.16662290692329407,.24013160169124603,.10666660219430923,.011940199881792068,.4595021903514862,-.08533380180597305,.03757210075855255,.45373091101646423,-.06716620177030563,-.40998899936676025,-.12185879796743393,.27059149742126465,-.18030059337615967,.09148290008306503,-.12279249727725983,.13707180321216583,-.3327172100543976,.6365761160850525,-.3462739884853363],[-.2422707974910736,-.2977226972579956,-.05771090090274811,-.34209200739860535,.271442711353302,.11800509691238403,-.3901152014732361,-.08544269949197769,-.08728399872779846,-.49278369545936584,-.47794029116630554,-.3337281048297882,.12040639668703079,-.08686559647321701,.17358779907226562,.007920200005173683,.4312410056591034,.4673841893672943,-.006671700160950422,-.023355400189757347,-.04660480096936226,-.15000319480895996,-.04150630161166191,.495290607213974,.1908029019832611,.08013550192117691,-.22431239485740662,-.18036200106143951,-.04386520013213158,-.2267467975616455,-.228444904088974,.2428407073020935],[.3147014081478119,.04926519840955734,.16318939626216888,-.2535845935344696,-.3257597088813782,-.23637409508228302,-.03159920126199722,-.28896939754486084,-.5048770904541016,.2088633030653,-.1628641039133072,-.19856129586696625,.07675039768218994,.43297961354255676,-.2609786093235016,-.3790948987007141,-.29751521348953247,-.18954810500144958,-.09251710027456284,-.19024839997291565,-.06191229820251465,.045639898627996445,.33744481205940247,.26804789900779724,-.09505680203437805,.1935908943414688,-.22187469899654388,.16096189618110657,.28062981367111206,.5252435803413391,-.18302300572395325,.020464500412344933],[.24562880396842957,-.3449481129646301,-.12374850362539291,-.2086174041032791,.12014719843864441,.4542354941368103,-.340679407119751,-.23775820434093475,.005002100020647049,-.02759850025177002,-.38341549038887024,.22806380689144135,.3087412118911743,-.024837899953126907,.397341787815094,.3433113992214203,.4831410050392151,-.2616221010684967,.3889527916908264,-.5726336240768433,.0849497988820076,.0812292993068695,-.21975849568843842,-.4618701934814453,.24412649869918823,.3266020119190216,-.30083179473876953,-.1316719949245453,-.597898006439209,-.25708669424057007,.13398919999599457,.3221451938152313],[-.3009446859359741,.0139979999512434,-.2719379961490631,-.045743998140096664,-.3276433050632477,-.13046039640903473,-.36268821358680725,.015033500269055367,.4630950093269348,-.07854039967060089,.16200269758701324,.1110130026936531,-.23556740581989288,-.3982465863227844,.009395100176334381,.7179955840110779,.39394909143447876,-.2282308042049408,.08560550212860107,-.17701929807662964,-.22652490437030792,-.1691998988389969,-.1288090944290161,-.4929068088531494,.29497259855270386,.36248061060905457,-.25296661257743835,.1456127017736435,-.06041080132126808,.2904728055000305,.12500819563865662,-.14793939888477325],[.16290299594402313,-.27791979908943176,.22025880217552185,.0025637000799179077,.06093769893050194,.17073489725589752,.36715081334114075,-.09863000363111496,.046304501593112946,.21210050582885742,.17421670258045197,.2795484960079193,-.4308587908744812,.16341090202331543,.13400839269161224,.22466419637203217,.22209849953651428,.08791930228471756,.2118602991104126,.058591898530721664,-.0009114000131376088,-.11511129885911942,-.031235400587320328,.06380639970302582,-.052451398223638535,-.3961881995201111,.2640681862831116,-.04137900099158287,.11165130138397217,.02050190046429634,.1529145985841751,-.0005677000153809786],[-.04659029841423035,-.13004070520401,.21236459910869598,-.2739180028438568,.08252459764480591,-.1279505044221878,.12975040078163147,.1059890016913414,.3462196886539459,.08506029844284058,-.036788199096918106,-.25930801033973694,-.3156169056892395,.08415160328149796,.12986840307712555,-.610130786895752,-.6355040073394775,.11069270223379135,.08909240365028381,-.040225401520729065,-.027177300304174423,-.04500329867005348,.3325771987438202,-.04476970061659813,.4760074019432068,.23180760443210602,.12270709872245789,-.0032204000744968653,-.3772757053375244,-.10730700194835663,.044349201023578644,.14635440707206726],[.33439481258392334,.08343970030546188,.5655934810638428,-.2238260954618454,-.3255833089351654,-.44619259238243103,-.14572380483150482,.27537479996681213,.2739610970020294,.07775940001010895,.17450620234012604,-.3184809982776642,.3065730035305023,.01275159977376461,.43594539165496826,.06707049906253815,.29666510224342346,.30934450030326843,.42149820923805237,.2091992050409317,.08561789989471436,.07553110271692276,-.36543840169906616,-.04098770022392273,.02913290075957775,-.5280662178993225,.4217219948768616,.06778869777917862,.4955486059188843,-.07788679748773575,-.39564359188079834,.10860949754714966],[-.17128479480743408,-.21823979914188385,.10659659653902054,-.10613589733839035,.3064535856246948,-.25253260135650635,.3300735056400299,.07160340249538422,.3246347904205322,-.04553129896521568,.01512209977954626,-.09721309691667557,-.6934661865234375,.2741076946258545,.15164880454540253,-.35910680890083313,-.4656553864479065,-.06911899894475937,.1716192066669464,.009147999808192253,.07193049788475037,-.10085470229387283,.08068759739398956,-.009219500236213207,.4793669879436493,-.2949644923210144,.36004480719566345,-.21161650121212006,-.3233813941478729,.026072099804878235,.3355362117290497,-.1702226996421814],[.647101104259491,-.1446768045425415,.12038470059633255,-.2378329038619995,-.12223470211029053,-.03263859823346138,.43446850776672363,.6310572028160095,.013655800372362137,-.07009519636631012,.2254645973443985,.02364709973335266,.23219579458236694,-.04859689995646477,-.6451681852340698,.12769310176372528,.10027260333299637,-.05878100171685219,-.11313720047473907,.06764569878578186,-.1035602018237114,-.07331760227680206,-.4177438020706177,.4009178876876831,.08216819912195206,.04907919839024544,.17952169477939606,-.07687859982252121,-.016883600503206253,-.007495699916034937,.5756050944328308,-.21241870522499084],[-.17321769893169403,.4869289994239807,-.03011840023100376,-.11655709892511368,.5659593939781189,.1371425986289978,-.3001003861427307,-.1406894028186798,-.13526849448680878,-.633295476436615,-.07135859876871109,.09763409942388535,.28518611192703247,-.19896820187568665,-.08453109860420227,-.21016940474510193,-.304533988237381,.4120580852031708,.3024209141731262,.2556056082248688,.16358579695224762,-.47448891401290894,.254800409078598,.1235480010509491,-.21333520114421844,.0017492000479251146,-.10995890200138092,.3431110084056854,.1985953003168106,-.009327299892902374,-.45929160714149475,-.15669690072536469],[-.2701711058616638,.15671490132808685,.40758180618286133,-.05804109945893288,-.49157989025115967,.013106999918818474,-.3339416980743408,.14046919345855713,.30782440304756165,.19009040296077728,-.16777180135250092,.23384989798069,-.0007939999923110008,-.31247270107269287,-.28727319836616516,.30384561419487,-.1978003978729248,.011889600194990635,-.4462355971336365,-.08873780071735382,.05667709931731224,-.1385459005832672,.2933466136455536,.07171980291604996,.0823431983590126,-.25181660056114197,-.2593280076980591,-.07046400010585785,-.10004489868879318,.3067811131477356,.2660832107067108,-.18377940356731415],[-.044165100902318954,.4499916136264801,-.28488069772720337,-.2699151933193207,.20341159403324127,.3732810914516449,-.17508520185947418,-.38546571135520935,-.24955140054225922,-.0689300000667572,-.11334320157766342,.2783755958080292,.11759030073881149,-.5867080092430115,.11401169747114182,.04863020032644272,-.43882161378860474,-.2182898074388504,.12083809822797775,.3582181930541992,.44961419701576233,.39738601446151733,.048961199820041656,-.14002260565757751,-.19359950721263885,-.18499590456485748,-.01654299907386303,-.14093320071697235,-.308800607919693,-.07400300353765488,.10603050142526627,.5700082182884216],[-.1899006962776184,-.10692580044269562,-.24411159753799438,-.37878918647766113,-.2947520911693573,-.2136894017457962,.3320232927799225,.01372199971228838,-.3952482044696808,.29759150743484497,.1030983030796051,-.4942528009414673,-.21426579356193542,-.14690759778022766,-.2377339005470276,-.03938069939613342,-.26424500346183777,-.407683402299881,-.00617410009726882,.1467359960079193,-.09597360342741013,.21019719541072845,-.12218359857797623,-.3349027931690216,-.14616860449314117,.3626430034637451,-.24553389847278595,-.07370760291814804,.007563400082290173,.013505900278687477,-.45816799998283386,.4824031889438629],[.10395559668540955,.4318419098854065,-.3412252962589264,.5993376970291138,.10371799767017365,-.10828779637813568,.3748027980327606,-.5488830208778381,.18071739375591278,.16593819856643677,.2699480950832367,-.0676610991358757,-.18057680130004883,.20300549268722534,.7103539109230042,-.05009699985384941,-.2610900104045868,.26844069361686707,-.20162390172481537,-.07509870082139969,.0844895988702774,-.45255860686302185,-.24779799580574036,-.2533569037914276,-.3737761974334717,-.1687086969614029,-.03575510159134865,-.007601600140333176,-.10679960250854492,-.06615710258483887,.2161618024110794,.189717099070549],[.29805320501327515,.40156811475753784,-.06131180003285408,.3869580924510956,-.2847667932510376,-.020375899970531464,.3661262094974518,.14722579717636108,.29346659779548645,.2067302018404007,.32388851046562195,-.5732418894767761,.6167433857917786,-.17913800477981567,-.11377549916505814,-.007339899893850088,-.31732991337776184,-.03409599885344505,-.27017539739608765,-.14753569662570953,-.22441579401493073,-.10008589923381805,-.07930880039930344,.3328227996826172,-.1589764952659607,.5210137963294983,.25640758872032166,.39590170979499817,-.33202120661735535,-.2697069048881531,.07548470050096512,.13932399451732635],[.11837279796600342,-.407590389251709,-.06545490026473999,.12405820190906525,.056232698261737823,-.1445464938879013,.4196586012840271,.3474547863006592,.05869409814476967,.23025420308113098,.05222589895129204,.12002500146627426,-.35577499866485596,.13414010405540466,-.05078769847750664,.21715080738067627,.11632560193538666,.1549655944108963,-.13100139796733856,.040882501751184464,-.19848370552062988,-.32880279421806335,.145844504237175,-.16583099961280823,.05866890028119087,-.6289387941360474,.39060088992118835,.007551699876785278,.10089389979839325,-.06453769654035568,-.001447299961000681,-.12173540145158768],[.20468300580978394,-.40598711371421814,.12159179896116257,.2540600001811981,-.3622289001941681,.3792651891708374,.38631901144981384,.48780301213264465,.14609940350055695,-.09049130231142044,.24314020574092865,.056982800364494324,.41673868894577026,.02183770015835762,-.19530250132083893,-.30246779322624207,-.2953783869743347,.3030480146408081,.03555310145020485,.15961620211601257,.44403859972953796,-.2991325855255127,-.19889980554580688,-.4847683906555176,-.09831900149583817,.08239799737930298,-.4104253947734833,-.4438028037548065,-.04335689917206764,.031218700110912323,.37743160128593445,.052136801183223724],[-.2004919946193695,.13171499967575073,.022391200065612793,-.3107537031173706,-.13018940389156342,-.2453961968421936,-.2660040855407715,.3923555910587311,-.068367600440979,-.020980600267648697,-.014997700229287148,.19668279588222504,-.16792809963226318,-.058900199830532074,-.2524000108242035,.06503280252218246,.028232600539922714,.3308247923851013,-.2196701020002365,-.22174949944019318,.0757455974817276,-.510546088218689,.35249409079551697,-.051364000886678696,.08059930056333542,.09960780292749405,.14964860677719116,.39204689860343933,-.0416731983423233,.30985960364341736,.1551263928413391,-.004614700097590685]],"head.bias":[.3176789879798889,.06592780351638794,-.17430870234966278,.17158660292625427,-.1384665071964264,.27854248881340027,.45980098843574524,.00615020003169775,-.20113040506839752,-.14694799482822418,.1687428057193756,.21542300283908844,-.1405450999736786,.28609880805015564,-.2576867938041687,-.22062629461288452,-.3567503094673157,-.11965969949960709,-.13426730036735535,-.06955739855766296,-.023433100432157516,-.09742370247840881,-.030276399105787277,.10259509831666946,.14100399613380432,.06865700334310532,-.07879190146923065,.13892200589179993],trees:[{nodeid:0,depth:0,split:"f0",split_condition:13,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:1,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:6,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f2",split_condition:-4,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-2.72908497},{nodeid:16,leaf:-1.97027373}]},{nodeid:8,depth:3,split:"f2",split_condition:-4,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-1.75826907},{nodeid:18,leaf:-1.04000056}]}]},{nodeid:4,depth:2,split:"f0",split_condition:6,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f2",split_condition:6,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:-1.28402746},{nodeid:20,leaf:-.618143976}]},{nodeid:10,depth:3,split:"f2",split_condition:6,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.349449009},{nodeid:22,leaf:.287625611}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:21,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f2",split_condition:-2,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:17,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:-.832428336},{nodeid:24,leaf:-.277943343}]},{nodeid:12,depth:3,split:"f2",split_condition:3,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.295752823},{nodeid:26,leaf:.744268417}]}]},{nodeid:6,depth:2,split:"f0",split_condition:24,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f2",split_condition:-5,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.0271288846},{nodeid:28,leaf:.742031813}]},{nodeid:14,depth:3,split:"f2",split_condition:-7,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.693542361},{nodeid:30,leaf:.802826107}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:12,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:-1,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:7,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f2",split_condition:-7,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-2.0788312},{nodeid:16,leaf:-1.57822478}]},{nodeid:8,depth:3,split:"f2",split_condition:-7,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-1.44858837},{nodeid:18,leaf:-.940117002}]}]},{nodeid:4,depth:2,split:"f0",split_condition:5,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f2",split_condition:4,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:-1.17736888},{nodeid:20,leaf:-.57254678}]},{nodeid:10,depth:3,split:"f2",split_condition:4,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.537394643},{nodeid:22,leaf:.0343566462}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:19,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f2",split_condition:0,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f2",split_condition:-6,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:-.798558772},{nodeid:24,leaf:-.223884851}]},{nodeid:12,depth:3,split:"f2",split_condition:4,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.193063647},{nodeid:26,leaf:.522438288}]}]},{nodeid:6,depth:2,split:"f2",split_condition:-5,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:26,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:-.0363092534},{nodeid:28,leaf:.545976996}]},{nodeid:14,depth:3,split:"f2",split_condition:-3,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.478275567},{nodeid:30,leaf:.566635966}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:10,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:2,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f1",split_condition:5,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f2",split_condition:-5,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.875903487},{nodeid:16,leaf:-.428864062}]},{nodeid:8,depth:3,split:"f2",split_condition:-5,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-1.4236145},{nodeid:18,leaf:-.976394713}]}]},{nodeid:4,depth:2,split:"f1",split_condition:4,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f0",split_condition:3,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:-.132831603},{nodeid:20,leaf:.304231584}]},{nodeid:10,depth:3,split:"f0",split_condition:3,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.718207717},{nodeid:22,leaf:-.290488243}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:18,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f2",split_condition:1,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f1",split_condition:4,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.101093791},{nodeid:24,leaf:-.487922907}]},{nodeid:12,depth:3,split:"f2",split_condition:6,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.136476144},{nodeid:26,leaf:.402244002}]}]},{nodeid:6,depth:2,split:"f2",split_condition:-6,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:23,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:-.232737258},{nodeid:28,leaf:.333775431}]},{nodeid:14,depth:3,split:"f2",split_condition:-1,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.336064041},{nodeid:30,leaf:.40418607}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:14,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:-2,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:4,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f1",split_condition:4,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.749065876},{nodeid:16,leaf:-1.18030477}]},{nodeid:8,depth:3,split:"f1",split_condition:5,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-.290663987},{nodeid:18,leaf:-.684835136}]}]},{nodeid:4,depth:2,split:"f0",split_condition:8,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f2",split_condition:8,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:-.488374978},{nodeid:20,leaf:-.0245937314}]},{nodeid:10,depth:3,split:"f1",split_condition:5,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:.341365814},{nodeid:22,leaf:-.0521732904}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:22,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f2",split_condition:-4,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f1",split_condition:5,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.101329133},{nodeid:24,leaf:-.354397178}]},{nodeid:12,depth:3,split:"f1",split_condition:5,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.36879167},{nodeid:26,leaf:.184433758}]}]},{nodeid:6,depth:2,split:"f0",split_condition:28,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f2",split_condition:-7,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:-.011941297},{nodeid:28,leaf:.267353624}]},{nodeid:14,depth:3,split:"f2",split_condition:-1,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.310641348},{nodeid:30,leaf:.276342899}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:9,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:3,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:2,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f1",split_condition:3,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.483665437},{nodeid:16,leaf:-.889847815}]},{nodeid:8,depth:3,split:"f1",split_condition:4,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-.194050089},{nodeid:18,leaf:-.525411606}]}]},{nodeid:4,depth:2,split:"f1",split_condition:3,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f2",split_condition:9,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.192999646},{nodeid:20,leaf:.476542562}]},{nodeid:10,depth:3,split:"f2",split_condition:9,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.27812615},{nodeid:22,leaf:.0152137736}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:16,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f2",split_condition:3,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f2",split_condition:-7,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:-.513906181},{nodeid:24,leaf:-.148198083}]},{nodeid:12,depth:3,split:"f2",split_condition:8,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.0839059278},{nodeid:26,leaf:.316717088}]}]},{nodeid:6,depth:2,split:"f2",split_condition:-8,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:28,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:-.185149699},{nodeid:28,leaf:.214792714}]},{nodeid:14,depth:3,split:"f2",split_condition:-1,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.145875067},{nodeid:30,leaf:.206025496}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:9,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:-3,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f2",split_condition:-8,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f0",split_condition:3,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.818698585},{nodeid:16,leaf:-.580792844}]},{nodeid:8,depth:3,split:"f0",split_condition:3,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-.558380067},{nodeid:18,leaf:-.333162636}]}]},{nodeid:4,depth:2,split:"f0",split_condition:2,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f1",split_condition:5,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:-.161008134},{nodeid:20,leaf:-.456102818}]},{nodeid:10,depth:3,split:"f1",split_condition:2,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:.252875298},{nodeid:22,leaf:-.140931457}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:16,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f2",split_condition:-3,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f1",split_condition:3,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.0525451377},{nodeid:24,leaf:-.305502445}]},{nodeid:12,depth:3,split:"f1",split_condition:3,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.306313157},{nodeid:26,leaf:-.00266585173}]}]},{nodeid:6,depth:2,split:"f0",split_condition:25,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f2",split_condition:-3,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:-.076743871},{nodeid:28,leaf:.150397256}]},{nodeid:14,depth:3,split:"f2",split_condition:-1,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.160808071},{nodeid:30,leaf:.132206067}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:11,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:7,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f1",split_condition:6,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f1",split_condition:2,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:.0461055934},{nodeid:16,leaf:-.149655655}]},{nodeid:8,depth:3,split:"f0",split_condition:3,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-.433478683},{nodeid:18,leaf:-.229999214}]}]},{nodeid:4,depth:2,split:"f0",split_condition:4,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f1",split_condition:6,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.100841619},{nodeid:20,leaf:-.11193306}]},{nodeid:10,depth:3,split:"f1",split_condition:6,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:.298145533},{nodeid:22,leaf:.0920297205}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:20,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f2",split_condition:-5,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f1",split_condition:5,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:-.0122004347},{nodeid:24,leaf:-.262026578}]},{nodeid:12,depth:3,split:"f1",split_condition:6,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.176159889},{nodeid:26,leaf:.0181235969}]}]},{nodeid:6,depth:2,split:"f1",split_condition:5,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f2",split_condition:-3,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.18977055},{nodeid:28,leaf:.0991558656}]},{nodeid:14,depth:3,split:"f2",split_condition:-8,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.0140000591},{nodeid:30,leaf:.0908863768}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:15,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:5,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f2",split_condition:-8,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f1",split_condition:2,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.147072613},{nodeid:16,leaf:-.375680655}]},{nodeid:8,depth:3,split:"f1",split_condition:3,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.0441976152},{nodeid:18,leaf:-.15859881}]}]},{nodeid:4,depth:2,split:"f0",split_condition:7,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f0",split_condition:1,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:-.213807225},{nodeid:20,leaf:.0064226347}]},{nodeid:10,depth:3,split:"f2",split_condition:9,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:.074080877},{nodeid:22,leaf:.215694517}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:-8,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:29,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f1",split_condition:4,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.185143754},{nodeid:24,leaf:-.179828614}]},{nodeid:12,depth:3,split:"f0",split_condition:30,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.0317900665},{nodeid:26,leaf:.116904654}]}]},{nodeid:6,depth:2,split:"f1",split_condition:3,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:26,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.163226083},{nodeid:28,leaf:.0693449154}]},{nodeid:14,depth:3,split:"f2",split_condition:0,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.0304151624},{nodeid:30,leaf:.0792329237}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:8,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:0,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:1,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f2",split_condition:-6,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.437408596},{nodeid:16,leaf:-.325598776}]},{nodeid:8,depth:3,split:"f2",split_condition:-6,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-.253929257},{nodeid:18,leaf:-.120546237}]}]},{nodeid:4,depth:2,split:"f1",split_condition:6,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f0",split_condition:2,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:-.0679749027},{nodeid:20,leaf:.114993669}]},{nodeid:10,depth:3,split:"f2",split_condition:10,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.0971647874},{nodeid:22,leaf:.0873639435}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:-9,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:23,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f1",split_condition:2,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.0178877525},{nodeid:24,leaf:-.25701794}]},{nodeid:12,depth:3,split:"f0",split_condition:30,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:-.0593587309},{nodeid:26,leaf:.0819007978}]}]},{nodeid:6,depth:2,split:"f1",split_condition:6,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f1",split_condition:2,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.103391044},{nodeid:28,leaf:.0563804656}]},{nodeid:14,depth:3,split:"f0",split_condition:23,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.0185040589},{nodeid:30,leaf:.0529425889}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:4,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:5,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:1,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f1",split_condition:2,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.130853385},{nodeid:16,leaf:-.261386693}]},{nodeid:8,depth:3,split:"f2",split_condition:-9,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-.291025221},{nodeid:18,leaf:-.12863861}]}]},{nodeid:4,depth:2,split:"f1",split_condition:5,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f1",split_condition:1,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.178818226},{nodeid:20,leaf:.0258916356}]},{nodeid:10,depth:3,split:"f0",split_condition:1,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.152223364},{nodeid:22,leaf:-.0404945016}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:0,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:22,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f1",split_condition:2,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.140173256},{nodeid:24,leaf:-.0929975435}]},{nodeid:12,depth:3,split:"f0",split_condition:27,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.0136961238},{nodeid:26,leaf:.0583269969}]}]},{nodeid:6,depth:2,split:"f2",split_condition:8,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:15,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.00305204117},{nodeid:28,leaf:.0412371457}]},{nodeid:14,depth:3,split:"f0",split_condition:20,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.10509301},{nodeid:30,leaf:.0287282672}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:4,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:0,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f1",split_condition:2,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f0",split_condition:2,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.0938117132},{nodeid:16,leaf:.0338592082}]},{nodeid:8,depth:3,split:"f2",split_condition:-9,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-.240571111},{nodeid:18,leaf:-.139594167}]}]},{nodeid:4,depth:2,split:"f0",split_condition:1,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f2",split_condition:10,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:-.126042396},{nodeid:20,leaf:.000765011588}]},{nodeid:10,depth:3,split:"f1",split_condition:5,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:.0488833189},{nodeid:22,leaf:-.0461536497}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:-6,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:21,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f1",split_condition:6,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:-.0277232751},{nodeid:24,leaf:-.125348985}]},{nodeid:12,depth:3,split:"f1",split_condition:6,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.0828244388},{nodeid:26,leaf:.00145345309}]}]},{nodeid:6,depth:2,split:"f1",split_condition:6,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:21,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.0725278482},{nodeid:28,leaf:.0170996301}]},{nodeid:14,depth:3,split:"f2",split_condition:5,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.00395267596},{nodeid:30,leaf:.0391380191}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:8,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:-6,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f2",split_condition:-9,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f1",split_condition:3,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.0802032202},{nodeid:16,leaf:-.184055582}]},{nodeid:8,depth:3,split:"f0",split_condition:2,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-.148585185},{nodeid:18,leaf:-.0773677975}]}]},{nodeid:4,depth:2,split:"f1",split_condition:1,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f2",split_condition:8,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.0891457871},{nodeid:20,leaf:.216223031}]},{nodeid:10,depth:3,split:"f2",split_condition:10,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.0434241928},{nodeid:22,leaf:.0793222114}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:-9,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:29,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f1",split_condition:6,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.0113834897},{nodeid:24,leaf:-.136919156}]},{nodeid:12,depth:3,split:"f1",split_condition:5,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:-.0224235896},{nodeid:26,leaf:.041099567}]}]},{nodeid:6,depth:2,split:"f0",split_condition:15,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f2",split_condition:7,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:-.0248031281},{nodeid:28,leaf:.0834510997}]},{nodeid:14,depth:3,split:"f1",split_condition:4,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.0287822317},{nodeid:30,leaf:.0173581503}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:3,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:7,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:1,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f1",split_condition:1,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.0100999549},{nodeid:16,leaf:-.113622539}]},{nodeid:8,depth:3,split:"f2",split_condition:0,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-.0720260069},{nodeid:18,leaf:-.0329991244}]}]},{nodeid:4,depth:2,split:"f1",split_condition:6,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f1",split_condition:2,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.0890359432},{nodeid:20,leaf:.0214461423}]},{nodeid:10,depth:3,split:"f2",split_condition:9,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.054568518},{nodeid:22,leaf:.00137688522}]}]}]},{nodeid:2,depth:1,split:"f1",split_condition:6,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:28,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f1",split_condition:1,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.0927025452},{nodeid:24,leaf:.026613785}]},{nodeid:12,depth:3,split:"f1",split_condition:2,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:-.0149086155},{nodeid:26,leaf:.0051145833}]}]},{nodeid:6,depth:2,split:"f0",split_condition:27,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f2",split_condition:-1,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:-.0582128279},{nodeid:28,leaf:.014693737}]},{nodeid:14,depth:3,split:"f2",split_condition:-1,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.0463413745},{nodeid:30,leaf:.00435199682}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:15,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:9,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f1",split_condition:6,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f2",split_condition:0,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.0186365135},{nodeid:16,leaf:.0496836789}]},{nodeid:8,depth:3,split:"f0",split_condition:13,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-.0322027989},{nodeid:18,leaf:-.0803100616}]}]},{nodeid:4,depth:2,split:"f0",split_condition:13,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f0",split_condition:8,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.0348839648},{nodeid:20,leaf:.11655958}]},{nodeid:10,depth:3,split:"f1",split_condition:5,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.170494512},{nodeid:22,leaf:.0535623841}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:-9,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f1",split_condition:2,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:27,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.149406284},{nodeid:24,leaf:-.00591090461}]},{nodeid:12,depth:3,split:"f0",split_condition:30,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:-.0665722638},{nodeid:26,leaf:.0183067471}]}]},{nodeid:6,depth:2,split:"f0",split_condition:19,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f2",split_condition:2,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:-.00594156981},{nodeid:28,leaf:.0497708842}]},{nodeid:14,depth:3,split:"f2",split_condition:3,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.0141793257},{nodeid:30,leaf:.00287452107}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:2,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f0",split_condition:1,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f2",split_condition:-9,yes:7,no:8,missing:8,children:[{nodeid:7,leaf:-.166821375},{nodeid:8,depth:3,split:"f1",split_condition:1,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:.00531163532},{nodeid:16,leaf:-.0646102056}]}]},{nodeid:4,depth:2,split:"f1",split_condition:2,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f1",split_condition:1,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.0533306152},{nodeid:18,leaf:.00299443817}]},{nodeid:10,depth:3,split:"f2",split_condition:0,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:-.0534529462},{nodeid:20,leaf:-.0190085061}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:-9,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:18,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:6,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.0552249476},{nodeid:22,leaf:-.097190477}]},{nodeid:12,depth:3,split:"f1",split_condition:2,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.0779393092},{nodeid:24,leaf:-.0176975019}]}]},{nodeid:6,depth:2,split:"f1",split_condition:1,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:20,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.0833874568},{nodeid:26,leaf:-.00512452191}]},{nodeid:14,depth:3,split:"f0",split_condition:11,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:-.00953121576},{nodeid:28,leaf:.00697199395}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:3,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:7,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f2",split_condition:-6,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f0",split_condition:1,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.0792613253},{nodeid:16,leaf:-.0424030274}]},{nodeid:8,depth:3,split:"f2",split_condition:-4,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.0070849075},{nodeid:18,leaf:-.0378560275}]}]},{nodeid:4,depth:2,split:"f0",split_condition:2,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f1",split_condition:2,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.053084366},{nodeid:20,leaf:-.0208465923}]},{nodeid:10,depth:3,split:"f2",split_condition:10,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:.0170034301},{nodeid:22,leaf:.0788365602}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:-8,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:20,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:13,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:-.0351799093},{nodeid:24,leaf:-.0741606429}]},{nodeid:12,depth:3,split:"f1",split_condition:3,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.05793304},{nodeid:26,leaf:-.005651908}]}]},{nodeid:6,depth:2,split:"f0",split_condition:6,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:4,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:-.00521416124},{nodeid:28,leaf:.043135684}]},{nodeid:14,depth:3,split:"f0",split_condition:7,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.0764119104},{nodeid:30,leaf:.00507192407}]}]}]}]},{nodeid:0,depth:0,split:"f2",split_condition:-6,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f0",split_condition:18,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f1",split_condition:1,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f2",split_condition:-9,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.014349537},{nodeid:16,leaf:.0586249158}]},{nodeid:8,depth:3,split:"f1",split_condition:5,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-.0526675545},{nodeid:18,leaf:-.031108208}]}]},{nodeid:4,depth:2,split:"f1",split_condition:3,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f0",split_condition:26,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.237023607},{nodeid:20,leaf:-.0258754902}]},{nodeid:10,depth:3,split:"f0",split_condition:27,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.0487469472},{nodeid:22,leaf:.0219323076}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:10,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:4,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f2",split_condition:-4,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.0130451592},{nodeid:24,leaf:-.0202234611}]},{nodeid:12,depth:3,split:"f0",split_condition:6,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.0291508827},{nodeid:26,leaf:.00191728154}]}]},{nodeid:6,depth:2,split:"f0",split_condition:13,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:8,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.0530333146},{nodeid:28,leaf:.12394508}]},{nodeid:14,depth:3,split:"f1",split_condition:3,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.06728632},{nodeid:30,leaf:.00822657719}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:11,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f1",split_condition:6,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f2",split_condition:-2,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f0",split_condition:6,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:.00239117304},{nodeid:16,leaf:-.0316643082}]},{nodeid:8,depth:3,split:"f2",split_condition:10,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.0262279641},{nodeid:18,leaf:.0960018635}]}]},{nodeid:4,depth:2,split:"f2",split_condition:10,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f0",split_condition:6,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:-.00974686164},{nodeid:20,leaf:-.0302355457}]},{nodeid:10,depth:3,split:"f0",split_condition:8,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:.00870323367},{nodeid:22,leaf:.107927732}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:12,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f2",split_condition:3,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f2",split_condition:1,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.0588082634},{nodeid:24,leaf:-.0477985367}]},{nodeid:12,depth:3,split:"f1",split_condition:4,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.195396557},{nodeid:26,leaf:.0778464824}]}]},{nodeid:6,depth:2,split:"f0",split_condition:15,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:13,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.0249352437},{nodeid:28,leaf:-.0449105576}]},{nodeid:14,depth:3,split:"f2",split_condition:-7,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.00505131623},{nodeid:30,leaf:.00495393202}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:1,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:-9,yes:3,no:4,missing:4,children:[{nodeid:3,leaf:-.0858855397},{nodeid:4,depth:2,split:"f1",split_condition:1,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f2",split_condition:-3,yes:13,no:14,missing:14,children:[{nodeid:13,leaf:-.00357299647},{nodeid:14,leaf:.0174636375}]},{nodeid:8,depth:3,split:"f2",split_condition:0,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.0372726358},{nodeid:16,leaf:-.0222452953}]}]}]},{nodeid:2,depth:1,split:"f1",split_condition:1,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f2",split_condition:3,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f0",split_condition:24,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.0986443758},{nodeid:18,leaf:-.0130780246}]},{nodeid:10,depth:3,split:"f0",split_condition:12,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.0487903543},{nodeid:20,leaf:-.0598520339}]}]},{nodeid:6,depth:2,split:"f2",split_condition:2,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:25,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.0141719552},{nodeid:22,leaf:.0120997336}]},{nodeid:12,depth:3,split:"f0",split_condition:23,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.0155757852},{nodeid:24,leaf:-.00808674563}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:8,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f0",split_condition:6,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:5,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f2",split_condition:9,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.0106890192},{nodeid:16,leaf:.0280255917}]},{nodeid:8,depth:3,split:"f2",split_condition:1,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.0826341137},{nodeid:18,leaf:-.009882126}]}]},{nodeid:4,depth:2,split:"f0",split_condition:7,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f2",split_condition:1,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:-.0124892695},{nodeid:20,leaf:-.0923027992}]},{nodeid:10,depth:3,split:"f2",split_condition:-2,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.0829649121},{nodeid:22,leaf:.0190600529}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:13,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:11,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:10,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.0104386099},{nodeid:24,leaf:-.0205890648}]},{nodeid:12,depth:3,split:"f2",split_condition:3,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.0182491262},{nodeid:26,leaf:.0564545952}]}]},{nodeid:6,depth:2,split:"f0",split_condition:14,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f2",split_condition:7,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:-.0665076897},{nodeid:28,leaf:.0229493324}]},{nodeid:14,depth:3,split:"f0",split_condition:15,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.0165669639},{nodeid:30,leaf:.00237870682}]}]}]}]},{nodeid:0,depth:0,split:"f2",split_condition:-9,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f0",split_condition:31,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f1",split_condition:6,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f0",split_condition:22,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.0361328684},{nodeid:16,leaf:.0623026118}]},{nodeid:8,depth:3,split:"f0",split_condition:23,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-.022036029},{nodeid:18,leaf:-.056659054}]}]},{nodeid:4,depth:2,split:"f1",split_condition:5,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f1",split_condition:2,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:-.0428601429},{nodeid:20,leaf:-.0322152376}]},{nodeid:10,depth:3,split:"f1",split_condition:6,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:.00999893248},{nodeid:22,leaf:.0229990445}]}]}]},{nodeid:2,depth:1,split:"f1",split_condition:6,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f2",split_condition:6,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:26,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.0265401527},{nodeid:24,leaf:-.00776222162}]},{nodeid:12,depth:3,split:"f0",split_condition:12,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.0223304499},{nodeid:26,leaf:-.0342060626}]}]},{nodeid:6,depth:2,split:"f2",split_condition:5,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:25,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:-.0154258227},{nodeid:28,leaf:.010798973}]},{nodeid:14,depth:3,split:"f0",split_condition:23,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.0211719684},{nodeid:30,leaf:-.00830093678}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:9,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f0",split_condition:6,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:5,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f2",split_condition:0,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.0134412572},{nodeid:16,leaf:.00169285573}]},{nodeid:8,depth:3,split:"f2",split_condition:-1,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.0668290257},{nodeid:18,leaf:-.00657918304}]}]},{nodeid:4,depth:2,split:"f0",split_condition:7,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f2",split_condition:-1,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.00142101385},{nodeid:20,leaf:-.0641321316}]},{nodeid:10,depth:3,split:"f2",split_condition:-2,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.0315168723},{nodeid:22,leaf:.00414930377}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:13,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f2",split_condition:1,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f2",split_condition:0,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.0153606376},{nodeid:24,leaf:.0848370492}]},{nodeid:12,depth:3,split:"f2",split_condition:2,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:-.0949742347},{nodeid:26,leaf:.0112677719}]}]},{nodeid:6,depth:2,split:"f0",split_condition:14,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f2",split_condition:-2,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.00875129458},{nodeid:28,leaf:-.0583689883}]},{nodeid:14,depth:3,split:"f2",split_condition:2,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.00132226327},{nodeid:30,leaf:.0052402229}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:1,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:3,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f2",split_condition:0,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f2",split_condition:-9,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.0474647805},{nodeid:16,leaf:-.0166229382}]},{nodeid:8,depth:3,split:"f2",split_condition:1,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.027101595},{nodeid:18,leaf:-.00302612176}]}]},{nodeid:4,depth:2,split:"f2",split_condition:5,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f2",split_condition:4,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:-.0355316587},{nodeid:20,leaf:-.0749534294}]},{nodeid:10,depth:3,split:"f2",split_condition:6,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:.0277602989},{nodeid:22,leaf:-.0287815183}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:-9,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:8,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:6,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:-.0180494729},{nodeid:24,leaf:-.0754638165}]},{nodeid:12,depth:3,split:"f0",split_condition:31,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:-.0110554844},{nodeid:26,leaf:.00607066834}]}]},{nodeid:6,depth:2,split:"f1",split_condition:2,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f2",split_condition:4,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.0265672971},{nodeid:28,leaf:-.0211843923}]},{nodeid:14,depth:3,split:"f2",split_condition:7,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.00123807869},{nodeid:30,leaf:.00611745147}]}]}]}]},{nodeid:0,depth:0,split:"f1",split_condition:1,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:1,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:26,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f0",split_condition:12,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:.00769128511},{nodeid:16,leaf:.0986660272}]},{nodeid:8,depth:3,split:"f0",split_condition:27,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.0169527847},{nodeid:18,leaf:-.0190854315}]}]},{nodeid:4,depth:2,split:"f0",split_condition:12,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f0",split_condition:9,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.0108835939},{nodeid:20,leaf:.0801484883}]},{nodeid:10,depth:3,split:"f0",split_condition:26,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.0625832006},{nodeid:22,leaf:.00703492714}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:17,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f2",split_condition:5,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:13,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:-.00114387041},{nodeid:24,leaf:-.0283249803}]},{nodeid:12,depth:3,split:"f0",split_condition:11,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:-.00657222047},{nodeid:26,leaf:.0304196719}]}]},{nodeid:6,depth:2,split:"f0",split_condition:19,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f2",split_condition:-3,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:-.0281736907},{nodeid:28,leaf:.0414832756}]},{nodeid:14,depth:3,split:"f0",split_condition:20,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.0253712293},{nodeid:30,leaf:.00152153312}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:1,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:3,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f2",split_condition:2,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f2",split_condition:1,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.00985460728},{nodeid:16,leaf:-.0460604206}]},{nodeid:8,depth:3,split:"f1",split_condition:5,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.0334325582},{nodeid:18,leaf:.0158964563}]}]},{nodeid:4,depth:2,split:"f2",split_condition:5,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f2",split_condition:4,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:-.0253571607},{nodeid:20,leaf:-.0532657057}]},{nodeid:10,depth:3,split:"f2",split_condition:6,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:.02144867},{nodeid:22,leaf:-.0183911286}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:-9,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:15,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:13,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:-.0135979494},{nodeid:24,leaf:-.0461950488}]},{nodeid:12,depth:3,split:"f0",split_condition:24,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.00907369982},{nodeid:26,leaf:-.00689327344}]}]},{nodeid:6,depth:2,split:"f0",split_condition:6,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:4,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:-.00124315685},{nodeid:28,leaf:.015199421}]},{nodeid:14,depth:3,split:"f0",split_condition:7,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.0216216296},{nodeid:30,leaf:.000684263592}]}]}]}]},{nodeid:0,depth:0,split:"f1",split_condition:6,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:6,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:28,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f0",split_condition:10,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.00446908781},{nodeid:16,leaf:.0259486642}]},{nodeid:8,depth:3,split:"f1",split_condition:5,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-.0128653059},{nodeid:18,leaf:.00936828461}]}]},{nodeid:4,depth:2,split:"f0",split_condition:12,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f1",split_condition:5,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.0235616062},{nodeid:20,leaf:-.0163720902}]},{nodeid:10,depth:3,split:"f0",split_condition:21,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.075162068},{nodeid:22,leaf:-.00027586185}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:7,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:29,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f2",split_condition:-3,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:-.0147246337},{nodeid:24,leaf:-.000193426968}]},{nodeid:12,depth:3,split:"f2",split_condition:-3,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.0231960658},{nodeid:26,leaf:-.0036896097}]}]},{nodeid:6,depth:2,split:"f0",split_condition:23,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:11,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:-.0101364115},{nodeid:28,leaf:.0425872989}]},{nodeid:14,depth:3,split:"f0",split_condition:24,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.00300358259},{nodeid:30,leaf:-.00986044481}]}]}]}]},{nodeid:0,depth:0,split:"f2",split_condition:-2,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f1",split_condition:3,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:16,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f0",split_condition:10,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.00114467379},{nodeid:16,leaf:-.0394553691}]},{nodeid:8,depth:3,split:"f0",split_condition:26,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.0966631994},{nodeid:18,leaf:-.0120059606}]}]},{nodeid:4,depth:2,split:"f0",split_condition:27,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f0",split_condition:17,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.00847851206},{nodeid:20,leaf:-.0314660482}]},{nodeid:10,depth:3,split:"f2",split_condition:-5,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:.00691502169},{nodeid:22,leaf:.0215294939}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:17,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f1",split_condition:5,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f2",split_condition:8,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.0238382202},{nodeid:24,leaf:-.0201723203}]},{nodeid:12,depth:3,split:"f2",split_condition:7,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:-.019340029},{nodeid:26,leaf:.00993624888}]}]},{nodeid:6,depth:2,split:"f0",split_condition:21,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f2",split_condition:-1,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:-.0590627156},{nodeid:28,leaf:.031589739}]},{nodeid:14,depth:3,split:"f1",split_condition:3,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.0175900869},{nodeid:30,leaf:-.000715841597}]}]}]}]},{nodeid:0,depth:0,split:"f2",split_condition:6,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:5,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:17,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f2",split_condition:1,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:.00295676966},{nodeid:16,leaf:-.0177587625}]},{nodeid:8,depth:3,split:"f0",split_condition:19,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.0214089192},{nodeid:18,leaf:.000260445609}]}]},{nodeid:4,depth:2,split:"f0",split_condition:18,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f1",split_condition:5,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.0689299554},{nodeid:20,leaf:.0234656222}]},{nodeid:10,depth:3,split:"f1",split_condition:3,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.0351714119},{nodeid:22,leaf:-.00150567119}]}]}]},{nodeid:2,depth:1,split:"f1",split_condition:3,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:26,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:11,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.0151594756},{nodeid:24,leaf:-.0657553971}]},{nodeid:12,depth:3,split:"f2",split_condition:10,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.0102297124},{nodeid:26,leaf:.0292888153}]}]},{nodeid:6,depth:2,split:"f0",split_condition:11,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f2",split_condition:9,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:-.0268972311},{nodeid:28,leaf:.00962474756}]},{nodeid:14,depth:3,split:"f0",split_condition:16,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.0317986719},{nodeid:30,leaf:-.00141060189}]}]}]}]},{nodeid:0,depth:0,split:"f2",split_condition:-9,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f0",split_condition:8,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:4,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f0",split_condition:2,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.0250693802},{nodeid:16,leaf:.0179439373}]},{nodeid:8,depth:3,split:"f0",split_condition:5,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-.0764683858},{nodeid:18,leaf:-.0263064187}]}]},{nodeid:4,depth:2,split:"f0",split_condition:10,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f1",split_condition:2,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:-.0376769416},{nodeid:20,leaf:.037259981}]},{nodeid:10,depth:3,split:"f0",split_condition:11,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.0647889301},{nodeid:22,leaf:-.00343879149}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:6,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:4,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f2",split_condition:-4,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.0111909471},{nodeid:24,leaf:-.0051950044}]},{nodeid:12,depth:3,split:"f2",split_condition:-2,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:-.00303908228},{nodeid:26,leaf:.0215814989}]}]},{nodeid:6,depth:2,split:"f0",split_condition:8,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f2",split_condition:2,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:685552368e-13},{nodeid:28,leaf:-.0204013847}]},{nodeid:14,depth:3,split:"f0",split_condition:12,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.0062461812},{nodeid:30,leaf:-.000641683117}]}]}]}]},{nodeid:0,depth:0,split:"f1",split_condition:1,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:8,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:19,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f0",split_condition:9,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.00567772519},{nodeid:16,leaf:.0529716462}]},{nodeid:8,depth:3,split:"f2",split_condition:-3,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.024621468},{nodeid:18,leaf:-.0227791741}]}]},{nodeid:4,depth:2,split:"f0",split_condition:7,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f2",split_condition:10,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.0140209757},{nodeid:20,leaf:.133348346}]},{nodeid:10,depth:3,split:"f0",split_condition:20,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.0910467356},{nodeid:22,leaf:.0187017508}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:-6,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:30,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:24,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:-.00187603419},{nodeid:24,leaf:-.026246557}]},{nodeid:12,depth:3,split:"f1",split_condition:5,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:-.0232269969},{nodeid:26,leaf:.014052147}]}]},{nodeid:6,depth:2,split:"f0",split_condition:12,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f2",split_condition:-4,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.0299071856},{nodeid:28,leaf:-.000407430431}]},{nodeid:14,depth:3,split:"f0",split_condition:15,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.0129430657},{nodeid:30,leaf:.000638173253}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:20,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:0,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:19,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f1",split_condition:5,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.0131193129},{nodeid:16,leaf:.000918356644}]},{nodeid:8,depth:3,split:"f1",split_condition:4,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.0551444702},{nodeid:18,leaf:-.0937837809}]}]},{nodeid:4,depth:2,split:"f0",split_condition:17,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f2",split_condition:1,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.0297688041},{nodeid:20,leaf:-.00297305617}]},{nodeid:10,depth:3,split:"f1",split_condition:6,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.0383803174},{nodeid:22,leaf:.0437785238}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:21,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f2",split_condition:3,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f2",split_condition:1,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.0166564565},{nodeid:24,leaf:.13557443}]},{nodeid:12,depth:3,split:"f1",split_condition:5,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:-.0558327846},{nodeid:26,leaf:.020467259}]}]},{nodeid:6,depth:2,split:"f2",split_condition:0,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:23,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:-.0220709201},{nodeid:28,leaf:.00730934041}]},{nodeid:14,depth:3,split:"f0",split_condition:24,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.00833939295},{nodeid:30,leaf:-.00556435902}]}]}]}]},{nodeid:0,depth:0,split:"f1",split_condition:9,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:-2,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:20,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f2",split_condition:-3,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.00828566588},{nodeid:16,leaf:.028096538}]},{nodeid:8,depth:3,split:"f0",split_condition:28,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.0368578881},{nodeid:18,leaf:-.00241193571}]}]},{nodeid:4,depth:2,split:"f0",split_condition:13,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f1",split_condition:5,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.0151608372},{nodeid:20,leaf:-.00277497713}]},{nodeid:10,depth:3,split:"f0",split_condition:14,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.0290661361},{nodeid:22,leaf:-.00288274232}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:2,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:12,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f2",split_condition:-3,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:-.00268314569},{nodeid:24,leaf:.0176527295}]},{nodeid:12,depth:3,split:"f0",split_condition:25,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:-.0215560421},{nodeid:26,leaf:.00414022757}]}]},{nodeid:6,depth:2,split:"f0",split_condition:11,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:5,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.00156621705},{nodeid:28,leaf:-.0181225631}]},{nodeid:14,depth:3,split:"f0",split_condition:23,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.0202227999},{nodeid:30,leaf:-.00339127565}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:3,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f1",split_condition:5,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f2",split_condition:-4,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f1",split_condition:2,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:.0146144954},{nodeid:16,leaf:-.0101703778}]},{nodeid:8,depth:3,split:"f2",split_condition:7,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-.0296373833},{nodeid:18,leaf:.00246038381}]}]},{nodeid:4,depth:2,split:"f2",split_condition:0,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f2",split_condition:-2,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:-.00147386815},{nodeid:20,leaf:-.0325003527}]},{nodeid:10,depth:3,split:"f2",split_condition:6,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:.0143593075},{nodeid:22,leaf:-.00650851522}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:6,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f2",split_condition:10,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f2",split_condition:2,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.0132880677},{nodeid:24,leaf:-.00825295597}]},{nodeid:12,depth:3,split:"f1",split_condition:5,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.124966986},{nodeid:26,leaf:.0230939295}]}]},{nodeid:6,depth:2,split:"f0",split_condition:7,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f2",split_condition:-1,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.0104836812},{nodeid:28,leaf:-.02934088}]},{nodeid:14,depth:3,split:"f2",split_condition:2,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.00127946911},{nodeid:30,leaf:.00205277023}]}]}]}]},{nodeid:0,depth:0,split:"f1",split_condition:9,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:6,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:9,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f1",split_condition:5,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.0119657172},{nodeid:16,leaf:.00715295877}]},{nodeid:8,depth:3,split:"f0",split_condition:24,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.00912553724},{nodeid:18,leaf:-.000968028035}]}]},{nodeid:4,depth:2,split:"f1",split_condition:3,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f0",split_condition:22,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:-.0246554073},{nodeid:20,leaf:.0107893581}]},{nodeid:10,depth:3,split:"f0",split_condition:16,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:.0088026803},{nodeid:22,leaf:-.00373009266}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:2,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:25,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:13,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.00360495481},{nodeid:24,leaf:-.0162512865}]},{nodeid:12,depth:3,split:"f2",split_condition:-6,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:-.00702166604},{nodeid:26,leaf:.00834448449}]}]},{nodeid:6,depth:2,split:"f0",split_condition:14,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f2",split_condition:10,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:-.010030617},{nodeid:28,leaf:.0279070903}]},{nodeid:14,depth:3,split:"f0",split_condition:22,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.0213462412},{nodeid:30,leaf:-.00262141996}]}]}]}]},{nodeid:0,depth:0,split:"f1",split_condition:1,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f0",split_condition:19,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f2",split_condition:6,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f2",split_condition:-5,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.0166576728},{nodeid:16,leaf:.0397410244}]},{nodeid:8,depth:3,split:"f0",split_condition:8,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.0305467602},{nodeid:18,leaf:-.0476533733}]}]},{nodeid:4,depth:2,split:"f2",split_condition:-5,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f0",split_condition:26,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.111035906},{nodeid:20,leaf:-.0171969645}]},{nodeid:10,depth:3,split:"f0",split_condition:28,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.0388530865},{nodeid:22,leaf:.0131834438}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:20,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f2",split_condition:2,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:19,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:-.00213008025},{nodeid:24,leaf:-.0408779085}]},{nodeid:12,depth:3,split:"f0",split_condition:19,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.0011886796},{nodeid:26,leaf:.0255123936}]}]},{nodeid:6,depth:2,split:"f0",split_condition:21,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f1",split_condition:4,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.048536934},{nodeid:28,leaf:.007055433}]},{nodeid:14,depth:3,split:"f2",split_condition:0,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.00277174031},{nodeid:30,leaf:-.00224562408}]}]}]}]},{nodeid:0,depth:0,split:"f2",split_condition:6,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:5,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:17,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f2",split_condition:1,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:.00133902987},{nodeid:16,leaf:-.0128082763}]},{nodeid:8,depth:3,split:"f0",split_condition:19,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.0161619056},{nodeid:18,leaf:.00049140444}]}]},{nodeid:4,depth:2,split:"f0",split_condition:18,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f1",split_condition:5,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.0461403169},{nodeid:20,leaf:.0175963081}]},{nodeid:10,depth:3,split:"f0",split_condition:19,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.0365860872},{nodeid:22,leaf:-.00329777109}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:7,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:13,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f1",split_condition:5,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.0069557284},{nodeid:24,leaf:-.0416923426}]},{nodeid:12,depth:3,split:"f0",split_condition:16,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.0346003622},{nodeid:26,leaf:525148535e-13}]}]},{nodeid:6,depth:2,split:"f0",split_condition:15,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:11,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.00202146615},{nodeid:28,leaf:.0182485376}]},{nodeid:14,depth:3,split:"f0",split_condition:20,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.0200414918},{nodeid:30,leaf:-.000377528835}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:1,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:-3,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f2",split_condition:-4,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f1",split_condition:1,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:.0175141245},{nodeid:16,leaf:-.0089780651}]},{nodeid:8,leaf:-.0538711548}]},{nodeid:4,depth:2,split:"f2",split_condition:10,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f1",split_condition:4,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-.0134963877},{nodeid:18,leaf:.00438759755}]},{nodeid:10,depth:3,split:"f1",split_condition:2,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.0463444255},{nodeid:20,leaf:-.035164509}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:13,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:11,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:10,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:.00180387823},{nodeid:22,leaf:-.0193209313}]},{nodeid:12,depth:3,split:"f2",split_condition:1,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.0218270756},{nodeid:24,leaf:.00117861491}]}]},{nodeid:6,depth:2,split:"f0",split_condition:15,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f2",split_condition:-2,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.0124659566},{nodeid:26,leaf:-.0233935416}]},{nodeid:14,depth:3,split:"f2",split_condition:8,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.000814817438},{nodeid:28,leaf:-.00371871702}]}]}]}]},{nodeid:0,depth:0,split:"f2",split_condition:2,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:1,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:23,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f2",split_condition:0,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.0043017203},{nodeid:16,leaf:.0174431205}]},{nodeid:8,depth:3,split:"f2",split_condition:-6,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-.0064578196},{nodeid:18,leaf:.00699795643}]}]},{nodeid:4,depth:2,split:"f0",split_condition:17,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f0",split_condition:10,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.00845008064},{nodeid:20,leaf:-.080387339}]},{nodeid:10,depth:3,split:"f0",split_condition:21,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:.0601793788},{nodeid:22,leaf:-.0059576747}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:4,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:22,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:17,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.00422198325},{nodeid:24,leaf:.0557753146}]},{nodeid:12,depth:3,split:"f1",split_condition:6,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:-.0159910992},{nodeid:26,leaf:.00189057773}]}]},{nodeid:6,depth:2,split:"f1",split_condition:3,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:13,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.0116674555},{nodeid:28,leaf:-.0157612748}]},{nodeid:14,depth:3,split:"f0",split_condition:2,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.0128810676},{nodeid:30,leaf:.00167262449}]}]}]}]},{nodeid:0,depth:0,split:"f1",split_condition:1,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f0",split_condition:19,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f2",split_condition:8,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f0",split_condition:9,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.00642473204},{nodeid:16,leaf:.0331821069}]},{nodeid:8,depth:3,split:"f0",split_condition:8,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.0261346865},{nodeid:18,leaf:-.0490006655}]}]},{nodeid:4,depth:2,split:"f2",split_condition:5,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f2",split_condition:-5,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.0151327541},{nodeid:20,leaf:-.021082893}]},{nodeid:10,depth:3,split:"f0",split_condition:20,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.0137979696},{nodeid:22,leaf:.0232862439}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:12,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:11,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:10,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.000861486886},{nodeid:24,leaf:-.0132923583}]},{nodeid:12,depth:3,split:"f2",split_condition:10,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.0157967824},{nodeid:26,leaf:.0758796409}]}]},{nodeid:6,depth:2,split:"f2",split_condition:-6,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:23,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.0147595443},{nodeid:28,leaf:-.00505973818}]},{nodeid:14,depth:3,split:"f0",split_condition:23,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.00667744922},{nodeid:30,leaf:.00152127014}]}]}]}]},{nodeid:0,depth:0,split:"f2",split_condition:2,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f0",split_condition:10,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f2",split_condition:0,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f2",split_condition:-4,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:.00523728365},{nodeid:16,leaf:-.0112732453}]},{nodeid:8,depth:3,split:"f0",split_condition:4,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-.00251191086},{nodeid:18,leaf:.0383051299}]}]},{nodeid:4,depth:2,split:"f2",split_condition:-2,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f0",split_condition:11,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:-.0237130933},{nodeid:20,leaf:.00188843976}]},{nodeid:10,depth:3,split:"f0",split_condition:17,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.0370275788},{nodeid:22,leaf:.000699312252}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:4,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:21,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:17,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.00329085905},{nodeid:24,leaf:.0516500287}]},{nodeid:12,depth:3,split:"f1",split_condition:6,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:-.0139476946},{nodeid:26,leaf:.00217648456}]}]},{nodeid:6,depth:2,split:"f1",split_condition:3,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:22,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:-.0170797911},{nodeid:28,leaf:.00989023503}]},{nodeid:14,depth:3,split:"f0",split_condition:24,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.00318059744},{nodeid:30,leaf:-.00249981042}]}]}]}]},{nodeid:0,depth:0,split:"f1",split_condition:6,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f0",split_condition:10,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f2",split_condition:9,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f0",split_condition:8,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.00198764354},{nodeid:16,leaf:-.0193457901}]},{nodeid:8,depth:3,split:"f0",split_condition:8,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.0480576493},{nodeid:18,leaf:.00458748965}]}]},{nodeid:4,depth:2,split:"f0",split_condition:12,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f2",split_condition:-5,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:-.043403782},{nodeid:20,leaf:.0450854711}]},{nodeid:10,depth:3,split:"f2",split_condition:3,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:.00605352595},{nodeid:22,leaf:-.00637411512}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:-3,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:29,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:17,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.00351675902},{nodeid:24,leaf:-.0209701564}]},{nodeid:12,depth:3,split:"f2",split_condition:-7,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.0158303082},{nodeid:26,leaf:.00236071623}]}]},{nodeid:6,depth:2,split:"f0",split_condition:27,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:20,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:-.000302537344},{nodeid:28,leaf:.010442093}]},{nodeid:14,depth:3,split:"f2",split_condition:2,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.00687463349},{nodeid:30,leaf:-.0018440797}]}]}]}]},{nodeid:0,depth:0,split:"f2",split_condition:-9,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f1",split_condition:2,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:22,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f0",split_condition:12,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:.0042170696},{nodeid:16,leaf:-.113552235}]},{nodeid:8,depth:3,split:"f0",split_condition:27,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.0765847862},{nodeid:18,leaf:-.0211620256}]}]},{nodeid:4,depth:2,split:"f0",split_condition:8,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f0",split_condition:6,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:-.00898898114},{nodeid:20,leaf:-.0448644757}]},{nodeid:10,depth:3,split:"f0",split_condition:23,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:.0146099217},{nodeid:22,leaf:-.00747239031}]}]}]},{nodeid:2,depth:1,split:"f1",split_condition:2,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:24,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f2",split_condition:4,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.019646164},{nodeid:24,leaf:-.00795550179}]},{nodeid:12,depth:3,split:"f2",split_condition:4,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:-.0139638362},{nodeid:26,leaf:.0106772231}]}]},{nodeid:6,depth:2,split:"f0",split_condition:23,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f2",split_condition:-1,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:-.00495956093},{nodeid:28,leaf:.00167032739}]},{nodeid:14,depth:3,split:"f2",split_condition:-1,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.00636284472},{nodeid:30,leaf:-.00249476102}]}]}]}]},{nodeid:0,depth:0,split:"f1",split_condition:20,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f1",split_condition:16,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f2",split_condition:-9,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f1",split_condition:2,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.0177895837},{nodeid:16,leaf:-.0018341305}]},{nodeid:8,depth:3,split:"f0",split_condition:3,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-.00207328051},{nodeid:18,leaf:.000699083728}]}]},{nodeid:4,depth:2,split:"f1",split_condition:17,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f2",split_condition:9,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:-.00648212992},{nodeid:20,leaf:.00462451391}]},{nodeid:10,depth:3,split:"f2",split_condition:6,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.000162320881},{nodeid:22,leaf:-.00271337805}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:19,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:11,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f2",split_condition:4,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.00464248424},{nodeid:24,leaf:-.00931980088}]},{nodeid:12,depth:3,split:"f2",split_condition:-2,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.0319051854},{nodeid:26,leaf:.00914106518}]}]},{nodeid:6,depth:2,split:"f0",split_condition:20,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f2",split_condition:-6,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.0451825634},{nodeid:28,leaf:-.048827365}]},{nodeid:14,depth:3,split:"f0",split_condition:21,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.0109522296},{nodeid:30,leaf:-.00018815881}]}]}]}]},{nodeid:0,depth:0,split:"f2",split_condition:10,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f1",split_condition:6,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:10,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f2",split_condition:-8,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:.0166588556},{nodeid:16,leaf:-.00558310328}]},{nodeid:8,depth:3,split:"f0",split_condition:12,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.0202757008},{nodeid:18,leaf:.00108786905}]}]},{nodeid:4,depth:2,split:"f0",split_condition:10,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f0",split_condition:8,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:-.00127085182},{nodeid:20,leaf:.00998275727}]},{nodeid:10,depth:3,split:"f0",split_condition:11,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.0141164139},{nodeid:22,leaf:-.000604928122}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:14,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f1",split_condition:3,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:8,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.0557025783},{nodeid:24,leaf:-.0714400858}]},{nodeid:12,depth:3,split:"f0",split_condition:8,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:-.00571311079},{nodeid:26,leaf:.056291189}]}]},{nodeid:6,depth:2,split:"f0",split_condition:19,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f1",split_condition:5,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:-.0504599176},{nodeid:28,leaf:-.00980213471}]},{nodeid:14,depth:3,split:"f1",split_condition:3,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.0211841632},{nodeid:30,leaf:-.000690320041}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:6,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f0",split_condition:5,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f2",split_condition:0,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f0",split_condition:4,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:.000151468179},{nodeid:16,leaf:-.0363095589}]},{nodeid:8,depth:3,split:"f0",split_condition:4,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.000108652624},{nodeid:18,leaf:.0233832039}]}]},{nodeid:4,depth:2,split:"f2",split_condition:-1,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f2",split_condition:-2,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.0327328444},{nodeid:20,leaf:.123363972}]},{nodeid:10,depth:3,split:"f1",split_condition:5,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:.00534698181},{nodeid:22,leaf:-.018371135}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:8,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f2",split_condition:-2,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:7,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:-.0063312375},{nodeid:24,leaf:-.0418123081}]},{nodeid:12,depth:3,split:"f2",split_condition:-1,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.0750317872},{nodeid:26,leaf:-.00265640207}]}]},{nodeid:6,depth:2,split:"f2",split_condition:-2,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:17,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.0103096198},{nodeid:28,leaf:-.00128014246}]},{nodeid:14,depth:3,split:"f2",split_condition:2,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.00573038403},{nodeid:30,leaf:.00111366634}]}]}]}]},{nodeid:0,depth:0,split:"f2",split_condition:-3,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f0",split_condition:20,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f1",split_condition:5,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f0",split_condition:4,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:.00649309019},{nodeid:16,leaf:-.0272702836}]},{nodeid:8,depth:3,split:"f2",split_condition:-4,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.00582715776},{nodeid:18,leaf:-.0214798041}]}]},{nodeid:4,depth:2,split:"f1",split_condition:6,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f0",split_condition:26,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.0637342408},{nodeid:20,leaf:-.00552586094}]},{nodeid:10,depth:3,split:"f0",split_condition:25,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.0267786533},{nodeid:22,leaf:.00406653481}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:-2,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:19,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:13,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.00972567033},{nodeid:24,leaf:.0679643974}]},{nodeid:12,depth:3,split:"f0",split_condition:23,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:-.0651792362},{nodeid:26,leaf:.00380255398}]}]},{nodeid:6,depth:2,split:"f0",split_condition:8,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f2",split_condition:1,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.0160071906},{nodeid:28,leaf:-.00221832446}]},{nodeid:14,depth:3,split:"f2",split_condition:-1,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.0104273837},{nodeid:30,leaf:715255519e-13}]}]}]}]},{nodeid:0,depth:0,split:"f2",split_condition:-7,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f0",split_condition:18,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:13,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f0",split_condition:9,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.00352064078},{nodeid:16,leaf:.0180317014}]},{nodeid:8,depth:3,split:"f1",split_condition:4,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-.0960027352},{nodeid:18,leaf:-.0192780867}]}]},{nodeid:4,depth:2,split:"f1",split_condition:4,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f0",split_condition:28,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.053687606},{nodeid:20,leaf:-.0128209777}]},{nodeid:10,depth:3,split:"f0",split_condition:29,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.0106734447},{nodeid:22,leaf:.00926517509}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:18,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f2",split_condition:-6,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:12,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:-.0389143713},{nodeid:24,leaf:.0377130732}]},{nodeid:12,depth:3,split:"f2",split_condition:-2,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.0102345888},{nodeid:26,leaf:-.000616454927}]}]},{nodeid:6,depth:2,split:"f2",split_condition:-5,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:24,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.0622867309},{nodeid:28,leaf:-.0124762496}]},{nodeid:14,depth:3,split:"f0",split_condition:23,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.0112524703},{nodeid:30,leaf:.00139540993}]}]}]}]},{nodeid:0,depth:0,split:"f2",split_condition:-3,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f0",split_condition:23,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f2",split_condition:-4,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f0",split_condition:10,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:.00557573931},{nodeid:16,leaf:-.00370005029}]},{nodeid:8,depth:3,split:"f0",split_condition:21,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-.0123284282},{nodeid:18,leaf:-.1272953}]}]},{nodeid:4,depth:2,split:"f2",split_condition:-6,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f0",split_condition:27,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:-.0247267988},{nodeid:20,leaf:.000382660801}]},{nodeid:10,depth:3,split:"f0",split_condition:27,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:.0321123078},{nodeid:22,leaf:.00330794998}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:24,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:17,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f2",split_condition:-2,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.018173676},{nodeid:24,leaf:-.00127677794}]},{nodeid:12,depth:3,split:"f1",split_condition:3,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:-.0173237938},{nodeid:26,leaf:.00886582769}]}]},{nodeid:6,depth:2,split:"f2",split_condition:-1,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:27,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.0422909707},{nodeid:28,leaf:.000108711465}]},{nodeid:14,depth:3,split:"f0",split_condition:27,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.00817195978},{nodeid:30,leaf:-.00102877279}]}]}]}]},{nodeid:0,depth:0,split:"f1",split_condition:1,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f0",split_condition:19,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:11,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f2",split_condition:-7,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:.0241525378},{nodeid:16,leaf:-.00405187113}]},{nodeid:8,depth:3,split:"f2",split_condition:-5,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-.03994295},{nodeid:18,leaf:.0348696448}]}]},{nodeid:4,depth:2,split:"f2",split_condition:5,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f2",split_condition:-1,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.002415939},{nodeid:20,leaf:-.0215827581}]},{nodeid:10,depth:3,split:"f0",split_condition:24,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:.024705641},{nodeid:22,leaf:.0105891731}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:0,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:22,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:18,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:-.0011123931},{nodeid:24,leaf:-.0131632453}]},{nodeid:12,depth:3,split:"f2",split_condition:-4,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:-.00129370519},{nodeid:26,leaf:.00653039198}]}]},{nodeid:6,depth:2,split:"f0",split_condition:23,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:19,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.000509802718},{nodeid:28,leaf:.0112484377}]},{nodeid:14,depth:3,split:"f2",split_condition:8,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.00304018147},{nodeid:30,leaf:.00180927583}]}]}]}]},{nodeid:0,depth:0,split:"f1",split_condition:3,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:4,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:24,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f0",split_condition:14,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:.00038879746},{nodeid:16,leaf:.0262366738}]},{nodeid:8,depth:3,split:"f2",split_condition:-7,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.0108975666},{nodeid:18,leaf:-.0113888653}]}]},{nodeid:4,depth:2,split:"f0",split_condition:13,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f0",split_condition:10,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.000578682579},{nodeid:20,leaf:.0406218693}]},{nodeid:10,depth:3,split:"f0",split_condition:21,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.0446602479},{nodeid:22,leaf:.00469586486}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:2,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:20,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:13,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.00127432938},{nodeid:24,leaf:-.0123584215}]},{nodeid:12,depth:3,split:"f2",split_condition:-2,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:-.00139393832},{nodeid:26,leaf:.00629189936}]}]},{nodeid:6,depth:2,split:"f0",split_condition:14,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f1",split_condition:5,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.0183287635},{nodeid:28,leaf:-.00515967607}]},{nodeid:14,depth:3,split:"f0",split_condition:20,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.0124888262},{nodeid:30,leaf:-.000389739143}]}]}]}]},{nodeid:0,depth:0,split:"f2",split_condition:6,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:5,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:9,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f2",split_condition:4,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.00138707843},{nodeid:16,leaf:-.0210157614}]},{nodeid:8,depth:3,split:"f0",split_condition:12,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.00867809448},{nodeid:18,leaf:-.000268629286}]}]},{nodeid:4,depth:2,split:"f0",split_condition:18,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f0",split_condition:16,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.0137080457},{nodeid:20,leaf:.0442337617}]},{nodeid:10,depth:3,split:"f1",split_condition:2,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.0199608915},{nodeid:22,leaf:-.00150262506}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:7,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:13,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:11,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:-.0119160721},{nodeid:24,leaf:-.0650243983}]},{nodeid:12,depth:3,split:"f0",split_condition:17,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.0235280339},{nodeid:26,leaf:-.00107205578}]}]},{nodeid:6,depth:2,split:"f0",split_condition:16,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f0",split_condition:13,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.000886639929},{nodeid:28,leaf:.0186609309}]},{nodeid:14,depth:3,split:"f0",split_condition:21,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.0129194781},{nodeid:30,leaf:.000211193968}]}]}]}]},{nodeid:0,depth:0,split:"f0",split_condition:15,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:-6,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f2",split_condition:-7,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f2",split_condition:-8,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.00641652476},{nodeid:16,leaf:.00777660636}]},{nodeid:8,depth:3,split:"f0",split_condition:12,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:-.0286340658},{nodeid:18,leaf:.00941645727}]}]},{nodeid:4,depth:2,split:"f2",split_condition:-4,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f0",split_condition:13,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.0163223967},{nodeid:20,leaf:-.0342079028}]},{nodeid:10,depth:3,split:"f2",split_condition:3,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.00410802756},{nodeid:22,leaf:.0023422332}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:-6,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:23,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f2",split_condition:-7,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:.0046142689},{nodeid:24,leaf:.0773984045}]},{nodeid:12,depth:3,split:"f0",split_condition:27,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:-.0171262845},{nodeid:26,leaf:.0008052169}]}]},{nodeid:6,depth:2,split:"f0",split_condition:23,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f2",split_condition:-1,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:-.0225512628},{nodeid:28,leaf:.00368883205}]},{nodeid:14,depth:3,split:"f2",split_condition:-1,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.00661254069},{nodeid:30,leaf:-.00146282988}]}]}]}]},{nodeid:0,depth:0,split:"f2",split_condition:6,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f2",split_condition:2,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:3,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f2",split_condition:1,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.00424346561},{nodeid:16,leaf:-.0325497836}]},{nodeid:8,depth:3,split:"f0",split_condition:6,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.0077694254},{nodeid:18,leaf:-.000412460213}]}]},{nodeid:4,depth:2,split:"f0",split_condition:10,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f0",split_condition:3,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.0161432307},{nodeid:20,leaf:-.0120179234}]},{nodeid:10,depth:3,split:"f0",split_condition:12,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:.0367911905},{nodeid:22,leaf:.002051763}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:27,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:5,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:2,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:-.00663571944},{nodeid:24,leaf:.0103295445}]},{nodeid:12,depth:3,split:"f0",split_condition:12,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:-.00805479847},{nodeid:26,leaf:-.00122347288}]}]},{nodeid:6,depth:2,split:"f1",split_condition:6,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f1",split_condition:4,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.00466667116},{nodeid:28,leaf:.0092811659}]},{nodeid:14,depth:3,split:"f2",split_condition:8,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:-.00206863019},{nodeid:30,leaf:.000542912574}]}]}]}]},{nodeid:0,depth:0,split:"f1",split_condition:1,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f0",split_condition:19,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:17,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f2",split_condition:9,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:.00601895852},{nodeid:16,leaf:-.0196298026}]},{nodeid:8,depth:3,split:"f2",split_condition:0,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.0898481235},{nodeid:18,leaf:-.020483816}]}]},{nodeid:4,depth:2,split:"f0",split_condition:28,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f2",split_condition:-5,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.0345492885},{nodeid:20,leaf:-.021183446}]},{nodeid:10,depth:3,split:"f2",split_condition:-5,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:-.0149643132},{nodeid:22,leaf:.0130018387}]}]}]},{nodeid:2,depth:1,split:"f0",split_condition:28,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f2",split_condition:-8,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:18,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:-.0057447115},{nodeid:24,leaf:.0238509979}]},{nodeid:12,depth:3,split:"f2",split_condition:-7,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:-.00974896178},{nodeid:26,leaf:.000358296558}]}]},{nodeid:6,depth:2,split:"f2",split_condition:2,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f2",split_condition:-3,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.000203790842},{nodeid:28,leaf:-.00648157019}]},{nodeid:14,depth:3,split:"f1",split_condition:6,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.00516052218},{nodeid:30,leaf:-587468094e-13}]}]}]}]},{nodeid:0,depth:0,split:"f1",split_condition:20,yes:1,no:2,missing:2,children:[{nodeid:1,depth:1,split:"f0",split_condition:6,yes:3,no:4,missing:4,children:[{nodeid:3,depth:2,split:"f0",split_condition:5,yes:7,no:8,missing:8,children:[{nodeid:7,depth:3,split:"f2",split_condition:0,yes:15,no:16,missing:16,children:[{nodeid:15,leaf:-.00544858258},{nodeid:16,leaf:.00401344849}]},{nodeid:8,depth:3,split:"f2",split_condition:-1,yes:17,no:18,missing:18,children:[{nodeid:17,leaf:.0289768111},{nodeid:18,leaf:-.00616158778}]}]},{nodeid:4,depth:2,split:"f0",split_condition:7,yes:9,no:10,missing:10,children:[{nodeid:9,depth:3,split:"f2",split_condition:-1,yes:19,no:20,missing:20,children:[{nodeid:19,leaf:.00760244904},{nodeid:20,leaf:-.0185145829}]},{nodeid:10,depth:3,split:"f0",split_condition:10,yes:21,no:22,missing:22,children:[{nodeid:21,leaf:.0021112964},{nodeid:22,leaf:-.00036306624}]}]}]},{nodeid:2,depth:1,split:"f2",split_condition:-9,yes:5,no:6,missing:6,children:[{nodeid:5,depth:2,split:"f0",split_condition:14,yes:11,no:12,missing:12,children:[{nodeid:11,depth:3,split:"f0",split_condition:3,yes:23,no:24,missing:24,children:[{nodeid:23,leaf:-.00712525891},{nodeid:24,leaf:-.0264084805}]},{nodeid:12,depth:3,split:"f0",split_condition:21,yes:25,no:26,missing:26,children:[{nodeid:25,leaf:.0224762615},{nodeid:26,leaf:-.0085083656}]}]},{nodeid:6,depth:2,split:"f0",split_condition:18,yes:13,no:14,missing:14,children:[{nodeid:13,depth:3,split:"f2",split_condition:1,yes:27,no:28,missing:28,children:[{nodeid:27,leaf:.0105189467},{nodeid:28,leaf:-.000570157485}]},{nodeid:14,depth:3,split:"f2",split_condition:-5,yes:29,no:30,missing:30,children:[{nodeid:29,leaf:.00865274481},{nodeid:30,leaf:-.00165381539}]}]}]}]}],base:7.3049436,affinity:[[1,0,0,0,.84615,0,.74125,.72058,0,0,0,0,0,0,.66712,0,.06934,.63628,0,0,0,.07161,0,.71611,.06934,.69338,.06934,0],[0,1,0,0,0,0,0,0,0,0,.83205,0,0,0,0,0,0,.19089,0,.76271,0,.28645,0,0,0,0,0,0],[0,0,1,0,0,0,.06901,0,0,0,.06455,.06455,.7746,.06667,.06901,0,.06455,.05923,.06901,.06455,.06455,.66667,.06667,.06667,.06455,0,.06455,.06667],[0,0,0,1,0,0,0,0,0,.08006,0,.69338,0,0,0,.19089,0,0,0,0,.76271,0,0,0,0,0,0,.71611],[.84615,0,0,0,1,0,.74125,.72058,0,0,0,0,0,0,.66712,0,.06934,.82717,0,0,0,.07161,0,.71611,0,.62404,.06934,0],[0,0,0,0,0,1,0,0,.72058,0,0,0,0,.6445,0,0,0,0,0,0,0,0,.6445,0,0,0,0,0],[.74125,0,.06901,0,.74125,0,1,.69437,0,0,.06682,.06682,.06682,.06901,.71429,0,.13363,.61314,.07143,.06682,.13363,.06901,.06901,.75907,.06682,.80178,.13363,.06901],[.72058,0,0,0,.72058,0,.69437,1,0,0,0,0,0,.07454,.69437,0,0,.59604,.07715,.07217,0,0,0,.74536,.07217,.64952,0,0],[0,0,0,0,0,.72058,0,0,1,0,.07217,0,0,.67082,0,0,0,0,0,0,0,0,.67082,0,0,0,0,0],[0,0,0,.08006,0,0,0,0,0,1,0,0,0,0,0,0,0,0,.69437,0,.07217,0,0,.07454,.72169,0,.64952,0],[0,.83205,.06455,0,0,0,.06682,0,.07217,0,1,.0625,.0625,.06455,.06682,0,.0625,.22942,.06682,.75,.0625,.2582,.06455,.06455,.0625,0,.0625,.06455],[0,0,.06455,.69338,0,0,.06682,0,0,0,.0625,1,.0625,.06455,.06682,.17206,.0625,.05735,.06682,.0625,.6875,.06455,.06455,.06455,.0625,0,.125,.71005],[0,0,.7746,0,0,0,.06682,0,0,0,.0625,.0625,1,.06455,.06682,0,.125,.05735,.06682,.0625,.0625,.71005,.06455,.06455,.0625,0,.0625,.06455],[0,0,.06667,0,0,.6445,.06901,.07454,.67082,0,.06455,.06455,.06455,1,.06901,0,.06455,.05923,.06901,.1291,.06455,.06667,.66667,.13333,.06455,0,.06455,.06667],[.66712,0,.06901,0,.66712,0,.71429,.69437,0,0,.06682,.06682,.06682,.06901,1,0,.06682,.61314,.07143,.06682,.06682,.06901,.06901,.69007,.06682,.60134,.06682,.06901],[0,0,0,.19089,0,0,0,0,0,0,0,.17206,0,0,0,1,.68825,0,0,0,.17206,0,0,0,0,0,.05735,.1777],[.06934,0,.06455,0,.06934,0,.13363,0,0,0,.0625,.0625,.125,.06455,.06682,.68825,1,.05735,.06682,.0625,.0625,.06455,.1291,.1291,.0625,0,.125,.06455],[.63628,.19089,.05923,0,.82717,0,.61314,.59604,0,0,.22942,.05735,.05735,.05923,.61314,0,.05735,1,.06131,.22942,.05735,.1777,.05923,.59235,.05735,.51619,.05735,.05923],[0,0,.06901,0,0,0,.07143,.07715,0,.69437,.06682,.06682,.06682,.06901,.07143,0,.06682,.06131,1,.06682,.06682,.06901,.13801,.06901,.66815,0,.66815,.06901],[0,.76271,.06455,0,0,0,.06682,.07217,0,0,.75,.0625,.0625,.1291,.06682,0,.0625,.22942,.06682,1,.0625,.2582,.06455,.1291,.0625,0,.0625,.06455],[0,0,.06455,.76271,0,0,.13363,0,0,.07217,.0625,.6875,.0625,.06455,.06682,.17206,.0625,.05735,.06682,.0625,1,.06455,.06455,.06455,.0625,.0625,.0625,.71005],[.07161,.28645,.66667,0,.07161,0,.06901,0,0,0,.2582,.06455,.71005,.06667,.06901,0,.06455,.1777,.06901,.2582,.06455,1,.06667,.06667,.06455,0,.06455,.06667],[0,0,.06667,0,0,.6445,.06901,0,.67082,0,.06455,.06455,.06455,.66667,.06901,0,.1291,.05923,.13801,.06455,.06455,.06667,1,.06667,.06455,0,.1291,.06667],[.71611,0,.06667,0,.71611,0,.75907,.74536,0,.07454,.06455,.06455,.06455,.13333,.69007,0,.1291,.59235,.06901,.1291,.06455,.06667,.06667,1,.1291,.58095,.1291,.06667],[.06934,0,.06455,0,0,0,.06682,.07217,0,.72169,.0625,.0625,.0625,.06455,.06682,0,.0625,.05735,.66815,.0625,.0625,.06455,.06455,.1291,1,0,.625,.06455],[.69338,0,0,0,.62404,0,.80178,.64952,0,0,0,0,0,0,.60134,0,0,.51619,0,0,.0625,0,0,.58095,0,1,.0625,0],[.06934,0,.06455,0,.06934,0,.13363,0,0,.64952,.0625,.125,.0625,.06455,.06682,.05735,.125,.05735,.66815,.0625,.0625,.06455,.1291,.1291,.625,.0625,1,.06455],[0,0,.06667,.71611,0,0,.06901,0,0,0,.06455,.71005,.06455,.06667,.06901,.1777,.06455,.05923,.06901,.06455,.71005,.06667,.06667,.06667,.06455,0,.06455,1]]}});function hu(t,e){let n=ci[t==="head"?"head.bias":"gru.bias_"+t+"_l0"];return ci[t==="head"?"head.weight":"gru.weight_"+t+"_l0"].map((i,s)=>i.reduce((a,r,o)=>a+r*e[o],n[s]))}function bp(t){let e=Array(32).fill(0);for(let s of t){let a=hu("ih",ci["embed.weight"][s]),r=hu("hh",e);e=e.map((o,l)=>{let d=Ep(a[l]+r[l]),u=Ep(a[l+32]+r[l+32]);return u*o+(1-u)*Math.tanh(a[l+64]+d*r[l+64])})}let n=hu("head",e).map(Math.exp),i=n.reduce((s,a)=>s+a);return n.map(s=>t.length?s/i:0)}function Pp(t,e,n){let i=[t,e,n],s=ci.base;for(let a of ci.trees){for(;a.children;)a=a.children[i[+a.split.slice(1)]<a.split_condition?0:1];s+=a.leaf}return Math.min(10,Math.max(-10,Math.round(s)))}var Ep,Rp,Dp=V(()=>{Tp();Ep=t=>1/(1+Math.exp(-t));Rp=(t,e)=>ci.affinity[t]?.[e]||0});function Go({kind:t,items:e,total:n,arm:i}){let s=Date.now(),a="";t==="purchase"&&(e.some(d=>e.filter(u=>u===d).length>Fa[d])?a="Please check your quantities.":n!==e.reduce((d,u)=>d+Ho[u],0)?a="Review the updated total.":(e.forEach(d=>Fa[d]--),gs[i+"revenue"]=(gs[i+"revenue"]||0)+n));for(let d in fi)fi[d]*=2**((pu-s)/6e4);pu=s,t!=="sync"&&!a&&(ms.push({now:s,kind:t,items:e}),e.forEach(d=>{let u=F[d][1];fi[u]=(fi[u]||0)*.9+{cart:3,view:1,hover:.2,prefer:2,purchase:4,search:2}[t],t!=="prefer"&&t!=="search"&&(Vo=d,Na=[...Na,d].slice(-16))}),["view","cart","purchase"].includes(t)&&(gs[i+t]=(gs[i+t]||0)+1)),ms=ms.filter(d=>s-d.now<6e4);let r=F.map((d,u)=>ms.reduce((c,f)=>c+f.items.filter(h=>u===h).length*({view:1,cart:3,purchase:5}[f.kind]||0),0));Ho=F.map((d,u)=>Math.round(d[2]*(1+Pp(r[u],Fa[u],0)/100))),localStorage.setItem("flux.market",JSON.stringify({seq:Na,history:ms,interest:fi,stock:Fa,metrics:gs,last:pu,prices:Ho,previous:Vo}));let o=bp(Na),l=d=>o[d]+.15*(fi[F[d][1]]||0)+.08*Rp(Vo,d)-(d===Vo?100:0);return{prices:Ho,stock:Fa,metrics:{...gs},interest:{...fi},error:a,demand:r,rank:F.map((d,u)=>u).sort((d,u)=>l(u)-l(d)),velocity:ms.filter(d=>d.kind==="view").length}}var Na,Fn,ms,fi,Fa,gs,pu,Ho,Vo,kp=V(()=>{Dp();ho();Na=[],Fn=JSON.parse(localStorage.getItem("flux.market")||"{}"),ms=Fn.history||[],fi=Fn.interest||{},Fa=Fn.stock||F.map(()=>20),gs=Fn.metrics||{},pu=Fn.last||Date.now(),Ho=Fn.prices||F.map(t=>t[2]),Vo=Fn.previous;Na=Fn.seq||[]});var U5=en(()=>{var x=On(tn()),Bp=On(s1());fo();ho();F1();Ap();fo();vd();kp();function Dt(t,e){Ie&&!["bag","likes"].includes(t)&&(t=sessionStorage.getItem("flux.uid")+"."+t);let[n,i]=(0,x.useState)(()=>JSON.parse(localStorage.getItem("flux."+t)||"null")??e);return(0,x.useEffect)(()=>{localStorage.setItem("flux."+t,JSON.stringify(n))},[n]),[n,i]}var lt=t=>"\u20B9"+t.toLocaleString("en-IN"),Up=[...new Set(F.map(t=>t[1]))],Wo=[1,2,3,4,...F.map((t,e)=>e).filter(t=>t<1||t>4)],Fp=Ie?sessionStorage.fluxsid||=crypto.randomUUID():localStorage.fluxsid||(localStorage.fluxsid=crypto.randomUUID()),qo=location.hostname==="fluxora-709g.onrender.com"?"https://fluxora-api-g2ej.onrender.com":"",Nn=!!(window.serverMode||qo),R5=(0,x.createContext)(),Np=[0,10,3],D5=["Immersive sound. Zero distractions.","Light on your feet. Built for distance.","Capture every detail in motion."],mu=Promise.resolve();function gu(t){let e=t.currentTarget,n=e.getBoundingClientRect();e.style.setProperty("--x",((t.clientX-n.left)/n.width-.5)*24+"deg"),e.style.setProperty("--y",(.5-(t.clientY-n.top)/n.height)*22+"deg")}function xu(t){t.currentTarget.style.cssText=""}function k5(){let[t,e]=(0,x.useState)(!Nn),n=(0,x.useRef)(!1),[i,s]=(0,x.useState)(()=>Nn?{prices:F.map(v=>v[2]),stock:F.map(()=>20),rank:Wo,metrics:{},interest:{},demand:F.map(()=>0),velocity:0}:Go({kind:"sync",items:[]})),[a,r]=(0,x.useState)(0),[o,l]=(0,x.useState)(""),[d,u]=(0,x.useState)("All"),[c,f]=(0,x.useState)(""),[h,m]=Dt("bag",[]),[_,M]=Dt("likes",[]),[p,g]=Dt("choice",[]),[y,S]=Dt("arm",Fp[0]<"8"?"A":"B"),[w,E]=Dt("news",[]),[L,I]=(0,x.useState)(""),[U,P]=(0,x.useState)(!1),[O,T]=Dt("budget",7e4),[R,z]=(0,x.useState)(null),De=(0,x.useRef)(),ve=(0,x.useRef)(),[Bn,hi]=Dt("trace",[]),[Qt,pi]=Dt("orders",[]),[ke,Ba]=Dt("compare",[]),[mi,Op]=Dt("recent",[]),[Oa,zp]=(0,x.useState)("Recommended"),[Je,Hp]=(0,x.useState)(location.hash.slice(1)||"store"),[yu,za]=(0,x.useState)(1),[Xo,_u]=(0,x.useState)(!1),le=k1(qo,Nn,m,M),de=Ie?le.user?.bag||[]:h,wt=Ie?le.user?.likes||[]:_,kt=!!Ie&&(!le.user||le.pending||U);(0,x.useEffect)(()=>{let v=()=>{Hp(location.hash.slice(1)||"store"),f(""),z(null),window.scrollTo(0,0)};return addEventListener("hashchange",v),()=>removeEventListener("hashchange",v)},[]);function Ct(v,N=[],ys=0){let Su={sid:Fp,kind:v,items:N,arm:y,total:ys,preferences:v==="prefer"?{interests:N.map(dt=>F[dt][1]),budget:O}:{}};return mu=mu.then(async()=>{let dt,qp=performance.now();if(Nn){let xi=await fetch(qo+"/event",{signal:AbortSignal.timeout(9e4),method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Su)});if(!xi.ok)throw Error();dt=await xi.json(),e(!0),I("")}else dt=Go(Su);s(dt);let Mu=Date.now();return hi(xi=>[...xi,{at:Mu,time:new Date(Mu).toLocaleTimeString(),ms:performance.now()-qp,velocity:dt.demand.reduce((jo,Xp)=>jo+Xp,0),prices:dt.prices,stock:[...dt.stock],demand:dt.demand}].slice(-100)),dt.error?(I(dt.error),!1):(v!=="sync"&&(E(xi=>[{kind:v,label:N.map(jo=>F[jo][0]).join(", ")||"No matches",time:new Date().toLocaleTimeString()},...xi].slice(0,60)),I("")),!0)}).catch(()=>(e(!1),I(v==="purchase"?"Order unconfirmed. Check before retrying.":"Connecting to the live store\u2026"),!1)),mu}(0,x.useEffect)(()=>{async function v(){if(!n.current){n.current=!0;try{await Ct("sync")}finally{n.current=!1}}}v();let N=setInterval(()=>{document.hidden||v()},5e3);return()=>clearInterval(N)},[]),(0,x.useEffect)(()=>{c!==""?(ve.current.showModal(),ve.current.scrollTop=0):ve.current.close(),clearTimeout(De.current)},[c]);let vu=Wo.filter(v=>F[v].slice(0,4).join(" ").toLowerCase().includes(o.toLowerCase().trim()));(0,x.useEffect)(()=>{if(z(null),o.trim()){let v=setTimeout(()=>Ct("search",vu.slice(0,1)),400);return()=>clearTimeout(v)}},[o]);function Lt(v){z(null),Op([v,...mi.filter(N=>N!==v)].slice(0,8)),Ct("view",[v]),f(v)}function Yo(v){if(de.filter(N=>v===N).length<i.stock[v]){if(Ie){if(kt)return;le.change("add",[v]).then(N=>N&&Ct("cart",[v]));return}m([...de,v]),Ct("cart",[v])}}function Vp(v){if(Ie)return!kt&&le.change("remove",[v]);m(de.filter((N,ys)=>ys!==de.indexOf(v)))}function Gp(v){if(Ie)return!kt&&le.change(wt.includes(v)?"unsave":"save",[],[v]);M(wt.includes(v)?wt.filter(N=>v!==N):[...wt,v])}let xs=(Object.keys(i.interest).length>0?y==="A"?[...Wo].sort((v,N)=>(i.interest[F[N][1]]||0)-(i.interest[F[v][1]]||0)):i.rank:Wo).filter(v=>vu.includes(v)&&(d==="All"||F[v][1]===d)&&i.prices[v]<=O&&(!Xo||i.stock[v]>0));Oa!=="Recommended"&&xs.sort((v,N)=>Oa==="Lowest price"?i.prices[v]-i.prices[N]:Oa==="Highest price"?i.prices[N]-i.prices[v]:i.demand[N]-i.demand[v]);function gi(v="All"){z(null),u(v),l(""),location.hash="catalog",f(""),window.scrollTo(0,0),v!=="All"&&Ct("prefer",[F.findIndex(N=>N[1]===v)])}let Zo=Np[a],Wp=[fa,ya,ha][a],$o=de.reduce((v,N)=>v+i.prices[N],0);function Ko(){z(null),f(""),u("All"),l(""),location.hash="store",window.scrollTo({top:0,behavior:"smooth"})}let Jo=v=>x.default.createElement("button",{className:"round",disabled:kt,"aria-pressed":wt.includes(v),"aria-label":"Save "+F[v][0],onClick:()=>Gp(v)},x.default.createElement(Ki,{size:19,fill:wt.includes(v)?"#ff6550":"none"}));return x.default.createElement(R5.Provider,{value:{s:i,news:w,arm:y,group:S}},x.default.createElement("header",null,x.default.createElement("nav",null,x.default.createElement("button",{className:"brand",onClick:Ko},x.default.createElement("svg",{width:"38",height:"36",viewBox:"0 0 38 36"},x.default.createElement("path",{d:"M12 2H38L33 10H8ZM7 14H30L25 22H3ZM2 26H14L9 34H0Z"})),"Fluxora"),x.default.createElement("button",{className:Je==="store"?"navon":"",onClick:Ko},"Home"),x.default.createElement("button",{className:Je==="catalog"?"navon":"",onClick:()=>gi()},"Shop"),x.default.createElement("button",{className:Je==="insights"?"navon":"",onClick:()=>location.hash="insights"},x.default.createElement(ti,{size:17}),"Live insights"),x.default.createElement("label",null,x.default.createElement(Ma,{size:19}),x.default.createElement("input",{placeholder:"Search products...",value:o,onChange:v=>{l(v.target.value),u("All"),Je==="insights"&&(location.hash="catalog")}}),o&&x.default.createElement("button",{"aria-label":"Clear",onClick:()=>l("")},x.default.createElement(ni,{size:17}))),x.default.createElement("button",{className:"action","aria-label":"Wishlist",onClick:()=>f("Wishlist")},x.default.createElement(Ki,null),wt.length>0&&x.default.createElement("b",null,wt.length)),x.default.createElement("button",{className:"action","aria-label":"Shopping bag",onClick:()=>f("Your bag")},x.default.createElement(Cn,null),x.default.createElement("b",null,de.length)),x.default.createElement("button",{className:"action","aria-label":"My account and activity",title:le.user?.username||"Sign in or register",onClick:()=>f("My activity")},x.default.createElement(In,null),le.user&&x.default.createElement("b",null,le.user.username[0].toUpperCase())))),x.default.createElement("main",null,!t&&!L&&x.default.createElement("small",{role:"status",style:{marginBottom:10}},"Connecting to live prices and inventory\u2026"),!c&&le.issue&&x.default.createElement("p",{role:"alert"},le.issue),L&&c===""&&x.default.createElement("p",{role:"alert"},L),Je==="insights"?Nn&&!le.user?.admin?x.default.createElement("section",{className:"member"},x.default.createElement("h2",null,"Administrator access required"),x.default.createElement("p",null,le.user?"Your account does not have access to analytics.":"Sign in with an administrator account to see live insights."),x.default.createElement("button",{className:"dark",onClick:()=>f("My activity")},le.user?"My account":"Sign in")):x.default.createElement(Sd,{s:i,news:w,arm:y,group:S,trace:Bn,send:Ct,view:Lt,server:Nn,origin:qo}):x.default.createElement(x.default.Fragment,null,!o&&Je==="store"&&x.default.createElement(x.default.Fragment,null,x.default.createElement("section",{className:"showcase show"+a,onPointerMove:gu,onPointerLeave:xu},a===0?x.default.createElement("div",{className:"backdrop"}):x.default.createElement("div",{className:"art"},x.default.createElement("div",null),x.default.createElement("img",{key:a,src:Zo+".webp"})),x.default.createElement("div",{className:"dust"},Array.from({length:30},(v,N)=>x.default.createElement("i",{key:N,style:{left:42+N*17%57+"%",top:N*33%100+"%",animationDelay:-N*.6+"s"}}))),x.default.createElement("div",{className:"message",key:a},x.default.createElement("div",{className:"eyebrow"},x.default.createElement(Wp,{size:17}),["Sonic Pro","Aero Violet","Frame S"][a]," \xB7"," ",["Wireless audio","Running shoes","Mirrorless camera"][a]),x.default.createElement("h1",null,["Sound in","Find your","Every shot"][a],x.default.createElement("br",null),x.default.createElement("em",null,["motion.","stride.","counts."][a])),x.default.createElement("p",null,D5[a]),x.default.createElement("div",{className:"ctas"},x.default.createElement("button",{onClick:()=>Lt(Zo)},"Shop now ",x.default.createElement("span",null),lt(i.prices[Zo])),a===0&&x.default.createElement("button",{onClick:()=>f("3D studio")},x.default.createElement(Zi,{size:19}),"View in 3D"))),x.default.createElement("div",{className:"pips"},Np.map((v,N)=>x.default.createElement("button",{key:N,"aria-label":F[v][0],className:a===N?"current":"",onClick:()=>r(N)}))),x.default.createElement("div",{className:"switch"},[-1,1].map(v=>x.default.createElement("button",{className:"round",key:v,"aria-label":v<0?"Previous":"Next",onClick:()=>r((a+3+v)%3)},v<0?x.default.createElement(pa,null):x.default.createElement(ma,null))))),x.default.createElement("div",{className:"categories"},[0,1,2,3,5,9,16].map(v=>x.default.createElement("button",{key:v,onClick:()=>gi(F[v][1])},x.default.createElement("img",{src:v+".webp"}),F[v][1])))),x.default.createElement("div",{className:"sectiontitle"},x.default.createElement("h2",null,o?"Search results":Je==="catalog"?d==="All"?"All products":d:"Picked for you",Je==="store"&&!o&&x.default.createElement(Ln,{size:25,color:"#7a44ee",fill:"#956dff"})),x.default.createElement("div",{className:"flex gap-3"},x.default.createElement("button",{className:"outlined",onClick:()=>{za(1),f("Personalize")}},x.default.createElement(Ca,{size:16}),"Personalize"),Je==="store"&&!o&&x.default.createElement("button",{className:"see",onClick:()=>gi()},"View all"))),(Je==="catalog"||o)&&x.default.createElement(x.default.Fragment,null,x.default.createElement("div",{className:"tabs"},["All",...Up].map(v=>x.default.createElement("button",{key:v,className:d===v?"selected":"",onClick:()=>{z(null),u(v)}},v))),x.default.createElement("div",{className:"tools"},x.default.createElement("span",null,xs.length," products"),x.default.createElement("button",{onClick:()=>_u(!Xo)},Xo&&x.default.createElement($i,{size:15}),"In stock"),x.default.createElement("select",{value:Oa,onChange:v=>zp(v.target.value)},["Recommended","Lowest price","Highest price","Trending"].map(v=>x.default.createElement("option",{key:v},v))))),x.default.createElement("div",{className:"grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"},(R||xs).slice(0,Je==="store"&&!o?8:28).map(v=>x.default.createElement("article",{key:v},x.default.createElement("div",{className:"photo",onPointerMove:gu,onPointerLeave:N=>{xu(N),clearTimeout(De.current),z(null)},onPointerEnter:N=>{N.pointerType==="mouse"&&z(xs),N.pointerType==="mouse"&&(De.current=setTimeout(()=>Ct("hover",[v]),1300))}},x.default.createElement("button",{"aria-label":F[v][0],onClick:()=>Lt(v)},x.default.createElement("img",{src:v+".webp",alt:F[v][3]})),Jo(v),x.default.createElement("button",{className:"compare "+(ke.includes(v)?"chosen":""),"aria-label":"Compare "+F[v][0],onClick:()=>{ke.includes(v)?Ba(ke.filter(N=>N!==v)):ke.length<3?Ba([...ke,v]):f("Compare products")}},x.default.createElement(ji,{size:18}))),x.default.createElement("div",{className:"flex justify-between items-center pt-3"},x.default.createElement("button",{className:"text-left",onClick:()=>Lt(v)},x.default.createElement("strong",null,F[v][0]),x.default.createElement("small",null,F[v][1])),x.default.createElement("button",{className:"round border",disabled:kt||de.filter(N=>N===v).length>=i.stock[v],onClick:()=>Yo(v),"aria-label":"Add "+F[v][0]},de.includes(v)?x.default.createElement($i,null):x.default.createElement(Ji,null))),x.default.createElement("b",null,i.stock[v]?lt(i.prices[v]):"Sold out")))),!xs.length&&x.default.createElement("div",{className:"empty"},"No products match these filters.",x.default.createElement("button",{className:"outlined",onClick:()=>{T(7e4),_u(!1),gi()}},"Show everything")),Je==="store"&&!o&&x.default.createElement(x.default.Fragment,null,x.default.createElement("div",{className:"duo"},[16,11].map(v=>x.default.createElement("button",{key:v,onClick:()=>gi(F[v][1])},x.default.createElement("span",null,v===16?"Game night":"Instant memories",x.default.createElement("small",null,"Explore ",F[v][1])),x.default.createElement("img",{src:v+".webp"})))),x.default.createElement("h2",null,mi.length?"Recently viewed":"More to discover"),x.default.createElement("div",{className:"queue"},(mi.length?mi:[23,24,17,13,11]).map(v=>x.default.createElement("button",{key:v,onClick:()=>Lt(v)},x.default.createElement("img",{src:v+".webp"}),F[v][0],x.default.createElement("small",null,lt(i.prices[v])))))),ke.length>0&&x.default.createElement("button",{className:"dark floatcompare",onClick:()=>f("Compare products")},x.default.createElement(ji,{size:17}),"Compare (",ke.length,"/3)")),x.default.createElement("footer",null,x.default.createElement("b",null,"Fluxora"),x.default.createElement("button",{onClick:()=>gi()},"Shop all"),x.default.createElement("button",{onClick:()=>f("My activity")},Ie?"My account":"Sign in / Register"),x.default.createElement("button",{onClick:()=>location.hash="insights"},"Live insights"))),x.default.createElement("dialog",{className:c==="3D studio"||c==="Compare products"?"wide":"",ref:ve,onCancel:()=>f(""),onClick:v=>{v.target===ve.current&&f("")}},x.default.createElement("div",{className:"inside",key:c},x.default.createElement("div",{className:"flex items-center justify-between mb-5"},x.default.createElement("h2",null,typeof c=="number"?F[c][0]:c),x.default.createElement("button",{className:"round border","aria-label":"Close",onClick:()=>f("")},x.default.createElement(ni,null))),le.issue&&x.default.createElement("p",{role:"alert"},le.issue),L&&x.default.createElement("p",{role:"alert"},L),typeof c=="number"&&x.default.createElement(x.default.Fragment,null,x.default.createElement("div",{className:"detail",onPointerMove:gu,onPointerLeave:xu},x.default.createElement("img",{src:c+".webp"}),Jo(c)),x.default.createElement("p",null,F[c][3]),c===0&&x.default.createElement("button",{className:"outlined",onClick:()=>f("3D studio")},x.default.createElement(Zi,{size:17}),"View in 3D"),x.default.createElement("h2",null,lt(i.prices[c])),x.default.createElement("details",null,x.default.createElement("summary",null,"How is this priced?"),x.default.createElement("p",null,i.prices[c]===F[c][2]?"Currently at the base price.":(i.prices[c]>F[c][2]?"Above":"Below")+" base by "+lt(Math.abs(i.prices[c]-F[c][2]))+"."," ","Demand score \xB7 ",i.demand[c]),"Base price ",lt(F[c][2]),". Demand over the last minute and available stock ",Nn?"plus market price changes ":"","can adjust this by up to 10%. Your profile never affects pricing."," ",i.stock[c]," in stock.",x.default.createElement(mo,{price:!0,data:[F[c][2],...Bn.map(v=>v.prices[c])]}),x.default.createElement("small",null,"Base price and recent samples")),x.default.createElement("button",{className:"dark",disabled:!i.stock[c]||kt||de.filter(v=>v===c).length>=i.stock[c],onClick:()=>Yo(c)},x.default.createElement(Cn,{size:18}),i.stock[c]?"Add to bag":"Sold out"," ",de.includes(c)&&" \xB7 "+de.filter(v=>v===c).length+" in bag"),de.length>0&&x.default.createElement("button",{className:"outlined mt-3",onClick:()=>f("Your bag")},"View bag"),x.default.createElement("h3",null,"Pairs well with"),[...new Set([F[c][4],...i.rank])].filter(v=>v!==c).slice(0,3).map(v=>x.default.createElement("button",{className:"row",key:v,onClick:()=>Lt(v)},x.default.createElement("img",{src:v+".webp"}),F[v][0]," \xB7 ",lt(i.prices[v])))),["Wishlist","Your bag"].includes(c)&&x.default.createElement(x.default.Fragment,null,[...new Set(c==="Wishlist"?wt:de)].map(v=>x.default.createElement("div",{className:"row",key:v},x.default.createElement("img",{src:v+".webp"}),x.default.createElement("button",{className:"text-left flex-1",onClick:()=>Lt(v)},F[v][0],x.default.createElement("small",null,lt(i.prices[v]))),c==="Wishlist"?Jo(v):x.default.createElement(x.default.Fragment,null,x.default.createElement("button",{disabled:kt,onClick:()=>Vp(v)},x.default.createElement(va,{size:16})),de.filter(N=>N===v).length,x.default.createElement("button",{disabled:kt,onClick:()=>Yo(v)},x.default.createElement(Ji,{size:16}))))),c==="Your bag"&&de.length>0?x.default.createElement(x.default.Fragment,null,x.default.createElement("p",null,"Total ",x.default.createElement("b",{className:"float-right"},lt($o))),x.default.createElement("button",{className:"dark",disabled:U||!t||kt,onClick:async()=>{P(!0),await Ct("purchase",de,$o)&&(pi([{date:new Date().toLocaleString(),total:$o,bag:de},...Qt]),Ie?await le.change("checkout",de):m([]),f("Order confirmed")),P(!1)}},"Place demo order"),x.default.createElement("small",null,"No payment will be taken.")):null,!(c==="Wishlist"?wt:de).length&&x.default.createElement("p",null,"Nothing here yet.")),c==="Order confirmed"&&x.default.createElement(x.default.Fragment,null,x.default.createElement("p",null,"Your demo purchase updated inventory and recommendations."),x.default.createElement("button",{className:"dark",onClick:Ko},"Continue shopping")),c==="Personalize"&&x.default.createElement(x.default.Fragment,null,x.default.createElement("small",null,"Step ",yu," of 2"),yu===1?x.default.createElement(x.default.Fragment,null,x.default.createElement("p",null,"What are you shopping for?"),x.default.createElement("div",{className:"flex flex-wrap gap-2"},Up.map(v=>x.default.createElement("button",{key:v,className:p.includes(v)?"dark":"outlined",onClick:()=>g(p.includes(v)?p.filter(N=>N!==v):[...p,v])},v))),x.default.createElement("button",{className:"dark mt-5",onClick:()=>za(2)},"Next")):x.default.createElement(x.default.Fragment,null,x.default.createElement("p",null,"Maximum current price \xB7 ",lt(O)),x.default.createElement("input",{type:"range",min:"2500",max:"70000",step:"500",value:O,onChange:v=>T(+v.target.value)}),x.default.createElement("button",{className:"dark mt-5",onClick:()=>{p.length&&Ct("prefer",p.map(v=>F.findIndex(N=>N[1]===v))),u("All"),f("")}},"Show my picks"),x.default.createElement("button",{className:"mt-3",onClick:()=>za(1)},"Back"))),c==="3D studio"&&x.default.createElement(x.default.Fragment,null,x.default.createElement(fu,null),x.default.createElement("button",{className:"dark mt-3",onClick:()=>Lt(0)},"Shop Sonic Pro")),c==="My activity"&&x.default.createElement(x.default.Fragment,null,Nn&&x.default.createElement(U1,{account:le,guestBag:h,guestLikes:_}),x.default.createElement("button",{className:"outlined",onClick:()=>{za(1),f("Personalize")}},"Edit preferences"),x.default.createElement("h3",null,"Order history"),!Qt.length&&x.default.createElement("p",null,"No demo orders yet."),Qt.map((v,N)=>x.default.createElement("div",{key:N},x.default.createElement("small",null,v.date," \xB7 ",lt(v.total)),x.default.createElement("p",null,v.bag.map(ys=>F[ys][0]).join(", ")))),x.default.createElement("h3",null,"Recently viewed"),!mi.length&&x.default.createElement("p",null,"Open a product to add it here."),mi.map(v=>x.default.createElement("button",{key:v,className:"row",onClick:()=>Lt(v)},x.default.createElement("img",{src:v+".webp"}),F[v][0]))),c==="Compare products"&&x.default.createElement(x.default.Fragment,null,ke.map(v=>x.default.createElement("div",{className:"row",key:v},x.default.createElement("img",{src:v+".webp"}),x.default.createElement("button",{onClick:()=>Lt(v)},F[v][0]),x.default.createElement("span",null,lt(i.prices[v]),x.default.createElement("small",null,i.stock[v]," left")),x.default.createElement("small",{className:"flex-1"},F[v][3]),x.default.createElement("button",{onClick:()=>Ba(ke.filter(N=>N!==v))},x.default.createElement(ni,{size:16})))),x.default.createElement("p",null,"Select up to three products using the scales on each card."),x.default.createElement("button",{className:"outlined",onClick:()=>{Ba([]),f("")}},"Clear comparison")))))}(0,Bp.createRoot)(document.getElementById("root")).render(x.default.createElement(k5,null))});U5();})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/shared/src/utils.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/activity.js:
lucide-react/dist/esm/icons/audio-lines.js:
lucide-react/dist/esm/icons/box.js:
lucide-react/dist/esm/icons/camera.js:
lucide-react/dist/esm/icons/chart-no-axes-column.js:
lucide-react/dist/esm/icons/check.js:
lucide-react/dist/esm/icons/chevron-left.js:
lucide-react/dist/esm/icons/chevron-right.js:
lucide-react/dist/esm/icons/database.js:
lucide-react/dist/esm/icons/flask-conical.js:
lucide-react/dist/esm/icons/footprints.js:
lucide-react/dist/esm/icons/gauge.js:
lucide-react/dist/esm/icons/heart.js:
lucide-react/dist/esm/icons/minus.js:
lucide-react/dist/esm/icons/plus.js:
lucide-react/dist/esm/icons/radio.js:
lucide-react/dist/esm/icons/scale.js:
lucide-react/dist/esm/icons/search.js:
lucide-react/dist/esm/icons/shield-check.js:
lucide-react/dist/esm/icons/shopping-bag.js:
lucide-react/dist/esm/icons/sliders-horizontal.js:
lucide-react/dist/esm/icons/sparkles.js:
lucide-react/dist/esm/icons/user-round.js:
lucide-react/dist/esm/icons/x.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
