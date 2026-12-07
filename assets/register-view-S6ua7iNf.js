import{P as Fr,m as Bl,R as Do,n as Gn,k as yo,o as Gc,l as Zc,a as Ko,v as Kc,r as Yc,p as Rl,q as Xc,s as Jc,t as Qc,w as ed,B as pa,M as No,z as td,h as Ni,c as ad,g as nd}from"./contracts-HjuW_rm4.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(s){if(s.ep)return;s.ep=!0;const l=a(s);fetch(s.href,l)}})();const zs={"sms-login":"短信登录尚未接通，请使用密码登录。","password-reset":"找回密码尚未接通。","register-join":"申请加入机构尚未接通。","org-application":"申请开通机构尚未接通。",invitation:"邀请加入尚未接通。"},od="密码登录尚未接通。",sd=[["password-email","电子邮箱"],["password-phone","手机号码"],["password-username","用户名"]];function id(e){const t=sd.filter(([a])=>e.has(a)).map(([,a])=>a);return t.length<=1?t[0]:t.slice(0,-1).join("、")+"或"+t.at(-1)}const ld=new Set(Fr.filter(e=>e!=="password-username"));function Tu(e){const t=e.get("X-PACOM-Auth-Capabilities");if(t===null)return e.get("X-PACOM-Auth-Profile")==="cloud-password"?new Set(["password-email","password-username"]):ld;const a=new Set(t.split(",").map(n=>n.trim()));return new Set(Fr.filter(n=>a.has(n)))}let Hi;function Bu(e){Hi=e}const aa={get persistent(){return Hi?.persistent??globalThis.localStorage},get tab(){return Hi?.tab??globalThis.sessionStorage}};function Ft(e,t){return e.restrictedFloorIds!==void 0?t?e.restrictedFloorIds.includes(t):e.restrictedFloorIds.length>0:!!e.allowedZoneIds?.length}function va(e,t,a){const n=e.floors.find(l=>l.id===a),s=n&&e.buildings.find(l=>l.id===n.buildingId);return!!s&&!Ft(t,a)&&t.allowedFloorIds.includes(a)&&t.allowedBuildingIds.includes(s.id)&&t.allowedProjectIds.includes(s.projectId)}function _r(e){const t=e.filter(a=>a.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function Fa(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,a=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",n=e instanceof Error?e.message:String(e),s=n.replace(/^\s*(?:400|401|403|404|409|412|413|422|429|500|501|502|503)\s+[A-Z_]+:\s*/i,"").trim()||n;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:s}:{status:a.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(n)?"forbidden":"error",detail:s}}function ja(e,t,a){const n=Ft(a,t)?new Set(a.allowedZoneIds??[]):null;return e.filter(s=>!(s.floorId!==t||n&&(!s.logicalZoneId||!n.has(s.logicalZoneId))))}function nl(e,t,a,n,s){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const l=Ft(t,e),i=new Set(ja(a,e,t).map(h=>h.id)),c=n.filter(h=>h.floorId===e&&(!l||i.has(h.deviceId))),u=new Set(c.map(h=>h.id));return{alarms:c,orders:s.filter(h=>h.floorId===e&&(!l||(h.deviceId?i.has(h.deviceId):!!(h.alarmId&&u.has(h.alarmId)))))}}function rd(e,t){const a=new Set(t.allowedProjectSpaceIds);return(e.projectSpaces??[]).filter(n=>a.has(n.id)&&t.allowedProjectIds.includes(n.projectId)&&e.projects.some(s=>s.id===n.projectId)).map(n=>({...n,relatedBuildingIds:n.relatedBuildingIds.filter(s=>t.allowedBuildingIds.includes(s)&&e.buildings.some(l=>l.id===s&&l.projectId===n.projectId)),floors:n.floors.filter(s=>t.allowedFloorIds.includes(s.id)).map(({previousBuildingId:s,...l})=>s&&t.allowedBuildingIds.includes(s)?{...l,previousBuildingId:s}:l)}))}function Ua(e,t){const a=e.projects.filter(h=>t.allowedProjectIds.includes(h.id)),n=new Set(a.map(h=>h.id)),s=e.buildings.filter(h=>n.has(h.projectId)&&t.allowedBuildingIds.includes(h.id)),l=new Set(s.map(h=>h.id)),i=e.floors.filter(h=>l.has(h.buildingId)&&t.allowedFloorIds.includes(h.id)),c=new Set(i.map(h=>h.id)),u=e.zones.filter(h=>c.has(h.floorId)&&(!Ft(t,h.floorId)||(t.allowedZoneIds??[]).includes(h.id)));return{projects:a,buildings:s,floors:i,zones:u,...e.projectSpaces?{projectSpaces:rd(e,t)}:{}}}function o(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function Ii(e){return e.kind==="roof"?"rf":String(e.kind==="below"?-Math.abs(e.level):e.level)}const Ho=e=>e.normalize("NFKC").toLowerCase().replace(/[\s/|｜·]+/gu,"");function Yo(e){if(/^(rf|roof|屋顶层?|屋面层?)$/u.test(e))return"rf";const t=e.match(/^(b|地下|负|-)?(\d+)(?:f|楼|层)?$/u);if(t)return String(Number(t[2])*(t[1]?-1:1))}function Ui(e,t){const a=Ho(e.names.at(-1));if(a===t)return!0;const n=Yo(t);return e.level==="floor"&&n!==void 0&&(n===e.floorNumber||n===Yo(a))}function cd(e,t){const a=e.names.slice(0,-1).map(Ho);function n(l){let i=t;for(const c of l){if(!i.startsWith(c))return!1;i=i.slice(c.length).replace(/^\//,"")}return Ui(e,i)}function s(l){let i=t;for(const c of[...l].reverse()){if(!i.endsWith(c))return!1;i=i.slice(0,-c.length).replace(/\/$/,"")}return Ui(e,i)}return a.some((l,i)=>{const c=a.slice(i);return n(c)||s(c)})}function dd(e){return e.flatMap((t,a)=>{const n=t.match(/(rf|roof|屋顶层?|屋面层?|(?:地下|负|b|-)?\d+(?:f|楼|层)?)$/u);if(!n)return[];const s=t.slice(0,n.index);return[{number:Yo(n[0]),parents:[...e.slice(0,a),s,...e.slice(a+1)].filter(Boolean)}]})}function pd(e,t){const a=t.normalize("NFKC").toLowerCase().trim().split(/[\s/|｜·]+/u).filter(Boolean);if(!a.length)return[];const n=a.join("/"),s=e.filter(h=>Ui(h,n));if(s.length)return s;const l=e.filter(h=>cd(h,n));if(l.length)return l;const i=a.join(""),c=h=>Ho(h.names.at(-1)),u=e.some(h=>h.level==="floor")?dd(a):[];return e.filter(h=>{const p=c(h),r=h.names.slice(0,-1).map(Ho),m=r.join("");function g(x){const E=x.indexOf(r[0]??""),b=r[1];return E>=0&&b?x.every((y,$)=>$===E||(/^\d+$/.test(y)?b===y:b.includes(y))):x.every(y=>/^\d+$/.test(y)?r.includes(y):m.includes(y))}if(a.includes(p)&&g(a.filter(x=>x!==p)))return!0;if(u.length){if(h.level==="floor")return u.some(x=>(h.floorNumber===x.number||Yo(p)===x.number)&&g(x.parents));if(Yo(i)!==void 0)return!1}const j=Ho(h.place??"");return p.includes(i)||j&&j.includes(i)?!0:a.length>1&&a.some(x=>p.includes(x)||j.includes(x))&&a.every(x=>p.includes(x)||m.includes(x)||j.includes(x))})}const ud={map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',satellite:'<path d="m12 7 5 5-5 5-5-5zM9.5 9.5l-2-2m7 7 2 2"/><path d="m2 6 4-4 3 3-4 4zm13 13 4-4 3 3-4 4zM3 14a7 7 0 0 1 7 7m-7-3a3 3 0 0 1 3 3"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',scan:'<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"/><circle cx="12" cy="12" r="2"/>',"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',"layout-grid":'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',"pencil-line":'<g transform="translate(2 2) scale(.83333)"><path d="m15 5 4 4M20 4a2.83 2.83 0 0 0-4 0L3.6 16.4 2 22l5.6-1.6L20 8a2.83 2.83 0 0 0 0-4Z"/></g>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function md(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function Le(e,t=16,a=""){const n=md(t);return`<svg${a?` class="${a}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${ud[e]}</svg>`}const Js="pacom.web.spaceScope.v1";function fd(){try{if(aa.tab){const e=aa.tab.getItem(Js);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let Os;function dn(){return Os??=fd()}function ka(e){Os=e;try{aa.tab&&aa.tab.setItem(Js,JSON.stringify(e))}catch{}return Os}function gd(){try{return!!aa.tab.getItem(Js)}catch{return!1}}function zl(){Os={level:"all-projects"};try{aa.tab&&aa.tab.removeItem(Js)}catch{}}function ol(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function ia(e){switch(e.level){case"all-projects":return"all";case"project":return"project:"+e.projectId;case"building":return["building",e.projectId,e.buildingId].join(":");case"floor":return["floor",e.projectId,e.buildingId,e.floorId].join(":")}}function vd(e){const t=Ua(e.tree,e.session.scope),a=e.maxGranularity??"floor",n=t.projects.map(E=>({key:"project:"+E.id,names:[E.name],level:"project",place:[E.province,E.city,E.address].filter(Boolean).join(" ")})),s=new Map(t.projects.map(E=>[E.id,E.name])),l=new Map(t.buildings.map(E=>[E.id,{key:["building",E.projectId,E.id].join(":"),names:[s.get(E.projectId),E.name],parent:"project:"+E.projectId,level:"building"}])),i=new Set(e.alarmFloorIds),c=a==="floor"?[...t.floors].sort((E,b)=>+(b.kind==="roof")-+(E.kind==="roof")||Number(Ii(b))-Number(Ii(E))).map(E=>{const b=l.get(E.buildingId);return{key:"floor:"+b.key.slice(9)+":"+E.id,names:[...b.names,E.name],parent:b.key,level:"floor",floorNumber:Ii(E),alarm:i.has(E.id)}}):[],u={key:"all",level:"all",names:["全部项目"]},h=[],p=new Map;if(e.includeProjectSpaces&&a!=="project")for(const E of t.projectSpaces??[]){const b="space:"+E.id,y=[s.get(E.projectId),E.name];h.push({key:b,names:y,parent:"project:"+E.projectId,level:"building"}),p.set(b,{projectId:E.projectId,id:E.id});for(const $ of E.kind==="shared-underground"?E.floors:[]){const f="space-floor:"+$.id;h.push({key:f,names:[...y,$.name],parent:b,level:"floor",floorNumber:String($.level)}),p.set(f,{projectId:E.projectId,id:E.id,floorId:$.id})}}const r=[u,...n,...a==="project"?[]:l.values(),...c,...h],m=new Map(r.map(E=>[E.key,E])),g=new Map;for(const E of r){if(!E.parent)continue;const b=g.get(E.parent);b?b.push(E):g.set(E.parent,[E])}const j=e.scope??dn();let x=ia(j);return a==="project"&&j.level!=="all-projects"&&(x="project:"+j.projectId),a==="building"&&j.level==="floor"&&(x=["building",j.projectId,j.buildingId].join(":")),{choices:r,byKey:m,children:g,spaceTargets:p,roots:[u,...n],selected:m.get(x)??u,granularity:a,projectCount:n.length}}function Ei({selected:e,byKey:t,children:a}){const n=t.get(e.parent??""),s=e.level==="project"?e.key:e.level==="building"?n?.key:n?.parent,l=e.level==="building"?e.key:e.level==="floor"?n?.key:"";return{project:s&&a.has(s)?s:"",building:l&&a.has(l)?l:"",column:e.level==="all"?"project":e.level,query:""}}function Dr(e,t){const a=r=>r.names.at(-1);function n(r,m=""){const g=r.key===e.selected.key,j=e.children.has(r.key),x=r.alarm?'<i class="pacom-elev-dot" role="img" aria-label="有告警" title="有告警"></i>':"",E=j?`<span class="pacom-space-chevron" aria-hidden="true">${Le("chevron-right",16)}</span>`:"";return`<div class="pacom-space-choice${g?" is-active":""}"><button type="button" class="pacom-space-pop-item" data-global-space-pick="${o(r.key)}" aria-current="${g}" tabindex="-1"${j?' aria-expanded="false" aria-keyshortcuts="ArrowRight"':""}>
      <span class="pacom-space-choice-copy"><span>${o(a(r))}${x}</span>${m?"<small>"+o(m)+"</small>":""}</span>${E}
    </button></div>`}function s(r,m,g){const j=g?o(a(g)):"项目",x=r==="floor"?`<button type="button" class="pacom-space-back" data-space-back="building" aria-label="返回上一级">${Le("chevron-left",14)}</button>`:"";return`<div class="pacom-space-pop-col" data-space-column="${r}" data-pane-path="${o(g?.key??"root")}" ${t.column===r?"data-shown":""}>
      <div class="pacom-space-pop-label">${x}<span role="heading" aria-level="2">${j}</span></div>${m.map(E=>n(E)).join("")}</div>`}const l=e.byKey.get(t.project),i=e.byKey.get(t.building);let c,u=!0;if(t.query.trim()){const r=pd(e.choices,t.query),m={all:"搜索结果",project:"项目",building:"楼宇",floor:"楼层"},g=new Set(r.map(b=>b.level==="building"&&e.spaceTargets.has(b.key)?"共用区域":m[b.level])),j=g.size===1?[...g][0]:"搜索结果",x=e.granularity==="project"?"未找到匹配项目":"未找到匹配空间";c=`<div class="pacom-space-pop-col" data-search-results data-pane-path="results" data-query="${o(t.query)}"><div class="pacom-space-pop-label" role="status">${r.length?j+" "+r.length:x}</div>
      ${r.map(b=>n(b,b.names.slice(0,-1).join(" / ")||(b.place&&!a(b).includes(t.query.trim())?b.place:""))).join("")}</div>`;const E=e.byKey.get(t.searchRoot??"");if(!E)return c;u=E.level==="project"}else c=s("project",e.roots);if(!l||!e.children.has(l.key))return c;const h=u?s("building",e.children.get(l.key),l):"",p=i?.parent===l.key&&e.children.has(i.key)?s("floor",e.children.get(i.key),i):"";return c+h+p}function bd(e,t,a){if(!t.projectCount)return"";const n=t.selected.names,s=n.join(" / "),l=n.map((c,u)=>u<n.length-1?`<span class="pacom-path-muted">${o(c)}</span>`:o(c)).join(" ｜ "),i=t.spaceTargets.size?"搜索项目或空间":t.granularity==="project"?"搜索项目":t.granularity==="building"?"搜索项目或楼宇":"搜索项目、楼宇或楼层";return`${e.placement==="content"?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>'}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      <button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${e.isOpen}" aria-haspopup="dialog" aria-label="查看范围，${o(s)}" title="${o(s)}">
        <span>${l}</span>${Le("chevron-down",16)}</button>
      ${e.isOpen?`<div popover="manual" class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="${t.granularity==="project"?"切换项目":"切换空间"}" data-role="global-space-pop">
        <div class="pacom-space-pop-head">${Le("search",16)}<input name="globalSpaceSearch" autocomplete="off" data-global-space-search aria-label="${i}" placeholder="${i}" value="${o(a.query)}">
          <button type="button" class="pacom-space-clear" data-clear-space-search aria-label="清除搜索"${a.query?"":" hidden"}>清除</button><button type="button" class="pacom-space-close" data-close-space aria-label="关闭">${Le("x",16)}</button></div>
        <div class="pacom-space-pop-cols">${Dr(t,a)}</div></div>`:""}
    </div>`}function So(){let e,t,a=!1,n=!1,s=!1,l=!1,i,c,u=null,h="",p;const r=new Map;let m,g=!1,j;function x(E){E?.querySelectorAll("[data-pane-path]").forEach(b=>{b.getClientRects().length&&r.set(b.dataset.panePath,b.scrollTop)})}return{deferWhileComposing(E){return!g||!c?.isConnected?!1:(j=E,!0)},render(E){m?.abort(),i=void 0,g=!1,j=void 0;const b=typeof document>"u"?null:document.activeElement,y=a&&E.isOpen?c:void 0;u&&b===u&&!E.isOpen&&(n=!0),y?x(y):r.clear();const $=y?.querySelector("[data-search-results]")?.scrollTop??0;if(r.set("results",$),h="",b&&y?.contains(b)){const f=["data-global-space-pick","data-space-back","data-close-space","data-clear-space-search","data-global-space-search"].find(W=>b.hasAttribute(W));h=f?"["+f+'="'+CSS.escape(b.getAttribute(f)??"")+'"]':"[data-global-space-search]"}return c=void 0,p=a&&E.isOpen&&typeof HTMLInputElement<"u"&&b instanceof HTMLInputElement&&b.hasAttribute("data-global-space-search")?[b.selectionStart??0,b.selectionEnd??0]:void 0,e=vd(E),!a||!E.isOpen?t=Ei(e):(t.project&&!e.children.has(t.project)||t.building&&!e.children.has(t.building))&&(t={...Ei(e),query:t.query}),a=E.isOpen,bd(E,e,t)},bind(E,b){const y=E.querySelector("button.pacom-path-trigger");u=y,n&&y&&(y.focus({preventScroll:!0}),n=!1),y?.addEventListener("pointerdown",F=>{l=F.pointerType==="mouse"}),y?.addEventListener("click",F=>{F.stopPropagation(),s=F.detail===0,b.onToggle()});function $(F){b.onPick(ka(ol(F.key)))}const f=E.querySelector('[data-role="global-space-pop"]');if(E.querySelectorAll("[data-global-space-pick]").forEach(F=>{f?.contains(F)||F.addEventListener("click",D=>{D.stopPropagation();const te=e.byKey.get(F.dataset.globalSpacePick);te&&(i?.(!1),$(te))})}),!a||!y)return;const W=f?.querySelector("[data-global-space-search]"),O=f?.querySelector(".pacom-space-pop-cols");if(!f||!W||!O)return;c=f,f.toggleAttribute("data-keyboard-focus",s),m=new AbortController;const{signal:ne}=m;function oe(){g=!1;const F=j;j=void 0,F&&queueMicrotask(()=>{E.isConnected&&F()})}function z(F=!1){ne.aborted||(m?.abort(),i=void 0,a=!1,c=void 0,b.onDismiss(),oe(),f.remove(),y.setAttribute("aria-expanded","false"),F&&y.focus({preventScroll:!0}))}i=z,f.addEventListener("pointerdown",()=>{s=!1,f.removeAttribute("data-keyboard-focus")});const T=f.querySelector("[data-clear-space-search]"),ae=e.children.size?e.granularity==="floor"&&e.choices.some(F=>F.level==="floor")?3:2:1,B=window.matchMedia("(any-hover: hover)");function re(){const F=y.getBoundingClientRect(),D=window.visualViewport,te=D?.width??innerWidth,je=D?.height??innerHeight,U=D?.offsetLeft??0,et=D?.offsetTop??0;if(F.bottom<=et||F.top>=et+je||F.right<=U||F.left>=U+te){z();return}const M=Math.max(0,te-16),V=O.children.length,J=M<520,we=Math.min(M,!J&&ae>1?520:400),se=Math.max(U+8,Math.min(F.left,U+te-8-we)),Ie=Math.min(U+te-8-se,400+(ae-1)*240),N=ae>1?Math.min(240,Math.max(140,(Ie-400)/(ae-1))):0,A=Math.min(400,Ie-N*(ae-1)),me=J?we:A+N*(V-1),P=et+je-F.bottom-14,de=F.top-et-14,Ee=P<220&&de>P;f.toggleAttribute("data-narrow",J),f.toggleAttribute("data-stacked",J&&(B.matches||l)),f.toggleAttribute("data-up",Ee),O.dataset.columns=String(V),O.style.setProperty("--pacom-picker-first",A+"px"),O.style.setProperty("--pacom-picker-child",N+"px"),O.style.setProperty("--pacom-picker-pane-max",Math.max(96,Math.floor(((Ee?de:P)-W.parentElement.offsetHeight)/ae))+"px"),f.style.width=me+"px",f.style.maxHeight=Math.max(0,Ee?de:P)+"px";const mt=(!D||D.scale===1)&&CSS.supports("left","anchor(--pacom-space-trigger left)");f.style.left=mt?`clamp(8px, anchor(--pacom-space-trigger left), calc(100vw - ${we+8}px))`:se+"px",f.style.top=(Ee?F.top-6-f.offsetHeight:F.bottom+6)+"px";const tt=new Set(Array.from(O.children).filter(rt=>rt.getClientRects().length).map(rt=>rt.dataset.panePath));O.querySelectorAll("[aria-expanded]").forEach(rt=>{rt.setAttribute("aria-expanded",String(tt.has(rt.dataset.globalSpacePick)))})}function ie(F=O){return[...F.querySelectorAll(".pacom-space-pop-item")].filter(D=>D.getClientRects().length)}function ce(F,D=!1,te=!0){if(!F||(O.querySelectorAll('.pacom-space-pop-item[tabindex="0"]').forEach(M=>{M.tabIndex=-1}),F.tabIndex=0,D&&F.focus({preventScroll:!0}),!te))return;const je=F.closest(".pacom-space-pop-col"),U=F.getBoundingClientRect(),et=je.getBoundingClientRect();U.top<et.top?je.scrollTop+=U.top-et.top:U.bottom>et.bottom&&(je.scrollTop+=U.bottom-et.bottom)}function K(){for(const F of O.querySelectorAll(".pacom-space-pop-col")){const D=r.get(F.dataset.panePath??"results");D!==void 0&&(F.scrollTop=D)}}function Ce(F=!1,D){x(f);const te=document.activeElement,je=te?.closest("[data-global-space-pick]"),U=O.contains(te),et=document.createElement("template");et.innerHTML=Dr(e,t);const M=Array.from(et.content.children);for(const[se,Ie]of M.entries()){const N=O.children[se];N?N.dataset.panePath!==Ie.dataset.panePath||N.dataset.query!==Ie.dataset.query?N.replaceWith(Ie):N.toggleAttribute("data-shown",Ie.hasAttribute("data-shown")):O.append(Ie)}for(;O.children.length>M.length;)O.lastElementChild.remove();for(const se of O.querySelectorAll("[data-global-space-pick]")){const Ie=se.dataset.globalSpacePick===e.selected.key;se.setAttribute("aria-current",String(Ie)),se.closest(".pacom-space-choice").classList.toggle("is-active",Ie)}T.hidden=!t.query,re(),K();const V=ie(),J=D&&V.find(se=>se.dataset.globalSpacePick===D)||F&&V.find(se=>se.closest("[data-shown]"))||V.find(se=>se===je)||V.find(se=>se.getAttribute("aria-current")==="true")||V[0],we=F||U&&!O.contains(document.activeElement);ce(J,we,we)}function Re(F,D,te){const je=e.children.has(F.key);if(!je&&te!=="hover")return;const U=!!D.closest("[data-search-results]"),et=te==="confirm"?void 0:U?je?F.key:void 0:t.searchRoot;let M=t.project,V=t.building,J=t.column;if(F.level==="project"||F.level==="all")M=je?F.key:"",(te!=="hover"||M!==t.project||et!==t.searchRoot)&&(V="",J=je?"building":"project");else if(F.level==="building")M=F.parent,V=je?F.key:"",J=je?"floor":"building";else if(U&&te==="hover")M="",V="",J="project";else return;te==="hover"&&M===t.project&&V===t.building&&J===t.column&&et===t.searchRoot||(te==="confirm"&&(W.value=t.query=""),Object.assign(t,{project:M,building:V,column:J,searchRoot:et}),Ce(te!=="hover",te==="confirm"?F.key:void 0))}function X(F){const D=e.byKey.get(F.dataset.globalSpacePick);if(!D)return;const te=e.spaceTargets.get(D.key);if(te){!te.floorId&&e.children.has(D.key)?Re(D,F,"confirm"):(z(!0),b.onProjectSpace?.(te.id,te.floorId));return}if(e.children.has(D.key)){const je=e.selected.key!==D.key||ia(dn())!==D.key;e.selected=D,Re(D,F,"confirm"),je&&$(D)}else n=!0,z(!0),$(D)}function q(F){const D=F==="project"?t.project:t.building;D===t.searchRoot&&(t.searchRoot=void 0),t.column=F,t.building="",F==="project"&&(t.project=""),Ce(!0,D)}let G,ee;function $e(){clearTimeout(ee),G=void 0}if(f.addEventListener("pointermove",F=>{if(F.pointerType!=="mouse"||F.buttons||g)return;l||(l=!0,!B.matches&&f.hasAttribute("data-narrow")&&re());const D=F.target.closest("[data-global-space-pick]")??void 0;D!==G&&($e(),D&&(G=D,ee=setTimeout(()=>{const te=e.byKey.get(D.dataset.globalSpacePick);!ne.aborted&&D.isConnected&&D.matches(":hover")&&te&&Re(te,D,"hover")},120)))}),f.addEventListener("pointerleave",$e),f.addEventListener("pointerdown",$e),ne.addEventListener("abort",$e,{once:!0}),f.showPopover?.(),re(),ne.aborted)return;const Be=ie();if(ce(Be.find(F=>F.getAttribute("aria-current")==="true")??Be[0]),K(),h){const F=f.querySelector(h);F?.matches(".pacom-space-pop-item")&&F.getClientRects().length?ce(F,!0):(F?.getClientRects().length?F:W).focus({preventScroll:!0})}p&&W.setSelectionRange(...p);function Ke(){!g&&t.query!==W.value&&($e(),t={...Ei(e),query:W.value},Ce())}W.addEventListener("compositionstart",()=>{g=!0}),W.addEventListener("compositionend",()=>{oe(),Ke()}),W.addEventListener("input",Ke),f.addEventListener("click",F=>{F.stopPropagation();const D=F.target.closest("button");if(!D)return;if(D.hasAttribute("data-close-space"))return z(!0);if(D.hasAttribute("data-clear-space-search")){W.value="",Ke(),W.focus();return}const te=D.dataset.spaceBack;if(te==="project"||te==="building")return q(te);D.hasAttribute("data-global-space-pick")&&X(D)}),f.addEventListener("keydown",F=>{if($e(),F.isComposing||g||F.keyCode===229)return;if(["Tab","ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Home","End"].includes(F.key)&&(s=!0,f.setAttribute("data-keyboard-focus","")),F.key==="Escape"||F.key==="Tab"&&F.shiftKey&&F.target===W){F.preventDefault(),F.stopPropagation(),z(!0);return}const D=F.target;if(D===W){if(F.key==="Enter"&&t.query.trim()){const J=ie(O.querySelector("[data-search-results]")??O);J.length===1&&(F.preventDefault(),X(J[0]));return}if(F.key!=="ArrowDown"&&F.key!=="ArrowUp")return}const te=D.closest(".pacom-space-choice")?.querySelector("[data-global-space-pick]"),je=D.closest(".pacom-space-pop-col");if(F.key==="ArrowRight"&&te){const J=e.byKey.get(te.dataset.globalSpacePick);J&&e.children.has(J.key)&&(F.preventDefault(),Re(J,te,"right"));return}if(F.key==="ArrowLeft"&&je&&!je.hasAttribute("data-search-results")){const J=je.dataset.spaceColumn==="floor"?"building":je.dataset.spaceColumn==="building"?"project":void 0;J&&(F.preventDefault(),q(J));return}if(!["ArrowDown","ArrowUp","Home","End"].includes(F.key))return;const U=ie(je??O);if(!U.length)return;F.preventDefault();const et=te?U.indexOf(te):-1,M=U.length-1,V=F.key==="Home"?0:F.key==="End"?M:F.key==="ArrowDown"?Math.min(M,et+1):et<0?M:Math.max(0,et-1);ce(U[V],!0)});const fe=F=>{F.target instanceof Node&&!f.contains(F.target)&&!y.contains(F.target)&&z()};document.addEventListener("focusin",fe,{signal:ne}),document.addEventListener("pointerdown",fe,{capture:!0,signal:ne});const be=()=>{if(re(),!ne.aborted&&!ie().some(F=>F.tabIndex===0)){const F=ie();ce(F.find(D=>D.getAttribute("aria-current")==="true")??F[0],!!O.contains(document.activeElement))}};window.addEventListener("resize",be,{signal:ne}),document.addEventListener("transitionend",F=>{!f.contains(F.target)&&["width","padding","padding-left","margin-left","grid-template-columns","transform"].includes(F.propertyName)&&be()},{capture:!0,signal:ne}),window.visualViewport?.addEventListener("resize",be,{signal:ne}),window.visualViewport?.addEventListener("scroll",re,{signal:ne}),document.addEventListener("scroll",F=>{f.contains(F.target)||re()},{capture:!0,signal:ne});const De=new IntersectionObserver(F=>{F.some(D=>!D.isIntersecting)&&z()});De.observe(y);const Me=new MutationObserver(()=>{f.isConnected||m?.abort()});Me.observe(E.ownerDocument.body,{childList:!0,subtree:!0}),ne.addEventListener("abort",()=>{Me.disconnect(),De.disconnect()},{once:!0})}}}function hd(e){const t=new Map,a=2e3,n=()=>t.clear(),s=(i,c)=>{const u=t.get(i);if(u&&u.expiresAt>Date.now())return u.promise;const h={promise:c(),expiresAt:1/0};return t.set(i,h),h.promise.then(()=>{h.expiresAt=Date.now()+a},()=>{t.get(i)===h&&t.delete(i)}),h.promise};return{adapter:new Proxy(e,{get(i,c,u){if(c==="subscribeFloorEvents")return(p,r,m,g)=>i.subscribeFloorEvents(p,j=>((j.type==="telemetry.updated"||j.type==="device.connectivity")&&t.delete(`getFloorDevices:${p}`),j.type==="alarm.changed"&&(t.delete(`listAlarms:${p}`),t.delete(`listWorkOrders:${p}`)),r(j)),()=>{t.delete(`getFloorDevices:${p}`),t.delete(`listAlarms:${p}`),t.delete(`listWorkOrders:${p}`),m?.()},g);if(c==="getSpatialTree")return()=>s("getSpatialTree",()=>i.getSpatialTree());if(c==="getFloorDevices")return p=>s(`getFloorDevices:${p}`,()=>i.getFloorDevices(p));if(c==="listAlarms")return p=>s(`listAlarms:${p}`,()=>i.listAlarms(p));if(c==="listWorkOrders")return p=>s(`listWorkOrders:${p}`,()=>i.listWorkOrders(p));const h=Reflect.get(i,c,u);if(typeof h=="function"){const p=String(c),r=p.startsWith("get")||p.startsWith("list")||p.startsWith("subscribe")||p.startsWith("preview");return(...m)=>{r||n();const g=h.apply(i,m);return!r&&g instanceof Promise?g.finally(n):g}}return h}}),clear:n}}const Xo=new WeakMap;function Ns(e,t){const a=document.activeElement,n=a&&Xo.get(a);return!n||!e.contains(a)?!1:(n.redraw=t,!0)}function Pr(e){const t=Xo.get(e);Xo.delete(e),t?.redraw&&queueMicrotask(()=>{e.isConnected&&t.redraw?.()})}function yd(e){if(e){e.addEventListener("pointerdown",()=>{Xo.set(e,{})});for(const t of["pointerup","pointercancel","lostpointercapture","blur"])e.addEventListener(t,()=>{setTimeout(()=>Pr(e),0)})}}function ln(e,t){if(!e)return;let a=!1,n;const s=l=>{a||l.isComposing||n===e.value||(n=e.value,t(l))};e.addEventListener("compositionstart",()=>{a=!0,Xo.set(e,{})}),e.addEventListener("compositionend",l=>{a=!1,Pr(e),s(l)}),e.addEventListener("input",s)}const Tr=".pacom-tabs, .au-mode-seg, .dep-rail-list, .pacom-dock-modes",$d=[[0,0],[40,.0859],[50,.1482],[60,.2198],[70,.3395],[80,.4408],[90,.5707],[100,.6652],[110,.7499],[120,.7996],[140,.872],[160,.9095],[180,.9364],[220,.9684],[280,.9916],[365,1]],Ol=365,wd=':scope > button:is([aria-selected="true"],[aria-pressed="true"])';function Br(e,t){const a=e.getBoundingClientRect(),n=t.getBoundingClientRect();return{x:a.left-n.left+t.scrollLeft,y:a.top-n.top+t.scrollTop,width:a.width,height:a.height}}function Hs(e){return e.id||JSON.stringify(e.dataset)}function sl(e){const t=new Map;for(const a of e.querySelectorAll(Tr)){const n=a.getAttribute("aria-label"),s=a.querySelector(":scope > button > .pacom-pill-surface");if(!n||!s)continue;const l=document.activeElement;t.set(n,{surface:s,button:Hs(s.parentElement),bounds:Br(s,a),focused:l instanceof HTMLButtonElement&&l.parentElement===a?Hs(l):void 0,scrollLeft:a.scrollLeft})}return t}function $o(e,t=sl(e)){for(const a of e.querySelectorAll(Tr)){const n=a.querySelector(wd);if(!n)continue;const s=t.get(a.getAttribute("aria-label")??""),l=s?.surface??document.createElement("span");if(l.className="pacom-pill-surface",l.setAttribute("aria-hidden","true"),l.parentElement!==n&&n.prepend(l),s&&a.getAttribute("role")==="group"&&(a.scrollLeft=s.scrollLeft,s.focused&&[...a.querySelectorAll(":scope > button")].find(g=>Hs(g)===s.focused)?.focus({preventScroll:!0})),!s||s.button===Hs(n))continue;l.getAnimations?.().forEach(m=>m.cancel());const i=s.bounds,c=Br(l,a);if(!i.width||!c.width||!l.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches)continue;const u=i.x-c.x,h=i.y-c.y,p=c.width-i.width-u,r=c.height-i.height-h;l.animate($d.map(([m,g])=>({offset:m/Ol,left:u*(1-g)+"px",right:p*(1-g)+"px",top:h*(1-g)+"px",bottom:r*(1-g)+"px"})),{duration:Ol,composite:"add"})}}typeof customElements<"u"&&!customElements.get("pacom-workspace-body")&&customElements.define("pacom-workspace-body",class extends HTMLElement{resize;frame=0;wide=[];main;connectedCallback(){const e=this.querySelector("main");if(!e||typeof ResizeObserver>"u")return;this.main=e;const t=[...e.querySelectorAll(".pacom-table-wrap > table.pacom-table")].filter(n=>n.tHead);if(!t.length)return;const a=()=>{this.wide=[];for(const n of t){const s=n.parentElement,l=n.getBoundingClientRect().width>s.clientWidth+.5;if(s.dataset.tableWidth=l?"wide":"fit",l){const i=n.closest(".pacom-subnav-main"),c=i&&getComputedStyle(i).overflowY==="auto"?i:e;this.wide.push({table:n,pane:c})}else n.tHead.style.removeProperty("--table-head-shift")}this.positionHeads()};this.resize=new ResizeObserver(a);for(const n of t)this.resize.observe(n),this.resize.observe(n.parentElement);this.resize.observe(e),a(),e.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0})}positionHeads(){const e=this.main.getBoundingClientRect().top+this.main.clientTop;for(const{table:t,pane:a}of this.wide){const n=t.getBoundingClientRect(),s=t.tHead,l=Math.max(e,a.getBoundingClientRect().top+a.clientTop),i=Math.max(0,Math.min(l-n.top,n.height-s.offsetHeight));s.style.setProperty("--table-head-shift",i+"px")}}onScroll=e=>{this.frame||!this.wide.length||e.target!==this.main&&!this.wide.some(({pane:t})=>t===e.target)||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.positionHeads()}))};disconnectedCallback(){this.resize?.disconnect(),this.main?.removeEventListener("scroll",this.onScroll,!0),cancelAnimationFrame(this.frame)}});const Nl=".pacom-home-directory-body, .pacom-subnav-main, .pacom-subnav-layout .pacom-left-pane > .pacom-list, .pacom-table-wrap";function Hl(e){if(e.dataset.scrollPane)return e.dataset.scrollPane;const t=e.querySelector(":scope > table > thead");return t?"table:"+t.textContent?.trim():e.className}function Sd(e,t){if(!e||e.dataset.scrollKey!==t)return;const a=e.scrollTop,n=new Map;for(const s of e.querySelectorAll(Nl))(s.scrollLeft||s.scrollTop)&&n.set(Hl(s),{top:s.scrollTop,left:s.scrollLeft});return s=>{for(const l of s.querySelectorAll(Nl)){const i=n.get(Hl(l));i&&l.scrollTo(i)}s.scrollTop=a}}const Ra={home:"首页",analysis:"数据分析",alarms:"告警工单",scenes:"场景",settings:"运行设置",deployment:"系统部署",account:"机构与账户"};function Wa(e,t,a){const n=Ra[t],s=JSON.stringify(a.scrollContext??[]),l=Sd(e.querySelector(`#${t}-content`),s),i=e.querySelector(`#${t}-content`)?sl(e):new Map,c=document.activeElement,u=c?.closest('[role="tablist"]'),h=u&&e.contains(u)?{label:u.getAttribute("aria-label"),index:[...u.querySelectorAll(Rr)].indexOf(c)}:void 0,p=c?.closest(".pacom-unified-rail button[aria-current]")&&e.contains(c),r=t==="deployment"?"部署正文":n+"正文";e.innerHTML=`
    <div class="pacom-shell pacom-workspace${t==="deployment"?" dep-workspace-shell":""}">
      <div class="pacom-unified-sheet ${a.menu?"pacom-sheet-with-menu":"pacom-sheet-page"}">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <h1 class="pacom-title">${n}</h1>
            <div class="pacom-header-meta">${a.status??""}</div>
          </div>
        </header>
        ${a.menu?`<div class="pacom-workspace-menu-frame">${a.menu}</div>`:""}
        <pacom-workspace-body class="pacom-workspace-bounds">
          <main id="${t}-content" class="pacom-workspace-content" tabindex="-1" aria-label="${r}">
            ${a.menu?a.body:`<div class="pacom-page-layout">${a.body}</div>`}
          </main>
        </pacom-workspace-body>
        ${a.dock??""}
      </div>
    </div>
    ${a.dialogs??""}`;const m=e.querySelector(`#${t}-content`);m&&(m.dataset.scrollKey=s,l?.(m)),xd(e,h),$o(e,i);const g=e.querySelector(".pacom-unified-rail"),j=g?.querySelector('[aria-current="true"]');g?.addEventListener("focusin",x=>{x.target instanceof HTMLElement&&Us(g,x.target,!0)}),g&&j&&(p&&j.focus({preventScroll:!0}),Us(g,j,!0)),e.querySelector(".pacom-header-meta")?.dispatchEvent(new Event("pacom-workspace-header",{bubbles:!0}))}function Us(e,t,a=!1){const n=e.scrollWidth>e.clientWidth,s=a&&e.scrollHeight>e.clientHeight;if(!n&&!s)return;const l=e.getBoundingClientRect(),i=t.getBoundingClientRect(),c=a?parseFloat(getComputedStyle(e).paddingLeft):0,u=(h,p,r,m)=>h<r?h-r:Math.max(0,p-m);if(n){const h=l.left+e.clientLeft;e.scrollLeft+=u(i.left,i.right,h+c,h+e.clientWidth-c)}if(s){const h=l.top+e.clientTop;e.scrollTop+=u(i.top,i.bottom,h+c,h+e.clientHeight-c)}}const Rr='button[role="tab"]:not(:disabled)';function xd(e,t){for(const a of e.querySelectorAll('[role="tablist"]')){const n=[...a.querySelectorAll(Rr)],s=u=>n.forEach(h=>{h.tabIndex=h===u?0:-1}),l=n.find(u=>u.getAttribute("aria-selected")==="true")??n[0],i=t&&t.index>=0&&t.label===a.getAttribute("aria-label"),c=i&&n[t.index]||l;s(c),c&&(i&&c.focus({preventScroll:!0}),Us(a,c)),a.addEventListener("focusout",u=>{(!(u.relatedTarget instanceof Node)||!a.contains(u.relatedTarget))&&s(n.find(h=>h.getAttribute("aria-selected")==="true")??l)}),a.addEventListener("keydown",u=>{const h=n.indexOf(u.target);if(h<0||u.altKey||u.ctrlKey||u.metaKey)return;let p;switch(u.key){case"ArrowLeft":p=(h+n.length-1)%n.length;break;case"ArrowRight":p=(h+1)%n.length;break;case"Home":p=0;break;case"End":p=n.length-1;break;default:return}u.preventDefault(),s(n[p]);const r=n[p];r&&(r.focus({preventScroll:!0}),Us(a,r))})}}const Li=["org_admin","project_admin","operator","space_user"],kd=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function St(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Ci(e){return e?e.slice(0,16).replace("T"," "):"—"}function ks(e){return e==="deployment"?"系统部署":"运行设置"}async function jd(e,t,a,n,s){const l=a.scope.canManageMembers,i=a.scope.canGrantOverride,c=a.scope.canViewAuditLogs,u=i||a.role==="operator",h=a.scope.deploymentAccess==="project-directory",p=!h&&a.role!=="space_user";let r="profile";const m=t.mode==="live";let g=[],j=[],x=[],E={state:"loaded"},b={state:"loaded"},y={state:"loaded"};function $(Me,F){const{status:D,detail:te}=Fa(Me);return D==="forbidden"?{state:"forbidden",message:`无权查看${F}（403）`}:{state:"error",message:`${F}加载失败：${te}`}}let f="",W="all",O="all",ne="all",oe=!1,z=!1,T="",ae=a.displayName,B=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"空间用户",re=m?"":"138-0013-8072",ie="",ce="";const K={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function Ce(Me){const[F,D,te,je]=await Promise.allSettled([Me?t.getSession():Promise.resolve(null),p?t.listOrgMembers():Promise.resolve([]),u?t.listOverrides():Promise.resolve([]),c?t.listAuditLogs():Promise.resolve([])]);D.status==="fulfilled"?(g=D.value,E={state:"loaded"}):(g=[],E=$(D.reason,"成员列表")),te.status==="fulfilled"?(j=te.value,b={state:"loaded"}):(j=[],b=$(te.reason,"限时提权记录")),je.status==="fulfilled"?(x=je.value,y={state:"loaded"}):(x=[],y=$(je.reason,"审计日志")),Me&&F.status==="fulfilled"&&F.value&&(a=F.value,n(F.value))}async function Re(){await Ce(!0),be()}await Ce(!1);function X(){const Me=["profile"];return p&&Me.push("members","roles"),u&&Me.push("overrides"),c&&Me.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${Me.map(F=>{const D=K[F],te=F==="overrides"?j.filter(je=>je.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${r===F}" data-anav="${F}">
                  ${Le(D.icon,16)}
                  <span>${D.label}</span>
                  ${te>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${te}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function q(){return r==="members"&&l?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':r==="overrides"&&i?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':r==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function G(){const Me=a.scope.activeOverrides.filter(D=>D.status==="active"),F=Ft(a.scope)?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${(a.scope.allowedZoneIds??[]).length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ 可见楼宇数量 ${a.scope.allowedBuildingIds.length} ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${St(a.roleLabel)}</span>
        </div>
        ${m?`<div class="pacom-settings-card" data-role="profile-readonly">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与账号编号</span>
                    <span class="pacom-setting-desc">账号编号：${St(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control">
                    <span style="font-weight:500;">${St(a.displayName)}</span>
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">所属机构与资料维护</span>
                    <span class="pacom-setting-desc">个人联系信息由所属机构账号中心统一维护，此处仅作只读核对。</span>
                  </div>
                  <span class="pacom-badge pacom-badge--neutral">${St(a.orgName??"暂无机构信息")}</span>
                </div>
              </div>`:`<form class="pacom-settings-card" data-role="profile-form">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与职务</span>
                    <span class="pacom-setting-desc">账号编号：${St(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control" style="flex-wrap:wrap;">
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${St(ae)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${St(B)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${St(re)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${St(F)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${St(h?"按云平台授权查看项目和空间目录。":Bl[a.role])}</span>
            </div>
            <span class="pacom-badge pacom-badge--online">${St(a.roleLabel)}</span>
          </div>
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">当前写权限状态</span>
              <span class="pacom-setting-desc">写权限独立授予，绝不隐含在只读访问中</span>
            </div>
            <div class="pacom-setting-control" style="flex-wrap:wrap;">
              <span class="pacom-badge ${a.scope.canControlDevices?"pacom-badge--online":"pacom-badge--neutral"}">设备控制：${a.scope.canControlDevices?"允许":"无"}</span>
              ${h?`<span class="pacom-badge pacom-badge--neutral">项目资料：${a.scope.projectProfileWriteIds?.length?"可编辑 "+a.scope.projectProfileWriteIds.length+" 个项目的名称与说明":"只读"}</span>`:a.role==="space_user"?'<span class="pacom-badge pacom-badge--neutral">配置与管理模块：不可见</span>':`<span class="pacom-badge ${a.scope.canEditSettings?"pacom-badge--online":"pacom-badge--warning"}">运行设置：${a.scope.canEditSettings?"可改":"只读"}</span>
                     <span class="pacom-badge ${a.scope.canEditDeployment?"pacom-badge--online":"pacom-badge--warning"}">系统部署：${a.scope.canEditDeployment?"可改":"只读"}</span>`}
            </div>
          </div>
          ${Me.length>0?Me.map(D=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${St(ks(D.module))}（${D.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${St(D.approvedBy)} ｜ 到期时间：${St(Ci(D.expiresAt))} ｜ 事由：${St(D.reason)}</span>
                      </div>
                      <span class="pacom-badge pacom-badge--accent">生效中</span>
                    </div>`).join(""):""}
        </div>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">会话安全</h2>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">退出当前账号</span>
              <span class="pacom-setting-desc">退出后清除当前登录会话并返回登录页</span>
            </div>
            <div class="pacom-setting-control">
              <button type="button" class="pacom-btn pacom-btn--danger" data-role="logout-btn">退出登录</button>
            </div>
          </div>
        </div>
      </section>
    `}function ee(){if(E.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${St(E.message??"成员列表加载失败")}</div>`;const Me=f.trim().toLowerCase(),F=g.filter(D=>W!=="all"&&D.role!==W?!1:Me?`${D.displayName} ${D.email} ${D.roleLabel} ${D.scopeSummary}`.toLowerCase().includes(Me):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${St(f)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${W==="all"?"selected":""}>全部角色（${g.length}）</option>
            ${Li.map(D=>`<option value="${D}" ${W===D?"selected":""}>${St(Do[D])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${F.length} / ${g.length} 人</span>
      </div>

      <div class="pacom-table-card">
        <div class="pacom-table-wrap">
          <table class="pacom-table">
            <thead>
              <tr>
                <th>成员</th>
                <th>角色</th>
                <th>空间授权范围</th>
                <th>状态</th>
              </tr>
            </thead>
            <tbody>
              ${F.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':F.map(D=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${St(D.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${St(D.displayName)}</div>
                                ${l?`<div class="pacom-row-sub">${St(D.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${D.role==="org_admin"||D.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${St(D.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${St(D.scopeSummary)}</span></td>
                          <td>
                            <span class="pacom-badge ${D.status==="active"?"pacom-badge--online":"pacom-badge--neutral"}">
                              ${D.status==="active"?"正常":D.status==="invited"?"邀请中":"已停用"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function $e(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${Li.map(Me=>{const F=E.state==="loaded"?g.filter(D=>D.role===Me).length+" 人":E.state==="forbidden"?"无权查看人数":"人数读取失败";return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${St(Do[Me])}</span>
                  <span class="pacom-setting-desc">${St(Bl[Me])}</span>
                </div>
                <span class="pacom-badge pacom-badge--neutral">${F}</span>
              </div>`}).join("")}
        </div>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">模块可见性与操作权限矩阵</h2>
          <span class="pacom-row-sub">写权限必须显式授予，绝不隐含在只读权限中</span>
        </div>
        <div class="pacom-table-card">
          <div class="pacom-table-wrap">
            <table class="pacom-table">
              <thead>
                <tr>
                  <th>功能模块</th>
                  <th>机构管理员</th>
                  <th>项目管理员</th>
                  <th>运营人员</th>
                  <th>空间用户</th>
                </tr>
              </thead>
              <tbody>
                ${kd.map(Me=>`
                  <tr>
                    <td><strong style="font-weight:450;">${St(Me.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${Me.org_admin.tone}">${St(Me.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Me.project_admin.tone}">${St(Me.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Me.operator.tone}">${St(Me.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Me.space_user.tone}">${St(Me.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Be(){return b.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${St(b.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${j.filter(F=>F.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
          <span class="pacom-kpi-delta">到期自动收回，无需人工盯守</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">可选有效期窗口</span>
          <div class="pacom-kpi-value">2 / 8 / 24<span class="pacom-kpi-unit">小时</span></div>
          <span class="pacom-kpi-delta">严格遵循 IEC 62443-3-3 SR 2.1 RE 3</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">累计审批记录</span>
          <div class="pacom-kpi-value">${j.length}<span class="pacom-kpi-unit">条</span></div>
          <span class="pacom-kpi-delta">每条审批与收回同步写入审计日志</span>
        </div>
      </div>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">限时提权审批记录</h2>
          <span class="pacom-row-sub">${i?"可为运营人员开启「系统部署」或「运行设置」限时修改权":"展示管理员为你授予的临时提权记录"}</span>
        </div>
        <div class="pacom-table-card">
          <div class="pacom-table-wrap">
            <table class="pacom-table">
              <thead>
                <tr>
                  <th>运营人员</th>
                  <th>提权模块</th>
                  <th>有效期与到期时间</th>
                  <th>审批人与事由</th>
                  <th>状态</th>
                  ${i?'<th style="text-align:right;">操作</th>':""}
                </tr>
              </thead>
              <tbody>
                ${j.length===0?`<tr><td colspan="${i?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${i?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:j.map(F=>`
                          <tr>
                            <td><strong style="font-weight:450;">${St(F.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${St(ks(F.module))}</span></td>
                            <td>
                              <div>${F.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${St(Ci(F.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${St(F.approvedBy)}</div>
                              <div class="pacom-row-sub">${St(F.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${F.status==="active"?"pacom-badge--online":F.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${F.status==="active"?"生效中":F.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${i?`<td style="text-align:right;">
                                    ${F.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${St(F.id)}">提前收回</button>`:`<span class="pacom-row-sub">${F.revokedBy?`${St(F.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Ke(){if(y.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${St(y.message??"审计日志加载失败")}</div>`;const Me=x.filter(F=>{if(O==="success"&&F.result!=="success"||O==="denied"&&F.result==="success")return!1;if(ne!=="all"){const D=`${F.action} ${F.target}`.toLowerCase();if(ne==="control"&&!D.includes("control")&&!D.includes("scene")||ne==="alarm"&&!D.includes("alarm")&&!D.includes("work")||ne==="deploy"&&!D.includes("deploy")&&!D.includes("plan")&&!D.includes("hardware")&&!D.includes("project")&&!D.includes("building")&&!D.includes("floor")&&!D.includes("zone")||ne==="settings"&&!D.includes("settings")||ne==="override"&&!D.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${ne==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${ne==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${ne==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${ne==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${ne==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${ne==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${O==="all"}" data-audit-filter="all">全部（${x.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${O==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${O==="denied"}" data-audit-filter="denied">已拦截</button>
          </div>
        </div>
        <span class="pacom-row-sub">共 ${Me.length} 条只读记录</span>
      </div>

      <div class="pacom-table-card">
        <div class="pacom-table-wrap">
          <table class="pacom-table">
            <thead>
              <tr>
                <th>操作行为</th>
                <th>目标对象</th>
                <th>操作人与角色</th>
                <th>时间</th>
                <th style="text-align:right;">结果</th>
              </tr>
            </thead>
            <tbody>
              ${Me.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':Me.map(F=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${St(F.action)}</div>
                            ${F.detail?`<div class="pacom-row-sub">${St(F.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${St(F.target)}</code></td>
                          <td>
                            <div>${St(F.actor)}</div>
                            <div class="pacom-row-sub">${St(Do[F.role]??F.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${St(Ci(F.at))}</span></td>
                          <td style="text-align:right;">
                            <span class="pacom-badge ${F.result==="success"?"pacom-badge--online":"pacom-badge--critical"}">
                              ${F.result==="success"?"成功":"已拦截"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function fe(){const Me=[];if(oe&&l){const F=a.role==="org_admin"?Li:["project_admin","operator","space_user"];Me.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${T?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${St(T)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${F.map(D=>`<option value="${D}" ${D==="space_user"?"selected":""}>${St(Do[D])}</option>`).join("")}
                </select>
              </label>
              <span class="pacom-row-sub">成员接受邀请后将按所选角色与空间范围自动生效，禁止多人共用账号。</span>
            </div>
            <div class="dep-modal-foot">
              <span></span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm">发送邀请</button>
              </div>
            </div>
          </form>
        </div>`)}if(z&&i){const F=g.filter(D=>D.role==="operator");Me.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${T?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${St(T)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${F.length===0?'<option value="">暂无运营人员</option>':F.map(D=>`<option value="${St(D.userId)}">${St(D.displayName)}（${St(D.email)}）</option>`).join("")}
                </select>
              </label>
              <div class="dep-param-grid">
                <label class="dep-field">
                  <span class="dep-field-label">提权模块</span>
                  <select class="pacom-select" name="module">
                    <option value="deployment">系统部署（修改权限）</option>
                    <option value="settings">运行设置（修改权限）</option>
                  </select>
                </label>
                <label class="dep-field">
                  <span class="dep-field-label">有效期（到期自动收回）</span>
                  <select class="pacom-select" name="durationHours">
                    <option value="2">2 小时</option>
                    <option value="8" selected>8 小时</option>
                    <option value="24">24 小时</option>
                  </select>
                </label>
              </div>
              <label class="dep-field">
                <span class="dep-field-label">审批事由（必填，写入审计日志）</span>
                <input class="pacom-input" name="reason" placeholder="例如：某楼层新装照明回路调试与设备标记" required />
              </label>
            </div>
            <div class="dep-modal-foot">
              <span class="pacom-row-sub">审批人：${St(a.displayName)}</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${F.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return Me.join("")}function be(){const Me=K[r],F=q();Wa(e,"account",{scrollContext:[r],menu:X(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${St(a.roleLabel)}</span>`,dialogs:fe(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${F?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${Me.label}</h2>
                  <p class="pacom-unified-subtitle">${Me.subtitle}</p>
                </div>
                ${F?`<div class="pacom-unified-head-actions">${F}</div>`:""}
              </div>
              ${ie?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${St(ie)}</span></div>`:""}
              ${ce?`<div class="pacom-alert-banner">${St(ce)}</div>`:""}
              ${r==="profile"?G():r==="members"?ee():r==="roles"?$e():r==="overrides"?Be():Ke()}
            </div>
          </div>`}),De()}function De(){e.querySelectorAll("[data-anav]").forEach(F=>{F.addEventListener("click",()=>{r=F.dataset.anav??"profile",ie="",ce="",be()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",F=>{F.preventDefault();const D=new FormData(F.currentTarget);ae=String(D.get("displayName")??"").trim()||a.displayName,B=String(D.get("jobTitle")??"").trim()||B,re=String(D.get("phone")??"").trim()||re,ie=`已保存个人资料：${ae}（${B}）｜ ${re}`,be()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{s()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{oe=!0,z=!1,T="",be()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{z=!0,oe=!1,T="",be()}),e.querySelectorAll("[data-close-modals]").forEach(F=>{F.addEventListener("click",()=>{oe=!1,z=!1,T="",be()})}),e.querySelectorAll("[data-modal-scrim]").forEach(F=>{F.addEventListener("click",D=>{D.target===F&&(oe=!1,z=!1,T="",be())})});const Me=e.querySelector("[data-member-search]");ln(Me,F=>{const D=F.currentTarget,te=D.selectionStart??D.value.length;f=D.value,be();const je=e.querySelector("[data-member-search]");je&&(je.focus(),je.setSelectionRange(te,te))}),e.querySelector("[data-role-filter]")?.addEventListener("change",F=>{W=F.currentTarget.value,be()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async F=>{F.preventDefault(),T="",ce="";const D=F.currentTarget;if(D.inert)return;const te=new FormData(D);D.inert=!0;try{const je=await t.inviteOrgMember(String(te.get("email")??""),String(te.get("role")));oe=!1,T="",ie=`已向 ${je.email} 发送「${je.roleLabel}」邀请。`,await Re()}catch(je){if(T=je instanceof Error?je.message:String(je),D.isConnected){const U=D.querySelector('[data-role="account-modal-error"]'),et=U??document.createElement("div");et.className="pacom-alert-banner",et.setAttribute("role","alert"),et.setAttribute("data-role","account-modal-error"),et.textContent=T,U||D.querySelector(".dep-modal-body")?.prepend(et)}}finally{D.inert=!1,T&&D.isConnected&&D.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async F=>{F.preventDefault(),T="",ce="";const D=F.currentTarget;if(D.inert)return;const te=new FormData(D);D.inert=!0;try{const je=await t.grantOverride({targetUserId:String(te.get("targetUserId")??""),module:String(te.get("module")??"deployment"),durationHours:Number(te.get("durationHours")??8),reason:String(te.get("reason")??"")});z=!1,T="",ie=`已为「${je.targetUserName}」开启「${ks(je.module)}」${je.durationHours} 小时限时修改权，到期自动收回。`,await Re()}catch(je){if(T=je instanceof Error?je.message:String(je),D.isConnected){const U=D.querySelector('[data-role="account-modal-error"]'),et=U??document.createElement("div");et.className="pacom-alert-banner",et.setAttribute("role","alert"),et.setAttribute("data-role","account-modal-error"),et.textContent=T,U||D.querySelector(".dep-modal-body")?.prepend(et)}}finally{D.inert=!1,T&&D.isConnected&&D.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(F=>{F.addEventListener("click",async()=>{const D=F.dataset.revokeOverride;if(D){ce="";try{const te=await t.revokeOverride(D);ie=`已提前收回「${te.targetUserName}」的「${ks(te.module)}」限时修改权。`,await Re()}catch(te){ce=te instanceof Error?te.message:String(te),be()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(F=>{F.addEventListener("click",()=>{O=F.dataset.auditFilter??"all",be()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",F=>{ne=F.currentTarget.value??"all",be()})}be()}function il(e){return e.connectivity==="unknown"&&!e.hardwareBinding}function zr(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(a=>{const n=e.listStatusFilter;if((n==="online"||n==="offline")&&a.connectivity!==n||n==="waiting"&&!il(a)||n==="unverified"&&a.physicalInstalled||e.listCategoryFilter!=="all"&&a.category!==e.listCategoryFilter)return!1;const s=a.hardwareBinding;return[a.name,e.getZoneLabel(a.logicalZoneId),s?.protocol,s?.networkAddress,s?.portOrChannel].some(l=>l?.toLowerCase().includes(t))})}function Or(e,t,a){if(t.mode!==a||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const n=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(c=>[c.targetId,c])).size!==t.results.length||t.results.some(c=>!n.includes(c.targetId)||!Number.isFinite(Date.parse(c.recordedAt))||!["queued","confirmed","failed"].includes(c.status)))throw new Error("回执目标或时间无效");const l=t.results.filter(c=>c.status==="confirmed").length,i=t.results.filter(c=>c.status==="failed").length;return{confirmed:l,failed:i,waiting:n.length-l-i,total:n.length}}function Nr(e,t){const a=new Set(t.map(i=>i.id)),n=new Map;let s=0;for(const{matchedFloorId:i}of e)!i||!a.has(i)?s++:n.set(i,(n.get(i)??0)+1);const l=new Set([...n].filter(([,i])=>i>1).map(([i])=>i));return{ready:e.length>0&&!s&&!l.size&&e.every(i=>!i.file.type||i.file.type.startsWith("image/")),counts:n,duplicates:l,missing:s}}function po(e,t,a){return e.filter(n=>!a.allowedProjectIds.includes(n.projectId)||n.buildingId&&!a.allowedBuildingIds.includes(n.buildingId)||n.floorId&&!a.allowedFloorIds.includes(n.floorId)?!1:t.level==="all-projects"?!0:n.projectId!==t.projectId?!1:t.level==="project"?!0:n.buildingId===t.buildingId&&(t.level==="building"||n.floorId===t.floorId))}function Ws(e){return e.status==="degraded"||e.status==="disconnected"}function Id(e,t){if(!t)return e.name;const a=e.name.split(/\s+/),n=t.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===n||a[0]?.toUpperCase().endsWith(n)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):e.name}function mn(e,t,a=""){if(t?.level==="all-projects")return t;const n=t?.projectId??a,s=e.projects.find(l=>l.id===n)??e.projects.find(l=>l.id===a)??e.projects[0];if(!s)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const l=e.buildings.find(i=>i.id===t.buildingId&&i.projectId===t.projectId&&i.projectId===s.id);if(l)return t.level==="floor"&&e.floors.some(i=>i.id===t.floorId&&i.buildingId===l.id)?t:{level:"building",projectId:s.id,buildingId:l.id}}return{level:"project",projectId:s.id}}function Qs(e,t){return e.buildings.filter(a=>t.level==="all-projects"||a.projectId===t.projectId&&(t.level==="project"||a.id===t.buildingId))}function rn(e,t,a=!1){const n=e.floors.find(i=>i.id===t);if(!n)return"";const s=e.buildings.find(i=>i.id===n.buildingId),l=a&&e.projects.find(i=>i.id===s?.projectId);return[l&&l.name,s?.name,n.name].filter(Boolean).join(" / ")}const Tn={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},Ed={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}};function Ld(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function Cd(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function qi(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function qd(e,t,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),s=n.get("alarm"),l=n.get("wo"),i=a.scope.canManageAlarms;let c=Ua(await t.getSpatialTree(),a.scope);function u(te){return te.level==="floor"?c.floors.some(je=>je.id===te.floorId)?te:{level:"all-projects"}:te.level==="building"?c.buildings.some(je=>je.id===te.buildingId)?te:{level:"all-projects"}:te.level==="project"?c.projects.some(je=>je.id===te.projectId)?te:{level:"all-projects"}:{level:"all-projects"}}let h=u(dn());const p=c.floors.find(te=>te.id===n.get("floor")),r=c.buildings.find(te=>te.id===p?.buildingId);(s||l)&&p&&r&&(h={level:"floor",projectId:r.projectId,buildingId:r.id,floorId:p.id});const m=So();let g=!1,j=[],x=[],E=[],b=l?"workorders":"alarms",y="all",$="all",f="all",W=t.mode==="demo"?"impact":"time",O=!1,ne="",oe=s,z=l,T=null,ae=null,B="resolved";const re=new Set,ie=new Map,ce=new Map,K=new Set,Ce=new Map,Re=new Map;let X=0,q=!1,G="loaded",ee="loaded",$e=[],Be="",Ke="";function fe(te){if(te.level==="floor")return c.floors.some(je=>je.id===te.floorId)?[te.floorId]:[];if(te.level==="building")return c.buildings.some(je=>je.id===te.buildingId)?c.floors.filter(je=>je.buildingId===te.buildingId).map(je=>je.id):[];if(te.level==="project"){if(!c.projects.some(U=>U.id===te.projectId))return[];const je=new Set(c.buildings.filter(U=>U.projectId===te.projectId).map(U=>U.id));return c.floors.filter(U=>je.has(U.buildingId)).map(U=>U.id)}return c.floors.map(je=>je.id)}function be(te){const je=Re.get(te.id);if(je)return je;if(t.mode!=="demo")return{estCost:"",actualCost:"",cmmsNo:"",assigneeGroup:te.assigneeId??"",tasks:[],history:[]};const U=te.id.match(/(\d+)$/),et=`WO-2026-${U?U[1]:te.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,M={estCost:"¥ 450",actualCost:te.status==="closed"?"¥ 380":"--",cmmsNo:et,assigneeGroup:"暖通运维组",tasks:[{id:`${te.id}-t1`,label:"核查设备供电与现场指示灯状态",done:te.status!=="open"},{id:`${te.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:te.status==="resolved"||te.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:te.createdAt?te.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${et}）`}]};return Re.set(te.id,M),M}async function De(){const te=++X,je=fe(h);if(G="loaded",ee="loaded",$e=[],je.length===0){q=!1,j=[],x=[],E=[],re.clear(),D();return}const U=[],et=[],M=[],V=[];let J=0,we=0,se=0,Ie=0,N=0,A=0;for(let P=0;P<je.length;P+=4){const de=await Promise.all(je.slice(P,P+4).map(async Ee=>{const[mt,tt,rt]=await Promise.allSettled([t.listAlarms(Ee),t.listWorkOrders(Ee),t.getFloorDevices(Ee)]);return{fid:Ee,aRes:mt,wRes:tt,dRes:rt}}));if(te!==X)return;for(const{fid:Ee,aRes:mt,wRes:tt,dRes:rt}of de){const I=c.floors.find(ve=>ve.id===Ee),L=[(I?c.buildings.find(ve=>ve.id===I.buildingId):void 0)?.name,I?.name].filter(Boolean).join(" ")||Ee,Z=nl(Ee,a.scope,rt.status==="fulfilled"?rt.value:[],mt.status==="fulfilled"?mt.value:[],tt.status==="fulfilled"?tt.value:[]);if(Ft(a.scope,Ee)&&rt.status==="rejected"){const ve=Fa(rt.reason);ve.status==="forbidden"?(we++,N++):(se++,A++),V.push(`${L} 无法核实功能区的设备范围：${ve.detail}`);continue}if(mt.status==="fulfilled")J+=1,U.push(...Z.alarms);else{const ve=Fa(mt.reason);ve.status==="forbidden"?we+=1:se+=1,V.push(`${L} 告警：${ve.status==="forbidden"?"无权查看（403）":ve.detail}`)}if(tt.status==="fulfilled")Ie+=1,et.push(...Z.orders);else{const ve=Fa(tt.reason);ve.status==="forbidden"?N+=1:A+=1,V.push(`${L} 工单：${ve.status==="forbidden"?"无权查看（403）":ve.detail}`)}if(rt.status==="fulfilled")M.push(...ja(rt.value,Ee,a.scope));else{const ve=Fa(rt.reason);V.push(`${L} 设备资料：${ve.status==="forbidden"?"无权查看（403）":ve.detail}`)}}}if(te!==X)return;q=!1,j=U,x=et,E=M,$e=V,G=we+se===0?"loaded":J>0?"partial":se===0?"forbidden":"error",ee=N+A===0?"loaded":Ie>0?"partial":A===0?"forbidden":"error";const me=new Set(j.filter(P=>P.status==="active"&&!ie.has(P.id)).map(P=>P.id));for(const P of Array.from(re))me.has(P)||re.delete(P);x.forEach(P=>be(P)),D()}function Me(te){if(!te)return{name:"楼层通用",zone:"当前范围",dev:null};const je=E.find(M=>M.id===te)??null;if(!je)return{name:te,zone:"当前范围",dev:null};const U=je.logicalZoneId?c.zones.find(M=>M.id===je.logicalZoneId)?.name:void 0,et=c.floors.find(M=>M.id===je.floorId)?.name??"当前楼层";return{name:je.name,zone:U??et,dev:je}}async function F(te){const je=Me(te.deviceId).dev;if(!je){Ce.set(te.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${te.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),oe=te.id,D();return}if(je.connectivity==="offline"){Ce.set(te.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${je.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),oe=te.id,D();return}if(!t.runDeploymentDiagnostic||!a.scope.canEditDeployment){Ce.set(te.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),oe=te.id,D();return}try{if(K.has(te.id))return;K.add(te.id);const U=ce.get(te.id),et=U??{requestId:`ftt-alm-${te.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:je.projectId,floorId:je.floorId,objectId:je.id,deviceIds:[je.id]},M=U&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(U.requestId,U):await t.runDeploymentDiagnostic(et);if(Or(et,M,t.mode).waiting){ce.set(te.id,et),Ce.set(te.id,{verdict:"warning",summary:"诊断已受理，等待设备回读。",steps:["请求编号："+et.requestId]}),j.some(se=>se.id===te.id)&&D();return}ce.delete(te.id);const J=M.results.find(se=>se.targetId===je.id),we=J?.status==="confirmed";Ce.set(te.id,{verdict:we?"pass":"fail",summary:we?`自检通过（PASS）：「${je.name}」已收到网关诊断确认回执（${M.requestId}）。`:`自检未通过（FAIL）：「${je.name}」诊断状态 ${J?.status??"failed"}（${J?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${M.requestId}（模式：${M.mode}）`,`2. 设备回执状态：${J?.status??"failed"}${J?.message?` ｜ ${J.message}`:""}`]})}catch(U){Ce.set(te.id,{verdict:"fail",summary:`单机自检请求失败：${U instanceof Error?U.message:String(U)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}finally{K.delete(te.id)}j.some(U=>U.id===te.id)&&(oe=te.id,D())}function D(){if(g&&m.deferWhileComposing(D))return;const te=j.filter(N=>N.status==="active"&&!ie.has(N.id)),je=x.filter(N=>!be(N).cancelled&&(N.status==="open"||N.status==="assigned"||N.status==="in_progress")),U=new Set(j.filter(N=>N.status==="acknowledged").map(N=>N.id)).size,et=j.filter(N=>ie.has(N.id)).length,M=ne.trim().toLowerCase(),V=j.filter(N=>{const A=ie.has(N.id);if(y==="snoozed"){if(!A)return!1}else if(y==="active"){if(N.status!=="active"||A)return!1}else if(y==="acknowledged"){if(N.status!=="acknowledged")return!1}else if(A)return!1;if(f!=="all"&&N.severity!==f)return!1;if(!M)return!0;const me=Me(N.deviceId);return`${N.title} ${N.message} ${me.name} ${me.zone} ${N.deviceId}`.toLowerCase().includes(M)}),J=new Map;for(const N of V){const A=Me(N.deviceId),me=A.dev?.hardwareBinding?.gatewayId,P=me?E.find(tt=>tt.id===me&&tt.floorId===N.floorId):void 0,de=O?me?`gw:${N.projectId}:${N.floorId}:${me}`:`dev:${N.projectId}:${N.floorId}:${N.deviceId}`:N.id,Ee=me?`根因网关：${P?.name??me}`:`根因设备：${A.name}`,mt=J.get(de)??{rootLabel:Ee,items:[]};mt.items.push(N),J.set(de,mt)}const we=Array.from(J.values());W==="impact"&&we.sort((N,A)=>qi(A.items[0]).costYuan-qi(N.items[0]).costYuan);const se=x.filter(N=>{const A=be(N);if($==="cancelled"){if(!A.cancelled)return!1}else if(A.cancelled||$==="open"&&(N.status==="resolved"||N.status==="closed")||$==="resolved"&&N.status!=="resolved"||$==="closed"&&N.status!=="closed")return!1;if(!M)return!0;const me=Me(N.deviceId);return`${N.title} ${N.description} ${N.id} ${A.cmmsNo} ${me.name}`.toLowerCase().includes(M)});Wa(e,"alarms",{scrollContext:[b,h],body:`
          <div class="pacom-workspace-tools">
            ${m.render({placement:"content",tree:c,session:a,scope:h,alarmFloorIds:te.map(N=>N.floorId),isOpen:g})}
            <div class="pacom-workspace-actions">
              ${b==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${O}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${a.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${a.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${Le("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${b==="alarms"}" data-main-tab="alarms">实时告警${q?"":G==="loaded"?`（${j.length-et}）`:G==="partial"?`（${j.length-et}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${b==="workorders"}" data-main-tab="workorders">运维工单${q?"":ee==="loaded"?`（${x.length}）`:ee==="partial"?`（${x.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          ${q?'<p class="pacom-row-sub" role="status">正在读取所选范围…</p>':`<div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${b==="alarms"&&y==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${G==="forbidden"?"无权查看":G==="error"?"加载失败":`${te.length}<span class="pacom-kpi-unit">条${G==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${b==="workorders"&&$==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${ee==="forbidden"?"无权查看":ee==="error"?"加载失败":`${je.length}<span class="pacom-kpi-unit">单${ee==="partial"?"（统计不完整）":""}</span>`}</div>
              ${t.mode==="demo"?'<span class="pacom-kpi-delta">演示工单同步</span>':""}
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${b==="alarms"&&y==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已确认告警</span>
              <div class="pacom-kpi-value">${G==="loaded"||G==="partial"?`${U}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value">—</div>
              <span class="pacom-kpi-delta">暂无复发记录数据</span>
            </div>
          </div>

          ${Be?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(Be)}</span></div>`:""}
          ${$e.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${G==="partial"||ee==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${o($e.slice(0,3).join("；"))}${$e.length>3?` 等 ${$e.length} 项`:""}</div>`:""}
          ${Ke?`<div class="pacom-alert-banner">${o(Ke)}</div>`:""}

          ${b==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(240px,100%);">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${o(ne)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${f==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${f==="critical"?"selected":""}>严重</option>
                      <option value="major" ${f==="major"?"selected":""}>重要</option>
                      <option value="minor" ${f==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      ${t.mode==="demo"?`<option value="impact" ${W==="impact"?"selected":""}>按影响优先</option>`:""}
                      <option value="time" ${W==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-pressed="${y==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-pressed="${y==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-pressed="${y==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${y==="snoozed"}" data-status-pill="snoozed">已忽略（${et}）</button>`:""}
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${re.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${re.size}）</button>`:""}
                    <span class="pacom-row-sub">${G==="forbidden"?"无权查看":G==="error"?"加载失败":`共 ${we.length} 项${G==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${G==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':G==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':fe(h).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':we.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
                    <div class="pacom-table-wrap">
                      <table class="pacom-table">
                        <thead>
                          <tr>
                            <th style="width:36px;"></th>
                            <th>级别</th>
                            <th>告警事项</th>
                            <th>设备与空间</th>
                            <th>${t.mode==="demo"?"影响估算":"发生时间"}</th>
                            <th>持续时长</th>
                            <th>状态</th>
                            <th style="text-align:right;">操作</th>
                          </tr>
                        </thead>
                        <tbody>
                          ${we.map(N=>{const A=N.items[0],me=Ed[A.severity]??{label:A.severity,cls:"pacom-badge--neutral"},P=Me(A.deviceId),de=t.mode==="demo"?Cd(A):null,Ee=(Date.now()-Date.parse(A.triggeredAt))/6e4,mt=qi(A),tt=oe===A.id,rt=ie.get(A.id),I=!!rt,he=re.has(A.id),L=Ce.get(A.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${o(A.id)}" data-check-alarm="${o(A.id)}" ${he?"checked":""} ${!i||A.status!=="active"||I?"disabled":""} aria-label="选择 ${o(A.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${me.cls}">${o(me.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${o(A.title)}</span>
                                      ${O?`<span class="pacom-badge pacom-badge--accent">${o(N.rootLabel)}${N.items.length>1?` ｜ 影响 ${N.items.length} 项`:""}</span>`:""}
                                      ${L?`<span class="pacom-badge ${L.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${o(L.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${o(A.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${o(P.name)}</div>
                                    <div class="pacom-row-sub">${o(P.zone)}</div>
                                  </td>
                                  <td>
                                    ${t.mode==="demo"?`<div style="font-weight:500; color:var(--pacom-status-warning);">${o(mt.costLabel)}</div><div class="pacom-row-sub">${o(mt.comfortLabel)}</div>`:o(A.triggeredAt)}
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${de?o(de.duration):A.status!=="resolved"&&Number.isFinite(Ee)&&Ee>=0?`${Math.floor(Ee)} 分钟`:"暂无数据"}</div>
                                    ${de?`<div class="pacom-row-sub" style="color:${de.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${o(de.trend)}</div>`:""}
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${I?"pacom-badge--neutral":A.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${I?`忽略 ${o(rt?.duration)}`:A.status==="active"?"待处理":A.status==="resolved"?"已恢复":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${I?`<button class="pacom-btn" data-unsnooze="${o(A.id)}" ${i?"":"disabled"}>恢复监控</button>`:`
                                            ${A.status==="active"?`<button class="pacom-btn" data-mark-actioned="${o(A.id)}" ${i?"":"disabled"}>标记已处置</button>`:""}
                                            ${A.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${o(A.id)}" ${i?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${o(A.id)}">${tt?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${tt?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${o(Ld(A))}
                                            </div>
                                            ${rt?`<div class="pacom-info-banner">忽略周期：${o(rt.duration)} ｜ 原因备注：${o(rt.reason)}</div>`:""}
                                            ${L?`
                                                <div class="pacom-banner ${L.verdict==="pass"?"pacom-banner--ok":L.verdict==="fail"?"pacom-banner--critical":""}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${o(L.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${L.steps.map(Z=>`<span>${o(Z)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${o(A.id)}</code> ｜ 设备编号 <code>${o(A.deviceId)}</code> ｜ 关联工单 ${o(A.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:12px; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${o(A.id)}">${ce.has(A.id)?"刷新诊断回执":"单机自检（FTT）"}</button>
                                              ${t.mode==="demo"&&!I&&A.status==="active"?`<button class="pacom-btn" data-open-snooze="${o(A.id)}" ${i?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${o(A.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${o(A.deviceId)}" data-device-floor="${o(A.floorId)}">定位设备 →</button>
                                            </div>
                                            ${t.mode==="demo"&&T===A.id?`
                                                <form data-snooze-form="${o(A.id)}" style="display:flex; flex-direction:column; gap:6px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                                                  <div style="display:flex; gap:6px;">
                                                    <select class="pacom-select" name="duration" style="height:30px;">
                                                      <option value="24h">忽略 24 小时</option>
                                                      <option value="3d">忽略 3 天</option>
                                                      <option value="7d">忽略 7 天</option>
                                                    </select>
                                                    <input class="pacom-input" name="reason" style="height:30px;" placeholder="填写忽略原因" required />
                                                  </div>
                                                  <div style="display:flex; justify-content:flex-end; gap:6px;">
                                                    <button class="pacom-btn pacom-btn--ghost" type="button" data-cancel-snooze="1" style="height:28px;">取消</button>
                                                    <button class="pacom-btn pacom-btn--primary" type="submit" style="height:28px;" ${i?"":"disabled"}>确认忽略</button>
                                                  </div>
                                                </form>`:""}
                                          </div>
                                        </div>
                                      </td>
                                    </tr>`:""}`}).join("")}
                        </tbody>
                      </table>
                    </div>`}
              </section>`:`
              ${(()=>{const N=z?x.find(A=>A.id===z)??null:null;if(N){const A=Me(N.deviceId),me=be(N),P=!!(!i||me.cancelled||N.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${o(N.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${o(N.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${o(t.mode==="demo"?me.cmmsNo:N.id)}</span>
                        ${me.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${o(N.id)}" data-wo-status="${o(N.id)}" aria-label="更新工单状态" ${P?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(de=>`<option value="${de}" ${N.status===de?"selected":""}>${Tn[de]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${me.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${ae===N.id?`
                        <form data-close-wo-form="${o(N.id)}" class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${Tn[B]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div class="pacom-work-order-fields">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${o(me.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${o(me.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${o(me.actualCost==="--"?"":me.actualCost)}" />
                          </div>
                          <div style="display:flex; justify-content:flex-end; gap:8px;">
                            <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                            <button class="pacom-btn pacom-btn--primary" type="submit" ${i?"":"disabled"}>保存并更新状态</button>
                          </div>
                        </form>`:""}
                    ${t.mode==="live"?`<div class="pacom-card"><p>${o(N.description)}</p><div class="pacom-kv-grid">
                      <span>关联设备</span><span>${o(A.name)}</span><span>负责人</span><span>${o(N.assigneeId||"待分派")}</span>
                      <span>创建时间</span><span>${o(N.createdAt)}</span><span>更新时间</span><span>${o(N.updatedAt)}</span></div>
                      ${N.deviceId?`<button class="pacom-btn" data-locate-home="${o(N.deviceId)}" data-device-floor="${o(N.floorId)}">定位设备</button>`:""}</div>`:`<div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${o(N.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${me.tasks.map(de=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${o(de.id)}" data-wo-task="${o(N.id)}" data-task-id="${o(de.id)}" ${de.done?"checked":""} ${P?"disabled":""} />
                                    <span>${o(de.label)}</span>
                                  </span>
                                  ${de.unit?`<span class="pacom-row-sub">实测：${o(de.reading??"--")} ${o(de.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${me.history.map(de=>`<span>• <span class="pacom-row-sub">${o(de.at)}</span> — ${o(de.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong role="heading" aria-level="3" style="font-size:14px;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${o(N.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${o(me.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${o(A.name)}（${o(A.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${o(me.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${o(me.estCost)} / 实际 ${o(me.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${o(me.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${o(me.solution??"待完单填写")}</span>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                          <button class="pacom-btn" data-go-ts="${o(N.deviceId??"")}">查看时序 →</button>
                          <button class="pacom-btn" data-locate-home="${o(N.deviceId??"")}" data-device-floor="${o(N.floorId)}">定位设备 →</button>
                        </div>
                      </div>
                    </div>`}
                  </section>`}return`
                <section class="pacom-table-card">
                  <div class="pacom-table-toolbar">
                    <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(220px,100%);">
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${o(ne)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-pressed="${$==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-pressed="${$==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-pressed="${$==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-pressed="${$==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${$==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${se.length} 条工单</span>
                  </div>
                  ${se.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
                      <div class="pacom-table-wrap">
                        <table class="pacom-table">
                          <thead>
                            <tr>
                              <th>工单事项</th>
                              <th>关联设备与空间</th>
                              <th>${t.mode==="demo"?"CMMS 单号 / 责任组":"负责人"}</th>
                              <th style="text-align:right;">状态流转与详情</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${se.map(A=>{const me=Me(A.deviceId),P=be(A),de=!!(!i||P.cancelled||A.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${o(A.title)}</span>
                                        ${P.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${o(A.description)} ｜ <code>${o(A.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${o(me.name)}</div>
                                      <div class="pacom-row-sub">${o(me.zone)}</div>
                                    </td>
                                    <td>
                                      ${t.mode==="live"?o(A.assigneeId||"待分派"):`<div style="font-weight:500;"><code>${o(P.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${o(P.assigneeGroup)} ｜ 预估 ${o(P.estCost)}</div>`}
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${o(A.id)}" data-wo-status="${o(A.id)}" aria-label="更新工单状态" ${de?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(Ee=>`<option value="${Ee}" ${A.status===Ee?"selected":""}>${Tn[Ee]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${P.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${o(A.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${ae===A.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${o(A.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${Tn[B]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div class="pacom-work-order-fields">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${o(P.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${o(P.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${o(P.actualCost==="--"?"":P.actualCost)}" />
                                            </div>
                                            <div style="display:flex; justify-content:flex-end; gap:8px;">
                                              <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                                              <button class="pacom-btn pacom-btn--primary" type="submit" ${i?"":"disabled"}>保存并更新状态</button>
                                            </div>
                                          </form>
                                        </td>
                                      </tr>`:""}`}).join("")}
                          </tbody>
                        </table>
                      </div>`}
                </section>`})()}`}`}
        </div>
    `}),m.bind(e,{onToggle:()=>{g=!g,D(),g&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{g=!1},onPick:N=>{h=N,j=[],x=[],E=[],q=!0,re.clear(),oe=null,z=null,T=null,ae=null,Be="",Ke="",D(),De()}}),e.querySelectorAll("[data-main-tab]").forEach(N=>{N.addEventListener("click",()=>{b=N.dataset.mainTab??"alarms",Be="",D()})}),e.querySelectorAll("[data-kpi-filter]").forEach(N=>{N.addEventListener("click",()=>{const A=N.dataset.kpiFilter;Be="",A==="workorders"?(b="workorders",$=$==="open"?"all":"open"):(A==="active"||A==="acknowledged")&&(b="alarms",y=y===A?"all":A),D()})}),e.querySelectorAll("[data-status-pill]").forEach(N=>{N.addEventListener("click",()=>{y=N.dataset.statusPill??"all",D()})}),e.querySelectorAll("[data-wo-pill]").forEach(N=>{N.addEventListener("click",()=>{$=N.dataset.woPill??"all",D()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{Be="",De()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{O=!O,D()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",N=>{f=N.currentTarget.value,D()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",N=>{W=N.currentTarget.value??"impact",D()});const Ie=e.querySelector("[data-alarm-search]");ln(Ie,N=>{const A=N.currentTarget,me=A.selectionStart??A.value.length;ne=A.value,D();const P=e.querySelector("[data-alarm-search]");P&&(P.focus(),P.setSelectionRange(me,me))}),e.querySelectorAll("[data-check-alarm]").forEach(N=>{N.addEventListener("change",()=>{if(!i)return;const A=N.dataset.checkAlarm;A&&(N.checked?re.add(A):re.delete(A),D())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!i)return;Ke="";const N=new Set(j.filter(me=>me.status==="active"&&!ie.has(me.id)).map(me=>me.id)),A=Array.from(re).filter(me=>N.has(me));if(A.length===0){re.clear(),D();return}try{for(const me of A)await t.acknowledgeAlarm(me,"告警中心批量确认");re.clear(),Be=`已批量确认 ${A.length} 条告警。`,await De()}catch(me){Ke=me instanceof Error?me.message:String(me),D()}}),e.querySelectorAll("[data-expand-alarm]").forEach(N=>{N.addEventListener("click",()=>{const A=N.dataset.expandAlarm??null;oe=oe===A?null:A,T=null,D(),A&&e.querySelector(`[data-expand-alarm="${CSS.escape(A)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-expand-wo]").forEach(N=>{N.addEventListener("click",()=>{const A=N.dataset.expandWo??null;z=z===A?null:A,D(),A&&e.querySelector(`[data-expand-wo="${CSS.escape(A)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-run-ftt]").forEach(N=>{N.addEventListener("click",()=>{const A=j.find(me=>me.id===N.dataset.runFtt);A&&F(A)})}),e.querySelectorAll("[data-open-snooze]").forEach(N=>{N.addEventListener("click",()=>{i&&(T=N.dataset.openSnooze??null,D())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{T=null,D()}),e.querySelectorAll("[data-snooze-form]").forEach(N=>{N.addEventListener("submit",A=>{if(A.preventDefault(),!i)return;const me=N.dataset.snoozeForm;if(!me)return;const P=new FormData(N),de=String(P.get("duration")??"24h"),Ee=String(P.get("reason")??"").trim()||"现场核查中";ie.set(me,{duration:de,reason:Ee}),re.delete(me),T=null,Be=`已限时忽略该告警（${de} ｜ ${Ee}），可在「已忽略」页签中随时恢复。`,D()})}),e.querySelectorAll("[data-unsnooze]").forEach(N=>{N.addEventListener("click",()=>{if(!i)return;const A=N.dataset.unsnooze;A&&(ie.delete(A),Be="已恢复该告警的实时监控。",D())})}),e.querySelectorAll("[data-go-ts]").forEach(N=>{N.addEventListener("click",()=>{const A=N.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(A)}`})}),e.querySelectorAll("[data-locate-home]").forEach(N=>{N.addEventListener("click",()=>{const A=N.dataset.locateHome??"",me=N.dataset.deviceFloor;window.location.hash=A&&me?`#home?${new URLSearchParams({floor:me,device:A})}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(N=>{N.addEventListener("click",async()=>{if(!i)return;Ke="";const A=N.dataset.markActioned;try{await t.acknowledgeAlarm(A,"现场自处理完成（Mark Actioned）"),re.delete(A),Be="已确认该告警并记录现场处理说明。",await De()}catch(me){Ke=me instanceof Error?me.message:String(me),D()}})}),e.querySelectorAll("[data-to-wo]").forEach(N=>{N.addEventListener("click",async()=>{if(!i)return;Ke="";const A=j.find(me=>me.id===N.dataset.toWo);if(A)try{await t.createWorkOrder({floorId:A.floorId,deviceId:A.deviceId,alarmId:A.id,title:`处置告警：${A.title}`,description:A.message}),Be=`已将「${A.title}」转为运维工单。`,await De()}catch(me){Ke=me instanceof Error?me.message:String(me),D()}})}),e.querySelectorAll("[data-wo-status]").forEach(N=>{N.addEventListener("change",async()=>{if(!i)return;const A=N.dataset.woStatus,me=N.value;if(Ke="",me==="cancelled"){if(t.mode!=="demo")return;const P=x.find(de=>de.id===A);if(P){const de=be(P);de.cancelled=!0,de.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),Be="工单已移入「已取消」分类并锁定编辑。",D()}return}if(t.mode==="demo"&&(me==="resolved"||me==="closed")){ae=A,B=me,D();return}try{N.disabled=!0;const P=await t.updateWorkOrderStatus(A,me);if(P?.id!==A||P.status!==me)throw new Error("尚未收到该工单的状态确认。");const de=x.find(Ee=>Ee.id===A);de&&be(de).history.unshift({at:"刚刚",text:`状态变更为「${Tn[me]}」`}),Be="工单状态已更新。",await De()}catch(P){Ke=P instanceof Error?P.message:String(P),await De()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{ae=null,D()}),e.querySelectorAll("[data-close-wo-form]").forEach(N=>{N.addEventListener("submit",async A=>{if(A.preventDefault(),!i||t.mode!=="demo")return;const me=N.dataset.closeWoForm,P=new FormData(N),de=String(P.get("cause")??"").trim(),Ee=String(P.get("solution")??"").trim(),mt=String(P.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(me,B);const tt=x.find(rt=>rt.id===me);if(tt){const rt=be(tt);rt.cause=de,rt.solution=Ee,mt&&(rt.actualCost=mt),rt.history.unshift({at:"刚刚",text:`流转至「${Tn[B]}」｜ 根因：${de}`})}ae=null,z=me,Be=`工单已更新为「${Tn[B]}」，根因与方案已沉淀归档。`,await De()}catch(tt){Ke=tt instanceof Error?tt.message:String(tt),D()}})}),e.querySelectorAll("[data-wo-task]").forEach(N=>{N.addEventListener("change",()=>{if(!i)return;const A=x.find(de=>de.id===N.dataset.woTask);if(!A)return;const P=be(A).tasks.find(de=>de.id===N.dataset.taskId);P&&(P.done=N.checked),D()})})}await De()}function Ma(e){if(typeof e=="number"&&Number.isFinite(e))return String(e);const t=String(e??"");return'"'+(/^\s*[=+@-]|^[\t\r\n]/.test(t)?"'"+t:t).replaceAll('"','""')+'"'}const Ad=Le("chevron-down",12),js=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],Va=[1,3,4,2,5,6].map(e=>`var(--pacom-chart-series-${e})`);function Hr(e){return e<Va.length?"none":`${4+Math.floor(e/Va.length)*2} 3`}function Wi(e){return`<svg aria-hidden="true" width="20" height="8" viewBox="0 0 20 8" style="flex:none"><line x1="1" x2="19" y1="4" y2="4" stroke="${Va[e%Va.length]}" stroke-width="2" stroke-linecap="round" stroke-dasharray="${Hr(e)}"/></svg>`}function Vi(e){let t=0;for(const a of e)t=Math.imul(t,31)+a.charCodeAt(0)>>>0;return t%Va.length}function Md(e,t){const a=new Set(e),n=new Map([...t].filter(([l])=>a.has(l))),s=new Set(n.values());for(const l of[...a].sort()){if(n.has(l))continue;const i=Vi(l);let c=0,u=i;for(;s.has(u);)c++,u=Math.floor(c/Va.length)*Va.length+(i+c)%Va.length;n.set(l,u),s.add(u)}return n}function Fd(e,t){const a=Number(String(e).replaceAll(",","")),n=t??"";return Number.isFinite(a)?n==="kWh"&&Math.abs(a)>=1e4?{value:(a/1e3).toFixed(1),unit:"MWh",title:`精确值：${a.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(a)?a.toLocaleString("en-US"):a.toLocaleString("en-US",{maximumFractionDigits:1}),unit:n,title:`${a.toLocaleString("en-US")} ${n}`.trim()}:{value:e,unit:n,title:`${e} ${n}`.trim()}}function _d(e,t){const a=Math.max(...e.series.map(m=>Math.max(m.value,m.baseline??0)),1),n=46,s=34,l=36,i=Math.max(e.series.length*(n+s)+l*2,620),c=228,u=184,h=132,p=[0,.25,.5,.75,1].map(m=>{const g=Math.round(u-m*h);return`<line x1="${l-8}" y1="${g}" x2="${i-18}" y2="${g}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 55%, transparent)" stroke-dasharray="${m===0?"0":"3 3"}" />`}).join(""),r=e.series.map((m,g)=>{const j=l+g*(n+s),x=Math.max(0,Math.round(m.value/a*h)),E=u-x,b=typeof m.baseline=="number"&&m.value>m.baseline*1.08,y=b?`<rect x="${j-8}" y="34" width="${n+16}" height="${u-34}" rx="8" fill="color-mix(in oklch, var(--pacom-status-critical) 9%, transparent)" />`:"",$=typeof m.baseline=="number"?`<line x1="${j-5}" y1="${Math.round(u-m.baseline/a*h)}" x2="${j+n+5}" y2="${Math.round(u-m.baseline/a*h)}" stroke="var(--pacom-chart-series-2)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",f=t&&(b||g===1)?`<g><title>${b?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${j+n/2}" cy="18" r="7" fill="${b?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${j+n/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="var(--pacom-surface-card)">${b?"!":"S"}</text></g>`:"",W=m.value>=1e4?`${(m.value/1e3).toFixed(1)}k`:m.value.toLocaleString("en-US");return`
        ${y}
        ${$}
        ${f}
        <g>
          <title>${o(m.label)}：实测 ${m.value.toLocaleString("en-US")} ${o(e.unit)}${m.baseline!==void 0?` / 基线 ${m.baseline.toLocaleString("en-US")} ${o(e.unit)}`:""}</title>
          <rect x="${j}" y="${E}" width="${n}" height="${x}" rx="7" fill="${b?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${j+n/2}" y="${E-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${W}</text>
        <text x="${j+n/2}" y="${u+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${o(m.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${i} ${c}" style="width:100%; height:232px; display:block;" role="img" aria-label="${o(e.category)} 趋势图">
      ${p}
      ${r}
    </svg>
  `}function Dd(e){const t=e.connectivity==="offline";if(e.category==="hvac"){const a=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:t?[23.8,24,24.1,null,null,null,null,null]:[a+.8,a+.6,a+.3,a,a-.2,a+.1,a+.2,a],offline:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:t?[24,24,24,null,null,null,null,null]:[a,a,a,a,a,a,a,a],offline:t},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:t?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:t}]}if(e.category==="lighting"){const a=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(a*.8),a,a,Math.round(a*.6),a,Math.round(a*.9)],offline:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:t}]}if(e.category==="sensor"){const a=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[a-.5,a-.3,a,a+.3,a+.5,a+.2,a+.1,a],offline:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:t},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:t}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:t}]}function Pd(e){const t=e.points.filter(c=>typeof c=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const a=Math.min(...t),n=Math.max(...t),s=t.reduce((c,u)=>c+u,0)/t.length,l=e.points[e.points.length-1],i=c=>Math.abs(c)<100&&!Number.isInteger(c)?c.toFixed(1):Math.round(c).toString();return{min:i(a),avg:s.toFixed(Math.abs(s)<100?1:0),max:i(n),curr:typeof l=="number"?i(l):"离线"}}function Td(e,t,a){const n=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const s=(i,c)=>{const E=[];for(const z of i)for(const T of z.points)typeof T=="number"&&E.push(T);const b=E.length?Math.min(...E)*.92:0,y=E.length?Math.max(...E)*1.08:100,$=Math.max(y-b,1),f=[0,.5,1].map(z=>{const T=Math.round(26+106*(1-z)),ae=(b+$*z).toFixed($<15?1:0);return`
          <line x1="44" y1="${T}" x2="662" y2="${T}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 50%, transparent)" stroke-dasharray="${z===0?"0":"3 3"}" />
          <text x="38" y="${T+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${ae}</text>
        `}).join(""),W=n.map((z,T)=>`<text x="${44+T/(n.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${z}</text>`).join(""),O=i.map((z,T)=>{const ae=Va[z.colorIdx%Va.length],B=z.points,re=[];let ie=44,ce=26+106/2,K=!1;B.forEach((Re,X)=>{const q=44+X/(B.length-1)*618;if(typeof Re=="number"){const G=26+106*(1-(Re-b)/$);re.push(`${q.toFixed(1)},${G.toFixed(1)}`),ie=q,ce=G}else K=!0});const Ce=a?B.map((Re,X)=>{if(typeof Re!="number")return null;const q=44+X/(B.length-1)*618,ee=26+106*(1-(Re*.96-b)/$);return`${q.toFixed(1)},${ee.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${Ce?`<polyline fill="none" stroke="${ae}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${Ce}" />`:""}
          ${re.length?`<polyline fill="none" stroke="${ae}" stroke-width="2" stroke-dasharray="${Hr(z.colorIdx)}" stroke-linecap="round" stroke-linejoin="round" points="${re.join(" ")}" />`:""}
          ${K?`<line x1="${ie.toFixed(1)}" y1="${ce.toFixed(1)}" x2="662" y2="${ce.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${ce-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),ne=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-chart-series-1)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="var(--pacom-surface-card)">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="var(--pacom-surface-card)">!</text></g>
    `,oe=i.map((z,T)=>{const ae=Pd(z);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;">${Wi(z.colorIdx)}${o(z.deviceName)} ｜ ${o(z.label)}</span></td>
            <td><strong>${o(ae.curr)}</strong> <span class="pacom-row-sub">${o(z.unit)}</span></td>
            <td>${o(ae.min)} <span class="pacom-row-sub">${o(z.unit)}</span></td>
            <td>${o(ae.avg)} <span class="pacom-row-sub">${o(z.unit)}</span></td>
            <td>${o(ae.max)} <span class="pacom-row-sub">${o(z.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong role="heading" aria-level="3" style="font-size:13px;">${o(c)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${i.map((z,T)=>`<span style="display:inline-flex; align-items:center; gap:5px;">${Wi(z.colorIdx)}${o(z.deviceName)}｜${o(z.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${f}
          ${W}
          ${ne}
          ${O}
        </svg>
        <div class="pacom-table-wrap" data-scroll-pane="${o(c)}" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${oe}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return s(e,"单图叠合对比（Shared）");const l=new Map;for(const i of e){const c=l.get(i.unit)??[];c.push(i),l.set(i.unit,c)}return Array.from(l.entries()).map(([i,c])=>s(c,`按单位分组泳道（${i}）`)).join("")}function Bd(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].map(Ma).join(","),...e.series.map(l=>[l.label,l.value,l.baseline].map(Ma).join(","))],a=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),n=URL.createObjectURL(a),s=document.createElement("a");s.href=n,s.download=`pacom-${e.category}-${e.range}.csv`,s.click(),URL.revokeObjectURL(n)}function Rd(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],a=["时间",...e.map(c=>`${c.deviceName}｜${c.label}(${c.unit})`)].map(Ma).join(","),n=t.map((c,u)=>[c,...e.map(h=>h.points[u]??"No Data")].map(Ma).join(",")),s=new Blob([`\uFEFF${[a,...n].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),l=URL.createObjectURL(s),i=document.createElement("a");i.href=l,i.download="pacom-timeseries-export.csv",i.click(),URL.revokeObjectURL(l)}async function zd(e,t,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),s=n.get("tab"),l=n.get("cat"),i=n.get("device"),c=n.get("points"),u=n.get("mode"),h=n.get("interval");let p=s==="timeseries"?"timeseries":l&&js.some(J=>J.id===l)?l:"energy",r="7d",m="2026-11-16",g="2026-11-23";const j=await t.getSpatialTree(),x=Ua(j,a.scope),E=Ft(a.scope)||a.role==="operator"||a.role==="space_user",b=t.mode!=="demo";function y(J){if(x.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};if(J.level==="all-projects")return{scope:J,scopeId:"",scopeLabel:"全部项目",floorIds:x.floors.map(A=>A.id)};const we=x.floors[0],se=we?x.buildings.find(A=>A.id===we.buildingId):x.buildings[0],Ie=se?x.projects.find(A=>A.id===se.projectId):x.projects[0],N=()=>we&&se&&Ie?{scope:{level:"floor",projectId:Ie.id,buildingId:se.id,floorId:we.id},scopeId:we.id,scopeLabel:`${Ie.name} / ${se.name} / ${we.name}`,floorIds:[we.id]}:se&&Ie?{scope:{level:"building",projectId:Ie.id,buildingId:se.id},scopeId:E?"":se.id,scopeLabel:`${Ie.name} / ${se.name}`,floorIds:[]}:{scope:{level:"project",projectId:Ie.id},scopeId:E?"":Ie.id,scopeLabel:Ie.name,floorIds:[]};if(J.level==="floor"){const A=x.floors.find(me=>me.id===J.floorId);if(A){const me=x.buildings.find(de=>de.id===A.buildingId),P=me?x.projects.find(de=>de.id===me.projectId):void 0;return{scope:{level:"floor",projectId:P?.id??J.projectId,buildingId:me?.id??J.buildingId,floorId:A.id},scopeId:A.id,scopeLabel:[P?.name,me?.name,A.name].filter(Boolean).join(" / "),floorIds:[A.id]}}return N()}if(J.level==="building"){const A=x.buildings.find(me=>me.id===J.buildingId);if(A){const me=x.projects.find(P=>P.id===A.projectId);return{scope:{level:"building",projectId:me?.id??J.projectId,buildingId:A.id},scopeId:E?"":A.id,scopeLabel:[me?.name,A.name].filter(Boolean).join(" / "),floorIds:x.floors.filter(P=>P.buildingId===A.id).map(P=>P.id)}}return N()}if(J.level==="project"){const A=x.projects.find(me=>me.id===J.projectId);if(A){const me=new Set(x.buildings.filter(P=>P.projectId===A.id).map(P=>P.id));return{scope:{level:"project",projectId:A.id},scopeId:E?"":A.id,scopeLabel:A.name,floorIds:x.floors.filter(P=>me.has(P.buildingId)).map(P=>P.id)}}return N()}return N()}const $=y(dn());let f=$.scope;const W=So();let O=!1,ne=$.scopeId,oe=$.scopeLabel,z=$.floorIds,T="chart",ae=!b,B="breakdown",re=!1,ie=[],ce=null,K=null,Ce=0,Re=0,X=[],q=!1,G="",ee=[];const $e=new Map;let Be=[],Ke=new Map;const fe=new Set,be=new Set;let De=[];function Me(J){if($e.clear(),Be=[],b){fe.clear(),be.clear(),De=[];return}ee.forEach(se=>{const Ie=Dd(se).map(N=>({...N,colorIdx:Vi(N.id)}));$e.set(se.id,Ie),Be.push(...Ie)}),fe.clear(),be.clear();const we=[];if(J&&c?c.split(",").forEach(se=>{Be.some(Ie=>Ie.id===se)&&we.push(se)}):J&&i&&$e.has(i)&&($e.get(i)??[]).slice(0,2).forEach(se=>we.push(se.id)),!we.length){const se=ee.find(A=>A.category==="hvac"),Ie=ee.find(A=>A.category==="sensor"),N=ee.find(A=>A.category==="lighting");se&&($e.get(se.id)??[]).slice(0,2).forEach(A=>we.push(A.id)),Ie&&($e.get(Ie.id)??[]).slice(0,1).forEach(A=>we.push(A.id)),N&&($e.get(N.id)??[]).slice(0,1).forEach(A=>we.push(A.id)),we.length||Be.slice(0,3).forEach(A=>we.push(A.id))}we.forEach(se=>fe.add(se)),ee.filter((se,Ie)=>Ie<2||($e.get(se.id)??[]).some(N=>fe.has(N.id))).forEach(se=>be.add(se.id)),De=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:Be.filter(se=>se.pointKey==="temp"||se.pointKey==="setpoint"||se.pointKey==="co2").slice(0,4).map(se=>se.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:Be.filter(se=>se.pointKey==="dimming"||se.pointKey==="power").slice(0,4).map(se=>se.id),mode:"grouped",interval:"15m"}]}async function F(J){if(b)return;const we=++Re,se=[...z];J||(ee=[],Me(!1));const Ie=await Promise.allSettled(se.map(async N=>ja(await t.getFloorDevices(N),N,a.scope)));we===Re&&(X=se.filter((N,A)=>Ie[A]?.status==="rejected"),ee=Ie.flatMap(N=>N.status==="fulfilled"?N.value:[]),Me(J),!J&&p==="timeseries"&&V())}await F(!0);let D=u==="shared"||u==="grouped"?u:"grouped",te=h==="15m"||h==="1h"||h==="1d"?h:"1h",je=!1,U="";function et(){return r==="custom"&&!b?"30d":r==="custom"?"7d":r}async function M(){const J=++Ce,we=ne,se=oe,Ie=p==="timeseries"?"energy":p,N=et();if(!we){ce=null,K=null,ie=[],G="";const A=new Set(z),me=E?x.floors.filter(de=>A.has(de.id)).map(de=>{const Ee=x.buildings.find(tt=>tt.id===de.buildingId),mt=x.projects.find(tt=>tt.id===Ee.projectId);return{id:de.id,label:[mt.name,Ee.name,de.name].join(" / "),key:ia({level:"floor",projectId:mt.id,buildingId:Ee.id,floorId:de.id})}}):x.projects.map(de=>({id:de.id,label:de.name,key:ia({level:"project",projectId:de.id})}));if(q=me.length>0&&p!=="timeseries",V(),!q)return;const P=await Promise.all(me.map(async de=>{try{const Ee=await t.getAnalysisReport(Ie,N,de.id);if(Ee.scopeId!==de.id||Ee.category!==Ie||Ee.range!==N)throw Error("返回的报表范围不符");const mt=Ee.kpis[0];return{...de,value:mt?[mt.label,mt.value,mt.unit].filter(Boolean).join(" "):"暂无指标"}}catch(Ee){return{...de,value:Fa(Ee).status==="forbidden"?"无权查看报表":"报表读取失败"}}}));if(J!==Ce)return;ie=P,q=!1,V();return}q=!0,G="",V();try{const A=await t.getAnalysisReport(Ie,N,we);if(J!==Ce)return;if(A?.scopeId!==we||A.category!==Ie||A.range!==N)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");ce=A,K={scopeId:we,scopeLabel:se,category:Ie,range:N},q=!1,V()}catch(A){if(J!==Ce)return;ce=null,K=null,q=!1,G=A instanceof Error?A.message:String(A),V()}}function V(){if(O&&W.deferWhileComposing(V))return;if(!x.projects.length){Wa(e,"analysis",{scrollContext:[p,ia(f)],body:`
          <div class="pacom-workspace-tools">
            ${W.render({placement:"content",tree:x,session:a,scope:f,isOpen:O})}
          </div>

          <div class="pacom-content-page">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
      `});return}const J=p==="timeseries",we=p==="timeseries"?"energy":p,se=et(),Ie=!!(!q&&!G&&ce&&K&&K.scopeId===ne&&K.category===we&&K.range===se),N=js.find(I=>I.id===we)??js[0],A=Ie?ce:null,me=f.level==="floor"?f.floorId:null,P=me?x.floors.find(I=>I.id===me):x.floors.find(I=>z.includes(I.id)&&!!I.plan?.imageUrl),de=A?A.zoneBreakdown.filter(I=>I.status==="warning"):[],Ee=b?void 0:t.getDemoAnalysisBreakdown?.(we),mt=A?Math.max(...A.zoneBreakdown.map(I=>I.value),1):1,tt=Be.filter(I=>fe.has(I.id));Ke=Md(tt.map(I=>I.id),Ke);for(const I of Be)I.colorIdx=Ke.get(I.id)??Vi(I.id);const rt=J?!X.length&&!b&&!q&&tt.length>0:Ie;Wa(e,"analysis",{scrollContext:[p,ia(f)],body:`
          <div class="pacom-workspace-tools">
            ${W.render({placement:"content",tree:x,session:a,scope:f,isOpen:O})}
            <div class="pacom-workspace-actions">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${r==="today"?"selected":""}>今日</option>
                <option value="7d" ${r==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${r==="30d"?"selected":""}>近 30 天</option>
                ${b?"":`<option value="custom" ${r==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${rt?"":"disabled"}>导出 CSV</button>
              ${!J&&ne?`<button class="pacom-btn ${re?"pacom-btn--primary":""}" data-toggle-canvas="1">${re?"关闭对照":"空间对照"}</button>`:""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${js.map(I=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${p===I.id}" data-cat="${I.id}">${I.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${p==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${r==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${o(m)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${o(g)}" data-custom-end />
                </div>
              </div>`:""}


        ${!ne&&!J?`<section class="pacom-settings-card pacom-project-directory" aria-label="${E?"分楼层分析":"分项目分析"}"><h3 class="pacom-section-title">${E?"授权楼层":"项目"} · ${N?.label??we}</h3>
                ${q?'<p role="status">正在读取各范围的报表…</p>':ie.map(I=>`<button type="button" class="pacom-project-directory-row" data-global-space-pick="${o(I.key)}">
                <strong>${o(I.label)}</strong><span>${o(I.value)} ${Le("chevron-right",16)}</span></button>`).join("")||"<p>暂无可分析的楼层</p>"}
              </section>`:J?b?`
              <div class="pacom-content-page">
                <div class="pacom-card">
                  <div class="pacom-empty-state">
                    <strong>暂未接入实时历史时序接口</strong>
                    <span>当前正式环境不生成合成历史曲线，待后端开放多点历史遥测接口后启用对比与导出。</span>
                  </div>
                </div>
              </div>`:`
            ${X.length?`<p role="status">${X.length} 个楼层的设备点位尚未读取，完整时序清单暂不能导出。<button type="button" class="pacom-btn" data-retry-points>重新读取</button></p>`:""}
            <div class="pacom-subnav-layout">
              <aside class="pacom-left-pane" style="--pacom-sidebar-width:296px;">
                <div class="pacom-pane-toolbar">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="2">设备 → 测点树</span>
                    <span class="pacom-row-sub">已选 ${tt.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${De.map(I=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${o(I.id)}">${Le("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${o(I.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${ee.map(I=>{const he=$e.get(I.id)??[],L=be.has(I.id),Z=he.filter(ve=>fe.has(ve.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${o(I.id)}" style="cursor:pointer; justify-content:space-between;" title="${o(I.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${L?"0deg":"-90deg"}); opacity:0.65;">${Ad}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${o(I.name)}</div>
                                <div class="pacom-row-sub">${he.length} 个测点 ｜ ${I.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${Z>0?`<span class="pacom-badge pacom-badge--accent">${Z}</span>`:""}
                          </button>
                          ${L?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${he.map(ve=>{const Se=fe.has(ve.id);return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-control-radius); cursor:pointer; font-size:12px; background:${Se?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${o(ve.id)}" data-ts-point="${o(ve.id)}" ${Se?"checked":""} />
                                            ${Wi(ve.colorIdx)}
                                            <span style="color:var(--pacom-text-primary);">${o(ve.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${o(ve.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main">
                ${U?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(U)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${Le("clock",12)} 排程(S) ｜ ${Le("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${je}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${te==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${te==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${te==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="时序单位分组">
                      <button class="pacom-tab" aria-pressed="${D==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-pressed="${D==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${Td(tt,D,je)}
              </div>
            </div>`:G?`
              <div class="pacom-content-page">
                <div class="pacom-alert-banner">分析报表加载失败：${o(G)}</div>
              </div>`:A?`
            <div class="pacom-content-page">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${A.kpis.map(I=>{const he=Fd(I.value,I.unit);return`
                      <div class="pacom-kpi-cell" title="${o(he.title)}">
                        <span class="pacom-kpi-label">${o(I.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${o(he.value)}</span>
                          ${he.unit?`<span class="pacom-kpi-unit">${o(he.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${o(I.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${o(N?.label??"趋势")}趋势（${o(A.unit)}）</h2>
                    ${b?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${o(oe)} ｜ 更新于 ${o(A.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${b?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${ae}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>`}
                    <div class="pacom-tabs" role="group" aria-label="数据呈现方式">
                      <button class="pacom-tab" aria-pressed="${T==="chart"}" data-chart-mode="chart">趋势图</button>
                      <button class="pacom-tab" aria-pressed="${T==="table"}" data-chart-mode="table">明细原表</button>
                    </div>
                  </div>
                </div>

                <div class="pacom-card" style="gap:10px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                    <span class="pacom-row-sub">
                      ${de.length>0?`关注：${de.map(I=>o(I.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:b||!Ee?"":`${o(N?.desc??"空间运行洞察")} ｜ ${o(Ee.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${T==="chart"?A.series.length?_d(A,ae&&!b):"<p>当前期间暂无趋势记录</p>":`
                      <div class="pacom-table-wrap">
                        <table class="pacom-table">
                          <thead>
                            <tr>
                              <th>统计时段</th>
                              <th>实测值（${o(A.unit)}）</th>
                              <th>基线参考</th>
                              <th>状态</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${A.series.map(I=>{const he=typeof I.baseline=="number"&&I.value>I.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${o(I.label)}</strong></td>
                                    <td>${I.value.toLocaleString("en-US")}</td>
                                    <td>${I.baseline!==void 0?I.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${I.baseline===void 0?"pacom-badge--neutral":he?"pacom-badge--warning":"pacom-badge--online"}">${I.baseline===void 0?"无基线":he?"超基线":"正常"}</span></td>
                                  </tr>`}).join("")}
                          </tbody>
                        </table>
                      </div>`}
                </div>
              </section>

              <div class="pacom-grid-2">
                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">功能区排行对比</h2>
                    <span class="pacom-row-sub">${A.zoneBreakdown.length} 个功能区</span>
                  </div>
                  <div class="pacom-table-card">
                    <div class="pacom-table-wrap">
                      <table class="pacom-table">
                        <thead>
                          <tr>
                            <th>功能区</th>
                            <th>占比分布</th>
                            <th>当前值</th>
                            <th>状态</th>
                          </tr>
                        </thead>
                        <tbody>
                          ${A.zoneBreakdown.map(I=>{const he=Math.max(0,Math.round(I.value/mt*100));return`
                                <tr>
                                  <td style="font-weight:500;">${o(I.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${he}%; height:100%; border-radius:999px; background:${I.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
                                    </div>
                                  </td>
                                  <td><strong>${I.value.toLocaleString("en-US")}</strong> <span class="pacom-row-sub">${o(I.unit)}</span></td>
                                  <td>
                                    <span class="pacom-badge ${I.status==="warning"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${I.status==="warning"?"偏高关注":"正常"}
                                    </span>
                                  </td>
                                </tr>`}).join("")}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </section>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">${re?`${o(P?.name??"当前范围")} 空间对照预览`:b||!Ee?"报表范围":we==="energy"&&B==="load"?"峰谷负荷分布（Load Profile）":o(Ee.title)}</h2>
                    ${!b&&!re&&we==="energy"?`
                        <div class="pacom-tabs" role="group" aria-label="能源分项与负荷">
                          <button class="pacom-tab" aria-pressed="${B==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-pressed="${B==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${re?"与首页状态独立":b?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${re?P?.plan?.imageUrl?`<img class="pacom-plan-img" src="${o(P.plan.imageUrl)}" alt="${o(P.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':b||!Ee?`<strong>${o(oe)}</strong><span class="pacom-row-sub">已返回 ${A.series.length} 个统计时段、${A.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
                        ${we==="environment"?`
                            <div style="display:flex; flex-direction:column; gap:6px; padding-bottom:8px; border-bottom:var(--hw) solid var(--pacom-border-subtle);">
                              <div style="display:flex; justify-content:space-between; font-size:12px;">
                                <span role="heading" aria-level="3">ASHRAE 舒适带时长分布</span>
                                <span class="pacom-row-sub">过冷 1.6% ｜ 舒适 96.2% ｜ 过热 2.2%</span>
                              </div>
                              <div style="display:flex; height:10px; border-radius:999px; overflow:hidden; gap:2px;">
                                <div style="width:4%; background:var(--pacom-accent-solid);" title="过冷 1.6%"></div>
                                <div style="width:91%; background:var(--pacom-status-online);" title="舒适达标 96.2%"></div>
                                <div style="width:5%; background:var(--pacom-status-warning);" title="过热 2.2%"></div>
                              </div>
                            </div>`:""}
                        ${(we==="energy"&&B==="load"&&Ee.peakLoad?Ee.peakLoad:Ee.items).map(I=>`
                            <div style="display:flex; flex-direction:column; gap:6px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px;">
                                <span style="font-weight:500; color:var(--pacom-text-primary);">${I.name}</span>
                                <span class="pacom-row-sub">${I.detail} ｜ <strong style="color:var(--pacom-text-primary);">${I.pct}%</strong></span>
                              </div>
                              <div style="height:7px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                <div style="width:${Math.min(100,I.pct)}%; height:100%; border-radius:999px; background:${I.color};"></div>
                              </div>
                            </div>`).join("")}`}
                  </div>
                </section>
              </div>
            </div>`:`
                <div class="pacom-content-page">
                  <div class="pacom-card">
                    <div class="pacom-empty-state">
                      <strong>正在加载 ${o(oe)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
    `}),W.bind(e,{onToggle:()=>{O=!O,V(),O&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{O=!1},onPick:I=>{const he=y(I);f=he.scope,ne=he.scopeId,oe=he.scopeLabel,z=he.floorIds,K=null,F(!1),M()}}),e.querySelector("[data-retry-points]")?.addEventListener("click",()=>{F(!1)}),e.querySelectorAll("[data-cat]").forEach(I=>{I.addEventListener("click",()=>{p=I.dataset.cat??"energy",U="",p==="timeseries"?V():M()})}),e.querySelector("[data-range-select]")?.addEventListener("change",I=>{r=I.currentTarget.value??"7d",M()}),e.querySelector("[data-custom-start]")?.addEventListener("change",I=>{m=I.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",I=>{g=I.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(I=>{I.addEventListener("click",()=>{T=I.dataset.chartMode??"chart",V()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{ae=!ae,V()}),e.querySelectorAll("[data-energy-right]").forEach(I=>{I.addEventListener("click",()=>{B=I.dataset.energyRight??"breakdown",V()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{J?rt&&Rd(tt):Ie&&A&&Bd(A)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{re=!re,V()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(I=>{I.addEventListener("click",()=>{const he=I.dataset.tsExpand;he&&(be.has(he)?be.delete(he):be.add(he),V())})}),e.querySelectorAll("[data-ts-point]").forEach(I=>{I.addEventListener("change",()=>{const he=I.dataset.tsPoint;he&&(I.checked?fe.add(he):fe.delete(he),U="",V())})}),e.querySelectorAll("[data-ts-mode]").forEach(I=>{I.addEventListener("click",()=>{D=I.dataset.tsMode??"grouped",V()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",I=>{te=I.currentTarget.value??"1h",V()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{je=!je,V()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const he=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(fe).join(","))}&mode=${D}&interval=${te}`,L=`${window.location.origin}${window.location.pathname}${he}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(L).catch(()=>{}),window.history.replaceState(null,"",he),U=`已复制分享链接（含 ${fe.size} 个测点、${D==="grouped"?"按单位分组":"单图叠合"}、${te} 粒度）。`,V()}),e.querySelectorAll("[data-load-fav]").forEach(I=>{I.addEventListener("click",()=>{const he=De.find(L=>L.id===I.dataset.loadFav);he&&(fe.clear(),he.pointIds.forEach(L=>{fe.add(L);const Z=L.split(":")[0];Z&&be.add(Z)}),D=he.mode,te=he.interval,U=`已加载收藏视图「${he.name}」。`,V())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(fe.size===0)return;const I=`自定义对比 #${De.length+1}（${fe.size} 测点）`;De.push({id:`fav-${Date.now()}`,name:I,pointIds:Array.from(fe),mode:D,interval:te}),U=`已保存当前时序配置为「${I}」。`,V()})}await M()}function Gi(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function ei(e,t,a={}){const n=e.managementBoundary,s=[],l=[];n?.mode==="partial"&&s.push(`<polygon class="plan-management-line${Gn(e)?" needs-review":""}" points="${Gi(n.vertices)}"><title>${o(n.areaName)}</title></polygon>`);for(const i of t){if(i.floorId!==e.id||!i.outline||i.id===a.omitId)continue;const c=a.selectedId===i.id,u=yo(i,e),h=a.action==="filter-zone"&&c?"all":i.id,p=a.action?` data-${a.action}="${o(h)}"`:"",r=a.detail?.(i),m=o(i.name+(u?" · 待复核":"")+(r?` · ${r}`:""));if(s.push(`<polygon class="plan-zone-shape${c?" is-selected":""}${u?" needs-review":""}" data-zone-shape="${o(i.id)}" points="${Gi(i.outline.vertices)}"${p}><title>${m}</title></polygon>`),a.labels===!1)continue;const g=Gc(i.outline.vertices);if(!g)continue;const j=`left:${g.x*100}%;top:${g.y*100}%`;l.push(p?`<button type="button" class="plan-zone-label" style="${j}"${p} aria-pressed="${c}">${m}</button>`:`<span class="plan-zone-label" style="${j}">${m}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${s.join("")}</svg>${l.join("")}`}function Ur(e){const t={left:0,top:0,right:1,bottom:1};if(!e.naturalWidth||!e.naturalHeight)return t;const a=e.naturalWidth,n=e.naturalHeight,s=Math.min(1,512/Math.max(a,n)),l=document.createElement("canvas");l.width=Math.max(1,Math.round(a*s)),l.height=Math.max(1,Math.round(n*s));const i=l.getContext("2d",{willReadFrequently:!0});if(!i)return t;let c;try{i.drawImage(e,0,0,l.width,l.height),c=i.getImageData(0,0,l.width,l.height).data}catch{return t}let u=l.width,h=l.height,p=0,r=0;for(let g=0;g<l.height;g++)for(let j=0;j<l.width;j++)c[(g*l.width+j)*4+3]<8||(u=Math.min(u,j),p=Math.max(p,j+1),h=Math.min(h,g),r=Math.max(r,g+1));if(u>=p||h>=r)return t;const m=2;return u=Math.max(0,u-m),p=Math.min(l.width,p+m),h=Math.max(0,h-m),r=Math.min(l.height,r+m),{left:u/l.width,top:h/l.height,right:p/l.width,bottom:r/l.height}}const Wr={GCJ02:"GCJ-02",WGS84:"WGS 84",CGCS2000:"CGCS2000"};function Ga(e){return!!e&&Object.hasOwn(Wr,e)}function wo(e){return Ga(e)?Wr[e]:e?"待核对":"未记录"}function Un(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90}function Vr(e){return Un(e)?`经度 ${e.lng.toFixed(6)}°，纬度 ${e.lat.toFixed(6)}°`:null}function Qo(e,t){return!e||!t?!e&&!t:e.lng===t.lng&&e.lat===t.lat&&e.crs===t.crs}function Po(e){return{lng:String(e?.lng??""),lat:String(e?.lat??""),crs:e?.crs??"",confirmed:!1,open:!1}}function Zi(e,t){if(e.badInput)return{changed:!0,valid:!1,point:null};if(e.lng===String(t?.lng??"")&&e.lat===String(t?.lat??"")&&e.crs===(t?.crs??""))return{changed:!1,valid:!0,point:t??null};if(!e.lng.trim()&&!e.lat.trim())return{changed:!!t,valid:!0,point:null};if(!e.lng.trim()||!e.lat.trim()||!Ga(e.crs))return{changed:!0,valid:!1,point:null};const a={lng:Number(e.lng),lat:Number(e.lat),crs:e.crs};return{changed:!Qo(a,t),valid:Un(a),point:a}}function ll(e,t,a){const n=(s,l)=>`<button type="button" data-rail-scroll="${s}" aria-label="${l}">${Le("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${n("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层">${e.map(s=>`<button type="button" data-${a}="${o(s.id)}" data-rail-pick aria-label="${o(s.name)}" aria-pressed="${s.id===t}" tabindex="${s.id===t?0:-1}">${o(s.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${n("down","向下滚动楼层")}</nav>`}function Od(e,t){const a=e.location;if(!a?.confirmed||!Un(a)||!Ga(a.crs))return null;const n="".trim();if(!n)return null;const s=a.crs;if(n.includes("{lng}")||n.includes("{lat}"))return n.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(s));const l=n.includes("?")?"&":"?",i=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:e.name,crs:s});return`${n}${l}${i}`}function Ul(e,t,a=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const n=.85*a*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*n}px`,e.style.height="auto",e.dataset.fitReady="true"}function Nd(e,t){const a=e.querySelector(".dep-floor-workbench"),n=e.querySelector('[data-role="dep-stage"]'),s=e.querySelector(".dep-floor-rail"),l=s?.querySelector(".dep-rail-scroll"),i=Array.from(s?.querySelectorAll("[data-rail-pick]")??[]),c=i.find(f=>f.getAttribute("aria-pressed")==="true");if(!a&&!n&&!s)return()=>{};const u=e.querySelector(".bfp-scroll"),h=u?.querySelector(".bfp-sheet"),p=h?.querySelector("img"),r=h?.parentElement;let m;const g=()=>!!s&&getComputedStyle(s).flexDirection==="row";function j(){if(r&&h&&p?.naturalWidth&&u?.clientWidth&&u.clientHeight){m??=Ur(p);for(const oe of h.querySelectorAll("polygon"))for(const z of Array.from(oe.points))m.left=Math.min(m.left,z.x/1e3),m.right=Math.max(m.right,z.x/1e3),m.top=Math.min(m.top,z.y/1e3),m.bottom=Math.max(m.bottom,z.y/1e3);const W=p.naturalWidth*(m.right-m.left),O=p.naturalHeight*(m.bottom-m.top),ne=.94*t.floorZoom*Math.min(u.clientWidth/W,u.clientHeight/O);r.style.width=W*ne+"px",r.style.height=O*ne+"px",h.style.left=-m.left*p.naturalWidth*ne+"px",h.style.top=-m.top*p.naturalHeight*ne+"px",h.style.width=p.naturalWidth*ne+"px",h.style.height=p.naturalHeight*ne+"px",h.dataset.fit="true"}if(a){a.classList.toggle("is-detail-closed",!t.detail);const W=a.querySelector(".dep-fit-area");W&&a.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(O=>Ul(O,W,t.floorZoom))}const f=n?.querySelector(".pacom-plan-img");f&&n&&Ul(f,n)}function x(f){if(!l)return;const W=l.getBoundingClientRect(),O=f.getBoundingClientRect();if(g()){O.left<W.left?l.scrollLeft+=O.left-W.left:O.right>W.right&&(l.scrollLeft+=O.right-W.right);return}O.top<W.top?l.scrollTop+=O.top-W.top:O.bottom>W.bottom&&(l.scrollTop+=O.bottom-W.bottom)}s?.addEventListener("keydown",f=>{if(!(f.target instanceof HTMLButtonElement))return;const W=i.indexOf(f.target);if(W<0)return;const O=g()?{ArrowLeft:W-1,ArrowRight:W+1}:{ArrowUp:W-1,ArrowDown:W+1},ne=f.key==="Home"?0:f.key==="End"?i.length-1:O[f.key];if(ne===void 0)return;f.preventDefault();const oe=i[Math.max(0,Math.min(ne,i.length-1))];i.forEach(z=>{z.tabIndex=z===oe?0:-1}),oe.focus({preventScroll:!0}),x(oe)}),s?.querySelectorAll("[data-rail-scroll]").forEach(f=>f.onclick=()=>{if(!l)return;const W=f.dataset.railScroll==="up"?-1:1;l.scrollBy({[g()?"left":"top"]:W*Math.max(44,(g()?l.clientWidth:l.clientHeight)-44),behavior:"smooth"})}),e.querySelectorAll("[data-spatial-zoom]").forEach(f=>f.onclick=()=>{t.floorZoom=f.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t.floorZoom+Number(f.dataset.spatialZoom))*10)/10)),j()});const E=a?.querySelector("[data-floor-inspector]"),b=()=>{E&&(E.textContent=t.detail?"收起详情":"展开详情",E.setAttribute("aria-expanded",String(t.detail)))};if(E&&(E.onclick=()=>{t.detail=!t.detail,b(),j()},b()),p&&u){const f=()=>{u.textContent="图纸加载失败，请重新打开楼层图。",u.setAttribute("role","status")};p.addEventListener("error",f,{once:!0}),p.complete&&!p.naturalWidth&&f()}const y=new ResizeObserver(()=>{j(),c&&x(c);for(const f of s?.querySelectorAll("[data-rail-scroll]")??[]){const W=f.dataset.railScroll==="up";f.setAttribute("aria-label",g()?W?"向左滚动楼层":"向右滚动楼层":W?"向上滚动楼层":"向下滚动楼层")}});[a,a?.querySelector(".dep-fit-area"),n,l,u].forEach(f=>{f&&y.observe(f)});const $=new MutationObserver(()=>j());return a&&$.observe(a,{childList:!0,subtree:!0}),e.addEventListener("load",j,!0),j(),c&&x(c),()=>{y.disconnect(),$.disconnect(),e.removeEventListener("load",j,!0)}}function Gr(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${Le("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${Le("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${Le("minus",16)}</button></div>`}function _s(e,t){return e.plan?.imageUrl?"available":t&&e.plan!==null?"unreported":"missing"}function Wl(e,t,a){const n=e.filter(i=>i.plan?.imageUrl),s=i=>i.kind==="above"?0:i.kind==="below"?1:2,l=[...n.length?n:e].sort((i,c)=>s(i)-s(c)||Math.abs(i.level)-Math.abs(c.level)||i.id.localeCompare(c.id))[0];return{floor:e.find(i=>i.id===t)??l,mode:a??(n.length?"plan":"list")}}function Hd(e){return'<div class="pacom-tabs building-view-switch" role="group" aria-label="楼宇视图">'+["plan","list"].map(t=>'<button type="button" class="pacom-tab" data-building-view="'+t+'" aria-pressed="'+(t===e)+'">'+(t==="plan"?"楼层图":"楼层清单")+"</button>").join("")+"</div>"}function Ud(e,t,a){const n=o(a.name),s=o(a.id),l=e.canEdit&&e.caps.spatial&&va(e.tree,e.session.scope,a.id),i=a.plan,c=i?.imageUrl?'<div class="bfp-scroll" role="region" aria-label="楼层图纸浏览区" tabindex="0"><div class="bfp-frame"><div class="bfp-sheet"><img src="'+o(i.imageUrl)+'" alt="'+o(t.name)+" "+n+' 平面图">'+ei(a,e.tree.zones)+"</div></div></div>":"",h=_s(a,e.session.scope.deploymentAccess==="project-directory")==="unreported"?'<div class="bfp-empty"><strong>空间目录尚未提供 '+n+" 的图纸信息</strong></div>":'<div class="bfp-empty"><strong>'+n+" 尚未上传楼层图</strong>"+(l?'<label class="pacom-btn dep-project-upload">上传图纸<input type="file" class="dep-project-file-input" aria-label="上传 '+n+' 图纸" accept="image/*" data-upload-floor="'+s+'"></label>':"<span>可由具有编辑权限的成员上传图纸。</span>")+"</div>";return'<section class="bfp" data-building-plan="'+s+'" aria-label="'+n+' 楼层图"><div class="bfp-header"><h3>'+n+"</h3>"+(e.planChangeAlerts[a.id]?'<span class="pacom-badge pacom-badge--warning">换图待核对</span>':"")+'<button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="'+s+'">楼层详情</button></div><div class="bfp-workbench"><div class="bfp-canvas">'+(c||h)+(c?Gr():"")+"</div>"+ll(e.sortedBuildingFloors(t.id),a.id,"preview-floor")+"</div></section>"}function _a(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"?{label:t?"状态未知":"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function Wd(e){return{updateProject:!!e.updateProject,updateBuilding:!!e.updateBuilding,spatial:!!(e.createProject&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!(e.getDeviceParams&&e.saveDeviceParams&&e.getFloorCurrentSignature),deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function da(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|412|413|422|429|500|501|502|503)\s+[A-Z_]+:\s*/i,"").trim()}const oo={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"floor"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},Ds={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},Uo={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},Wo={outdoor:"室外场地","shared-underground":"地下空间"},uo={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区",unclassified:"未分类"},Ki=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],Zr=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],Yi=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],Vd=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function wn(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&Vd.has(e.hardwareBinding.protocol))}function Kr(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function Is(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(n):n}const Vl={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},Xi={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},Gd=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function Zd(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function so(e){const a=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),n=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(n)||/屋面|屋顶|天面/.test(a))return"RF";const s=n.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(s)return`B${Number(s[1])}`;const l=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(l){const h=/^\d+$/.test(l[1])?Number(l[1]):Vl[l[1]];if(h)return`B${h}`}if(/首层|一层/.test(a))return"1F";const i=n.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(i)return`${Number(i[1])}F`;const c=n.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(c)return`${Number(c[1])}F`;const u=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(u){const h=/^\d+$/.test(u[1])?Number(u[1]):Vl[u[1]];if(h)return`${h}F`}return null}function rl(e){return new Promise((t,a)=>{const n=new FileReader;n.onload=()=>typeof n.result=="string"?t(n.result):a(new Error("无法读取图片内容")),n.onerror=()=>a(new Error(`读取文件「${e.name}」失败`)),n.readAsDataURL(e)})}async function Ps(e,t=1600,a=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const n=await rl(e);return typeof document>"u"?n:new Promise((s,l)=>{const i=new Image;i.onload=()=>{if(!i.naturalWidth||!i.naturalHeight){l(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){s(n);return}try{const c=Math.min(1,t/Math.max(i.naturalWidth||1,i.naturalHeight||1)),u=Math.max(1,Math.round(i.naturalWidth*c)),h=Math.max(1,Math.round(i.naturalHeight*c)),p=document.createElement("canvas");p.width=u,p.height=h;const r=p.getContext("2d");if(!r){s(n);return}r.drawImage(i,0,0,u,h);const m=p.toDataURL("image/webp",a);s(m.length>0&&m.length<n.length?m:n)}catch{s(n)}},i.onerror=()=>l(new Error("图片无法解码，请移除后重新选择文件")),i.src=n})}function Gl(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function Yr(e,t,a){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!Zc(t.devices,e.deviceCount,a)}function Kd(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(l=>l.floorId===t.floorId&&l.id!==t.id&&l.status!=="draft"&&l.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const n=e.deliverySnapshotMetaMap[t.id],s=e.floorCurrentSignatures[t.floorId];return!!(n&&n.snapshotSource!=="legacy_missing"&&s&&n.configSignature!==s)}function cl(e,t){const a=e.floorCurrentSignatures[t];if(!a||e.floorGateReadErrors?.[t]||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const n of e.buildingDeliveries){if(n.floorId!==t||n.status==="draft")continue;const s=e.deliverySnapshotMetaMap[n.id];if(s&&s.snapshotSource!=="legacy_missing"&&s.devices.length>0&&s.configSignature===a&&(n.status==="delivered"||!Yr(n,s,e.isDemoMode?"demo":"live")))return{batch:n,status:n.status==="delivered"?"delivered":"frozen"}}return null}function hn(e,t,a){const n=a??e.deliverySnapshotMetaMap[t.id]??null,s=e.floorCurrentSignatures[t.floorId],l=Kd(e,t)||t.status==="frozen"&&!!(s&&n?.configSignature&&s!==n.configSignature),i=!l&&Yr(t,n,e.isDemoMode?"demo":"live"),c=t.status==="draft"&&!!(n?.rejectedAt||n?.rejectReason),u=cl(e,t.floorId),h=u?.batch.versionTag??"—";if(t.status==="delivered")return{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:u?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:h};if(t.status==="draft")return{actionLabel:c?"已退回整改":"阶段留档",badgeLabel:c?"已退回":"阶段留档",badgeCls:c?"pacom-badge--critical":"pacom-badge--warning",validityLabel:c?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:c,canSignOff:!1,latestEffectiveVersion:h};if(l)return{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:h};if(i)return{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:h};const p=e.tree.floors.find(x=>x.id===t.floorId),r=e.tree.buildings.find(x=>x.id===p?.buildingId),m=e.session.scope,g=!!(s&&n?.configSignature===s&&!e.floorGateReadErrors?.[t.floorId]),j=e.deferredFloorIds.has(t.floorId);return{actionLabel:"已冻结",badgeLabel:g?j?"已暂缓":"待签收":"待核实",badgeCls:"pacom-badge--accent",validityLabel:g?j?"本层已暂缓本期交付":"当前有效（待接收方签收）":"尚未核实当前配置与交付条件，请重新读取",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(g&&!j&&m.canReceiveDelivery&&!Ft(m,t.floorId)&&r?.projectId===t.projectId&&m.allowedProjectIds.includes(t.projectId)&&m.allowedBuildingIds.includes(r.id)&&m.allowedFloorIds.includes(t.floorId)),latestEffectiveVersion:h}}function Xr(e,t,a){const n=a??bo(e,t);if(n.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(n.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const s=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),l=n.deferred?null:cl(e,t),i=n.deferred?"本期不纳入":l?.status==="delivered"?"已交付":l?.status==="frozen"?"待签收":n.readyForFormalFreeze?"可正式冻结":n.planAlert?"换图待核对":s.length>0?!n.fttRecord&&!n.syncDirty&&n.placedCount===s.length&&n.boundVerifiedCount===s.length&&n.onlineCount===s.length?"待执行自检":"实施中":"待配置",c=n.deferred?"pacom-badge--neutral":l?.status==="delivered"||n.readyForFormalFreeze?"pacom-badge--online":l?.status==="frozen"?"pacom-badge--accent":s.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:i,cls:c,currentVersionTag:l?.batch.versionTag??"",curDelivery:l}}function bo(e,t){const a=e.tree.floors.find(f=>f.id===t),n=e.floorDeviceLoadState?.[t],s=n?.state??"loaded",l=n?.message,i=s==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],c=e.deferredFloorIds.has(t),u=!!a?.plan,h=i.filter(f=>!!f.planPoint).length,p=i.filter(f=>f.physicalInstalled&&!!f.hardwareBinding).length,r=i.filter(f=>f.connectivity==="online").length,m=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),g=!m||m.dirty||!m.lastSyncedAt,j=e.planChangeAlerts[t]??null,x=Gn(a),E=e.floorFttRecords[t],b=E?.edgeSyncVersion!=null?E.edgeSyncVersion===m?.version:!!(E?.configSignature&&E.configSignature===e.floorCurrentSignatures?.[t]),y=!g&&!j&&!x&&b&&E?.floorId===t&&E.deviceCount===i.length&&Number.isFinite(Date.parse(E.passedAt))?E:null,$=[];return e.floorCurrentSignatures?.[t]||$.push("尚未读取楼层配置版本"),e.floorGateReadErrors?.[t]&&$.push(e.floorGateReadErrors[t]),Ft(e.session.scope,t)&&$.push("全层验收需要完整楼层权限"),c||(s==="forbidden"?$.push(l||"无权查看本层设备（403）"):s==="error"?$.push(l||"设备列表加载失败"):(u||$.push("待上传平面底图"),i.length===0&&$.push("本层尚无登记设备"),i.length>0&&h<i.length&&$.push(`未标记 ${i.length-h} 台`),i.length>0&&p<i.length&&$.push(`待绑定或复核 ${i.length-p} 台`),i.length>0&&r<i.length&&$.push(`待入网或离线 ${i.length-r} 台`),g&&$.push("待同步边缘配置"),j&&$.push("换图后待核对点位"),x&&$.push("局部部署边界待复核"),a&&e.tree.zones.some(f=>f.floorId===t&&yo(f,a))&&$.push("功能区轮廓待复核"),i.length>0&&!y&&$.push("尚未通过全层自检（FTT）"))),{hasPlan:u,deviceLoadState:s,deviceLoadError:l,deviceCount:i.length,placedCount:h,boundVerifiedCount:p,onlineCount:r,syncDirty:g,planAlert:j,fttRecord:y,deferred:c,blockers:$,readyForFormalFreeze:!c&&s==="loaded"&&i.length>0&&$.length===0}}function Yd(e,t){return(e.pointMappings??[]).map(a=>{const n=t.find(i=>i.id===a.deviceId&&i.projectId===e.projectId&&(!e.floorId||i.floorId===e.floorId)),s=n?.telemetry[a.pointKey],l=!!s&&s.value!=null&&Number.isFinite(Date.parse(s.collectedAt));return{deviceId:n?.id??"",deviceName:n?.name??"设备资料不可用",pointName:s?.label??a.pointKey,value:l?`${s.value}${s.unit?" "+s.unit:""}`:"暂无采样",interval:"",lastSeen:l?s.collectedAt:"",quality:l?s.stale?"delayed":"online":"unknown"}})}function dl(e,t,a=[]){if(e.managedFloorMode==="selected")return[];const n=new Set(t.map(l=>l.kind==="roof"?"RF":l.kind==="below"?`B${Math.abs(l.level)}`:`${l.level}F`));for(const l of a)if(l.projectId===e.projectId)for(const i of l.floors)i.previousBuildingId===e.id&&i.kind==="below"&&n.add(`B${Math.abs(i.level)}`);const s=[];for(let l=1;l<=e.aboveFloors;l+=1){const i=`${l}F`;n.has(i)||s.push({kind:"above",level:l,name:i})}for(let l=1;l<=e.belowFloors;l+=1){const i=`B${l}`;n.has(i)||s.push({kind:"below",level:-l,name:i})}return e.hasRoof&&!n.has("RF")&&s.push({kind:"roof",level:99,name:"RF"}),s}function Wn(e,t){return`<button type="button" class="dep-info-btn" data-info-note="${o(t)}" aria-haspopup="dialog" aria-label="${o(e)}" aria-expanded="false">${Le("info",14)}</button>`}function Vs(e){const t=[...new Set([e.province?.trim(),e.city?.trim()].filter(n=>!!n))];let a=e.address?.trim()??"";for(const n of t)a.startsWith(n)&&(a=a.slice(n.length).replace(/^[\s·，,]+/u,""));return t.join("")+a}function Ai(e){const t=new Map;for(const a of e.tree.buildings){const n=t.get(a.projectId);n?n.push(a.id):t.set(a.projectId,[a.id])}return e.tree.projects.map(a=>({project:a,buildingIds:t.get(a.id)??[],partial:!e.hasFullSpatialInventory,editable:e.caps.updateProject&&(e.canEdit||!!e.session.scope.projectProfileWriteIds?.includes(a.id))})).sort((a,n)=>a.project.name.localeCompare(n.project.name,"zh-CN",{numeric:!0}))}const Xt=e=>"building"in e?e.building:e.project,es=e=>"building"in e?"楼宇":"项目";function Zl(e,t){return e.tree.buildings.filter(a=>a.projectId===t.id).map(a=>{const n=e.tree.floors.filter(c=>c.buildingId===a.id),s=!e.hasFullSpatialInventory,l=n.filter(c=>c.kind==="above").length,i=n.filter(c=>c.kind==="below").length;return{building:a,project:t,buildingIds:[a.id],partial:s,floorCount:l+i,floors:!n.length&&a.managedFloorMode==="deferred"?s?"暂无可见楼层":"尚未建档":i?`${l}，地下 ${i}`:String(l),editable:e.canEdit&&e.caps.updateBuilding&&e.session.scope.allowedBuildingIds.includes(a.id)}}).sort((a,n)=>a.building.name.localeCompare(n.building.name,"zh-CN",{numeric:!0}))}const Xd=[["cards","卡片","layout-grid"],["map","地图","map"],["list","列表","list"]];function Jd(e){return'<div class="pacom-tabs catalog-switch" role="tablist" aria-label="项目显示方式">'+Xd.map(([t,a,n])=>`<button type="button" role="tab" class="pacom-tab" aria-label="${a}" aria-controls="catalog-panel" id="catalog-tab-${t}" aria-selected="${e===t}" tabindex="${e===t?0:-1}" data-directory-mode="${t}">${Le(n)}<span class="catalog-view-label" aria-hidden="true">${a}</span></button>`).join("")+"</div>"}function Qd(e,t=!1){const a=Xt(e),n=es(e),s=t?"pd-thumb":"pd-cover",l="暂无"+n+"图片",i=`<span class="pd-placeholder-mark" aria-hidden="true">${Le("image",t?16:20)}${t?"":'<span class="pd-missing-caption">'+l+"</span>"}</span>`,c=a.imageUrl?.trim();return`<span class="${s}${c?"":" is-placeholder"}" role="img" aria-label="${o(a.name)}${c?"封面":l}">
    ${c?`<img alt="" src="${o(c)}"><template>${i}</template>`:i}</span>`}function pl(e,t){const a=Xt(e),n="building"in e;return`<button type="button" class="${t}" ${n?"data-drill-building":"data-open-project"}="${o(a.id)}" aria-label="打开${o(a.name)}">${o(a.name)}</button>`}function Gs(e,t){const a=Xt(e),n=es(e),s="building"in e,l=o("catalog-menu-"+t+"-"+a.id),i=c=>`<button type="button" role="menuitem" tabindex="-1" ${c?s?"data-edit-catalog-building":"data-edit-catalog-project":s?"data-view-catalog-building":"data-view-catalog-project"}="${o(a.id)}">${Le(c?"pencil-line":"eye")}<span>${c?"编辑":"查看"}${n}</span></button>`;return`<div class="pd-actions"><button type="button" class="pd-more" data-project-more="${o(a.id)}" aria-label="${o(a.name)}的更多操作" aria-haspopup="menu" aria-expanded="false" aria-controls="${l}"><span class="pd-more-face">${Le("more-horizontal")}</span></button>
    <div class="pd-menu" id="${l}" tabindex="-1" popover="manual" role="menu" aria-label="${o(a.name)}的操作">${i(!1)}${e.editable?i(!0):""}</div></div>`}function io(e,t,a=""){const n=t?.trim();return`<div class="pd-fact ${a}"><dt>${e}</dt><dd${n?"":' class="is-missing"'}>${o(n||"未填写")}</dd></div>`}function Zs(e){return e.areaSqm!=null&&Number.isFinite(e.areaSqm)?e.areaSqm.toLocaleString("zh-CN")+" m²":e.areaVerification==="unverified"?"待核实":"未填写"}function ul(e,t){const a=t==="card"?"h3":"h4",{project:n}=e,s="building"in e?io(e.partial?"可见楼层":"楼层",e.floors)+io("建筑面积",Zs(e.building)):io("项目类型",n.projectType)+io(e.partial?"可见楼宇数量":"楼宇数量",String(e.buildingIds.length))+io("项目地址",Vs(n))+io("项目说明",n.description,"is-description");return Ks(e)+`<div class="pd-summary-body"><header class="pd-title-row"><${a} class="pd-project-title">${pl(e,"pd-title-link")}</${a}>${Gs(e,t)}</header>${"building"in e?'<p class="space-kind-caption">'+o(e.building.usage?"楼宇 · "+e.building.usage:"楼宇")+"</p>":""}<dl class="pd-project-facts">${s}</dl></div>`}function Ks(e,t=!1){const a=Xt(e);return`<button class="pd-image-link" type="button" tabindex="-1" data-catalog-image="${o(a.id)}" aria-label="通过图片打开${o(a.name)}">${Qd(e,t)}</button>`}function Jr(e,t){return`<h3 class="catalog-section">${t}<span class="catalog-badge">${e}</span></h3>`}function ep(e,t,a){const n=e[0]?es(e[0]):"项目",s=n==="楼宇",l=p=>"building"in p?p.floorCount:p.buildingIds.length,i=[...e].sort((p,r)=>{const m=Xt(p).name.localeCompare(Xt(r).name,"zh-CN",{numeric:!0});return t==="name"?m*(a?1:-1):(l(p)-l(r))*(a?1:-1)||m}),c=(p,r)=>`<th scope="col"${p===t?' aria-sort="'+(a?"ascending":"descending")+'"':""}><button class="pd-sort" type="button" data-sort="${p}" aria-label="按${r}${p===t&&a?"降序":"升序"}排列">${r}${Le(p===t?"chevron-down":"chevrons-up-down",12)}</button></th>`,u=(e.some(p=>p.partial)?"可见":"")+(s?"楼层":"楼宇数量");function h(p){return"building"in p?[p.floors,Zs(p.building)]:[p.project.projectType||"未填写",String(p.buildingIds.length),Vs(p.project)||"未填写"]}return Jr(i.length,n)+`<div class="pd-tablebox"><table class="pd-table" aria-label="${n}列表"><colgroup><col class="col-image"><col class="col-name">${s?"":'<col class="col-type">'}<col class="col-count"><col><col class="col-more"></colgroup>
    <thead><tr><th scope="col" aria-label="${n}图片"></th>${c("name",n+"名称")}${s?"":'<th scope="col">项目类型</th>'}${c("count",u)}<th scope="col">${s?"建筑面积":"项目地址"}</th><th scope="col" aria-label="更多操作"></th></tr></thead>
    <tbody>${i.map(p=>`<tr><td>${Ks(p,!0)}</td><td>${pl(p,"pd-row-name")}</td>${h(p).map(r=>"<td>"+o(r)+"</td>").join("")}<td>${Gs(p,"row")}</td></tr>`).join("")}</tbody></table>
    <ul class="pd-mobile-list" aria-label="${n}列表">${i.map(p=>`<li>${Ks(p,!0)}<button type="button" class="pd-compact-open" ${"building"in p?"data-drill-building":"data-open-project"}="${o(Xt(p).id)}" aria-label="打开${o(Xt(p).name)}"><span class="pd-compact-name">${o(Xt(p).name)}</span><span>${"building"in p?u+" "+o(p.floors)+"　"+Zs(p.building):o(p.project.projectType||"类型未填写")+"　"+u+" "+p.buildingIds.length}</span>${"building"in p?"":"<span>"+o(Vs(p.project)||"地址未填写")+"</span>"}</button>${Gs(p,"compact")}</li>`).join("")}</ul></div>`}function tp(e){return Jr(e.length,e[0]?es(e[0]):"项目")+'<div class="catalog-grid">'+e.map(t=>`<article class="pd-card" aria-label="${o(Xt(t).name)}">${ul(t,"card")}</article>`).join("")+"</div>"}function Mi(e,t="项目"){return`<section id="catalog-panel" role="tabpanel" aria-labelledby="catalog-tab-${e}" class="catalog-panel pacom-project-directory" data-object-directory="${t}" data-mode="${e}"></section>`}const Ys={北京市:["北京市"],天津市:["天津市"],河北省:["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"],山西省:["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"],内蒙古自治区:["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"],辽宁省:["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"],吉林省:["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"],黑龙江省:["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"],上海市:["上海市"],江苏省:["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"],浙江省:["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"],安徽省:["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"],福建省:["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"],江西省:["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"],山东省:["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"],河南省:["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"],湖北省:["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"],湖南省:["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"],广东省:["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"],广西壮族自治区:["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"],海南省:["海口市","三亚市","三沙市","儋州市","五指山市","琼海市","文昌市","万宁市","东方市","定安县","屯昌县","澄迈县","临高县","白沙黎族自治县","昌江黎族自治县","乐东黎族自治县","陵水黎族自治县","保亭黎族苗族自治县","琼中黎族苗族自治县"],重庆市:["重庆市"],四川省:["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"],贵州省:["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"],云南省:["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"],西藏自治区:["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"],陕西省:["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"],甘肃省:["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"],青海省:["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族自治州"],宁夏回族自治区:["银川市","石嘴山市","吴忠市","固原市","中卫市"],新疆维吾尔自治区:["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市","北屯市","铁门关市","双河市","可克达拉市","昆玉市","胡杨河市","新星市","白杨市"],台湾省:["台北市","新北市","桃园市","台中市","台南市","高雄市","基隆市","新竹市","嘉义市","新竹县","苗栗县","彰化县","南投县","云林县","嘉义县","屏东县","宜兰县","花莲县","台东县","澎湖县"],香港特别行政区:["香港特别行政区"],澳门特别行政区:["澳门特别行政区"]},Qr=["办公","商业","酒店","医疗","教育","科研","文化体育","住宅","工业","数据中心","混合用途","其他"],ec={"Asia/Shanghai":"中国标准时间（UTC+08:00）","Asia/Hong_Kong":"香港时间（UTC+08:00）","Asia/Macau":"澳门时间（UTC+08:00）","Asia/Taipei":"台北时间（UTC+08:00）",UTC:"协调世界时（UTC）"},ap=[...new Set([...Object.keys(ec),...Intl.supportedValuesOf?.("timeZone")??[]])],tc=e=>ec[e]??e;function np(e){return{香港特别行政区:"Asia/Hong_Kong",澳门特别行政区:"Asia/Macau",台湾省:"Asia/Taipei"}[e]??"Asia/Shanghai"}function ac(e){return e.floors.map(t=>'<button type="button" class="space-level-link" data-show-space="'+o(e.id)+'" data-space-floor="'+o(t.id)+'" data-open-drawing>'+o(t.name)+"</button>").join("")}function nc(e,t){if(!e.length)return"";const n=[...e].sort((s,l)=>+(s.kind!=="outdoor")-+(l.kind!=="outdoor")).map(s=>{const l=s.kind==="outdoor",i=l?"":ac(s);return'<div class="pd-space-row"><div class="pd-space-label">'+Le(l?"map":"layers",16)+'<button class="space-name-link" type="button" data-show-space="'+o(s.id)+'"'+(l?" data-open-drawing":"")+">"+o(s.name)+"</button>"+(s.usage?"<span>"+o(s.usage)+"</span>":"")+"</div>"+(i?'<div class="pd-space-links">'+i+"</div>":"")+"</div>"}).join("");return'<section class="pd-spaces" aria-label="'+t+'"><h3 class="catalog-section">'+t+'</h3><div class="pd-space-group">'+n+"</div></section>"}function ba(e,t){return t?"<dt>"+e+"</dt><dd>"+o(t)+"</dd>":""}function Kl(e,t){if(!e||!/(?:Z|[+-]\d{2}:\d{2})$/.test(e)||!Number.isFinite(Date.parse(e)))return"暂无历史记录";const a=new Date(e);try{return t?new Intl.DateTimeFormat("zh-CN",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(a):a.toISOString().slice(0,16).replace("T"," ")+" UTC"}catch{return a.toISOString().slice(0,16).replace("T"," ")+" UTC"}}function oc(e,t,a){const n=e.location,s=Vr(n);return'<details class="pd-section" data-system-info><summary>系统信息'+Le("chevron-down",14)+"</summary><dl><dt>"+t+' ID</dt><dd class="pd-id"><code title="'+o(e.id)+'">'+o(e.id)+'</code><button type="button" data-copy-id aria-label="复制完整'+t+' ID">复制</button></dd>'+ba("创建时间",Kl(e.createdAt,a))+ba("最近修改",Kl(e.updatedAt,a))+(s&&Ga(n?.crs)?ba(t+"位置",s+"（"+wo(n?.crs)+"）"):"")+'</dl><span role="status" class="pd-copy-status"></span></details>'}function sc(e,t,a){const n=t==="项目"?"data-open-edit-proj":"data-profile-edit-building";return'<header class="pd-profile-header"><h2>'+o(e)+"</h2>"+(a?'<button type="button" class="pacom-btn pd-edit" '+n+' aria-label="编辑'+t+'">'+Le("pencil-line",16)+"编辑</button>":"")+'<button type="button" class="pd-icon-button pd-close" aria-label="关闭资料">'+Le("x",16)+"</button></header>"}function ic(e,t){return e&&(/^data:image\/(?:webp|jpeg|png);base64,/i.test(e)||/^(?:https?:|blob:|\.{0,2}\/)/i.test(e))?'<a class="pd-cover-original" href="'+o(e)+'" target="_blank" rel="noopener noreferrer" aria-label="查看'+o(t)+'原图"><img class="pd-profile-cover" src="'+o(e)+'" alt="'+o(t)+'"></a>':'<div class="pd-profile-cover pd-empty-cover">'+Le("image",20)+"<span>暂无图片</span></div>"}function op(e,t,a,n){const s=e.location,l=Od(e),i=l?'<a href="'+o(l)+'" target="_blank" rel="noopener noreferrer">在地图中查看</a>':"",c=s?.confirmed&&Un(s)&&Ga(s.crs)&&t?'<details class="pd-section" data-recorded-map><summary><span>'+Le("map-pin",16)+"项目位置</span>"+Le("chevron-down",14)+'</summary><div class="pd-map-slot"><figure hidden><div class="pd-map-plane"><img alt="项目位置" draggable="false"><span aria-hidden="true" class="pd-position-pin">'+Le("map-pin",20)+'</span></div><figcaption class="reg-map-attribution"></figcaption></figure><span role="status"></span></div>'+(i||'<button type="button" class="pd-map-link" data-expand-recorded-map disabled>在地图中查看</button>')+"</details>":i?'<div class="pd-section pd-location-external">'+Le("map-pin",16)+"项目位置 "+i+"</div>":"";return sc(e.name,"项目",a)+(n?'<p class="pacom-row-sub pd-owner">'+o(n)+"</p>":"")+ic(e.imageUrl,e.name+"项目封面")+"<dl>"+ba("项目类型",e.projectType)+ba("所在地",[...new Set([e.province,e.city].filter(Boolean))].join(""))+ba("详细地址",e.address)+ba("时区",e.timezone?tc(e.timezone):void 0)+ba("项目说明",e.description)+"</dl>"+c+oc(e,"项目",e.timezone)}function sp(e,t,a,n,s){return sc(e.name,"楼宇",s)+'<p class="pacom-row-sub pd-owner">'+o(t.name)+"</p>"+ic(e.imageUrl,e.name+"楼宇图片")+"<dl>"+ba("楼宇类型",e.usage)+ba(n?"可见楼层":"楼层",a)+ba("建筑面积",Zs(e))+ba("楼宇地址",e.address)+ba("楼宇说明",e.description)+"</dl>"+oc(e,"楼宇",t.timezone)}function ip(e){const t=[...e.querySelectorAll("details.pd-section")],a=new Set;for(const i of t)i.onclick=c=>{c.target.closest("summary,[data-expand-recorded-map]")&&a.add(i)};function n(){if(!(!e.open||!e.isConnected)){for(const i of t)a.has(i)||(i.open=!0);for(const i of t){if(e.scrollHeight<=e.clientHeight+1)break;a.has(i)||(i.open=!1)}}}n();const s=new ResizeObserver(n);s.observe(e),document.fonts?.ready.then(n);const l=e.querySelector("[data-copy-id]");return l&&(l.onclick=async()=>{const i=e.querySelector(".pd-id code"),c=e.querySelector(".pd-copy-status");try{await navigator.clipboard.writeText(i.textContent??""),c.textContent="已复制完整 ID。"}catch{const u=window.getSelection(),h=document.createRange();h.selectNodeContents(i),u?.removeAllRanges(),u?.addRange(h),c.textContent="请复制选中的完整 ID。"}}),()=>s.disconnect()}function lp(e,t,a,n,s=!1,l=!1){const i=e.floors.find(g=>g.id===a),c=n.filter(g=>e.relatedBuildingIds.includes(g.id)).map(g=>g.name).join("、"),u=i?.name??e.name,h=i?t.name+" / "+e.name:t.name,p='<header class="pd-profile-header"><h2>'+o(u)+'</h2><button type="button" class="pd-icon-button pd-close" aria-label="关闭资料">'+Le("x",16)+'</button></header><p class="space-parent">'+o(h)+"</p>",r=Wo[e.kind],m="<dl>"+(!i&&e.name!==r?ba("空间类型",r):"")+ba("用途",e.usage)+'<dt>关联楼宇</dt><dd class="space-related-value"><span>'+o(c||(l?"暂无可见楼宇":"仅项目入口"))+"</span>"+(!i&&s&&n.length?'<button type="button" class="space-section-action" data-sp="relations">编辑关联楼宇</button>':"")+"</dd></dl>";return i?p+m:e.kind==="outdoor"?p+m+'<section class="space-profile-section"><header class="space-section-head" data-space-boundary><h3>地表边界</h3>'+(s?'<button type="button" class="space-section-action" data-sp="boundary">'+(e.boundary?.length?"编辑边界":"绘制边界")+"</button>":"")+"</header><p>"+(e.boundary?.length?"已登记边界":"尚未登记边界")+"</p></section>":p+m+'<section class="space-profile-section"><header class="space-section-head" data-space-levels><h3>地下楼层</h3>'+(s?'<button type="button" class="space-section-action" data-sp="levels">'+Le("plus",16)+" 添加地下楼层</button>":"")+"</header>"+e.floors.map(g=>'<button class="space-floor-row" type="button" data-open-drawing aria-label="'+o(g.name)+'" data-show-space="'+o(e.id)+'" data-space-floor="'+o(g.id)+'">'+o(g.name)+"<small>"+(g.sheets?.draft||g.sheets?.current||g.plan?"查看图纸":"暂无图纸")+"</small>"+Le("chevron-right",16)+"</button>").join("")+(e.floors.length?"":"<p>暂无可访问的地下楼层。</p>")+"</section>"}function Ts(e,t,a,n,s,l){return!n||!a.canEditDeployment||!va(t,a,e)?"删除需要整个楼层的管理权限。":l?.state!=="loaded"||!s||s.some(i=>i.floorId!==e)?"整层设备清单尚未核实，请重新读取。":_r(s)}function Yl(e,t,a,n,s,l,i){const c=a.buildings.filter(f=>e==="project"?f.projectId===t:f.id===t),u=new Set(c.map(f=>f.id)),h=e==="project"?t:c[0]?.projectId,p=e==="project"?(a.projectSpaces??[]).filter(f=>f.projectId===t):[],r=[...a.floors.filter(f=>u.has(f.buildingId)),...p.flatMap(f=>f.floors)],m=[e==="project"&&c.length?"楼宇":"",p.length?"共用区域":"",r.length?"楼层":""].filter(Boolean),g=m.length?"将一并删除所属"+m.join("、")+"及其配置。删除后无法恢复。":"删除后无法恢复。",j=s&&n.canEditDeployment&&h!==void 0&&a.projects.some(f=>f.id===h)&&n.allowedProjectIds.includes(h)&&c.every(f=>n.allowedBuildingIds.includes(f.id))&&p.every(f=>n.allowedProjectSpaceIds?.includes(f.id))&&r.every(f=>n.allowedFloorIds.includes(f.id)&&!Ft(n,f.id))&&(r.length>0||!Ft(n)),x=new Map;for(const f of r){const W=l.get(f.id);j&&W&&i[f.id]?.state==="loaded"&&W.every(O=>O.floorId===f.id)&&x.set(f.id,W)}const E=new Map;let b=!1;function y(){if(!j)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!b&&E.size)return{state:"retry",reason:[...E.values()].some(O=>O==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if(x.size!==r.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const f=_r([...x.values()].flat());return{state:f?"blocked":"ready",reason:f}}async function $(f,W){if(b||!j)return;const O=r.filter(ne=>!x.has(ne.id));b=!0;try{for(let ne=0;ne<O.length&&W();ne+=4)await Promise.all(O.slice(ne,ne+4).map(async oe=>{try{const z=await f(oe.id);if(z.some(T=>T.floorId!==oe.id))throw new Error("设备清单与楼层不符");x.set(oe.id,z),E.delete(oe.id)}catch(z){E.set(oe.id,Fa(z).status)}}))}finally{b=!1}}return{kind:e,id:t,impact:g,status:y,readMissing:$}}function Sn(e,t,a="layers",n="deployment",s=e){const l=n==="home"?"data-go-create-first-project":"data-open-new-proj";return`<section class="dep-first-project" aria-label="项目空状态">
    <span class="dep-first-icon" aria-hidden="true">${Le(a,20)}</span>
    <h3>${s?"尚无项目":"暂无可访问的项目"}</h3>
    <p>${e?"创建项目后，即可创建楼宇并配置楼层。":"请联系机构管理员开通项目访问权限。"}</p>
    ${e&&t?`<button type="button" class="pacom-btn" ${l}="1">${Le("plus",16)} 创建项目</button>`:n==="home"&&!e?'<button type="button" class="pacom-btn" data-go-account>查看账号与权限</button>':""}
  </section>`}function To(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function rp(e,t,a,n="cards",s){const{tree:l,canEdit:i,caps:c}=e;if(l.projects.length===0)return Sn(i,c.spatial,"layers","deployment",e.hasFullSpatialInventory);const u=l.projects.find(p=>p.id===e.activeProjectId);if(e.viewScope.level==="all-projects"||!u)return Mi(n);const h=l.buildings.filter(p=>p.projectId===u.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const p=h.find(j=>j.id===e.activeBuildingId)??h[0]??null;if(!p)return Mi(n,"楼宇");const r=e.sortedBuildingFloors(p.id);if(e.projectDrill==="floor"){const j=r.find(x=>x.id===e.activeFloorId)??r[0];if(j){if(e.session.scope.deploymentAccess==="project-directory"){const x=l.zones.filter(E=>E.floorId===j.id);return lc(u.name,p.name,j.name)+'<h3 class="dep-project-root-name">功能区</h3>'+(x.length?'<ul class="pacom-list">'+x.map(E=>"<li>"+o(E.name)+"</li>").join("")+"</ul>":'<p class="pacom-row-sub">暂无可访问的功能区。</p>')}return mp(e,u,p,r,j,t,a)}}const m=(l.projectSpaces??[]).filter(j=>j.projectId===u.id&&j.relatedBuildingIds.includes(p.id));return'<div class="dep-building-summary">'+dp(u.name)+'<span class="pacom-row-sub dep-project-managed-description">'+o(cp(r,e.hasFullSpatialInventory))+"</span></div>"+(s?.mode==="plan"&&s.floor?Ud(e,p,s.floor):up(e,p))+'<div class="dep-building-related">'+nc(m,"关联空间")+"</div>"}return Mi(n,"楼宇")}function cp(e,t){const a=e.filter(l=>l.kind!=="roof").length,n=e.filter(l=>l.kind==="below").length;return(t?"已建档":"可见")+" "+a+" 层"+(n?"（其中地下 "+n+" 层）":"")}function dp(e){return`<nav class="dep-project-location" aria-label="返回上级"><button type="button" class="dep-project-location-link" data-proj-drill="overview" aria-label="返回项目 ${o(e)}">${Le("arrow-left",14)} 返回项目</button></nav>`}function lc(e,t,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${o(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${o(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(t)}</span>`}
  </nav>`}function pp(e,t){const a=e.tree.buildings.find(u=>u.id===t),n=a?e.sortedBuildingFloors(t):[],s=n.length?n.some(u=>Ft(e.session.scope,u.id)):Ft(e.session.scope);if(!a||!e.canEdit||!e.caps.spatial||s)return"";const l=e.hasFullSpatialInventory&&a.managedFloorMode==="whole"?dl(a,n,e.tree.projectSpaces).length:0,i=o(t),c=(u,h)=>'<button type="button" tabindex="-1" class="catalog-floor-action" role="menuitem" '+u+">"+o(h)+"</button>";return(n.some(u=>!u.areaSqm)?c('data-batch-fill-area="'+i+'"',"批量填面积"):"")+(n.length&&l?c('data-fill-missing-floors="'+i+'"',"补齐缺失 "+l+" 层"):"")+(n.length>0&&n.every(u=>u.plan)?c('data-open-batch-modal="1"',"批量替换底图"):"")}function up(e,t){const{caps:a}=e,n=e.sortedBuildingFloors(t.id),s=n.length?n.some($=>Ft(e.session.scope,$.id)):Ft(e.session.scope),l=e.canEdit&&!s,i=e.session.scope.deploymentAccess==="project-directory",c=To(l,a.spatial,"待后端空间建档接口对接"),u=n.filter($=>_s($,i)==="missing"),h=n.filter($=>$.plan?.imageUrl).length,p=h+u.length<n.length,r=u.length,m=r===1?u[0]:null,g=n.filter($=>e.tree.zones.filter(f=>f.floorId===$.id).length===0).length;e.hasFullSpatialInventory&&t.managedFloorMode==="whole"&&dl(t,n,e.tree.projectSpaces);const x=n.filter($=>!$.areaSqm).filter($=>$.kind==="above"?!0:$.kind==="below"?e.batchAreaIncludeBelow:$.kind==="roof"?e.batchAreaIncludeRoof:!1),E=e.floorListSearch.trim().toLowerCase(),b=E&&n.some($=>$.name.toLowerCase()===E),y=n.filter($=>{if(b&&$.name.toLowerCase()!==E||e.floorListFilter==="missing_plan"&&_s($,i)!=="missing"||!i&&e.floorListFilter==="missing_zone"&&e.tree.zones.some(f=>f.floorId===$.id))return!1;if(E){const f=e.tree.zones.filter(W=>W.floorId===$.id).map(W=>W.name).join(" ");if(!`${$.name} ${f}`.toLowerCase().includes(E))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    ${l&&a.spatial&&n.length?`<div class="dep-drill-bar">
      <div class="pacom-unified-head-actions">
        ${n.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${c}>新增楼层</button>`:""}
        ${m?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!l||!a.spatial?"0.45":"1"};">
                 <span>上传 ${o(m.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${o(m.id)}" accept="image/*" data-upload-floor="${o(m.id)}" ${c} />
               </label>`:r>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${c}>批量上传底图</button>`:""}
      </div>
    </div>`:""}

    ${n.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${Le("layers",20)}</div>
          <strong class="dep-empty-title">${e.hasFullSpatialInventory?"暂无楼层":"暂无可访问的楼层"}</strong>
          <span class="pacom-row-sub">${l&&a.spatial?"添加楼层后即可上传图纸。":"请联系项目管理员核对楼层资料和访问权限。"}</span>
          ${l&&a.spatial?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1">新增楼层</button>':""}
        </div>`:`
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="all"}" data-floor-list-filter="all">全部记录 ${n.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">${p?"已知缺图":"缺底图"} ${r}</button>
              ${i?"":`<button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_zone"}" data-floor-list-filter="missing_zone">缺功能区 ${g}</button>`}
            </div>
            <input class="pacom-input" name="floorListSearch" style="width:220px;" data-floor-list-search placeholder="搜索楼层或功能区…" value="${o(e.floorListSearch)}" aria-label="搜索楼层或功能区" />
          </div>
        </div>

        ${e.batchAreaOpen?`<form data-apply-batch-area="${o(t.id)}" class="pacom-card" style="padding:14px 16px; gap:10px;">
                 <div style="display:flex; align-items:flex-end; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                   <div style="display:flex; align-items:flex-end; gap:14px; flex-wrap:wrap;">
                     <label class="dep-field" style="width:190px;">
                       <span class="dep-field-label">标准层面积 (m²)</span>
                       <input class="pacom-input" name="batchStdArea" type="number" step="0.1" min="1" placeholder="填写实际标准层面积" required ${c} />
                     </label>
                     <div style="display:flex; align-items:center; gap:14px; padding-bottom:6px; font-size:13px; color:var(--pacom-text-secondary); flex-wrap:wrap;">
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incBelow" data-batch-area-opt="below" ${e.batchAreaIncludeBelow?"checked":""} />包含地下层</label>
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incRoof" data-batch-area-opt="roof" ${e.batchAreaIncludeRoof?"checked":""} />包含屋面层（RF）</label>
                     </div>
                   </div>
                   <div style="display:inline-flex; gap:8px;">
                     <button type="button" class="pacom-btn pacom-btn--sm" data-close-batch-area="1">取消</button>
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${x.length===0||!l||!a.spatial?"disabled":""}>应用至 ${x.length} 个空缺层</button>
                   </div>
                 </div>
                 <span class="pacom-row-sub">默认回填尚未填写面积的地上标准层。可另选屋面层（RF）和地下层。</span>
               </form>`:""}

        <div class="pacom-table-card">
          <div class="pacom-table-wrap">
            <table class="pacom-table">
              <thead>
                <tr>
                  <th>楼层</th>
                  <th>建筑面积</th>
                  <th>楼层图</th>
                  <th>功能区</th>
                  <th style="text-align:right;">操作</th>
                </tr>
              </thead>
              <tbody>
                ${y.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':y.map($=>{const f=e.tree.zones.filter(O=>O.floorId===$.id),W=_s($,i);return`
                            <tr style="cursor:pointer;" data-drill-floor="${o($.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${W==="available"?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${o($.name)}</strong>
                                  ${$.managementBoundary?.mode==="partial"?`<small class="pacom-row-sub">${o($.managementBoundary.areaName)}</small>${Gn($)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:""}
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${$.areaSqm?`${$.areaSqm} m²`:"—"}</span></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${$.plan?.imageUrl?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${o(t.name)} ${o($.name)} 平面底图" data-lb-src="${o($.plan.imageUrl)}" title="查看大图"><img src="${o($.plan.imageUrl)}" alt="${o($.name)}" /></button>
                                         <span class="pacom-badge ${e.planChangeAlerts[$.id]?"pacom-badge--warning":"pacom-badge--online"}">${e.planChangeAlerts[$.id]?"换图待核对":"已就绪"}</span>`:W==="unreported"?'<span class="pacom-row-sub">未提供图纸信息</span>':'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  ${l&&a.spatial?`<label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1">
                                    <span>${$.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${o($.id)}" accept="image/*" data-upload-floor="${o($.id)}" ${c} />
                                  </label>`:""}
                                </div>
                              </td>
                              <td>
                                ${f.length>0?`<span>${f.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${o(f.slice(0,2).map(O=>e.getZoneLabel(O.id)).join("、"))}${f.length>2?"…":""}</span>`:`<span class="pacom-row-sub">${i?"暂无可见功能区":"未划分"}</span>`}
                              </td>
                              <td>
                                <div style="display:flex; justify-content:flex-end; gap:6px;">
                                  <button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="${o($.id)}">${l?"配置楼层":"查看楼层"}</button>
                                </div>
                              </td>
                            </tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="pacom-table-footer">
            <span>${y.length} / ${n.length} 条记录 · ${i?"可查看图纸":"已传底图"} ${h}</span>
          </div>
        </div>`}
    </div>
  `}function mp(e,t,a,n,s,l,i){const{canEdit:c,caps:u}=e,h=To(c,u.spatial,"待后端空间建档接口对接"),p=To(c,u.floorDocs,"待后端工程资料接口对接"),r=e.tree.zones.filter(y=>y.floorId===s.id),m=e.floorDocs.filter(y=>y.floorId===s.id),g=e.floorDevices.filter(y=>y.floorId===s.id),j=e.floorDeviceLoadState?.[s.id],x=Ts(s.id,e.tree,e.session.scope,u.spatial,e.buildingDevicesByFloor.get(s.id),j),E=n.filter(y=>y.id!==s.id),b=c&&u.spatial&&va(e.tree,e.session.scope,s.id);return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${lc(t.name,a.name,s.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${s.plan?`底图 v${s.plan.planVersion}`:"待上传底图"} · ${r.length} 个功能区</span>
        </div>
      </div>
      ${s.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${o(s.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area"><button type="button" class="dep-whole-building" data-return-whole aria-label="返回整栋楼宇" title="整栋楼宇">${Le("building-2",16)}</button>${ll(n,s.id,"drill-floor-btn")}${s.plan?Gr():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${s.plan?l(s):""}
    <div class="dep-plan-preview-box" ${b?`data-single-floor-drop="${o(s.id)}"`:""}>
      ${s.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${o(a.name)} ${o(s.name)} 平面底图" data-lb-src="${o(s.plan.imageUrl)}">查看大图</button>
        ${b?`<label class="dep-plan-tool-btn dep-project-upload">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${o(s.id)}" accept="image/*" data-upload-floor="${o(s.id)}" ${h} />
        </label>`:""}
        ${!b||s.managementBoundary?.mode==="partial"||r.some(y=>y.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${o(s.id)}" ${h}>移除底图</button>`}
        ${l(s,!0)}
      </div>`:""}
      ${s.plan?i(s):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${Le("upload",20)}</div>
               <strong role="heading" aria-level="3" style="font-size:14px; color:var(--pacom-text-primary);">${o(s.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${b?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":c?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${b?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${o(s.id)}" accept="image/*" data-upload-floor="${o(s.id)}" ${h} />
               </label>`:""}
             </div>`}
    </div>


    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">${j?.state==="loaded"?`已关联 ${g.length} 台设备`:"设备清单待核实"} ｜ ${r.length} 个功能区</span>
      </div>
      <div class="pacom-settings-card">
        <div class="pacom-setting-row pacom-setting-row--end">
          <form data-save-floor="${o(s.id)}" style="display:flex; align-items:flex-end; gap:12px; flex-wrap:wrap; flex:1;">
            <label class="dep-field" style="width:120px;">
              <span class="dep-field-label">楼层名称</span>
              <input class="pacom-input" name="fName" value="${o(s.name)}" required ${h} />
            </label>
            <label class="dep-field" style="width:150px;">
              <span class="dep-field-label">建筑面积 (m²)</span>
              <input class="pacom-input" name="fArea" type="number" step="0.1" value="${o(s.areaSqm??"")}" placeholder="选填" ${h} />
            </label>
            <button type="submit" class="pacom-btn" ${h}>保存属性</button>
          </form>
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${o(s.id)}" ${x?`disabled title="${o(x)}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${r.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${m.length}）</button>
            </div>
            ${Wn("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?r.length>0&&E.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${o(s.id)}" ${h}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!c||!u.floorDocs?"not-allowed":"pointer"}; opacity:${!c||!u.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${o(s.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${o(s.id)}" style="display:none;" ${p} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${r.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${Zr.map(y=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${o(y.key)}" data-tpl-floor="${o(s.id)}" ${h}>+ ${o(y.label)}</button>`).join("")}
                    </div>
                  </div>`:r.map(y=>e.editingZoneId===y.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${o(y.id)}" data-zone-floor="${o(s.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${o(y.name)}" required ${h} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">功能区用途</span>
                                <select class="pacom-select" name="zCat" ${h}>
                                  ${Object.keys(uo).map($=>`<option value="${$}" ${y.category===$?"selected":""}>${uo[$]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${h}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${o(y.name)} <span class="pacom-badge pacom-badge--neutral">${o(uo[y.category]??y.category)}</span></span><span class="pacom-row-sub">${y.outline?yo(y,s)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${s.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${o(y.id)}" ${Gn(s)?'disabled title="请先复核局部部署边界"':h}>${y.outline?yo(y,s)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${o(y.id)}" ${h}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${o(y.id)}" ${h}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${o(s.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${o(s.name)} 东侧实验区" required ${h} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">功能区用途</span>
                  <select class="pacom-select" name="zoneCat" ${h}>
                    ${Object.keys(uo).map(y=>`<option value="${y}">${uo[y]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${h}>+ 添加功能区</button>
              </form>`:m.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':m.map(y=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${o(y.name)}</span>
                        <span class="pacom-row-sub">${o(y.boundScope)} · ${y.planVersion?`关联底图 v${y.planVersion}`:"未记录底图版本"} ｜ ${o(y.size)} ｜ ${o(y.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${o(y.id)}" data-doc-category="${o(y.id)}" aria-label="资料分类" style="width:108px;" ${To(c,u.manageDocs,"待后端资料分类接口对接")}>
                          ${Gd.map($=>`<option value="${$}" ${y.category===$?"selected":""}>${$}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${o(y.id)}">${y.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${o(y.id)}" ${To(c,u.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function fp(e){return`<div class="reg-address-control"><input id="reg-address" class="pacom-input" name="pAddr" type="text" role="combobox" aria-autocomplete="list"
    aria-controls="reg-places" aria-expanded="false" autocomplete="off" placeholder="区县、街道门牌或地点名称">
    <button type="button" class="reg-map-toggle" data-map-toggle aria-label="地图选点" title="地图选点" aria-expanded="false" aria-controls="reg-map">${Le("map-pin",16)}</button>
    <div id="reg-places" class="reg-places" role="listbox" aria-label="地点候选" hidden></div></div>
    <p class="reg-hint" data-search-status role="status" hidden></p>
    <section id="reg-map" class="reg-map" aria-label="核对项目位置" hidden>
      <div class="reg-map-view" tabindex="0" role="group" aria-label="地图选点，方向键移动，回车选择中心位置" data-map-canvas>
        <img data-map-image alt="" draggable="false" hidden><span class="reg-map-pin" hidden>${Le("map-pin",20)}</span>
        <div class="reg-map-zoom"><button type="button" aria-label="放大地图" data-map-zoom="1">${Le("plus",14)}</button><button type="button" aria-label="缩小地图" data-map-zoom="-1">${Le("minus",14)}</button></div>
        <span class="reg-map-attribution" data-map-attribution hidden></span></div>
      <div class="reg-map-actions"><span role="status" data-map-status></span><button type="button" data-map-use-address hidden>填入详细地址</button>
        ${e?'<button type="button" data-map-keep-address hidden>仅保留地址</button>':""}
        <button type="button" data-map-confirm>确认落点</button><button type="button" data-map-cancel>取消选点</button></div></section>
    ${e?'<p class="reg-hint" role="status" data-map-edit-note hidden></p>':'<div class="reg-position" hidden><span data-position-text></span><button type="button" data-map-address-only>仅保留地址</button></div>'}`}const Hn=e=>Math.log(Math.tan(Math.PI/4+e*Math.PI/360)),gp=e=>(2*Math.atan(Math.exp(e))-Math.PI/2)*180/Math.PI;function Nn(e,t){const a=e.bounds;return{lng:a.west+t.x*(a.east-a.west),lat:e.projection==="geographic"?a.north+t.y*(a.south-a.north):gp(Hn(a.north)+t.y*(Hn(a.south)-Hn(a.north))),crs:e.crs}}function za(e,t){const a=e.bounds;return{x:(t.lng-a.west)/(a.east-a.west),y:e.projection==="geographic"?(t.lat-a.north)/(a.south-a.north):(Hn(t.lat)-Hn(a.north))/(Hn(a.south)-Hn(a.north))}}function cn(e,t){if(!Vn(t))return;if(t.crs===e.crs)return t;const a=e.registrations?.find(n=>Qo(n.source,t))?.display;return Vn(a)&&a.crs===e.crs?a:void 0}function xa(e,t){if(!e||!Vn(t)||t.crs!==e.crs)return!1;const{west:a,east:n,south:s,north:l}=e.bounds;return t.lng>=a&&t.lng<=n&&t.lat>=s&&t.lat<=l}function Vn(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90&&Ga(e.crs)}function ti(e){const t=e.bounds;if(!Vn({lng:t.west,lat:t.north,crs:e.crs})||!Vn({lng:t.east,lat:t.south,crs:e.crs})||e.projection!==void 0&&!["geographic","web-mercator"].includes(e.projection)||e.projection!=="geographic"&&Math.max(Math.abs(t.north),Math.abs(t.south))>85.051129||t.west>=t.east||t.south>=t.north)throw Error("底图范围无效");const a=new URL(e.imageUrl,document.baseURI);if(a.origin!==location.origin||!/^https?:$/.test(a.protocol))throw Error("底图地址无效");return a.href}function ai(e,t){const a=document.createElement("a");a.textContent=t.attribution,/^https:\/\//.test(t.attributionUrl)&&(a.href=t.attributionUrl,a.target="_blank",a.rel="noopener noreferrer"),e.replaceChildren(...t.extentLabel?[t.extentLabel+" · "]:[],a),e.hidden=!1}function vp(e,t,a){const n=t.location,s=e.querySelector("img"),l=e.querySelector("figure"),i=s.parentElement,c=e.querySelector("[role=status]"),u=l.querySelector(".pd-position-pin"),h=e.querySelector("[data-expand-recorded-map]"),p=l.parentElement;let r,m,g;function j(){if(!m||!s.naturalWidth||!l.clientWidth||!l.clientHeight)return;const y=l.clientWidth,$=l.clientHeight,f=Math.max(y/s.naturalWidth,$/s.naturalHeight),W=r?Math.min((y-28)/s.naturalWidth,($-48)/s.naturalHeight):Math.max(f,Math.min(1,2*f)),O=s.naturalWidth*W,ne=s.naturalHeight*W,oe=(z,T,ae,B,re)=>{const ie=ae*T,ce=T<=z?(z-T)/2:Math.max(z-T,Math.min(0,z/2-ie));return Math.max(B-ie,Math.min(z-re-ie,ce))};i.style.width=O+"px",i.style.height=ne+"px",i.style.left=oe(y,O,m.x,14,14)+"px",i.style.top=oe($,ne,m.y,24,4)+"px"}const x=new ResizeObserver(j);x.observe(l);function E(){r&&(p.prepend(l),r.close(),r.remove(),r=void 0,j(),h?.focus({preventScroll:!0}))}h&&(h.onclick=()=>{if(!m||r)return;r=document.createElement("dialog"),r.className="pd-map-viewer";const y=t.name+" · 项目位置";r.setAttribute("aria-label",y),r.innerHTML='<header><h2></h2><button type="button" class="pd-icon-button" aria-label="关闭地图">'+Le("x",16)+"</button></header>",r.querySelector("h2").textContent=y,r.querySelector("button").onclick=E,r.oncancel=$=>{$.preventDefault(),E()},e.closest("dialog").append(r),r.append(l),r.showModal(),j()});const b=async()=>{if(!e.open){g?.abort(),g=void 0;return}if(m||g||!n?.confirmed)return;const y=g=new AbortController;c.textContent="正在读取地图…";try{const $=await a.frame({city:t.city,province:t.province,center:n},y.signal);if(y.signal.aborted)return;const f=ti($),W=cn($,n);if(!W||!xa($,W)){c.textContent=n.crs!==$.crs?"此底图与已保存位置的坐标系不同，暂时无法显示落点。":"已保存的位置超出此底图覆盖范围。";return}if(s.src=f,await s.decode(),y.signal.aborted)return;m=za($,W),u.style.left=m.x*100+"%",u.style.top=m.y*100+"%",ai(l.querySelector("figcaption"),$),l.hidden=!1,h&&(h.disabled=!1),j(),c.textContent=""}catch{y.signal.aborted||(c.textContent="地图暂时无法加载，重新展开可重试。")}finally{g===y&&(g=void 0)}};return e.addEventListener("toggle",b),e.open&&b(),()=>{g?.abort(),e.removeEventListener("toggle",b),x.disconnect(),r&&(r.close(),r.remove()),h&&(h.onclick=null)}}function bp(e,t,a,n,s,l,i,c){const u=M=>e.querySelector(M),h=u("[name=pAddr]"),p=u("#reg-places"),r=u("#reg-map"),m=u("[data-map-canvas]"),g=u("[data-map-image]"),j=u(".reg-map-pin"),x=u("[data-map-attribution]"),E=u("[data-map-toggle]"),b=u("[data-map-status]"),y=u("[data-search-status]"),$=e.querySelector("[data-map-keep-address]");let f=!1;const W=()=>c?c.preview():t.location;let O,ne=!1,oe=[],z=-1,T,ae,B,re,ie={x:.5,y:.5},ce=1,K=0,Ce=0,Re=1,X=1;const q=(M,V,J)=>Math.max(V,Math.min(J,M)),G=M=>{y.textContent=M,y.hidden=!M};function ee(){clearTimeout(T),ae?.abort(),oe=[],z=-1,p.hidden=!0,h.setAttribute("aria-expanded","false"),h.removeAttribute("aria-activedescendant"),G("")}function $e(){if(!ne||!O||!t.open||!m.clientWidth||!g.naturalWidth)return;const M=m.clientWidth,V=m.clientHeight,J=Math.max(M/g.naturalWidth,V/g.naturalHeight)*ce;Re=g.naturalWidth*J,X=g.naturalHeight*J,K=q(M/2-ie.x*Re,M-Re,0),Ce=q(V/2-ie.y*X,V-X,0),ie={x:(M/2-K)/Re,y:(V/2-Ce)/X},Object.assign(g.style,{width:Re+"px",height:X+"px",left:K+"px",top:Ce+"px"});const we=cn(O,t.pending??W());if(j.hidden=!xa(O,we),we&&!j.hidden){const se=za(O,we);j.style.left=K+se.x*Re+"px",j.style.top=Ce+se.y*X+"px"}}function Be(){r.hidden=!t.open,E.setAttribute("aria-expanded",String(t.open)),u("[data-map-confirm]").disabled=!ne||!xa(O,t.pending),u("[data-map-use-address]").hidden=!t.nearby||!xa(O,t.pending),$&&($.hidden=!t.pending&&!t.needsReview),t.open&&ne&&t.pending&&!xa(O,t.pending)&&(b.textContent="落点未在当前底图内，请重新选点或仅保留地址。"),l()}async function Ke(M){B?.abort(),re?.abort();const V=B=new AbortController;O=void 0,ne=!1,g.hidden=!0,j.hidden=!0,x.hidden=!0,b.textContent="正在读取底图…",Be();try{if(!a)throw Error();const J=await a.frame({...n(),center:M,zoom:t.zoom},V.signal);if(V.signal.aborted||i.aborted)return;const we=ti(J);O=J,ce=1;const se=cn(J,M);if(ie=se&&xa(J,se)?za(J,se):{x:.5,y:.5},g.src=we,await g.decode(),V.signal.aborted||i.aborted)return;ne=!0,g.hidden=!1,ai(x,J);const Ie=W();b.textContent=t.nearby||(t.pending?"请核对落点":Ie&&Ie.crs!==J.crs&&cn(J,Ie)?"原位置已按底图配准显示，可重新选点。":Ie&&Ie.crs!==J.crs?`当前坐标为 ${wo(Ie.crs)}，此底图为 ${wo(J.crs)}。可重新选点。`:"点击地图选择位置"),$e(),Be()}catch{if(V.signal.aborted||i.aborted)return;b.textContent="此范围的底图暂不可用，可保留手填地址。",Be()}}function fe(M){t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview},ee(),t.open=!0,Be(),Ke(M??t.pending??W())}function be(M){B?.abort(),re?.abort(),t.open=!1,M&&t.beforeMap&&(s.restore(t.beforeMap.fields),t.needsReview=t.beforeMap.needsReview),t.pending=void 0,t.nearby=void 0,t.beforeMap=void 0,Be(),E.focus({preventScroll:!0})}async function De(M,V){t.pending=M,t.source=V,t.nearby=void 0,b.textContent="落点待确认",$e(),Be(),re?.abort();const J=re=new AbortController;try{const we=await a?.reverse(M,J.signal);if(J.signal.aborted||i.aborted)return;t.nearby=we?.address??we?.label,ne&&xa(O,t.pending)&&(b.textContent=t.nearby?"附近："+t.nearby:"落点待确认"),Be()}catch{!J.signal.aborted&&!i.aborted&&(b.textContent=ne&&xa(O,t.pending)?"附近地址暂不可用，可确认当前落点。":"附近地址暂不可用，可保留手填地址。")}}function Me(M){const V=oe[M];V&&(ee(),Vn(V.point)&&(t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview}),s.apply(V),t.needsReview=!!t.location,t.nearby=void 0,t.pending=void 0,Vn(V.point)?(fe(V.point),De(V.point,"search"),m.focus({preventScroll:!0})):(c?.invalidate(),t.open&&be(!1),Be(),h.focus()))}function F(){t.beforeMap=void 0,c?.invalidate(),ee(),t.needsReview=!!t.location,t.pending=void 0,t.nearby=void 0,re?.abort(),t.open&&(B?.abort(),t.open=!1),Be()}h.addEventListener("compositionstart",()=>{f=!0,ee()}),h.addEventListener("compositionend",()=>{f=!1,D()}),h.addEventListener("input",D);function D(){F();const M=h.value.trim();if(f||M.length<2||!a)return;const V=ae=new AbortController;T=setTimeout(async()=>{try{const J=await a.search(M,n(),V.signal);if(V.signal.aborted||i.aborted)return;oe=J.slice(0,8),p.replaceChildren(),z=-1,oe.forEach((we,se)=>{const Ie=document.createElement("div");Ie.id="reg-place-"+se,Ie.dataset.place=String(se),Ie.setAttribute("role","option"),Ie.setAttribute("aria-selected","false"),Ie.textContent=we.label,p.append(Ie)}),p.hidden=!oe.length,h.setAttribute("aria-expanded",String(!!oe.length)),G(oe.length?"":"未找到候选，可保留手填地址。")}catch{!V.signal.aborted&&!i.aborted&&G("地址检索暂不可用，可保留手填地址。")}},250)}p.addEventListener("pointerdown",M=>M.preventDefault()),p.addEventListener("click",M=>{const V=M.target.closest("[data-place]");V&&Me(Number(V.dataset.place))}),h.addEventListener("blur",()=>ee()),h.addEventListener("keydown",M=>{if(f||M.isComposing||M.keyCode===229||!oe.length)return;if(M.key==="Enter"&&z>=0){M.preventDefault(),Me(z);return}if(!["ArrowDown","ArrowUp"].includes(M.key))return;M.preventDefault(),z=q(z+(M.key==="ArrowDown"?1:-1),0,oe.length-1),Array.from(p.children).forEach((J,we)=>J.setAttribute("aria-selected",String(we===z)));const V=p.children[z];h.setAttribute("aria-activedescendant",V.id),V.scrollIntoView({block:"nearest"})}),E.onclick=()=>{t.open?be(!0):(fe(),m.focus({preventScroll:!0}))},u("[data-map-confirm]").onclick=()=>{if(!ne||!t.pending||!xa(O,t.pending))return;const M=t.pending,V=t.location;(!V?.confirmed||!Qo(V,M))&&(t.location={...M,confirmed:!0,source:t.source,confirmedAt:new Date().toISOString()}),c?.reset(),t.needsReview=!1,be(!1)},u("[data-map-cancel]").onclick=()=>be(!0);function te(){t.location=void 0,c?.reset(),t.needsReview=!1,be(!1),(e.querySelector("[data-manual-position] > summary")??h).focus()}u("[data-map-address-only]").onclick=te,$&&($.onclick=te),u("[data-map-use-address]").onclick=()=>{t.nearby&&(h.value=t.nearby,l())};function je(M){!O||!ne||(O.extentLabel?(ce=q(ce*2**M,1,8),$e()):(t.zoom=q(t.zoom+M,3,18),Ke(Nn(O,ie))))}e.querySelectorAll("[data-map-zoom]").forEach(M=>M.onclick=()=>je(Number(M.dataset.mapZoom)));let U;m.addEventListener("pointerdown",M=>{!ne||M.button!==0||M.target.closest("button,a")||(m.setPointerCapture(M.pointerId),U={id:M.pointerId,x:M.clientX,y:M.clientY,start:{...ie},moved:!1})}),m.addEventListener("pointermove",M=>{if(!U||M.pointerId!==U.id)return;const V=M.clientX-U.x,J=M.clientY-U.y;Math.abs(V)+Math.abs(J)>4&&(U.moved=!0),U.moved&&(ie={x:U.start.x-V/Re,y:U.start.y-J/X},$e())}),m.addEventListener("pointercancel",()=>{U=void 0}),m.addEventListener("pointerup",M=>{if(!U||M.pointerId!==U.id||!O||!ne)return;const V=U;if(U=void 0,V.moved){if(!O.extentLabel){const we={x:V.start.x-(M.clientX-V.x)/Re,y:V.start.y-(M.clientY-V.y)/X};Ke(Nn(O,we))}return}const J=m.getBoundingClientRect();De(Nn(O,{x:q((M.clientX-J.left-K)/Re,0,1),y:q((M.clientY-J.top-Ce)/X,0,1)}),"map")}),m.addEventListener("keydown",M=>{if(M.target!==m||!O||!ne)return;if(M.key==="Enter"||M.key===" "){M.preventDefault(),t.pending?u("[data-map-confirm]").focus():De(Nn(O,ie),"map");return}const V=+(M.key==="ArrowRight")-+(M.key==="ArrowLeft"),J=+(M.key==="ArrowDown")-+(M.key==="ArrowUp");if(V||J){M.preventDefault();const we=cn(O,t.pending??W()),se=we&&xa(O,we)?za(O,we):ie,Ie={x:q(se.x+V*12/Re,0,1),y:q(se.y+J*12/X,0,1)};ie=Ie,De(Nn(O,Ie),"map")}else(M.key==="+"||M.key==="-")&&(M.preventDefault(),je(M.key==="+"?1:-1))}),e.addEventListener("keydown",M=>{f||M.isComposing||M.keyCode===229||M.key!=="Escape"||p.hidden&&!t.open||(M.preventDefault(),M.stopPropagation(),p.hidden?be(!0):ee())});const et=new ResizeObserver($e);return et.observe(m),i.addEventListener("abort",()=>{ee(),B?.abort(),re?.abort(),et.disconnect()},{once:!0}),t.open?fe():Be(),{regionChanged:F}}const Ba=(e,t,a=!1)=>'<button type="button" class="pacom-btn'+(a?" pacom-btn--primary":"")+'" data-sp="'+e+'">'+t+"</button>",vn=e=>e instanceof Error?e.message:"操作失败，请重试。";function Ji(e){const t=e.trim().split(/[\s,，、]+/).filter(Boolean);if(t.some(n=>!/^B([1-9]|10)$/i.test(n)))throw Error("请按 B1、B2 的格式填写楼层号。");const a=t.map(n=>-Number(n.slice(1)));if(new Set(a).size!==a.length)throw Error("地下楼层号不能重复。");return a}function rc(e,t=[]){return'<fieldset class="spatial-form-set"><legend>关联楼宇</legend><div class="spatial-form-options">'+e.map(a=>'<label><input type="checkbox" name="building" value="'+o(a.id)+'"'+(t.includes(a.id)?" checked":"")+">"+o(a.name)+"</label>").join("")+"</div><small>勾选后可从楼宇进入此空间。访问权限单独设置。</small></fieldset>"}function hp(e,t,a,n,s,l){const i=document.createElement("dialog");i.className="dep-modal-scrim reg-dialog spatial-form-dialog sp-dialog",i.setAttribute("aria-label","创建空间");const c=(y,$)=>'<label><input type="radio" name="spaceKind" value="'+y+'" '+(y==="outdoor"?"checked":"")+">"+Le($,16)+Wo[y]+"</label>";i.innerHTML='<form class="dep-modal-card reg-form"><header class="dep-modal-head"><div><h3 class="dep-modal-title">创建空间</h3><p class="reg-org reg-current-org">所属项目<span class="spatial-form-parent">'+o(t.name)+'</span></p></div><button type="button" class="pacom-drawer-close" data-close-space aria-label="关闭">'+Le("x",16)+'</button></header><div class="dep-modal-body"><div class="reg-fields"><p class="dep-modal-error" role="alert"></p><fieldset class="spatial-form-set"><legend>空间类型</legend><div class="spatial-form-types">'+c("outdoor","map")+c("shared-underground","layers")+'</div></fieldset><label class="spatial-form-field"><span>空间名称</span><input class="pacom-input" required maxlength="100" name="spaceName" value="'+Wo.outdoor+'"></label><label class="spatial-form-field"><span>用途</span><input class="pacom-input" name="usage" maxlength="120"></label><div class="spatial-form-levels" hidden><label class="spatial-form-field"><span>地下楼层</span><input class="pacom-input" disabled name="levels" placeholder="如 B1、B2" aria-describedby="space-level-format"></label><small id="space-level-format">可稍后添加，每层独立保存图纸。</small></div>'+(a.length?rc(a):"")+'</div></div><footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-sp="cancel">取消</button><button class="pacom-btn reg-primary" type="submit">创建空间</button></footer></form>',e.append(i),i.showModal();const u=i.querySelector("form"),h=u.querySelector("[name=spaceName]"),p=()=>u.querySelector("[name=spaceKind]:checked").value==="outdoor"?"outdoor":"shared-underground",r=u.querySelector("[name=levels]");let m=!1;u.addEventListener("input",y=>{y.target===h&&(m=!0);const $=p(),f=$==="outdoor";m||(h.value=Wo[$]),r.disabled=f,r.closest(".spatial-form-levels").hidden=f;let W="";if(!f)try{Ji(r.value)}catch(O){W=vn(O)}r.setCustomValidity(W),u.querySelector("[role=alert]").textContent=W,u.querySelector("[type=submit]").disabled=!h.value.trim()||!!W});let g=!1,j="",x="",E="";const b=()=>{i.close(),i.remove(),l.isConnected&&l.focus({preventScroll:!0})};i.oncancel=y=>{y.preventDefault(),g||b()},i.querySelector("[data-sp=cancel]").onclick=b,i.querySelector("[data-close-space]").onclick=()=>{g||b()},u.onsubmit=async y=>{if(y.preventDefault(),g)return;const $=u.querySelector("[role=alert]");$.textContent="";try{if(!E){const f=new FormData(u),W=h.value.trim();if(!W)throw h.focus(),Error("请填写空间名称。");const O={kind:p(),name:W,usage:String(f.get("usage")??"").trim(),relatedBuildingIds:f.getAll("building").map(String),levels:Ji(String(f.get("levels")??""))},ne=JSON.stringify(O);if(ne!==j&&(x=crypto.randomUUID(),j=ne),g=!0,u.inert=!0,E=await n({...O,requestId:x}),!i.isConnected)return;for(const oe of u.querySelectorAll("input,select"))oe.disabled=!0;u.querySelector("[type=submit]").textContent="重新读取",u.querySelector("[data-sp=cancel]").textContent="关闭"}g=!0,u.inert=!0,await s(E),i.isConnected&&b()}catch(f){$.textContent=(E?"空间已创建。":"")+vn(f)}finally{u.inert=!1,g=!1}}}function yp(e,t,a){if(e.kind==="shared-underground"&&!t)return"";const n=Ko(e,t||void 0),s=n.draft??n.current,l=Ba("upload",Le("upload",16)+(s?" 更换图纸":" 上传图纸"),!s),i=n.draft?Ba("calibrate","在项目地图上定位"):"",c=a&&s?'<details class="space-sheet-more"><summary aria-label="更多图纸操作">'+Le("more-horizontal",16)+"</summary><div>"+i+l+(n.draft?Ba("discard",n.current?"放弃新图":"移除独立图纸"):"")+"</div></details>":"";return'<section class="sp-sheet" data-sheet-version="'+(s?.planVersion??0)+'"><div class="sp-sheet-heading"><h3>空间图纸</h3><span>'+(n.draft?"独立图纸":s?.calibration?"已校准 · V"+s.planVersion:"")+"</span></div>"+(s?'<div class="sp-preview"><img alt="图纸独立预览" src="'+o(s.imageUrl)+'"><span class="sp-preview-status" role="status" hidden>图纸暂时无法读取，可打开原图重试。</span><div class="sp-points"></div></div><p class="space-file-name">'+o(s.fileName)+"</p>"+(n.current&&n.draft?'<p class="sp-sub">项目地图继续使用已校准的 V'+n.current.planVersion+"。</p>":""):'<p class="sp-sub">尚无图纸。</p>')+'<div class="sp-buttons">'+(s?Ba("original","查看图纸",!0):"")+(a&&!s?l:"")+c+'</div><input type="file" aria-label="选择空间图纸" accept="image/png,image/jpeg,image/webp" hidden><p role="alert"></p></section>'}function $p(e,t){const{left:a,top:n,right:s,bottom:l}=Ur(t);if(a===0&&n===0&&s===1&&l===1)return;const i=t.naturalWidth/t.naturalHeight;e.style.setProperty("--drawing-fit-width","min("+100/(s-a)+"cqw,"+100*i/(l-n)+"cqh)"),e.style.setProperty("--drawing-center-x",-50*(a+s)+"%"),e.style.setProperty("--drawing-center-y",-50*(n+l)+"%"),e.setAttribute("data-fit-ink","")}function cc(e,t,a,n){e.className="sp-original",e.removeAttribute("aria-labelledby"),e.setAttribute("aria-label","图纸原图"),e.innerHTML='<header><h2></h2><button type="button" class="pacom-btn" data-size disabled>原始尺寸</button>'+(n?'<button type="button" class="pacom-btn" data-original-details>空间资料</button>':"")+'<button type="button" class="pacom-btn" data-close>关闭</button></header><div class="sp-original-viewport" role="region" aria-label="图纸浏览区" tabindex="0"><img hidden><div class="sp-original-state"><span role="status"></span><button type="button" class="pacom-btn" data-retry hidden>重试</button></div></div>',e.querySelector("h2").textContent=t.fileName;const s=e.querySelector(".sp-original-viewport"),l=s.querySelector("img");l.alt=t.fileName;const i=e.querySelector("[data-size]"),c=s.querySelector(".sp-original-state"),u=c.querySelector("[role=status]"),h=c.querySelector("[data-retry]");l.onload=()=>{if(!e.open)return;$p(s,l),c.hidden=!0,l.hidden=!1,i.disabled=!1;const r=e.parentElement?.closest(".pd-profile")?.querySelector(".sp-preview img");r?.complete&&!r.naturalWidth&&(r.src=t.imageUrl)},l.onerror=()=>{u.textContent="图纸暂时无法读取，请重试或重新打开资料。",h.hidden=!1};const p=()=>{u.textContent="正在读取图纸…",h.hidden=!0,c.hidden=!1,l.hidden=!0,i.disabled=!0,l.src=t.imageUrl};h.onclick=()=>{s.focus({preventScroll:!0}),p()},i.onclick=()=>{const r=s.toggleAttribute("data-native");i.textContent=r?"适应窗口":"原始尺寸",r&&s.scrollTo((s.scrollWidth-s.clientWidth)/2,(s.scrollHeight-s.clientHeight)/2),s.focus({preventScroll:!0})},n&&(e.querySelector("[data-original-details]").onclick=n),e.querySelector("[data-close]").onclick=a,e.oncancel=r=>{r.preventDefault(),r.stopPropagation(),a()},e.onclick=r=>{if(r.target!==e)return;const m=e.getBoundingClientRect();(r.clientX<m.left||r.clientX>m.right||r.clientY<m.top||r.clientY>m.bottom)&&a()},e.showModal(),p()}function wp(e,t,a,n){const s=document.createElement("dialog"),l=()=>{n.removeEventListener("abort",l),s.close(),s.remove(),a.isConnected&&a.focus({preventScroll:!0})};n.addEventListener("abort",l,{once:!0}),e.append(s),cc(s,t,l)}function Sp(e,t,a,n,s,l,i,c){const u=new AbortController,h=a||void 0,p=T=>e.querySelector(T),r=(T,ae)=>{const B=p('[data-sp="'+T+'"]');B&&(B.onclick=ae)},m=e.querySelector(".sp-sheet");let g=!1,j=!1;async function x(T){if(g||!e.isConnected)return;g=!0,e.setAttribute("aria-busy","true");const ae=e.querySelector(".sp-relations [role=alert],.sp-edit [role=alert]")??e.querySelector(".sp-sheet>[role=alert],.sp-levels [role=alert]");try{await l(T)}catch(B){ae&&(ae.textContent=vn(B))}finally{g=!1,e.removeAttribute("aria-busy")}}if(r("relations",()=>{if(p(".sp-relations"))return;const T=p("[data-sp=relations]"),ae=document.createElement("form");ae.className="sp-relations",ae.innerHTML=rc(i,t.relatedBuildingIds)+'<p role="alert"></p><footer>'+Ba("cancel-relations","取消")+'<button type="submit" class="pacom-btn pacom-btn--primary" disabled>保存</button></footer>',T.closest("dl").after(ae),T.hidden=!0;const re=[...ae.querySelectorAll("[name=building]")],ie=ae.querySelector("[type=submit]"),ce=()=>re.some(Ce=>Ce.checked!==t.relatedBuildingIds.includes(Ce.value)),K=()=>{g||(ae.remove(),T.hidden=!1,T.focus({preventScroll:!0}))};ae.oninput=()=>{ie.disabled=!ce()},ae.querySelector("[data-sp=cancel-relations]").onclick=K,ae.onkeydown=Ce=>{Ce.key==="Escape"&&(Ce.preventDefault(),Ce.stopPropagation(),K())},ae.onsubmit=async Ce=>{if(Ce.preventDefault(),g||!ce())return;const Re=re.filter(X=>X.checked).map(X=>X.value);ae.inert=!0;try{await x({op:"related-buildings",relatedBuildingIds:Re})}finally{ae.inert=!1}},re[0]?.focus()}),r("levels",()=>{if(p(".sp-levels"))return;const T=p("[data-sp=levels]"),ae=document.createElement("form");ae.className="sp-levels",ae.innerHTML='<label>地下楼层<input name="levels" required placeholder="例如 B3、B4"></label><p role="alert"></p><div class="sp-buttons">'+Ba("cancel-levels","取消")+'<button class="pacom-btn pacom-btn--primary" type="submit">添加</button></div>',e.append(ae),ae.querySelector("input").focus();const B=()=>{g||(ae.remove(),T?.focus({preventScroll:!0}))};ae.querySelector("[data-sp=cancel-levels]").onclick=B,ae.onkeydown=re=>{re.key==="Escape"&&(re.preventDefault(),re.stopPropagation(),B())},ae.onsubmit=async re=>{if(re.preventDefault(),g)return;const ie=ae.querySelector("[role=alert]");ie.textContent="";try{const ce=Ji(ae.querySelector("input").value);ae.inert=!0;try{await x({op:"levels",levels:ce})}finally{ae.inert=!1}}catch(ce){ie.textContent=vn(ce)}}}),!m)return()=>u.abort();const E=Ko(t,h),b=E.draft??E.current,y=p("[data-sp=original]");b&&y&&(y.onclick=()=>wp(e,b,y,u.signal));const $=m.querySelector(".sp-preview img"),f=m.querySelector(".sp-preview-status");if($&&f){const T=()=>{const ae=$.complete&&!$.naturalWidth;$.hidden=ae,f.hidden=!ae,m.querySelector(".sp-points").hidden=ae};$.addEventListener("load",T,{signal:u.signal}),$.addEventListener("error",T,{signal:u.signal}),T()}const W=E.draft,O=m.querySelector("input");r("upload",()=>{!g&&!j&&O.click()});const ne=m.querySelector("details"),oe=ne?.querySelector("summary");if(ne&&oe&&(ne.addEventListener("keydown",T=>{T.key==="Escape"&&ne.open&&(T.preventDefault(),T.stopPropagation(),ne.open=!1,oe.focus())}),ne.addEventListener("click",T=>{if(!T.target.closest("button"))return;const ae=ne.contains(document.activeElement);ne.open=!1,ae&&oe.focus()}),e.addEventListener("pointerdown",T=>{ne.contains(T.target)||(ne.open=!1)},{signal:u.signal})),O.oncancel=()=>(oe??p("[data-sp=upload]"))?.focus(),O.onchange=async()=>{const T=O.files?.[0];if(!T||g||j)return;const ae=m.querySelector("[role=alert]");ae.textContent="",j=!0;let B;try{if(T.size>5*1024*1024)throw Error("请选择 5 MB 以内的图纸。");const re=await rl(T);Kc(re);const ie=new Image;ie.src=re;try{await ie.decode()}catch{throw Error("图纸无法解码，请更换有效的 PNG、JPEG 或 WebP 文件。")}u.signal.aborted||(B={op:"upload",floorId:h,fileName:T.name,imageUrl:re,widthPx:ie.naturalWidth,heightPx:ie.naturalHeight})}catch(re){ae.textContent=vn(re)}finally{j=!1,O.value=""}B&&!u.signal.aborted&&await x(B)},r("discard",()=>{if(E.current){x({op:"discard",floorId:h});return}if(m.querySelector("[data-confirm-removal]"))return;const T=document.createElement("div");T.setAttribute("data-confirm-removal",""),T.innerHTML='<p>移除后，此空间将没有可查看的图纸。</p><div class="sp-buttons">'+Ba("keep","保留图纸")+Ba("remove","确认移除")+"</div>",m.append(T);const ae=T.querySelector("[data-sp=keep]"),B=()=>{T.remove(),oe?.focus()};ae.onclick=B,ae.focus(),T.onkeydown=re=>{re.key==="Escape"&&(re.preventDefault(),re.stopPropagation(),B())},T.querySelector("[data-sp=remove]").onclick=()=>void x({op:"discard",floorId:h})}),h&&E.current&&!W&&c){const T=m.querySelector(".sp-preview img");c(h).then(ae=>{if(u.signal.aborted)return;const B=m.querySelector(".sp-points"),re=ae.flatMap(K=>{const Ce=K.planPoint&&Yc(E,K.planPoint.planVersion,K.planPoint);return Ce?[{pt:Ce,name:K.name}]:[]});function ie(){const K=Math.min(T.clientWidth/(T.naturalWidth||1),T.clientHeight/(T.naturalHeight||1)),Ce=T.naturalWidth*K,Re=T.naturalHeight*K;B.style.inset="auto",B.style.left=(T.clientWidth-Ce)/2+"px",B.style.top=(T.clientHeight-Re)/2+"px",B.style.width=Ce+"px",B.style.height=Re+"px"}B.innerHTML=re.map(({pt:K,name:Ce})=>'<span class="sp-device" role="img" aria-label="'+o(Ce)+'" title="'+o(Ce)+'" style="left:'+100*K.x+"%;top:"+100*K.y+'%"></span>').join("");const ce=new ResizeObserver(ie);ce.observe(T),T.addEventListener("load",ie,{signal:u.signal}),ie(),u.signal.addEventListener("abort",()=>ce.disconnect(),{once:!0})}).catch(()=>{u.signal.aborted||(m.querySelector("[role=alert]").textContent="本层设备点位暂不可读取。")})}function z(T){if(e.querySelector(".sp-edit"))return;const ae=W;if(!T&&!ae)return;const B=document.createElement("form");B.className="sp-edit",e.classList.add("sp-editing"),m.hidden=!0,B.innerHTML="<h3>"+(T?"绘制室外边界":"校准位置")+'</h3><p class="sp-sub">'+(T?"按边界顺序选点，可直接输入测绘坐标。":"先在图纸上选点，再选择项目地图上的对应位置或填入测绘坐标。至少三个控制点和一个独立检查点。")+'</p><div class="sp-panels">'+(T?"":'<figure><figcaption>图纸</figcaption><div class="sp-image"><img alt="校准图纸" src="'+o(ae.imageUrl)+'"></div></figure>')+'<figure><figcaption>项目位置</figcaption><div class="sp-image sp-reference"><span>正在读取项目底图…</span></div><small class="sp-credit"></small></figure></div><div class="sp-fields">'+(T?"":'<label>图上 X（%）<input name="x" type="number" min="0" max="100" step="any"></label><label>图上 Y（%）<input name="y" type="number" min="0" max="100" step="any"></label>')+'<label>经度<input name="lng" type="number" step="any"></label><label>纬度<input name="lat" type="number" step="any"></label><label>坐标系<select name="crs"><option>CGCS2000</option><option>WGS84</option></select></label>'+(T?"":'<label>点类型<select name="role"><option value="control">控制点</option><option value="check">检查点</option></select></label>')+Ba("add","添加点")+'</div><ol class="sp-pair-list"></ol>'+(T?"":'<label class="sp-tolerance">允许误差（m）<input name="tolerance" type="number" step="any" min="0" placeholder="按项目测量要求填写"></label>')+'<p role="status"></p><p role="alert"></p><footer>'+Ba("cancel-edit","取消")+(T?"":Ba("verify","检查偏差"))+'<button type="submit" class="pacom-btn pacom-btn--primary">'+(T?"保存边界":"确认校准")+"</button></footer>",e.append(B);const re=De=>B.elements.namedItem(De),ie=B.querySelector("[role=alert]"),ce=B.querySelector("[role=status]");let K;const Ce=T?(t.boundary??[]).map(De=>({ground:De,image:{x:0,y:0},check:!1})):[];Ce[0]&&(re("crs").value=Ce[0].ground.crs);const Re=B.querySelector("ol");function X(){Re.innerHTML=Ce.map((D,te)=>"<li>"+(T?"顶点":D.check?"检查点":"控制点")+" "+(te+1)+"<span>"+D.ground.lng.toFixed(6)+"°, "+D.ground.lat.toFixed(6)+'°</span><button type="button" data-remove="'+te+'" aria-label="移除第 '+(te+1)+' 个点">'+Le("x",14)+"</button></li>").join("");for(const D of B.querySelectorAll(".sp-dot"))D.remove();const De=B.querySelector(".sp-panels figure:first-child .sp-image"),Me=B.querySelector(".sp-reference"),F=(D,te,je)=>{const U=D.querySelector("img");if(!U?.naturalWidth)return;const et=Math.min(D.clientWidth/U.naturalWidth,D.clientHeight/U.naturalHeight),M=U.naturalWidth*et,V=U.naturalHeight*et,J=document.createElement("span");J.className="sp-dot",J.textContent=String(je+1),J.style.left=(D.clientWidth-M)/2+M*te.x+"px",J.style.top=(D.clientHeight-V)/2+V*te.y+"px",D.append(J)};Ce.forEach((D,te)=>{!T&&De&&F(De,D.image,te),K&&D.ground.crs===K.crs&&F(Me,za(K,D.ground),te)})}const q=new AbortController;u.signal.addEventListener("abort",()=>q.abort(),{once:!0});const G=B.querySelector(".sp-reference");s?s.frame({purpose:"directory",center:n.location,province:n.province,city:n.city},q.signal).then(async De=>{const Me=new Image;Me.alt="项目定位底图",Me.src=ti(De),await Me.decode(),!q.signal.aborted&&(K=De,G.replaceChildren(Me),ai(B.querySelector(".sp-credit"),De),X())}).catch(()=>{q.signal.aborted||(G.textContent="底图暂不可用，请输入测绘坐标。")}):G.textContent="请输入测绘坐标。";const ee=new ResizeObserver(X);ee.observe(G),q.signal.addEventListener("abort",()=>ee.disconnect(),{once:!0}),B.addEventListener("click",De=>{const Me=De.target,F=Me.closest(".sp-image"),D=F?.querySelector("img");if(F&&D?.naturalWidth){const je=F.getBoundingClientRect(),U=Math.min(je.width/D.naturalWidth,je.height/D.naturalHeight),et=D.naturalWidth*U,M=D.naturalHeight*U,V={x:(De.clientX-je.left-(je.width-et)/2)/et,y:(De.clientY-je.top-(je.height-M)/2)/M};if(V.x<0||V.x>1||V.y<0||V.y>1)return;if(F===G&&K){const J=Nn(K,V);if(!Rl(J)){ie.textContent="当前底图坐标系非测绘基准（CGCS2000/WGS84），请直接输入测绘坐标。";return}ie.textContent="",re("lng").value=J.lng.toFixed(8),re("lat").value=J.lat.toFixed(8),re("crs").value=J.crs}else T||(re("x").value=(V.x*100).toFixed(4),re("y").value=(V.y*100).toFixed(4))}const te=Me.closest("[data-remove]");te&&(Ce.splice(Number(te.dataset.remove),1),X(),ce.textContent="")});const $e=De=>{if(!re(De).value.trim())throw Error("请补齐本组点位。");return Number(re(De).value)};B.querySelector("[data-sp=add]").onclick=()=>{try{const De={lng:$e("lng"),lat:$e("lat"),crs:re("crs").value};if(!Rl(De)||Ce.some(F=>F.ground.crs!==De.crs))throw Error("请核对经纬度并使用同一坐标系。");const Me=T?{x:0,y:0}:{x:$e("x")/100,y:$e("y")/100};if(Me.x<0||Me.x>1||Me.y<0||Me.y>1)throw Error("图上坐标应在 0 至 100% 之间。");Ce.push({ground:De,image:Me,check:!T&&re("role").value==="check"});for(const F of T?["lng","lat"]:["x","y","lng","lat"])re(F).value="";!T&&Ce.filter(F=>!F.check).length>=3&&(re("role").value="check"),X(),ie.textContent="",ce.textContent=""}catch(De){ie.textContent=vn(De)}};const Be=()=>{const De=B.querySelector(".sp-image img");return{widthPx:ae.widthPx||De?.naturalWidth||0,heightPx:ae.heightPx||De?.naturalHeight||0}},Ke=()=>{const{widthPx:De,heightPx:Me}=Be(),F=Xc(De,Me,Ce,$e("tolerance"));ce.textContent="最大偏差 "+F.maxErrorM.toFixed(2)+" m，符合本次允许误差。",ie.textContent=""},fe=B.querySelector("[data-sp=verify]");fe&&(fe.onclick=()=>{try{Ke()}catch(De){ce.textContent="",ie.textContent=vn(De)}});const be=()=>{g||(q.abort(),B.remove(),m.hidden=!1,e.classList.remove("sp-editing"),(T?p("[data-sp=boundary]"):oe)?.focus())};B.onkeydown=De=>{De.key==="Escape"&&(De.preventDefault(),De.stopPropagation(),be())},B.onsubmit=async De=>{if(De.preventDefault(),!g)try{T||Ke(),B.inert=!0;try{await x(T?{op:"boundary",vertices:Ce.map(Me=>Me.ground)}:{op:"calibrate",floorId:h,planVersion:ae.planVersion,...Be(),pairs:Ce,toleranceM:$e("tolerance")})}finally{B.inert=!1}}catch(Me){ie.textContent=vn(Me)}},B.querySelector("[data-sp=cancel-edit]").onclick=be,X(),B.querySelector("input")?.focus()}return r("calibrate",()=>z(!1)),r("boundary",()=>z(!0)),()=>u.abort()}function dc(e){const t=new AbortController,a={signal:t.signal};let n,s;function l(p=!1){n?.matches(":popover-open")&&n.hidePopover(),s?.setAttribute("aria-expanded","false"),p&&s?.isConnected&&s.focus({preventScroll:!0}),n=s=void 0}function i(){if(!n||!s)return;if(!s.isConnected)return l();const p=s.getBoundingClientRect(),{width:r,height:m}=n.getBoundingClientRect();n.style.left=Math.max(8,Math.min(innerWidth-r-8,p.right-r))+"px",n.style.top=Math.max(8,Math.min(innerHeight-m-8,p.bottom+m+14<innerHeight?p.bottom+6:p.top-m-6))+"px"}function c(){return Array.from(n?.querySelectorAll("[role=menuitem]:not(:disabled)")??[])}function u(p,r){l();const m=document.getElementById(p.getAttribute("aria-controls")??"");if(!m||!e.contains(m))return;n=m,s=p,p.setAttribute("aria-expanded","true"),n.showPopover(),i();const g=c();(r==="first"?g[0]:r==="last"?g.at(-1):n)?.focus({preventScroll:!0})}e.addEventListener("click",p=>{const r=p.target.closest("[data-project-more],[data-space-create-menu],[data-object-menu]");r?r===s?l(!0):u(r,p.detail===0?"first":void 0):p.target.closest("[role=menuitem]")&&l()},a);const h=p=>{const r=p.target;n&&!n.contains(r)&&!s?.contains(r)&&l()};return document.addEventListener("pointerdown",h,{...a,capture:!0}),document.addEventListener("focusin",h,a),e.addEventListener("keydown",p=>{const r=p.target.closest("[data-project-more],[data-space-create-menu],[data-object-menu]");if(r&&(p.key==="ArrowDown"||p.key==="ArrowUp")){p.preventDefault(),p.stopPropagation(),u(r,p.key==="ArrowUp"?"last":"first");return}if(!n)return;if(p.key==="Escape"){p.preventDefault(),p.stopPropagation(),l(!0);return}if(p.key==="Tab"){l(!0);return}const m=c(),g=m.indexOf(document.activeElement),j={ArrowDown:(g+1)%m.length,ArrowUp:g<=0?m.length-1:g-1,Home:0,End:m.length-1}[p.key];j!==void 0&&(p.preventDefault(),p.stopPropagation(),m[j]?.focus())},{...a,capture:!0}),window.addEventListener("resize",i,a),document.addEventListener("scroll",i,{...a,capture:!0}),{close:l,dispose:()=>{l(),t.abort()}}}function xp(e,t,a,n){const s=e.filter(p=>"building"in p),l=n?"可见楼宇":"楼宇";if(!a){const p=s.map(r=>'<article class="pd-card" aria-label="'+o(r.building.name)+'">'+ul(r,"card")+"</article>").join("");return'<div class="space-directory">'+(p?'<section class="space-buildings" aria-label="'+l+'"><h3 class="catalog-section">'+l+'</h3><div class="space-card-grid">'+p+"</div></section>":"")+nc(t,"共用区域")+"</div>"}const i=s.map(p=>{const r=p.building;return'<tr><td><span class="space-list-name">'+(Ks(p,!0)+"<span>"+pl(p,"pd-row-name")+(r.usage?"<small>"+o(r.usage)+"</small>":"")+"</span>")+"</span></td><td>楼宇</td><td>"+o(p.floors)+"</td><td>"+Gs(p,"list")+"</td></tr>"}),u=[...t].sort((p,r)=>+(p.kind!=="outdoor")-+(r.kind!=="outdoor")).map(p=>{const r=p.kind==="outdoor",m=' data-show-space="'+o(p.id)+'"',g='<span class="space-list-symbol">'+Le(r?"map":"layers",16)+'</span><span><button type="button" class="pd-row-name"'+m+(r?" data-open-drawing":"")+">"+o(p.name)+"</button>"+(p.usage?"<small>"+o(p.usage)+"</small>":"")+"</span>",j=r?"地表":ac(p)||(n?"暂无可见楼层":"暂无楼层");return'<tr><td><span class="space-list-name">'+g+"</span></td><td>"+Wo[p.kind]+'</td><td><span class="pd-space-links">'+j+'</span></td><td><button type="button" class="space-details-button"'+m+' aria-label="查看'+o(p.name)+'资料">'+Le("chevron-right",16)+"</button></td></tr>"}),h=(p,r)=>r.length?'<tbody aria-label="'+p+'"><tr class="space-table-group"><th scope="rowgroup" colspan="4">'+p+"</th></tr>"+r.join("")+"</tbody>":"";return'<div class="pd-tablebox"><table class="pd-table space-list" aria-label="项目空间列表"><colgroup><col><col><col><col></colgroup><thead><tr><th scope="col">名称</th><th scope="col">类型</th><th scope="col">'+(n?"可见楼层":"楼层")+'</th><th scope="col" aria-label="操作"></th></tr></thead>'+h(l,i)+h("共用区域",u)+"</table></div>"}const Qi=38*Math.PI/180,Fi=(e,t,a)=>Math.min(Math.max(e,t),a);function el(e,t,a){return{x:t,y:e.tilted?a/Math.cos(Qi):a}}function Vo(e,t,a,n=0){const s=(a.x-t.x)*t.scale,l=(a.y-t.y)*t.scale,i=e.tilted?l*Math.cos(Qi)-n*t.scale*Math.sin(Qi):l;return{x:e.width/2+s,y:e.height/2+i}}function ho(e,t){const a=el(e,e.width/2,-e.height/2),n=el(e,e.width/2,e.height/2),s=Math.max(a.x,n.x),l=Math.max(2*s/e.imageWidth,(n.y-a.y)/e.imageHeight),i=Fi(t.scale,l,Math.max(l*6,3));return{scale:i,x:Fi(t.x,s/i,e.imageWidth-s/i),y:Fi(t.y,-a.y/i,e.imageHeight-n.y/i)}}function kp(e,t,a=0){if(!t.length)return ho(e,{x:e.imageWidth/2,y:e.imageHeight/2,scale:0});const n=t.map(j=>j.x),s=t.map(j=>j.y),l=Math.min(...n),i=Math.max(...n),c=Math.min(...s),u=Math.max(...s),h=Math.min(.65*e.width,Math.max(1,e.width-a-24)),p=Math.min(h/Math.max(1,i-l),.53*e.height/Math.max(1,u-c),2),r=ho(e,{x:(l+i)/2,y:(c+u)/2,scale:p}),g=e.width/2+(i-r.x)*r.scale-(e.width-a);return g<=0?r:ho(e,{...r,x:r.x+g/r.scale})}function jp(e,t,a,n){if(!Array.isArray(e.buildings3d))return[];const s=new Map(n.flatMap(i=>i.buildingIds.map(c=>[c,i.project.id]))),l=[];for(const i of e.buildings3d){if(!i||!s.has(i.buildingId)||s.get(i.buildingId)!==i.projectId||!Number.isFinite(i.heightMeters)||i.heightMeters<=0||!Array.isArray(i.footprint))continue;const c=i.footprint;if(!c.length||!c.every(y=>y&&xa(e,{lng:y.lng,lat:y.lat,crs:y.crs??e.crs})))continue;const u=c.map(y=>za(e,{...y,crs:e.crs})),h=u[u.length-1];h.x===u[0].x&&h.y===u[0].y&&u.pop();let p=1/0,r=-1/0,m=1/0,g=-1/0;for(const y of u)p=Math.min(p,y.x),r=Math.max(r,y.x),m=Math.min(m,y.y),g=Math.max(g,y.y);if(!(r>p&&g>m)||!Jc(u.map(y=>({x:(y.x-p)/(r-p),y:(y.y-m)/(g-m)}))))continue;const j=c.reduce((y,$)=>y+$.lat,0)/c.length,x=(e.bounds.east-e.bounds.west)*Math.PI/180*6378137*Math.cos(j*Math.PI/180);if(!(x>0))continue;const E=u.map(y=>({x:y.x*t,y:y.y*a})),b=i.heightMeters*t/x;Number.isFinite(b)&&l.push({base:E,height:b,depth:g*a})}return l.sort((i,c)=>i.depth-c.depth)}function Ip(e,t,a,n){if(!a.tilted||!t.length){e.childElementCount&&e.replaceChildren();return}const s=document.createDocumentFragment();function l(i,c){const u=document.createElementNS("http://www.w3.org/2000/svg","polygon");u.setAttribute("class",c),u.setAttribute("points",i.map(h=>h.x+","+h.y).join(" ")),s.append(u)}for(const i of t){const c=i.base.map(p=>Vo(a,n,p)),u=i.base.map(p=>Vo(a,n,p,i.height)),h=i.base.map((p,r)=>{const m=(r+1)%i.base.length;return{depth:p.y+i.base[m].y,points:[c[r],c[m],u[m],u[r]]}});for(const p of h.sort((r,m)=>r.depth-m.depth))l(p.points,"wall");l(u,"roof")}e.replaceChildren(s)}const Ep=[{x:0,y:0},{x:1,y:0},{x:0,y:1},{x:1,y:1}];function Lp(e,t,a,n,s){const l=e.querySelector(".map-plan-layer"),i=t.flatMap(y=>y.floors.map($=>({id:$.id,name:$.name,space:y}))),c=[];for(const y of t){const $=y.kind==="outdoor"?[void 0]:y.floors.map(f=>f.id);for(const f of $){const W=Ko(y,f).current;W?.calibration&&c.push({space:y,floor:f,drawing:W})}}c.some(y=>y.floor===a.plane)||delete a.plane;const u=y=>Ep.map($=>Qc(ed(y.drawing),$)),h=c.flatMap(u),p=e.querySelector(".sp-map-plane"),r=t.flatMap(y=>(y.kind==="outdoor"?[{id:"",name:y.name}]:y.floors.map(f=>({id:f.id,name:y.name+" · "+f.name}))).map(f=>({...f,space:y,sheets:Ko(y,f.id||void 0)})).filter(f=>f.sheets.current||f.sheets.draft)).sort((y,$)=>+(y.space.kind!=="outdoor")-+($.space.kind!=="outdoor")),m=document.createElement("button"),g=document.createElement("div");m.type="button",m.className="map-drawing-trigger",m.setAttribute("aria-expanded","false"),g.id="map-drawing-choices",g.className="map-drawing-menu",g.hidden=!0,m.setAttribute("aria-controls",g.id),p.append(m,g);const j=()=>{g.hidden=!0,m.setAttribute("aria-expanded","false")};m.onclick=()=>{g.hidden=!g.hidden,m.setAttribute("aria-expanded",String(!g.hidden))},p.addEventListener("keydown",y=>{y.key==="Escape"&&!g.hidden&&(y.preventDefault(),y.stopPropagation(),j(),m.focus())},{signal:s}),e.ownerDocument.addEventListener("pointerdown",y=>{p.contains(y.target)||j()},{signal:s}),p.addEventListener("focusout",y=>{p.contains(y.relatedTarget)||j()},{signal:s}),g.onclick=y=>{const $=y.target.closest("button");$&&(j(),m.focus({preventScroll:!0}),$.hasAttribute("data-map-plane")&&(a.plane=$.dataset.mapPlane||void 0,n()))};let x="";function E(y){const $=y?c.filter(T=>u(T).every(ae=>y(ae))):[],f=i.filter(T=>$.some(ae=>ae.floor===T.id));y&&a.plane&&!f.some(T=>T.id===a.plane)&&delete a.plane;const W=f.find(T=>T.id===a.plane),O=f.length?"<h4>地图图层</h4>"+[{id:"",name:"地表"},...f.map(T=>({id:T.id,name:f.some(ae=>ae.id!==T.id&&ae.name===T.name)?T.space.name+" · "+T.name:T.name}))].map(T=>'<button type="button" data-map-plane="'+o(T.id)+'" aria-pressed="'+(T.id===(a.plane??""))+'">'+o(T.name)+"</button>").join(""):"",ne=r.filter(T=>T.sheets.draft||!$.some(ae=>ae.space.id===T.space.id&&(ae.floor??"")===T.id)),oe=ne.length?"<h4>独立图纸</h4>"+ne.map(T=>'<button type="button" data-open-drawing data-show-space="'+o(T.space.id)+'" data-space-floor="'+o(T.id)+'">'+Le("file-text",14)+o(T.name)+"</button>").join(""):"",z=O+oe;p.hidden=!z,x!==z&&(x=z,g.innerHTML=z,m.innerHTML=Le(f.length?"layers":"file-text",16)+o(W?.name??(f.length?"地表":"图纸"))+Le("chevron-down",12))}E();function b(y){E(y),e.toggleAttribute("data-underground",!!a.plane);const $=new Map([...l.querySelectorAll(":scope > g")].map(W=>[W.dataset.space,W])),f="http://www.w3.org/2000/svg";for(const W of c.filter(O=>O.floor===a.plane)){const O=W.floor??W.space.id,ne=u(W).map(y);if(!ne.every(ie=>!!ie))continue;const[oe,z,T]=ne;let ae=$.get(O);if(!ae){ae=document.createElementNS(f,"g"),ae.dataset.space=O;const ie=document.createElementNS(f,"image");if(ie.dataset.space=O,ie.setAttribute("width","1"),ie.setAttribute("height","1"),ie.setAttribute("preserveAspectRatio","none"),ie.setAttribute("aria-label",W.drawing.fileName),ie.setAttribute("href",W.drawing.imageUrl),ae.append(ie),l.append(ae),!W.floor&&W.space.boundary?.length){const ce=document.createElementNS(f,"clipPath");ce.id="clip-"+crypto.randomUUID(),ce.append(document.createElementNS(f,"polygon")),ae.prepend(ce),ae.setAttribute("clip-path","url(#"+ce.id+")")}}const B=ae.querySelector("image"),re=ae.querySelector("polygon");if(re){const ie=W.space.boundary.map(y);re.setAttribute("points",ie.every(ce=>!!ce)?ie.map(ce=>ce.x+","+ce.y).join(" "):"")}$.delete(O),B.setAttribute("transform","matrix("+[z.x-oe.x,z.y-oe.y,T.x-oe.x,T.y-oe.y,oe.x,oe.y].join(" ")+")"),B.setAttribute("opacity",W.floor?"0.94":"0.68")}for(const W of $.values())W.remove()}return{reference:h,paint:b,fitPoints(y){return h.flatMap($=>{const f=cn(y,$);return f?[za(y,f)]:[]})}}}function Cp(e){const t=e[0];if(!t)return;const a=e.filter(r=>r.crs===t.crs),n=a.map(r=>r.lng),s=a.map(r=>r.lat),l=(Math.max(...n)+Math.min(...n))/2,i=(Math.max(...s)+Math.min(...s))/2,c=Math.cos(i*Math.PI/180),u=Math.max(25e-5,(Math.max(...n)-Math.min(...n))*c/2,(Math.max(...s)-Math.min(...s))/2)*1.5,h=document.createElement("canvas");h.width=h.height=1024;const p=h.getContext("2d");p.fillStyle="#fafafa",p.fillRect(0,0,1024,1024),p.strokeStyle="#d9ddde";for(let r=0;r<=1024;r+=64)p.beginPath(),p.moveTo(r,0),p.lineTo(r,1024),p.moveTo(0,r),p.lineTo(1024,r),p.stroke();return{crs:t.crs,projection:"web-mercator",bounds:{west:l-u/c,east:l+u/c,north:i+u,south:i-u},imageUrl:h.toDataURL(),attribution:"项目坐标网",attributionUrl:""}}function qp(e,t,a,n,s,l,i=[]){const c=t.length?es(t[0]):e.dataset.objectDirectory==="楼宇"?"楼宇":"项目",u=i.filter(M=>M.boundary&&M.boundary.length>=3&&M.boundary.every(V=>Un(V)&&Ga(V.crs))),h=t.filter(M=>{const V=Xt(M);return V.location?.confirmed&&Un(V.location)&&Ga(V.location.crs)}),p=(M,V,J)=>`<button type="button" data-map-tool="${M}" aria-label="${V}">${J}</button>`;e.innerHTML=`<figure class="catalog-map" aria-label="${c}位置"><div class="map-ground"></div><svg class="map-buildings" aria-hidden="true" focusable="false"></svg>
    <svg class="map-plan-layer" aria-label="已校准空间图纸"></svg><div class="map-gesture" tabindex="0" role="group" aria-label="${c}地图，方向键平移，加减键缩放"></div><svg class="map-spaces" aria-label="共用区域边界"></svg><div class="map-markers"></div><div class="sp-map-plane"></div>
    <div class="catalog-map-tools" role="group" aria-label="地图工具">
      <div class="map-display-tools"><div role="group" aria-label="底图图层">${p("layer","切换底图",Le("map"))}</div>
        <div role="group" aria-label="地图视角">${p("camera","切换地图视角","2D")}</div></div>
      <div class="map-zoom-tools" role="group" aria-label="地图缩放">${p("fit","显示全部"+c,Le("scan"))}${p("in","放大",Le("plus"))}${p("out","缩小",Le("minus"))}</div>
    </div>
    <div class="map-status"><span role="status"></span><button type="button" class="pacom-btn" data-map-retry hidden>重试</button></div><figcaption hidden></figcaption></figure>`;const r=e.querySelector("figure"),m=r.querySelector(".map-ground"),g=r.querySelector(".map-buildings"),j=r.querySelector(".map-gesture"),x=r.querySelector(".map-spaces"),E=u.map(M=>{const V=document.createElementNS("http://www.w3.org/2000/svg","polygon");return V.setAttribute("role","button"),V.setAttribute("aria-label",M.name),V.dataset.showSpace=M.id,V.style.display="none",V.addEventListener("keydown",J=>{(J.key==="Enter"||J.key===" ")&&(J.preventDefault(),V.dispatchEvent(new MouseEvent("click",{bubbles:!0})))}),x.append(V),{space:M,shape:V,points:[]}}),b=r.querySelector(".map-markers"),y=r.querySelector(".catalog-map-tools"),$=r.querySelector("[role=status]"),f=r.querySelector("[data-map-retry]"),W=r.querySelector("figcaption"),O=new AbortController,ne={signal:O.signal};let oe,z,T,ae,B=!0,re=[],ie=n.layer??"street",ce=[],K,Ce,Re=0,X=l;const q=Lp(r,i,n,()=>{Be(),s(),F(),De()},O.signal),G=[...u.flatMap(M=>M.boundary),...q.reference],ee=M=>r.querySelector(`[data-map-tool="${M}"]`);function $e(){return{width:r.clientWidth,height:r.clientHeight,imageWidth:z?.naturalWidth??1,imageHeight:z?.naturalHeight??1,tilted:!n.plane&&!!n.view3d&&re.length>0}}function Be(M=!1){clearTimeout(Re);const V=Ce;K?.remove(),K=void 0,Ce=void 0,V?.setAttribute("aria-expanded","false"),M&&V?.isConnected&&V.focus({preventScroll:!0})}function Ke(){if(!K||!Ce)return;const M=r.getBoundingClientRect(),V=Ce.getBoundingClientRect(),J=Math.min(M.width-K.offsetWidth-8,Math.max(8,V.left-M.left+V.width/2-K.offsetWidth/2)),we=V.top-M.top-K.offsetHeight-5;K.style.left=Math.max(8,J)+"px",K.style.top=Math.max(8,Math.min(M.height-K.offsetHeight-26,we>=8?we:V.bottom-M.top+5))+"px"}function fe(M,V,J=!1){Ce!==M&&Be(),clearTimeout(Re),Ce=M,M.setAttribute("aria-expanded","true"),K||(K=document.createElement("aside"),K.className="catalog-popup",K.setAttribute("aria-label",c+"摘要"),r.append(K),K.onpointerenter=()=>clearTimeout(Re),K.onpointerleave=we=>{we.pointerType==="mouse"&&be()}),K.innerHTML=(V.length===1?ul(V[0],"map"):"<h4>同一位置的"+c+"</h4>"+V.map(Xt).map(we=>`<button type="button" data-map-choice="${o(we.id)}">${o(we.name)}</button>`).join(""))+`<button type="button" class="map-close" aria-label="关闭${c}摘要">${Le("x",14)}</button>`,K.querySelector(".map-close").onclick=()=>Be(!0);for(const we of K.querySelectorAll("[data-map-choice]"))we.onclick=()=>{const se=V.find(Ie=>Xt(Ie).id===we.dataset.mapChoice);se&&fe(M,[se],!0)};Ke(),J&&K.querySelector("button")?.focus({preventScroll:!0})}function be(){clearTimeout(Re),Re=window.setTimeout(()=>{!K?.matches(":hover,:focus-within")&&!Ce?.matches(":hover,:focus-visible")&&!K?.querySelector(":popover-open")&&Be()},220)}function De(){if(!z||!T)return;const M=$e();if(!M.width||!M.height)return;const V=r.getBoundingClientRect();if(B||!ae){const se=ce.find(N=>!N.pin.hidden)?.pin.offsetWidth||44,Ie=V.right-y.getBoundingClientRect().left+se/2+4;ae=kp(M,[...ce.map(N=>N.point),...E.flatMap(N=>N.points),...q.fitPoints(T).map(N=>({x:N.x*M.imageWidth,y:N.y*M.imageHeight}))],Ie)}else ae=ho(M,ae);const J=ae;Ip(g,re,M,J),q.paint(se=>{const Ie=cn(T,se);if(!Ie)return;const N=za(T,Ie);return Vo(M,J,{x:N.x*M.imageWidth,y:N.y*M.imageHeight})});for(const{shape:se,points:Ie}of E)Ie.length&&se.setAttribute("points",Ie.map(N=>{const A=Vo(M,J,N);return A.x+","+A.y}).join(" "));m.style.transform=M.tilted?"rotateX(38deg)":"none",z.style.width=M.imageWidth*J.scale+"px",z.style.height=M.imageHeight*J.scale+"px",z.style.left=M.width/2-J.x*J.scale+"px",z.style.top=M.height/2-J.y*J.scale+"px";const we=[...r.querySelectorAll(".map-display-tools,.map-zoom-tools,figcaption")].filter(se=>!se.hasAttribute("hidden")).map(se=>se.getBoundingClientRect());for(const se of ce){const{x:Ie,y:N}=Vo(M,J,se.point),A=se.pin;A.style.left=Ie+"px",A.style.top=N+"px",A.hidden=Ie<0||N<0||Ie>M.width||N>M.height,A.hidden||we.push(A.getBoundingClientRect())}for(const{pin:se}of ce){const Ie=se.querySelector(".map-marker-name");if(Ie.hidden=se.hidden,Ie.hidden)continue;let N=!1;for(const A of["right","left","above","below"]){Ie.dataset.side=A;const me=Ie.getBoundingClientRect();if(me.left>=V.left+3&&me.right<=V.right-3&&me.top>=V.top+3&&me.bottom<=V.bottom-3&&!we.some(P=>me.left<P.right&&me.right>P.left&&me.top<P.bottom&&me.bottom>P.top)){we.push(me),N=!0;break}}Ie.hidden=!N}Ce?.hidden?Be():Ke(),ee("in").disabled=ho(M,{...J,scale:J.scale*1.4}).scale-J.scale<1e-5,ee("out").disabled=J.scale-ho(M,{...J,scale:J.scale/1.4}).scale<1e-5}function Me(){if(ce=[],b.replaceChildren(),!T||!z)return;for(const V of E){const J=V.space.boundary.map(we=>cn(T,we));V.points=J.every(we=>we&&xa(T,we))?J.map(we=>{const se=za(T,we);return{x:se.x*z.naturalWidth,y:se.y*z.naturalHeight}}):[],V.shape.style.display=V.points.length?"":"none",V.shape.setAttribute("tabindex",V.points.length?"0":"-1")}const M=new Map;for(const V of h){const J=cn(T,Xt(V).location);if(!J||!xa(T,J))continue;const we=J.lng+","+J.lat,se=M.get(we);se?se.items.push(V):M.set(we,{items:[V],point:za(T,J)})}for(const{items:V,point:J}of M.values()){const we=Xt(V[0]),se=document.createElement("button");se.type="button",se.className="map-marker",se.dataset.pin=we.id,se.setAttribute("aria-expanded","false"),se.setAttribute("aria-label","查看"+V.map(Ie=>Xt(Ie).name).join("、")+"的"+c+"摘要"),se.innerHTML=Le("map-pin",20)+`<span class="map-marker-name">${o(V.length===1?we.name:V.length+" 个"+c)}</span>`,se.onpointerenter=Ie=>{Ie.pointerType==="mouse"&&se!==Ce&&!K?.matches(":focus-within")&&fe(se,V)},se.onpointerleave=Ie=>{Ie.pointerType==="mouse"&&be()},se.onclick=Ie=>fe(se,V,Ie.detail===0),ce.push({items:V,pin:se,point:{x:J.x*z.naturalWidth,y:J.y*z.naturalHeight}}),b.append(se)}}function F(){const M=ee("layer"),V=T?T.layer??"street":ie,J=V==="satellite",we=J?"卫星影像":"标准地图",se=J?"标准地图":"卫星影像",Ie=T?`当前${we}，切换到${se}`:`${we}${oe?"加载中":"未加载"}，切换到${se}`;M.dataset.layer!==V&&(M.innerHTML=Le(J?"satellite":"map"),M.dataset.layer=V),M.setAttribute("aria-label",Ie),M.setAttribute("aria-disabled",String(!!oe||!a||!h.length&&!u.length&&!q.reference.length));const N=ee("camera"),A=!n.plane&&!!n.view3d&&re.length>0;N.textContent=A?"3D":"2D",N.setAttribute("aria-label",A?"当前 3D，切换到 2D":re.length?"当前 2D，切换到 3D":"地图视角 2D"),N.setAttribute("aria-disabled",String(!!n.plane||!re.length)),N.disabled=!z}async function D(M=ie){oe?.abort();const V=oe=new AbortController;ie=M;const J=h.find(we=>Xt(we).id===n.selectedId)??h[0];if(Be(),f.hidden=!0,z||(ee("in").disabled=ee("out").disabled=ee("fit").disabled=!0),F(),!a&&!G.length||!J&&!G.length){oe=void 0,F(),$.textContent=h.length||u.length?"地图服务暂不可用，可在卡片或列表中查看。":"当前"+c+"没有已确认的可用位置。";return}$.textContent="正在读取地图…";try{const we=J?Xt(J).location:u[0]?.boundary?.[0]??q.reference[0],se=[...h.map(Z=>Xt(Z).location),...G],Ie=se.filter(Z=>Z.crs===we.crs),N=Ie.map(Z=>Z.lng),A=Ie.map(Z=>Z.lat),me={west:Math.min(...N),east:Math.max(...N),south:Math.min(...A),north:Math.max(...A)};let P,de=!1;try{if(!a)throw Error("缺少底图服务");P=await a.frame({province:J?.project.province,city:J?.project.city,center:we,bounds:me,referencePoints:se,purpose:"directory",layer:M},V.signal)}catch(Z){if(V.signal.aborted||z||a&&M==="satellite")throw Z;const ve=Cp(G);if(!ve)throw Z;P=ve,de=!0}if(V.signal.aborted)return;if(!de&&(P.layer??"street")!==M)throw Error("服务返回的图层与所选图层不符。");const Ee=new Image;if(Ee.alt=M==="satellite"?"项目卫星影像":"项目标准地图",Ee.draggable=!1,Ee.src=de?P.imageUrl:ti(P),de&&(Ee.alt="项目坐标网"),await Ee.decode(),V.signal.aborted)return;const mt=T,tt=z,rt=ae,I=jp(P,Ee.naturalWidth,Ee.naturalHeight,t);if(z=Ee,T=P,re=I,m.replaceChildren(Ee),de?(W.hidden=!1,W.textContent="项目坐标网 · 地理底图未加载"):ai(W,P),n.view3d&&!re.length&&(n.view3d=!1),n.layer=M,s(),Be(),ce=[],b.replaceChildren(),!B&&mt&&tt&&rt&&mt.crs===P.crs){const Z=za(P,Nn(mt,{x:rt.x/tt.naturalWidth,y:rt.y/tt.naturalHeight}));ae={x:Z.x*Ee.naturalWidth,y:Z.y*Ee.naturalHeight,scale:rt.scale*tt.naturalWidth/Ee.naturalWidth*(P.bounds.east-P.bounds.west)/(mt.bounds.east-mt.bounds.west)}}else B=!0;Me(),F(),De(),ee("fit").disabled=!1;const he=ce.reduce((Z,ve)=>Z+ve.items.length,0),L=he===t.length?"显示全部"+c:"复位当前地图";if(ee("fit").setAttribute("aria-label",L),$.textContent=he===t.length?"":`此图显示 ${he} / ${t.length} 个${c}。其余${c}可在卡片或列表中查看。`,X){const{selector:Z,markerId:ve}=X,Se=r.querySelector(Z),_e=Se?.getClientRects().length?Se:ce.find(Ne=>Ne.items.some(ft=>Xt(ft).id===ve))?.pin;_e?.getClientRects().length&&_e.focus({preventScroll:!0}),X=void 0}}catch{if(V.signal.aborted)return;const we=M==="satellite"?"卫星影像":"标准地图";$.textContent=we+"暂不可用。"+(z?"已保留当前底图。":"可重试或切换底图。"),f.hidden=!1}finally{oe===V&&!V.signal.aborted&&(oe=void 0,F())}}function te(M){ae&&(ae.scale*=M,B=!1,De())}r.addEventListener("click",M=>{const V=M.target.closest("[data-map-tool]")?.dataset.mapTool;if(V==="layer"&&!oe&&a&&(h.length||u.length||q.reference.length)){const J=T?T.layer??"street":ie;D(J==="street"?"satellite":"street")}V==="camera"&&z&&re.length&&!n.plane&&(n.view3d=!n.view3d,s(),F(),De()),(V==="in"||V==="out")&&te(V==="in"?1.35:1/1.35),V==="fit"&&(B=!0,De())},ne),f.onclick=()=>void D();for(const M of r.querySelectorAll("[data-map-tool]"))M.onpointerenter=M.onfocus=()=>{delete M.dataset.tipDismissed};r.addEventListener("keydown",M=>{if(M.key==="Escape"){const V=r.querySelector("[data-map-tool]:hover"),J=r.querySelector("[data-map-tool]:focus-visible");V&&(V.dataset.tipDismissed=""),J&&(J.dataset.tipDismissed="")}M.key==="Escape"&&K&&(M.stopPropagation(),M.preventDefault(),Be(!0))},ne),j.onkeydown=M=>{if(!ae)return;if(M.key==="+"||M.key==="="||M.key==="-"){M.preventDefault(),te(M.key==="-"?1/1.35:1.35);return}const V=70/ae.scale,J={ArrowUp:[0,-V],ArrowDown:[0,V],ArrowLeft:[-V,0],ArrowRight:[V,0]}[M.key];J&&(M.preventDefault(),ae.x+=J[0],ae.y+=J[1],B=!1,De())};let je;const U=M=>{const V=j.getBoundingClientRect();return el($e(),M.clientX-V.left-V.width/2,M.clientY-V.top-V.height/2)};j.onpointerdown=M=>{M.button!==0||!ae||(Be(),je={id:M.pointerId,at:U(M),camera:{...ae}},j.setPointerCapture(M.pointerId))},j.onpointermove=M=>{if(!je||M.pointerId!==je.id)return;const V=U(M),J=je.camera;B=!1,ae={...J,x:J.x+(je.at.x-V.x)/J.scale,y:J.y+(je.at.y-V.y)/J.scale},De()},j.onlostpointercapture=()=>{je=void 0};const et=new ResizeObserver(De);return et.observe(r),D(),()=>{oe?.abort(),O.abort(),et.disconnect(),Be()}}function Ap(e,t,a,n,s,l){const i=e.querySelector(".catalog-switch"),c=[...i.querySelectorAll("[data-directory-mode]")],u=new AbortController,h={signal:u.signal},p=dc(t),r=window.matchMedia("(max-width: 640px)");function m(){const E=t.querySelector(".space-directory"),b=E?.querySelector(r.matches?".pd-spaces":".space-buildings");if(!E||!b||E.firstElementChild===b)return;const y=document.activeElement;E.prepend(b),y instanceof HTMLElement&&b.contains(y)&&y.focus({preventScroll:!0})}r.addEventListener("change",m,h);let g;const j=new Map(a.map(E=>[Xt(E).id,E]));function x(){g?.(),g=void 0,p.close();const E=c.find(y=>y.dataset.directoryMode===n.mode)??c[0],b=sl(i.parentElement);for(const y of c)y.setAttribute("aria-selected",String(y===E)),y.tabIndex=y===E?0:-1;if($o(i.parentElement,b),t.dataset.mode=n.mode,t.setAttribute("aria-labelledby",E.id),!a.length&&l.empty&&!l.spaces?.length)t.innerHTML=l.empty;else if(n.mode==="map")g=qp(t,a,s,n,l.remember,l.focusTarget,l.spaces),l.focusTarget=void 0;else if(l.spaces!==void 0)t.innerHTML=xp(a,l.spaces,n.mode==="list",!!l.partial),m();else if(n.mode==="list"){const[y,$]=n.sort.split("-");t.innerHTML=ep(a,y==="count"?"count":"name",$!=="desc")}else t.innerHTML=tp(a)}for(const E of c){const b=()=>{delete E.dataset.tipDismissed,E.toggleAttribute("data-tip-below",i.getBoundingClientRect().top<34)};E.addEventListener("pointerenter",b,h),E.addEventListener("focus",b,h),E.addEventListener("click",()=>{const y=E.dataset.directoryMode;n.mode!==y&&(n.mode=y,l.remember(),x())},h)}return i.ownerDocument.addEventListener("keydown",E=>{if(E.key==="Escape")for(const b of c)b.matches(":hover,:focus-visible")&&(b.dataset.tipDismissed="")},h),t.addEventListener("click",E=>{const b=E.target.closest("button");if(!b)return;const y=b.dataset.sort;if(y){const f=n.sort===y+"-asc"||y==="name"&&n.sort==="default";n.sort=y+(f?"-desc":"-asc"),l.remember(),x(),t.querySelector('[data-sort="'+y+'"]')?.focus({preventScroll:!0});return}const $=b.dataset.openProject??b.dataset.drillBuilding??b.dataset.catalogImage??b.dataset.viewCatalogProject??b.dataset.viewCatalogBuilding??b.dataset.editCatalogProject??b.dataset.editCatalogBuilding;if(!(!$||!j.has($)))if(n.selectedId=$,n.scrollTop=e.querySelector("#deployment-content")?.scrollTop,l.remember(),b.hasAttribute("data-edit-catalog-project")||b.hasAttribute("data-edit-catalog-building")){if(!j.get($).editable)return;const f=CSS.escape($),W=n.mode==="map"?`[data-pin="${f}"]`:`#catalog-panel [data-project-more="${f}"]`;l.edit($,W)}else if(b.hasAttribute("data-view-catalog-project")||b.hasAttribute("data-view-catalog-building")){const f=CSS.escape($),W=n.mode==="map"?'[data-pin="'+f+'"]':'#catalog-panel [data-project-more="'+f+'"]';l.inspect($,W)}else l.open($)},h),t.addEventListener("error",E=>{if(!(E.target instanceof HTMLImageElement))return;const b=E.target.closest(".pd-cover,.pd-thumb"),y=b?.querySelector("template");b&&y&&(b.classList.add("is-placeholder"),b.replaceChildren(y.content.cloneNode(!0)))},{...h,capture:!0}),x(),()=>{u.abort(),p.dispose(),g?.()}}function pc(e,t,a,n,s=!0,l=!0){const i=e==="project"?"项目图片":"楼宇图片",c=a?"更换图片":"选择图片";return`<div><span class="reg-label" id="reg-image-label">${i}</span><div class="reg-drop reg-project-image${a?" reg-has-image":""}" role="group" aria-labelledby="reg-image-label" data-reg-drop>
          <div data-object-preview><img alt="${e==="project"?"项目封面预览":"楼宇外观预览"}" ${a?`src="${o(a)}"`:"hidden"}></div>
          <div class="reg-drop-copy"><span data-image-caption>${o(n||(a?"":"支持 JPG、PNG、WebP"))}</span><span role="status" data-image-status></span></div>
          <label class="pacom-btn reg-upload">${Le("upload",16)}<span data-upload-caption>${c}</span>
          <input type="file" name="${t}" class="dep-file-input" accept="image/jpeg,image/png,image/webp" data-object-image="${e}" ${s?"":"disabled"} aria-label="${c}"></label>
          <button type="button" class="reg-text-action" data-remove-photo ${l&&a?"":"hidden"}>移除图片</button></div></div>`}function uc(e,t,a){const n=e.querySelector("[data-object-image]"),s=e.querySelector("[data-reg-drop]"),l=e.querySelector("[data-image-status]");n.oncancel=()=>n.focus({preventScroll:!0}),n.onchange=()=>{const u=n.files?.[0];n.value="",n.focus({preventScroll:!0}),a(u)},s.onclick=u=>{!t()&&!s.matches(".reg-project-image.reg-has-image")&&!u.target.closest("label,button,input")&&n.click()};let i=0;const c=()=>{i=0,s.classList.remove("reg-drag-over"),l.textContent=""};s.ondragenter=u=>{!u.dataTransfer?.types.includes("Files")||t()||(u.preventDefault(),++i,s.classList.add("reg-drag-over"),l.textContent="松开即可添加图片")},s.ondragover=u=>{u.dataTransfer?.types.includes("Files")&&(u.preventDefault(),u.dataTransfer.dropEffect=t()?"none":"copy")},s.ondragleave=()=>{--i<=0&&c()},s.ondrop=u=>{u.preventDefault(),c(),t()||a(u.dataTransfer?.files[0])}}function mc(e,t){const a=e.querySelector(".dep-modal-body");function n(){e.classList.toggle("reg-hidden-above",a.scrollTop>1),e.classList.toggle("reg-hidden-below",a.scrollHeight-a.clientHeight-a.scrollTop>1)}const s=new ResizeObserver(n);s.observe(a),s.observe(e.querySelector(".reg-fields")),a.addEventListener("scroll",n,{passive:!0,signal:t}),n(),t.addEventListener("abort",()=>s.disconnect(),{once:!0})}const fc=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:var(--pacom-brand);}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,yn='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',$n='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',Mp='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',on='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',fo='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',Go='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',Fp='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',_p='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Xl='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',Jl='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',Ql='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',Jo=Le("x",16),gc=Le("check",14),Dp="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",vc=Dp.split(";").map(e=>{const[t="",a=""]=e.split(":");return[t,a.split(",")]});function er(e){return vc.find(([t])=>t===e)?.[1]??[]}const Pp=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function Ha(e){return Array.from(String(e??"")).length}function Ot(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function go(e){const t=Ot(e);if(t.length>254||/\s/.test(t))return!1;const a=t.split("@");if(a.length!==2)return!1;const[n,s]=a;if(!n||!s||n.length>64||!s.includes("."))return!1;const l=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(n),i=s.split(".").every(c=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(c));return l&&i}function ni(e){const t=Ot(e);if(!t)return"";if(t.includes("@"))return go(t)?"email":"bad";const a=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(a))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(a)||a.startsWith("+1")&&!/^\+1\d{10}$/.test(a)||a.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(a))return"bad";const n=Pp.find(([s])=>a.startsWith(s));return n&&a.length-n[0].length!==n[1]?"bad":"phone"}function sn(e){const t=Ot(e);if(!t)return"请输入有效的手机号码";const a=ni(t);if(a==="cn"||a==="phone")return"";const n=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(n)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function Bs(e){const t=Ot(e);if(!t)return"请输入电子邮箱或手机号码";const a=ni(t);if(a==="email"||a==="cn"||a==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const n=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(n)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function bn(e){const t=Ot(e);if(!t)return"";if(t.includes("@"))return go(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const a=t.replace(/[\s\-()]/g,""),n=/^(?:(\+86|0086))?(1\d{10})$/.exec(a);return n?`${n[1]?"+86 ":""}${n[2].slice(0,3)} •••• ${n[2].slice(-4)}`:ni(t)==="phone"?`${a.slice(0,4)} •••• ${a.slice(-4)}`:"••••"}function tr(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function ar(e){const t=Ot(e),a=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(a)?`${a.slice(0,3)} ${a.slice(3,7)} ${a.slice(7)}`:t}const tl=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],Tp="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function al(e){if(!e)return"请设置密码";const t=Ha(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const a=e.normalize("NFKC"),n=/[A-Za-z]/.test(a),s=/[0-9]/.test(a),l=Array.from(e).some(i=>Tp.includes(i));return!n||!s||!l?"密码需要包含字母、数字和英文符号":""}function bc(){return"https://docs.pacom.cn".trim()}function nr(){const e=bc(),t=e.replace(/\/+$/,""),a="".trim()||e&&`${t}/policies/cookies-notice/privacy-notice`,n="".trim()||e&&`${t}/policies/terms-of-use`,s=(l,i)=>i?`<a class="au-consent-link" href="${o(i)}" target="_blank" rel="noopener noreferrer">${l}</a>`:`<span class="au-consent-unavailable">《${l}》（暂不可读）</span>`;return s("隐私保护声明",a)+`<span class="au-consent-last">和${s("使用条款",n)}</span>`}function hc(){const e=bc();return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${e?`<a href="${o(e)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function yc(e){return`
    <div class="au-account-scrim" data-role="modal-scrim">
      <section class="au-account-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
        <div class="dh">
          <h2 id="au-dlg-title">联系我们</h2>
          <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Jo}</button>
        </div>
        <div class="db">
          <p class="au-dlead">如需账户协助、机构开通或现场部署技术支持，请通过官方支持邮箱联系 PACOM 团队。</p>
          <div class="au-contact-card">
            <div class="au-contact-main">
              <span class="au-contact-icon" aria-hidden="true">${Fp}</span>
              <div class="au-contact-meta">
                <span class="au-contact-label">支持邮箱</span>
                <span class="au-contact-value">support@pacom.cn</span>
              </div>
            </div>
            <button type="button" class="au-copy-btn " data-act="copy-support" aria-label="复制支持邮箱">
              ${`${Go}<span>复制</span>`}
            </button>
          </div>
          <p class="au-contact-note">工作日 09:00–18:00 响应</p>
        </div>
        <div class="df">
          <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">关闭</button>
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${_p}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function mo(e,t,a){const n=a.length>1?a.map(s=>`<span class="au-info-l au-info-li">${o(s)}</span>`).join(""):o(a[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-preview data-info-trigger="${o(e)}" aria-label="${o(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${o(e)}">
        ${Mp}
      </button>
      <span id="${o(e)}" class="pacom-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${o(t)}" hidden>
        <span class="pacom-info-title">${o(t)}</span>
        <span class="ws-info-text">${n}</span>
      </span>
    </span>
  `}function $c(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",a=>{if(t.disabled)return;const n=t.dataset.spaceResize,s=n?document.getElementById(n):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=a.clientY,i=s.getBoundingClientRect().height,c=parseFloat(getComputedStyle(s).minHeight)||72;try{t.setPointerCapture(a.pointerId)}catch{}const u=p=>{s.style.height=`${Math.max(c,Math.round(i+p.clientY-l))}px`},h=()=>{t.removeEventListener("pointermove",u),t.removeEventListener("pointerup",h),t.removeEventListener("pointercancel",h)};t.addEventListener("pointermove",u),t.addEventListener("pointerup",h),t.addEventListener("pointercancel",h)}),t.addEventListener("keydown",a=>{if(t.disabled||a.key!=="ArrowUp"&&a.key!=="ArrowDown")return;const n=t.dataset.spaceResize,s=n?document.getElementById(n):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=parseFloat(getComputedStyle(s).minHeight)||72,i=Math.max(l,Math.round(s.getBoundingClientRect().height+(a.key==="ArrowDown"?16:-16)));s.style.height=`${i}px`}))})}function wc(e){const t=e.querySelector(".au-split"),a=e.querySelector(".au-left");if(!t||!a)return()=>{};const n=()=>{const i=a.scrollHeight-a.clientHeight-a.scrollTop;t.classList.toggle("has-scroll-more",i>6)};a.addEventListener("scroll",n,{passive:!0}),window.addEventListener("resize",n);const s=typeof ResizeObserver<"u"?new ResizeObserver(n):null;if(s){s.observe(a);const i=a.querySelector(".au-center");i&&s.observe(i)}n();const l=window.requestAnimationFrame(n);return()=>{window.cancelAnimationFrame(l),a.removeEventListener("scroll",n),window.removeEventListener("resize",n),s?.disconnect()}}function Sc(e,t="support@pacom.cn"){const a=e.querySelector('[data-act="copy-support"]');if(!a)return()=>{};let n=null;const s=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),a.classList.add("is-copied"),a.innerHTML=`${gc}<span>已复制</span>`,n!==null&&window.clearTimeout(n),n=window.setTimeout(()=>{n=null,document.contains(a)&&(a.classList.remove("is-copied"),a.innerHTML=`${Go}<span>复制</span>`)},1800)};return a.addEventListener("click",s),()=>{a.removeEventListener("click",s),n!==null&&(window.clearTimeout(n),n=null)}}function xc(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',a=n=>{if(n.key!=="Tab")return;const s=Array.from(e.querySelectorAll(t)).filter(u=>!u.closest("[hidden]")&&u.offsetParent!==null);if(s.length===0){n.preventDefault(),e.focus();return}const l=s[0],i=s[s.length-1],c=document.activeElement;n.shiftKey?(!c||c===l||!e.contains(c))&&(n.preventDefault(),i.focus()):(!c||c===i||!e.contains(c))&&(n.preventDefault(),l.focus())};return e.addEventListener("keydown",a),()=>{e.removeEventListener("keydown",a)}}function Bp(e){const t=e.manual??Po(e.position.location),a=["CGCS2000","WGS84","GCJ02"],n=(s,l,i,c)=>`<label><span class="reg-label">${s}</span><span class="reg-degree-input"><input class="pacom-input" type="number" step="any" min="${-i}" max="${i}" name="${l}" value="${o(c)}" aria-label="${s}，单位为度"><span aria-hidden="true">°</span></span></label>`;return`<details class="reg-coordinate-editor" data-manual-position ${t.open?"open":""}>
    <summary><span data-position-text></span><span>坐标详情 ${Le("chevron-down",14)}</span></summary>
    <div class="reg-region">
      ${n("经度","pLng",180,t.lng)}
      ${n("纬度","pLat",90,t.lat)}
    </div>
    <div class="reg-coordinate-source">
      <span data-crs-record>坐标系 <span data-crs-name></span> <button type="button" class="reg-text-action" data-change-crs aria-label="更改坐标系">更改</button></span>
      <label data-crs-field>坐标系 <select name="pCrs" class="pacom-select"><option value="">选择坐标系</option>
        ${a.map(s=>`<option value="${s}" ${t.crs===s?"selected":""}>${wo(s)}</option>`).join("")}</select></label>
      <button type="button" class="reg-text-action" data-map-address-only>移除地图位置</button>
    </div>
    <p class="reg-hint" data-coordinate-error role="status" hidden></p>
    <div class="reg-manual-actions"><label data-manual-confirm hidden><input type="checkbox" name="pConfirmLocation"><span></span></label>
      <button type="button" class="reg-text-action" data-reset-coordinates hidden>撤销坐标修改</button></div>
  </details>`}function Rp(e,t,a){const n=e.querySelector("[data-manual-position]"),s=$=>n.querySelector(`[name="${$}"]`),l=s("pLng"),i=s("pLat"),c=s("pConfirmLocation"),u=n.querySelector("[name=pCrs]"),h=n.querySelector("[data-manual-confirm]"),p=n.querySelector("[data-coordinate-error]"),r=n.querySelector("[data-reset-coordinates]"),m=n.querySelector("[data-crs-record]"),g=n.querySelector("[data-crs-name]"),j=n.querySelector("[data-crs-field]"),x=n.querySelector("[data-map-address-only]");function E(){const $=Po(t.position.location);t.manual={...$,open:n.open},l.value=$.lng,i.value=$.lat,u.value=$.crs,c.checked=!1}function b(){n.hidden=t.position.open;const $=t.manual,f=$&&Zi($,t.position.location),W=!!$?.editCrs||!!f?.changed||!Ga(t.position.location?.crs);m.hidden=W,j.hidden=!W,g.textContent=wo(t.position.location?.crs),x.hidden=!t.position.location&&!$?.lng&&!$?.lat,r.hidden=!f?.changed,h.hidden=!(f?.changed&&f.valid),h.parentElement.hidden=h.hidden&&r.hidden,c.checked=!h.hidden&&!!$?.confirmed,h.querySelector("span").textContent=f?.point?"确认使用这组坐标":"确认清除项目坐标",p.hidden=!f?.changed||f.valid,p.textContent=!$?.crs&&$?.lng&&$.lat?"请选择这组坐标的坐标系。":"请成对填写有效经纬度，或同时清空两项。"}const y=$=>{t.manual||(t.manual=Po(t.position.location));const f=t.manual;(f.lng!==l.value||f.lat!==i.value||f.crs!==u.value)&&(f.confirmed=!1),Object.assign(f,{lng:l.value,lat:i.value,crs:u.value,open:n.open,badInput:l.validity.badInput||i.validity.badInput}),$.target===c&&(f.confirmed=c.checked),b()};return n.addEventListener("input",y),n.addEventListener("change",y),n.querySelector("[data-change-crs]").onclick=()=>{(t.manual??=Po(t.position.location)).editCrs=!0,b(),u.focus()},n.addEventListener("toggle",()=>{n.isConnected&&((t.manual??=Po(t.position.location)).open=n.open)}),r.onclick=()=>{E(),b(),a(),l.focus()},b(),{sync:b,reset:E,invalidate(){t.manual&&(t.manual.confirmed=!1)},preview(){const $=t.manual&&Zi(t.manual,t.position.location);return $?.changed&&$.valid&&t.manual?.confirmed?$.point??void 0:t.position.location}}}function _i(e){return{requestId:crypto.randomUUID(),name:e?.name??"",projectType:e?.projectType??"",province:e?.province??"",city:e?.city??"",address:e?.address??"",timezone:e?e.timezone||"":"Asia/Shanghai",manualTimezone:!!e,description:e?.description??"",imageUrl:e?.imageUrl,position:{location:e?.location,needsReview:!1,open:!1,zoom:15}}}function zp(e){const t=e.name.trim();return!t||e.position.needsReview||e.position.pending?null:{name:t,requestId:e.requestId,projectType:e.projectType||void 0,province:e.province||void 0,city:e.city||void 0,address:e.address.trim()||void 0,timezone:e.timezone,description:e.description.trim()||void 0,imageUrl:e.imageUrl||void 0,location:e.position.location}}function kc(e,t){return!Qo(e,t)||!!(e?.confirmed&&!t?.confirmed)}function or(e,t,a=!1){return e?a||!e.confirmed||!Un(e)||!Ga(e.crs)?"地图位置待核对":kc(e,t)?"地图位置待保存":"地图位置已确认":t?"地图位置待移除":"尚未设置地图位置"}function jc(e,t,a){const{location:n,pending:s,needsReview:l,open:i}=e.position,c=e.manual&&Zi(e.manual,n),u=(p,r)=>({status:p,reason:r,next:void 0});if(s)return u("地图位置待确认",t?"请确认或取消地图选点":"请确认落点，或仅保留地址");if(c?.changed){if(i)return u("已保留手工坐标草稿，请确认或取消地图选点。","请确认或取消地图选点");if(!c.valid||!e.manual?.confirmed)return u("手动坐标待确认","请核对手动坐标");const p=c.point?{...c.point,confirmed:!0,confirmedAt:a}:null;return{status:or(p,t?.location),reason:"",next:p}}if(l&&!(t?.location&&Qo(t.location,n)))return u("地图位置待核对",t?"请重新核对或移除地图位置":"请确认落点，或仅保留地址");if(t){const p=l&&["province","city","address"].some(r=>e[r].trim()!==(t[r]??"").trim());return{status:or(n,t.location,p),reason:"",next:n}}let h="";if(l)h="地址已更改，原落点将保留";else if(n){const p=Vr(n);h=p?`${n.confirmed?"已确认":"待核对"} · ${p} · 坐标系 ${wo(n.crs)}`:"坐标无效，请核对"}return{status:h,reason:"",next:n}}function sr(e,t,a){const{reason:n,next:s}=jc(e,t,a);if(!e.name.trim()||n)return null;const l={};for(const i of["name","projectType","province","city","address","timezone","description"]){const c=e[i].trim();c!==(t[i]??"").trim()&&(l[i]=c)}return(e.imageUrl||"")!==(t.imageUrl||"")&&(l.imageUrl=e.imageUrl||""),kc(s,t.location)&&(l.location=s??null),l}function Bo(e,t,a,n=s=>s){const s=t&&!e.includes(t)?[t,...e]:e;return(a===void 0?"":`<option value="">${o(a)}</option>`)+s.map(l=>`<option value="${o(l)}"${l===t?" selected":""}>${o(n(l))}</option>`).join("")}function ir(e,t,a){const n=a?"编辑项目":"创建项目",s=a?"保存更改":"创建项目";return`<dialog class="dep-modal-scrim reg-dialog" data-modal-scrim role="dialog" aria-modal="true" aria-label="${n}">
    <form class="dep-modal-card dep-object-form reg-form" ${a?`data-save-project="${o(a.project.id)}"`:"data-create-project"} novalidate>
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${n}</h3>
        ${t?`<p class="reg-org reg-current-org">当前机构：${o(t)}</p>`:""}</div>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Le("x",16)}</button></header>
      <div class="dep-modal-body reg-project-body"><div class="reg-fields">
        <div class="dep-modal-error" role="alert" data-object-error>${o(e.saveError||a?.error||"")}</div>
        <div class="reg-project-name"><label for="reg-name">项目名称</label><input class="pacom-input" name="pName" id="reg-name" required autofocus autocomplete="off"
          value="${o(e.name)}" aria-describedby="reg-name-error"><p id="reg-name-error" class="reg-error" hidden>请输入项目名称。</p></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        <div class="reg-project-type"><label for="reg-type">项目类型</label><select id="reg-type" name="pType" class="pacom-select">${Bo(Qr,e.projectType,"请选择")}</select></div>
        <div role="group" aria-labelledby="reg-region-label"><span id="reg-region-label" class="reg-label">项目所在地</span><div class="reg-region">
          <select name="pProvince" class="pacom-select" aria-label="省级地区">${Bo(Object.keys(Ys),e.province,"省级地区")}</select>
          <select name="pCity" class="pacom-select" aria-label="城市" ${e.province?"":"disabled"}>${Bo(Ys[e.province]??[],e.city,"城市")}</select></div></div>
        <div><label for="reg-address">详细地址</label>${fp(!!a)}${a?Bp(e):""}</div>
        <div><label for="reg-tz">项目时区</label><select id="reg-tz" name="pTimezone" class="pacom-select">${Bo(ap,e.timezone,a&&!e.timezone?"尚未设置":void 0,tc)}</select></div>
        ${a?.profileOnly?"</fieldset>":""}
        <div><label for="reg-description">项目说明</label><div class="ws-textarea-shell"><textarea id="reg-description" name="pDescription" rows="2">${o(e.description)}</textarea>
          <button type="button" class="ws-resize" data-space-resize="reg-description" aria-controls="reg-description" aria-label="调整项目说明高度，使用上下方向键"></button></div></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        ${pc("project",a?"projCoverUpload":"newProjCover",e.imageUrl,e.filename)}
        ${a?.profileOnly?"</fieldset>":""}
        ${a?.deleteSection??""}
      </div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals>取消</button>
        <span class="reg-submit-wrap"><button type="submit" class="pacom-btn reg-primary" aria-disabled="true" ${a?"disabled":""} aria-describedby="reg-submit-reason">${s}</button><span role="tooltip" id="reg-submit-reason"></span></span></footer>
    </form></dialog>`}function Op(e,t,a,n,s){const l=X=>e.querySelector(X),i=l("[name=pName]"),c=l("[name=pType]"),u=l("[name=pProvince]"),h=l("[name=pCity]"),p=l("[name=pAddr]"),r=l("[name=pTimezone]"),m=l("[name=pDescription]"),g=l("[type=submit]"),j=l("[data-object-error]"),x=l("[data-reg-drop]"),E=l("[data-object-image]"),b=l("[data-object-preview] img");let y=!1,$=!1;const f=n.kind==="edit"?n.project:void 0,W=f?Rp(e,t,z):void 0,O=e.querySelector(".reg-position"),ne=l("[data-position-text]"),oe=e.querySelector("[data-map-edit-note]");p.value=t.address;function z(){Object.assign(t,{name:i.value,projectType:c.value,province:u.value,city:h.value,address:p.value,timezone:r.value,description:m.value}),W?.sync();const{status:X,reason:q}=jc(t,f);O&&(O.hidden=!X),ne.textContent=X,oe&&(oe.hidden=!(t.position.open&&q),oe.textContent=oe.hidden?"":X);const G=f&&sr(t,f);let ee="";y?ee=f?"正在保存项目":"正在创建项目":t.imageRead?ee="正在读取图片":t.name.trim()?q?ee=q:G&&!Object.keys(G).length&&(ee="尚无更改"):ee="请先填写项目名称",g.setAttribute("aria-disabled",String(!!ee)),g.disabled=f?!!ee:y,l("#reg-submit-reason").textContent=ee,g.textContent=f?y?"正在保存…":"保存更改":y?"正在创建…":"创建项目";const $e=$&&!t.name.trim();l("#reg-name-error").hidden=!$e,i.setAttribute("aria-invalid",String($e))}function T(X,q,G=!1){G&&X&&!Array.from(u.options).some($e=>$e.value===X)&&u.add(new Option(X,X)),u.value=X;const ee=Ys[X]??[];h.innerHTML=Bo(ee,G||ee.includes(q)?q:ee.length===1?ee[0]:"","城市"),h.disabled=!X,t.manualTimezone||(r.value=np(X))}function ae(X){X.province&&Object.hasOwn(Ys,X.province)&&T(X.province,X.city??""),X.point?p.value=X.address??X.label:p.value="",z()}const B=bp(e,t.position,a,()=>({province:u.value,city:h.value}),{apply:ae,snapshot:()=>({province:u.value,city:h.value,address:p.value,timezone:r.value}),restore:X=>{T(X.province,X.city,!0),p.value=X.address,t.manualTimezone||(r.value=X.timezone)}},z,s,W);u.onchange=()=>{T(u.value,""),B.regionChanged(),z()},h.onchange=()=>{B.regionChanged(),z()},r.onchange=()=>{t.manualTimezone=!0,z()},e.addEventListener("input",z),e.addEventListener("change",z),$c(e),mc(e,s);const re=l("[data-image-caption]");function ie(){t.imageUrl?t.filename?re.textContent=t.filename:b.naturalWidth?re.textContent=`${b.naturalWidth} × ${b.naturalHeight} px`:re.textContent=b.complete?"图片预览暂不可用":"":re.textContent="支持 JPG、PNG、WebP"}b.addEventListener("load",ie,{signal:s}),b.addEventListener("error",ie,{signal:s});function ce(){t.imageUrl?b.getAttribute("src")!==t.imageUrl&&(b.src=t.imageUrl):b.removeAttribute("src"),b.hidden=!t.imageUrl,l("[data-remove-photo]").hidden=!t.imageUrl,x.classList.toggle("reg-has-image",!!t.imageUrl);const X=t.imageUrl?"更换图片":"选择图片";l("[data-upload-caption]").textContent=X,E.setAttribute("aria-label",X),ie()}const K=l("[data-image-status]");function Ce(){const X=t.imageRead;K.textContent=X?"正在读取图片…":t.imageError||"",X&&X.then(()=>{s.aborted||t.imageRead||(ce(),K.textContent=t.imageError||"",z())})}function Re(X){if(!(!X||y)){if(t.imageRead=void 0,t.imageError="",!["image/jpeg","image/png","image/webp"].includes(X.type))t.imageError="请选择 JPG、PNG 或 WebP 图片。";else{const q=Ps(X,1400,.82).then(G=>{t.imageRead===q&&(t.imageUrl=G,t.filename=X.name)},G=>{t.imageRead===q&&(t.imageError=G instanceof Error?G.message:"无法读取图片，请重新选择。")}).finally(()=>{t.imageRead===q&&(t.imageRead=void 0)});t.imageRead=q}Ce(),z()}}uc(e,()=>y,Re),l("[data-remove-photo]").onclick=()=>{t.imageRead=void 0,t.imageError="",t.imageUrl=t.filename=void 0,ce(),K.textContent="",z(),E.focus({preventScroll:!0})},e.onsubmit=async X=>{if(X.preventDefault(),y||t.imageRead)return;if($=!0,z(),g.getAttribute("aria-disabled")==="true"){t.name.trim()?t.position.open?l("[data-map-canvas]").focus():t.manual?l("[data-manual-position] > summary").focus():l("[data-map-toggle]").focus():i.focus();return}const q=e.ownerDocument.activeElement;y=!0,t.saveError=j.textContent="",z(),e.setAttribute("aria-busy","true"),e.inert=!0;try{if(n.kind==="edit"){const G=sr(t,n.project,new Date().toISOString());G&&Object.keys(G).length&&await n.save(G)}else{const G=zp(t);G&&await n.save(G)}}catch(G){s.aborted||(t.saveError=j.textContent=G instanceof Error?G.message:"提交失败，请重试。",j.scrollIntoView({block:"nearest"}))}finally{s.aborted||(y=!1,e.removeAttribute("aria-busy"),e.inert=!1,z(),q instanceof HTMLElement&&e.contains(q)&&q.focus({preventScroll:!0}))}},ce(),Ce(),z()}function Ic(e,t){const a=e.viewScope.level==="all-projects"&&e.tree.projects.find(n=>n.id===t.projectId);return[a&&a.name,t.name].filter(Boolean).join(" / ")}function Np(e,t){const a=t==="device"?"新增设备":"新建分组",n=Qs(e.tree,e.viewScope).map(s=>{const l=e.sortedBuildingFloors(s.id).reverse();return l.length?`<optgroup label="${o(Ic(e,s))}">
      ${l.map(i=>`<option value="${o(i.id)}">${o(s.name+" / "+i.name)}</option>`).join("")}
    </optgroup>`:""}).join("");return`<dialog class="dep-modal-scrim" data-modal-scrim aria-label="${a}">
    <form class="dep-modal-card dep-modal-card--sm" data-target-floor-form>
      <div class="dep-modal-head">
        <h3 class="dep-modal-title">${a}</h3>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Le("x",16)}</button>
      </div>
      <div class="dep-modal-body">
        <label class="dep-field"><span class="dep-field-label">所属楼层</span>
          <select name="target" class="pacom-select" required autofocus><option value="">选择楼层</option>${n}</select>
        </label>
      </div>
      <div class="dep-modal-foot">
        <button type="button" class="pacom-btn" data-close-modals>取消</button>
        <button type="submit" class="pacom-btn pacom-btn--primary">下一步</button>
      </div>
    </form>
  </dialog>`}function Hp(e,t){const a=Qs(e.tree,e.viewScope),n=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function s(l){const i=e.buildingDevicesByFloor.get(l.id)??[];if(e.activeNav==="device_groups"){const c=t.get(l.id);return c===void 0?"分组信息未提供":`${c} 个分组`}if(e.activeNav==="device_network"){const c=i.filter(u=>u.category==="gateway").length;return i.length?`${c} 网关 · ${i.length-c} 末端`:"暂无设备"}return l.plan?i.length?`${i.filter(c=>c.planPoint).length} / ${i.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${n}</p>
    ${a.map(l=>{const i=e.sortedBuildingFloors(l.id).reverse();return`<section class="dep-directory-building"><header><h4>${o(Ic(e,l))}</h4><span>${i.length} 个楼层</span></header>
        ${i.length?`<div class="dep-directory-floors">${i.map(c=>{const u=s(c);return`<button type="button" data-deploy-floor="${o(c.id)}" aria-label="${o(rn(e.tree,c.id,!0))}，${o(u)}">
            <strong>${o(c.name)}</strong><small>${o(u)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}function Ec(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(e.floorDevices.map(l=>[l.id,l])),n=new Set(t.map(l=>l.category==="gateway"?l.id:l.hardwareBinding?.gatewayId??"")),s=l=>{const i=_a(l.connectivity,!!l.hardwareBinding),c=l.hardwareBinding,u=[e.tree.projects.find(h=>h.id===l.projectId)?.name,e.tree.buildings.find(h=>h.id===l.buildingId)?.name,e.tree.floors.find(h=>h.id===l.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${o(l.id)}"><strong>${o(l.name)}</strong>${l.category==="gateway"?`<small>${o(u)}</small>`:""}<span>${o(e.getZoneLabel(l.logicalZoneId))} · ${o(i.label)}</span><small>${o(c?[c.protocol.toUpperCase(),c.networkAddress,c.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...n].map(l=>{const i=a.get(l),c=t.filter(u=>u.category!=="gateway"&&(u.hardwareBinding?.gatewayId??"")===l);return`<div class="dep-graph-branch"><div class="dep-graph-root">${i?s(i):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${c.map(u=>`<li data-binding-to="${o(u.id)}" class="${u.connectivity==="offline"?"is-offline":""}">${s(u)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function oi(e,t,a,n){return`<div class="dep-review-switch pacom-tabs" role="group" aria-label="${o(e)}">${a.map(([s,l])=>`<button type="button" class="pacom-tab" data-${t}="${o(s)}" aria-pressed="${s===n}">${o(l)}</button>`).join("")}</div>`}function lr(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Up(e){const{tree:t,canEdit:a,caps:n,viewScope:s}=e;if(!t.projects.length)return Sn(a,n.spatial,"plug");const l=po(e.connections,s,e.session.scope),i=s.level==="all-projects"?t.projects.length:1,c=i-e.unreadConnectionProjects,u=e.unreadConnectionProjects>0,h=u?`<div class="pacom-alert-banner" role="status">已读取 ${c} / ${i} 个项目的通道。${c?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",p=z=>[t.projects.find(T=>T.id===z.projectId)?.name,t.buildings.find(T=>T.id===z.buildingId)?.name,t.floors.find(T=>T.id===z.floorId)?.name].filter(Boolean).join(" / "),r=z=>o(Id(z,s.level==="floor"?t.floors.find(T=>T.id===z.floorId)?.name:void 0)),m=e.connSearch.trim().toLowerCase(),g=l.filter(z=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?Ws(z):e.connStatusFilter===z.status))&&[z.name,z.protocol,z.endpoint,p(z)].some(T=>T.toLowerCase().includes(m))),j=l.filter(Ws),x=g.find(z=>z.id===e.expandedConnId),E=[...e.buildingDevicesByFloor.values()].flat(),b=lr(a,n.manageConnections,"接入服务尚未提供编辑能力"),y=lr(a,e.canDiagnose,"诊断服务尚未接通"),$=z=>{const T=Yd(z,E);return T.length?T.map(ae=>`<div class="pacom-setting-row"><div><strong>${o(ae.pointName)}</strong><div>${o(ae.deviceName)} · ${o(ae.value)} · ${o(ae.lastSeen||"暂无采样时间")}${ae.quality==="delayed"?" · 过期":""}</div></div>${ae.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${o(ae.deviceId)}" data-conn-jump-floor="${o(E.find(B=>B.id===ae.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},f=z=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${o(z.id)}" ${y}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${o(z.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===z.id}">更多</button>${e.connMenuOpenId===z.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${o(z.id)}" data-endpoint-val="${o(z.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${o(z.id)}" ${b}>编辑</button><button class="pacom-btn" data-del-conn="${o(z.id)}" ${b}>删除</button></div>`:""}</div>`,W=z=>`<span class="pacom-badge ${Ds[z.status]?.cls}">${Ds[z.status]?.label??"未知"}</span>`,O=z=>l.reduce((T,ae)=>T+ae[z],0),ne=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${g.map(z=>`<tr><td><strong>${r(z)}</strong>${s.level!=="floor"?`<small>${o(p(z))}</small>`:""}</td><td>${o(z.protocol.toUpperCase())}</td><td>${o(z.endpoint)}</td><td>${z.collectedPoints} 采集 / ${z.calculatedPoints} 计算</td><td>${W(z)}</td><td><button class="pacom-btn" data-expand-conn="${o(z.id)}" aria-expanded="${x?.id===z.id}">点位</button>${f(z)}</td></tr>${x?.id===z.id?`<tr class="pacom-table-detail-row"><td colspan="6">${$(z)}</td></tr>`:""}`).join("")}</tbody></table></div>`,oe=`<div class="dep-review-split"><div class="dep-connection-graph">${g.map(z=>{const T=E.find(ae=>ae.id===z.gatewayId);return`<div class="dep-channel-path" data-channel="${o(z.id)}" data-state="${o(z.status)}"><span class="dep-graph-node ${T?"":"is-unknown"}">${o(T?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${o(z.id)}" aria-pressed="${x?.id===z.id}"><strong>${r(z)}</strong><small>${o(z.protocol.toUpperCase())} · ${o(z.endpoint)}</small>${W(z)}</button><i></i><span class="dep-graph-node ${z.pointMappings?.length?"":"is-unknown"}">${z.pointMappings?.length?`已映射 ${z.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${x?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${o(x.id)}" aria-label="关闭通道详情">×</button><h3>${r(x)}</h3><p>${o(p(x))}</p><p>端点　${o(x.endpoint)}</p><p>最近心跳　${o(x.lastHeartbeatAt||"暂无记录")}</p>${$(x)}${f(x)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${h}<div class="dep-summary-strip"><span>通道连通 <b>${c?`${l.filter(z=>z.status==="connected").length} / ${l.length}`:"未知"}</b></span><span>登记采集点 <b>${c?O("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${c?O("calculatedPoints"):"未知"}</b></span></div>
    ${j.length?`<div class="dep-issue-line">${j.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${o(j[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${oi("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${o(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(z=>`<option value="${z}" ${e.connStatusFilter===z?"selected":""}>${z==="attention"?"异常（降级或断开）":Ds[z]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${g.length?e.connViewMode==="list"?ne:oe:`<div class="pacom-empty-state">${c?u?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function zn(e){const t=e.viewScope;return Qs(e.tree,t).flatMap(n=>e.sortedBuildingFloors(n.id).slice().reverse()).filter(n=>e.session.scope.allowedFloorIds.includes(n.id)&&(t.level!=="floor"||n.id===t.floorId))}function rr(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(a=>a.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(a=>a.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(a=>a.id===t.floorId)?.name].filter(Boolean).join(" / ")}function Wp(e){const{tree:t,caps:a}=e,n=zn(e),s=n.length?n.some(q=>Ft(e.session.scope,q.id)):Ft(e.session.scope),l=e.canEdit&&!s;if(t.projects.length===0)return Sn(l,a.spatial,"clipboard-check");const i=q=>rn(t,q,e.viewScope.level==="all-projects"),c=e.buildingDeliveries.filter(q=>n.some(G=>G.id===q.floorId)),u=new Map(n.map(q=>[q.id,bo(e,q.id)])),h=n.filter(q=>!u.get(q.id)?.deferred),p=n.length-h.length,r=h.filter(q=>!!q.plan).length,m=h.filter(q=>u.get(q.id)?.deviceLoadState==="loaded"),g=h.length-m.length,j=m.flatMap(q=>e.buildingDevicesByFloor.get(q.id)??[]),x=j.filter(q=>!!q.planPoint).length,E=j.filter(q=>q.connectivity==="online").length,b=j.filter(q=>q.physicalInstalled&&!!q.hardwareBinding).length,y=m.filter(q=>u.get(q.id)?.deviceCount),$=y.filter(q=>e.edgeSyncByFloor[q.id]?.lastSyncedAt&&!e.edgeSyncByFloor[q.id]?.dirty).length,f=y.filter(q=>!!u.get(q.id)?.fttRecord).length,W=m.filter(q=>!u.get(q.id)?.deviceCount),O=`${y.length} 层已有登记设备 · ${W.length} 层待登记`,ne=g?[m.length?`已读 ${m.length} 层中，${O}`:"设备登记状态待核实",`${g} 层读取失败/无权`].join(" · "):O,oe=new Map(n.map(q=>[q.id,Xr(e,q.id,u.get(q.id))])),z=h.filter(q=>oe.get(q.id)?.curDelivery?.status==="delivered").length,T=h.filter(q=>oe.get(q.id)?.curDelivery?.status==="frozen").length,ae=h.filter(q=>u.get(q.id)?.readyForFormalFreeze&&!oe.get(q.id)?.curDelivery).length,B=[];ae>0&&B.push(`待冻结 ${ae} 层`),T>0&&B.push(`待签收 ${T} 层`),z>0&&B.push(`已交付 ${z} 层`);const re=e.acceptanceFilter,ie=re==="active"?y:re==="pending"?W:n,ce=[["底图",r,h.length,"层"],["设备标记",x,j.length,"台"],["现场核验",b,j.length,"台"],["设备在线",E,j.length,"台"],["边缘同步",$,y.length,"层"],["全层自检",f,y.length,"层"],["签收交付",z,h.length,"层"]],K=y.flatMap(q=>(e.buildingDevicesByFloor.get(q.id)??[]).flatMap(G=>{const ee=G.planPoint?!G.hardwareBinding||!G.physicalInstalled?"待绑定或复核":G.connectivity!=="online"?"待恢复连接":"":"待标记";return ee?[{floor:q,device:G,problem:ee}]:[]})),Ce=y.find(q=>!oe.get(q.id)?.curDelivery)??y.find(q=>oe.get(q.id)?.curDelivery?.status==="frozen")??h[0],Re=()=>{if(!Ce)return"";const q=o(Ce.id),G=(Ke,fe)=>`<div class="dep-issue-line"><span>下一步 · ${o(i(Ce.id))}</span><button class="pacom-btn pacom-btn--primary" ${fe}>${o(Ke)}</button></div>`,ee=u.get(Ce.id),$e=oe.get(Ce.id)?.curDelivery;if(ee.deviceLoadState!=="loaded")return ee.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':G("重新读取设备",'data-refresh-dep="1"');if($e?.status==="delivered")return"";if($e)return G("查看交付快照",`data-open-snapshot="${o($e.batch.id)}"`);if(!l)return"";if(!ee.hasPlan||ee.blockers.some(Ke=>Ke.includes("边界")||Ke.includes("轮廓")))return G("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${q}"`);if(ee.planAlert)return G("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${q}"`);const Be=K.find(Ke=>Ke.floor.id===Ce.id);return Be?G(`处理 ${Be.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${q}" data-matrix-device="${o(Be.device.id)}"`):ee.deviceCount?ee.syncDirty?G("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${q}"`):!ee.fttRecord&&e.canDiagnose?G("执行全层自检",`data-floor-ftt="${q}"`):ee.readyForFormalFreeze?G("冻结本层基线",`data-open-freeze-floor="${q}"`):"":G("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${q}"`)},X=e.batchFttResult&&n.some(q=>q.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">楼宇数量 ${new Set(n.map(q=>q.buildingId)).size} · ${n.length} 个楼层</span>${oi("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${h.length} 层 · 暂缓 ${p} 层 · ${ne}</p>
    <div class="dep-progress-steps">${ce.map(([q,G,ee,$e])=>{const Be=g>0&&q!=="底图",Ke=Be?m.length&&ee&&q!=="签收交付"?`已读 ${G} / ${ee} ${$e} · 部分楼层未读取`:"数据未读全":ee?`${G} / ${ee} ${$e}`:"不适用";return`<div><span>${q}</span><strong>${Ke}</strong>${ee&&!Be?`<progress aria-label="${q}" value="${G}" max="${ee}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?Re():""}
    ${K.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${K.length} 台</span></h3>${K.map(({floor:q,device:G,problem:ee})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${o(q.id)}" data-matrix-device="${o(G.id)}"><strong>${o(G.name)}</strong><span>${o(i(q.id))} · ${ee}</span>${Le("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${X?`<div class="pacom-banner ${X.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${o(X.floorName)} ｜ ${X.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${X.passed}/${X.total} 台${X.failedNames.length?` ｜ 异常：${o(X.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${Le("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${B.length>0?`当前验收进展：${B.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",n.length],["active","已登记设备",y.length],["pending","待登记设备",W.length]].map(([q,G,ee])=>{const $e=q==="all"||!g?ee:m.length?`已读 ${ee}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${re===q}" id="dep-accept-tab-${q}" aria-controls="dep-accept-floor-panel" data-acc-filter="${q}">${G} ${$e}</button>`}).join("")}
        </div>
      </div>

          <div class="pacom-table-card" role="tabpanel" id="dep-accept-floor-panel" aria-labelledby="dep-accept-tab-${re}">
            <div class="pacom-table-wrap">
              <table class="pacom-table">
                <thead>
                  <tr>
                    <th>楼层</th>
                    <th>底图与功能区</th>
                    <th>设备标记</th>
                    <th>在线入网</th>
                    <th>物理复核</th>
                    <th>交付状态</th>
                    <th style="text-align:right;">验收操作</th>
                  </tr>
                </thead>
                <tbody>
                  ${ie.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${g&&re!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中创建楼宇和楼层。</span>"}</div></td></tr>`:ie.map(q=>{const G=e.buildingDevicesByFloor.get(q.id)??[],ee=t.zones.filter(te=>te.floorId===q.id),$e=u.get(q.id),Be=G.some(te=>te.connectivity!=="online"&&!wn(te)),Ke=Be?"device_list":"device_network",fe=oe.get(q.id),be=fe.curDelivery,De=e.buildingDeliveries.find(te=>te.floorId===q.id&&te.status!=="draft"),Me=fe.label,F=fe.cls,D=a.deferredFloors&&!be;return`
                              <tr style="${$e.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${o(i(q.id))}</strong>
                                    <span class="pacom-row-sub">${q.areaSqm?`${q.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${fe.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${o(fe.currentVersionTag)}</div>`:De?`<div class="pacom-row-sub dep-nowrap">历史 ${o(De.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${o(q.id)}">
                                    <span class="pacom-dot ${$e.planAlert?"pacom-dot--warning":$e.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${$e.planAlert?"换图待核对":$e.hasPlan?`已传图 ｜ ${ee.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${$e.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${$e.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${o(q.id)}">
                                        <span class="pacom-dot ${G.length>0&&$e.placedCount===G.length&&!$e.planAlert?"pacom-dot--online":G.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${G.length>0?`${$e.placedCount}/${G.length}`:l?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${$e.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${G.length?"":"disabled"} data-matrix-nav="${Ke}" data-matrix-floor="${o(q.id)}" ${Be?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${G.length>0&&$e.onlineCount===G.length?"pacom-dot--online":G.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${G.length>0?`${$e.onlineCount}/${G.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${$e.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${G.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${o(q.id)}">
                                        <span class="pacom-dot ${G.length>0&&$e.boundVerifiedCount===G.length?"pacom-dot--online":G.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${G.length>0?`${$e.boundVerifiedCount}/${G.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${F}" title="${o($e.blockers.join("；"))}">${Me}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${D?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${o(q.id)}" data-defer-next="${$e.deferred?"0":"1"}" ${l?"":'disabled title="当前角色为只读权限"'}>${$e.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!$e.deferred&&G.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${o(q.id)}" ${!l||!e.canDiagnose||$e.blockers.some(te=>!te.includes("FTT"))?`disabled title="${o($e.blockers.filter(te=>!te.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${be?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(be.batch.id)}">查看交付</button>`:be?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(be.batch.id)}">${hn(e,be.batch).canSignOff&&a.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${o(q.id)}" ${l?"":'disabled title="当前角色为只读权限"'}>${$e.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
                                  </div>
                                </td>
                              </tr>`}).join("")}
                </tbody>
              </table>
            </div>
          </div>
    </section>

    `:`<section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
          <span>交付与签收记录</span>
          ${Wn("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
        </h2>
        <span class="pacom-row-sub">当前范围 ${c.length} 条记录</span>
      </div>
      <div class="pacom-table-card">
        <div class="pacom-table-wrap">
          <table class="pacom-table">
            <thead>
              <tr>
                <th>版本标签</th>
                <th>所属楼层</th>
                <th>现场核验进度</th>
                <th>记录人与备注</th>
                <th>状态</th>
                <th style="text-align:right;">追溯与签收</th>
              </tr>
            </thead>
            <tbody>
              ${c.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':c.map(q=>{const G=i(q.floorId),ee=hn(e,q),$e=e.deliverySnapshotMetaMap[q.id];return`
                          <tr style="${ee.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${o(q.versionTag)}</div>

                            </td>
                            <td>${o(G)}</td>
                            <td><strong>${q.verifiedCount}</strong> / ${q.deviceCount} 台</td>
                            <td>
                              <div>${o(q.frozenBy)}${ee.isRejected&&$e?.rejectedBy?` → ${o($e.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${o(q.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${ee.badgeCls}">${ee.badgeLabel}</span><div class="pacom-row-sub">${ee.actionLabel} · ${o(ee.validityLabel)}</div>${q.status==="frozen"&&(ee.missingEvidence||ee.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${ee.canSignOff&&a.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${o(q.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${o(q.id)}">${q.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function cr(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const a=[...t.attributes].find(s=>s.name==="name"||s.name.startsWith("data-"))??[...t.attributes].find(s=>["id","aria-label","type"].includes(s.name));if(!a)return;const n=`${t.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:n,index:[...e.querySelectorAll(n)].indexOf(t)}}function Di(e,t){const a=t&&e.querySelectorAll(t.selector)[t.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}function Vp(e){const t=new Map,a=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],n=s=>s?.getAttribute("aria-label")??"";return function(){const l=a().filter(g=>g.open),i=l.at(-1),c=document.activeElement,u=cr(i??e,c),h=c?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),p=c?.closest("[popover]")?.id,r=p?e.querySelector(`[popovertarget="${CSS.escape(p)}"]`):c?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),m=cr(e,r??null);return function(){if(!e.isConnected)return;const j=a(),x=j.at(-1),E=i&&!j.some(y=>n(y)===n(i)),b=E?t.get(n(i)):void 0;for(const y of l)j.some($=>n($)===n(y))||t.delete(n(y));x&&!l.some(y=>n(y)===n(x))&&t.set(n(x),m??u);for(const y of j)l.some($=>n($)===n(y))&&y.setAttribute("data-redrawn",""),y.showModal();if(x){if(E&&Di(x,b)||n(x)===n(i)&&Di(x,u))return;(x.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??x.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else E?Di(e,b)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):h&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(h)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function Gp(e,t){const a=[...t.querySelectorAll("dialog:modal")].at(-1);if(!a||e.key!=="Tab")return;const n=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(i=>i.tabIndex>=0&&!i.matches(":disabled")&&i.getClientRects().length&&getComputedStyle(i).visibility==="visible"),s=n[0],l=n.at(-1);(!a.contains(document.activeElement)||document.activeElement===(e.shiftKey?s:l))&&(e.preventDefault(),(e.shiftKey?l:s)?.focus())}function vo(e,t){return e==="roof"?{kind:e,level:pa.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function dr(e){if(e==="RF")return vo("roof",pa.roofLevel);const t=/^(\d+)F$/.exec(e),a=/^B(\d+)$/.exec(e),n=t??a;if(!n)return null;const s=Number(n[1]),l=t?"above":"below";return!Number.isSafeInteger(s)||s<1||s>pa[l]?null:vo(l,s)}function Xs(e){if(e.floorMode==="deferred")return{ok:!0,floors:[],aboveFloors:0,belowFloors:0,hasRoof:!1};if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const a=e.above.trim()||(e.below.trim()||e.hasRoof?"0":""),n=e.below.trim();if(!/^\d+$/.test(a)||Number(a)>pa.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${pa.above} 的整数；仅管理地下楼层时填 0。`};if(n&&(!/^\d+$/.test(n)||Number(n)>pa.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${pa.below} 的整数，未填写表示无地下楼层。`};for(let s=1;s<=Number(a);s+=1)t.push(vo("above",s));for(let s=1;s<=Number(n);s+=1)t.push(vo("below",s));if(e.hasRoof&&t.push(vo("roof",pa.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上层、地下层或屋面层。"}}else{const a=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const s=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(s.length>pa.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${pa.total} 个楼层。`};const l=new Set;for(const i of s){const c=i.split("-"),u=dr(c[0]??""),h=c.length===2?dr(c[1]??""):null;if(!u||c.length>2||c.length===2&&(!h||u.kind!==h.kind||u.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${i}”不是有效楼层。支持 1F–${pa.above}F、B1–B${pa.below}、RF；范围请使用同类楼层，如 7F-9F。`};const p=[];if(h){const r=Math.min(Math.abs(u.level),Math.abs(h.level)),m=Math.max(Math.abs(u.level),Math.abs(h.level));for(let g=r;g<=m;g+=1)p.push(vo(u.kind,g))}else p.push(u);for(const r of p){if(l.has(r.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${r.name} 重复，请删除重复项或重叠范围。`};l.add(r.name),t.push(r)}if(t.length>pa.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${pa.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((a,n)=>a.level-n.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...t.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:t.some(a=>a.kind==="roof")}}function pr(e,t,a,n,s){const l=s?.building,i=s?"编辑楼宇":"创建楼宇",c=t?.floorMode||"deferred",u=a?"":"disabled",h=t?.usage??l?.usage??"",p=[...new Set([...Qr,...h?[h]:[]])].map(x=>`<option ${x===h?"selected":""}>${o(x)}</option>`).join(""),r=(x,E)=>`<label><input type="radio" name="bFloorMode" value="${x}" data-project-floor-input ${c===x?"checked":""} ${u}>${E}</label>`,m=s?`<div class="spatial-form-existing"><span>本栋楼层</span><div>${s.partial?"可见":"已建"} ${s.visibleFloors} 个楼层</div><small>在本栋楼层清单中维护。</small></div>`:`<fieldset class="spatial-form-set"><legend>楼层建档</legend><div class="spatial-form-options">${r("deferred","稍后添加")}${r("whole","整栋楼层")}${r("selected","指定楼层")}</div></fieldset>
    <div class="spatial-form-conditional" data-project-floor-panel="whole" ${c==="whole"?"":"hidden"}>
      <div class="spatial-form-equal">
        <label class="spatial-form-field"><span>地上层数</span><input class="pacom-input" name="bAbove" type="number" step="1" min="0" max="${pa.above}" value="${o(t?.above??"")}" data-project-floor-input></label>
        <label class="spatial-form-field"><span>本栋地下层数</span><input class="pacom-input" name="bBelow" type="number" step="1" min="0" max="${pa.below}" value="${o(t?.below??"")}" data-project-floor-input></label>
      </div><label class="spatial-form-check"><input type="checkbox" name="bRoof" data-project-floor-input ${t?.hasRoof?"checked":""}>包含屋面层（RF）</label>
      <small>多栋楼宇共用的地下层，请在项目页的「创建」菜单中选择「空间」。</small></div>
    <div class="spatial-form-conditional" data-project-floor-panel="selected" ${c==="selected"?"":"hidden"}><label class="spatial-form-field"><span>指定楼层</span><input class="pacom-input" name="bSelectedFloors" value="${o(t?.selectedFloors??"")}" maxlength="4096" placeholder="如 7F、9F 或 7F–9F" data-project-floor-input aria-describedby="new-building-floor-preview"></label>
      <small>仅填写本栋楼层，多栋共用的地下楼层单独建档。</small></div>
    <div id="new-building-floor-preview" role="status" aria-live="polite" data-project-floor-preview hidden></div>`,g=Vs(e),j=t?.imageUrl??l?.imageUrl;return`<dialog class="dep-modal-scrim reg-dialog spatial-form-dialog" data-modal-scrim="1" aria-label="${i}">
    <form class="dep-modal-card dep-object-form reg-form dep-building-form" ${l?'data-save-building="'+o(l.id)+'"':'data-create-bld="'+o(e.id)+'"'} data-floor-plan-readonly="${!a}">
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${i}</h3><p class="reg-org reg-current-org">所属项目<span class="spatial-form-parent">${o(e.name)}</span></p></div>
        <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button></header>
      <div class="dep-modal-body"><div class="reg-fields"><div class="dep-modal-error" data-object-error role="alert">${o(n)}</div>
        <div class="spatial-form-two"><label class="spatial-form-field"><span>楼宇名称</span><input class="pacom-input" name="bName" value="${o(t?.name??l?.name??"")}" maxlength="100" required autofocus ${u}></label>
          <label class="spatial-form-field"><span>楼宇类型</span><select class="pacom-select" name="bUsage" ${u}><option value="">请选择</option>${p}</select></label></div>
        <div><div class="spatial-form-label-action"><label for="building-address">楼宇地址</label>${g&&a?'<button type="button" class="spatial-form-text" data-copy-building-address="'+o(g)+'">使用项目地址</button>':""}</div>
          <input class="pacom-input" id="building-address" name="bAddress" value="${o(t?.address??l?.address??"")}" ${u}></div>
        ${m}
        <label class="spatial-form-field"><span>建筑面积</span><span class="spatial-form-unit"><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${o(t?.area??l?.areaSqm??"")}" ${u}><span>m²</span></span></label>
        <label class="spatial-form-field"><span>楼宇说明</span><textarea class="pacom-input" name="bDescription" rows="3" ${u}>${o(t?.description??l?.description??"")}</textarea></label>
        ${pc("building",s?"bldImgUpload":"newBldImg",j,void 0,a,!!j)}
        ${s?.deletion??""}</div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
        <button type="submit" class="pacom-btn reg-primary" ${s?"":"data-project-floor-submit"} disabled>${s?"保存更改":"创建楼宇"}</button></footer>
    </form></dialog>`}function fn(e){return e?`<div class="dep-modal-error" role="alert">${o(e)}</div>`:""}function ur(e,t){const a=e==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${e}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${e}="${o(t)}" aria-describedby="dep-delete-reason-${e}" disabled>删除${a}</button></div>
  </section>`}function Zp(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择建档方式后，可预览将创建的楼层。</span>';const t=Xs(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${o(t.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${o(t.error)}</span>`}const mr=new WeakSet;function Kp(e){if(!e.matches("[data-create-bld]")||mr.has(e))return;mr.add(e);const t=s=>e.querySelector(`[name="${s}"]`)?.value??"",a=()=>{const s=e.querySelector('[name="bFloorMode"]:checked')?.value,l=s==="deferred"||s==="whole"||s==="selected"?s:"",i=e.dataset.floorPlanReadonly==="true",c={floorMode:l,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(r=>{const m=r.dataset.projectFloorPanel===l;r.hidden=!m,r.querySelectorAll("input").forEach(g=>{g.disabled=i||!m,g.required=m&&g.name==="bSelectedFloors",g.removeAttribute("aria-invalid")})});const u=Xs(c);if(!u.ok&&l){const r={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[u.field];e.querySelector(`[name="${r}"]`)?.setAttribute("aria-invalid","true")}const h=e.querySelector("[data-project-floor-preview]");h&&(h.hidden=l==="deferred");const p=l==="deferred"?"":Zp(c);h&&h.innerHTML!==p&&(h.innerHTML=p)},n=s=>{s.target instanceof HTMLInputElement&&s.target.matches("[data-project-floor-input]")&&a()};e.addEventListener("input",n),e.addEventListener("change",n),a()}function Yp(e){const{tree:t,canEdit:a,caps:n}=e,s=[];let l="";const i=t.projects.find(r=>r.id===e.activeProjectId)??t.projects[0]??null,c=t.buildings.find(r=>r.id===e.activeBuildingId)??(i?t.buildings.find(r=>r.projectId===i.id):null)??null;e.showNewProjectModal&&e.registration&&s.push(ir(e.registration,e.organizationName??e.session.orgName??""));const u=e.editingProject;e.showEditProjectModal&&e.registration&&u&&s.push(ir(e.registration,e.organizationName??e.session.orgName??"",{project:u,profileOnly:!a&&e.session.scope.projectProfileWriteIds?.includes(u.id),deleteSection:a?ur("proj",u.id):"",error:e.modalError})),e.showNewBuildingModal&&i&&s.push(pr(i,e.bldFormDraft,a&&n.createBuilding,e.modalError));const h=e.editingBuildingId?t.buildings.find(r=>r.id===e.editingBuildingId):void 0,p=h&&t.projects.find(r=>r.id===h.projectId);if(h&&p&&s.push(pr(p,e.bldFormDraft,a&&n.updateBuilding,e.modalError,{building:h,visibleFloors:e.sortedBuildingFloors(h.id).length,partial:!e.hasFullSpatialInventory,deletion:ur("building",h.id)})),e.showNewFloorModal&&c){const r=e.floorFormDraft;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${o(c.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${o(c.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${fn(e.modalError)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼层名称</span><input class="pacom-input" name="fName" placeholder="如：23F / B1 / RF" value="${o(r?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">建筑面积 (m²)</span><input class="pacom-input" name="fArea" type="number" step="0.1" placeholder="选填" value="${o(r?.area??"")}" /></label>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!n.spatial?"disabled":""}>确认新增</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showBatchModal&&c){const r=e.sortedBuildingFloors(c.id),{counts:m,duplicates:g,missing:j,ready:x}=Nr(e.pendingBatchUploads,r),E=m.size,b=g.size>0,y=Array.from(m.keys()).filter($=>!!r.find(f=>f.id===$)?.plan).length;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${o(e.tree.projects.find($=>$.id===c.projectId)?.name??"")} / ${o(c.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${fn(e.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${o(c.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${e.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!a||!n.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!a||!n.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${o(c.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${e.batchBusy||!a||!n.spatial?"disabled":""} />
              </label>
            </div>
            ${b?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${g.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:y>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${y} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${E} 层 · 待选 ${j} 张 · 重复 ${g.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map($=>{const f=!!($.matchedFloorId&&g.has($.matchedFloorId)),W=$.matchedFloorId?!!r.find(O=>O.id===$.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${f?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${o($.file.name)}">${o($.file.name)}</div>
                              ${f?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':W?'<span class="pacom-row-sub">将覆盖已有底图</span>':$.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${o($.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${o($.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${r.map(O=>`<option value="${o(O.id)}" ${$.matchedFloorId===O.id?"selected":""}>${o(O.name)}</option>`).join("")}
                            </select>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-remove-batch-file="${o($.id)}" ${e.batchBusy?"disabled":""}>移除</button>
                            ${$.error?`<span role="alert">${o($.error)}</span>`:""}
                          </div>`}).join("")}
                    </div>
                  </div>`:""}
          </div>
          <div class="dep-modal-foot">
            <span aria-live="polite">${e.batchBusy?"正在导入…":e.batchCompleted.map(o).join("、")}</span><button type="button" class="pacom-btn pacom-btn--ghost" data-cancel-batch-upload="1" ${e.batchBusy||e.pendingBatchUploads.length===0?"disabled":""}>清空已选</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!x||e.batchBusy||!a||!n.spatial?"disabled":""}>确认导入（${E} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(e.copyZoneSourceFloorId&&c){const r=t.floors.find(g=>g.id===e.copyZoneSourceFloorId),m=e.sortedBuildingFloors(c.id).filter(g=>g.id!==e.copyZoneSourceFloorId);r&&m.length>0&&s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${o(r.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${fn(e.modalError)}
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="pacom-row-sub">复用名称和类型，目标层需单独绘制轮廓。已选 ${e.copyTargetFloorIds.size} 层。</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${m.map(g=>{const j=e.copyTargetFloorIds.has(g.id),x=t.zones.filter(E=>E.floorId===g.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${j?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${o(g.id)}" data-copy-target-floor="${o(g.id)}" ${j?"checked":""} style="margin:0;" />
                        <span>${o(g.name)}${x>0?` (${x}区)`:""}</span>
                      </label>`}).join("")}
              </div>
            </div>
            <div class="dep-modal-foot">
              <span></span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
                <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-copy-zones="${o(r.id)}" ${e.copyTargetFloorIds.size===0||!a||!n.spatial?"disabled":""}>确认复制（${e.copyTargetFloorIds.size} 层）</button>
              </div>
            </div>
          </div>
        </dialog>`)}if(e.showNewDevModal){const r=t.zones.filter(m=>m.floorId===e.activeFloorId);s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增设备">
        <form class="dep-modal-card" data-create-dev="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增设备</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${fn(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${Ki.map(m=>`<option value="${m.key}">${m.label}</option>`).join("")}</select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">所属功能区</span>
                <select class="pacom-select" name="devZone">
                  <option value="">暂不分配</option>
                  ${r.map(m=>`<option value="${o(m.id)}">${o(m.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <span class="pacom-row-sub">新增设备初始为「待入网 ｜ 未标记」状态，创建后将引导点图落点并完成硬件绑定。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!n.createDevice?"disabled":""}>确认新增</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.groupModal){const r=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(f=>f.id===e.groupModal.groupId)??null:null,m=e.groupModal.track,g=Xi[m],j=g.includes(e.groupModal.draftType)?e.groupModal.draftType:g[0],x=new Set(e.groupModal.draftMemberIds),E=m==="mesh_auto"?e.floorDevices.filter(f=>f.category==="gateway"):[],b=new Set(E.map(f=>f.id));m==="mesh_auto"&&b.forEach(f=>x.add(f));const y=m==="mesh_auto"?e.floorDevices.filter(f=>wn(f)&&f.category!=="gateway"):e.floorDevices,$=m==="mesh_auto"&&j.includes("灯")&&!y.some(f=>f.category==="lighting"&&x.has(f.id));s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${r?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${o(r?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${r?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${fn(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">分组名称</span>
              <input class="pacom-input" name="gName" data-group-draft-name="1" placeholder="如：7F 西侧办公区联动组" value="${o(e.groupModal.draftName)}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">运行模式</span>
                <select class="pacom-select" name="gTrack" data-group-modal-track="1">
                  <option value="mesh_auto" ${m==="mesh_auto"?"selected":""}>端侧 Mesh 自治组</option>
                  <option value="cloud_biz" ${m==="cloud_biz"?"selected":""}>云端业务分组</option>
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分组类别</span>
                <select class="pacom-select" name="gType" data-group-draft-type="1">
                  ${g.map(f=>`<option value="${f}" ${j===f?"selected":""}>${f}</option>`).join("")}
                </select>
              </label>
            </div>
            ${m==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${E.length>0?o(E.map(f=>f.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${E.map(f=>`<input type="hidden" name="gMemberIds" value="${o(f.id)}" />`).join("")}
                   </div>`:""}
            ${$?`<div class="pacom-banner" style="padding:9px 12px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title" style="font-size:13px;">当前未勾选照明执行设备（驱动器 / 开关面板）</span>
                       <span class="pacom-banner-sub">灯光联动组至少需勾选 1 台照明执行端才可创建；可点击下方「一键勾选本层照明与传感」。</span>
                     </div>
                   </div>`:""}
            <div class="dep-field">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="dep-field-label">
                  <span>选择末端成员（可选 ${y.length} 台）</span>
                  ${Wn("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${m==="mesh_auto"&&y.some(f=>f.category==="lighting"||f.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${y.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':y.map(f=>{const W=x.has(f.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${o(f.id)}" ${W?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${o(f.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${Uo[f.category]}</span>
                            </label>`}).join("")}
              </div>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!n.deviceGroups?"disabled":""}>${r?"保存分组":"创建分组"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.connModal){const r=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find($=>$.id===e.connModal.connectionId)??null:null,m=e.connFormDraft,g=r?.projectId??m?.projectId??"",j=t.buildings.filter($=>$.projectId===g),x=m?.buildingId??r?.buildingId??"",E=x?e.sortedBuildingFloors(x):[],b=m?.floorId??r?.floorId??"",y=m?.protocol??r?.protocol??"bacnet_ip";s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${r?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${o(r?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${r?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${fn(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${r||e.viewScope.level!=="all-projects"?`<strong>${o(t.projects.find($=>$.id===g)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map($=>`<option value="${o($.id)}" ${$.id===g?"selected":""}>${o($.name)}</option>`).join("")}</select>`}
            </label>
            <label class="dep-field">
              <span class="dep-field-label">通道名称</span>
              <input class="pacom-input" name="cName" placeholder="如：E栋 8F 中央空调网关" value="${o(m?.name??r?.name??"")}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">服务楼宇</span>
                <select class="pacom-select" name="cBuilding" data-conn-bld-select="1">
                  <option value="">全项目通用</option>
                  ${j.map($=>`<option value="${o($.id)}" ${x===$.id?"selected":""}>${o($.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${x?"":"disabled"}>
                  <option value="">${x?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${E.map($=>`<option value="${o($.id)}" ${b===$.id?"selected":""}>${o($.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([$,f])=>`<option value="${$}" ${y===$?"selected":""}>${f}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网关端点</span>
                <input class="pacom-input" name="cEndpoint" placeholder="如：10.7.8.20:47808" value="${o(m?.endpoint??r?.endpoint??"")}" required />
              </label>
            </div>
            <span class="pacom-row-sub">提交时将自动检测同项目局域网端点冲突并按已绑定同协议设备统计采集点位。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!n.manageConnections?"disabled":""}>${r?"保存通道":"校验并接入"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showFreezeModal){const m=t.floors.find(f=>f.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(f.id))?.id??"",g=t.floors.find(f=>f.id===m),j=m?bo(e,m):null,x=m&&!j?.deferred?cl(e,m):null,E=!j||j.deviceCount===0,b=!!j?.deferred,y=!!x,$=!!j?.readyForFormalFreeze&&!y;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${o(m)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${$?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${Wn("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${fn(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${o(rn(t,m,!0))}</strong></div>
            ${b?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${o(g?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:E?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:y&&x?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${x.status==="delivered"?`当前基线已完成签收交付（${o(x.batch.versionTag)}）`:`当前基线已正式冻结待签收（${o(x.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${x.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:$?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${o(g?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${j.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${o(j.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${E||b||y?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${o(e.freezeNoteDraft??($?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"))}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${y&&x?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${o(x.batch.id)}">${x.status==="delivered"?"查看交付":hn(e,x.batch).canSignOff?"去签收":"查看快照"}</button>`:`
                    ${!E&&!b&&!$&&!Ft(e.session.scope,m)&&n.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${o(m)}" ${!a||e.writingSnapshot?"disabled":""}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${$?"pacom-btn--primary":""}" ${!a||e.writingSnapshot||!$?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal&&!e.snapshotDetailModal.meta){const{batch:r,error:m}=e.snapshotDetailModal;l=`<aside class="dep-evidence-dock" aria-label="交付证据"><div class="dep-evidence-card">
      <div class="dep-modal-head"><h3 class="dep-modal-title">${o(r.versionTag)}</h3><button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Le("x",16)}</button></div>
      <div class="dep-modal-body" role="status">${o(m||"正在读取交付证据…")}</div>
      <div class="dep-modal-foot">${m?'<button type="button" class="pacom-btn" data-retry-snapshot>重新读取</button>':""}</div>
    </div></aside>`}if(e.snapshotDetailModal?.meta){const{batch:r,meta:m}=e.snapshotDetailModal,g=hn(e,r,m),j=m.snapshotSource==="legacy_missing";l=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${o(r.versionTag)}</span>
              <span class="pacom-badge ${g.badgeCls}">${g.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${fn(e.modalError)}
            <p class="pacom-row-sub">${o(g.actionLabel)} · ${o(g.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${o(m.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${o(m.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${m.planVersion>0?`v${m.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${m.edgeSyncVersion?`v${m.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${r.verifiedCount} / ${r.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${o(r.frozenBy)} ｜ 时间：${o(r.frozenAt.replace("T"," ").slice(0,19))}${m.fttPassedAt?` ｜ 自检凭证：${o(m.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
            </div>
            ${j?`<div class="pacom-banner" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">历史种子基线（原始逐设备快照缺失）</span>
                       <span class="pacom-banner-sub">该记录创建于版本化快照升级前，为保证审计严谨不以当前实时设备冒充历史状态；新冻结批次均完整保存逐设备坐标、绑定与参数快照。</span>
                     </div>
                   </div>`:`
                  <div class="pacom-table-card" style="max-height:220px; overflow-y:auto;">
                    <div class="pacom-table-wrap">
                      <table class="pacom-table">
                        <thead>
                          <tr>
                            <th>设备与功能区</th>
                            <th>坐标</th>
                            <th>上游网关与绑定</th>
                            <th>自治参数</th>
                            <th>复核与连通</th>
                          </tr>
                        </thead>
                        <tbody>
                          ${m.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':m.devices.map(x=>{const E=_a(x.connectivity,x.bound),b=x.placed&&x.planX!==void 0&&x.planY!==void 0?`${Math.round(x.planX*100)}% / ${Math.round(x.planY*100)}%`:x.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${o(x.name)}</strong>
                                          <div class="pacom-row-sub">${o(x.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${b}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${x.bound?`${o((x.protocol??"").toUpperCase())} ${o(x.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${o(x.gatewayName??"—")}${x.portOrChannel?` ｜ ${o(x.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${o(x.paramsSummary??"未记录参数")}</span><div>${x.diagnostic?`${x.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${o(x.diagnostic.recordedAt)} · ${o(x.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${x.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${x.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${E.cls}" style="margin-left:4px;">${E.label}</span>
                                        </td>
                                      </tr>`}).join("")}
                        </tbody>
                      </table>
                    </div>
                  </div>`}
            ${r.status==="delivered"?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">已完成正式签收交付（签收人：${o(m.signedOffBy??"未记录")}）</span>
                       <span class="pacom-banner-sub">${m.signedOffAt?`签收时间：${o(m.signedOffAt.replace("T"," ").slice(0,19))} ｜ `:""}${o(m.signOffNote??"验收通过，正式移交运维")}</span>
                     </div>
                   </div>`:g.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:g.missingEvidence?j?`<div class="pacom-row-sub">当前记录核验进度 ${r.verifiedCount}/${r.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">缺少原始逐设备证据或核验不完整，禁止直接签收</span>
                             <span class="pacom-banner-sub">当前记录核验进度 ${r.verifiedCount}/${r.deviceCount}，仅支持只读查阅与导出；请完成现场复核与全层自检后重新冻结新版。</span>
                           </div>
                         </div>`:g.canSignOff&&n.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
                           <form data-sign-off-delivery="${o(r.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
                             <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                               <strong role="heading" aria-level="3" style="font-size:14px;">接收方签收确认（待签收 → 正式交付）</strong>
                               <span class="pacom-row-sub">${e.isDemoMode?"演示签收会记录当前授权接收账号和签收人":"记录接收方账号与验收意见"}</span>
                             </div>
                             <div class="dep-param-grid">
                               <label class="dep-field">
                                 <span class="dep-field-label">接收人姓名与部门</span>
                                 <input class="pacom-input" name="signRecipient" placeholder="请填写接收方姓名与部门，如：陈主任（设施运维）" value="" required />
                               </label>
                               <label class="dep-field">
                                 <span class="dep-field-label">签收意见</span>
                                 <input class="pacom-input" name="signNote" placeholder="如：现场抽检与图纸核对一致，同意移交" value="" />
                               </label>
                             </div>
                             <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                               ${n.rejectDelivery?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-open-reject-form="1">${e.snapshotRejectOpen?"收起退回整改":"退回整改…"}</button>`:"<span></span>"}
                               <button type="submit" class="pacom-btn pacom-btn--primary">确认签收交付</button>
                             </div>
                           </form>
                           ${e.snapshotRejectOpen&&n.rejectDelivery?`<form data-confirm-reject-delivery="${o(r.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-status-critical-soft); box-shadow:inset 0 0 0 var(--hw) rgba(217, 45, 32, 0.25);">
                                    <strong role="heading" aria-level="3" style="font-size:13px; color:var(--pacom-status-critical);">退回整改确认（将作废当前待签基线并记录退回事件）</strong>
                                    <label class="dep-field">
                                      <span class="dep-field-label">具体退回原因（必填）</span>
                                      <input class="pacom-input" name="rejectReason" data-reject-reason-input="1" placeholder="请明确说明需整改项，如：702 会议室驱动器接线标识缺失" value="${o(e.snapshotRejectReason)}" required />
                                    </label>
                                    <div style="display:flex; justify-content:flex-end; gap:8px;">
                                      <button type="button" class="pacom-btn pacom-btn--sm" data-cancel-reject-form="1">取消</button>
                                      <button type="submit" class="pacom-btn pacom-btn--danger pacom-btn--sm">确认退回整改</button>
                                    </div>
                                  </form>`:""}
                         </div>`:g.isRejected?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                             <div class="pacom-banner-text">
                               <span class="pacom-banner-title">已退回整改${m.rejectedBy?`（退回人：${o(m.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${m.rejectedAt?`时间：${o(m.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${o(m.rejectReason??r.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:`<span class="pacom-row-sub">${r.status==="frozen"?o(g.validityLabel+"。签收和退回需要完整楼层的接收权限。"):"阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。"}</span>`}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${o(r.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(e.planSwapReviewFloorId){const r=t.floors.find(E=>E.id===e.planSwapReviewFloorId),m=e.planChangeAlerts[e.planSwapReviewFloorId],j=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(E=>!!E.planPoint),x=e.lightMarkers.filter(E=>E.floorId===e.planSwapReviewFloorId);if(r&&m){const E=Gn(r),b=a&&e.session.scope.allowedFloorIds.includes(r.id)&&!Ft(e.session.scope,r.id),y=E?"先回到该层配置，复核局部部署边界后再确认点位。":b?"":"确认全层点位需要该楼层的完整部署权限。",$=[...j.map(f=>({name:f.name,point:f.planPoint})),...x.map(f=>({name:f.label,point:f}))];s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${o(r.name)} ｜ v${m.previousVersion} → v${m.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <div class="pacom-banner" style="padding:10px 12px;">
                <div class="pacom-banner-text">
                  <span class="pacom-banner-title">已保留全部硬件绑定与物理安装复核，需核对图纸落点是否偏移</span>
                  <span class="pacom-banner-sub">如有位移可直接在画布上拖拽设备点位微调；确认无误后仍须重新执行全层自检（FTT）方可冻结新版本。</span>
                </div>
              </div>
              <div class="pacom-row-sub">受影响已标记设备 ${j.length} 台 ｜ 关联回路灯点 ${x.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${$.length?$.map(({name:f,point:W})=>`<div class="dep-check-item">
                  <span>${o(f)}</span>
                  <span class="pacom-row-sub">${Math.round(W.x*100)}%, ${Math.round(W.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${y?`<p class="pacom-row-sub">${o(y)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${o(r.id)}" ${y?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(e.confirmDialog){const r=e.confirmDialog;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${o(r.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${o(r.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <p style="margin:0; font-size:14px; line-height:22px; color:var(--pacom-text-body);">${o(r.body)}</p>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn ${r.danger?"pacom-btn--danger":"pacom-btn--primary"}" data-confirm-dialog-ok="1">${o(r.confirmLabel)}</button>
            </div>
          </div>
        </div>
      </dialog>`)}return e.lightboxPlan&&s.push(`
      <dialog class="dep-lightbox-scrim" data-lightbox-scrim="1" role="dialog" aria-modal="true" aria-label="${o(e.lightboxPlan.title)}">
        <div class="dep-lightbox-card">
          <div class="dep-lightbox-head">
            <strong role="heading" aria-level="2" style="font-size:16px;">${o(e.lightboxPlan.title)}</strong>
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${Le("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${o(e.lightboxPlan.imageUrl)}" alt="${o(e.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),{dialogs:s.join(""),evidenceDock:l}}const fr={pdf:["application/pdf"],jpg:["image/jpeg"],jpeg:["image/jpeg"],png:["image/png"],webp:["image/webp"],txt:["text/plain"],csv:["text/csv","text/plain","application/vnd.ms-excel"],xls:["application/vnd.ms-excel"],xlsx:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],doc:["application/msword"],docx:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],dwg:["image/vnd.dwg","application/acad","application/x-acad","application/dwg","image/x-dwg"]},gr=4*1024*1024;function Lc(e,t){const a=e.split(".").at(-1)?.toLowerCase()??"",n=Object.hasOwn(fr,a)?fr[a]:void 0;if(!n||t&&t!=="application/octet-stream"&&!n.includes(t.toLowerCase()))throw new Error("文件名或文件类型不受支持，请选择图片、工程图纸或文档。");return n[0]}async function Cc(e,t){const a=e.getFloorDocContent?(await e.getFloorDocContent(t.id))?.fileUrl:e.mode==="demo"?t.fileUrl:"";if(!a||a.length>Math.ceil(gr/3)*4+170)throw new Error("附件内容不可用或超过 4 MB。");const n=a.indexOf(","),s=/^data:([\w.+/-]*);base64$/i.exec(a.slice(0,n));if(!s||n<0)throw new Error("附件内容格式无效。");const l=Lc(t.name,s[1]??""),i=atob(a.slice(n+1));if(!i.length||i.length>gr)throw new Error("请选择非空且不超过 4 MB 的附件。");return{type:l,url:`data:${l};base64,${a.slice(n+1)}`,blob:new Blob([Uint8Array.from(i,c=>c.charCodeAt(0))],{type:l})}}function qc(e,t){const a=URL.createObjectURL(t),n=document.createElement("a");n.href=a,n.download=e,document.body.append(n);try{n.click()}finally{n.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}}const Xp="button[data-info-trigger],button[data-info-note],button[data-info-hint]",Jp=600,Qp=300,eu=200;let tu=0;function ml(e){const t=new AbortController;let a,n,s,l,i;function c(){clearTimeout(s),n=void 0}function u(){clearTimeout(l),a&&delete a.panel.dataset.exiting}function h(){if(u(),!a)return;const{trigger:f,panel:W,placeholder:O}=a;a=void 0,f.hasAttribute("data-info-hint")||f.setAttribute("aria-expanded","false");const ne=(f.getAttribute("aria-describedby")??"").split(/\s+/).filter(oe=>oe&&oe!==W.id);ne.length?f.setAttribute("aria-describedby",ne.join(" ")):f.removeAttribute("aria-describedby"),O||f.removeAttribute("aria-controls"),W.popover==="manual"&&(W.hidePopover(),W.removeAttribute("popover")),W.hidden=!0,O?.isConnected?O.replaceWith(W):W.remove()}function p(){c(),h()}function r(){if(!a)return;const{trigger:f,panel:W}=a;if(!f.isConnected||!f.getClientRects().length)return p();const O=f.getBoundingClientRect(),ne=12,oe=W.offsetWidth,z=W.offsetHeight,T=(ie,ce)=>Math.max(ne,Math.min(ie,ce-ne));let ae=T(O.left+(O.width-oe)/2,window.innerWidth-oe),B=O.top-z-4,re="top";B<ne&&(re="bottom",B=O.bottom+4),f.hasAttribute("data-info-hint")&&window.innerWidth>=961&&O.right+8+oe<=window.innerWidth-ne&&(re="right",ae=O.right+8,B=O.top+(O.height-z)/2),W.dataset.side=re,W.style.left=Math.round(ae)+"px",W.style.top=Math.round(T(B,window.innerHeight-z))+"px"}function m(f,W){if(!f.isConnected||!f.getClientRects().length)return;if(a?.trigger!==f){p();const ne=f.dataset.infoTrigger?document.getElementById(f.dataset.infoTrigger):null;if(f.dataset.infoTrigger&&!ne)return;const oe=ne??document.createElement("div"),z=ne?document.createComment("info"):void 0;if(z&&oe.replaceWith(z),!ne)if(oe.id="pacom-info-"+ ++tu,oe.className="pacom-info-popover",oe.textContent=f.dataset.infoHint??f.dataset.infoNote??"",f.hasAttribute("data-info-hint"))oe.dataset.menuHint="";else{const B=document.createElement("span");B.className="pacom-info-title",B.textContent=f.getAttribute("aria-label"),oe.prepend(B),f.setAttribute("aria-controls",oe.id)}const T=f.closest('dialog:modal,[aria-modal="true"]');(T??document.body).appendChild(oe),oe.tabIndex=-1,oe.hidden=!1,T&&typeof oe.showPopover=="function"&&(oe.popover="manual",oe.showPopover());const ae=[f.getAttribute("aria-describedby"),oe.id].filter(Boolean).join(" ");f.setAttribute("aria-describedby",ae),a={trigger:f,panel:oe,placeholder:z,display:W}}const{panel:O}=a;u(),a.display=W,O.dataset.display=W,O.setAttribute("role",W==="pinned"?"dialog":"tooltip"),W==="pinned"?(O.setAttribute("aria-modal","false"),O.setAttribute("aria-label",f.getAttribute("aria-label")??f.textContent?.trim()??"")):(O.removeAttribute("aria-modal"),O.removeAttribute("aria-label")),f.hasAttribute("data-info-hint")||f.setAttribute("aria-expanded",String(W==="pinned")),r()}function g(f){const W=f instanceof Element?f.closest(Xp):null;return W&&e.contains(W)&&!W.matches(":disabled")?W:null}function j(f){return f instanceof Node&&a&&(a.trigger.contains(f)||a.panel.contains(f))}function x(f){return f.hasAttribute("data-info-preview")||f.hasAttribute("data-info-note")||f.hasAttribute("data-info-hint")}function E(){u(),l=window.setTimeout(()=>{if(a?.display==="preview"){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return h();a.panel.dataset.exiting="",l=window.setTimeout(h,eu)}},Qp)}function b(f){if(f.pointerType!=="mouse")return;const W=i;if(W&&(f.clientX<W.left||f.clientX>=W.right||f.clientY<W.top||f.clientY>=W.bottom)&&(i=void 0),j(f.target))return u();const O=g(f.target);O?.hasAttribute("data-info-hint")&&i||!O||f.relatedTarget instanceof Node&&O.contains(f.relatedTarget)||!x(O)||a?.display==="pinned"||(c(),n=O,s=window.setTimeout(()=>{n=void 0,a?.display!=="pinned"&&m(O,"preview")},O.hasAttribute("data-info-hint")?0:Jp))}function y(f){if(f.pointerType!=="mouse")return;const W=f.relatedTarget instanceof Node?f.relatedTarget:null;n&&!n.contains(W)&&c(),a?.display==="preview"&&j(f.target)&&!j(W)&&!a.trigger.matches(":focus-visible")&&E()}const $={signal:t.signal};return document.addEventListener("pointerover",b,$),document.addEventListener("pointerout",y,$),document.addEventListener("click",f=>{const W=g(f.target);W?.hasAttribute("data-info-hint")&&(i=W.matches(":hover")?W.getBoundingClientRect():void 0,p())},{...$,capture:!0}),document.addEventListener("focusin",f=>{const W=g(f.target);W&&x(W)&&W.matches(":focus-visible")&&a?.display!=="pinned"&&(c(),m(W,"preview"))},$),document.addEventListener("focusout",f=>{j(f.target)&&!j(f.relatedTarget)&&p()},$),document.addEventListener("pointerdown",f=>{a&&!j(f.target)?p():c()},{...$,capture:!0}),document.addEventListener("click",f=>{const W=g(f.target);!W||W.hasAttribute("data-info-hint")||(f.preventDefault(),a?.trigger===W&&a.display==="pinned"?p():m(W,"pinned"))},$),document.addEventListener("keydown",f=>{if(i=void 0,f.key==="Tab"&&a?.panel.contains(document.activeElement)){a.trigger.focus({preventScroll:!0}),p();return}if(f.key!=="Escape"||(c(),!a))return;f.preventDefault(),f.stopImmediatePropagation(),(a.panel.contains(document.activeElement)?a.trigger:null)?.focus({preventScroll:!0}),p()},{...$,capture:!0}),window.addEventListener("resize",r,$),window.addEventListener("scroll",r,{...$,capture:!0}),{close:p,destroy(){t.abort(),p()}}}const Ac={lighting:{title:"人感与光感自治参数",help:"保存后需重新同步边缘配置并执行全层自检。",fields:[["offDelayMin","自动关灯延时 (分)",1,180],["restoreMin","恢复自动延时 (分)",1,180],["luxOn","开灯光感门限 (lx)",10,2e3],["luxOff","关灯光感门限 (lx)",10,2e3]]},hvac:{title:"暖通温控与保护参数",help:"设定温度安全边界与无人节能回退。",fields:[["coolMinC","制冷下限 (°C)",16,30,.5],["heatMaxC","制热上限 (°C)",16,32,.5],["unoccupiedDelayMin","无人节能延时 (分)",1,240],["minCycleMin","防频繁启停 (分)",1,30]]},gateway:{title:"网关离线自治与心跳策略",help:"配置断网期间的本地联动与边缘缓存。",fields:[["heartbeatSec","心跳周期 (秒)",5,300],["offlineHoldMin","断网自治保持 (分)",5,1440],["cacheFlushSec","边缘缓存刷新间隔 (秒)",10,600]]},meter:{title:"智能电表计量采集参数",help:"配置轮询周期、互感器变比与需量统计窗口。",fields:[["pollSec","采集轮询周期 (秒)",5,300],["ctRatio","CT 变比倍率",1,1e3],["demandWindowMin","需量滑窗周期 (分)",5,60]]}},au=new Set(Object.values(Ac).flatMap(e=>e.fields.map(([t])=>t)));function nu(e){if(e===null)return!0;if(!e||typeof e!="object"||Array.isArray(e))return!1;const t=Object.entries(e);return t.length>0&&t.every(([a,n])=>au.has(a)&&Number.isFinite(n))}function Mc(e){return Ac[e==="hvac"||e==="gateway"||e==="meter"?e:"lighting"]}function ou(e,t){if(t.category==="sensor")return'<div class="dep-drawer-section"><p role="status">该类设备暂无可编辑自治参数。</p></div>';const a=e.deviceParams.get(t.id);if(!a||a.state==="error")return`<div class="dep-drawer-section"><p role="status">${o(a?.message??"尚未读取设备参数。")}</p>
      <button type="button" class="pacom-btn" data-retry-device-params>重新读取参数</button></div>`;const{title:n,help:s,fields:l}=Mc(t.category),i=e.canEdit&&e.caps.deviceParams?"":"disabled";return`<form data-save-dev-params="${o(t.id)}" class="dep-drawer-section">
    <div><div class="dep-drawer-section-title">${n}</div><div class="pacom-row-sub">${a.values?s:"本设备尚未配置自治参数。"}</div></div>
    <div class="dep-param-grid">${l.map(([c,u,h,p,r],m)=>{const g=a.values?.[c];return`<label class="dep-field"${l.length===3&&m===2?' style="grid-column:span 2;"':""}><span class="dep-field-label">${u}</span>
        <input class="pacom-input" name="${c}" type="number" min="${h}" max="${p}" step="${r??1}" value="${Number.isFinite(g)?g:""}" ${i}></label>`}).join("")}</div>
    <button class="pacom-btn pacom-btn--primary" type="submit" disabled>保存设备参数</button>
  </form>`}function vr(e,t,a){if(t.category==="sensor")return null;const n={...a};let s=!1;for(const[l]of Mc(t.category).fields){const i=e.elements.namedItem(l);if(!(!i||i.value===i.defaultValue)){if(!i.value.trim()||!i.validity.valid||!Number.isFinite(i.valueAsNumber))return null;i.valueAsNumber!==a?.[l]&&(n[l]=i.valueAsNumber,s=!0)}}return s?n:null}function Zo(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Fc(e,t,a){const n=o(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${n}" data-object-actions="${n}" aria-label="${o(t)}的更多操作">${Le("more-horizontal",16)}</button>
    <div popover="auto" id="${n}" class="dep-action-popover" role="group" aria-label="${o(t)}的操作">${a}</div>`}function _c(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const a=e.floorDevices.find(j=>j.id===e.selectedId)??null;if(!a)return"";const{canEdit:n,caps:s}=e,l=e.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:Kr(e.activeFloorId)},i=e.lightMarkers.filter(j=>j.deviceId===a.id),c=_a(a.connectivity,!!a.hardwareBinding),u=Zo(n,s.lightMarkers,"待后端回路灯点接口对接"),h=Zo(n,s.meshRoles,"待后端蓝牙 Mesh 接口对接"),p=Zo(n,s.manageDevice,"待后端设备管理接口对接"),r=e.tree.zones.filter(j=>j.floorId===e.activeFloorId),m=e.floorDevices.filter(j=>j.category==="gateway"),g=e.bindingDraft&&e.bindingDraft.deviceId===a.id?e.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:m[0]?.id??""),protocol:a.hardwareBinding?.protocol??Yi[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${o(a.name)}</h3>
            <span class="pacom-badge ${c.cls}">${c.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${o(e.getZoneLabel(a.logicalZoneId))} ｜ ${o(Uo[a.category])} ｜ v${a.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${p}>${e.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${Le("x",16)}</button>
        </div>
      </div>

      ${e.editingDeviceMeta?`
          <form data-save-dev-meta="${o(a.id)}" class="dep-drawer-section" style="padding:10px 12px; border-radius:10px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="editDevName" value="${o(a.name)}" required ${p} />
            </label>
            <label class="dep-field">
              <span class="dep-field-label">所属功能区</span>
              <select class="pacom-select" name="editDevZone" ${p}>
                <option value="">暂不分配</option>
                ${r.map(j=>`<option value="${o(j.id)}" ${a.logicalZoneId===j.id?"selected":""}>${o(j.name)}</option>`).join("")}
              </select>
            </label>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-del-dev="${o(a.id)}" ${p}>删除设备</button>
              <div style="display:inline-flex; gap:6px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-toggle-edit-dev-meta="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${p}>保存</button>
              </div>
            </div>
          </form>`:""}

      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        <button type="button" class="pacom-btn pacom-btn--sm" data-toggle-place="1" ${n?"":'disabled title="当前角色为只读权限"'}>${e.placingMode?"点击图纸落点中…":a.planPoint?"点图更新坐标":"点图标记坐标"}</button>
        <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${o(a.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
        <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-test="1" ${n?"":'disabled title="当前角色为只读权限"'}>单机自检</button>
      </div>

      <div class="pacom-tabs" role="tablist" aria-label="设备配置分页" style="align-self:flex-start;">
        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.drawerTab==="binding"}" id="dep-tab-binding" aria-controls="dep-device-panel" data-drawer-tab="binding">绑定与安装</button>
        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.drawerTab==="params"}" id="dep-tab-params" aria-controls="dep-device-panel" data-drawer-tab="params">自治参数</button>
      </div>

      <div class="dep-device-tab-panel" role="tabpanel" id="dep-device-panel" aria-labelledby="dep-tab-${e.drawerTab}">
      ${e.drawerTab==="binding"?`
          ${a.category==="lighting"?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">回路可视化灯点（${i.length}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${o(a.id)}" ${u}>+ 添加灯点</button>
                </div>
                ${i.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':i.map(j=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${o(j.channel)}</strong> ｜ ${o(j.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${o(j.id)}" ${u}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${wn(a)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${Wn("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
                  </span>
                  <code style="font-size:12px; color:var(--pacom-text-secondary);">${o(l.meshUuid)}</code>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Proxy 代理</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${l.proxy}" aria-label="切换 Proxy 代理" data-toggle-mesh-role="proxy" data-mesh-dev="${o(a.id)}" ${h}><span class="pacom-switch-thumb"></span></button>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Relay 中继</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${l.relay}" aria-label="切换 Relay 中继" data-toggle-mesh-role="relay" data-mesh-dev="${o(a.id)}" ${h}><span class="pacom-switch-thumb"></span></button>
                </div>
              </div>`:""}

          <form data-role="binding-form" class="dep-drawer-section">
            <span class="dep-drawer-section-title">硬件绑定与物理安装复核</span>
            ${a.category!=="gateway"?`
                <label class="dep-field">
                  <span class="dep-field-label">所属上游网关</span>
                  <select class="pacom-select" name="gatewayId" data-binding-field="gatewayId" ${n?"":"disabled"}>
                    ${m.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${m.map(j=>`<option value="${o(j.id)}" ${g.gatewayId===j.id?"selected":""}>${o(j.name)}${j.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${o(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${n?"":"disabled"}>
                  ${Yi.map(j=>`<option value="${j}" ${g.protocol===j?"selected":""}>${j.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${o(g.networkAddress)}" ${n?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${o(g.portOrChannel)}" ${n?"":"disabled"} />
            </label>
            <label class="dep-field" data-modbus-unit ${g.protocol.startsWith("modbus_")?"":"hidden"}><span class="dep-field-label">Modbus 单元地址</span><input class="pacom-input" type="number" min="0" max="255" step="1" name="modbusUnitId" data-binding-field="modbusUnitId" placeholder="未登记" value="${o(g.modbusUnitId)}" ${n?"":"disabled"}></label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${g.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${n?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
            </div>
            <button class="pacom-btn pacom-btn--primary" type="submit" ${n?"":'disabled title="当前角色为只读权限"'}>保存绑定与复核（v${e.bindingDraftVersion??a.version}）</button>
            ${e.bindingDraftVersion!==void 0?'<button class="pacom-btn" type="button" data-discard-binding>舍弃草稿并载入当前绑定</button>':""}
          </form>`:ou(e,a)}
      </div>
    </aside>
  `}function su(e){const{tree:t,canEdit:a,caps:n}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${Sn(a,n.spatial,"map-pin")}</div>
        </main>
      </div>`;const s=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],l=s.find(b=>b.id===e.activeFloorId)??s[0],i=e.floorDevices,c=t.zones.filter(b=>b.floorId===e.activeFloorId),u=e.drawerOpen?i.find(b=>b.id===e.selectedId)??null:null,h=e.canvasSearch.trim().toLowerCase(),p=i.filter(b=>!(e.deviceFilter==="unverified"&&b.physicalInstalled||e.deviceFilter==="unplaced"&&b.planPoint||h&&!`${b.name} ${e.getZoneLabel(b.logicalZoneId)}`.toLowerCase().includes(h))),r=i.filter(b=>!b.planPoint).length,m=e.planChangeAlerts[e.activeFloorId]??null,g=i.find(b=>b.category==="lighting")??null,j=e.canvasBrush==="light_marker"&&u?.category==="lighting"&&a&&n.lightMarkers,x=!!l?.plan,E=Zo(a,n.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${x?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${Le("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${Le("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${o(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${i.length}${r>0?` ｜ 未标记 ${r}`:""}</button>
              </div>

              ${e.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong role="heading" aria-level="3" style="font-size:14px;">${o(l?.name??"当前楼层")} 设备池<span class="pacom-heading-count">（${p.length}）</span></strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${Le("x",16)}</button>
                    </div>
                    <div class="pacom-pane-toolbar" style="padding:8px 10px;">
                      <div class="pacom-tabs" role="tablist" aria-label="设备池筛选">
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="all"}" data-dev-filter="all">全部 ${i.length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${i.filter(b=>!b.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${i.filter(b=>!b.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${p.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':p.map(b=>`
                                <div class="pacom-row ${b.id===e.selectedId&&e.drawerOpen?"is-selected":""}" data-pick-dev="${o(b.id)}" style="padding:8px 10px;">
                                  <div style="min-width:0;">
                                    <div class="pacom-row-title" style="font-size:14px;">${o(b.name)}</div>
                                    <div class="pacom-row-sub">${o(e.getZoneLabel(b.logicalZoneId))} ｜ ${b.physicalInstalled?"已复核":"待复核"}</div>
                                  </div>
                                  <span class="pacom-badge ${b.planPoint?"pacom-badge--online":"pacom-badge--warning"}">${b.planPoint?"已标记":"未标记"}</span>
                                </div>`).join("")}
                    </div>
                  </div>`:""}
            </div>`:""}

        ${e.canvasNotice?`<div class="dep-canvas-toast" role="status">
                 <span class="pacom-dot pacom-dot--online"></span>
                 <span>${o(e.canvasNotice)}</span>
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${Le("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&u?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${o(u.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:j?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${o(u.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${g?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${o(g.id)}">选中 ${o(Gl(g))}</button>`:""}
                   </div>`:m?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${m.currentVersion}，请核对本层 ${i.filter(b=>b.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${o(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&l?.plan&&!c.some(b=>b.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${o(l.id)}">前往楼层配置</button></div>`:l?.plan&&i.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||j?"crosshair":"grab"};">
          ${l?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${o(l.plan.imageUrl)}" alt="${o(l.name)} 平面底图" />
                  ${ei(l,c,{labels:e.canvasBrush==="zone"})}
                  ${i.filter(b=>b.planPoint).map(b=>{const y=a&&e.canvasBrush==="device"&&!e.placingMode,$=b.connectivity==="online"&&!b.physicalInstalled?"pacom-dot--warning":_a(b.connectivity,!!b.hardwareBinding).dot;return`
                        <button type="button" class="pacom-pin ${b.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${b.connectivity==="offline"?"pacom-pin--offline":""} ${y?"is-draggable":""}"
                          style="left:${(b.planPoint.x*100).toFixed(2)}%; top:${(b.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${o(b.id)}" ${y?`data-drag-pin="${o(b.id)}"`:""}
                          title="${o(b.name)}${b.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${y?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${$}"></span>
                          <span>${o(Gl(b))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(b=>i.some(y=>y.id===b.deviceId)).map(b=>`
                            <span class="dep-light-dot" style="left:${(b.x*100).toFixed(1)}%; top:${(b.y*100).toFixed(1)}%;" title="${o(b.label)}（${o(b.channel)}）">
                              ${Le("sparkles",12)}<span>${o(b.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${o(e.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${Le("upload",20)}</div>
                    <strong class="dep-empty-title">${o(l?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">${a&&n.spatial?"可直接将平面底图拖拽至此，或点击下方按钮原地上传，上传后立即在此标记设备。":"当前角色为只读权限，请联系项目管理员先为本层上传平面底图。"}</span>
                    ${a&&n.spatial?`<div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                             <label class="pacom-btn pacom-btn--primary" style="cursor:pointer;">
                               <span>上传 ${o(l?.name??"本层")} 平面底图</span>
                               <input type="file" name="markingNoPlanUpload_${o(e.activeFloorId)}" accept="image/*" data-upload-floor="${o(e.activeFloorId)}" style="display:none;" ${E} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${o(e.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${ll(s,e.activeFloorId,"scrubber-floor")}

        ${x?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <div class="pacom-dock-modes" role="group" aria-label="标记工具">
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="device"}" data-brush="device">设备标记</button>
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              </div>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${Le("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(e.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${Le("plus",16)}</button>
            </div>`:""}
      </main>
      ${_c(e,!1)}
    </div>
  `}function iu(e){if(e.tree.projects.length===0)return Sn(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",a=e.floorDevices,n=zr(e),s=a.filter(x=>x.connectivity==="online").length,l=a.filter(x=>x.connectivity==="offline").length,i=a.filter(il).length,c=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),u=e.floorDeviceLoadState??{},h=t?Object.entries(u).filter(([,x])=>x.state!=="loaded"):e.activeFloorId&&u[e.activeFloorId]&&u[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,u[e.activeFloorId]]]:[],p=h.length>0,r=x=>p?"":`（${x}）`,m=t?Object.values(u).filter(x=>x.state==="loaded").length:p?0:1,g=p&&h.every(([,x])=>x.state==="forbidden"),j=p?m===0?g?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${n.length} 台 · 已读取 ${a.length} 台（已读 ${m} 层，另有 ${h.length} 个楼层读取失败或无权查看）`:`筛选结果 ${n.length} 台 · 当前范围 ${a.length} 台（${s} 在线、${l} 离线${i?`、${i} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${oi("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${o(e.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${e.listStatusFilter==="all"?"selected":""}>全部状态${r(a.length)}</option>
              <option value="online" ${e.listStatusFilter==="online"?"selected":""}>仅看在线${r(s)}</option>
              <option value="offline" ${e.listStatusFilter==="offline"?"selected":""}>仅看离线${r(l)}</option>
              ${i>0||e.listStatusFilter==="waiting"?`<option value="waiting" ${e.listStatusFilter==="waiting"?"selected":""}>待入网${r(i)}</option>`:""}
              <option value="unverified" ${e.listStatusFilter==="unverified"?"selected":""}>待物理复核${r(a.filter(x=>!x.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${e.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(Uo).map(x=>`<option value="${x}" ${e.listCategoryFilter===x?"selected":""}>${Uo[x]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${Le("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${o(j)}</span>
        </div>

        ${e.inventoryView==="topology"?Ec(e,n):`<div class="pacom-table-card">
          <div class="pacom-table-wrap">
            <table class="pacom-table dep-device-table">
              <thead>
                <tr>
                  <th>设备与功能区</th>
                  <th class="dep-col-secondary">图上坐标</th>
                  <th class="dep-col-secondary">协议与绑定</th>
                  <th class="dep-col-secondary">物理复核</th>
                  <th>状态</th>
                  <th style="text-align:right;">操作</th>
                </tr>
              </thead>
              <tbody>
                ${n.length===0?a.length===0?p?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${g?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${o(h.map(([,x])=>x.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${c?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:n.map(x=>`
                          <tr style="${t?"":"cursor:pointer;"} ${x.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${o(x.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${o(x.name)}</div>
                              <div class="pacom-row-sub">${t?o(rn(e.tree,x.floorId,e.viewScope.level==="all-projects"))+" · ":""}${o(e.getZoneLabel(x.logicalZoneId))} ｜ ${o(Uo[x.category])} ｜ v${x.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${x.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${x.hardwareBinding?o(x.hardwareBinding.protocol.toUpperCase()):"未绑定"}</span>
                                <span class="pacom-badge ${x.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${x.physicalInstalled?"已复核":"待复核"}</span>
                                ${x.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${x.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${x.planPoint?`${Math.round(x.planPoint.x*100)}%, ${Math.round(x.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${x.hardwareBinding?`<strong>${o(x.hardwareBinding.protocol.toUpperCase())} · ${o(x.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${o(x.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${x.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${x.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const E=_a(x.connectivity,!!x.hardwareBinding);return`<span class="pacom-badge ${E.cls}">${E.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${o(x.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${o(x.id)}">查看绑定</button>
                                ${Fc("dep-device-"+x.id,x.name,`
                                ${x.hardwareBinding&&!x.physicalInstalled&&e.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${o(x.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${o(x.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${o(x.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${o(x.id)}" ${e.canEdit?"":'disabled title="当前角色为只读权限"'}>单机自检</button>`)}`}
                              </div>
                            </td>
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>

        </div>`}
      </div>
      ${_c(e,!0)}
    </div>
  `}function lu(e){if(e.tree.projects.length===0)return Sn(e.canEdit,e.caps.spatial,"folder-kanban");const t=Zo(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(e.floorDevices.map(p=>[p.id,p])),n=e.groupSearch.trim().toLowerCase(),s=e.groups.filter(p=>[p.name,...p.deviceIds.map(r=>a.get(r)?.name??"")].some(r=>r.toLowerCase().includes(n))),l=s.filter(p=>p.track==="mesh_auto"),i=s.filter(p=>p.track==="cloud_biz"),c=s.find(p=>p.id===e.selectedGroupId)??s[0],u=p=>{const r=p.map(m=>a.get(m)?.name??m).slice(0,3);return r.length===0?"暂未编排成员设备":`${r.join("、")}${p.length>3?` 等 ${p.length} 台`:""}`},h=p=>{const r=p.deviceIds.map(g=>a.get(g)),m=p.track==="mesh_auto"&&p.groupType.includes("灯")&&!r.some(g=>g?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${p.id===c?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${o(p.id)}" aria-expanded="${p.id===c?.id}">${o(p.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${o(p.groupType)}</span>
          ${m?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${p.deviceIds.length} 台成员 · ${r.filter(g=>!g||g.connectivity!=="online").length} 台待检查 ｜ ${o(u(p.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${o(p.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${Fc("dep-group-"+p.id,p.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${o(p.id)}" ${t}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${o(p.id)}" ${t}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${o(e.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${l.length}）</span>
            ${Wn("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${l.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${n?"没有匹配的端侧自治分组":"本层暂无端侧自治分组"}</span></div>`:l.map(h).join("")}
        </div>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>云端业务分组（${i.length}）</span>
            ${Wn("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${i.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${n?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:i.map(h).join("")}
        </div>
      </section>
    </div>
    ${c?`<section class="dep-section-card"><h3>${o(c.name)} · 成员</h3>${c.deviceIds.map(p=>{const r=a.get(p);return r?`<div class="pacom-setting-row"><span>${o(r.name)} <small>${o(_a(r.connectivity,!!r.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${o(p)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function ru(e){if(e.tree.projects.length===0)return Sn(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,a=t.filter(s=>s.category==="gateway"),n=t.filter(s=>s.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&wn(s)).length}</b> · 有线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&!wn(s)).length}</b></span><span>在线 <b>${n.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${o(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${oi("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(s=>`<p>${o(s.title)} ${s.deviceId?`<button class="pacom-btn" data-topo-jump="${o(s.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?Ec(e):`<div class="dep-binding-graph">${e.groups.map(s=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${o(s.name)}<small>${o(s.groupType)}</small></strong><ul class="dep-graph-targets">${s.deviceIds.map(l=>{const i=t.find(c=>c.id===l);return i?`<li><button class="dep-graph-node" data-topo-jump="${o(l)}">${o(i.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function Es(e,t,a){const n=e.projects.find(i=>i.id===t?.projectId);if(!n)return{level:"overview",projectId:(e.projects.find(c=>c.id===a)??e.projects[0])?.id??""};const s=e.buildings.find(i=>i.id===t?.buildingId&&i.projectId===n.id);if(!s||t?.level==="overview")return{level:"overview",projectId:n.id};const l=e.floors.find(i=>i.id===t?.floorId&&i.buildingId===s.id);return!l||t?.level!=="floor"?{level:"building",projectId:n.id,buildingId:s.id}:{level:"floor",projectId:n.id,buildingId:s.id,floorId:l.id}}function gn(e,t){return e.querySelector(`[name="${t}"]`)?.value??""}function cu(e,t){const a=e.querySelector('[name="bFloorMode"]:checked')?.value;return{name:gn(e,"bName"),area:gn(e,"bArea"),usage:gn(e,"bUsage"),address:gn(e,"bAddress"),description:gn(e,"bDescription"),above:gn(e,"bAbove"),below:gn(e,"bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,floorMode:a==="deferred"||a==="whole"||a==="selected"?a:"",selectedFloors:gn(e,"bSelectedFloors"),imageUrl:t}}function br(e,t){const a=e.name.trim(),n=e.area.trim()?Number(e.area):null;if(!a||n!==null&&(!Number.isFinite(n)||n<0))return null;const s={};a!==t.name.trim()&&(s.name=a),n!==(t.areaSqm??null)&&(s.areaSqm=n),e.imageUrl!==void 0&&e.imageUrl!==(t.imageUrl??"")&&(s.imageUrl=e.imageUrl);for(const l of["usage","address","description"]){const i=e[l].trim();i!==(t[l]??"").trim()&&(s[l]=i)}return s}function Fo(e,t){e.selected=t,e.insertAfter=void 0;const a=e.vertices[t];a&&(e.cursor={...a})}function du(e,{floor:t,zones:a}){const n=a.find(s=>s.id===e.id);return(!e.id||!!n)&&e.revision===(n?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const lo=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,pu={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Ls=e=>`left:${e.x*100}%;top:${e.y*100}%`;function uu(){const e=new Map,t=new Map;function a(l,i){if(!l.plan)return;const c=structuredClone(i?.outline?.vertices??[]);e.set(l.id,{id:i?.id,name:i?.name??"",category:i?.category??"office",revision:i?.revision??0,planVersion:l.plan.planVersion,boundaryRevision:l.managementBoundary?.revision??0,vertices:c,history:[],selected:-1,cursor:c.at(-1)??{x:.5,y:.5},saving:!1,error:""}),i&&t.set(l.id,i.id)}function n(l){const{floor:i,zones:c,devices:u,canWrite:h}=l;if(!i.plan)return"";const p=e.get(i.id),r=p&&h(p.id)?p:void 0,m=c.find(y=>y.id===t.get(i.id)),g=Gn(i),j=!!(r&&(r.conflict||!du(r,l))),x=!!r&&!j,E=c.filter(y=>y.outline).length,b=r?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${o(i.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${r?`<strong role="heading" aria-level="3">${r.id?"编辑功能区":"绘制功能区"}</strong>`:`${c.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${c.length}）</option>
            ${c.map(y=>`<option value="${o(y.id)}"${y.id===m?.id?" selected":""}>${o(y.name)}${y.outline?yo(y,i)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${m&&h(m.id)?`<button type="button" class="pacom-btn" data-zone-edit${g?" disabled":""}>${m.outline?yo(m,i)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${h()?`<button type="button" class="pacom-btn" data-zone-new${g?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${x?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${o(r.name)}"${b}></label>
        <label class="dep-boundary-field"><span>功能区用途</span><select class="pacom-select" data-zone-type${b}>${Object.entries(uo).map(([y,$])=>`<option value="${y}"${r.category===y?" selected":""}>${$}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${o(i.plan.imageUrl)}" alt="${o(i.name)} 平面底图" draggable="false">
        ${ei(i,c,{selectedId:m?.id,omitId:x?r.id:void 0,action:r?void 0:"pick-zone",labels:!r})}
        ${u.filter(y=>y.floorId===i.id&&y.planPoint).map(y=>`<span class="dep-zone-device" data-zone-device="${o(y.id)}" style="${Ls(y.planPoint)}" title="${o(y.name)}"></span>`).join("")}
        ${x?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${j?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${x?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${b}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${b}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${b}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${b}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${b}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${r.saving?"保存中…":"保存功能区"}</button></div>`:!j&&(g||E<c.length)?`<p class="pacom-row-sub">${g?"请先复核局部部署边界，再编辑功能区。":`本层有 ${c.length-E} 个功能区待绘制。`}</p>`:""}
    </section>`}function s(l,i,c){const{floor:u,zones:h}=i,p=l.querySelector("[data-zone-workspace]");if(!p||p.dataset.zoneWorkspace!==u.id)return;const r=q=>p.querySelector(q),m=q=>{p.isConnected&&(p.outerHTML=n(i),s(l,i,c),l.querySelector(q)?.focus())},g=q=>{t.set(u.id,q),m("[data-zone-choice]")};r("[data-zone-search]")?.addEventListener("input",q=>{const G=q.currentTarget.value.trim().toLowerCase();p.querySelectorAll("[data-zone-choice] option").forEach(ee=>{ee.hidden=!!ee.value&&!ee.text.toLowerCase().includes(G)})}),r("[data-zone-choice]")?.addEventListener("change",q=>g(q.currentTarget.value)),p.querySelectorAll("[data-pick-zone]").forEach(q=>q.addEventListener("click",()=>g(q.dataset.pickZone)));const j=h.find(q=>q.id===t.get(u.id));r("[data-zone-new]")?.addEventListener("click",()=>{a(u),m("[data-zone-name]")}),r("[data-zone-edit]")?.addEventListener("click",()=>{a(u,j),m("[data-zone-name]")}),r("[data-zone-remove]")?.addEventListener("click",()=>{j&&c.remove(j)}),r("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(u.id),m("[data-zone-choice]")}),r("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(u.id),await c.reload()});const x=e.get(u.id),E=r("[data-zone-canvas]");if(!x||!E)return;const b=x,y=r("[data-zone-vertex]"),$=r("[data-zone-save]"),f=r("[data-zone-name]"),W=r("[data-zone-type]"),O=r("[data-zone-drop-vertex]"),ne=r("[data-zone-insert]"),oe=r("[data-zone-undo]"),z=r("[data-zone-handles]"),T=r("[data-zone-line]"),ae=r("[data-zone-cursor]"),B=r("[data-zone-error]"),re=r("[data-zone-count]");function ie(q){T.setAttribute("points",Gi(q)),z.innerHTML=q.map((G,ee)=>`<i class="dep-zone-handle${ee===b.selected?" is-selected":""}" style="${Ls(G)}"></i>`).join(""),ae.style.cssText=Ls(b.cursor)}function ce(){ie(b.vertices);const q=b.insertAfter===void 0?"新增顶点":`在顶点 ${b.insertAfter+1} 后新增`;y.innerHTML=`<option value="-1">${q}</option>`+b.vertices.map((ee,$e)=>`<option value="${$e}">顶点 ${$e+1}</option>`).join(""),y.value=String(b.selected),O.disabled=b.saving||b.selected<0,ne.disabled=O.disabled||b.vertices.length>=No,oe.disabled=b.saving||!b.history.length,re.textContent=`${b.vertices.length} 个顶点`;const G=td(u,h,b.vertices,b.id);B.textContent=b.error||(b.vertices.length>=3?G:""),B.hidden=!B.textContent,$.disabled=b.saving||!b.name.trim()||!!G}function K(q,G){b.history.push(b.vertices),b.vertices=q,Fo(b,G),b.error="",ce()}function Ce(q){if(!b.saving)if(b.cursor=q,b.selected>=0){const G=b.vertices[b.selected];(G.x!==q.x||G.y!==q.y)&&K(b.vertices.map((ee,$e)=>$e===b.selected?q:ee),b.selected)}else if(b.vertices.length<No){const G=[...b.vertices];G.splice(b.insertAfter===void 0?G.length:b.insertAfter+1,0,q),K(G,-1)}else b.error=`最多可绘制 ${No} 个顶点。`,ce()}const Re=q=>{const G=E.getBoundingClientRect();return{x:lo((q.clientX-G.left)/G.width),y:lo((q.clientY-G.top)/G.height)}};let X;E.addEventListener("pointerdown",q=>{if(q.button!==0||b.saving||X)return;q.preventDefault(),E.focus({preventScroll:!0});const G=Re(q),ee=E.getBoundingClientRect();let $e=-1,Be=q.pointerType==="touch"?13:8;b.vertices.forEach((Ke,fe)=>{const be=Math.hypot((G.x-Ke.x)*ee.width,(G.y-Ke.y)*ee.height);be<Be&&($e=fe,Be=be)}),$e>=0&&Fo(b,$e),X={id:q.pointerId,vertex:$e,x:q.clientX,y:q.clientY},E.setPointerCapture(q.pointerId),ce()}),E.addEventListener("pointermove",q=>{if(X?.id!==q.pointerId||X.vertex<0)return;const G=Re(q);ie(b.vertices.map((ee,$e)=>$e===X.vertex?G:ee))}),E.addEventListener("pointerup",q=>{if(X?.id!==q.pointerId)return;const G=Math.hypot(q.clientX-X.x,q.clientY-X.y)>2;X.vertex<0||G?Ce(Re(q)):ce(),X=void 0}),E.addEventListener("pointercancel",()=>{X=void 0,ce()}),E.addEventListener("keydown",q=>{if(b.saving)return;const G=pu[q.key];if(G){q.preventDefault();const ee=q.shiftKey?.05:.01;b.cursor={x:lo(b.cursor.x+G[0]*ee),y:lo(b.cursor.y+G[1]*ee)},ae.style.cssText=Ls(b.cursor)}else(q.key==="Enter"||q.key===" ")&&(q.preventDefault(),Ce({...b.cursor}))}),y.addEventListener("change",()=>{Fo(b,Number(y.value)),ce(),E.focus()}),f.addEventListener("input",()=>{b.name=f.value,ce()}),W.addEventListener("change",()=>{b.category=W.value}),ne.addEventListener("click",()=>{const q=b.selected,G=b.vertices[q],ee=b.vertices[(q+1)%b.vertices.length];Fo(b,-1),b.insertAfter=q,b.cursor={x:lo((G.x+ee.x)/2),y:lo((G.y+ee.y)/2)},ce(),E.focus()}),O.addEventListener("click",()=>{K(b.vertices.filter((q,G)=>G!==b.selected),-1),E.focus()}),oe.addEventListener("click",()=>{b.vertices=b.history.pop(),Fo(b,-1),b.error="",ce(),E.focus()}),$.addEventListener("click",async()=>{if(!($.disabled||b.saving)){b.saving=!0;for(const q of p.querySelectorAll("input,select,button"))q.disabled=!0;$.textContent="保存中…";try{const q=await c.save({id:b.id,name:b.name.trim(),category:b.category,floorId:u.id,expectedRevision:b.revision,drawing:{vertices:structuredClone(b.vertices),expectedPlanVersion:b.planVersion,expectedBoundaryRevision:b.boundaryRevision}});e.get(u.id)===b&&e.delete(u.id),t.set(u.id,q.id),c.saved(q)}catch(q){b.saving=!1,b.conflict=[404,409,412].includes(Number(q?.status))||/^(404|409|412) /.test(String(q instanceof Error?q.message:q)),b.error=(q instanceof Error?q.message:String(q)).replace(/^\d{3} [A-Z_]+: /,""),p.isConnected?m(b.conflict?"[data-zone-reload]":"[data-zone-name]"):l.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===u.id&&await c.reload()}}}),ce()}return{render:n,bind:s,open(l,i){e.has(l.id)||a(l,i)},removed(l,i){e.get(l)?.id===i&&e.delete(l),t.get(l)===i&&t.delete(l)}}}const Cs=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function Dc(e,t){const a=e.map(({x:i,y:c})=>`${i*1e3},${c*1e3}`).join(" "),n=e.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,s=e.map(({x:i,y:c})=>`<circle class="dep-boundary-vertex" cx="${i*1e3}" cy="${c*1e3}" r="7" />`).join(""),l=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return n+s+l}function Rs(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&Ni(e.vertices))}function hr(e){const t=e.managementBoundary,a=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function Pc(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function mu(e,t){if(!Pc(e,t))return`<div class="dep-boundary-editor">
      <p role="status">楼层图纸或局部部署边界已变更。请在最新图纸上重新核对后保存。</p>
      <button type="button" class="pacom-btn" data-boundary-reset>载入最新版本</button>
      <button type="button" class="pacom-btn pacom-btn--ghost" data-boundary-cancel>取消</button>
    </div>`;const n=t.mode==="partial",s=t.saving?" disabled":"";return`<div class="dep-boundary-editor">
    <label class="dep-boundary-field">
      <span>部署区域</span>
      <select class="pacom-select" data-boundary-mode${s}>
        <option value="whole"${n?"":" selected"}>整层</option>
        <option value="partial"${n?" selected":""}${e.plan?"":" disabled"}>局部区域</option>
      </select>
    </label>
    ${n&&e.plan?`
      <label class="dep-boundary-field">
        <span>区域名称</span>
        <input class="pacom-input" data-boundary-name maxlength="80" value="${o(t.areaName)}"${s} />
      </label>
      <p class="pacom-row-sub" data-boundary-instructions>在图纸上依次点选至少三个顶点。键盘聚焦图纸后，用方向键移动，回车添加。</p>
      <div class="dep-boundary-viewport">
        <div class="dep-boundary-map">
          <img src="${o(e.plan.imageUrl)}" alt="${o(e.name)} 楼层图" />
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="局部部署边界图纸。方向键移动，回车添加顶点。">${Dc(t.vertices)}</svg>
        </div>
      </div>
      <div class="dep-boundary-editor-tools">
        <span class="pacom-row-sub" data-boundary-count aria-live="polite">${t.vertices.length} 个顶点</span>
        <div>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-boundary-undo${t.vertices.length&&!t.saving?"":" disabled"}>撤销上一步</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-boundary-redraw${s}>重新绘制</button>
        </div>
      </div>
    `:""}
    <p class="dep-boundary-error" data-boundary-error role="alert"${t.error?"":" hidden"}>${o(t.error)}</p>
    <div class="dep-boundary-actions">
      <button type="button" class="pacom-btn" data-boundary-cancel${s}>取消</button>
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${Rs(t)?"":" disabled"}>${t.saving?"保存中…":"保存边界"}</button>
    </div>
  </div>`}function fu(){const e=new Map;function t(n,s,l=!1){const i=n.managementBoundary,c=s?e.get(n.id):void 0,u=Gn(n),h=i?.mode==="partial";if(l){if(!s||!n.plan)return"";const r=u?"复核局部部署边界":h?"编辑局部部署边界":"设置局部部署边界";return`<button type="button" class="pacom-square-icon-btn" popovertarget="dep-floor-tools" aria-label="楼层图更多操作">${Le("more-horizontal",16)}</button>
        <div popover="auto" id="dep-floor-tools" class="dep-action-popover" role="group" aria-label="楼层图操作"><button type="button" class="pacom-btn" data-boundary-tool>${r}</button></div>`}const p=`data-floor-management-boundary="${o(n.id)}" data-boundary-plan-version="${n.plan?.planVersion??0}" data-boundary-revision="${i?.revision??0}"`;return!c&&!h?s&&n.plan?`<div hidden ${p}></div>`:"":`<section class="pacom-settings-card dep-boundary-panel" ${p} aria-label="局部部署边界">
      <div class="dep-boundary-heading">
        <div><h3>局部部署边界</h3>${h?`<p class="pacom-row-sub">${o(i.areaName)}</p>`:""}</div>
        ${u&&!c&&s?'<button type="button" class="pacom-btn" data-boundary-open>复核边界</button>':""}
      </div>
      ${u&&!c?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${c?mu(n,c):""}
    </section>`}function a(n,s,l,i){const c=n.querySelector("[data-floor-management-boundary]");if(!c||c.dataset.floorManagementBoundary!==s.id||!l)return;function u(ne){c?.isConnected&&(c.outerHTML=t(s,l),a(n,s,l,i),ne&&n.querySelector(ne)?.focus())}const h=n.querySelector("[data-boundary-tool]"),p='[popovertarget="dep-floor-tools"]',r=()=>{h?.closest("[popover]")?.hidePopover();const ne=e.get(s.id);if(ne){ne.saving||c?.querySelector("[data-boundary-mode], [data-boundary-reset]")?.focus();return}e.set(s.id,hr(s)),u("[data-boundary-mode]")};h&&(h.onclick=r),c.querySelector("[data-boundary-open]")?.addEventListener("click",r),c.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(s.id,hr(s)),u("[data-boundary-mode]")}),c.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(s.id),u(p)});const m=e.get(s.id);if(!m||!Pc(s,m))return;const g=m,j=c.querySelector("[data-boundary-canvas]"),x=c.querySelector("[data-boundary-save]"),E=c.querySelector("[data-boundary-undo]"),b=c.querySelector("[data-boundary-count]"),y=c.querySelector("[data-boundary-error]");let $=g.vertices.at(-1)??{x:.5,y:.5},f=!1;function W(){j&&(j.innerHTML=Dc(g.vertices,f?$:void 0)),x&&(x.disabled=!Rs(g)),E&&(E.disabled=!g.vertices.length||g.saving),b&&(b.textContent=`${g.vertices.length} 个顶点`),y&&(y.textContent=g.error,y.hidden=!g.error)}function O(ne){g.saving||(g.vertices.length>=No?g.error=`边界最多可添加 ${No} 个顶点。`:(g.vertices.push(ne),g.error=g.vertices.length>=3&&!Ni(g.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),W())}c.querySelector("[data-boundary-mode]")?.addEventListener("change",ne=>{g.mode=ne.currentTarget.value==="whole"?"whole":"partial",g.error="",u("[data-boundary-mode]")}),c.querySelector("[data-boundary-name]")?.addEventListener("input",ne=>{g.areaName=ne.currentTarget.value,x&&(x.disabled=!Rs(g))}),c.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{g.vertices=[],g.error="",W(),j?.focus()}),E?.addEventListener("click",()=>{g.vertices.pop(),g.error=g.vertices.length>=3&&!Ni(g.vertices)?"请继续调整边界顶点。":"",W(),E.disabled&&j?.focus()}),j?.addEventListener("click",ne=>{const oe=j.getBoundingClientRect();!oe.width||!oe.height||($={x:Cs((ne.clientX-oe.left)/oe.width),y:Cs((ne.clientY-oe.top)/oe.height)},O($))}),j?.addEventListener("focus",()=>{f=!0,W()}),j?.addEventListener("blur",()=>{f=!1,W()}),j?.addEventListener("keydown",ne=>{if(g.saving)return;if(ne.key==="Enter"||ne.key===" "){ne.preventDefault(),O({...$});return}const z={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[ne.key];if(!z)return;ne.preventDefault();const T=ne.shiftKey?.05:.01;$={x:Cs($.x+z[0]*T),y:Cs($.y+z[1]*T)},W()}),x?.addEventListener("click",async()=>{if(!Rs(g))return;g.saving=!0,u();let ne;try{ne=await i({floorId:s.id,expectedPlanVersion:g.expectedPlanVersion,expectedBoundaryRevision:g.expectedBoundaryRevision,boundary:g.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:g.areaName.trim(),vertices:structuredClone(g.vertices)}}),e.get(s.id)===g&&e.delete(s.id)}catch(B){g.error=(B instanceof Error?B.message:String(B)).replace(/^\d{3} [A-Z_]+: /,""),g.saving=!1}const oe=n.querySelector("[data-floor-management-boundary]");if(!oe||oe.dataset.floorManagementBoundary!==s.id)return;const z=Number(oe.dataset.boundaryPlanVersion),T=Number(oe.dataset.boundaryRevision);if(z!==g.expectedPlanVersion||T!==g.expectedBoundaryRevision&&T!==ne?.managementBoundary?.revision)return;const ae=ne??s;oe.outerHTML=t(ae,l),a(n,ae,l,i),n.querySelector(ne?p:"[data-boundary-save]")?.focus()})}return{render:t,bind:a}}function yr(e,t){const a=t?`${t}：`:"",{status:n,detail:s}=Fa(e);return n==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${s}`}}function Bn(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Pi(){return{imageSequence:0,readingImage:!1,saving:!1}}const gu="pacom.web.deployState.v2";function vu(e){try{if(aa.tab){const t=aa.tab.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function bu(e,t,a,n,s,l=new Map){let i=a;const c=Wd(t),u=fu(),h=uu(),p=[gu,t.mode,t.getActiveOrganizationId?.()||i.orgId||"",i.userId].map(encodeURIComponent).join(":"),r=vu(p),m=new URLSearchParams(window.location.hash.split("?")[1]??"");let g=m.get("space")??"",j=m.get("spaceFloor")??"",x=m.get("drawing")==="1",E=".pacom-path-trigger",b="",y,$,f,W,O=m.get("view")==="list"?"list":m.get("view")==="plan"?"plan":void 0,ne=!1;const oe=new Map(Object.entries(r.previewFloors??{})),z=()=>JSON.stringify([We,it]),T=m.get("sec"),ae=m.get("floor");let B=T?T==="floorplan"||T==="devices"?"device_marking":T==="inventory"?"device_list":T==="groups"?"device_groups":T==="network"||T==="network_topo"?"device_network":T==="connections"?"connections":T==="overview"||T==="acceptance"?"acceptance":"project_config":r.activeNav??"project_config";const re=i.scope.deploymentAccess==="project-directory",ie=()=>i.scope.deploymentAccess!=="project-directory"&&i.scope.canEditDeployment;re&&(B="project_config");let ce=T==="floors"?"floor":T==="buildings"?"building":!T&&r.projectDrill?r.projectDrill:"overview",K=dn();const Ce=So();let Re;const X=new Map;for(const[w,k]of Object.entries(r.directories??{})){if(!k||!["cards","list","map"].includes(k.mode))continue;const ue=["default","name-asc","name-desc","count-asc","count-desc"],Y=k.sort==="reverse"?"name-desc":k.sort==="name"?"name-asc":k.sort;X.set(w,{mode:k.mode,sort:ue.includes(Y)?Y:"default",layer:k.layer==="satellite"?"satellite":"street",view3d:k.view3d===!0,selectedId:typeof k.selectedId=="string"?k.selectedId:void 0,scrollTop:Number.isFinite(k.scrollTop)?k.scrollTop:0})}const q=history.state?.catalogReturn;let G=!0,ee,$e,Be,Ke,fe=!1,be=!0,De=B;const Me=[p,i.orgId??"","created-project"].map(encodeURIComponent).join(":");let F,D=!1,te="";try{const w=JSON.parse(aa.tab.getItem(Me)??"null");typeof w?.id=="string"&&typeof w.name=="string"&&(F=w)}catch{}let je=F?{projects:[],buildings:[],floors:[],zones:[]}:await t.getSpatialTree(),U=Ua(je,i.scope);function et(w,k){const{scope:ue}=i;if(re||i.role!=="org_admin"||!w&&!k&&Ft(ue)||ue.restrictedFloorIds===void 0&&Ft(ue))return!1;const Y=new Set(ue.allowedProjectIds),ze=new Set(ue.allowedBuildingIds),Ve=new Set(ue.allowedFloorIds);if(!w&&!k&&je.projects.some(Ge=>!Y.has(Ge.id)))return!1;const st=je.buildings.filter(Ge=>(!w||Ge.id===w)&&(!k||Ge.projectId===k));if(st.some(Ge=>!Y.has(Ge.projectId)||!ze.has(Ge.id)))return!1;const Qe=new Set(st.map(Ge=>Ge.id));return je.floors.every(Ge=>!Qe.has(Ge.buildingId)||Ve.has(Ge.id)&&!Ft(ue,Ge.id))}function M(){const w=new Set(U.floors.map(k=>k.id));for(const k of l.keys())(!ie()||!w.has(k))&&l.delete(k)}M();let V=[];const J=new Map;let we={},se={};const Ie=new Map;let N=[],A={};const me=()=>({version:0,dirty:!0,lastSyncedAt:null});let P=me(),de={};const Ee=new Map,mt=new Set,tt=new Set,rt=new Set;let I=[],he=[],L=[],Z=new Set,ve=[],Se={},_e={},Ne={},ft={},yt=new Set;const wt=new Map;let vt=0,ot=!1;const Jt=m.get("scope"),na=gd()?K.level==="all-projects"?K:{level:"project",projectId:K.projectId}:void 0,oa=Jt?ol(Jt):na??r.workScope,kt=oa&&oa.level!=="all-projects"&&!U.projects.some(w=>w.id===oa.projectId)?{level:"all-projects"}:oa;K=mn(U,kt,r.activeProjectId);const jt=ae&&U.projectSpaces?.find(w=>w.floors.some(k=>k.id===ae));jt&&(T==="floors"||T==="projects"||!T)&&(B="project_config",ce="overview",K={level:"project",projectId:jt.projectId},g=jt.id,j=ae);const ea=r.reviewScope,ta=K.level!=="all-projects"&&ea&&ea.level!=="all-projects"&&ea.projectId===K.projectId;let Vt=!(Jt&&(B==="acceptance"||B==="connections"))&&ta?mn(U,ea):K;(B==="connections"||B==="acceptance")&&(K=Vt),!Jt&&!ae&&B==="project_config"&&!T&&r.projectLocation?.projectId!==(K.level==="all-projects"?"":K.projectId)&&(ce="overview");const xn=K.level!=="all-projects"?K.projectId:"",Da=K.level==="building"||K.level==="floor"?K.buildingId:"",ua=K.level==="floor"?K.floorId:"",Ia=ae?U.floors.find(w=>w.id===ae):null,la=Ia?U.buildings.find(w=>w.id===Ia.buildingId):null,ma=!!(ae&&!jt&&(!la||!U.projects.some(w=>w.id===la.projectId)));ma&&(B="project_config",ce="overview");let We=ma?"":la?.projectId??xn,it=(ma?void 0:la?.id)??(Da&&U.buildings.some(w=>w.id===Da&&w.projectId===We)?Da:r.activeBuildingId&&U.buildings.some(w=>w.id===r.activeBuildingId&&w.projectId===We)?r.activeBuildingId:U.buildings.find(w=>w.projectId===We)?.id??""),Ye=(ma?void 0:Ia?.id)??(ua&&U.floors.some(w=>w.id===ua&&w.buildingId===it)?ua:r.activeFloorId&&U.floors.some(w=>w.id===r.activeFloorId&&w.buildingId===it)&&ce==="floor"&&B==="project_config"?r.activeFloorId:"");Ia&&la&&!ma&&(K={level:"floor",projectId:la.projectId,buildingId:la.id,floorId:Ia.id},(B==="connections"||B==="acceptance")&&(Vt=K)),!ma&&typeof history<"u"&&history.state?.deploymentScopeRoute===window.location.hash&&ka(K);let Ka="all",Ea="",le=r.projectLocation;const Pe=new Map;let ge=!g&&q?.path===window.location.hash&&typeof q.origin=="string"?{selector:q.origin,scrollTop:q.scrollTop}:void 0,xe=!1,pe=!1,S=!1,_=m.get("tab")==="docs"?"docs":"zones",H=null,ye="device",ke="",He="",Ze="all",ct=!1,dt=!1,at="binding",Ae=null,Te=null;const Xe=new Map;let ht=!1,Et=!1,Rt=1,Ut=0,La=0,kn=m.get("tab")==="topology"?"topology":"list",fl="",si=null,xo="",ts="all",ii="all",gl="mesh",li=[],as=m.get("tab")==="topology"?"topology":"list",pn="",jn="all",Ca=null,ha=null,ri=null,ya=!1,ko=m.get("tab")==="history"?"history":"checks",vl="all",$a=null,Nt="",Zt=null,In=!F&&m.get("new")==="project"&&ie()&&c.spatial;if(m.has("new")){const w=new URL(window.location.href);m.delete("new");const k=m.toString();w.hash="deployment"+(k?"?"+k:""),history.replaceState(history.state,"",w)}let En=In?_i():void 0,Zn;In&&(We=it=Ye="",K=ka({level:"all-projects"}),B="project_config",ce="overview");let Ct=Pi(),Kn=!1,ns=!1,Ya=null,Oa=null,os=!1,ci=null,Ln=!1,jo=!1,qa=[],Cn=!1,Io=[];const Eo=r.markingOrigin;if(B==="device_marking"&&(!T||ae===r.activeFloorId)&&Eo?.userId===i.userId&&Eo.orgId===t.getActiveOrganizationId?.()&&Eo.level==="floor"&&Eo.projectId===We){const w=Es(U,Eo,We),k=U.floors.find(ue=>ue.id===w.floorId&&i.scope.allowedFloorIds.includes(ue.id));k&&(Zt={nav:"project_config",label:`${k.name} 配置`,projectOrigin:w})}let Lo=null,Xa=new Set,Yn=null,ss=!1,Kt=null,Co=null,Xn=null,qn=!1,qo="",di=0,pi,is;const ls=new Set,Jn=new Set;let Bt=null,Qn=!1,Ao="",rs=null,Gt=null,Ja=null,At="",ra="",An,un=null;function Qt(w){ra="",un=null,B==="device_marking"?(He=w,At=""):(At=w,He="")}function _t(w,k=null){At="",He="",ra=da(w),un=k}let qt=!1,cs;function ds(w=!1){if(B==="project_config"&&(le=We?Es(U,{level:ce,projectId:We,buildingId:it,floorId:Ye},We):void 0),e.isConnected&&window.location.hash.split("?")[0]==="#deployment"&&typeof history<"u"){const k={project_config:ce==="building"?"buildings":ce==="floor"?"floors":"projects",device_marking:"floorplan",device_list:"inventory",device_groups:"groups",device_network:"network",connections:"connections",acceptance:"acceptance"},ue=new URLSearchParams({sec:k[B]});K.level==="floor"?ue.set("floor",K.floorId):ue.set("scope",ia(K)),B==="project_config"&&ce!=="overview"&&O&&ue.set("view",O),g&&B==="project_config"&&(ue.set("space",g),j&&ue.set("spaceFloor",j),x&&ue.set("drawing","1")),ce==="floor"&&B==="project_config"&&_==="docs"&&ue.set("tab","docs"),(B==="device_list"&&kn==="topology"||B==="connections"&&as==="topology")&&ue.set("tab","topology"),B==="acceptance"&&ko==="history"&&ue.set("tab","history");const Y="#deployment?"+ue;Y!==cs&&Y!==window.location.hash&&(cs&&!w?history.pushState({...history.state,deploymentScopeRoute:Y},"",Y):history.replaceState(history.state,"",Y)),cs=Y}try{aa.tab&&aa.tab.setItem(p,JSON.stringify({previewFloors:Object.fromEntries(oe),directories:Object.fromEntries(X),activeNav:B,projectDrill:ce,activeProjectId:We,activeBuildingId:it,activeFloorId:Ye,projectLocation:le,workScope:K,reviewScope:Vt,markingOrigin:B==="device_marking"&&Zt?.projectOrigin?{...Zt.projectOrigin,userId:i.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function wa(w){if(!w){Te=null;return}const k=Xe.get(w.id);if(k){Te={...k.draft};return}const ue=V.filter(Y=>Y.category==="gateway");Te={deviceId:w.id,gatewayId:w.hardwareBinding?.gatewayId??(w.category==="gateway"?w.id:ue[0]?.id??""),protocol:w.hardwareBinding?.protocol??Yi[0],networkAddress:w.hardwareBinding?.networkAddress??"",portOrChannel:w.hardwareBinding?.portOrChannel??"",modbusUnitId:String(w.hardwareBinding?.modbusUnitId??""),physicalInstalled:w.physicalInstalled}}function Sa(w){return[...U.floors.filter(k=>k.buildingId===w)].sort((k,ue)=>Is(ue.name)-Is(k.name))}function ui(w){if(!w)return"未分配功能区";const k=U.zones.find(Y=>Y.id===w);if(!k)return w;const ue=U.floors.find(Y=>Y.id===k.floorId);return!ue?.name||!k.name.toLowerCase().startsWith(ue.name.toLowerCase())?k.name:k.name.slice(ue.name.length).trimStart()||k.name}function bl(){([...e.querySelectorAll("[data-open-batch-modal]")].find(w=>w.getClientRects().length)??e.querySelector("[data-current-actions], [data-project-building-more], [data-bld-more]"))?.focus()}function ps(){Gt&&(Kn||Oa)?Gt=null:xt()}function xt(){if(!(Cn||Ct.saving)){if(Bt){const w=Bt.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(w)}"]`)?.focus({preventScroll:!0}))}(Kn||Oa)&&Ct.catalogOrigin&&(ge={selector:Ct.catalogOrigin}),Ln&&(qa=[],Io=[],queueMicrotask(bl)),Nt="",In&&(ge={selector:"[data-open-new-proj]"}),In=!1,En=void 0,Ct=Pi(),Kn=!1,ns=!1,Ya=null,Oa=null,os=!1,ci=null,Ln=!1,Lo=null,Yn=null,ss=!1,Kt=null,Co=null,Xn=null,qn=!1,di++,pi=void 0,Bt=null,Qn=!1,Ao="",rs=null,Gt=null}}function hl(){return!!(In||Kn||ns||Oa||os||Ln||Lo||Yn||ss||Kt||Co||qn||Bt||rs||Gt)}function us(){if(B==="connections"||B==="acceptance"){K=Vt=mn(U,Vt,We);return}if(B==="project_config"){if(!We){K={level:"all-projects"},ce="overview";return}const w=Es(U,{level:ce,projectId:We,buildingId:it,floorId:Ye},We);w.level==="floor"?K={level:"floor",projectId:w.projectId,buildingId:w.buildingId,floorId:w.floorId}:w.level==="building"?K={level:"building",projectId:w.projectId,buildingId:w.buildingId}:K=mn(U,void 0,w.projectId)}else K=mn(U,K,We)}function Pa(w){const k=U.floors.find(ze=>ze.id===w);if(!k)return;Ye&&Ye!==k.id&&(Ae?wt.set(Ye,{selectedId:Ae,drawerOpen:dt,drawerTab:at}):wt.delete(Ye)),Ye=k.id,it=k.buildingId;const ue=U.buildings.find(ze=>ze.id===k.buildingId);ue&&(We=ue.projectId,K={level:"floor",projectId:ue.projectId,buildingId:ue.id,floorId:k.id});const Y=wt.get(k.id);Y?(Ae=Y.selectedId,dt=Y.drawerOpen,at=Y.drawerTab):(Ae=null,dt=!1),Et=!1,H=null,Rt=1,Ut=0,La=0}function Mo(){if(B!=="project_config")return;const w=ce==="building"?it:ce==="overview"?We||"all":"",k=e.querySelector("#deployment-content");if(w&&k){Pe.set(w,k.scrollTop);const ue=X.get(ia(K));ue&&(ue.scrollTop=k.scrollTop)}}function yl(w){if(!w&&K.level==="all-projects"){We=it=Ye="",ce="overview";return}const k=Es(U,w,We);We=k.projectId,it=k.buildingId??"",Ye=k.floorId??"",ce=k.level,ge=k.level==="floor"?{selector:"[data-jump-floor-marking]"}:k.level==="building"?{selector:"[data-project-location-current]",scrollTop:Pe.get(it)}:{selector:"[data-project-config-heading]",scrollTop:Pe.get(We)}}async function Pt(){if(re)return;const w=++vt,k=Ye;if(!k){V=[],N=[],A={},P=me(),I=[],he=[];return}let ue=null;const Y=[],ze=(gt,pt)=>{const{status:bt,detail:zt}=Fa(pt);Y.push(bt==="forbidden"?`无权查看${gt}（403）`:`${gt}加载失败：${zt}`)},[Ve,st,Qe,Ge,$t,nt,It,lt]=await Promise.all([t.getFloorDevices(k).catch(gt=>(ue=gt,null)),t.listLightMarkers?t.listLightMarkers(k).catch(gt=>(ze("照明灯点",gt),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(k).catch(gt=>(ze("Mesh 角色",gt),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(k).catch(gt=>(ze("边缘同步",gt),me())):Promise.resolve(me()),t.listDeviceGroups?t.listDeviceGroups(k).catch(gt=>(ze("设备分组",gt),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(k).catch(gt=>(ze("工程资料",gt),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(k).catch(gt=>(ze("全层自检",gt),null)):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(k).catch(gt=>(ze("配置版本",gt),"")):Promise.resolve("")]);if(w!==vt||k!==Ye)return;if(ue!==null){const gt=yr(ue,rn(U,k,!0));V=[],J.delete(k),se[k]=gt,_t(gt.message??"设备列表加载失败")}else V=ja(Ve??[],k,i.scope),J.set(k,V),se[k]={state:"loaded"},Y.length>0&&_t(Y.join("；"));const qe=new Set(V.map(gt=>gt.id));if(N=st.filter(gt=>qe.has(gt.deviceId)&&gt.floorId===k),A=Object.fromEntries(Object.entries(Qe).filter(([gt])=>qe.has(gt))),P=Ge,de[k]=Ge,I=$t.filter(gt=>gt.floorId===k).map(gt=>({...gt,deviceIds:gt.deviceIds.filter(pt=>qe.has(pt))})).filter(gt=>!Ft(i.scope,k)||gt.deviceIds.length>0),he=nt,lt?_e[k]=lt:delete _e[k],It?ft[k]=It:delete ft[k],Ee.clear(),t.getDeviceParams){const gt=t.getDeviceParams.bind(t);await Promise.all(V.map(async pt=>{try{if(!lt)throw new Error("尚未读到楼层配置版本，请重新读取。");const bt=await gt(pt.id);if(!nu(bt))throw new Error("参数响应格式无效");w===vt&&Ee.set(pt.id,{state:"loaded",values:bt,signature:lt})}catch(bt){w===vt&&Ee.set(pt.id,{state:"error",message:"设备参数读取失败。"+da(bt)})}}))}if(w!==vt||k!==Ye)return;Ae&&!V.some(gt=>gt.id===Ae)&&(Ae=null,dt=!1,ht=!1,Te=null);const ut=V.find(gt=>gt.id===Ae);(!Te||Te.deviceId!==ut?.id)&&wa(ut)}let ms=0,mi=0;async function Mn(){if(re)return;const w=++mi,k=K.level==="all-projects"?U.projects.map(Y=>Y.id):[K.projectId].filter(Boolean),ue=await Promise.allSettled(k.map(Y=>t.listConnections(Y)));w===mi&&(L=[],Z=new Set,ue.forEach((Y,ze)=>{const Ve=k[ze];Y.status==="fulfilled"?L.push(...Y.value.filter(st=>st.projectId===Ve)):Z.add(Ve)}))}async function Qa(){if(re)return;const w=++ms,k=K,ue=Qs(U,k),Y=ue.flatMap(qe=>Sa(qe.id)).filter(qe=>k.level!=="floor"||qe.id===k.floorId),ze=B==="acceptance"||k.level==="floor",Ve=B==="device_groups"&&k.level!=="floor",st=new Map;async function Qe(qe,ut,gt){try{return await gt}catch(pt){const bt=st.get(qe)??[];bt.push(ut+"读取失败。"+da(pt)),st.set(qe,bt);return}}const Ge=await Promise.all(ue.map(async qe=>{const ut=Y.filter(Tt=>Tt.buildingId===qe.id),gt=ut.length?ut.some(Tt=>Ft(i.scope,Tt.id)):Ft(i.scope),[pt,bt,zt]=await Promise.all([Qe(qe.id,"图纸变更",t.listPlanChangeAlerts?.(qe.id)),ze?Qe(qe.id,"本期范围",t.listDeferredFloorIds?.(qe.id)):void 0,ze&&!gt?Qe(qe.id,"交付证据",t.listDeliverySnapshotMeta?.(qe.id)):void 0]);return{alerts:pt,deferred:bt??[],evidence:zt}})),$t=async qe=>{let ut=null;const[gt,pt,bt,zt,Tt,fa]=await Promise.all([t.getFloorDevices(qe.id).catch(en=>(ut=en,null)),ze?Qe(qe.id,"边缘同步",t.getEdgeSyncState?.(qe.id)):void 0,ze?Qe(qe.id,"全层自检",t.getFloorFttRecord?.(qe.id)):void 0,ze&&va(U,i.scope,qe.id)?Qe(qe.id,"交付批次",t.listDeliveryBatches(qe.id)):void 0,ze?Qe(qe.id,"配置版本",t.getFloorCurrentSignature?.(qe.id)):void 0,Ve?Qe(qe.id,"设备分组",t.listDeviceGroups?.(qe.id)):void 0]);return{id:qe.id,devices:gt,deviceError:ut,sync:pt,ftt:bt,deliveries:zt??[],signature:Tt,floorGroups:fa}},nt=[];for(let qe=0;qe<Y.length;qe+=4){if(w!==ms)return;nt.push(...await Promise.all(Y.slice(qe,qe+4).map($t)))}if(w!==ms)return;Ie.clear(),J.clear(),se={},de={},ft={},Ne={},yt=new Set,Se={},_e={};const It=new Map;for(const qe of Ge){Object.assign(Ne,qe.alerts),Object.assign(Se,qe.evidence);for(const ut of qe.deferred)yt.add(ut)}we={};const lt=[];for(const qe of Y){const ut=[...st.get(qe.buildingId)??[],...st.get(qe.id)??[]];ut.length&&(we[qe.id]=ut.join("；"),lt.push(rn(U,qe.id,!0)+"："+we[qe.id]))}for(const qe of nt){if(qe.deviceError!==null||qe.devices===null){const ut=yr(qe.deviceError,rn(U,qe.id,!0));se[qe.id]=ut,lt.push(ut.message??"设备列表加载失败")}else J.set(qe.id,ja(qe.devices,qe.id,i.scope)),se[qe.id]={state:"loaded"};qe.floorGroups&&Ie.set(qe.id,qe.floorGroups.length),qe.sync&&(de[qe.id]=qe.sync),qe.ftt&&(ft[qe.id]=qe.ftt),qe.signature&&(_e[qe.id]=qe.signature);for(const ut of qe.deliveries)ut.floorId===qe.id&&It.set(ut.id,ut)}lt.length>0&&_t(lt.join("；")),ve=[...It.values()].sort((qe,ut)=>ut.frozenAt.localeCompare(qe.frozenAt))}async function Yt(w,k,ue=!1,Y=!1){ra="",un=null;const ze=!!(k||Y||y),Ve=ze?await t.getSession():await t.getSession().catch(()=>null);if(ze&&!Ve)throw Error("当前机构授权尚未同步");if(Ve&&(Ve.userId!==i.userId||Ve.orgId!==i.orgId))throw Error("当前机构或会话已切换，请重新进入项目配置");const st=await t.getSpatialTree();if(qt)return;const Qe=Ua(st,(Ve??i).scope);if(k&&!Qe.projects.some(Ge=>Ge.id===k.id))throw Error("当前授权空间尚未返回新项目");if(ue&&f){const{record:Ge,floors:$t,changed:nt}=f,It=Qe.buildings.find(qe=>qe.id===Ge.id&&qe.projectId===Ge.projectId),lt=It?.updatedAt&&Ge.updatedAt&&Date.parse(It.updatedAt)>Date.parse(Ge.updatedAt);if(!It||$t.some(qe=>!Qe.floors.some(ut=>ut.id===qe&&ut.buildingId===Ge.id))||!lt&&nt.some(qe=>(It[qe]??"")!==(Ge[qe]??"")))throw Error("当前授权空间尚未返回已保存的楼宇资料")}if(Ve&&(i=Ve,(k||w||ue||Y)&&s?.(Ve)),je=st,U=Qe,M(),k?(B="project_config",ce="overview",We=k.id,it=Ye="",K=Vt=ka({level:"project",projectId:k.id}),At=`已创建项目「${k.name}」。`,ge={selector:"[data-space-create-menu]"}):Y&&(We=it=Ye="",K=ka({level:"all-projects"}),B="project_config",ce="overview",At="",ge={selector:U.projects.length?".pacom-path-trigger":"[data-open-new-proj]"}),w?.kind==="project"&&w.fromCatalog){We=it=Ye="",K=ka({level:"all-projects"});const Ge=Ai(ca()),$t=Ge[Math.min(w.index,Ge.length-1)],nt=X.get("all");nt&&(nt.selectedId=$t?.project.id),ge={selector:$t?$s($t.project.id):"[data-open-new-proj]"}}else if(w?.kind==="project")We=U.projects[Math.min(w.index,U.projects.length-1)]?.id??"",ge={selector:We?".pacom-path-trigger":"[data-open-new-proj]"};else if(w?.kind==="building"){const Ge=U.buildings.filter(nt=>nt.projectId===We),$t=Ge[Math.min(w.index,Ge.length-1)];ge={selector:$t?`[data-drill-building="${CSS.escape($t.id)}"]`:"[data-space-create-menu]"}}if(U.projects.length===0)We="",it="",Ye="",ce="overview";else{We&&!U.projects.some(nt=>nt.id===We)&&(We="",ce="overview");const Ge=U.buildings.filter(nt=>nt.projectId===We);Ge.some(nt=>nt.id===it)||(it=Ge[0]?.id??"",ce!=="overview"&&(ce="overview"),Ye=""),(it?Sa(it):[]).some(nt=>nt.id===Ye)||(Ye="",ce==="floor"&&(ce=it?"building":"overview"))}if(us(),await Promise.all([Mn(),Qa()]),await Pt(),w&&(An=void 0),ue&&(y=void 0,f=void 0),k||Y){F=void 0;try{aa.tab.removeItem(Me)}catch{}}Q()}async function fi(){if(!(y==="reading"||qt)){y="reading",Q();try{$?await ji($.projectId):await Yt(void 0,void 0,!0)}catch{if(qt)return;y="retry",Q(),e.querySelector("[data-reload-saved-profile]")?.focus({preventScroll:!0})}}}async function fs(w,k=!1){if(!D){D=!0,F={id:w.id,name:w.name},te="正在读取当前机构的授权项目…";try{aa.tab.setItem(Me,JSON.stringify(F))}catch{}Q();try{await Yt(void 0,k?void 0:w,!1,k)}catch{if(!e.isConnected)return;te=k?"暂时无法读取可访问项目，请重试。":"尚未读到该项目的最新授权清单。"}finally{D=!1,e.isConnected&&F&&(At="",ge={selector:"[data-reload-created]"},Q())}}}async function gi(w){try{await Yt(w)}catch{if(!e.isConnected)return;An=w,ge={selector:"[data-reload-after-deletion]"},Q()}}const $l=w=>{if(!document.body.contains(e)){xs();return}if(!(w.isComposing||w.keyCode===229)&&!((W?.open||e.querySelector(".sp-dialog:modal"))&&w.key==="Escape")){if(w.key==="Escape"){const k=e.querySelector(".dep-action-popover:popover-open");if(k){w.preventDefault(),k.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(k.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&w.preventDefault(),Ct.saving)return;Ja?(Ja=null,Q()):hl()?(ps(),Q()):ya||ha?(ya=!1,ha=null,Q()):fe?(fe=!1,Q(),e.querySelector(".pacom-path-trigger")?.focus()):Et?(Et=!1,Q()):dt&&ql();return}Gp(w,e)}},wl=w=>{if(!document.body.contains(e)){xs();return}const k=w.target;ya&&!k?.closest(".dep-more-wrap")&&(ya=!1,Q()),ha&&!k?.closest(".dep-conn-ops")&&(ha=null,Q()),fe&&!k?.closest('[data-role="global-space-wrap"]')&&(fe=!1,Q())};function gs(){const w=e.querySelector('[data-role="dep-viewport"]');w&&(w.style.transform=`translate(${Ut}px, ${La}px) scale(${Rt})`);const k=e.querySelector('[data-role="dep-zoom-label"]');k&&(k.textContent=`${Math.round(Rt*100)}%`)}let Fn,vi=!1;function _n(w){return w.kind==="connection_probe"?B==="connections"&&po(L,K,i.scope).some(k=>k.id===w.objectId&&k.projectId===w.projectId):w.kind==="floor_test"&&B==="acceptance"?zn(ca()).some(k=>k.id===w.floorId):We===w.projectId&&Ye===w.floorId}async function eo(w,k,ue,Y,ze=!1){if(vi||!ie()||!t.runDeploymentDiagnostic)return;const Ve=w==="connection_probe"?po(L,K,i.scope).find(Ge=>Ge.id===k):void 0;if(w==="connection_probe"&&!Ve)return;const st=Ve?.projectId??U.buildings.find(Ge=>Ge.id===U.floors.find($t=>$t.id===Y)?.buildingId)?.projectId;if(!st||!i.scope.allowedProjectIds.includes(st)||Y&&!i.scope.allowedFloorIds.includes(Y))return;const Qe=ze?Fn?.request:{requestId:crypto.randomUUID(),kind:w,objectId:k,projectId:st,floorId:Y,deviceIds:ue};if(!(!Qe||!_n(Qe))){vi=!0,ze||(Fn=void 0),ra="",At="",Q();try{if(w==="floor_test"&&(!Y||!va(U,i.scope,Y)))throw new Error("全层自检需要完整楼层权限。");if(w==="floor_test"&&Y&&!ze&&(Qe.configSignature=await t.getFloorCurrentSignature?.(Y),!Qe.configSignature))throw new Error("尚未读取楼层配置版本，请重新读取后再自检。");if(qt||!_n(Qe))return;const Ge=ze&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Qe.requestId,Qe):await t.runDeploymentDiagnostic(Qe),$t=Or(Qe,Ge,t.mode);if(_n(Qe)){Fn={request:Qe,receipt:Ge};const It=`${t.mode==="demo"?"演示回执":"设备回执"}：${$t.confirmed} 已确认、${$t.waiting} 待回读、${$t.failed} 失败。`;$t.failed?_t(It):Qt(It)}if(w==="floor_test"&&Y&&$t.total&&$t.confirmed===$t.total&&t.recordFloorFttPass){if(qt||!_n(Qe))return;const nt=Qe.configSignature,It=await t.getFloorCurrentSignature?.(Y);if(!It||!nt)throw new Error("尚未读到本次自检的配置版本，请重新读取后再试。");if(qt||!_n(Qe))return;if(nt!==It)throw new Error("楼层配置已变化，请重新发起全层自检");const lt=await t.recordFloorFttPass(Y,$t.total,{requestId:Qe.requestId,configSignature:nt});(zn(ca()).some(qe=>qe.id===Y)||Ye===Y)&&(ft[Y]=lt)}}catch(Ge){_n(Qe)&&_t(`未取得有效设备回执。${da(Ge)}`)}finally{vi=!1,Q()}}}function Sl(w){eo("device_test",w.id,[w.id],w.floorId)}async function xl(w){const k=J.get(w)??[],ue=bo(ca(),w);if(ue.deferred||ue.blockers.some(Y=>!Y.includes("FTT"))||!k.length||de[w]?.dirty||k.some(Y=>!Y.planPoint||!Y.physicalInstalled||!Y.hardwareBinding||Y.connectivity!=="online")){_t("请先完成本层标记、绑定、现场复核、入网与配置同步。"),Q();return}await eo("floor_test",w,k.map(Y=>Y.id),w)}function Bc(){const w=V.filter(wn),k=[],ue=w.filter(nt=>nt.connectivity==="offline"),Y=w.filter(il),ze=w.filter(nt=>nt.connectivity==="online"),Ve=w.filter(nt=>!nt.planPoint),st=w.filter(nt=>A[nt.id]?.proxy).length,Qe=w.filter(nt=>A[nt.id]?.relay).length,Ge=w.length?Qe/w.length:0;w.length===0?k.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(ue.length>0&&ue.forEach(nt=>k.push({level:"fail",title:`无线节点不可达：${nt.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:nt.id})),Y.length>0&&k.push({level:"warn",title:`尚有 ${Y.length} 台无线节点待绑定入网`,detail:`${Y.map(nt=>nt.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:Y[0]?.id}),ue.length===0&&Y.length===0&&ze.length>0&&k.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${ze.length} 台已绑定无线节点均正常响应心跳。`})),w.length>0&&st<1?k.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):st>0&&k.push({level:"ok",title:`代理节点配置合理（${st} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Ge>.25&&w.length>=4&&k.push({level:"warn",title:`中继比例偏高（${Math.round(Ge*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),Ve.length>0&&k.push({level:"warn",title:`尚有 ${Ve.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),li=k;const $t=k.filter(nt=>nt.level!=="ok").length;Qt(`已完成无线蓝牙 Mesh 网络体检（检测 ${w.length} 台节点，在线 ${ze.length} 台，待处理 ${$t} 项）。`),Q()}function Rc(){const w=ca(),k=Ge=>rn(U,Ge,!0);if(B==="acceptance"){const Ge=zn(w),$t=Ge.length?Ge.some(pt=>Ft(i.scope,pt.id)):Ft(i.scope);if(Ge.some(pt=>we[pt.id])||$t){_t("完整交付清单需要完整楼层权限及已核实的本期范围和交付证据。"),Q();return}const nt=zn(w).filter(pt=>!w.deferredFloorIds.has(pt.id)),It=nt.filter(pt=>se[pt.id]&&se[pt.id].state!=="loaded");if(It.length>0){const pt=It.map(bt=>se[bt.id]?.message??`${k(bt.id)}：设备读取失败`).join("；");_t(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${pt}）。`),Q();return}const lt=[`[楼层部署汇总 - ${rr(w)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...nt.map(pt=>{const bt=bo(w,pt.id),zt=Xr(w,pt.id,bt);return[k(pt.id),bt.deferred?"本期不纳入（暂缓）":"纳入本期",bt.planAlert?"换图待核对":bt.hasPlan?`已就绪(v${pt.plan?.planVersion??1})`:"待传底图",`${bt.placedCount}/${bt.deviceCount}`,`${bt.boundVerifiedCount}/${bt.deviceCount}`,`${bt.onlineCount}/${bt.deviceCount}`,bt.deferred?"本期不纳入":bt.deviceCount===0?"未部署":bt.syncDirty?"待同步":"已同步",bt.deferred?"不适用":bt.deviceCount===0?"未部署":bt.fttRecord?"已通过":"未自检",zt.label,zt.currentVersionTag||"—",bt.blockers.join(" / ")||"无"].map(Ma).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...nt.flatMap(pt=>(J.get(pt.id)??[]).map(bt=>[k(pt.id),bt.name,bt.category,ui(bt.logicalZoneId),bt.planPoint?`${Math.round(bt.planPoint.x*100)}%/${Math.round(bt.planPoint.y*100)}%`:"未标记",bt.hardwareBinding?`${bt.hardwareBinding.protocol} ${bt.hardwareBinding.networkAddress}`:"未绑定",bt.physicalInstalled?"已复核":"待复核",_a(bt.connectivity,!!bt.hardwareBinding).label].map(Ma).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...ve.filter(pt=>nt.some(bt=>bt.id===pt.floorId)).map(pt=>{const bt=hn(w,pt),zt=Se[pt.id],Tt=zt?.signedOffBy?`签收:${zt.signedOffBy}`:zt?.rejectedBy?`退回:${zt.rejectedBy}`:"—";return[pt.versionTag,k(pt.floorId),`${pt.verifiedCount}/${pt.deviceCount}`,bt.actionLabel,bt.validityLabel,bt.latestEffectiveVersion,pt.frozenBy,Tt,pt.frozenAt,pt.note??""].map(Ma).join(",")})],qe=new Blob([`\uFEFF${lt.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),ut=URL.createObjectURL(qe),gt=document.createElement("a");gt.href=ut,gt.download=`pacom-deployment-checklist-${rr(w).replaceAll(" / ","-")}.csv`,gt.click(),URL.revokeObjectURL(ut);return}const ue=B==="device_list"?zr(w):V,Y=(B==="device_list"&&K.level!=="floor"?Object.entries(se):Ye&&se[Ye]?[[Ye,se[Ye]]]:[]).filter(([,Ge])=>Ge.state!=="loaded");if(Y.length>0&&ue.length===0){_t(`当前范围设备列表读取失败或无权查看，无法导出：${Y.map(([,Ge])=>Ge.message).filter(Boolean).join("；")}`),Q();return}const ze=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...ue.map(Ge=>[rn(U,Ge.floorId,!0),Ge.name,Ge.category,ui(Ge.logicalZoneId),Ge.planPoint?`${Math.round(Ge.planPoint.x*100)}%/${Math.round(Ge.planPoint.y*100)}%`:"未标记",Ge.hardwareBinding?`${Ge.hardwareBinding.protocol} ${Ge.hardwareBinding.networkAddress}`:"未绑定",Ge.physicalInstalled?"已复核":"待复核",_a(Ge.connectivity,!!Ge.hardwareBinding).label].map(Ma).join(",")),...Y.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...Y.map(([Ge,$t])=>[k(Ge),$t.state==="forbidden"?"无权查看（403）":"读取失败",$t.message??""].map(Ma).join(","))]:[]],Ve=new Blob([`\uFEFF${ze.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),st=URL.createObjectURL(Ve),Qe=document.createElement("a");Qe.href=st,Qe.download="pacom-device-list.csv",Qe.click(),URL.revokeObjectURL(st),Y.length>0&&(_t(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${Y.map(([Ge])=>k(Ge)).join("、")}`),Q())}async function zc(w){const k=U.buildings.find(Y=>Y.id===w);if(!k||!t.upsertFloor)return 0;if(!ie()||!et(k.id)||k.managedFloorMode!=="whole")throw Error("需拥有完整的楼层清单后才能补齐规划楼层。");const ue=dl(k,Sa(k.id),U.projectSpaces);for(const Y of ue)await t.upsertFloor({buildingId:k.id,kind:Y.kind,level:Y.level,name:Y.name,expectedBuildingPlan:{aboveFloors:k.aboveFloors,belowFloors:k.belowFloors,hasRoof:k.hasRoof}});return ue.length}function Oc(w,k){const ue=hn(ca(),w,k),Y=[`[PACOM Station 单批交付快照 - ${w.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[w.versionTag,ue.actionLabel,ue.validityLabel,ue.latestEffectiveVersion,k.floorName,k.planVersion>0?`v${k.planVersion}`:"无底图",`v${k.edgeSyncVersion}`,`${w.verifiedCount}/${w.deviceCount}`,w.frozenBy,w.frozenAt,k.signedOffBy??"—",k.signedOffAt??"—",k.rejectedBy??"—",k.rejectReason??"—",k.signOffNote??w.note??""].map(Ma).join(","),"","[逐设备核验快照]",...k.snapshotSource==="legacy_missing"?[Ma("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...k.devices.map(Qe=>[Qe.name,Qe.category,Qe.zoneLabel,Qe.placed&&Qe.planX!==void 0&&Qe.planY!==void 0?`${Math.round(Qe.planX*100)}%/${Math.round(Qe.planY*100)}%`:Qe.placed?"已标记":"未标记",Qe.gatewayName??"—",Qe.bound?`${(Qe.protocol??"").toUpperCase()} ${Qe.address??""}`:"未绑定",Qe.portOrChannel??"—",Qe.paramsSummary??"默认参数",Qe.physicalInstalled?"已复核":"待复核",_a(Qe.connectivity,Qe.bound).label].map(Ma).join(","))]],ze=new Blob([`\uFEFF${Y.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),Ve=URL.createObjectURL(ze),st=document.createElement("a");st.href=Ve,st.download=`pacom-snapshot-${w.versionTag}.csv`,st.click(),URL.revokeObjectURL(Ve)}function kl(){return K.level==="all-projects"?Z.size:Number(Z.has(K.projectId))}function Nc(){const w=po(L,K,i.scope).filter(Ws).length,k=kl(),Y=(w?`当前范围有 ${w} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(k?`${k} 个项目的通道未能读取。`:""),ze=(Ve,st,Qe,Ge)=>`
      <button type="button" class="pacom-unified-item" aria-current="${B===Ve}" data-dep-nav="${Ve}" ${Ge&&Qe?`data-info-hint="${o(Ge)}"`:""}>
        ${st?Le(st,16):""}
        <span>${oo[Ve].title}</span>
        ${Qe?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${Qe}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${An||F||y?'inert aria-disabled="true"':""}>
        ${ze("project_config","layers")}
        ${re?"":`<div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${B.startsWith("device_")&&!be}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${be}" aria-controls="dep-device-children" aria-label="${be?"收起":"展开"}设备部署子菜单">${Le("network",16)}${Le("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${be?"":"hidden"}>
            ${ze("device_marking")}
            ${ze("device_list")}
            ${ze("device_groups")}
            ${ze("device_network",void 0,Ye&&K.level==="floor"&&P.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${ze("connections","plug",w?"crit":k?"warn":void 0,Y)}
        ${ze("acceptance","clipboard-check")}`}
      </nav>
    `}function jl(w,k){const ue=w?"楼宇":"项目",Y=w?U.buildings.find(Qe=>Qe.id===it)?.name:U.projects.find(Qe=>Qe.id===We)?.name;if(!Y)return"";const ze=w&&ce==="building"?pp(ca(),it):"";if(!k&&!ze)return'<button type="button" class="catalog-view-record" data-current-read data-current-direct>查看'+ue+"资料</button>";const Ve="current-object-actions",st=o(Y)+"的操作";return'<span class="pd-actions catalog-current-actions"><button type="button" class="pd-more" data-object-menu data-current-actions aria-haspopup="menu" aria-expanded="false" aria-controls="'+Ve+'" aria-label="'+st+'" title="'+ue+'操作"><span class="pd-more-face">'+Le("more-horizontal",16)+'</span></button><span role="menu" popover="manual" tabindex="-1" class="pd-menu" id="'+Ve+'" aria-label="'+st+'"><button type="button" role="menuitem" tabindex="-1" data-current-read>'+Le("eye",16)+"查看"+ue+"资料</button>"+(k?'<button type="button" role="menuitem" tabindex="-1" data-current-edit>'+Le("pencil-line",16)+"编辑"+ue+"</button>":"")+(ze?'<hr role="separator">'+ze:"")+"</span></span>"}let vs=!1;function bi(w){return K.level==="all-projects"||!w.trim()?"请先选择一个项目":w!==K.projectId||w!==We?"当前项目已切换，请重新确认。":B!=="connections"||!ie()||!i.scope.allowedProjectIds.includes(w)?"当前账户无权重启此项目的边缘服务":t.restartEdgeService?vs?"正在提交重启请求":"":"待后端边缘维护接口对接"}function hi(w){if(U.projects.length===0)return"";if(B==="project_config"){if(ce!=="overview")return'<div class="catalog-actions">'+jl(!0,w&&c.updateBuilding&&i.scope.allowedBuildingIds.includes(it))+"</div>";if(K.level!=="all-projects"){const ue=Ss(We),Y=(w&&c.createBuilding?'<button type="button" role="menuitem" data-open-new-bld>'+Le("building-2",16)+"楼宇</button>":"")+(ue?'<button type="button" role="menuitem" data-new-space>'+Le("layers",16)+"空间</button>":"");return'<div class="catalog-actions">'+jl(!1,c.updateProject&&(w||!!i.scope.projectProfileWriteIds?.includes(We)))+(Y?'<button type="button" class="pacom-btn" data-space-create-menu aria-haspopup="menu" aria-expanded="false" aria-controls="sp-create-menu">创建'+Le("chevron-down",14)+'</button><div class="pd-menu" tabindex="-1" role="menu" aria-label="创建" id="sp-create-menu" popover="manual">'+Y+"</div>":"")+"</div>"}const k=Bn(w,c.spatial,"待后端空间建档接口对接");return w?`<button type="button" class="pacom-btn" data-open-new-proj="1" ${k}>${Le("plus",16)}<span>创建项目</span></button>`:""}if(B.startsWith("device_")&&K.level!=="floor"){const k=B==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(B==="device_network")return"";const ue=B==="device_groups",Y=zn(ca()).length?Bn(w,ue?c.deviceGroups:c.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return k+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(ue?"group":"device")+'" '+Y+">"+(ue?"+ 新建分组":"+ 新增设备")+"</button>"}if(B==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Bn(w,c.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(B==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!w||V.length===0?`disabled title="${w?se[Ye]?.state!=="loaded"?o(se[Ye]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Bn(w,c.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(B==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${Bn(w,c.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(B==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${mt.has(Ye)?"disabled":Bn(w&&va(U,i.scope,Ye),c.edgeSync,"待后端边缘同步接口对接")}>${P.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(B==="connections"){const k=bi(We),ue=k?`disabled title="${o(k)}"`:"";return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${ya}" aria-label="更多操作" title="更多操作">${Le("more-horizontal",16)}</button>
          ${ya?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${ue}>
                     ${Le("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${Bn(w,c.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function yi(w){return{floor:w,zones:U.zones.filter(k=>k.floorId===w.id),devices:V.filter(k=>k.floorId===w.id),canWrite:k=>!!t.upsertZone&&ie()&&i.scope.allowedFloorIds.includes(w.id)&&(!Ft(i.scope,w.id)||!!(k&&i.scope.allowedZoneIds?.includes(k)))}}function Il(w){xt(),Gt={title:`删除功能区「${w.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:w.id,revision:w.revision??0}},Q()}function El(w){return!!t.saveFloorManagementBoundary&&ie()&&!Ft(i.scope,w)&&i.scope.allowedFloorIds.includes(w)}function ca(){return{session:i,hasFullSpatialInventory:et(ce==="building"||ce==="floor"?it:void 0,K.level==="all-projects"?void 0:We),hasProjectMap:!!t.projectMap,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:ie(),isDemoMode:t.mode==="demo",caps:c,tree:U,activeNav:B,projectDrill:ce,activeProjectId:We,activeBuildingId:it,activeFloorId:Ye,floorDevices:B==="device_list"&&K.level!=="floor"?[...J.values()].flat():V,buildingDevicesByFloor:J,floorDeviceLoadState:se,floorGateReadErrors:we,lightMarkers:N,meshRoles:A,edgeSync:P,edgeSyncByFloor:de,deviceParams:Ee,groups:I,floorDocs:he,connections:L,unreadConnectionProjects:kl(),buildingDeliveries:ve,deliverySnapshotMetaMap:Se,floorCurrentSignatures:_e,planChangeAlerts:Ne,floorFttRecords:ft,deferredFloorIds:yt,floorListFilter:Ka,floorListSearch:Ea,batchAreaOpen:xe,batchAreaIncludeBelow:pe,batchAreaIncludeRoof:S,floorDetailTab:_,editingZoneId:H,canvasBrush:ye,canvasSearch:ke,canvasNotice:He,deviceFilter:Ze,hudPoolOpen:ct,drawerOpen:dt,drawerTab:at,selectedId:Ae,bindingDraft:Te,bindingDraftVersion:Ae?Xe.get(Ae)?.version:void 0,editingDeviceMeta:ht,placingMode:Et,zoom:Rt,panX:Ut,panY:La,listSearch:xo,inventoryView:kn,groupSearch:fl,selectedGroupId:si,listStatusFilter:ts,listCategoryFilter:ii,topoMode:gl,meshFindings:li,connViewMode:as,connSearch:pn,connStatusFilter:jn,expandedConnId:Ca,selectedTopoConnId:Ca,viewScope:K,connMenuOpenId:ha,copiedEndpointId:ri,connMoreOpen:ya,acceptanceFilter:vl,progressView:ko,batchFttResult:$a,modalError:Nt,returnTrail:Zt,showNewProjectModal:In,registration:En,organizationName:n,showEditProjectModal:Kn,editingProject:Ct.project,showNewBuildingModal:ns,bldFormDraft:Ya,editingBuildingId:Oa,showNewFloorModal:os,floorFormDraft:ci,showBatchModal:Ln,batchDropActive:jo,pendingBatchUploads:qa,batchBusy:Cn,batchCompleted:Io,copyZoneSourceFloorId:Lo,copyTargetFloorIds:Xa,showNewDevModal:ss,groupModal:Kt,connModal:Co,connFormDraft:Xn,showFreezeModal:qn,freezeNoteDraft:pi,writingSnapshot:ls.has(qo),freezeTargetFloorId:qo,snapshotDetailModal:Bt,snapshotRejectOpen:Qn,snapshotRejectReason:Ao,planSwapReviewFloorId:rs,confirmDialog:Gt,lightboxPlan:Ja,sortedBuildingFloors:Sa,getZoneLabel:ui}}const Ll=new Map;let $i;const Hc=Vp(e);function Uc(w){const k=Ct;if(k.deletion&&(to(),w.querySelector("[data-retry-object-inventory]").onclick=()=>{bs()}),En&&w.matches("[data-create-project],[data-save-project]")){Zn=new AbortController;const $t=()=>k===Ct&&!qt&&e.isConnected,nt=()=>$t()&&!k.saving&&(ie()||!!k.project&&!!i.scope.projectProfileWriteIds?.includes(k.project.id)),It=k.project;if(w.matches("[data-save-project]")&&(!It||w.dataset.saveProject!==It.id))return;Op(w,En,!ie()&&It&&i.scope.projectProfileWriteIds?.includes(It.id)?void 0:t.projectMap,It?{kind:"edit",project:It,save:async lt=>{if(!nt()||!t.updateProject||!i.scope.allowedProjectIds.includes(It.id))throw Error("当前账号无法修改此项目。");k.saving=!0;try{await t.updateProject(It.id,lt)}finally{k.saving=!1,$t()&&to()}$t()&&(xt(),At=`已保存项目「${lt.name??It.name}」信息。`,await fi())}}:{kind:"create",save:async lt=>{if(!nt()||!t.createProject)throw Error("当前账号无法创建项目。");k.saving=!0;let qe;try{qe=await t.createProject(lt)}finally{k.saving=!1}$t()&&(xt(),await fs(qe))}},Zn.signal);return}const ue=w.matches("[data-create-bld]"),Y=k.building,ze=()=>ie()&&(ue?!!t.createBuildingWithFloors&&i.scope.allowedProjectIds.includes(w.dataset.createBld??""):!!t.updateBuilding&&!!Y&&i.scope.allowedBuildingIds.includes(Y.id));Zn=new AbortController,mc(w,Zn.signal),ue&&Kp(w);const Ve=w.querySelector("[data-copy-building-address]");Ve&&(Ve.onclick=()=>{!ze()||k.saving||(w.querySelector("[name=bAddress]").value=Ve.dataset.copyBuildingAddress??"",st())});const st=()=>{const $t=w.querySelector('button[type="submit"]'),nt=cu(w,Ya?.imageUrl);Ya=nt;const It=!ue&&Y?br(nt,Y):null,lt=ue?!!nt.name.trim()&&Xs(nt).ok:!!It&&Object.keys(It).length>0,qe=w.querySelector("[data-plan-impact]"),ut=It&&Y?ad(Y,It,U.floors,et(Y.id)):"";qe&&(qe.textContent=ut,qe.hidden=!ut),$t.disabled=!ze()||k.saving||k.readingImage||!lt||!!ut||w.matches(":invalid")};w.addEventListener("input",st),w.addEventListener("change",st),st(),k.saving&&Qe();function Qe(){w.setAttribute("aria-busy","true"),w.querySelectorAll("input,button,select,textarea").forEach($t=>{$t.disabled=!0})}const Ge=w.querySelector("[data-object-image]");w.querySelector("[data-remove-photo]").onclick=()=>{!ze()||k.saving||(k.imageSequence++,k.readingImage=!1,Ya&&(Ya.imageUrl=""),Q(),e.querySelector('[data-object-image="building"]')?.focus({preventScroll:!0}))},uc(w,()=>!ze()||k.saving,async $t=>{if(!$t||!ze()||k.saving)return;const nt=++k.imageSequence;k.readingImage=!0,Ge.value="",Ge.focus({preventScroll:!0}),Nt="",w.querySelector("[data-object-error]").textContent="",st();try{if(!["image/jpeg","image/png","image/webp"].includes($t.type))throw Error("请选择 JPG、PNG 或 WebP 图片。");const It=await Ps($t,1200,.84);if(k!==Ct||nt!==k.imageSequence||!e.isConnected)return;Ya&&(Ya.imageUrl=It)}catch(It){if(k!==Ct||nt!==k.imageSequence)return;Nt=da(It)}finally{k===Ct&&nt===k.imageSequence&&e.isConnected&&(k.readingImage=!1,Q())}}),w.addEventListener("submit",async $t=>{if($t.preventDefault(),k!==Ct||k.saving||k.readingImage||!ze()||(st(),w.querySelector('button[type="submit"]').disabled||!w.reportValidity()))return;const nt=Ya;k.saving=!0,Qe();let It,lt;try{if(nt&&ue){const qe=Xs(nt);if(!qe.ok||!nt.floorMode)throw new Error("请检查楼层范围。");const ut={projectId:w.dataset.createBld,name:nt.name.trim(),managedFloorMode:nt.floorMode,aboveFloors:qe.aboveFloors,belowFloors:qe.belowFloors,hasRoof:qe.hasRoof,areaSqm:nt.area?Number(nt.area):null,imageUrl:nt.imageUrl,usage:nt.usage.trim()||void 0,address:nt.address.trim()||void 0,description:nt.description.trim()||void 0,floors:qe.floors},gt=JSON.stringify(ut);k.createRequest?.key!==gt&&(k.createRequest={key:gt,id:crypto.randomUUID()});const pt=await t.createBuildingWithFloors({...ut,requestId:k.createRequest.id});if(k!==Ct||!e.isConnected)return;f={record:pt.building,floors:pt.floors.map(zt=>zt.id),changed:[]},Mo(),O=void 0,it=pt.building.id;const bt=pt.floors.length===1?pt.floors[0]:void 0;Ye=bt?.id??"",ce=bt?"floor":"building",_="zones",Ka="all",Ea="",It={selector:"[data-project-location-current]"},lt=bt?`已创建「${pt.building.name}」，请上传 ${bt.name} 底图。`:pt.floors.length?`已创建「${pt.building.name}」及 ${pt.floors.length} 个楼层。`:`已创建「${pt.building.name}」。`}else{const qe=br(nt,Y),ut=await t.updateBuilding(Y.id,qe);if(k!==Ct||!e.isConnected)return;if(ut.projectId!==Y.projectId)throw Error("楼宇保存回执与当前项目不符。");f={record:ut,floors:[],changed:Object.keys(qe)},lt=`已保存楼宇「${nt.name.trim()}」参数。`}}catch(qe){k===Ct&&e.isConnected&&(k.saving=!1,Nt=da(qe),Q());return}k!==Ct||!e.isConnected||(k.saving=!1,xt(),At=lt,It&&(ge=It),await fi())})}function Q(){if(Ns(e,Q)||fe&&Ce.deferWhileComposing(Q)||qt||Ct.saving&&En&&e.querySelector("form.reg-form"))return;ee?.(),ee=void 0,$e?.(),$e=void 0,Ke?.(),Ke=void 0,Be?.(),Be=void 0,W?.open&&W.close(),W?.remove(),W=void 0,is?.(),Zn?.abort();const w=Hc();$i?.(),B!==De&&B.startsWith("device_")&&(be=!0),De=B,B!=="project_config"&&(g=j=""),y||ds(),Dl.close();const k=ca(),{canEdit:ue}=k,Y=i.scope.activeOverrides.find(Tt=>Tt.module==="deployment"&&Tt.status==="active"),ze=Y?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${Y.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${o(Y.approvedBy)} ｜ 到期自动收回：${o(Y.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(Y.reason)}</span>
          </div>
        </div>`:"",Ve=oo[B],st=!!U.projects.length&&K.level!=="floor"&&["device_marking","device_groups","device_network"].includes(B),Qe=B==="device_marking"&&!st,Ge=U.projects.length?Al():"";!y&&B==="project_config"&&ce!=="overview"&&!U.buildings.some(Tt=>Tt.id===it&&Tt.projectId===We)&&(ce="overview");const $t=B==="project_config"&&ce!=="overview"?Wl(Sa(it),oe.get(z()),O):void 0,nt=B==="project_config"&&!!Ge,It=nt?`<div class="catalog-toolbar">${Ge}${ce==="overview"?Jd(X.get(ia(K))?.mode??"cards"):$t?.floor?Hd(ce==="floor"?"plan":$t.mode):""}${hi(ue)}</div>`:Ge,lt=Re?.nav===B&&Re.key===ia(K),qe=Fn?.request,ut=qe&&_n(qe)?Fn:void 0,gt=ut?.request.kind==="connection_probe"?[ut.request.objectId]:ut?.request.deviceIds??[],pt=ut?`<details class="dep-receipts"><summary><span role="heading" aria-level="3">逐对象回执</span>（${ut.receipt.results.length} / ${gt.length}）</summary>
      ${gt.map(Tt=>{const fa=ut.receipt.results.find(Na=>Na.targetId===Tt),en=V.find(Na=>Na.id===Tt)?.name??L.find(Na=>Na.id===Tt)?.name??Tt;return`<p>${o(en)} · ${fa?{queued:"已排队",confirmed:"已确认",failed:"失败"}[fa.status]:"待回读"} ${fa?`<time>${o(fa.recordedAt)}</time> ${o(fa.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",bt=(ra?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${o(ra)}</span>
           ${un?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${un.nav}">${o(un.label)}</button>`:""}
         </div>`:"")+pt,zt=Yn?{dialogs:Np(k,Yn),evidenceDock:""}:Yp(k);if(Wa(e,"deployment",{scrollContext:[B,K,ce,We,it,Ye,kn,as,ko],menu:Nc(),status:!ue&&!i.scope.projectProfileWriteIds?.includes(We)?'<span class="pacom-badge pacom-badge--warning">只读</span>':Y?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"",dock:zt.evidenceDock,dialogs:zt.dialogs,body:`
          ${B==="project_config"&&y?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">${y==="reading"?"已保存，正在读取最新资料…":"已保存，未能读取最新资料。"}</p>
                ${y==="retry"?'<button type="button" class="pacom-btn" data-reload-saved-profile>重新读取</button>':""}</div></section>`:F?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">已创建「${o(F.name)}」，${o(te)}</p>
                <button type="button" class="pacom-btn" data-reload-created ${D?"disabled":""}>重新读取项目</button>
                <button type="button" class="pacom-btn pacom-btn--ghost" data-return-projects ${D?"disabled":""}>返回可访问项目</button></div></section>`:An?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                  <p role="status">${An.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:lt?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title${B==="project_config"?" dep-project-title":""}">${Ve.title}</h2>
                  ${Ge}<p role="status">正在读取所选范围…</p></div></section>`:Qe?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${Ve.title}</h2>
                        ${Zt?`<button type="button" class="dep-return-pill" data-return-trail="1">${Le("arrow-left",14)}<span>返回${o(Zt.label)}</span></button>`:""}
                      </div>
                      ${B==="project_config"&&!U.projects.length?"":`<p class="pacom-unified-subtitle">${Ve.subtitle}</p>`}
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${hi(ue)}
                    </div>
                  </div>
                  ${Ge}
                  ${ze}
                  ${bt}
                  ${su(k)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  <div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title${B==="project_config"?" dep-project-title":""}" ${B==="project_config"?'tabindex="-1" data-project-config-heading':""}>${Ve.title}</h2>
                              ${Zt?`<button type="button" class="dep-return-pill" data-return-trail="1">${Le("arrow-left",14)}<span>返回${o(Zt.label)}</span></button>`:""}
                            </div>
                            ${B==="project_config"&&!U.projects.length?"":`<p class="pacom-unified-subtitle">${Ve.subtitle}</p>`}
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${nt?"":hi(ue)}
                          </div>
                        </div>
                  ${It}
                  ${ze}
                  ${At?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(At)}</span></div>`:""}
                  ${bt}
                  ${st?Hp(k,Ie):B==="project_config"?rp(k,(Tt,fa)=>u.render(Tt,El(Tt.id),fa),Tt=>h.render(yi(Tt)),X.get(ia(K))?.mode,$t):B==="device_list"?iu(k):B==="device_groups"?lu(k):B==="device_network"?ru(k):B==="connections"?Up(k):Wp(k)}
                </div>
              </div>`}
      `}),ce==="building"&&e.querySelector(".catalog-toolbar .pacom-path-trigger")?.setAttribute("data-project-location-current",""),Vc(),w(),ge&&!y&&!lt&&!g){const{selector:Tt,scrollTop:fa}=ge;ge=void 0;const en=e.querySelector("#deployment-content");en&&fa!==void 0&&(en.scrollTop=fa),([...e.querySelectorAll(Tt)].find(tn=>tn.getClientRects().length)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:fa!==void 0})}g&&!y&&!hl()&&Fl()}function wi(w,k){const ue=w==="project"?!!t.deleteProject:!!t.deleteBuilding;Ct.deletion=Yl(w,k,je,i.scope,ue,J,se)}function to(){const w=e.querySelector(".dep-object-danger"),k=Ct.deleteIssue??Ct.deletion?.status();if(!w||!k)return;const ue=w.querySelector("[data-delete-reason]"),Y=w.querySelector("[data-retry-object-inventory]"),ze=w.querySelector("[data-delete-proj], [data-delete-building]");Y===document.activeElement&&k.state!=="retry"&&ue.focus({preventScroll:!0}),Y.hidden=k.state!=="retry",Y.disabled=Ct.saving,ze.disabled=Ct.saving||k.state!=="ready",ue.textContent=k.reason||Ct.deletion.impact}async function bs(){const w=Ct;if(!w.deletion||w.saving||w.deleteIssue&&w.deleteIssue.state!=="retry")return;const k=()=>Ct===w&&e.isConnected;if(w.deleteIssue){const{kind:Y,id:ze}=w.deletion;w.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},to();try{const[Ve,st]=await Promise.all([t.getSession(),t.getSpatialTree()]);if(!k())return;if(!Ve)throw new Error("无权继续删除，请重新登录。");w.deletion=Yl(Y,ze,st,Ve.scope,!0,new Map,{}),w.deleteIssue=void 0}catch(Ve){k()&&Cl(w,Ve);return}}const ue=w.deletion.readMissing(Y=>t.getFloorDevices(Y),k);to(),await ue,k()&&to()}function Cl(w,k){const{status:ue,detail:Y}=Fa(k);w.deleteIssue={state:ue==="forbidden"?"blocked":"retry",reason:Y||"删除未获确认，请重新核查。"},to()}function hs(w,k){const ue=Ct.deletion;if(!ie()||!ue||ue.id!==k||ue.kind!==w)return"无法核实该对象的删除权限。";const Y=Ct.deleteIssue??ue.status();return Y.state==="ready"?"":Y.reason}async function Wc(w){if(Ct.saving)return;const k=Ct,ue=w.kind==="delete_project"||w.kind==="delete_building";if(ue){k.saving=!0;const Y=e.querySelector("[data-confirm-dialog-ok]");Y&&(Y.disabled=!0)}try{if(w.kind==="delete_project"){const Y=U.projects.find(Qe=>Qe.id===w.projectId);if(!Y||!t.deleteProject)throw new Error("当前对象不可删除。");const ze=hs("project",Y.id);if(ze)throw new Error(ze);const Ve=!!k.catalogOrigin,st=Ve?Ai(ca()).findIndex(Qe=>Qe.project.id===Y.id):U.projects.indexOf(Y);if(await t.deleteProject(Y.id),k!==Ct||!e.isConnected)return;k.saving=!1,g=j=b="",xt(),ce="overview",At=`已删除项目「${Y?.name??w.projectId}」。`,await gi({kind:"project",index:st,fromCatalog:Ve})}else if(w.kind==="delete_building"){const Y=U.buildings.find(st=>st.id===w.buildingId);if(!Y||!t.deleteBuilding)throw new Error("当前对象不可删除。");const ze=hs("building",Y.id);if(ze)throw new Error(ze);const Ve=U.buildings.filter(st=>st.projectId===Y.projectId).indexOf(Y);if(await t.deleteBuilding(Y.id),k!==Ct||!e.isConnected)return;k.saving=!1,g=j=b="",xt(),ce="overview",At=`已删除楼宇「${Y?.name??w.buildingId}」。`,await gi({kind:"building",index:Ve})}else if(w.kind==="delete_floor"){const Y=U.floors.find(Ge=>Ge.id===w.floorId),ze=t.deleteFloor?.bind(t),Ve=Ts(w.floorId,U,i.scope,!!ze,J.get(w.floorId),se[w.floorId]);if(Ve||!ze)throw new Error(Ve||"无法删除楼层。");const st=await t.getFloorDevices(w.floorId),Qe=Ts(w.floorId,U,i.scope,!0,st,{state:"loaded"});if(Qe)throw new Error(Qe);if(qt||Ye!==w.floorId)return;await ze(w.floorId),xt(),ce="building",At=`已删除楼层「${Y?.name??w.floorId}」。`,await Yt()}else if(w.kind==="clear_floor_plan"){if(!ie()||!t.upsertFloor||!va(U,i.scope,w.floorId))throw new Error("当前没有整层图纸的修改权限。");const Y=U.floors.find(ze=>ze.id===w.floorId);Y&&await t.upsertFloor?.({id:Y.id,buildingId:Y.buildingId,kind:Y.kind,level:Y.level,name:Y.name,areaSqm:Y.areaSqm,expectedPlanVersion:Y.plan?.planVersion??0,planImageUrl:null}),xt(),At=`已清空「${Y?.name??""}」平面底图。`,await Yt()}else if(w.kind==="delete_zone"){const Y=U.zones.find(ze=>ze.id===w.zoneId);await t.deleteZone?.(w.zoneId,w.revision),Y&&h.removed(Y.floorId,Y.id),H===w.zoneId&&(H=null),ge={selector:"[data-zone-choice]"},xt(),At=`已删除功能区「${Y?.name??""}」。`,await Yt()}else if(w.kind==="delete_doc"){const Y=he.find(ze=>ze.id===w.docId);await t.deleteFloorDoc?.(w.docId),xt(),At=`已移除工程资料「${Y?.name??""}」。`,await Pt(),Q()}else if(w.kind==="delete_device"){const Y=V.find(ze=>ze.id===w.deviceId);await t.deleteDeploymentDevice?.(w.deviceId),Ae===w.deviceId&&(Ae=null,dt=!1,ht=!1,Te=null),xt(),At=`已删除设备「${Y?.name??""}」（关联分组与灯点已同步清理）。`,await Qa(),await Pt(),Q()}else if(w.kind==="delete_group"){const Y=I.find(ze=>ze.id===w.groupId);await t.deleteDeviceGroup?.(w.groupId),xt(),At=`已删除设备分组「${Y?.name??""}」。`,await Pt(),Q()}else if(w.kind==="delete_connection"){const Y=L.find(ze=>ze.id===w.connectionId);await t.deleteConnection?.(w.connectionId),xt(),At=`已删除接入通道「${Y?.name??""}」。`,await Mn(),Q()}else if(w.kind==="restart_edge"){if(vs)return;const Y=bi(w.projectId);if(Y||!t.restartEdgeService)throw new Error(Y||"待后端边缘维护接口对接");vs=!0;const ze=e.querySelector("[data-confirm-dialog-ok]");ze&&(ze.disabled=!0);try{await t.restartEdgeService(w.projectId)}catch(Ve){if(qt||Gt?.action!==w)return;throw Ve}finally{vs=!1,!qt&&B==="connections"&&ya&&Gt?.action!==w&&Q()}if(qt||Gt?.action!==w)return;xt(),At="已提交边缘服务重启请求。",Q()}}catch(Y){if(ue&&k===Ct&&e.isConnected){k.saving=!1,Gt=null,Cl(k,Y),Q(),(e.querySelector("[data-retry-object-inventory]:not([hidden])")??e.querySelector("[data-delete-reason]"))?.focus();return}if(ue)return;xt(),_t(Y),Q()}}let Si="binding";function ql(){if(dt=!1,Et=!1,ht=!1,Q(),!Ae)return;const w=CSS.escape(Ae);(B==="device_list"?e.querySelector(Si==="binding"?`[data-view-binding="${w}"]`:`[data-object-actions="dep-device-${w}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${w}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function Al(){return Ce.render({tree:U,session:i,scope:K,maxGranularity:oo[B].granularity,isOpen:fe,placement:"content",includeProjectSpaces:B==="project_config"})}function Ml(w){Ce.bind(w,{onToggle:()=>{const k=e.querySelector('[data-role="global-space-wrap"]');if(!k)return;fe=!fe;const ue=document.createRange().createContextualFragment(Al()),Y=ue.firstElementChild;k.replaceWith(ue),Ml(Y),Y.querySelector(fe?"[data-global-space-search]":".pacom-path-trigger")?.focus({preventScroll:!0})},onDismiss:()=>{fe=!1},onPick:ys,onProjectSpace:async(k,ue)=>{const Y=U.projectSpaces?.find(ze=>ze.id===k);Y&&((We!==Y.projectId||K.level==="all-projects"||ce!=="overview"&&!Y.relatedBuildingIds.includes(it))&&await ys(ka({level:"project",projectId:Y.projectId})),!qt&&B==="project_config"&&We===Y.projectId&&Dn(k,ue??"",".pacom-path-trigger",!!ue||Y.kind==="outdoor"))}})}async function ys(w){Bt&&xt(),g=j="";const k=mn(U,w,We);if(B==="project_config"&&ia(K)===ia(k))return;O=void 0,ne=!1,At="",ra="",B==="project_config"&&(Mo(),(k.level!=="floor"||k.floorId!==Ye)&&(H=null),(k.level!=="building"&&k.level!=="floor"||k.buildingId!==it)&&(Ka="all",Ea="")),(B==="connections"||B==="acceptance"||k.level==="project"||k.level==="all-projects")&&(Vt=k),B==="connections"&&(Gt?.action.kind==="restart_edge"&&xt(),jn="all",pn="",Ca=null,ha=null),B==="project_config"&&k.level==="all-projects"&&We&&(ge={selector:$s(We),scrollTop:Pe.get("all")}),K=k,We=k.level==="all-projects"?"":k.projectId,k.level==="floor"?(Pa(k.floorId),B==="project_config"&&oe.set(z(),k.floorId)):(it=k.level==="building"?k.buildingId:"",Ye="",Ae=null,dt=!1,Et=!1),B==="project_config"&&(ce=k.level==="floor"||k.level==="building"?k.level:"overview",_="zones"),Zt=null;const ue=Re={nav:B,key:ia(k)};Q();try{await Promise.all([Qa(),Mn(),Pt()])}catch(ze){!qt&&Re===ue&&B===ue.nav&&ia(K)===ue.key&&_t(ze)}if(Re!==ue||(Re=void 0,qt||B!==ue.nav||ia(K)!==ue.key))return;const Y=document.activeElement?.matches("button.pacom-path-trigger")&&e.contains(document.activeElement);Q(),Y&&e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}function $s(w){const k=CSS.escape(w);return`#catalog-panel [data-drill-building="${k}"], #catalog-panel [data-open-project="${k}"]:not([role]), #catalog-panel [data-pin="${k}"]`}function ws(w,k){const ue=U.projects.find(Y=>Y.id===w);!ue||!t.updateProject||!c.updateProject||!i.scope.allowedProjectIds.includes(w)||!ie()&&!i.scope.projectProfileWriteIds?.includes(w)||(xt(),Ct.project=ue,Ct.catalogOrigin=k,En=_i(ue),Kn=!0,ie()&&wi("project",w),Q(),Ct.deletion&&bs())}function xi(w,k){const ue=U.buildings.find(Y=>Y.id===w&&(!We||Y.projectId===We));!ue||!ie()||!i.scope.allowedBuildingIds.includes(w)||!c.updateBuilding||(xt(),Oa=w,Ct.building=ue,Ct.catalogOrigin=k,wi("building",w),Q(),bs())}function Dn(w,k,ue,Y=!1){const ze=location.hash,Ve=!!g;if(!Ve){Mo();const st=e.querySelector("#deployment-content")?.scrollTop;history.replaceState({...history.state,catalogReturn:{path:ze,origin:ue,scrollTop:st}},"")}x=Y,g=w,j=k,E=ue,Fl(),ds(Ve),g&&!Ve&&location.hash!==ze&&history.replaceState({...history.state,catalogProfileParent:ze},"")}function Fl(){Be?.(),Be=void 0;const w=g.startsWith("building:")?U.buildings.find(lt=>lt.id===g.slice(9)):void 0,k=g.startsWith("project:")?g.slice(8):w?.projectId??We,ue=U.projects.find(lt=>lt.id===k);let Y,ze="";if(ue&&(K.level==="all-projects"||ue.id===We)&&B==="project_config")if(g==="project:"+ue.id)ze=op(ue,!!t.projectMap,c.updateProject&&(ie()||!!i.scope.projectProfileWriteIds?.includes(ue.id)),i.orgName);else if(g.startsWith("building:")){const lt=Zl(ca(),ue).find(qe=>g==="building:"+qe.building.id);lt&&(ze=sp(lt.building,ue,lt.floors,lt.partial,lt.editable))}else{const lt=U.projectSpaces?.find(qe=>qe.id===g&&qe.projectId===ue.id&&(!it||ce==="overview"||qe.relatedBuildingIds.includes(it)));lt&&(!j||lt.floors.some(qe=>qe.id===j))&&(Y=lt,ze=lp(lt,ue,j,U.buildings.filter(qe=>qe.projectId===ue.id),ki(ue.id,lt.id,j),!et(void 0,ue.id))+yp(lt,j,ki(ue.id,lt.id,j)))}if(Ke?.(),Ke=void 0,W?.remove(),W=void 0,!ze){g=j="";return}const Ve=document.createElement("dialog");W=Ve,Ve.className="pd-profile",Y&&Ve.classList.add("sp-has-sheet"),Ve.innerHTML=ze;const st=Ve.querySelector("h2");st.id="catalog-profile-title",Ve.setAttribute("aria-labelledby",st.id);let Qe=!1;const Ge=(lt=!0)=>{if(Qe)return;const qe=history.state?.catalogProfileParent;if(lt&&typeof qe=="string"&&qe!==location.hash){Qe=!0,history.back();return}Ke?.(),Ke=void 0,Be?.(),Be=void 0,g=j="",Ve.close(),Ve.remove(),W=void 0;const ut=new URL(window.location.href),gt=new URLSearchParams(ut.hash.split("?")[1]);gt.delete("space"),gt.delete("spaceFloor"),gt.delete("drawing"),ut.hash="deployment?"+gt,history.replaceState(history.state,"",ut),cs=ut.hash,([...e.querySelectorAll(E)].find(pt=>pt.getClientRects().length)??e.querySelector(".pacom-path-trigger"))?.focus({preventScroll:!0})};if(x&&Y&&(j||Y.kind==="outdoor")){const lt=Ko(Y,j||void 0),qe=lt.draft??lt.current;if(qe){e.append(Ve),cc(Ve,qe,()=>Ge(),()=>Dn(g,j,E));return}x=!1}Ve.addEventListener("cancel",lt=>{lt.preventDefault(),Ge()}),Ve.querySelector(".pd-close").onclick=()=>Ge();const $t=Ve.querySelector("[data-open-edit-proj]");$t&&ue&&($t.onclick=()=>{b=g,ws(ue.id)});const nt=Ve.querySelector("[data-profile-edit-building]");if(nt&&(nt.onclick=()=>{b=g,xi(g.slice(9),E||"[data-current-actions]")}),Ve.addEventListener("click",lt=>{const qe=lt.target.closest("[data-show-space]");if(qe&&Dn(qe.dataset.showSpace,qe.dataset.spaceFloor??"",E,qe.hasAttribute("data-open-drawing")),lt.target===Ve){const ut=Ve.getBoundingClientRect();(lt.clientX<ut.left||lt.clientX>ut.right||lt.clientY<ut.top||lt.clientY>ut.bottom)&&Ge()}}),e.append(Ve),Ve.showModal(),Y||(b===g?($t??nt??Ve.querySelector(".pd-close"))?.focus({preventScroll:!0}):Ve.querySelector(".pd-close")?.focus({preventScroll:!0}),b=""),Y&&ue){const lt=Y;Be=Sp(Ve,lt,j,ue,t.projectMap,async qe=>{if(!ki(ue.id,lt.id,j)||!t.changeProjectSpace)throw Error("当前空间不可编辑。");const ut=await t.changeProjectSpace(ue.id,lt.id,lt.revision??0,qe);if(!(qt||We!==ue.id||!Ve.isConnected)){$={id:lt.id,revision:ut,projectId:ue.id};try{await ji(ue.id)}catch{if(qt||!Ve.isConnected)return;y="retry",Q(),e.querySelector("[data-reload-saved-profile]")?.focus({preventScroll:!0})}}},U.buildings.filter(qe=>qe.projectId===ue.id),re?void 0:async qe=>ja(await t.getFloorDevices(qe),qe,i.scope))}const It=Ve.querySelector("[data-recorded-map]");if(!Y){const lt=ip(Ve),qe=It&&ue&&t.projectMap?vp(It,ue,t.projectMap):void 0;Ke=()=>{qe?.(),lt()}}}function _l(w){const k=w.target?.closest("[data-show-space]");if(!k||k.closest("dialog")||B!=="project_config")return;const ue=k.dataset.showSpace,Y=k.dataset.spaceFloor??"",ze='[data-show-space="'+CSS.escape(ue)+'"]';let Ve=ze+(Y?'[data-space-floor="'+CSS.escape(Y)+'"]':"");if(k.closest(".map-spaces"))Ve=".map-spaces "+ze;else if(k.closest(".sp-map-plane"))Ve=".map-drawing-trigger";else if(k.closest(".pd-card,.pd-table")){const st=["space-details-button","pd-title-link","pd-row-name","pd-image-link","space-thumb-button"].find(Qe=>k.classList.contains(Qe));st&&(Ve=ze+"."+st)}Dn(ue,Y,Ve,k.hasAttribute("data-open-drawing"))}function Ss(w){return!!(t.createProjectSpace&&t.changeProjectSpace&&i.scope.allowedProjectIds.includes(w)&&(i.scope.projectSpaceWriteIds?.includes(w)??ie()))}function ki(w,k,ue){const Y=i.scope,ze=Y.editableProjectSpaceIds?.includes(k)??(ie()&&!!Y.allowedProjectSpaceIds?.includes(k)),Ve=!ue||(Y.editableProjectSpaceFloorIds?.includes(ue)??(Y.allowedFloorIds.includes(ue)&&!Ft(Y,ue)));return Ss(w)&&ze&&Ve}async function ji(w,k){const ue=await t.getSession();if(!ue||ue.userId!==i.userId||ue.orgId!==i.orgId)throw Error("当前身份已变更，请重新登录。");const Y=await t.getSpatialTree();if(qt)return;if(We!==w){$=void 0,y=void 0;return}const ze=Ua(Y,ue.scope);if($?.projectId===w){const st=ze.projectSpaces?.find(Qe=>Qe.id===$.id);if(st&&(st.revision??0)<$.revision)throw Error("空间目录尚未返回已保存的版本。");$=void 0,y=void 0}if(k&&!ze.projectSpaces?.some(st=>st.id===k&&st.projectId===w))throw Error("授权清单尚未返回该空间，请重新读取。");const Ve=g&&U.projectSpaces?.some(st=>st.id===g)&&!ze.projectSpaces?.some(st=>st.id===g&&(!j||st.floors.some(Qe=>Qe.id===j))&&(ce==="overview"||st.relatedBuildingIds.includes(it)));if(i=ue,je=Y,U=ze,s?.(ue),Ve){if(history.state?.catalogProfileParent){history.back();return}g=j="",ge={selector:".pacom-path-trigger"},ds(!0)}Q()}function Vc(){const w=e.querySelector("[data-reload-saved-profile]");w&&(w.onclick=()=>void fi());const k=e.querySelector(".catalog-actions");if(k){const d=dc(k);$e=d.dispose;const v=k.querySelector("[data-current-read]"),C=k.querySelector("[data-current-edit]"),R=ce!=="overview",Fe=k.querySelector("[data-current-actions]")?"[data-current-actions]":"[data-current-direct]";v&&(v.onclick=()=>{d.close(),Dn(R?"building:"+it:"project:"+We,"",Fe)}),C&&(C.onclick=()=>{d.close(),R?xi(it,Fe):ws(We,Fe)});const Oe=k.querySelector("[data-new-space]");Oe&&(Oe.onclick=()=>{const Je=U.projects.find(Mt=>Mt.id===We);if(!Je||!Ss(Je.id))return;d.close();const Lt=k.querySelector("[data-space-create-menu]");hp(e,Je,U.buildings.filter(Mt=>Mt.projectId===Je.id),Mt=>{if(qt||We!==Je.id||!Ss(Je.id))throw Error("当前项目不可创建空间。");return t.createProjectSpace(Je.id,Mt)},async Mt=>{await ji(Je.id,Mt),!qt&&We===Je.id&&U.projectSpaces?.some(Wt=>Wt.id===Mt)&&Dn(Mt,"",'[data-show-space="'+CSS.escape(Mt)+'"]')},Lt)})}const ue=e.querySelector("[data-object-directory]");if(ue){const d=ia(K),v=X.get(d)??{mode:"cards",sort:"default"};X.set(d,v);const C=ca(),R=K.level==="all-projects"?void 0:U.projects.find(Je=>Je.id===We),Fe=R?Zl(C,R):Ai(C);G&&q?.path===window.location.hash&&typeof q.origin=="string"&&!g&&(ge={selector:q.origin,scrollTop:q.scrollTop??v.scrollTop}),G&&v.selectedId&&!ge&&(ge={selector:$s(v.selectedId),scrollTop:v.scrollTop});const Oe=v.mode==="map"?ge?.selector:void 0;ee=Ap(e,ue,Fe,v,t.projectMap,{remember:ds,open:Je=>{R&&U.buildings.some(Lt=>Lt.id===Je&&Lt.projectId===R.id)?(ge={selector:"[data-project-location-current]"},ys(ka({level:"building",projectId:R.id,buildingId:Je}))):!R&&U.projects.some(Lt=>Lt.id===Je)&&ys(ka({level:"project",projectId:Je}))},inspect:(Je,Lt)=>Dn((R?"building:":"project:")+Je,"",Lt),edit:R?xi:ws,spaces:R?(U.projectSpaces??[]).filter(Je=>Je.projectId===R.id):void 0,partial:!C.hasFullSpatialInventory,empty:R?`<section class="dep-first-project dep-first-building"><span class="dep-first-icon">${Le("building-2",20)}</span><h3>${C.hasFullSpatialInventory?"尚无楼宇":"暂无可访问的楼宇"}</h3><p>${k?.querySelector("[data-space-create-menu]")?"在上方「创建」菜单中选择要添加的对象。":"请联系机构管理员核对楼宇访问范围。"}</p></section>`:void 0,focusTarget:Oe&&(Oe.startsWith(".map-spaces ")||Oe.includes("[data-pin="))?{selector:Oe,markerId:Oe.includes("[data-pin=")?v.selectedId:void 0}:void 0}),G=!1}for(const d of e.querySelectorAll("[data-building-view]"))d.onclick=()=>{O=d.dataset.buildingView==="list"?"list":"plan",ce==="floor"&&(oe.set(z(),Ye),ce="building",us()),ge={selector:'[data-building-view="'+O+'"]',scrollTop:0},Q()};for(const d of e.querySelectorAll("[data-preview-floor]"))d.onclick=()=>{const v=d.dataset.previewFloor;!v||!U.floors.some(C=>C.id===v&&C.buildingId===it)||(oe.set(z(),v),ge={selector:'[data-preview-floor][aria-pressed="true"]'},Q())};const Y=e.querySelector("[data-return-whole]");Y&&(Y.onclick=()=>Ge("building")),e.querySelector("[data-reload-created]")?.addEventListener("click",()=>{F&&fs(F)}),e.querySelector("[data-return-projects]")?.addEventListener("click",()=>{F&&fs(F,!0)}),e.querySelector("[data-reload-after-deletion]")?.addEventListener("click",d=>{An&&(d.currentTarget.disabled=!0,gi(An))}),e.querySelectorAll(".dep-action-popover").forEach(d=>{d.addEventListener("toggle",()=>{if(!d.matches(":popover-open"))return;const v=e.querySelector(`[popovertarget="${CSS.escape(d.id)}"]`);if(v){if(!CSS.supports("position-area","bottom span-left")){const C=v.getBoundingClientRect();d.style.left=Math.max(8,Math.min(C.right-d.offsetWidth,innerWidth-d.offsetWidth-8))+"px",d.style.top=(C.bottom+d.offsetHeight+8<innerHeight?C.bottom+4:Math.max(8,C.top-d.offsetHeight-4))+"px"}d.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const ze=it,Ve=Ll.get(ze)??{floorZoom:1,detail:!0};if(Ll.set(ze,Ve),$i=Nd(e,Ve),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(Fn){const d=Fn.request;eo(d.kind,d.objectId,d.deviceIds,d.floorId,!0)}}),B==="project_config"&&ce==="floor"){const d=U.floors.find(v=>v.id===Ye&&v.buildingId===it);d&&u.bind(e,d,El(d.id),async v=>{if(!t.saveFloorManagementBoundary||v.floorId!==Ye||B!=="project_config")throw new Error("请返回原楼层后再保存局部部署边界。");const C=await t.saveFloorManagementBoundary(v);return U={...U,floors:U.floors.map(R=>R.id===C.id?C:R)},B==="project_config"&&ce==="floor"&&Ye===C.id&&Q(),C}),d&&h.bind(e,yi(d),{save:v=>{if(!t.upsertZone||B!=="project_config"||ce!=="floor"||Ye!==v.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(v)},saved:v=>{U={...U,zones:U.zones.some(C=>C.id===v.id)?U.zones.map(C=>C.id===v.id?v:C):[...U.zones,v]},B==="project_config"&&ce==="floor"&&Ye===v.floorId&&(Qt(`已保存「${v.name}」的功能区轮廓。`),Q(),e.querySelector("[data-zone-choice]")?.focus())},remove:Il,reload:Yt})}Ml(e);const st=e.querySelector("[data-device-disclosure]");function Qe(d){be=d,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(B.startsWith("device_")&&!d));const v=e.querySelector("#dep-device-children");v&&(v.hidden=!d),st?.setAttribute("aria-expanded",String(d)),st?.setAttribute("aria-label",d?"收起设备部署子菜单":"展开设备部署子菜单")}st?.addEventListener("click",()=>Qe(!be)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{Qe(!0);const d=B.startsWith("device_")?B:"device_marking",v=e.querySelector(`.pacom-unified-rail [data-dep-nav="${d}"]`);d===B?v?.focus():v?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",d=>{xt(),Yn=d.currentTarget.dataset.pickTarget==="group"?"group":"device",Q()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async d=>{d.preventDefault();const v=Yn,C=String(new FormData(d.currentTarget).get("target")??"");if(!v||!ie()||!zn(ca()).some(Fe=>Fe.id===C))return;const R=K;xt(),Pa(C),Zt={nav:B,label:oo[B].title,scope:R,floorId:C},await Pt(),Q(),e.querySelector(v==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(d=>{d.onclick=async()=>{const v=d.dataset.deployFloor,C=K;U.floors.some(R=>R.id===v)&&(Pa(v),Zt={nav:B,label:"楼层列表",scope:C,floorId:v},await Pt(),Q(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(d=>{d.addEventListener("click",async()=>{const v=d.dataset.depNav??"project_config",C=!!d.closest(".pacom-unified-rail"),R=v==="connections"&&C;if(!(B===v&&C&&!R)){if(R&&(Vt=K,jn=po(L,K,i.scope).some(Ws)?"attention":"all",pn="",Ca=null),v.startsWith("device_")&&(be=!0),Mo(),Bt&&xt(),B=v,dt=!1,Et=!1,ya=!1,ha=null,Zt=null,At="",He="",ra="",un=null,v==="project_config"){yl(le),await Yt();return}if((v==="acceptance"||v==="connections")&&(K.level==="all-projects"?Vt=K:(Vt.level==="all-projects"||Vt.projectId!==We)&&(Vt=mn(U,void 0,We)),K=Vt),K.level==="floor"?Pa(K.floorId):(Ye="",it=K.level==="building"?K.buildingId:"",Ae=null),us(),await Promise.all([Qa(),Mn()]),await Pt(),Q(),C){const Fe=R&&jn==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${v}"]`;e.querySelector(Fe)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!Zt)return;const{nav:d,projectOrigin:v,scope:C,deviceId:R,floorId:Fe}=Zt;if(C&&(K=mn(U,C,We),(d==="connections"||d==="acceptance")&&(Vt=K),Ye=K.level==="floor"?K.floorId:"",it=K.level==="floor"||K.level==="building"?K.buildingId:"",K.level!=="all-projects"&&(We=K.projectId),dt=!1,Ae=null),Zt=null,B=d,At="",He="",ra="",d==="project_config"){yl(v),await Yt();return}await Qa(),d==="connections"&&await Mn(),await Pt(),Q(),Fe&&e.querySelector(`[data-deploy-floor="${CSS.escape(Fe)}"], [data-matrix-floor="${CSS.escape(Fe)}"]`)?.focus(),R&&e.querySelector(`[data-open-scoped-device="${CSS.escape(R)}"], [data-topo-jump="${CSS.escape(R)}"], [data-matrix-device="${CSS.escape(R)}"]`)?.focus(),Ae&&e.querySelector(`[data-topo-jump="${CSS.escape(Ae)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{He="",Q()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{O="list",xe=!xe,Q()}),e.querySelectorAll("[data-batch-area-opt]").forEach(d=>{d.addEventListener("change",()=>{d.dataset.batchAreaOpt==="below"&&(pe=d.checked),d.dataset.batchAreaOpt==="roof"&&(S=d.checked),Q()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{xe=!1,Q()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async d=>{d.preventDefault();const v=d.currentTarget,C=v.dataset.applyBatchArea,R=Number(new FormData(v).get("batchStdArea")??0);if(!Number.isFinite(R)||R<=0)return;const Fe=Sa(C).filter(Oe=>Oe.areaSqm?!1:Oe.kind==="above"?!0:Oe.kind==="below"?pe:Oe.kind==="roof"?S:!1);if(Fe.length===0){_t("当前勾选范围内没有空缺面积的楼层。"),Q();return}try{for(const Oe of Fe)await t.upsertFloor?.({id:Oe.id,buildingId:Oe.buildingId,kind:Oe.kind,level:Oe.level,name:Oe.name,areaSqm:R});xe=!1,Qt(`已为 ${Fe.length} 个楼层（${Fe.map(Oe=>Oe.name).slice(0,4).join("、")}${Fe.length>4?" 等":""}）批量填入面积 ${R} m²。`),await Yt()}catch(Oe){_t(Oe),Q()}});function Ge(d){d==="building"&&ce==="floor"&&U.floors.some(C=>C.id===Ye&&C.buildingId===it)&&oe.set(z(),Ye);const v=Wl(Sa(it),Ye,O);ge=d==="building"?{selector:v.mode==="list"?`[data-drill-floor-btn="${CSS.escape(Ye)}"]`:ne?".bfp-header [data-drill-floor-btn]":'[data-preview-floor][aria-pressed="true"]',scrollTop:Pe.get(it)}:{selector:$s(it),scrollTop:Pe.get(We)},d==="overview"&&(O=void 0),ce=d,us(),H=null,At="",ra="",un=null,Q()}e.querySelectorAll("[data-proj-drill]").forEach(d=>{d.onclick=()=>Ge(d.dataset.projDrill??"overview")});const $t=async(d,v=!1)=>{U.floors.some(C=>C.id===d&&C.buildingId===it)&&(ce==="building"&&(ne=v),Mo(),oe.set(z(),d),Pa(d),ce="floor",ge={selector:re?"[data-project-location-current]":"[data-rail-pick][aria-pressed=true]"},await Pt(),Q())};e.querySelectorAll("[data-drill-floor]").forEach(d=>{d.addEventListener("click",v=>{if(v.target?.closest("button, label, input, [data-stop-row]"))return;const C=d.dataset.drillFloor;C&&$t(C)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(d=>{d.addEventListener("click",v=>{v.stopPropagation();const C=d.dataset.drillFloorBtn;C&&$t(C,!!d.closest(".bfp-header")).then(()=>{d.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(d=>{d.addEventListener("click",()=>{Ka=d.dataset.floorListFilter??"all",Q()})}),ln(e.querySelector("[data-floor-list-search]"),d=>{Ea=d.currentTarget.value,Q();const v=e.querySelector("[data-floor-list-search]");v&&(v.focus(),v.setSelectionRange(Ea.length,Ea.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(d=>{d.addEventListener("click",()=>{_=d.dataset.floorDetailTab??"zones",Q()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(d=>{d.addEventListener("click",async v=>{v.stopPropagation();const C=d.dataset.jumpFloorMarking,R=U.floors.find(Fe=>Fe.id===C&&Fe.buildingId===it);R&&(Zt={nav:"project_config",label:`${R.name} 配置`,projectOrigin:{level:"floor",projectId:We,buildingId:it,floorId:R.id}},Pa(R.id),B="device_marking",await Pt(),Q())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async d=>{const v=d.currentTarget.dataset.jumpFloorConfig;v&&Pa(v),B="project_config",ce=v?"floor":"overview",Zt=null,await Pt(),Q()}),e.querySelectorAll("dialog").forEach(d=>{d.addEventListener("cancel",v=>{v.target===d&&(v.preventDefault(),!Ct.saving&&(Ja?Ja=null:ps(),Q()))})}),e.querySelectorAll("[data-close-modals]").forEach(d=>{d.addEventListener("click",()=>{Ct.saving||(ps(),Q())})}),e.querySelectorAll("[data-modal-scrim]").forEach(d=>{d.addEventListener("click",v=>{v.target===d&&!Ct.saving&&(ps(),Q())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{Gt&&Wc(Gt.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(d=>{d.addEventListener("click",()=>{xt(),In=!0,En=_i(),d.focus({preventScroll:!0}),Q()})});const nt=We;e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{We===nt&&ws(nt)}),e.querySelectorAll("[data-open-new-bld]").forEach(d=>{d.addEventListener("click",()=>{We!==nt||!ie()||!c.createBuilding||!U.projects.some(v=>v.id===nt)||(xt(),ns=!0,Q())})}),e.querySelectorAll("[data-edit-building]").forEach(d=>{d.addEventListener("click",v=>{v.stopPropagation(),xt(),Oa=d.dataset.editBuilding??null,Ct.building=U.buildings.find(C=>C.id===Oa),Oa&&wi("building",Oa),d.focus({preventScroll:!0}),Q(),bs()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{xt(),os=!0,Q()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{const d=Sa(it),v=d.length?d.some(C=>Ft(i.scope,C.id)):Ft(i.scope);!c.spatial||!ie()||v||(xt(),Ln=!0,Q())}),e.querySelectorAll("[data-open-new-dev]").forEach(d=>{d.addEventListener("click",()=>{xt(),ss=!0,Q()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{xt(),Kt={mode:"create",track:"mesh_auto",draftName:"",draftType:Xi.mesh_auto[0],draftMemberIds:[]},Q()}),e.querySelectorAll("[data-edit-group]").forEach(d=>{d.addEventListener("click",()=>{const v=I.find(C=>C.id===d.dataset.editGroup);v&&(xt(),Kt={mode:"edit",groupId:v.id,track:v.track,draftName:v.name,draftType:v.groupType,draftMemberIds:[...v.deviceIds]},Q())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",d=>{Kt&&(Kt.draftName=d.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",d=>{Kt&&(Kt.draftType=d.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(d=>{d.addEventListener("change",()=>{if(!Kt)return;const v=new Set(Kt.draftMemberIds);d.checked?v.add(d.value):v.delete(d.value),Kt.draftMemberIds=Array.from(v),Nt="",Q()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",d=>{if(!Kt)return;const v=d.currentTarget.value??"mesh_auto",C=Xi[v],R=C.includes(Kt.draftType)?Kt.draftType:C[0],Fe=new Set((v==="mesh_auto"?V.filter(wn):V).map(Oe=>Oe.id));Kt={...Kt,track:v,draftType:R,draftMemberIds:Kt.draftMemberIds.filter(Oe=>Fe.has(Oe))},Q()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{xt(),ya=!1,ha=null,Co={mode:"create"};const d=K;Xn={projectId:d.level==="all-projects"?"":d.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:d.level==="building"||d.level==="floor"?d.buildingId:"",floorId:d.level==="floor"?d.floorId:""},Q()}),e.querySelectorAll("[data-edit-conn]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.editConn;v&&(xt(),ha=null,Co={mode:"edit",connectionId:v},Q())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.openFreezeFloor??"";xt(),qo=v||Ye,qn=!0,Q()})});const It=e.querySelector("form.dep-object-form");It&&Uc(It),e.querySelector("[data-delete-proj]")?.addEventListener("click",d=>{const v=d.currentTarget.dataset.deleteProj,C=U.projects.find(R=>R.id===v);!v||!C||hs("project",v)||(Gt={title:`删除项目「${C.name}」`,body:Ct.deletion.impact,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:v}},Q())}),e.querySelector("[data-delete-building]")?.addEventListener("click",d=>{const v=d.currentTarget.dataset.deleteBuilding,C=U.buildings.find(R=>R.id===v);!v||!C||hs("building",v)||(Gt={title:`删除楼宇「${C.name}」`,body:Ct.deletion.impact,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:v}},Q())}),e.querySelectorAll("[data-fill-missing-floors]").forEach(d=>{d.addEventListener("click",async v=>{v.stopPropagation();const C=d.dataset.fillMissingFloors;if(C)try{const R=await zc(C);Qt(R>0?"已核对并补齐规划楼层。":"当前楼宇楼层已完整。"),await Yt()}catch(R){_t(R),Q()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async d=>{d.preventDefault();const v=d.currentTarget,C=v.dataset.createFloor,R=new FormData(v),Fe=String(R.get("fName")??"").trim().toUpperCase(),Oe=String(R.get("fArea")??"").trim();if(ci={name:Fe,area:Oe},!Fe)return;const Je=so(Fe)??Fe;if(Sa(C).some(ga=>(so(ga.name)??ga.name.toUpperCase())===Je)){Nt=`楼层「${Fe}」已存在，请使用其他名称。`,Q(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const Mt=Is(Fe),Wt=Mt>=999?"roof":Mt<0?"below":"above",Dt=Mt>=999?99:Mt||1;try{const ga=await t.upsertFloor?.({buildingId:C,kind:Wt,level:Dt,name:Fe,areaSqm:Oe?Number(Oe):null});xt(),ga&&(Ye=ga.id),At=`已新增楼层「${Fe}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Yt()}catch(ga){Nt=da(ga),Q()}});const lt=e.querySelector("[data-save-floor]");if(lt&&c.spatial&&ie()){const d=lt.dataset.saveFloor,v=lt.elements.namedItem("fName"),C=lt.elements.namedItem("fArea"),R=l.get(d);R&&(v.value=R.name,C.value=R.area),lt.addEventListener("input",()=>{l.set(d,{name:v.value,area:C.value})})}lt?.addEventListener("submit",async d=>{d.preventDefault();const v=d.currentTarget,C=v.dataset.saveFloor,R=U.floors.find(sa=>sa.id===C);if(!R||!ie()||!t.upsertFloor||!i.scope.allowedFloorIds.includes(C))return;const Fe=l.get(C),Oe=new FormData(v),Je=String(Oe.get("fName")??"").trim()||R.name,Lt=String(Oe.get("fArea")??"").trim(),Mt=so(Je)??Je.toUpperCase();if(Sa(R.buildingId).some(sa=>sa.id!==R.id&&(so(sa.name)??sa.name.toUpperCase())===Mt)){ra=`楼层「${Je}」已存在，请避免重复命名。`,Q();return}const Dt=Is(Je),ga=Dt>=999?"roof":Dt<0?"below":"above",ao=Dt>=999?99:Dt||R.level;try{await t.upsertFloor({id:R.id,buildingId:R.buildingId,kind:ga,level:ao,name:Je,areaSqm:Lt?Number(Lt):null}),l.get(C)===Fe&&l.delete(C),At=`已保存楼层「${Je}」属性。`,await Yt()}catch(sa){_t(sa),Q()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",d=>{const v=d.currentTarget.dataset.deleteFloor,C=U.floors.find(Fe=>Fe.id===v);if(!v||!C)return;const R=Ts(v,U,i.scope,!!t.deleteFloor,J.get(v),se[v]);if(R){_t(R),Q();return}xt(),Gt={title:`删除楼层「${C.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:v}},Q()});async function qe(d,v){const C=U.floors.find(Fe=>Fe.id===d),R=()=>!qt&&t.upsertFloor&&ie()&&it===C?.buildingId&&va(U,i.scope,d);if(!(!C||!R()))try{const Fe=await Ps(v,1800,.84);if(!R())return;await t.upsertFloor({id:C.id,buildingId:C.buildingId,kind:C.kind,level:C.level,name:C.name,areaSqm:C.areaSqm,expectedPlanVersion:C.plan?.planVersion??0,planImageUrl:Fe}),$a?.floorId===C.id&&($a=null),Qt(`已更新「${C.name}」平面底图（${v.name}）。`),await Yt()}catch(Fe){_t(Fe),Q()}}e.querySelectorAll("[data-upload-floor]").forEach(d=>{d.addEventListener("change",()=>{const v=d.dataset.uploadFloor,C=d.files?.[0];v&&C&&qe(v,C)})});const ut=e.querySelector("[data-single-floor-drop]");ut&&ie()&&c.spatial&&(ut.addEventListener("dragover",d=>{d.preventDefault(),ut.classList.add("is-drop-active")}),ut.addEventListener("dragleave",()=>{ut.classList.remove("is-drop-active")}),ut.addEventListener("drop",d=>{d.preventDefault(),ut.classList.remove("is-drop-active");const v=ut.dataset.singleFloorDrop,C=Array.from(d.dataTransfer?.files??[]).find(R=>R.type.startsWith("image/"));v&&C&&qe(v,C)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",d=>{const v=d.currentTarget.dataset.clearFloorPlan,C=U.floors.find(R=>R.id===v);!v||!C||!ie()||!va(U,i.scope,v)||(xt(),Gt={title:`清空「${C.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:v}},Q())}),e.querySelectorAll("[data-open-lightbox]").forEach(d=>{d.addEventListener("click",v=>{v.stopPropagation();const C=d.dataset.lbTitle??"平面底图预览",R=d.dataset.lbSrc??"";R&&(Ja={title:C,imageUrl:R},Q())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{Ja=null,Q()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",d=>{d.target===d.currentTarget&&(Ja=null,Q())});function gt(d,v){if(!d||v.length===0)return;const C=Sa(d),R=new Map;C.forEach(Fe=>{const Oe=so(Fe.name)??Fe.name.toUpperCase();R.set(Oe,R.has(Oe)?null:Fe)}),!Cn&&(qa.push(...v.map(Fe=>{const Oe=so(Fe.name),Je=Oe?R.get(Oe):void 0;return{id:crypto.randomUUID(),file:Fe,matchedFloorId:Je?.id??null,error:Fe.type&&!Fe.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),Nt="",Ln=!0,Q())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",d=>{const v=d.currentTarget;gt(v.dataset.batchUploadFloors??"",Array.from(v.files??[]))});const pt=e.querySelector("[data-batch-dropzone]");pt&&ie()&&c.spatial&&(pt.addEventListener("dragover",d=>{d.preventDefault(),jo||(jo=!0,pt.style.borderColor="var(--pacom-accent-solid)",pt.style.background="var(--pacom-accent-soft)")}),pt.addEventListener("dragleave",()=>{jo=!1,pt.style.borderColor="",pt.style.background=""}),pt.addEventListener("drop",d=>{d.preventDefault(),jo=!1;const v=Array.from(d.dataTransfer?.files??[]);gt(pt.dataset.batchDropzone??"",v)})),e.querySelectorAll("[data-batch-override-floor]").forEach(d=>{d.addEventListener("change",()=>{const v=qa.find(C=>C.id===d.dataset.batchOverrideFloor);v&&(v.matchedFloorId=d.value||null,Q())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{qa=[],Q()}),e.querySelectorAll("[data-remove-batch-file]").forEach(d=>{d.onclick=()=>{Cn||(qa=qa.filter(v=>v.id!==d.dataset.removeBatchFile),Q())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(Cn||!ie()||!t.upsertFloor)return;const d=Sa(it);if(!Nr(qa,d).ready){Nt="请逐张选择不同的目标楼层，或移除不需要的文件。",Q();return}const v=[...qa];Cn=!0,Nt="",Q();for(const C of v){const R=d.find(Fe=>Fe.id===C.matchedFloorId);try{if(!va(U,i.scope,R.id))throw new Error("当前账号无法更换该楼层图纸");const Fe=await Ps(C.file,1800,.84);if(qt||!ie()||it!==R.buildingId||!va(U,i.scope,R.id))throw new Error("楼层范围已变更，请重新选择。");await t.upsertFloor({id:R.id,buildingId:R.buildingId,kind:R.kind,level:R.level,name:R.name,areaSqm:R.areaSqm,expectedPlanVersion:R.plan?.planVersion??0,planImageUrl:Fe}),qa=qa.filter(Oe=>Oe.id!==C.id),Io.push(`${C.file.name} → ${R.name}`),$a?.floorId===R.id&&($a=null)}catch(Fe){C.error=da(Fe)}}Cn=!1,qa.length?Nt="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(At=`已导入 ${Io.length} 张底图：${Io.join("、")}。`,xt()),await Yt(),Ln||bl()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(d=>{d.addEventListener("click",async()=>{const v=Zr.find(R=>R.key===d.dataset.applyZoneTpl),C=U.floors.find(R=>R.id===d.dataset.tplFloor);if(!(!v||!C))try{for(const R of v.items)await t.upsertZone?.({floorId:C.id,name:`${C.name} ${R.suffix}`,category:R.category});At=`已按「${v.label}」模板为 ${C.name} 创建 ${v.items.length} 个功能区。`,await Yt()}catch(R){_t(R),Q()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async d=>{const v=d.currentTarget,C=v.dataset.attachDoc,R=v.files?.[0],Fe=U.floors.find(Je=>Je.id===C);if(!C||!R||!Fe||!t.attachFloorDoc)return;const Oe=R.size>=1024*1024?`${(R.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(R.size/1024))} KB`;try{if(!R.size||R.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");Lc(R.name,R.type);const Je=await rl(R);if(qt||Ye!==C)return;await t.attachFloorDoc({floorId:C,name:R.name,category:Zd(R.name),boundScope:`${Fe.name} ｜ 工程资料`,planVersion:Fe.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:Oe,fileUrl:Je,mimeType:R.type||void 0}),At=`已为 ${Fe.name} 关联文档「${R.name}」。`,await Pt(),Q()}catch(Je){_t(Je),Q()}}),e.querySelectorAll("[data-doc-category]").forEach(d=>{d.addEventListener("change",async()=>{const v=d.dataset.docCategory;if(!(!v||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(v,d.value),At=`已更新资料分类为「${d.value}」。`,await Pt(),Q()}catch(C){_t(C),Q()}})}),e.querySelectorAll("[data-del-doc]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.delDoc,C=he.find(R=>R.id===v);!v||!C||(xt(),Gt={title:`移除工程资料「${C.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:v}},Q())})}),e.querySelectorAll("[data-preview-doc]").forEach(d=>{d.addEventListener("click",async()=>{const v=he.find(R=>R.id===d.dataset.previewDoc);if(!v)return;const C=vt;try{const R=await Cc(t,v);if(qt||C!==vt||Ye!==v.floorId||!he.some(Fe=>Fe.id===v.id))return;R.type.startsWith("image/")&&!v.name.toLowerCase().endsWith(".dwg")?Ja={title:v.name,imageUrl:R.url}:(qc(v.name,R.blob),At="已下载工程附件「"+v.name+"」。")}catch(R){if(qt||C!==vt)return;_t(R)}Q()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async d=>{d.preventDefault();const v=d.currentTarget.dataset.addZone,C=new FormData(d.currentTarget),R=String(C.get("zoneName")??"").trim(),Fe=String(C.get("zoneCat")??"office");if(R)try{await t.upsertZone?.({floorId:v,name:R,category:Fe}),At=`已添加功能区「${R}」。`,await Yt()}catch(Oe){_t(Oe),Q()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(d=>{d.addEventListener("click",()=>{const v=U.floors.find(R=>R.id===Ye),C=U.zones.find(R=>R.id===d.dataset.zoneListDraw&&R.floorId===Ye);!v||!C||!yi(v).canWrite(C.id)||(h.open(v,C),Q(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(d=>{d.addEventListener("click",()=>{H=d.dataset.editZone??null,Q()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{H=null,Q()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async d=>{d.preventDefault();const v=d.currentTarget,C=new FormData(v),R=String(C.get("zName")??"").trim(),Fe=String(C.get("zCat")??"office");if(R)try{await t.upsertZone?.({id:v.dataset.saveEditZone,floorId:v.dataset.zoneFloor,name:R,category:Fe,expectedRevision:U.zones.find(Oe=>Oe.id===v.dataset.saveEditZone)?.revision??0}),H=null,At=`已更新功能区「${R}」。`,await Yt()}catch(Oe){_t(Oe),Q()}}),e.querySelectorAll("[data-del-zone]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.delZone,C=U.zones.find(R=>R.id===v);C&&Il(C)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.openCopyZones??null;xt(),Lo=v,Xa=new Set,Q()})}),e.querySelectorAll("[data-copy-preset]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.copyPreset,C=Sa(it).filter(R=>R.id!==Lo);v==="empty"?Xa=new Set(C.filter(R=>R.kind==="above"&&U.zones.filter(Fe=>Fe.floorId===R.id).length===0).map(R=>R.id)):v==="above"?Xa=new Set(C.filter(R=>R.kind==="above").map(R=>R.id)):Xa.clear(),Q()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(d=>{d.addEventListener("change",()=>{const v=d.dataset.copyTargetFloor;v&&(d.checked?Xa.add(v):Xa.delete(v),Q())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async d=>{const v=d.currentTarget.dataset.confirmCopyZones,C=Array.from(Xa);if(!(!v||C.length===0))try{const R=await t.copyZonesToFloors?.(v,C)??0;xt(),Xa.clear(),At=`已将当前层功能区复用至 ${C.length} 个目标楼层（共新增 ${R} 个功能区）。`,await Yt()}catch(R){_t(R),Q()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(d=>{d.addEventListener("click",async()=>{const v=d.dataset.scrubberFloor;v&&(Pa(v),await Pt(),Q(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{ct=!0,Q(),e.querySelector("[data-dep-canvas-search]")?.focus()});const bt=e.querySelector("[data-dep-canvas-search]");bt?.addEventListener("focus",()=>{ct||(ct=!0,Q(),e.querySelector("[data-dep-canvas-search]")?.focus())}),ln(bt,d=>{ke=d.currentTarget.value,ct=!0,Q();const v=e.querySelector("[data-dep-canvas-search]");v&&(v.focus(),v.setSelectionRange(ke.length,ke.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{ct=!ct,Q()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{ct=!1,Q();const d=e.querySelector("[data-compact-search]");(d?.getClientRects().length?d:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(d=>{d.addEventListener("click",()=>{Ze=d.dataset.devFilter??"all",Q()})}),e.querySelectorAll("[data-brush]").forEach(d=>{d.addEventListener("click",()=>{ye=d.dataset.brush??"device",Q()})}),e.querySelectorAll("[data-dep-zoom]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.depZoom;v==="in"?Rt=Math.min(2.6,Number((Rt+.2).toFixed(2))):v==="out"?Rt=Math.max(.6,Number((Rt-.2).toFixed(2))):(Rt=1,Ut=0,La=0),gs()})});const zt=e.querySelector('[data-role="dep-stage"]');if(zt&&!Et){let d=!1,v=0,C=0,R=0,Fe=0;zt.addEventListener("pointerdown",Je=>{Je.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(d=!0,v=Je.clientX,C=Je.clientY,R=Ut,Fe=La,zt.classList.add("is-panning"),zt.setPointerCapture?.(Je.pointerId))}),zt.addEventListener("pointermove",Je=>{d&&(Ut=R+(Je.clientX-v),La=Fe+(Je.clientY-C),gs())});const Oe=()=>{d&&(d=!1,zt.classList.remove("is-panning"))};zt.addEventListener("pointerup",Oe),zt.addEventListener("pointercancel",Oe),zt.addEventListener("wheel",Je=>{Je.preventDefault();const Lt=Je.deltaY<0?.12:-.12;Rt=Math.max(.6,Math.min(2.6,Number((Rt+Lt).toFixed(2)))),gs()},{passive:!1}),zt.addEventListener("dblclick",Je=>{Je.target?.closest("button")||(Rt=1,Ut=0,La=0,gs())})}e.querySelectorAll("[data-drag-pin]").forEach(d=>{d.addEventListener("pointerdown",v=>{if(v.button!==0||Et||ye!=="device"||!ie())return;const C=e.querySelector('[data-role="deploy-plan"]');if(!C)return;const R=d.dataset.dragPin,Fe=d.style.left,Oe=d.style.top,Je=v.clientX,Lt=v.clientY;let Mt=!1,Wt=.5,Dt=.5;const ga=Aa=>{const Pn=Math.hypot(Aa.clientX-Je,Aa.clientY-Lt);if(!Mt&&Pn<5)return;Mt=!0,d.classList.add("is-dragging");const no=C.getBoundingClientRect();Wt=Math.max(.02,Math.min(.98,(Aa.clientX-no.left)/no.width)),Dt=Math.max(.02,Math.min(.98,(Aa.clientY-no.top)/no.height)),d.style.left=`${(Wt*100).toFixed(2)}%`,d.style.top=`${(Dt*100).toFixed(2)}%`},ao=()=>{is=void 0,window.removeEventListener("pointermove",ga),window.removeEventListener("pointerup",Tl),window.removeEventListener("pointercancel",sa),d.classList.remove("is-dragging")},sa=()=>{ao(),d.style.left=Fe,d.style.top=Oe};is=sa;const Tl=async()=>{if(ao(),qt||!Mt)return;ot=!0,window.setTimeout(()=>{ot=!1},120);const Aa=V.find(Pn=>Pn.id===R);if(Aa){if(Aa.planPoint&&Math.abs(Aa.planPoint.x-Wt)<.001&&Math.abs(Aa.planPoint.y-Dt)<.001){d.style.left=Fe,d.style.top=Oe;return}try{const Pn=U.floors.find(no=>no.id===Ye)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:Aa.id,floorId:Ye,planVersion:Pn,x:Wt,y:Dt,expectedVersion:Aa.version}),Qt(`已拖拽微调「${Aa.name}」坐标（硬件绑定与物理复核保持不变）。`),await Pt(),Q()}catch(Pn){d.style.left=Fe,d.style.top=Oe,_t(Pn),Q()}}};window.addEventListener("pointermove",ga),window.addEventListener("pointerup",Tl),window.addEventListener("pointercancel",sa)})}),ln(e.querySelector("[data-list-search]"),d=>{xo=d.currentTarget.value,Q();const v=e.querySelector("[data-list-search]");v&&(v.focus(),v.setSelectionRange(xo.length,xo.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",d=>{ts=d.currentTarget.value??"all",Q()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",d=>{ii=d.currentTarget.value??"all",Q()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{xo="",ts="all",ii="all",Q()}),e.querySelectorAll("[data-refresh-dep]").forEach(d=>{d.addEventListener("click",async()=>{await Yt(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.createDeploymentDevice)return;const v=new FormData(d.currentTarget),C=String(v.get("devName")??"").trim(),R=String(v.get("devPreset")??"sensor"),Fe=String(v.get("devZone")??"")||null,Oe=Ki.find(Je=>Je.key===R)??Ki[0];if(!(!C||!Ye))try{const Je=await t.createDeploymentDevice({projectId:We,buildingId:it,floorId:Ye,logicalZoneId:Fe,name:C,category:Oe.category,defaultProxy:Oe.defaultProxy,defaultRelay:Oe.defaultRelay});xt(),Ae=Je.id,dt=!0,at="binding",ht=!1;const Lt=!!U.floors.find(Mt=>Mt.id===Ye)?.plan;Et=B==="device_marking"&&Lt,!Lt&&B==="device_marking"&&(ct=!0),Qt(Et?`已新增「${C}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${C}」（待入网 ｜ 未标记，${Oe.hint}）。`),await Pt(),wa(V.find(Mt=>Mt.id===Je.id)),Q()}catch(Je){Nt=da(Je),Q()}}),e.querySelectorAll("[data-pick-dev]").forEach(d=>{d.addEventListener("click",v=>{if(v.stopPropagation(),ot)return;Ae=d.dataset.pickDev??null,dt=!0,at="binding",ht=!1;const C=V.find(R=>R.id===Ae);wa(C),Q()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(d=>{d.addEventListener("click",v=>{if(v.target?.closest("button"))return;Ae=d.dataset.openDevDrawer??null,dt=!0,at="binding",ht=!1;const C=V.find(R=>R.id===Ae);wa(C),Q()})}),e.querySelectorAll("[data-open-dev-params]").forEach(d=>{d.addEventListener("click",v=>{v.stopPropagation(),Si="more",Ae=d.dataset.openDevParams??null,dt=!0,at="params",ht=!1;const C=V.find(R=>R.id===Ae);wa(C),Q()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(d=>{d.addEventListener("click",async v=>{v.stopPropagation();const C=V.find(R=>R.id===d.dataset.quickVerifyDev);if(!(!C||!C.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:C.id,gatewayId:C.hardwareBinding.gatewayId,protocol:C.hardwareBinding.protocol,networkAddress:C.hardwareBinding.networkAddress,portOrChannel:C.hardwareBinding.portOrChannel,modbusUnitId:C.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:C.version}),At=`已完成「${C.name}」现场物理安装一键复核。`,await Pt(),Ae===C.id&&wa(V.find(R=>R.id===C.id)),Q()}catch(R){_t(R),Q()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(d=>{d.addEventListener("click",()=>{ht=!ht,Q()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.updateDeploymentDevice)return;const v=d.currentTarget,C=v.dataset.saveDevMeta,R=new FormData(v),Fe=String(R.get("editDevName")??"").trim(),Oe=String(R.get("editDevZone")??"")||null;if(Fe)try{await t.updateDeploymentDevice(C,{name:Fe,logicalZoneId:Oe}),ht=!1,At=`已更新设备基础信息「${Fe}」。`,await Pt(),Q()}catch(Je){_t(Je),Q()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",d=>{const v=d.currentTarget.dataset.delDev,C=V.find(R=>R.id===v);!v||!C||(xt(),Gt={title:`删除设备「${C.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:v}},Q())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",d=>{const v=d.currentTarget.dataset.openPlanSwapReview??Ye;xt(),rs=v,Q()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async d=>{const v=d.currentTarget.dataset.clearPlanAlert;if(!(!v||!t.clearPlanChangeAlert))try{const C=Ne[v];if(!C||v!==Ye)return;await t.clearPlanChangeAlert(v,{expectedPlanVersion:C.currentVersion,devices:V.filter(R=>R.floorId===v&&R.planPoint).map(R=>({deviceId:R.id,version:R.version})),lightMarkers:N.filter(R=>R.floorId===v).map(({id:R,x:Fe,y:Oe})=>({id:R,x:Fe,y:Oe}))}),await Pt(),delete Ne[v],xt(),Qt("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),Q()}catch(C){_t(C),Q()}}),e.querySelectorAll("[data-drawer-tab]").forEach(d=>{d.addEventListener("click",()=>{at=d.dataset.drawerTab??"binding",Q()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",ql),e.querySelectorAll("[data-toggle-place]").forEach(d=>{d.addEventListener("click",()=>{B!=="device_marking"?(B="device_marking",Et=!0):Et=!Et,Q()})}),e.querySelectorAll("[data-binding-field]").forEach(d=>{const v=()=>{const C=V.find(Fe=>Fe.id===Ae);if(!C||((!Te||Te.deviceId!==C.id)&&wa(C),!Te))return;const R=d.dataset.bindingField;if(R==="protocol"?Te.protocol=d.value:R==="gatewayId"?Te.gatewayId=d.value:R==="networkAddress"?Te.networkAddress=d.value:R==="portOrChannel"?Te.portOrChannel=d.value:R==="modbusUnitId"&&(Te.modbusUnitId=d.value),R==="protocol"){const Fe=e.querySelector("[data-modbus-unit]");Fe&&(Fe.hidden=!d.value.startsWith("modbus_"))}Xe.set(C.id,{draft:{...Te},version:Xe.get(C.id)?.version??C.version})};d.addEventListener("input",v),d.addEventListener("change",v)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const d=V.find(v=>v.id===Ae);d&&((!Te||Te.deviceId!==d.id)&&wa(d),Te&&(Te.physicalInstalled=!Te.physicalInstalled,Xe.set(d.id,{draft:{...Te},version:Xe.get(d.id)?.version??d.version})),Q())}),e.querySelectorAll("[data-ping-dev]").forEach(d=>{d.addEventListener("click",v=>{v.stopPropagation();const C=V.find(R=>R.id===d.dataset.pingDev);C&&eo("identify",C.id,[C.id],C.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async d=>{if(!t.addLightMarker)return;const v=d.currentTarget.dataset.addLightMarker,C=N.filter(R=>R.deviceId===v).length+1;try{await t.addLightMarker({deviceId:v,floorId:Ye,channel:`回路 ${C}`,label:`照明点位 ${C}`,x:Math.min(.86,.35+C*.1),y:.42}),ye="light_marker",Qt(`已新增「回路 ${C}」可视化灯点。`),await Pt(),Q()}catch(R){_t(R),Q()}}),e.querySelectorAll("[data-del-light-marker]").forEach(d=>{d.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const v=d.dataset.delLightMarker;if(v)try{await t.deleteLightMarker(v),await Pt(),Q()}catch(C){_t(C),Q()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(d=>{d.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const v=d.dataset.meshDev,C=d.dataset.toggleMeshRole,R=A[v]??{proxy:!1,relay:!1,meshUuid:Kr(Ye)};try{await t.updateMeshRole(v,Ye,{[C]:!R[C]}),$a?.floorId===Ye&&($a=null),Qt(`已更新节点 ${C.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await Pt(),Q()}catch(Fe){_t(Fe),Q()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async d=>{if(ot)return;const v=V.find(Oe=>Oe.id===Ae),C=d.currentTarget.getBoundingClientRect(),R=Math.max(.02,Math.min(.98,(d.clientX-C.left)/C.width)),Fe=Math.max(.02,Math.min(.98,(d.clientY-C.top)/C.height));if(Et&&v){try{const Oe=U.floors.find(Je=>Je.id===Ye)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:v.id,floorId:Ye,planVersion:Oe,x:R,y:Fe,expectedVersion:v.version}),Et=!1,Qt(`已更新「${v.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await Pt(),Q()}catch(Oe){_t(Oe),Q()}return}if(ye==="light_marker"&&v?.category==="lighting"&&ie()&&t.addLightMarker){const Oe=N.filter(Je=>Je.deviceId===v.id).length+1;try{await t.addLightMarker({deviceId:v.id,floorId:Ye,channel:`回路 ${Oe}`,label:`灯点 ${Oe}`,x:Number(R.toFixed(4)),y:Number(Fe.toFixed(4))}),Qt(`已为「${v.name}」布置「回路 ${Oe}」可视化灯点。`),await Pt(),Q()}catch(Je){_t(Je),Q()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const d=Ae;d&&(Xe.delete(d),await Pt(),wa(V.find(v=>v.id===d)),Q(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async d=>{d.preventDefault();const v=V.find(Je=>Je.id===Ae);if(!v)return;const C=new FormData(d.currentTarget),R=String(C.get("gatewayId")??"").trim(),Fe=String(C.get("networkAddress")??"").trim(),Oe=String(C.get("portOrChannel")??"").trim();if(v.category!=="gateway"&&!R){ra="请先为本层登记并选择所属上游网关，再保存硬件绑定。",Q();return}if(!Fe){ra="请填写设备网络地址或通信主题后再保存硬件绑定。",Q();return}try{await t.updateDeviceHardwareBinding({deviceId:v.id,gatewayId:v.category==="gateway"?v.id:R,protocol:String(C.get("protocol")),networkAddress:Fe,portOrChannel:Oe,modbusUnitId:String(C.get("protocol")).startsWith("modbus_")&&C.get("modbusUnitId")?Number(C.get("modbusUnitId")):void 0,physicalInstalled:Te?.deviceId===v.id?Te.physicalInstalled:v.physicalInstalled,expectedVersion:Xe.get(v.id)?.version??v.version}),Xe.delete(v.id),ra="",$a?.floorId===Ye&&($a=null),Qt(`已保存「${v.name}」硬件绑定与物理复核状态。`),await Pt(),Ae===v.id&&wa(V.find(Je=>Je.id===v.id)),Q()}catch(Je){_t(Je),Q()}}),e.querySelector("[data-retry-device-params]")?.addEventListener("click",async()=>{await Pt(),Q()});const Tt=e.querySelector("[data-save-dev-params]");if(Tt){const d=Tt.dataset.saveDevParams,v=V.find(Fe=>Fe.id===d),C=Ee.get(d),R=Tt.querySelector("[type=submit]");if(v&&C?.state==="loaded"&&ie()&&t.saveDeviceParams){const Fe=t.saveDeviceParams.bind(t);Tt.addEventListener("input",()=>{R.disabled=tt.has(d)||!vr(Tt,v,C.values)}),Tt.addEventListener("submit",async Oe=>{Oe.preventDefault();const Je=vr(Tt,v,C.values);if(!(!Je||tt.has(d)||!ie()||Ye!==v.floorId||Ee.get(d)!==C)){R.disabled=!0,tt.add(d);try{if(await Fe(d,v.floorId,Je,C.signature),qt||Ye!==v.floorId)return;$a?.floorId===v.floorId&&($a=null),Qt("已保存设备自治参数，请重新同步边缘配置并执行全层自检。"),await Pt()}catch(Lt){!qt&&Ye===v.floorId&&(Ee.set(d,{state:"error",message:"参数未确认保存，请重新读取。"+da(Lt)}),_t(Lt))}finally{tt.delete(d),!qt&&Ye===v.floorId&&Q()}}})}}e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const d=V.find(v=>v.id===Ae);d&&Sl(d)}),e.querySelectorAll("[data-ftt-dev]").forEach(d=>{d.addEventListener("click",v=>{v.stopPropagation();const C=V.find(R=>R.id===d.dataset.fttDev);C&&Sl(C)})}),e.querySelectorAll("[data-batch-ftt]").forEach(d=>{d.addEventListener("click",()=>void xl(Ye))}),e.querySelectorAll("[data-floor-ftt]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.floorFtt;v&&xl(v)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{$a=null,Q()}),e.querySelectorAll("[data-export-inv]").forEach(d=>{d.addEventListener("click",()=>Rc())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Kt)return;const d=V.filter(C=>wn(C)&&(C.category==="lighting"||C.category==="sensor")).map(C=>C.id),v=new Set([...Kt.draftMemberIds,...d]);Kt.draftMemberIds=Array.from(v),Nt="",Q()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.upsertDeviceGroup)return;const v=d.currentTarget,C=v.dataset.saveGroup||void 0,R=new FormData(v),Fe=String(R.get("gName")??"").trim(),Oe=R.get("gTrack")??"mesh_auto",Je=String(R.get("gType")??"灯光联动组"),Lt=Array.from(new Set(R.getAll("gMemberIds").map(Wt=>String(Wt)).filter(Boolean)));if(!Fe)return;const Mt=Lt.map(Wt=>V.find(Dt=>Dt.id===Wt)).filter(Wt=>!!(Wt&&Wt.category!=="gateway"));if(Oe==="mesh_auto"&&Je.includes("灯")&&!Mt.some(Wt=>Wt.category==="lighting")){Nt="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",Q();return}if(Mt.length===0){Nt="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",Q();return}try{await t.upsertDeviceGroup({id:C,track:Oe,groupType:Je,name:Fe,floorId:Ye,includesAdapter:Oe==="mesh_auto",deviceIds:Lt}),xt(),Qt(`${C?"已更新":"已新建"}${Oe==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${Fe}」（${Lt.length} 台成员）。`),await Pt(),Q()}catch(Wt){Nt=da(Wt),Q()}}),e.querySelectorAll("[data-del-group]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.delGroup,C=I.find(R=>R.id===v);!v||!C||(xt(),Gt={title:`删除设备分组「${C.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:v}},Q())})}),e.querySelectorAll("[data-test-group]").forEach(d=>{d.addEventListener("click",()=>{const v=I.find(R=>R.id===d.dataset.testGroup);if(!v)return;const C=V.filter(R=>v.deviceIds.includes(R.id)&&R.category!=="gateway");C.length&&eo("group_test",v.id,C.map(R=>R.id),Ye)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>Bc()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{li=[],Q()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!Ye){_t("当前未选中可同步的楼层或后端同步接口未就绪。"),Q();return}const d=Ye;if(!ie()||!va(U,i.scope,d)||mt.has(d))return;const v=de[d]??P;mt.add(d),Q();try{const C=await t.syncEdgeGateway(d);if(qt)return;de[d]=C;const R=v.dirty||C.version!==v.version;R&&(delete ft[d],$a?.floorId===d&&($a=null)),Ye===d&&(P=C,B==="device_network"&&Qt(R?`已同步边缘基线 v${C.version}，请重新执行全层自检。`:`本层已是最新边缘基线 v${C.version}。`))}catch(C){!qt&&Ye===d&&_t(C,{label:"前往设备标记绑定网关 →",nav:"device_marking"})}finally{mt.delete(d),!qt&&Ye===d&&Q()}}),e.querySelectorAll("[data-topo-mode]").forEach(d=>{d.addEventListener("click",()=>{gl=d.dataset.topoMode??"mesh",Q()})}),e.querySelectorAll("[data-inventory-view]").forEach(d=>{d.onclick=()=>{kn=d.dataset.inventoryView==="topology"?"topology":"list",Q(),e.querySelector(`[data-inventory-view="${kn}"]`)?.focus()}});const fa=e.querySelector("[data-group-search]");ln(fa,d=>{fl=d.currentTarget.value,Q(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(d=>{d.onclick=()=>{si=d.dataset.selectGroup??null,Q(),e.querySelector(`[data-select-group="${CSS.escape(si??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(d=>{d.onclick=()=>{Si="binding",Ae=d.dataset.viewBinding??null,dt=!0,at="binding",wa(V.find(v=>v.id===Ae)),Q()}});async function en(d,v){const C=[...J.values()].flat().find(Oe=>Oe.id===d);if(!C||!i.scope.allowedFloorIds.includes(C.floorId))return;const R=K,Fe=B;B=v,Pa(C.floorId),await Pt(),!(Ye!==C.floorId||!V.some(Oe=>Oe.id===d))&&(Ae=d,dt=!0,at="binding",Zt={nav:Fe,label:oo[Fe].title,scope:R,deviceId:d},wa(C),Q(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(d=>{d.onclick=()=>{en(d.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(d=>{d.addEventListener("click",()=>{if(K.level!=="floor"){en(d.dataset.topoJump,"device_marking");return}Ae=d.dataset.topoJump??null,dt=!0,at="binding",ht=!1,Zt={nav:B,label:oo[B].title},B="device_marking";const v=V.find(C=>C.id===Ae);wa(v),Q()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async d=>{d.currentTarget.disabled=!0,await Mn(),Q(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",d=>{Ca=d.currentTarget.dataset.inspectConnection??null,jn="attention",pn="",Q(),Ca&&e.querySelector(`[data-select-topo-conn="${CSS.escape(Ca)}"],[data-expand-conn="${CSS.escape(Ca)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",d=>{d.stopPropagation(),ya=!ya,ha=null,Q()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(d=>{d.addEventListener("click",v=>{v.stopPropagation();const C=d.dataset.toggleConnRowMenu??null;ha=ha===C?null:C,ya=!1,Q()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(d=>{d.addEventListener("click",()=>{Ca=d.dataset.selectTopoConn??null,Q()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(d=>{d.addEventListener("click",async()=>{const v=d.dataset.connJumpDev??null,C=d.dataset.connJumpFloor??"",R=K;C&&Pa(C),Ae=v,dt=!0,at="binding",Zt={nav:"connections",label:"系统接入",scope:R},B="device_list",await Pt(),wa(V.find(Fe=>Fe.id===v)),Q()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{bi(We)||(ya=!1,xt(),Gt={title:"确认重启边缘服务",body:`重启期间边缘网关通信可能短暂中断。确认重启「${U.projects.find(d=>d.id===We)?.name??We}」的边缘服务吗？`,confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:We}},Q())}),e.querySelectorAll("[data-conn-view]").forEach(d=>{d.addEventListener("click",()=>{as=d.dataset.connView??"list",Q()})}),ln(e.querySelector("[data-conn-search]"),d=>{pn=d.currentTarget.value,Q();const v=e.querySelector("[data-conn-search]");v&&(v.focus(),v.setSelectionRange(pn.length,pn.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",d=>{jn=d.currentTarget.value??"all",Q()}),e.querySelector("[data-conn-project]")?.addEventListener("change",d=>{const v=d.currentTarget.value,C=e.querySelector("[data-save-conn]"),R=new FormData(C);Xn={projectId:v,buildingId:"",floorId:"",name:String(R.get("cName")??""),protocol:String(R.get("cProto")??"bacnet_ip"),endpoint:String(R.get("cEndpoint")??"")},Q(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",d=>{const v=d.currentTarget.value,C=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!C)return;if(!v){C.disabled=!0,C.innerHTML='<option value="">全项目不限楼层</option>';return}C.disabled=!1;const R=Sa(v);C.innerHTML=`<option value="">整栋 / 不限楼层</option>${R.map(Fe=>`<option value="${o(Fe.id)}">${o(Fe.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.upsertConnection)return;const v=d.currentTarget,C=v.dataset.saveConn||void 0,R=new FormData(v),Fe=String(R.get("cName")??"").trim(),Oe=String(R.get("cProto")??"bacnet_ip"),Je=String(R.get("cEndpoint")??"").trim(),Lt=String(R.get("cBuilding")??"").trim(),Mt=String(R.get("cFloor")??"").trim(),Wt=L.find(Dt=>Dt.id===C)?.projectId??String(R.get("cProject")??Xn?.projectId??"");if(Xn={projectId:Wt,name:Fe,buildingId:Lt,floorId:Mt,protocol:Oe,endpoint:Je},!Fe||!Je||!U.projects.some(Dt=>Dt.id===Wt)||Lt&&!U.buildings.some(Dt=>Dt.id===Lt&&Dt.projectId===Wt)||Mt&&!U.floors.some(Dt=>Dt.id===Mt&&Dt.buildingId===Lt)){Nt="请选择有效的项目和服务范围。",Q();return}try{const Dt=await t.upsertConnection({id:C,projectId:Wt,buildingId:Lt,floorId:Mt,name:Fe,protocol:Oe,endpoint:Je});xt(),ra="";const ga=po([Dt],K,i.scope).length>0;if(At=`已保存通道「${Fe}」。${Ds[Dt.status]?.label??""}`,ga)pn="",jn="all",Ca=Dt.id;else{const ao=[U.projects.find(sa=>sa.id===Dt.projectId)?.name,U.buildings.find(sa=>sa.id===Dt.buildingId)?.name,U.floors.find(sa=>sa.id===Dt.floorId)?.name].filter(Boolean).join(" / ");At+=` · 归属 ${ao}，超出当前查看范围。`}await Mn(),Q(),ga&&e.querySelector(`[data-expand-conn="${CSS.escape(Dt.id)}"],[data-select-topo-conn="${CSS.escape(Dt.id)}"]`)?.focus()}catch(Dt){Nt=da(Dt),Q(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.delConn,C=L.find(R=>R.id===v);!v||!C||(xt(),ha=null,Gt={title:`删除接入通道「${C.name}」`,body:`删除后将停止对端点 ${C.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:v}},Q())})}),e.querySelectorAll("[data-expand-conn]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.expandConn??null;Ca=Ca===v?null:v,Q()})}),e.querySelectorAll("[data-ping-conn]").forEach(d=>{d.addEventListener("click",()=>{const v=L.find(C=>C.id===d.dataset.pingConn);v&&eo("connection_probe",v.id,[],v.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(d=>{d.addEventListener("click",async()=>{const v=d.dataset.endpointVal??"",C=d.dataset.copyEndpoint??null;ha=null;try{await navigator.clipboard.writeText(v),ri=C,At=`已复制接入端点：${v}`,Q(),window.setTimeout(()=>{ri=null,Q()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(d=>{d.addEventListener("click",()=>{vl=d.dataset.accFilter??"all",Q()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(d=>{d.addEventListener("click",async()=>{const v=d.dataset.toggleDeferFloor,C=d.dataset.deferNext==="1";if(!(!v||!t.toggleFloorDeferred||!ie()||!va(U,i.scope,v)||rt.has(v))){rt.add(v);try{const R=await t.toggleFloorDeferred(v,C);if(qt)return;if(R.includes(v)!==C)throw new Error("本期范围未确认，请重新读取。");if(C?yt.add(v):yt.delete(v),delete _e[v],await Qa(),qt)return;const Fe=U.floors.find(Oe=>Oe.id===v)?.name??v;At=C?`已将「${Fe}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${Fe}」恢复纳入本期交付范围。`,Q()}catch(R){_t(R),Q()}finally{rt.delete(v)}}})});async function Na(d){const v={batch:d,meta:null};Bt=v,Q();try{if(!va(U,i.scope,d.floorId))throw new Error("完整交付证据需要整层查看权限。");if(!t.getDeliverySnapshotMeta)throw new Error("交付证据接口尚未接入");const C=await t.getDeliverySnapshotMeta(d.id);if(C&&(C.batchId!==d.id||C.floorId!==d.floorId))throw new Error("返回的证据与当前批次或楼层不匹配");v.meta=C??{batchId:d.id,floorId:d.floorId,floorName:U.floors.find(R=>R.id===d.floorId)?.name??d.floorId,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}catch(C){v.error="交付证据读取失败。"+da(C)}!qt&&Bt===v&&Q()}e.querySelectorAll("[data-open-snapshot]").forEach(d=>{d.onclick=()=>{const v=ve.find(C=>C.id===d.dataset.openSnapshot&&i.scope.allowedFloorIds.includes(C.floorId));v&&(xt(),Na(v))}}),e.querySelector("[data-retry-snapshot]")?.addEventListener("click",()=>{Bt&&Na(Bt.batch)}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.signOffDeliveryBatch||!i.scope.canReceiveDelivery)return;const v=d.currentTarget,C=v.dataset.signOffDelivery,R=new FormData(v),Fe=String(R.get("signRecipient")??"").trim(),Oe=String(R.get("signNote")??"").trim();if(!Fe){Nt="请填写接收方签收人姓名与部门后再确认签收。",Q();return}if(Jn.has(C))return;const Je=Bt;Jn.add(C);try{const Lt=Bt?.meta;if(!Lt||Lt.batchId!==C||!Lt.configSignature||!Bt||!hn(ca(),Bt.batch,Lt).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const Mt=await t.signOffDeliveryBatch(C,Fe,Oe,Lt.configSignature);if(Mt.id!==C||Mt.floorId!==Lt.floorId||Mt.versionTag!==Je?.batch.versionTag||Mt.status!=="delivered")throw new Error("尚未收到当前批次的签收确认。");if(await Qa(),qt||Bt!==Je)return;Nt="",Qt(`交付基线 ${Mt.versionTag} 已由「${Fe}」正式签收交付（状态：已交付）。`),await Na(Mt)}catch(Lt){!qt&&Bt===Je&&(Nt=da(Lt),Q())}finally{Jn.delete(C)}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{Qn=!Qn,Nt="",Q(),Qn&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{Qn=!1,Ao="",Nt="",Q()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",d=>{Ao=d.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.rejectDeliveryBatch||!i.scope.canReceiveDelivery)return;const v=d.currentTarget,C=v.dataset.confirmRejectDelivery,R=String(new FormData(v).get("rejectReason")??"").trim();if(Ao=R,!R){Nt="请填写具体退回整改原因后再确认退回。",Q(),e.querySelector("[data-reject-reason-input]")?.focus();return}if(Jn.has(C))return;const Fe=Bt;Jn.add(C);try{if(!Bt?.meta||!hn(ca(),Bt.batch,Bt.meta).canSignOff||Bt.batch.id!==C||Bt.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(v.inert)return;v.inert=!0;const Oe=Bt.batch,Je=Bt.meta?.configSignature;if(!Je)throw new Error("缺少冻结版本，请刷新交付记录。");const Lt=await t.rejectDeliveryBatch(C,R,Je);if(Lt.id!==Oe.id||Lt.floorId!==Oe.floorId||Lt.projectId!==Oe.projectId||Lt.versionTag!==Oe.versionTag||Lt.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(await Qa(),qt||Bt!==Fe)return;xt(),Qt(`基线 ${Lt.versionTag} 已退回整改（原因：${R}）。`),Q()}catch(Oe){!qt&&Bt===Fe&&(Nt=da(Oe),Q())}finally{Jn.delete(C)}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{Bt?.meta&&Oc(Bt.batch,Bt.meta)}),e.querySelectorAll("[data-progress-view]").forEach(d=>d.onclick=()=>{ko=d.dataset.progressView==="history"?"history":"checks",Q(),e.querySelector(`[data-progress-view="${ko}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(d=>{d.addEventListener("click",async()=>{const v=d.dataset.matrixFloor,C=d.dataset.matrixNav??"device_marking",R=d.dataset.matrixOffline==="1",Fe=K;xt(),B=C,v&&Pa(v),Zt={nav:"acceptance",label:"配置进度",scope:Fe,deviceId:d.dataset.matrixDevice,floorId:v},Ae=d.dataset.matrixDevice||null,dt=!!Ae,Ae&&(at="binding"),C==="project_config"&&(ce=v?"floor":"overview"),C==="device_list"&&R&&(ts="offline"),await Pt(),Q()})});const tn=e.querySelector("[data-confirm-freeze]");tn?.querySelector("[name=freezeNote]")?.addEventListener("input",d=>{pi=d.currentTarget.value});async function Pl(d){const v=tn?.dataset.confirmFreeze;if(!tn||!v||!ie()||!va(U,i.scope,v)||ls.has(v))return;const C=di,R=()=>!qt&&C===di&&qn&&v===qo,Fe=String(new FormData(tn).get("freezeNote")??"").trim();ls.add(v),tn.querySelectorAll("[type=submit],[data-submit-stage-snapshot]").forEach(Oe=>{Oe.disabled=!0});try{let Oe;if(d){if(!t.saveDeliveryStageSnapshot)throw new Error("阶段留档服务不可用。");Oe=await t.saveDeliveryStageSnapshot(v,Fe||"阶段性施工留档")}else{const Je=_e[v];if(!Je||!bo(ca(),v).readyForFormalFreeze)throw new Error("当前楼层的版本或验收条件已变化，请重新核对。");Oe=await t.freezeDeliveryBatch(v,Fe||"全层自检通过，正式交付冻结",Je)}if(qt)return;R()&&(xt(),Qt(d?`已保存阶段留档 ${Oe.versionTag}（已核验 ${Oe.verifiedCount}/${Oe.deviceCount} 台，状态：阶段留档）。`:`已生成正式交付冻结基线 ${Oe.versionTag}（核验 ${Oe.verifiedCount}/${Oe.deviceCount}），可在下方记录中执行「去签收」。`)),B==="acceptance"&&!qn&&await Qa()}catch(Oe){R()&&(Nt=da(Oe))}finally{ls.delete(v),!qt&&(!qn||qo===v)&&Q()}}tn?.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",()=>{Pl(!0)}),tn?.addEventListener("submit",d=>{d.preventDefault(),Pl(!1)})}const Dl=ml(e);function xs(){qt||(qt=!0,e.removeEventListener("click",_l),$e?.(),Be?.(),W?.remove(),ee?.(),ee=void 0,Ke?.(),vt+=1,ms+=1,mi+=1,document.removeEventListener("keydown",$l),document.removeEventListener("click",wl),Ct=Pi(),Zn?.abort(),is?.(),$i?.(),Dl.destroy())}try{return e.addEventListener("click",_l),F?await fs(F):await Yt(),document.addEventListener("keydown",$l),document.addEventListener("click",wl),ma&&(ra="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",Q()),xs}catch(w){throw xs(),w}}const $r="pacom.web.home.list-width",wr=400,ro=320,hu=12;function yu(){let e=wr;try{const a=aa.persistent.getItem($r),n=Number(a);Number.isFinite(n)&&n>=ro&&(e=n)}catch{}let t;return{disconnect(){t?.disconnect()},bind(a){t?.disconnect();const n=a.querySelector(".pacom-home-split"),s=n?.querySelector('[role="separator"]');if(!n||!s)return;let l,i=wr,c=e;const u=r=>{c=Math.max(ro,Math.min(i,Math.round(r))),n.style.setProperty("--home-list-width",c+"px"),s.setAttribute("aria-valuenow",String(c)),s.setAttribute("aria-valuetext",c+" 像素")},h=()=>{const r=n.clientWidth;i=Math.max(ro,Math.floor(Math.min(r*.7,r-ro-hu))),s.setAttribute("aria-valuemin",String(ro)),s.setAttribute("aria-valuemax",String(i)),u(l?c:e)};function p(){e=c;try{aa.persistent.setItem($r,String(e))}catch{}}h(),t=new ResizeObserver(h),t.observe(n),s.addEventListener("pointerdown",r=>{r.button!==0||!r.isPrimary||(l={id:r.pointerId,initial:c,offset:r.clientX-n.getBoundingClientRect().left-c},s.setPointerCapture(r.pointerId),s.classList.add("is-dragging"))}),s.addEventListener("pointermove",r=>{r.pointerId===l?.id&&u(r.clientX-n.getBoundingClientRect().left-l.offset)}),s.addEventListener("pointerup",r=>{r.pointerId===l?.id&&(u(r.clientX-n.getBoundingClientRect().left-l.offset),c!==l.initial&&p(),l=void 0,s.classList.remove("is-dragging"))}),s.addEventListener("lostpointercapture",()=>{l=void 0,s.classList.remove("is-dragging"),u(e)}),s.addEventListener("keydown",r=>{if(r.altKey||r.ctrlKey||r.metaKey)return;const m=r.shiftKey?32:16,g={ArrowLeft:c-m,ArrowRight:c+m,Home:ro,End:i};if(!Object.hasOwn(g,r.key))return;r.preventDefault();const j=c;u(g[r.key]),c!==j&&p()})}}}function Sr(e){const t=new URLSearchParams;switch(e.level){case"all-projects":t.set("scope","all");break;case"project":t.set("project",e.projectId);break;case"building":t.set("building",e.buildingId);break;case"floor":t.set("floor",e.floorId);break}return"#home?"+t}function $u(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return a.length>8?`${a.slice(0,7)}…`:a}function Ro(e,t){const a=e.telemetry[t];return!a||a.stale||e.connectivity!=="online"||a.value===null||typeof a.value=="number"&&!Number.isFinite(a.value)?null:a.value}function Ta(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[a,n]=t.split(".");return e.category===a&&!!(n&&e.telemetry[n]?.writable)}function xr(e){const t=$u(e.name);if(e.connectivity==="offline")return`${t} 离线`;const a=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",n=Ro(e,a);return n!==null?`${t} ${n}${e.telemetry[a]?.unit??(a==="dimming"?"%":"°C")}`:t}const kr={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},wu={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},Su=Le("chevron-down",12);function Ue(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function jr(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return t.startsWith("B")?-Math.abs(n):n}async function xu(e,t,a){const n=Ua(await t.getSpatialTree(),a.scope),s=a.scope.canControlDevices,l=a.scope.canManageAlarms,i=Ft(a.scope)?a.scope.allowedZoneIds??[]:null,c=le=>a.scope.allowedFloorIds.includes(le),u=n.floors.filter(le=>c(le.id)),h=i||n.projects.length<=1&&n.buildings.length<=1&&u.length<=1?"floors-only":n.projects.length>1?"multi-project":n.buildings.length>1?"single-project-multi-building":"single-building",p=h!=="floors-only",r=h==="floors-only"&&u.length<=1;let m=dn(),g="devices";const j=yu(),x=So();let E=!1,b="",y="all",$="all";const f=new URLSearchParams(window.location.hash.split("?")[1]??"");f.get("scope")==="all"&&(m={level:"all-projects"});const W=u.find(le=>le.id===f.get("floor")),O=n.buildings.find(le=>le.id===(W?.buildingId??f.get("building"))),ne=n.projects.find(le=>le.id===f.get("project"));ne&&(m={level:"project",projectId:ne.id}),O&&(m={level:"building",projectId:O.projectId,buildingId:O.id}),W&&O&&(m={level:"floor",projectId:O.projectId,buildingId:O.id,floorId:W.id});const oe=f.get("device"),z=f.get("zone");let T=oe,ae=!!oe,B,re=oe||W&&!z?"canvas":"list",ie="control",ce="",K=!1,Ce="today",Re="devices";const X=t.mode==="demo",q=new Set,G=new Set;let ee=[],$e=[],Be=[],Ke=[],fe=null,be=null,De=null,Me=null,F=[],D=0,te="",je=!1,U="",et="",M=!1,V=0;const J=new Map,we=new Map;let se=[],Ie=[];function N(le){const Pe=P(le,ee,se,Ie);$e=Pe.alarms,Be=Pe.orders}const A={devices:new Set,alarms:new Set,orders:new Set};function me(le,Pe){const ge=A[le].size;if(!ge)return String(Pe);const xe=_e(m).length;return ge>=xe?"暂无数据":`${Pe}（已读 ${xe-ge}/${xe} 层）`}function P(le,Pe,ge,xe){return nl(le,a.scope,Pe,ge,xe)}let de=1,Ee=0,mt=0,tt=!1,rt=null,I=!1;function he(le,Pe){const ge=Fa(le);return ge.status==="forbidden"?`当前账号无权查看${Pe}（403）`:`${Pe}加载失败：${ge.detail}`}function L(le,Pe){if(Pe<=1)return{left:50,top:48};if(Pe===2)return le===0?{left:56,top:44}:{left:34,top:60};const ge=Math.min(3,Math.ceil(Math.sqrt(Pe))),xe=Math.ceil(Pe/ge),pe=le%ge,S=Math.floor(le/ge),_=ge===1?50:20+60/(ge-1)*pe,H=xe===1?48:24+52/(xe-1)*S;return{left:Math.round(_),top:Math.round(H)}}function Z(){return n.zones.filter(le=>!(m.level==="floor"&&le.floorId!==m.floorId||Ft(a.scope,le.floorId)&&!(a.scope.allowedZoneIds??[]).includes(le.id)))}function ve(le){return[...n.floors.filter(ge=>ge.buildingId!==le?!1:h==="floors-only"?a.scope.allowedFloorIds.includes(ge.id):!0)].sort((ge,xe)=>jr(xe.name)-jr(ge.name))}function Se(le){const Pe=ve(le),ge=Pe.filter(S=>S.kind==="above").sort((S,_)=>S.level-_.level),xe=ge.find(S=>!!S.plan),pe=ge.find(S=>S.level===1)??ge[0];return xe??pe??Pe.find(S=>!!S.plan)??Pe[0]??null}function _e(le){if(le.level==="floor")return u.filter(Pe=>Pe.id===le.floorId);if(le.level==="building")return ve(le.buildingId).filter(Pe=>c(Pe.id));if(le.level==="project"){const Pe=new Set(n.buildings.filter(ge=>ge.projectId===le.projectId).map(ge=>ge.id));return u.filter(ge=>Pe.has(ge.buildingId))}return u}function Ne(le){if(le.level==="all-projects")return"全部项目";const Pe=n.projects.find(pe=>pe.id===le.projectId);if(le.level==="project")return Pe?.name??"当前项目";const ge=n.buildings.find(pe=>pe.id===le.buildingId);if(le.level==="building")return[Pe?.name,ge?.name].filter(Boolean).join(" ")||"当前楼宇";const xe=n.floors.find(pe=>pe.id===le.floorId);return[Pe?.name,ge?.name,xe?.name].filter(Boolean).join(" ")||"当前楼层"}function ft(le){const Pe=new Set(ve(le).map(ge=>ge.id));return $e.some(ge=>Pe.has(ge.floorId)&&ge.status==="active")}function yt(le){return $e.some(Pe=>Pe.floorId===le&&Pe.status==="active")}function wt(le){const Pe=n.projects[0];if(!Pe)return{level:"all-projects"};let ge=le;if(ge.level==="floor"){const xe=ge.floorId,pe=n.floors.find(_=>_.id===xe&&c(_.id)),S=pe?n.buildings.find(_=>_.id===pe.buildingId):null;pe&&S?ge={level:"floor",projectId:S.projectId,buildingId:S.id,floorId:pe.id}:ge={level:"all-projects"}}else if(ge.level==="building"){const xe=ge.buildingId,pe=n.buildings.find(S=>S.id===xe);pe?ge={level:"building",projectId:pe.projectId,buildingId:pe.id}:ge={level:"all-projects"}}else if(ge.level==="project"){const xe=ge.projectId;n.projects.find(S=>S.id===xe)||(ge={level:"all-projects"})}if(le.level!=="all-projects"&&ge.level==="all-projects"&&n.projects.length===1){const xe=h==="floors-only"?u[0]:void 0;return xe?{level:"floor",projectId:Pe.id,buildingId:xe.buildingId,floorId:xe.id}:{level:"project",projectId:Pe.id}}return ge}async function vt(le,Pe="navigation"){const ge=Pe==="initial";Pe!=="picker"&&(E=!1);const xe=++D;if(n.projects.length===0){m={level:"all-projects"},ka(m),ee=[],$e=[],Be=[],Ke=[],be=null,De=null,Me=null,F=[],We();return}const pe=wt(le),[S,_=""]=window.location.hash.replace(/^#\/?/,"").split("?");if(!ge&&typeof history<"u"&&S==="home"){const H=Sr(m),ye=Sr(pe);if(H!==ye){const ke=new URLSearchParams(_);if(!["scope","project","building","floor"].some(He=>ke.has(He))){for(const[He,Ze]of new URLSearchParams(H.slice(H.indexOf("?")+1)))ke.set(He,Ze);history.replaceState(history.state,"","#home?"+ke)}history.pushState(history.state,"",ye)}}if(b="",y="all",B=void 0,te="",M=!1,tt=!1,fe=null,J.clear(),se=[],Ie=[],U="",et="",Object.values(A).forEach(H=>H.clear()),ee=[],$e=[],Be=[],T=ge?oe:null,ae=!1,je=!0,m=pe,ka(pe),be=null,De=null,Me=null,F=[],Ke=[],ce="",$=ge&&z?z:"all",K=!1,G.clear(),de=1,Ee=0,mt=0,rt&&(rt(),rt=null),We(),m.level==="floor"){const H=m.floorId,[ye,ke,He,Ze]=await Promise.allSettled([t.getFloorDevices(H),t.listAlarms(H),t.listWorkOrders(H),t.listFloorDocs?t.listFloorDocs(H):Promise.resolve([])]);if(I||xe!==D||m.level!=="floor"||m.floorId!==H)return;ye.status==="fulfilled"?(ee=ja(ye.value,H,a.scope),te=H):(ee=[],T=null,ae=!1,A.devices.add(H),be=he(ye.reason,"该楼层设备")),ke.status==="fulfilled"?se=ke.value:($e=[],A.alarms.add(H),De=he(ke.reason,"该楼层告警")),He.status==="fulfilled"?Ie=He.value:(Be=[],A.orders.add(H),Me=he(He.reason,"该楼层工单"));const ct=Ft(a.scope,H);N(H),ct&&ye.status==="rejected"&&(A.alarms.add(H),A.orders.add(H)),Ke=Ze.status==="fulfilled"?Ze.value:[],et=Ze.status==="rejected"?he(Ze.reason,"楼层文档"):"",be||(ee.some(Te=>Te.id===T)?ge&&oe&&(ae=!0,re="canvas"):(T=ee[1]?.id??ee[0]?.id??null,ae=!1));const dt=()=>!I&&xe===D,at={device:0,alarm:0,receipt:0,order:0},Ae=async Te=>{if(!dt())return;const Xe=Te.type==="control.receipt.updated"?"receipt":Te.type==="alarm.changed"?"alarm":Te.type==="telemetry.updated"||Te.type==="device.connectivity"?"device":null;if(!Xe)return;const ht=Te.type==="control.receipt.updated"?J.get(Te.batchId):void 0;if(Xe==="receipt"&&(!ht||ht.complete))return;const Et=ht?++ht.revision:++at[Xe],Rt=()=>dt()&&(ht?ht.revision:at[Xe])===Et;try{if(Te.type==="control.receipt.updated"){const Ut=await t.getControlBatch(Te.batchId);Rt()&&ht&&Ut.batchId===Te.batchId&&oa(Ut,ht)}else if(Xe==="device"){const Ut=await t.getFloorDevices(H);if(!Rt())return;ee=ja(Ut,H,a.scope),te=H,A.devices.delete(H),be=null,ct&&(De||A.alarms.delete(H),Me||A.orders.delete(H)),N(H)}else{const Ut=await t.listAlarms(H);if(!Rt())return;se=Ut,N(H),De=null,(!ct||!be)&&A.alarms.delete(H)}}catch(Ut){if(!Rt())return;Xe==="device"?(ee=[],te="",ae=!1,ct&&($e=[],Be=[],A.alarms.add(H),A.orders.add(H)),A.devices.add(H),be=he(Ut,"该楼层设备")):Xe==="alarm"?(se=[],N(H),A.alarms.add(H),De=he(Ut,"该楼层告警")):U=he(Ut,"控制回执")}Rt()&&jt()};rt=t.subscribeFloorEvents(H,Ae,async()=>{if(!dt())return;tt=!1;const[Te,Xe,ht]=[++at.device,++at.alarm,++at.order],Et=[...J.keys()].map(kn=>na(kn,xe)),[Rt,Ut,La]=await Promise.allSettled([t.getFloorDevices(H),t.listAlarms(H),t.listWorkOrders(H)]);dt()&&(Te===at.device&&(ee=Rt.status==="fulfilled"?ja(Rt.value,H,a.scope):[],te=Rt.status==="fulfilled"?H:"",be=Rt.status==="rejected"?he(Rt.reason,"该楼层设备"):null,be?A.devices.add(H):A.devices.delete(H)),Xe===at.alarm&&(se=Ut.status==="fulfilled"?Ut.value:[],De=Ut.status==="rejected"?he(Ut.reason,"该楼层告警"):null),ht===at.order&&(Ie=La.status==="fulfilled"?La.value:[],Me=La.status==="rejected"?he(La.reason,"该楼层工单"):null),De||ct&&be?A.alarms.add(H):A.alarms.delete(H),Me||ct&&be?A.orders.add(H):A.orders.delete(H),N(H),jt(),await Promise.all(Et))},()=>{dt()&&(tt=!0,jt())})}else{ae=!1;const H=_e(m);if(H.length===0)ee=[],$e=[],Be=[];else{const ye=[],ke=[],He=[],Ze=[];for(let ct=0;ct<H.length;ct+=4){const dt=await Promise.all(H.slice(ct,ct+4).map(async at=>{const[Ae,Te,Xe]=await Promise.allSettled([t.getFloorDevices(at.id),t.listAlarms(at.id),t.listWorkOrders(at.id)]);return{fl:at,dRes:Ae,aRes:Te,wRes:Xe}}));if(xe!==D)return;for(const{fl:at,dRes:Ae,aRes:Te,wRes:Xe}of dt){const Et=[n.buildings.find(Ut=>Ut.id===at.buildingId)?.name??"",at.name].filter(Boolean).join(" ")||at.id,Rt=P(at.id,Ae.status==="fulfilled"?Ae.value:[],Te.status==="fulfilled"?Te.value:[],Xe.status==="fulfilled"?Xe.value:[]);Ft(a.scope,at.id)&&Ae.status==="rejected"&&(A.alarms.add(at.id),A.orders.add(at.id)),Ae.status==="fulfilled"?ye.push(...ja(Ae.value,at.id,a.scope)):(A.devices.add(at.id),Ze.push(`${Et} 设备：${he(Ae.reason,"设备")}`)),Te.status==="fulfilled"?ke.push(...Rt.alarms):(A.alarms.add(at.id),Ze.push(`${Et} 告警：${he(Te.reason,"告警")}`)),Xe.status==="fulfilled"?He.push(...Rt.orders):(A.orders.add(at.id),Ze.push(`${Et} 工单：${he(Xe.reason,"工单")}`))}}if(xe!==D)return;ee=ye,$e=ke,Be=He,F=Ze}}je=!1,We()}function ot(le){return le?n.zones.find(Pe=>Pe.id===le)?.name??le:"未分配逻辑区"}function Jt(){const le=b.trim().toLowerCase();return ee.filter(Pe=>$!=="all"&&Pe.logicalZoneId!==$||y!=="all"&&Pe.category!==y?!1:le?Pe.name.toLowerCase().includes(le)||Pe.id.toLowerCase().includes(le)||ot(Pe.logicalZoneId).toLowerCase().includes(le):!0)}async function na(le,Pe){const ge=J.get(le);if(!ge||ge.complete)return;const xe=++ge.revision,pe=()=>!I&&Pe===D&&ge.revision===xe;try{const S=await t.getControlBatch(le);if(!pe())return;if(S.batchId!==le)throw new Error("回执批次不匹配。");oa(S,ge)}catch(S){pe()&&(U=he(S,"控制回执"))}pe()&&jt()}function oa(le,Pe){if(m.level!=="floor"||le.floorId!==m.floorId)throw new Error("回执范围不一致，请重新核对。");const ge=new Set(le.receipts.map(xe=>xe.deviceId));if(ge.size!==le.receipts.length||le.receipts.some(xe=>!Pe.ids.has(xe.deviceId)||xe.command!==Pe.command||xe.targetValue!==Pe.value))throw new Error("控制回执与下发对象不一致。");Pe.complete=ge.size===Pe.ids.size&&le.receipts.every(xe=>["verified_success","rejected","timeout","failed"].includes(xe.status)),(!fe||(J.get(fe.batchId)?.sequence??0)<=Pe.sequence)&&(fe=le,Pe.sequence===V&&(U=Pe.complete?"":"已提交，等待逐设备回执。"));for(const xe of le.receipts)xe.status!=="verified_success"||!ee.some(pe=>pe.id===xe.deviceId)||(we.get(xe.deviceId)??0)>Pe.sequence||(we.set(xe.deviceId,Pe.sequence),xe.command==="device.restore_auto"?q.delete(xe.deviceId):q.add(xe.deviceId))}async function kt(le,Pe,ge){if(I||M||m.level!=="floor"||te!==m.floorId||!s||!le.length)return;const xe=[...new Set(le)];if(xe.map(H=>ee.find(ye=>ye.floorId===te&&ye.id===H)).some(H=>!H||!Ta(H,Pe))){U="所选设备未全部开放此控制项。",jt();return}const S=D,_={sequence:++V,ids:new Set(xe),command:Pe,value:ge,revision:0,complete:!1};M=!0,U="正在提交设备控制…",jt();try{const H=await t.dispatchControlBatch({floorId:te,idempotencyKey:crypto.randomUUID(),targets:xe.map(ye=>({deviceId:ye,command:Pe,targetValue:ge}))});if(I||S!==D)return;if(!H.batchId)throw new Error("缺少控制批次号。");oa(H,_),J.set(H.batchId,_),_.complete||na(H.batchId,S)}catch(H){if(I||S!==D)return;U=H instanceof Error?`控制未确认：${H.message}`:"控制未确认，请核对设备状态。"}finally{!I&&S===D&&(M=!1,jt())}}function jt(){if(Ns(e,jt))return;const le=document.activeElement,Pe=le?.dataset?.role,ge=le&&"selectionStart"in le?le.selectionStart:null,xe=le&&"selectionEnd"in le?le.selectionEnd:null,pe=e.querySelector(".pacom-list")?.scrollTop??0;We();const S=e.querySelector(".pacom-list");if(S&&(S.scrollTop=pe),Pe==="search"||Pe==="space-search"){const _=e.querySelector(`[data-role="${Pe}"]`);_&&(_.focus(),ge!==null&&xe!==null&&_.setSelectionRange(ge,xe))}}function ea(){const le=e.querySelector('[data-role="canvas-viewport"]');le&&(le.style.transform=`translate(${Ee}px, ${mt}px) scale(${de})`);const Pe=e.querySelector('[data-role="zoom-label"]');Pe&&(Pe.textContent=`${Math.round(de*100)}%`)}function ta(le,Pe){return`<div class="pacom-directory-empty"><span>${Pe?"没有匹配的":"暂无"}${le}</span>${Pe?'<button type="button" class="pacom-btn" data-clear-directory>清除搜索</button>':""}</div>`}function Za(){const le=m;if(le.level==="all-projects"){const xe=b.trim().toLowerCase(),pe=n.projects.filter(S=>!xe||S.name.toLowerCase().includes(xe));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">项目<span class="pacom-heading-count">（${pe.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${pe.map(S=>{const _=n.buildings.filter(H=>H.projectId===S.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${Ue(S.id)}">
                  <div>
                    <div class="pacom-row-title">${Ue(S.name)}</div>
                    <div class="pacom-row-sub">${Ue(S.city??"")} ｜ 楼宇数量 ${_}</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
          ${pe.length?"":ta("项目",!!xe)}
        </div>
      `}if(le.level==="project"){const xe=b.trim().toLowerCase(),pe=n.buildings.filter(S=>S.projectId===le.projectId&&(!xe||S.name.toLowerCase().includes(xe)));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">楼宇<span class="pacom-heading-count">（${pe.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${pe.map(S=>{const _=new Set(ve(S.id).map(Ze=>Ze.id)),H=ee.filter(Ze=>_.has(Ze.floorId)),ye=H.filter(Ze=>Ze.connectivity==="online").length,ke=ft(S.id),He=H.length?Math.round(ye/H.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${Ue(S.projectId)}:${Ue(S.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${ke?"pacom-dot--warning":ye>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Ue(S.name)}</div>
                      <div class="pacom-row-sub">地上 ${S.aboveFloors} 层 ｜ ${S.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${He!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${He!==null?`在线 ${He}%`:"暂无设备"}</span>
                </button>`}).join("")}
          ${pe.length?"":ta("楼宇",!!xe)}
        </div>
      `}if(le.level==="building"){const xe=b.trim().toLowerCase(),pe=ve(le.buildingId).filter(_=>!xe||_.name.toLowerCase().includes(xe)),S=n.buildings.find(_=>_.id===le.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">${Ue(S?.name??"楼宇")} 楼层导览<span class="pacom-heading-count">（${pe.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${pe.map(_=>{const H=c(_.id),ye=$e.filter(ke=>ke.floorId===_.id&&ke.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${H?"":"opacity:0.6;"}" data-nav-scope="floor:${Ue(le.projectId)}:${Ue(le.buildingId)}:${Ue(_.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${ye>0?"pacom-dot--warning":_.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Ue(S?.name??"")} ${Ue(_.name)}</div>
                      <div class="pacom-row-sub">${_.plan?"2D 平面控图就绪":"暂未上传平面图"}${ye>0?` ｜ ${ye} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${H&&_.plan?"pacom-badge--online":"pacom-badge--neutral"}">${H?_.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
          ${pe.length?"":ta("楼层",!!xe)}
        </div>
      `}if(g==="devices"){const xe=Jt(),pe=Z(),S=ee.filter(H=>G.has(H.id)&&Ta(H,"lighting.power")).map(H=>H.id);return`
        <div class="pacom-pane-toolbar" style="padding:10px 12px; gap:8px;">
          ${(m.level==="floor"?Ft(a.scope,m.floorId):!!i)?`<div class="pacom-info-banner">我的区域视图：仅显示获授权的 ${pe.length} 个功能区及设备。</div>`:""}
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <select class="pacom-select" style="height:28px; font-size:12px;" name="deviceCategory" data-role="category" aria-label="按设备类型筛选">
              <option value="all" ${y==="all"?"selected":""}>全部类型</option>
              <option value="lighting" ${y==="lighting"?"selected":""}>照明</option>
              <option value="hvac" ${y==="hvac"?"selected":""}>暖通空调</option>
              <option value="sensor" ${y==="sensor"?"selected":""}>环境传感</option>
              <option value="gateway" ${y==="gateway"?"selected":""}>网关</option>
            </select>
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${xe.length} 台${s&&S.length?` ｜ 已选 ${S.length}`:""}</span>
          </div>
          ${pe.length>0&&!be?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${$==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${pe.map(H=>`<button type="button" class="pacom-zone-pill ${$===H.id?"is-active":""}" data-filter-zone="${Ue(H.id)}">${Ue(H.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${be?`<div class="pacom-alert-banner">${Ue(be)}</div>`:xe.length===0?ta("设备",!!b.trim()):xe.map(H=>{const ye=H.id===T&&ae,ke=G.has(H.id),He=_a(H.connectivity,!!H.hardwareBinding),Ze=H.connectivity!=="online"?He.label:H.category==="lighting"?`${H.telemetry.dimming?.value??"--"}%`:H.category==="hvac"?`${H.telemetry.setpoint?.value??"--"}°C`:H.category==="sensor"?`${H.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row pacom-device-row ${ye?"is-selected":""}">
                          ${s&&Ta(H,"lighting.power")?`<input type="checkbox" name="devCheck-${Ue(H.id)}" data-check-device="${Ue(H.id)}" ${ke?"checked":""} aria-label="勾选 ${Ue(H.name)}" />`:""}
                          <button type="button" class="pacom-device-open" data-select-device="${Ue(H.id)}">
                            <span class="pacom-device-copy">
                              <span class="pacom-row-title">${Ue(H.name)}</span>
                              <span class="pacom-row-sub">${Ue(ot(H.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${Ue(kr[H.category])}</span>
                            </span>
                            <span class="pacom-badge ${He.cls}">
                              <span class="pacom-dot ${He.dot}"></span>${Ue(Ze)}
                            </span>
                          </button>
                        </div>`}).join("")}
        </div>
        ${s&&S.length>0?`
            <div class="pacom-batch-bar" style="padding:8px 12px;">
              <span style="font-size:12px;">已选 <strong>${S.length} 台</strong></span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="true">批量开启</button>
                <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="false">批量关闭</button>
              </div>
            </div>`:""}
      `}const Pe=b.trim().toLowerCase();if(g==="zones"){const xe=Z().filter(S=>S.name.toLowerCase().includes(Pe)),pe=S=>{const _=[],H=He=>{for(const Ze of S)for(const ct of He){const dt=Ze.telemetry[ct];if(dt&&!dt.stale&&dt.value!==null&&dt.value!==void 0)return dt}},ye=H(["temperature","temp","roomTemp"]);ye&&_.push(`${ye.value}${ye.unit??"°C"}`);const ke=H(["occupancy","occupied","presence"]);if(ke)_.push(typeof ke.value=="boolean"?ke.value?"有人":"无人":`${ke.value}${ke.unit??""}`);else{const He=H(["humidity","rh"]);He&&_.push(`湿度 ${He.value}${He.unit??"%"}`);const Ze=H(["co2"]);Ze&&_.push(`CO₂ ${Ze.value}${Ze.unit??" ppm"}`)}return _.length?`实时 ${_.join(" ｜ ")}`:"暂无实时遥测"};return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">功能区快控<span class="pacom-heading-count">（${xe.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${xe.map(S=>{const _=ee.filter(Ze=>Ze.logicalZoneId===S.id),H=_.filter(Ze=>Ze.connectivity==="online").length,ye=_.filter(Ze=>Ze.category==="lighting"||Ze.category==="hvac").length,ke=$===S.id,He=pe(_);return`
                <div class="pacom-control-box" style="background:var(--pacom-surface-card); cursor:pointer; ${ke?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${Ue(ke?"all":S.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong role="heading" aria-level="3" style="font-size:13px;">${Ue(S.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${H}/${_.length}</span>
                  </div>
                  <div class="pacom-row-sub">${Ue(He)}</div>
                  ${ye>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${Ue(S.id)}" data-zone-val="true" ${s?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${Ue(S.id)}" data-zone-val="false" ${s?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
          ${xe.length?"":ta("功能区",!!Pe)}
        </div>
      `}const ge=$e.filter(xe=>(xe.title+" "+xe.message).toLowerCase().includes(Pe));return`
      <div class="pacom-hud-sheet-head">
        <strong role="heading" aria-level="2" style="font-size:13px;">本层告警<span class="pacom-heading-count">（${ge.length}）</span></strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${De?`<div class="pacom-alert-banner">${Ue(De)}</div>`:ge.length===0?ta("告警",!!Pe):ge.map(xe=>`
                  <div class="pacom-control-box" style="background:var(--pacom-surface-card);">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong role="heading" aria-level="3" style="font-size:13px;">${Ue(xe.title)}</strong>
                      <span class="pacom-badge ${xe.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${xe.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${Ue(xe.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${Ue(xe.deviceId)}">定位设备</button>
                      ${xe.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${Ue(xe.id)}" ${l?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function Vt(le){const Pe=m,ge=Z().length,xe=Pe.level==="floor"?{devices:"搜索设备或区域…",zones:"搜索功能区…",alarms:"搜索告警…"}[g]:Pe.level==="building"?"搜索楼层…":Pe.level==="project"?"搜索楼宇…":"搜索项目…",pe=Pe.level==="floor"?`<div class="pacom-home-list-tabs pacom-tabs" role="group" aria-label="楼层列表内容">
          ${[["devices","设备",me("devices",ee.length)],["zones","区域",ge],["alarms","告警",me("alarms",le)]].map(([S,_,H])=>`<button type="button" class="pacom-tab" aria-pressed="${g===S}" data-hud-tab="${S}">${_} ${H}</button>`).join("")}
        </div>`:(Pe.level==="project"||Pe.level==="building")&&le>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms>告警 ${me("alarms",le)}</button>`:"";return`
      <aside class="pacom-home-directory" id="home-directory" aria-label="空间列表">
        <div class="pacom-home-search">
          <label class="pacom-home-search-field">
            ${Le("search",16)}
            <input class="pacom-input" name="spatialSearch" data-role="search" placeholder="${xe}" value="${Ue(b)}" aria-label="${xe}" />
          </label>
          ${pe}
        </div>
        <div class="pacom-home-directory-body" data-role="hud-sheet">${Za()}</div>
      </aside>
    `}function xn(le){if(r||m.level!=="building"&&m.level!=="floor")return"";const Pe=m.buildingId,ge=m.projectId,xe=ve(Pe);return!p&&xe.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${p?`<button type="button" class="pacom-elev-item ${m.level==="building"?"is-active":""}" data-nav-scope="building:${Ue(ge)}:${Ue(Pe)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${xe.map(pe=>{const S=c(pe.id),_=m.level==="floor"&&m.floorId===pe.id,H=$e.filter(ke=>ke.floorId===pe.id&&ke.status==="active").length,ye=H>0;return`
              <button type="button" class="pacom-elev-item ${_?"is-active":""} ${S?"":"is-locked"}"
                data-nav-scope="floor:${Ue(ge)}:${Ue(Pe)}:${Ue(pe.id)}"
                title="${Ue(pe.name)}${S?ye?` ｜ ${H} 条告警`:"":"（无权限）"}">
                ${ye?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${Ue(pe.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function Da(le,Pe){const ge=m;if(ge.level==="floor")return be?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <div class="pacom-dock-modes" role="group" aria-label="楼层图层">
            <button type="button" class="pacom-dock-btn" aria-pressed="${Re==="devices"}" data-canvas-layer="devices">设备点位</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${Re==="temp"}" data-canvas-layer="temp">温度热力</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${Re==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          </div>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${Le("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(de*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${Le("plus",14)}</button>
        </div>
      `;const xe=ee.length>0?Math.round(le/ee.length*100):null,pe=X?ge.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",S=X?"96.2%":"暂无数据",_=X?String(Math.round(96.2*.45+93.6*.35+(xe??100)*.2)):xe!==null?`${xe}%`:"暂无数据",H=X?"健康":"在线率",ye=ge.level==="building"?Se(ge.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${xe!==null&&xe>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${H} <strong>${_}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${S}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${pe}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${Pe>0||A.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${me("alarms",Pe)}</strong></span>
        </button>
        ${ge.level==="building"&&ye?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${Ue(ge.projectId)}:${Ue(ge.buildingId)}:${Ue(ye.id)}">进入 ${Ue(ye.name)} 平面图 →</button>`:""}
      </div>
    `}function ua(le,Pe){const ge=m;if(ge.level==="all-projects")return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default; background:radial-gradient(circle at 50% 45%, var(--pacom-surface-primary) 0%, var(--pacom-surface-depth) 100%);">
          <div style="position:relative; width:min(920px, 94%); height:min(520px, 74vh); border-radius:16px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-sm); overflow:hidden;">
            <svg viewBox="0 0 920 520" style="width:100%; height:100%; display:block;" aria-label="项目分布图">
              <defs>
                <pattern id="pacom-map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="color-mix(in oklch, var(--pacom-stroke-light) 55%, transparent)" stroke-width="0.75" />
                </pattern>
              </defs>
              <rect width="920" height="520" fill="url(#pacom-map-grid)" />
              <path d="M 80 340 Q 260 280 460 300 T 840 210" fill="none" stroke="color-mix(in oklch, var(--pacom-stroke-light) 55%, transparent)" stroke-width="18" stroke-linecap="round" />
              <path d="M 180 90 L 340 440 M 540 60 L 660 460" fill="none" stroke="color-mix(in oklch, var(--pacom-stroke-light) 70%, transparent)" stroke-width="2" stroke-dasharray="6 6" />
            </svg>
            ${n.projects.map((_,H)=>{const ye=new Set(n.buildings.filter(Ae=>Ae.projectId===_.id).map(Ae=>Ae.id)),ke=new Set(n.floors.filter(Ae=>ye.has(Ae.buildingId)).map(Ae=>Ae.id)),He=ee.filter(Ae=>ke.has(Ae.floorId)),Ze=He.filter(Ae=>Ae.connectivity==="online").length,ct=$e.filter(Ae=>ke.has(Ae.floorId)&&Ae.status==="active").length,dt=[...ke].some(Ae=>A.devices.has(Ae))?"设备数据不完整":He.length>0?`在线 ${Math.round(Ze/He.length*100)}%${ct>0?` ｜ 告警 ${ct}`:""}`:"暂无设备",at=L(H,n.projects.length);return`
                <button type="button" class="pacom-pin ${H===0?"is-selected":""}" style="left:${at.left}%; top:${at.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${Ue(_.id)}">
                  <span class="pacom-dot ${ct>0||[...ke].some(Ae=>A.alarms.has(Ae)||A.devices.has(Ae))?"pacom-dot--warning":Ze>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${Ue(_.name)} ｜ ${dt}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(ge.level==="project"){const _=n.projects.find(ke=>ke.id===ge.projectId)??n.projects[0],H=n.buildings.filter(ke=>!_||ke.projectId===_.id),ye=H.map((ke,He)=>{const Ze=new Set(ve(ke.id).map(Xe=>Xe.id)),ct=ee.filter(Xe=>Ze.has(Xe.floorId)),dt=ct.filter(Xe=>Xe.connectivity==="online").length,at=$e.filter(Xe=>Ze.has(Xe.floorId)&&Xe.status==="active").length,Ae=[...Ze].some(Xe=>A.devices.has(Xe))?"设备数据不完整":ct.length>0?`在线 ${Math.round(dt/ct.length*100)}%${at>0?` ｜ 告警 ${at}`:""}`:"暂无设备",Te=L(He,H.length);return`
            <button type="button" class="pacom-pin ${He===0?"is-selected":""}" style="left:${Te.left}%; top:${Te.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${Ue(ke.projectId)}:${Ue(ke.id)}">
              <span class="pacom-dot ${at>0||[...Ze].some(Xe=>A.alarms.has(Xe)||A.devices.has(Xe))?"pacom-dot--warning":dt>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${Ue(ke.name)} ｜ ${Ae}</span>
            </button>`}).join("");return _?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px color-mix(in oklch, var(--pacom-brand) 12%, transparent); background:var(--pacom-surface-card);">
            <img src="${Ue(_.imageUrl)}" alt="${Ue(_.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${ye}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${Le("building-2",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Ue(_?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传项目俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${H.map(ke=>`<button type="button" class="pacom-btn" data-nav-scope="building:${Ue(ke.projectId)}:${Ue(ke.id)}">${Ue(ke.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(ge.level==="building"){const _=n.buildings.find(ct=>ct.id===ge.buildingId),H=Se(ge.buildingId),ye=ve(ge.buildingId);if(!_?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${Le("layers",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Ue(_?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${ye.slice(0,6).map(ct=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${Ue(ge.projectId)}:${Ue(ge.buildingId)}:${Ue(ct.id)}">${Ue(ct.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const ke=H?ee.filter(ct=>ct.floorId===H.id):[],He=ke.filter(ct=>ct.connectivity==="online").length,Ze=H&&A.devices.has(H.id)?"设备数据不完整":ke.length>0?`在线 ${He}/${ke.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${Ue(_.imageUrl)}" alt="${Ue(_.name)} 整栋实景图" style="max-height:74vh;" />
            ${H?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${Ue(ge.projectId)}:${Ue(ge.buildingId)}:${Ue(H.id)}">
                    <span class="pacom-dot ${yt(H.id)||A.devices.has(H.id)||A.alarms.has(H.id)?"pacom-dot--warning":He>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${Ue(_.name)} ${Ue(H.name)} ｜ ${Ze}</span>
                  </button>`:""}
          </div>
        </div>
      `}const xe=n.floors.find(_=>_.id===ge.floorId),pe=n.buildings.find(_=>_.id===ge.buildingId),S=Z();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${be?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${Ue(be)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:xe?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${Ee}px, ${mt}px) scale(${de});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${Ue(xe.plan.imageUrl)}" alt="${Ue(pe?.name??"楼宇")} ${Ue(xe.name)} 平面图" />
                  ${ei(xe,S,{selectedId:$,action:"filter-zone",detail:_=>{if(Re==="devices")return"";const H=ee.filter(ke=>ke.floorId===xe.id&&ke.logicalZoneId===_.id).map(ke=>ke.telemetry[Re]).filter(ke=>ke&&!ke.stale);if(Re==="temp"){const ke=H.flatMap(He=>typeof He.value=="number"&&He.unit==="°C"?[He.value]:[]);return ke.length?`${(ke.reduce((He,Ze)=>He+Ze,0)/ke.length).toFixed(1)} °C`:"暂无温度数据"}const ye=H.flatMap(ke=>typeof ke.value=="boolean"?[ke.value]:[]);return ye.length?ye.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${ee.filter(_=>_.planPoint).map(_=>{const H=$e.some(ct=>ct.deviceId===_.id&&ct.status==="active"),ye=g==="alarms",ke=$!=="all"&&_.logicalZoneId!==$||ye&&!H,He=ye&&H?"background:var(--pacom-status-critical);":"",Ze=_.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${_.id===T&&ae?"is-selected":""} ${_.connectivity==="offline"?"pacom-pin--offline":""} ${ke?"pacom-pin--dimmed":""}"
                          style="left:${(_.planPoint.x*100).toFixed(2)}%; top:${Ze.toFixed(2)}%; ${He}"
                          data-pin-device="${Ue(_.id)}" title="${Ue(_.name)}">
                          <span class="pacom-dot ${H?"pacom-dot--critical":_a(_.connectivity,!!_.hardwareBinding).dot}"></span>
                          <span>${Ue(xr(_))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${Le("layers",20)}</div>
                    <strong role="heading" aria-level="2" style="font-size:16px; line-height:24px; color:var(--pacom-text-primary);">${Ue(pe?.name??"")} ${Ue(xe?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${a.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(xe?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function Ia(){if(m.level!=="floor"||!ae)return"";const le=ee.find(Te=>Te.id===T);if(!le)return"";const Pe=le.category==="lighting",ge=le.category==="hvac",xe=Ro(le,"power"),pe=Ro(le,"dimming"),S=typeof pe=="number"?pe:50,_=Ro(le,"setpoint"),H=typeof _=="number"?_:24,ye=q.has(le.id),ke=$e.filter(Te=>Te.deviceId===le.id&&Te.status==="active"),He=Be.filter(Te=>Te.deviceId===le.id&&Te.status!=="closed"),Ze=le.hardwareBinding?.gatewayId,ct=Ze?ee.find(Te=>Te.id===Ze)?.name??`已绑定网关（${Ze}，详情不可见）`:"未绑定上游网关",dt=Ke,at=_a(le.connectivity,!!le.hardwareBinding),Ae=X?Pe?[{label:"当前开关",value:typeof xe=="boolean"?xe?"开启":"关闭":"暂无数据"},{label:"当前亮度",value:typeof pe=="number"?`${pe}%`:"暂无数据"},{label:"实时功率",value:xe===!1?"0 W":xe===!0&&typeof pe=="number"?`${Math.round(pe*1.4)} W`:"暂无数据"},{label:"运行模式",value:ye?"人工覆盖":"自动策略"}]:ge?[{label:"室内温度",value:`${le.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${H.toFixed(1)}°C`},{label:"运行工况",value:le.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:ye?"人工覆盖":"自动策略"}]:le.category==="sensor"?[{label:"实时温度",value:`${le.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${le.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${le.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:le.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:le.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:le.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:le.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:le.connectivity==="online"?"18 ms":"--"}]:Object.values(le.telemetry).map(Te=>({label:Te.label||Te.key,value:Ro(le,Te.key)===null?"暂无数据":`${Te.value}${Te.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${Ue(le.name)}</h2>
            <div class="pacom-row-sub">${Ue(ot(le.logicalZoneId))} ｜ ${Ue(kr[le.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${at.cls}">
              ${at.label}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${Le("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${ie==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${ie==="trend"}" data-drawer-tab="trend">趋势与告警${ke.length>0?` (${ke.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${ie==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${ie==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${Ae.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${Ae.map(Te=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${Ue(Te.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${Ue(Te.value)}</strong>
                  </div>`).join("")}
            </div>

            ${ge&&X?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span role="heading" aria-level="3" style="color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${le.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="var(--pacom-stroke-light)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-stroke-light)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${Ue(le.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${le.connectivity==="online"?"var(--pacom-surface-primary)":"var(--pacom-surface-recessed)"}" stroke="${le.connectivity==="online"?"var(--pacom-status-online)":"var(--pacom-stroke-light)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${le.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${le.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-stroke-light)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${H.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${Pe||ge?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="3" style="font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${ye&&s?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${Ue(le.id)}">恢复自动策略</button>`:s?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${le.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${Pe?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${s&&Ta(le,"lighting.power")&&!M?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${s&&Ta(le,"lighting.power")&&!M?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${pe===null&&!X?"待选择":`${S}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${S}" data-ctrl-slider="lighting.dimming" ${s&&Ta(le,"lighting.dimming")&&!M?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${s&&Ta(le,"hvac.power")&&!M?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${s&&Ta(le,"hvac.power")&&!M?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${H-.5}" ${s&&Ta(le,"hvac.setpoint")&&typeof _=="number"&&!M?"":"disabled"}>-0.5°C</button>
                        <strong>${H.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${H+.5}" ${s&&Ta(le,"hvac.setpoint")&&typeof _=="number"&&!M?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${fe?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${Ue(fe.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${fe.receipts.map(Te=>{const Xe=wu[Te.status]??{text:Te.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${Ue(Te.deviceId)}</strong> ｜ ${Ue(Te.command)} → ${Ue(Te.targetValue)}</div>
                              ${Te.errorMessage?`<div style="color:var(--pacom-status-critical);">${Ue(Te.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${Xe.badge}">${Xe.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:ie==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${Pe?"亮度 %":ge?"温度 °C":le.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${Ue(le.id)}">查看完整时序 →</button>
                </div>
                ${X?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="var(--pacom-stroke-light)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${le.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${Pe?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":ge?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span role="heading" aria-level="3" style="font-size:12px;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${ke.length===0&&He.length===0?`<div class="pacom-row-sub">${De||Me?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${ke.map(Te=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Ue(Te.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Ue(Te.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${He.map(Te=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${Ue(Te.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Ue(Te.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${Ue(ct)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${Ue(xr(le))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${Ue(ot(le.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">关联竣工图纸与设备手册</span>
                ${ce?`<div class="pacom-info-banner">${Ue(ce)}</div>`:""}
                ${dt.length===0?`<div class="pacom-row-sub">${et?Ue(et):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:dt.map(Te=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${Ue(Te.name)}">${Ue(Te.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${Ue(Te.id)}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${Le("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${Ue(le.id)}</code> ｜ v${le.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${le.planPoint?`x=${le.planPoint.x.toFixed(2)}, y=${le.planPoint.y.toFixed(2)} (图 v${le.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${le.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${le.hardwareBinding?`${le.hardwareBinding.protocol.toUpperCase()} ｜ ${le.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function la(le,Pe){const ge=Ce==="week",xe=ee.flatMap(S=>{const _=S.telemetry.temp;return S.connectivity==="online"&&_&&!_.stale&&(!_.unit||["°C","℃","C"].includes(_.unit))&&typeof _.value=="number"&&Number.isFinite(_.value)?[_.value]:[]}),pe=xe.length?`${Number((xe.reduce((S,_)=>S+_,0)/xe.length).toFixed(1))}°C`:"暂无数据";return{isWeek:ge,periodTitle:ge?"本周运行汇总简报":"今日值班晨报",filename:ge?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:X?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:ge?"本周累计节能":"昨日能耗偏差",energyValue:X?ge?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:pe,onlineDisplay:me("devices",`${le}/${ee.length}`),alarmDisplay:me("alarms",Pe),offlineCount:me("devices",ee.filter(S=>S.connectivity==="offline").length),overrideCount:ee.filter(S=>q.has(S.id)).length,openWorkOrderCount:me("orders",Be.filter(S=>S.status!=="closed").length)}}function ma(le,Pe){if(!K)return"";const ge=la(le,Pe),xe=$e.filter(pe=>pe.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong role="heading" aria-level="2" style="font-size:14px;">${Ue(Ne(m))} ${ge.periodTitle}</strong>
            <div class="pacom-row-sub">${Ue(ge.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs" role="group" aria-label="值班简报期间">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${!ge.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${ge.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${Le("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${ge.energyLabel}</span><strong style="color:${X?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${Ue(ge.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${Ue(ge.tempDisplay)} ｜ ${ge.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${ge.alarmDisplay} 告警 ｜ ${ge.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${ge.overrideCount} 覆盖 ｜ ${ge.openWorkOrderCount} 工单</strong></div>
        </div>
        ${xe.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub" role="heading" aria-level="3">优先关注事项（点击直达）</span>
                ${xe.map(pe=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Ue(pe.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Ue(pe.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function We(){if(Ns(e,We)||E&&x.deferWhileComposing(We))return;if(j.disconnect(),je){Wa(e,"home",{scrollContext:[m],body:`<div class="pacom-workspace-tools">${x.render({placement:"content",tree:n,session:a,scope:m,isOpen:E})}</div><p class="pacom-empty" role="status">正在读取当前空间…</p>`}),it();return}if(n.projects.length===0){const S=a.scope.canEditDeployment&&a.scope.visibleModules.includes("deployment");Wa(e,"home",{scrollContext:[m],body:Sn(S,!!t.createProject,"layers","home")}),e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const le=$e.filter(S=>S.status==="active").length,Pe=ee.filter(S=>S.connectivity==="online").length,ge=la(Pe,le),xe=[];De&&xe.push(De),Me&&xe.push(Me),F.length>0&&xe.push(...F);const pe=ge.tempDisplay!=="暂无数据"?`${ge.onlineDisplay} 在线 ｜ ${ge.tempDisplay} ｜ 简报`:`${ge.onlineDisplay} 在线 ｜ 简报`;Wa(e,"home",{scrollContext:[m],body:`
          <div class="pacom-workspace-tools">
            ${x.render({placement:"content",tree:n,session:a,scope:m,alarmFloorIds:Array.from(new Set($e.filter(S=>S.status==="active").map(S=>S.floorId))),isOpen:E})}
            <div class="pacom-workspace-actions">
              ${be?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${K}" title="点击查看运行简报">
                      <span class="pacom-dot ${xe.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${Ue(pe)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${Su}</span>
                    </button>`}
            </div>
            ${ma(Pe,le)}
          </div>

        ${tt?'<p class="pacom-info-banner" role="status">实时连接已中断，重连后将重新读取设备和回执。</p>':""}
        ${U?`<p class="pacom-info-banner" role="status">${Ue(U)}</p>`:""}

        <div class="pacom-home-pane-switch pacom-tabs" role="group" aria-label="首页视图">
          <button type="button" class="pacom-tab" data-home-pane="list" aria-pressed="${re==="list"}">列表</button>
          <button type="button" class="pacom-tab" data-home-pane="canvas" aria-pressed="${re==="canvas"}">${m.level==="floor"?"楼层图":m.level==="building"?"楼宇图":"地图"}</button>
        </div>
        <div class="pacom-home-split" data-pane="${re}">
          ${Vt(le)}
          <div class="pacom-splitter" role="separator" tabindex="0" aria-controls="home-directory" aria-label="调整首页列表宽度" aria-orientation="vertical"></div>
          <section class="pacom-spatial-stage">
          ${xe.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${Ue(xe.slice(0,3).join("；"))}${xe.length>3?` 等 ${xe.length} 项`:""}
                </div>`:""}
          ${ua()}
          ${xn()}
          ${Da(Pe,le)}
          ${Ia()}
          </section>
        </div>
    `}),Ka()}function it(){x.bind(e,{onToggle:()=>{E=!E,E&&(K=!1),We(),E&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{E=!1},onPick:le=>{vt(le,"picker")}})}function Ye(){ae=!1,B&&(re=B.pane),We();const le=e.querySelector(".pacom-list");le&&B&&(le.scrollTop=B.scrollTop);const Pe=B?.attribute??"data-pin-device",ge=B?.value??T,xe=[...e.querySelectorAll("["+Pe+"]")].find(S=>S.getAttribute(Pe)===ge),pe=e.querySelector("button.pacom-path-trigger")??e.querySelector("#home-content");(xe?.getClientRects().length?xe:pe)?.focus({preventScroll:!0}),B=void 0}function Ka(){it(),e.querySelectorAll("[data-nav-scope]").forEach(pe=>{pe.addEventListener("click",S=>{if(S.stopPropagation(),pe.dataset.navScope){const _=ol(pe.dataset.navScope);_.level==="floor"&&(re="canvas"),vt(_)}})}),j.bind(e),e.querySelectorAll("[data-home-pane]").forEach(pe=>{pe.addEventListener("click",()=>{re=pe.dataset.homePane==="canvas"?"canvas":"list",We(),e.querySelector(`[data-home-pane="${re}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-hud-tab]").forEach(pe=>{pe.addEventListener("click",()=>{g=pe.dataset.hudTab,b="",We(),e.querySelector(`[data-hud-tab="${g}"]`)?.focus({preventScroll:!0})})}),e.querySelector("[data-clear-directory]")?.addEventListener("click",()=>{b="",We(),e.querySelector('[data-role="search"]')?.focus()});const le=e.querySelector('[data-role="search"]');ln(le,pe=>{b=pe.currentTarget.value,jt()}),e.querySelector('[data-role="category"]')?.addEventListener("change",pe=>{y=pe.currentTarget.value,We()}),e.querySelectorAll("[data-filter-zone]").forEach(pe=>{pe.addEventListener("click",S=>{S.stopPropagation(),$=pe.dataset.filterZone??"all",We()})});for(const pe of["data-select-device","data-pin-device","data-locate-device"])e.querySelectorAll("["+pe+"]").forEach(S=>{S.addEventListener("click",_=>{const H=S.getAttribute(pe);!H||!ee.some(ye=>ye.id===H)||(_.stopPropagation(),B={attribute:pe,value:H,pane:pe==="data-pin-device"?"canvas":"list",scrollTop:e.querySelector(".pacom-list")?.scrollTop??0},T=H,ae=!0,re="canvas",E=!1,K=!1,We(),e.querySelector('[data-role="close-drawer"]')?.focus({preventScroll:!0}))})});e.querySelectorAll("[data-check-device]").forEach(pe=>{pe.addEventListener("change",()=>{const S=pe.dataset.checkDevice;S&&(pe.checked&&ee.some(_=>_.id===S&&Ta(_,"lighting.power"))?G.add(S):G.delete(S),We(),[...e.querySelectorAll("[data-check-device]")].find(_=>_.dataset.checkDevice===S)?.focus({preventScroll:!0}))})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",Ye),e.querySelectorAll("[data-drawer-tab]").forEach(pe=>{pe.addEventListener("click",()=>{ie=pe.dataset.drawerTab??"control",ce="",We()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(pe=>{pe.addEventListener("click",async()=>{const S=pe.dataset.drawerDocId??"",_=Ke.find(He=>He.id===S);if(!_)return;const H=D,ye=T,ke=()=>!I&&H===D&&ae&&ie==="profile"&&T===ye;try{const He=await Cc(t,_);if(!ke())return;qc(_.name,He.blob),ce="已下载「"+_.name+"」。"}catch(He){if(!ke())return;ce="附件读取失败。"+(He instanceof Error?He.message:String(He))}We()})}),e.querySelectorAll("[data-briefing-period]").forEach(pe=>{pe.addEventListener("click",()=>{Ce=pe.dataset.briefingPeriod??"today",We()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(pe=>{pe.addEventListener("click",()=>{const S=pe.dataset.goAlarmId??"",_=$e.find(H=>H.id===S)?.floorId;window.location.hash=S&&_?"#alarms?"+new URLSearchParams({alarm:S,floor:_}):"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(pe=>{pe.addEventListener("click",()=>{const S=pe.dataset.goWoId??"",_=Be.find(H=>H.id===S)?.floorId;window.location.hash=S&&_?"#alarms?"+new URLSearchParams({wo:S,floor:_}):"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",pe=>{const S=pe.currentTarget.dataset.releaseOverride;S&&kt([S],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(pe=>{pe.addEventListener("click",S=>{S.stopPropagation();const _=pe.dataset.zonePower,H=pe.dataset.zoneVal==="true";if(!_)return;const ye=ee.filter(He=>He.logicalZoneId===_&&He.category==="lighting").map(He=>He.id),ke=ee.filter(He=>He.logicalZoneId===_&&He.category==="hvac").map(He=>He.id);ye.length?kt(ye,"lighting.power",H):ke.length&&kt(ke,"hvac.power",H)})}),e.querySelectorAll("[data-go-alarms]").forEach(pe=>{pe.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(pe=>{pe.addEventListener("click",()=>{const S=pe.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(S)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(pe=>{pe.addEventListener("click",()=>{const S=pe.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(S)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(pe=>{pe.addEventListener("click",S=>{S.stopPropagation(),K=!K,K&&(E=!1),We()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const pe=ee.filter(Ze=>Ze.connectivity==="online").length,S=$e.filter(Ze=>Ze.status==="active").length,_=la(pe,S),H=[`PACOM Station ${_.periodTitle}（${Ne(m)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,_.weatherLine,`${_.energyLabel}：${_.energyValue}`,`当前有效测点均温：${_.tempDisplay}`,`设备在线：${_.onlineDisplay}（离线 ${_.offlineCount} 台）`,`待处理告警：${_.alarmDisplay}`,`本次确认人工覆盖：${_.overrideCount} 台 ｜ 未结工单：${_.openWorkOrderCount} 项`].join(`
`),ye=new Blob([H],{type:"text/plain;charset=utf-8;"}),ke=URL.createObjectURL(ye),He=document.createElement("a");He.href=ke,He.download=_.filename,He.click(),URL.revokeObjectURL(ke)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(pe=>{pe.addEventListener("click",()=>{if(!T||!pe.dataset.ctrlCmd)return;const S=pe.dataset.ctrlVal??"",_=S==="true"?!0:S==="false"?!1:Number(S);kt([T],pe.dataset.ctrlCmd,_)})});const Pe=e.querySelector("[data-ctrl-slider]");yd(Pe),Pe?.addEventListener("change",pe=>{const S=pe.currentTarget;!T||!S.dataset.ctrlSlider||kt([T],S.dataset.ctrlSlider,Number(S.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(pe=>{pe.addEventListener("click",()=>{const S=Array.from(G),_=pe.dataset.batchVal??"",H=_==="true"?!0:_==="false"?!1:_;kt(S,pe.dataset.batchCmd,H)})}),e.querySelectorAll("[data-ack-alarm]").forEach(pe=>{pe.addEventListener("click",async()=>{if(!pe.dataset.ackAlarm||m.level!=="floor"||!l||!$e.some(ye=>ye.id===pe.dataset.ackAlarm)||pe.disabled)return;pe.disabled=!0;const S=m.floorId,_=D;let H=!1;try{await t.acknowledgeAlarm(pe.dataset.ackAlarm,"首页快速确认"),H=!0;const ye=await t.listAlarms(S);if(I||_!==D||m.level!=="floor"||m.floorId!==S)return;se=ye,N(S),U="",A.alarms.delete(S),De=null,We()}catch(ye){if(I||_!==D)return;H&&(De=he(ye,"告警列表"),A.alarms.add(S)),U=H?"已确认，告警列表刷新失败。":he(ye,"告警确认"),We()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(pe=>{pe.addEventListener("click",()=>{const S=pe.dataset.canvasLayer;S&&(Re=S,We())})}),e.querySelectorAll("[data-zoom]").forEach(pe=>{pe.addEventListener("click",()=>{const S=pe.dataset.zoom;S==="in"?de=Math.min(2.6,Number((de+.2).toFixed(2))):S==="out"?de=Math.max(.6,Number((de-.2).toFixed(2))):(de=1,Ee=0,mt=0),ea()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",pe=>{pe.preventDefault();const S=m;if(S.level!=="building"&&S.level!=="floor")return;const _=ve(S.buildingId),H=[...p?[{level:"building",projectId:S.projectId,buildingId:S.buildingId}]:[],..._.map(He=>({level:"floor",projectId:S.projectId,buildingId:S.buildingId,floorId:He.id}))],ye=H.findIndex(He=>He.level==="building"?S.level==="building":He.level==="floor"&&S.level==="floor"&&He.floorId===S.floorId);if(ye<0)return;const ke=Math.max(0,Math.min(H.length-1,ye+(pe.deltaY>0?1:-1)));ke!==ye&&H[ke]&&vt(H[ke])},{passive:!1});const xe=e.querySelector('[data-role="canvas-stage"]');if(xe&&!be){let pe=!1,S=!1,_=0,H=0,ye=0,ke=0;xe.addEventListener("pointerdown",Ze=>{Ze.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer")||(pe=!0,S=!1,_=Ze.clientX,H=Ze.clientY,ye=Ee,ke=mt,xe.classList.add("is-panning"),xe.setPointerCapture?.(Ze.pointerId))}),xe.addEventListener("pointermove",Ze=>{if(!pe)return;const ct=Ze.clientX-_,dt=Ze.clientY-H;(Math.abs(ct)>3||Math.abs(dt)>3)&&(S=!0),Ee=ye+ct,mt=ke+dt,ea()});const He=()=>{pe&&(pe=!1,xe.classList.remove("is-panning"),!S&&(E||K)&&(E=!1,K=!1,We()))};xe.addEventListener("pointerup",He),xe.addEventListener("pointercancel",He),xe.addEventListener("wheel",Ze=>{Ze.preventDefault();const ct=Ze.deltaY<0?.12:-.12;de=Math.max(.6,Math.min(2.6,Number((de+ct).toFixed(2)))),ea()},{passive:!1}),xe.addEventListener("dblclick",Ze=>{Ze.target?.closest("button")||(de=1,Ee=0,mt=0,ea())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",pe=>{pe.target?.closest("button, [data-filter-zone], input, select, .pacom-space-popover, .pacom-briefing-pop")||(E||K)&&(E=!1,K=!1,We())})}const Ea=le=>{if(le.key==="Escape")if(E||K){const Pe=E?"button.pacom-path-trigger":"[data-toggle-briefing]";E=!1,K=!1,We(),e.querySelector(Pe)?.focus({preventScroll:!0})}else ae&&Ye()};return e.addEventListener("keydown",Ea),await vt(m,"initial"),()=>{I=!0,j.disconnect(),D+=1,rt&&(rt(),rt=null),e.removeEventListener("keydown",Ea)}}const ku=new Set(["lighting","hvac","alarm_rules"]),Ir={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},qs=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function ju(e){const t=new Set;for(const a of e.actions)a.command.startsWith("lighting")?t.add("照明"):a.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function Iu(e,t,a){const n=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
    <div style="width:150px; display:flex; flex-direction:column; gap:3px;">
      <div style="position:relative; height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
        ${e<t?`<div style="position:absolute; left:${e/24*100}%; width:${(t-e)/24*100}%; top:0; bottom:0; border-radius:999px; background:${n};"></div>`:`
        <div style="position:absolute; left:${e/24*100}%; width:${(24-e)/24*100}%; top:0; bottom:0; border-radius:999px; background:${n};"></div>
        <div style="position:absolute; left:0; width:${t/24*100}%; top:0; bottom:0; border-radius:999px; background:${n};"></div>`}
      </div>
      <div style="display:flex; justify-content:space-between; font-size:10px; color:var(--pacom-text-muted);">
        <span>00</span><span>12</span><span>24</span>
      </div>
    </div>
  `}function Er(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function Tc(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function As(e){const a=Tc(e)[0];return{deviceId:e?.id??"",command:a.value,targetValue:a.defaultVal}}function Eu(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function Lr(e,t){if(!e.batchId||e.floorId!==t.floorId)throw new Error("场景回执范围不一致。");const a=[...t.actions];for(const n of e.receipts){const s=a.findIndex(l=>l.deviceId===n.deviceId&&l.command===n.command&&l.targetValue===n.targetValue);if(s<0)throw new Error("场景回执的设备、指令或目标值不一致。");a.splice(s,1)}return a.length||e.receipts.some(n=>!["verified_success","timeout","failed","rejected"].includes(n.status))?"pending":Eu(e)}function Lu(e,t){const a=t.trim();if(e==="lighting.power"){const s=a.toLowerCase();return s==="true"?{ok:!0,value:!0}:s==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const s=Number(a);return Number.isFinite(s)?s<0||s>100?{ok:!1,error:`照明调光目标值 ${s} 超出允许范围（0–100%）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const s=Number(a);return Number.isFinite(s)?s<16||s>32?{ok:!1,error:`空调设定温度 ${s}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const n=Number(a);return Number.isFinite(n)?{ok:!0,value:n}:{ok:!1,error:`指令 ${e} 的目标值「${a}」无效。`}}function Cu(e,t){const a=e.floors.find(l=>l.id===t);if(!a)return t;const n=e.buildings.find(l=>l.id===a.buildingId);return[(n?e.projects.find(l=>l.id===n.projectId):void 0)?.name,n?.name,a.name].filter(Boolean).join(" / ")}function qu(e,t){const a=e.floors.find(s=>s.id===t);return a?e.buildings.find(s=>s.id===a.buildingId)?.projectId??"":""}function Cr(e,t){if(t.level==="floor"&&e.floors.some(n=>n.id===t.floorId)){const n=e.floors.find(i=>i.id===t.floorId),s=e.buildings.find(i=>i.id===n.buildingId);return{projectId:s?.projectId??"",scopeFloorIds:[n.id],defaultCreateFloorId:n.id,scopeLabel:[s?.name,n.name].filter(Boolean).join(" ")||n.name}}if(t.level==="building"&&e.buildings.some(n=>n.id===t.buildingId)){const n=e.buildings.find(l=>l.id===t.buildingId),s=e.floors.filter(l=>l.buildingId===n.id).map(l=>l.id);return{projectId:n.projectId,scopeFloorIds:s,defaultCreateFloorId:s[0]??"",scopeLabel:n.name}}if(t.level==="project"&&e.projects.some(n=>n.id===t.projectId)){const n=e.projects.find(i=>i.id===t.projectId),s=new Set(e.buildings.filter(i=>i.projectId===n.id).map(i=>i.id)),l=e.floors.filter(i=>s.has(i.buildingId)).map(i=>i.id);return{projectId:n.id,scopeFloorIds:l,defaultCreateFloorId:l[0]??"",scopeLabel:n.name}}return{projectId:"",scopeFloorIds:e.floors.map(n=>n.id),defaultCreateFloorId:"",scopeLabel:"全部项目"}}const Ms={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function Au(e,t,a){let n=dn();const s=So();let l=!1;const i=await t.getSpatialTree(),c=Ua(i,a.scope);let u=Cr(c,n),h=u.projectId,p=u.scopeFloorIds,r=u.defaultCreateFloorId,m=u.scopeLabel,g=[],j=Ms,x=[];const E=new Map,b=new Set,y=new Map;function $(){b.clear(),y.forEach(J=>J()),y.clear()}let f=0,W=!1,O=!1,ne="",oe="manual",z="balanced",T="all",ae=null,B="",re=!1,ie="",ce="",K=!1,Ce=!1,Re="all",X=null,q="",G="";const ee=t.mode==="demo",$e=new Set,Be=new Map;let Ke=0,fe="",be=ee?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const De=ee?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],Me=ee?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let F=[];function D(){return r?E.get(r)??[]:[]}function te(){return ee?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${j.calendar.workdayStart} – ${j.calendar.workdayEnd}（节假日跳过）`,scope:`${m} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${m} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${j.calendar.nightGuardStart} – 次日 ${j.calendar.nightGuardEnd}`,scope:`${m} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let je=[];async function U(){const J=++f,we=[...p],se=h;O=!0,$();let Ie=!1;const[N,A,me]=await Promise.all([Promise.allSettled(we.map(tt=>t.listScenes(tt))),se?t.getRuntimeSettings(se).catch(()=>(Ie=!0,Ms)):Promise.resolve(Ms),Promise.allSettled(we.map(tt=>t.getFloorDevices(tt)))]);if(W||J!==f)return;$e.clear();const P=[];se&&(A.projectId!==se||A.rules.some(tt=>tt.projectId!==se))&&(Ie=!0),Ke=N.filter(tt=>tt.status==="rejected").length,Ie&&P.push("项目策略读取失败");const de=new Map;N.forEach((tt,rt)=>{const I=we[rt],he=Ft(a.scope,I);tt.status==="fulfilled"&&he&&me[rt]?.status==="rejected"&&Ke++,tt.status==="rejected"&&P.push(`${c.floors.find(ve=>ve.id===I)?.name??I} 场景读取失败`);const L=me[rt],Z=new Set(ja(L?.status==="fulfilled"?L.value:[],I,a.scope).map(ve=>ve.id));if(tt.status==="fulfilled")for(const ve of tt.value)ve.floorId!==I||he&&(!ve.actions.length||!ve.actions.every(Se=>Z.has(Se.deviceId)))||de.has(ve.id)||de.set(ve.id,ve)}),g=Array.from(de.values()),j=Ie?Ms:A,ne=Ie?"":se,E.clear();const Ee=[];we.forEach((tt,rt)=>{const I=me[rt];I?.status!=="fulfilled"&&($e.add(tt),P.push(`${c.floors.find(L=>L.id===tt)?.name??tt} 设备读取失败`));const he=I?.status==="fulfilled"?ja(I.value,tt,a.scope):[];E.set(tt,he),Ee.push(...he)}),x=Ee,fe=P.join("；"),(!r||!we.includes(r))&&(r=u.defaultCreateFloorId);const mt=D();F=[As(mt[0])],je=te(),O=!1;for(const[tt,rt]of Be)we.includes(rt.scene.floorId)?et(tt,rt.scene.floorId,J):Be.delete(tt)}function et(J,we,se){const Ie=async N=>{const A=Be.get(N);if(W||se!==f||!A||A.scene.floorId!==we)return;const me=++A.revision,P=()=>!W&&se===f&&Be.get(N)===A&&A.revision===me;try{const de=await t.getControlBatch(N);if(!P())return;if(de.batchId!==N)throw new Error("返回的回执批次不一致。");const Ee=Lr(de,A.scene),mt=De.find(tt=>tt.batchId===N);mt&&(mt.status=Ee),ae?.batchId===N&&(ae=de),Ee!=="pending"&&(Be.delete(N),[...Be.values()].some(tt=>tt.scene.floorId===we)||(y.get(we)?.(),y.delete(we),b.delete(we)))}catch(de){if(!P())return;G=de instanceof Error?de.message:"回执读取失败。"}M()};if(!y.has(we)){const N=t.subscribeFloorEvents(we,A=>{A.type==="control.receipt.updated"&&Ie(A.batchId)},()=>{b.delete(we);for(const[A,me]of Be)me.scene.floorId===we&&Ie(A)},()=>{!W&&se===f&&(b.add(we),M())});y.set(we,N)}Ie(J)}await U();function M(){if(Ns(e,M)||l&&s.deferWhileComposing(M))return;const J=B.trim().toLowerCase(),we=J?g.filter(I=>`${I.name} ${I.description}`.toLowerCase().includes(J)):g,se=j.rules.filter(I=>ku.has(I.category)),Ie=T==="all"?se:T==="cbm"?[]:se.filter(I=>I.category===T),N=T==="all"||T==="cbm",A=Re==="issues"?De.filter(I=>I.status!=="verified"):De,me=qs.find(I=>I.id===z)??qs[1],P=a.scope.canControlDevices,de=a.scope.canEditScenes,Ee=a.scope.canEditSettings,mt=a.scope.activeOverrides.find(I=>I.module==="settings"&&I.status==="active");Wa(e,"scenes",{scrollContext:[oe,n],body:`
          <div class="pacom-workspace-tools">
            ${s.render({placement:"content",tree:c,session:a,scope:n,isOpen:l})}
            <div class="pacom-workspace-actions">
              ${oe==="rules"?Ee?mt?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${ee?`<button type="button" class="pacom-badge ${be.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${be.length>0?`人工覆盖中：${be.length} 台 ${Le("chevron-down",12)}`:`全部自动托管 ${Le("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${Ce?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${De.length}）</button>
              ${oe==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${de?"":"disabled"}>${re?"收起表单":"+ 新建场景"}</button>`:oe==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${K?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:14px;">人工覆盖中设备<span class="pacom-heading-count">（${be.length}）</span></strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${Le("x",16)}</button>
              </div>
              ${be.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':be.map(I=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${o(I.name)}</div>
                            <div class="pacom-row-sub">${o(I.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${o(I.id)}" ${P?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${be.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${P?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${oe==="manual"}" data-scene-tab="manual">快捷场景${Ke===0?`（${g.length}）`:Ke<p.length?`（已读 ${g.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${oe==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${oe==="rules"}" data-scene-tab="rules">条件联动（${se.length+Me.length}）</button>
          </nav>

        ${Ce?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:15px;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${Le("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs" role="group" aria-label="场景日志筛选">
                  <button class="pacom-tab" aria-pressed="${Re==="all"}" data-log-filter="all">全部（${De.length}）</button>
                  <button class="pacom-tab" aria-pressed="${Re==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${A.length} 条</span>
              </div>
              ${!ee&&!A.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${A.map(I=>`
                    <div class="pacom-receipt-item" style="align-items:flex-start;">
                      <div style="display:flex; flex-direction:column; gap:2px;">
                        <div style="display:flex; align-items:center; gap:6px;">
                          <strong style="font-size:13px;">${o(I.device)}</strong>
                          <span class="pacom-badge pacom-badge--neutral">${o(I.source)}</span>
                        </div>
                        <span class="pacom-row-sub">${o(I.action)} ｜ ${o(I.at)}</span>
                      </div>
                      <span class="pacom-badge ${I.status==="verified"?"pacom-badge--online":I.status==="pending"?"pacom-badge--accent":I.status==="overridden"?"pacom-badge--warning":"pacom-badge--critical"}">
                        ${I.status==="verified"?"回读确认":I.status==="pending"?"等待回读":I.status==="overridden"?"覆盖跳过":"执行异常/超时"}
                      </span>
                    </div>`).join("")}
              </div>
            </aside>`:""}

        <div class="pacom-content-page">
          ${q?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(q)}</span></div>`:""}
          ${b.size?'<div class="pacom-alert-banner" role="status">场景回执连接已中断，重连后核对未完成的设备。</div>':""}
          ${fe?`<div class="pacom-alert-banner" role="status">${o(fe)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${G?`<div class="pacom-alert-banner">${o(G)}</div>`:""}

          ${oe==="manual"?`
              ${ae?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${o(ae.batchId)}</span>
                      </div>
                      <button class="pacom-btn pacom-btn--ghost" data-close-batch="1">关闭回执</button>
                    </div>
                    <div class="pacom-table-card">
                      <div class="pacom-table-wrap">
                        <table class="pacom-table">
                          <thead>
                            <tr>
                              <th>目标设备</th>
                              <th>下发指令</th>
                              <th>目标值</th>
                              <th>回读状态</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${ae.receipts.map(I=>`
                                <tr>
                                  <td><code style="font-size:12px;">${o(I.deviceId)}</code></td>
                                  <td>${o(I.command)}</td>
                                  <td>${o(String(I.targetValue))}${I.errorMessage?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${o(I.errorMessage)}</div>`:""}</td>
                                  <td>
                                    <span class="pacom-badge ${I.status==="verified_success"?"pacom-badge--online":I.status==="timeout"?"pacom-badge--critical":"pacom-badge--accent"}">${o(I.status)}</span>
                                  </td>
                                </tr>`).join("")}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>`:""}

              ${re?(()=>{const I=D();return`
                  <section class="pacom-section">
                    <h2 class="pacom-section-title">新建快捷场景（多设备动作编排）</h2>
                    <form class="pacom-settings-card" data-role="new-scene-form">
                      ${p.length>1||n.level==="all-projects"&&p.length>0?`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">目标楼层</span>
                              <span class="pacom-setting-desc">当前为多楼层范围，请明确新场景归属的具体楼层</span>
                            </div>
                            <div class="pacom-setting-control" style="width:min(320px,100%);">
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${O?"disabled":""}>
                                <option value="" disabled ${r?"":"selected"}>选择目标楼层</option>
                                ${p.map(he=>`<option value="${o(he)}" ${he===r?"selected":""}>${o(Cu(c,he))}</option>`).join("")}
                              </select>
                            </div>
                          </div>`:""}
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">场景名称与说明</span>
                          <span class="pacom-setting-desc">例如「实验区午休调光」「重要来访接待模式」</span>
                        </div>
                        <div class="pacom-setting-control" style="width:min(460px,100%); gap:8px;">
                          <input class="pacom-input" name="name" value="${o(ie)}" placeholder="场景名称" required />
                          <input class="pacom-input" name="description" value="${o(ce)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${F.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${O||I.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${I.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':F.map((he,L)=>{const Z=I.find(Se=>Se.id===he.deviceId)??I[0],ve=Tc(Z);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${L}" data-draft-dev="${L}" aria-label="目标设备" ${O?"disabled":""}>
                                ${I.map(Se=>`<option value="${o(Se.id)}" ${Se.id===he.deviceId?"selected":""}>${o(Se.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${L}" data-draft-cmd="${L}" aria-label="执行指令" ${O?"disabled":""}>
                                ${ve.map(Se=>`<option value="${Se.value}" ${he.command===Se.value?"selected":""}>${o(Se.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${L}" data-draft-val="${L}" value="${o(he.targetValue)}" placeholder="目标值" aria-label="目标值" ${O?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${L}" ${F.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!de||O||!r||I.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${o(B)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${Ke?"已读取的场景":`共 ${we.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${we.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${Ke?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:we.map(I=>{const he=ju(I),L=I.actions.slice(0,3).map(Z=>{const ve=x.find(_e=>_e.id===Z.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??Z.deviceId,Se=Z.command==="lighting.dimming"?`亮度 ${Z.targetValue}%`:Z.command==="hvac.setpoint"?`设温 ${Z.targetValue}°C`:Z.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${o(ve)} → ${o(Se)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong role="heading" aria-level="2" style="font-size:15px;">${o(I.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${he.map(Z=>`<span class="pacom-badge pacom-badge--accent">${o(Z)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${I.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${o(I.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${L}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${o(I.lastExecutedAt?I.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${o(I.id)}" ${P?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:oe==="schedule_oss"?ee?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${me.title}</div>
                    <span class="pacom-kpi-delta">${me.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${me.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${me.savedHours}</div>
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${be.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${qs.map(I=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${z===I.id}" data-oss-mode="${I.id}" ${P?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:15px;">${I.title}</strong>
                          <span class="pacom-badge ${z===I.id?"pacom-badge--online":"pacom-badge--neutral"}">${z===I.id?"当前生效":I.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${I.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${I.estSaving}</span>
                      </button>`).join("")}
                  </div>
                </section>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">${o(m)} 自动排程时间表</h2>
                    <button class="pacom-btn" data-go-settings="1">调整项目工作日历 →</button>
                  </div>
                  <div class="pacom-table-card">
                    <div class="pacom-table-wrap">
                      <table class="pacom-table">
                        <thead>
                          <tr>
                            <th>排程任务</th>
                            <th>24 小时覆盖时段</th>
                            <th>联动范围</th>
                            <th style="text-align:right;">启停状态</th>
                          </tr>
                        </thead>
                        <tbody>
                          ${je.map(I=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${o(I.name)}</span>
                                    ${I.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${o(I.windowLabel)}</div>
                                </td>
                                <td>${Iu(I.startHour,I.endHour,I.enabled)}</td>
                                <td><span class="pacom-row-sub">${o(I.scope)}</span></td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; align-items:center; gap:8px;">
                                    <span class="pacom-row-sub">${I.enabled?"已启用":"已暂停"}</span>
                                    <button
                                      type="button"
                                      class="pacom-switch"
                                      role="switch"
                                      aria-checked="${I.enabled}"
                                      aria-label="切换排程 ${o(I.name)}"
                                      data-toggle-schedule="${o(I.id)}"
                                      ${P?"":"disabled"}
                                    >
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </td>
                              </tr>`).join("")}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </section>`:'<section class="pacom-section"><p role="status">排程和优化启停数据尚未接入。</p></section>':`
                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">事件、传感联动与工时维保规则（IF → THEN / CBM）</h2>
                    <div class="pacom-tabs" role="group" aria-label="按系统筛选规则">
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(I=>{const he=I==="all"?"全部":Ir[I]??I,L=I==="all"?se.length+Me.length:I==="cbm"?Me.length:se.filter(Z=>Z.category===I).length;return`
                            <button type="button" class="pacom-tab" aria-pressed="${T===I}" data-rule-cat="${I}">
                              <span>${he}</span><span class="pacom-count-num">${L}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${Ie.map(I=>{const he=X===I.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${o(Ir[I.category]??I.category)}</span>
                                  <span>${o(I.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${I.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${o(I.summary)} ｜ 范围：${o(I.scopeLabel)} ｜ 回执：${o(I.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${o(I.id)}">${he?"收起逻辑":"查看逻辑"}</button>
                                <span class="pacom-row-sub">${I.enabled?"已启用":"已停用"}</span>
                                <button
                                  type="button"
                                  class="pacom-switch"
                                  role="switch"
                                  aria-checked="${I.enabled?"true":"false"}"
                                  aria-label="切换 ${o(I.name)}"
                                  data-toggle-strategy-rule="${o(I.id)}"
                                  data-rule-ver="${I.version}"
                                  data-rule-next="${!I.enabled}"
                                  ${Ee?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${he?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${ee?`<div><strong>IF 触发条件：</strong>${I.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":I.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${o(I.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${o(I.scopeLabel)} ｜ 当前版本：v${I.version} ｜ 最近同步：${o(I.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${N?Me.map(I=>{const he=Math.min(100,Math.round(I.runtimeHours/I.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${o(I.name)}</span>
                                      <span class="pacom-badge ${he>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${I.runtimeHours} / ${I.thresholdHours} h（${he}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${he}%; background:${he>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${o(I.equipment)} ｜ 上次重置：${o(I.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${I.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${I.enabled}" data-toggle-cbm="${o(I.id)}" aria-label="切换 ${o(I.name)}" ${Ee?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
    `}),s.bind(e,{onToggle:()=>{l=!l,M(),l&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{l=!1},onPick:I=>{n=I,u=Cr(c,I),h=u.projectId,p=u.scopeFloorIds,r=u.defaultCreateFloorId,m=u.scopeLabel,ae=null,ee||(De.length=0),Be.clear(),fe="",q="",G="",O=!0,M(),U().then(()=>M())}}),e.querySelectorAll("[data-scene-tab]").forEach(I=>{I.addEventListener("click",()=>{oe=I.dataset.sceneTab??"manual",q="",M()})}),e.querySelectorAll("[data-toggle-overrides]").forEach(I=>{I.addEventListener("click",()=>{K=!K,M()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{P&&(be=[],q="已释放全部人工覆盖设备，自动节能策略已恢复托管。",M())}),e.querySelectorAll("[data-release-one]").forEach(I=>{I.addEventListener("click",()=>{if(!P)return;const he=I.dataset.releaseOne;be=be.filter(L=>L.id!==he),q="已恢复该设备的自动策略托管。",M()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach(I=>{I.addEventListener("click",()=>{Ce=!Ce,M()})}),e.querySelectorAll("[data-log-filter]").forEach(I=>{I.addEventListener("click",()=>{Re=I.dataset.logFilter??"all",M()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{ae=null,M()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach(I=>{I.addEventListener("click",()=>{if(!P)return;const he=I.dataset.ossMode;if(!he)return;z=he;const L=qs.find(Z=>Z.id===he);q=`已切换至「${L?.title??he}」模式（明日预测启动 ${L?.predictedStart??""}）。`,M()})}),e.querySelectorAll("[data-toggle-schedule]").forEach(I=>{I.addEventListener("click",()=>{if(!P)return;const he=I.dataset.toggleSchedule,L=je.find(Z=>Z.id===he);L&&(L.enabled=!L.enabled,q=`排程「${L.name}」已${L.enabled?"恢复启用":"临时暂停"}。`,M())})}),e.querySelectorAll("[data-rule-cat]").forEach(I=>{I.addEventListener("click",()=>{T=I.dataset.ruleCat??"all",M()})}),e.querySelectorAll("[data-expand-rule]").forEach(I=>{I.addEventListener("click",()=>{const he=I.dataset.expandRule??null;X=X===he?null:he,M()})}),e.querySelectorAll("[data-toggle-cbm]").forEach(I=>{I.addEventListener("click",()=>{if(!Ee)return;const he=Me.find(L=>L.id===I.dataset.toggleCbm);he&&(he.enabled=!he.enabled,q=`工时维保规则「${he.name}」已${he.enabled?"启用":"停用"}。`,M())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach(I=>{I.addEventListener("click",async()=>{const he=h,L=f,Z=I.dataset.toggleStrategyRule,ve=j.rules.find(Se=>Se.id===Z&&Se.projectId===he);if(!(!Ee||!ve||O||ne!==he||n.level==="all-projects")){G="";try{if(await t.toggleRuntimeRule(ve.id,I.dataset.ruleNext==="true",ve.version),W||L!==f)return;const Se=await t.getRuntimeSettings(he);if(W||L!==f)return;if(Se.projectId!==he||Se.rules.some(_e=>_e.projectId!==he))throw new Error("返回的规则范围与当前项目不一致。");j=Se,q="条件联动规则已更新。"}catch(Se){if(W||L!==f)return;G=Se instanceof Error?Se.message:String(Se)}M()}})}),e.querySelectorAll("[data-toggle-create]").forEach(I=>{I.addEventListener("click",()=>{!de&&!re||(re=!re,M())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",I=>{const he=I.currentTarget.value;if(p.includes(he)){r=he;const L=D();F=[As(L[0])],G="",M()}});const tt=e.querySelector('[data-role="new-scene-form"]');tt?.querySelector('input[name="name"]')?.addEventListener("input",I=>{ie=I.currentTarget.value}),tt?.querySelector('input[name="description"]')?.addEventListener("input",I=>{ce=I.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!de||O)return;const I=D();F.push(As(I[0])),M()}),e.querySelectorAll("[data-del-draft-action]").forEach(I=>{I.addEventListener("click",()=>{if(!de)return;const he=Number(I.dataset.delDraftAction);F.length>1&&(F.splice(he,1),M())})}),e.querySelectorAll("[data-draft-dev]").forEach(I=>{I.addEventListener("change",()=>{if(!de)return;const he=F[Number(I.dataset.draftDev)];if(!he)return;he.deviceId=I.value;const L=D().find(Z=>Z.id===I.value);if(L&&!Er(L,he.command).ok){const Z=As(L);he.command=Z.command,he.targetValue=Z.targetValue}M()})}),e.querySelectorAll("[data-draft-cmd]").forEach(I=>{I.addEventListener("change",()=>{if(!de)return;const he=F[Number(I.dataset.draftCmd)];he&&(he.command=I.value)})}),e.querySelectorAll("[data-draft-val]").forEach(I=>{I.addEventListener("change",()=>{if(!de)return;const he=F[Number(I.dataset.draftVal)];he&&(he.targetValue=I.value)})});const rt=e.querySelector("[data-scene-search]");ln(rt,I=>{const he=I.currentTarget,L=he.selectionStart??he.value.length;B=he.value,M();const Z=e.querySelector("[data-scene-search]");Z&&(Z.focus(),Z.setSelectionRange(L,L))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void U().then(M)),e.querySelectorAll("[data-exec-scene]").forEach(I=>{I.addEventListener("click",async()=>{if(!P)return;G="";const he=g.find(Z=>Z.id===I.dataset.execScene),L=f;try{if(!he||O||$e.has(he.floorId)||I.disabled)return;I.disabled=!0;const Z=await t.executeScene(he.id);if(W||L!==f)return;const ve=Lr(Z,he);ve==="pending"&&(Be.set(Z.batchId,{scene:he,revision:0}),et(Z.batchId,he.floorId,L)),ae=Z,he.lastExecutedAt=Z.createdAt,De.unshift({id:`cmd-${Date.now()}`,batchId:ae.batchId,at:"刚刚",source:"快捷场景",device:he?.name??"快捷场景",action:`${ae.receipts.length} 台设备联动下发`,status:ve}),M()}catch(Z){if(W||L!==f)return;G=Z instanceof Error?Z.message:String(Z),M()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async I=>{if(I.preventDefault(),!de||O)return;const he=new FormData(I.currentTarget);ie=String(he.get("name")??ie),ce=String(he.get("description")??ce),G="";const L=r,Z=L?qu(c,L):"";if(!Z||!L||!p.includes(L)){G="当前无可用的已授权项目或楼层，无法创建场景。",M();return}const ve=D(),Se=[];for(let _e=0;_e<F.length;_e++){const Ne=F[_e];if(!Ne.deviceId){G=`第 ${_e+1} 条动作未选择有效目标设备。`,M();return}const ft=ve.find(vt=>vt.id===Ne.deviceId);if(!ft||ft.floorId&&ft.floorId!==L){G=`第 ${_e+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,M();return}const yt=Er(ft,Ne.command);if(!yt.ok){G=`第 ${_e+1} 条动作指令与设备能力不匹配：${yt.error}`,M();return}const wt=Lu(Ne.command,Ne.targetValue);if(!wt.ok){G=`第 ${_e+1} 条动作参数无效：${wt.error}`,M();return}Se.push({deviceId:Ne.deviceId,command:Ne.command,targetValue:wt.value})}try{await t.createScene({projectId:Z,floorId:L,name:ie,description:ce,actions:Se}),ie="",ce="",await U(),re=!1,q=`快捷场景已保存（共绑定 ${Se.length} 条联动动作）。`,M()}catch(_e){G=_e instanceof Error?_e.message:String(_e),M()}})}M();const V=()=>{W||(W=!0,window.removeEventListener("hashchange",V),f+=1,$())};return window.addEventListener("hashchange",V,{once:!0}),V}function Mu(e){return`<section class="pacom-settings-card pacom-project-directory" aria-label="可访问项目">
    <h3 class="pacom-section-title">项目 <span>${e.projects.length}</span></h3>
    ${e.projects.map(t=>{const a=e.buildings.filter(n=>n.projectId===t.id);return`<button type="button" class="pacom-project-directory-row" data-global-space-pick="project:${o(t.id)}">
        <span><strong>${o(t.name)}</strong><small>${o([...new Set([t.province,t.city].filter(Boolean))].join(""))}</small></span>
        <span>可见楼宇数量 ${a.length} ${Le("chevron-right",16)}</span></button>`}).join("")}
  </section>`}const qr={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function _o(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(a=>`
      <div class="pacom-setting-row">
        <div class="pacom-setting-meta">
          <span class="pacom-setting-title">
            <span>${o(a.name)}</span>
            <span class="pacom-badge pacom-badge--neutral">v${a.version}</span>
            <span class="pacom-badge pacom-badge--accent">${o(a.scopeLabel)}</span>
          </span>
          <span class="pacom-setting-desc">${o(a.summary)} ｜ 回执：${o(a.receiptSummary??"暂无回执")}</span>
        </div>
        <div class="pacom-setting-control">
          <span class="pacom-row-sub">${a.enabled?"已启用":"已停用"}</span>
          <button
            type="button"
            class="pacom-switch"
            role="switch"
            aria-checked="${a.enabled?"true":"false"}"
            aria-label="切换 ${o(a.name)}"
            data-toggle-rule="${o(a.id)}"
            data-rule-ver="${a.version}"
            data-rule-next="${!a.enabled}"
            ${t?"":"disabled"}
          >
            <span class="pacom-switch-thumb"></span>
          </button>
        </div>
      </div>`).join("")}async function Fu(e,t,a){let n="calendar",s=dn();const l=So();let i=!1;const c=Ua(await t.getSpatialTree(),a.scope);function u(Re){return Re.level!=="all-projects"&&c.projects.some(X=>X.id===Re.projectId)?Re.projectId:""}function h(Re=""){return{projectId:Re,calendar:{projectId:Re,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function p(Re){const X=c.projects.find(Ke=>Ke.id===Re)?.name??"当前项目",G=c.buildings.filter(Ke=>Ke.projectId===Re)[0],ee=G?c.floors.find(Ke=>Ke.buildingId===G.id):void 0,$e=G?`${X} / ${G.name}`:X,Be=G&&ee?`${G.name} ${ee.name}`:$e;return[{id:"nr-1",groupName:"暖通运维组",scope:$e,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:Be,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${X}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let r=u(s),m="",g=0,j=!1,x="",E=h(""),b=E.calendar.workdayStart,y=E.calendar.workdayEnd,$=!0,f=[];const W=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let O="flat";const ne=t.mode!=="demo",oe={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},z={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},T={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},ae={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let B=p(r),re="",ie="";async function ce(Re,X=!0){const q=++g;if(r=Re,m="",j=!!Re,x="",f=[],re="",ie="",B=p(Re),!Re){E=h(""),b=E.calendar.workdayStart,y=E.calendar.workdayEnd,j=!1,Ce();return}X&&Ce();try{const G=await t.getRuntimeSettings(Re);if(q!==g||r!==Re)return;E={...G,projectId:Re,calendar:{...G.calendar,projectId:Re}},m=Re,b=E.calendar.workdayStart,y=E.calendar.workdayEnd,j=!1,Ce()}catch(G){if(q!==g||r!==Re)return;const ee=Fa(G);m="",E=h(""),j=!1,x=ee.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${ee.detail}`,Ce()}}function K(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(X=>{const q=qr[X];return`
                <button type="button" class="pacom-unified-item" aria-current="${n===X}" data-stab="${X}">
                  ${Le(q.icon,16)}
                  <span>${q.label}</span>
                </button>`}).join("")}
      </nav>
    `}function Ce(){if(i&&l.deferWhileComposing(Ce))return;const Re=!!r&&!j&&!x&&m===r&&E.projectId===r,X=a.scope.canEditSettings&&Re,q=a.scope.activeOverrides.find(fe=>fe.module==="settings"&&fe.status==="active"),G=c.projects.find(fe=>fe.id===r)?.name??"当前项目",ee=Re?E.rules.filter(fe=>fe.category==="weather_area"):[],$e=Re?E.rules.filter(fe=>fe.category==="metering_carbon"):[],Be=Re?E.rules.filter(fe=>fe.category==="templates"):[],Ke=qr[n];Wa(e,"settings",{scrollContext:[n,r,s],menu:K(),status:j?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?q?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${Ke.label}</h2>
                <p class="pacom-unified-subtitle">${Ke.subtitle}</p>
              </div>
              ${l.render({placement:"content",tree:c,session:a,scope:s,maxGranularity:"project",isOpen:i})}
              ${q?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${q.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${o(q.approvedBy)} ｜ 到期自动收回：${o(q.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(q.reason)}</span>
                      </div>
                    </div>`:""}
              ${re?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(re)}</span></div>`:""}
              ${x?`<div class="pacom-alert-banner">${o(x)}</div>`:""}
              ${ie?`<div class="pacom-alert-banner">${o(ie)}</div>`:""}

              ${r?n==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${Re?`版本 v${E.calendar.version}`:j?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${o(b)}" aria-label="工作日上班时间" ${X?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${o(y)}" aria-label="工作日下班时间" ${X?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口（服务端下发）</span>
                          <span class="pacom-setting-desc">当前日历接口仅保存工作日起止时间，夜间值守窗口按服务端回读展示。</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${o(E.calendar.nightGuardStart)}" aria-label="夜间值守开始" disabled />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${o(E.calendar.nightGuardEnd)}" aria-label="夜间值守结束" disabled />
                        </div>
                      </div>
${ne?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${$?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${$}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${X?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${Re?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${X?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${ne?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${W.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${W.map(fe=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${o(fe.date)}</span><span class="pacom-badge pacom-badge--accent">${o(fe.mode)}</span></span>
                              <span class="pacom-setting-desc">${o(fe.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${o(fe.id)}" ${X?"":"disabled"}>移除</button>
                          </div>`).join("")}
                      <form data-add-sd-form class="pacom-setting-row pacom-calendar-exception">
                        <input class="pacom-input" name="date" type="date" required ${X?"":"disabled"} />
                        <input class="pacom-input" name="label" placeholder="说明（如：重要接待日 / 实验加班）" required ${X?"":"disabled"} />
                        <select class="pacom-select" name="mode" ${X?"":"disabled"}>
                          <option value="保持工作日工况">保持工作日工况</option>
                          <option value="全天节能值守">全天节能值守</option>
                        </select>
                        <button class="pacom-btn" type="submit" ${X?"":"disabled"}>+ 添加例外</button>
                      </form>
                    </div>
                  </section>`}

                  ${f.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${f.length} 条</span>
                        </div>
                        <div class="pacom-table-card">
                          <div class="pacom-table-wrap">
                            <table class="pacom-table">
                              <thead>
                                <tr>
                                  <th>规则名称</th>
                                  <th>原时间窗口</th>
                                  <th>变更后窗口</th>
                                  <th>影响评估</th>
                                </tr>
                              </thead>
                              <tbody>
                                ${f.map(fe=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${o(fe.ruleName)}</div>
                                        ${fe.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${o(fe.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${o(fe.beforeWindow)}</td>
                                      <td><strong>${o(fe.afterWindow)}</strong></td>
                                      <td>
                                        <span class="pacom-badge ${fe.conflictWarning?"pacom-badge--critical":"pacom-badge--accent"}">
                                          ${fe.conflictWarning?"交叠警告":"自动跟随"}
                                        </span>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:""}`:ne?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${n==="energy_weather"?"计费、气象基准参数尚未接入。":n==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${n==="energy_weather"?_o([...ee,...$e],X):n==="guardrails"?_o(Be,X):""}</section>`:n==="energy_weather"?`
                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">气象与面积口径</h2>
                        <span class="pacom-row-sub">用于能效归一化与负荷预测基准</span>
                      </div>
                      <div class="pacom-settings-card">
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">室外气象数据源</span>
                            <span class="pacom-setting-desc">自动接入室外温湿度与辐射数据，支撑暖通预冷与能耗基线修正</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!X||ne?"disabled":""}>
                              <option value="regional_station" ${oe.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${oe.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${o(G)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${o(oe.billingArea)}" aria-label="计费面积" ${X?"":"disabled"} />
                          </div>
                        </div>
                        ${_o(ee,X)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs" role="group" aria-label="电价方式">
                          <button class="pacom-tab" aria-pressed="${O==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-pressed="${O==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
                        </div>
                      </div>
                      <div class="pacom-settings-card">
                        ${O==="flat"?`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">综合电价参考（元 / kWh）</span>
                                <span class="pacom-setting-desc">用于数据分析中的月度节能金额估算</span>
                              </div>
                              <div class="pacom-setting-control">
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${o(oe.tariffYuan)}" aria-label="综合电价" ${X?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${o(oe.tariffPeak)}" aria-label="峰段电价" ${X?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${o(oe.tariffFlat)}" aria-label="平段电价" ${X?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${o(oe.tariffValley)}" aria-label="谷段电价" ${X?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${X?"":"disabled"}>
                              <option value="0.5271" ${oe.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${oe.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${_o($e,X)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${ne?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!X||ne?"disabled":""}>保存口径参数</button>
                        </div>
                      </div>
                    </section>`:n==="guardrails"?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">设备控制保护参数</h2>
                          <span class="pacom-badge pacom-badge--accent">防止误操作与设备空转</span>
                        </div>
                        <div class="pacom-settings-card">
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">空调允许设定温区（°C）</span>
                              <span class="pacom-setting-desc">前端控制抽屉与批量指令均不得超出此安全上下限</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${o(z.minTemp)}" aria-label="最低设定温度" ${X?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${o(z.maxTemp)}" aria-label="最高设定温度" ${X?"":"disabled"} />
                              <span class="pacom-row-sub">°C</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">人工覆盖自动释放时长</span>
                              <span class="pacom-setting-desc">手动控设备进入「人工覆盖」后，到达时长自动交回自动策略，避免整周忘关</span>
                            </div>
                            <div class="pacom-setting-control">
                              <select class="pacom-select" name="guardOverrideAutoRelease" data-guard-field="overrideAutoRelease" aria-label="人工覆盖自动释放时长" ${X?"":"disabled"}>
                                <option value="2h" ${z.overrideAutoRelease==="2h"?"selected":""}>2 小时后自动释放</option>
                                <option value="4h" ${z.overrideAutoRelease==="4h"?"selected":""}>4 小时后自动释放（推荐）</option>
                                <option value="eod" ${z.overrideAutoRelease==="eod"?"selected":""}>当日下班自动释放</option>
                                <option value="permanent" ${z.overrideAutoRelease==="permanent"?"selected":""}>仅手动释放（永久覆盖）</option>
                              </select>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">控制指令回读超时阈值（秒）</span>
                              <span class="pacom-setting-desc">边缘网关在规定时间内未收到硬件状态确认即标记超时并告警</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${o(z.readbackTimeoutSec)}" aria-label="回读超时阈值" ${X?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${ne?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!X||ne?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${_o(Be,X)}
                        </div>
                      </section>`:`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">定时简报与夜间静默</h2>
                        </div>
                        <div class="pacom-settings-card">
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">每日运行与能耗晨间简报</span>
                              <span class="pacom-setting-desc">定时汇总昨日能耗偏差、未结工单、舒适度达标与室外天气（首页亦可随时手动查看）</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${o(ae.dailyDigestTime)}" aria-label="每日简报发送时间" ${X?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ae.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${X?"":"disabled"}>
                                <span class="pacom-switch-thumb"></span>
                              </button>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">夜间静默免打扰（23:00 – 07:00）</span>
                              <span class="pacom-setting-desc">夜间静默一般与重要提醒，严重级别告警与网关中断仍自动穿透</span>
                            </div>
                            <div class="pacom-setting-control">
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ae.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${X?"":"disabled"}>
                                <span class="pacom-switch-thumb"></span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">告警超时自动派单</h2>
                          <span class="pacom-row-sub">引用「机构与账户」工作组定义</span>
                        </div>
                        <div class="pacom-settings-card">
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">严重告警持续超阈值自动派单</span>
                              <span class="pacom-setting-desc">告警持续未恢复达到设定分钟数时，自动创建运维工单并分派至对应处理组</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${o(T.delayMin)}" aria-label="自动派单延迟分钟数" ${X?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${T.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${X?"":"disabled"}>
                                <span class="pacom-switch-thumb"></span>
                              </button>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">默认派单处理组与防重保护</span>
                              <span class="pacom-setting-desc">同一告警若已关联未结工单，自动跳过建单以避免重复派单</span>
                            </div>
                            <div class="pacom-setting-control">
                              <select class="pacom-select" name="autoWoDefaultGroup" data-auto-wo="defaultGroup" aria-label="默认处理组" ${X?"":"disabled"}>
                                <option value="暖通运维组" ${T.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${T.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${T.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${T.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${X?"":"disabled"}>
                                <span class="pacom-switch-thumb"></span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">按工作组分流推送规则</h2>
                          <span class="pacom-row-sub">按专业工作组、负责空间与告警级别精准触达</span>
                        </div>
                        <div class="pacom-table-card">
                          <div class="pacom-table-wrap">
                            <table class="pacom-table">
                              <thead>
                                <tr>
                                  <th>接收工作组</th>
                                  <th>负责空间范围</th>
                                  <th>告警级别</th>
                                  <th>推送通道</th>
                                  <th style="text-align:right;">状态</th>
                                </tr>
                              </thead>
                              <tbody>
                                ${B.map(fe=>`
                                    <tr>
                                      <td><strong>${o(fe.groupName)}</strong></td>
                                      <td>${o(fe.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${o(fe.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${o(fe.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${fe.enabled}" data-toggle-nr="${o(fe.id)}" aria-label="切换 ${o(fe.groupName)} 通知规则" ${X?"":"disabled"}>
                                          <span class="pacom-switch-thumb"></span>
                                        </button>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:c.projects.length?Mu(c):'<p class="pacom-empty">暂无可访问的项目</p>'}
            </div>
          </div>`}),l.bind(e,{onToggle:()=>{i=!i,Ce(),i&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{i=!1},onPick:fe=>{s=fe;const be=u(fe);if(be!==r||!Re){ce(be,!0);return}Ce()}}),e.querySelectorAll("[data-stab]").forEach(fe=>{fe.addEventListener("click",()=>{n=fe.dataset.stab??"calendar",re="",ie="",Ce()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!X||ne||($=!$,re=`法定节假日自动跳过已${$?"开启":"关闭"}。`,Ce())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",fe=>{if(fe.preventDefault(),!X||ne)return;const be=new FormData(fe.currentTarget);W.push({id:`sd-${Date.now()}`,date:String(be.get("date")??""),label:String(be.get("label")??""),mode:String(be.get("mode")??"保持工作日工况")}),re="已添加特殊例外日期，当日自动覆盖默认节假日排程。",Ce()}),e.querySelectorAll("[data-del-sd]").forEach(fe=>{fe.addEventListener("click",()=>{if(!X||ne)return;const be=W.findIndex(De=>De.id===fe.dataset.delSd);be>=0&&W.splice(be,1),Ce()})}),e.querySelectorAll("[data-tariff-mode]").forEach(fe=>{fe.addEventListener("click",()=>{O=fe.dataset.tariffMode??"flat",Ce()})}),e.querySelectorAll("[data-energy-field]").forEach(fe=>{fe.addEventListener("change",()=>{if(!X||ne)return;const be=fe.dataset.energyField;be&&(oe[be]=fe.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!X||ne||(re=O==="flat"?`能耗计费与气象口径已保存（面积 ${oe.billingArea} m² ｜ 综合电价 ¥${oe.tariffYuan}/kWh ｜ 因子 ${oe.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${oe.tariffPeak} / 平 ¥${oe.tariffFlat} / 谷 ¥${oe.tariffValley}）。`,Ce())}),e.querySelectorAll("[data-guard-field]").forEach(fe=>{fe.addEventListener("change",()=>{if(!X||ne)return;const be=fe.dataset.guardField;be&&(z[be]=fe.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!X||ne||(re=`控制保护参数已保存（温区 ${z.minTemp}–${z.maxTemp}°C ｜ 超时 ${z.readbackTimeoutSec}s）。`,Ce())}),e.querySelectorAll("[data-auto-wo]").forEach(fe=>{fe.addEventListener("change",()=>{if(!X)return;const be=fe.dataset.autoWo;be&&(T[be]=fe.value),re="超时自动派单配置已更新。",Ce()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(fe=>{fe.addEventListener("click",()=>{if(!X)return;const be=fe.dataset.toggleAutowo;be&&(T[be]=!T[be],re="自动派单保护策略已更新。",Ce())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",fe=>{X&&(ae.dailyDigestTime=fe.currentTarget.value,re=`每日晨间简报发送时刻已更新为 ${ae.dailyDigestTime}。`,Ce())}),e.querySelectorAll("[data-notify-key]").forEach(fe=>{fe.addEventListener("click",()=>{if(!X)return;const be=fe.dataset.notifyKey;be&&(ae[be]=!ae[be],re="消息通知偏好已更新。",Ce())})}),e.querySelectorAll("[data-toggle-nr]").forEach(fe=>{fe.addEventListener("click",()=>{if(!X)return;const be=B.find(De=>De.id===fe.dataset.toggleNr);be&&(be.enabled=!be.enabled,re=`工作组「${be.groupName}」的分流推送规则已${be.enabled?"启用":"停用"}。`,Ce())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",fe=>{X&&(b=fe.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",fe=>{X&&(y=fe.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!Re||!r)return;const fe=g,be=r;ie="";try{const De=await t.previewCalendarImpact(be,b,y);if(fe!==g||r!==be)return;f=De,Ce()}catch(De){if(fe!==g||r!==be)return;ie=De instanceof Error?De.message:String(De),Ce()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!X||!r||m!==r||E.projectId!==r)return;const fe=g,be=r,De=E.calendar.version;ie="";try{const Me=await t.saveWorkCalendar(be,b,y,De);if(fe!==g||r!==be)return;E={...E,calendar:{...Me,projectId:be}},b=Me.workdayStart,y=Me.workdayEnd,re=`工作时间配置已保存至 v${Me.version}（工作日 ${Me.workdayStart}–${Me.workdayEnd}）`,f=[],Ce()}catch(Me){if(fe!==g||r!==be)return;ie=Me instanceof Error?Me.message:String(Me),Ce()}}),e.querySelectorAll("[data-toggle-rule]").forEach(fe=>{fe.addEventListener("click",async()=>{if(!X||!r||m!==r||E.projectId!==r)return;const be=fe.dataset.toggleRule,De=E.rules.find(D=>D.id===be);if(!De)return;const Me=g,F=r;ie="";try{if(await t.toggleRuntimeRule(be,fe.dataset.ruleNext==="true",De.version),Me!==g||r!==F)return;const D=await t.getRuntimeSettings(F);if(Me!==g||r!==F)return;E={...D,projectId:F,calendar:{...D.calendar,projectId:F}},m=F,re="策略状态与版本回执已更新。",Ce()}catch(D){if(Me!==g||r!==F)return;ie=D instanceof Error?D.message:String(D),Ce()}})})}await ce(r,!1)}const Ar="pacom.web.sidebar.collapsed",_u=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="var(--pacom-brand)" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="var(--pacom-brand)" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="var(--pacom-brand)" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="var(--pacom-brand)" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="var(--pacom-brand)" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Ti=[{id:"home",label:Ra.home,icon:"building-2"},{id:"analysis",label:Ra.analysis,icon:"chart-column"},{id:"alarms",label:Ra.alarms,icon:"triangle-alert"},{id:"scenes",label:Ra.scenes,icon:"sparkles"},{id:"settings",label:Ra.settings,icon:"settings-2"},{id:"deployment",label:Ra.deployment,icon:"network"}];function Bi(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn(Ra,e)?e:"home"}function Ht(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const On=new WeakMap;function Ru(e){On.get(e)?.()}async function zu(e,t,a,n,s,l){On.get(e)?.(),e.classList.remove("bare-login");const{adapter:i,clear:c}=hd(t);let u=a;const h=new Map;let p=Bi(),r=aa.persistent.getItem(Ar)==="1";const m=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",g=window.matchMedia("(max-width: 850px)");let j=!1,x=!1,E=!1,b="",y=!1,$=!1,f=!1;On.set(e,()=>{f=!0,c(),On.delete(e)});function W(L){return u.orgId||u.orgName?[{id:u.orgId??"org-current",name:u.orgName??"当前机构",projectCount:L}]:u.scope.deploymentAccess==="project-directory"||L===0&&u.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:L}]}const O=()=>u.scope.deploymentAccess==="project-directory";let ne=!O()&&i.listOrganizations?await i.listOrganizations().catch(()=>W(u.scope.allowedProjectIds.length)):W(u.scope.allowedProjectIds.length);if(f)return;let oe=i.getActiveOrganizationId?.()||ne[0]?.id||"",z="",T=!1,ae=null,B=0,re={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function ie(L){return u.scope.visibleModules.includes(L)}function ce(){if(ie(p))return;const L=Ti.find(Z=>ie(Z.id));if(!L&&!ie("account"))throw new Error("当前账号没有可访问的工作区。");p=L?.id??"account",history.replaceState(null,"","#"+p)}ce();function K(){return ne.find(L=>L.id===oe)??ne[0]??{id:u.orgId??"",name:u.orgName??"暂无机构信息",projectCount:0}}function Ce(L){if(L.logoUrl&&/^(?:https?:|blob:|\.{1,2}\/|\/(?!\/)|data:image\/(?:webp|jpeg|png);base64,)/i.test(L.logoUrl))return`<span class="pacom-org-mark" aria-hidden="true"><img src="${Ht(L.logoUrl)}" alt="" /></span>`;const Z=L.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${Ht(Z)}</span>`}async function Re(L,Z=X){if(!O()&&i.listOrganizations){const ve=await i.listOrganizations().catch(()=>W(L??u.scope.allowedProjectIds.length));if(Z!==X||$||f)return;ne=ve,oe=i.getActiveOrganizationId?.()||ne[0]?.id||""}else ne=W(L??u.scope.allowedProjectIds.length),oe=ne[0]?.id??""}let X=0,q="loading",G=[],ee=[],$e=new Map;async function Be(){if($||f)return;const L=++X;q="loading";let Z=!1;const ve=Se=>Se.catch(()=>(Z=!0,[]));G=[],ee=[],$e=new Map,re={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const Se=Ua(await i.getSpatialTree(),u.scope);if(L!==X)return;const _e=new Map(Se.projects.map(kt=>[kt.id,kt.name])),Ne=new Map(Se.buildings.map(kt=>[kt.id,[_e.get(kt.projectId),kt.name].join(" / ")])),ft=ie("deployment")?(Se.projectSpaces??[]).map(kt=>({id:kt.id,title:[_e.get(kt.projectId),kt.name].join(" / "),category:"共用区域",hash:"#deployment?"+new URLSearchParams({sec:"projects",scope:"project:"+kt.projectId,space:kt.id})})):[];if(O()){const kt=(jt,ea,ta,Za,Vt)=>({id:jt,title:ea,category:ta,hash:"#deployment?sec="+Za+"&scope="+encodeURIComponent(Vt)});ee=[...ft,...Se.projects.map(jt=>kt(jt.id,jt.name,"项目","projects","project:"+jt.id)),...Se.buildings.map(jt=>kt(jt.id,Ne.get(jt.id),"楼宇","buildings","building:"+jt.projectId+":"+jt.id)),...Se.floors.map(jt=>{const ea=Se.buildings.find(ta=>ta.id===jt.buildingId);return kt(jt.id,Ne.get(ea.id)+" / "+jt.name,"楼层","floors","floor:"+ea.projectId+":"+ea.id+":"+jt.id)})];return}const yt=ie("home");ee=[...ft,...yt?[...Se.projects.map(kt=>({id:kt.id,title:kt.name,category:"项目",hash:"#home?project="+encodeURIComponent(kt.id)})),...Se.buildings.map(kt=>({id:kt.id,title:Ne.get(kt.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(kt.id)})),...Se.floors.map(kt=>({id:kt.id,title:[Ne.get(kt.buildingId),kt.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(kt.id)}))]:[]],be(),await Re(Se.projects.length,L);const wt=[],vt=[],ot=[],Jt=[],na=new Map,oa=[];for(let kt=0;kt<Se.floors.length;kt+=6){if(L!==X)return;await Promise.all(Se.floors.slice(kt,kt+6).map(async jt=>{const ea=yt||(ie("alarms")||ie("scenes"))&&Ft(u.scope,jt.id),[ta,Za,Vt,xn]=await Promise.all([ea?ve(i.getFloorDevices(jt.id)):[],ie("alarms")?ve(i.listAlarms(jt.id)):[],ie("alarms")?ve(i.listWorkOrders(jt.id)):[],ie("scenes")?ve(i.listScenes(jt.id)):[]]),Da=Se.buildings.find(it=>it.id===jt.buildingId),ua=[Se.projects.find(it=>it.id===Da?.projectId)?.name,Da?.name,jt.name].filter(Boolean).join(" / ");if(ie("deployment")){const it="#deployment?sec=floors&floor="+encodeURIComponent(jt.id);jt.plan&&oa.push({id:jt.id,title:ua+" · 楼层图",category:"图纸",hash:it});for(const Ye of i.listFloorDocs?await ve(i.listFloorDocs(jt.id)):[])oa.push({id:Ye.id,title:ua+" · "+Ye.name,category:Ye.category,hash:it+"&tab=docs"})}const Ia=ja(ta,jt.id,u.scope);if(yt)for(const it of Ia)wt.push(it),na.set(it.id,ua);const la=nl(jt.id,u.scope,ta,Za,Vt);vt.push(...la.alarms),ot.push(...la.orders);const ma=new Set(Ia.map(it=>it.id)),We=Ft(u.scope,jt.id);Jt.push(...xn.filter(it=>it.floorId===jt.id&&(!We||it.actions.length>0&&it.actions.every(Ye=>ma.has(Ye.deviceId)))))}))}if(L!==X)return;G=oa.sort((kt,jt)=>kt.title.localeCompare(jt.title,"zh-CN",{numeric:!0})),$e=na,re={devices:wt,zones:yt?Se.zones:[],alarms:vt,workOrders:ot,scenes:Jt},B=vt.filter(kt=>kt.status==="active").length,A()}catch{Z=!0}finally{L===X&&(q=Z?"partial":"ready",be())}}function Ke(){const L=Ti.filter(ve=>ie(ve.id));let Z=!1;return L.map(ve=>`
        ${(ve.id==="settings"||ve.id==="deployment")&&!Z?(Z=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${ve.id}" data-route="${ve.id}" aria-current="${p===ve.id?"page":"false"}" aria-label="${ve.label}" title="${ve.label}">
          ${Le(ve.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${ve.label}</span>
          ${ve.id==="alarms"&&B>0?`<span class="pacom-nav-count" title="待处理告警 ${B} 条">${B}</span>`:""}
        </a>`).join("")}function fe(){const L=z.trim().toLowerCase(),Z=Ti.filter(ot=>ie(ot.id)),ve=L?Z.filter(ot=>ot.label.toLowerCase().includes(L)).slice(0,4):Z,Se=ie("home")?L?re.devices.filter(ot=>`${ot.name} ${ot.id} ${ot.category} ${$e.get(ot.id)??""}`.toLowerCase().includes(L)).slice(0,5):re.devices.slice(0,3):[],_e=ie("home")?L?re.zones.filter(ot=>ot.name.toLowerCase().includes(L)).slice(0,3):[]:[],Ne=ie("alarms")?L?re.alarms.filter(ot=>`${ot.title} ${ot.message} ${ot.id}`.toLowerCase().includes(L)).slice(0,4):re.alarms.filter(ot=>ot.status==="active").slice(0,2):[],ft=ie("alarms")?L?re.workOrders.filter(ot=>`${ot.title} ${ot.id}`.toLowerCase().includes(L)).slice(0,3):[]:[],yt=ie("scenes")?L?re.scenes.filter(ot=>`${ot.name} ${ot.description}`.toLowerCase().includes(L)).slice(0,3):[]:[],wt=ie("deployment")?L?G.filter(ot=>`${ot.title} ${ot.category}`.toLowerCase().includes(L)).slice(0,4):G.slice(0,2):[],vt=[];if(L){const ot=L.split(/\s+/),Jt=ee.filter(na=>ot.every(oa=>na.title.toLowerCase().includes(oa))).slice(0,6);Jt.length&&vt.push('<div class="pacom-search-group">空间目录</div>'+Jt.map(na=>`<button type="button" class="pacom-search-hit" data-search-hash="${Ht(na.hash)}"><span>${Ht(na.title)}</span><span class="pacom-badge pacom-badge--neutral">${na.category}</span></button>`).join(""))}return Se.length&&vt.push(`<div class="pacom-search-group">${L?"设备（首页）":"常用设备直达"}</div>`+Se.map(ot=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(ot.floorId)}&amp;device=${encodeURIComponent(ot.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ht(ot.name)}<small class="pacom-row-sub" style="display:block">${Ht($e.get(ot.id)??"")}</small></span><span class="pacom-badge ${ot.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${ot.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),_e.length&&vt.push('<div class="pacom-search-group">功能区</div>'+_e.map(ot=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(ot.floorId)}&amp;zone=${encodeURIComponent(ot.id)}"><span>${Ht(ot.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),Ne.length&&vt.push(`<div class="pacom-search-group">${L?"告警":"待处理告警"}</div>`+Ne.map(ot=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(ot.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ht(ot.title)}</span><span class="pacom-badge pacom-badge--warning">${ot.status==="active"?"待处理":"已确认"}</span></button>`).join("")),ft.length&&vt.push('<div class="pacom-search-group">运维工单</div>'+ft.map(ot=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(ot.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ht(ot.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),yt.length&&vt.push('<div class="pacom-search-group">场景</div>'+yt.map(ot=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${Ht(ot.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),wt.length&&vt.push('<div class="pacom-search-group">图纸与工程文档</div>'+wt.map(ot=>`<button type="button" class="pacom-search-hit" data-search-hash="${ot.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ht(ot.title)}</span><span class="pacom-badge pacom-badge--neutral">${Ht(ot.category)}</span></button>`).join("")),ve.length&&vt.push('<div class="pacom-search-group">工作区</div>'+ve.map(ot=>`<button type="button" class="pacom-search-hit" data-search-hash="#${ot.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${Le(ot.icon,14)}${Ht(ot.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),q!=="ready"&&vt.push(`<div class="pacom-nav-empty" role="status">${q==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),vt.length?vt.join(""):`<div class="pacom-nav-empty">未找到与「${Ht(z)}」匹配的设备、区域、告警、工单或图纸</div>`}function be(){const L=e.querySelector('[data-role="cmd-body"]');if(!T||!L)return;const Z=document.activeElement,ve=Z&&L.contains(Z)?Z.dataset.searchHash:void 0;L.innerHTML=fe(),De(L),ve&&(L.querySelector(`[data-search-hash="${CSS.escape(ve)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function De(L){L.querySelectorAll("[data-search-hash]").forEach(Z=>{Z.addEventListener("click",()=>{const ve=Z.dataset.searchHash||"#home";T=!1,z="",D(),j=!1,window.location.hash===ve?(p=Bi(),Ee(!0)):window.location.hash=ve})})}function Me(){T=!1,D();const L=g.matches&&!j?"mobile-menu-btn":"open-cmd";(ae?.isConnected?ae:e.querySelector(`[data-role="${L}"]`))?.focus(),ae=null}function F(){const L=document.activeElement;ae=L instanceof HTMLElement&&L!==document.body?L:null,x=!1,me(),T=!0,D()}function D(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!T)return;const L=document.createElement("div");L.className="pacom-cmd-scrim",L.dataset.role="cmd-scrim",L.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${Le("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${Ht(z)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${fe()}
        </div>
      </div>
    `,e.appendChild(L),L.addEventListener("click",Se=>{Se.target===L&&Me()});const Z=L.querySelector('[data-role="cmd-input"]'),ve=L.querySelector('[data-role="cmd-body"]');ve&&De(ve),L.addEventListener("keydown",Se=>{if(Se.isComposing||Se.keyCode===229)return;const _e=Array.from(L.querySelectorAll("[data-search-hash]")),Ne=_e.indexOf(document.activeElement);if(_e.length&&(Se.key==="ArrowDown"||Se.key==="ArrowUp"))Se.preventDefault(),_e[Se.key==="ArrowDown"?(Ne+1)%_e.length:Ne<=0?_e.length-1:Ne-1]?.focus();else if(Se.key==="Tab"){const ft=_e.at(-1)??Z;Se.shiftKey&&document.activeElement===Z?(Se.preventDefault(),ft?.focus()):!Se.shiftKey&&document.activeElement===ft&&(Se.preventDefault(),Z?.focus())}}),Z?.focus(),Z?.addEventListener("input",Se=>{z=Se.currentTarget.value,be()})}let te=!1;function je(){return!O()&&u.role==="org_admin"&&!!i.createOrganization}function U(){if(!x)return"";const L=u.displayName.slice(0,1)||"U",Z=je();return`
      <div class="pacom-org-popover ${r?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${b?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${Ht(b)}</div>`:""}
        ${ne.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':ne.map(ve=>{const Se=ve.id===oe;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${Se}" data-pop-org="${Ht(ve.id)}" ${y?"disabled":""}>
                    ${Ce(ve)}
                    <span class="pacom-pop-text">
                      <b>${Ht(ve.name)}</b>
                      <small>${ve.projectCount>0?`${ve.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${Se?Le("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${Z?E?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${y?"disabled":""}>创建</button>
                </form>`:`
                <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="toggle-new-org">
                  <span class="pacom-pop-icon" aria-hidden="true">${Le("plus",16)}</span>
                  <span class="pacom-pop-text">新建机构</span>
                </button>`:""}

        <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-icon" aria-hidden="true">${Le("settings",16)}</span>
          <span class="pacom-pop-text">机构与权限</span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-avatar" aria-hidden="true">${Ht(L)}</span>
          <span class="pacom-pop-text">
            <b>${Ht(u.displayName)}</b>
            <small>${Ht(u.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout" ${te?"disabled":""}>
          <span class="pacom-pop-icon" aria-hidden="true">${Le("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let et=null,M=0,V=null;function J(){const L=e.querySelector(".pacom-skip-to-content");L&&(L.hidden=!V);const Z=g.matches&&V?e.querySelector(".pacom-mobile-bar"):V;l?.(Z)}function we(L){L.target instanceof HTMLElement&&(V=L.target,J())}function se(){M++,V=null,J(),et?.(),et=null}async function Ie(L){se(),p!=="deployment"&&h.clear();const Z=M,ve=new Proxy(i,{get(_e,Ne){const ft=Reflect.get(_e,Ne);if(typeof ft!="function")return ft;const yt=()=>{if(Z!==M)throw new DOMException("工作区已关闭","AbortError")};return(...wt)=>{yt();const vt=ft.apply(_e,wt);return vt instanceof Promise?vt.then(ot=>(yt(),ot)):vt}}}),Se=_e=>{Z===M?et=_e??null:_e?.()};ce(),document.title=`${Ra[p]} ｜ PACOM Station`;try{switch(p){case"home":Se(await xu(L,ve,u));return;case"analysis":await zd(L,ve,u);return;case"alarms":await qd(L,ve,u);return;case"scenes":Se(await Au(L,ve,u));return;case"settings":await Fu(L,ve,u);return;case"deployment":Se(await bu(L,ve,u,K().name,_e=>{Z!==M||f||$||(u=_e,s?.(_e),A(),Be())},h));return;case"account":await jd(L,ve,u,_e=>{Z===M&&(u=_e,s?.(_e),A(),me())},N);return}}catch(_e){if(Z===M)throw _e}}async function N(){if(te||f)return;te=!0,b="",x&&me();let L=!1;try{await i.logout(),L=!0}catch(Z){(typeof Z=="object"&&Z!==null&&"status"in Z?Z.status:void 0)===401&&(await i.getSession().catch(()=>u)||(L=!0))}finally{te=!1}if(!f){if(!L){const Z="未能确认退出登录，请重试。";if($){const ve=e.querySelector('[role="status"]');ve&&(ve.textContent=Z)}else b=Z,x=!0,me();return}x=!1,j=!1,T=!1,zl(),he(),window.location.hash="#login",n()}}function A(){const L=e.querySelector('[data-role="nav-list"]');if(!L)return;const Z=document.activeElement,ve=Z instanceof HTMLElement&&L.contains(Z)?Z.dataset.route:void 0;L.innerHTML=Ke(),ve&&L.querySelector(`[data-route="${CSS.escape(ve)}"]`)?.focus({preventScroll:!0})}function me(){e.querySelector('[data-role="org-popover"]')?.remove();const L=e.querySelector('[data-role="org-menu-btn"]');if(L&&L.setAttribute("aria-expanded",String(x)),!x)return;const Z=document.createElement("div");Z.innerHTML=U().trim();const ve=Z.firstElementChild;ve&&(e.appendChild(ve),de())}async function P(L){if(!i.switchOrganization||y)return;y=!0,b="";const Z=dn();let ve=!1;$=!0,h.clear(),s?.(null),X++,se(),c(),x=!1,T=!1,B=0,G=[],ee=[],$e.clear(),re={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},zl();const Se=(Ne,ft=!1)=>{f||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${Ht(Ne)}</p>${ft?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void _e()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void N()))},_e=async()=>{Se("正在确认机构和访问范围…");try{const Ne=await i.getSession();if(f)return;if(!Ne){he(),window.location.hash="#login",n();return}if(ve&&(Ne.orgId??(i.mode==="demo"?i.getActiveOrganizationId?.():""))!==L)throw new Error("会话尚未确认目标机构，请重新读取。");const[ft,yt]=await Promise.all([i.getSpatialTree(),i.listOrganizations?.()]);if(f)return;u=Ne,s?.(Ne),ne=yt??W(ft.projects.length),oe=Ne.orgId??i.getActiveOrganizationId?.()??"",ka({level:"all-projects"}),$=!1,y=!1,j=!1,E=!1,p="home",history.replaceState(null,"","#home"),await Ee(!0),Be()}catch(Ne){Se(Ne instanceof Error?Ne.message:"机构权限加载失败。",!0)}};Se("正在切换机构…");try{await i.switchOrganization(L),ve=!0,f||await _e()}catch(Ne){if(f)return;typeof Ne=="object"&&Ne!==null&&"status"in Ne&&Ne.status===403?($=!1,y=!1,x=!0,b=Ne instanceof Error?Ne.message:"无权切换机构",s?.(u),ka(Z),await Ee(!0),Be()):Se(Ne instanceof Error?Ne.message:"未能确认机构切换结果。",!0)}}function de(){e.querySelectorAll("[data-pop-org]").forEach(L=>{L.addEventListener("click",()=>{const Z=L.dataset.popOrg;if(Z){if(Z===oe){x=!1,b="",me();return}P(Z)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",L=>{L.stopPropagation(),b="",E=!E,me(),E&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async L=>{if(L.preventDefault(),!je()||!i.createOrganization||y)return;const Z=new FormData(L.currentTarget),ve=String(Z.get("orgName")??"").trim();if(!ve)return;y=!0,b="",me();let Se;try{Se=await i.createOrganization(ve)}catch(_e){y=!1,b=_e instanceof Error&&_e.message.trim()?_e.message.trim():"新建机构失败，请稍后重试。",me();return}y=!1,await P(Se.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(L=>{L.addEventListener("click",()=>{x=!1,E=!1,j=!1,p="account",window.location.hash==="#account"?Ee(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{N()})}async function Ee(L){if($||f)return;const Z=e.querySelector('[data-role="main-stage"]');if(!L&&Z){const Se=e.querySelector(".pacom-nav-rail");Se&&(Se.classList.toggle("is-collapsed",r&&!g.matches),Se.classList.toggle("is-mobile-open",j),Se.inert=g.matches&&!j);const _e=e.querySelector('[data-role="mobile-scrim"]');_e&&_e.classList.toggle("is-open",j),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(j)),me();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${p}-content" hidden>跳至${p==="deployment"?"部署":Ra[p]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${j}" aria-label="打开导航菜单">
            ${Le("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${Ra[p]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${Ht(u.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${j?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${r&&!g.matches?"is-collapsed":""} ${j?"is-mobile-open":""}" aria-label="主导航" ${g.matches&&!j?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${_u}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${r?"展开侧栏":"收起侧栏"}" aria-label="${r?"展开侧栏":"收起侧栏"}">
              ${Le("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${m}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${Le("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${m}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${Ke()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${p==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${x}" aria-label="${Ht(K().name)}，机构与账户" title="${Ht(K().name)} ｜ ${Ht(u.displayName)}">
              ${Ce(K())}
              <span class="pacom-org-name">${Ht(K().name)}</span>
              ${Le("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{r=!r,x=!1,aa.persistent.setItem(Ar,r?"1":"0");const Se=e.querySelector(".pacom-nav-rail"),_e=e.querySelector('[data-role="toggle-sidebar"]');Se&&Se.classList.toggle("is-collapsed",r),_e&&(_e.title=r?"展开侧栏":"收起侧栏",_e.setAttribute("aria-label",_e.title),_e.innerHTML=Le("panel-left",16)),me()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",F),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{j=!j,Ee(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{j=!1,x=!1,Ee(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",Se=>{Se.stopPropagation(),x=!x,x||(b=""),me()}),e.querySelector('[data-role="nav-list"]')?.addEventListener("click",Se=>{if(Se.button!==0||Se.ctrlKey||Se.metaKey||Se.shiftKey||Se.altKey)return;const _e=Se.target instanceof Element?Se.target.closest("a[data-route]"):null;_e?.dataset.route===p&&(j&&_e.hash!==window.location.hash||(Se.preventDefault(),j&&(j=!1,Ee(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),e.querySelector(".pacom-skip-to-content")?.addEventListener("click",Se=>{Se.preventDefault(),j&&(j=!1,Ee(!1));const _e=e.querySelector(".pacom-workspace-content");_e&&(_e.scrollTop=0,_e.focus())}),me(),D();const ve=e.querySelector('[data-role="main-stage"]');ve&&await Ie(ve)}const mt=L=>{const Z=L.target;x&&!Z?.closest('[data-role="org-popover"]')&&!Z?.closest('[data-role="org-menu-btn"]')&&(x=!1,b="",me())},tt=L=>{if(L.isComposing||L.keyCode===229||$||f)return;const Z=(L.metaKey||L.ctrlKey)&&L.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){Z&&L.preventDefault();return}if(Z){L.preventDefault(),T?Me():F();return}L.key==="Escape"&&(T?(L.preventDefault(),L.stopImmediatePropagation(),Me()):x?(L.preventDefault(),L.stopImmediatePropagation(),x=!1,b="",me(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):j&&(L.preventDefault(),L.stopImmediatePropagation(),j=!1,Ee(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},rt=()=>{if($||f)return;c(),p=Bi(),x=!1,j=!1,T=!1,Ee(!0),Be()},I=()=>{j=!1,J(),Ee(!1)};function he(){f=!0,h.clear(),X++,se(),c(),e.removeEventListener("pacom-workspace-header",we),document.removeEventListener("click",mt),document.removeEventListener("keydown",tt,!0),g.removeEventListener("change",I),window.removeEventListener("hashchange",rt),On.get(e)===he&&On.delete(e)}On.set(e,he),e.addEventListener("pacom-workspace-header",we),document.addEventListener("click",mt),document.addEventListener("keydown",tt,!0),g.addEventListener("change",I),window.addEventListener("hashchange",rt),await Ee(!0),Be()}const an=["password","sms"];function Ri(e){return/^[^\s@]+@[^\s@]+$/.test(Ot(e))}function zi(e){const t=ni(e);return t==="cn"||t==="phone"}const zo=new WeakMap;function Ou(e){zo.get(e)?.()}function Nu(e,t,a,n){zo.get(e)?.(),e.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";const s=t.authCapabilities,l=s.has("password-phone"),i=s.has("password-username"),c=s.has("password-email"),u=c&&!l&&!i,h=l&&!c&&!i,p=id(s),r=p??"登录账号",m=typeof a=="function"?void 0:a.reconnect;let g=!1,j=!1;const x=(n?.prefillAccount??"").trim();let E=u&&!Ri(x)?"":x,b="",y=zi(x)?x:"",$="",f=!1,W=(n?.notice??"").trim(),O={},ne="",oe=!1,z="",T=0,ae=null,B=0,re=null,ie=1,ce="",K="",Ce="",Re="",X=!1,q=!1,G={},ee="",$e=0,Be=null,Ke=0,fe=null,be=null,De=null,Me=null,F=!1;const D=ml(e);function te(L){L.key==="Escape"&&re&&(L.preventDefault(),de())}function je(){T=0,ae!==null&&(window.clearInterval(ae),ae=null)}function U(){$e=0,Be!==null&&(window.clearInterval(Be),Be=null)}function et(){be?.(),be=null,De?.(),De=null}function M(){F=!0,Me?.(),Me=null,et(),D.destroy(),je(),U(),document.removeEventListener("keydown",te),e.classList.remove("bare-login"),zo.get(e)===M&&zo.delete(e)}document.addEventListener("keydown",te),zo.set(e,M);function V(L=60){je(),T=L,ae=window.setInterval(()=>{T-=1,T<=0&&je();const Z=e.querySelector('[data-act="send-sms"]');Z&&(Z.disabled=T>0,Z.textContent=T>0?`${T} 秒后重发`:z?"重新获取":"获取验证码")},1e3)}function J(L=60){U(),$e=L,Be=window.setInterval(()=>{$e-=1,$e<=0&&U();const Z=e.querySelector('[data-act="reset-resend"]');Z&&(Z.disabled=$e>0||q,Z.textContent=$e>0?`${$e} 秒后重发`:"重新获取")},1e3)}function we(L){W=L.trim();const Z=e.querySelector('[data-role="login-notice"]');if(!W){Z?.remove();return}if(Z){const Se=Z.querySelector("span");Se&&(Se.textContent=W);return}const ve=e.querySelector(".au-h1");ve&&ve.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${fo}<span>${o(W)}</span></div>`)}function se(){const L=e.querySelector("#au-login-ferr");if(L)if(ne){L.hidden=!1;const Z=L.querySelector('[data-role="ferr-text"]');Z&&(Z.textContent=ne)}else L.hidden=!0}function Ie(L){const Z=e.querySelector(`.au-field[data-f="${L}"]`),ve=e.querySelector(`#au-${L}`),Se=e.querySelector(`#au-${L}-err`),_e=O[L]??"";Z?.classList.toggle("bad",!!_e),ve?.setAttribute("aria-invalid",_e?"true":"false"),Se&&(Se.textContent=_e)}function N(L,Z){const ve=L.querySelector(`.au-field[data-f="${Z}"]`),Se=L.querySelector(`#au-${Z}`),_e=L.querySelector(`#au-${Z}-err`),Ne=G[Z]??"";ve?.classList.toggle("bad",!!Ne),Se?.setAttribute("aria-invalid",Ne?"true":"false"),_e&&(_e.textContent=Ne)}function A(L){const Z=L.querySelector("#au-rs-ferr");if(Z)if(ee){Z.hidden=!1;const ve=Z.querySelector('[data-role="rs-ferr-text"]');ve&&(ve.textContent=ee)}else Z.hidden=!0}function me(){const L=e.querySelector('form[data-form="login"] fieldset'),Z=e.querySelector('form[data-form="login"] button[type="submit"]');L&&(L.disabled=oe),Z&&(Z.disabled=oe,Z.innerHTML=oe?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function P(L,Z){D.close(),fe=Z??(document.activeElement instanceof HTMLElement?document.activeElement:null),re=L,tt(),L==="reset"?e.querySelector(ie===1?"#au-rs_id":"#au-rs_code")?.focus():e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function de(L=!0){if(!re)return;D.close(),re=null,Ke+=1,q=!1,U(),et(),tt();const Z=fe;fe=null,L&&Z&&document.contains(Z)&&Z.focus({preventScroll:!0})}function Ee(L){const Z=L?"au-account-scrim is-no-anim":"au-account-scrim";if(ie===1){const Se=ce.trim().length>0&&!q;return`
        <div class="${Z}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Jo}</button>
            </div>
            <div class="db">
              <p class="au-dlead">${s.has("password-reset")?"输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。":zs["password-reset"]}</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${q?"disabled":""}>
                  <div class="au-field ${G.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(ce)}" aria-invalid="${G.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${o(G.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${ee?"":"hidden"}>
                    ${on}
                    <span data-role="rs-ferr-text">${o(ee)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${Se?"":"disabled"}>
                ${q?'<span class="au-spinner" aria-hidden="true"></span><span>发送中…</span>':"<span>发送验证码</span>"}
              </button>
            </div>
          </section>
        </div>
      `}return`
      <div class="${Z}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Jo}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${fo}<span>如该账户已注册，验证码已发送至 ${o(K)}</span></span>
              <button type="button" class="au-notice-action" data-act="reset-back-step1" ${q?"disabled":""}>更换账户</button>
            </div>
            <form id="au-reset-confirm-form" novalidate>
              <fieldset ${q?"disabled":""}>
                <div class="au-field ${G.rs_code?"bad":""}" data-f="rs_code">
                  <div class="au-lab">
                    <label for="au-rs_code">验证码</label>
                    <span>
                      <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-rs-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-rs-novcode-pop"><span>收不到验证码？</span></button>
                      <span id="au-rs-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                        <span class="ws-info-text">请确认邮箱或手机号码无误，并检查垃圾邮件或短信拦截记录；如仍未收到，请联系机构管理员或发送邮件至 support@pacom.cn。</span>
                      </span>
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_code" name="rs_code" class="au-in has-code-btn" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Ce)}" aria-invalid="${G.rs_code?"true":"false"}" />
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${$e>0||q?"disabled":""}>
                      ${$e>0?`${$e} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${o(G.rs_code??"")}</p>
                </div>

                <div class="au-field ${G.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${mo("au-rs-pwd-info","设置新密码说明",tl)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${X?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Re)}" aria-invalid="${G.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${X?"隐藏密码":"显示密码"}">
                      ${X?$n:yn}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${o(G.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${ee?"":"hidden"}>
                  ${on}
                  <span data-role="rs-ferr-text">${o(ee)}</span>
                </div>
              </fieldset>
            </form>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="submit" form="au-reset-confirm-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-confirm" ${q?"disabled":""}>
              ${q?'<span class="au-spinner" aria-hidden="true"></span><span>正在重置…</span>':"<span>确认重置</span>"}
            </button>
          </div>
        </section>
      </div>
    `}function mt(L){return re?re==="reset"?Ee(L):re==="contact"?yc():"":""}function tt(){const L=e.querySelector('[data-role="modal-host"]');if(!L)return;const Z=L.childElementCount>0;if(et(),D.close(),L.innerHTML=mt(Z),!re)return;be=xc(L.querySelector(".au-account-dlg")),De=Sc(L),L.querySelectorAll('[data-act="close-modal"]').forEach(ft=>{ft.addEventListener("click",()=>de())}),L.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",ft=>{ft.target===ft.currentTarget&&de()});const ve=L.querySelector("#au-rs_id"),Se=L.querySelector('[data-role="reset-submit"]');ve?.addEventListener("input",()=>{ce=ve.value,Se&&(Se.disabled=ce.trim().length===0||q),(G.rs_id||ee)&&(delete G.rs_id,ee="",N(L,"rs_id"),A(L))}),L.querySelector("#au-reset-form")?.addEventListener("submit",async ft=>{if(ft.preventDefault(),q)return;G={},ee="";const yt=Ot(ve?.value??ce);ce=yt;const wt=Bs(yt);if(wt){G.rs_id=wt,N(L,"rs_id"),ve?.focus({preventScroll:!0});return}const vt=++Ke;q=!0,tt();try{const ot=await t.sendVerificationCode({target:yt,purpose:"reset"});if(F||re!=="reset"||vt!==Ke)return;q=!1,K=ot.maskedTarget||bn(yt),Ce="",Re="",G={},ee="",ie=2,J(ot.cooldownSeconds||60),tt(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(ot){if(F||re!=="reset"||vt!==Ke)return;q=!1,ee=ot instanceof Error?ot.message:"暂时无法发送验证码，请稍后再试。",tt(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),L.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{q||(Ke+=1,U(),ie=1,Ce="",Re="",G={},ee="",tt(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const _e=L.querySelector("#au-rs_code"),Ne=L.querySelector("#au-rs_pwd");_e?.addEventListener("input",()=>{Ce=_e.value.replace(/\D/g,"").slice(0,6),_e.value=Ce,(G.rs_code||ee)&&(delete G.rs_code,ee="",N(L,"rs_code"),A(L))}),Ne?.addEventListener("input",()=>{Re=Ne.value,(G.rs_pwd||ee)&&(delete G.rs_pwd,ee="",N(L,"rs_pwd"),A(L))}),L.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",ft=>{X=!X;const yt=ft.currentTarget;if(Ne){const wt=Ne.selectionStart,vt=Ne.selectionEnd;Ne.type=X?"text":"password",Ne.focus({preventScroll:!0}),wt!==null&&vt!==null&&Ne.setSelectionRange(wt,vt)}yt.setAttribute("aria-label",X?"隐藏密码":"显示密码"),yt.innerHTML=X?$n:yn}),L.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if($e>0||q)return;const ft=Ot(ce),yt=++Ke,wt=L.querySelector('[data-act="reset-resend"]');wt&&(wt.disabled=!0,wt.textContent="发送中…"),ee="",A(L);try{const vt=await t.sendVerificationCode({target:ft,purpose:"reset"});if(F||re!=="reset"||ie!==2||yt!==Ke)return;K=vt.maskedTarget||bn(ft),J(vt.cooldownSeconds||60),wt&&(wt.disabled=!0,wt.textContent=`${$e} 秒后重发`),_e?.focus({preventScroll:!0})}catch(vt){if(F||re!=="reset"||ie!==2||yt!==Ke)return;wt&&(wt.disabled=!1,wt.textContent="重新获取"),ee=vt instanceof Error?vt.message:"暂时无法发送验证码，请稍后再试。",A(L)}}),L.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async ft=>{if(ft.preventDefault(),q)return;G={},ee="",/^\d{6}$/.test(Ce.trim())||(G.rs_code="请输入 6 位验证码");const yt=al(Re);if(yt&&(G.rs_pwd=yt),N(L,"rs_code"),N(L,"rs_pwd"),A(L),Object.keys(G).length>0){const vt=Object.keys(G)[0];L.querySelector(`#au-${vt}`)?.focus({preventScroll:!0});return}const wt=Ot(ce);q=!0,tt();try{if(await t.confirmPasswordReset({account:wt,verificationCode:Ce.trim(),newPassword:Re}),F)return;de(!1),E=u&&!Ri(wt)?"":wt,b="",zi(wt)&&(y=wt),ne="",O={},g?I("password",!1):(rt(),se()),we("密码已重置，请使用新密码登录"),e.querySelector(E?"#au-pwd":"#au-id")?.focus({preventScroll:!0})}catch(vt){if(F||re!=="reset")return;q=!1,ee=vt instanceof Error?vt.message:"验证码不正确或已过期，请检查后重试。",tt(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function rt(){D.close();const L=`
      <span data-role="login-novcode-wrap" ${z?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,Z=g?`
        <div class="au-field ${O.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(y)}" aria-invalid="${O.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${T>0?"disabled":""}>
              ${T>0?`${T} 秒后重发`:z?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${o(O.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${!s.has("sms-login")&&!m?zs["sms-login"]:z?`验证码已发送至 ${o(z)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${O.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">${r}</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="${u?"email":h?"tel":"text"}" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(E)}" aria-invalid="${O.id?"true":"false"}" />
          </div>
          ${p?"":`<p class="au-hint" role="status">${od}</p>`}
          <p class="au-err" id="au-id-err" aria-live="polite">${o(O.id??"")}</p>
        </div>
      `,ve=g?`
        <div class="au-field ${O.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${L}
          </div>
          <div class="au-ctl">
            <input id="au-scode" name="scode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o($)}" aria-invalid="${O.scode?"true":"false"}" />
          </div>
          <p class="au-err" id="au-scode-err" aria-live="polite">${o(O.scode??"")}</p>
        </div>
      `:`
        <div class="au-field ${O.pwd?"bad":""}" data-f="pwd">
          <div class="au-lab">
            <label for="au-pwd">密码</label>
            <button type="button" class="au-textbtn au-login-forgot" data-act="open-reset"><span>忘记密码？</span></button>
          </div>
          <div class="au-ctl">
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${j?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(b)}" aria-invalid="${O.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${j?"隐藏密码":"显示密码"}">
              ${j?$n:yn}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${o(O.pwd??"")}</p>
        </div>
      `,Se=e.querySelector('[data-role="fields-host"]');if(Se){if(Se.setAttribute("aria-labelledby",g?"au-tab-sms":"au-tab-password"),Se.innerHTML=`${Z}${ve}`,m){Se.querySelectorAll("input").forEach(_e=>{_e.readOnly=!0}),Se.querySelectorAll("button").forEach(_e=>{_e.disabled=!0});return}he(Se)}}function I(L,Z=!1){const ve=L==="sms";g===ve||oe||(ve&&!y.trim()&&zi(E)?y=E.trim():!ve&&l&&!E.trim()&&y.trim()&&(E=y.trim()),g=ve,O={},ne="",e.querySelectorAll('[data-act="switch-mode"]').forEach(Se=>{const _e=Se.dataset.mode===L;Se.setAttribute("aria-selected",String(_e)),Se.tabIndex=_e?0:-1,_e&&Z&&Se.focus({preventScroll:!0})}),$o(e),rt(),se(),Z||(g?z?e.querySelector("#au-scode")?.focus({preventScroll:!0}):y.trim()?e.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):e.querySelector("#au-sphone")?.focus({preventScroll:!0}):e.querySelector(E.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function he(L){const Z=L.querySelector("#au-id"),ve=L.querySelector("#au-pwd"),Se=L.querySelector("#au-sphone"),_e=L.querySelector("#au-scode");Z?.addEventListener("input",()=>{E=Z.value,(O.id||ne)&&(delete O.id,ne="",Ie("id"),se())}),ve?.addEventListener("input",()=>{b=ve.value,(O.pwd||ne)&&(delete O.pwd,ne="",Ie("pwd"),se())}),Se?.addEventListener("input",()=>{if(y=Se.value,B+=1,z||T>0){z="",je();const Ne=L.querySelector("#au-sphone-hint");Ne&&(Ne.textContent="");const ft=L.querySelector('[data-role="login-novcode-wrap"]');ft&&(ft.hidden=!0),D.close();const yt=L.querySelector('[data-act="send-sms"]');yt&&(yt.disabled=!1,yt.textContent="获取验证码")}(O.sphone||ne)&&(delete O.sphone,ne="",Ie("sphone"),se())}),_e?.addEventListener("input",()=>{$=_e.value.replace(/\D/g,"").slice(0,6),_e.value=$,(O.scode||ne)&&(delete O.scode,ne="",Ie("scode"),se())}),L.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",Ne=>{j=!j;const ft=Ne.currentTarget,yt=L.querySelector("#au-pwd");if(yt){const wt=yt.selectionStart,vt=yt.selectionEnd;yt.type=j?"text":"password",yt.focus({preventScroll:!0}),wt!==null&&vt!==null&&yt.setSelectionRange(wt,vt)}ft.setAttribute("aria-label",j?"隐藏密码":"显示密码"),ft.innerHTML=j?$n:yn}),L.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const Ne=sn(y);if(Ne){O={...O,sphone:Ne},Ie("sphone"),L.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete O.sphone,Ie("sphone");const ft=Ot(y),yt=++B,wt=L.querySelector('[data-act="send-sms"]');wt&&(wt.disabled=!0,wt.textContent="发送中…");try{const vt=await t.sendVerificationCode({target:ft,purpose:"login"});if(F||yt!==B||Ot(y)!==ft)return;z=vt.maskedTarget||bn(ft);const ot=L.querySelector("#au-sphone-hint");ot&&(ot.textContent=`验证码已发送至 ${z}`);const Jt=L.querySelector('[data-role="login-novcode-wrap"]');Jt&&(Jt.hidden=!1),V(vt.cooldownSeconds||60),wt&&(wt.disabled=!0,wt.textContent=`${T} 秒后重发`),L.querySelector("#au-scode")?.focus({preventScroll:!0})}catch(vt){if(F||yt!==B||Ot(y)!==ft)return;wt&&(wt.disabled=!1,wt.textContent=z?"重新获取":"获取验证码"),ne=vt instanceof Error?vt.message:"暂时无法发送验证码，请稍后再试。",se()}}),L.querySelector('[data-act="open-reset"]')?.addEventListener("click",Ne=>{ie=1,ce=(g?y:E).trim(),K="",Ce="",Re="",X=!1,q=!1,G={},ee="",U(),P("reset",Ne.currentTarget)})}e.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${fc}</div>
            <h1 class="au-h1">登录</h1>
            ${m?`<div class="au-notice-soft au-reset-step-notice" data-role="auth-unavailable">
              <span class="au-notice-main" role="status">${fo}<span>认证服务暂不可用，请重新连接后登录。</span></span>
              <button type="button" class="au-notice-action" data-act="reconnect-auth">重新连接</button>
            </div>`:""}
            ${W?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${fo}<span>${o(W)}</span></div>`:""}
            <div class="au-mode-seg" role="tablist" aria-label="登录方式" data-role="mode-seg">
              <button type="button" role="tab" aria-selected="true" tabindex="0" class="au-mode-tab" data-act="switch-mode" data-mode="password" id="au-tab-password" aria-controls="au-login-panel">密码登录</button>
              <button type="button" role="tab" aria-selected="false" tabindex="-1" class="au-mode-tab" data-act="switch-mode" data-mode="sms" id="au-tab-sms" aria-controls="au-login-panel">短信登录</button>
            </div>
            <form data-form="login" novalidate>
              <fieldset>
                <div data-role="fields-host" role="tabpanel" id="au-login-panel" aria-labelledby="au-tab-password"></div>
                <div class="au-ferr" id="au-login-ferr" role="alert" hidden>
                  ${on}
                  <span data-role="ferr-text"></span>
                </div>
                <label class="au-check au-keep-login" data-f="keep">
                  <input type="checkbox" name="keep" ${m?"disabled":""} />
                  <span>30 天内保持登录</span>
                </label>
                <button type="submit" class="au-primary" ${m?"disabled":""}>
                  <span>登录</span>
                </button>
              </fieldset>
            </form>
            <div class="au-login-actions">
              <div class="au-login-divider" aria-hidden="true"></div>
              <p class="au-noacct">
                没有账户？<button type="button" class="au-inline" data-act="open-register" ${m?"disabled":""}>注册</button>
              </p>
            </div>
          </main>
        </div>
        ${hc()}
      </section>
      <aside class="au-art" aria-hidden="true">
        <div class="au-art-frame">
          <img src="./media/auth-hero.webp" alt="" />
        </div>
      </aside>
    </div>
    <div data-role="modal-host"></div>
  `,m&&e.querySelector('[data-act="reconnect-auth"]')?.addEventListener("click",m,{once:!0}),e.querySelector('input[name="keep"]')?.addEventListener("change",L=>{f=L.currentTarget.checked}),e.querySelector('form[data-form="login"]')?.addEventListener("submit",async L=>{if(L.preventDefault(),!(oe||typeof a!="function")){if(O={},ne="",g){const Z=sn(y);Z&&(O.sphone=Z),/^\d{6}$/.test($.trim())||(O.scode="请输入 6 位验证码"),Ie("sphone"),Ie("scode")}else{if(!E.trim())O.id="请输入"+r;else if(u&&!Ri(E))O.id="请输入有效的电子邮箱";else if(h){const Z=sn(E);Z&&(O.id=Z)}b||(O.pwd="请输入密码"),Ie("id"),Ie("pwd")}if(se(),Object.keys(O).length>0){const Z=Object.keys(O)[0];e.querySelector(`#au-${Z}`)?.focus({preventScroll:!0});return}oe=!0,me();try{const Z=await t.login({method:g?"sms":"password",account:Ot(g?y:E),...g?{smsCode:$.trim()}:{password:b},rememberMe:f});if(F)return;M(),a(Z)}catch(Z){if(F)return;oe=!1,ne=Z instanceof Error?Z.message:g?"验证码不正确或已过期":"账户或密码不正确",me(),se()}}}),e.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{m||(n?.onOpenRegister?(M(),n.onOpenRegister()):window.location.hash="#register")}),e.querySelectorAll('[data-act="switch-mode"]').forEach(L=>{L.addEventListener("click",()=>{const Z=L.dataset.mode;Z&&I(Z,!1)}),L.addEventListener("keydown",Z=>{const ve=g?"sms":"password",Se=an.indexOf(ve);Z.key==="ArrowRight"?(Z.preventDefault(),I(an[(Se+1)%an.length],!0)):Z.key==="ArrowLeft"?(Z.preventDefault(),I(an[(Se-1+an.length)%an.length],!0)):Z.key==="Home"?(Z.preventDefault(),I(an[0],!0)):Z.key==="End"&&(Z.preventDefault(),I(an[an.length-1],!0))})}),e.querySelector('[data-act="open-contact"]')?.addEventListener("click",L=>{P("contact",L.currentTarget)}),rt(),$o(e),Me=wc(e),E.trim()&&e.querySelector("#au-pwd")?.focus({preventScroll:!0})}const Oi="请阅读并同意《隐私保护声明》和《使用条款》。",nn=["join","apply"],Rn=1e3,co=50,Fs=60,Mr=110,Oo=new WeakMap;function Du(e,t){if(!e||e.kind!=="member"&&e.kind!=="owner"||e.token!==void 0&&e.token!==t)return!1;const a=s=>typeof s=="string"&&s.trim().length>0,n=s=>s==="email"||s==="phone";if([e.organizationName,e.inviterName,e.roleLabel,e.prefillName,e.verifiedSecondaryMasked].some(s=>s!=null&&typeof s!="string"))return!1;switch(e.status){case"expired":case"revoked":return!0;case"accepted":return a(e.organizationName);case"pending":return e.token===t&&a(e.organizationName)&&a(e.expiresAt)&&n(e.targetChannel)&&a(e.targetValue)&&(e.role===void 0||Object.hasOwn(Do,e.role))&&(e.accountExists===void 0||typeof e.accountExists=="boolean")&&(e.requiredSecondaryChannel==null||n(e.requiredSecondaryChannel));default:return!1}}function Hu(e){Oo.get(e)?.()}function Uu(e,t,a){Oo.get(e)?.(),e.classList.add("bare-login");let n=!1,s=a.initialMode??"join",l=null,i=null,c=null,u=null,h=null,p=a.initialJoinReceipt??null,r=a.initialApplyReceipt??null,m="",g=!1,j=null;const x=(a.inviteToken??"").trim(),E=!!(a.isInviteRoute||x),b=a.currentSession??null;let y=!1,$=null,f=null,W="",O="",ne="",oe="",z=0,T=null,ae=0,B="",re=!1,ie=!1,ce=tr(a.prefillCode??""),K="",Ce=!1,Re=0,X="",q="",G="",ee="",$e="",Be=!1,Ke=!1,fe="",be=0,De=null,Me=0,F="",D="",te="",je="",U="",et="",M="",V="",J="",we=!1,se="",Ie=0,N=null,A=0,me=null,P={},de="",Ee=!1;const mt=ml(e);function tt(S){S.key==="Escape"&&l&&(S.preventDefault(),wt())}function rt(){be=0,De!==null&&(window.clearInterval(De),De=null)}function I(){Ie=0,N!==null&&(window.clearInterval(N),N=null)}function he(){z=0,T!==null&&(window.clearInterval(T),T=null)}function L(){u?.(),u=null,h?.(),h=null}function Z(){n=!0,j?.(),j=null,L(),mt.destroy(),rt(),I(),he(),me!==null&&(window.clearTimeout(me),me=null),document.removeEventListener("keydown",tt),e.classList.remove("bare-login"),Oo.get(e)===Z&&Oo.delete(e)}document.addEventListener("keydown",tt),Oo.set(e,Z);function ve(S){rt(),be=S,De=window.setInterval(()=>{be-=1,be<=0&&rt();const _=e.querySelector('[data-act="jn-send-code"]');_&&(_.disabled=be>0,_.textContent=be>0?`${be} 秒后重发`:fe?"重新获取":"获取验证码")},1e3)}function Se(S){I(),Ie=S,N=window.setInterval(()=>{Ie-=1,Ie<=0&&I();const _=e.querySelector('[data-act="ap-send-code"]');_&&(_.disabled=Ie>0,_.textContent=Ie>0?`${Ie} 秒后重发`:se?"重新获取":"获取验证码")},1e3)}function _e(){const S=e.querySelector("#au-reg-ferr");if(S)if(de){S.hidden=!1;const _=S.querySelector('[data-role="ferr-text"]');_&&(_.textContent=de)}else S.hidden=!0}function Ne(S){const _=e.querySelector(`.au-field[data-f="${S}"]`),H=e.querySelector(`#au-${S}`),ye=e.querySelector(`#au-${S}-err`),ke=P[S]??"";_?.classList.toggle("bad",!!ke),H?.setAttribute("aria-invalid",ke?"true":"false"),ye&&(ye.textContent=ke)}function ft(S,_){const H=e.querySelector("form[data-reg-form] fieldset"),ye=e.querySelector('form[data-reg-form] button[type="submit"]');H&&(H.disabled=Ee),ye&&(ye.disabled=Ee,ye.innerHTML=Ee?`<span class="au-spinner" aria-hidden="true"></span><span>${o(S)}</span>`:`<span>${o(_)}</span>`)}function yt(S,_){mt.close(),i=_??(document.activeElement instanceof HTMLElement?document.activeElement:null),l=S,Jt(),e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function wt(){if(!l)return;l=null,c=null,L(),Jt();const S=i;i=null,S&&document.contains(S)&&S.focus({preventScroll:!0})}function vt(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">请阅读并同意</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Jo}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">
              发送验证码前，请先阅读并同意 PACOM
              ${nr()}。
            </p>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="button" class="au-dlg-btn au-dlg-btn--primary" data-act="consent-confirm">同意并发送</button>
          </div>
        </section>
      </div>
    `}function ot(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">撤回加入申请</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Jo}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">撤回后本次申请将作废，你可以修改信息后重新提交。</p>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="button" class="au-dlg-btn au-dlg-btn--primary" data-act="withdraw-confirm">确认撤回</button>
          </div>
        </section>
      </div>
    `}function Jt(){const S=e.querySelector('[data-role="modal-host"]');if(S){if(L(),!l){S.innerHTML="";return}S.innerHTML=l==="contact"?yc():l==="withdraw_confirm"?ot():vt(),u=xc(S.querySelector(".au-account-dlg")),h=Sc(S),S.querySelectorAll('[data-act="close-modal"]').forEach(_=>{_.addEventListener("click",()=>wt())}),S.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",_=>{_.target===_.currentTarget&&wt()}),S.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const _=c;c=null,l=null,L(),Jt(),_?.()}),S.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!p||!t.withdrawJoinApplication||g)){l=null,L(),Jt(),g=!0,de="",ge();try{if(await t.withdrawJoinApplication(p.requestId,p.withdrawToken),n)return;g=!1,p=null,ee="",fe="",Me+=1,rt(),m="申请已撤回，修改信息并重新验证后即可再次提交。",ge()}catch(_){if(n)return;g=!1,de=_ instanceof Error?_.message:"暂时无法撤回申请，请稍后再试。",ge()}}})}}function na(S,_,H,ye){return`
      <div class="au-field au-consent-field ${P[ye]?"bad":""}" data-f="${ye}">
        <div class="au-check au-consent-row">
          <input id="${S}" type="checkbox" name="${_}" aria-labelledby="${S}-text" aria-describedby="au-${ye}-err" ${H?"checked":""} aria-invalid="${P[ye]?"true":"false"}" />
          <span class="au-consent-text" id="${S}-text">
            <label class="au-consent-label" for="${S}">我已阅读并同意 PACOM </label>${nr()}
          </span>
        </div>
        <p class="au-err" id="au-${ye}-err" aria-live="polite">${o(P[ye]??"")}</p>
      </div>
    `}async function oa(S){const _=S.replace(/\D/g,"");if(_.length!==9){K="",Ce=!1,kt();return}const H=++Re;Ce=!0,K="",kt();try{const ye=await t.resolveInviteCode(_);if(n||H!==Re)return;Ce=!1,ye.valid&&ye.organizationName?(K=ye.organizationName,delete P.jn_code):(K="",P.jn_code=ye.message??"邀请码不正确或已失效，请向机构管理员确认。"),Ne("jn_code"),kt()}catch(ye){if(n||H!==Re)return;Ce=!1,K="",P.jn_code=ye instanceof Error?ye.message:"暂时无法核验邀请码，请稍后再试。",Ne("jn_code"),kt()}}function kt(){const S=e.querySelector('[data-role="jn-code-match"]'),_=e.querySelector('[data-role="jn-nocode-wrap"]');S&&(K?(S.hidden=!1,S.innerHTML=`${Xl}<span>目标机构：${o(K)}</span>`):(S.hidden=!0,S.innerHTML="")),_&&(_.hidden=!!K)}function jt(){const S=`
      <span data-role="jn-nocode-wrap" ${K?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,_=`
      <span data-role="jn-novcode-wrap" ${fe?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-jn-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认邮箱或手机号码无误，检查垃圾邮件或短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">填写机构 9 位邀请码，管理员批准后即可访问。</p>
      ${m?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${fo}<span>${o(m)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${Ee?"disabled":""}>
          <div class="au-field ${P.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${S}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(ce)}" aria-invalid="${P.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${K?"":"hidden"}>
              ${K?`${Xl}<span>目标机构：${o(K)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${o(P.jn_code??"")}</p>
          </div>

          <div class="au-field ${P.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${o(X)}" aria-invalid="${P.jn_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_name-err" aria-live="polite">${o(P.jn_name??"")}</p>
          </div>

          <div class="au-field ${P.jn_dept?"bad":""}" data-f="jn_dept">
            <div class="au-lab"><label for="au-jn_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(q)}" aria-invalid="${P.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${o(P.jn_dept??"")}</p>
          </div>

          <div class="au-field ${P.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(G)}" aria-invalid="${P.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${be>0?"disabled":""}>
                ${be>0?`${be} 秒后重发`:fe?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${o(P.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${fe?`验证码已发送至 ${o(fe)}`:""}</p>
          </div>

          <div class="au-field ${P.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${_}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(ee)}" aria-invalid="${P.jn_vcode?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_vcode-err" aria-live="polite">${o(P.jn_vcode??"")}</p>
          </div>

          <div class="au-field ${P.jn_pwd?"bad":""}" data-f="jn_pwd">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-jn_pwd">设置密码</label>
                ${mo("au-jn-pwd-info","设置密码说明",tl)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${Be?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o($e)}" aria-invalid="${P.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${Be?"隐藏密码":"显示密码"}">
                ${Be?$n:yn}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${o(P.jn_pwd??"")}</p>
          </div>

          ${na("au-jn_consent","jn_consent",Ke,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${de?"":"hidden"}>
            ${on}
            <span data-role="ferr-text">${o(de)}</span>
          </div>

          <button type="submit" class="au-primary" ${Ee?"disabled":""}>
            ${Ee?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function ea(){const S=er(D),_=Ha(J),H=_>=Rn*.8?`${_} / ${Rn}`:"",ye=`
      <span data-role="ap-novcode-wrap" ${se?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-ap-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-ap-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-ap-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">提交企业信息，经 PACOM 审核通过后开通机构。</p>
      <form class="au-reg-form" data-reg-form="apply" novalidate>
        <fieldset ${Ee?"disabled":""}>
          <div class="au-field ${P.ap_org?"bad":""}" data-f="ap_org">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_org">机构名称</label>
                ${mo("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_org" name="ap_org" class="au-in" type="text" autocomplete="organization" value="${o(F)}" aria-invalid="${P.ap_org?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_org-err" aria-live="polite">${o(P.ap_org??"")}</p>
          </div>

          <div class="au-field ${P.ap_region?"bad":""}" data-f="ap_region">
            <div class="au-lab"><label for="au-ap_prov">所在地区</label></div>
            <div class="au-row-eq">
              <div class="au-select-wrap">
                <select id="au-ap_prov" name="ap_prov" class="au-select ${D?"":"is-placeholder"}" aria-label="省份" aria-invalid="${P.ap_region?"true":"false"}">
                  <option value="" ${D?"":"selected"}>省份</option>
                  ${vc.map(([ke])=>`<option value="${o(ke)}" ${D===ke?"selected":""}>${o(ke)}</option>`).join("")}
                </select>
                ${Jl}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${te?"":"is-placeholder"}" aria-label="城市" ${D?"":"disabled"} aria-invalid="${P.ap_region?"true":"false"}">
                  <option value="" ${te?"":"selected"}>城市</option>
                  ${S.map(ke=>`<option value="${o(ke)}" ${te===ke?"selected":""}>${o(ke)}</option>`).join("")}
                </select>
                ${Jl}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${o(P.ap_region??"")}</p>
          </div>

          <div class="au-field ${P.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${o(je)}" aria-invalid="${P.ap_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_name-err" aria-live="polite">${o(P.ap_name??"")}</p>
          </div>

          <div class="au-field ${P.ap_dept?"bad":""}" data-f="ap_dept">
            <div class="au-lab"><label for="au-ap_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-ap_dept" name="ap_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(U)}" aria-invalid="${P.ap_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_dept-err" aria-live="polite">${o(P.ap_dept??"")}</p>
          </div>

          <div class="au-field ${P.ap_email?"bad":""}" data-f="ap_email">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_email">电子邮箱</label>
                ${mo("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_email" name="ap_email" class="au-in" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(et)}" aria-invalid="${P.ap_email?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_email-err" aria-live="polite">${o(P.ap_email??"")}</p>
          </div>

          <div class="au-field ${P.ap_phone?"bad":""}" data-f="ap_phone">
            <div class="au-lab"><label for="au-ap_phone">手机号码</label></div>
            <div class="au-ctl">
              <input id="au-ap_phone" name="ap_phone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(M)}" aria-invalid="${P.ap_phone?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${Ie>0?"disabled":""}>
                ${Ie>0?`${Ie} 秒后重发`:se?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${o(P.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${se?`验证码已发送至 ${o(se)}`:""}</p>
          </div>

          <div class="au-field ${P.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${ye}
            </div>
            <div class="au-ctl">
              <input id="au-ap_sms" name="ap_sms" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(V)}" aria-invalid="${P.ap_sms?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_sms-err" aria-live="polite">${o(P.ap_sms??"")}</p>
          </div>

          <div class="au-field ${P.ap_overview?"bad":""}" data-f="ap_overview">
            <div class="au-lab"><label for="au-ap_overview">项目概况<span class="fld-opt">选填</span></label></div>
            <div class="ws-textarea-shell au-note-shell">
              <textarea id="au-ap_overview" name="ap_overview" class="au-in au-ta au-ta-std" rows="3" aria-invalid="${P.ap_overview?"true":"false"}">${o(J)}</textarea>
              <button type="button" class="ws-resize" data-space-resize="au-ap_overview" aria-label="调整项目概况输入框高度；按上下方向键调整"></button>
            </div>
            <p class="au-err" id="au-ap_overview-err" aria-live="polite">${o(P.ap_overview??"")}</p>
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${H?"":"hidden"}>${o(H)}</p>
          </div>

          ${na("au-ap_consent","ap_consent",we,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${de?"":"hidden"}>
            ${on}
            <span data-role="ferr-text">${o(de)}</span>
          </div>

          <button type="submit" class="au-primary" ${Ee?"disabled":""}>
            ${Ee?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function ta(){const S=Bs(G);if(S){P.jn_account=S,Ne("jn_account"),e.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete P.jn_account,Ne("jn_account");const _=Ot(G),H=++Me,ye=e.querySelector('[data-act="jn-send-code"]');ye&&(ye.disabled=!0,ye.textContent="发送中…");try{const ke=await t.sendVerificationCode({target:_,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(n||H!==Me||Ot(G)!==_)return;fe=ke.maskedTarget||bn(_);const He=e.querySelector("#au-jn_account-hint");He&&(He.textContent=`验证码已发送至 ${fe}`);const Ze=e.querySelector('[data-role="jn-novcode-wrap"]');Ze&&(Ze.hidden=!1),ve(ke.cooldownSeconds||60),ye&&(ye.disabled=!0,ye.textContent=`${be} 秒后重发`),e.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(ke){if(n||H!==Me||Ot(G)!==_)return;ye&&(ye.disabled=!1,ye.textContent=fe?"重新获取":"获取验证码"),de=ke instanceof Error?ke.message:"暂时无法发送验证码，请稍后再试。",_e()}}async function Za(){const S=sn(M);if(S){P.ap_phone=S,Ne("ap_phone"),e.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete P.ap_phone,Ne("ap_phone");const _=Ot(M),H=++A,ye=e.querySelector('[data-act="ap-send-code"]');ye&&(ye.disabled=!0,ye.textContent="发送中…");try{const ke=await t.sendVerificationCode({target:_,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(n||H!==A||Ot(M)!==_)return;se=ke.maskedTarget||bn(_);const He=e.querySelector("#au-ap_phone-hint");He&&(He.textContent=`验证码已发送至 ${se}`);const Ze=e.querySelector('[data-role="ap-novcode-wrap"]');Ze&&(Ze.hidden=!1),Se(ke.cooldownSeconds||60),ye&&(ye.disabled=!0,ye.textContent=`${Ie} 秒后重发`),e.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(ke){if(n||H!==A||Ot(M)!==_)return;ye&&(ye.disabled=!1,ye.textContent=se?"重新获取":"获取验证码"),de=ke instanceof Error?ke.message:"暂时无法发送验证码，请稍后再试。",_e()}}function Vt(S){const _=S.querySelector("#au-jn_code"),H=S.querySelector("#au-jn_name"),ye=S.querySelector("#au-jn_dept"),ke=S.querySelector("#au-jn_account"),He=S.querySelector("#au-jn_vcode"),Ze=S.querySelector("#au-jn_pwd"),ct=S.querySelector("#au-jn_consent");_?.addEventListener("input",()=>{ce=tr(_.value),_.value=ce,(P.jn_code||de)&&(delete P.jn_code,de="",Ne("jn_code"),_e()),oa(ce)}),H?.addEventListener("input",()=>{X=H.value,(P.jn_name||de)&&(delete P.jn_name,de="",Ne("jn_name"),_e())}),ye?.addEventListener("input",()=>{q=ye.value,P.jn_dept&&(delete P.jn_dept,Ne("jn_dept"))}),ke?.addEventListener("input",()=>{if(G=ke.value,Me+=1,fe||be>0){fe="",rt();const dt=S.querySelector("#au-jn_account-hint");dt&&(dt.textContent="");const at=S.querySelector('[data-role="jn-novcode-wrap"]');at&&(at.hidden=!0),mt.close();const Ae=S.querySelector('[data-act="jn-send-code"]');Ae&&(Ae.disabled=!1,Ae.textContent="获取验证码")}(P.jn_account||de)&&(delete P.jn_account,de="",Ne("jn_account"),_e())}),He?.addEventListener("input",()=>{ee=He.value.replace(/\D/g,"").slice(0,6),He.value=ee,(P.jn_vcode||de)&&(delete P.jn_vcode,de="",Ne("jn_vcode"),_e())}),Ze?.addEventListener("input",()=>{$e=Ze.value,(P.jn_pwd||de)&&(delete P.jn_pwd,de="",Ne("jn_pwd"),_e())}),ct?.addEventListener("change",()=>{Ke=ct.checked,Ke&&P.jn_consent&&(delete P.jn_consent,Ne("jn_consent"))}),S.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",dt=>{Be=!Be;const at=dt.currentTarget;if(Ze){const Ae=Ze.selectionStart,Te=Ze.selectionEnd;Ze.type=Be?"text":"password",Ze.focus({preventScroll:!0}),Ae!==null&&Te!==null&&Ze.setSelectionRange(Ae,Te)}at.setAttribute("aria-label",Be?"隐藏密码":"显示密码"),at.innerHTML=Be?$n:yn}),S.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",dt=>{const at=Bs(G);if(at){P.jn_account=at,Ne("jn_account"),ke?.focus({preventScroll:!0});return}if(!Ke){c=()=>{Ke=!0,ct&&(ct.checked=!0),delete P.jn_consent,Ne("jn_consent"),ta()},yt("consent_ask",dt.currentTarget);return}ta()}),S.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async dt=>{if(dt.preventDefault(),Ee)return;P={},de="",m&&(m="",S.querySelector('[data-role="jn-form-notice"]')?.remove());const at=ce.replace(/\D/g,"");if(at.length!==9)P.jn_code="请输入 9 位机构邀请码";else if(!K){const Xe=++Re;Ce=!0;try{const ht=await t.resolveInviteCode(at);if(n||Xe!==Re)return;Ce=!1,ht.valid&&ht.organizationName?(K=ht.organizationName,kt()):P.jn_code=ht.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch(ht){if(n||Xe!==Re)return;Ce=!1,P.jn_code=ht instanceof Error?ht.message:"暂时无法核验邀请码，请稍后再试。"}}X.trim()?Ha(X.trim())>co&&(P.jn_name=`姓名不超过 ${co} 个字`):P.jn_name="请输入姓名",Ha(q.trim())>Fs&&(P.jn_dept=`部门 / 职务不超过 ${Fs} 个字`);const Ae=Bs(G);Ae&&(P.jn_account=Ae),/^\d{6}$/.test(ee.trim())||(P.jn_vcode="请输入 6 位验证码");const Te=al($e);Te&&(P.jn_pwd=Te),Ke||(P.jn_consent=Oi);for(const Xe of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])Ne(Xe);if(_e(),Object.keys(P).length>0){const Xe=Object.keys(P)[0];S.querySelector(`#au-${Xe}`)?.focus({preventScroll:!0});return}Ee=!0,ft("正在提交…","注册并申请加入");try{if(p=await t.registerAndJoin({inviteCode:at,displayName:X.trim(),departmentTitle:q.trim()||void 0,account:Ot(G),verificationCode:ee.trim(),password:$e,consentAcceptedAt:new Date().toISOString()}),n)return;Ee=!1,ge()}catch(Xe){if(n)return;Ee=!1,de=Xe instanceof Error?Xe.message:"暂时无法提交申请，请稍后再试。",ft("正在提交…","注册并申请加入"),_e()}})}function xn(S){$c(S);const _=S.querySelector("#au-ap_org"),H=S.querySelector("#au-ap_prov"),ye=S.querySelector("#au-ap_city"),ke=S.querySelector("#au-ap_name"),He=S.querySelector("#au-ap_dept"),Ze=S.querySelector("#au-ap_email"),ct=S.querySelector("#au-ap_phone"),dt=S.querySelector("#au-ap_sms"),at=S.querySelector("#au-ap_overview"),Ae=S.querySelector("#au-ap_overview-count"),Te=S.querySelector("#au-ap_consent");_?.addEventListener("input",()=>{F=_.value,(P.ap_org||de)&&(delete P.ap_org,de="",Ne("ap_org"),_e())}),H?.addEventListener("change",()=>{D=H.value,H.classList.toggle("is-placeholder",!D);const Xe=er(D);te=Xe.length===1?Xe[0]:"",ye&&(ye.disabled=!D,ye.innerHTML=`<option value="" ${te?"":"selected"}>城市</option>`+Xe.map(ht=>`<option value="${o(ht)}" ${te===ht?"selected":""}>${o(ht)}</option>`).join(""),ye.classList.toggle("is-placeholder",!te)),D&&te&&P.ap_region&&(delete P.ap_region,Ne("ap_region"))}),ye?.addEventListener("change",()=>{te=ye.value,ye.classList.toggle("is-placeholder",!te),D&&te&&P.ap_region&&(delete P.ap_region,Ne("ap_region"))}),ke?.addEventListener("input",()=>{je=ke.value,(P.ap_name||de)&&(delete P.ap_name,de="",Ne("ap_name"),_e())}),He?.addEventListener("input",()=>{U=He.value,P.ap_dept&&(delete P.ap_dept,Ne("ap_dept"))}),Ze?.addEventListener("input",()=>{et=Ze.value,(P.ap_email||de)&&(delete P.ap_email,de="",Ne("ap_email"),_e())}),ct?.addEventListener("input",()=>{if(M=ct.value,A+=1,se||Ie>0){se="",I();const Xe=S.querySelector("#au-ap_phone-hint");Xe&&(Xe.textContent="");const ht=S.querySelector('[data-role="ap-novcode-wrap"]');ht&&(ht.hidden=!0),mt.close();const Et=S.querySelector('[data-act="ap-send-code"]');Et&&(Et.disabled=!1,Et.textContent="获取验证码")}(P.ap_phone||de)&&(delete P.ap_phone,de="",Ne("ap_phone"),_e())}),dt?.addEventListener("input",()=>{V=dt.value.replace(/\D/g,"").slice(0,6),dt.value=V,(P.ap_sms||de)&&(delete P.ap_sms,de="",Ne("ap_sms"),_e())}),at?.addEventListener("input",()=>{J=at.value;const Xe=Ha(J);Ae&&(Xe>=Rn*.8?(Ae.textContent=`${Xe} / ${Rn}`,Ae.hidden=!1):Ae.hidden=!0),P.ap_overview&&Xe<=Rn&&(delete P.ap_overview,Ne("ap_overview"))}),Te?.addEventListener("change",()=>{we=Te.checked,we&&P.ap_consent&&(delete P.ap_consent,Ne("ap_consent"))}),S.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",Xe=>{const ht=sn(M);if(ht){P.ap_phone=ht,Ne("ap_phone"),ct?.focus({preventScroll:!0});return}if(!we){c=()=>{we=!0,Te&&(Te.checked=!0),delete P.ap_consent,Ne("ap_consent"),Za()},yt("consent_ask",Xe.currentTarget);return}Za()}),S.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async Xe=>{if(Xe.preventDefault(),Ee)return;P={},de="",F.trim()?Ha(F.trim())>Mr&&(P.ap_org=`机构名称不超过 ${Mr} 个字`):P.ap_org="请输入机构名称",(!D||!te)&&(P.ap_region="请选择所在地区"),je.trim()?Ha(je.trim())>co&&(P.ap_name=`姓名不超过 ${co} 个字`):P.ap_name="请输入姓名",Ha(U.trim())>Fs&&(P.ap_dept=`部门 / 职务不超过 ${Fs} 个字`),go(et)||(P.ap_email="请输入有效的电子邮箱");const ht=sn(M);ht&&(P.ap_phone=ht),/^\d{6}$/.test(V.trim())||(P.ap_sms="请输入 6 位短信验证码"),Ha(J)>Rn&&(P.ap_overview=`项目概况不超过 ${Rn} 个字`),we||(P.ap_consent=Oi);for(const Et of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])Ne(Et);if(_e(),Object.keys(P).length>0){const Et=Object.keys(P)[0],Rt=Et==="ap_region"?D?"au-ap_city":"au-ap_prov":`au-${Et}`;S.querySelector(`#${Rt}`)?.focus({preventScroll:!0});return}Ee=!0,ft("正在提交…","提交开通申请");try{if(r=await t.submitOrgApplication({organizationName:F.trim(),province:D,city:te,contactName:je.trim(),departmentTitle:U.trim()||void 0,email:Ot(et),phone:Ot(M),smsCode:V.trim(),projectOverview:J.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),n)return;Ee=!1,ge()}catch(Et){if(n)return;Ee=!1,de=Et instanceof Error?Et.message:"暂时无法提交开通申请，请稍后再试。",ft("正在提交…","提交开通申请"),_e()}})}function Da(){mt.close();const S=e.querySelector('[data-role="reg-body-host"]');if(!S)return;S.setAttribute("aria-labelledby","au-tab-"+s);const _=s==="join"?"register-join":"org-application",H=t.authCapabilities.has(_)?"":`<div class="au-notice-soft au-form-notice" role="status">${fo}<span>${zs[_]}</span></div>`;s==="join"?(S.innerHTML=H+jt(),Vt(S)):(S.innerHTML=H+ea(),xn(S))}function ua(S,_=!1){s===S||Ee||(s=S,P={},de="",m="",e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(H=>{const ye=H.dataset.tab===S;H.setAttribute("aria-selected",String(ye)),H.tabIndex=ye?0:-1,ye&&_&&H.focus({preventScroll:!0})}),$o(e),Da(),e.querySelector(".au-left")?.scrollTo({top:0}))}function Ia(){if(r)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">开通申请已提交</h1>
          <p class="au-lead">预计在 1 至 2 个工作日内完成审核。审核通过后，我们会将开通链接发送至你的邮箱。</p>
          <div class="au-summary-card">
            <div class="au-summary-row">
              <span class="au-summary-k">申请单号</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(r.applicationId)}</span>
                <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o(r.applicationId)}" aria-label="复制申请单号" title="复制申请单号">${Go}</button>
              </span>
            </div>
            <div class="au-summary-row"><span class="au-summary-k">申请机构</span><span class="au-summary-v">${o(r.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">通知邮箱</span><span class="au-summary-v is-tabular">${o(r.maskedEmail)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待审核</span></div>
          </div>
          <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        `};const S=p;return{title:"加入申请已提交 ｜ PACOM Station",bodyHtml:`
        <h1 class="au-h1">加入申请已提交</h1>
        <p class="au-lead">已提交至<b>${o(S.organizationName)}</b>，管理员批准后将发送登录通知。</p>
        <div class="au-summary-card">
          <div class="au-summary-row">
            <span class="au-summary-k">申请单号</span>
            <span class="au-summary-v au-summary-v-copy is-tabular">
              <span>${o(S.requestId)}</span>
              <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o(S.requestId)}" aria-label="复制申请单号" title="复制申请单号">${Go}</button>
            </span>
          </div>
          <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(S.organizationName)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">登录账户</span><span class="au-summary-v is-tabular">${o(S.maskedAccount)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待管理员审批</span></div>
        </div>
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${de?"":"hidden"}>
          ${on}
          <span data-role="ferr-text">${o(de)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${t.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${g?"disabled":""}>${g?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function la(S){he(),z=S,T=window.setInterval(()=>{z-=1,z<=0&&he();const _=e.querySelector('[data-act="iv-send-sec"]');_&&(_.disabled=z>0,_.textContent=z>0?`${z} 秒后重发`:oe?"重新获取":"获取验证码")},1e3)}function ma(S){return S.requiredSecondaryChannel!==void 0?S.requiredSecondaryChannel:nd(S.kind,S.role,S.targetChannel)}function We(S){return Ot(S).toLowerCase().replace(/[\s\-()]/g,"")}function it(S,_){if(!S)return!1;const H=We(_.targetValue);if(!H)return!1;const ye=_.targetChannel==="email"?S.email:S.phone;return!!ye&&We(ye)===H}async function Ye(S){const _=S==="phone"?sn(O):go(O)?"":"请输入有效的电子邮箱";if(_){P.iv_sec=_,Ne("iv_sec"),e.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete P.iv_sec,Ne("iv_sec");const H=Ot(O),ye=++ae,ke=e.querySelector('[data-act="iv-send-sec"]');ke&&(ke.disabled=!0,ke.textContent="发送中…");try{const He=await t.sendVerificationCode({target:H,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(n||ye!==ae||Ot(O)!==H)return;oe=He.maskedTarget||bn(H);const Ze=e.querySelector("#au-iv_sec-hint");Ze&&(Ze.textContent=`验证码已发送至 ${oe}`);const ct=e.querySelector('[data-role="iv-novcode-wrap"]');ct&&(ct.hidden=!1),la(He.cooldownSeconds||60),ke&&(ke.disabled=!0,ke.textContent=`${z} 秒后重发`),e.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(He){if(n||ye!==ae||Ot(O)!==H)return;ke&&(ke.disabled=!1,ke.textContent=oe?"重新获取":"获取验证码"),de=He instanceof Error?He.message:"暂时无法发送验证码，请稍后再试。",_e()}}function Ka(){if(y)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if($&&$.status==="accepted"){const Ae=$.kind==="owner",Te=Ae?"机构已完成开通":"邀请已被接受",Xe=b?`该${Ae?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${o($.organizationName)}</b>。`:`该${Ae?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${o($.organizationName)}</b>。`;return{title:`${Te} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${Te}</h1>
          <p class="au-lead">${Xe}</p>
          <button type="button" class="au-secondary" data-act="${b?"iv-back-ws":"back-login"}"><span>${b?"进入工作区":"前往登录"}</span></button>
        `}}if(f||!$||$.status!=="pending"){const Ae=$?.kind==="owner",Te=$?.organizationName?o($.organizationName):"",Xe=$?.inviterName?o($.inviterName):"机构管理员";let ht="邀请链接已失效",Et="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return f==="unavailable"?(ht="暂时无法核验邀请",Et=o(zs.invitation)):f==="temporary"?(ht="暂时无法核验链接",Et="暂时无法读取邀请信息，请稍后重试。"):$?.status==="expired"?(ht=Ae?"开通链接已过期":"邀请链接已过期",Et=Ae?`开通${Te?`<b>${Te}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${Te?`<b>${Te}</b>的`:""}邀请链接已过期，请联系${Xe}重新发送。`):$?.status==="revoked"&&(ht=Ae?"开通链接已撤销":"邀请已撤销",Et=Ae?`开通${Te?`<b>${Te}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${Te?`<b>${Te}</b>的`:""}邀请已被撤销，如需加入请联系${Xe}重新发送。`),{title:`${ht} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${ht}</h1>
          <p class="au-lead">${Et}</p>
          ${f==="temporary"?'<button type="button" class="au-primary" data-act="iv-retry">重试</button>':""}
          <button type="button" class="au-secondary" data-act="${b?"iv-back-ws":"back-login"}"><span>${b?"返回工作区":"返回登录"}</span></button>
        `}}const S=$,_=S.kind==="owner",H=_?"开通机构":"加入机构",ye=S.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",ke=S.targetChannel==="phone"?ar(S.targetValue):S.targetValue;if(b){if(it(b,S)){const ht=_?`<b>${o(S.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${o(S.expiresAt)}</span>`:`${o(S.inviterName||"机构管理员")}邀请你以${o(S.roleLabel||"成员")}身份加入<b>${o(S.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o(S.expiresAt)}</span>`;return{title:`${H} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${H}</h1>
            <p class="au-lead">${ht}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(S.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o(S.roleLabel||(_?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(b.displayName)} ｜ ${o(ke)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${de?"":"hidden"}>
              ${on}
              <span data-role="ferr-text">${o(de)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${Ee?"disabled":""}>
              ${Ee?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${_?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const Ae=bn(S.targetValue),Te=b.email||(b.phone?ar(b.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${_?`该开通链接面向 <b>${o(Ae)}</b> 开通${o(S.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${o(Ae)}</b> 加入${o(S.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(b.displayName)}${Te?` ｜ ${o(Te)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${o(Ae)}</span></div>
          </div>
          <div class="au-ferr" id="au-reg-ferr" role="alert" ${de?"":"hidden"}>
            ${on}<span data-role="ferr-text">${o(de)}</span>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account" ${Ee?"disabled":""}><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if(S.accountExists){const Ae=_?`<b>${o(S.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${o(S.expiresAt)}</span>`:`${o(S.inviterName||"机构管理员")}邀请你以${o(S.roleLabel||"成员")}身份加入<b>${o(S.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${o(S.expiresAt)}</span>`;return{title:`${H} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${H}</h1>
          <p class="au-lead">${Ae}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(S.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o(S.roleLabel||(_?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(ke)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${_?"登录并开通":"登录并加入"}</span></button>
        `}}const He=_?`<b>${o(S.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${o(S.expiresAt)}</span>`:`${o(S.inviterName||"机构管理员")}邀请你以${o(S.roleLabel||"成员")}身份加入<b>${o(S.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o(S.expiresAt)}</span>`,Ze=_?"完成开通":"注册并加入",ct=ma(S),dt=_?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${Ql}<span>已核验</span></span>
          </div>
          <div class="au-verified-card">
            <div class="au-verified-row">
              <span class="au-verified-k">${S.targetChannel==="phone"?"手机号码":"电子邮箱"}</span>
              <span class="au-verified-v">${o(ke)}</span>
            </div>
            ${S.verifiedSecondaryMasked?`
              <div class="au-verified-row">
                <span class="au-verified-k">${S.targetChannel==="phone"?"电子邮箱":"手机号码"}</span>
                <span class="au-verified-v">${o(S.verifiedSecondaryMasked)}</span>
              </div>`:""}
          </div>
        </div>`:`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">${ye}</span>
            <span class="au-lab-status">${Ql}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${o(ke)}</span>
          </div>
        </div>`,at=ct?(()=>{const Ae=ct==="phone",Te=Ae?"手机号码":"电子邮箱",Xe=Ae?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",ht=Ae?"短信验证码":"邮件验证码",Et=Ae?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${P.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${Te}</label>
                  ${mo("au-iv-sec-info",`${Te}说明`,[Xe])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${Ae?"tel":"email"}" inputmode="${Ae?"tel":"email"}" autocomplete="${Ae?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(O)}" aria-invalid="${P.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${z>0?"disabled":""}>
                  ${z>0?`${z} 秒后重发`:oe?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${o(P.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${oe?`验证码已发送至 ${o(oe)}`:""}</p>
            </div>

            <div class="au-field ${P.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${ht}</label>
                <span data-role="iv-novcode-wrap" ${oe?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${Et}</span>
                  </span>
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(ne)}" aria-invalid="${P.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${o(P.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${H} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${H}</h1>
        <p class="au-lead">${He}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${Ee?"disabled":""}>
            ${dt}

            <div class="au-field ${P.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${o(W)}" aria-invalid="${P.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${o(P.iv_name??"")}</p>
            </div>

            ${at}

            <div class="au-field ${P.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${mo("au-iv-pwd-info","设置密码说明",tl)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${re?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(B)}" aria-invalid="${P.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${re?"隐藏密码":"显示密码"}">
                  ${re?$n:yn}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${o(P.iv_pwd??"")}</p>
            </div>

            ${na("au-iv_consent","iv_consent",ie,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${de?"":"hidden"}>
              ${on}
              <span data-role="ferr-text">${o(de)}</span>
            </div>

            <button type="submit" class="au-primary" ${Ee?"disabled":""}>
              ${Ee?`<span class="au-spinner" aria-hidden="true"></span><span>${_?"正在开通…":"正在提交…"}</span>`:`<span>${Ze}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function Ea(){e.querySelector('[data-act="iv-retry"]')?.addEventListener("click",()=>{pe(!0)}),e.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",at=>{if(Ee||n)return;Ee=!0,at.currentTarget.disabled=!0;const Ae=e.querySelector('[data-act="iv-switch-account"]');Ae&&(Ae.disabled=!0),Z(),a.onBackToWorkspace?a.onBackToWorkspace():a.onBackToLogin()}),e.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!$)return;const at=`#invite?token=${encodeURIComponent($.token)}`,Ae=$.kind==="owner"?`登录后即可开通${$.organizationName}`:`登录后即可加入${$.organizationName}`;Z(),a.onGoLoginForInvite?a.onGoLoginForInvite($.targetValue,Ae,at):a.onBackToLogin()}),e.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",async at=>{if(Ee||n||!$)return;const Ae=`#invite?token=${encodeURIComponent($.token)}`,Xe=`请使用 ${bn($.targetValue)} 登录以${$.kind==="owner"?"开通机构":"接受邀请"}`;if(!a.onSwitchAccountForInvite){Z(),a.onBackToLogin();return}const ht=at.currentTarget,Et=e.querySelector('[data-act="iv-back-ws"]');Ee=ht.disabled=!0,Et&&(Et.disabled=!0),de="",_e();try{await a.onSwitchAccountForInvite(Ae,Xe)}catch{n||(de="未能确认当前账户已退出，请重试。",_e())}finally{Ee=!1,n||(ht.disabled=!1,Et&&(Et.disabled=!1),ht.focus({preventScroll:!0}))}}),e.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(Ee||!$)){Ee=!0,de="",ge();try{const at=await t.acceptInvitation({token:$.token});if(n)return;Z(),a.onAuthenticated(at)}catch(at){if(n)return;Ee=!1,de=at instanceof Error?at.message:"暂时无法确认加入，请稍后再试。",ge()}}});const S=e.querySelector('form[data-reg-form="invite"]');if(!S||!$)return;const _=e.querySelector("#au-iv_name"),H=e.querySelector("#au-iv_sec"),ye=e.querySelector("#au-iv_seccode"),ke=e.querySelector("#au-iv_pwd"),He=e.querySelector("#au-iv_consent"),Ze=$.kind==="owner",ct=Ze?"完成开通":"注册并加入",dt=ma($);_?.addEventListener("input",()=>{W=_.value,(P.iv_name||de)&&(delete P.iv_name,de="",Ne("iv_name"),_e())}),H?.addEventListener("input",()=>{if(O=H.value,ae+=1,oe||z>0){oe="",he();const at=e.querySelector("#au-iv_sec-hint");at&&(at.textContent="");const Ae=e.querySelector('[data-role="iv-novcode-wrap"]');Ae&&(Ae.hidden=!0),mt.close();const Te=e.querySelector('[data-act="iv-send-sec"]');Te&&(Te.disabled=!1,Te.textContent="获取验证码")}(P.iv_sec||de)&&(delete P.iv_sec,de="",Ne("iv_sec"),_e())}),ye?.addEventListener("input",()=>{ne=ye.value.replace(/\D/g,"").slice(0,6),ye.value=ne,(P.iv_seccode||de)&&(delete P.iv_seccode,de="",Ne("iv_seccode"),_e())}),ke?.addEventListener("input",()=>{B=ke.value,(P.iv_pwd||de)&&(delete P.iv_pwd,de="",Ne("iv_pwd"),_e())}),He?.addEventListener("change",()=>{ie=He.checked,ie&&P.iv_consent&&(delete P.iv_consent,Ne("iv_consent"))}),e.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",at=>{if(!dt)return;const Ae=dt==="phone"?sn(O):go(O)?"":"请输入有效的电子邮箱";if(Ae){P.iv_sec=Ae,Ne("iv_sec"),H?.focus({preventScroll:!0});return}if(!ie){c=()=>{ie=!0,He&&(He.checked=!0),delete P.iv_consent,Ne("iv_consent"),Ye(dt)},yt("consent_ask",at.currentTarget);return}Ye(dt)}),e.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",at=>{re=!re;const Ae=at.currentTarget;if(ke){const Te=ke.selectionStart,Xe=ke.selectionEnd;ke.type=re?"text":"password",ke.focus({preventScroll:!0}),Te!==null&&Xe!==null&&ke.setSelectionRange(Te,Xe)}Ae.setAttribute("aria-label",re?"隐藏密码":"显示密码"),Ae.innerHTML=re?$n:yn}),S.addEventListener("submit",async at=>{if(at.preventDefault(),Ee||!$)return;if(P={},de="",W.trim()?Ha(W.trim())>co&&(P.iv_name=`姓名不超过 ${co} 个字`):P.iv_name="请输入姓名",dt){const Xe=dt==="phone"?sn(O):go(O)?"":"请输入有效的电子邮箱";Xe&&(P.iv_sec=Xe),/^\d{6}$/.test(ne.trim())||(P.iv_seccode=dt==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const Ae=al(B);Ae&&(P.iv_pwd=Ae),ie||(P.iv_consent=Oi);const Te=dt?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const Xe of Te)Ne(Xe);if(_e(),Object.keys(P).length>0){const Xe=Object.keys(P)[0];e.querySelector(`#au-${Xe}`)?.focus({preventScroll:!0});return}Ee=!0,ft(Ze?"正在开通…":"正在提交…",ct);try{const Xe=await t.acceptInvitation({token:$.token,displayName:W.trim(),password:B,consentAcceptedAt:new Date().toISOString(),...dt?{secondaryContact:Ot(O),secondaryVerificationCode:ne.trim()}:{}});if(n)return;Z(),a.onAuthenticated(Xe)}catch(Xe){if(n)return;Ee=!1,de=Xe instanceof Error?Xe.message:"暂时无法完成激活，请稍后再试。",ft(Ze?"正在开通…":"正在提交…",ct),_e()}})}function le(S){S.querySelectorAll('[data-act="back-login"]').forEach(_=>{_.addEventListener("click",()=>{Z(),a.onBackToLogin()})})}function Pe(S){return`<div class="au-logo">${fc}</div>${S}`}function ge(){j?.(),j=null,mt.close();let S="";if(p||r){const _=Ia();document.title=_.title,S=_.bodyHtml}else if(E){const _=Ka();document.title=_.title,S=_.bodyHtml}else document.title="注册 ｜ PACOM Station",S=`
        <h1 class="au-h1">注册</h1>
        <div class="au-mode-seg" role="tablist" aria-label="注册方式" data-role="reg-seg">
          <button type="button" role="tab" aria-selected="${s==="join"}" tabindex="${s==="join"?"0":"-1"}" class="au-mode-tab" data-act="switch-reg-tab" data-tab="join" id="au-tab-join" aria-controls="au-reg-panel">加入已有机构</button>
          <button type="button" role="tab" aria-selected="${s==="apply"}" tabindex="${s==="apply"?"0":"-1"}" class="au-mode-tab" data-act="switch-reg-tab" data-tab="apply" id="au-tab-apply" aria-controls="au-reg-panel">申请开通机构</button>
        </div>
        <div data-role="reg-body-host" role="tabpanel" id="au-reg-panel" aria-labelledby="au-tab-${s}"></div>
        <div class="au-login-actions">
          <div class="au-login-divider" aria-hidden="true"></div>
          <p class="au-noacct">
            已有账户？<button type="button" class="au-inline" data-act="back-login">登录</button>
          </p>
        </div>
      `;e.innerHTML=`
      <div class="au au-split au-reg-shell">
        <section class="au-left">
          <div class="au-center">
            <main class="au-group">${Pe(S)}</main>
          </div>
          ${hc()}
        </section>
        <aside class="au-art" aria-hidden="true">
          <div class="au-art-frame">
            <img src="./media/auth-hero.webp" alt="" />
          </div>
        </aside>
      </div>
      <div data-role="modal-host"></div>
    `,le(e),e.querySelectorAll('[data-act="open-contact"]').forEach(_=>{_.addEventListener("click",H=>{yt("contact",H.currentTarget)})}),e.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",_=>{!p||!t.withdrawJoinApplication||g||yt("withdraw_confirm",_.currentTarget)}),e.querySelectorAll('[data-act="copy-receipt"]').forEach(_=>{_.addEventListener("click",()=>{const H=_.dataset.copyVal??"";H&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(H).catch(()=>{}),_.classList.add("is-copied"),_.setAttribute("aria-label","已复制申请单号"),_.innerHTML=gc,me!==null&&window.clearTimeout(me),me=window.setTimeout(()=>{me=null,_.classList.remove("is-copied"),_.setAttribute("aria-label","复制申请单号"),_.innerHTML=Go},1800))})}),!p&&!r&&!E?(e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(_=>{_.addEventListener("click",()=>{const H=_.dataset.tab;H&&ua(H,!1)}),_.addEventListener("keydown",H=>{const ye=nn.indexOf(s);H.key==="ArrowRight"?(H.preventDefault(),ua(nn[(ye+1)%nn.length],!0)):H.key==="ArrowLeft"?(H.preventDefault(),ua(nn[(ye-1+nn.length)%nn.length],!0)):H.key==="Home"?(H.preventDefault(),ua(nn[0],!0)):H.key==="End"&&(H.preventDefault(),ua(nn[nn.length-1],!0))})}),Da(),$o(e)):E&&!y&&Ea(),j=wc(e)}function xe(){const S=e.querySelector("main.au-group");if(!S)return;const _=Ka();document.title=_.title,S.innerHTML=Pe(_.bodyHtml),le(S),y||Ea()}async function pe(S=!1){if(!(n||y)){y=!0,$=null,f=null,S?xe():ge();try{const _=await t.getInvitationPreview(x);if(n)return;Du(_,x)?($=_,W=_.prefillName??""):f="temporary"}catch(_){if(n)return;if(!t.authCapabilities.has("invitation"))f="unavailable";else{const H=_&&typeof _=="object"&&"status"in _?_.status:void 0,ye=_&&typeof _=="object"&&"code"in _?_.code:void 0;f=H===410||H===404&&ye==="NOT_FOUND"?"invalid":"temporary"}}if(y=!1,xe(),!(l||e.querySelector("footer")?.contains(document.activeElement))){if(!b&&$?.status==="pending"&&!$.accountExists){const _=ma($),H=W.trim()?_?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";e.querySelector(H)?.focus({preventScroll:!0})}else if(S){const _=e.querySelector('[data-act="iv-retry"]')??e.querySelector("main h1");_?.tagName==="H1"&&(_.tabIndex=-1),_?.focus({preventScroll:!0})}}}}E&&x&&!p&&!r?pe():(ge(),!E&&!p&&!r&&ce.replace(/\D/g,"").length===9&&(oa(ce),e.querySelector("#au-jn_name")?.focus({preventScroll:!0})))}function Wu(e){const t=e.replace(/^#\/?/,"").split("?")[0]??"";return t==="login"||t==="register"||t==="join"||t==="apply"||t==="invite"}function Vu(e){const t=e.replace(/^#\/?/,""),[a="",n=""]=t.split("?"),s=new URLSearchParams(n);if(a==="invite")return{kind:"invite",inviteToken:(s.get("token")??"").trim()};if(a==="register"||a==="join"||a==="apply"){const l=s.get("tab");return{kind:"register",initialMode:a==="apply"||l==="apply"?"apply":"join",prefillCode:s.get("code")??void 0}}return{kind:"login"}}export{zs as A,ld as F,od as P,rd as a,nl as b,Ua as c,Wu as d,Ru as e,ja as f,Ou as g,va as h,Ft as i,Hu as j,Nu as k,zu as l,Uu as m,zl as n,Le as o,Vu as p,Tu as q,_r as r,ka as s,id as t,Bu as u,aa as w};
